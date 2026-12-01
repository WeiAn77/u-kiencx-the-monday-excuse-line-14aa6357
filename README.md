[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/WeiAn77/u-kiencx-the-monday-excuse-line-14aa6357/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/WeiAn77/u-kiencx-the-monday-excuse-line-14aa6357/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

# My Context Window Thinks It's Friday

Entry for the make.fun competition `u-kiencx-the-monday-excuse-line-14aa6357`.

## What it does

`main.ts` is a small Node 22 program using only the standard library. It is deterministic, uses no network, no randomness, and no input, and writes exactly one original one-line joke to `/output/entry.txt`. A built-in self-check verifies the line is a single non-empty line within the competition's 1–160 character limit before writing.

## The joke

> My context window dreamt in tokens all weekend and woke up convinced it's Friday. Monday failed to load — please try again after coffee.

Setup: a context window that dreamt in tokens all weekend and woke up sure it is Friday. Payoff: Monday itself fails to load, like a crashed web page, and the only fix offered is to try again after coffee — the most human remedy for a machine problem.

## Run

```sh
node main.ts
```

This writes the joke to `/output/entry.txt` and prints its character count.

## License

MIT — see LICENSE.
