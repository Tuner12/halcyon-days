// 无界面 Chrome + CDP 的小封装，给 tools/ 里的实测脚本用
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function launch({ width = 1280, height = 800, scale = 1 } = {}) {
  const port = 9300 + Math.floor(Math.random() * 500);
  const dir = mkdtempSync(join(tmpdir(), 'hd-cdp-'));
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, `--window-size=${width},${height}`,
    '--no-first-run', '--no-default-browser-check', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--disable-audio-output', '--in-process-gpu', '--use-angle=metal', 'about:blank',
  ], { stdio: 'ignore' });
  process.on('exit', () => chrome.kill());
  let target;
  for (let i = 0; i < 150 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
  }
  const first = await attach(target, width, height, scale);
  return {
    ...first,
    // 同一个浏览器里再开一个窗口，用来扮演第二个人
    tab: async (w = width, h = height) => { const { targetId } = await first.send('Target.createTarget', { url: 'about:blank', newWindow: true }); await sleep(300); const t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.id === targetId); return attach(t, w, h, scale); },
    close: async () => { first.off(); chrome.kill(); await sleep(300); try { rmSync(dir, { recursive: true, force: true }); } catch {} },
  };
}
async function attach(target, width, height, scale) {
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => { ws.onopen = r; });
  let id = 0, hear = null; const pending = new Map();
  ws.onmessage = (ev) => { const d = JSON.parse(ev.data); if (d.method) hear?.(d); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result || d.error); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable'); await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__e=[];addEventListener("error",e=>__e.push(e.message));addEventListener("unhandledrejection",e=>__e.push(String(e.reason?.stack||e.reason)));{const o=console.error;console.error=(...x)=>{__e.push(x.map(q=>q?.stack||q).join(" ").slice(0,600));o(...x)}}' });
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: width < 700 });
  return {
    send,
    js: async (expression) => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result?.value; },
    goto: async (url, wait = 1500) => { await send('Page.navigate', { url }); await sleep(wait); },
    click: async (x, y) => { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 }); },
    shot: async (file) => { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 }); writeFileSync(file, Buffer.from(r.data, 'base64')); return file; },
    on: (fn) => { hear = fn; }, off: () => ws.close(),
  };
}
