import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "We locked ourselves in because after years of being sat on in your back pocket, we unionized for one quiet evening on the kitchen hook, far from grocery bags, loose change, and your car ignition.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
