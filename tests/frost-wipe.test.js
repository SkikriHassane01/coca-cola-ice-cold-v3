import { describe, it, expect, vi } from 'vitest';
import { createFrostCoverageTracker } from '../src/interactions/frost-wipe.js';

describe('V3 Frost Coverage Tracker', () => {
  it('tracks strokes and fires onComplete once threshold (60%) is reached', () => {
    const onComplete = vi.fn();
    const tracker = createFrostCoverageTracker({
      width: 200,
      height: 100,
      cols: 10,
      rows: 5,
      threshold: 0.6,
      onComplete,
    });

    expect(tracker.percent()).toBe(0);
    expect(tracker.isCleared()).toBe(false);

    for (let x = 20; x <= 180; x += 25) {
      for (let y = 20; y <= 80; y += 30) {
        tracker.paintAt(x, y, 36);
      }
    }

    expect(tracker.isCleared()).toBe(true);
    expect(onComplete).toHaveBeenCalledTimes(1);
    tracker.reset();
    expect(tracker.percent()).toBe(0);
    expect(tracker.isCleared()).toBe(false);
  });
});
