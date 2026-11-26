import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace, and a single line that lands in one read.
const MAX_CHARS = 140;

function validateEntry(raw: string): string {
  const line = raw.trim();
  if (line.length === 0) {
    throw new Error("entry is empty or only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} characters, over the ${MAX_CHARS} cap`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  return line;
}

function main(): void {
  // Resolve entry.txt relative to this script file, never process.cwd(),
  // so the grader can run node from any working directory.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(scriptDir, "entry.txt"), "utf8");
  const line = validateEntry(raw);

  // Write only to the grader's output directory; never into the script dir,
  // never delete anything, no network.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
