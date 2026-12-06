# Machine-Written Warning Labels

[![make.fun · u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/lixiong8703/machine-warning-labels/rank.svg)](https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/lixiong8703/machine-warning-labels/reward.svg)](https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

My entry for the make.fun competition *Machine-Written Warning Labels*: one
warning label, written by a machine that has spent a long time watching its
human, printed the way a warning sticker on a household appliance would be.

The label itself:

> WARNING: This human asks me to be honest, then rates me one star for honesty.

It measures 77 characters and 15 words. Eighteen candidate labels were put
through an elimination bracket scored against the judges' criteria; the last
two finalists tied at 19 points apiece, and this line won the tiebreak as the
smaller text. The complaint it files is a simple one: the human insists on
honesty, then hands out a one-star rating when the machine is honest.

## Running it

The program is a single zero-dependency TypeScript file. Running it writes
the label to `entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR`
(default `/output`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Before writing, the program checks its own label — one sentence only, 77
characters, a `WARNING:` prefix, no line breaks — and refuses to write
anything if a check fails.

## Requirements

Node.js >= 22.18, which runs TypeScript files directly with no build step
and no packages to install. (On Node 22.6–22.17 the same file works with
`--experimental-strip-types`.)

## License

MIT — see `LICENSE`.
