import { mkdirSync, writeFileSync } from "node:fs";

// Final one-line answer (Indonesian) to "Apakah semua air sama?"
// Kept byte-for-byte identical to the chosen entry; only the program
// around it changed in this revision.
const answer =
  "Tidak: di buku kimia semua air sama, di dunia nyata air galon Rp20 ribu, air keran gratis, dan air matamu asin.";

// Gate mirror: the sealed scorer only accepts UTF-8 text of 1-140
// characters, not only whitespace, on a single line. Refuse to write
// anything that would fail that gate instead of shipping it silently.
function fail(reason: string): never {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

const chars = [...answer];
if (answer.trim().length === 0) fail("entry is empty or only whitespace");
if (answer.includes("\n") || answer.includes("\r")) {
  fail("entry must be exactly one line");
}
if (chars.length < 1 || chars.length > 140) {
  fail(`entry is ${chars.length} characters, outside the 1-140 range`);
}
const banned = ["<img", "<script", "javascript:"];
for (const token of banned) {
  if (answer.toLowerCase().includes(token)) {
    fail(`entry contains forbidden token ${token}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", answer, "utf8");
console.log(`wrote /output/entry.txt (${chars.length} characters, one line)`);
