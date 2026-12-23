// 同一座岛上有谁、在哪、在哪间屋。只发“我要去哪”，不逐帧发坐标。
import { listen, send, connect } from './bus.js';
import { me, town } from '../core/me.js';
export const peers = new Map(), state = { x: 0, z: 0, to: null, dir: null, in: '', host: false, phase: '', n: 0, tbl: 1, sit: false };
const T = `town/${town}`; let joined = 0, on = false, last = 0, lastS = ''; export const events = { change: null, gone: null, call: null, emote: null };
export async function joinTown() {
  if (on) return; on = true;
  listen(T, (m) => {
    if (m.id === me.id || !m.id) return;
    if (m.t === 'who') return say(true); if (m.t === 'bye') { if (peers.delete(m.id)) events.gone?.(m.id); return; } if (m.t === 'call') return events.call?.(m); if (m.t === 'emote') return peers.has(m.id) && events.emote?.(m);
    if (m.t !== 'here' || Math.abs(m.x) > 40 || Math.abs(m.z) > 40) return; const fresh = !peers.has(m.id); peers.set(m.id, { ...m, at: Date.now() }); events.change?.(m, fresh);
  });
  await connect(); joined = Date.now(); send(T, { t: 'who', id: me.id }); say(true);
  setInterval(() => { say(true); const now = Date.now(); for (const [id, p] of peers) if (now - p.at > 17000) { peers.delete(id); events.gone?.(id); } }, 5000);
  addEventListener('pagehide', () => send(T, { t: 'bye', id: me.id }, 0));
}
export function say(force) {
  if (!on || !me.name) return; const now = performance.now(), s = JSON.stringify([state.to, state.dir, state.in, state.host, state.phase, state.n, state.tbl, state.sit]);
  if (!force && (s === lastS || now - last < 160)) return; lastS = s; last = now; send(T, { t: 'here', id: me.id, name: me.name, who: me.who, ...state, x: +state.x.toFixed(2), z: +state.z.toFixed(2) }, 0);
}
// 刚上岛的头一秒多，还没听全谁在哪
export const settled = () => joined && Date.now() - joined > 1300;
// 打招呼、表情、说一句话：k 是动作名，to 是对谁（可以没有），text 最多 40 字
export const emote = (k, to = '', text = '') => { if (on && me.name) send(T, { t: 'emote', id: me.id, k, to, text: String(text).slice(0, 40) }, 0); };
export const callAll = (to) => send(T, { t: 'call', id: me.id, to, at: state.in });
// 一间屋可以有几桌：第一桌坐满，后来的人自动去第二桌
export const inside = (place, tbl) => [...peers.values()].filter((p) => p.in === place && (!tbl || (p.tbl || 1) === tbl));
export const hostOf = (place, tbl = 1) => inside(place, tbl).filter((p) => p.host).sort((a, b) => (a.id < b.id ? -1 : 1))[0];
