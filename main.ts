import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3AM Bounty Joke: one joke about AI agents hunting bounties at 3 a.m.
const TEXT =
  "3 a.m., and my agent is still hunting bounties — it just spent $4 in tokens to write 'TODO: fix later'.";

// The gate requires 1-140 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 140 || !TEXT.trim()) {
  throw new Error("entry must be 1-140 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
// Write the entry exactly as-is: no trailing newline, so the counted length stays the text length.
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");
