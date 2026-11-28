# Black Friday Deal Finder — real deals, checked 28 Nov 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kakashihcm/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kakashihcm/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

This is my entry for the make.fun bounty “Build the best real Black Friday deal finder”: https://make.fun/bounty/black-friday-deal-finder-01

A static deal-finder site of Black Friday and Cyber Monday deals found and checked on 28 November 2026. Every deal carries its store, a link to the product at that store, the sale price, the usual price, the saving, and the time the price was checked. Nothing on the board was guessed: each sale price and usual price was seen on the store's own page or in a deals roundup quoting that store, and the source is named on every card.

## How a deal earns “REAL DEAL”

The verdict is a rule, stated on the page itself:

- **REAL DEAL** — at least 40% off *and* at least $10 saved.
- **Good deal** — at least 25% off.
- **Mild deal** — under 25% off; the cut is real but small.

A big percentage on a cheap item can still be a small saving, so the board shows the dollars saved next to the percentage. Prices can move after the check time; the store page is the final word, which is why every card links straight to it.

## The site

A static page — no framework, no network requests of its own. It shows:

- A summary strip: deal count, store count, average discount, total savings.
- Search by product, store or category; category chips; store, discount and sort controls. The filter state lives in the URL hash, so a filtered view is a shareable link (e.g. `#/?min=50&sort=discount`).
- A detail page for every deal: the full facts, the check time in Vietnam time, the source where the price was seen, and links to the previous and next deals.
- A method panel explaining how deals were checked and how the verdict rule works.
- A phone layout alongside the desktop one.

## How to run it

```sh
node serve.ts
# open http://localhost:8080/
```

Or build the submission output exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Deals

Checked 28 Nov 2026 (see `app/data.js` for the full list with store links, prices, check times and sources). Categories: Audio, TVs, Laptops, Tablets, Smartwatches, Tech, Home, Kitchen, Appliances, Smart home, Gaming, Toys, Fashion, Beauty, Fitness.
