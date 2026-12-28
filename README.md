# Rare Blue

A daily trivia game about the University of Michigan and Ann Arbor. Seven prompts, 25 seconds each, and the rarer your correct answer, the more points you get.

## Play it locally

Open `index.html` in a browser. There is nothing to install or build.

## Files

- `index.html`: the page, styles and game logic
- `campus.js`: the nine landmarks on the route, from the Big House to Lurie Tower
- `scene.js`: the animated world (sky shader, balloon, travel, particles)
- `questions.js`: every prompt and its accepted answers

## Add or fix answers

Each prompt in `questions.js` has four groups of answers, from common to very rare, worth 15, 40, 70 and 100 points. Separate answers with `;` and add other spellings with `=`:

```js
'Mosher-Jordan=mojo;Bursley'
```

The daily game picks one prompt from each of the 7 categories and expects 3 prompts per category. To add more, also update the two `3`s in `dailySet` in `index.html`.

Rarity points are hand-set estimates, not player data.

Unofficial fan game, not affiliated with or endorsed by the University of Michigan.
