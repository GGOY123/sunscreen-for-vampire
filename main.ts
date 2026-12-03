import { mkdirSync, writeFileSync } from "node:fs";

// 112 of 199 characters: on an exact tie the shorter text places first.
const pitch =
  "Vampires: you kept eternal youth for 400 years, do not let UV age you by lunch. SPF Eternal keeps forever at 29.";

const MAX_PITCH_CHARS = 199;
const pitchChars = [...pitch].length;

if (pitch.trim().length === 0 || pitchChars > MAX_PITCH_CHARS) {
  throw new Error(
    `pitch must be 1-${MAX_PITCH_CHARS} characters and not only whitespace, got ${pitchChars}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
