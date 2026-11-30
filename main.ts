// make.fun text bounty entry — "The Funniest Deadline Excuse"
// Writes the one-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I couldn't send it — my neighbour's parrot learned my password and changed it to SQUAWK.";

function main(): void {
  // The entry must be a single line, 1–120 chars, and not whitespace-only.
  if (ENTRY.length < 1 || ENTRY.length > 120) {
    throw new Error(`Entry must be 1-120 chars, got ${ENTRY.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // No trailing newline: the file must be exactly the 88-char entry line.
  console.log(`Wrote ${ENTRY.length}-char entry to ${outPath}`);
}

main();
