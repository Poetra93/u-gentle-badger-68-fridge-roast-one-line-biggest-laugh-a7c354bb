import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My smart fridge updated itself all night to tell me the milk expired — the milk knew, I knew, only the fridge needed Wi-Fi to find out.";

const lineLength = [...LINE].length;
if (LINE.includes("\n") || lineLength < 1 || lineLength > 200) {
  throw new Error(
    `Roast line must be a single line of 1-200 code points (got ${lineLength})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
