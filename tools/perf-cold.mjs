// 冷启动（空缓存、限速网络）下，从首页点进游戏：点击后多久看到新页面第一帧（门），多久门打开。
// 用法: node tools/perf-cold.mjs [首页地址] [游戏 id]   每次都是全新的浏览器，所以缓存一定是空的。
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', GAME = process.argv[3] || 'yaoshan';
const REC = `(() => { const m = {}; window.__m = m;
  addEventListener('pagereveal', (e) => { m.reveal = Date.now(); m.vt = !!e.viewTransition; });
  const w = () => { const el = document.documentElement; if (!el) return setTimeout(w, 0);
    new MutationObserver(() => { const c = el.className; if (c.includes('door-opening') && !m.open) m.open = Date.now(); if (!c.includes('door') && m.open && !m.done) m.done = Date.now(); }).observe(el, { attributes: true, attributeFilter: ['class'] }); };
  w(); })();`;
const out = [];
for (const hover of [false, true]) {
  const b = await launch({});
  try {
    await b.send('Network.enable');
    await b.send('Network.emulateNetworkConditions', { offline: false, latency: 120, downloadThroughput: 4e6 / 8, uploadThroughput: 1e6 / 8 });
    await b.send('Page.addScriptToEvaluateOnNewDocument', { source: REC });
    await b.send('Page.navigate', { url: HOME });
    for (let i = 0; i < 60; i++) { await sleep(500); if (await b.js(`!!document.querySelector('a.spot[data-id="${GAME}"]')`).catch(() => false)) break; }
    await sleep(1500);
    const pt = await b.js(`(() => { const r = document.querySelector('a.spot[data-id="${GAME}"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await b.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pt.x, y: pt.y });
    if (hover) await sleep(1500);
    const t0 = Date.now();
    await b.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    await b.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    let m = null;
    for (let i = 0; i < 40; i++) { await sleep(300); m = await b.js('window.__m && location.pathname.includes("games") ? JSON.stringify(window.__m) : null').catch(() => null); if (m && JSON.parse(m).done) break; }
    m = m ? JSON.parse(m) : {};
    out.push({ run: hover ? '悬停 1.5 秒后点' : '直接点', 点击到门出现: m.reveal - t0, 点击到门开始开: m.open - t0, 点击到门开完: m.done - t0, vt: m.vt });
  } finally { await b.close(); }
}
console.log(JSON.stringify(out, null, 1));
