# Coca-Cola Marketing Landing Page — Campaign Strategy, Audience & Conversion Architecture

**Issue:** `TEC-244` (Mission `TEC-243`, Step 1/6)  
**Downstream Consumers:** Agent #2 (`docs/brief-and-copy.md`), Agent #3 (`docs/design-system.md`), Agent #4 (`public/assets/`), Agent #5 (`index.html`, `src/`), Agent #6 (`qa/qa-report.md`)  
**Brand Kit Alignment:** Structured around the Three Ps (*Person, Pain, Promise*), concrete single-offer conversion architecture, and verified-facts-only guardrails.

---

## 1. Strategic Positioning & The Three Ps

### 1.1 Core Positioning Statement
> For **urban social hosts, afternoon crave-reset buyers, and tactile heritage purists** who want an unmistakable ice-cold refreshment ritual without settling for warm multipacks, flat fountain pours, or medicinal energy drinks, **Coca-Cola®** is the **iconic carbonated refreshment brand** that delivers **crisp micro-bubble fizz and balanced caramel-citrus taste across Original Taste, Zero Sugar, Mini Cans, and Contour Glass—ready to locate chilled or order in two taps**, unlike generic sparkling beverages or unchilled bulk grocery listings.

### 1.2 What This Campaign Is NOT
- **Not a corporate heritage museum:** Storytelling exists solely to validate taste craft and drive immediate pack selection or local chilled-pickup conversion.
- **Not a functional wellness or energy drink:** Never claim focus boosts, electrolytes, hydration superiority, vitamin benefits, or weight-loss outcomes.
- **Not a "targets everyone" lifestyle collage:** Every section speaks to one of three concrete purchase moments (hosting, midday reset, or glass-bottle ritual).
- **Not a dead-end brochure:** Every product showcase card and moment card wires directly into an active SKU state in the Instant Chilled-Pack Finder & Order Flow.

### 1.3 The Real Market Opportunity
Most beverage landing pages separate brand emotion (hero video/story) from utility (finding where to buy it cold right now). Bridging **sensory appetite appeal** (frost condensation, ice clink, `#F40009` on obsidian contrast) directly to a **state-synced Chilled-Pack Finder** collapses the gap between craving and checkout.

---

## 2. Target Personas, Three Ps & Conversion Triggers

Each persona carries its own distinct *Person / Pain / Promise* triad—never averaged together.

### Persona A — Maya (29): The Last-Minute Social Host
- **Three Ps:**
  - **Person:** Urban/suburban host preparing a Friday dinner, game night, or backyard cookout within 2 hours of guests arriving.
  - **Pain:** *"Warm 12-packs take hours to chill, and guessing which nearby store actually stocks both Original Taste and Zero Sugar Mini Cans wastes a whole errand."*
  - **Promise:** *"Lock in ice-cold Original Taste and Zero Sugar multi-packs from a verified nearby pickup or 60-minute cold-delivery option in two taps."*
- **Emotional Refreshment Triggers:** Generous hospitality, table pride, shared toast moments, sensory cue of frost-beaded cans and clinking glass over ice.
- **Primary Objections & Page Resolutions:**
  1. *"Will it actually be cold when guests arrive?"* -> Highlight **Chilled Cooler Pickup** & **Cold-Packed Delivery** fulfillment tabs in Section 5.
  2. *"Half my guests drink Zero Sugar."* -> Interactive **Zero Sugar** & **Host Variety Pack** toggles in Section 2 with side-by-side taste parity.
  3. *"Checkout takes too many steps."* -> Pre-selected SKU state carries straight from Showcase/Moments into Section 5 ZIP lookup.

### Persona B — Devon (24): The Midday Crave & Reset Buyer
- **Three Ps:**
  - **Person:** Commuter, designer, or desk worker hitting the 2:30 PM slump who wants a crisp sensory reset between deep-work blocks.
  - **Pain:** *"Fountain drinks go flat in ten minutes, warm vending cans kill the craving, and synthetic energy drinks leave me wired and jittery."*
  - **Promise:** *"Get that sharp, ice-cold first-sip snap—whether grabbing a single chilled bottle nearby or keeping 7.5 fl oz Mini Cans ready in the fridge."*
