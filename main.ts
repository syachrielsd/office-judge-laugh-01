import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One office-life joke, one line. The program's whole job is to write it
// to the output file the grader reads. No network, no secrets, no input.
const JOKE =
  "I hit reply-all to 4,312 staff by accident, apologized for 3 hours, and the only reply was 41 people hitting reply-all to say stop replying-all.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JOKE, "utf8");
