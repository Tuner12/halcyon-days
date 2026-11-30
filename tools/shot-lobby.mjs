// 开一桌、加两个机器人，截大厅；再开局截牌桌。用法: node tools/shot-lobby.mjs <输出目录> [宽] [高]
import { launch, sleep } from './cdp.mjs';
const out = process.argv[2], W = +process.argv[3] || 1280, H = +process.argv[4] || 800;
const b = await launch({ width: W, height: H });
const clickText = (t) => b.js(`(() => { const x = [...document.querySelectorAll('button')].find(e => e.textContent.includes(${JSON.stringify(t)})); if (x) x.click(); return !!x; })()`);
try {
  await b.goto('http://localhost:8781/games/yaoshan/?as=' + encodeURIComponent('阿岚'), 2500);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); document.querySelector('dialog[open]')?.close()");
  await b.js("document.querySelector('.g-go').click()"); await sleep(3200);
  const bots = +process.argv[5] || 2;
  for (let k = 0; k < bots; k++) { await clickText('机器人'); await sleep(700); }
  console.log(await b.shot(`${out}/lobby-${W}.jpg`));
  await b.js("(() => { const a = document.querySelector('#adv'); if (a && a.checked) a.click(); })()"); await sleep(500);
  await b.js("document.querySelector('#go').click()"); await sleep(4500);
  console.log(await b.shot(`${out}/table-${W}.jpg`));
} finally { await b.close(); }
