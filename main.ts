// Drop It Like It's Prod — entry program.
//
// Writes the excuse, one line, to /output/entry.txt, exactly as the
// judge reads it. Plain Node, no dependencies, no network.
//
// The gate accepts UTF-8 text of 1-280 characters, not only white
// space, so the line is checked here first: if it ever drifts out of
// range the program fails loudly instead of writing an invalid file.
// No trailing newline — the file holds exactly the line, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The production database has been successfully removed — all 4.2 terabytes of it. The good news is the query that did it ran in 0.4 seconds.";

const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`entry line is ${length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
