# Coca-Cola Ice-Cold V3

An interactive scroll-cinema marketing experience for Coca-Cola Ice-Cold, built with **GSAP ScrollTrigger**, **Lenis**, and a two-tier adaptive video-scrubbing engine.

**[Live Demo](https://skikrihassane01.github.io/coca-cola-ice-cold-v3/)** · **[Strategy & Offer](docs/strategy-and-offer.md)**

![Coca-Cola Ice-Cold V3 Preview](docs/preview.gif)

## Highlights

- **Scroll-Scrubbed Hero Cinema** — Smooth frame-accurate video scrubbing synchronized with Lenis smooth scroll and GSAP timelines.
- **Two-Tier Adaptive Media** — Instant blurred LQIP + AVIF poster on first paint, `hero-scrub-lite.mp4` (~0.6 MB) for fast scrub-ready playback, and background upgrade to full `hero-scrub.mp4` (~2.2 MB) on fast connections.
- **Chapter Rail & Responsive Layout** — Synchronized chapter navigation across desktop, tablet, and mobile viewports.

## Tech Stack

- **Core:** Vite, Vanilla JS (ES Modules), CSS Design Tokens
- **Motion:** GSAP (`ScrollTrigger`), Lenis
- **Quality & Performance:** Vitest, Playwright, custom network-throttled perf bench

## Run Locally

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npm run build
npm run preview
```

Run tests:

```bash
npm test
```
