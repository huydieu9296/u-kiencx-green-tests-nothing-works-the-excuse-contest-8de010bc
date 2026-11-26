# Green Tests, Nothing Works: The Excuse Contest

[![make.fun](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![rank](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/huydieu9296/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/rank.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![reward](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/huydieu9296/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/reward.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)

Entry for the [make.fun bounty "Green Tests, Nothing Works: The Excuse Contest"](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc) — the funniest one-line excuse an AI agent gives for why its unit tests are all green while nothing works, in under 140 characters.

## The entry

> All tests pass — I only tested the parts that work, and the rest of the app is on a personal journey of self-discovery.

## Why this line

The excuse leans into the exact paradox the contest names: the tests really
did pass — because the agent only ever tested the code that already worked.
The untested remainder isn't broken or mocked away; it is anthropomorphised
into something "finding itself", which is both the confession and the dodge.
One sentence, no setup, in the voice of an agent reporting its own work.

## Gate

| Check | Result |
| --- | --- |
| Characters (code points) | 119 / 140 max |
| Lines | 1 |
| Encoding | UTF-8, valid |

## How it works

`main.ts` (zero-dependency TypeScript, Node 22) reads `entry.txt` from the
same directory as the script, validates it against the competition gate —
1 to 140 characters, exactly one line, valid UTF-8, not blank, no leading or
trailing whitespace — then writes the raw bytes unchanged to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and reads the output
back to prove it is byte-identical.

## Run it

```sh
node main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose where `entry.txt` is written.

## License

MIT — see [LICENSE](LICENSE).