- **Emotional Refreshment Triggers:** Audible *psssht* cap/tab crack, micro-bubble effervescence hitting the palate, condensation sheen, crisp visual contrast against a dark afternoon screen.
- **Primary Objections & Page Resolutions:**
  1. *"A full 12 fl oz can feels like too much sugar mid-afternoon."* -> Spotlight **7.5 fl oz Mini Cans** and **Coca-Cola® Zero Sugar** as dedicated filter pills in Section 2.
  2. *"I want one cold right now, not a pallet next Tuesday."* -> Primary hero CTA (**Find Chilled Near You**) prioritizes immediate walk-in/express pickup over multi-day shipping.

### Persona C — Mateo (36): The Heritage Collector & Glass-Bottle Purist
- **Three Ps:**
  - **Person:** Design-conscious enthusiast buying for weekend cinema nights, dinner-host gifting, or seasonal edition collecting.
  - **Pain:** *"Plastic bottles mute the fizz and feel disposable, and finding 8 fl oz Contour Glass 4-packs or limited seasonal drops online usually leads to dead links."*
  - **Promise:** *"Experience the 1915 Contour Glass silhouette—engineered to preserve peak carbonation—plus direct availability checks for glass packs and limited drops."*
- **Emotional Refreshment Triggers:** Heavy cold glass in hand, metal crown cap ritual, timeless Spencerian script craft, nostalgia elevated by modern obsidian editorial framing.
- **Primary Objections & Page Resolutions:**
  1. *"Where do I actually find glass bottles near me?"* -> Dedicated **8 fl oz Contour Glass** format chip in Section 2 wired directly to Section 5 availability filtering.
  2. *"Is this authentic brand craft or generic promo?"* -> Section 3 (**Craft & Fizz Timeline**) anchors the 1915 contour glass origin and `36°F–38°F` serve standard.

---

## 3. Concrete Campaign Offer & CTA Hierarchy

### 3.1 Primary Offer: **The Instant Chilled-Pack Finder & 2-Tap Fulfillment Handoff**
- **Mechanism:** User selects their pack/flavor anywhere on the page (or keeps the default *Coca-Cola® Original Taste — 12-Pack / Contour Glass*), enters a ZIP code or taps **Use My Location**, picks one of three fulfillment modes (**Chilled Nearby Pickup**, **Express Cold Delivery**, or **Limited Variety Drop**), and completes a clean 2-tap reservation/checkout handoff.
- **Why This Offer Wins:** Converts both immediate physical craving (Personas A & B) and hard-to-find format intent (Persona C) without fabricating fake e-commerce pricing or unapproved retailer logos.

### 3.2 CTA Hierarchy (Strict Rules)
| Slot | Exact CTA Intent / Label Direction | Behavior |
|---|---|---|
| **Primary CTA (Hero, Sticky Bar, Section 5)** | **Find Chilled Near You** *(or **Order Ice-Cold Now** on active SKU cards)* | Focuses/scrolls smoothly to `#locator` (or opens quick-locator drawer) with the currently selected SKU pre-loaded into the ZIP search. |
| **Secondary CTA (Hero)** | **Explore Flavors & Packs** | Smooth-scrolls to `#showcase` and highlights the Flavor & Format filter controls. |
| **Card-Level Micro-CTA (Sections 2 & 4)** | **Select for Pickup** / **Match This Moment** | Updates shared active-SKU state (`selectedFlavor`, `selectedFormat`) and scrolls or prompts the Section 5 locator with live confirmation. |
| **Banned CTAs** | *"Learn More"*, *"Click Here"*, *"Submit"*, *"Discover"* | Strictly prohibited—every button must state the exact refreshment or fulfillment outcome. |

---

## 4. 6-Section Conversion Information Architecture

Every section maps to a single user intent, strict visual hierarchy, and concrete conversion mechanic.

