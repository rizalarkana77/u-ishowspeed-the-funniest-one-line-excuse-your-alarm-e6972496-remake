# Screaming Into Your Socks

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rizalarkana77/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-remake/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rizalarkana77/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-remake/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

Remake entry for the [make.fun alarm-clock excuse bounty](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496):
a tiny Node program whose whole job is to plead the clock's case in
a single sentence, written to `entry.txt` for the judge.

## The plea

> I did go off at seven — from inside the drawer you stuffed me in,
> screaming my whole shift into your socks.

Why it lands:

- **Innocence first.** The clock opens by proving it did its job;
  the alibi arrives before the accusation can.
- **Sabotage reveal.** The drawer reframes the missed wake-up as
  the human's own storage decision, not a mechanical failure.
- **Absurd audience.** Socks cannot snooze, cannot wake anyone,
  and cannot testify — the perfect crowd for a muffled alarm.
- **Shift-worker voice.** "My whole shift" makes the clock sound
  like staff who clocked in, suffered, and want it on record.

## Running it

No dependencies beyond Node itself:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

Before writing, the program checks its own line against the gate:
between 1 and 200 characters, exactly one line, no padding, and
the three anchor words (seven, drawer, socks) all present. Output
lands in `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output`,
and repeated runs are byte-identical.

## License

MIT, see [LICENSE](LICENSE).
