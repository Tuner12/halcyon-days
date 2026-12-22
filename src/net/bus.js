// 一条连接，很多频道。同时连三个公共中继、每条都发一份、按编号去重，只要活着一个就不断线。
import { genCode } from '../../shared/net.js';
const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'], NS = 'sanren-v1';
const subs = new Map(), seen = new Map(), clients = []; let starting = null; export const net = { up: false, onChange: null };
const report = () => { const u = clients.some((c) => c.connected); if (u !== net.up) { net.up = u; net.onChange?.(u); } };
export function connect() {
  return (starting ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL('./mqtt.min.js', import.meta.url).href; s.onload = ok; s.onerror = () => { starting = null; no(new Error('mqtt')); }; document.head.append(s); }).then(() => new Promise((ok) => {
    for (const url of BROKERS) {
      const c = window.mqtt.connect(url, { clientId: 'sr_' + genCode(12), connectTimeout: 8000, reconnectPeriod: 3000, clean: true, keepalive: 20 }); clients.push(c);
      c.on('connect', () => { for (const t of subs.keys()) c.subscribe(t, { qos: 1 }); report(); ok(); }); c.on('close', report); c.on('error', () => {});
      c.on('message', (topic, buf) => {
        let m; try { m = JSON.parse(buf.toString()); } catch { return; } if (!m?.mid || seen.has(m.mid)) return; seen.set(m.mid, Date.now());
        if (seen.size > 600) { const cut = Date.now() - 6e4; for (const [k, t] of seen) if (t < cut) seen.delete(k); } for (const fn of subs.get(topic) || []) fn(m);
      });
    }
    const kick = () => { for (const c of clients) if (!c.connected && !c.reconnecting) c.reconnect(); };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); }); addEventListener('online', kick);
  })));
}
export function listen(topic, fn) {
  const t = `${NS}/${topic}`; if (!subs.has(t)) { subs.set(t, new Set()); for (const c of clients) if (c.connected) c.subscribe(t, { qos: 1 }); } subs.get(t).add(fn);
  return () => { const s = subs.get(t); s?.delete(fn); if (s && !s.size) { subs.delete(t); for (const c of clients) if (c.connected) c.unsubscribe(t); } };
}
export function send(topic, obj, qos = 1) { const s = JSON.stringify({ ...obj, mid: genCode(10) }); for (const c of clients) if (c.connected) c.publish(`${NS}/${topic}`, s, { qos }); }
