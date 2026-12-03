import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin price forecast for the December 4, 2026 close.
// Anchored to the live market on Dec 3, 2026 (~15:37 UTC): BTC ~$53,500
// after an 11% flush to a ~$52,000 intraday low on the NSA/Cloudflare
// post-quantum warning, with $52k holding twice on ~$86B volume.
const PREDICTION =
  "Dec 4 close: $56,200. The 11% flush to $52,000 was panic over the NSA quantum warning, not broken structure — $52k held twice on $86B volume, a capitulation climax. Oversold bounce plus short-covering lifts BTC to the $55k–$56k shelf. Wrong if $52k breaks and closes under $51k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: entry must be 1–280 characters, not only whitespace, a single
// line (no CR/LF), and must carry a definite USD price figure.
if (
  PREDICTION.length < 1 ||
  PREDICTION.length > 280 ||
  PREDICTION.trim().length === 0 ||
  /[\r\n]/.test(PREDICTION) ||
  !/\$\d[\d,]*/.test(PREDICTION)
) {
  throw new Error("prediction fails the entry gate (length/line/price)");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
