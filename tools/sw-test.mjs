// 离线缓存实测：第二次打开全从本机拿；版本号对不上时走网络；断网也能打开。node tools/sw-test.mjs [首页地址]
import { launch, sleep } from './cdp.mjs';
const HOME = process.argv[2] || process.env.SITE || 'http://localhost:8781/', c = await launch({ width: 390, height: 844 }); let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? '✓' : '✗', n, x); };
const until = async (e, ms = 20000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await c.js(e).catch(() => 0)) return Date.now() - t; await sleep(50); } return 0; }, url = `${HOME}?night=0&as=小满&town=ZZSW`, ready = '!!window.__hd&&!__hd.busy&&!!__hd.hero';
const net = `performance.getEntriesByType('resource').filter(e=>e.name.startsWith(location.origin)&&e.transferSize>400&&!/index\.html/.test(e.name)).map(e=>e.name.split('/').pop().split('?')[0]+' '+(e.transferSize>>10)+'KB').join('，')`;
try {
  await c.goto(url, 0); await until(ready); await c.js("navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>1)"); await sleep(600); await c.goto(url, 0); await until(ready); await sleep(2500);   // 本地默认不装，这里手动装上，再走一遍把文件存下
  await c.goto(url, 0); const t = await until(ready); const left = await c.js(net); ok('再次打开，文件都从本机拿', !left, left); console.log('  再次打开到能走', t, 'ms');
  // 往缓存里塞一份假的 app.js：版本号对得上应拿到假的（本机），对不上应拿到真的（网络）
  const v = await c.js(`new URL(document.querySelector('script[src*="app.js"]').src).searchParams.get('v')`), len = (q) => c.js(`fetch('build/app.js?v=${q}').then(r=>r.text()).then(t=>t.length)`);
  const n = await c.js(`(async()=>{const C=await caches.open('hd-v1'),k=(await C.keys()).find(r=>r.url.includes('build/app.js'));if(!k)return 0;window.__k=[C,k,await C.match(k)];await C.put(k,new Response('fake',{headers:{'content-type':'text/javascript'}}));return 1})()`);
  ok('版本号对得上：本机', n && await len(v) === 4); ok('版本号对不上：走网络', await len('NEWER') > 1000); await c.js('__k[0].put(__k[1],__k[2]).then(()=>1)');
  await c.send('Network.enable'); await c.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }); await c.goto(url, 0); ok('断网也能打开小岛', await until(ready)); ok('没有报错', !(await c.js('__e')).length, (await c.js('__e')).join(' | ').slice(0, 300));
} catch (e) { ok('脚本', false, e.stack); }
console.log(bad ? `${bad} 项没过` : '全部通过'); await c.close(); process.exit(bad ? 1 : 0);
