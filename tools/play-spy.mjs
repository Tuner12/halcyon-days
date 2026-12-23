// 自动打一整局谁是卧底并在关键时刻截图：node tools/play-spy.mjs 宽 高 前缀 [人数 6] [再打一局 0/1]
//   node tools/play-spy.mjs duo          两个假名字同桌：开局、对着说、客人刷新、房主刷新
//   node tools/play-spy.mjs perf [人数]   CPU 正常和降速 4 倍时的帧率
import { launch, sleep } from './cdp.mjs';
if (process.argv[2] === 'duo') await duo(); if (process.argv[2] === 'perf') await perf(+process.argv[3] || 10);
const OUT = process.env.OUT || '/tmp', [w, h, tag, n = 6, reduce] = process.argv.slice(2), c = await launch({ width: +w, height: +h }), code = 'ZZ' + Math.random().toString(36).slice(2, 4).toUpperCase().replace(/[^A-Z0-9]/g, 'A').padEnd(2, 'B');
if (reduce === 'reduce') await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await c.goto(`${process.env.SITE || 'http://localhost:8787/'}?night=0&as=小满&town=${code}&room=U${code}`, 3500);
for (let i = 0; i < 60 && !(await c.js('!!window.__hd?.current?.table?.view')); i++) await sleep(300);
await c.js(`(()=>{const T=__hd.current.table;while(T.st.players.length>${n})T.dropBot(T.st.players.length-1);while(T.st.players.length<${n})T.addBot()})()`); await sleep(1500);
const S = (x) => c.shot(`${OUT}/${tag}-${x}.jpg`), seen = {}, LINES = ['大家都见过', '我家里好像有', '说不上来喜不喜欢', '小时候印象很深', '你们应该也有过', '最近还聊到过']; let line = 0; await S('lobby');
const st = () => c.js(`(()=>{const T=__hd.current.table,v=T.view;return {ev:v.ev?.type,k:v.ev?.k,by:v.ev?.by,out:v.ev?.out,tie:v.ev?.tie,me:v.me,phase:v.phase,round:v.round,speaker:v.speaker,cands:v.cands,can:v.voters.includes(v.me)&&!v.players[v.me].voted,slip:!!document.querySelector('.slip.on'),ask:!!document.querySelector('.ask.on'),acts:[...document.querySelectorAll('.acts .btn.in')].map(b=>b.textContent)}})()`);
await c.js('document.querySelector(".acts .btn").click()'); await sleep(2300); await S('deal'); const t0 = Date.now(); let k = -1, over = false;
while (Date.now() - t0 < (+process.env.LIMIT || 240) * 1000 && !over) {
  const v = await st(); // 活着的人（白板自己除外）收到的牌局里不该有身份
  const leak = await c.js(`(()=>{const v=__hd.current.table.view;return ['speak','vote','reveal'].includes(v.phase)?v.players.map((p,i)=>p.alive&&p.role&&!(i===v.me&&p.role==='blank')?[v.phase,v.round,i===v.me?'自己':p.name,p.role].join(' '):'').filter(Boolean).join('，'):''})()`); if (leak && !seen.leak) seen.leak = leak;
  if (v.k !== k) { k = v.k; const key = v.ev + (v.ev === 'tally' ? (v.out >= 0 ? (v.out === v.me ? 'Me' : 'Out') : v.tie ? 'Tie' : 'None') : ''); if (v.ev === 'turn' && v.by >= 0) seen.said = (seen.said || 0) + 1;
    if (v.ev === 'turn' && seen.said === +n - 2 && !seen.many) { seen.many = 1; await sleep(700); await S('many'); }
    if (!seen[key] && v.ev === 'tally') { seen[key] = 1; await sleep(900); await S(key + '1'); await sleep(1300 + n * 80); await S(key + '2'); await sleep(1500); await S(key + '3'); await sleep(1300); await S(key + '4'); }
    else if (!seen[key] && v.ev !== 'voted' && v.ev !== 'round') { seen[key] = 1; await sleep(500); await S(key); } }
  if (v.slip) { if (!seen.slip) { seen.slip = 1; await sleep(700); await S('slip'); await c.js(`(()=>{const i=document.querySelector('.slip input');i.value=${JSON.stringify(LINES[0])};i.dispatchEvent(new Event('input'))})()`); await sleep(250); await S('slip2'); } await c.js(`(()=>{const i=document.querySelector('.slip input');i.value=${JSON.stringify(LINES[line++] || '')};i.dispatchEvent(new Event('input'));document.querySelector('.slip').requestSubmit()})()`); await sleep(500); }
  else if (v.can && v.ask) { if (!seen.ask) { seen.ask = 1; await sleep(1100); await S('ask'); } // 真的点在脸上
    const p = await c.js(`(()=>{const P=__hd.current.P,v=P.view,L=v.cands.filter(i=>i!==v.me),i=L[Math.floor(Math.random()*L.length)],f=P.figOf(i),[x,y]=P.S.face(f);return {i,x,y}})()`); await c.click(p.x, p.y); await sleep(600); const got = await c.js('__hd.current.table.view.phase!=="vote"?-2:__hd.current.table.view.players[__hd.current.table.view.me].vote'); if (got !== p.i && got !== -2) { console.log('点到了别人', p.i, got); seen.miss = (seen.miss || 0) + 1; } if (!seen.voted1) { seen.voted1 = 1; await S('myvote'); } }
  if (v.phase === 'over' && v.acts.includes('再来一局')) { over = true; await sleep(700); await S('over'); }
  await sleep(110);
}
if (seen.leak) console.log('✗ 提前露出了身份', seen.leak); console.log(tag, over ? '打完' : '没打完', ((Date.now() - t0) / 1000).toFixed(0) + 's', JSON.stringify(seen), 'fps', Math.round(await c.js('__hd.stage.fps')), JSON.stringify((await c.js('__e')).map((x) => x.slice(0, 300)).slice(0, 4))); await c.close();

