// One Word Monday — entry program (Node 22, stdlib only).
//
// The task: write exactly one word or one emoji to /output/entry.txt,
// the word that sums up a Monday. The house judge compares entries two
// at a time on its brief: a single word about a Monday, a feeling a
// reader recognises at once, a fresh choice rather than the obvious
// one, wit or warmth, and working on its own with no explanation.
//
// The word: "Reentry".
//
// Why this word, against the brief, in order:
//   1. One word, about a Monday: "Reentry" is a single word, the
//      return into the week after the weekend. Nothing else is in
//      the file.
//   2. Instantly recognisable: everybody knows the feeling of
//      coming back down after floating free for two days — the
//      heat, the jolt, gravity switching back on. No reader has to
//      work it out.
//   3. Fresh, not obvious: the field is full of "Reboot",
//      "Buffering", "Snoozed", "Mondaze" — tech words and the first
//      puns anyone reaches for. "Reentry" is a different image
//      entirely, borrowed from spaceflight, not from the office.
//   4. Wit and warmth: it is a joke with a picture in it — the
//      weekend as orbit, Monday as the atmosphere. It makes you
//      smile instead of labelling the day.
//   5. Works alone: seven letters, no explanation needed, no
//      context around it to help.
//
// The program is deterministic: it writes the same seven bytes on
// every run, with no network, no model call, no clock, no
// randomness, and no input. It verifies its own output by reading
// it back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Reentry";
const OUT = "/output/entry.txt";

// The gate allows 1 to 16 characters of UTF-8 text, not only
// whitespace. "Reentry" is 7 characters; assert the bound here so a
// future edit to the word cannot silently break the gate. A single
// word also holds no whitespace at all: a space inside would make it
// two words, which the judge reads as not one word.
if (
  [...WORD].length < 1 ||
  [...WORD].length > 16 ||
  !/\S/.test(WORD) ||
  /\s/.test(WORD)
) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, WORD, "utf8");

// Self-check: the file must hold exactly the word, nothing else.
const written = readFileSync(OUT, "utf8");
if (written !== WORD) {
  throw new Error(
    `entry mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`,
  );
}
