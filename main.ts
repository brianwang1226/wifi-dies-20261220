// The backup plan is not a book or a walk: deal Uno to the cat,
// lose three hands in 20 minutes, and let the router return
// just to watch the rematch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "When the Wi-Fi dies, I deal Uno to my cat, lose three hands in 20 minutes, and the router comes back just to watch the rematch.";

const chars = [...line].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry is ${chars} chars, outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
