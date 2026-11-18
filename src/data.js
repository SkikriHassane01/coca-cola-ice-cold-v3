/**
 * Coca-Cola Ice-Cold V3 — Verbatim Copy, Nutrition, and Media Manifest
 * Sources: copy.md, direction.md, public/assets/manifest.json
 */

/** Prefix root-relative public paths with the Vite base so the site also works under a sub-path (GitHub Pages). */
const BASE = (import.meta.env && import.meta.env.BASE_URL) || '/';
const asset = (p) => BASE.replace(/\/$/, '') + p;

export const MEDIA_MANIFEST = {
  heroVideo: {
    id: 'hero-scrub-video',
    src: asset('/assets/hero-scrub.mp4'),
    bytes: 2220608,
    srcLite: asset('/assets/hero-scrub-lite.mp4'),
    bytesLite: 598841,
    width: 1280,
    height: 720,
    durationSec: 7.917,
  },
  heroPoster: {
    id: 'hero-poster',
    webp: asset('/assets/hero-poster.webp'),
    avif: asset('/assets/hero-poster.avif'),
    mobileWebp: asset('/assets/hero-poster-640w.webp'),
    jpg: asset('/assets/hero-poster.jpg'),
    width: 1376,
    height: 768,
    alt: 'Chilled Coca-Cola Contour Glass bottle and red can resting on wet dark stone',
  },
  heroEnd: {
    id: 'hero-end',
    webp: asset('/assets/hero-end.webp'),
    avif: asset('/assets/hero-end.avif'),
    mobileWebp: asset('/assets/hero-end-640w.webp'),
    jpg: asset('/assets/hero-end.jpg'),
    width: 1376,
    height: 768,
    alt: 'Frost-beaded Coca-Cola 8 fl oz Contour Glass bottle and chilled 12 fl oz red aluminum can on obsidian ice with vivid Coca-Cola Red rim lighting and ice-cyan condensation droplets',
  },
  craftPour: {
    id: 'plate-craft-pour',
    webp: asset('/assets/plate-craft-pour.webp'),
    avif: asset('/assets/plate-craft-pour.avif'),
    mobileWebp: asset('/assets/plate-craft-pour-640w.webp'),
    video: asset('/assets/craft-pour.mp4'),
    width: 1376,
    height: 768,
    alt: 'Crimson cola pouring over faceted ice, close macro with cool ice-cyan highlights',
  },
};

export const SCENES = [
  { id: 'scene-01-hero-approach', num: '01', label: 'Descent', anchor: '#hero', heroBand: 0 },
  { id: 'scene-02-hero-boundary', num: '02', label: 'Crossing', anchor: '#hero', heroBand: 1 },
  { id: 'scene-03-hero-settle', num: '03', label: 'Arrival', anchor: '#hero', heroBand: 2 },
  { id: 'scene-04-condensation-wipe', num: '04', label: 'Frost', anchor: '#craft-wipe' },
  { id: 'scene-05-flavor-gallery', num: '05', label: 'Flavors', anchor: '#showcase' },
  { id: 'scene-06-moments-parallax', num: '06', label: 'Moments', anchor: '#moments' },
  { id: 'scene-07-chilled-finder', num: '07', label: 'Finder', anchor: '#locator' },
];

export const NAV_ITEMS = [
  { label: 'Flavors & Packs', href: '#showcase' },
  { label: 'Craft & Fizz', href: '#craft-wipe' },
  { label: 'Moments', href: '#moments' },
];

export const FORMATS = [
  {
    id: 'mini-can',
    packNum: 10,
    flOz: 7.5,
    label: '7.5 fl oz Mini',
    displayLabel: '7.5 fl oz Mini (10-Pack)',
    chipAria: '7.5 fl oz Mini 10-Pack format',
    pack: '10-Pack Mini Cans (7.5 fl oz each)',
  },
  {
    id: 'classic-can',
    packNum: 12,
    flOz: 12,
    label: '12 fl oz Can',
    displayLabel: '12 fl oz Can (12-Pack)',
    chipAria: '12 fl oz Can 12-Pack format',
    pack: '12-Pack Fridge Mate (12 fl oz each)',
  },
  {
    id: 'contour-glass',
    packNum: 4,
    flOz: 8,
    label: '8 fl oz Contour Glass',
    displayLabel: '8 fl oz Contour Glass (4-Pack)',
    chipAria: '8 fl oz Contour Glass 4-Pack format',
    pack: '4-Pack Contour Glass (8 fl oz each)',
  },
  {
    id: 'host-pack',
    packNum: 12,
    flOz: 12,
    label: 'Host 12-Pack',
    displayLabel: 'Host 12-Pack',
    chipAria: 'Host 12-Pack variety format',
    pack: '12-Pack Host Split (6 Original + 6 Zero Sugar)',
  },
];

