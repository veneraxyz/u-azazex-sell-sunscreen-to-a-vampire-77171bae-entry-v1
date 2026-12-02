import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "SPF 5000: one coat survives the school run, the lunch queue, and high noon without a single flame — money-back guarantee, or your afterlife refunded.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
