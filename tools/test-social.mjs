// 两个人在岛上：名字、边上的箭头、点人打招呼、表情、说话、坐下、点朋友进同一间屋。node tools/test-social.mjs
import { launch, sleep } from './cdp.mjs';
const OUT = process.env.OUT || '/tmp', base = process.env.SITE || 'http://localhost:8781/', code = 'ZZ' + [0, 0].map(() => 'ABCDEFGHJK'[Math.floor(Math.random() * 10)]).join(''); let bad = 0;
const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? '✓' : '✗', n, x); }, A = await launch({ width: 1100, height: 700 }), B = await A.tab(390, 844);
const until = async (p, e, ms = 9000) => { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await p.js(e); if (v) return v; } catch {} await sleep(80); } return v; };
const click = async (p, x, y) => { await p.send('Page.bringToFront'); for (const type of ['mousePressed', 'mouseReleased']) await p.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
const at = (p, id, h = .62) => p.js(`(()=>{const w=__hd.folk.friends.get('dbg_${id}')||__hd.hero;return __hd.isle.screen(w.x,w.y.x+${h},w.z)})()`);
try {
  await Promise.all([A.goto(`${base}?night=0&as=阿青&town=${code}`, 100), B.goto(`${base}?night=0&as=小满&town=${code}`, 100)]);
  ok('互相看见', await until(A, '!__hd.busy&&__hd.folk.friends.size===1', 25000) && await until(B, '!__hd.busy&&__hd.folk.friends.size===1', 9000)); await sleep(900);
  ok('头顶有名字', (await A.js(`[...document.querySelectorAll('.name.on')].map(e=>e.textContent).join(' ')`)).includes('小满')); await A.shot(OUT + '/so-1.jpg');
  let p = await at(A, '小满'); await click(A, p[0], p[1]); ok('点朋友，走过去挥手，对方看到', await until(B, `!!document.querySelector('.feel.on')`, 8000)); await A.shot(OUT + '/so-2.jpg'); await sleep(500); await B.shot(OUT + '/so-2b.jpg');
  await sleep(700); p = await at(B, '阿青'); await click(B, p[0], p[1]); ok('回一下，两个人一起跳', await until(A, `__hd.hero.mood==='cheer'&&__hd.hero.moodT>0`, 6000)); await sleep(350); await A.shot(OUT + '/so-3.jpg'); await sleep(1600);
  await A.js(`document.querySelector('.icon.chat').click()`); await sleep(700); await A.shot(OUT + '/so-4.jpg'); await A.js(`(()=>{const i=document.querySelector('.talkbox input');i.value='去打一局德州';i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))})()`);
  ok('说的话对方看得到', await until(B, `document.querySelector('.talk.on')?.textContent==='去打一局德州'`, 5000)); await sleep(300); await B.shot(OUT + '/so-5.jpg');
  await B.js(`document.querySelector('.icon.chat').click()`); await sleep(700); await B.shot(OUT + '/so-6.jpg'); await B.js(`document.querySelector('.wheel [aria-label=坐下]').click()`); ok('坐下，对方也看到', await until(A, `__hd.folk.friends.get('dbg_小满').sitK.x>.9`, 5000)); await A.js(`__hd.folk.emote('dance')`); await sleep(700); await A.shot(OUT + '/so-7.jpg');
  await A.js(`__hd.enter('holdem')`); await until(A, '__hd.here&&!__hd.busy', 15000); ok('朋友进屋后名字停在那间屋', await until(B, `document.querySelector('.name.edge.on')?.textContent==='阿青'`, 6000)); await sleep(500); await B.shot(OUT + '/so-8.jpg');
  p = await B.js(`(()=>{const r=document.querySelector('.name.edge.on>b').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()`); await click(B, ...p); ok('点名字，进同一间屋同一桌', await until(B, `__hd.current?.table?.view?.players?.filter(p=>!p.bot).length===2`, 20000)); await sleep(900); await B.shot(OUT + '/so-9.jpg');
  const e = [...await A.js('__e'), ...await B.js('__e')]; ok('没有报错', !e.length, e.join(' | ').slice(0, 700));
} catch (e) { ok('脚本', false, e.stack); }
console.log(bad ? `${bad} 项没过` : '全部通过'); await A.close(); process.exit(bad ? 1 : 0);
