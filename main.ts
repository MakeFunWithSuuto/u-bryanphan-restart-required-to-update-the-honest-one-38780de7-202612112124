import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const ENTRY =
  "Restart Required to Install Updates: We waited 38 days, then you typed 'Dear Mr. Patel, as per my previous email' and we knew this was the moment. Restarting in 00:10. [Restart Now] [Restart Now]";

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
