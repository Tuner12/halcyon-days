// 开一桌带机器人的盲咒，等到自己回合，选一张牌，截“选牌前/选牌后”。用法: node tools/shot-turn.mjs <输出目录> [宽] [高]
import { launch, sleep } from './cdp.mjs';
const out = process.argv[2], W = +process.argv[3] || 1280, H = +process.argv[4] || 800;
const b = await launch({ width: W, height: H });
const clickText = (t) => b.js(`(() => { const x = [...document.querySelectorAll('button')].find(e => e.textContent.includes(${JSON.stringify(t)})); if (x) x.click(); return !!x; })()`);
try {
  await b.goto('http://localhost:8781/games/yaoshan/?as=' + encodeURIComponent('阿岚'), 2500);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); document.querySelector('dialog[open]')?.close(); document.querySelector('.g-go').click()"); await sleep(3200);
  await clickText('机器人'); await sleep(700); await clickText('机器人'); await sleep(700);
  await b.js("(() => { const a = document.querySelector('#adv'); if (a && a.checked) a.click(); })()"); await sleep(400);
  await b.js("document.querySelector('#go').click()"); await sleep(3000);
  for (let i = 0; i < 80; i++) { if (await b.js("document.querySelectorAll('.slot.playable').length > 0 && !document.querySelector('#vfx .fx-card')")) break; await sleep(500); }
  await sleep(600);
  await b.shot(`${out}/turn-a-${W}.jpg`);
  const pt = await b.js("(() => { const c = document.querySelectorAll('.slot.playable .card'); const r = c[Math.min(3, c.length - 1)].getBoundingClientRect(); return { x: r.left + r.width * .3, y: r.top + r.height * .2 }; })()");
  await b.click(pt.x, pt.y); await sleep(500);
  console.log(await b.js("JSON.stringify({ cast: !!document.querySelector('#castT'), dropzone: !!document.querySelector('.dropzone') })"));
  await b.shot(`${out}/turn-b-${W}.jpg`);
  await b.js("document.querySelector('#castT')?.click()"); await sleep(2600);
  console.log(await b.js("JSON.stringify({ log: document.querySelector('.logside li, #logd li')?.textContent.slice(0, 40) })"));
} finally { await b.close(); }
