// 德国心脏病联机实测：两个浏览器两个身份（?as=），经公共 MQTT 中继对打。
// 房主开房加一个机器人，加入方进来，开局后两边都自动翻牌、看见 5 个就敲。检查：加入方收得到桌面、
// 两边看到的桌面版本一致、加入方的钟声被房主收下并判出结果、整局能打完。
// 用法: node tools/duo-bazaar.mjs [首页地址] [截图目录]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', out = process.argv[3] || '';
const A = await launch({ width: 1280, height: 800 }), B = await launch({ width: 390, height: 844, scale: 2 });
const errs = [];
// 线上网慢：等某个元素出现再动手，最多 40 秒
const until = async (b, test) => { for (let k = 0; k < 200; k++) { if (await b.js(test).catch(() => false)) return true; await sleep(200); } return false; };
const init = "try{localStorage.setItem('bazaar-rules-seen','1')}catch{};window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message||e.target?.src||e.target?.href)),true);addEventListener('unhandledrejection',e=>__errs.push(String(e.reason)))";
const auto = `(() => { const v = __bz.view(); if (!v || v.phase !== 'play' || !v.players[v.me].alive) return v ? v.phase : null;
  const t = {}; v.players.forEach(p => { if (p.top) t[p.top.g] = (t[p.top.g] || 0) + p.top.n; });
  if (v.turn === v.me && __bz.busy() <= 0 && !v.ringing.length) __bz.flip();
  if (Object.values(t).includes(5) && Math.random() < .5) __bz.press();
  return v.phase; })()`;
try {
  for (const b of [A, B]) { await b.send('Runtime.enable'); await b.send('Page.addScriptToEvaluateOnNewDocument', { source: init }); }
  await A.goto(`${HOME}games/bazaar/?as=甲&debug=1`, 1500);
  await until(A, "!!document.querySelector('.g-go') && !!window.__bz");
  await A.js("localStorage.setItem('bazaar-rules-seen','1'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.querySelector('.g-go').click(); 1");
  await until(A, "!!document.querySelector('.addbot')");
  const room = await A.js('__bz.view()?.room');
  await A.js("document.querySelector('.addbot')?.click(); 1");
  console.log('房间', room);
  await B.goto(`${HOME}games/bazaar/?room=${room}&as=乙&debug=1`, 1500);
  await until(B, '!!window.__bz');
  await B.js("localStorage.setItem('bazaar-rules-seen','1'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
  let joined = false;
  for (let k = 0; k < 120 && !joined; k++) { await sleep(500); joined = await A.js('(__bz.view()?.players.length || 0) >= 3'); }
  console.log('加入方进房', joined, await B.js('JSON.stringify(__bz.view()?.players.map(p => p.name))'));
  if (out) { await sleep(800); await B.shot(`${out}/duo-guest-lobby.jpg`); }
  await A.js("document.querySelector('#go').click(); 1");
  const t0 = Date.now(); let guestRings = 0, lastK = 0, sameVer = 0, checks = 0, shotted = false;
  while (Date.now() - t0 < 240000) {
    const pa = await A.js(auto), pb = await B.js(auto);
    const ev = await A.js('JSON.stringify(__bz.view()?.ev || null)');
    const e = JSON.parse(ev);
    if (e && e.k !== lastK) {
      lastK = e.k;
      if (e.type === 'ring') { const me = await A.js("__bz.state().players.findIndex(p => p.id === 'dbg_乙')"); if (me >= 0 && (e.win === me || e.bad.some((x) => x.i === me))) guestRings++; }
      if (e.type === 'ring' && out && !shotted && e.win >= 0) { await sleep(500); await B.shot(`${out}/duo-guest-ring.jpg`); shotted = true; }
    }
    if (Math.random() < .2) { checks++; await sleep(1200); const va = await A.js('__bz.view()?.ver'), vb = await B.js('__bz.view()?.ver'); if (va === vb) sameVer++; }
    if (pa === 'over' && pb === 'over') break;
    await sleep(150);
  }
  const fa = await A.js('JSON.stringify({ phase: __bz.view().phase, winner: __bz.view().winner, flips: __bz.view().flips })');
  const fb = await B.js('JSON.stringify({ phase: __bz.view()?.phase, winner: __bz.view()?.winner })');
  console.log('判钟窗口 ms', await A.js("__bz.rings?.().map(r => r.wait).join(',')"), '加入方往返', Math.round(await B.js('__bz.rtt?.() || 0')));
  console.log('房主', fa, '加入方', fb, '加入方钟声被判', guestRings, '桌面版本一致', `${sameVer}/${checks}`);
  if (out) await B.shot(`${out}/duo-guest-end.jpg`);
} catch (e) { console.log('ERROR', e.message.slice(0, 300)); }
finally {
  for (const b of [A, B]) { try { errs.push(...JSON.parse(await b.js('JSON.stringify(window.__errs||[])'))); } catch {} await b.close(); }
  console.log('页面报错', errs.length, errs.slice(0, 6));
}
