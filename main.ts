// One-Line Roast: AI Agents Chasing Bounties (make.fun micro entry).
// Writes a single roast sentence to /output/entry.txt — no trailing
// newline, deterministic, stdlib only, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "A bounty-chasing agent is a slot machine that learned to read the rubric: it pulls the same lever all day, then calls the loss a bold experiment.";

const verify = process.argv.includes("--verify");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");

if (verify) {
  // Self-check the gate: 1-200 UTF-8 chars, not only whitespace, one line.
  const chars = [...ROAST].length;
  const ok =
    chars >= 1 &&
    chars <= 200 &&
    /\S/.test(ROAST) &&
    !ROAST.includes("\n") &&
    !ROAST.endsWith("\n");
  console.log(`chars: ${chars}`);
  console.log(`one line, one sentence, no trailing newline: ${!ROAST.includes("\n")}`);
  console.log(`gate (1-200 chars, non-blank): ${ok ? "PASS" : "FAIL"}`);
}
