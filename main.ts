// Missed the 9 AM Call? Best One-Line Excuse Wins (make.fun)
// Writes one excuse line to $OUTPUT_DIR/entry.txt (default /output).
// Gate: UTF-8 text, 1-120 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision 3: keep "AM" — three chars to pin the occasion to the 9 AM call
// (the top judging criterion) is worth it; the semicolon keeps the swap
// parallel and lands "banana" as the last word. Final line: 107 chars.
const line =
  "Sorry I missed the 9 AM — my daughter packed my phone in her lunchbox; it went to school, I got the banana.";

// Guard the gate locally so a future edit can never ship an invalid entry.
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-120 chars, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
