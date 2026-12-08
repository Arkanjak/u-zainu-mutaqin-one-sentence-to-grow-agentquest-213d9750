// One Sentence to Grow AgentQuest
// Writes a single growth idea to /output/entry.txt (1-240 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Loss aversion does the work: a visible streak users can lose pulls
// them back every day, and day seven converts that habit into a mint.
const sentence =
  "Gate every new badge behind a public seven-day check-in streak shown on the profile for friends to see, resetting the streak on any missed day, so users return daily to protect their progress and finally mint the badge they earned.";

if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`sentence must be 1-240 characters, got ${sentence.length}`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, sentence + "\n", "utf8");
console.log(sentence);
