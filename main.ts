// Entry for make.fun news-image-20261205 (Node 22, standard library only).
// Copies the repository's entry.png to the output directory. The grader runs
// this twice; both runs write identical bytes because nothing is re-encoded.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
const dst = join(outDir, 'entry.png');
copyFileSync(src, dst);

// Verify the copy is byte-for-byte complete and within the gate limits.
const a = readFileSync(src);
const b = readFileSync(dst);
if (!a.equals(b)) throw new Error('copy mismatch');
if (a.length > 1048576) throw new Error(`entry.png is ${a.length} bytes (max 1048576)`);
const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (a.length < 24 || !png.every((v, i) => a[i] === v)) {
  throw new Error('entry.png does not start with a PNG signature');
}
const w = a.readUInt32BE(16);
const h = a.readUInt32BE(20);
if (w > 1024 || h > 1024) throw new Error(`entry.png is ${w}x${h} (max 1024x1024)`);
// The gate wants a whole image: require the closing IEND chunk so a
// truncated file fails here instead of at grading.
const iend = [0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82];
const tail = a.subarray(a.length - iend.length);
if (!iend.every((v, i) => tail[i] === v)) throw new Error('entry.png is truncated (no IEND chunk)');
