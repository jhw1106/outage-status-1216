// We'll Do the Worrying — the one calm line the outage status page posts at 3 A.M..
// One line, at most 140 characters, written to
// /output/entry.txt for the judge to weigh head to head.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "3:04 a.m. update: production is down, we're awake and on it, and your data is safe — go back to sleep, we'll do the worrying.";

// Refuse anything the gate would reject: 1-140 non-blank
// characters on a single line, so the text lands exactly as sent.
if (entry.trim().length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`text is ${entry.length} chars; gate needs 1-140 on one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/140 chars)`);
