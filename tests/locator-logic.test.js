import { describe, it, expect } from 'vitest';
import { validateLocationInput, getFilteredResults, modeLabel, buildReservation } from '../src/locator-logic.js';
import { FLAVORS, FORMATS, RESULTS } from '../src/data.js';

describe('V3 Locator Logic', () => {
  it('validates empty, invalid, 5-digit ZIP, and sample city inputs', () => {
    expect(validateLocationInput('').ok).toBe(false);
    expect(validateLocationInput('abc').ok).toBe(false);
    expect(validateLocationInput('30301')).toEqual({ ok: true, value: '30301' });
    expect(validateLocationInput('Atlanta')).toEqual({ ok: true, value: 'Atlanta' });
  });

  it('returns empty stock for cherry/vanilla in drop mode', () => {
    expect(getFilteredResults('drop', 'cherry')).toEqual([]);
    expect(getFilteredResults('drop', 'vanilla')).toEqual([]);
    expect(getFilteredResults('drop', 'original').length).toBeGreaterThan(0);
  });

  it('maps fulfillment modes with US spelling and builds COOL-1886 reservation', () => {
    expect(modeLabel('pickup')).toBe('Chilled Nearby Pickup');
    expect(modeLabel('delivery')).toBe('Express Cold Delivery');
    expect(modeLabel('drop')).toBe('Variety Pack Drop');

    const res = buildReservation(RESULTS.pickup[0], FLAVORS[0], FORMATS[1], '30301');
    expect(res.code).toBe('COOL-1886');
    expect(res.heading).toBe('Chilled Pack Ready: Original Taste · 12 fl oz Can');
    expect(res.disclaimer).toBe('Sample reservation for this campaign preview. Nothing is charged.');
  });
});
