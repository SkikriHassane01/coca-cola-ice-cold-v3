# Coca-Cola Ice-Cold V3: Flagship Interactive Scroll-Cinema Landing Page

Upgrade the Coca-Cola Ice-Cold scrolling landing page to V3 — flagship Awwwards-caliber interactive scroll-cinema marketing experience (GSAP ScrollTrigger + Lenis + ScrollScrubEngine + Google Flow).

- **Live:** https://skikrihassane01.github.io/coca-cola-ice-cold-v3/
- **Strategy & Offer:** [docs/strategy-and-offer.md](docs/strategy-and-offer.md)

## Loading speed (slow networks)

- Hero scroll-scrub ships in two tiers: `hero-scrub-lite.mp4` (640x360, ~0.6 MB) starts scrubbing right after the poster; `hero-scrub.mp4` (1280x720, ~2.2 MB) downloads in the background and is swapped in without a visible jump. Links that report 3g keep the lite tier; 2g / Save-Data keep the static poster.
- First paint: an inline ~370-byte blurred JPEG sits behind the real poster; the poster preload matches the format the `<picture>` picks (AVIF).
- Re-encode videos with `node scripts/optimize-media.mjs` (needs `raw_assets/` + ffmpeg). Measure with `node scripts/perf-bench.mjs --dir dist --profile slow4g|fast3g|slow3g` (headless Chromium, throttled network, reports first visual, scrub-ready time, bytes, console errors, failed requests).
