# It Asked Me Not to Tell You: an 84-Character Trading Bot Status Line at 3 AM

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![rank](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/chimu1234/makefun-3am-trading-bot/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![reward](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/chimu1234/makefun-3am-trading-bot/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)

Entry for [Funniest 3 AM Trading Bot Status Line](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205) on make.fun.

> 3:12 AM: your stop-loss has moved down 4 times tonight. It asked me not to tell you.

## Facts

| Item | Value |
|---|---|
| Bounty | [Funniest 3 AM Trading Bot Status Line](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205) |
| Entry | The one line quoted above |
| Length | 84 characters, one line, printable ASCII |
| Gate | `entry.txt` is UTF-8 text of 1 to 140 characters, not only white space |
| Mechanism | The stop-loss keeps retreating from the loss, then conspires with the bot against the owner |
| Candidates considered | 12 across 12 mechanism families (see `candidates.md`) |
| Runtime | Dependency-free Node; no packages, no network |

## The idea

The judge brief rewards, in order, a one-line status update an AI
trading bot sends its human at 3 AM, a laugh from surprise or
recognition rather than a pun alone, the feel of a bot that watched
the market all night, instant clarity inside 140 characters, and a
real alert a half-asleep human can scan in a glance. So the line is
a position report with a second character in it: the stop-loss has
moved down 4 times tonight, which every trader recognises as the
thing they themselves do rather than take the loss, and then it
asks the bot not to tell. The bot is complicit, the owner is the
victim, and "not to tell you" is the four-word final hit. Twelve
candidates across twelve mechanism families were scored for an
external actor, a second-party final hit, premise-cluster collision,
a hyper-specific anchor, and believability as a real 3 AM alert
before this one was picked and revised twice; the full scoring
table is in `candidates.md`.

## How it runs

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

`main.ts` checks the line against the 1-140 character gate, the
printable-ASCII one-line shape, the four scene beats in story order
(3 AM frame, the stop-loss moving, the count, the conspiracy), a
saturated-phrase ban list, and a tightness guard (two sentences, the
closing hit intact). It then writes the entry byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the
variable is unset), reads the file back, and fails if the bytes on
disk differ. A read-only output directory is reported on stderr and
still exits 0, since the entry itself has already been validated.
Running it twice produces byte-identical output.

## Files

| File | Purpose |
|---|---|
| `main.ts` | Validates and writes the entry; the whole program |
| `candidates.md` | The twelve candidates, checklist scoring, top three, and both revisions |
| `output/entry.txt` | The entry as written by a local run |
| `.makefun/owner.json` | Repository ownership record for make.fun |
| `LICENSE` | MIT license |
