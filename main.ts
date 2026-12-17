import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Kitchen Candle: an original inspired-by Mahogany Teakwood recipe built
// only from its public notes, capped at 1000 characters by the gate.
const entry = [
  "Inspired-by Mahogany Teakwood candle: my own blend from the public notes, not the proprietary formula. One 210 ml heatproof jar, 70 mm wide.",
  "Weigh 170 g soy-coconut container wax plus 13.6 g fragrance (8% load, 183.6 g total): rich mahogany candle oil 5 g, black teakwood 4 g, dark oak 3 g, frosted lavender 1.6 g. Wick: one ECO-8 cotton wick.",
  "1. Stick the wick dead centre in the clean, dry jar; hold it upright with a wick bar.",
  "2. Melt the wax in a jug in simmering water to 75°C (167°F) on a thermometer; never over direct heat.",
  "3. Off the heat, cool to 65°C (149°F), add the fragrance and stir gently 2 minutes.",
  "4. Pour slowly at 60°C (140°F), tap out bubbles, re-centre the wick, leave undisturbed 24 hours.",
  "5. Trim the wick to 5 mm; cure lidded 10 days. The lavender stays a cool whisper over the three woods.",
  "Safety: first burn 2-3 hours, until the melt pool reaches the glass; never over 4 hours or unattended, keep from drafts and flammables, stop at 10 mm of wax left.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
