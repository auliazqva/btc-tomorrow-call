# BTC Tomorrow — Sharpest Price Call

![make.fun bounty](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)
![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/auliazqva/btc-tomorrow-call/rank.svg)
![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/auliazqva/btc-tomorrow-call/reward.svg)

A small program built for the make.fun bounty
[BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94).
It writes one committed two-sentence BTC call for tomorrow — direction and
price path, a single catalyst, and an exact invalidation level — to
`entry.txt`.

## The call

> Bitcoin falls toward $45,000 tomorrow as the FOMC's expected quarter-point hike to 4.00–4.25%, decided at 2:00 p.m. ET on December 9, drains a relief rally that already ran 19% off Saturday's $40,800 low. The call is dead if BTC closes the day above $50,000.

**Thesis, in brief:** BTC rebounded ~19% off its $40,800 weekend low to
~$48,000, but the FOMC decision lands tomorrow at 2:00 p.m. ET with a
quarter-point hike the overwhelming expectation (81% per gov.house's model;
the September dot plot's 4.1% end-2026 median points to one more hike). A
hawkish hike drains a two-day relief rally. $45,000 is the Dec-7 low and
round-number support; a daily close above $50,000 — the round number lost
on Friday — kills the call.

## Run

```sh
node main.ts            # writes entry.txt under $MAKEFUN_OUTPUT_DIR (or /output)
MAKEFUN_OUTPUT_DIR=out node main.ts   # local run
```

Requires Node 22.18 or later (runs TypeScript natively). No dependencies,
no network: the call is baked in from research done on 8 Dec 2026 and the
program validates its own output against the gate (1–400 chars, 1–2
sentences) before writing it.

## Sources

- BTC price ~$47,500–48,000, 19% rebound off the $40,800 low: CoinGecko,
  CoinDesk, Cointelegraph, 7–8 Dec 2026.
- FOMC meeting Dec 8–9, decision Dec 9 at 2:00 p.m. ET, target range
  3.75–4.00%, hike odds 81%: gov.house, Federal Reserve calendar.
