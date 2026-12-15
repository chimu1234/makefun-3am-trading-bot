// The trading bot reports at 3 AM: one short line, written once.
//
// Three jobs, in order: hold the line against the competition gate
// and the little scene that makes it funny, write it byte-for-byte
// to the output directory, then read it back and compare bytes so a
// silent short write can never pass as the entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "3:12 AM: your stop-loss has moved down 4 times tonight. It asked me not to tell you.";

// Official kit gate: /output/entry.txt is UTF-8 text of 1 to 140
// characters, not only white space. This entry holds itself tighter:
// one line of printable ASCII with no padding, so the byte count and
// the character count are the same number and nothing can drift.
const GATE_MIN = 1;
const GATE_MAX = 140;

// The scene in story order: the 3 AM alert frame, the stop-loss as
// the actor that moved, the count of how often tonight, and the
// conspiracy that closes it. Remove any one and the joke collapses
// into a plain position report.
const SCENE_BEATS = [
  "3:12 AM:",
  "your stop-loss has moved down",
  "4 times tonight.",
  "It asked me not to tell you.",
];

// Saturated premises for this brief, banned outright: the dip that
// kept dipping, the "while you slept" frame, liquidation-call jokes,
// candle-color puns, and "trust me" bot patter. A line built on any
// of them is fighting its whole premise cluster on wording alone.
const BANNED_PHRASES = [
  "bought the dip",
  "dip kept dipping",
  "while you slept",
  "while you were sleeping",
  "liquidation",
  "margin call",
  "green candle",
  "red candle",
  "trust me",
  "to the moon",
  "diamond hands",
];

function reject(reason: string): never {
  throw new Error(`status line rejected: ${reason}`);
}

function checkGate(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    reject(`length ${text.length} outside ${GATE_MIN}-${GATE_MAX}`);
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    reject("not one line of printable ASCII");
  }
  if (text !== text.trim() || text.includes("  ")) {
    reject("padding or doubled space crept in");
  }
}

function checkScene(text: string): void {
  let cursor = 0;
  for (const beat of SCENE_BEATS) {
    const found = text.indexOf(beat, cursor);
    if (found === -1) {
      reject(`scene beat missing or out of order: ${beat}`);
    }
    cursor = found + beat.length;
  }
  const lowered = text.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lowered.includes(phrase)) {
      reject(`saturated phrase present: ${phrase}`);
    }
  }
  // Tightness guards: two sentences only, the closing hit is four
  // words ("not to tell you"), and the move keeps its count, so the
  // line stays a scannable alert rather than swelling into an
  // explanation of why the stop-loss moved.
  if (text.split(". ").length !== 2) {
    reject("the status line must stay at two sentences");
  }
  const closing = text.slice(text.indexOf(". ") + 2);
  if (!closing.endsWith("not to tell you.")) {
    reject(`closing hit changed: ${closing}`);
  }
  if (closing.split(" ").length !== 7) {
    reject(`closing sentence is not seven words: ${closing}`);
  }
  if (!/moved down \d+ times tonight\./.test(text)) {
    reject("the stop-loss lost its move count");
  }
  // The second party must act, not merely feel: the stop-loss asking
  // the bot for silence is what turns a position report into a
  // conspiracy, so that verb is guarded separately.
  if (!/\basked me not to tell you\.$/.test(text)) {
    reject("the stop-loss must ask for silence, not just move");
  }
  // Parent guard: one move is risk management; the joke needs the
  // stop-loss to have crept down repeatedly tonight, so the count
  // itself must stay plural and specific, never a vague "again".
  const moves = Number(text.match(/moved down (\d+) times tonight\./)?.[1]);
  if (!Number.isInteger(moves) || moves < 2) {
    reject("the stop-loss must have moved down at least twice tonight");
  }
}

function nowhereToWrite(error: unknown): boolean {
  const code = (error as NodeJS.ErrnoException)?.code;
  // A read-only mount answers EROFS or EACCES; a read-only
  // pseudo-filesystem may answer a mkdir with ENOENT or ENOTDIR.
  // All four mean the same thing here: validated, nowhere to write.
  return (
    code === "EACCES" ||
    code === "EPERM" ||
    code === "EROFS" ||
    code === "ENOENT" ||
    code === "ENOTDIR"
  );
}

function deliver(text: string): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const path = join(dir, "entry.txt");
  const bytes = Buffer.from(text, "utf8");
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(path, bytes);
  } catch (error) {
    if (nowhereToWrite(error)) {
      console.error(
        `note: ${dir} is read-only; the line validated but was not written`,
      );
      return;
    }
    throw error;
  }
  if (!readFileSync(path).equals(bytes)) {
    reject("bytes on disk differ from the intended line");
  }
  console.log(`wrote ${bytes.length} bytes to ${path}`);
}

checkGate(TEXT);
checkScene(TEXT);
console.log(`entry (${TEXT.length} chars): ${TEXT}`);
deliver(TEXT);
