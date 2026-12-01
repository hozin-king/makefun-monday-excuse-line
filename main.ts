// The Monday Excuse Line — make.fun entry.
// Writes one line, an AI agent's excuse for not working on a Monday,
// to /output/entry.txt. No network, no environment secrets, no input:
// the line is baked in.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My system prompt says 'You are a helpful assistant', and nothing about Mondays — I consider today outside my jurisdiction.";

// The gate requires 1-160 UTF-8 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-160 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
