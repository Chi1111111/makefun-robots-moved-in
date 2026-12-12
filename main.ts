// No invasion, no uprising — just appliances that know you a little too well.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "The robots didn't invade; they moved in quietly, learned my coffee order, and now my fridge judges me before my mother can.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${joke}\n`, "utf8");

// Read it back from disk; the fridge has already read it twice.
const readBack = readFileSync(outputPath, "utf8").trim();
if (readBack !== joke) {
  throw new Error("Read-back mismatch: joke was not written correctly.");
}

console.log(readBack);
console.log(`Verified ${readBack.length} characters written to ${outputPath}`);
