# Coca-Cola® Ice‑Cold V3 — Verbatim Scroll Narrative, UI Microcopy & Metadata Spec

**Mission:** `TEC-266` · **Step:** `1/4` (`TEC-268`)  
**Upstream Verified Facts:** `TEC-248/docs/brief-and-copy.md` (V1)  
**Companion Architecture:** [`direction.md`](./direction.md) · [`tokens.css`](./tokens.css) · [`flow-manifest.json`](./flow-manifest.json)

> **Copy-Gate Contract:** Every backticked string below ships **verbatim** in the DOM. Builders wire these strings directly—never paraphrase, invent prices/ratings/logos, or use banned CTAs (*"Learn More"*, *"Click Here"*, *"Submit"*, *"Discover"*). Always render `Ice‑Cold` with non-breaking hyphen (`&#8209;` / `\u2011`) in display headings so it never breaks mid-compound. Zero orange/amber/gold words anywhere.

---

## 1. Global Chrome, Navigation & Accessibility Copy

- **Skip Links:**
  - `Skip to main content` (`#main-content`)
  - `Skip to flavor and pack showcase` (`#showcase`)
  - `Skip to chilled store locator` (`#locator`)
- **Top Sticky Header (`<= 64px`):**
  - Brand Link `aria-label`: `Coca-Cola Ice-Cold Campaign Home`
  - Editorial Signature Label (alongside SVG wordmark, italic serif, NO pill border): `Ice‑Cold`
  - Primary Nav Links (`<nav aria-label="Primary navigation">`):
    1. `Flavors & Packs` (`#showcase`)
    2. `Craft & Fizz` (`#craft-wipe`)
    3. `Moments` (`#moments`)
  - Header Action CTA: `Find Chilled Near You` *(mobile `< 768px` compact label: `Find Chilled`)*
  - Mobile Menu Toggle `aria-label`: `Open navigation menu` / `Close navigation menu`
- **Safe-Gutter Chapter Index (`01`–`07`, desktop `>= 1200px`):**
  - `01` `Descent` · `02` `Crossing` · `03` `Arrival` · `04` `Frost` · `05` `Flavors` · `06` `Moments` · `07` `Finder`
- **Mobile Thumb-Zone Quick-Bar (`< 768px`, revealed after `#hero` exits):**
  - Status Label: `Selected: {flavor} · {format}` *(default: `Selected: Original Taste · 12 fl oz Can`)*
  - Action CTA: `Find Chilled Near You`

---

## 2. Scene-by-Scene Verbatim Copy (7 Scenes)

### `scene-01-hero-approach` — Hero Band 1 (`p: 0.00–0.28`; also Static / Mobile / Reduced-Motion Hero)

> **Load Visibility Mandate:** Visible immediately at `opacity: 1` on scroll `p = 0.00` across desktop (`1440×900`, `1366×768`, `1280×720`), mobile (`390×844`), and `prefers-reduced-motion: reduce`.

- **Eyebrow:** `ICE‑COLD SINCE 1886`
- **H1 Headline (4 words; `"Crispness."` styled in `--font-editorial` italic):**
  `Crack Open Ice‑Cold Crispness.`
- **Subhead (15 words):**
  `Signature caramel-citrus fizz served at 36°F–38°F—pick your pack and locate chilled bottles in two taps.`
- **Inline Hairline Delivery Cue (plain typographic line, NO pill box):**
  `Chilled Local Pickup · 60-Min Cold Delivery`
- **Primary CTA:** `Find Chilled Near You`
- **Secondary CTA:** `Explore Flavors & Packs`
- **Hero Poster Image `alt`:**
  `Chilled Coca-Cola Contour Glass bottle and red can resting on wet dark stone`
- **Scroll Cue Label (desktop non-reduced-motion only):**
  `Scroll to descend`

---

### `scene-02-hero-boundary` — Hero Band 2 (`p: 0.30–0.62`, Desktop Scrub)

- **Eyebrow:** `36°F–38°F · 2°C–3°C`
- **Display Beat (`"an Option."` in `--font-editorial` italic):**
  `Warm Is Not an Option.`
