#!/usr/bin/env node
/**
 * build-media-assets.mjs — Reusable V3 scroll-landing media pipeline.
 *
 * Encodes hero-scrub.mp4 (via encode-scrub.mjs, keyframe gap <= 8),
 * compresses secondary IntersectionObserver loop videos (720p H.264, -an, +faststart, <= 2.2 MB),
 * converts raw plates to budgeted WebP, AVIF, and 640w WebP variants,
 * extracts 24fps inspection frames into raw_assets/frames/ (never public/assets/frames/),
 * builds labeled raw_assets/contact.jpg, and writes public/assets/manifest.json.
 *
 * Usage:
 *   node scripts/build-media-assets.mjs [--rawDir raw_assets] [--publicDir public/assets] [--project coke-landing-v3]
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const arg = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? dflt : args[i + 1];
};

const rootDir = process.cwd();
const rawDir = path.resolve(arg('rawDir', path.join(rootDir, 'raw_assets')));
const publicDir = path.resolve(arg('publicDir', path.join(rootDir, 'public/assets')));
const projectName = arg('project', 'coke-landing-v3');
const contactPath = path.resolve(arg('contact', path.join(rawDir, 'contact.jpg')));
const manifestPath = path.resolve(arg('manifest', path.join(publicDir, 'manifest.json')));
const encodeScrubScript = path.resolve(arg('encodeScrub', path.join(rootDir, 'scripts/encode-scrub.mjs')));

mkdirSync(publicDir, { recursive: true });
mkdirSync(path.join(rawDir, '_inspect'), { recursive: true });

function run(cmd, cmdArgs) {
  const r = spawnSync(cmd, cmdArgs, { encoding: 'utf8', maxBuffer: 1 << 28 });
  if (r.status !== 0) {
    throw new Error(`${cmd} ${cmdArgs.join(' ')} failed:\n${r.stderr || r.stdout}`);
  }
  return r;
}

function probeVideo(filePath) {
  const r = run('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'packet=flags',
    '-show_entries', 'stream=width,height,duration,r_frame_rate,codec_name',
    '-of', 'json', filePath,
  ]);
  const j = JSON.parse(r.stdout);
  const s = j.streams?.[0] || {};
  const flags = (j.packets || []).map((p) => p.flags || '');
  const keyIdx = [];
  flags.forEach((f, i) => { if (f.includes('K')) keyIdx.push(i); });
  let maxGap = 0;
  for (let i = 1; i < keyIdx.length; i++) maxGap = Math.max(maxGap, keyIdx[i] - keyIdx[i - 1]);
  if (flags.length) maxGap = Math.max(maxGap, flags.length - (keyIdx[keyIdx.length - 1] ?? 0));
  return {
    width: Number(s.width) || null,
    height: Number(s.height) || null,
    durationSec: s.duration ? Number(Number(s.duration).toFixed(3)) : null,
    fps: s.r_frame_rate || null,
    codec: s.codec_name || null,
    frames: flags.length,
    keyframes: keyIdx.length,
    maxKeyframeGap: maxGap,
  };
}

function probeImage(filePath) {
  const r = run('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height',
    '-of', 'json', filePath,
  ]);
  const s = JSON.parse(r.stdout).streams?.[0] || {};
  return { width: Number(s.width) || null, height: Number(s.height) || null };
}

function encodeImageWithBudget({ src, out, format, width = null, maxBytes }) {
  if (format === 'webp') {
    for (const q of [84, 78, 72, 66, 60, 52]) {
      const ff = ['-y', '-v', 'error', '-i', src];
      if (width) ff.push('-vf', `scale=${width}:-2`);
      ff.push('-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', out);
      run('ffmpeg', ff);
      const bytes = statSync(out).size;
      if (!maxBytes || bytes <= maxBytes) return { bytes, quality: q };
    }
    return { bytes: statSync(out).size, quality: 52 };
  }
  if (format === 'avif') {
    for (const crf of [28, 32, 36, 40, 44, 48]) {
      const ff = ['-y', '-v', 'error', '-i', src];
      if (width) ff.push('-vf', `scale=${width}:-2`);
      ff.push('-c:v', 'libaom-av1', '-still-picture', '1', '-crf', String(crf), '-cpu-used', '6', '-pix_fmt', 'yuv420p', '-f', 'avif', out);
      run('ffmpeg', ff);
      const bytes = statSync(out).size;
      if (!maxBytes || bytes <= maxBytes) return { bytes, quality: crf };
    }
    return { bytes: statSync(out).size, quality: 48 };
  }
  if (format === 'jpg') {
    for (const q of [2, 4, 6, 8, 10]) {
      const ff = ['-y', '-v', 'error', '-i', src];
      if (width) ff.push('-vf', `scale=${width}:-2`);
      ff.push('-q:v', String(q), out);
      run('ffmpeg', ff);
      const bytes = statSync(out).size;
      if (!maxBytes || bytes <= maxBytes) return { bytes, quality: q };
    }
    return { bytes: statSync(out).size, quality: 10 };
  }
  throw new Error(`Unsupported image format: ${format}`);
}

function encodeLoopVideo({ src, out, maxBytes = 2_200_000 }) {
  for (const crf of [26, 28, 30, 32, 34]) {
    run('ffmpeg', [
      '-y', '-v', 'error', '-i', src,
      '-vf', 'scale=1280:720:flags=lanczos',
      '-c:v', 'libx264', '-crf', String(crf), '-preset', 'slow',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an',
      out,
    ]);
    const bytes = statSync(out).size;
    if (bytes <= maxBytes) return { bytes, crf };
  }
  return { bytes: statSync(out).size, crf: 34 };
}

const PLATES = [
  {
    id: 'hero-poster',
    rawFile: 'hero_start_frame.png',
    sceneId: 'scene-01-hero-approach',
    budgetBytes: 180_000,
    alt: 'Elevated frosted obsidian basalt ice canopy with Coca-Cola crimson rim light and glacial cyan mist above emerging bottle and red can',
    variants: [
      { file: 'hero-poster.webp', format: 'webp', width: null },
      { file: 'hero-poster.avif', format: 'avif', width: null },
      { file: 'hero-poster-640w.webp', format: 'webp', width: 640 },
      { file: 'hero-poster.jpg', format: 'jpg', width: null },
    ],
  },
  {
    id: 'hero-end',
    rawFile: 'hero_end_frame.png',
    sceneId: 'scene-03-hero-settle',
    budgetBytes: 180_000,
    alt: 'Frost-beaded 8 fl oz Coca-Cola contour glass bottle beside a chilled 12 fl oz red Coca-Cola aluminum can on wet obsidian basalt surrounded by clear ice cubes',
    variants: [
      { file: 'hero-end.webp', format: 'webp', width: null },
      { file: 'hero-end.avif', format: 'avif', width: null },
      { file: 'hero-end-640w.webp', format: 'webp', width: 640 },
      { file: 'hero-end.jpg', format: 'jpg', width: null },
    ],
  },
  {
    id: 'plate-craft-pour',
    rawFile: 'plate_craft_pour.png',
    sceneId: 'scene-04-condensation-wipe',
    budgetBytes: 90_000,
    alt: 'Macro dark ruby cola pouring and fizzing over crystal ice cubes inside a fluted tumbler on wet obsidian basalt with crimson and cyan rim lighting',
    variants: [
      { file: 'plate-craft-pour.webp', format: 'webp', width: null },
      { file: 'plate-craft-pour.avif', format: 'avif', width: null },
      { file: 'plate-craft-pour-640w.webp', format: 'webp', width: 640 },
    ],
  },
  {
    id: 'plate-pack-original',
    rawFile: 'plate_pack_original_v3.png',
    sceneId: 'scene-05-flavor-gallery',
    budgetBytes: 90_000,
    alt: 'Chilled Coca-Cola Original Taste 12 fl oz red aluminum can and 8 fl oz contour glass bottle nestled in crushed clear ice on continuous wet dark obsidian slate',
    variants: [
      { file: 'plate-pack-original.webp', format: 'webp', width: null },
      { file: 'plate-pack-original.avif', format: 'avif', width: null },
      { file: 'plate-pack-original-640w.webp', format: 'webp', width: 640 },
    ],
  },
  {
    id: 'plate-pack-zero-sugar',
    rawFile: 'plate_pack_zero_sugar.png',
    sceneId: 'scene-05-flavor-gallery',
    budgetBytes: 90_000,
    alt: 'Matte obsidian-black and red Coca-Cola Zero Sugar 12 fl oz can and 7.5 fl oz mini can covered in condensation droplets on faceted ice',
    variants: [
      { file: 'plate-pack-zero-sugar.webp', format: 'webp', width: null },
      { file: 'plate-pack-zero-sugar.avif', format: 'avif', width: null },
      { file: 'plate-pack-zero-sugar-640w.webp', format: 'webp', width: 640 },
    ],
  },
  {
    id: 'plate-pack-cherry',
    rawFile: 'plate_pack_cherry.png',
    sceneId: 'scene-05-flavor-gallery',
    budgetBytes: 90_000,
    alt: 'Condensation-beaded Coca-Cola Cherry 12 fl oz aluminum can beside two frosted dark cherries and clear ice cubes on wet obsidian slate',
    variants: [
      { file: 'plate-pack-cherry.webp', format: 'webp', width: null },
      { file: 'plate-pack-cherry.avif', format: 'avif', width: null },
      { file: 'plate-pack-cherry-640w.webp', format: 'webp', width: 640 },
    ],
  },
  {
    id: 'plate-pack-vanilla',
    rawFile: 'plate_pack_vanilla.png',
    sceneId: 'scene-05-flavor-gallery',
    budgetBytes: 90_000,
    alt: 'Frost-beaded Coca-Cola Vanilla 12 fl oz pearl-silver aluminum can resting in clear ice cubes over dark obsidian basalt',
    variants: [
      { file: 'plate-pack-vanilla.webp', format: 'webp', width: null },
      { file: 'plate-pack-vanilla.avif', format: 'avif', width: null },
      { file: 'plate-pack-vanilla-640w.webp', format: 'webp', width: 640 },
    ],
  },
  {
    id: 'plate-moment-host',
    rawFile: 'plate_moment_host.png',
    sceneId: 'scene-06-moments-parallax',
    budgetBytes: 90_000,
    alt: 'Matte black steel ice tub packed with crushed ice holding chilled Coca-Cola Original Taste and Zero Sugar cans beside two frosted tumblers',
    variants: [
      { file: 'plate-moment-host.webp', format: 'webp', width: null },
      { file: 'plate-moment-host.avif', format: 'avif', width: null },
      { file: 'plate-moment-host-640w.webp', format: 'webp', width: 640 },
    ],
  },
  {
    id: 'plate-moment-reset',
    rawFile: 'plate_moment_reset.png',
    sceneId: 'scene-06-moments-parallax',
    budgetBytes: 90_000,
    alt: 'Chilled 7.5 fl oz Coca-Cola Original Taste mini can with condensation beads next to a frosted glass coaster on an obsidian desk mat',
    variants: [
      { file: 'plate-moment-reset.webp', format: 'webp', width: null },
      { file: 'plate-moment-reset.avif', format: 'avif', width: null },
      { file: 'plate-moment-reset-640w.webp', format: 'webp', width: 640 },
    ],
  },
  {
    id: 'plate-moment-cinema',
    rawFile: 'plate_moment_cinema.png',
    sceneId: 'scene-06-moments-parallax',
    budgetBytes: 90_000,
    alt: 'Two frost-beaded 8 fl oz Coca-Cola contour glass bottles beside crystal ice tumblers with rising micro-bubbles in cool cinema projector mist',
    variants: [
      { file: 'plate-moment-cinema.webp', format: 'webp', width: null },
      { file: 'plate-moment-cinema.avif', format: 'avif', width: null },
      { file: 'plate-moment-cinema-640w.webp', format: 'webp', width: 640 },
    ],
  },
];

const LOOP_VIDEOS = [
  {
    id: 'craft-pour-video',
    rawFile: 'craft_pour_raw.mp4',
    outFile: 'craft-pour.mp4',
    posterId: 'plate-craft-pour',
    sceneId: 'scene-04-condensation-wipe',
    maxBytes: 2_200_000,
    alt: 'Slow-motion macro cola pour over crystal ice cubes in a fluted glass with crimson and glacial cyan rim lighting',
  },
  {
    id: 'flavor-original-video',
    rawFile: 'flavor_original_raw.mp4',
    outFile: 'flavor-original.mp4',
    posterId: 'plate-pack-original',
    sceneId: 'scene-05-flavor-gallery',
    maxBytes: 2_200_000,
    alt: 'Living studio portrait of chilled Coca-Cola Original Taste contour bottle and red can surrounded by drifting cold nitrogen vapor',
  },
  {
    id: 'flavor-zero-sugar-video',
    rawFile: 'flavor_zero_sugar_raw.mp4',
    outFile: 'flavor-zero-sugar.mp4',
    posterId: 'plate-pack-zero-sugar',
    sceneId: 'scene-05-flavor-gallery',
    maxBytes: 2_200_000,
    alt: 'Living studio portrait of Coca-Cola Zero Sugar 12 fl oz and 7.5 fl oz cans with glacial cyan rim reflections and mist',
  },
  {
    id: 'flavor-cherry-video',
    rawFile: 'flavor_cherry_raw.mp4',
    outFile: 'flavor-cherry.mp4',
    posterId: 'plate-pack-cherry',
    sceneId: 'scene-05-flavor-gallery',
    maxBytes: 2_200_000,
    alt: 'Living studio portrait of Coca-Cola Cherry can beside frosted cherries and ice cubes with cold vapor drift',
  },
  {
    id: 'flavor-vanilla-video',
    rawFile: 'flavor_vanilla_raw.mp4',
    outFile: 'flavor-vanilla.mp4',
    posterId: 'plate-pack-vanilla',
    sceneId: 'scene-05-flavor-gallery',
    maxBytes: 2_200_000,
    alt: 'Living studio portrait of cool lavender-pearl Coca-Cola Vanilla can on crystal ice with drifting mist',
  },
];

const filesList = [];
const byId = {};
const heroMap = {};
const platesMap = {};
const videosMap = {};

// 1. Encode Plates
for (const item of PLATES) {
  const src = path.join(rawDir, item.rawFile);
  if (!existsSync(src)) throw new Error(`Missing raw image: ${src}`);
  const variants = [];
  for (const v of item.variants) {
    const out = path.join(publicDir, v.file);
    const { bytes, quality } = encodeImageWithBudget({
      src,
      out,
      format: v.format,
      width: v.width,
      maxBytes: v.width ? Math.min(item.budgetBytes, 60_000) : item.budgetBytes,
    });
    const d = probeImage(out);
    const entry = {
      id: item.id,
      kind: item.id.startsWith('hero-') ? 'hero' : 'plate',
      file: `public/assets/${v.file}`,
      url: `/assets/${v.file}`,
      format: v.format,
      bytes,
      dims: { width: d.width, height: d.height },
      quality,
      withinBudget: bytes <= item.budgetBytes,
      sceneId: item.sceneId,
      alt: item.alt,
    };
    filesList.push(entry);
    variants.push(entry);
    console.log(`[plate] ${v.file}: ${d.width}x${d.height}, ${(bytes / 1024).toFixed(1)} KB (q=${quality}, budget=${(item.budgetBytes / 1024).toFixed(0)} KB)`);
  }
  const primary = variants[0];
  const record = {
    id: item.id,
    sceneId: item.sceneId,
    alt: item.alt,
    defaultSrc: primary.url,
    file: primary.file,
    bytes: primary.bytes,
    dims: primary.dims,
    formats: {
      webp: `/assets/${item.id}.webp`,
      avif: `/assets/${item.id}.avif`,
      webp640: `/assets/${item.id}-640w.webp`,
    },
    variants,
  };
  byId[item.id] = record;
  if (item.id.startsWith('hero-')) heroMap[item.id] = record;
  else platesMap[item.id] = record;
}

// 2. Encode hero-scrub.mp4 via encode-scrub.mjs (gap <= 8, <= 5.8 MB)
const heroRaw = path.join(rawDir, 'hero_scrub_raw.mp4');
const heroOut = path.join(publicDir, 'hero-scrub.mp4');
if (!existsSync(heroRaw)) throw new Error(`Missing hero raw video: ${heroRaw}`);
let heroCrf = 20;
for (const crf of [20, 21, 22]) {
  run('node', [encodeScrubScript, heroRaw, heroOut, '--crf', String(crf), '--gop', '8', '--width', '1280']);
  if (statSync(heroOut).size <= 5_800_000) {
    heroCrf = crf;
    break;
  }
}
run('node', [encodeScrubScript, '--check', heroOut, '--gop', '8']);
const heroVidInfo = probeVideo(heroOut);
const heroVidBytes = statSync(heroOut).size;
const heroVideoRecord = {
  id: 'hero-scrub-video',
  kind: 'video',
  sceneId: 'scene-01-hero-approach,scene-02-hero-boundary,scene-03-hero-settle',
  file: 'public/assets/hero-scrub.mp4',
  url: '/assets/hero-scrub.mp4',
  format: 'mp4',
  bytes: heroVidBytes,
  crf: heroCrf,
  dims: { width: heroVidInfo.width, height: heroVidInfo.height },
  alt: 'Continuous 8-second scroll-driven descent over frosted obsidian ice canopy to chilled Coca-Cola contour glass bottle and red aluminum can',
  meta: heroVidInfo,
};
filesList.push(heroVideoRecord);
byId['hero-scrub'] = heroVideoRecord;
console.log(`[hero-scrub] hero-scrub.mp4: ${heroVidInfo.width}x${heroVidInfo.height}, ${(heroVidBytes / 1048576).toFixed(2)} MB, crf=${heroCrf}, maxGap=${heroVidInfo.maxKeyframeGap}`);

// 3. Extract 24fps inspection frames into raw_assets/frames/hero_scrub/ (kept out of public/assets/)
const framesInspectDir = path.join(rawDir, 'frames', 'hero_scrub');
mkdirSync(framesInspectDir, { recursive: true });
run('ffmpeg', ['-y', '-v', 'error', '-i', heroOut, '-vf', 'fps=24', '-q:v', '3', path.join(framesInspectDir, 'frame_%04d.jpg')]);
const extractedFrames = readdirSync(framesInspectDir).filter((f) => f.endsWith('.jpg')).sort();
console.log(`[frames] Extracted ${extractedFrames.length} 24fps inspection frames to ${framesInspectDir}`);

// 4. Encode 5 secondary loop videos (<= 2.2 MB, 720p, -an, +faststart)
for (const lv of LOOP_VIDEOS) {
  const src = path.join(rawDir, lv.rawFile);
  if (!existsSync(src)) throw new Error(`Missing raw video: ${src}`);
  const out = path.join(publicDir, lv.outFile);
  const { bytes, crf } = encodeLoopVideo({ src, out, maxBytes: lv.maxBytes });
  const vinfo = probeVideo(out);
  const entry = {
    id: lv.id,
    kind: 'video',
    sceneId: lv.sceneId,
    poster: `/assets/${lv.posterId}.webp`,
    file: `public/assets/${lv.outFile}`,
    url: `/assets/${lv.outFile}`,
    format: 'mp4',
    bytes,
    crf,
    withinBudget: bytes <= lv.maxBytes,
    dims: { width: vinfo.width, height: vinfo.height },
    alt: lv.alt,
    meta: vinfo,
  };
  filesList.push(entry);
  byId[lv.id] = entry;
  videosMap[lv.id] = entry;
  console.log(`[loop-video] ${lv.outFile}: ${vinfo.width}x${vinfo.height}, ${(bytes / 1048576).toFixed(2)} MB (crf=${crf}, budget=${(lv.maxBytes / 1048576).toFixed(2)} MB)`);
}

// 5. Write public/assets/manifest.json (schema 3.0.0)
const manifest = {
  schemaVersion: '3.0.0',
  generatedAt: new Date().toISOString(),
  projectName,
  budgets: {
    heroImageBytes: 180_000,
    plateImageBytes: 90_000,
    heroScrubVideoBytes: 5_800_000,
    loopVideoBytes: 2_200_000,
  },
  hero: {
    video: heroVideoRecord,
    poster: heroMap['hero-poster'],
    end: heroMap['hero-end'],
    mobileStatic: '/assets/hero-end-640w.webp',
    inspectionFramesDir: 'raw_assets/frames/hero_scrub',
    inspectionFrameCount: extractedFrames.length,
  },
  videos: videosMap,
  plates: platesMap,
  files: filesList,
  byId,
};
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`[manifest] Wrote ${manifestPath} (${filesList.length} total public entries)`);

// 6. Build comprehensive labeled contact.jpg via Pillow
const tiles = [
  ['hero_start_frame', path.join(rawDir, 'hero_start_frame.png')],
  ['hero_end_frame', path.join(rawDir, 'hero_end_frame.png')],
  ['plate_craft_pour', path.join(rawDir, 'plate_craft_pour.png')],
  ['plate_pack_original_v3', path.join(rawDir, 'plate_pack_original_v3.png')],
  ['plate_pack_zero_sugar', path.join(rawDir, 'plate_pack_zero_sugar.png')],
  ['plate_pack_cherry', path.join(rawDir, 'plate_pack_cherry.png')],
  ['plate_pack_vanilla', path.join(rawDir, 'plate_pack_vanilla.png')],
  ['plate_moment_host', path.join(rawDir, 'plate_moment_host.png')],
  ['plate_moment_reset', path.join(rawDir, 'plate_moment_reset.png')],
  ['plate_moment_cinema', path.join(rawDir, 'plate_moment_cinema.png')],
  ['hero_scrub: start', path.join(rawDir, '_inspect/hero_scrub_start.jpg')],
  ['hero_scrub: mid', path.join(rawDir, '_inspect/hero_scrub_mid.jpg')],
  ['hero_scrub: end', path.join(rawDir, '_inspect/hero_scrub_end.jpg')],
  ['craft_pour: start', path.join(rawDir, '_inspect/craft_pour_start.jpg')],
  ['craft_pour: mid', path.join(rawDir, '_inspect/craft_pour_mid.jpg')],
  ['craft_pour: end', path.join(rawDir, '_inspect/craft_pour_end.jpg')],
  ['original_vid: start', path.join(rawDir, '_inspect/flavor_original_start.jpg')],
  ['original_vid: mid', path.join(rawDir, '_inspect/flavor_original_mid.jpg')],
  ['original_vid: end', path.join(rawDir, '_inspect/flavor_original_end.jpg')],
  ['zero_sugar_vid: start', path.join(rawDir, '_inspect/flavor_zero_sugar_start.jpg')],
  ['zero_sugar_vid: mid', path.join(rawDir, '_inspect/flavor_zero_sugar_mid.jpg')],
  ['zero_sugar_vid: end', path.join(rawDir, '_inspect/flavor_zero_sugar_end.jpg')],
  ['cherry_vid: start', path.join(rawDir, '_inspect/flavor_cherry_start.jpg')],
  ['cherry_vid: mid', path.join(rawDir, '_inspect/flavor_cherry_mid.jpg')],
  ['cherry_vid: end', path.join(rawDir, '_inspect/flavor_cherry_end.jpg')],
  ['vanilla_vid: start', path.join(rawDir, '_inspect/flavor_vanilla_start.jpg')],
  ['vanilla_vid: mid', path.join(rawDir, '_inspect/flavor_vanilla_mid.jpg')],
  ['vanilla_vid: end', path.join(rawDir, '_inspect/flavor_vanilla_end.jpg')],
];

const py = `
import os
from PIL import Image, ImageDraw

tiles = ${JSON.stringify(tiles)}
cols = 4
tile_w, tile_h = 480, 270
pad = 12
label_h = 30
rows = (len(tiles) + cols - 1) // cols
canvas = Image.new("RGB", (cols * tile_w + (cols + 1) * pad, rows * (tile_h + label_h) + (rows + 1) * pad), (11, 11, 13))
draw = ImageDraw.Draw(canvas)

for idx, (label, p) in enumerate(tiles):
  if not os.path.exists(p):
    raise FileNotFoundError(f"Missing contact tile: {p}")
  r, c = divmod(idx, cols)
  x = pad + c * (tile_w + pad)
  y = pad + r * (tile_h + label_h + pad)
  with Image.open(p) as raw_im:
    ow, oh = raw_im.size
    im = raw_im.convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
  canvas.paste(im, (x, y))
  draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=(22, 22, 27))
  draw.text((x + 10, y + tile_h + 9), f"{label} ({ow}x{oh})", fill=(232, 236, 239))

canvas.save(${JSON.stringify(contactPath)}, format="JPEG", quality=90)
print(f"[contact] Saved {${JSON.stringify(contactPath)}} ({canvas.size[0]}x{canvas.size[1]}, {len(tiles)} tiles)")
`;
run('python3', ['-c', py]);
