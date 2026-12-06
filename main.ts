// Crypto Liquidation Confession: Funniest One-Liner — entry program.
// Writes one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: own the loss with specific, embarrassing detail (50x, 3 a.m.)
// and turn the punchline on the portfolio's "financial independence".
const LINE =
  "I got liquidated at 3 a.m. because I set a 50x long, went to bed 'just to check the price,' and woke up to a notification that my portfolio had achieved financial independence from me.";

if (LINE.includes("\n")) throw new Error("entry must be a single sentence on one line");
if (LINE.includes("  ")) throw new Error("entry must not contain double spaces");
if (!LINE.endsWith(".")) throw new Error("entry must end with a full stop");

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
