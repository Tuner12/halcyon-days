// 开一桌带机器人的盲咒，直接播一次“施放失败”的演出并连拍。用法: node tools/shot-fail.mjs <输出目录> [宽] [高]
import { launch, sleep } from './cdp.mjs';
const out = process.argv[2], W = +process.argv[3] || 1280, H = +process.argv[4] || 800;
const b = await launch({ width: W, height: H });
const clickText = (t) => b.js(`(() => { const x = [...document.querySelectorAll('button')].find(e => e.textContent.includes(${JSON.stringify(t)})); if (x) x.click(); return !!x; })()`);
try {
  await b.goto('http://localhost:8781/games/yaoshan/?as=' + encodeURIComponent('测试'), 2500);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); document.querySelector('dialog[open]')?.close()");
  await clickText('开一桌'); await sleep(3000);
  await clickText('机器人'); await sleep(700); await clickText('机器人'); await sleep(700);
  await b.js("document.querySelector('#go').click()"); await sleep(2500);
  await b.js("[...document.querySelectorAll('button')].find(e => /先知|贪婪|坚韧|护符|幸运|猎手/.test(e.textContent))?.click()"); await sleep(4500);
  // 用页面上真实的座位和舞台，喂一个“失败”的事件给演出函数
  const ok = await b.js(`(async () => {
    const src = [...document.scripts].find(s => s.src.includes('app.js')).src.replace('app.js', 'vfx.js');
    const vfx = await import(src);
    const seats = [...document.querySelectorAll('.plate')];
    const me = seats.length - 1;
    const card = document.querySelectorAll('.slot .card')[2];
    window.__play = () => vfx.playCast({
      ev: { k: 1, by: me, n: 3, ok: false, dice: 0, d: seats.map((_, i) => (i === me ? -1 : 0)) },
      spell: { color: '#c44a6a', kind: 'heal' }, N: seats.length, me,
      cardHtml: '<div class="card big" style="--c:#c44a6a">' + card.innerHTML + '</div>',
      seatEl: (i) => seats[i], stageEl: document.querySelector('.stage'), sceneEl: document.querySelector('.scene'), secretEl: null,
      onImpact: () => {},
    });
    return seats.length;
  })()`);
  console.log('seats', ok);
  await b.js('window.__play(), 1');
  const t0 = Date.now();
  while (Date.now() - t0 < 2500) await b.shot(`${out}/f-${String(Date.now() - t0).padStart(4, '0')}.jpg`);
} finally { await b.close(); }
