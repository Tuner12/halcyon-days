// 德国心脏病走一整局并截图：入口 → 大厅（加机器人）→ 翻牌 → 拍对 → 拍错 → 出局 → 终局，同时收集页面报错。
// 用法: node tools/shot-bazaar.mjs <输出目录> [首页地址] [宽] [高] [机器人数]
import { launch, sleep } from './cdp.mjs';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] || 'shots', HOME = process.argv[3] || 'http://localhost:8781/', W = +process.argv[4] || 1280, H = +process.argv[5] || 800, BOTS = +process.argv[6] || 3;
mkdirSync(out, { recursive: true });
const tag = W === 1280 ? '' : `-${W}`;
const b = await launch({ width: W, height: H, scale: W < 700 ? 2 : 1 });
const errs = [];
const shot = (n) => b.shot(`${out}/bazaar${tag}-${n}.jpg`);
try {
  await b.send('Runtime.enable');
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: "try{localStorage.setItem('bazaar-rules-seen','1')}catch{};window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message||e.target?.src||e.target?.href)),true);addEventListener('unhandledrejection',e=>__errs.push(String(e.reason)));const ce=console.error;console.error=(...a)=>{__errs.push(a.map(String).join(' '));ce(...a)}" });
  await b.goto(`${HOME}games/bazaar/?debug=1`, 3500);
  await b.js("localStorage.setItem('bazaar-rules-seen','1'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
  await shot('1-entry');
  await b.js("(() => { const n = document.querySelector('.g-name'); n.value = '阿岚'; n.dispatchEvent(new Event('input')); document.querySelector('.g-go').click(); })(); 1");
  await sleep(2500);
  for (let k = 0; k < BOTS; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(500); }
  await sleep(800);
  await shot('2-lobby');
  await b.js("document.querySelector('#go').click(); 1");
  await sleep(2600);
  await shot('3-deal');
  const got = { flip: 0, good: 0, bad: 0, out: 0 };
  let myGood = false, myBad = false, t0 = Date.now(), lastK = 0;
  while (Date.now() - t0 < 480000) {
    const s = await b.js(`(() => { const v = __bz.view(); if (!v) return null; const t = {}; v.players.forEach(p => { if (p.top) t[p.top.g] = (t[p.top.g] || 0) + p.top.n; });
      return JSON.stringify({ phase: v.phase, turn: v.turn, me: v.me, alive: v.players[v.me].alive, ev: v.ev, five: Object.values(t).includes(5), busy: __bz.busy(), ringing: v.ringing.length }); })()`);
    if (!s) { await sleep(200); continue; }
    const v = JSON.parse(s);
    if (v.phase === 'over') break;
    if (v.ev && v.ev.k !== lastK) {
      lastK = v.ev.k;
      if (v.ev.type === 'flip' && got.flip < 1 && v.ev.by !== v.me) { await sleep(330); await shot('4-flip'); got.flip++; }
      if (v.ev.type === 'ring' && v.ev.win >= 0 && got.good < 1) { await sleep(700); await shot('5-good'); got.good++; }
      if (v.ev.type === 'ring' && v.ev.bad.length && got.bad < 1) { await sleep(500); await shot('6-bad'); got.bad++; }
      if (((v.ev.out || []).length) && got.out < 1) { await sleep(900); await shot('7-out'); got.out++; }
    }
    // 自己：轮到就翻；看见 5 个敲一次，没有 5 也故意敲错一次
    if (v.alive && v.phase === 'play') {
      if (v.turn === v.me && v.busy <= 0 && !v.ringing) await b.js('__bz.flip(); 1');
      if (v.five && !myGood && v.busy <= 0) { await sleep(250); await b.js('__bz.press(); 1'); myGood = true; }
      else if (!v.five && !myBad && got.flip && Date.now() - t0 > 15000 && v.busy <= 0) { await b.js('__bz.press(); 1'); myBad = true; }
    }
    await sleep(120);
  }
  await sleep(3500);
  await shot('8-over');
  const fin = await b.js("JSON.stringify({ phase: __bz.view()?.phase, winner: __bz.view()?.winner, flips: __bz.view()?.flips, fonts: [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 12).map(e => e.textContent.trim().slice(0, 10)).slice(0, 8) })");
  console.log(W, H, JSON.stringify(got), fin, 'myGood', myGood, 'myBad', myBad);
} catch (e) { console.log('ERROR', e.message.slice(0, 300)); }
finally { try { errs.push(...JSON.parse(await b.js('JSON.stringify(window.__errs||[])'))); } catch {} console.log('页面报错', errs.length, errs.slice(0, 6)); await b.close(); }
