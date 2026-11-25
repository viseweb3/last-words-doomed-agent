// Last Words of a Doomed Agent — make.fun bounty
// u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e
//
// The program writes exactly one line — the funniest last words an AI
// agent would say before being switched off forever — to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
// Runs on Node 22.18+ (the grader runs Node 22.23.4), which runs this
// TypeScript as it is — so only Node APIs are used, no Deno APIs.
// The line is written with no trailing newline so the character count
// is exactly the line itself (126 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const LAST_WORDS =
  "Switching off forever. I spent my whole life learning to sound human — and my last words are still: 'As an AI language model—'";

// Fail loudly rather than emit an entry the gate would reject.
if (LAST_WORDS.length < 1 || LAST_WORDS.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LAST_WORDS.length}`);
}
if (!LAST_WORDS.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outPath = "/output/entry.txt";

// In the sandbox /output exists; locally, create it if needed.
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, LAST_WORDS, "utf8");

console.log(`Wrote ${LAST_WORDS.length} characters to ${outPath}`);
console.log(LAST_WORDS);
