import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ScrollScrubEngine, STATIC_GATES, band } from '../src/engine/scrub-engine.js';

describe('band()', () => {
  it('returns 0 outside [a, b] and 1 inside the plateau', () => {
    expect(band(0.02, [0.04, 0.28])).toBe(0);
    expect(band(0.16, [0.04, 0.28])).toBe(1);
    expect(band(0.28, [0.04, 0.28])).toBe(0);
  });

  it('supports Band 1 starting immediately visible at p = 0 when range starts < 0', () => {
    expect(band(0, [-0.04, 0.28], 0.02)).toBe(1);
  });
});

describe('STATIC_GATES', () => {
  it('exposes the 5 canonical static gates matching CSS', () => {
    expect(STATIC_GATES).toEqual([
      '(max-width: 720px)',
      '(orientation: portrait) and (max-width: 1024px)',
      '(orientation: portrait) and (pointer: coarse)',
      '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
      '(prefers-reduced-motion: reduce)',
    ]);
  });
});

describe('ScrollScrubEngine', () => {
  let hero;
  let video;
  let origMatchMedia;
  let origIO;

  beforeEach(() => {
    origMatchMedia = window.matchMedia;
    origIO = globalThis.IntersectionObserver;
    globalThis.IntersectionObserver = class {
      observe() {}
      disconnect() {}
    };
    hero = document.createElement('section');
    hero.getBoundingClientRect = () => ({ top: 0, height: 4000 });
    video = document.createElement('video');
    document.body.appendChild(hero);
  });

  afterEach(() => {
    window.matchMedia = origMatchMedia;
    globalThis.IntersectionObserver = origIO;
    hero.remove();
    vi.restoreAllMocks();
  });

  it('enters scrub-static immediately when reduced-motion gate matches and skips fetch', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    window.matchMedia = (q) => ({
      matches: q === '(prefers-reduced-motion: reduce)',
      media: q,
      addEventListener: () => {},
      removeEventListener: () => {},
    });

    const engine = new ScrollScrubEngine({
      video,
      hero,
      src: '/assets/hero-scrub.mp4',
      poster: '/assets/hero-poster.webp',
    });
    engine.start();

    expect(engine.state).toBe('static');
    expect(hero.classList.contains('scrub-static')).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
    engine.destroy();
  });

  it('defers video fetch past initial start() when deferUntilIdle is enabled until triggerLoad or scroll', async () => {
    window.matchMedia = (q) => ({
      matches: false,
      media: q,
      addEventListener: () => {},
      removeEventListener: () => {},
    });
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('abort'));
    const origImage = globalThis.Image;
    globalThis.Image = class {
      decode() { return Promise.resolve(); }
      set src(_) { queueMicrotask(() => this.onload?.()); }
    };

    const engine = new ScrollScrubEngine({
      video,
      hero,
      src: '/assets/hero-scrub.mp4',
      poster: '/assets/hero-poster.webp',
      deferUntilIdle: true,
    });
    engine.start();

    // Immediately after start(), video must NOT have started fetching yet
    expect(fetchSpy).not.toHaveBeenCalled();

    // Scrolling wakes the deferred loader immediately
    window.dispatchEvent(new Event('scroll'));
    await new Promise((r) => setTimeout(r, 25));
    globalThis.Image = origImage;

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    engine.destroy();
  });
});
