// 限速、空缓存下直接打开一个页面，列出每个资源什么时候下完、多大。用法: node tools/perf-waterfall.mjs <地址>
import { launch, sleep } from './cdp.mjs';
const url = process.argv[2];
const b = await launch({});
try {
  await b.send('Network.enable');
  await b.send('Network.emulateNetworkConditions', { offline: false, latency: 120, downloadThroughput: 4e6 / 8, uploadThroughput: 1e6 / 8 });
  await b.send('Page.navigate', { url });
  await sleep(9000);
  const rows = await b.js(`JSON.stringify(performance.getEntriesByType('resource').map(e => [Math.round(e.responseEnd), Math.round(e.startTime), Math.round((e.transferSize || e.encodedBodySize) / 1024), e.initiatorType, e.name.replace(/^https?:\\/\\/[^/]+\\//, '').replace(/\\?.*$/, '').slice(-46)]).sort((a, b) => a[0] - b[0]))`);
  const nav = await b.js(`JSON.stringify({ dcl: Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd), load: Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd), app: !!document.querySelector('#app > *') })`);
  console.log(nav);
  let total = 0;
  for (const r of JSON.parse(rows)) { total += r[2]; console.log(String(r[0]).padStart(6), String(r[1]).padStart(6), String(r[2]).padStart(5) + 'KB', r[3].padEnd(8), r[4]); }
  console.log('total KB', total);
} finally { await b.close(); }
