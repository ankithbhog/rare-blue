# Rare Blue

Trivia game about umich and Ann Arbor. 7 prompts a day, 25 seconds each, and the rarer your answer the farther north you fly. Starts at the Big House, ends at Lurie Tower.

## Play it

Open `index.html` in a browser, nothing to install.

## Files

- `index.html`: the page
- `style.css`: how it looks
- `questions.js`: all the questions and answers
- `game.js`: the rules, scoring, timer, sound, saving
- `campus.js`: draws the buildings
- `scene.js`: draws the sky, the balloon and everything moving

## Points

Same as Krillion.

| Points | Name | What it means |
|---|---|---|
| 10 | Campus tour | everybody says it |
| 15 | Overthinker | feels rare but isnt |
| 30 | Local | pretty normal |
| 60 | Insider | uncommon |
| 85 | Townie | really uncommon |
| 100 | Legend | almost nobody says it |

How rare each answer is, is a guess. Its not from real players.

## Adding questions

Copy one of the blocks in `questions.js` and change it:

```js
{
    cat: 'Campus',
    id: 'studyspots',
    q: 'Name a good place to study on campus.',
    answers: {
        10: 'Shapiro Library=ugli;Hatcher Library=hatcher',
        15: 'Law Library',
        30: 'Michigan Union=union',
        60: 'Ross=ross school of business',
        85: 'Kelsey Museum',
        100: 'Music Library',
    }
},
```

- `;` goes between answers, `=` adds another spelling
- `id` has to be new
- `cat` can be one thats already there or a new one, just dont let one category get bigger than 1/7 of the bank
- add `loose: true` under `q` if its an opinion question, then "the bus is always late" counts as Bus
- you can leave out a point value if nothing fits, but keep a 100 so 700 is possible
- adding questions reshuffles the upcoming days

Unofficial fan game, not affiliated with or endorsed by the University of Michigan.
