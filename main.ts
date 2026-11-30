// One-Line Language Roast — C++ templates.
// The joke: C++ template errors are famously enormous — a single mistyped
// angle bracket makes the compiler dump pages of nested-template gibberish,
// so the error message ends up longer than the code you were writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "C++ templates: one typo and the compiler prints an error longer than the program you were writing.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
if (outDir !== "/output") {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}
console.log(`wrote entry.txt (${LINE.length} chars)`);
