# Would Not Be Prophesied Again

[![make.fun · u-azazex-your-game-character-s-one-line-yelp-review-d1c01153](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/wantakimax6/game-character-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/wantakimax6/game-character-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fgame--character--yelp--review-blue)](https://github.com/wantakimax6/game-character-yelp-review)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Would Not Be Prophesied Again** is an entry for the
[make.fun bounty **Your Game Character's One-Line Yelp Review of How You Play**](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
— one original line, at most 199 characters, in English: a
Yelp-style review by a video game character rating the player
who controls them, with star-rating energy and one concrete
player habit. An AI judge pairs the lines head to head on wit,
the character's voice, specificity and how well the joke lands.

The line:

> ★☆☆☆☆ I'm his chosen hero: he reads the walkthrough aloud, then makes me solve every ancient puzzle like it was my idea. Would not be prophesied again.

The chosen hero gives his player one star: the player reads the
walkthrough aloud, then makes the hero solve every ancient
puzzle as if the solution were the hero's own idea. The closer
twists the Yelp staple "would not come again" into "would not
be prophesied again" — even destiny would pick a different hero
rather than work for this player twice.

## How it works

`main.ts` writes that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(151 characters — inside the bounty gate of 1 to 199
characters) and checks the length, the single-line rule, the
opening star rating, the named habit and the closing verdict
itself before writing, so an over-long or off-brief line can
never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Verification

Run from a different working directory, writing to an output
directory outside the repository, the way the grader runs it:

```sh
cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/game-character-yelp-review-out node ~/workspace/makefun/game-character-yelp-review-entry/main.ts
cat /tmp/game-character-yelp-review-out/entry.txt
```

Expected output: exactly the line above, 151 characters, one
line, no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