- **Support Line:**
  `Follow the cold through suspended ice crystals down to the sharp micro-bubble snap.`

---

### `scene-03-hero-settle` — Hero Band 3 (`p: 0.64–1.00`, Desktop Arrival Lockup)

- **Eyebrow:** `THE FIRST-SIP SNAP`
- **Display Beat (`"the Frost."` in `--font-editorial` italic):**
  `Break Through the Frost.`
- **Support Line:**
  `Four chilled flavors and iconic 1915 contour glass—ready nearby for pickup or express cold delivery.`
- **Primary CTA:** `Find Chilled Near You`
- **Secondary CTA:** `Explore Flavors & Packs`
- **Hero Arrival Image `alt`:**
  `Frost-beaded Coca-Cola 8 fl oz Contour Glass bottle and chilled 12 fl oz red aluminum can on obsidian ice with vivid Coca-Cola Red rim lighting and ice-cyan condensation droplets`

---

### `scene-04-condensation-wipe` — Craft, Living Pour & Frost Wipe (`#craft-wipe`)

- **Eyebrow:** `CRAFT & FIZZ`
- **H2 (`"See the Pour."` in `--font-editorial` italic):**
  `Wipe the Frost. See the Pour.`
- **Lead Support:**
  `Every curve of glass and burst of carbonation is built for one thing: an unmistakable ice‑cold first sip.`
- **Interactive Frost Canvas Controls:**
  - Pointer Affordance: `Drag to clear frost`
  - Touch Affordance: `Swipe to clear frost`
  - Keyboard Button: `Wipe Frost Clean` *(after clear: `Reset Frost`)*
  - Live Clear Readout: `{n}% clear`
  - Cleared Status Indicator: `37°F Frost Cleared`
- **Editorial Heritage Ledger (`<ol aria-label="Coca-Cola craft and fizz milestones">`, hairline-separated, ZERO card boxes):**
  1. `1886` · `Signature Blend` — `Born in Atlanta with a crisp caramel-citrus balance that cuts cleanly through ice without lingering heaviness.` · Stat: `130+ Years of Taste Craft`
  2. `1915` · `Contour Silhouette` — `Engineered so you can recognize the bottle by touch in the dark—and built in thick glass to hold chill and fizz.` · Stat: `Iconic 8 fl oz Glass Form`
  3. `36°F–38°F` · `Micro-Bubble Fizz` — `Calibrated carbonation lift locks in sharp effervescence so your pour stays lively from the first crack to the final sip.` · Stat: `2°C–3°C Ideal Chill Window`
  4. `TODAY` · `Modern Craft` — `Full flavor parity in Coca-Cola® Zero Sugar alongside 7.5 fl oz Mini Cans and recyclable aluminum and glass packs.` · Stat: `4 Flavors · 4 Chilled Formats`
- **Pour Video / Plate `alt`:**
  `Crimson cola pouring over faceted ice, close macro with cool ice-cyan highlights`

---

### `scene-05-flavor-gallery` — Full-Bleed Flavor Theatre (`#showcase`)

- **Eyebrow:** `PICK YOUR POUR`
- **H2 (`"Four Chilled Formats."` in `--font-editorial` italic):**
  `Four Flavors. Four Chilled Formats.`
- **Subhead:**
  `Switch flavor or pack format to preview tasting notes and nutrition. Your pick syncs straight to local pickup.`
- **Flavor Underline Tabs (`role="tablist"`, `aria-label="Choose Coca-Cola flavor"`):**
  `Original Taste` · `Zero Sugar` · `Cherry` · `Vanilla`
- **Format Selectors (`role="group"`, `aria-label="Choose pack format"`):**
  `7.5 fl oz Mini` · `12 fl oz Can` · `8 fl oz Contour Glass` · `Host 12-Pack`
