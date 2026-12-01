// 截开门过程中的几帧。用法: node tools/shot-door.mjs <输出目录> [游戏目录=yaoshan] [宽] [高]
import { launch, sleep } from './cdp.mjs';
const out = process.argv[2], game = process.argv[3] || 'yaoshan', W = +process.argv[4] || 1280, H = +process.argv[5] || 800;
const b = await launch({ width: W, height: H });
try {
  for (const at of [0, 200, 420, 640, 860, 1100]) {
    await b.goto('http://localhost:8781/', 1200);
    await b.send('Page.navigate', { url: `http://localhost:8781/games/${game}/` });
    // 等门开始开，再等到指定时刻，把所有动画停住截图
    for (let i = 0; i < 80; i++) { await sleep(40); if (await b.js("document.documentElement.classList.contains('door-opening') || (document.readyState==='complete' && !document.querySelector('.door') && performance.now() > 2500)").catch(() => false)) break; }
    if (!at) { await b.goto('http://localhost:8781/', 600); await b.send('Page.navigate', { url: `http://localhost:8781/games/${game}/` }); await sleep(330); }
    else await b.js(`new Promise(r => setTimeout(r, ${at})).then(() => { document.getAnimations().forEach(a => a.pause()); return 1; })`);
    console.log(await b.shot(`${out}/door-${game}-${W}-${at}.jpg`));
  }
} finally { await b.close(); }
