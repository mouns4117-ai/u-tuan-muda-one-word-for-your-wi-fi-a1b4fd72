// One Word for Your Wi-Fi — entry program.
// SPDX-License-Identifier: MIT
//
// Writes a single word describing the entrant's Wi-Fi to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The word: "flaky" — the connection drops out whenever it feels like it,
// mid-call, mid-download, mid-game. True of home Wi-Fi everywhere, and
// funnier than "slow" because it names the behaviour, not the speed.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "flaky";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // /output is a mount point: empty its CONTENTS, never remove the dir itself.
  mkdirSync(outDir, { recursive: true });
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }
  const text = WORD.trim();
  // Fail fast on the sealed scorer's gate: 1-20 UTF-8 characters, not only
  // whitespace. Never write an entry the gate would refuse.
  if ([...text].length < 1 || [...text].length > 20 || !/\S/.test(text)) {
    throw new Error(
      `entry word fails the 1-20 character gate: ${JSON.stringify(text)}`,
    );
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== text) {
    throw new Error("entry.txt did not round-trip");
  }
}

main();