- **Format Detail Lines (single pack descriptor—never doubled):**
  - `mini-can`: `7.5 fl oz Mini (10-Pack)` — `10-Pack Mini Cans (7.5 fl oz each)`
  - `classic-can`: `12 fl oz Can (12-Pack)` — `12-Pack Fridge Mate (12 fl oz each)`
  - `contour-glass`: `8 fl oz Contour Glass (4-Pack)` — `4-Pack Contour Glass (8 fl oz each)`
  - `host-pack`: `Host 12-Pack` — `12-Pack Host Split (6 Original + 6 Zero Sugar)`
- **Inline Tabular Metric Labels (hairline strip, NO card border):**
  `Calories` · `Sugars` · `Serve temp`
- **Action Controls (always above bottom fold on `1280×720` & `1366×768`):**
  - Primary CTA: `Order Ice-Cold Now`
  - Secondary Action: `Select for Pickup`
  - Nutrition Toggle: `Show nutrition` / `Hide nutrition`

#### Flavor Catalog & Verified US Nutrition Facts (Verbatim from V1)

1. **`original` — Coca-Cola® Original Taste**
   - Index & Overline: `01 · ICONIC ORIGINAL`
   - Title: `Coca-Cola® Original Taste`
   - Tagline: `The unmistakable caramel-citrus crispness crafted since 1886.`
   - Inline Tasting Notes (middle-dot editorial line, NO pill chips): `Crisp Caramel Depth · Bright Citrus Lift · High Micro-Bubble Bite`
   - Serve Cue: `Serve at 36°F–38°F (2°C–3°C) over cracked ice`
   - Summary: `140 Cal · 39g Total Sugars`
   - Format Notes: `mini-can`: `Portion-ready midday snap` · `classic-can`: `Everyday ice-cold staple` · `contour-glass`: `Crown-cap carbonation seal` · `host-pack`: `Crowd-ready mix`
   - Format Nutrition:
     - `mini-can`: `90 Calories · 0g Fat · 30mg Sodium · 25g Total Sugars · 21mg Caffeine`
     - `classic-can`: `140 Calories · 0g Fat · 45mg Sodium · 39g Total Sugars · 34mg Caffeine`
     - `contour-glass`: `100 Calories · 0g Fat · 35mg Sodium · 26g Total Sugars · 23mg Caffeine`
     - `host-pack`: `Per 12 fl oz Can: Original 140 Cal / 39g Sugars · Zero Sugar 0 Cal / 0g Sugars`
   - Ingredients: `Carbonated water, high fructose corn syrup (or cane sugar in select glass editions), caramel color, phosphoric acid, natural flavors, caffeine. Check physical package label for regional formula details.`
   - Media `alt`: `Chilled Coca-Cola Original Taste red can and condensation-covered Contour Glass bottle on dark obsidian with ice-cyan frost glow`

2. **`zero-sugar` — Coca-Cola® Zero Sugar**
   - Index & Overline: `02 · ZERO SUGAR · ZERO CALORIES`
   - Title: `Coca-Cola® Zero Sugar`
   - Tagline: `Full-throttle Original Taste character with zero sugar and zero calories.`
   - Inline Tasting Notes: `Clean Bold Finish · Sharp Carbonation Snap · Zero-Sugar Refreshment`
   - Serve Cue: `Serve at 36°F–38°F (2°C–3°C) straight from the chiller`
   - Summary: `0 Cal · 0g Sugars`
   - Format Notes: `mini-can`: `Zero-calorie afternoon reset` · `classic-can`: `All-day crisp chill` · `contour-glass`: `Sleek obsidian glass pour` · `host-pack`: `Instant table parity`
   - Format Nutrition:
     - `mini-can`: `0 Calories · 0g Fat · 25mg Sodium · 0g Total Sugars · 21mg Caffeine`
     - `classic-can`: `0 Calories · 0g Fat · 40mg Sodium · 0g Total Sugars · 34mg Caffeine`
     - `contour-glass`: `0 Calories · 0g Fat · 25mg Sodium · 0g Total Sugars · 23mg Caffeine`
     - `host-pack`: `0 Calories · 0g Fat · 40mg Sodium · 0g Total Sugars · 34mg Caffeine`
   - Ingredients: `Carbonated water, caramel color, phosphoric acid, aspartame, potassium benzoate, natural flavors, potassium citrate, acesulfame potassium, caffeine. Phenylketonurics: contains phenylalanine.`
   - Media `alt`: `Coca-Cola Zero Sugar cans in matte black and red under cool crimson rim light with crystal ice cubes`

