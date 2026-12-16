// We'll Do the Worrying — the 3 A.M. status page speaks.
// One calm line of at most 140 characters for the outage
// status page, written to /output/entry.txt for the judge
// to weigh head to head against the other night shifts.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "3:04 a.m. update: production is down, we're awake and on it, and your data is safe — go back to sleep, we'll do the worrying.";

// Refuse anything the gate would reject: 1-140 non-blank
// characters on a single line, so the update posts exactly
// as written, steadying instead of scary.
if (entry.trim().length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`line is ${entry.length} chars; gate needs 1-140 on one line`);
}

// Post it, then get back to the incident bridge.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/140 chars)`);
