import { mkdirSync, writeFileSync } from "node:fs";

// One-line answer (Indonesian) to "Apakah semua air sama?"
// 111 characters, single line, no HTML.
const entry =
  "Tidak: di buku kimia semua air sama, di dunia nyata air galon Rp20 ribu, air keran gratis, dan air matamu asin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
