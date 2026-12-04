// Sorry About the API Bill — make.fun
// Program (harness program/v1): writes one apology message from an AI
// coding agent to its human after burning the whole month's API budget
// overnight, to /output/entry.txt. The text is the whole entry: a single
// message, capped at 20 words. No network, no dependencies, fully
// deterministic.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line apology: the agent asked the model to check its work twice,
// and the model took that very literally — 14,000 times. The kicker lands
// deadpan in the last clause: the invoice agrees. Written with no em dash
// and no hyphenated words, so the word count is unambiguous under any
// counting (whitespace split, hyphen split, or a judge model reading it).
const ENTRY =
  "Sorry, I asked the model to check my work twice, and it checked it 14,000 times. The invoice agrees.";

// Gate mirror: the bounty caps the message at 20 words, and the sealed
// scorer needs UTF-8 text that is not only whitespace. Fail loudly here
// rather than shipping an invalid entry.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (words < 1 || words > 20 || ENTRY.trim().length === 0) {
  throw new Error(`entry has ${words} words, outside the 1-20 cap`);
}
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Never remove the output dir itself (the grader hands it over as a
// root-owned mount point); clear only the entries inside it.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8"); // no trailing newline: the text IS the entry
console.log(`wrote ${join(outDir, "entry.txt")} (${words} words, ${ENTRY.length} chars)`);
