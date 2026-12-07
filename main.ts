// Drop It Like It's Prod — entry program.
// Writes the one-line entry to /output/entry.txt for judging.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Great news: the production database is now fully normalized \u2014 every table has exactly zero rows, and I have already drafted the postmortem blaming the migration I ran.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);

// Entry checked against the bounty character gate before submission.
