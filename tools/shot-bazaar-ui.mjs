// 德国心脏病的界面状态截图：规则、设置、形象、记录、道具菜单、轮到自己发呆时的倒数、加入方等房主、掉线提示、进不去。
// 用法: node tools/shot-bazaar-ui.mjs <输出目录> [首页地址] [宽] [高]
import { launch, sleep } from './cdp.mjs';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] || 'shots', HOME = process.argv[3] || 'http://localhost:8781/', W = +process.argv[4] || 1280, H = +process.argv[5] || 800;
mkdirSync(out, { recursive: true });
const tag = W === 1280 ? '' : `-${W}`;
const b = await launch({ width: W, height: H, scale: W < 700 ? 2 : 1 });
const shot = (n) => b.shot(`${out}/ui${tag}-${n}.jpg`);
const until = async (test, n = 150) => { for (let k = 0; k < n; k++) { if (await b.js(test).catch(() => false)) return true; await sleep(200); } return false; };
const init = "try{localStorage.setItem('bazaar-rules-seen','1')}catch{};window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message||e.target?.src||e.target?.href)),true);addEventListener('unhandledrejection',e=>__errs.push(String(e.reason)))";
try {
  await b.send('Runtime.enable');
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: init });
  // 加入方：房间里没有房主
  await b.goto(`${HOME}games/bazaar/?room=BZZZZ&as=路人&debug=1`, 3500);
  await sleep(1500);
  await shot('0-guest-wait');
  await b.goto(`${HOME}games/bazaar/?debug=1`, 3500);
  await until("!!document.querySelector('.g-go')");
  await b.js("document.querySelector('#rules').showModal(); 1"); await sleep(500); await shot('1-rules');
  await b.js("document.querySelector('#rules').close(); document.querySelector('#btnSet').click(); 1"); await sleep(500); await shot('2-settings');
  await b.js("document.querySelector('#setd').close(); 1"); await sleep(300);
  await b.js("(() => { const n = document.querySelector('.g-name'); n.value = '阿岚'; n.dispatchEvent(new Event('input')); document.querySelector('.g-go').click(); })(); 1");
  await until("!!document.querySelector('.addbot')");
  for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(400); }
  await b.js("document.querySelector('.por.mine')?.click(); 1"); await sleep(600); await shot('3-avatar');
  await b.js("document.querySelector('#avd').close(); 1"); await sleep(300);
  await b.js("document.querySelector('#go').click(); 1");
  // 等轮到自己，然后不翻，看倒数
  await until("__bz.view()?.phase === 'play' && __bz.view().turn === __bz.view().me && __bz.busy() <= 0", 400);
  await sleep(5200); await shot('4-idle');
  await sleep(2300); await shot('5-idle-late');
  await b.js("document.querySelector('.stall:not(.me) .por')?.click(); 1"); await sleep(500); await shot('6-props');
  await b.js("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); document.querySelector('.pm')?.remove(); 1");
  await sleep(6000);
  await b.js("document.querySelector('#btnLog').click(); 1"); await sleep(500); await shot('7-log');
  await b.js("document.querySelector('#logd').close(); 1");
  await b.js("__bz.status('网络断开，正在重连…'); 1"); await sleep(800); await shot('8-status');
  await b.js("__bz.status('连不上', true); 1"); await sleep(800); await shot('8-status-fail');
  await b.js("__bz.status(''); 1");
  // 进不去
  await b.goto(`${HOME}games/bazaar/?room=BZZZZ&as=路人&debug=1`, 2500);
  await b.js("__bz.fatal?.('这一局已经开始了'); 1"); await sleep(600); await shot('9-fatal');
} catch (e) { console.log('ERROR', e.message.slice(0, 300)); }
finally { let errs = []; try { errs = JSON.parse(await b.js('JSON.stringify(window.__errs||[])')); } catch {} console.log('页面报错', errs.length, errs.slice(0, 6)); await b.close(); }
