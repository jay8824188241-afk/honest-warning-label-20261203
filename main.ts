// The Most Honest Warning Label for Humans — make.fun bounty entry.
// Writes one single-line warning label to /output/entry.txt.
// Zero dependencies; deterministic: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Requires sleep, snacks, and patience; claims 'I'm fine' while running on 2% battery and pure stubbornness.";

// Self-checks mirroring the contest gate and brief, so a bad edit fails loudly
// instead of shipping an invalid entry.
function validate(label: string): void {
  if (label.includes("\n") || label.includes("\r")) {
    throw new Error("label must be a single line");
  }
  const chars = [...label].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`label must be 1-180 characters, got ${chars}`);
  }
  if (label.trim().length === 0) {
    throw new Error("label must not be only white space");
  }
  const words = label.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`label must be at most 25 words, got ${words}`);
  }
}

validate(LABEL);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
