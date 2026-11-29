# 三人局 · 朋友联机小游戏

纯静态网页，托管在 GitHub Pages。联机走公共 MQTT 中继（broker.emqx.io 等，WebSocket），不需要自己的服务器。

- `index.html` 平台首页
- `games/yaoshan/` 魔法药膳师（原创主题的推理吟唱桌游，2–4 人，推荐 3 人）
  - `engine.js` 规则引擎（只在房主浏览器运行）
  - `app.js` 界面 + 联机
- `shared/net.js` 联机层：房主做裁判，其他人只收到自己可见的信息
- `assets/` 图标与食材插画（Codex 生成）

本地调试：`python3 -m http.server 8765`，同一浏览器可用 `?room=XXXXX&as=名字` 扮演不同玩家。
