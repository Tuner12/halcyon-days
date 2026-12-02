// 德州扑克 · 房间：房主浏览器做裁判、心跳、掉线检测、道具转发，外加机器人。
// 和 shared/room.js 同一套协议，多了两件事：机器人不发消息、不算掉线；轮到机器人时由房主页面替它决策。
import { hostRoom, joinRoom } from '../../shared/net.js?v=20261202000428';
import * as engine from './engine.js?v=20261202000428';
import { decide, BOT_NAMES, BOT_FACES } from './bots.js?v=20261202105528';

const rid = () => Math.random().toString(36).slice(2, 8);

export function runTable({ prefix, room, me, ident, onView, onStatus, onFx, onError, onFatal, onApi = () => {}, busyUntil = () => 0 }) {
  const HOST_KEY = `${prefix}-host-${room}`;
  const STATE_KEY = `${prefix}-state-${room}`;
  // 网址带 ?as= 的调试身份开的房，房主标记记在本标签页的 sessionStorage 里，不和正式身份混
  const isHost = !!(me.startsWith('dbg_') ? sessionStorage : localStorage).getItem(HOST_KEY);
  let net = null, st = null;
  const lastSeen = new Map();
  const humans = () => st.players.filter((p) => p && !p.bot && p.id !== me);

  // ---- 房主 ----
  function save() { try { localStorage.setItem(STATE_KEY, JSON.stringify(st)); } catch {} }
  function broadcast() {
    save();
    if (net) for (const p of humans()) net.sendTo(p.id, { t: 'view', v: engine.viewFor(st, p.id) });
    onView(engine.viewFor(st, me));
    botStep();
  }
  function hostDo(pid, a) {
    const err = engine.act(st, pid, a);
    if (err) {
      if (pid === me) onError(err); else if (!pid.startsWith('bot_')) net?.sendTo(pid, { t: 'err', text: err });
      if (a.type === 'join') return;
    }
    broadcast();
  }
  function relayFx(from, to, kind) {
    const fi = st.players.findIndex((p) => p && p.id === from);
    if (fi < 0 || (to !== -1 && !st.players[to])) return;
    const msg = { t: 'fx', from: fi, to, kind };
    if (net) for (const p of humans()) net.sendTo(p.id, msg);
    onFx(msg);
  }

  // 机器人：等桌上的动画演完，再想一会儿
  let botTimer = null;
  function botStep() {
    if (!isHost || !st || botTimer || st.phase !== 'hand') return;
    const b = st.players[st.turn];
    if (!b?.bot) return;
    const seq = st.actSeq;
    const wait = Math.max(0, busyUntil() - Date.now()) + 700 + Math.random() * 900;
    botTimer = setTimeout(() => {
      botTimer = null;
      if (st.phase !== 'hand' || st.actSeq !== seq || st.players[st.turn] !== b) return botStep();
      let a;
      try { a = decide(engine.viewFor(st, b.id)); } catch (e) { console.error(e); a = { type: b.bet >= st.currentBet ? 'check' : 'fold' }; }
      if (engine.act(st, b.id, a)) engine.act(st, b.id, { type: b.bet >= st.currentBet ? 'check' : 'fold' });
      broadcast();
    }, wait);
  }

  async function startHost() {
    const saved = localStorage.getItem(STATE_KEY);
    st = saved ? JSON.parse(saved) : engine.newGame(room, me);
    st = engine.fix(st);
    // 大厅用本机的状态立刻画出来，联机在后台连；连上以后再把视图发给别人
    engine.act(st, me, { type: 'join', ...ident() });
    broadcast();
    net = await hostRoom(room, {
      onStatus,
      onMessage(from, m) {
        lastSeen.set(from, Date.now());
        const p = st.players.find((x) => x && x.id === from);
        if (p && p.online === false) { p.online = true; broadcast(); }
        if (m.t === 'ping') return;
        if (m.t === 'hello') {
          hostDo(from, { type: 'join', name: m.name, av: m.av });
          if (!st.players.find((x) => x && x.id === from)) net.sendTo(from, { t: 'err', text: '九个座位都坐满了', fatal: true });
          return;
        }
        if (m.t === 'act' && m.a && !/^(addbot|kickbot|timeout)$/.test(m.a.type)) hostDo(from, m.a);
        if (m.t === 'fx') relayFx(from, m.to | 0, String(m.kind));
      },
    });
    broadcast();
    setInterval(() => {
      let changed = false;
      for (const p of humans()) {
        const on = Date.now() - (lastSeen.get(p.id) || 0) < 15000;
        if ((p.online !== false) !== on) { p.online = on; changed = true; }
      }
      if (changed) broadcast();
      else for (const p of humans()) net.sendTo(p.id, { t: 'view', v: engine.viewFor(st, p.id) });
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
    const hello = () => net.send({ t: 'hello', ...ident() });
    hello();
    setInterval(() => {
      if (!got) hello(); else net.send({ t: 'ping' });
      onStatus(got && Date.now() - lastHost > 13000 ? '房主掉线了，等房主回来' : '');
    }, 3000);
  }

  const api = {
    isHost,
    send(a) { if (isHost) hostDo(me, a); else net?.send({ t: 'act', a }); },
    fx(to, kind) { if (isHost) relayFx(me, to, kind); else net?.send({ t: 'fx', to, kind }); },
    hostAct(a) { if (isHost && st) hostDo(me, a); },
    // 改了名字或头像：再报一次到
    reident() { if (isHost && st) hostDo(me, { type: 'join', ...ident() }); else net?.send({ t: 'hello', ...ident() }); },
    addBot(seat = -1) {
      if (!isHost || !st) return;
      const used = new Set(st.players.filter(Boolean).map((p) => p.name));
      const name = BOT_NAMES.find((n) => !used.has(n)) || `领主${rid()}`;
      // 挑一张桌上还没人用的肖像（头像码对 16 取余就是第几张）
      const taken = new Set(st.players.filter(Boolean).map((p) => (/^\d{6}$/.test(p.av || '') ? +p.av % 16 : -1)));
      const free = Array.from({ length: 16 }, (_, i) => i).filter((i) => !taken.has(i));
      // 每位领主有一张对得上名号的肖像；被桌上的人占了才随便挑一张空着的
      const want = BOT_FACES[name];
      const pick = want !== undefined && !taken.has(want) ? want : free.length ? free[Math.floor(Math.random() * free.length)] : Math.floor(Math.random() * 16);
      const av = String(pick).padStart(6, '0');
      hostDo(me, { type: 'addbot', id: 'bot_' + rid(), name, av, seat });
    },
    kickBot(id) { if (isHost && st) hostDo(me, { type: 'kickbot', id }); },
    // 输光的机器人补码到起始筹码（一手打完、钱落地后由页面调用）
    rebuyBots() {
      if (!isHost || !st || st.phase === 'hand') return 0;
      let n = 0;
      for (const b of st.players) if (b?.bot && b.chips <= 0 && !engine.act(st, b.id, { type: 'rebuy' })) n++;
      if (n) broadcast();
      return n;
    },
    poke: () => botStep(),
    get state() { return st; },
  };
  onApi(api);
  api.ready = (isHost ? startHost() : startGuest()).catch((e) => onStatus('连不上联机服务：' + (e.message || e) + '，检查网络后刷新'));
  return api;
}
