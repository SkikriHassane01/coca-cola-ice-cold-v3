#!/usr/bin/env node
/**
 * optimize-media.mjs — re-encode the site's videos for fast loading on slow networks.
 *
 *   node scripts/optimize-media.mjs            (reads raw_assets/, writes public/assets/)
 *
 * Hero scroll-scrub: two tiers of the same clip.
 *   hero-scrub-lite.mp4  640x360, keyframe every 6 frames  (~0.6 MB) -> loaded first, scrubbing starts on it
 *   hero-scrub.mp4       1280x720, keyframe every 8 frames (~2.2 MB) -> loaded in the background, swapped in
 * Loop clips (craft pour CRF 30, 4 flavours CRF 28): 1280x720, veryslow, faststart.
 * Needs ffmpeg + ffprobe on PATH. Prints the sizes it wrote.
 */
import { spawnSync } from 'node:child_process';
import { statSync, existsSync } from 'node:fs';

const RAW = 'raw_assets';
const OUT = 'public/assets';

function enc(src, out, extra) {
  if (!existsSync(src)) { console.error(`missing ${src}`); process.exit(2); }
  const r = spawnSync('ffmpeg', [
    '-y', '-v', 'error', '-i', src, '-an',
    '-c:v', 'libx264', '-preset', 'veryslow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    ...extra, out,
  ], { encoding: 'utf8' });
  if (r.status !== 0) { console.error(r.stderr); process.exit(2); }
  console.log(`${out}  ${(statSync(out).size / 1024).toFixed(0)} KB`);
}

const scrub = (gop) => ['-g', String(gop), '-keyint_min', String(gop), '-sc_threshold', '0'];
enc(`${RAW}/hero_scrub_raw.mp4`, `${OUT}/hero-scrub.mp4`, ['-vf', 'scale=1280:720', '-crf', '28', ...scrub(8)]);
enc(`${RAW}/hero_scrub_raw.mp4`, `${OUT}/hero-scrub-lite.mp4`, ['-vf', 'scale=640:360', '-crf', '31', ...scrub(6)]);

for (const [raw, out, crf] of [
  ['craft_pour_raw', 'craft-pour', 30],
  ['flavor_original_raw', 'flavor-original', 28],
  ['flavor_zero_sugar_raw', 'flavor-zero-sugar', 28],
  ['flavor_cherry_raw', 'flavor-cherry', 28],
  ['flavor_vanilla_raw', 'flavor-vanilla', 28],
]) {
  enc(`${RAW}/${raw}.mp4`, `${OUT}/${out}.mp4`, ['-vf', 'scale=1280:720', '-crf', String(crf)]);
}
