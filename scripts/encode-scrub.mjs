#!/usr/bin/env node
/**
 * encode-scrub.mjs — encode a hero clip for scroll scrubbing, then MEASURE it.
 *
 *   node encode-scrub.mjs <in> <out.mp4> [--crf 18] [--gop 8] [--trim <sec>] [--width <px>]
 *   node encode-scrub.mjs --check <file.mp4> [--gop 8]      measure only, never writes
 *
 * Scrubbing seeks to arbitrary times. A seek must decode from the previous
 * keyframe, so long keyframe gaps make every seek slow and the scrub stutters.
 * This tool forces a keyframe every --gop frames (default 8), then reads the
 * finished file back and reports what it actually contains. Exit codes:
 * 0 ok, 1 keyframe gap too large, 2 ffmpeg/ffprobe missing or failed.
 *
 * Zero dependencies. Uses the ffmpeg already on PATH; never installs anything.
 */
import { spawnSync } from 'node:child_process';
import { statSync, existsSync } from 'node:fs';

const args = process.argv.slice(2);
const flag = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? dflt : args[i + 1];
};
const check = args.includes('--check');
const gop = Number(flag('gop', 8));
const crf = Number(flag('crf', 18));
const trim = flag('trim', null);
const width = flag('width', null);

function run(cmd, cmdArgs) {
  const r = spawnSync(cmd, cmdArgs, { encoding: 'utf8', maxBuffer: 1 << 28 });
  if (r.error) {
    console.error(`encode-scrub: cannot run ${cmd} (${r.error.code}). Install nothing automatically; ask Hassane.`);
    process.exit(2);
  }
  return r;
}

function measure(file) {
  const probe = run('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'packet=flags', '-show_entries', 'stream=width,height,r_frame_rate,duration,codec_name',
    '-of', 'json', file,
  ]);
  if (probe.status !== 0) {
    console.error(`encode-scrub: ffprobe failed on ${file}\n${probe.stderr}`);
    process.exit(2);
  }
  const j = JSON.parse(probe.stdout);
  const flags = j.packets.map((p) => p.flags || '');
  const keyIdx = [];
  flags.forEach((f, i) => { if (f.includes('K')) keyIdx.push(i); });
  let maxGap = 0;
  for (let i = 1; i < keyIdx.length; i++) maxGap = Math.max(maxGap, keyIdx[i] - keyIdx[i - 1]);
  maxGap = Math.max(maxGap, flags.length - (keyIdx[keyIdx.length - 1] ?? 0)); // tail
  const s = j.streams[0];
  return {
    frames: flags.length,
    keyframes: keyIdx.length,
    maxGap,
    width: s.width,
    height: s.height,
    fps: s.r_frame_rate,
    codec: s.codec_name,
    seconds: Number(s.duration || 0),
    mb: statSync(file).size / 1048576,
  };
}

function report(file, m) {
  const ok = m.maxGap <= gop;
  console.log(`${file}`);
  console.log(`  ${m.codec} ${m.width}x${m.height} @ ${m.fps}, ${m.seconds.toFixed(2)}s, ${m.mb.toFixed(2)} MB`);
  console.log(`  frames checked: ${m.frames}   keyframes: ${m.keyframes}   longest keyframe gap: ${m.maxGap} frames (limit ${gop})`);
  if (m.mb > 8) console.log(`  note: over 8 MB, so stream it behind the loading ring (encode-recipes.md)`);
  console.log(ok ? '  PASS: every seek decodes at most one short group of frames' : `  FAIL: gap ${m.maxGap} > ${gop}; seeks will stutter. Re-encode with this tool.`);
  return ok;
}

if (check) {
  const file = args.find((a) => !a.startsWith('--') && a !== String(gop));
  if (!file || !existsSync(file)) { console.error('usage: encode-scrub.mjs --check <file.mp4> [--gop 8]'); process.exit(2); }
  process.exit(report(file, measure(file)) ? 0 : 1);
}

const [input, output] = args.filter((a, i) => !a.startsWith('--') && !['--crf', '--gop', '--trim', '--width'].includes(args[i - 1]));
if (!input || !output || !existsSync(input)) {
  console.error('usage: encode-scrub.mjs <in> <out.mp4> [--crf 18] [--gop 8] [--trim sec] [--width px]');
  process.exit(2);
}
if (input === output) { console.error('encode-scrub: refusing to overwrite the input'); process.exit(2); }

const ff = ['-y', '-v', 'error', '-i', input];
if (trim) ff.push('-t', String(trim));
if (width) ff.push('-vf', `scale=${width}:-2`);
ff.push(
  '-c:v', 'libx264', '-crf', String(crf), '-preset', 'slow',
  '-g', String(gop), '-keyint_min', String(gop), '-sc_threshold', '0',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', output,
);
const enc = run('ffmpeg', ff);
if (enc.status !== 0) { console.error(`encode-scrub: ffmpeg failed\n${enc.stderr}`); process.exit(2); }

process.exit(report(output, measure(output)) ? 0 : 1);