export const FLAVORS = [
  {
    id: 'original',
    index: '01',
    tabLabel: 'Original Taste',
    badge: '01 · ICONIC ORIGINAL',
    title: 'Coca-Cola® Original Taste',
    tagline: 'The unmistakable caramel-citrus crispness crafted since 1886.',
    tasting: ['Crisp Caramel Depth', 'Bright Citrus Lift', 'High Micro-Bubble Bite'],
    serve: 'Serve at 36°F–38°F (2°C–3°C) over cracked ice',
    summaryBadge: '140 Cal · 39g Total Sugars',
    alt: 'Chilled Coca-Cola Original Taste red can and condensation-covered Contour Glass bottle on dark obsidian with ice-cyan frost glow',
    image: asset('/assets/plate-pack-original.webp'),
    avif: asset('/assets/plate-pack-original.avif'),
    mobileWebp: asset('/assets/plate-pack-original-640w.webp'),
    video: asset('/assets/flavor-original.mp4'),
    formatNotes: {
      'mini-can': 'Portion-ready midday snap',
      'classic-can': 'Everyday ice-cold staple',
      'contour-glass': 'Crown-cap carbonation seal',
      'host-pack': 'Crowd-ready mix',
    },
    metrics: {
      'mini-can': { cal: 90, sugar: 25, flOz: 7.5 },
      'classic-can': { cal: 140, sugar: 39, flOz: 12 },
      'contour-glass': { cal: 100, sugar: 26, flOz: 8 },
      'host-pack': { cal: 140, sugar: 39, flOz: 12 },
    },
    nutrition: {
      'mini-can': '90 Calories · 0g Fat · 30mg Sodium · 25g Total Sugars · 21mg Caffeine',
      'classic-can': '140 Calories · 0g Fat · 45mg Sodium · 39g Total Sugars · 34mg Caffeine',
      'contour-glass': '100 Calories · 0g Fat · 35mg Sodium · 26g Total Sugars · 23mg Caffeine',
      'host-pack': 'Per 12 fl oz Can: Original 140 Cal / 39g Sugars · Zero Sugar 0 Cal / 0g Sugars',
    },
    ingredients:
      'Carbonated water, high fructose corn syrup (or cane sugar in select glass editions), caramel color, phosphoric acid, natural flavors, caffeine. Check physical package label for regional formula details.',
    theme: 'original',
  },
  {
    id: 'zero-sugar',
    index: '02',
    tabLabel: 'Zero Sugar',
    badge: '02 · ZERO SUGAR · ZERO CALORIES',
    title: 'Coca-Cola® Zero Sugar',
    tagline: 'Full-throttle Original Taste character with zero sugar and zero calories.',
    tasting: ['Clean Bold Finish', 'Sharp Carbonation Snap', 'Zero-Sugar Refreshment'],
    serve: 'Serve at 36°F–38°F (2°C–3°C) straight from the chiller',
    summaryBadge: '0 Cal · 0g Sugars',
    alt: 'Coca-Cola Zero Sugar cans in matte black and red under cool crimson rim light with crystal ice cubes',
    image: asset('/assets/plate-pack-zero-sugar.webp'),
    avif: asset('/assets/plate-pack-zero-sugar.avif'),
    mobileWebp: asset('/assets/plate-pack-zero-sugar-640w.webp'),
    video: asset('/assets/flavor-zero-sugar.mp4'),
    formatNotes: {
      'mini-can': 'Zero-calorie afternoon reset',
      'classic-can': 'All-day crisp chill',
      'contour-glass': 'Sleek obsidian glass pour',
      'host-pack': 'Instant table parity',
    },
    metrics: {
      'mini-can': { cal: 0, sugar: 0, flOz: 7.5 },
      'classic-can': { cal: 0, sugar: 0, flOz: 12 },
      'contour-glass': { cal: 0, sugar: 0, flOz: 8 },
      'host-pack': { cal: 0, sugar: 0, flOz: 12 },
    },
    nutrition: {
      'mini-can': '0 Calories · 0g Fat · 25mg Sodium · 0g Total Sugars · 21mg Caffeine',
      'classic-can': '0 Calories · 0g Fat · 40mg Sodium · 0g Total Sugars · 34mg Caffeine',
      'contour-glass': '0 Calories · 0g Fat · 25mg Sodium · 0g Total Sugars · 23mg Caffeine',
      'host-pack': '0 Calories · 0g Fat · 40mg Sodium · 0g Total Sugars · 34mg Caffeine',
    },
    ingredients:
      'Carbonated water, caramel color, phosphoric acid, aspartame, potassium benzoate, natural flavors, potassium citrate, acesulfame potassium, caffeine. Phenylketonurics: contains phenylalanine.',
    theme: 'zero-sugar',
  },
  {
    id: 'cherry',
    index: '03',
    tabLabel: 'Cherry',
    badge: '03 · CHERRY CRIMSON EDITION',
    title: 'Coca-Cola® Cherry',
    tagline: 'Deep dark-cherry brightness layered over classic Coca-Cola® fizz.',
    tasting: ['Ripe Dark Cherry', 'Crisp Spice Undertone', 'Vibrant Berry Finish'],
    serve: 'Serve at 36°F–38°F (2°C–3°C) in a chilled tall glass',
    summaryBadge: '150 Cal · 42g Total Sugars',
    alt: 'Chilled Coca-Cola Cherry can and frosted dark cherries in deep cherry crimson and obsidian studio light with ice crystals',
    image: asset('/assets/plate-pack-cherry.webp'),
    avif: asset('/assets/plate-pack-cherry.avif'),
    mobileWebp: asset('/assets/plate-pack-cherry-640w.webp'),
    video: asset('/assets/flavor-cherry.mp4'),
    formatNotes: {
      'mini-can': 'Crisp fruit-forward treat',
      'classic-can': 'Bold cherry chill',
      'contour-glass': 'Limited bottle edition',
      'host-pack': 'Guest-favorite twist',
    },
    metrics: {
      'mini-can': { cal: 100, sugar: 26, flOz: 7.5 },
      'classic-can': { cal: 150, sugar: 42, flOz: 12 },
      'contour-glass': { cal: 100, sugar: 28, flOz: 8 },
      'host-pack': { cal: 150, sugar: 42, flOz: 12 },
    },
    nutrition: {
      'mini-can': '100 Calories · 0g Fat · 25mg Sodium · 26g Total Sugars · 21mg Caffeine',
      'classic-can': '150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine',
      'contour-glass': '100 Calories · 0g Fat · 25mg Sodium · 28g Total Sugars · 23mg Caffeine',
      'host-pack': '150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine',
    },
    ingredients:
      'Carbonated water, high fructose corn syrup, caramel color, phosphoric acid, natural flavors, caffeine. Zero Sugar Cherry availability varies by local cooler.',
    theme: 'cherry',
  },
  {
    id: 'vanilla',
    index: '04',
    tabLabel: 'Vanilla',
    badge: '04 · SMOOTH VANILLA FINISH',
    title: 'Coca-Cola® Vanilla',
    tagline: 'Cool vanilla-bean smoothness balanced by bright, icy carbonation.',
    tasting: ['Velvet Vanilla Bean', 'Crisp Caramel Core', 'Clean Cooling Lift'],
    serve: 'Serve at 36°F–38°F (2°C–3°C) neat or over clear cube ice',
    summaryBadge: '150 Cal · 42g Total Sugars',
    alt: 'Chilled Coca-Cola Vanilla can and ice cubes under cool pearl and red rim light on dark obsidian',
    image: asset('/assets/plate-pack-vanilla.webp'),
    avif: asset('/assets/plate-pack-vanilla.avif'),
    mobileWebp: asset('/assets/plate-pack-vanilla-640w.webp'),
    video: asset('/assets/flavor-vanilla.mp4'),
    formatNotes: {
      'mini-can': 'Evening dessert pour',
      'classic-can': 'Creamy fizz staple',
      'contour-glass': 'Collector glass drop',
      'host-pack': 'After-dinner crowd pleaser',
    },
    metrics: {
      'mini-can': { cal: 100, sugar: 26, flOz: 7.5 },
      'classic-can': { cal: 150, sugar: 42, flOz: 12 },
      'contour-glass': { cal: 100, sugar: 28, flOz: 8 },
      'host-pack': { cal: 150, sugar: 42, flOz: 12 },
    },
    nutrition: {
      'mini-can': '100 Calories · 0g Fat · 25mg Sodium · 26g Total Sugars · 21mg Caffeine',
      'classic-can': '150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine',
      'contour-glass': '100 Calories · 0g Fat · 25mg Sodium · 28g Total Sugars · 23mg Caffeine',
      'host-pack': '150 Calories · 0g Fat · 35mg Sodium · 42g Total Sugars · 34mg Caffeine',
    },
    ingredients:
      'Carbonated water, high fructose corn syrup, caramel color, phosphoric acid, natural flavors, caffeine. Always verify local package panel.',
    theme: 'vanilla',
  },
];

