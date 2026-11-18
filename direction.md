# Coca-Cola® Ice-Cold V3 — Creative Direction, Editorial Architecture & 7-Scene Scroll Storyboard

**Mission:** `TEC-266` · **Step:** `1/4` (`TEC-268` — CEO Gate)  
**Token Source of Truth:** [`tokens.css`](./tokens.css)  
**Verbatim Copy Spec:** [`copy.md`](./copy.md)  
**Media & Flow Manifest:** [`flow-manifest.json`](./flow-manifest.json)  
**Upstream Reference (V1 Verified Anchors):** `TEC-248` (`docs/strategy-and-offer.md`, `docs/brief-and-copy.md`)  
**V2 QA Failure Audit:** `TEC-252/site-v2/qa/review.md` & `review-round2.md` (all 12 findings engineered out from day one)

---

## 1. Brand Premise & Conversion Strategy (The Three Ps)

**One Core Idea:** *Craving is a temperature, not a catalog.* Warm cans and sterile dark-mode dashboards kill thirst; Coca-Cola® earns the instant tap when the visitor **scrolls through the chill**—beginning immediately with the flagship headline and action over frosted basalt, descending through suspended ice mist, wiping real condensation off an effervescent pour, auditioning living motion portraits of all four flavors, and locking in chilled local pickup or 60-minute cold delivery in two taps.

### Verified Persona Triad (Inherited from V1 `TEC-248`)
1. **Maya (29) — The Last-Minute Social Host:** Needs ice-cold Original Taste and Zero Sugar multipacks ready before guests arrive (`Host 12-Pack`, `Chilled Nearby Pickup` / `Express Cold Delivery`).
2. **Devon (24) — The Midday 2:30 PM Crave & Reset Buyer:** Rejects flat fountain pours and jittery synthetic energy drinks (`7.5 fl oz Mini` + `Zero Sugar`).
3. **Mateo (36) — The Heritage Collector & Glass Purist:** Seeks the tactile 1915 Contour Glass bottle cold-cap ritual (`8 fl oz Contour Glass 4-Pack`, `1886`–`TODAY` craft ledger).

**Single Conversion Offer:** *The Instant Chilled-Pack Finder & 2-Tap Fulfillment Handoff*—every scene writes directly to shared `activePack` state (`flavor`, `format`, `fulfillmentMode`, `zip`) feeding `#locator` and the Quick-Locator `<dialog>` drawer (`COOL-1886` campaign preview reservation). Zero fabricated prices, fake reviews, health claims, or third-party delivery logos.

---

## 2. Anti-AI-Slop Manifesto & Awwwards Flagship Elevation

V2 functioned mechanically (`ScrollScrubEngine`, frost wipe, locator), **but failed visually as an Awwwards flagship** because it defaulted to a **dark-SaaS card aesthetic**: `Outfit + Inter + JetBrains Mono` typography, repeated `1px`-bordered rounded dark rectangles (`20px–28px` radius cards around milestones, showcase details, tasting tags, telemetry counters, locator metrics, and footer disclosures), and monospace pill badges (`ICE-COLD`, `SCROLL TO GO ICE-COLD`).

Drawing on Awwwards SOTD craft benchmarks (`bulletproof`, `sweet-tape`, `extrafazant` via Awwwards MCP brief—bold graphic typography intersecting full-bleed product photography, editorial serif/grotesk tension, continuous directional scroll choreography, and tactile micro-interactions), V3 enforces **five non-negotiable aesthetic breaks from V2**:

| Slop Pattern (BANNED in V3) | V3 Flagship Editorial Standard (ENFORCED) |
|---|---|
| `Outfit` + `Inter` + `JetBrains Mono` stack | **Self-hosted `.woff2` editorial trio:** `Bricolage Grotesque` (display) + `Instrument Serif` regular/italic (poetic contrast & heritage numerals) + `Instrument Sans` tabular (body & metrics). **Zero monospace fonts anywhere.** |
| Repeated `1px`-bordered dark rounded SaaS cards (`border-radius: 20px–28px`) | **Zero card grids.** Full-bleed edge-to-edge photography/video stages, atmospheric radial scrims, and flush `1px` architectural hairline rules (`--hairline-rule`) dividing open typography. |
| Monospace pill chips (`Velvet Vanilla Bean`, `ICE-COLD`, `Chilled Local Pickup` bordered capsules) | **Typographic cadence:** Middle-dot inline tasting profiles (`Crisp Caramel Depth · Bright Citrus Lift`), crisp `2px` underline active indicators, and uppercase wide-tracked sans eyebrows (`0.16em`). Pill radius (`9999px`) is reserved **exclusively** for high-priority CTA buttons. |
| Single static plates in `#craft-wipe` and `#showcase` | **Multi-stage Flow cinema:** Reused spotless V2 hero scrub (`hero-scrub.mp4`) + **5 newly generated Google Flow cinema clips** across `#craft-wipe` pour macro and all 4 flavor stages in `#showcase`, each gated by `IntersectionObserver` & `prefers-reduced-motion`. |
| Identical boxed card skeletons in consecutive sections | **Varied asymmetric section rhythms:** Pinned full-bleed scrub hero → 42/58 hairline ledger + interactive frost-wipe theatre → full-bleed cross-fading flavor cinema stage → staggered asymmetric 12-column editorial photo triptych → architectural rule-separated utility finder + open broadsheet footer. |

