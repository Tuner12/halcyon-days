// 村民的脑子：只看自己那份局面（v = viewFor），知道自己的词和大家说过的话，不知道别人的词。
import { CATS } from './words.js?v=20261205221844';
import { CLUES } from './clues.js';
const rnd = (n) => Math.floor(Math.random() * n), pick = (a) => a[rnd(a.length)], bare = (s) => String(s || '').replace(/[\s，。、？！,.?!~…“”"']/g, '');
const BANK = {}; for (const [c, L] of Object.entries(CLUES)) { const all = [...new Set(CATS.find((k) => k.id === c).pairs.flat())]; BANK[c] = L.map(([t, w]) => ({ t, w: new Set(w[0] === '*' ? all.filter((x) => !w.includes('-' + x)) : w) })); }
export const FILL = ['我想说的被抢先了', '跟前面几位差不多', '你们一听就懂', '我家里好像也有', '小时候就认识它', '不好形容，反正我喜欢', '想到它我就想笑', '说多了怕露馅'];
// 话说完了就接别人的茬：先挑自己听着顺耳的
const ECHO = [(n) => `同意${n}`, (n) => `${n}那句说到点上了`, (n) => `和${n}想的一样`, (n) => `${n}说得比我好`, (n) => `${n}先说了，我也是`], echoed = (t) => /^同意|那句说到点上了$|^和.+想的一样$|说得比我好$|先说了，我也是$/.test(t);
export const linesFor = (cat, word) => (BANK[cat] || []).filter((e) => e.w.has(word));
const partners = (cat, w) => (CATS.find((c) => c.id === cat)?.pairs || []).filter((p) => p.includes(w)).map((p) => (p[0] === w ? p[1] : p[0]));
const grams = (s) => { const b = bare(s), o = new Set(); for (let i = 0; i < b.length - 1; i++) o.add(b.slice(i, i + 2)); return o; };
// 听到一句话，对上词库里最像的那句；朋友自己打的字靠相同的两字词来认
const memo = new Map();
function hear(cat, text) { const k = cat + text; if (!memo.has(k)) { if (memo.size > 4000) memo.clear(); memo.set(k, match(cat, text)); } return memo.get(k); }
function match(cat, text) {
  const L = BANK[cat] || [], hit = L.find((e) => e.t === text); if (hit) return { e: hit, k: 1 }; const g = grams(text); if (!g.size) return null; let best = null, top = .3;
  for (const e of L) { const h = e.g ||= grams(e.t); let n = 0; for (const x of g) if (h.has(x)) n++; const s = 2 * n / (g.size + h.size); if (s > top) { top = s; best = e; } } return best && { e: best, k: Math.min(1, top + .2) };
}
// 这句话对这个词通不通：负的是通，越具体越可信；正的是不通
function odd(cat, word, text) { if (!text) return .25; if (FILL.includes(text) || echoed(text)) return .4; const m = hear(cat, text); if (!m) return .2; return m.k * (m.e.w.has(word) ? -(.15 + 1.5 / m.e.w.size) : m.e.w.size > 16 ? .6 : 1); }
const heard = (v, but = -1) => v.players.flatMap((p, i) => (i === but ? [] : (p.hist || []).map((h) => ({ i, text: h.text }))));
// 大家说的多半是哪个词：自己的，还是跟它很像的另一个
function belief(v) {
  const w = v.players[v.me].word, H = heard(v, v.me), sum = (x) => H.reduce((s, h) => s + odd(v.cat, x, h.text), 0); if (!w) { const all = [...new Set((CATS.find((c) => c.id === v.cat)?.pairs || []).flat())].map((x) => [x, sum(x) + Math.random() * .3]).sort((a, b) => a[1] - b[1]); return { word: H.length ? all[rnd(Math.min(2, all.length))][0] : '', me: false }; }
  let best = w, s = sum(w) - 1.4; for (const p of partners(v.cat, w)) { const q = sum(p); if (q < s) { s = q; best = p; } } return { word: best, me: best !== w };
}
function echo(v, word, said) {
  const like = heard(v, v.me).filter((h) => h.text && !echoed(h.text) && !FILL.includes(h.text)).map((h) => [h.i, odd(v.cat, word, h.text) + Math.random() * .4]).sort((a, b) => a[1] - b[1]).slice(0, 4), out = like.flatMap(([i]) => ECHO.map((f) => f(v.players[i].name))).filter((t) => !said.has(t) && [...t].length <= 18); return out.length ? pick(out) : '';
}
export function describe(v) {
  const w = v.players[v.me].word, said = new Set(heard(v).map((h) => h.text)), b = belief(v), free = (L) => L.filter((e) => !said.has(e.t)); let L = free(linesFor(v.cat, w || b.word));
  if (b.me) { const both = L.filter((e) => e.w.has(b.word)); if (both.length) L = both; }
  if (!L.length && !w) L = free(BANK[v.cat] || []).sort((a, c) => c.w.size - a.w.size).slice(0, 8); if (!L.length) return echo(v, w || b.word, said) || pick(FILL.filter((t) => !said.has(t))) || '';
  // 头一轮说得宽一点，后面慢慢具体；太具体的等于把词告诉卧底
  const want = v.round <= 1 ? 9 : v.round === 2 ? 6 : 4, c = L.map((e) => [e.t, Math.abs(Math.min(e.w.size, 16) - want) + Math.random() * 9]).sort((a, d) => a[1] - d[1]); return c[0][0];
}
const DOUBT = [(t) => `“${t}”？不像`, (t) => `“${t}”？我愣了一下`, (t) => `“${t}”，说的是别的吧`, (t) => `“${t}”？我可不同意`], VAGUE = ['说得太含糊了', '光说些谁都能说的', '绕来绕去没说清'], HUNCH = ['笑得有点心虚', '眼神飘来飘去', '说完就低头喝茶', '直觉，别问', '说话前想太久了'];
export function accuse(v) {
  const b = belief(v), word = b.word || v.players[v.me].word, c = v.cands.filter((t) => t !== v.me && v.players[t].alive); if (!c.length) return null;
  const s = c.map((t) => { const H = (v.players[t].hist || []).map((h) => ({ text: h.text, o: odd(v.cat, word, h.text) })); return { t, H, s: H.reduce((a, h) => a + h.o, 0) / Math.sqrt(H.length || 1) + (Math.random() - .5) * 1.1 }; }).sort((a, d) => d.s - a.s)[0], worst = s.H.sort((a, d) => d.o - a.o)[0];
  const why = worst && worst.o >= .5 && [...worst.text].length <= 11 ? pick(DOUBT)(worst.text) : worst && (!worst.text || FILL.includes(worst.text)) ? pick(VAGUE) : pick(HUNCH); return { type: 'vote', target: s.t, why };
}
