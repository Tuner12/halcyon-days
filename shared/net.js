// 三人局 · 联机层
// 通过公共 MQTT 中继（WebSocket）通信：不需要服务器。
// 同时连接多个中继、每条消息在所有已连上的中继上各发一份、收到时按消息 id 去重——
// 只要还有一个中继活着，房间就不会断。
// 房主的浏览器保存完整游戏状态并做裁判，其他人只收到“自己能看到的那部分”。
/* global mqtt */

const BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
];
const NS = 'sanren-v1';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function genCode(len = 5) {
  let s = '';
  const a = crypto.getRandomValues(new Uint8Array(len));
  for (const x of a) s += CODE_CHARS[x % CODE_CHARS.length];
  return s;
}

export function myId() {
  let id = localStorage.getItem('sanren-id');
  if (!id) {
    id = 'u' + genCode(10).toLowerCase();
    localStorage.setItem('sanren-id', id);
  }
  return id;
}

// 联机库有 300 多 KB，进房间才用得上：不放在页面里，真要连的时候再取（页面里已经有的就直接用）
let mqttLoading = null;
const mqttReady = () => (window.mqtt ? Promise.resolve() : (mqttLoading ||= new Promise((resolve, reject) => {
  const s = document.createElement('script');
  s.src = new URL('./mqtt.min.js?v=20261205175353', import.meta.url).href;
  s.onload = () => (window.mqtt ? resolve() : reject(new Error('联机库没有加载成功')));
  s.onerror = () => { mqttLoading = null; reject(new Error('联机库没有加载成功')); };
  document.head.append(s);
})));
// 页面空下来以后先悄悄取回来，点“开一桌”时就不用等
export const warmNet = () => { (window.requestIdleCallback || setTimeout)(() => mqttReady().catch(() => {}), { timeout: 4000 }); };

// 多中继连接：topics 为要订阅的主题；onMsg(obj) 收到去重后的消息
function multiConnect(topics, onMsg, onStatus) {
  const seen = new Map(); // mid -> 时间
  const clients = BROKERS.map((url) => {
    const c = mqtt.connect(url, {
      clientId: 'sr_' + genCode(12),
      connectTimeout: 8000,
      reconnectPeriod: 3000,
      clean: true,
      keepalive: 20,
    });
    c.on('connect', () => { topics.forEach((t) => c.subscribe(t, { qos: 1 })); report(); });
    c.on('close', report);
    c.on('offline', report);
    c.on('error', () => {});
    c.on('message', (topic, buf) => {
      let m;
      try { m = JSON.parse(buf.toString()); } catch { return; }
      if (!m || !m.mid || seen.has(m.mid)) return;
      seen.set(m.mid, Date.now());
      if (seen.size > 500) {
        const cut = Date.now() - 60000;
        for (const [k, t] of seen) if (t < cut) seen.delete(k);
      }
      onMsg(m);
    });
    return c;
  });
  let wasUp = false;
  function report() {
    const up = clients.filter((c) => c.connected).length;
    if (up) { wasUp = true; onStatus?.(''); }
    else onStatus?.(wasUp ? '断线，重连中…' : '连接中…');
  }
  // 手机切回前台时立刻尝试重连
  const kick = () => clients.forEach((c) => { if (!c.connected && !c.reconnecting) c.reconnect(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  window.addEventListener('online', kick);

  const ready = new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('所有中继都连不上')), 15000);
    clients.forEach((c) => c.once('connect', () => { clearTimeout(t); resolve(); }));
  });
  return {
    ready,
    publish(topic, obj, { retain = false } = {}) {
      const s = JSON.stringify({ ...obj, mid: genCode(10) });
      clients.forEach((c) => { if (c.connected) c.publish(topic, s, { qos: 1, retain }); });
    },
    close() { clients.forEach((c) => c.end(true)); },
  };
}

// ---- 同一桌人换游戏（shared/party.js 用）----
// 一个房间的“桌号”是房间号去掉首字母的那四位；这个频道上保留着“这桌现在在玩哪个游戏、房间号是什么”，
// 用 MQTT 的保留消息：谁晚到、谁刷新，一订阅就能拿到最新的那条。
export async function partyLink(base, onMsg) {
  await mqttReady();
  const topic = `${NS}/party/${base}`;
  const mc = multiConnect([topic], onMsg);
  await mc.ready;
  return {
    announce(obj) { mc.publish(topic, obj, { retain: true }); },
    close() { mc.close(); },
  };
}

// ---- 房主 ----
export async function hostRoom(code, { onMessage, onStatus }) {
  await mqttReady();
  const base = `${NS}/${code}`;
  onStatus?.('连接中…');
  const mc = multiConnect([`${base}/up`], (m) => { if (m.from) onMessage(m.from, m); }, onStatus);
  await mc.ready;
  onStatus?.('');
  return {
    sendTo(id, msg) { mc.publish(`${base}/p/${id}`, msg); },
    close() { mc.close(); },
  };
}

// ---- 加入者 ----
export async function joinRoom(code, id, { onMessage, onStatus }) {
  await mqttReady();
  const base = `${NS}/${code}`;
  onStatus?.('连接中…');
  const mc = multiConnect([`${base}/p/${id}`], onMessage, onStatus);
  await mc.ready;
  onStatus?.('');
  return {
    send(msg) { mc.publish(`${base}/up`, { ...msg, from: id }); },
    close() { mc.close(); },
  };
}

// 记住最近进过的房间，首页「继续上次」用
export function rememberRoom(game, room, host) {
  if (new URLSearchParams(location.search).get('as')) return; // 调试身份不记
  const k = 'recent-rooms';
  let a = [];
  try { a = JSON.parse(localStorage.getItem(k) || '[]'); } catch {}
  a = a.filter((x) => !(x.room === room && x.game === game));
  a.unshift({ game, room, host: !!host, at: Date.now() });
  localStorage.setItem(k, JSON.stringify(a.slice(0, 6)));
}

// 房间号的「字面」：每个字符对应一个字，四个字就是房间名，输入这四个字也能进房间
const NAME_CHARS = '火水风雷山泽天地日月星辰金木土石龙虎鹤鹿松竹梅兰琴棋书画剑盾弓杖';
export function roomName(code) {
  const body = code.length === 5 && 'YH'.includes(code[0]) ? code.slice(1) : code;
  return [...body].map((c) => NAME_CHARS[CODE_CHARS.indexOf(c)] || c).join('');
}
// 把输入（字母数字或四个字）还原成房间号正文；认不出来返回 ''
export function codeFromInput(text) {
  const t = String(text || '').trim().toUpperCase();
  let out = '';
  for (const ch of t) {
    const k = NAME_CHARS.indexOf(ch);
    if (k >= 0) out += CODE_CHARS[k];
    else if (/[A-Z0-9]/.test(ch)) out += ch;
  }
  return out;
}
