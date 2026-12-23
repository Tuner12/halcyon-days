// 自动打几手德州并在关键时刻截图：node tools/play-holdem.mjs 宽 高 前缀 [手数=3]
//   第 1 手跟到底看亮牌，第 2 手拖筹码加注，第 3 手弃牌看快进，第 4 手全下，输光了就点补筹码；全程查对账面、报错和帧率
//   node tools/play-holdem.mjs duo：两个假名字同桌：开局、推进、客人刷新、房主刷新、房主离开
import { launch, sleep } from './cdp.mjs';
process.on('SIGTERM', () => process.exit(1)); // 被中途停掉时把浏览器一起带走
if (process.argv[2] === 'duo') { await duo(); process.exit(); }
const OUT = process.env.OUT || '/tmp', [w, h, tag] = process.argv.slice(2), HANDS = +process.argv[5] || 3, c = await launch({ width: +w, height: +h, scale: +(process.env.SCALE || 1) }), code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(Math.random() * 23)]).join('');
if (process.env.CPU) await c.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU }); if (process.env.CALM) await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await c.goto(`${process.env.SITE || 'http://localhost:8785/'}?night=0&as=小满&town=${code}&room=H${code}`, 3500);
const S = (n) => c.shot(`${OUT}/${tag}-${n}.jpg`), seen = new Set(), once = async (n, ms = 0) => { if (seen.has(n)) return; seen.add(n); if (ms) await sleep(ms); await S(n); }, bad = [], fps = [];
const btn = (t) => c.js(`(()=>{const b=[...document.querySelectorAll('.acts .btn.in:not(:disabled)')].find(x=>x.textContent.startsWith('${t}'));if(b)b.click();return !!b})()`), t0 = Date.now(); let plan = -1, hand = 0, last = 0;
for (let i = 0; i < 60 && !(await c.js('document.querySelectorAll(".acts .btn.in").length')); i++) await sleep(200); await sleep(900); await once('lobby'); await btn('发牌');
const drag = async (dy, shot) => { const r = await c.js('(()=>{const r=document.querySelector(".raise .grip").getBoundingClientRect();return [r.left+r.width/2,r.bottom-30]})()'); const E = (type, y) => c.send('Input.dispatchMouseEvent', { type, x: r[0], y, button: 'left', buttons: 1, clickCount: 1 }); await E('mousePressed', r[1]); for (let k = 1; k <= 12; k++) { await E('mouseMoved', r[1] - dy * k / 12); await sleep(22); } await sleep(250); if (shot) await once(shot); await E('mouseReleased', r[1] - dy); };
while (Date.now() - t0 < (+process.env.EACH || 46) * 1000 * HANDS) {
  const v = await c.js(`(()=>{const v=__hd.current?.table?.view;if(!v)return null;if(!v.board)return {odd:JSON.stringify(v).slice(0,600),place:location.href};const m=v.players[v.me];return {phase:v.phase,no:v.handNo,seq:v.actSeq,street:v.board.length,turn:v.turn===v.me,done:v.result&&(v.result.uncontested?'收池':'亮牌'),chips:m.chips,bet:v.currentBet,sum:v.players.reduce((s,p)=>s+p.chips+(v.phase==='hand'&&p.inHand?p.total:0)-p.buyin,0),acts:[...document.querySelectorAll('.acts .btn.in:not(:disabled)')].map(b=>b.textContent),fps:__hd.stage.fps}})()`);
  if (v?.odd) { bad.push('怪视图 ' + v.odd); await sleep(200); continue; } if (!v) { await sleep(200); continue; } if (v.sum) bad.push(`账不平 第 ${v.no} 手 ${v.sum}`); fps.push(v.fps); if (v.no !== hand) { hand = v.no; if (hand > HANDS) break; plan = (hand - 1) % 4; }
  if (v.phase === 'done' && last !== v.no) { last = v.no; if (v.done === '亮牌') { await sleep(500); for (let i = 0; i < 60 && !(await c.js('!!document.querySelector(".holdem-rank.on")')); i++) await sleep(100); await sleep(700); await once('showdown'); await sleep(750); await once('win'); } else await once('take', 900); }
  if (v.acts.includes('补筹码')) { await once('broke'); await btn('补筹码'); }
  if (v.turn && v.acts.length) {
    await once('turn', 500); if (v.street >= 3) await once(`street${v.street}`, 200);
    if (plan === 1 && !seen.has('raised')) { await drag(120, 'raise'); await sleep(200); if (await btn('加注') || await btn('下注')) { seen.add('raised'); await once('push', 260); } else await btn('全下'); }
    else if (plan === 2) { await btn('弃牌'); await once('fold', 1200); } else if (plan === 3) { const q = await c.js(`(()=>{const b=document.querySelector('.raise.on .q');b?.click();return !!b})()`); if (q) await once('allin-pick', 300); await btn('全下') || await btn('跟注') || await btn('过牌'); await once('allin', 700); } else await btn('过牌') || await btn('跟注') || await btn('全下'); await sleep(250);
  }
  await sleep(110);
}
const err = await c.js('__e'); console.log(tag, `打了 ${hand - 1} 手 ${((Date.now() - t0) / 1000).toFixed(0)}s 帧率 最低 ${Math.min(...fps).toFixed(0)} 平均 ${(fps.reduce((a, b) => a + b, 0) / fps.length).toFixed(0)}`, [...seen].join(' '), bad.slice(0, 3).join(' '), err.length ? '报错 ' + JSON.stringify(err.map((x) => x.slice(0, 300)).slice(0, 4)) : '没有报错'); await c.close(); process.exit(err.length || bad.length ? 1 : 0);

