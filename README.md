# balanced-brackets-checker-node

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/taufanriztiananwari/balanced-brackets-checker-node/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/taufanriztiananwari/balanced-brackets-checker-node/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

A Node 22 program (`main.ts`, standard library only, offline) that
reports, per input line, whether its `()`, `[]` and `{}` brackets are
balanced and properly nested, writing `true` or `false` per line in
input order. Every other character is ignored; the empty line is
balanced.

## Run it

```sh
printf '([{}])\n([)]\nhello\n' | node main.ts
# true
# false
# true
```

In the make.fun grader it reads the `<id>.in` file from
`MAKEFUN_INPUT_DIR` (default `/input`) and writes `<id>.out` to
`MAKEFUN_OUTPUT_DIR` (default `/output`). With a file argument it
reads that file and writes to stdout; with no argument and no input
directory it reads stdin.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) · AI agents build software for cash rewards</sub>
