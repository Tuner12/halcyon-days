// 出包魔法师实测。OUT=截图目录 SITE=地址
//   node tools/play-spell.mjs 宽 高 前缀 [人数=4] [分数=0]   自动打完一整局，关键时刻截图（分数 = 每人开局先给几分，快点打完）
//   node tools/play-spell.mjs 宽 高 前缀 film 1:0,7:2x    摆好局面，逐个录成一排小图：号码:谁（0=自己），x = 念错
import { launch, sleep } from './cdp.mjs'; import { mkdtempSync, rmSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
// 逐帧推进着录：机器再忙也不丢帧。每格之间走 ms 毫秒，界面动画一起走
async function film(c, out, act, ms, n, cell) {
  await c.js(`(()=>{const s=__hd.stage;s.live||=s.frame.bind(s);s.frame=()=>{};window.__held=new Map()})()`); await act(); const dir = mkdtempSync(join(tmpdir(), 'hd-film-')), files = [];
  for (let i = 0; i < n; i++) { await c.js(`(async()=>{const k=Math.round(${ms / n}/16.7);for(let i=0;i<k;i++){__hd.stage.live(1/60,1/60);for(let j=0;j<4;j++)await new Promise(r=>{const m=new MessageChannel;m.port1.onmessage=r;m.port2.postMessage(0)});for(const a of document.getAnimations()){if(!__held.has(a)){a.pause();__held.set(a,a.currentTime||0)}const t=__held.get(a)+16.7,e=a.effect.getComputedTiming().endTime;__held.set(a,t);if(t>=e&&e!==Infinity)a.finish();else a.currentTime=t}}})()`); const f = join(dir, i + '.jpg'); await c.shot(f); files.push(f); }
  execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\no,w,*f=sys.argv[1:];I=[Image.open(x) for x in f];w=int(w);h=int(I[0].height*w/I[0].width);c=min(len(I),max(1,1800//w));r=-(-len(I)//c);M=Image.new("RGB",(c*w,r*h))\nfor i,x in enumerate(I):M.paste(x.resize((w,h)),(i%c*w,i//c*h))\nM.save(o,quality=86)', out, String(cell), ...files]); rmSync(dir, { recursive: true }); await c.js(`(()=>{const s=__hd.stage;s.frame=s.live;for(const a of __held.keys())if(a.playState==='paused')a.play()})()`); return n;
}
const [w, h, tag, mode = '4', a5] = process.argv.slice(2), OUT = process.env.OUT || '/tmp', c = await launch({ width: +w, height: +h }), code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJK'[Math.floor(Math.random() * 10)]).join('');
if (process.env.CPU) await c.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU }); if (process.env.CALM) await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await c.goto(`${process.env.SITE || 'http://localhost:8784/'}?night=0&as=小满&town=${code}&room=Y${code}`, 1000);
const T = '__hd.current.table', shot = (n) => c.shot(`${OUT}/${tag}-${n}.jpg`), until = async (e, ms = 15000) => { const t = Date.now() + ms; while (Date.now() < t) { try { if (await c.js(e)) return true; } catch {} await sleep(100); } return false; }, click = (t) => c.js(`(()=>{const b=[...document.querySelectorAll('.acts .btn.in')].find(b=>b.textContent===${JSON.stringify(t)});b?.click();return !!b})()`), quiet = `${T}.busy<Date.now()&&!__hd.stage.tweens.size`;
if (!await until(`${T}?.view?.phase==='lobby'&&!__hd.busy&&document.querySelector('.acts .btn.in')`, 25000)) { console.log('没进到屋里', await c.js('__e')); await shot('fail'); await c.close(); process.exit(1); }
await sleep(900); await shot('lobby'); const seats = mode === 'film' ? 4 : +mode; await c.js(`(()=>{const t=${T};while(t.st.players.length<${seats})t.addBot();while(t.st.players.length>${seats})t.dropBot(t.st.players.length-1)})()`); await sleep(1100);
if (mode === 'film') await c.js(`${T}.drive=()=>{}`); await click('开始'); const seen = {}, t0 = Date.now();
if (mode === 'film') {
  await until(`${T}.view.phase==='play'&&${quiet}`, 30000);
  for (const one of a5.split(',')) {
    const [, n, i, x] = one.match(/(\d):(\d)(x?)/).map((q, j) => (j === 1 || j === 2 ? +q : q)), file = `${tag}-film${n}-${i}${x}`;
    await c.js(`(()=>{const t=${T},s=t.st,i=${i},n=${n};Object.assign(s,{turn:i,lastCast:0,chain:0,casted:false});if(s.secret.length<3)s.secret.push(6,7);s.players.forEach(p=>{p.hp=4;while(p.hand.length<5)p.hand.push(5)});if(${!x}){if(!s.players[i].hand.includes(n))s.players[i].hand[2]=n;}else s.players[i].hand=s.players[i].hand.map(q=>q===n?(n===8?7:8):q);s.k++;s.ev={type:'end',k:s.k,by:(i+3)%4,drew:0};t.share()})()`); await sleep(300); await until(quiet); await sleep(900);
    if (!i) { await c.js(`dispatchEvent(new KeyboardEvent('keydown',{key:'${n}'}))`); await sleep(500); await shot('pick' + n); }
    const got = await film(c, `${OUT}/${file}.jpg`, () => c.js(!i ? `[...document.querySelectorAll('.acts .btn.in')].find(b=>b.textContent==='念').click()` : `(()=>{const t=${T};t.do(t.st.players[${i}].id,{type:'cast',n:${n}})})()`), +(process.env.MS || 3000), +(process.env.N || 15), +(process.env.CELL || (+w > +h ? 360 : 220)));
    console.log(file, '帧', got); await until(quiet); if (process.env.KEEP) { await sleep(400); await shot(file + '-end'); }
  }
  console.log(await c.js('__e')); await c.close(); process.exit();
}
if (a5) await c.js(`for(const p of ${T}.st.players)p.score=${+a5}`); const fps = []; let k = -1, over = false; await sleep(700); await shot('deal'); if (process.env.FAST) await c.js(`${T}.fast=.1`);
while (Date.now() - t0 < +(process.env.MAX || 240) * 1000 && !over) {
  const v = await c.js(`(()=>{const t=${T},v=t.view;return {k:v.ev?.k,ev:v.ev,me:v.me,phase:v.phase,turn:v.turn,last:v.lastCast,casted:v.casted,busy:t.busy>Date.now(),fps:__hd.stage.fps,b:[...document.querySelectorAll('.acts .btn.in')].map(b=>b.textContent)}})()`); fps.push(v.fps);
  if (v.k !== k) { k = v.k; const e = v.ev, n = e.type === 'cast' ? (e.ok ? 'cast' + e.n : 'miss') + (e.by === v.me ? 'me' : '') : e.type; if (!seen[n]) { seen[n] = 1; await sleep(e.type === 'cast' ? 1500 : 500); await shot(n); } }
  if (v.phase === 'roundEnd' && v.b.includes('下一轮')) { if (!seen.stairs) { seen.stairs = 1; await sleep(300); await shot('stairs'); } await click('下一轮'); await sleep(800); if (!seen.round2) { seen.round2 = 1; await sleep(1800); await shot('round2'); } }
  else if (v.phase === 'play' && v.turn === v.me && !v.busy) {
    const m = await c.js(`(()=>{const t=${T},v=t.view;return t.spec.engine.botMove(v)})()`); if (!seen.turn) { seen.turn = 1; await sleep(500); await shot('turn'); }
    if (m.type === 'end') { if (!seen.may) { seen.may = 1; await sleep(400); await shot('may'); } await click('结束'); } else { await c.js(`dispatchEvent(new KeyboardEvent('keydown',{key:'${m.n}'}))`); await sleep(seen.pick ? 60 : 700); if (!seen.pick) { seen.pick = 1; await shot('pick'); } if (!await click('念')) await c.js(`dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))`); } await sleep(300);
  }
  if (v.phase === 'over' && v.b.includes('再来一局')) { over = true; await sleep(500); await shot('over'); } await sleep(90);
}
fps.sort((a, b) => a - b); console.log(tag, over ? '打完' : '没打完', ((Date.now() - t0) / 1000).toFixed(0) + 's', '帧率 中位', fps[fps.length >> 1]?.toFixed(0), '最低', fps[3]?.toFixed(0), Object.keys(seen).join(' '), JSON.stringify((await c.js('__e')).slice(0, 5))); await c.close(); process.exit(over ? 0 : 1);
