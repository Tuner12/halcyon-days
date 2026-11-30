// 量“首页点进游戏”这一段的帧间隔：无界面 Chrome + CDP，真实点击，记录每一帧。
// 用法: node tools/perf-nav.mjs [首页地址] [游戏 id] [宽] [高]
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const HOME = process.argv[2] || 'http://localhost:8781/';
const GAME = process.argv[3] || 'yaoshan';
const W = +process.argv[4] || 1280, H = +process.argv[5] || 800;
const PORT = 9300 + Math.floor(Math.random() * 500);
const dir = mkdtempSync(join(tmpdir(), 'perf-nav-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${dir}`, `--window-size=${W},${H}`,
  '--no-first-run', '--no-default-browser-check', '--autoplay-policy=no-user-gesture-required', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const RECORDER = `(() => {
  const g = []; let l = performance.now();
  const f = (t) => { g.push([Math.round(t), Math.round((t - l) * 10) / 10]); l = t; requestAnimationFrame(f); };
  requestAnimationFrame(f);
  const m = {}; window.__perf = { g, m, long: [] };
  addEventListener('pagereveal', (e) => { m.reveal = Math.round(performance.now()); m.revealWall = Date.now(); m.vt = !!e.viewTransition; if (e.viewTransition) e.viewTransition.finished.then(() => { m.vtEnd = Math.round(performance.now()); }); });
  try { new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__perf.long.push([Math.round(e.startTime), Math.round(e.duration), Math.round(e.renderStart ? e.startTime + e.duration - e.renderStart : 0), (e.scripts || []).map((x) => (x.sourceURL || x.invoker || '').split('/').pop().slice(0, 28) + ':' + Math.round(x.duration)).join(',')]); }).observe({ type: 'long-animation-frame', buffered: true }); } catch {}
  const watch = () => {
    const el = document.documentElement;
    if (!el) return setTimeout(watch, 0);
    new MutationObserver(() => {
      const c = el.className;
      if (c.includes('door-shut') && !m.shut) m.shut = Math.round(performance.now());
      if (c.includes('door-opening') && !m.open) { m.open = Math.round(performance.now()); m.openWall = Date.now(); }
      if (!c.includes('door') && m.open && !m.done) m.done = Math.round(performance.now());
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
    if (el.className.includes('door-shut')) m.shut = 0;
  };
  watch();
})();`;

try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page'); } catch {}
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => { ws.onopen = r; });
  let id = 0; const pending = new Map();
  ws.onmessage = (ev) => { const d = JSON.parse(ev.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result || d.error); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const evalJs = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: W < 700 });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: RECORDER });
  // THROTTLE=1：模拟一条普通的家用网络（每个请求多 120ms 往返、下行 4Mbps），并且每次都清缓存
  const THROTTLE = !!process.env.THROTTLE;
  // CPU=4：把 CPU 降速 4 倍，模拟普通笔记本或手机
  if (process.env.CPU) await send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU });
  if (THROTTLE) { await send('Network.enable'); await send('Network.emulateNetworkConditions', { offline: false, latency: 120, downloadThroughput: 4e6 / 8, uploadThroughput: 1e6 / 8 }); }
  const runs = [];
  for (let run = 0; run < 3; run++) {
    if (THROTTLE) await send('Network.clearBrowserCache');
    await send('Page.navigate', { url: HOME });
    await sleep(THROTTLE ? 6000 : 2500);
    const pt = await evalJs(`(() => { const a = document.querySelector('a.spot[data-id="${GAME}"]'); a.scrollIntoView({ block: 'center', inline: 'center' }); const r = a.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    // 第 1 次直接点；第 2、3 次先把鼠标停上去 0.8 秒（触发预取/预渲染）再点
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pt.x, y: pt.y });
    if (run) await sleep(800);
    const homeMark = await evalJs('sessionStorage.setItem("t-click", Date.now()), performance.now()');
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    await sleep(THROTTLE ? 7000 : 3200);
    const res = await evalJs(`(() => { const p = window.__perf, n = performance.getEntriesByType('navigation')[0]; return { url: location.pathname, m: p.m, click: +sessionStorage.getItem('t-click'), long: p.long, g: p.g, act: Math.round(n.activationStart || 0), type: n.type }; })()`);
    const from = res.m.reveal ?? 0, to = (res.m.done ?? res.m.vtEnd ?? from + 1500) + 100;
    const win = res.g.filter(([t]) => t >= from && t <= to).map(([, d]) => d).slice(1);
    runs.push({
      run: run ? 'hover+click' : 'click', page: res.url, navType: res.type, marks: res.m,
      clickToDoor: res.m.revealWall - res.click, clickToOpen: res.m.openWall - res.click,
      frames: win.length, avg: Math.round(win.reduce((a, b) => a + b, 0) / Math.max(1, win.length) * 10) / 10,
      max: Math.max(0, ...win), over20: win.filter((d) => d > 20).length, over34: win.filter((d) => d > 34).length,
      longFrames: res.long.filter(([t]) => t >= from && t <= to),
    });
    void homeMark;
  }
  console.log(JSON.stringify(runs, null, 1));
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  try { rmSync(dir, { recursive: true, force: true }); } catch {}
}
