import { mkdirSync, writeFileSync } from "node:fs";

// 97 of 199 characters: on an exact tie the shorter text places first.
const pitch =
  "Vampires: four centuries young, and one sunrise from looking it. SPF Eternal keeps forever at 29.";

const MAX_PITCH_CHARS = 199;
const pitchChars = [...pitch].length;

if (pitch.trim().length === 0 || pitchChars > MAX_PITCH_CHARS) {
  throw new Error(
    `pitch must be 1-${MAX_PITCH_CHARS} characters and not only whitespace, got ${pitchChars}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
