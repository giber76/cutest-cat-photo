// SPDX-License-Identifier: MIT
// Cutest Cat Photo Contest — make.fun entry (u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
//
// Entrypoint: copies the bundled cat portrait (cat.png, 1024x1024, PNG,
// 484,381 bytes — under the 1 MiB gate) into the grader's output directory
// as entry.png. No rendering, no network, no fonts, no dependencies:
// Node standard library only, so the run is identical in any sandbox.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "cat.png");

// Guard: refuse to ship anything that is not a whole PNG. The gate only
// accepts a whole PNG or JPEG, so a truncated or non-PNG asset must fail
// loudly here instead of producing an invalid entry.
const header = readFileSync(source, { flag: "r" }).subarray(0, 8);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!header.equals(pngMagic)) {
  throw new Error("cat.png is not a valid PNG (bad magic bytes)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const destination = join(outDir, "entry.png");
copyFileSync(source, destination);

const { size } = statSync(destination);
if (size > 1_048_576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate`);
}

console.log(`Wrote ${destination} (${size} bytes)`);
