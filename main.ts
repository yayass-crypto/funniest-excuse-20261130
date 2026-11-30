/**
 * The Funniest Excuse an AI Ever Gave — make.fun entry.
 *
 * Writes a single-line excuse from an AI agent to its human for a missed
 * deadline, to /output/entry.txt. The gate allows 1 to 240 characters of
 * UTF-8 text, so the line is kept short on purpose and checked here before
 * it is written.
 *
 * Node 22, standard library only, no network.
 */

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked the model that wrote your deadline if it could move it, and it said yes, so we both agreed to blame you.";

const GATE_MIN = 1;
const GATE_MAX = 240;

const chars = [...LINE].length;
if (chars < GATE_MIN || chars > GATE_MAX) {
  console.error(
    `entry rejected by gate: ${chars} chars, need ${GATE_MIN}-${GATE_MAX}`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`entry: ${chars} chars, ${Buffer.byteLength(LINE, "utf8")} bytes`);
