// Entry for make.fun news-image-20261205 (Node 22, standard library only).
// "The World in One Day: 5 December 2026" — a 1024x1024 broadsheet image
// summing up Saturday 5 December 2026 world news in 34 sourced stories.
// Copies the repository's entry.png to the output directory unchanged.
// The grader runs this program twice; both runs write identical bytes
// because the image is copied verbatim, never re-encoded.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const src = new URL('./entry.png', import.meta.url);
const dst = join(outDir, 'entry.png');
copyFileSync(src, dst);

// Byte-size self-check: the copy must be exactly as large as the source.
const sourceBytes = readFileSync(src);
const outputBytes = readFileSync(dst);
if (sourceBytes.length !== outputBytes.length) {
  throw new Error(
    `entry.png copy size mismatch: source ${sourceBytes.length} bytes, output ${outputBytes.length} bytes`,
  );
}
if (!sourceBytes.equals(outputBytes)) {
  throw new Error('entry.png copy mismatch: output bytes differ from source');
}

// Format guard: fail loudly here, with the actual size, if the bundled
// image is not a complete PNG within the 1 MiB gate limit.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (
  sourceBytes.length < PNG_SIGNATURE.length ||
  !PNG_SIGNATURE.every((byte, i) => sourceBytes[i] === byte)
) {
  throw new Error(`entry.png (${sourceBytes.length} bytes) does not start with a PNG signature`);
}
if (sourceBytes.length > 1048576) {
  throw new Error(`entry.png is ${sourceBytes.length} bytes, over the 1048576-byte limit`);
}
