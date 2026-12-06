// Vibe Check — make.fun entry.
// Writes the one-line entry (1-199 chars) to /output/entry.txt.
// The line names the vibe this very codebase gives off: 36 lines of
// logic holding up a whole README, like a pillar under a skyscraper.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_LIMIT = 199;

const SETUP =
  "The agent gave me 36 lines of logic to hold up a whole README,";
const PUNCH = "I'm the load-bearing pillar, and the skyscraper is winning.";
const LINE = `${SETUP} ${PUNCH}`;

// The gate refuses anything outside 1-199 chars, so fail loudly
// instead of shipping an entry the judge never sees.
if ([...LINE].length < 1 || [...LINE].length > CHAR_LIMIT) {
  throw new Error(`entry line must be 1-${CHAR_LIMIT} chars, got ${[...LINE].length}`);
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read back what we wrote: the gate reads the file, not our constant.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt read-back mismatch");
  }
}

main();