3. **`cherry` — Coca-Cola® Cherry**
   - Index & Overline: `03 · CHERRY CRIMSON EDITION`
   - Title: `Coca-Cola® Cherry`
   - Tagline: `Deep dark-cherry brightness layered over classic Coca-Cola® fizz.`
   - Inline Tasting Notes: `Ripe Dark Cherry · Crisp Spice Undertone · Vibrant Berry Finish`
   - Serve Cue: `Serve at 36°F–38°F (2°C–3°C) in a chilled tall glass`
   - Summary: `150 Cal · 42g Total Sugars`
   - Format Notes: `mini-can`: `Crisp fruit-forward treat` · `classic-can`: `Bold cherry chill` · `contour-glass`: `Limited bottle edition` · `host-pack`: `Guest-favorite twist`
   - Format Nutrition:
     - `mini-can`: `100 Calories · 0g Fat · 25mg Sodium · 26g Total Sugars · 21mg Caffeine`
     - `classic-can`: `150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine`
     - `contour-glass`: `100 Calories · 0g Fat · 25mg Sodium · 28g Total Sugars · 23mg Caffeine`
     - `host-pack`: `150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine`
   - Ingredients: `Carbonated water, high fructose corn syrup, caramel color, phosphoric acid, natural flavors, caffeine. Zero Sugar Cherry availability varies by local cooler.`
   - Media `alt`: `Chilled Coca-Cola Cherry can and frosted dark cherries in deep cherry crimson and obsidian studio light with ice crystals`

4. **`vanilla` — Coca-Cola® Vanilla**
   - Index & Overline: `04 · SMOOTH VANILLA FINISH`
   - Title: `Coca-Cola® Vanilla`
   - Tagline: `Cool vanilla-bean smoothness balanced by bright, icy carbonation.`
   - Inline Tasting Notes: `Velvet Vanilla Bean · Crisp Caramel Core · Clean Cooling Lift`
   - Serve Cue: `Serve at 36°F–38°F (2°C–3°C) neat or over clear cube ice`
   - Summary: `150 Cal · 42g Total Sugars`
   - Format Notes: `mini-can`: `Evening dessert pour` · `classic-can`: `Creamy fizz staple` · `contour-glass`: `Collector glass drop` · `host-pack`: `After-dinner crowd pleaser`
   - Format Nutrition:
     - `mini-can`: `100 Calories · 0g Fat · 25mg Sodium · 26g Total Sugars · 21mg Caffeine`
     - `classic-can`: `150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine`
     - `contour-glass`: `100 Calories · 0g Fat · 25mg Sodium · 28g Total Sugars · 23mg Caffeine`
     - `host-pack`: `150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine`
   - Ingredients: `Carbonated water, high fructose corn syrup, caramel color, phosphoric acid, natural flavors, caffeine. Always verify local package panel.`
   - Media `alt`: `Chilled Coca-Cola Vanilla can and ice cubes under cool pearl and red rim light on dark obsidian`

---

### `scene-06-moments-parallax` — Asymmetric Editorial Moments (`#moments`)

- **Eyebrow:** `MADE FOR THE TABLE`
- **H2 (`"One Unmistakable Chill."` in `--font-editorial` italic):**
  `Three Moments. One Unmistakable Chill.`
- **Subhead:**
  `Pick the moment you are stocking for. We load the matched pack straight into your chilled finder.`
- **Moment Entries (borderless imagery + open hairline caption below):**

