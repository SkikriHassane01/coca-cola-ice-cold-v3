# TEC-271 — Independent visual, motion & craft QA: Coca-Cola Ice-Cold V3

**Verdict: APPROVED (round 2 of max 3)**

Reviewer: Claude Sonnet 5.5 (feedback only; no builder code edited). Builder: Step 3 (TEC-270).
Method: current `dist/` (rebuilt 18:41, verified identical to a fresh `vite build` of `src/`), served by `vite preview`; own Playwright/Chromium (`qa/qa-run.mjs`, `qa/qa-sections.mjs`) at 1440x900, 1366x768, 1280x720, 390x844 (touch) and 1440x900 `prefers-reduced-motion`. Screenshots at scroll 0/25/50/75/100% plus per-section captures were opened and inspected.
Evidence (verified on disk, 54 files): `qa/shots/<viewport>-{000,025,050,075,100}.png` (25 files), `qa/shots/sec-*.png`, `qa/shots/sheet-*.png`, `qa/qa-metrics.json`. Round-1 evidence is kept for comparison in `qa/round1-shots/` and `qa/round1-metrics.json`.

## Round-1 items, re-verified
1. **Craft & Fizz right-column gap: FIXED.** The frost panel is now sticky and stays beside the ledger at 1440/1366/1280 (`sec-*-craft-wipe-{top,mid}.png`, `1280x720-050.png`). It is scaled to the viewport height. No long black column remains.
2. **Chapter rail overlap: FIXED.** Dots only below 1500 px, with a right safe gutter. Measured rail vs. every h1/h2/h3/p/button/img/canvas/input: 0 hits at all 5 scroll stops on all 5 configs (the only earlier hit, the full-bleed hero poster, is background and no longer reports). Dots no longer touch moment images, the frost canvas or the showcase plate.
3. **Moment 1 black void: FIXED (acceptable).** Now a 1:1 top-anchored crop. The ice bucket and cans fill the frame, and the dark bucket body is only the bottom ~20 %, reading as the bucket rather than a black bar.
4. **Moment title line-height: FIXED** ("Cinema & Glass Ritual" wraps tightly at 1366/1280).
5. **Hero scrim: improved.** Sub-copy is legible over the rock/ice at 1440 and 1366.

## What passes (measured, round 2)
- `vitest run` 16/16. Console errors/warnings 0 and failed requests 0 at all 5 configs. Broken images 0. Horizontal overflow none at any stop.
- H1 "Crack Open Ice-Cold Crispness." visible at p=0 on all viewports (1440: y 216–449; 1366: y 193–417; 1280 and 390 confirmed in the p0 screenshots); video is not fetched before first paint.
- Scroll feel: hero video currentTime advances 0 -> ~6.1 s (p25) -> ~7.9 s (p50), and the three hero bands cross-fade. Showcase pins; the frost panel sticks while the ledger scrolls.
- Showcase CTAs (Order Ice-Cold Now / Select for Pickup / Show nutrition) fully inside 1280x720 (`sec-1280x720-showcase-top.png`) and 1366x768. No CTA clipped horizontally anywhere. Mobile sticky "Find Chilled Near You" bar intact.
- No dark-SaaS card repetition: hero, ledger, flavor theatre, moments (three different sizes/offsets) and finder each use a different rhythm. Bricolage + Instrument Serif editorial type; red/obsidian/ice-teal only, no orange seen.
- 390x844: single column, no overflow, hero H1 + CTAs in view, moments stack cleanly. Reduced motion: static complete layout, no pins, H1 + CTAs visible.

## Non-blocking polish (optional, no round needed)
- Moment 1 lower ~20 % is dark bucket interior; a taller-subject plate would be stronger.
- At 390x844 p75 "Reserve Chilled Pack" sits 4 px under the fold edge (the sticky bar overlays it). It is reachable by normal scroll.
- Zero Sugar can pair: keep the right-edge safe-area crop from the Step 2 note in mind if the plate is ever re-cropped.

## Not checked / caveats
- Real wheel/trackpad Lenis inertia and easing were judged from scripted `scrollTo` stops and the video-time readout, not human input.
- Hover/magnetic cursor states, locator form submit and the order drawer were not exercised.
- Only 390x844 was tested on mobile (no taller or smaller phones). No Safari/Firefox engines.
- My `h1` rect readout at 1280/390 was a smooth-scroll timing artifact in the script; the p0 screenshots are the proof.
