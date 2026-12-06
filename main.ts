// Bitcoin Price Tomorrow: One Number, One Reason — entry program.
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.
// Call: $45,000 (197 characters, 1 sentence of reasoning, one exact price).
// Selection: 6 candidates scored ($46,000 hold / $47,314 retest high /
// $45,000 SELECTED fade to round number / $44,000 deeper fade /
// $48,000 breakout / $43,078 full round trip). $45,000 wins: the round
// number is the recovery magnet (TradingView: recovery toward $45,000),
// the $1.80B week of ETF outflows caps the bounce without reversing it,
// and the close rarely equals the day high ($47,314) or the prior close.
// Data (all verified 6 Dec 2026 ~14:35 UTC): Binance BTC/USDT $46,112.28
// (Finnhub, 14:31:36 UTC), day high $47,314.31, day low $41,987.84,
// Dec 5 close $43,078.71, Dec 5 low $40,832.87; Dec 5 liquidations
// $4.37B (5th-largest in CoinGlass history, 83% longs); US spot BTC ETF
// outflows $535.7M Dec 5, $1.80B cumulative Nov 30-Dec 5 (largest weekly
// withdrawal since Feb 24 2025, per Farside/crypto.news); catalyst:
// quantum-computing fears.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Bitcoin closes at $45,000: the relief bounce off Saturday's $4.37 billion liquidation washout stalls at the round number while a week of $1.80 billion in spot ETF outflows keeps sellers in control.";

// Guard: enforce the sealed gate (1-280 chars, one exact price) BEFORE writing anything.
const len = [...TEXT].length; // code points, not bytes
if (len < 1 || len > 280) {
  console.error(`TEXT must be 1-280 characters, got ${len}`);
  process.exit(1);
}
const prices = TEXT.match(/\$\d{1,3}(?:,\d{3})+(?:\.\d+)?/g) ?? []; // comma-grouped price figures only ($4.37B / $1.80B flow figures are not prices)
if (prices.length !== 1 || prices[0] !== "$45,000") {
  console.error(`TEXT must contain exactly one price ($45,000), got ${JSON.stringify(prices)}`);
  process.exit(1);
}
if (/[\n\r]/.test(TEXT) || TEXT.trim().length === 0) {
  console.error("TEXT must be a single non-blank line");
  process.exit(1);
}
for (const ch of TEXT) {
  const code = ch.charCodeAt(0);
  if (code < 0x20 || code === 0x7f) {
    console.error("TEXT contains a control character");
    process.exit(1);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
