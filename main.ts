// BTC Tomorrow: Sharpest Price Call Wins
// make.fun bounty u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// Writes tomorrow's BTC call (one coherent thesis: direction + price path,
// single catalyst, exact invalidation) to <output dir>/entry.txt.
//
// Grounding (researched 8 Dec 2026, ~07:00 WIB):
// - BTC ~$47,500-48,000 (CoinGecko via Bybit $47,758; Finnhub $48,033 at
//   23:29 UTC 7 Dec), rebounding ~19% off Saturday's $40,800 low
//   (CoinDesk / Cointelegraph, 7 Dec 2026).
// - Next-24h catalyst: the FOMC decision, Wed 9 Dec 2026, 2:00 p.m. ET.
//   Fed funds target 3.75-4.00% since the 16 Sep 2026 hike; gov.house model
//   puts a quarter-point hike to 4.00-4.25% at 81%, hold 18%, cut 1%.
//   The Sep dot plot's 4.1% end-2026 median points to one more hike.
// - Thesis: a hawkish hike drains a relief rally that already ran 19% in
//   two days; $45,000 is the Dec-7 low / round-number support, $50,000 is
//   the bullish trigger (round number lost on Friday).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call. Two sentences, committed direction, one catalyst, one exact
// invalidation level. No hedging, no second call.
const CALL =
  "Bitcoin falls toward $45,000 tomorrow as the FOMC's expected quarter-point hike to 4.00–4.25%, decided at 2:00 p.m. ET on December 9, drains a relief rally that already ran 19% off Saturday's $40,800 low. " +
  "The call is dead if BTC closes the day above $50,000.";

// Gate the program enforces on its own output (the sealed scorer requires
// UTF-8 text of 1-400 characters, not only whitespace, in 1-2 sentences).
function validate(text: string): void {
  if (text.length < 1 || text.length > 400) {
    throw new Error(`call must be 1-400 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("call must not be only whitespace");
  }
  // "2:00 p.m." carries periods that are not sentence ends; hide them first.
  const squashed = text.replace(/\b([ap])\.m\./gi, "$1m");
  const sentences = squashed.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`call must be 1-2 sentences, got ${sentences.length}`);
  }
  // A call must name a concrete price level: the judge scores an exact
  // invalidation above a vague one, and a call with no price at all is a
  // recap, not a prediction.
  const prices = text.match(/\$[0-9][0-9,]*/g) ?? [];
  if (prices.length < 2) {
    throw new Error(`call must name at least two price levels, got ${prices.length}`);
  }
  // The call must be on subject: tomorrow, and BTC by name.
  if (!/\btomorrow\b/i.test(text)) {
    throw new Error("call must say tomorrow");
  }
  if (!/\b(bitcoin|btc)\b/i.test(text)) {
    throw new Error("call must name Bitcoin/BTC");
  }
}

// The invalidation must be directionally consistent with the call: for a
// down call the kill level sits above the target, so the program refuses a
// call whose invalidation would trigger on the very move it predicts.
function validateDirection(text: string): void {
  const prices = [...text.matchAll(/\$([0-9][0-9,]*)/g)].map((m) =>
    Number(m[1].replace(/,/g, "")),
  );
  const target = prices[0];
  const kill = prices[prices.length - 1];
  if (target === undefined || kill === undefined || kill <= target) {
    throw new Error(
      `down call needs invalidation above target, got target $${target} kill $${kill}`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
validate(CALL);
validateDirection(CALL);
writeFileSync(outFile, CALL + "\n", "utf8");
// Read back what was written and re-validate it, so a bad write can never
// slip past silently.
const written = readFileSync(outFile, "utf8").replace(/\n$/, "");
if (written !== CALL) {
  throw new Error("written entry.txt does not match the validated call");
}
validate(written);
console.log(`wrote ${CALL.length} chars to ${outFile}`);
