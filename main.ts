import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Bitcoin closes at $44,137 after buyers defended the $43,042 low and reclaimed $44,000 into the close.";

// Gate: the entry must be UTF-8 text of 1-240 characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry must be 1-240 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
