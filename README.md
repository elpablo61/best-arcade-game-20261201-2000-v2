# Nova Harvest — Arcade Salvage Run

[![best-arcade-game-20261201-2000](https://img.shields.io/badge/make.fun-best--arcade--game--20261201--2000-7c3aed)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![rank](https://img.shields.io/badge/rank-unranked-lightgrey)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![entries](https://img.shields.io/badge/entries-4301-lightgrey)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![reward](https://img.shields.io/badge/reward-%24100-gold)](https://make.fun/bounty/best-arcade-game-20261201-2000)

An original arcade game for the **best-arcade-game-20261201-2000** bounty. Pilot a salvage drone under a falling sky: catch gold star shards, grab rare crystals, dodge meteors — and never drop a shard, or your combo dies with it.

## How to play

- **Move:** Arrow keys / WASD, or move the mouse — the drone follows in the same frame.
- **Dash:** `Space` or click — a burst of speed with brief invulnerability (2s cooldown, ring shows recharge).
- **Catch:** gold shard **+10 × combo** (combo climbs to ×8), crystal **+50 × combo** and every 10th catch can restore a hull.
- **Risk pays:** a meteor that smashes into the ground right beside you scores a **near miss +25**.
- **Deaths, each with a clear reason:** a meteor hit costs 1 hull (3 hulls total); a dropped shard resets your combo to ×1.
- **Waves:** every 15 catches the wave rises — faster falls, more meteors.

Score sits at the top, hull hearts top-left, wave number top-right, and game over shows the final score, wave reached, and best. `Enter` or click restarts instantly.

## Run it

Open `game/index.html` in desktop Chrome — no build step, no network request, every file lives under `game/`. All sound is synthesized with WebAudio; there are no audio, image, or font files to fetch.

## Files

- `game/index.html` — the page
- `game/src/config.js` — all tuning numbers (speeds, scoring, waves)
- `game/src/world.js` — game state: score, lives, wave, combo, death reasons
- `game/src/entities.js` — falling shards, crystals, meteors
- `game/src/render.js` — all drawing: starfield, drone, HUD, title, game over
- `game/src/input.js` — keyboard + mouse
- `game/src/audio.js` — synthesized WebAudio sound effects
- `game/src/particles.js` — catch sparkles and impact bursts
- `game/src/shots.js` — deterministic screenshot states (`?shot=start|play|end`)
- `game/src/main.js` — the game loop
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`

## License

MIT — see `LICENSE`.
