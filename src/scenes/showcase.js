import gsap from 'gsap';
import { FLAVORS, FORMATS } from '../data.js';
import { state, subscribe, setFlavor, setFormat, flavor, format } from '../state.js';
import { loadLazyVideo } from '../engine/lazy-video.js';
import { connectionBlocksMedia } from './hero.js';

function renderMediaLayersHTML() {
  return FLAVORS.map(
    (f, idx) => `
      <div
        class="showcase-plate-layer${idx === 0 ? ' is-active' : ''}"
        data-flavor-layer="${f.id}"
      >
        <picture>
          <source type="image/avif" srcset="${f.avif}" />
          <source type="image/webp" media="(max-width: 720px)" srcset="${f.mobileWebp}" />
          <img
            class="showcase-plate-img"
            src="${f.image}"
            alt="${f.alt}"
            width="1376"
            height="768"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <video
          class="showcase-plate-video"
          data-flavor-video="${f.id}"
          data-src="${f.video}"
          preload="none"
          muted
          loop
          playsinline
          aria-hidden="true"
          tabindex="-1"
        ></video>
      </div>
    `
  ).join('');
}

function renderTabsHTML() {
  return FLAVORS.map(
    (f, idx) => `
      <button
        type="button"
        class="flavor-tab"
        role="tab"
        id="tab-${f.id}"
        aria-controls="showcase-spec-panel"
        aria-selected="${idx === 0 ? 'true' : 'false'}"
        tabindex="${idx === 0 ? '0' : '-1'}"
      >
        ${f.tabLabel}
      </button>
    `
  ).join('');
}

function renderFormatButtonsHTML() {
  return FORMATS.map(
    (fm) => `
      <button
        type="button"
        class="format-btn"
        data-format="${fm.id}"
        aria-label="${fm.chipAria}"
        aria-pressed="${fm.id === state.format ? 'true' : 'false'}"
      >
        ${fm.label}
      </button>
    `
  ).join('');
}

