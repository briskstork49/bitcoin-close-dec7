import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Bitcoin closes at $44,137 after buyers defended the $43,042 low and reclaimed $44,000 into the close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
