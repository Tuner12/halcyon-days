// 通用房间逻辑：房主做裁判、心跳、掉线检测、互动道具转发。
// 用法见 games/holdem/app.js。
import { myId, hostRoom, joinRoom } from './net.js?v=20261130152318';

export function runRoom({ prefix, room, me, engine, name, onView, onStatus, onFx, onError, onFatal }) {
  const HOST_KEY = `${prefix}-host-${room}`;
  const STATE_KEY = `${prefix}-state-${room}`;
  const isHost = !me.startsWith('dbg_') && !!localStorage.getItem(HOST_KEY);
  let net = null, st = null;
  const lastSeen = new Map();

  // ---- 房主 ----
  function save() { try { localStorage.setItem(STATE_KEY, JSON.stringify(st)); } catch {} }
  function broadcast() {
    save();
    for (const p of st.players.filter(Boolean)) if (p.id !== me) net.sendTo(p.id, { t: 'view', v: engine.viewFor(st, p.id) });
    onView(engine.viewFor(st, me));
  }
  function hostDo(pid, a) {
    const err = engine.act(st, pid, a);
    if (err) {
      if (pid === me) onError(err); else net.sendTo(pid, { t: 'err', text: err });
      if (a.type === 'join') return;
    }
    broadcast();
  }
  function relayFx(from, to, kind) {
    const fi = st.players.findIndex((p) => p && p.id === from);
    if (fi < 0 || !st.players[to]) return;
    const msg = { t: 'fx', from: fi, to, kind };
    for (const p of st.players.filter(Boolean)) if (p.id !== me) net.sendTo(p.id, msg);
    onFx(msg);
  }
  async function startHost() {
    const saved = localStorage.getItem(STATE_KEY);
    st = saved ? JSON.parse(saved) : engine.newGame(room, me);
    if (engine.fix) st = engine.fix(st);
    net = await hostRoom(room, {
      onStatus,
      onMessage(from, m) {
        lastSeen.set(from, Date.now());
        const p = st.players.find((x) => x && x.id === from);
        if (p && p.online === false) { p.online = true; broadcast(); }
        if (m.t === 'ping') return;
        if (m.t === 'hello') {
          if (!p) hostDo(from, { type: 'join', name: m.name });
          else broadcast();
          if (!st.players.find((x) => x && x.id === from)) net.sendTo(from, { t: 'err', text: '进不了：座位满了或已开局', fatal: true });
          return;
        }
        if (m.t === 'act') hostDo(from, m.a);
        if (m.t === 'fx') relayFx(from, m.to | 0, String(m.kind));
      },
    });
    if (!st.players.find((p) => p && p.id === me)) engine.act(st, me, { type: 'join', name });
    broadcast();
    setInterval(() => {
      let changed = false;
      for (const p of st.players.filter(Boolean)) {
        if (p.id === me) continue;
        const on = Date.now() - (lastSeen.get(p.id) || 0) < 15000;
        if ((p.online !== false) !== on) { p.online = on; changed = true; }
      }
      if (changed) broadcast();
      else for (const p of st.players.filter(Boolean)) if (p.id !== me) net.sendTo(p.id, { t: 'view', v: engine.viewFor(st, p.id) });
    }, 4000);
  }

  // ---- 加入者 ----
  async function startGuest() {
    let lastHost = 0, lastJson = '', got = false;
    net = await joinRoom(room, me, {
      onStatus,
      onMessage(m) {
        lastHost = Date.now();
        if (m.t === 'view') {
          got = true;
          const j = JSON.stringify(m.v);
          if (j !== lastJson) { lastJson = j; onView(m.v); }
        } else if (m.t === 'fx') onFx(m);
        else if (m.t === 'err') { if (m.fatal) onFatal(m.text); else onError(m.text); }
      },
    });
    const hello = () => net.send({ t: 'hello', name });
    hello();
    setInterval(() => {
      if (!got) hello(); else net.send({ t: 'ping' });
      onStatus(got && Date.now() - lastHost > 13000 ? '房主掉线了，等他回来…' : '');
    }, 3000);
  }

  const ready = (isHost ? startHost() : startGuest()).catch((e) => onStatus('连不上联机服务：' + (e.message || e) + '，检查网络后刷新'));
  return {
    isHost, ready,
    send(a) { if (isHost) hostDo(me, a); else net?.send({ t: 'act', a }); },
    fx(to, kind) { if (isHost) relayFx(me, to, kind); else net?.send({ t: 'fx', to, kind }); },
    // 房主自己在房主页面上做的本地动作（比如自动发下一手）
    hostAct(a) { if (isHost && st) hostDo(me, a); },
    get state() { return st; },
  };
}

export const markHost = (prefix, room) => localStorage.setItem(`${prefix}-host-${room}`, '1');
export { myId };