export function initShowcaseScene({ lenisRef = null } = {}) {
  const section = document.getElementById('showcase');
  const pinEl = document.getElementById('showcase-pin');
  const mediaStage = document.getElementById('showcase-media-stage');
  const tablist = document.getElementById('flavor-tablist');
  const formatGroup = document.getElementById('format-group');

  if (!section || !pinEl || !mediaStage || !tablist || !formatGroup) return;

  mediaStage.innerHTML = renderMediaLayersHTML();
  tablist.innerHTML = renderTabsHTML();
  formatGroup.innerHTML = renderFormatButtonsHTML();

  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const formatBtns = [...formatGroup.querySelectorAll('[data-format]')];
  const layers = [...mediaStage.querySelectorAll('[data-flavor-layer]')];

  const overlineEl = document.getElementById('sku-overline');
  const titleEl = document.getElementById('sku-title');
  const taglineEl = document.getElementById('sku-tagline');
  const tastingEl = document.getElementById('sku-tasting-line');
  const calEl = document.getElementById('sku-metric-cal');
  const sugarEl = document.getElementById('sku-metric-sugar');
  const ozEl = document.getElementById('sku-metric-oz');
  const packLineEl = document.getElementById('sku-pack-line');
  const orderBtn = document.getElementById('showcase-order-btn');
  const nutToggle = document.getElementById('showcase-nutrition-toggle');
  const nutPanel = document.getElementById('showcase-nutrition-panel');
  const summaryBadgeEl = document.getElementById('sku-summary-badge');
  const nutFactsEl = document.getElementById('sku-nutrition-facts');
  const ingredientsEl = document.getElementById('sku-ingredients');
  const specPanel = document.getElementById('showcase-spec-panel');

  const reducedMql = matchMedia('(prefers-reduced-motion: reduce)');
  let pinTrigger = null;
  let nearViewport = false;
  let lastFlavor = state.flavor;
  let lastFormat = state.format;

  function tweenMetric(el, targetVal, decimals = 0) {
    if (!el) return;
    if (reducedMql.matches) {
      el.textContent = decimals > 0 ? String(targetVal) : String(Math.round(targetVal));
      return;
    }
    const obj = { val: Number(el.textContent) || 0 };
    gsap.to(obj, {
      val: targetVal,
      duration: 0.24,
      ease: 'power2.out',
      onUpdate() {
        el.textContent =
          decimals > 0
            ? obj.val.toFixed(decimals).replace(/\.0$/, '')
            : String(Math.round(obj.val));
      },
    });
  }

  function syncActiveVideo(flavorId) {
    const allowVideo = nearViewport && !reducedMql.matches && !connectionBlocksMedia();
    layers.forEach((layer) => {
      const id = layer.dataset.flavorLayer;
      const vid = layer.querySelector('video');
      const active = id === flavorId;
      layer.classList.toggle('is-active', active);
      if (!vid) return;
      if (active && allowVideo) {
        loadLazyVideo(vid, () => layer.classList.add('has-video'));
      } else {
        vid.pause?.();
      }
    });
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      nearViewport = entry.isIntersecting;
      syncActiveVideo(state.flavor);
    },
    { rootMargin: '250px 0px' }
  );
  io.observe(section);

  function scrollToFlavor(flavorId) {
    if (!pinTrigger) return;
    const idx = FLAVORS.findIndex((f) => f.id === flavorId);
    if (idx < 0) return;
    const ratio = idx / Math.max(1, FLAVORS.length - 1);
    const targetScroll = pinTrigger.start + ratio * (pinTrigger.end - pinTrigger.start);
    const lenis = lenisRef?.();
    if (lenis) {
      lenis.scrollTo(targetScroll, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  }

  nutToggle?.addEventListener('click', () => {
    const open = nutToggle.getAttribute('aria-expanded') === 'true';
    nutToggle.setAttribute('aria-expanded', String(!open));
    if (nutPanel) nutPanel.hidden = open;
    nutToggle.textContent = open ? 'Show nutrition' : 'Hide nutrition';
  });

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      const id = tab.id.replace('tab-', '');
      setFlavor(id);
      scrollToFlavor(id);
    });
    tab.addEventListener('keydown', (e) => {
      let idx = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') idx = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') idx = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') idx = 0;
      else if (e.key === 'End') idx = tabs.length - 1;
      if (idx !== null) {
        e.preventDefault();
        tabs[idx].focus();
        const id = tabs[idx].id.replace('tab-', '');
        setFlavor(id);
        scrollToFlavor(id);
      }
    });
  });

  formatBtns.forEach((btn) => {
    btn.addEventListener('click', () => setFormat(btn.dataset.format));
  });

  document.addEventListener('click', (e) => {
    const fLink = e.target.closest('[data-jump-flavor]');
    if (fLink) setFlavor(fLink.dataset.jumpFlavor);
    const fmLink = e.target.closest('[data-jump-format]');
    if (fmLink) setFormat(fmLink.dataset.jumpFormat);
  });

  subscribe(() => {
    const f = flavor();
    const fm = format();
    const changed = f.id !== lastFlavor || fm.id !== lastFormat;

    section.dataset.flavor = f.id;
    specPanel?.setAttribute('aria-labelledby', `tab-${f.id}`);

    tabs.forEach((t) => {
      const selected = t.id.replace('tab-', '') === f.id;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });

    formatBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.format === fm.id));
    });

    if (overlineEl) overlineEl.textContent = f.badge;
    if (titleEl) titleEl.textContent = f.title;
    if (taglineEl) taglineEl.textContent = f.tagline;
    if (tastingEl) tastingEl.textContent = f.tasting.join(' · ');

    const m = f.metrics[fm.id];
    if (changed) {
      tweenMetric(calEl, m.cal, 0);
      tweenMetric(sugarEl, m.sugar, 0);
      tweenMetric(ozEl, m.flOz, 1);
    } else {
      if (calEl) calEl.textContent = String(m.cal);
      if (sugarEl) sugarEl.textContent = String(m.sugar);
      if (ozEl) ozEl.textContent = String(m.flOz);
    }

    if (packLineEl) {
      packLineEl.innerHTML = `${fm.pack}<span class="sku-pack-sub">${f.formatNotes[fm.id]} · ${f.serve}</span>`;
    }
    if (orderBtn) {
      orderBtn.setAttribute('aria-label', `Order ${f.title} ${fm.label} ice-cold now`);
    }
    if (summaryBadgeEl) summaryBadgeEl.textContent = f.summaryBadge;
    if (nutFactsEl) nutFactsEl.textContent = f.nutrition[fm.id];
    if (ingredientsEl) ingredientsEl.textContent = f.ingredients;

    syncActiveVideo(f.id);
    lastFlavor = f.id;
    lastFormat = fm.id;
  });

  // Height-safe pinned crossfade theatre: ONLY when >= 1024px wide AND >= 760px tall
  const mm = gsap.matchMedia();
  mm.add(
    '(min-width: 64rem) and (min-height: 760px) and (prefers-reduced-motion: no-preference)',
    () => {
      const tween = gsap.to(
        {},
        {
          duration: 1,
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: '+=180%',
            pin: true,
            scrub: 0.6,
            snap: 1 / Math.max(1, FLAVORS.length - 1),
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate(self) {
              if (!self.isActive) return;
              const idx = Math.min(
                FLAVORS.length - 1,
                Math.max(0, Math.round(self.progress * (FLAVORS.length - 1)))
              );
              const nextFlavor = FLAVORS[idx]?.id;
              if (nextFlavor && nextFlavor !== state.flavor) {
                setFlavor(nextFlavor);
              }
            },
          },
        }
      );
      pinTrigger = tween.scrollTrigger;
      return () => {
        pinTrigger = null;
      };
    }
  );
}
