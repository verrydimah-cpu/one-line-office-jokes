// One-Line Office Jokes entry for make.fun's "One-Line Office Jokes".
// Writes a single-line office joke to entry.txt inside the output
// directory. The output directory comes from the MAKEFUN_OUTPUT_DIR
// environment variable, falling back to /output, exactly where the
// grader looks — never a cwd-relative path.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a raise request answered with office furniture instead of
// money — the setup is pure workplace reality (the denied raise, the
// standing desk as a consolation perk), and the punchline lands in the
// last three words: "higher altitude" turns a perk into a pay cut joke.
// One line, 111 characters, well inside the gate's 1–199 limit.
const JOKE =
  "I asked my boss for a raise and he gave me a standing desk — so now I'm still broke, just at a higher altitude.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
