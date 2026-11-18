import { FLAVORS, FORMATS, SAMPLE_CITIES } from './data.js';
import {
  state,
  subscribe,
  setFlavor,
  setFormat,
  setFulfillmentMode,
  setZip,
  flavor,
  format,
  packName,
} from './state.js';
import {
  validateLocationInput,
  getFilteredResults,
  modeLabel,
  buildReservation,
} from './locator-logic.js';

function populateSelects(flavorEl, formatEl) {
  if (flavorEl) {
    flavorEl.innerHTML = FLAVORS.map(
      (f) => `<option value="${f.id}">${f.title}</option>`
    ).join('');
  }
  if (formatEl) {
    formatEl.innerHTML = FORMATS.map(
      (fm) => `<option value="${fm.id}">${fm.displayLabel}</option>`
    ).join('');
  }
}

function populateSampleCities(container) {
  if (!container) return;
  const chips = SAMPLE_CITIES.map(
    (c) =>
      `<button type="button" class="sample-city-btn" data-sample-zip="${c.zip}">${c.label}</button>`
  ).join('');
  if (container.id === 'sample-cities') {
    container.innerHTML = `<span>Try a sample city:</span>${chips}`;
  } else {
    container.innerHTML = `<span>Quick cities:</span>${chips}`;
  }
}

function renderResults(listEl, results, { onSelect }) {
  if (!listEl) return;
  if (!results.length) {
    listEl.innerHTML = '';
    return;
  }
  listEl.innerHTML = results
    .map(
      (r, idx) => `
      <li class="locator-result-row">
        <div>
          <span class="result-badge">${r.badge}</span>
          <h3 class="result-title">${r.type}</h3>
          <p class="result-window">${r.window}</p>
          <p class="result-detail">${r.detail}</p>
        </div>
        <button type="button" class="cc-btn cc-btn--light cc-btn--sm" data-reserve-idx="${idx}">
          ${r.cta}
        </button>
      </li>
    `
    )
    .join('');

  listEl.querySelectorAll('[data-reserve-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = results[Number(btn.dataset.reserveIdx)];
      if (r) onSelect(r);
    });
  });
}