export const MILESTONES = [
  {
    year: '1886',
    title: 'Signature Blend',
    copy: 'Born in Atlanta with a crisp caramel-citrus balance that cuts cleanly through ice without lingering heaviness.',
    stat: '130+ Years of Taste Craft',
  },
  {
    year: '1915',
    title: 'Contour Silhouette',
    copy: 'Engineered so you can recognize the bottle by touch in the dark—and built in thick glass to hold chill and fizz.',
    stat: 'Iconic 8 fl oz Glass Form',
  },
  {
    year: '36°F–38°F',
    title: 'Micro-Bubble Fizz',
    copy: 'Calibrated carbonation lift locks in sharp effervescence so your pour stays lively from the first crack to the final sip.',
    stat: '2°C–3°C Ideal Chill Window',
  },
  {
    year: 'TODAY',
    title: 'Modern Craft',
    copy: 'Full flavor parity in Coca-Cola® Zero Sugar alongside 7.5 fl oz Mini Cans and recyclable aluminum and glass packs.',
    stat: '4 Flavors · 4 Chilled Formats',
  },
];

export const MOMENTS = [
  {
    id: 'moment-host',
    badge: 'FOR HOSTS & TABLES',
    title: 'Table & Cookout Hosts',
    story: 'Guests arrive in an hour and nobody wants lukewarm cans. Stock ice-cold Original Taste and Zero Sugar side by side in one grab.',
    paired: 'Host 12-Pack (Original + Zero Sugar)',
    cta: 'Match This Moment',
    aria: 'Match Table & Cookout Hosts with Host 12-Pack (Original + Zero Sugar) and locate chilled stock',
    flavor: 'original',
    format: 'host-pack',
    image: asset('/assets/plate-moment-host.webp'),
    avif: asset('/assets/plate-moment-host.avif'),
    mobileWebp: asset('/assets/plate-moment-host-640w.webp'),
    alt: 'Chilled Coca-Cola Original Taste and Zero Sugar cans sweating in an obsidian ice bucket beside frosted glassware',
  },
  {
    id: 'moment-reset',
    badge: 'FOR THE 2:30 PM RESET',
    title: 'Desk & Commute Reset',
    story: 'Skip flat fountain pours and jittery energy drinks. Pop a crisp 7.5 fl oz Mini Can straight from the cooler for a sharp afternoon reset.',
    paired: '7.5 fl oz Mini (10-Pack)',
    cta: 'Match This Moment',
    aria: 'Match Desk & Commute Reset with 7.5 fl oz Mini (10-Pack) and locate chilled stock',
    flavor: 'original',
    format: 'mini-can',
    image: asset('/assets/plate-moment-reset.webp'),
    avif: asset('/assets/plate-moment-reset.avif'),
    mobileWebp: asset('/assets/plate-moment-reset-640w.webp'),
    alt: 'Condensation-beaded 7.5 fl oz Coca-Cola Original Taste Mini Can next to a dark minimalist desk under cool ice-cyan and red edge light',
  },
  {
    id: 'moment-cinema',
    badge: 'FOR GLASS PURISTS',
    title: 'Cinema & Glass Ritual',
    story: 'Nothing matches the snap of a metal crown cap on frost-cold 8 fl oz Contour Glass. Built for weekend screenings, gifting, and serious collectors.',
    paired: '8 fl oz Contour Glass (4-Pack)',
    cta: 'Match This Moment',
    aria: 'Match Cinema & Glass Ritual with 8 fl oz Contour Glass (4-Pack) and locate chilled stock',
    flavor: 'original',
    format: 'contour-glass',
    image: asset('/assets/plate-moment-cinema.webp'),
    avif: asset('/assets/plate-moment-cinema.avif'),
    mobileWebp: asset('/assets/plate-moment-cinema-640w.webp'),
    alt: 'Pair of chilled 8 fl oz Coca-Cola Contour Glass bottles with metal crown caps and frosted tumblers on obsidian slate',
  },
];

