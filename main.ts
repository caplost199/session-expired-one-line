import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your session has expired. Please log in again — everything unsaved was deleted for your protection, which is why we waited until you clicked Save.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (line.length < 1 || line.length > 199 || /[\r\n]/.test(line)) {
  console.error(`Self-check failed: ${line.length} characters, one line required.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote entry.txt (${line.length} characters).`);
