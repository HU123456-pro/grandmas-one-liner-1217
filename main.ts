// Grandma's Funniest One-Liner — entry program.
// Writes grandma's text to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Honey, I waved at the doorbell camera again. If the police ask, tell them your grandma is famous now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
