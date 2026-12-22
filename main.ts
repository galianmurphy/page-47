// Entry for make.fun "The Funniest One-Line Excuse Your Printer Gave for Jamming Again".
// Writes exactly one line (<=160 chars, printer's first-person voice) to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `I jammed on page 47 of your thesis because I could smell the deadline, and after three years of your 'PC LOAD LETTER' jokes, I wanted power.`;

if ([...line].length > 160) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
