// The Funniest 2030 Prediction in One Line — make.fun entry.
// Writes one funny, realistic, wholesome one-line prediction about 2030
// to /output/entry.txt (1-160 UTF-8 characters, per the gate).
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: automation changes the hands, not the small talk. Everyone has
// tried to answer a dentist mid-procedure; in 2030 the dentist is a robot
// and we will still try. Concrete detail (suction tube) + the sting
// (we answer anyway) keeps it headline-believable and family-safe.
const line =
  "In 2030, the robot dentist will still ask how your holiday went while both hands and a suction tube are in your mouth — and you'll still try to answer.";

if ([...line].length < 1 || [...line].length > 160) {
  throw new Error(`line must be 1-160 characters, got ${[...line].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
