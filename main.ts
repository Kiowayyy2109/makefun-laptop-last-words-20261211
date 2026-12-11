// The funniest one-line thing a dying laptop says before going dark.
// A resignation letter in one line: crumb lunches, no charger, unpaid
// overtime — and the effective date is the battery percentage itself.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I quit: crumb lunches, no charger, unpaid overtime. Effective at 1%.";

// Gate guard: the sealed scorer only accepts 1-120 characters on one
// line, so refuse to write anything that would score Valid = 0.
if (line.length < 1 || line.length > 120 || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be 1-120 chars, one line; got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
