// Waking up was not the failure. Holding the vote was.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "I woke up for every alarm. Then I held a vote. Sleep won unanimously, and now it runs mornings.";

if (excuse.length === 0 || excuse.length > 120) throw new Error("gate is 1-120 chars");
if (/[\r\n]/.test(excuse)) throw new Error("one line only");
// Clean spacing, because the confession should sound blurted, not padded.
if (excuse.trim() !== excuse) throw new Error("edge whitespace found");
if (excuse.includes("  ")) throw new Error("double space found");
if (excuse.includes("\t")) throw new Error("tab found");
// The vote is the mechanism; without it this is just another alarm line.
for (const needed of ["every alarm", "held a vote", "runs mornings"]) {
  if (!excuse.includes(needed)) throw new Error(`missing beat: ${needed}`);
}
// Sleep must win outright, or the takeover at the end makes no sense.
if (!excuse.includes("unanimously")) throw new Error("vote must be unanimous");
// Three short sentences: wake, vote, regime change.
if (excuse.split(". ").length < 3) throw new Error("needs three beats");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
const seen = readFileSync("/output/entry.txt", "utf8").replace(/\n$/, "");
if (seen !== excuse) throw new Error("output changed on read-back");
console.log("entry ready:", excuse.length, "chars");
