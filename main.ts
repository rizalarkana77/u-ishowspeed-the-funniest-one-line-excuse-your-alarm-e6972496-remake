// Alarm-clock excuse, remake take: the seven o'clock scream that
// nobody heard because the clock spent its shift inside a drawer.
// Emits exactly one English line for the judged-artifact gate and
// stores it as entry.txt under MAKEFUN_OUTPUT_DIR (or /output).
// Pure Node standard library; every run produces identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. Three beats in one breath: it rang on time,
// it rang from inside furniture, and its audience was hosiery.
const EXCUSE =
  "I did go off at seven — from inside the drawer you stuffed me in, screaming my whole shift into your socks.";

// Guard rails mirroring the gate: 1..200 characters, one line,
// real words, and unmistakably the imprisoned clock talking.
function assertGateShape(line: string): void {
  const width = [...line].length;
  if (width === 0 || width > 200) {
    throw new Error("excuse width " + width + " outside 1..200");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must stay on a single line");
  }
  if (line.trim() !== line || line.trim() === "") {
    throw new Error("excuse needs visible text, no padding");
  }
  const lower = line.toLowerCase();
  for (const anchor of ["seven", "drawer", "socks"]) {
    if (!lower.includes(anchor)) {
      throw new Error("excuse lost its " + anchor + " anchor");
    }
  }
}

function emit(): void {
  assertGateShape(EXCUSE);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  // Trailing newline only while the file still fits the cap.
  const payload = [...EXCUSE].length < 200 ? EXCUSE + "\n" : EXCUSE;
  writeFileSync(join(folder, "entry.txt"), payload, "utf8");
}

emit();
