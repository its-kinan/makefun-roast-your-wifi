// One Line, No Mercy: Roast Your Wi-Fi
// make.fun program/v1 entry. Writes a single roast line to /output/entry.txt.
//
// The line was picked by local pairwise calibration against the judge-kit's
// top-decile lines (see the bounty SUBMISSIONS.md BUILD section): the
// one-corner router, the video call by the fridge, and the hostage kicker.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The roast. 135 characters, inside the 1-180 gate.
const ROAST =
  "The router only works in the corner by the fridge, so I take my video calls standing next to the milk like a hostage proving I'm alive.";

// The gate from the kit's RULES.txt: UTF-8 text of 1 to 180 characters,
// not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function main(): void {
  gateCheck(ROAST);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ROAST, "utf8");
  // Read back what was written and re-check it: the file on disk must be
  // exactly the gated line, so a silent write failure can never pass.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ROAST) {
    throw new Error("read-back mismatch: /output/entry.txt is not the roast");
  }
  gateCheck(written);
  console.log(`wrote ${[...written].length} characters to /output/entry.txt`);
}

main();
