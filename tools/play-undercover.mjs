// 谁是卧底 · 四个真人身份走完一整局（发词 → 描述 → 投票 → 平票加赛 → 出局 → 结算 → 换类别再开），沿途截图、收集页面报错。
// 用法: node tools/play-undercover.mjs <截图目录> [首页地址]
import { launch, sleep } from './cdp.mjs';
const OUT = process.argv[2] || '/tmp';
const HOME = process.argv[3] || 'http://localhost:8781/';
const G = `${HOME}games/undercover/`;
const NAMES = ['阿岚', '小满', '老周', '桃子'];
const SIZES = [[1280, 800], [390, 844], [390, 844], [1280, 800]];
const SAYS = { 阿岚: '早上常喝', 小满: '白色的', 老周: '热的更好', 桃子: '超市有卖' };

const errs = [];
const bs = [];
for (let k = 0; k < 4; k++) {
  const [w, h] = SIZES[k];
  const b = await launch({ width: w, height: h, scale: w < 700 ? 2 : 1 });
  b.name = NAMES[k]; b.tag = w < 700 ? 'm' : 'd';
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message||e)));addEventListener('unhandledrejection',e=>__errs.push('rej '+String(e.reason&&e.reason.message||e.reason)));const ce=console.error;console.error=(...a)=>{__errs.push(a.map(String).join(' '));ce(...a)};localStorage.setItem('undercover-rules-seen','1');` });
  bs.push(b);
}
const [H] = bs;
const shot = async (b, label) => { const f = `${OUT}/${label}-${b.tag}.jpg`; await b.shot(f); return f; };
const V = (b) => b.js('JSON.stringify(window.__uc && window.__uc.view())').then((s) => JSON.parse(s || 'null'));
const until = async (b, test, ms = 20000, what = '') => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await V(b); if (v && test(v)) return v; await sleep(250); } throw new Error(`等不到：${what}`); };
const grab = async () => { for (const b of bs) { const e = await b.js('JSON.stringify(window.__errs||[])').catch(() => '[]'); for (const x of JSON.parse(e)) errs.push(`${b.name}: ${x}`); await b.js('window.__errs=[];1').catch(() => {}); } };

try {
  // 入口
  await H.goto(`${G}?as=${encodeURIComponent(NAMES[0])}&debug=1`, 4500);
  await shot(H, '01-gate');
  const M = bs[1];
  await M.goto(`${G}?as=${encodeURIComponent('看门的')}&debug=1`, 4500);
  await shot(M, '01-gate');
  // 开一桌
  await H.js("document.querySelector('.g-go').click(); 1");
  const v0 = await until(H, (v) => v.phase === 'lobby', 20000, '房主大厅');
  const ROOM = v0.room;
  console.log('房间', ROOM);
  for (let k = 1; k < 4; k++) await bs[k].goto(`${G}?room=${ROOM}&as=${encodeURIComponent(NAMES[k])}&debug=1`, 300);
  await until(H, (v) => v.players.length === 4 && v.players.every((p) => p.online), 40000, '四人入座');
  await sleep(1500);
  await shot(H, '02-lobby'); await shot(M, '02-lobby');
  // 选类别：点“词”牌，选饮品
  await H.js("document.querySelector('#catBtn').click(); 1"); await sleep(600);
  await shot(H, '03-cats');
  await H.js("document.querySelector('#catList button[data-c=drink]').click(); 1"); await sleep(900);
  await until(M, (v) => v.cfg.cat === 'drink', 8000, '加入者看到类别');
  await shot(M, '03-lobby-cat');
  // 开局
  await H.js("document.querySelector('#go').click(); 1");
  await until(H, (v) => v.phase === 'speak', 8000, '开局');
  await sleep(1800);
  await shot(H, '04-deal'); await shot(M, '04-deal');
  // 各自翻开词卡看一眼
  for (const b of bs) await b.js("document.querySelector('#wcard')?.click(); 1");
  await sleep(800);
  await shot(H, '05-word'); await shot(M, '05-word');
  const words = [];
  for (const b of bs) { const v = await V(b); words.push(`${b.name}:${v.players[v.me].word || '（空）'}`); }
  console.log('词', words.join(' '));

  // 描述一轮：轮到谁，谁在自己页面里打一句、点“说完了”
  const speakAll = async (label) => {
    let shotTaken = false;
    for (let g = 0; g < 12; g++) {
      const v = await V(H);
      if (v.phase !== 'speak') return;
      const who = v.players[v.speaker].name;
      const b = bs.find((x) => x.name === who);
      await until(b, (x) => x.phase === 'speak' && x.speaker === x.me, 10000, `${who} 轮到`);
      await sleep(400);
      if (!shotTaken && b.tag === 'm') { await b.js(`(() => { const i = document.querySelector('#sayIn'); i.value = ${JSON.stringify(SAYS[who])}; i.dispatchEvent(new Event('input')); })(); 1`); await sleep(300); await shot(b, `${label}-myturn`); shotTaken = true; }
      await b.js(`(() => { const i = document.querySelector('#sayIn'); i.value = ${JSON.stringify(SAYS[who])}; i.dispatchEvent(new Event('input')); document.querySelector('#sayf').requestSubmit(); })(); 1`);
      await until(H, (x) => x.phase !== 'speak' || x.speaker !== v.speaker || x.pos !== v.pos, 8000, '下一位');
      await sleep(500);
    }
  };
  const voteBy = async (plan) => {
    for (const [from, to] of plan) {
      const b = bs.find((x) => x.name === from);
      const v = await until(b, (x) => x.phase === 'vote', 8000, `${from} 投票阶段`);
      const t = v.players.findIndex((p) => p.name === to);
      await b.js(`document.querySelector('.seat[data-i="${t}"] .por').click(); 1`);
      await sleep(500);
    }
  };
  await speakAll('06');
  await until(H, (v) => v.phase === 'vote', 8000, '进投票');
  await sleep(1200);
  await shot(H, '07-vote'); await shot(M, '07-vote');
  // 制造平票：阿岚、小满各两票
  await voteBy([['阿岚', '小满'], ['小满', '阿岚'], ['老周', '阿岚']]);
  await sleep(600);
  await shot(M, '07-vote-picked');
  await voteBy([['桃子', '小满']]);
  const vt = await until(H, (v) => v.phase === 'reveal', 8000, '开票');
  console.log('第一轮结果', JSON.stringify(vt.result.tie), vt.result.out);
  await sleep(3000);
  await shot(H, '08-tie'); await shot(M, '08-tie');
  await H.js("document.querySelector('#next').click(); 1");
  await until(H, (v) => v.phase === 'speak' && v.tie, 8000, '加赛描述');
  await sleep(900);
  await shot(H, '09-tie-speak'); await shot(M, '09-tie-speak');
  await speakAll('09b');
  await until(H, (v) => v.phase === 'vote', 8000, '加赛投票');
  // 加赛只能投平票的人：把平票里的平民投出去，好让对局往下走
  const roles = JSON.parse(await H.js('JSON.stringify(window.__uc.state().players.map(p => p.role))'));
  const victim = roles[0] === 'civ' ? '阿岚' : '小满', other = victim === '阿岚' ? '小满' : '阿岚';
  await voteBy([[victim, other], [other, victim], ['老周', victim], ['桃子', victim]]);
  const v2 = await until(H, (v) => v.phase === 'reveal' || v.phase === 'over', 8000, '加赛结果');
  console.log('加赛出局', v2.players[v2.result.out]?.name, v2.result.role);
  await sleep(3800);
  await shot(H, '10-out'); await shot(M, '10-out');
  // 往后几轮：投给场上第一个还活着的“别人”，直到结束
  for (let r = 0; r < 6; r++) {
    let v = await V(H);
    if (v.phase === 'over') break;
    if (v.phase === 'reveal') { await H.js("document.querySelector('#next').click(); 1"); await until(H, (x) => x.phase === 'speak', 8000, '下一轮'); }
    await speakAll(`11-${r}`);
    v = await until(H, (x) => x.phase === 'vote', 8000, '投票');
    const live = v.players.map((p, i) => (p.alive ? i : -1)).filter((i) => i >= 0);
    const target = live[live.length - 1];
    const plan = live.map((i) => [v.players[i].name, v.players[i === target ? live[0] : target].name]);
    await voteBy(plan);
    await until(H, (x) => x.phase === 'reveal' || x.phase === 'over', 8000, '开票');
    await sleep(800);
  }
  const vo = await until(H, (v) => v.phase === 'over', 8000, '结束');
  await sleep(4500);
  console.log('胜方', vo.winner, '词', JSON.stringify(vo.words));
  await shot(H, '12-over'); await shot(M, '12-over');
  // 换类别再开：动物
  await H.js("document.querySelector('#catBtn').click(); 1"); await sleep(500);
  await H.js("document.querySelector('#catList button[data-c=animal]').click(); 1"); await sleep(900);
  await shot(H, '13-over-cat');
  await H.js("document.querySelector('#again').click(); 1");
  const vn = await until(M, (v) => v.phase === 'speak' && v.gameNo === 2, 10000, '第二局');
  console.log('第二局类别', vn.cat);
  await sleep(1800);
  await shot(H, '14-game2'); await shot(M, '14-game2');
  // 换游戏按钮：只有房主有，点开菜单
  const party = await H.js("(() => { const b = document.querySelector('.party-btn'); if (!b) return 'no-btn'; b.click(); return 'ok'; })()");
  await sleep(600);
  const menu = await H.js("JSON.stringify({ on: !!document.querySelector('.party-pick.on'), items: [...document.querySelectorAll('.party-pick button')].map(b => b.textContent.trim()) })");
  const guestBtn = await M.js("!!document.querySelector('.party-btn')");
  console.log('换游戏', party, menu, '加入者有按钮', guestBtn);
  await shot(H, '15-party');
  await grab();
} catch (e) {
  console.log('ERROR', e.message);
  for (const b of bs) await shot(b, `zz-fail-${b.name}`).catch(() => {});
  await grab();
} finally {
  console.log(errs.length ? `页面报错 ${errs.length}：\n${errs.slice(0, 20).join('\n')}` : '页面无报错');
  for (const b of bs) await b.close();
}
