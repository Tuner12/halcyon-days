// 抢铃的桌子：谁先拍不看谁的消息先到，看各人自己量的反应时间。
//   量：牌在自己屏幕上露出正面那一刻起，到手按下去（shown / press）。
//   等：房主收到第一声后，等到“还没拍的远方玩家就算更快，铃声也该到了”才判（judge）。
//   翻牌也归房主把关：上一张演完、再隔一拍才许翻，越往后越快；轮到真人他不动，过一会儿替他翻。
import { Table } from '../../net/table.js';
import { send } from '../../net/bus.js';
import { me } from '../../core/me.js';
import { botReact, fiveOf, MIN_RT } from '../../../games/bazaar/engine.js';
export const SHOW = 110;                                  // 开始翻到露出正面，毫秒
const HOLD = 1300, pace = (S) => 1180 - 380 * Math.min(1, S.flips / 70);
export class BellTable extends Table {
  faces = []; pressed = -1; sent = new Map(); rtt = new Map(); pings = []; pend = new Map(); flipAt = 0; first = 0;
  // —— 自己这边：牌露脸、拍铃 ——
  shown(ver) { if (this.faces.at(-1)?.ver >= ver) return; this.faces.push({ ver, at: performance.now() }); if (this.faces.length > 4) this.faces.shift(); if (this.host) this.watch(ver); }
  fresh() { this.faces = []; this.pressed = -1; this.drop(); }
  press() {
    const now = performance.now(); let k = this.faces.length - 1; if (k < 0 || this.pressed === this.faces[k].ver) return false; this.pressed = this.faces[k].ver;
    if (k > 0 && now - this.faces[k].at < MIN_RT) k--;    // 新的一张刚露脸手就到了：他看的是上一张桌面
    this.act({ type: 'ring', ver: this.faces[k].ver, rt: now - this.faces[k].at }); return true;
  }
  // —— 村民：和房主同时看到牌，各按各的眼力拍 ——
  drop() { for (const p of this.pend.values()) clearTimeout(p.t); this.pend.clear(); }
  watch(ver) {
    const S = this.st; if (S.phase !== 'play' || S.ver !== ver) return; const five = fiveOf(S.players);
    for (const p of S.players) if (p.bot && p.alive) {
      const o = this.pend.get(p.id); if (o && o.five && o.five === five) { o.ver = ver; continue; } if (o) clearTimeout(o.t); this.pend.delete(p.id);
      const rt = botReact(S.players, p.av); if (rt == null) continue; const q = { ver, five }; this.pend.set(p.id, q);
      q.t = setTimeout(() => { this.pend.delete(p.id); const s = this.faces.find((x) => x.ver === q.ver); if (!s || this.closed || !p.bot || S !== this.st || S.phase !== 'play' || S.ver - q.ver > 1) return; this.do(p.id, { type: 'ring', ver: q.ver, rt: Math.max(MIN_RT + 20, performance.now() - s.at) }); }, rt);
    }
  }
  // —— 房主 ——
  beHost(st) { if (st) st.ring = null; this.first = 0; super.beHost(st); }
  do(id, a) {
    const S = this.st; if (a.type === 'flip') { if (S.phase !== 'play' || S.players[S.turn]?.id !== id) return; if (!this.ready) { this.eager = S.ev.k; clearTimeout(this.think); this.think = null; return this.drive(); } }
    if (a.type === 'resolve') { this.drop(); this.first = 0; } if (a.type === 'start') this.fresh();
    if (a.type === 'flip') this.flipAt = Date.now(); super.do(id, a);
  }
  share() { const v = this.st?.ver; if (v && !this.sent.has(v)) { this.sent.set(v, Date.now()); if (this.sent.size > 30) this.sent.delete(this.sent.keys().next().value); } super.share(); }
  drive() {
    if (!this.host || this.closed) return; const S = this.st; if (S.phase !== 'play') { clearTimeout(this.think); this.think = null; return; } if (S.ring) return this.judge();
    const p = S.players[S.turn], key = S.ev.k + ':' + S.turn, now = Date.now(); if (this.turnKey !== key) { this.turnKey = key; clearTimeout(this.think); this.think = null; this.slack = Math.random(); this.free = 0; } if (this.think) return;
    // 上一步演完才算“轮到他”；再过一拍，村民翻，真人想翻就翻，不翻就替他翻
    const idle = this.busy <= now; if (idle && !this.free) this.free = Math.max(now + (S.ev.type === 'flip' ? 0 : 420), this.flipAt + pace(S));
    const gone = p.online === false && now - (this.off.get(p.id) || 0) > 6000, due = !idle ? now + 70 : this.free + (p.bot || gone ? this.slack * 330 : this.eager === S.ev.k ? 0 : HOLD);
    if (idle && now >= due) { this.ready = true; try { this.do(p.id, { type: 'flip' }); } finally { this.ready = false; } return; }
    this.think = setTimeout(() => { this.think = null; this.drive(); }, Math.max(16, due - now));
  }
  judge() {
    const S = this.st, c = S.ring.cands, now = Date.now(); clearTimeout(this.think); this.think = null; this.first ||= now; let due = this.first + 260;
    const lead = c.filter((x) => x.ok).sort((a, b) => a.rt - b.rt)[0];
    if (lead) S.players.forEach((p, i) => { if (p.bot || p.id === me.id || !p.alive || p.online === false || c.some((x) => x.i === i)) return; due = Math.max(due, (this.sent.get(lead.ver) || this.first) + Math.max(120, this.rtt.get(p.id) || 900) + SHOW + lead.raw + 320); });
    due = Math.min(due, this.first + 2500); this.waited = due - this.first; this.think = setTimeout(() => { this.think = null; if (this.st.ring) this.do(me.id, { type: 'resolve' }); }, Math.max(0, due - now));
  }
  // —— 客人每三秒量一次来回时间，报给房主 ——
  tick() { super.tick(); if (!this.host && this.got && Date.now() - (this.pingAt || 0) > 3000) { this.pingAt = Date.now(); const m = [...this.pings].sort((a, b) => a - b)[this.pings.length >> 1] || 0; send(`${this.room}/up`, { t: 'ping', from: me.id, ts: this.pingAt, rtt: m }); } }
  fromGuest(id, m) { if (m.t === 'ping' && m.ts) { send(`${this.room}/p/${id}`, { t: 'pong', ts: m.ts }); if (m.rtt > 0) this.rtt.set(id, Math.min(4000, +m.rtt)); } super.fromGuest(id, m); }
  fromHost(m) { if (m.t === 'pong') { const r = Date.now() - m.ts; if (r >= 0 && r < 15000) { this.pings.push(r); if (this.pings.length > 5) this.pings.shift(); } return; } super.fromHost(m); }
  leave() { this.drop(); super.leave(); }
}
