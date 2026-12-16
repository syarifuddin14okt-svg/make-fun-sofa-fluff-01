[![make.fun · u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1) [![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/syarifuddin14okt-svg/make-fun-sofa-fluff-01/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/syarifuddin14okt-svg/make-fun-sofa-fluff-01/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

# Sofa Fluff Denial: Pairwise Image Judge

> The cushion exploded. The golden retriever saw nothing. The sign says so.

## About this entry

A golden retriever sits proudly in the middle of a living room that a
sofa cushion has clearly just detonated in: fluff on its head, fluff in
its mouth, a torn cushion cover at its feet, stuffing on the sofa, the
lamp, the picture frames and the coffee table. The dog's chin is up,
its eyes slide sideways, and a small sign propped in the fluff pile
delivers the defence: "I SAW NOTHING."

## How it works

`main.py` embeds the finished 1024x1024 PNG as base85 text, so the
program needs only the Python standard library at grading time. It
checks the PNG signature, dimensions and the 1 MiB cap, writes
`entry.png` to `MAKEFUN_OUTPUT_DIR` (default `/output`), then reads the
file back and fails loudly if what is on disk differs.

## Run

```sh
python3 main.py
```

## License

MIT — see [LICENSE](LICENSE).
