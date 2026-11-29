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
    else onStatus?.(wasUp ? '网络断开，正在重连…' : '正在连接联机中继…');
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
    publish(topic, obj) {
      const s = JSON.stringify({ ...obj, mid: genCode(10) });
      clients.forEach((c) => { if (c.connected) c.publish(topic, s, { qos: 1 }); });
    },
    close() { clients.forEach((c) => c.end(true)); },
  };
}

// ---- 房主 ----
export async function hostRoom(code, { onMessage, onStatus }) {
  const base = `${NS}/${code}`;
  onStatus?.('正在连接联机中继…');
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
  const base = `${NS}/${code}`;
  onStatus?.('正在连接联机中继…');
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