export function initLocator() {
  const selectedPackEl = document.getElementById('locator-selected-pack');
  const flavorSelect = document.getElementById('locator-flavor');
  const formatSelect = document.getElementById('locator-format');
  const form = document.getElementById('locator-form');
  const zipInput = document.getElementById('locator-zip');
  const geoBtn = document.getElementById('locator-geolocate');
  const sampleCitiesEl = document.getElementById('sample-cities');
  const modeTabs = [...document.querySelectorAll('#fulfillment-tablist [role="tab"]')];
  const statusRegion = document.getElementById('locator-status-region');
  const statusHeading = document.getElementById('locator-status-heading');
  const statusSupport = document.getElementById('locator-status-support');
  const statusDisclaimer = document.getElementById('locator-status-disclaimer');
  const statusActions = document.getElementById('locator-status-actions');
  const statusActionBtn = document.getElementById('locator-status-action-btn');
  const resultsList = document.getElementById('locator-results-list');

  // Drawer elements
  const dialog = document.getElementById('quick-locator-dialog');
  const closeBtn = document.getElementById('quick-drawer-close');
  const drawerSelectedPack = document.getElementById('drawer-selected-pack');
  const drawerFlavorSelect = document.getElementById('drawer-flavor');
  const drawerFormatSelect = document.getElementById('drawer-format');
  const drawerForm = document.getElementById('drawer-form');
  const drawerZipInput = document.getElementById('drawer-zip');
  const drawerSampleCities = document.getElementById('drawer-sample-cities');
  const drawerStatusRegion = document.getElementById('drawer-status-region');
  const drawerStatusHeading = document.getElementById('drawer-status-heading');
  const drawerStatusSupport = document.getElementById('drawer-status-support');
  const drawerResultsList = document.getElementById('drawer-results-list');

  populateSelects(flavorSelect, formatSelect);
  populateSelects(drawerFlavorSelect, drawerFormatSelect);
  populateSampleCities(sampleCitiesEl);
  populateSampleCities(drawerSampleCities);

  let lastOpener = null;
  let lastReservation = null;
  let statusKind = 'default';

  function setStatus({
    kind = 'default',
    heading,
    support,
    disclaimer = '',
    actionLabel = '',
    onAction = null,
  }) {
    statusKind = kind;
    const applyTo = (region, hEl, sEl) => {
      if (!region || !hEl || !sEl) return;
      region.classList.remove('is-error', 'is-success');
      if (kind === 'error') {
        region.classList.add('is-error');
        region.setAttribute('role', 'alert');
      } else {
        region.removeAttribute('role');
        if (kind === 'success') region.classList.add('is-success');
      }
      hEl.textContent = heading;
      sEl.textContent = support;
    };

    applyTo(statusRegion, statusHeading, statusSupport);
    applyTo(drawerStatusRegion, drawerStatusHeading, drawerStatusSupport);

    if (statusDisclaimer) {
      statusDisclaimer.hidden = !disclaimer;
      statusDisclaimer.textContent = disclaimer;
    }
    if (statusActions && statusActionBtn) {
      statusActions.hidden = !actionLabel;
      statusActionBtn.textContent = actionLabel;
      statusActionBtn.onclick = onAction;
    }
  }

  function refreshResults() {
    const f = flavor();
    const fm = format();
    const list = getFilteredResults(state.fulfillmentMode, f.id);
    const activeZip = state.zip || '30301';

    const onSelect = (result) => {
      const res = buildReservation(result, f, fm, activeZip);
      lastReservation = res;
      setStatus({
        kind: 'success',
        heading: res.heading,
        support: res.body,
        disclaimer: res.disclaimer,
        actionLabel: 'Change Pack or Location',
        onAction: () => {
          lastReservation = null;
          zipInput?.focus();
        },
      });
    };

    renderResults(resultsList, list, { onSelect });
    renderResults(drawerResultsList, list, { onSelect });

    if (list.length === 0 && state.zip) {
      setStatus({
        kind: 'error',
        heading: `No chilled ${fm.label} stock in ${modeLabel(state.fulfillmentMode)} for ${state.zip}.`,
        support: 'Try switching to Express Cold Delivery, or pick 12 fl oz Can for immediate pickup.',
        actionLabel: 'Switch to Express Cold Delivery',
        onAction: () => {
          setFulfillmentMode('delivery');
          runSearch(state.zip);
        },
      });
    }
  }

  function runSearch(rawValue) {
    const check = validateLocationInput(rawValue);
    if (!check.ok) {
      setStatus({ kind: 'error', heading: check.headline, support: check.support });
      return;
    }
    setZip(check.value);
    if (zipInput) zipInput.value = check.value;
    if (drawerZipInput) drawerZipInput.value = check.value;

    const f = flavor();
    const fm = format();
    setStatus({
      kind: 'default',
      heading: 'Checking chilled coolers nearby…',
      support: `Matching ${f.tabLabel} (${fm.label}) across local pickup and cold delivery hubs.`,
    });

    setTimeout(() => {
      const list = getFilteredResults(state.fulfillmentMode, f.id);
      if (list.length > 0 && statusKind !== 'success') {
        setStatus({
          kind: 'default',
          heading: `${list.length} chilled option${list.length > 1 ? 's' : ''} near ${check.value}`,
          support: `${modeLabel(state.fulfillmentMode)} for ${f.title} (${fm.label}).`,
        });
      }
      refreshResults();
    }, 90);
  }

  // Bind selects
  [flavorSelect, drawerFlavorSelect].forEach((sel) => {
    sel?.addEventListener('change', () => setFlavor(sel.value));
  });
  [formatSelect, drawerFormatSelect].forEach((sel) => {
    sel?.addEventListener('change', () => setFormat(sel.value));
  });

  // Bind forms
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(zipInput?.value);
  });
  drawerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(drawerZipInput?.value);
  });

  // Sample cities
  document.addEventListener('click', (e) => {
    const cityBtn = e.target.closest('[data-sample-zip]');
    if (!cityBtn) return;
    runSearch(cityBtn.dataset.sampleZip);
  });

  // Geolocation
  geoBtn?.addEventListener('click', () => {
    if (!navigator.geolocation) {
      setStatus({
        kind: 'error',
        heading: 'Location access is turned off.',
        support: 'No problem—enter your 5-digit ZIP code or pick a sample city chip to view nearby chilled options.',
      });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => runSearch('30301'),
      () => {
        setStatus({
          kind: 'error',
          heading: 'Location access is turned off.',
          support: 'No problem—enter your 5-digit ZIP code or pick a sample city chip to view nearby chilled options.',
        });
      },
      { timeout: 4000 }
    );
  });

  // Fulfillment mode tabs
  modeTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => setFulfillmentMode(tab.dataset.mode));
    tab.addEventListener('keydown', (e) => {
      let idx = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') idx = (i + 1) % modeTabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') idx = (i - 1 + modeTabs.length) % modeTabs.length;
      if (idx !== null) {
        e.preventDefault();
        modeTabs[idx].focus();
        setFulfillmentMode(modeTabs[idx].dataset.mode);
      }
    });
  });

  // Accessible Quick-Locator Drawer (restores focus to exact opener)
  function openQuickDrawer(opener = null) {
    lastOpener = opener || document.activeElement;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal?.();
    drawerZipInput?.focus();
  }

  function closeQuickDrawer() {
    if (!dialog) return;
    if (dialog.open) dialog.close?.();
  }

  dialog?.addEventListener('close', () => {
    const target = lastOpener;
    lastOpener = null;
    if (target && typeof target.focus === 'function') {
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  });

  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) closeQuickDrawer();
  });

  closeBtn?.addEventListener('click', closeQuickDrawer);

  document.addEventListener('click', (e) => {
    const openerBtn = e.target.closest('[data-order-open]');
    if (!openerBtn) return;
    e.preventDefault();
    openQuickDrawer(openerBtn);
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-locator-focus]')) {
      setTimeout(() => zipInput?.focus({ preventScroll: true }), 450);
    }
  });

  subscribe(() => {
    const text = packName();
    if (selectedPackEl) selectedPackEl.textContent = text;
    if (drawerSelectedPack) drawerSelectedPack.textContent = text;
    if (flavorSelect) flavorSelect.value = state.flavor;
    if (drawerFlavorSelect) drawerFlavorSelect.value = state.flavor;
    if (formatSelect) formatSelect.value = state.format;
    if (drawerFormatSelect) drawerFormatSelect.value = state.format;

    modeTabs.forEach((tab) => {
      const selected = tab.dataset.mode === state.fulfillmentMode;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    if (!lastReservation) refreshResults();
  });

  return { openQuickDrawer, closeQuickDrawer };
}
