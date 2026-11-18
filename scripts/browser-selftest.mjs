import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PORT = 4185;
const URL = `http://127.0.0.1:${PORT}${process.env.BASE_PATH || '/'}`;
const CHROME_PATH =
  process.env.CHROME_PATH ||
  '/home/hassane/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';
const SHOTS_DIR = path.resolve('tmp-qa-shots');

fs.mkdirSync(SHOTS_DIR, { recursive: true });

function startPreview() {
  return new Promise((resolve, reject) => {
    const proc = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const timer = setTimeout(() => reject(new Error('vite preview timeout')), 12000);
    proc.stdout.on('data', (d) => {
      if (d.toString().includes(String(PORT))) {
        clearTimeout(timer);
        resolve(proc);
      }
    });
    proc.stderr.on('data', (d) => {
      const s = d.toString();
      if (s.includes('EADDRINUSE')) {
        clearTimeout(timer);
        reject(new Error(`Port ${PORT} already in use`));
      }
    });
  });
}

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERT FAILED: ${msg}`);
}

async function run() {
  const preview = await startPreview();
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const summary = { viewports: {}, checks: 0, passed: 0 };
  const pass = (label) => {
    summary.checks += 1;
    summary.passed += 1;
    console.log(`PASS: ${label}`);
  };

  try {
    // 1. Desktop Viewports: 1440x900, 1366x768, 1280x720
    for (const vp of [
      { name: '1440x900', width: 1440, height: 900, hasPinShowcase: true },
      { name: '1366x768', width: 1366, height: 768, hasPinShowcase: true },
      { name: '1280x720', width: 1280, height: 720, hasPinShowcase: false },
    ]) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      const consoleErrors = [];
      const consoleWarnings = [];
      const failedReqs = [];
      const externalFontReqs = [];
      const allMp4Reqs = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
        if (msg.type() === 'warning') consoleWarnings.push(msg.text());
      });
      page.on('pageerror', (err) => consoleErrors.push(err.message));
      page.on('requestfailed', (req) => {
        if (!req.url().startsWith('blob:')) failedReqs.push(`${req.method()} ${req.url()}`);
      });
      page.on('request', (req) => {
        const u = req.url();
        if (u.includes('fonts.googleapis') || u.includes('fonts.gstatic')) externalFontReqs.push(u);
        if (u.includes('.mp4')) allMp4Reqs.push({ url: u, t: Date.now() });
      });

      await page.goto(URL, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(150);

      // Verify zero eager MP4 at initial load / first paint
      // Only the small lite hero tier may start right after the poster; nothing heavy at first paint.
      const mp4AtLoad = allMp4Reqs.filter((r) => !r.url.includes('hero-scrub-lite.mp4'));
      assert(mp4AtLoad.length === 0, `${vp.name}: expected only hero-scrub-lite.mp4 at initial load, got ${mp4AtLoad.map((r) => r.url)}`);
      pass(`${vp.name}: only the small hero lite tier loads at first paint (no heavy mp4)`);

      // Verify H1 visible immediately at p = 0
      const h1Check = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        const b1 = document.getElementById('scene-01-hero-approach');
        const r = h1.getBoundingClientRect();
        return {
          text: h1.textContent.trim(),
          h1Opacity: Number(getComputedStyle(h1).opacity),
          b1Opacity: Number(getComputedStyle(b1).opacity),
          top: r.top,
          bottom: r.bottom,
          hasNonBreakingHyphen: h1.innerHTML.includes('\u2011') || h1.textContent.includes('\u2011'),
        };
      });
      assert(h1Check.b1Opacity >= 0.99 && h1Check.h1Opacity >= 0.99, `${vp.name}: H1 not visible at p=0`);
      assert(h1Check.top >= 0 && h1Check.bottom <= vp.height, `${vp.name}: H1 outside initial viewport`);
      assert(h1Check.hasNonBreakingHyphen, `${vp.name}: missing non-breaking hyphen in Ice-Cold`);
      pass(`${vp.name}: H1 immediately visible at p=0 (${Math.round(h1Check.top)}..${Math.round(h1Check.bottom)}px)`);

      if (vp.name === '1440x900') {
        await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop-1440-00.png') });
      }

      // Wait for deferred idle hero-scrub fetch & verify scrubbing
      await page.waitForFunction(() => document.getElementById('hero')?.classList.contains('scrub-ready'), {
        timeout: 15000,
      });
      pass(`${vp.name}: hero reached scrub-ready`);

      // Full-quality tier is swapped in the background after the lite tier is scrubbing.
      await page.waitForFunction(() => window.__CC_HERO__?.tier === 'hd', { timeout: 20000 });
      const swapped = await page.evaluate(() => {
        const vids = document.querySelectorAll('#hero video');
        const v = document.getElementById('hero-video');
        return { count: vids.length, hasId: !!v, ready: v?.readyState, w: v?.videoWidth };
      });
      assert(swapped.count === 1 && swapped.hasId && swapped.w === 1280, `${vp.name}: HD swap left ${JSON.stringify(swapped)}`);
      pass(`${vp.name}: HD tier swapped in (one hero video, ${swapped.w}px wide)`);

      const scrollMax = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);

      // Scroll through 25%, 50%, 75%, 100% and check overflow + moments + screenshots
      for (const frac of [0.25, 0.5, 0.75, 1.0]) {
        await page.evaluate((y) => window.scrollTo(0, y), Math.round(scrollMax * frac));
        await page.waitForTimeout(650);
        const ov = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
        assert(ov, `${vp.name}: horizontal overflow at scroll ${frac * 100}%`);
        if (vp.name === '1440x900') {
          await page.screenshot({ path: path.join(SHOTS_DIR, `desktop-1440-${Math.round(frac * 100)}.png`) });
        }
      }
      pass(`${vp.name}: zero horizontal overflow across 0/25/50/75/100%`);

      // Test hero scrub seek accuracy at p ~ 0.5 and return to 0.1
      await page.evaluate(() => {
        const hero = document.getElementById('hero');
        const range = hero.getBoundingClientRect().height - innerHeight;
        window.scrollTo(0, Math.round(range * 0.52));
      });
      await page.waitForFunction(
        () => {
          const t = document.getElementById('hero-video')?.currentTime ?? 0;
          return t > 2.0 && t < 6.5;
        },
        { timeout: 3000 }
      );
      const midTime = await page.evaluate(() => document.getElementById('hero-video').currentTime);
      assert(midTime > 2.0 && midTime < 6.5, `${vp.name}: hero video did not scrub to middle (t=${midTime})`);
      pass(`${vp.name}: hero video scrubbed cleanly (mid currentTime=${midTime.toFixed(2)}s)`);

      // Craft wipe milestones opacity & frost interaction
      await page.locator('#craft-wipe').scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const milestones = await page.evaluate(() =>
        [...document.querySelectorAll('.milestone-item')].map((el) => Number(getComputedStyle(el).opacity))
      );
      assert(milestones.length === 4 && milestones.every((o) => o === 1), `${vp.name}: milestones opacity=${milestones}`);
      pass(`${vp.name}: all 4 heritage milestones visible (opacity 1)`);

      const initialAlpha = await page.evaluate(() => {
        const c = document.getElementById('frost-canvas');
        const ctx = c.getContext('2d');
        const d = ctx.getImageData(Math.floor(c.width / 2), Math.floor(c.height / 2), 1, 1).data;
        return d[3] / 255;
      });
      assert(initialAlpha >= 0.45, `${vp.name}: frost coat too faint (${initialAlpha.toFixed(2)})`);
      await page.click('#frost-toggle-btn');
      await page.waitForTimeout(200);
      const frostText = await page.textContent('#frost-status');
      assert(frostText.includes('37°F Frost Cleared'), `${vp.name}: frost toggle failed (${frostText})`);
      pass(`${vp.name}: frost wipe coat alpha=${initialAlpha.toFixed(2)} and keyboard clear works`);

      // Showcase CTAs reachability & chapter rail zero-overlap
      await page.locator('#showcase').scrollIntoViewIfNeeded();
      await page.waitForTimeout(450);
      await page.click('#tab-zero-sugar');
      await page.waitForTimeout(350);
      if (vp.name === '1366x768' || vp.name === '1280x720') {
        await page.screenshot({ path: path.join(SHOTS_DIR, `showcase-${vp.name}-zero-sugar.png`) });
      }
      const showcaseCheck = await page.evaluate(() => {
        const orderBtn = document.getElementById('showcase-order-btn').getBoundingClientRect();
        const nutBtn = document.getElementById('showcase-nutrition-toggle').getBoundingClientRect();
        const col = document.querySelector('.showcase-editorial-col').getBoundingClientRect();
        const rail = document.getElementById('chapter-rail')?.getBoundingClientRect();
        return {
          orderBottom: orderBtn.bottom,
          nutBottom: nutBtn.bottom,
          innerHeight,
          colRight: col.right,
          railLeft: rail?.left ?? 9999,
          railWidth: rail?.width ?? 0,
        };
      });
      assert(showcaseCheck.orderBottom <= showcaseCheck.innerHeight, `${vp.name}: Order CTA clipped (${showcaseCheck.orderBottom} > ${showcaseCheck.innerHeight})`);
      assert(showcaseCheck.nutBottom <= showcaseCheck.innerHeight, `${vp.name}: Show nutrition clipped (${showcaseCheck.nutBottom} > ${showcaseCheck.innerHeight})`);
      if (showcaseCheck.railWidth > 0) {
        assert(showcaseCheck.railLeft > showcaseCheck.colRight + 20, `${vp.name}: chapter rail overlaps showcase col`);
      }
      pass(`${vp.name}: Showcase CTAs inside viewport (${Math.round(showcaseCheck.nutBottom)} <= ${vp.height}) and rail clear`);

      // Moments zero-empty-gap check
      await page.locator('#moments').scrollIntoViewIfNeeded();
      await page.waitForTimeout(450);
      const momentsGaps = await page.evaluate(() =>
        [...document.querySelectorAll('.moment-media-wrap')].map((wrap) => {
          const w = wrap.getBoundingClientRect();
          const img = wrap.querySelector('img').getBoundingClientRect();
          return {
            topGap: Math.max(0, img.top - w.top),
            bottomGap: Math.max(0, w.bottom - img.bottom),
          };
        })
      );
      for (const g of momentsGaps) {
        assert(g.topGap < 2 && g.bottomGap < 2, `${vp.name}: moment image gap top=${g.topGap} bottom=${g.bottomGap}`);
      }
      pass(`${vp.name}: Moments images cover 100% of wraps with zero empty gap`);

      // Locator + Quick-Locator Drawer focus restore
      await page.locator('#locator').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await page.click('[data-sample-zip="30301"]');
      await page.waitForTimeout(200);
      await page.click('#locator-results-list [data-reserve-idx="0"]');
      await page.waitForTimeout(150);
      const statusTxt = await page.textContent('#locator-status-support');
      assert(statusTxt.includes('COOL-1886'), `${vp.name}: reservation code missing`);

      await page.focus('#showcase-order-btn');
      await page.click('#showcase-order-btn');
      await page.waitForTimeout(150);
      const drawerOpen = await page.evaluate(() => document.getElementById('quick-locator-dialog').open);
      assert(drawerOpen, `${vp.name}: drawer did not open`);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      const restored = await page.evaluate(() => document.activeElement?.id === 'showcase-order-btn');
      assert(restored, `${vp.name}: Escape did not restore focus to opener`);
      pass(`${vp.name}: Locator reservation COOL-1886 + Drawer Escape focus restore`);

      assert(externalFontReqs.length === 0, `${vp.name}: external font requests detected`);
      assert(failedReqs.length === 0, `${vp.name}: failed requests: ${failedReqs.join(', ')}`);
      assert(consoleErrors.length === 0, `${vp.name}: console errors: ${consoleErrors.join('; ')}`);
      assert(consoleWarnings.length === 0, `${vp.name}: console warnings: ${consoleWarnings.join('; ')}`);
      pass(`${vp.name}: 0 console errors/warnings, 0 external font requests`);

      summary.viewports[vp.name] = 'ok';
      await context.close();
    }

    // 2. Mobile Touch 390x844
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      });
      const page = await context.newPage();
      const consoleErrors = [];
      const consoleWarnings = [];
      const mp4Reqs = [];
      page.on('console', (m) => {
        if (m.type() === 'error') consoleErrors.push(m.text());
        if (m.type() === 'warning') consoleWarnings.push(m.text());
      });
      page.on('request', (req) => {
        if (req.url().includes('.mp4')) mp4Reqs.push(req.url());
      });

      await page.goto(URL, { waitUntil: 'networkidle' });
      const mobileHero = await page.evaluate(() => {
        const hero = document.getElementById('hero');
        const h1 = document.querySelector('h1');
        const r = h1.getBoundingClientRect();
        return {
          isStatic: hero.classList.contains('scrub-static'),
          h1Opacity: Number(getComputedStyle(h1).opacity),
          h1Bottom: r.bottom,
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      assert(mobileHero.isStatic, '390x844: hero should be scrub-static');
      assert(mobileHero.h1Opacity === 1 && mobileHero.h1Bottom <= 844, '390x844: H1 must be visible in first viewport');
      assert(!mobileHero.overflow, '390x844: horizontal overflow at load');
      assert(mp4Reqs.length === 0, `390x844: mobile should fetch 0 mp4 files, got ${mp4Reqs.length}`);
      await page.screenshot({ path: path.join(SHOTS_DIR, 'mobile-390-00.png') });

      await page.locator('#locator-format').scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      const selectW = await page.evaluate(() => document.getElementById('locator-format').getBoundingClientRect().width);
      assert(selectW >= 280, `390x844: #locator-format select too narrow (${selectW}px)`);
      await page.screenshot({ path: path.join(SHOTS_DIR, 'mobile-390-locator.png') });

      assert(consoleErrors.length === 0, `390x844: console errors: ${consoleErrors.join('; ')}`);
      assert(consoleWarnings.length === 0, `390x844: console warnings: ${consoleWarnings.join('; ')}`);
      pass('390x844 mobile: static hero H1 visible, 0 mp4 fetched, full-width select, 0 console warnings');
      summary.viewports['390x844'] = 'ok';
      await context.close();
    }

    // 3. Reduced Motion 1440x900
    {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const mp4Reqs = [];
      page.on('request', (req) => {
        if (req.url().includes('.mp4')) mp4Reqs.push(req.url());
      });
      await page.goto(URL, { waitUntil: 'networkidle' });
      const rm = await page.evaluate(() => ({
        isStatic: document.getElementById('hero').classList.contains('scrub-static'),
        h1Opacity: Number(getComputedStyle(document.querySelector('h1')).opacity),
        frostCleared: document.getElementById('frost-stage').classList.contains('is-frost-cleared'),
      }));
      assert(rm.isStatic && rm.h1Opacity === 1 && rm.frostCleared, 'reduced-motion state invalid');
      assert(mp4Reqs.length === 0, `reduced-motion fetched mp4: ${mp4Reqs.length}`);
      pass('1440x900 prefers-reduced-motion: scrub-static, 0 mp4, frost pre-cleared');
      summary.viewports['reduced-motion'] = 'ok';
      await context.close();
    }

    console.log(`\nALL PLAYWRIGHT CHECKS PASSED: ${summary.passed}/${summary.checks}`);
  } finally {
    await browser.close();
    preview.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
