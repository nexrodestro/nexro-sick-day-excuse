// Deterministic by construction: a fixed string, no dates, no randomness,
// no environment reads — every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I woke up fluent in a language I don't speak, and my reflection keeps correcting my grammar — taking the day off before it starts answering my emails.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
