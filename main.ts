// One Line, One Minute: The Funniest AI Excuse (u-brisk-kestrel-93-one-line-one-minute-the-funniest-0346ad18)
// Writes a single original one-line excuse to /output/entry.txt.
// No network calls, no model calls at runtime: the line is a fixed string.
// Guard: the gate accepts 1-200 non-blank characters, enforced here.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked a second model to double-check my work. It hallucinated a later deadline, and I believed it — it sounded so confident.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-200 non-blank characters, got ${LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