| # | Section ID & Name | User Intent | Content & Visual Hierarchy | Interactive & Conversion Mechanics |
|---|---|---|---|---|
| **1** | `#hero` **Above-the-Fold Hero** (*"The First-Sip Crack"*) | Immediate sensory hook + zero-friction path to chilled fulfillment. | **1.** Campaign eyebrow (`ICE-COLD SINCE 1886`)<br>**2.** High-impact H1 headline (3–6 words max)<br>**3.** 1-sentence sensory value prop<br>**4.** Primary CTA (`Find Chilled Near You`) + Secondary CTA (`Explore Flavors & Packs`)<br>**5.** Bespoke high-contrast hero visual: frost-beaded Contour Glass bottle & condensation can in `#F40009` rim lighting on deep obsidian (`#0A0A0C`). | On `390×844` mobile, H1, subhead, Primary CTA, Secondary CTA, and hero focal silhouette MUST all appear cleanly above the fold. Clicking Primary CTA focuses `#locator` ZIP input with active SKU pre-selected. |
| **2** | `#showcase` **Interactive Flavor & Pack Showcase** (*"Pick Your Pour"*) | Compare Original vs. Zero Sugar vs. flavors, plus pack formats (Mini Can, Classic Can, Contour Glass, Host Pack). | **1.** Section header + concise subhead<br>**2.** Dual filter controls: **Flavor Tabs** (`Original Taste`, `Zero Sugar`, `Cherry`, `Vanilla`) + **Format Chips** (`7.5 fl oz Mini`, `12 fl oz Can`, `8 fl oz Contour Glass`, `Host 12-Pack`)<br>**3.** Active SKU Spotlight Card: bespoke pack visual, tasting profile (3 crisp sensory descriptors), ideal serve cue (`36°F–38°F / 2°C–3°C`), expandable factual nutrition note, and **Order Ice-Cold Now** button. | Pure client-side instant switching (`< 16ms` state update, zero page reload). Selecting any flavor/format updates the global `activePack` state consumed by Section 5. Keyboard-accessible `tablist` + `aria-pressed` format buttons. |
| **3** | `#craft` **Craft & Fizz Timeline** (*"1886 to the Perfect Pour"*) | Justify taste authority, contour glass engineering, and chilled-serve standards. | **4 Milestones:**<br>• **1886 — Signature Blend:** Atlanta origin; unmistakable caramel-citrus crispness.<br>• **1915 — Contour Silhouette:** Patent bottle geometry designed to be recognized by touch in the dark.<br>• **Micro-Bubble Fizz:** High-carbonation lift engineered to stay crisp over ice at `36°F–38°F`.<br>• **Modern Craft:** Full flavor parity in Zero Sugar plus recyclable aluminum & glass packaging. | Horizontal/vertical responsive timeline with a GPU-composited progress rail (`transform: scaleX/Y` + `opacity` only). Users can click or arrow-key through milestones; respects `prefers-reduced-motion`. |
| **4** | `#moments` **Social Refreshment Moments** (*"Made for the Table"*) | Emotional visualization of the 3 personas' moments + guided pack pairing. | **3 Curated Moment Cards (1:1 persona match):**<br>1. **Table & Cookout Hosts** -> pairs *Host 12-Pack (Original + Zero Sugar)*<br>2. **2:30 PM Desk & Commute Reset** -> pairs *7.5 fl oz Mini Can 10-Pack*<br>3. **Cinema & Glass Ritual** -> pairs *8 fl oz Contour Glass 4-Pack*<br>Each card includes scene photography/illustration, 2-line moment story, and **Match This Moment** button. | Clicking **Match This Moment** sets `activePack` to that scenario's paired SKU and smooth-scrolls to `#locator`, pre-filtering fulfillment options. Zero fake reviews or invented testimonials. |
| **5** | `#locator` **Store-Locator & Instant Order CTA** (*"Get It Ice-Cold Now"*) | Turn intent into concrete local pickup, cold delivery, or drop reservation. | **1.** Live **Selected Pack Banner** (syncs from Sections 2 & 4, with quick-change dropdown)<br>**2.** **ZIP / City Input** + **Use My Location** button + quick demo ZIP chips (e.g., `30301`, `10001`, `90210`)<br>**3.** **3 Fulfillment Tabs:** `Chilled Nearby Pickup`, `Express Cold Delivery`, `Variety Pack Drop`<br>**4.** **3 Availability Result Cards** showing generic store type (*Urban Market Cooler*, *Neighborhood Grocer*, *Express Cold Hub*), estimated distance/window, `Chilled In-Stock` frost badge, and **Reserve Chilled Pack** / **Start Checkout** action with `aria-live` confirmation state. | Interactive campaign preview mode: clearly labeled as an interactive fulfillment preview (no fabricated live store trademarks or fake prices). Full form validation, accessible error states, and clear confirmation feedback without leaving the page. |
| **6** | `#footer` **Accessible Footer** (*"The Crisp Close"*) | Secondary navigation, nutrition/accessibility links, legal/trademark clarity. | **1.** Monochrome crisp-white Coca-Cola® campaign wordmark + **Back to Top** link<br>**2.** 3 Navigation Columns: *Flavors & Packs*, *Craft & Heritage*, *Nutrition & Support*<br>**3.** Trademark & Campaign Attribution Notice (`Coca-Cola®`, `Coca-Cola® Zero Sugar`, and the Contour Bottle are trademarks of The Coca-Cola Company. Interactive campaign concept—check local retailers for live pricing & stock.)<br>**4.** Accessibility statement & nutrition facts link. | Semantic `<footer>` landmark, `>= 4.5:1` text contrast on `#0A0A0C`, `>= 44×44px` minimum interactive targets, visible `:focus-visible` outlines. |

