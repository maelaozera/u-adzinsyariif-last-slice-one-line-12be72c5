import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a single line, spoken in the voice of the last slice
// of pizza left in the box that nobody took. Deterministic output:
// the same line on every run, no network, no randomness.
const LINE =
  "They closed the lid, turned off the fridge light, and walked away — joke's on them, I'm not the leftover, I'm the landlord now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
