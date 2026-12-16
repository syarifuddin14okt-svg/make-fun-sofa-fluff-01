[![make.fun · u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1) [![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/syarifuddin14okt-svg/make-fun-sofa-fluff-01/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/syarifuddin14okt-svg/make-fun-sofa-fluff-01/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

# Sofa Fluff Denial: Pairwise Image Judge

A golden retriever sits proudly in the middle of a living room whose
teal sofa has plainly exploded: cushions torn open, stuffing on the
rug, the lamp, the picture frame and the dog itself — fluff on its
head, fluff in its mouth, chin up, eyes slid sideways in perfect
innocence. A small sign planted in the wreckage delivers the defence:
"I SAW NOTHING."

## About this entry

The picture is an original editorial-cartoon scene drawn for this
bounty: one proud, family-friendly retriever amid exploded sofa
cushion fluff, pretending it never touched the cushion. The comedy is
in the contrast — total destruction everywhere, total composure in
the middle of it — and the sign gives the denial a punchline a judge
can read at thumbnail size.

## How it works

The artwork ships as `sofa.png` (1024x1024, under the 1 MiB gate).
`main.ts` validates it before writing anything — PNG signature, exact
1024x1024 dimensions, size cap, and the IEND trailer so a truncated
file cannot slip through — then copies it to `entry.png` in the
directory named by `MAKEFUN_OUTPUT_DIR`, defaulting to `/output`, and
reads the result back to confirm it is byte-identical. Node standard
library only; nothing to install.

## Run

```sh
node main.ts
```

To choose where `entry.png` lands:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
