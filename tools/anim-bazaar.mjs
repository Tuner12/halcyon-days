// 德国心脏病的交互动效逐帧截图：把动画停住、拨到指定时刻再截，看起止态和中间帧。
// 拍：悬停/按下态的计算样式、翻牌（自己点牌叠）、拍铃（pointerdown 那一刻起）、弹窗开合、按钮按下、减弱动效下的翻牌和弹窗。
// 用法: node tools/anim-bazaar.mjs <输出目录> [首页地址] [宽] [高] [前缀]
import { launch, sleep } from './cdp.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.argv[2] || 'shots', HOME = process.argv[3] || 'http://localhost:8781/', W = +process.argv[4] || 1280, H = +process.argv[5] || 800, PRE = process.argv[6] || 'a';
mkdirSync(out, { recursive: true });
const tag = `${PRE}-${W}`;
const mobile = W < 700;
const b = await launch({ width: W, height: H, scale: mobile ? 2 : 1 });
const report = {};
const until = async (test, n = 150) => { for (let k = 0; k < n; k++) { if (await b.js(test).catch(() => false)) return true; await sleep(100); } return false; };
const init = "try{localStorage.setItem('bazaar-rules-seen','1')}catch{};window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message||e.target?.src||e.target?.href)),true);addEventListener('unhandledrejection',e=>__errs.push(String(e.reason)))";
const rect = (sel) => b.js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, l: r.left, t: r.top }; })()`);
async function clipShot(name, c) {
  const p = { format: 'jpeg', quality: 85 };
  if (c) p.clip = { x: Math.max(0, c.x), y: Math.max(0, c.y), width: c.w, height: c.h, scale: 1 };
  const r = await b.send('Page.captureScreenshot', p);
  writeFileSync(`${out}/${tag}-${name}.jpg`, Buffer.from(r.data, 'base64'));
}
// 所有动画停住，拨到 t 毫秒（相对各自开始），截图
const seek = (t, sel = '') => b.js(`(() => { const as = ${sel ? `[...document.querySelectorAll(${JSON.stringify(sel)})].flatMap(e => e.getAnimations({ subtree: true }))` : 'document.getAnimations()'}; as.forEach(a => { a.pause(); const d = a.effect?.getTiming?.().delay || 0; a.currentTime = d + ${t}; }); return as.length; })()`);
const playAll = () => b.js('document.getAnimations().forEach(a => { try { a.play(); } catch {} }); 1');
const touch = async (type, x, y) => b.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
const mouse = async (type, x, y) => b.send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1, buttons: type === 'mousePressed' ? 1 : 0 });
const down = (x, y) => (mobile ? touch('touchStart', x, y) : mouse('mousePressed', x, y));
const up = (x, y) => (mobile ? touch('touchEnd', x, y) : mouse('mouseReleased', x, y));
const styleOf = (sel, props, pseudo = '') => b.js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const s = getComputedStyle(e${pseudo ? `, ${JSON.stringify(pseudo)}` : ''}); return Object.fromEntries(${JSON.stringify(props)}.map(p => [p, s[p] || s.getPropertyValue(p)])); })()`);

