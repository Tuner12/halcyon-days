// 盲咒拖牌出牌：松手瞬间那张牌的位置，和之后飞向桌心那张牌的轨迹是否接得上；以及这段时间的帧间隔。
// 用法: node tools/perf-drop.mjs [首页地址] [CPU 倍数=1]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', CPU = +process.argv[3] || 1;
const b = await launch({ scale: 2 });
const move = (x, y, buttons = 0) => b.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, buttons, button: buttons ? 'left' : 'none' });
try {
  await b.goto(HOME + 'games/yaoshan/', 3500);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); localStorage.setItem('hd-music','0'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); const n = document.querySelector('.g-name'); n.value = '阿岚'; n.dispatchEvent(new Event('input')); document.querySelector('.g-go').click(); 1"); await sleep(3000);
  for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(700); }
  await b.js("(() => { const a = document.querySelector('#adv'); if (a && a.checked) a.click(); })(); 1"); await sleep(500);
  await b.js("document.querySelector('#go').click(); 1"); await sleep(3000);
  for (let i = 0; i < 120; i++) { if (await b.js("document.querySelectorAll('.hand.live .slot.playable').length > 0 && !document.querySelector('#vfx .fx-card')")) break; await sleep(250); }
  await sleep(600);
  const c = JSON.parse(await b.js("(() => { const s = [...document.querySelectorAll('.slot.playable .card')]; const r = s[Math.floor(s.length / 2)].getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height * .3 }); })()"));
  await b.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await move(c.x, c.y); await sleep(120);
  await b.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: c.x, y: c.y, button: 'left', buttons: 1, clickCount: 1 });
  for (let i = 1; i <= 24; i++) { await move(c.x + i * 2, c.y - i * 11, 1); await sleep(16); }
  const rel = JSON.parse(await b.js("(() => { const d = document.querySelector('.slot.drag .card'); const r = d.getBoundingClientRect(); return JSON.stringify({ x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), w: Math.round(r.width) }); })()"));
  // 松手后每帧记录飞出去那张牌的中心位置
  await b.js(`(() => { const g = []; window.__track = g; let l = performance.now(); const f = (t) => { const e = document.querySelector('#vfx .fx-card'); const r = e && e.getBoundingClientRect(); g.push([Math.round((t - l) * 10) / 10, r ? Math.round(r.left + r.width / 2) : null, r ? Math.round(r.top + r.height / 2) : null, r ? Math.round(r.width) : null]); l = t; if (g.length < 90) requestAnimationFrame(f); }; requestAnimationFrame(f); })(); 1`);
  await b.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: c.x + 48, y: c.y - 264, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(1800);
  const tr = JSON.parse(await b.js('JSON.stringify(window.__track)'));
  const gaps = tr.slice(1).map((r) => r[0]);
  console.log('松手时牌的中心', rel);
  console.log('之后前 8 帧飞牌的中心和宽度', JSON.stringify(tr.slice(0, 8).map((r) => r.slice(1))));
  console.log('帧间隔：最长', Math.max(...gaps), '超过20ms', gaps.filter((g) => g > 20).length, '/', gaps.length);
} finally { await b.close(); }
