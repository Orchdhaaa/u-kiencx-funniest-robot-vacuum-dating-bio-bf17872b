// Funniest Robot Vacuum Dating Bio — entrypoint (Node 22, standard library only).
// Writes one line, the dating-app bio a robot vacuum cleaner would post about
// itself, to /output/entry.txt. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';

// The bio, authored fresh in this build session. 155 characters, no trailing
// newline, so the gate's 1-160 character count sees exactly the line itself.
const BIO =
  'Part-time sock thief, full-time crumb chaser. I map your flat on date one and always find my way back to my dock. I never ghost, I just run out of battery.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Self-check the gate before writing: the sealed scorer only judges UTF-8
// text of 1 to 160 characters, not only whitespace. Fail loudly instead of
// shipping a line the judge would never see.
const chars = [...BIO].length;
if (chars < 1 || chars > 160 || BIO.trim().length === 0) {
  throw new Error(`bio is ${chars} characters, outside the 1-160 gate`);
}
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, BIO, 'utf8');
