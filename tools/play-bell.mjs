// 自动打一整局德国心脏病并在关键时刻截图：node tools/play-bell.mjs 宽 高 前缀 [人数] [反应毫秒]；CPU=4 降速，STILL=1 减少动态，MAX=秒数
// 两个假名字同桌：node tools/play-bell.mjs duo —— 几乎同时拍铃时快的赢（跟消息先到后到无关）、客人刷新、房主刷新、房主离开
import { launch, sleep } from './cdp.mjs';
if (process.argv[2] === 'duo') await duo();
const OUT = process.env.OUT || '/tmp', [w, h, tag] = process.argv.slice(2), n = +process.argv[5] || 4, react = +process.argv[6] || 900, c = await launch({ width: +w, height: +h, scale: +process.env.SCALE || 1 }), code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJK'[Math.floor(Math.random() * 10)]).join('');
if (process.env.CPU) await c.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU });
if (process.env.STILL) await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await c.goto(`${process.env.SITE || 'http://localhost:8786/'}?night=0&as=小满&town=${code}&room=B${code}`, 3500);
const S = (x) => c.shot(`${OUT}/${tag}${x}.jpg`), seen = {}; await c.js('new Promise(async r=>{for(let i=0;i<80&&!document.querySelector(".acts .btn.in");i++)await new Promise(q=>setTimeout(q,100));r()})'); await sleep(1200); await S('lobby');
for (let k = 4; k > n; k--) { await c.js(`__hd.current.table.dropBot(${k - 1})`); await sleep(500); }
await c.js('new Promise(async r=>{for(let i=0;i<40&&!document.querySelector(".acts .btn");i++)await new Promise(q=>setTimeout(q,100));document.querySelector(".acts .btn").click();r()})'); await sleep(1100); await S('deal');
// 页面里的假人：看到 5 个，过一会儿拍；轮到自己就点牌堆；第一次故意拍错一次
await c.js(`(()=>{const T=__hd.current.table;window.__log=[];let last=-1,wrong=0;const key=(code)=>dispatchEvent(new KeyboardEvent('keydown',{code,key:code==='Space'?' ':'Enter'}));const old=T.shown.bind(T);T.shown=(ver)=>{const fresh=ver!==last;old(ver);if(!fresh)return;last=ver;const v=T.view;if(v.phase!=='play')return;const t={};for(const p of v.players)if(p.top)t[p.top.g]=(t[p.top.g]||0)+p.top.n;const five=Object.values(t).includes(5);if(five)setTimeout(()=>T.view.phase==='play'&&key('Space'),${react}+(Math.random()-.5)*400);else if(!wrong&&v.flips>6){wrong=1;setTimeout(()=>key('Space'),300)}if(v.turn===v.me)setTimeout(()=>key('Enter'),500)}})()`);
const t0 = Date.now(); let k = -1, over = false, act = [], frames = [];
while (Date.now() - t0 < (+process.env.MAX || 400) * 1000 && !over) {
  const v = await c.js(`(()=>{const v=__hd.current.table.view,e=v.ev;return {t:e?.type,k:e?.k,win:e?.win,bad:e?.bad?.length,me:v.me,final:e?.final,last:e?.last,phase:v.phase,out:e?.out?.length,alive:v.players.map(p=>p.deck),again:!!document.querySelector('.acts .btn.in'),fps:Math.round(__hd.stage.fps)}})()`); frames.push(v.fps);
  if (v.k !== k) {
    k = v.k; const x = v.t === 'ring' ? (v.win >= 0 ? (v.win === v.me ? 'good-me' : 'good') : 'bad') : v.t, max = v.t === 'flip' ? 4 : 1; if (v.t === 'ring') act.push(x);
    if ((seen[x] || 0) < max) { seen[x] = (seen[x] || 0) + 1; const m = seen[x]; if (v.t === 'flip') { await sleep(500); await S(`flip${m}`); } else if (v.t === 'press') { await sleep(90); await S('press'); } else if (v.t === 'ring') { await sleep(v.win >= 0 ? 780 : 420); await S(x + '1'); await sleep(620); await S(x + '2'); await sleep(320); await S(x + '3'); } }
    if (v.out && !seen.out) { seen.out = 1; await sleep(v.t === 'ring' ? 2700 : 700); await S('out'); } if (v.final) { seen.final = 1; await sleep(v.t === 'ring' ? 3600 : 1700); await S('final'); }
  }
  if (v.phase === 'over' && v.again) { over = true; await sleep(900); await S('over'); } await sleep(50);
}
const v = await c.js('(()=>{const v=__hd.current.table.view;return {flips:v.flips,win:v.players[v.winner]?.name,stat:v.players.map(p=>p.name+" "+JSON.stringify(p.stat))}})()'); frames = frames.filter(Boolean).sort((a, b) => a - b);
console.log(tag, over ? '打完' : '没打完', ((Date.now() - t0) / 1000).toFixed(0) + 's', JSON.stringify(v), 'fps', frames[0], frames[frames.length >> 1], act.join(' '), JSON.stringify((await c.js('__e')).map((x) => x.slice(0, 300)).slice(0, 4))); await c.close();

