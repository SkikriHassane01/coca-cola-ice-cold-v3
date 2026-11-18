import gsap from 'gsap';
import { FOOTER_COLUMNS } from '../data.js';
import { subscribe, packLabel } from '../state.js';

function renderFooterNav() {
  const nav = document.getElementById('footer-nav');
  if (!nav) return;
  nav.innerHTML = FOOTER_COLUMNS.map(
    (col) => `
      <div>
        <h3 class="footer-col-heading">${col.heading}</h3>
        <ul class="footer-links">
          ${col.links
            .map((l) => {
              const attrs = [
                `href="${l.href}"`,
                l.flavor ? `data-jump-flavor="${l.flavor}"` : '',
                l.format ? `data-jump-format="${l.format}"` : '',
              ]
                .filter(Boolean)
                .join(' ');
              return `<li><a ${attrs}>${l.label}</a></li>`;
            })
            .join('')}
        </ul>
      </div>
    `
  ).join('');
}

export function initChrome() {
  renderFooterNav();

  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobilePanel = document.getElementById('mobile-nav-panel');
  const thumbBar = document.getElementById('mobile-thumb-bar');
  const thumbLabel = document.getElementById('mobile-thumb-label');
  const hero = document.getElementById('hero');
  const railFilament = document.getElementById('chapter-rail-filament');
  const railLinks = [...document.querySelectorAll('.chapter-rail-link')];

  // Mobile thumb bar pack label sync
  subscribe(() => {
    if (thumbLabel) thumbLabel.textContent = `Selected: ${packLabel()}`;
  });

  // Mobile nav toggle
  if (menuBtn && mobilePanel) {
    const closeMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open navigation menu');
      mobilePanel.hidden = true;
    };
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      if (open) closeMenu();
      else {
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', 'Close navigation menu');
        mobilePanel.hidden = false;
      }
    });
    mobilePanel.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });
  }

  // Header scroll glass + mobile thumb-bar visibility + chapter rail progress
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);

    if (thumbBar && hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      thumbBar.classList.toggle('is-visible', heroBottom < 120);
    }

    if (railFilament) {
      const docH = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const frac = Math.min(1, Math.max(0, y / docH));
      railFilament.style.transform = `scaleY(${frac.toFixed(4)})`;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Chapter rail section tracking for below-hero sections (#craft-wipe, #showcase, #moments, #locator, #footer)
  const trackedSections = [
    { el: document.getElementById('craft-wipe'), scene: 'scene-04-condensation-wipe' },
    { el: document.getElementById('showcase'), scene: 'scene-05-flavor-gallery' },
    { el: document.getElementById('moments'), scene: 'scene-06-moments-parallax' },
    { el: document.getElementById('locator'), scene: 'scene-07-chilled-finder' },
    { el: document.getElementById('footer'), scene: 'scene-07-chilled-finder' },
  ].filter((s) => s.el);

  // Chapter rail: single source of truth. Exactly ONE link is active at any scroll position.
  // Inside the hero pin it follows the hero band (published by scenes/hero.js on <section id="hero">);
  // below the hero it follows the last tracked section whose top passed 45% of the viewport.
  const heroBandLinks = railLinks.filter((l) => l.dataset.railBand !== undefined);
  const updateRail = () => {
    if (!railLinks.length) return;
    let activeLink = null;
    const inHero = !hero || hero.getBoundingClientRect().bottom > innerHeight * 0.45;
    if (inHero) {
      const band = String(hero?.dataset.activeBand ?? '0');
      activeLink = heroBandLinks.find((l) => l.dataset.railBand === band) || heroBandLinks[0];
    } else {
      const midY = innerHeight * 0.45;
      let activeScene = trackedSections[0]?.scene;
      for (const item of trackedSections) {
        if (item.el.getBoundingClientRect().top <= midY) activeScene = item.scene;
      }
      activeLink =
        railLinks.find((l) => l.dataset.railBand === undefined && l.dataset.railScene === activeScene) || null;
    }
    railLinks.forEach((link) => {
      const on = link === activeLink;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', updateRail, { passive: true });
  addEventListener('resize', updateRail, { passive: true });
  addEventListener('cc:hero-band', updateRail);
  updateRail();

  // Cursor-lit crimson aura + subtle magnetic CTAs (fine pointer + motion allowed only)
  const aura = document.getElementById('cursor-aura');
  const fineMql = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMql = matchMedia('(prefers-reduced-motion: reduce)');
  if (aura && fineMql.matches && !reducedMql.matches) {
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let rafId = null;

    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      aura.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        tx = e.clientX;
        ty = e.clientY;
        aura.classList.add('is-active');
        const interactive = e.target.closest('a, button, select, input');
        aura.classList.toggle('is-hovering', !!interactive);
        if (rafId === null) rafId = requestAnimationFrame(tick);
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => aura.classList.remove('is-active'));

    // Magnetic CTAs (max ±7px)
    document.querySelectorAll('.cc-btn-magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || reducedMql.matches) return;
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 14;
        const dy = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 10;
        gsap.to(btn, {
          x: Math.max(-7, Math.min(7, dx)),
          y: Math.max(-5, Math.min(5, dy)),
          duration: 0.22,
          ease: 'power2.out',
        });
      });
      btn.addEventListener('pointerleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: 'power3.out' });
      });
    });
  }
}
