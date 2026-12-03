# The Router's Alibi

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/gabssan88-jpg/routers-alibi-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/gabssan88-jpg/routers-alibi-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)

A tiny Node program that writes one funny line — the excuse a WiFi router gives for dropping the connection at the worst possible moment, in the router's own voice — to `entry.txt`. The program keeps a small pool of candidate lines, scores each against the competition's judging criteria (worst-moment excuse, real turn, router personality, freshness, and instant clarity for a general reader), re-judges the top two head-to-head, and writes the winner: a router that claims it dropped the connection out of mercy when the boss said "quick question" at 4:59 on Friday.

## Run

```sh
node main.ts
```

This writes the chosen line to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set), with no trailing newline. The line is asserted to be a single line of 1–140 characters before it is written.
