import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const ENTRY =
  "Restart Required to Install Updates: You snoozed us 47 times, so we waited until you were 99% through an unsaved 9,000-word essay. [Restart Now] [Restart Now]";

function main(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS || ENTRY.trim().length === 0) {
    throw new Error(`Invalid entry length: ${chars}`);
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
