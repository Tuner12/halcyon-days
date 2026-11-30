// 游戏页点左上角回小镇：量新页面出现后、过渡期间的帧间隔。用法: node tools/perf-back.mjs [首页地址] [CPU 倍数]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', CPU = +process.argv[3] || 1;
const REC = `(() => { const g = []; let l = performance.now(), on = true; window.__m = {};
  addEventListener('pagereveal', (e) => { __m.vt = !!e.viewTransition; __m.reveal = Math.round(performance.now()); if (e.viewTransition) e.viewTransition.finished.then(() => { __m.end = Math.round(performance.now()); setTimeout(() => { on = false; }, 200); }); });
  const f = (t) => { g.push([Math.round(t), Math.round((t - l) * 10) / 10]); l = t; if (on) requestAnimationFrame(f); }; requestAnimationFrame(f); window.__g = g; })();`;
const b = await launch({ scale: 2 });
try {
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: REC });
  await b.goto(HOME + 'games/yaoshan/', 3500);
  await b.js("document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
  await b.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const t0 = Date.now();
  await b.js("document.querySelector('.tb-name').click()");
  await sleep(2500);
  const r = JSON.parse(await b.js("JSON.stringify({ m: __m, g: __g, path: location.pathname })"));
  const win = r.g.filter(([t]) => t >= (r.m.reveal || 0) && t <= (r.m.end || 1e9) + 50).map(([, d]) => d).slice(1);
  console.log('回小镇', r.path, 'vt', r.m.vt, '过渡', (r.m.end - r.m.reveal) + 'ms', '帧数', win.length, '最长', Math.max(0, ...win), '超过20ms', win.filter((d) => d > 20).length, '点击到新页面', r.m.reveal ? '约' + (Date.now() - t0 - 2500 + 0) : '');
} finally { await b.close(); }
