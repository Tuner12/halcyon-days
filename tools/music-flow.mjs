// 盲咒整局 + 配乐记录：开一桌带两个机器人，自己用界面出牌，一直打到终局。
// 记下每次真正开始播放的曲子（文件名）和当时的分数，检查：大厅 → 战斗曲 → 有人到 6 分换紧张曲 → 终局按胜负放尾声。
// 用法: node tools/music-flow.mjs [首页地址] [输出目录]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/', OUT = process.argv[3];
const b = await launch({ width: 1280, height: 800 });
// 在页面脚本之前装好：给取回的 .m4a 记上文件名，播放时记录
const HOOK = `(() => {
  window.__music = [];
  const of = window.fetch;
  window.fetch = async (...a) => { const r = await of(...a); const u = String(a[0].url || a[0]); if (/\\.m4a/.test(u)) { const n = u.split('/').pop().replace(/\\.m4a.*/, ''); const ob = r.blob.bind(r); r.blob = async () => { const x = await ob(); x.__n = n; return x; }; } return r; };
  const names = new Map(), oc = URL.createObjectURL;
  URL.createObjectURL = (x) => { const u = oc(x); if (x && x.__n) names.set(u, x.__n); return u; };
  const op = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { const sc = [...document.querySelectorAll('.seat .gems, .opp .gems, .me .gems')].map(g => g.querySelectorAll('i.on').length).join(','); __music.push([Math.round(performance.now() / 1000), names.get(this.src) || this.src.slice(0, 30), sc]); return op.call(this); };
})()`;
const shot = (n) => OUT && b.shot(`${OUT}/mf-${n}.jpg`);
try {
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: HOOK });
  await b.goto(HOME + 'games/yaoshan/', 4000);
  await b.js("localStorage.setItem('yaoshan-rules-seen2','1'); localStorage.setItem('hd-music','1'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
  await b.js("(() => { const n = document.querySelector('.g-name'); if (n) { n.value = '阿岚'; n.dispatchEvent(new Event('input')); } document.querySelector('.g-go')?.click(); })(); 1"); await sleep(4000);
  for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(1200); }
  await b.js("(() => { const a = document.querySelector('#adv'); if (a && a.checked) a.click(); })(); 1"); await sleep(800);
  await shot('lobby');
  await b.js("document.querySelector('#go').click(); 1"); await sleep(3000);
  const t0 = Date.now();
  let rounds = 0, over = null;
  while (Date.now() - t0 < 20 * 60e3) {
    const st = JSON.parse(await b.js(`JSON.stringify({ over: !!document.querySelector('.overlay') && /获胜|胜/.test(document.querySelector('.overlay h2')?.textContent || ''), round: !!document.querySelector('.overlay'), h2: document.querySelector('.overlay h2')?.textContent || '', live: !!document.querySelector('.hand.live'), fx: !!document.querySelector('#vfx .fx-card') })`));
    if (st.over) { over = st.h2; await sleep(9000); await shot('over'); break; }
    if (st.round) { rounds++; await sleep(2500); if (rounds === 1) await shot('round'); await b.js("document.querySelector('#nextR')?.click(); 1"); await sleep(2500); continue; }
    if (st.live && !st.fx) {
      const r = await b.js(`(() => { const ok = [...document.querySelectorAll('.slot.playable')]; const casted = !document.querySelector('#endT').disabled;
        if (!ok.length || (casted && Math.random() < .5)) { document.querySelector('#endT').click(); return 'end'; }
        const sure = ok.filter(s => s.querySelector('.may.sure')); const pick = sure[0] || ok[Math.floor(Math.random() * ok.length)];
        pick.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1 })); pick.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 }));
        return 'cast'; })()`);
      if (r === 'cast') { await sleep(250); await b.js("document.querySelector('#castT')?.click(); 1"); await sleep(3000); } else await sleep(1200);
      continue;
    }
    await sleep(500);
  }
  const log = await b.js('JSON.stringify(window.__music)');
  console.log('终局', over, '轮数', rounds, '用时', Math.round((Date.now() - t0) / 1000) + 's');
  for (const [t, n, sc] of JSON.parse(log)) console.log(`  ${t}s  ${n}  ${sc}`);
} finally { await b.close(); }