async function duo() {
  const OUT = process.env.OUT || '/tmp', code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(Math.random() * 23)]).join(''), base = process.env.SITE || 'http://localhost:8785/', t0 = Date.now(); let bad = 0;
  const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? '✓' : '✗', ((Date.now() - t0) / 1000).toFixed(0) + 's', n, x); }, A = await launch({ width: 900, height: 600 }), B = await A.tab(390, 844);
  const until = async (p, e, ms = 20000) => { const end = Date.now() + ms; let v; while (Date.now() < end) { try { v = await p.js(e); if (v) return v; } catch {} await sleep(150); } return v; };
  const V = '__hd.current?.table?.view', names = `(${V}?.players||[]).map(p=>p.name+(p.bot?'*':'')).join(' ')`, two = `${V}?.players?.filter(p=>!p.bot).length===2`, no = `(${V}?.handNo*1000+${V}?.actSeq)`;
  const auto = `(()=>{if(window.__auto)return 1;window.__auto=setInterval(()=>{const b=[...document.querySelectorAll('.acts .btn.in')],f=(t)=>b.find(x=>x.textContent.startsWith(t));(f('过牌')||f('跟注')||f('全下')||f('补筹码'))?.click()},600);return 1})()`;
  try {
    await Promise.all([A.goto(`${base}?night=0&as=阿青&town=${code}`, 100), B.goto(`${base}?night=0&as=小满&town=${code}`, 100)]); ok('岛上互相看见', await until(A, '!__hd.busy&&__hd.T.peers.size===1') && await until(B, '!__hd.busy&&__hd.T.peers.size===1'));
    await A.js(`__hd.walkIn('holdem')`); ok('阿青走进圆顶馆', await until(A, `${V}?.phase==='lobby'`), await A.js(names)); await until(B, `__hd.T.hostOf('holdem')?.name`); await B.js(`__hd.walkIn('holdem')`); ok('同一桌', await until(B, two), await B.js(names)); await until(A, two);
    await until(A, `[...document.querySelectorAll('.acts .btn.in')].some(b=>b.textContent==='发牌'&&(b.click(),1))`); ok('开局', await until(B, `${V}?.phase==='hand'`)); await sleep(3000); ok('看不到对方的底牌', await B.js(`${V}.players.every((p,i)=>i===${V}.me||!p.hole)`)); await Promise.all([A.js(auto), B.js(auto)]);
    const n0 = await B.js(no); ok('两边都在推进', await until(B, `${no}>=${n0}+6`, 40000)); await Promise.all([A.shot(OUT + '/duo-a.jpg'), B.shot(OUT + '/duo-b.jpg')]);
    await B.send('Page.reload'); await sleep(800); ok('客人刷新后回到原座位', await until(B, `${V}?.phase&&${V}.phase!=='lobby'&&${V}.players[${V}.me].name==='小满'&&!__hd.current.table.host`), await B.js(names)); await sleep(1500); await B.shot(OUT + '/duo-back.jpg'); await B.js(auto);
    const g = await A.js(no); await A.send('Page.reload'); await sleep(800); ok('房主刷新后牌局还在', await until(A, `${V}?.phase&&${V}.phase!=='lobby'&&__hd.current.table.host`), g + ' → ' + await A.js(no)); await A.js(auto); const n1 = await B.js(no); ok('刷新后还能继续', await until(B, `${no}!==${n1}`, 30000));
    await A.js('__hd.leave()'); ok('房主走了，小满接着开', await until(B, '__hd.current.table.host===true'), await B.js(names)); await until(A, '!__hd.here&&!__hd.busy'); await A.js(`__hd.walkIn('holdem')`); ok('阿青再进来接手村民的座位', await until(A, `${two}&&!__hd.current.table.host`), await A.js(names));
    ok('账是平的', await B.js(`(()=>{const v=${V};return v.players.reduce((s,p)=>s+p.chips+(v.phase==='hand'&&p.inHand?p.total:0)-p.buyin,0)})()`) === 0); const err = [...await A.js('__e'), ...await B.js('__e')]; ok('没有报错', !err.length, err.join(' | ').slice(0, 900));
  } catch (e) { ok('脚本', false, e.stack); }
  console.log(bad ? `${bad} 项没过` : '全部通过'); await A.close(); process.exit(bad ? 1 : 0);
}