| # | Overline | Title | 2-Line Story | Paired Pack Descriptor | Action CTA | Sets `activePack` |
|---|---|---|---|---|---|---|
| 1 | `FOR HOSTS & TABLES` | `Table & Cookout Hosts` | `Guests arrive in an hour and nobody wants lukewarm cans. Stock ice-cold Original Taste and Zero Sugar side by side in one grab.` | `Host 12-Pack (Original + Zero Sugar)` | `Match This Moment` | `original` · `host-pack` |
| 2 | `FOR THE 2:30 PM RESET` | `Desk & Commute Reset` | `Skip flat fountain pours and jittery energy drinks. Pop a crisp 7.5 fl oz Mini Can straight from the cooler for a sharp afternoon reset.` | `7.5 fl oz Mini (10-Pack)` | `Match This Moment` | `original` · `mini-can` |
| 3 | `FOR GLASS PURISTS` | `Cinema & Glass Ritual` | `Nothing matches the snap of a metal crown cap on frost-cold 8 fl oz Contour Glass. Built for weekend screenings, gifting, and serious collectors.` | `8 fl oz Contour Glass (4-Pack)` | `Match This Moment` | `original` · `contour-glass` |

- **Moment Plate `alt` Texts:**
  1. `Chilled Coca-Cola Original Taste and Zero Sugar cans sweating in an obsidian ice bucket beside frosted glassware`
  2. `Condensation-beaded 7.5 fl oz Coca-Cola Original Taste Mini Can next to a dark minimalist desk under cool ice-cyan and red edge light`
  3. `Pair of chilled 8 fl oz Coca-Cola Contour Glass bottles with metal crown caps and frosted tumblers on obsidian slate`

---

### `scene-07-chilled-finder` — Chilled Pack Finder & Broadsheet Footer (`#locator`, Quick-Locator Drawer & `#footer`)

- **Eyebrow:** `CHILLED PACK FINDER`
- **H2 (`"Now."` in `--font-editorial` italic):**
  `Get It Ice‑Cold Now.`
- **Subhead:**
  `Enter your ZIP code or use your location to check chilled pickup, 60-minute cold delivery, or variety drops.`
- **Preview Notice:**
  `Interactive campaign preview — sample cooler availability shown below; confirm live store hours and retail pricing at local checkout.`
- **Selected Pack Strip:**
  - Label: `Selected Pack`
  - Value: `{Flavor} — {FormatDisplay}` *(e.g., `Coca-Cola® Original Taste — 12 fl oz Can (12-Pack)` or `Coca-Cola® Original Taste — Host 12-Pack`; never doubled `(12-Pack)`!)*
  - Select Labels: `Flavor` · `Pack format`
- **ZIP Form Controls:**
  - Input Label: `ZIP code or city`
  - Placeholder: `Enter 5-digit ZIP (e.g., 30301)`
  - Submit CTA: `Find Chilled Near You`
  - Geolocation CTA: `Use My Location`
  - Sample Cities Label: `Try a sample city:` → `30301 · Atlanta` · `10001 · New York` · `90210 · Los Angeles`
- **Fulfillment Mode Tabs (`role="tablist"`, `aria-label="Fulfillment mode"`):**
  `Chilled Nearby Pickup` · `Express Cold Delivery` · `Variety Pack Drop`
- **Quick-Locator `<dialog>` Drawer:**
  - Title: `Find it ice‑cold`
  - Close `aria-label`: `Close chilled finder`
  - Helper: `Your pick is already loaded. Add a ZIP to see coolers near you.`
- **Result Rows (hairline-separated, ZERO rounded card boxes):**
  1. `Urban Market Cooler` · `0.6 mi · Ready in 15 min` · `Chilled In-Stock · 37°F Cooler` · `Cold-case pickup near entrance. Holds your selected pack chilled for 2 hours.` · `Reserve Chilled Pack`
  2. `Neighborhood Grocer` · `1.4 mi · Ready in 25 min` · `Chilled In-Stock · Grab & Go` · `Curbside or cold-aisle pickup with Original Taste, Zero Sugar, and Mini Can multipacks.` · `Reserve Chilled Pack`
  3. `Express Cold Hub` · `Insulated Pack · 45–60 min` · `Cold-Packed Dispatch` · `Delivered in an insulated cold sleeve for host packs and 8 fl oz Contour Glass 4-packs.` · `Start Checkout`
