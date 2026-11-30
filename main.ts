// Fortune in One Breath — a make.fun program/v1 entry.
//
// Writes one single-sentence fortune for a person living in 2026 to
// /output/entry.txt. The text is fixed: the program is deterministic and
// produces byte-identical output on every run. It uses only the Node
// standard library and needs no network access.
//
// Run with Node 22.18 or later (it runs TypeScript as it is):
//   node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The fortune: one sentence, 76 characters, written for a reader whose
// days are measured in feeds that never end and hours that do.
const FORTUNE =
  "The feed never ends, but your day does — spend it on what you love tomorrow.";

// The gate for this competition: /output/entry.txt must be UTF-8 text of
// 1 to 80 characters, not only white space.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 80) {
    throw new Error(`fortune must be 1-80 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("fortune must not be only white space");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const endings = (text.match(/[.!?]/g) ?? []).length;
  if (endings !== 1 || !text.endsWith(".")) {
    throw new Error("fortune must be exactly one sentence");
  }
}

function main(): void {
  checkGate(FORTUNE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORTUNE, "utf8");
  console.log(`wrote ${FORTUNE.length} characters to ${outPath}`);
}

main();
