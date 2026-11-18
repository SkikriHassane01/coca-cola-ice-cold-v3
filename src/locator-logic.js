import { RESULTS } from './data.js';

const ZIP_RE = /^\d{5}$/;
const SUPPORTED_CITIES_RE = /^(atlanta|new york|los angeles)$/i;

export function validateLocationInput(value) {
  const v = String(value ?? '').trim();
  if (!v) {
    return {
      ok: false,
      headline: 'Enter a 5-digit ZIP code or city name.',
      support: 'Example: 30301 for Atlanta or tap one of the quick sample cities.',
    };
  }
  if (!ZIP_RE.test(v) && !SUPPORTED_CITIES_RE.test(v)) {
    return {
      ok: false,
      headline: 'We could not recognize that ZIP or city.',
      support: 'Enter a valid 5-digit US ZIP code (like 10001) or choose a sample city chip.',
    };
  }
  return { ok: true, value: v };
}

export function getFilteredResults(fulfillmentMode, flavorId) {
  const list = RESULTS[fulfillmentMode] ?? [];
  if (fulfillmentMode === 'drop' && (flavorId === 'cherry' || flavorId === 'vanilla')) {
    return [];
  }
  return list;
}

export function modeLabel(mode) {
  return (
    {
      pickup: 'Chilled Nearby Pickup',
      delivery: 'Express Cold Delivery',
      drop: 'Variety Pack Drop',
    }[mode] || 'Chilled Nearby Pickup'
  );
}

export function buildReservation(result, flavorObj, formatObj, zipLabel) {
  return {
    code: 'COOL-1886',
    heading: `Chilled Pack Ready: ${flavorObj.tabLabel} · ${formatObj.label}`,
    body: `Held at ${result.type} (${result.window}) in ${zipLabel}. Campaign preview confirmed—present code COOL-1886 at local checkout or pick another pack.`,
    disclaimer: 'Sample reservation for this campaign preview. Nothing is charged.',
  };
}