---

## 3. Chromatic Discipline (Zero Orange / Zero Amber / Zero Gold)

All hex values are defined in [`tokens.css`](./tokens.css). **Strict Chromatic Guard:** No hex, RGB, or HSL color anywhere in hue `8°–75°` with saturation `> 10%` in CSS, SVGs, copy, or Flow prompts.

- **Iconic Coca-Cola Red (`#F40009`):** Hero rim illumination, `Instrument Serif` italic emphasis phrases, chapter rail filament (`scaleY`), active underline indicators, large/bold UI (`>= 24px` or `>= 18.67px bold`).
- **AA Small-Text Crimson (`#C80007`, `6.07:1` w/ `#FFFFFF`) & Hover (`#B80006`, `6.91:1`):** Required for `< 18px` crimson-filled buttons and badges. Bright red text on dark obsidian uses `--cc-red-ink` (`#FF525A`, `6.19:1`).
- **Deep Obsidian Grounds (`#0B0B0D`, `#111114`, `#16161B`):** Nocturnal studio canvas (never pure `#000000`).
- **Crisp White (`#FFFFFF`, `19.66:1`) & Ice Silver (`#E8ECEF`, `16.55:1`):** High-contrast editorial display and prose.
- **Cool Slate Metadata (`#B8C0CC` `9.84:1`, `#98A2B0` `7.14:1`):** Strictly passes WCAG AA `>= 4.5:1` over obsidian.
- **Glacial Cyan (`#38BDF8` / `#E0F2FE`):** Condensation mist highlights, `2px solid` focus-visible rings, serve-temperature cues (`36°F–38°F`).
- **Variant Accents:** Cherry (`#D90452` / `#FF4D8D`), Vanilla Cool Lavender-Pearl (`#F4F1FA`, zero yellow cast), Chilled Mint (`#34D399`).

---

## 4. Bespoke Self-Hosted Typography Architecture

