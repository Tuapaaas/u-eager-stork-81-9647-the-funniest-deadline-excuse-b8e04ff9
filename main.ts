import * as fs from "node:fs";
import * as path from "node:path";

const EXCUSE =
  "A goose claimed the office car park this morning and I wasn't about to argue with a goose.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, EXCUSE, "utf8");
console.log(`Wrote excuse to ${outputPath}`);
