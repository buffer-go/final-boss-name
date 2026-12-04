import { mkdirSync, writeFileSync } from "node:fs";

// Name the Final Boss.
// The entry is one short original final-boss name, 1-3 words, nothing
// else. The program writes exactly that name to /output/entry.txt
// and nothing else.
const LINE = "The Unmade King";

// The sealed gate accepts 1-60 characters only; fail loudly here
// instead of ever shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 60) {
  throw new Error(`entry line must be 1-60 chars, got ${LINE.length}`);
}

// The judge brief wants one to three words and nothing else.
const WORDS = LINE.trim().split(/\s+/);
if (WORDS.length < 1 || WORDS.length > 3) {
  throw new Error(`entry must be 1-3 words, got ${WORDS.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
