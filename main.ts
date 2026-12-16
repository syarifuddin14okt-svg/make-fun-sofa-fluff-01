// Sofa Fluff Denial — entry program.
//
// The artwork ships in this repository as sofa.png (1024x1024). This
// program's only job is to place that exact image at entry.png inside
// the output directory the grader provides, after checking the file
// really is the PNG the gate expects. Node standard library only.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "sofa.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

const MAX_BYTES = 1024 * 1024; // gate cap: 1 MiB
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function checkPng(bytes: Buffer, label: string): void {
  if (bytes.length === 0 || bytes.length > MAX_BYTES) {
    throw new Error(`${label}: ${bytes.length} bytes, outside 1..${MAX_BYTES}`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      throw new Error(`${label}: missing PNG signature`);
    }
  }
  // IHDR width/height sit at bytes 16..24, big-endian.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== 1024 || height !== 1024) {
    throw new Error(`${label}: ${width}x${height}, expected 1024x1024`);
  }
}

const artwork = readFileSync(source);
checkPng(artwork, "sofa.png");
// A truncated copy would still pass the header checks above, so also
// require the IEND trailer that ends every complete PNG file.
const trailer = artwork.subarray(artwork.length - 12);
if (trailer.toString("latin1", 4, 8) !== "IEND") {
  throw new Error("sofa.png: missing IEND trailer, file looks truncated");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = readFileSync(target);
checkPng(written, "entry.png");
if (!written.equals(artwork)) {
  throw new Error("entry.png differs from sofa.png after copying");
}
console.log(`wrote ${target} (${statSync(target).size} bytes, 1024x1024)`);
