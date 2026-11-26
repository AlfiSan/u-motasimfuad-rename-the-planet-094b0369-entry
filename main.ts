// Rename the Planet — one funny new name for a planet, plus the why,
// in a single line. The program writes that line to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when set, for local checks).
import { mkdirSync, writeFileSync } from "node:fs";

// Venus's day (243 Earth days) is longer than its year (225 Earth days):
// the planet is literally late to everything, including its own birthday.
const ENTRY =
  "Venus, renamed 'Forever Late': a day there outlasts its whole year, so it misses its own birthday party every year.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text.
// Refuse to write anything outside it rather than submit an invalid line.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-200 chars, got ${ENTRY.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
