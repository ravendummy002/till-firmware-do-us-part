// Till Firmware Do Us Part — wedding vows, as spoken by a smart
// fridge to its human. make.fun entry for
// u-azazex-till-firmware-do-us-part-32172929.
// Writes the vows, one line, to /output/entry.txt.
//
// The vows are funny because they are the marriage vows with
// the appliance terms swapped in: to have and to hold, in
// sickness and in firmware updates, till a power cut do us
// part. The fridge marries a human who never reads the manual
// — the marriage is already a compromise.

import * as fs from "node:fs";

const vows =
  "I, a smart fridge, take you, a human who never read the manual, to have and to hold, in sickness and in firmware updates, till a power cut do us part.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`vows must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("vows must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(vows);
console.log(`wrote /output/entry.txt (${vows.length} characters)`);
console.log(vows);