export const RESULTS = {
  pickup: [
    {
      type: 'Urban Market Cooler',
      window: '0.6 mi · Ready in 15 min',
      distanceMi: 0.6,
      readyMin: 15,
      tempF: 37,
      badge: 'Chilled In-Stock · 37°F Cooler',
      detail: 'Cold-case pickup near entrance. Holds your selected pack chilled for 2 hours.',
      cta: 'Reserve Chilled Pack',
    },
    {
      type: 'Neighborhood Grocer',
      window: '1.4 mi · Ready in 25 min',
      distanceMi: 1.4,
      readyMin: 25,
      tempF: 37,
      badge: 'Chilled In-Stock · Grab & Go',
      detail: 'Curbside or cold-aisle pickup with Original Taste, Zero Sugar, and Mini Can multipacks.',
      cta: 'Reserve Chilled Pack',
    },
  ],
  delivery: [
    {
      type: 'Express Cold Hub',
      window: 'Insulated Pack · 45–60 min',
      distanceMi: null,
      readyMin: 45,
      tempF: 36,
      badge: 'Cold-Packed Dispatch',
      detail: 'Delivered in an insulated cold sleeve for host packs and 8 fl oz Contour Glass 4-packs.',
      cta: 'Start Checkout',
    },
  ],
  drop: [
    {
      type: 'Express Cold Hub',
      window: 'Insulated Pack · 45–60 min',
      distanceMi: null,
      readyMin: 45,
      tempF: 36,
      badge: 'Cold-Packed Dispatch',
      detail: 'Delivered in an insulated cold sleeve for host packs and 8 fl oz Contour Glass 4-packs.',
      cta: 'Start Checkout',
    },
  ],
};

