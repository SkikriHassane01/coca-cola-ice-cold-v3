import { MEDIA_MANIFEST } from '../data.js';
import { ScrollScrubEngine, band } from '../engine/scrub-engine.js';

export function connectionBlocksMedia() {
  const c = navigator.connection;
  return !!c && (c.saveData === true || /(^|-)2g$/.test(c.effectiveType || ''));
}

/** Slow links keep the small lite tier and skip the full-quality swap. */
export function connectionBlocksUpgrade() {
  const c = navigator.connection;
  return !!c && /(^|-)3g$/.test(c.effectiveType || '');
}

const BAND_RAMP = 0.02;

export function initHeroScene() {
  const hero = document.getElementById('hero');
  const video = document.getElementById('hero-video');
  const posterImg = document.getElementById('hero-poster-img');
  const ring = document.getElementById('hero-loading-ring');
  const band1 = document.getElementById('scene-01-hero-approach');
  const band2 = document.getElementById('scene-02-hero-boundary');
  const band3 = document.getElementById('scene-03-hero-settle');
  const scrimLeft = document.getElementById('scrim-left');
  const scrimBottom = document.getElementById('scrim-bottom');

  if (!hero || !video) return null;

  const setO = (el, v) => el.style.setProperty('opacity', v, 'important');
  const last = { a1: -1, a2: -1, a3: -1, activeBand: -1 };
  const resetLast = () => {
    last.a1 = last.a2 = last.a3 = -1;
  };

  function updateBands(p) {
    // Band 1 is visible immediately at p = 0.00 (ramp only on exit [0.24, 0.28])
    const a1 = band(p, [-0.04, 0.28], BAND_RAMP);
    const a2 = band(p, [0.30, 0.62], BAND_RAMP);
    let a3 = 0;
    if (p > 0.64) {
      const t = Math.min(1, (p - 0.64) / 0.06);
      a3 = t * t * (3 - 2 * t);
    }

    if (Math.abs(a1 - last.a1) > 0.004 && band1) {
      last.a1 = a1;
      setO(band1, a1.toFixed(3));
      band1.style.transform = `translate3d(0, ${((1 - a1) * 14).toFixed(1)}px, 0)`;
      band1.classList.toggle('is-interactive', a1 > 0.2);
      band1.setAttribute('aria-hidden', String(a1 < 0.05));
    }

    if (Math.abs(a2 - last.a2) > 0.004 && band2) {
      last.a2 = a2;
      setO(band2, a2.toFixed(3));
      band2.style.transform = `translate3d(0, ${((1 - a2) * 14).toFixed(1)}px, 0)`;
      band2.setAttribute('aria-hidden', String(a2 < 0.05));
    }

    if (Math.abs(a3 - last.a3) > 0.004 && band3) {
      last.a3 = a3;
      setO(band3, a3.toFixed(3));
      band3.style.transform = `translate3d(0, ${((1 - a3) * 16).toFixed(1)}px, 0)`;
      band3.classList.toggle('is-interactive', a3 > 0.35);
      band3.setAttribute('aria-hidden', String(a3 < 0.05));
    }

    if (scrimLeft) {
      // Deepen local scrim during Band 2 bright splash & Band 1/3 copy
      const leftAlpha = Math.max(0.72, Math.min(1, 0.72 + Math.max(a1, a2, a3) * 0.28));
      scrimLeft.style.setProperty('--scrim-left-alpha', leftAlpha.toFixed(3));
    }
    if (scrimBottom) {
      const bottomAlpha = Math.max(0.32, Math.min(0.98, 0.32 + a2 * 0.66));
      scrimBottom.style.setProperty('--scrim-bottom-alpha', bottomAlpha.toFixed(3));
    }

    const activeBand = p < 0.30 ? 0 : p < 0.64 ? 1 : 2;
    if (activeBand !== last.activeBand) {
      last.activeBand = activeBand;
      // The chapter rail has ONE writer (ui/chrome.js). Hero only publishes its band.
      hero.dataset.activeBand = String(activeBand);
      window.dispatchEvent(new CustomEvent('cc:hero-band', { detail: { band: activeBand } }));
    }
  }

  function syncStateUI(state) {
    if (state === 'static' || state === 'failed') {
      // Static hero keeps Band 1 H1 + CTAs cleanly visible at all times
      if (band1) {
        setO(band1, '1');
        band1.style.transform = 'none';
        band1.classList.add('is-interactive');
        band1.setAttribute('aria-hidden', 'false');
      }
      if (band2) {
        setO(band2, '0');
        band2.setAttribute('aria-hidden', 'true');
      }
      if (band3) {
        setO(band3, '0');
        band3.classList.remove('is-interactive');
        band3.setAttribute('aria-hidden', 'true');
      }
      if (posterImg && state === 'static' && matchMedia('(min-width: 721px)').matches) {
        posterImg.src = MEDIA_MANIFEST.heroEnd.webp;
        posterImg.alt = MEDIA_MANIFEST.heroEnd.alt;
      }
    } else if (state === 'loading') {
      resetLast();
      updateBands(0);
    } else if (state === 'ready') {
      resetLast();
      updateBands(engine.shown);
    }
  }

  const engine = new ScrollScrubEngine({
    video,
    hero,
    src: MEDIA_MANIFEST.heroVideo.src,
    srcLite: MEDIA_MANIFEST.heroVideo.srcLite,
    bytesLite: MEDIA_MANIFEST.heroVideo.bytesLite,
    upgradeBlocked: connectionBlocksUpgrade,
    poster: MEDIA_MANIFEST.heroPoster.webp,
    bytes: MEDIA_MANIFEST.heroVideo.bytes,
    ring,
    blocked: connectionBlocksMedia,
    // The lite tier is small (~0.6 MB): start it as soon as the poster is on screen, no idle wait.
    deferUntilIdle: false,
    onProgress: (p) => {
      updateBands(p);
      if (typeof window !== 'undefined') {
        window.__CC_HERO__ = {
          state: engine.state,
          progress: p,
          currentTime: engine.video.currentTime,
          duration: engine.video.duration,
          tier: engine.tier,
        };
      }
    },
    onTier: () => {
      if (typeof window !== 'undefined' && window.__CC_HERO__) window.__CC_HERO__.tier = engine.tier;
    },
    onState: (s) => {
      syncStateUI(s);
      if (typeof window !== 'undefined') {
        window.__CC_HERO__ = {
          state: s,
          progress: engine.shown,
          currentTime: engine.video.currentTime,
          duration: engine.video.duration,
          tier: engine.tier,
        };
      }
    },
  });

  engine.start();
  syncStateUI(engine.state);
  return engine;
}
