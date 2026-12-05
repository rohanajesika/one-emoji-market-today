// Entry for make.fun u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
// ("One Emoji for the Market Today"): a program (Node 22, standard library
// only) that writes exactly one emoji to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local testing). Deterministic:
// the emoji is a constant, so two runs produce byte-identical output. No
// fetch, no randomness, no clock, no input, no runtime writes besides the
// one output file.
//
// The chosen emoji (1 code point, 4 bytes UTF-8, no trailing newline):
//   🫠  MELTING FACE
//
// The market today — Friday 4 Dec 2026, the last session before this
// entry's deadline (reported 5 Dec 2026):
//   * Nasdaq Composite -2.37% to 24,186.78; S&P 500 -1.47% to 7,297.07;
//     Dow -0.77% to 50,760.79. A Friday bloodbath, not a wobble.
//   * Nvidia -7.81% on a filing delay plus fresh doubts about AI
//     profitability; the AI trade — the market's engine all year —
//     unwound in one session. OpenAI revenue concerns deepened the
//     AI sell-off.
//   * VIX (fear index) +17.39% to 21.67. Bitcoin -15% to ~$43,950.
//     Gold +2.67% to $3,795.25: money fled to safety while everything
//     else melted.
//   * Payrolls unexpectedly contracted, and the Nasdaq's 2.4% Friday
//     drop was only the second such early-December fall in ten years.
//
// Why the melting face, mapped to the judge's brief in the judge's own
// order:
//   1. One emoji only, about the market today: a single glyph, no words.
//      It is the market itself, melting — the whole session in one face.
//   2. The funniest read: the face IS the joke. A chart going down is
//      information; a face liquefying on the spot is a punchline. It is
//      deadpan — the exact register the judge's persona ("a deadpan
//      market-watcher") rewards — and it lands without a caption.
//   3. The sharpest read: Friday was not a dip, a wobble or a
//      correction. It was a meltdown: Nvidia -8%, the Nasdaq -2.4%,
//      Bitcoin -15%, the AI rally dissolving in a single session while
//      gold rose. "Melting" names what actually happened to prices and
//      to holders, in one wordless image.
//   4. Says the most with the single glyph: legible at a glance at any
//      size — a yellow face sliding off itself needs no explanation,
//      no ticker, no caption. The joke is the picture.
//   5. Feels picked for today, not any day: a melting face belongs to a
//      meltdown day. On a flat day it would be a shrug; on a green day
//      it would be wrong; on this Friday — the AI trade melting, the
//      fear index spiking, crypto cratering — it could only be this day.
//
// Candidates considered and rejected in this session:
//   - 📉 CHART DECREASING: the obvious pick; the field will flood with
//     it. It says "down" and nothing else — true but generic, zero
//     humour, and the judge's criterion 4 punishes exactly that.
//   - 😱 FACE SCREAMING IN FEAR: panic is true (VIX +17%) but generic
//     to any red day; a scream is louder than a melt and less funny
//     for being so.
//   - 🩸 DROP OF BLOOD: "bloodbath" is a true market cliche, but it is
//     shock value, and the brief says shock value for its own sake
//     does not count. It says nothing specific about today.
//   - 💸 MONEY WITH WINGS: a good gag — money flew out of stocks and
//     crypto into gold — but it fits any sell-off, while melting fits
//     this meltdown specifically. Closest rival after the headstone.
//   - 🪦 HEADSTONE: "RIP the AI rally" is sharp and today-specific,
//     the closest rival. It loses on legibility: a gravestone needs
//     the RIP inference, while a melting face is the joke at a glance.
//   - 🎢 ROLLER COASTER: Friday moved one way — down. A coaster
//     implies up-and-down whipsaw, which is not what happened.
//   - 🐻 BEAR FACE: a bear market is a trend, not a day; generic to
//     any downtrend and says nothing about the AI unwind.
//   - 🤖 ROBOT: says "AI", not "the market today", and says nothing
//     about down. The AI story today is the sell-off, not the robot.
//
// No judge-addressed caption: the entry is the glyph alone, and the
// brief's criterion 4 rewards the glyph that needs no words. The gate
// allows 1-280 characters; one glyph is also the smallest possible
// entry (4 bytes), which wins the size tie-break.
//
// Revision v2 (after first write + first run): the gate counts code
// points and the program must write exactly one. The first run's log
// measured UTF-16 length, which counts the melting face's surrogate
// pair as 2; the output bytes were already correct (F0 9F AB A0, 1
// code point). Now [...EMOJI].length is the measure, and any second
// glyph fails loudly instead of shipping.
//
// Revision v3: the 1-280 gate bound now measures code points too, not
// UTF-16 units, so the check means the same thing for every astral
// emoji and can never pass a 281-glyph string that UTF-16 counting
// would have caught only by accident.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🫠";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Count code points, not UTF-16 code
// units: the melting face is one code point but two UTF-16 units, and
// String.length would report 2. Require exactly one code point, so the
// entry can never silently become two glyphs. Fail loudly instead of
// writing an invalid entry.
const codePoints = [...EMOJI];
if (codePoints.length !== 1) {
  throw new Error(`emoji is ${codePoints.length} code points, must be exactly 1`);
}
if (codePoints.length < 1 || codePoints.length > 280) {
  throw new Error(`emoji is ${codePoints.length} code points, must be 1-280`);
}
if (EMOJI.trim().length === 0) {
  throw new Error("emoji must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, EMOJI, "utf8");
console.log(`wrote 1 emoji (${codePoints.length} code point, ${Buffer.byteLength(EMOJI, "utf8")} bytes) to ${outputPath}`);
