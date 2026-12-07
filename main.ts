import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades near $47,000 on 7 December, up from a $40,950 weekend low \u2014 the lowest since January 2024 \u2014 after a $7 billion liquidation cascade triggered by the NSA's 2 December post-quantum advisory. The bounce owes more to a joint OpenAI-Anthropic statement calming the quantum panic than to fresh demand: spot ETFs still bled $536 million on 4 December, and long-term holders realised $2.12 billion in losses on 5 December. With the Fed decision ahead and year-end liquidity thin, rallies into $51,600 resistance should fade. Call: $44,000 on Christmas Day, range $40,000-$50,000, confidence 55%. Wrong if ETFs flip to sustained inflows above $300 million a day or BTC holds above $52,700.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate from RULES.txt: entry.txt must be UTF-8 text of 1 to 800 characters,
// not only white space. Refuse to write an entry that would fail it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800 || ENTRY.trim().length === 0) {
  console.error(`entry length ${chars} chars is outside the 1-800 gate`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
