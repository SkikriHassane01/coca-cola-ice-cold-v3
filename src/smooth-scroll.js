import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

let lenis = null;

export const getLenis = () => lenis;

/** Lenis smooth scroll wired into GSAP's ticker. Skipped under prefers-reduced-motion. */
export function initSmoothScroll() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/** In-page anchor links scroll through Lenis (or natively when reduced-motion is on). */
export function initAnchors() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = hash === '#top' ? document.body : document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(hash === '#top' ? 0 : target, { duration: 1.0, offset: 0 });
    } else {
      target.scrollIntoView({ block: 'start' });
    }
    history.replaceState(null, '', hash);
    if (target.tabIndex < 0 && hash !== '#top') target.setAttribute('tabindex', '-1');
    target.focus?.({ preventScroll: true });
  });
}
