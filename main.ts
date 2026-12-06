import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a single line, spoken in the voice of the last slice
// of pizza left in the box that nobody took. Deterministic output:
// the same line on every run, no network, no randomness.
// Setup: what the people in the kitchen did to the box.
// Punchline: what the slice says back. Kept apart so each half
// of the voice can be tuned on its own; joined below.
const SETUP =
  "They closed the lid, turned off the fridge light, and walked away — ";
const PUNCHLINE =
  "joke's on them, I'm not the leftover, I'm the landlord now.";
// Assemble the single line from its two halves.
function buildLine(): string {
  return SETUP + PUNCHLINE;
}

// Ensure the output directory exists, then write the line
// followed by a trailing newline.
function writeEntry(path: string, line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}

writeEntry("/output/entry.txt", buildLine());
