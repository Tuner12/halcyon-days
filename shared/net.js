// 三人局 · 联机层
// 通过公共 MQTT 中继（WebSocket）通信：不需要服务器，国内网络也能连。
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

function tryBroker(url) {
  return new Promise((resolve, reject) => {
    const c = mqtt.connect(url, {
      clientId: 'sr_' + genCode(12),
      connectTimeout: 7000,
      reconnectPeriod: 2000,
      clean: true,
      keepalive: 30,
    });
    const t = setTimeout(() => { c.end(true); reject(new Error('timeout')); }, 8000);
    c.once('connect', () => { clearTimeout(t); resolve(c); });
    c.once('error', (e) => { clearTimeout(t); c.end(true); reject(e); });
  });
}

async function connectAny(onStatus) {
  let last;
  for (const url of BROKERS) {
    onStatus?.(`正在连接中继 ${new URL(url).hostname} …`);
    try { return await tryBroker(url); } catch (e) { last = e; }
  }
  throw last || new Error('无法连接任何中继');
}

function pack(o) { return JSON.stringify(o); }
function unpack(b) { try { return JSON.parse(b.toString()); } catch { return null; } }

// ---- 房主 ----
// onMessage(fromId, msg)
export async function hostRoom(code, { onMessage, onStatus }) {
  const c = await connectAny(onStatus);
  const base = `${NS}/${code}`;
  const sub = () => c.subscribe(`${base}/up`, { qos: 1 });
  sub();
  c.on('connect', () => { onStatus?.('已重新连接'); sub(); });
  c.on('offline', () => onStatus?.('中继断开，正在重连…'));
  c.on('message', (topic, buf) => {
    const m = unpack(buf);
    if (m && m.from) onMessage(m.from, m);
  });
  onStatus?.('');
  return {
    sendTo(id, msg) { c.publish(`${base}/p/${id}`, pack(msg), { qos: 1 }); },
    close() { c.end(true); },
  };
}

// ---- 加入者 ----
export async function joinRoom(code, id, { onMessage, onStatus }) {
  const c = await connectAny(onStatus);
  const base = `${NS}/${code}`;
  const sub = () => c.subscribe(`${base}/p/${id}`, { qos: 1 });
  sub();
  c.on('connect', () => { onStatus?.('已重新连接'); sub(); });
  c.on('offline', () => onStatus?.('中继断开，正在重连…'));
  c.on('message', (topic, buf) => {
    const m = unpack(buf);
    if (m) onMessage(m);
  });
  onStatus?.('');
  return {
    send(msg) { c.publish(`${base}/up`, pack({ ...msg, from: id }), { qos: 1 }); },
    close() { c.end(true); },
  };
}
