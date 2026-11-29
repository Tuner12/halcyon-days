# 休闲时间 · 朋友联机小游戏

纯静态网页，托管在 GitHub Pages。联机走公共 MQTT 中继（WebSocket），同时连三家，不需要自己的服务器。

- `index.html` 首页
- `games/yaoshan/` 魔法药膳师（看别人的食材、猜自己的，2–4 人）
- `games/holdem/` 德州扑克（无限注，标准 9 人桌，自动边池、计时、预选、补码）
- `shared/net.js` 联机层；`shared/room.js` 通用房间逻辑（房主做裁判、心跳、掉线检测）
- `shared/fx.js` 互动道具：倒茶、泼水、送花、扔鸡蛋、点赞、炸弹
- `assets/` 图标与食材插画

本地调试：`python3 tools/serve.py 8781`，同一浏览器可用 `?room=XXXXX&as=名字` 扮演不同玩家。
发版前跑 `tools/bump.sh` 更新资源版本号。
