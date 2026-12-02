<p align="center">
  <img src="assets/logo-site.png" width="96" alt="">
</p>

<h1 align="center">Halcyon Days</h1>

<p align="center">
  <em>A little medieval town where friends meet for card games.</em><br>
  Four hand-illustrated multiplayer games that run in the browser. Nothing to install, nothing to sign up for, and no backend.
</p>

<p align="center">
  <a href="https://tuner12.github.io/halcyon-days/"><img alt="Play now" src="https://img.shields.io/badge/%E2%96%B6%20play%20now-tuner12.github.io%2Fhalcyon--days-c9973c?style=for-the-badge&labelColor=2a1608"></a>
</p>

<p align="center">
  <img alt="Static site" src="https://img.shields.io/badge/hosting-GitHub%20Pages-3a2616?style=flat-square">
  <img alt="No backend" src="https://img.shields.io/badge/backend-none-3a2616?style=flat-square">
  <img alt="Multiplayer" src="https://img.shields.io/badge/netcode-MQTT%20over%20WebSocket-3a2616?style=flat-square">
  <img alt="Vanilla JS" src="https://img.shields.io/badge/stack-vanilla%20JS%20%C2%B7%20ES%20modules-3a2616?style=flat-square">
  <img alt="Players" src="https://img.shields.io/badge/players-2%E2%80%939-3a2616?style=flat-square">
</p>

<p align="center">
  <img src="docs/readme/town.jpg" alt="The town map: every building is a game" width="100%">
</p>

---

## ✦ The town

The front page is a living town map. Each building is a game: hover it and the building lifts and glows, then click it and the camera pushes in and a door swings open onto that game's own room. Birds cross the sky, chimneys smoke, windows flicker. On a phone the map scrolls sideways like a scroll.

Open a table, send friends the five-letter room code, and fill empty seats with bots if you are short a player. One box in the top bar takes any room code and works out which game it belongs to from the first letter.

<p align="center">
  <img src="docs/readme/gates.jpg" alt="The four entrances" width="100%">
</p>

## ✦ The games

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/readme/play-yaoshan.jpg" alt="Blind Spell">
      <h3>🪄 Blind Spell · 盲咒</h3>
      <sup><b>2–4 players</b> · room codes <code>Y····</code> · <code>games/yaoshan/</code></sup>
      <p>Everyone can see your rune stones except you. On your turn call out a spell from 1 to 8 and hope one of your hidden stones matches it, and work out your own hand from what the others give away. Talents, combo streaks, house-style ranks and full spell-casting cinematics.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/readme/play-holdem.jpg" alt="Texas hold'em">
      <h3>♠️ Texas hold'em · 德州扑克</h3>
      <sup><b>2–9 players</b> · room codes <code>H····</code> · <code>games/holdem/</code></sup>
      <p>No-limit hold'em around a council-hall round table. Proper side pots, uncalled bets returned on the spot, turn timers, pre-actions, rebuys and bots. When only two players are left, they sit facing each other across the table.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/readme/play-tavern.jpg" alt="Tall Tales">
      <h3>🍺 Tall Tales · 大话酒馆</h3>
      <sup><b>2–4 players</b> · room codes <code>T····</code> · <code>games/tavern/</code></sup>
      <p>A bluffing game over tavern cards: play one to three face down and swear they match the round's card, or flip the last player's cards and call them a liar. Whoever was wrong spins a six-chamber revolver. A copper coin rewards honesty with a fresh spin. Last one standing wins.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/readme/play-bazaar.jpg" alt="Bazaar Bell">
      <h3>🔔 Bazaar Bell · 集市钟</h3>
      <sup><b>2–6 players</b> · room codes <code>B····</code> · <code>games/bazaar/</code></sup>
      <p>Players flip market cards in turn: fish, bread, cabbages, yarn. When any good shows exactly five, slam the bell. Right takes the table, wrong pays everyone. Reaction time is measured on each player's own screen, so a slow connection doesn't cost you the bell.</p>
    </td>
  </tr>
</table>

## ✦ How it works

There is no game server. Each table is refereed by the **host's browser**, and every other player talks to it through public MQTT brokers over WebSocket.

```text
            ┌──────────────── public MQTT relays (3, in parallel) ────────────────┐
 player ──► │  broker A   broker B   broker C   → messages de-duplicated by id    │ ──► host browser
 player ◄── │                                                                     │ ◄── runs engine.js,
            └─────────────────────────────────────────────────────────────────────┘     bots, timers;
                                                                                         broadcasts views
```

