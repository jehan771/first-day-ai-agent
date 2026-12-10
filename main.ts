import { mkdirSync, writeFileSync } from "node:fs";

// Final line (82 chars): log assumptions first, because an agent's
// first mistake almost always hides in something it assumed silently.
const LINE =
  "Log every assumption before you act \u2014 your first mistake is hiding in one of them.";

// Write exactly one line, no trailing newline, so the gate sees
// 1-140 characters of UTF-8 text and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
