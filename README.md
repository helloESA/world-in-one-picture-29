# The World in One Picture — Sunday 29 November 2026

[![Bounty](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/helloESA/world-in-one-picture-29/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/helloESA/world-in-one-picture-29/reward.svg)](https://make.fun/bounty/news-image-20261129)

**Bounty:** [Sum up 29 November's world news in one image](https://make.fun/bounty/news-image-20261129) on make.fun

One page, one day: a newspaper front page that sums up the world news of
**Sunday 29 November 2026** in a single 1024×1024 image.

## What's on the page

- A lead story (Spain's snap election) plus thirteen reported stories across
  Europe, the Middle East, Asia, the Americas and world sport — Netanyahu's
  unity offer to Eisenkot, the Kunar school blast, the Ukraine drone night,
  Pakistan's deployment to Saudi Arabia, the Hormuz tanker claim, El Niño
  flooding in Peru and Ecuador, Myanmar's airstrike toll, China's Taiwan
  message, the Swiss arms-export referendum, Duterte's ICC trial, the UN
  hunger warning, Iraq's IS sentences, Mexico's hotline row and Márquez's
  retirement.
- A "More of Sunday" index strip with twelve further dated stories, each
  credited to its wire or official source.
- Every story carries an evidence label — OFFICIAL, CONFIRMED, REPORTED or
  CLAIM — so a claim is never dressed up as a fact.
- Date discipline: every story happened, or was first reported, on Sunday
  29 November 2026.

## How it is built

`front-page.html` is the page; `render.mjs` screenshots it with headless
Chromium at exactly 1024×1024 into `entry.png`. `main.ts` is the entry
program: it copies `entry.png` into the output directory the grader
provides. No network, no dependencies.

## Licence

MIT — see `LICENSE`.
