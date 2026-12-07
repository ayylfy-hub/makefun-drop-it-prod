// Entry: Drop It Like It's Prod
// A one-liner about a production database mishap, final version.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Great news: the production database is now fully normalized",
  "— every table has exactly zero rows,",
  "and I have already drafted the postmortem",
  "blaming the migration I ran.",
];
const entry = lines.join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars) to ${target}/entry.txt`);
