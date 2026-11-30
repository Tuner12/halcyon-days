# Halcyon Days · 朋友联机小游戏

纯静态网页，托管在 GitHub Pages。联机走公共 MQTT 中继（WebSocket），同时连三家，不需要自己的服务器。

- `index.html` 首页：一张中世纪小镇地图（`assets/town.jpg`），每个游戏是镇上的一处地点，位置写在页内的 `SPOTS` 里
- `games/yaoshan/` 盲咒（原魔法药膳师）：看别人的符石、猜自己的，2–4 人；带天赋、连击、段位
  - `engine.js` 规则；`app.js` 界面；`vfx.js` 施法特效；`sound.js` 合成音效
  - 美术在 `assets/magic/`，原图在 `art-src/magic/`（codex 画的），`tools/magic-art.py` 负责压缩
- `games/holdem/` 德州扑克（无限注，标准 9 人桌，自动边池、计时、预选、补码）
- `shared/net.js` 联机层；`shared/room.js` 通用房间逻辑（房主做裁判、心跳、掉线检测）
- `shared/fx.js` 互动道具：倒茶、泼水、送花、扔鸡蛋、点赞、炸弹
- `assets/` 图标与食材插画

本地调试：`python3 tools/serve.py 8781`，同一浏览器可用 `?room=XXXXX&as=名字` 扮演不同玩家。
发版前跑 `tools/bump.sh` 更新资源版本号。

规则改动后跑 `node tools/sim-yaoshan.mjs` 做随机对局自测。
