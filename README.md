# Granite & Glow — Aurora Curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/ZHUNIU321/granite-and-glow-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/ZHUNIU321/granite-and-glow-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)


A complete, original curling match in a single static page — no
network requests, plays offline in desktop Chrome from
`game/index.html`.

Under an aurora sky you skip the coral stones against the Aurora CPU
over **4 ends, 4 stones each**. The sheet is seen from above: hack,
hog line, back line and the house, both teams' stones, a sweeping
brush with its trail on the ice, and the end, hammer and score always
on screen.

## How it plays

- **Aim** with the mouse — a dotted guide predicts the stone's real
  curling path and rings where it will stop.
- **Curl** with A/D, arrow keys or the mouse wheel; the arrow by the
  hack shows which way the stone will bend (about 57 px of bend on a
  draw — aim wide and let it curl in).
- **Charge** by holding the mouse (or Space); the power meter's white
  DRAW mark is exactly the weight that stops on the button. Release
  to throw — overcharge for takeouts.
- **Sweep** by holding the mouse or S while your stone slides: the
  brush streaks the ice, friction drops and the curl straightens, so
  a light stone can be dragged into the house.
- Real rules where they matter: stones must cross the hog line or
  make contact, stones past the back line are out, only the closest
  team's stones count, a blank end keeps the hammer, and the team
  that didn't score gets hammer next end.
- The **AI skip** draws, guards, freezes and takes out, sweeps its
  own light stones, and sharpens up in the late ends.

## Presentation

- Original high-contrast ice: pebbled, scratched, aurora sheen,
  bunting flags, crowd silhouettes, glossy rotating stones with team
  handles, impact ice chips and screen shake on heavy hits.
- Synthesized WebAudio only: sliding rumble that follows stone speed,
  granite clacks scaled by impact, sweeping, scoring chimes.
- Scoreboard with per-end table, hammer indicator, stones-remaining
  pips, end and match result overlays, instant restart.

## Controls

- Mouse — aim, hold to charge, release to throw, hold to sweep
- A/D or ←/→ — curl direction · ↑/↓ — fine aim · wheel — curl
- Space — charge/throw · S — sweep · R — restart · M — mute

## Files

- `game/index.html` — the whole game (canvas, original art and sounds;
  `?shot=1..4` poses the screenshot scenes, `?test=1` runs physics,
  scoring, AI and full-match self-tests)
- `main.ts` — Node 22 entry point: verifies the bundle, writes the dossier
- `screenshots/` — real renders of the game's own code
- `vendor/makefun-game.ts` — make.fun game kit, copied unchanged

MIT licensed. All art, names and sounds are original.
