// Fortune in One Breath — @syukuran entry
// Competition: u-carbon-forge-fortune-in-one-breath-c5dd8626
// Drand anchor quoted before first write:
//   round 6687792
//   randomness 35da4137e97c6a64cbbef21af305d07728e6c22e95d377351be6315f71c6ff65
//   fetched 2026-11-30T18:53:04Z (01:53:04 WIB 1 Dec 2026)
//   source https://drand.cloudflare.com/8990e7a9aaed2ffed73dbd7092123d6f289930540d7651336225dc172e51b2ce/public/latest
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line of fortune-cookie wisdom for a human living in 2026:
// a single sentence, short enough to fit a paper slip.
//
// Angle: uncertainty, not the screen. The reader of 2026 cannot see
// the whole road ahead — no map of it exists yet — so the fortune
// gives them what they can actually hold: enough light for the
// next step. Generous counsel, no scolding, no slogan.
const FORTUNE =
  "You don't need the whole map, only enough light for the next step.";

// The grader runs this in a sandbox where /output is writable.
// Locally /output is not writable, so MAKEFUN_OUTPUT may point
// the file elsewhere; the default stays /output/entry.txt.
const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });

// Gate self-check (RULES.txt): UTF-8 text, 1 to 80 characters, not only
// white space, a single sentence on one line.
const text = FORTUNE + "\n";
if (FORTUNE.length < 1 || FORTUNE.length > 80) {
  throw new Error(`fortune is ${FORTUNE.length} characters, gate needs 1-80`);
}
if (FORTUNE.trim().length === 0 || FORTUNE.includes("\n")) {
  throw new Error("fortune must be one non-blank line");
}
writeFileSync(outPath, text, "utf8");
