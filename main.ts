import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence, One Unpopular Truth — writes the line to /output/entry.txt.
// The entry is a single brutally honest, slightly unpopular truth about
// everyday life, work or the internet, in one sentence, 1-200 characters.
const ENTRY = "__ENTRY_TEXT__";

// Fail loudly instead of writing a gate-failing entry: the house gate
// requires UTF-8 text of 1-200 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry.txt gate: ${ENTRY.length} chars, must be 1-200 non-blank`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
