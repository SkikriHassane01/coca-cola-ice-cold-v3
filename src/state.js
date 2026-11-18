import { FLAVORS, FORMATS } from './data.js';

const listeners = new Set();

export const state = {
  flavor: 'original',
  format: 'classic-can',
  fulfillmentMode: 'pickup',
  zip: '',
};

function syncWindowState() {
  if (typeof window === 'undefined') return;
  window.__CC_STATE__ = window.__CC_STATE__ || {};
  window.__CC_STATE__.activePack = { ...state };
}

syncWindowState();

export function subscribe(fn) {
  listeners.add(fn);
  fn(state);
  return () => listeners.delete(fn);
}

export function setFlavor(id) {
  if (!FLAVORS.some((f) => f.id === id) || state.flavor === id) return;
  state.flavor = id;
  emit();
}

export function setFormat(id) {
  if (!FORMATS.some((f) => f.id === id) || state.format === id) return;
  state.format = id;
  emit();
}

export function setPack(flavorId, formatId) {
  const validFlavor = FLAVORS.some((f) => f.id === flavorId);
  const validFormat = FORMATS.some((f) => f.id === formatId);
  const nextFlavor = validFlavor ? flavorId : state.flavor;
  const nextFormat = validFormat ? formatId : state.format;
  if (nextFlavor === state.flavor && nextFormat === state.format) return;
  state.flavor = nextFlavor;
  state.format = nextFormat;
  emit();
}

export function setFulfillmentMode(id) {
  if (state.fulfillmentMode === id) return;
  state.fulfillmentMode = id;
  emit();
}

export function setZip(zip) {
  state.zip = zip;
  syncWindowState();
}

export function flavor() {
  return FLAVORS.find((f) => f.id === state.flavor);
}

export function format() {
  return FORMATS.find((f) => f.id === state.format);
}

export function packName() {
  const f = format();
  const base = `${flavor().title} — ${f.label}`;
  return f.label.toLowerCase().includes('pack') ? base : `${base} (${f.packNum}-Pack)`;
}

export function packLabel() {
  return `${flavor().tabLabel} · ${format().label}`;
}

function emit() {
  syncWindowState();
  for (const fn of listeners) fn(state);
}