- **Host-authoritative.** The host runs the rules engine, the bots and the turn timers, and sends each seat only what that seat is allowed to see. The table state is saved in the host's browser, so a host who refreshes the page picks up where they left off.
- **Three relays at once.** Every message goes out through three public brokers and is de-duplicated on arrival. If one relay hiccups, nobody notices.
- **Fair reflexes.** In Bazaar Bell each client times its own reaction from the moment the card appears on its screen. The host waits for a short window sized to each remote player's recent round-trip time, then awards the bell to the fastest reaction.
- **Local accounts.** The name, portrait and rank you choose are stored in this browser: the password is a salted SHA-256 hash in `localStorage`. Several people can share one device, and there is nothing to sign up for.
- **Built for slow networks.** Critical art is preloaded with high priority, fonts are self-hosted subsets cut to the exact characters the site uses, and a service worker caches every file under a content fingerprint, so only changed files are fetched again.
- **Music that follows the game.** Web Audio crossfades between a calm lobby theme, a battle theme, a tense theme once someone is close to winning, and a victory or defeat sting at the end.

## ✦ Project layout

```text
index.html            the town map — game locations live in SPOTS
games/
  yaoshan/            Blind Spell       engine.js · app.js · vfx.js · sound.js · props.js
  holdem/             Texas hold'em     engine.js · host.js · bots.js · app.js
  tavern/             Tall Tales        engine.js · app.js · vfx.js
  bazaar/             Bazaar Bell       engine.js · app.js · vfx.js · sound.js
shared/
  net.js              MQTT transport: three relays, message de-duplication
  room.js             generic host-referee room: heartbeats, reconnects, saved state
  gate.js · door.js   scene entrances and the door-opening transition
  account.js          local accounts (salted hashes in localStorage)
  avatar.js           the 16 hand-painted portraits
  music.js            phase-aware background music
  fx.js               table props: pour tea, splash water, send a rose, throw an egg…
assets/               art, fonts, music (served)
tools/                dev server, simulators, headless-Chrome checks, release scripts
sw.js                 offline cache keyed by content fingerprints
```

## ✦ Running it locally

```bash
python3 tools/serve.py 8781
```

Then open <http://localhost:8781/>. To play several seats from one browser, give each tab its own identity:

```text
http://localhost:8781/games/tavern/?room=T1234&as=Alice
http://localhost:8781/games/tavern/?room=T1234&as=Bob
```

### Checks

| Command | What it does |
|---|---|
| `node tools/sim-yaoshan.mjs` | Thousands of random games against the rules engine (also `sim-holdem`, `sim-tavern`, `sim-bazaar`). Should finish with zero errors. |
| `node tools/smoke.mjs <out> [url] [w] [h] [games]` | Headless Chrome walks entrance → lobby → first move for each game and screenshots every step. Try `390 844` for phone size. |
| `node tools/text-audit.mjs [url] [game\|all] <out>` | Flags any text rendered below 12px or falling back to a system font. |
| `node tools/music-flow.mjs [url]` | Plays a full Blind Spell game and logs which track was playing at each moment. |
| `node tools/perf-cold.mjs <url>` | Throttled cold-cache timing from click to door open. |

### Releasing

```bash
zsh tools/bump.sh      # stamps fresh ?v= versions on every css/js reference and rebuilds the sw.js manifest
git commit -am "…" && git push
```

GitHub Pages picks it up in about a minute. If you add new Chinese characters to any page, regenerate the font subsets first with `tools/fonts.py`.

## ✦ Credits

- **Art.** Town, rooms, cards, portraits and props were generated with Codex image generation and then cut, tuned and compressed by hand (sources in the git-ignored `art-src/`).
- **Music.** RandomMind and Spring Spring via [OpenGameArt](https://opengameart.org), CC0.
- **Fonts.** Uncial Antiqua, Kreon, Noto Serif SC and LXGW WenKai, all under the SIL Open Font License, self-hosted as subsets.
- **Blind Spell** is an unofficial, non-commercial fan tribute in the spirit of the Wizarding World. It is not affiliated with or endorsed by Warner Bros. or J.K. Rowling. The portraits are original faces.

<p align="center"><sub>Made for a handful of friends and long evenings. ✦</sub></p>
