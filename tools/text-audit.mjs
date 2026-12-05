// 文字检查：逐页逐状态列出可见文字的字体、字号、颜色，标出“系统默认字体”和“太小的字”。
// 用法: node tools/text-audit.mjs [首页地址] [游戏: yaoshan|holdem|tavern|bazaar|undercover|home|all] [输出目录]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/';
const ONLY = process.argv[3] || 'all';
const OUT = process.argv[4];

const SCAN = `(() => {
  const out = [];
  const sys = /^(-apple-system|system-ui|BlinkMacSystemFont|"?PingFang|"?Hiragino Sans|"?Microsoft YaHei|sans-serif|Arial|Helvetica)/i;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n.nodeValue.replace(/\\s+/g, ' ').trim();
    if (!t) continue;
    const el = n.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (cs.visibility === 'hidden' || +cs.opacity === 0 || r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > innerHeight) continue;
    let hidden = false; for (let p = el; p; p = p.parentElement) { const s = getComputedStyle(p); if (s.display === 'none' || +s.opacity === 0) { hidden = true; break; } }
    if (hidden) continue;
    const fam = cs.fontFamily.split(',')[0].trim();
    const size = parseFloat(cs.fontSize);
    const where = (el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : ''));
    const par = el.parentElement; const pw = par ? (par.id ? '#' + par.id : par.tagName.toLowerCase() + (par.className && typeof par.className === 'string' ? '.' + par.className.trim().split(/\\s+/)[0] : '')) : '';
    out.push({ t: t.slice(0, 18), where: pw + ' > ' + where, fam, size, w: cs.fontWeight, sys: sys.test(fam) });
  }
  return JSON.stringify(out);
})()`;

const clickText = (t) => `(() => { const x = [...document.querySelectorAll('button')].find(e => e.textContent.includes(${JSON.stringify(t)})); if (x) x.click(); return !!x; })()`;
const close = "document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1";

const PLANS = {
  home: [['首页', null], ['首页·登录框', "document.querySelector('#acct')?.click(); 1"]],
  yaoshan: [
    ['入口', null],
    ['大厅', "document.querySelector('.g-go').click(); 1", 3500, async (b) => { for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(700); } }],
    ['大厅·肖像框', "document.querySelector('#myFace')?.click(); 1"],
    ['选天赋', `${close}; (() => { const a = document.querySelector('#adv'); if (a && !a.checked) a.click(); })(); setTimeout(() => document.querySelector('#go')?.click(), 600); 1`, 3000],
    ['牌桌', "document.querySelector('.t-card:not(:disabled)')?.click(); 1", 5000],
    ['牌桌·规则', "document.querySelector('#btnRules')?.click(); 1"],
    ['牌桌·设置', `${close}; document.querySelector('#btnSet')?.click(); 1`],
  ],
  holdem: [
    ['入口', null],
    ['大厅', "document.querySelector('.g-go').click(); 1", 3500, async (b) => { for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.h-face[data-empty]')?.click(); 1"); await sleep(400); await b.js("[...document.querySelectorAll('[data-k]')].find(e => e.dataset.k === 'bot')?.click(); 1"); await sleep(800); } }],
    ['牌桌', "document.querySelector('#go')?.click(); 1", 6000],
    ['牌桌·规则', "document.querySelector('#btnRules')?.click(); 1"],
    ['牌桌·设置', `${close}; document.querySelector('#btnSet')?.click(); 1`],
  ],
  tavern: [
    ['入口', null],
    ['大厅', "document.querySelector('.g-go').click(); 1", 3500, async (b) => { for (let k = 0; k < 2; k++) { await b.js(clickText('机器人')); await sleep(800); } }],
    ['牌桌', `(() => { const x = document.querySelector('#go:not([disabled])') || [...document.querySelectorAll('button:not([disabled])')].find(e => /^开局/.test(e.textContent.trim())); x && x.click(); })(); 1`, 6000],
    ['牌桌·规则', "document.querySelector('#btnRules')?.click(); 1"],
    ['牌桌·设置', `${close}; document.querySelector('#btnSet')?.click(); 1`],
  ],
  bazaar: [
    ['入口', null],
    ['大厅', "document.querySelector('.g-go').click(); 1", 3500, async (b) => { for (let k = 0; k < 2; k++) { await b.js("document.querySelector('.addbot')?.click(); 1"); await sleep(800); } }],
    ['牌桌', "document.querySelector('#go')?.click(); 1", 8000],
    ['牌桌·规则', "document.querySelector('#btnRules')?.click(); 1"],
    ['牌桌·设置', `${close}; document.querySelector('#btnSet')?.click(); 1`],
  ],
  undercover: [
    ['入口', null],
    ['大厅', "document.querySelector('.g-go').click(); 1", 3500, async (b) => { for (let k = 0; k < 3; k++) { await b.js("document.querySelector('.crate.addbot')?.click(); 1"); await sleep(600); } }],
    ['大厅·选词', "document.querySelector('#catBtn')?.click(); 1"],
    ['牌桌', `${close}; document.querySelector('#go')?.click(); setTimeout(() => document.querySelector('#wcard')?.click(), 1500); 1`, 6000],
    ['牌桌·规则', "document.querySelector('#btnRules')?.click(); 1"],
    ['牌桌·设置', `${close}; document.querySelector('#btnSet')?.click(); 1`],
  ],
};

const games = ONLY === 'all' ? Object.keys(PLANS) : [ONLY];
for (const g of games) {
  const b = await launch({});
  try {
    const url = g === 'home' ? HOME : `${HOME}games/${g}/?as=${encodeURIComponent('阿岚')}`;
    await b.goto(url, 4000);
    await b.js("Object.keys(localStorage).length; for (const k of ['yaoshan-rules-seen2']) localStorage.setItem(k, '1'); " + close);
    for (const [label, action, wait = 900, after] of PLANS[g]) {
      if (action) { await b.js(action).catch(() => {}); await sleep(wait); }
      if (after) await after(b);
      const rows = JSON.parse(await b.js(SCAN));
      const sys = rows.filter((r) => r.sys), small = rows.filter((r) => r.size < 12);
      const sizes = {}; for (const r of rows) sizes[Math.round(r.size)] = (sizes[Math.round(r.size)] || 0) + 1;
      console.log(`\n【${g} · ${label}】${rows.length} 段文字；字号分布 ${JSON.stringify(sizes)}`);
      for (const r of sys) console.log(`  系统字体  ${r.size}px ${r.w}  ${r.where}  「${r.t}」`);
      for (const r of small.filter((r) => !r.sys)) console.log(`  太小      ${r.size}px ${r.fam}  ${r.where}  「${r.t}」`);
      if (OUT) await b.shot(`${OUT}/text-${g}-${label.replace(/·/g, '-')}.jpg`);
    }
  } catch (e) { console.log(g, 'ERROR', e.message.slice(0, 200)); }
  finally { await b.close(); }
}
