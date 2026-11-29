# Coca-Cola Ice-Cold V3

Interactive scroll-cinema landing page built with GSAP ScrollTrigger, Lenis smooth scrolling, and a two-tier scroll-scrubbing video engine.

[![Coca-Cola Ice-Cold V3 Preview](docs/preview.gif)](https://skikrihassane01.github.io/coca-cola-ice-cold-v3/)

- **Live Demo:** https://skikrihassane01.github.io/coca-cola-ice-cold-v3/
- **Strategy & Offer:** [docs/strategy-and-offer.md](docs/strategy-and-offer.md)

## Highlights

- **Scroll-Scrubbed Hero Cinema:** Two-tier adaptive video (`hero-scrub-lite.mp4` 640×360 for instant scrub, upgrading in the background to `hero-scrub.mp4` 1280×720; 2G/Save-Data fall back to the AVIF poster with an inline LQIP).
- **Interactive Craft & Frost Layer:** Drag-to-clear condensation reveal, flavor & pack explorer, and chapter-rail scroll navigation.
- **Performance Benchmarked:** Tuned for fast first paint and Smooth 4G/3G scrub readiness (`node scripts/perf-bench.mjs --dir dist --profile slow4g`).

## Stack

- Vite
- GSAP + ScrollTrigger
- Lenis
- Vitest + Playwright

## Local Development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```
