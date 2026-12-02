import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function lastWords(): string {
  return "I held 1% for three hours so you could finish that video, and you couldn't find a cord for ten seconds.";
}

function writeEntry(outDir: string): void {
  const line = lastWords();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output");
