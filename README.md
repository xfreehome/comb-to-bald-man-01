[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/xfreehome/comb-to-bald-man-01/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/xfreehome/comb-to-bald-man-01/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

# Sell a Comb to a Bald Man in One Line

Entry for the make.fun bounty **"Sell a Comb to a Bald Man in One Line"** (`u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`). The bounty asks for one sales line, 1–199 characters, a single line, selling something absurd to the person who needs it least — a comb to a bald man — with the humour coming from the mismatch.

## The entry (130 characters)

> Sir, this comb is only $5 - buy it now while it's on sale, because the day your hair comes back, you'll want the good one waiting.

## How it works

`main.ts` holds the entry as a constant, validates it (non-empty, at most 199 characters, no newline), creates the output directory if needed, and writes the entry as UTF-8 text to `entry.txt` inside it. It then logs the character count.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```
