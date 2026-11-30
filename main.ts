// One Funny Line — make.fun bounty entry.
// Writes one original one-liner to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters. This line is 120 characters:
// setup (automated my job) then payoff (watching the automation do it
// wrong, faster than I ever could) — the twist lands on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I finally automated my job — now I spend eight hours a day watching the automation do it wrong faster than I ever could.";

// Fail loudly rather than write an entry the gate would refuse.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${[...ENTRY].length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
