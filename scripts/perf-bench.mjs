#!/usr/bin/env node
/**
 * perf-bench.mjs — measure load speed of a built site on a throttled network (headless Chromium).
 *
 *   node scripts/perf-bench.mjs [--dir dist] [--base /] [--profile slow4g|fast3g|slow3g|none] [--runs 1] [--url https://live-site/]
 *
 * Reports: transferred bytes, first visual (LCP), time until the hero scrub is ready
 * (window.__CC_HERO__.state === 'ready'), console errors and failed requests.
 * Exit code 1 when there is a console error or a failed request.
 */
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';

const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf(`--${n}`); return i === -1 ? d : argv[i + 1]; };
const DIR = flag('dir', 'dist');
const BASE = flag('base', '/');
const PROFILE = flag('profile', 'slow4g');
const RUNS = Number(flag('runs', 1));
const LIVE = flag('url', '');
const PORT = Number(flag('port', 4190));
const CHROME_PATH = process.env.CHROME_PATH || '/home/hassane/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';

// bytes/s, latency ms (Lighthouse-style presets)
const PROFILES = {
  none: null,
  slow4g: { latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 },
  fast3g: { latency: 300, downloadThroughput: (700 * 1024) / 8, uploadThroughput: (300 * 1024) / 8 },
  slow3g: { latency: 400, downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8 },
};

function startPreview() {
  return new Promise((resolve, reject) => {
    const p = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort', '--outDir', DIR, '--base', BASE], { stdio: ['ignore', 'pipe', 'pipe'] });
    const t = setTimeout(() => reject(new Error('preview timeout')), 15000);
    p.stdout.on('data', (d) => { if (d.toString().includes(String(PORT))) { clearTimeout(t); resolve(p); } });
    p.stderr.on('data', (d) => { if (d.toString().includes('EADDRINUSE')) { clearTimeout(t); reject(new Error('port in use')); } });
  });
}

const preview = LIVE ? { kill() {} } : await startPreview();
let failed = false;
try {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });
  for (let run = 1; run <= RUNS; run++) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    const failedReqs = [];
    let bytes = 0;
    const byType = {};
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('requestfailed', (r) => { if (r.url().startsWith('blob:')) return; failedReqs.push(`${r.url()} ${r.failure()?.errorText}`); });
    page.on('response', (r) => { if (r.status() >= 400) failedReqs.push(`${r.url()} HTTP ${r.status()}`); });
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; });
    cdp.on('Network.responseReceived', (e) => { byType[e.type] = (byType[e.type] || 0); });
    const reqSize = new Map();
    cdp.on('Network.requestWillBeSent', (e) => reqSize.set(e.requestId, e.type));
    cdp.on('Network.loadingFinished', (e) => { const t = reqSize.get(e.requestId) || 'Other'; byType[t] = (byType[t] || 0) + e.encodedDataLength; });
    const prof = PROFILES[PROFILE];
    if (prof) await cdp.send('Network.emulateNetworkConditions', { offline: false, ...prof });

    await page.addInitScript(() => {
      window.__perf = { lcp: 0, fcp: 0 };
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__perf.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') window.__perf.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
    });

    const t0 = Date.now();
    await page.goto(LIVE || `http://127.0.0.1:${PORT}${BASE}`, { waitUntil: 'load', timeout: 180000 });
    const loadMs = Date.now() - t0;
    // Simulate a visitor who starts scrolling right away (this also wakes the deferred hero fetch)
    await page.evaluate(() => window.scrollBy(0, 40));
    let readyMs = null;
    let hdMs = null;
    const deadline = Date.now() + 240000;
    while (Date.now() < deadline) {
      const s = await page.evaluate(() => ({ st: window.__CC_HERO__?.state ?? null, tier: window.__CC_HERO__?.tier ?? null }));
      if (s.st === 'ready' && readyMs === null) readyMs = Date.now() - t0;
      if (s.st === 'ready' && (s.tier === 'hd' || s.tier == null) && readyMs !== null) { hdMs = Date.now() - t0; break; }
      if (s.st === 'failed' || s.st === 'static') { readyMs = readyMs ?? -1; break; }
      if (readyMs !== null && Date.now() - t0 - readyMs > 45000) break; // HD upgrade skipped (slow link) or very slow
      await page.waitForTimeout(200);
    }
    const perf = await page.evaluate(() => window.__perf);
    const row = {
      run, profile: PROFILE, loadEventMs: loadMs, fcpMs: Math.round(perf.fcp), lcpMs: Math.round(perf.lcp),
      scrubReadyMs: readyMs, scrubHdMs: hdMs, transferKB: Math.round(bytes / 1024),
      byTypeKB: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)])),
      consoleErrors: errors.length, failedRequests: failedReqs.length,
    };
    console.log(JSON.stringify(row));
    if (errors.length) console.log('console errors:', errors);
    if (failedReqs.length) console.log('failed requests:', failedReqs);
    if (errors.length || failedReqs.length) failed = true;
    await ctx.close();
  }
  await browser.close();
} finally {
  preview.kill();
}
process.exit(failed ? 1 : 0);