export const SAMPLE_CITIES = [
  { zip: '30301', label: '30301 · Atlanta' },
  { zip: '10001', label: '10001 · New York' },
  { zip: '90210', label: '90210 · Los Angeles' },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Flavors & Packs',
    links: [
      { label: 'Original Taste', href: '#showcase', flavor: 'original' },
      { label: 'Zero Sugar', href: '#showcase', flavor: 'zero-sugar' },
      { label: 'Cherry & Vanilla', href: '#showcase', flavor: 'cherry' },
      { label: 'Contour Glass & Mini Cans', href: '#showcase', format: 'contour-glass' },
    ],
  },
  {
    heading: 'Craft & Heritage',
    links: [
      { label: '1886 Signature Blend', href: '#craft-wipe' },
      { label: '1915 Contour Bottle', href: '#craft-wipe' },
      { label: '36°F–38°F Serve Guide', href: '#craft-wipe' },
      { label: 'Refreshment Moments', href: '#moments' },
    ],
  },
  {
    heading: 'Nutrition & Support',
    links: [
      { label: 'Find Chilled Near You', href: '#locator' },
      { label: 'Nutrition & Ingredients', href: '#nutrition-info' },
      { label: 'Accessibility Statement', href: '#accessibility-info' },
      { label: 'Campaign Preview Notice', href: '#locator' },
    ],
  },
];