---

## 5. Guardrails, Palette Direction & Technical Constraints

### 5.1 Competitive & Legal / Trademark Copy Boundaries
1. **No Fabricated Health or Functional Claims:** Never claim hydration superiority, energy/focus enhancement, weight management, zero-consequence consumption, or medical benefits. Keep claims strictly sensory (*crisp, ice-cold, effervescent, refreshing taste*) and verifiable (*Zero Sugar, Zero Calories* for Coca-Cola Zero Sugar only).
2. **No Invented Prices, Reviews, or Fake Store Inventory:**
   - Do **not** invent dollar prices (e.g., `$6.99`) or fake promo percentages (`20% OFF`) unless provided by an authorized spec.
   - Do **not** invent star ratings (`4.9 ★ from 1,240 buyers`) or fake customer quotes.
   - Do **not** display unapproved third-party partner logos (no Walmart, Target, Amazon, Instacart, DoorDash, or Uber Eats SVGs/marks). Use neutral fulfillment labels (*Local Grocery Pickup*, *60-Min Cold Delivery*, *Direct Pack Reservation*).
3. **Trademark Respect:** Use `Coca-Cola®` and `Coca-Cola® Zero Sugar` accurately on prominent/first mentions, keep SVG/wordmark proportions clean and unwarped, and include clear campaign attribution in the footer.

### 5.2 Strict Color Palette Direction (Zero Orange / Zero Amber)
Downstream Agents #3, #4, and #5 must enforce these exact chromatic boundaries across CSS tokens, gradients, photography lighting, and SVG accents:

| Role | Color Spec | Usage & WCAG Contrast Notes |
|---|---|---|
| **Iconic Coca-Cola Red** | `#F40009` | Hero rim lighting, primary brand accents, active borders, focal highlights. *Contrast note:* `#FFFFFF` text on `#F40009` is ~4.14:1 (passes WCAG AA for large/bold UI text `>= 18px`/`14px bold`); for `< 18px` normal-weight button text, use `#C80007` (`>= 5.4:1`) or crisp white pill buttons (`#FFFFFF` bg with `#0A0A0C` or `#B80006` text). |
| **Deep Obsidian Ground** | `#0A0A0C` (primary) / `#141418` (elevated surface) / `#1C1C22` (cards) | Main dark canvas maximizing frost/condensation luminosity and red vibrancy. |
| **Crisp White & Ice Silver** | `#FFFFFF` (primary copy) / `#E6EAF0` (body) / `#A8B0BC` (muted metadata) | High-legibility typography (`>= 4.5:1` against `#0A0A0C` and `#1C1C22`). |
| **Vivid Saturated Cool/Berry Accents** | • **Ice Frost Cyan:** `#38BDF8` / `#E0F2FE` (chilled badges & condensation highlights)<br>• **Cherry Crimson:** `#D90452` (Cherry variant exclusively)<br>• **Vanilla Cream Pearl:** `#F4F1FA` (cool pearl/silver-ivory, zero yellow cast) | Strictly cool/neutral/magenta spectrum to preserve pure red-white-obsidian brand authority. |
| **BANNED COLORS** | **NO Orange, NO Amber, NO Gold, NO Warm Yellow** | Zero `#FF6*`, `#F59E0B`, `#FFA500`, `#D97706`, warm sunset lighting, golden fizz, or amber bottle glows in CSS, SVGs, or AI-generated imagery. |

