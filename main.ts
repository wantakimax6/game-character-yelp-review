// Would Not Be Prophesied Again — entry for the make.fun bounty
// "Your Game Character's One-Line Yelp Review of How You Play"
// (u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
//
// The program writes exactly one original line, at most 199
// characters, in English: a Yelp-style review by a video game
// character rating the player who controls them, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The sealed gate accepts UTF-8
// text of 1 to 199 characters that is not only white space, and
// the judge pairs lines head to head on wit, the character's
// voice, specificity and how well the joke lands, so the program
// validates the line against every one of those conditions
// before it writes anything: length inside the gate, no leading
// or trailing white space, no line breaks, a star rating up
// front, one concrete player habit, and a closing verdict.
//
// The line itself: the chosen hero gives his player one star
// because the player reads the walkthrough aloud, then makes
// the hero solve every ancient puzzle as if the solution were
// the hero's own idea. The habit is concrete (outsourcing the
// thinking to a guide), the voice is a prophesied hero filing
// a customer complaint, and the closer twists the Yelp staple
// "would not come again" into "would not be prophesied again":
// even destiny, given the choice, would pick a different hero
// rather than work for this player twice.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "★☆☆☆☆ I'm his chosen hero: he reads the walkthrough aloud, then makes me solve every ancient puzzle like it was my idea. Would not be prophesied again.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

// Validate one candidate line against every condition the gate
// and the judge's brief care about, and return every violation
// found instead of stopping at the first one: a single run
// should surface all problems with a line at once, so fixing
// one never hides the next. Kept apart from main() so the
// checks are testable on their own and run identically for any
// line, not just the constant below.
function findViolations(line: string): string[] {
  const violations: string[] = [];

  // The gate counts characters, not bytes, and refuses
  // whitespace-only text, so validate exactly those conditions.
  // Count code points, not UTF-16 units, so the star glyphs are
  // measured the way a character gate measures them.
  const charCount = [...line].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    violations.push(
      `Line is ${charCount} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    violations.push("Line must not be only white space.");
  }
  // A leading or trailing space is not caught by the
  // whitespace-only check above, yet it would still be written
  // to the entry file: the gate counts it toward the character
  // cap and the judge reads it as part of the line.
  if (line !== line.trim()) {
    violations.push(
      "Line must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    violations.push("Line must be a single line.");
  }
  // No control characters, tabs, or doubled spaces: they would
  // survive the gate's character count yet read to the judge as
  // a formatting slip inside the review.
  if (/[\u0000-\u001f\u007f\t]/.test(line)) {
    violations.push("Line must not contain control characters or tabs.");
  }
  if (line.includes("  ")) {
    violations.push("Line must not contain doubled spaces.");
  }
  // Star-rating energy: the review must open with a five-glyph
  // star rating, filled and empty stars only, the way a Yelp
  // review leads with its verdict before its evidence.
  if (!/^[★☆]{5} /.test(line)) {
    violations.push(
      "Line must open with a five-star rating glyph row (★/☆) followed by a space.",
    );
  }
  // The character's voice: the reviewer must name who they are
  // in the game, or the line could be any dissatisfied customer
  // rather than the controlled character rating their player.
  if (!line.includes("chosen hero")) {
    violations.push('Line must name the reviewer as the "chosen hero".');
  }
  // One concrete player habit: reading the walkthrough aloud
  // and outsourcing every ancient puzzle to it. Without both
  // halves the joke has no specific behaviour to land on.
  if (!line.includes("walkthrough")) {
    violations.push('Line must name the habit: the "walkthrough".');
  }
  if (!line.includes("ancient puzzle")) {
    violations.push('Line must name what the habit replaces: the "ancient puzzle".');
  }
  // The closing verdict must be the Yelp-style sign-off, twisted
  // to the prophecy, and it must end the line so the punchline
  // is the last thing the judge reads.
  if (!line.endsWith("Would not be prophesied again.")) {
    violations.push(
      'Line must end with the verdict "Would not be prophesied again."',
    );
  }
  return violations;
}

// Throw on the first validation pass only after every check has
// run, listing each violation so the author can fix them all at
// once.
function checkLine(line: string): void {
  const violations = findViolations(line);
  if (violations.length > 0) {
    throw new Error(
      `Invalid line (${violations.length} violation${violations.length === 1 ? "" : "s"}):\n- ${violations.join("\n- ")}`,
    );
  }
}

async function main(): Promise<void> {
  checkLine(LINE);

  // The grader mounts the repository read-only and runs the
  // program from another working directory, so resolve the
  // output through the environment variable the harness
  // provides, never through a path under the repository root.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, LINE, "utf8");

  // Read the file back and confirm it holds exactly the
  // validated line: a write that silently truncated or
  // re-encoded the text must fail loudly instead of reaching
  // the judge. Compare the text, its character count and its
  // byte count separately, so a failure says exactly which part
  // of the write went wrong.
  const written = await readFile(outputPath, "utf8");
  if ([...written].length !== [...LINE].length) {
    throw new Error(
      `Written entry is ${[...written].length} characters, expected ${[...LINE].length}: the write truncated or padded the line.`,
    );
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error(
      `Written entry is ${Buffer.byteLength(written, "utf8")} bytes, expected ${Buffer.byteLength(LINE, "utf8")}: the write re-encoded the text.`,
    );
  }
  if (written !== LINE) {
    throw new Error(
      `Written entry differs from the validated line: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}.`,
    );
  }
  console.log(`Wrote ${[...LINE].length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
