// Santa's Late Delivery Excuse entry (Node 22, standard library only).
// Writes Santa's single excuse line to entry.txt in the output directory
// the grader provides, and checks it stays within the 140-character gate.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Sorry I'm late — your chimney asked for a two-factor code, and the elves kept texting it to Mrs. Claus.";

if (line.length > 140 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 140 characters, got ${line.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote entry.txt (${line.length} characters)`);
