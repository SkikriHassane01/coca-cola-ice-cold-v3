import { describe, it, expect } from 'vitest';
import { FLAVORS, FORMATS, MILESTONES, MOMENTS, MEDIA_MANIFEST, RESULTS } from '../src/data.js';

describe('V3 Data Catalog & Media Manifest', () => {
  it('defines 4 flavors with living Flow video loops and verified plates', () => {
    expect(FLAVORS).toHaveLength(4);
    const ids = FLAVORS.map((f) => f.id);
    expect(ids).toEqual(['original', 'zero-sugar', 'cherry', 'vanilla']);

    for (const f of FLAVORS) {
      expect(f.video).toMatch(/^\/assets\/flavor-[a-z-]+\.mp4$/);
      expect(f.image).toMatch(/^\/assets\/plate-pack-[a-z-]+\.webp$/);
      expect(f.avif).toMatch(/^\/assets\/plate-pack-[a-z-]+\.avif$/);
      expect(f.mobileWebp).toMatch(/^\/assets\/plate-pack-[a-z-]+-640w\.webp$/);
      expect(Object.keys(f.metrics)).toEqual(['mini-can', 'classic-can', 'contour-glass', 'host-pack']);
      expect(Object.keys(f.nutrition)).toEqual(['mini-can', 'classic-can', 'contour-glass', 'host-pack']);
    }
  });

  it('defines 4 pack formats matching copy.md descriptors', () => {
    expect(FORMATS).toHaveLength(4);
    expect(FORMATS.map((f) => f.id)).toEqual([
      'mini-can',
      'classic-can',
      'contour-glass',
      'host-pack',
    ]);
  });

  it('defines 4 heritage milestones and 3 moments without mobile frame-sequence bloat', () => {
    expect(MILESTONES.map((m) => m.year)).toEqual(['1886', '1915', '36°F–38°F', 'TODAY']);
    expect(MOMENTS).toHaveLength(3);
    expect(MEDIA_MANIFEST.mobileFrames).toBeUndefined();
    expect(MEDIA_MANIFEST.craftPour.video).toBe('/assets/craft-pour.mp4');
    expect(MEDIA_MANIFEST.heroVideo.src).toBe('/assets/hero-scrub.mp4');
    expect(MEDIA_MANIFEST.heroVideo.srcLite).toBe('/assets/hero-scrub-lite.mp4');
    expect(MEDIA_MANIFEST.heroVideo.bytesLite).toBeLessThan(MEDIA_MANIFEST.heroVideo.bytes);
  });

  it('contains zero fabricated prices or banned orange/amber/gold words', () => {
    const serialized = JSON.stringify({ FLAVORS, FORMATS, MILESTONES, MOMENTS, RESULTS });
    expect(serialized).not.toMatch(/\$\d+/);
    expect(serialized).not.toMatch(/\b(orange|amber|gold)\b/i);
  });
});
