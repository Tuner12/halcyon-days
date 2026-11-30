// 截一张页面图。用法: node tools/shot-page.mjs <地址> <输出文件> [宽] [高] [等待毫秒] [截图前执行的 JS]
import { launch, sleep } from './cdp.mjs';
const [url, file, w, h, wait, js] = process.argv.slice(2);
const b = await launch({ width: +w || 1280, height: +h || 800 });
try { await b.goto(url, +wait || 3500); if (js) { console.log(JSON.stringify(await b.js(js))); await sleep(500); } console.log(await b.shot(file)); } finally { await b.close(); }
