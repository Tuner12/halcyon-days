// 不开浏览器，直接验地形和找路：每家门口互相走得通，单次找路够快。
import * as esbuild from 'esbuild'; import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
globalThis.location = { href: 'http://x/', search: '' }; globalThis.document = { createElement: () => ({ getContext: () => ({}) }) }; globalThis.fetch = async () => new Response(readFileSync('assets/v2/kit.bin'));
const src = `export { loadKit, kit } from './src/core/kit.js'; export { buildGround } from './src/island/ground.js'; export { growAll } from './src/island/flora.js'; export * from './src/island/walk.js'; export * as L from './src/island/layout.js';`;
const r = await esbuild.build({ stdin: { contents: src, resolveDir: process.cwd() }, bundle: true, format: 'esm', write: false, define: { __BUILD__: '"t"' } });
const file = join(tmpdir(), `hd-walk-${process.pid}.mjs`); writeFileSync(file, r.outputFiles[0].text); const M = await import(file); unlinkSync(file);
await M.loadKit(); M.growAll(); let t = performance.now(); M.buildGround([]); console.log('地形', (performance.now() - t).toFixed(0), 'ms'); const L = M.L; for (const n of new Set([...L.buildings.map((b) => b.n), ...L.items.map((i) => i[0]), ...L.scatter.map((i) => i[0])])) if (!M.kit.has(n) && !M.kit.has(n + '1')) { console.log('缺零件', n); process.exitCode = 1; }
M.buildWalk([...L.buildings, ...L.items.map(([n, x, z, r = 0, s = 1]) => ({ n, x, z, r, s }))]);
const pts = [L.spawn, ...L.buildings.filter((b) => b.id).map((b) => M.nearest(b.x + Math.sin(b.r) * 3, b.z + Math.cos(b.r) * 3))]; let worst = 0, sum = 0, n = 0, bad = 0;
for (const a of pts) for (const b of pts) { if (a === b) continue; t = performance.now(); const p = M.route(...a, ...b), d = performance.now() - t; worst = Math.max(worst, d); sum += d; n++; if (!p.length || p.some((q) => !M.walkable(...q))) { bad++; console.log('走不通', a, b); } }
console.log(n, '条路，平均', (sum / n).toFixed(1), 'ms，最慢', worst.toFixed(1), 'ms，走不通', bad); process.exit(bad ? 1 : 0);
