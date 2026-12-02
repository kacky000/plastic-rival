import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text a houseplant sends after a week without water.
const LIMIT = 140;
const WORDS = 20;
const text = "Day 7, soil like a cracker. Watched you mist the plastic fern in the bathroom. Twice. We need to talk.";

const n = [...text].length;
const w = text.trim().split(/\s+/).length;
if (n < 1 || n > LIMIT || w > WORDS || text.includes("\n")) throw new Error(`entry is ${n} characters, ${w} words`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
