// One Word for Monday — make.fun entry.
// Writes exactly one word, "Freshday", to /output/entry.txt.
// Freshday: a name that reads like a real weekday (Sunday, Monday,
// Tuesday ... Freshday), brisk and easy to say, sliding straight into
// any sentence Monday would go in — "See you on Freshday."
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const WORD = "Freshday";

// Create /output if needed, but never delete it: the grader may run this
// with a root-owned output directory inside a sticky parent, where
// deleting the directory itself fails with EPERM.
mkdirSync("/output", { recursive: true });
// Clear any stale entry first, best-effort: a leftover file owned by
// another user may not be removable, and that must not fail the run.
try {
  rmSync("/output/entry.txt", { force: true });
} catch {
  // Fall through and let the write below decide the outcome.
}
writeFileSync("/output/entry.txt", WORD, "utf8");
