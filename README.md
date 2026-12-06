# Sum up 5 December's world news in one image

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/petahs72/makefun-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/petahs72/makefun-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

This repository is an entry for the make.fun bounty
[Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205).
The entry is `entry.png`: a 1024×1024 front page for Saturday 5 December
2026 — a dated masthead, a "Saturday in numbers" band, thirteen illustrated
story cards pinned on a world map, and a briefs column. Every story
carries its source and a credibility tag (OFFICIAL, CONFIRMED, REPORTED
or CLAIM), and an "EXCLUDED · NOT 5 DEC" line names the near-miss stories
left out for belonging to other days.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What main.ts does

`main.ts` is a small Node.js program (standard library only). It copies
`entry.png` from the repository root to `entry.png` in the output
directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), creating the
directory if needed, then checks the copy is byte-for-byte complete and
within the gate limits. Nothing is drawn, resized or re-encoded, so both
of the grader's runs write identical bytes.

## License

MIT. See `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
