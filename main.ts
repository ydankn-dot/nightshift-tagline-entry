import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Nightshift Tagline Contest.
// The program writes one tagline (under fifteen words, 1-100 UTF-8 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output/entry.txt.
// Deterministic: no input, no clock, no network.
// The tagline is built from its two clauses so each half of the claim
// stays readable on its own: what Nightshift measures, then the honesty
// angle — the numbers get corrected in public.
const MEASUREMENT =
  "Nightshift counts every x402 agent payment on-chain,";
const HONESTY = "then corrects the number in public.";
const TAGLINE = `${MEASUREMENT} ${HONESTY}`;

// Resolve the output directory from the harness environment, defaulting to
// the sandbox's /output, and return the full path of the entry file.
function resolveEntryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

const entryPath = resolveEntryPath();
mkdirSync(join(entryPath, ".."), { recursive: true });
writeFileSync(entryPath, TAGLINE, "utf8");
