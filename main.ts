import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Morning. I did my part at 5 — the snooze button is now legally your co-signer on being late.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
