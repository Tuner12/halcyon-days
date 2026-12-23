<p align="center">
  <img src="assets/logo-site.png" width="96" alt="">
</p>

<h1 align="center">Halcyon Days</h1>

<p align="center">
  A small island you share with your friends. Walk into a house, sit down, play a game.<br>
  It is a static site on GitHub Pages; players connect through public MQTT relays.
</p>

<p align="center">
  <a href="https://tuner12.github.io/halcyon-days/"><img alt="Play now" src="https://img.shields.io/badge/%E2%96%B6%20play%20now-tuner12.github.io%2Fhalcyon--days-c9973c?style=for-the-badge&labelColor=2a1608"></a>
</p>

<p align="center">
  <img alt="Static site" src="https://img.shields.io/badge/hosting-GitHub%20Pages-3a2616?style=flat-square">
  <img alt="No backend" src="https://img.shields.io/badge/backend-none-3a2616?style=flat-square">
  <img alt="Multiplayer" src="https://img.shields.io/badge/netcode-MQTT%20over%20WebSocket-3a2616?style=flat-square">
  <img alt="Vanilla JS" src="https://img.shields.io/badge/stack-three.js%20%C2%B7%20esbuild-3a2616?style=flat-square">
  <img alt="Players" src="https://img.shields.io/badge/players-2%E2%80%9310-3a2616?style=flat-square">
</p>

<p align="center">
  <img src="docs/readme/town.jpg" alt="The island: every house is a game" width="100%">
</p>

---

## The island

Opening the site drops you on the pier of a small island. Everyone who opens the same address is on the same island: you see each other walk around, with names overhead. Walk up to somebody to wave, send a heart, dance, raise a mug, sit down or say something.

Five houses hold five games. Walk through a door and you are at the table. Villagers keep the empty chairs warm and get up when a friend comes in. When a table is full, the next person opens a second one. The envelope copies a link; copied inside a house, it brings a friend straight to your table.

Move by tapping the ground, dragging anywhere like a joystick, or with the arrow keys. Scroll or pinch all the way out to see the whole island.

## The games

| | |
|---|---|
| <img src="docs/readme/play-tavern.jpg" alt="Tall Tales"><br>**大话酒馆** · 2–4 players · A bluffing game with six aces, six kings, six queens and two jokers. Play cards face down and claim they match, or call the last player a liar. Whoever was wrong pulls the trigger. | <img src="docs/readme/play-holdem.jpg" alt="Texas hold'em"><br>**德州扑克** · 2–9 players · No-limit hold'em with side pots. Push your chips forward to raise. |
| <img src="docs/readme/play-bell.jpg" alt="Halli Galli"><br>**德国心脏病** · 2–6 players · Flip fruit cards in turn and hit the bell when exactly five of a kind are showing. Reaction time is measured on each player's own device. | <img src="docs/readme/play-spell.jpg" alt="Abraca...what?"><br>**出包魔法师** · 2–5 players · Everyone can see your spell stones except you. Name a spell and hope you are holding it. |
| <img src="docs/readme/play-spy.jpg" alt="Odd One Out"><br>**谁是卧底** · 3–10 players · Everyone gets a word, but somebody's is slightly different. Describe yours, then vote. | |

## How it works

There is no game server. Each table is refereed by the **host's browser**, and every other player talks to it through public MQTT brokers over WebSocket.

- **The host referees.** The host runs the rules engine and the villagers, and sends each seat only what that seat may see. If the host refreshes, the table picks up where it was; if the host leaves, the table passes to the next player.
- **Three relays.** Every message goes through three public brokers and is de-duplicated on arrival, so one of them can drop out.
- **One address, one island.** Positions are sent as "I am walking to …", not frame by frame. Anyone with the address can walk in, so treat it as a public place.
- **Drawing.** three.js with one shared cartoon material. The island is built from a parts library exported by Blender scripts. Resolution drops by itself on slow machines before anything else does.
- **Loading.** About 3 MB to stand on the island; each house loads when you walk in. A service worker caches files by content hash.
- **Music.** Original pieces, rendered by a small Python synthesiser in `tools/music/`. Every place has its own, and they cross-fade as you walk.

## Project layout

```text
src/core      frame loop, springs, materials, sound, music
src/island    layout, terrain, path finding, villagers, camera and controls, people
src/net       relay connection, who is on the island, one table
src/cards     playing cards, flying cards, the people round a table
src/ui        buttons, name tags, dialogs
src/places    one folder per house; one line in index.js puts it on the island
games/*/engine.js   rules only, no drawing
tools/        dev server, simulators, headless-Chrome tests, Blender scripts, music
old.html, games/*/index.html   the previous site, kept for browsers without WebGL
```

To add an activity: write the rules, write `src/places/<name>/index.js`, and add one line to `src/places/index.js`. Walking, gathering a table, villagers and reconnecting come for free.

## Running it locally

```bash
npm install
node build.mjs
python3 tools/serve.py 8781
```

Open <http://localhost:8781/?town=TEST&as=Alice> and, in another tab, <http://localhost:8781/?town=TEST&as=Bob>. `town` picks a separate island, so tests stay off the shared one.

| Check | What it does |
|---|---|
| `node tools/sim-tavern.mjs` | Random games against the rules engine (also `sim-holdem`, `sim-bazaar`, `sim-yaoshan`, `sim-undercover`) |
| `node tools/test-duo.mjs` | Two players: same table, refresh, host leaves, move house together |
| `node tools/test-social.mjs` | Two players on the island: names, waving, talking, sitting |
| `node tools/test-walk.mjs 390 844 walk` | Real touch and mouse input (`walk`, `map`, `door`, `pass`) |
| `node tools/test-load.mjs` | Load time, frame rate, reduced motion, no WebGL |

Before a release run `node build.mjs` and `python3 tools/sw-manifest.py`.

## Credits

- **Art.** The island, the houses and four of the rooms are modelled and rendered with the Blender scripts in `tools/blender/`. The villagers' portraits, the tavern room and some icons began as generated images and were cut and tuned by hand.
- **Fonts.** Uncial Antiqua, Kreon, Noto Serif SC and LXGW WenKai, all under the SIL Open Font License, self-hosted as subsets.
- The games are unofficial fan versions made for playing with friends. All artwork is original.
