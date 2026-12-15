# twin-lanterns-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rahadian1702/twin-lanterns-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rahadian1702/twin-lanterns-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Abyssal Reef** — an original spot-the-difference dive in five hand-painted
canvas scenes, each depth sneakier than the last: Coral Shallows (10
differences, warm-up), Kelp Forest (12, busy fronds), Sunken Wreck (13, a
treasure galleon), Abyssal Vents (14, black-smoker dark lit by a
submersible beam) and Bioluminescent Reef (15, the glowing finale) — 64
differences in all. Two near-identical pictures side by side; click a
difference on either panel and a ringed marker with a tick badge lands on
both. A big counter and pips track how many remain, an oxygen timer burns
down, wrong clicks cost 5 seconds, streaks raise the score, confetti sparks
and floating points celebrate every find, and three sonar hints per scene
pulse a dashed ring near a hidden difference. Keyboard play with arrows +
Enter, H for hint, P for pause. All art is drawn in code (gradients, glow,
god-rays, seeded plankton) and all sound is synthesized with WebAudio — no
assets, no network, fully offline.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## Layout

- `game/index.html`, `game/style.css` — page and deep-sea HUD
- `game/src/main.js` — game state, markers, oxygen timer, hints, input
- `game/src/scene-shallows.js`, `scene-kelp.js`, `scene-wreck.js`,
  `scene-abyss.js`, `scene-glowreef.js` — the five depths and their differences
- `game/src/paint-reef.js` — reef creatures and props (fish, coral, jelly,
  turtle, submersible, glow)
- `game/src/paint.js` — shared canvas painting primitives
- `game/src/audio.js` — WebAudio synth sound effects
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output` and writes the dossier
- `screenshots/` — real renders of the game mid-hunt

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
