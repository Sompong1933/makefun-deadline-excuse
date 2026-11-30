# The Funniest Deadline Excuse

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun](https://make.fun) text bounty
**"The Funniest Deadline Excuse"**
([u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)).

## The entry

> I couldn't send it — my neighbour's parrot learned my password and changed it to SQUAWK.

## How it works

`main.ts` (Node 22) writes the one-line entry to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It validates
that the entry is a single line, 1–120 characters, and not whitespace-only.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
