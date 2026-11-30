// 盲咒手牌交互的帧间隔：鼠标扫过 8 张牌（悬停放大、倾斜），再按住一张牌往上拖。用法: node tools/perf-hand.mjs [首页地址] [CPU 倍数=4]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', CPU = +process.argv[3] || 4;
const b = await launch({ scale: 2 });
const REC = `(() => { const g = []; let l = performance.now(), on = true; const f = (t) => { g.push(Math.round((t - l) * 10) / 10); l = t; if (on) requestAnimationFrame(f); }; requestAnimationFrame(f); window.__stop = () => { on = false; return g; };
  window.__loaf = []; try { new PerformanceObserver((ls) => { for (const e of ls.getEntries()) __loaf.push([Math.round(e.duration), Math.round(e.renderStart ? e.startTime + e.duration - e.renderStart : 0), Math.round(e.styleAndLayoutStart ? e.startTime + e.duration - e.styleAndLayoutStart : 0), (e.scripts || []).map((x) => (x.sourceFunctionName || x.invoker || '').slice(0, 30) + '@' + (x.sourceURL || '').split('/').pop().split('?')[0] + ':' + Math.round(x.duration)).join(' ')]); }).observe({ type: 'long-animation-frame' }); } catch {} })()`;
const stats = (g) => { g = g.slice(1); return { 帧数: g.length, 平均: Math.round(g.reduce((a, x) => a + x, 0) / Math.max(1, g.length) * 10) / 10, 最长: Math.max(0, ...g), 超过20ms: g.filter((x) => x > 20).length }; };
const move = (x, y, buttons = 0) => b.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, buttons, button: buttons ? 'left' : 'none' });
try {
  await b.goto(HOME + 'games/yaoshan/?as=' + encodeURIComponent('阿岚'), 3500);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.querySelector('.g-go').click(); 1"); await sleep(3000);
  for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(700); }
  await b.js("(() => { const a = document.querySelector('#adv'); if (a && a.checked) a.click(); })(); 1"); await sleep(500);
  await b.js("document.querySelector('#go').click(); 1"); await sleep(3000);
  // WAIT=other：等到不是自己的回合（手牌变暗）时再测
  const want = process.env.WAIT === 'other' ? "!document.querySelector('.hand.live') && document.querySelectorAll('.slot').length > 0" : "document.querySelectorAll('.slot.playable').length > 0 && !document.querySelector('#vfx .fx-card')";
  for (let i = 0; i < 80; i++) { if (await b.js(want)) break; await sleep(300); }
  await sleep(800);
  const cards = JSON.parse(await b.js("JSON.stringify([...document.querySelectorAll('.slot .card')].map(c => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .35]; }))"));
  if (process.env.CSS) await b.js(`(() => { const st = document.createElement('style'); st.textContent = ${JSON.stringify(process.env.CSS || '')}; document.head.append(st); })(); 1`);
  await sleep(300);
  await b.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await b.js(REC);
  const [x0, y0] = cards[0], [x1] = cards[cards.length - 1];
  for (let i = 0; i <= 90; i++) { await move(x0 + (x1 - x0) * i / 90, y0); await sleep(16); }
  await sleep(300);
  console.log('扫过手牌', JSON.stringify(stats(await b.js('window.__stop()'))), '长帧[总,绘制,样式布局]', JSON.stringify((await b.js('JSON.stringify(__loaf)')).slice(0, 200)));
  await b.js(REC); await b.js('__loaf.length = 0; 1');
  const [cx, cy] = cards[3];
  await move(cx, cy); await sleep(100);
  await b.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: cx, y: cy, button: 'left', buttons: 1, clickCount: 1 });
  for (let i = 0; i <= 40; i++) { await move(cx + i * 1.5, cy - i * 4, 1); await sleep(16); }
  await sleep(200);
  console.log('拖一张牌', JSON.stringify(stats(await b.js('window.__stop()'))), '长帧', JSON.stringify((await b.js('JSON.stringify(__loaf)')).slice(0, 200)));
  await b.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cx + 60, y: cy + 200, button: 'left', buttons: 0, clickCount: 1 });
} finally { await b.close(); }
