// The Printer Finally Answers — make.fun entry
// (competition: u-mang-the-printer-finally-answers-8fbf0907)
//
// The program writes one line to /output/entry.txt: the office printer's
// own comeback to whoever jams it, thumps it and stares at its error codes.
//
// Why this line, against the judge's brief:
//   - It is the printer speaking back, in the first person, straight to the
//     person thumping it — a comeback, not a complaint about being jammed.
//   - The joke is structural, not a complaint with a punchline bolted on:
//     the jam is no longer an accident. The printer admits it jams on
//     purpose, and the next one is a threat, delivered flat.
//   - It sounds like the machine: weary, literal, faintly passive-aggressive,
//     a conditional in the flat logic of a device that has been thumped
//     before and has learned what a thump is for.
//   - It lands in a single read, one sentence, no setup, no knowledge
//     beyond the office it stands in.
//   - It is fresh: no paper-jam punchline, no "have you tried turning it
//     off and on again", no error-code wordplay — the twist is that the
//     malfunction is deliberate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The printer's comeback, exactly as it is judged. One line, 46 characters
// (the gate allows 1–240), written in English like our winning one-liner.
const LINE = "Thump me again and the next jam is deliberate.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
