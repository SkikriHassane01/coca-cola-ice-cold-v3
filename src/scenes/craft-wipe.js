import gsap from 'gsap';
import { MILESTONES } from '../data.js';
import { initFrostWipe } from '../interactions/frost-wipe.js';
import { loadLazyVideo } from '../engine/lazy-video.js';
import { connectionBlocksMedia } from './hero.js';

function renderMilestonesHTML() {
  return MILESTONES.map(
    (m) => `
      <li class="milestone-item">
        <div class="milestone-top">
          <span class="milestone-year">${m.year}</span>
          <span class="milestone-stat">${m.stat}</span>
        </div>
        <h3 class="milestone-title">${m.title}</h3>
        <p class="milestone-copy">${m.copy}</p>
      </li>
    `
  ).join('');
}

export function initCraftWipeScene() {
  const section = document.getElementById('craft-wipe');
  const listEl = document.getElementById('milestone-list');
  const stage = document.getElementById('frost-stage');
  const canvas = document.getElementById('frost-canvas');
  const video = document.getElementById('craft-pour-video');
  const toggleBtn = document.getElementById('frost-toggle-btn');
  const progressEl = document.getElementById('frost-progress');
  const statusEl = document.getElementById('frost-status');
  const affordanceEl = document.getElementById('frost-affordance');
  const filamentFill = document.getElementById('craft-filament-fill');
  const bottlePath = document.getElementById('craft-bottle-path');

  if (!section || !listEl) return;

  listEl.innerHTML = renderMilestonesHTML();

  initFrostWipe({
    stage,
    canvas,
    toggleBtn,
    progressEl,
    statusEl,
    affordanceEl,
    onClearChange(cleared) {
      if (filamentFill && cleared) {
        gsap.to(filamentFill, { scaleY: 1, duration: 0.45, ease: 'power2.out' });
      }
    },
  });

  // Deferred Flow pour video playback via IntersectionObserver
  const reducedMql = matchMedia('(prefers-reduced-motion: reduce)');
  if (video && stage) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reducedMql.matches || connectionBlocksMedia()) return;
        if (entry.isIntersecting) {
          loadLazyVideo(video, () => stage.classList.add('has-video'));
        } else if (video.src) {
          video.pause?.();
        }
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(stage);
  }

  // Safe GSAP motion (opacity remains 1 by default in CSS — never trapped at 0!)
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const items = listEl.querySelectorAll('.milestone-item');
    items.forEach((item) => {
      gsap.fromTo(
        item,
        { y: 12 },
        {
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: item,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    if (filamentFill) {
      gsap.fromTo(
        filamentFill,
        { scaleY: 0.2 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );
    }

    if (bottlePath) {
      const len = bottlePath.getTotalLength?.() || 260;
      bottlePath.style.strokeDasharray = String(len);
      gsap.fromTo(
        bottlePath,
        { strokeDashoffset: len * 0.65 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            end: 'center center',
            scrub: 0.4,
          },
        }
      );
    }
  });
}
