// 离线缓存实测：第一次打开 → 第二次打开（限速网络）时，各有多少请求真正走了网络、多少由缓存直接给出，以及进游戏要多久。
// 用法: node tools/sw-test.mjs [首页地址]   本地测试会自动打开 sw-dev 开关
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || 'http://localhost:8781/';
const b = await launch({});
const tally = () => {
  const t = { 网络: 0, 离线缓存: 0, 浏览器缓存: 0, 网络KB: 0 };
  return t;
};
let cur = tally();
const pending = new Map();
try {
  await b.send('Network.enable');
  b.on?.('x');
  // cdp.mjs 没有事件接口：这里用 performance 条目判断来源
  await b.goto(HOME, 2500);
  if (/localhost/.test(HOME)) { await b.js("localStorage.setItem('sw-dev', '1'); 1"); await b.goto(HOME, 2500); }
  console.log('首页 1：已装缓存', await b.js("navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))"));
  // 第一次进游戏（缓存还是空的）
  await b.goto(HOME + 'games/yaoshan/', 5000);
  await b.goto(HOME, 2000);
  // 第二次：限速，再进一次
  await b.send('Network.emulateNetworkConditions', { offline: false, latency: 120, downloadThroughput: 4e6 / 8, uploadThroughput: 1e6 / 8 });
  const t0 = Date.now();
  await b.send('Page.navigate', { url: HOME + 'games/yaoshan/' });
  let shown = 0;
  for (let i = 0; i < 80; i++) { await sleep(50); if (await b.js("!!document.querySelector('.g-scene') && document.readyState !== 'loading'").catch(() => false)) { shown = Date.now() - t0; break; } }
  await sleep(2500);
  const r = await b.js(`JSON.stringify(performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).map(e => ({ n: e.name.split('/').pop().replace(/\\?.*/, '').slice(0, 30), sw: e.workerStart > 0, size: e.transferSize, dur: Math.round(e.duration) })))`);
  const rows = JSON.parse(r);
  const net = rows.filter((x) => x.size > 0), local = rows.filter((x) => x.size === 0);
  console.log(`第二次进盲咒（限速）：入口画面出现 ${shown}ms；走网络 ${net.length} 个（${Math.round(net.reduce((a, x) => a + x.size, 0) / 1024)}KB），本机直接给出 ${local.length} 个`);
  console.log('  走网络的：', net.map((x) => `${x.n}(${Math.round(x.size / 1024)}KB,${x.dur}ms)`).join(' '));
} finally { await b.close(); }
void cur; void pending;
