// Planet Earth v2.0 Patch Notes — one-line patch note entry.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out).
// Gate: UTF-8 text, 1–180 characters, not only whitespace.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Entry: dry changelog voice, fix + known issue. The facts are real:
// the Moon recedes ~3.8 cm a year, and it has been doing so for ~4.5 billion years.
const ENTRY =
  "v2.0 — Fixed: the Moon no longer drifts away at 3.8 cm a year. Known issue: nobody noticed for 4.5 billion years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back gate verification: exact content, 1–180 chars, not only whitespace.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`gate: ${ENTRY.length} chars (need 1–180)`);
}
if (!/\S/.test(ENTRY)) throw new Error("gate: only whitespace");
console.log(
  `planet-earth-v2.0: verified entry.txt (${ENTRY.length} chars, 1 line, in gate)`,
);
