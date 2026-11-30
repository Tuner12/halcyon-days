// 检查页面上实际渲染用的字体：哪些字体文件被下载、页面上有没有字落到系统字体。用法: node tools/font-check.mjs <地址> [执行的 JS]
import { launch, sleep } from './cdp.mjs';
const [url, js] = process.argv.slice(2);
const b = await launch({});
try {
  await b.send('DOM.enable'); await b.send('CSS.enable');
  await b.goto(url, 4000);
  if (js) { await b.js(js); await sleep(3500); }
  await b.js("document.querySelectorAll('dialog[open]').forEach(d => d.close()); 1");
  const files = await b.js("JSON.stringify(performance.getEntriesByType('resource').filter(e => /woff2|fonts\\.css|jsdelivr/.test(e.name)).map(e => e.name.split('/').pop().replace(/\\?.*/, '')))");
  // 逐个可见元素问 CSS 引擎实际用了哪些平台字体
  const { root } = await b.send('DOM.getDocument', { depth: -1 });
  const { nodeIds } = await b.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'body *' });
  const used = {};
  for (const id of nodeIds.slice(0, 1500)) {
    const r = await b.send('CSS.getPlatformFontsForNode', { nodeId: id });
    for (const f of r.fonts || []) used[f.familyName + (f.isCustomFont ? '' : ' (系统)')] = (used[f.familyName + (f.isCustomFont ? '' : ' (系统)')] || 0) + f.glyphCount;
  }
  console.log('下载的字体:', files);
  console.log('渲染用到:', JSON.stringify(used));
} finally { await b.close(); }
