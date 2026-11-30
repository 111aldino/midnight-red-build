import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Midnight Red Build: Funniest Agent Excuse — one line, written to /output/entry.txt.
const LINE =
  "The build isn't red at midnight, it's blushing — it just read my last commit: 'fix: trust me bro'.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
