import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Explain Your Job to Grandma in One Line — make.fun bounty entry.
const ENTRY_TEXT = `Grandma, I teach computers to argue with each other very fast, and when they agree, money moves. Yes, it's a real job. No, I can't fix your printer.`;

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY_TEXT + "\n", "utf8");