try {
  await b.send('Runtime.enable');
  if (mobile) await b.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: init });
  await b.goto(`${HOME}games/bazaar/?debug=1`, 3000);
  await until("!!document.querySelector('.g-go')");
  // ---- 弹窗开合：设置 ----
  await b.js("document.querySelector('#setd').showModal(); 1");
  for (const t of [0, 60, 120, 250]) { await seek(t); await clipShot(`dlg-open-${t}`); }
  await playAll(); await sleep(400);
  report.dlgOpen = await styleOf('#setd', ['opacity', 'transform']);
  await b.js("document.querySelector('#setd').close(); 1");
  for (const t of [0, 60, 120]) { await seek(t); await clipShot(`dlg-close-${t}`); }
  await playAll(); await sleep(400);
  await b.js("(() => { const n = document.querySelector('.g-name'); n.value = '阿岚'; n.dispatchEvent(new Event('input')); document.querySelector('.g-go').click(); })(); 1");
  await until("!!document.querySelector('.addbot')", 200);
  for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(350); }
  // 有人坐下：拍落座的几帧
  await b.js("document.querySelector('.addbot')?.click(); 1");
  for (const t of [0, 90, 280]) { await seek(t, '.stall.lob.new'); await clipShot(`seat-${t}`); }
  await playAll(); await sleep(400);
  // ---- 大厅：悬停、按下 ----
  const hov = {};
  for (const sel of ['#go', '#cp', '.crate.addbot', '.stall.lob .act.kick', '.por.mine', '#btnSet']) {
    const r = await rect(sel); if (!r) continue;
    await mouse('mouseMoved', r.x, r.y); await sleep(260);
    hov[sel] = await styleOf(sel, ['backgroundColor', 'backgroundImage', 'transform', 'filter', 'touchAction']);
  }
  report.lobbyHover = hov;
  await mouse('mouseMoved', 5, H - 5);
  // 加机器人按下的那一帧
  const go = await rect('#go');
  await clipShot('lobby', null);
  // ---- 开局 ----
  await b.js("document.querySelector('#go').click(); 1");
  await until("__bz.view()?.phase === 'play'", 100);
  await sleep(2000);
  report.body = await styleOf('body', ['touchAction', 'webkitTapHighlightColor', 'userSelect', 'webkitTouchCallout']);
  report.bell = await styleOf('#bell', ['touchAction', 'width', 'height']);
  report.bellRect = await rect('#bell');
  // 钟外一圈能不能拍到
  report.bellHit = await b.js(`(() => { const r = document.querySelector('#bell .bwrap').getBoundingClientRect(); const pts = [[r.left - 12, r.top + r.height / 2], [r.right + 12, r.top + r.height / 2], [r.left + r.width / 2, r.top - 16], [r.left + r.width / 2, r.bottom + 6]]; return pts.map(([x, y]) => !!document.elementFromPoint(x, y)?.closest('#bell')); })()`);
  // 悬停钟和牌叠
  const bell = await rect('#bell');
  await mouse('mouseMoved', bell.x, bell.y); await sleep(260);
  report.bellHover = await styleOf('#bell', ['backgroundColor', 'transform', 'boxShadow']);
  await mouse('mouseMoved', 5, H - 5); await sleep(100);
  // ---- 翻牌：轮到自己时按牌叠 ----
  const okTurn = await until("__bz.view()?.phase === 'play' && __bz.view().turn === __bz.view().me && __bz.busy() <= 0 && !__bz.view().ringing.length", 400);
  if (okTurn) {
    const st = await rect('.stall.me .stack');
    await mouse('mouseMoved', st.x, st.y); await sleep(300);
    report.stackHover = await styleOf('.stall.me .stack', ['backgroundColor', 'transform']);
    report.stackTopHover = await styleOf('.stall.me .stack i:last-of-type', ['transform']);
    const area = { x: st.x - (mobile ? 150 : 230), y: st.y - (mobile ? 160 : 200), w: mobile ? 300 : 420, h: mobile ? 260 : 320 };
    await clipShot('flip-hover', area);
    // 加入方隔着网时，按下到桌面回来之间的那一下“拿起”
    await b.js("document.querySelector('.stall.me .stack').classList.add('sent'); 1"); await sleep(200);
    await clipShot('flip-sent', area);
    await b.js("document.querySelector('.stall.me .stack').classList.remove('sent'); 1"); await sleep(200);
    await down(st.x, st.y);
    const got = await b.js("!!document.querySelector('.stall.me .card.top.flipin')");
    report.flipOnPointerdown = got;
    await up(st.x, st.y);
    report.flipStarted = got;
    if (got) for (const t of [0, 50, 100, 150, 200, 250, 300]) { await seek(t, '.stall.me'); await clipShot(`flip-${t}`, area); }
    await playAll();
  }
  await sleep(700);
  // ---- 拍铃：按下的那一刻 ----
  await until("__bz.busy() <= 0", 50);
  const area = { x: bell.x - bell.w, y: bell.y - bell.h, w: bell.w * 2, h: bell.h * 2 };
  report.bellBefore = await b.js("JSON.stringify({ ver: __bz.view().ver })");
  await down(bell.x, bell.y);
  for (const t of [0, 40, 80, 130, 200, 280]) { await seek(t, '.hub'); await clipShot(`bell-${t}`, area); }
  report.bellAnims = await b.js("document.querySelector('.bimg').getAnimations().length + document.querySelector('.bwrap').getAnimations().length");
  await up(bell.x, bell.y);
  await playAll();
  await sleep(1500);
  // ---- 顶栏按钮按下 ----
  const set = await rect('#btnSet');
  await mouse('mouseMoved', set.x, set.y); await down(set.x, set.y); await sleep(80);
  report.ibDown = await styleOf('#btnSet', ['transform']);
  await clipShot('ib-down', { x: set.x - 60, y: 0, w: 120, h: 60 });
  await up(set.x, set.y); await sleep(500);
  // 设置里的按钮按下
  const cl = await rect('#setd form .btn:not(.plank)');
  if (cl) {
    await mouse('mouseMoved', cl.x, cl.y); await sleep(200);
    report.btnHover = await styleOf('#setd form .btn:not(.plank)', ['transform', 'filter']);
    await down(cl.x, cl.y); await sleep(80);
    report.btnDown = await styleOf('#setd form .btn:not(.plank)', ['transform', 'filter', 'boxShadow']);
    await clipShot('btn-down', { x: cl.x - 140, y: cl.y - 40, w: 280, h: 80 });
    await up(cl.x, cl.y);
    for (const t of [0, 80, 150]) { await seek(t); await clipShot(`dlg-close2-${t}`); }
    await playAll();
  }
  await sleep(600);
  // ---- 记录面板 ----
  await b.js("document.querySelector('#btnLog').click(); 1");
  for (const t of [0, 100, 250]) { await seek(t); await clipShot(`log-${t}`); }
  await playAll(); await sleep(300);
  await b.js("document.querySelector('#logd').close(); 1"); await sleep(400);
  // ---- 减弱动效：翻牌和弹窗 ----
  await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await b.js("document.querySelector('#rules').showModal(); 1");
  report.reducedDlg = await b.js("document.getAnimations().map(a => (a.transitionProperty || a.animationName || 'waapi')).join(',')");
  for (const t of [0, 80]) { await seek(t); await clipShot(`rm-dlg-${t}`); }
  await playAll(); await sleep(300);
  await b.js("document.querySelector('#rules').close(); 1"); await sleep(300);
  await b.send('Emulation.setEmulatedMedia', { features: [] });
} catch (e) { console.log('ERROR', e.message.slice(0, 300)); }
finally {
  let errs = []; try { errs = JSON.parse(await b.js('JSON.stringify(window.__errs||[])')); } catch {}
  console.log(JSON.stringify(report, null, 1));
  console.log('页面报错', errs.length, errs.slice(0, 6));
  await b.close();
}
