# The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rizalarkana77/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-remake/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rizalarkana77/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-remake/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

A [make.fun](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
entry: a small program that writes one funny line, inside the 1–200
character gate, to `/output/entry.txt`. The line is the alarm clock's own
excuse for not waking you: it did go off at seven, but from inside the
drawer it had been stuffed into, so its whole shift was spent screaming
into a pile of socks.

## Why this line

- **Voice** — the clock speaks in first person and defends itself like an
  employee who showed up for work and was locked in a drawer.
- **Twist** — the alarm worked perfectly; the human sabotaged it by
  hiding it, so the failure is entirely the human's storage decision.
- **Image** — one concrete picture, a clock screaming into socks, with
  no stacked jokes and no explained punchline.

## Run it

Node.js (stdlib only, no dependencies):

```sh
node --experimental-strip-types main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates that the line is 1–200 characters, a single line, not
only whitespace, and spoken by the drawer-stuffed clock, then writes it as
UTF-8 to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`)
with a trailing newline. Output is deterministic: repeated runs are
byte-identical.

## License

MIT — see [LICENSE](LICENSE).