- **Form States (`aria-live="polite"` / `role="alert"`):**
  - Default: `Ready to check local chilled coolers` / `Enter a 5-digit ZIP code, tap Use My Location, or select a sample city above.`
  - Loading: `Checking chilled coolers nearby…` / `Matching {activeFlavor} ({activeFormat}) across local pickup and cold delivery hubs.`
  - Empty input: `Enter a 5-digit ZIP code or city name.` / `Example: 30301 for Atlanta or tap one of the quick sample cities.`
  - Invalid ZIP: `We could not recognize that ZIP or city.` / `Enter a valid 5-digit US ZIP code (like 10001) or choose a sample city chip.`
  - Geolocation denied: `Location access is turned off.` / `No problem—enter your 5-digit ZIP code or pick a sample city chip to view nearby chilled options.`
  - Empty results: `No chilled {activeFormat} stock in {fulfillmentMode} for {zip}.` / `Try switching to Express Cold Delivery, or pick 12 fl oz Can for immediate pickup.` · Button: `Switch to Express Cold Delivery`
  - Success: `Chilled Pack Ready: {activeFlavor} · {activeFormat}` / `Held at {storeType} ({window}) in {zip}. Campaign preview confirmed—present code COOL-1886 at local checkout or pick another pack.` · Disclaimer: `Sample reservation for this campaign preview. Nothing is charged.` · Button: `Change Pack or Location`

---

## 3. Broadsheet Footer (`#footer`, Open Hairline Rules — Zero SaaS Boxes)

- **Tagline:** `Coca-Cola® — Ice‑Cold Refreshment Since 1886.`
- **Back to top:** `Back to top ↑`
- **Navigation Columns (`<nav aria-label="Footer navigation">`):**
  1. `Flavors & Packs`: `Original Taste` · `Zero Sugar` · `Cherry & Vanilla` · `Contour Glass & Mini Cans`
  2. `Craft & Heritage`: `1886 Signature Blend` · `1915 Contour Bottle` · `36°F–38°F Serve Guide` · `Refreshment Moments`
  3. `Nutrition & Support`: `Find Chilled Near You` · `Nutrition & Ingredients` · `Accessibility Statement` · `Campaign Preview Notice`
- **Hairline-Ruled Disclosures (NO dark boxes):**
  - `Nutrition & Ingredients Summary`: `Full nutrition facts and ingredient disclosures vary slightly by container size and regional bottling. For Coca-Cola® Zero Sugar, every standard pack size contains 0 calories and 0g sugar. Always refer to the physical bottle or can label for exact allergen and nutrition information.`
  - `Accessibility Statement`: `This campaign experience targets WCAG 2.1 AA contrast, full keyboard navigation, visible focus indicators, and reduced-motion support across mobile and desktop viewports.`
- **Trademark Notice:**
  `Coca-Cola®, Coca-Cola® Zero Sugar, Coca-Cola® Cherry, Coca-Cola® Vanilla, and the Contour Bottle design are trademarks of The Coca-Cola Company. Interactive campaign concept—check local retailers for live stock, assortment, and pricing.`

---

## 4. SEO Metadata & Social Cards

- **`<title>` (57 chars):** `Coca-Cola® Ice-Cold | Scroll Into the Chill, Find It Fast`
- **`<meta name="description">` (140 chars):** `Scroll through the ice to your first ice-cold sip. Pick Original Taste, Zero Sugar, Cherry or Vanilla, then find chilled pickup in two taps.`
- **`<meta name="theme-color">`:** `#0B0B0D`
- **`og:title`:** `Coca-Cola® Ice-Cold: Scroll Into the Chill`
- **`og:description`:** `Pick your flavor and pack, then find chilled pickup or cold delivery in two taps.`
- **`og:image:alt`:** `Frost-beaded Coca-Cola 8 fl oz Contour Glass bottle and chilled 12 fl oz red aluminum can on obsidian ice with vivid Coca-Cola Red rim lighting`
- **Structured Data (`JSON-LD`):** Reuses V1 Section 6.3 `ItemList` + 4 `Product` entries with verified US NutritionInformation and zero fabricated `price` fields.
