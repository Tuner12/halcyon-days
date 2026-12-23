// 配乐：岛上出声、进屋换曲、回岛续播、昼夜切换、赢了放短句再回来、关掉再开。用法：SITE=… node tools/test-music.mjs
import { launch } from './cdp.mjs';
const SITE = process.env.SITE || 'http://localhost:8781/', c = await launch({ width: 900, height: 600 }), wait = (s) => new Promise((r) => setTimeout(r, s * 1000)), t0 = Date.now(); let bad = 0;
const ok = (n, v, x = '') => { bad += !v; console.log(v ? '✓' : '✗', ((Date.now() - t0) / 1000).toFixed(0) + 's', n, x); };
const D = async () => JSON.parse(await c.js("(() => { const { ac, master, ...d } = __hd.music.debug(); return JSON.stringify({ ...d, now: ac?.currentTime || 0 }); })()"));
// 等多久按音频自己的时钟算：机器忙的时候它会比墙上的钟慢
const until = async (f, s = 15) => { let d = await D(); const a = d.now, e = Date.now() + 45e3; while (!f(d) && d.now - a < s && Date.now() < e) { await wait(.25); d = await D(); } return d; };
await c.goto(`${SITE}?night=0&as=小满&town=ZZMU`, 3500); await c.js("__e = []; addEventListener('error', (e) => __e.push(e.message)); addEventListener('unhandledrejection', (e) => __e.push(String(e.reason))); 1");
await c.js("dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); 1"); let d = await until((x) => x.name === 'island-day' && x.level > .99); ok('岛上白天的曲子', d.name === 'island-day' && d.level > .99, JSON.stringify(d));
await c.js(`(() => { const { ac, master } = __hd.music.debug(), a = window.__an = ac.createAnalyser(); a.fftSize = 32768; master.connect(a); })(); 1`); await wait(1.2);
const rms = () => c.js("(() => { const b = new Float32Array(32768); __an.getFloatTimeDomainData(b); let s = 0; for (const v of b) s += v * v; return Math.sqrt(s / b.length); })()"); const r = +(await rms()); ok('真的有声音', r > .004, r.toFixed(4));
await c.js("__hd.enter('tavern'); 1"); const mid = []; for (let i = 0; i < 24; i++) { mid.push(+(await rms())); await wait(.25); } d = await until((x) => x.name === 'tavern' && x.level > .99); ok('进酒馆换曲', d.name === 'tavern'); ok('换曲时没有断掉', Math.min(...mid) > r * .12, `最轻 ${(Math.min(...mid) / r).toFixed(2)} 倍`);
await c.js("__hd.music.sting('win'); 1"); d = await until((x) => x.name === 'win', 5); ok('赢了放短句', d.name === 'win'); d = await until((x) => x.name === 'tavern', 9); ok('短句完了曲子回来', d.name === 'tavern', d.at.toFixed(1) + 's');
await until(() => 0, 1); await c.js("__hd.leave(); 1"); d = await until((x) => x.name === 'island-day' && x.level > .5, 12); ok('回岛上接着放', d.name === 'island-day' && d.at > 3, d.at.toFixed(1) + 's');
await c.js("__hd.music.setNight(1); 1"); d = await until((x) => x.name !== 'island-day', 6); ok('天黑换夜曲', d.name === 'island-night'); await c.js("__hd.isle.nightWant = 1; __hd.music.setMusicOn(false); 1"); await until(() => 0, 2.8); const q = +(await rms()); ok('关掉就安静', q < 1e-3, q.toFixed(5));
await c.js("__hd.music.setMusicOn(true); 1"); d = await until((x) => x.on && x.level > .9, 6); ok('再打开', d.level > .9, d.name); const e = await c.js('JSON.stringify(__e)'); const w0 = Date.now(), n0 = d.now; await wait(2); d = await D(); console.log('  音频时钟速度', ((d.now - n0) / (Date.now() - w0) * 1000).toFixed(2)); ok('没有报错', e === '[]', e.slice(0, 300)); console.log(bad ? bad + ' 项没过' : '全部通过'); await c.close?.(); process.exit(bad ? 1 : 0);
