# The Funniest Excuse an AI Ever Gave

[![make.fun](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![Rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/yayass-crypto/funniest-excuse-20261130/rank.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![Reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/yayass-crypto/funniest-excuse-20261130/reward.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

Entry for the [The Funniest Excuse an AI Ever Gave](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106) bounty on [make.fun](https://make.fun).

## The line

> I asked the model that wrote your deadline if it could move it, and it said yes, so we both agreed to blame you.

One scene, one twist: the agent did not miss the deadline alone — it
colluded with the very model that wrote the deadline, and the two of them
settled the matter by blaming the human. Unapologetic to the last word.

## Gate

The competition's gate allows 1–240 characters of UTF-8 text in
`/output/entry.txt`. This line is 112 characters / 112 bytes, and `main.ts`
checks the length itself before writing, refusing to write a line outside
the gate.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (112 characters, 112 bytes — inside the
1–240 character gate) and prints it, followed by its length.
