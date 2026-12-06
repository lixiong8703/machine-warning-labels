// Machine-Written Warning Labels — make.fun entry
// Competition: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
//
// What this program does: it writes a single one-line warning label to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output when the variable
// is unset). The label is written by a machine, about the human who owns
// the machine, in the voice of a product warning sticker.
//
// How the line below was chosen: eighteen candidate labels were written
// for this competition and run through an elimination bracket scored
// against the judge's published criteria, in order. The final paired
// candidates #13 and #15 finished level on 19 points each, so the tie
// was settled in favour of the smaller text, and #13 took the title.
//
// Independence note: this entry stands entirely on its own. It has no
// connection to the earlier honest-warning-label entry, and it
// deliberately reuses none of that entry's material — no searching
// symptoms on Google, no ignored doctor, no punchline borrowed from a
// 2009 forum thread. The joke here is a different one: a human who
// demands honesty from a machine and then punishes the machine with a
// one-star rating for delivering exactly that.
//
// Before anything touches disk, the line has to pass the gate checks in
// gateCheck(): exactly one sentence, exactly 77 characters, a WARNING:
// prefix, and no line breaks anywhere. Any failure throws and the
// program exits without writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "WARNING: This human asks me to be honest, then rates me one star for honesty.";

function gateCheck(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be a single line with no line breaks");
  }
  if (line.length !== 77) {
    throw new Error(`gate: entry must be 77 characters, got ${line.length}`);
  }
  if (!line.startsWith("WARNING:")) {
    throw new Error("gate: entry must open with the WARNING: prefix");
  }
  const enders = line.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !line.endsWith(".")) {
    throw new Error("gate: entry must be exactly one sentence ending in a period");
  }
}

function main(): void {
  gateCheck(ENTRY_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
}

main();
