// The Worst Excuse for Replying k to a Three-Paragraph Message: entry program.
// Writes one funny one-line excuse to /output/entry.txt (gate: 1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX_CHARS = 280;
const EXCUSE = "I typed three paragraphs back, then my phone hit 1% and I had four seconds to pick the most important letter.";

function checkGate(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > GATE_MAX_CHARS) throw new Error(`excuse is ${chars} chars; gate allows 1-${GATE_MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("excuse must be a single line");
  return chars;
}

const excuse = EXCUSE.trim();
const chars = checkGate(excuse);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
