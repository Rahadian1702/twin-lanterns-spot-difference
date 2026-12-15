# twin-lanterns-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rahadian1702/twin-lanterns-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rahadian1702/twin-lanterns-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — an original spot-the-difference game in five hand-painted
canvas scenes: Harbor at Dusk (10 differences), Rainy Night Market (12),
Observatory Hill (12, sneakier), Lantern Festival (14, crowded) and
Dawn Garden (14, the finale) — 62 differences in all, difficulty rising
scene by scene. Two near-identical pictures side by side;
click a difference on either panel and a ringed marker with a tick badge lands
on both. A big counter and pips track how many remain, a lantern timer burns
down, wrong clicks cost 5 seconds, streaks raise the score, confetti sparks and floating
points celebrate every find, and three hints per scene flare a dashed ring
near a hidden difference. Keyboard play with
arrows + Enter, H for hint, P for pause. All art is drawn in code and all
sound is synthesized with WebAudio — no assets, no network, fully offline.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## Layout

- `game/index.html`, `game/style.css` — page and HUD
- `game/src/main.js` — game state, markers, timer, hints, input
- `game/src/scene-harbor.js`, `scene-market.js`, `scene-observatory.js`,
  `scene-festival.js`, `scene-garden.js` — the five scenes and their differences
- `game/src/paint.js` — shared canvas painting helpers
- `game/src/audio.js` — WebAudio synth sound effects
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output` and writes the dossier
- `screenshots/` — real renders of the game mid-hunt

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
