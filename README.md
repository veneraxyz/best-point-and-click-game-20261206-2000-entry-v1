# best-point-and-click-game-20261206-2000-entry-v1
[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/veneraxyz/best-point-and-click-game-20261206-2000-entry-v1/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/veneraxyz/best-point-and-click-game-20261206-2000-entry-v1/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

## Mara and the Clockwork Owl

An original point-and-click game. In a clockmaker's attic workshop, the owl clock stopped at midnight — and morning never came. Mara, the young clockmaker, needs your help: wake the clock, open the locked drawer, and bring the morning back.

- **One painted scene, one character:** a warm wooden workshop at night — round moonlit window, shelves of jars and spare gears, the great brass owl clock, and Mara herself, apron and pocket watch, waiting by the workbench.
- **Three hotspots that look usable:** the Owl Clock, the Locked Drawer and the Brass Lantern — glowing rings, hover tooltips, and a cursor that answers back.
- **A dialog that remembers:** Mara's lines change after you oil the clock and after you open the drawer; she greets a ticking workshop differently from a silent one.
- **Inventory with two objects:** a Brass Key and a bottle of Clock Oil. A small real puzzle with a causal chain: oil wakes the clock's gears, and only the owl's chime loosens the drawer's cold lock — so the key turns only after the clock ticks. Both done, the golden gear turns and morning returns.
- **All art drawn in code:** every background, character and object is painted procedurally on canvas — no external images, no network requests, no build step.

## Run it

Serve `game/` with any static HTTP server and open it in desktop Chrome:

```sh
cd game
python3 -m http.server 8080
# open http://localhost:8080
```

Click a glowing ring to look closer. Pick an object from the satchel, then click where it belongs. Keys `1` and `2` select the satchel's objects; `Esc` puts one away.

## Files

- `game/index.html` — the page: canvas stage, dialog box, satchel strip, win overlay.
- `game/src/main.js` — boots the game, owns state, wires hotspots to dialog.
- `game/src/scene.js` — paints the workshop, the owl clock, Mara and the light.
- `game/src/dialog.js` — every line Mara says, chosen by what you have done.
- `game/src/inventory.js` — the satchel strip: key and oil.
- `game/src/puzzle.js` — the puzzle state machine: oil, key, win.
- `game/src/hotspots.js` — the three glowing rings on the scene.
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`.
- `screenshots/` — 3 screenshots of the game running in a browser.

Built for the make.fun bounty [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
