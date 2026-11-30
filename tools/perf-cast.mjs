// 盲咒施法演出的帧间隔：等机器人施法，记录演出期间每一帧和长帧的来源。用法: node tools/perf-cast.mjs [首页地址] [CPU 倍数=1] [次数=3]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', CPU = +process.argv[3] || 1, N = +process.argv[4] || 3;
const b = await launch({ scale: 2 });
const REC = `(() => { const g = []; let l = performance.now(), on = true; const f = (t) => { g.push(Math.round((t - l) * 10) / 10); l = t; if (on) requestAnimationFrame(f); }; requestAnimationFrame(f); window.__stop = () => { on = false; return g; };
  window.__loaf = []; try { new PerformanceObserver((ls) => { for (const e of ls.getEntries()) __loaf.push([Math.round(e.duration), Math.round(e.renderStart ? e.startTime + e.duration - e.renderStart : 0), (e.scripts || []).map((x) => (x.sourceFunctionName || x.invoker || '').slice(0, 24) + ':' + Math.round(x.duration)).join(' ')]); }).observe({ type: 'long-animation-frame' }); } catch {} })()`;
const stats = (g) => { g = g.slice(1); return { 帧数: g.length, 平均: Math.round(g.reduce((a, x) => a + x, 0) / Math.max(1, g.length) * 10) / 10, 最长: Math.max(0, ...g), 超过20ms: g.filter((x) => x > 20).length }; };
try {
  await b.goto(HOME + 'games/yaoshan/?as=' + encodeURIComponent('阿岚'), 3500);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); localStorage.setItem('yaoshan-sound','0'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.querySelector('.g-go').click(); 1"); await sleep(3000);
  for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(700); }
  await b.js("(() => { const a = document.querySelector('#adv'); if (a && a.checked) a.click(); })(); 1"); await sleep(500);
  await b.js("document.querySelector('#go').click(); 1"); await sleep(2500);
  await b.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  for (let k = 0; k < N; k++) {
    for (let i = 0; i < 120; i++) { await b.js("document.querySelector('#nextR')?.click(); 1"); if (await b.js("document.querySelectorAll('.hand.live .slot.playable').length > 0 && !document.querySelector('#vfx .fx-card')")) break; await sleep(250); }
    if (!await b.js("document.querySelectorAll('.hand.live .slot.playable').length > 0")) { console.log('没轮到自己，跳过'); continue; }
    await sleep(500);
    const pt = JSON.parse(await b.js(`(() => { const c = [...document.querySelectorAll('.slot.playable .card')]; const r = c[Math.min(${k} * 2, c.length - 1)].getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width * .3, y: r.top + r.height * .2 }); })()`));
    await b.click(pt.x, pt.y); await sleep(350);
    await b.js(REC);
    await b.js("document.querySelector('#castT')?.click(); 1");
    let saw = false;
    for (let i = 0; i < 60; i++) { if (await b.js("!!document.querySelector('#vfx .fx-card')")) { saw = true; break; } await sleep(30); }
    for (let i = 0; i < 120 && saw; i++) { if (!await b.js("!!document.querySelector('#vfx .fx-card')")) break; await sleep(50); }
    await sleep(300);
    const g = await b.js('window.__stop()');
    const loaf = JSON.parse(await b.js('JSON.stringify(__loaf)'));
    const ok = await b.js("document.querySelector('.logside li')?.textContent.slice(0, 26)");
    console.log(`施法 ${k + 1}`, saw ? '' : '(没看到演出)', JSON.stringify(stats(g)), ok, '长帧', JSON.stringify(loaf.slice(0, 5)));
    await b.js("(() => { const e = document.querySelector('#endT:not([disabled])'); if (e) e.click(); })(); 1");
  }
} finally { await b.close(); }
