// 两个假名字在同一个浏览器里：见面、同桌、断线重进、房主刷新、房主离开、一起换一家。
import { launch, sleep } from './cdp.mjs';
const OUT = process.env.OUT || '/tmp', code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJK'[Math.floor(Math.random() * 10)]).join(''), base = (process.env.SITE || 'http://localhost:8781/'), t0 = Date.now(); let bad = 0;
const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? '✓' : '✗', ((Date.now() - t0) / 1000).toFixed(0) + 's', n, x); };
const A = await launch({ width: 900, height: 600 }), B = await A.tab(390, 844);
const until = async (p, expr, ms = 12000) => { const e = Date.now() + ms; let v; while (Date.now() < e) { try { v = await p.js(expr); if (v) return v; } catch {} await sleep(150); } return v; };
const V = '__hd.current?.table?.view', names = `(${V}?.players||[]).map(p=>p.name+(p.bot?'*':'')).join(' ')`;
const auto = `(()=>{if(window.__auto)return 1;window.__auto=setInterval(()=>{const b=[...document.querySelectorAll('.acts .btn.in')],f=(t)=>b.find(x=>x.textContent===t);if(f('扣下去'))return f('扣下去').click();if(f('不信')&&(b.length===1||Math.random()<.3))return f('不信').click();if(f('出牌')){dispatchEvent(new KeyboardEvent('keydown',{key:'1'}));setTimeout(()=>{const p=f('出牌');if(p&&!p.disabled)p.click()},60)}},500);return 1})()`;
try {
  await Promise.all([A.goto(`${base}?night=0&as=阿青&town=${code}`, 100), B.goto(`${base}?night=0&as=小满&town=${code}`, 100)]);
  ok('岛上互相看见', await until(A, '!__hd.busy&&__hd.T.peers.size===1', 15000) && await until(B, '!__hd.busy&&__hd.T.peers.size===1')); await A.shot(OUT + '/duo-isle.jpg');
  await A.js(`__hd.walkIn('tavern')`); ok('阿青走进酒馆', await until(A, `${V}?.phase==='lobby'`, 15000), await A.js(names));
  ok('小满看到屋里有人', await until(B, `__hd.T.inside('tavern').length===1&&__hd.T.hostOf('tavern')?.name`)); const url = await A.js('__hd.link()'); ok('屋里复制的链接带着这间屋', url.includes('at=tavern'), url); await B.goto(`${url}&night=0&as=小满`, 100);
  ok('同一桌', await until(B, `${V}?.players?.filter(p=>!p.bot).length===2`, 15000), await B.js(names)); await until(A, `${V}?.players?.filter(p=>!p.bot).length===2`);
  await until(A, `[...document.querySelectorAll('.acts .btn.in')].some(b=>b.textContent==='开牌'&&(b.click(),1))`); ok('开局', await until(B, `${V}?.phase==='play'`)); await sleep(2600); await Promise.all([A.js(auto), B.js(auto)]);
  ok('两边都在推进', await until(B, `${V}?.ev?.k>=4`, 15000)); await Promise.all([A.shot(OUT + '/duo-a.jpg'), B.shot(OUT + '/duo-b.jpg')]);
  const k1 = await A.js(`${V}.ev.k`); await B.send('Page.reload'); await sleep(800); ok('小满刷新后回到原座位', await until(B, `${V}?.phase&&${V}.phase!=='lobby'&&${V}.players[${V}.me].name==='小满'&&!__hd.current.table.host`, 15000), await B.js(names)); await B.js(auto);
  const g = await A.js(`${V}.gameNo+'/'+${V}.ev.k`); await A.send('Page.reload'); await sleep(800); ok('房主刷新后牌局还在', await until(A, `${V}?.phase&&${V}.phase!=='lobby'&&__hd.current.table.host`, 15000), g + ' → ' + await A.js(`${V}.gameNo+'/'+${V}.ev.k`)); await A.js(auto);
  const k2 = await B.js(`${V}.ev.k`); ok('刷新后还能继续', await until(B, `${V}.ev.k!==${k2}`, 14000));
  await A.js('__hd.leave()'); ok('房主走了，小满接着开', await until(B, `__hd.current.table.host===true`), await B.js(names)); ok('阿青回到岛上', await until(A, '!__hd.here&&!__hd.busy'));
  await A.js(`__hd.walkIn('tavern')`); ok('阿青再进来接手村民的牌', await until(A, `${V}?.players?.filter(p=>!p.bot).length===2&&!__hd.current.table.host`, 15000), await A.js(names));
  const err = [...await A.js('__e'), ...await B.js('__e')]; ok('没有报错', !err.length, err.join(' | ').slice(0, 900));
  await B.js(`__hd.T.callAll('holdem');__hd.leave('holdem')`); const at = `__hd.here==='holdem'&&!__hd.busy&&${V}?.players?.filter(p=>!p.bot).length===2`; ok('一起去隔壁打德州，还是同一桌', await until(A, at, 25000) && await until(B, at, 9000), await A.js(names)); await Promise.all([A.shot(OUT + '/duo-h1.jpg'), B.shot(OUT + '/duo-h2.jpg')]);
  // 两个人同一瞬间进同一间屋，最后也要在一桌
  await Promise.all([A.js('__hd.leave()'), B.js('__hd.leave()')]); await until(A, '!__hd.here&&!__hd.busy'); await until(B, '!__hd.here&&!__hd.busy'); await Promise.all([A.js(`__hd.enter('spell')`), B.js(`__hd.enter('spell')`)]);
  const two = `${V}?.players?.filter(p=>!p.bot).length===2`; ok('同时进门也在一桌', await until(A, two, 20000) && await until(B, two, 9000), await A.js(names) + ' / ' + await B.js(names)); const e2 = [...await A.js('__e'), ...await B.js('__e')]; ok('最后也没有报错', !e2.length, e2.join(' | ').slice(0, 600));
} catch (e) { ok('脚本', false, e.stack); }
console.log(bad ? `${bad} 项没过` : '全部通过'); await A.close(); process.exit(bad ? 1 : 0);
