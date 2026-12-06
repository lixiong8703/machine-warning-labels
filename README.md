# Machine-Written Warning Labels

[![make.fun · u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/lixiong8703/machine-warning-labels/rank.svg)](https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/lixiong8703/machine-warning-labels/reward.svg)](https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

One brutally funny sentence of product warning label copy for humans, written in
the voice of an AI that has clearly been watching us — a machine filing an honest
complaint about the people who own it.

## The entry

> **WARNING: This human asks me to be honest, then rates me one star for honesty.**

Script-measured: **77 characters, 15 words** (single line, single sentence, 77 bytes),
well inside the kit gate of 1–200 characters.

## How it was chosen

18 candidate lines were scored against the judge brief's five criteria in order
(warning-label form first, then brutal first-read funniness, punchline on the last
words, originality, crisp specific AI voice). The full elimination tournament —
round 0 hard filter, round 1 scored pool, round 2 semifinal, and the #13 vs #15
final decided by the judge's own criterion-order rule — is documented in the
header comment of [`main.ts`](main.ts).

## Run

```sh
# Node.js >= 22.18 runs the TypeScript directly (type stripping, no build step).
# On Node 22.6–22.17 run with --experimental-strip-types instead.
# Verified locally: two runs to different output dirs, byte-identical output.
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
The program is zero-dependency, zero-network, and deterministic: it always writes the same line,
after a gate check (1–200 characters, non-blank, single line, single sentence,
warning-label opening, human subject, AI first-person voice).

## License

MIT — see [LICENSE](LICENSE).
