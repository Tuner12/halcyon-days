// 一张桌子：房主的浏览器当裁判，其他人只收自己看得到的那份。规则引擎换谁都行。
import { listen, send, connect } from './bus.js';
import { me, store } from '../core/me.js';
import * as town from './town.js';
const pick = (a) => a[Math.floor(Math.random() * a.length)];
export class Table {
  // spec: { place, prefix, engine:{newGame,act,viewFor,botMove,MAX_P}, bots:[[名字,长相]], actor(st) 轮到谁, after(st) 自动下一步 }
  constructor(spec, townCode) { this.spec = spec; this.code = spec.prefix + townCode; this.at(+sessionStorage.getItem(`hd-tbl-${this.code}`) || 1); this.busy = 0; this.offs = []; this.seen = new Map(); this.off = new Map(); this.closed = false; this.onView = this.onNote = this.onClose = () => {}; }
  // 第几桌；记在这个标签页里，刷新后回到原来那桌
  at(n) { this.n = n; sessionStorage.setItem(`hd-tbl-${this.code}`, n); town.state.tbl = n; this.room = this.code + (n > 1 ? n : ''); this.key = `hd-table-${this.room}`; }
  hostHere() { return town.hostOf(this.spec.place, this.n); }
  // 这桌坐满了真人：去下一桌，没人开就自己开
  next() { for (const f of this.offs) f(); this.offs = []; clearInterval(this.beat); this.host = undefined; if (this.n >= 6) { this.onNote('都坐满了'); this.leave(); return this.onClose(); } this.at(this.n + 1); this.onNote(`前面坐满了，这是第${' 二三四五六'[this.n - 1]}桌`); this.start(); }
  ident() { return { name: me.name || '客人', av: me.who, stars: 0 }; }
  start() {
    const other = this.hostHere(); this.offs.push(listen(`${this.room}/p/${me.id}`, (m) => this.fromHost(m))); connect().catch(() => {});
    const kept = this.restore(), begin = () => { const h = this.hostHere(); if (h) this.beGuest(h.id); else this.beHost(kept); this.beat = setInterval(() => this.tick(), 1000); };
    if (other || kept || town.settled()) return begin(); const t0 = Date.now(), w = setInterval(() => { if (this.closed) return clearInterval(w); if (town.settled() || this.hostHere() || Date.now() - t0 > 4000) { clearInterval(w); begin(); } }, 120);
  }
  restore() { try { const s = JSON.parse(store.getItem(this.key)); if (s && s.hostId === me.id && Date.now() - s.savedAt < 2 * 3600e3 && s.phase !== 'lobby') return s; } catch {} return null; }
  // —— 房主 ——
  beHost(st) {
    this.host = true; this.hostId = me.id; const E = this.spec.engine; this.st = st || E.newGame(this.room, me.id); this.st.hostId = me.id;
    this.up ||= listen(`${this.room}/up`, (m) => m.from && this.fromGuest(m.from, m)); this.offs.push(() => { this.up?.(); this.up = null; });
    for (const p of this.st.players) if (p.id !== me.id && !p.bot) { this.seen.set(p.id, Date.now()); }
    E.act(this.st, me.id, { type: 'join', ...this.ident() }); if (!st) while (this.st.players.length < (this.spec.fill || E.MAX_P)) this.addBot(true); this.share();
  }
  addBot(quiet) {
    const used = new Set(this.st.players.map((p) => p.av)), free = this.spec.bots.filter(([, w]) => !used.has(w)), [name, av] = pick(free.length ? free : this.spec.bots);
    this.spec.engine.act(this.st, 'bot_' + Math.random().toString(36).slice(2, 8), { type: 'join', name, av, stars: 0 }); if (!quiet) this.share();
  }
  dropBot(i) { const p = this.st.players[i]; if (p?.bot && this.st.phase === 'lobby') { this.spec.engine.act(this.st, me.id, { type: 'kick', id: p.id }); this.share(); } }
  // 来了新朋友：没开局就让一位村民起身；开了局就接手村民手里的牌
  seat(id, m) {
    const S = this.st, E = this.spec.engine, d = { name: String(m.name || '').slice(0, 10), av: String(m.av || ''), stars: 0 }; if (S.players.some((p) => p.id === id)) { E.act(S, id, { type: 'join', ...d }); return true; }
    if (S.phase === 'lobby') { const b = S.players.findIndex((p) => p.bot); if (S.players.length >= E.MAX_P && b < 0) return false; if (b >= 0 && S.players.length >= (this.spec.fill || E.MAX_P)) E.act(S, me.id, { type: 'kick', id: S.players[b].id }); return !E.act(S, id, { type: 'join', ...d }); }
    const b = S.players.find((p) => p.bot && p.alive !== false) || S.players.find((p) => p.bot); if (!b) return false; Object.assign(b, { id, bot: false, online: true, ...d }); return true;
  }
  fromGuest(id, m) {
    if (!this.host || (m.to && m.to !== me.id)) return; const p = this.st.players.find((q) => q.id === id); this.seen.set(id, Date.now());
    if (m.t === 'hello') { if (!this.seat(id, m)) this.tell(id, { t: 'full' }); return this.share(); }
    if (p && p.online === false) { p.online = true; this.off.delete(id); this.share(); }
    if (m.t === 'act' && p) this.do(id, m.a);
    if (m.t === 'bye' && p) { this.stand(p); this.share(); }
  }
  stand(p) { if (this.st.phase === 'lobby') { this.spec.engine.act(this.st, me.id, { type: 'kick', id: p.id }); this.addBot(true); } else { p.id = 'bot_' + p.id.slice(-6) + Math.random().toString(36).slice(2, 5); p.bot = true; p.online = true; } }
  do(id, a) { const e = this.spec.engine.act(this.st, id, a); if (e) { if (id === me.id) this.onNote(e); else if (!id.startsWith('bot_')) this.tell(id, { t: 'note', text: e }); return; } this.share(); }
  share() {
    if (!this.host || this.closed) return; const S = this.st, E = this.spec.engine; try { store.setItem(this.key, JSON.stringify({ ...S, savedAt: Date.now() })); } catch {}
    for (const p of S.players) if (p.id !== me.id && !p.bot) this.tell(p.id, { t: 'view', v: E.viewFor(S, p.id) }); this.show(E.viewFor(S, me.id)); this.drive();
  }
  // 村民思考、掉线代打、自动发下一轮；都等桌上动画演完
  drive() {
    if (!this.host || this.think || this.closed) return; const S = this.st, act = this.spec.actor(S), auto = this.spec.after?.(S), p = S.players[act], late = p && p.online === false && Date.now() - (this.off.get(p.id) || 0) > 8000;
    if (!auto && !(p && (p.bot || late))) return; const k = S.ev?.k, hold = Math.max(0, this.busy - Date.now()) + (auto ? auto.wait : 700 + Math.random() * 900) * (this.fast || 1);
    this.think = setTimeout(() => { this.think = null; if (this.closed || S !== this.st) return; if (S.ev?.k !== k || this.busy > Date.now()) return this.drive(); try { if (auto) this.do(me.id, auto.act); else { const a = this.spec.engine.botMove(this.spec.engine.viewFor(S, p.id)); if (a) this.do(p.id, a); } } catch (e) { console.error(e); } }, hold);
  }
  // —— 客人 ——
  beGuest(hostId) { this.host = false; this.hostId = hostId; this.st = null; this.got = 0; this.waitFrom = Date.now(); this.hello(); }
  hello() { send(`${this.room}/up`, { t: 'hello', from: me.id, to: this.hostId, ...this.ident() }); this.helloAt = Date.now(); }
  fromHost(m) {
    if (this.closed) return; if (m.t === 'take' && m.st) { const S = m.st; this.beHost(S); return; } if (this.host) return; if (m.t === 'move') return m.to === me.id ? null : this.beGuest(m.to);
    if (m.h && m.h !== this.hostId) { if (this.hostHere()?.id === this.hostId) return; this.hostId = m.h; } this.got = Date.now();   // 只听自己这桌房主的
    if (m.t === 'view') this.show(m.v); else if (m.t === 'note') this.onNote(m.text); else if (m.t === 'full') this.next();
  }
  tick() {
    const now = Date.now();
    if (this.host) {
      const o = this.hostHere(); // 两个人各开了一桌（几乎同时进门、断过网）：排在后面的那桌连人一起并过去；正打着、又有真人陪的，等打完再并
      if (o && this.rank(o) < this.rank({ id: me.id, phase: this.st.phase, n: this.guests().length + 1 }) && (!this.guests().length || /^(lobby|over|done|end)/.test(this.st.phase))) { this.move(o.id); this.up?.(); this.up = null; return this.beGuest(o.id); }
      let ch = false; for (const p of this.st.players) if (p.id !== me.id && !p.bot) { const on = now - (this.seen.get(p.id) || 0) < 12000; if ((p.online !== false) !== on) { p.online = on; ch = true; if (!on) this.off.set(p.id, now); } }
      if (ch) this.share(); else { if (now - (this.pulse || 0) > 3000) { this.pulse = now; for (const p of this.st.players) if (p.id !== me.id && !p.bot) this.tell(p.id, { t: 'view', v: this.spec.engine.viewFor(this.st, p.id) }); } this.drive(); }
    } else if (!this.got) { if (now - this.helloAt > 1500) this.hello(); if (now - this.waitFrom > 14000) this.orphan(); }
    else { if (now - (this.pinged || 0) > 4000) { this.pinged = now; send(`${this.room}/up`, { t: 'ping', from: me.id }); } if (now - this.got > 20000) this.orphan(); }
  }
  guests() { return this.st.players.filter((p) => p.id !== me.id && !p.bot && p.online !== false); }
  rank(t) { return (t.n > 1 ? '0' : '1') + (/^(lobby|over|done|end)/.test(t.phase) ? '1' : '0') + t.id; }   // 小的留下：有真人陪 > 正打着 > 编号小
  move(to) { for (const p of this.guests()) if (p.id !== to) this.tell(p.id, { t: 'move', to }); }   // 换房主了，告诉桌上其他人去找谁
  tell(id, m) { send(`${this.room}/p/${id}`, { ...m, h: me.id }); }
  orphan() { // 房主不见了：还在屋里、编号最小的人重新开桌
    const o = this.hostHere(); if (o) return this.beGuest(o.id); const ids = town.inside(this.spec.place, this.n).map((p) => p.id); if (ids.every((id) => id > me.id)) this.beHost(null); else { this.got = 0; this.waitFrom = Date.now(); }
  }
  // —— 共用 ——
  show(v) { v.mine = this.host; this.view = v; town.state.host = !!this.host; town.state.phase = v.phase; town.state.n = v.players.filter((p) => !p.bot).length; town.say(); this.onView(v); }
  act(a) { if (this.host) this.do(me.id, a); else send(`${this.room}/up`, { t: 'act', from: me.id, a }); }
  leave() {
    if (this.closed) return; this.closed = true; clearInterval(this.beat); clearTimeout(this.think);
    if (this.host === undefined) {} else if (this.host) { const S = this.st, heir = S.players.find((p) => p.id !== me.id && !p.bot && p.online !== false), mine = S.players.find((p) => p.id === me.id); if (heir) { if (S.phase === 'lobby') S.players = S.players.filter((p) => p !== mine); else if (mine) { mine.id = 'bot_' + Math.random().toString(36).slice(2, 8); mine.bot = true; } S.hostId = heir.id; this.move(heir.id); this.tell(heir.id, { t: 'take', st: S }); } store.removeItem(this.key); }
    else send(`${this.room}/up`, { t: 'bye', from: me.id });
    for (const f of this.offs) f(); this.up?.(); sessionStorage.removeItem(`hd-tbl-${this.code}`); Object.assign(town.state, { host: false, phase: '', n: 0, tbl: 1 });
  }
}
