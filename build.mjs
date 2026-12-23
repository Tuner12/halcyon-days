// 打包：node build.mjs [--watch]。产物在 build/，和旧页面的相对路径深度一致。
import * as esbuild from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
mkdirSync('build', { recursive: true });
copyFileSync('shared/mqtt.min.js', 'build/mqtt.min.js');
const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
writeFileSync('index.html', readFileSync('src/index.html', 'utf8').replaceAll('__V__', stamp));
const opt = {
  entryPoints: { app: 'src/main.js', style: 'src/ui/style.css' }, outdir: 'build', bundle: true, format: 'esm', splitting: true, chunkNames: 'c-[name]-[hash]',
  minify: !process.argv.includes('--watch') && !process.env.DEV, sourcemap: false, target: ['es2022', 'safari16'], define: { __BUILD__: JSON.stringify(stamp) },
  external: ['../assets/*'], logLevel: 'info', legalComments: 'none',
};
if (process.argv.includes('--watch')) { const c = await esbuild.context(opt); await c.watch(); } else { const r = await esbuild.build({ ...opt, metafile: true }); const first = r.metafile.outputs['build/app.js'].imports.filter((i) => i.kind === 'import-statement').map((i) => `<link rel="modulepreload" href="${i.path}">`).join('\n'); writeFileSync('index.html', readFileSync('index.html', 'utf8').replace('<!--chunks-->', first)); // 主代码块和入口同时下载，少等一个来回
  for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, (o.bytes / 1024).toFixed(0) + ' KB'); for (const f of readdirSync('build')) if (/^c-.*\.js$/.test(f) && !r.metafile.outputs['build/' + f]) unlinkSync('build/' + f); }