async function duo() {
  const OUT = process.env.OUT || '/tmp', code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJK'[Math.floor(Math.random() * 10)]).join(''), base = process.env.SITE || 'http://localhost:8787/', K = +process.env.SLOW || 1, t0 = Date.now(); let bad = 0;
  const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? '✓' : '✗', ((Date.now() - t0) / 1000).toFixed(0) + 's', n, x); }, A = await launch({ width: 1000, height: 640 }), B = await A.tab(390, 844);
  const until = async (p, e, ms = 15000) => { const end = Date.now() + ms * K; let v; while (Date.now() < end) { try { v = await p.js(e); if (v) return v; } catch {} await sleep(150); } return v; };
  const V = '__hd.current?.table?.view', names = `(${V}?.players||[]).map(p=>p.name+(p.bot?'*':'')).join(' ')`;
  const auto = `(()=>{if(window.__auto)return 1;let n=0;window.__auto=setInterval(()=>{const T=__hd.current?.table,v=T?.view,P=__hd.current?.P;if(!v)return;const s=document.querySelector('.slip.on');if(s){const i=s.querySelector('input');i.value=v.players[v.me].name+'说第'+v.gameNo+v.round+(++n)+'句';i.dispatchEvent(new Event('input'));s.requestSubmit()}else if(v.phase==='vote'&&v.voters.includes(v.me)&&!v.players[v.me].voted){const L=v.cands.filter(i=>i!==v.me);T.act({type:'vote',target:L[Math.floor(Math.random()*L.length)]})}},900);return 1})()`;
  try {
    const u = (n) => `${base}?night=0&as=${n}&town=${code}&room=U${code}`; await A.goto(u('阿青'), 100); ok('阿青开桌', await until(A, `${V}?.phase==='lobby'&&${V}.isHost`, 25000), await A.js(names)); await B.goto(u('小满'), 100);
    ok('同一桌，村民让座', await until(B, `${V}?.players?.filter(p=>!p.bot).length===2&&${V}.players.length===6`, 25000), await B.js(names)); await until(A, `[...document.querySelectorAll('.acts .btn.in')].some(b=>b.textContent==='发词'&&(b.click(),1))`);
    ok('开局', await until(B, `${V}?.phase==='speak'`)); ok('客人看不到别人的词', await B.js(`${V}.players.every((p,i)=>i===${V}.me?p.word!=null:p.word==null&&!p.role)`)); await sleep(3500 * K); await B.shot(OUT + '/duo-deal.jpg'); await Promise.all([A.js(auto), B.js(auto)]);
    ok('两边都在推进', await until(B, `${V}?.ev?.k>=5`, 40000)); await A.js(`__hd.current.table.act({type:'say',text:'<b>粗</b>'})`); await Promise.all([A.shot(OUT + '/duo-a.jpg'), B.shot(OUT + '/duo-b.jpg')]);
    const before = await B.js(`${V}.players[${V}.me].hist.length`); await B.send('Page.reload'); await sleep(900); ok('小满刷新后回到原座位', await until(B, `${V}?.phase&&${V}.phase!=='lobby'&&${V}.players[${V}.me].name==='小满'&&!__hd.current.table.host`, 25000), before + ' → ' + await B.js(`${V}?.players[${V}.me].hist.length`)); await sleep(1500 * K); await B.shot(OUT + '/duo-back.jpg'); await B.js(auto);
    const g = await A.js(`${V}.gameNo+'/'+${V}.ev.k`); await A.send('Page.reload'); await sleep(900); ok('房主刷新后牌局还在', await until(A, `${V}?.phase&&${V}.phase!=='lobby'&&__hd.current.table.host`, 25000), g + ' → ' + await A.js(`${V}?.gameNo+'/'+${V}?.ev.k`)); await A.js(auto);
    const k = await B.js(`${V}.ev.k`); ok('刷新后还能继续', await until(B, `${V}.ev.k!==${k}||${V}.phase==='over'`, 30000)); ok('打到出结果', await until(B, `${V}.phase==='over'`, 200000), await B.js(`${V}.winner`)); await sleep(3500 * K); await Promise.all([A.shot(OUT + '/duo-over-a.jpg'), B.shot(OUT + '/duo-over-b.jpg')]);
    ok('没有插进标签', await A.js(`!document.querySelector('.line b b')`)); const err = [...await A.js('__e'), ...await B.js('__e')]; ok('没有报错', !err.length, err.join(' | ').slice(0, 900));
  } catch (e) { ok('脚本', false, e.stack); }
  console.log(bad ? `${bad} 项没过` : '全部通过'); await A.close(); process.exit(bad ? 1 : 0);
}
async function perf(n) {
  const c = await launch({ width: 1440, height: 900 }), code = 'ZZP' + 'ABCDEFGHJK'[Math.floor(Math.random() * 10)]; await c.goto(`${process.env.SITE || 'http://localhost:8787/'}?night=0&as=小满&town=${code}&room=U${code}`, 3000); for (let i = 0; i < 80 && !(await c.js('!!window.__hd?.current?.table?.st?.players')); i++) await sleep(300); await c.js(`(()=>{const T=__hd.current.table;while(T.st.players.length<${n})T.addBot()})()`); await sleep(1500); await c.js('document.querySelector(".acts .btn").click()'); await sleep(5000);
  const fps = `new Promise(r=>{const L=[];let p=0;const f=(t)=>{if(p)L.push(t-p);p=t;L.length<240?requestAnimationFrame(f):(L.sort((a,b)=>a-b),r({'中位':+(1000/L[120]).toFixed(1),'九五':+(1000/L[228]).toFixed(1)}))};requestAnimationFrame(f)})`;
  console.log(n + ' 人', '正常', JSON.stringify(await c.js(fps))); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await sleep(1500); console.log(n + ' 人', '降速 4 倍', JSON.stringify(await c.js(fps)), '清晰度档', await c.js('__hd.stage.dpr')); await c.close(); process.exit(0);
}
