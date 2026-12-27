// SPDX-License-Identifier: MIT
// The song on repeat in your headphones the longest: Maya, 29, 212 loops.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "'Dancing On My Own,' 212 loops: I'm Maya, 29, and it carried me through one winter of night shifts at the Route 9 diner; I wasn't heartbroken, I was just the only one awake.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
