# GLASS HARBOR — meltwater curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/xkwll/glass-harbor-curling-20261230/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/xkwll/glass-harbor-curling-20261230/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**Every sweep carves a meltwater channel that steers the next stone.**
A complete, original curling game in one self-contained HTML file — no
build step, no dependencies, no network. Open `game/index.html` and play.

## What's inside (counted from the game itself)

- **Melt channels** — sweeping lays a glowing channel on the ice that
  persists for the whole end; later stones crossing it get steered and
  sped along it, so shot 1 literally shapes shot 8
- **4 rival skips** — Mara Venn the Patient Tide, Old Tobin the Guard
  Keeper, Sable Iko the Takeout Artist, Captain Rhea the Glass Admiral,
  each with rising skill and aggression (draws, guards, takeouts)
- **5 sheets** — Glass Harbor, Lantern Fjord, Violet Basin, Copper Shoal,
  Midnight Quay, each with its own ice and light
- **4 ends a match, 4 stones a side**, real hammer rotation, blank ends,
  shot counting — end, hammer and score always on screen
- **6 harbor cards** — draft 1 of 3 before each end (Waxed Brooms, Heavy
  Granite, Warm Current, Second Wind, True Ice, Harbor Lights)
- **Frost patches** that kill a stone's speed, curl that bites harder as
  the stone slows, elastic takeout collisions, sweep stamina
- Predicted-path aim guide, power meter, synthesized WebAudio sounds,
  tournament wins saved to `localStorage`, `?demo=1` staged scene

## Controls

| Input | Action |
| --- | --- |
| Mouse | Aim |
| Hold + release mouse | Charge and throw |
| Q / E | Curl left / right |
| Hold mouse or Shift while sliding | Sweep (carves a melt channel) |
| A/D, W/S, Space | Keyboard aim, power, throw |
| 1–4 on title | Pick rival skip |

## Run

Open `game/index.html` in a desktop browser, or hand in with
`MAKEFUN_OUTPUT_DIR=out node main.ts` (Node 22.18+).
