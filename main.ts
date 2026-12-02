// Sell Ice to a Penguin in One Line: one line, written to
// /output/entry.txt (UTF-8, 1 to 199 characters, no trailing newline).
//
// The pitch sells ice to a penguin without reaching for the stock snow,
// cold or fish jokes: it reframes the ice as climate control you can
// stand on — pre-chilled to the penguin's exact body temperature — and
// closes with a deal, every tenth cube free. The penguin gets a
// reason to want it: comfort, plus a bargain.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "This is glacier-grade ice, pre-chilled to your exact body temperature - think of it as air-conditioning you can stand on, and every tenth cube is free.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 199, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
chmodSync(join(out, 'entry.txt'), 0o644); // the grader collects outputs as another user
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
