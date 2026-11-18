import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmoothScroll, initAnchors, getLenis } from './smooth-scroll.js';
import { initHeroScene } from './scenes/hero.js';
import { initCraftWipeScene } from './scenes/craft-wipe.js';
import { initShowcaseScene } from './scenes/showcase.js';
import { initMomentsScene } from './scenes/moments.js';
import { initLocator } from './locator.js';
import { initChrome } from './ui/chrome.js';

gsap.registerPlugin(ScrollTrigger);

initSmoothScroll();
initAnchors();

const locatorApi = initLocator();
initChrome();
initHeroScene();
initCraftWipeScene();
initShowcaseScene({ lenisRef: getLenis });
initMomentsScene({ openQuickDrawer: locatorApi?.openQuickDrawer });

document.fonts?.ready.then(() => {
  ScrollTrigger.refresh();
});