async function duo() {
  const OUT = process.env.OUT || '/tmp', base = process.env.SITE || 'http://localhost:8786/', code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJK'[Math.floor(Math.random() * 10)]).join(''), t0 = Date.now(), T = '__hd.current?.table', V = T + '?.view'; let bad = 0;
  const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? '✓' : '✗', ((Date.now() - t0) / 1000).toFixed(0) + 's', n, x); }, A = await launch({ width: 1000, height: 640 }), B = await A.tab(390, 844);
  const until = async (p, expr, ms = 15000) => { const e = Date.now() + ms; let v; while (Date.now() < e) { try { v = await p.js(expr); if (v) return v; } catch {} await sleep(120); } return v; };
  // 看见 5 个后等 window.__rt 毫秒拍；轮到自己就翻
  const auto = `(()=>{const T=__hd.current.table;if(T.__auto)return 1;T.__auto=1;const key=(c)=>dispatchEvent(new KeyboardEvent('keydown',{code:c,key:c}));const old=T.shown.bind(T);let last=-1;window.__rt??=700;T.shown=(ver)=>{const n=ver!==last;old(ver);if(!n)return;last=ver;const v=T.view,t={};if(v.phase!=='play')return;for(const p of v.players)if(p.top)t[p.top.g]=(t[p.top.g]||0)+p.top.n;if(Object.values(t).includes(5))setTimeout(()=>key('Space'),window.__rt);if(v.turn===v.me)setTimeout(()=>key('Enter'),350)};return 1})()`;
  try {
    await A.goto(`${base}?night=0&as=阿青&town=${code}&room=B${code}`, 2500); ok('阿青开桌', await until(A, `${V}?.phase==='lobby'&&${T}.host`)); await B.goto(`${base}?night=0&as=小满&town=${code}&room=B${code}`, 1500);
    ok('小满坐下，村民让位，还是四个人', await until(B, `${V}?.players?.length===4&&${V}.players.filter(p=>!p.bot).length===2`)); await A.js(`(()=>{const T=__hd.current.table,d=T.do.bind(T);T.watch=()=>{};window.__in=[];T.do=(id,a)=>{if(a.type==='ring'){const n=T.st.ring?.cands.length||0;d(id,a);__in.push([id.includes('小满')?'小满':'阿青',Math.round(a.rt),a.ver,(T.st.ring?.cands.length||0)>n?'收':'过期',T.st.ver])}else d(id,a)}})()`);   // 先让村民别抢，专测两个真人
    await until(A, `[...document.querySelectorAll('.acts .btn.in')].some(b=>b.textContent==='开始'&&(b.click(),1))`); ok('开局', await until(B, `${V}?.phase==='play'`)); await Promise.all([A.js(auto), B.js(auto)]); ok('客人的来回时间报上来了', await until(A, `${T}.rtt.size===1&&[...${T}.rtt.values()][0]`), await A.js(`[...${T}.rtt.values()][0]`));
    const res = []; let k = await A.js(`${V}.ev.k`), tries = [[760, 640], [640, 720], [720, 660], [660, 690], [700, 670], [690, 680]], flip = 0; for (const [a, b] of tries) {
      await Promise.all([A.js(`window.__in=[];window.__rt=${a}`), B.js(`window.__rt=${b}`)]); const e = JSON.parse(await until(A, `(()=>{const e=${V}?.ev;return e?.type==='ring'&&e.k>${k}&&e.win>=0?JSON.stringify({k:e.k,win:${V}.players[e.win].name,rt:e.rt,slow:e.slow.map(x=>x.rt),bad:e.bad.map(x=>${V}.players[x.i].name),wait:${T}.waited,phase:${V}.phase}):${V}?.phase==='over'?'{"over":1}':''})()`, 60000) || '{}');
      if (!e.k) break; k = e.k; res.push(e); if (res.length === 1) { await sleep(500); await Promise.all([A.shot(OUT + '/duo-a.jpg'), B.shot(OUT + '/duo-b.jpg')]); } const all = await A.js('__in'), got = all.filter((x) => x[3] === '收').slice(-1 - e.slow.length), fast = [...got].sort((x, y) => x[1] - y[1])[0]?.[0]; if (got[0]?.[0] !== fast) flip++; const robbed = all.filter((x) => x[3] === '过期' && x[1] < e.rt && all.some((y) => y[3] === '收' && y[2] === x[2])); ok(`先到 ${got.map((x) => x.slice(0, 2).join(' ')).join('，后到 ')} → ${fast}赢`, got.length > 0 && e.win === fast && !e.bad.length && !robbed.length, `判铃等了 ${Math.round(e.wait)} 毫秒` + (e.slow.length ? '' : '　只到了一声：' + JSON.stringify(all)) + (e.bad.length ? '　错：' + e.bad : '')); await sleep(2600); if (e.phase === 'over') break; }
    ok('至少三次是两人一起拍的', res.filter((e) => e.slow.length).length >= 3, `其中 ${flip} 次后到的反而赢`); const live = async (p) => (await p.js(`${V}.phase`)) === 'play' || (await until(A, `(()=>{const b=[...document.querySelectorAll('.acts .btn.in')].find(b=>b.textContent==='再来一局');if(b)b.click();return ${V}.phase==='play'})()`, 9000)); await live(A);
    ok('两边桌面一致', await (async () => { for (let i = 0; i < 40; i++) { const [x, y] = await Promise.all([A, B].map((p) => p.js(`${V}.ver+':'+${V}.players.map(p=>p.deck).join()`))); if (x === y) return x; await sleep(200); } })());
    await B.send('Page.reload'); await sleep(900); ok('小满刷新后回到原座位', await until(B, `${V}?.phase==='play'&&${V}.players[${V}.me].name==='小满'&&!${T}.host`)); await B.js(auto); const k1 = await A.js(`${V}.gameNo`); await A.send('Page.reload'); await sleep(900); ok('房主刷新后牌局还在', await until(A, `${V}?.phase&&${V}.phase!=='lobby'&&${T}.host&&${V}.gameNo===${k1}`)); await A.js(auto);
    const k2 = await B.js(`${V}.ev.k`); ok('刷新后还能继续', await until(B, `${V}.ev.k>${k2}+2`)); await A.js('__hd.leave()'); ok('房主走了，小满接着开', await until(B, `${T}.host===true`)); const k3 = await B.js(`${V}.ev.k`); ok('接手后还在推进', await until(B, `${V}.ev.k>${k3}+2||${V}.phase==='over'`));
    const err = [...await A.js('__e'), ...await B.js('__e')]; ok('没有报错', !err.length, err.join(' | ').slice(0, 900));
  } catch (e) { ok('脚本', false, e.stack); }
  console.log(bad ? `${bad} 项没过` : '全部通过'); await A.close(); process.exit(bad ? 1 : 0);
}
