// 三个游戏各走一遍：入口 → 开一桌 → 加机器人 → 开局，截图并报告页面报错。用法: node tools/smoke.mjs <输出目录> [首页地址] [宽] [高] [游戏,逗号分隔]
import { launch, sleep } from './cdp.mjs';
const out = process.argv[2], HOME = process.argv[3] || 'http://localhost:8781/', W = +process.argv[4] || 1280, H = +process.argv[5] || 800;
const GAMES = process.argv[6] ? process.argv[6].split(',') : ['yaoshan', 'holdem', 'tavern'];
const tag = W === 1280 ? '' : `-${W}`;
for (const g of GAMES) {
  const b = await launch({ width: W, height: H, scale: W < 700 ? 2 : 1 });
  const errs = [];
  try {
    await b.send('Runtime.enable');
    const ws = (await b.js('1'), null); void ws;
    await b.goto(`${HOME}games/${g}/`, 3500);
    await b.js("Object.keys(localStorage).filter(k => /rules-seen/.test(k)).length; document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
    const entry = await b.js("JSON.stringify({ gate: !!document.querySelector('.gate'), title: document.querySelector('.g-title')?.textContent, go: !!document.querySelector('.g-go') })");
    await b.shot(`${out}/smoke-${g}${tag}-entry.jpg`);
    await b.js("(() => { const n = document.querySelector('.g-name'); if (n) { n.value = '阿岚'; n.dispatchEvent(new Event('input')); } document.querySelector('.g-go')?.click(); })(); 1"); await sleep(4500);
    // 德州的大厅：点空画框，菜单里选“请机器人入座”
    for (let k = 0; k < 2; k++) {
      if (!await b.js("!!document.querySelector('.h-face[data-empty]')")) break;
      await b.js("document.querySelector('.h-face[data-empty]').click()"); await sleep(400);
      await b.js("(() => { const x = [...document.querySelectorAll('[data-k]')].find(e => e.dataset.k === 'bot'); x && x.click(); })()"); await sleep(900);
    }
    const bots = await b.js("(() => { let n = 0; for (let k = 0; k < 2; k++) { const x = document.querySelector('.addbot, [data-act=bot], button.bot') || [...document.querySelectorAll('button')].find(e => /机器人/.test(e.textContent)); if (x) { x.click(); n++; } } return n; })()");
    await sleep(1500);
    await b.js("(() => { const x = [...document.querySelectorAll('button')].find(e => /机器人/.test(e.textContent)); if (x) x.click(); })()"); await sleep(1200);
    await b.shot(`${out}/smoke-${g}${tag}-lobby.jpg`);
    const started = await b.js("(() => { const x = document.querySelector('#go:not([disabled])') || [...document.querySelectorAll('button:not([disabled])')].find(e => /^(开始|开局|开始对局|发牌)/.test(e.textContent.trim())); if (x) { x.click(); return x.textContent.trim().slice(0, 12); } return null; })()");
    await sleep(6000);
    await b.js("document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
    await b.shot(`${out}/smoke-${g}${tag}-play.jpg`);
    await sleep(9000); await b.js("document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1"); await b.shot(`${out}/smoke-${g}${tag}-play2.jpg`);
    const state = await b.js("JSON.stringify({ url: location.search, room: document.querySelector('#roomTag, .tb-room, .h-code')?.textContent, players: document.querySelectorAll('.seat, .h-seat:not(.empty), .p-seat').length, status: document.querySelector('.status')?.textContent?.slice(0, 40) || '' })");
    console.log(g, entry, 'bots', bots, 'start', started, state);
  } catch (e) { console.log(g, 'ERROR', e.message.slice(0, 160)); }
  finally { await b.close(); }
}
