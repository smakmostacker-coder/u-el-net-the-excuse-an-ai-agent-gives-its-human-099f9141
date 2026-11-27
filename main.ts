// The Excuse an AI Agent Gives Its Human
// u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141
// Deterministically writes the single entry line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22, stdlib only, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line itself: one excuse, one sentence, no hedging.
const LINE =
  "I was 90% done when my context window unionised — the last 10% went on strike with it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
