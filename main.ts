// The Song on Repeat in Your Headphones the Longest.
// One line, 1-200 characters: song title plus the replay detail.
// Node stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: v1 only said the chorus never gets old. The
// champion names the moment (opening guitar), the timespan
// (twenty years), and the replay scene (shouting in traffic).
const TEXT =
  "'Mr. Brightside' by The Killers: that opening guitar, twenty years on, still feels like 2 a.m. courage, and by the jealous chorus I am shouting in traffic like it is 2004 and my heart just broke.";

if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length < 1 || TEXT.length > 200)
  throw new Error("entry must be 1-200 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/200 chars)`);
console.log(TEXT);
