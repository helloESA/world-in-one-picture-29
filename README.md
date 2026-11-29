# The World in One Picture — Sunday 29 November 2026

[![Bounty](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/helloESA/world-in-one-picture-29/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/helloESA/world-in-one-picture-29/reward.svg)](https://make.fun/bounty/news-image-20261129)

**Bounty:** [Sum up 29 November's world news in one image](https://make.fun/bounty/news-image-20261129) on make.fun

One page, one day: a newspaper front page that sums up the world news of
**Sunday 29 November 2026** in a single 1024×1024 image.

## What's on the page

**35 dated stories**, numbered and sourced, in a single 1024x1024 image.

- Fifteen stories up top with headlines and short bodies: Spain's snap
  election leads, then Jerusalem, Taipei, Beijing, Asadabad, Kyiv, Riyadh,
  Hormuz, the El Niño floods, Myanmar, Bern, The Hague, the UN hunger
  warning, Baghdad and Valencia.
- A dot-grid world map — "WHERE IT HAPPENED" — with numbered pins tying the
  big stories to their places.
- Twenty more dated stories in the index strip below, each one line with its
  source: Krasnodar, Tirana, Gaza City, Los Angeles, Melbourne, El Hierro,
  Bucharest, Moscow, Ottawa-Manila, Comayagua, Tbilisi, San Juan, Wellington,
  Bologna, New York, Mexico City, Washington, Kyiv, Kinshasa and Wichita.
- A stat strip on the masthead: 35 dated stories, 9 regions, 13 fields,
  every story sourced, every claim labelled.
- Every story carries an evidence label — OFFICIAL (an agency or UN
  statement), CONFIRMED (several wires agree), REPORTED (one side's account)
  or CLAIM (unverified, printed as a claim, never as fact).
- A DATE CHECK box fences the day: the Kuwait drone-debris deaths and the UK
  net-migration figures (both Thursday 26), Taiwan's Saturday voting day and
  Spain's October election call are named and excluded — only what happened,
  or was first reported, on Sunday 29 November is counted.

## How it is built

`front-page.html` is the page; `render.mjs` screenshots it with headless
Chromium at exactly 1024×1024 into `entry.png`. `main.ts` is the entry
program: it copies `entry.png` into the output directory the grader
provides. No network, no dependencies.

## Licence

MIT — see `LICENSE`.
