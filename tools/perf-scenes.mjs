// 盲咒页内的场景切换：入口 → 大厅 → 选天赋 → 牌桌，量“点下去到新画面出现”的时间和过渡期间的帧间隔。
// 用法: node tools/perf-scenes.mjs [首页地址] [CPU 降速倍数=4]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', CPU = +process.argv[3] || 4;
const b = await launch({ scale: 2 });
const REC = `(() => { const g = []; let l = performance.now(), on = true; const f = (t) => { g.push(Math.round((t - l) * 10) / 10); l = t; if (on) requestAnimationFrame(f); }; requestAnimationFrame(f); window.__stop = () => { on = false; return g; }; })()`;
const stats = (g) => { g = g.slice(1); return { 帧数: g.length, 平均: Math.round(g.reduce((a, x) => a + x, 0) / Math.max(1, g.length) * 10) / 10, 最长: Math.max(0, ...g), 超过20ms: g.filter((x) => x > 20).length }; };
async function measure(label, action, ready, ms = 900) {
  await b.js(REC);
  const t0 = Date.now();
  await b.js(action);
  let shown = null;
  for (let i = 0; i < 200; i++) { if (await b.js(ready).catch(() => false)) { shown = Date.now() - t0; break; } await sleep(25); }
  await sleep(ms);
  const g = await b.js('window.__stop()');
  console.log(label.padEnd(10), '新画面出现', String(shown).padStart(5) + 'ms', JSON.stringify(stats(g)));
}
try {
  await b.goto(HOME + 'games/yaoshan/?as=' + encodeURIComponent('阿岚'), 3500);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
  await b.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await measure('入口→大厅', "document.querySelector('.g-go').click()", "!!document.querySelector('.h-seat.mine')");
  await b.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click()"); await sleep(700); }
  await b.js("(() => { const a = document.querySelector('#adv'); if (a && !a.checked) a.click(); })()"); await sleep(600);
  await b.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await measure('大厅→选天赋', "document.querySelector('#go').click()", "!document.querySelector('.h-seat') && !!document.querySelector('#app button')");
  await b.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await b.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await measure('选天赋→牌桌', "[...document.querySelectorAll('button')].find(e => /先知|贪婪|坚韧|护符|幸运|猎手/.test(e.textContent))?.click()", "!!document.querySelector('.slot')", 1500);
  await b.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await b.js("document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
} finally { await b.close(); }
