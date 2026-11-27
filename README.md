[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nexrodestro/nexro-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nexrodestro/nexro-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Nexro Deal Radar — Real Black Friday 2026 Deals, Checked

A static deal-finder site for [make.fun's black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01): 36 real Black Friday and Cyber Monday 2026 deals, each found and checked live on 27 Nov 2026, with the product, store, store link, sale price, usual price, discount and check time — plus an honest verdict on whether each deal is really a deal.

## What makes it a finder, not a list

- **36 real deals, all checked 27 Nov 2026** — prices read at the store or in a deals source that names the store (9to5Toys, Yahoo Shopping, Best Buy's Black Friday release, Target's Black Friday deals, TradingView/Benzinga). Every card names its source and check time.
- **Honest verdicts** — NEW LOW (lowest price ever, 5 deals), STRONG DEAL (40%+ off, 17 deals), GOOD DEAL (20–39% off, 10 deals), ROUTINE SALE (under 20% off, 4 deals). Four deals are routine on purpose: a finder that calls everything a bargain finds nothing.
- **Cross-store comparison** — the same product at 2–3 stores, cheapest row highlighted: AirPods Pro 3 ($149 at Amazon/Walmart vs $179.99 at Target), Dyson V9 ($269.99 everywhere — a tie), Beats Studio Pro ($99 at Walmart vs $149.99 at Target).
- **Working search and filters** — by text, category, store, verdict and minimum discount; five sort orders (biggest % off, biggest $ saving, new lows first, price low/high). State lives in the URL hash, so every view is a link.
- **Deal pages** — each deal opens its own page (`#/deal/<id>`) with the full verdict evidence, the discount math and the store link.
- **Phone layout** — single-column cards, responsive filters, tested at 390px wide.
- **Tiny first load** — no framework, no web fonts, no images, no network requests: just HTML, CSS and small ES modules.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit).

## License

MIT.
