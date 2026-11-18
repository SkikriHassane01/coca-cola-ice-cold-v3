import { describe, it, expect, vi, beforeEach } from 'vitest';
import { state, subscribe, setFlavor, setFormat, setPack, setFulfillmentMode, packName, packLabel } from '../src/state.js';

describe('V3 Shared Pack State', () => {
  beforeEach(() => {
    setPack('original', 'classic-can');
    setFulfillmentMode('pickup');
  });

  it('syncs window.__CC_STATE__.activePack on every mutation', () => {
    setFlavor('cherry');
    setFormat('contour-glass');
    expect(window.__CC_STATE__.activePack.flavor).toBe('cherry');
    expect(window.__CC_STATE__.activePack.format).toBe('contour-glass');
  });

  it('never doubles the (12-Pack) suffix on Host 12-Pack', () => {
    setPack('original', 'host-pack');
    expect(packName()).toBe('Coca-Cola® Original Taste — Host 12-Pack');
    setFormat('classic-can');
    expect(packName()).toBe('Coca-Cola® Original Taste — 12 fl oz Can (12-Pack)');
  });

  it('formats packLabel cleanly and notifies subscribers', () => {
    const listener = vi.fn();
    const unsub = subscribe(listener);
    setPack('vanilla', 'mini-can');
    expect(packLabel()).toBe('Vanilla · 7.5 fl oz Mini');
    expect(listener).toHaveBeenCalled();
    expect(state.flavor).toBe('vanilla');
    unsub();
  });
});
