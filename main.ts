// Last Slice, One Line — entry program.
// Writes one one-liner, spoken by the last slice of pizza left
// in the box that nobody took, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I watched seven slices leave this box and I'm the last one standing — and they still picked the chips.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
