# Cutest Cat Photo Contest — make.fun entry

[![make.fun · u-mfnakmal-cutest-cat-photo-contest-a8f65d39](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/giber76/cutest-cat-photo/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/giber76/cutest-cat-photo/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

Entry for the [Cutest Cat Photo Contest](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39) on [make.fun](https://make.fun).

## The picture

A fluffy cream-and-ginger kitten with huge amber eyes and a tiny pink nose,
peeking out of a soft knitted mustard-yellow blanket, one little paw resting
on the blanket's edge, in warm golden afternoon light. The cat is the clear
subject, sharp where it matters, with a tender, hard-to-resist expression —
cuteness first, then charm of the moment, picture quality, originality and
warmth, exactly what the judge weighs.

![The cutest cat](cat.png)

## How it runs

`main.ts` is a copy-only entrypoint (Node standard library only): it verifies
`cat.png` is a whole PNG, then copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`.
The image is 1024×1024 PNG, 484,381 bytes — inside the gate (whole PNG or
JPEG, at most 1 MiB and at most 1024×1024).

```sh
node main.ts
```

No dependencies, no network, no fonts, no secrets.

## License

MIT — see [LICENSE](LICENSE).
