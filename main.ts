// Sell a Comb to a Bald Man in One Line — writes one sales line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  // Pitch angle: the sale is a bargain today, and the comb is insurance for the hair's comeback day.
  "Sir, this comb is only $5 - buy it now while it's on sale, because the day your hair comes back, you'll want the good one waiting.";

// Validate the entry: non-empty, at most 199 characters, single line.
if (ENTRY.length === 0) {
  throw new Error("Entry must not be empty.");
}
if (ENTRY.length > 199) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 199 limit.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${outDir}/entry.txt (${ENTRY.length} characters).`);