### 5.3 Mobile-First LCP, CLS & Motion Performance Budgets
- **Primary Mobile Baseline:** `390×844` (plus `360×800` resilience check); Desktop Baseline: `1440×900`.
- **Largest Contentful Paint (LCP):** `<= 2.5s` on simulated Fast 4G mobile.
  - Hero visual must be a compressed static WebP/AVIF (`<= 180 KB`, explicit `width`/`height`, `fetchpriority="high"`, `<link rel="preload" as="image">`). **Do NOT use heavy autoplay `<video>` as the LCP element.**
- **Cumulative Layout Shift (CLS):** `< 0.05` across all viewports (explicit `aspect-ratio` containers for showcase packs, timeline graphics, and moment cards).
- **Above-the-Fold Clarity (`390×844`):** Sticky compact header (`<= 64px` height), H1, 1-line subhead, Primary CTA (`>= 44×44px`), Secondary CTA, and primary bottle/can focal visual must all fit cleanly inside `844px` height with zero horizontal overflow (`scrollWidth <= innerWidth`).
- **Motion Budget (60fps + Reduced Motion):** Animate **only** GPU-composited properties (`transform`, `opacity`, `clip-path`). No layout-thrashing animations (`top`, `left`, `width`, `height`, `margin`). Full `@media (prefers-reduced-motion: reduce)` fallback disabling parallax/scroll-scrub transitions.

---

## 6. Explicit Handoff Contracts for Agents #2–#6

- **Agent #2 (`docs/brief-and-copy.md`):** Write punchy, sensory copy for all 6 sections aligned to Maya, Devon, and Mateo; enforce the banned-CTA list (*no "Learn More"*); apply `Coca-Cola®` trademark hygiene; author concise `title`/`description`/OG metadata and zero fabricated prices/claims.
- **Agent #3 (`docs/design-system.md`):** Lock exact hex tokens anchored to `#F40009`, `#C80007` (AA small-text crimson), `#0A0A0C`, `#FFFFFF`, `#38BDF8` frost accent, and zero orange/amber; specify 390px mobile typography scale ensuring above-the-fold fit; document glassmorphic hairline borders and `>= 44px` touch targets.
- **Agent #4 (`public/assets/`):** Generate/compress hero + 4 flavor/pack renders + 3 moment visuals in WebP/AVIF (`hero <= 180 KB`, cards `<= 90 KB`), obsidian studio lighting with cool ice-frost highlights and `#F40009` rim glow—strictly zero warm amber/orange/gold tints.
- **Agent #5 (`index.html`, `src/`):** Build the 6-section interactive landing page with shared `activePack` state connecting Section 2 (*Showcase*), Section 4 (*Moments*), and Section 5 (*Chilled-Pack Finder*), `<link rel="preload">` on the hero asset, GPU-only motion, and full keyboard/screen-reader semantics.
- **Agent #6 (`qa/qa-report.md`):** Verify `390×844` above-the-fold CTA + hero visibility, zero horizontal overflow, WCAG AA contrast (including button text on red/obsidian), zero orange/amber tokens or image casts, LCP/CLS compliance, and end-to-end interactive state sync from Showcase/Moments -> Locator.