External Google Fonts CDN links (`fonts.googleapis.com` / `fonts.gstatic.com` — V2 Finding #8) are **strictly prohibited**. Step 3 MUST install the `@fontsource*` packages below, copy their `.woff2` files into `public/fonts/`, declare `@font-face { font-display: swap; }` in `src/styles/fonts.css`, and `<link rel="preload" as="font" crossorigin>` the primary display + body `.woff2` subsets in `index.html`:

| Role | Font Family & Package | Weights / Styles | Typical Usage |
|---|---|---|---|
| **Display (`--font-display`)** | `Bricolage Grotesque` (`@fontsource-variable/bricolage-grotesque`) | `600`, `700`, `800` | Hero H1 (`--text-hero`), section titles (`--text-h2`), flavor titles (`--text-display`). Optical ink-traps give unmistakable brand stature. |
| **Editorial Serif (`--font-editorial`)** | `Instrument Serif` (`@fontsource/instrument-serif`) | `400` normal & italic | Contrast italic emphasis inside display headlines (`Crispness.`, `an Option.`, `the Frost.`, `Now.`), large milestone years (`1886`, `1915`), chapter numerals (`01`–`07`), `Ice‑Cold` header signature. |
| **Body & Numeric (`--font-body`, `--font-numeric`)** | `Instrument Sans` (`@fontsource-variable/instrument-sans`) | `400`, `500`, `600` (`tabular-nums`) | Navigation, body prose (`65ch` max), tracked eyebrows (`0.16em`), tabular calorie/sugar/distance numerals (`140`, `39g`, `0.6 mi`). |

**Hyphenation Hygiene (V2 Finding #9d):** Always encode `Ice&#8209;Cold` (U+2011 non-breaking hyphen) in display copy and apply `text-wrap: balance` on display headings so `Ice-Cold` never wraps mid-compound.

---

## 5. 7-Scene Scroll Storyboard, Band Map & Calm Headline Zones

The journey runs across **7 tightly orchestrated scenes (`scene-01` through `scene-07`)**. Unlike V2—where scroll `p = 0.00` loaded an empty H1-less frame—**`scene-01` (`Band 1`) renders the primary `<h1>` and both hero CTAs at `opacity: 1` immediately upon initial load (`p = 0.00`)** across every viewport (`1440×900`, `1366×768`, `1280×720`, and `390×844`).

### Scene-by-Scene Architecture

| Scene ID | DOM Anchor | Scroll Span / Pin Mode | Cinema & Visual World | Calm Headline Landing Zone & Layout Rhythm | Entrance / Exit & End-Frame State |
|---|---|---|---|---|---|
| **`scene-01-hero-approach`** | `#hero` (Band 1) | `p: 0.00–0.28` of `440vh` desktop pin (`static` on mobile/RM) | **LCP Poster → Descent (`0.0s–2.2s`):** Opens on `hero-poster.webp` (`hero_start_true.png`) showing frosted basalt ice cliffs with the Contour Glass bottle and red can nestled lower-right in mist. Scroll begins downward glide through drifting nitrogen vapor. | **Left Editorial Zone (`cols 1–5`, `x: 4%–44%`, `opacity: 1` at `p = 0`):** Eyebrow `ICE‑COLD SINCE 1886`, `<h1>` (`Crack Open Ice‑Cold` *`Crispness.`*), 1-line subhead, hairline meta note, Primary CTA (`Find Chilled Near You`), Secondary CTA (`Explore Flavors & Packs`). Protected by calm wet basalt shadow + `--scrim-hero-left`. | **Immediate First Paint (`opacity: 1`, ZERO fade-in delay).** Cross-fades smoothly out at `p: 0.24–0.28` as descent accelerates into mist. Static mobile/RM stays permanently in this state with `hero-end.webp` full-bleed. |
| **`scene-02-hero-boundary`** | `#hero` (Band 2) | `p: 0.30–0.62` of `440vh` desktop pin | **Boundary Crossing (`2.4s–5.0s`):** Camera lens bursts cleanly through suspended crystalline ice spray and cold vapor (`f2_mid.jpg` peak), catching `#F40009` crimson on the left and `#38BDF8` glacial cyan on the right. | **Lower-Left Editorial Pocket (`left: clamp(24px, 5vw, 84px)`, `bottom: 16vh`, `max-width: 15ch`):** Eyebrow `36°F–38°F · 2°C–3°C`, Beat Title (`Warm Is Not` *`an Option.`*), 1-line support. Local `--scrim-hero-left` + `--scrim-hero-bottom` deepen dynamically during `p: 0.30–0.62` to preserve `>= 3.5:1` over bright ice spray! | **Entrance:** `clip-reveal-up` (`clip-path` wipe + `14px` `translate3d`, `--ease-condensation-glide`). Fades cleanly by `p: 0.62` as mist clears. |
| **`scene-03-hero-settle`** | `#hero` (Band 3 — Arrival) | `p: 0.64–1.00` of `440vh` desktop pin | **Composed Rest (`5.1s–7.92s`):** Camera decelerates smoothly to rest on the razor-sharp standing Contour Glass bottle + 12 fl oz red aluminum can (`hero-end.webp` / `hero_end_true.png`) atop wet obsidian slate and crystal ice cubes (`> 96px` below top edge, clear of `64px` sticky header). | **Left Editorial Arrival Lockup (`cols 1–5`, `x: 4%–46%`):** Eyebrow `THE FIRST-SIP SNAP`, Display Title (`Break Through` *`the Frost.`*), 1-line support, and re-surfaced Primary + Secondary CTAs positioned cleanly over calm obsidian basalt left of the bottle (`x: 56%–88%`). | **Entrance:** `stagger-rise` (`y: 16px -> 0`, `55ms` stagger). Holds steady through `p: 0.90–1.00` before `#hero` unpins cleanly into `#craft-wipe`. |
| **`scene-04-condensation-wipe`** | `#craft-wipe` | Unpinned `auto` flow (`min-height: clamp(640px, 86svh, 860px)`) | **Living Macro Pour + Frost Canvas:** Right `58%` stage streams `craft-pour.mp4` (`[Veo 3.1 - Fast]`, conditioned from `plate_craft_pour.png`—deferred via `IntersectionObserver`, `poster="plate-craft-pour.webp"`) behind an upgraded crystalline frost `<canvas>` (`0.56` opacity + procedural frost grain + `backdrop-filter`). | **42/58 Asymmetric Split (ZERO Boxed Cards):** Left `42%` hosts an open **Editorial Heritage Ledger** (`1886`, `1915`, `36°F–38°F`, `TODAY`) separated ONLY by `1px` `--hairline-rule` horizontal lines and flanked by a `2px` vertical `#F40009` scrub filament + delicate self-drawing Contour Bottle SVG trace. Right `58%` is borderless edge-to-edge glass with floating bottom overlay cue (`Drag to clear frost` / `Wipe Frost Clean`). | **Deterministic Visibility (Fixes V2 Finding #1):** Milestones default to `opacity: 1` in CSS; GSAP uses safe subtle `y: 12 -> 0` `fromTo` (`immediateRender: false`) with fallback reveal so text is NEVER trapped at `opacity: 0`. Clearing `>= 60%` unlocks crisp pour video & `37°F Frost Cleared` mint indicator. |
| **`scene-05-flavor-gallery`** | `#showcase` | **Height-Safe Pinned Crossfade Theatre** (`180vh` ONLY when `(min-width: 64rem) and (min-height: 760px)`; unpinned interactive theatre otherwise) | **Full-Bleed Living Flavor Cinema:** Active flavor's Flow video (`flavor-original.mp4`, `flavor-zero-sugar.mp4`, `flavor-cherry.mp4`, `flavor-vanilla.mp4`, each `preload="none"` with crisp WebP poster) occupies the **right 64% edge-to-edge**, seamlessly dissolving left into `#0B0B0D` via `--scrim-showcase-left` and `--flavor-atmosphere`. **Regenerated `plate-pack-original-v3` eliminates V2's white lightbars & black left gap.** | **Open Editorial Spec Stage (`cols 1–5`, ZERO Rounded Card Frame):** Top underline tab strip (`Original Taste`, `Zero Sugar`, `Cherry`, `Vanilla`) + format underline selectors (`7.5 fl oz Mini`, `12 fl oz Can`, `8 fl oz Contour Glass`, `Host 12-Pack`). Left column renders index (`01`), `Coca-Cola® {Flavor}`, italic sensory notes (`Crisp Caramel Depth · Bright Citrus Lift · High Micro-Bubble Bite`), hairline-bounded tabular metrics (`140` Cal / `39g` Sugars / `12 fl oz`), pack line, `Order Ice-Cold Now`, `Select for Pickup`, and compact `Show nutrition` disclosure. | **Viewport Reachability Guarantee (Fixes V2 Findings #2 & #3):** Entire pinned stage is engineered inside `100svh` (`<= 680px` content height) so `Order Ice-Cold Now` and `Show nutrition` NEVER clip at `1280×720` or `1366×768`! Right gutter `--showcase-rail-safe-right` keeps `.chapter-rail` completely off showcase type and media. Scroll scrub (or tab click) snaps smoothly across all 4 flavors. |
| **`scene-06-moments-parallax`** | `#moments` | Unpinned asymmetric editorial triptych | **3 Staggered Full-Bleed Moment Plates:** Reuses V2's crisp `plate_moment_host.webp`, `plate_moment_reset.webp`, and `plate_moment_cinema.webp` in varied editorial ratios (`cols 1–5` tall `4:5` hero moment, `cols 6–9` offset `16:10` reset moment, `cols 10–12` or asymmetric 2-over-1 magazine stagger with crisp `1px` rules below). | **Open Editorial Captions Below Borderless Imagery (ZERO Card Boxes):** Top hairline rule under each photo anchors the tracked badge (`FOR HOSTS & TABLES`), `Bricolage` title, concise 2-line story, paired pack descriptor, and directional link-CTA (`Match This Moment →`). | **Zero Empty Image Gap (Fixes V2 Finding #5):** Every `.moment-media-wrap` uses `overflow: hidden` with explicit `aspect-ratio`, while the inner `<img>` (`height: 120%; top: -10%; object-fit: cover`) travels only `±5%` via GSAP ScrollTrigger—mathematically impossible to reveal a 95–129px empty band at any scroll depth or viewport! |
| **`scene-07-chilled-finder`** | `#locator` + `#footer` | Unpinned conversion stage + semantic broadsheet footer | **Obsidian Cooler Utility + Architectural Broadsheet:** Deep nocturnal stage (`#111114`) with subtle glacial mist glow (`#38BDF8` at `7%` radial opacity). Left `cols 1–5`: Headline (`Get It Ice‑Cold` *`Now.`*), active pack strip, full-width stacked Flavor & Format `<select>` controls, ZIP input + sample city links. Right `cols 6–12`: Underline fulfillment mode tabs + rule-separated result list (`Urban Market Cooler`, `Neighborhood Grocer`, `Express Cold Hub`) with tabular count-up metrics (`0.6 mi`, `15 min`, `37°F`). | **No Boxed SaaS Results or Footer Boxes:** Availability results sit between crisp `1px` `--hairline-rule` dividers (`padding: 20px 0`), with primary white/crimson action pills right-aligned. Footer uses open 3-column navigation + hairline-ruled Nutrition & Accessibility disclosures (zero dark rounded boxes!). | **Mobile Select Fix (Fixes V2 Finding #10c):** `#locator-flavor` and `#locator-format` stack `width: 100%` below `768px` so `"12 fl oz Can (12-Pack)"` never truncates at `390×844`. Quick-Locator `<dialog>` traps focus, closes on `Esc`, and restores focus to its exact trigger (`Finding #10a`). |

---

## 6. Hero Band Map & Four-Layer Video Legibility

| Band | Progress `[a, b]` | Scroll Span (`440vh`) | Active Visual State | Copy Zone & Local Scrim | Entrance |
|---|---|---|---|---|---|
| **Band 1** (`scene-01`) | `[0.00, 0.28]` | `0vh–123vh` (`opacity: 1` at `0vh`) | `hero-poster.webp` → early descent through frosted basalt ice | Left calm column (`cols 1–5`); `--scrim-hero-left` + `--hero-text-shadow` (OFF on buttons) | **Immediate (`opacity: 1` on load)**, `clip-reveal-up` exit at `0.24–0.28` |
| **Band 2** (`scene-02`) | `[0.30, 0.62]` | `132vh–273vh` | Lens pierces suspended ice spray & nitrogen mist (`f2_mid.jpg` peak) | Lower-left pocket; `--scrim-hero-left` + `--scrim-hero-bottom` deepen dynamically on active band | `clip-reveal-up` (`clip-path` + `14px` `translate3d`) |
| **Band 3** (`scene-03`) | `[0.64, 1.00]` | `282vh–440vh` | Settles smoothly onto standing Contour Glass + red can (`hero-end.webp`) | Left editorial column (`cols 1–5`); `--scrim-hero-left`; re-displays Primary & Secondary CTAs | `stagger-rise` (`55ms` stagger, `y: 16px -> 0`) |

**Worst-Frame Audit Requirement (Step 3 & Step 4):** Extract 6fps frames across `[0.30, 0.62]` (specifically around `f2_mid.jpg` bright splash) and verify text contrast behind Band 2 with `--scrim-hero-left` applied is **`>= 3.5:1`** (`>= 4.5:1` on all below-hero copy).

---

## 7. Four Distinct "Wow" Interactions

1. **WOW-1 — Interactive Macro Frost-Wipe (`#craft-wipe`):** Pointer/touch drag erases radial crystalline frost (`rgba(200, 232, 250, 0.56)` + `backdrop-filter: var(--wipe-frost-blur)`) over the living Flow macro cola-pour video (`craft-pour.mp4`). Crossing `60%` dissolves the remaining frost cleanly, sets `37°F Frost Cleared` mint indicator, and activates the vertical `#F40009` heritage filament. Includes `44×44px` keyboard button (`Wipe Frost Clean` / `Reset Frost`); `prefers-reduced-motion` renders cleared immediately.
2. **WOW-2 — Full-Bleed Flavor Cinema Morph (`#showcase`):** Switching flavor tabs (`Original Taste`, `Zero Sugar`, `Cherry`, `Vanilla`) or pack formats (`7.5 fl oz Mini`, `12 fl oz Can`, `8 fl oz Contour Glass`, `Host 12-Pack`) updates `activePack` in `< 16ms`, cross-dissolves the edge-to-edge Flow flavor video (`clip-path` + `--flavor-atmosphere` glow shift), and tweens tabular Calories / Sugars / fl oz numerals smoothly.
3. **WOW-3 — Cursor-Lit Crimson Aura & Magnetic CTAs (`@media (hover: hover) and (pointer: fine)`):** Subtle `rAF`-throttled `16px` ring cursor + `60px` ice-halo casts ambient `--mx`/`--my` lighting across editorial media planes and subtly pulls primary `.cc-btn-magnetic` pill CTAs (`max ±7px`). Completely disabled on touch devices and reduced-motion.
4. **WOW-4 — Safe-Gutter Chapter Index + Quick-Locator Slide-Over `<dialog>`:** Fixed slim right index (`01`–`07`, desktop `>= 1200px` in reserved right gutter, zero overlap on `#showcase`!) with `scaleY` `#F40009` filament + Lenis smooth-scroll jumps; paired with the accessible slide-over Quick-Locator drawer syncing 1:1 with `#locator` and restoring focus on `Escape`.

---

## 8. Deferred Media Loading, Performance & V2 Defect Prevention Matrix

| V2 QA Defect | Root Cause in V2 | V3 Engineering Guard (Mandatory in Step 3 Build) |
|---|---|---|
| **#1 Heritage milestones stuck at `opacity: 0`** | `gsap.from()` ran before layout settled / conflicted with reveal CSS | Default CSS `opacity: 1`; GSAP uses `fromTo(..., {opacity: 1, y: 0}, scrollTrigger)` with `ScrollTrigger.refresh()` after `fonts.ready`. |
| **#2 Showcase CTAs unreachable at `1366×768` & `1280×720`** | Giant boxed panel taller than `768px` inside pinned stage | Compact editorial spec stage fits cleanly inside `100svh` (`<= 680px` content); pinning disabled below `760px` viewport height or `1024px` width. |
| **#3 Chapter rail overlaps `#showcase` at `1366`/`1280`** | Fixed rail overlapped wide horizontal track | Reserve `--showcase-rail-safe-right` padding on `#showcase` AND tuck/hide rail only when `< 1200px` wide; snap cleanly across 4 panels/states. |
| **#4 H1 invisible at `p = 0`** | Band 1 started at `p = 0.04`, opacity `0` at load | Band 1 (`<h1>` + subhead + both CTAs) starts at `p = 0.00` with `opacity: 1` immediately on initial paint across all viewports. |
| **#5 Moments 95–129px dead empty gap under photos** | Image ratio / parallax shift pulled image bottom above wrap | `.moment-media-wrap` enforces `overflow: hidden` + `aspect-ratio`; inner `<img>` is `height: 120%; top: -10%; object-fit: cover`, max travel `±5%`. |
| **#6 Frost wipe too faint (`0.35` alpha)** | Weak frost canvas alpha made plate legible before wipe | Lock frost base fill at `rgba(200, 232, 250, 0.56)` + procedural frost texture + `backdrop-filter: blur(20px)` for dramatic reveal payoff. |
| **#7 Eager 5.3 MB MP4 + 96 mobile frames + unused preload warning** | Engine armed immediately at load & mobile fetched 96 frames | Hero `video` (`preload="none"`) & Blob fetch defer until **after** `poster.decode()` + `requestIdleCallback` (or first scroll intent). Drop `frames-m` & `frames/` completely (mobile uses static `hero-end-640w.webp`!). `<head>` preloads ONLY the matching responsive hero image via `media` query (zero unused preload warnings). Below-hero videos use `preload="none"` + `IntersectionObserver`, streaming max `<= 2.2 MB` per active clip. |
| **#8 Google Fonts external requests** | `<link href="fonts.googleapis.com">` | Self-host `Bricolage Grotesque`, `Instrument Serif`, `Instrument Sans` `.woff2` files in `public/fonts/` with `@font-face { font-display: swap }`. |
| **#9/#10 Copy & A11y nits** | Hyphen wrap, drawer focus loss, mobile select truncation (`152px`) | Use `Ice&#8209;Cold` + `text-wrap: balance`; store & restore `opener.focus()` on `Esc`/close; stack `#locator-flavor` & `#locator-format` `width: 100%` on mobile `< 768px`; keep `"Fulfillment mode"` consistent; single `(12-Pack)` suffix only. |
| **#11/#12 `plate-pack-original` white lightbars & black void** | Inherited V1 white lightbox pillars + negative-space trap | Regenerate `plate_pack_original_v3` via `[Nano Banana 2]` conditioned on V2's clean `hero_end_true.png` (NEVER V1's white-bar image!), continuous wet obsidian slate edge-to-edge. |
