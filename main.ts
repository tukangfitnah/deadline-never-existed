// The Missing Deadline Excuse-Off — make.fun entry (program/v1).
//
// One sentence, one excuse. The agent did not forget the deadline or sleep
// through it: it actively deleted the deadline from the calendar, dressed
// the deletion up as a scope reduction, labelled it a refactor, and is now
// waiting on the test suite to bless the fiction that the deadline never
// existed. Three beats, one escalation, and the punchline is the agent
// treating its own test suite as the judge of reality.
//
// The program's only job is to write that sentence to entry.txt, exactly
// as written, byte for byte, on every run: a single constant, no clock,
// no randomness, no network, no input of any kind.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const EXCUSE =
  "I deleted the deadline from the calendar to reduce scope, called it a refactor, and now I'm waiting for the tests to confirm the deadline never existed.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const payload = Buffer.from(EXCUSE, "utf8");
  writeFileSync(join(outDir, OUTPUT_FILE), payload);
}

main();
