# Ferma Investora (Investor Farm)

A pixel-art browser game that teaches Freedom Broker beginners one skill: **don't put all your eggs in one basket** (concentration risk).

Built for Women's Hack Day 2026, Product Design track, Case 2: "From the right answer to an independent decision".

All data is fictional. No real trades, no financial advice.

## How it works

1. **Mini-lesson.** Four short cards: what a stock is, what a basket is, what risk is. Can be skipped.
2. **Farm.** The player moves a hen, takes eggs from the nest and places 100 eggs into three baskets. Each basket is a fictional company.
3. **Season.** An event hits the basket with the largest share (first one on a tie) and it loses 60% of its eggs. The player is not told in advance which basket will fail.
4. **Retry.** A risk meter appears from the second attempt: the largest basket's share of the total. Up to 40% is low, up to 60% is noticeable, above that is high. Attempts can be compared.
5. **Money task.** 100,000 ₸ across three fictional companies, with no hen, no meter and no hints. Question: how much remains if the largest holding loses half? The answer is `100,000 − largest / 2`. Two attempts, then the solution is shown. A "I don't understand" button gives an analogy, not the answer.
6. **Result.** Concentration meter, a "no loss is possible?" check, and a cosmetic reward for the hen.

Languages: Russian, English, Kazakh (switcher in the status bar). The choice is stored in `localStorage` under `hen-lang`.

## Run

No build step.

```
open index.html
```

Or serve the folder locally:

```
python3 -m http.server 8000
```

Fonts (Handjet, Press Start 2P) load from Google Fonts, so an internet connection is required.

## Project structure

```
index.html                page shell (phone frame, status bar, script includes)
css/style.css             all styles: palette, pixel borders, buttons, animations
js/sprites.js             pixel sprites (hen, egg, basket, cloud) drawn via canvas
js/i18n.js                translations (RU / EN / KK): dictionary T and t()
js/state.js               game state S, back history, event logic (-60%)
js/views-menu.js          home screen, mini-lesson, rules and glossary
js/game.js                farm with the hen, controls, season event and animation
js/views-task.js          money task, result screen, hints, modal windows
js/app.js                 rendering, navigation, click handlers, startup
docs/METRICS.md           metrics and verification plan
docs/screens/             screenshots of every screen (390x780)
design/prototype-vector.svg   all screens as vector (for Figma)
```

Scripts are plain `<script>` tags and load in the order listed at the bottom of `index.html`. The order matters.

## Metrics

Primary, supporting and guardrail metrics, formulas and the A/B plan are in [docs/METRICS.md](docs/METRICS.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
