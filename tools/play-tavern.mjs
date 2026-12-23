// 自动打一整局大话酒馆并在关键时刻截图：node tools/play-tavern.mjs 宽 高 前缀 [1=快打，每人只剩最后一格]
import { launch, sleep } from './cdp.mjs';
const OUT = process.env.OUT || '/tmp', [w, h, tag] = process.argv.slice(2), c = await launch({ width: +w, height: +h }), code = 'ZZ' + Math.random().toString(36).slice(2, 4).toUpperCase().replace(/[^A-Z0-9]/g, 'A').padEnd(2, 'B');
await c.goto(`${process.env.SITE || 'http://localhost:8781/'}?night=0&as=小满&town=${code}&room=T${code}`, 3500);
const S = (n) => c.shot(`${OUT}/${tag}${n}.jpg`), seen = {}; await S('lobby');
if (process.argv[5]) { await sleep(700); await c.js('__hd.current.table.dropBot(3)'); await sleep(900); }
await c.js('new Promise(async r=>{for(let i=0;i<40&&!document.querySelector(".acts .btn");i++)await new Promise(q=>setTimeout(q,100));document.querySelector(".acts .btn").click();r()})');
if (process.argv[5]) await c.js('for(const p of __hd.current.table.st.players)p.gun.pulled=5'); const t0 = Date.now(); let k = -1, over = false;
while (Date.now() - t0 < 52000 && !over) {
  const v = await c.js(`(()=>{const T=__hd.current.table,v=T.view;return {ev:v.ev?.type,k:v.ev?.k,by:v.ev?.by,who:v.ev?.who,dead:v.ev?.dead,me:v.me,phase:v.phase,acts:[...document.querySelectorAll('.acts .btn.in:not(:disabled)')].map(b=>b.textContent),en:[...document.querySelectorAll('.acts .btn.in')].map(b=>b.textContent)}})()`);
  if (v.k !== k) { k = v.k; const n = v.ev + (v.ev === 'pull' ? (v.dead ? 'Dead' : 'Ok') + (v.who === v.me ? 'Me' : '') : v.ev === 'play' && v.by === v.me ? 'Me' : ''); if (!seen[n]) { seen[n] = 1; if (v.ev === 'call') { await sleep(2100); await S('call1'); await sleep(2000); await S('call2'); } else if (v.ev === 'pull') { await sleep(500); await S('p1'); await sleep(1150); await S(n); await sleep(500); await S(n + '2'); } else { await sleep(v.ev === 'deal' ? 2600 : 330); await S(n); } } }
  if (v.acts.includes('扣下去')) { if (!seen.gm) { seen.gm = 1; await S('gunme'); } await c.js(`[...document.querySelectorAll('.acts .btn')].find(b=>b.textContent==='扣下去').click()`); }
  else if (v.phase === 'play' && v.en.length) { if (!seen.turn && v.en.length > 1) { seen.turn = 1; await S('turn'); } await c.js(`(()=>{const b=[...document.querySelectorAll('.acts .btn')],no=b.find(x=>x.textContent==='不信');if(no&&(b.length===1||Math.random()<.45))return no.click();dispatchEvent(new KeyboardEvent('keydown',{key:'1'}));setTimeout(()=>b.find(x=>x.textContent==='出牌')?.click(),160)})()`); await sleep(400); }
  if (v.phase === 'over' && v.en.includes('再来一局')) { over = true; await sleep(300); await S('over'); }
  await sleep(120);
}
console.log(tag, over ? '打完' : '没打完', ((Date.now() - t0) / 1000).toFixed(0) + 's', Object.keys(seen).join(' '), await c.js('__hd.stage.fps'), JSON.stringify((await c.js('__e')).map((x) => x.slice(0, 160)).slice(0, 4))); await c.close();
