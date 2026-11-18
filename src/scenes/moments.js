import gsap from 'gsap';
import { MOMENTS } from '../data.js';
import { setPack } from '../state.js';

function renderMomentsHTML() {
  return MOMENTS.map(
    (m, idx) => `
      <article class="moment-entry moment-entry--${idx + 1}" id="${m.id}">
        <div class="moment-media-wrap">
          <picture>
            <source type="image/avif" srcset="${m.avif}" />
            <source type="image/webp" media="(max-width: 720px)" srcset="${m.mobileWebp}" />
            <img
              class="moment-media-img"
              src="${m.image}"
              alt="${m.alt}"
              width="1376"
              height="768"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
        <div class="moment-caption">
          <span class="moment-overline">${m.badge}</span>
          <h3 class="moment-title">${m.title}</h3>
          <p class="moment-story">${m.story}</p>
          <p class="moment-paired">${m.paired}</p>
          <button
            type="button"
            class="cc-link-action"
            data-moment-match="${m.id}"
            aria-label="${m.aria}"
          >
            ${m.cta} &rarr;
          </button>
        </div>
      </article>
    `
  ).join('');
}

export function initMomentsScene({ openQuickDrawer = null } = {}) {
  const container = document.getElementById('moments-triptych');
  if (!container) return;

  container.innerHTML = renderMomentsHTML();

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-moment-match]');
    if (!btn) return;
    const m = MOMENTS.find((item) => item.id === btn.dataset.momentMatch);
    if (!m) return;
    setPack(m.flavor, m.format);
    if (openQuickDrawer) {
      openQuickDrawer(btn);
    } else {
      document.getElementById('locator')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Safe ±4% vertical parallax inside 120%-tall image container (mathematically zero gap)
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const wraps = container.querySelectorAll('.moment-media-wrap');
    wraps.forEach((wrap) => {
      const img = wrap.querySelector('.moment-media-img');
      if (!img) return;
      gsap.fromTo(
        img,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
  });
}
