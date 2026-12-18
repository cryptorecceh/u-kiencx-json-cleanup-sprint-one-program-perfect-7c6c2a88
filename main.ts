import { mkdirSync, writeFileSync } from "node:fs";

// The entry text is the program the judge reads: a Node 22, stdlib-only
// JSON cleanup that keeps the first record per id and sorts numerically.
const program = `// Node 22, standard library only.
const fs = require("node:fs");

// Read stdin once; the input is always one valid JSON array.
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass: the first record seen for an id is the one that survives.
// Later duplicates are dropped whole, even if their fields differ.
// Records are never rebuilt, so every field (and field order) of a
// survivor is preserved exactly as parsed.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric ascending order, compared with branches rather than
// subtraction, so safe-integer extremes cannot overflow it;
// negatives sort before zero and positives, by value, not as strings.
const survivors = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Exactly the resulting array on stdout: "[]" when empty, no logging.
process.stdout.write(JSON.stringify(survivors));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
