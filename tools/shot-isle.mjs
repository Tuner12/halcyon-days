// 小岛固定机位：node tools/shot-isle.mjs 输出目录 [机位名,...|all] [宽 高 倍数]。改一轮拍一轮，同机位对比。
import { launch, sleep } from './cdp.mjs'; import { mkdirSync } from 'node:fs';
const [OUT = '/tmp', want = 'all', w = 1440, h = 900, scale = 1] = process.argv.slice(2), base = process.env.SITE || 'http://localhost:8783/'; mkdirSync(OUT, { recursive: true });
const P = { // 名字: [小人站哪 x, z, 夜, 临时机位]
  pier: [-6.5, 16, 0], plaza: [-1.6, 3.4, 0], tavern: [8.9, 9.6, 0], tower: [-1.2, -8.4, 0], bazaar: [-10.6, 11, 0], beach: [-15.4, 14.6, 0], hall: [10.2, -8.6, 0], spy: [13.6, .2, 0], mill: [-17, .8, 0], camp: [-.4, 13.4, 0], falls: [-12.6, -8.2, 0], cinema: [15.6, 8.4, 0], light: [20.4, -5.4, 0],
  all: [-6.5, 15.4, 0, { x: .5, y: 0, z: -.5, dist: 88, pitch: .98, yaw: 0 }], nplaza: [-1.6, 3.4, 1], ntavern: [8.9, 9.6, 1], ntower: [-1.2, -8.4, 1], npier: [-6.5, 16, 1], nall: [-6.5, 15.4, 1, { x: .5, y: 0, z: -.5, dist: 88, pitch: .98, yaw: 0 }],
  ztavern: [8.9, 9.6, 0, { x: 9.2, y: 1.2, z: 7.6, dist: 13, pitch: .5, yaw: 0 }], zplaza: [-1.6, 3.4, 0, { x: -4, y: 1.5, z: 1.5, dist: 16, pitch: .5, yaw: .2 }], zpier: [-6.5, 16, 0, { x: -6.5, y: .5, z: 16.5, dist: 12, pitch: .6, yaw: 0 }], zgrass: [2, 6, 0, { x: 2, y: .3, z: 6.5, dist: 9, pitch: .6, yaw: 0 }], zhall: [10.2, -8.6, 0, { x: 10.6, y: 1.8, z: -10.6, dist: 16, pitch: .5, yaw: 0 }], zspy: [13.6, .2, 0, { x: 13.9, y: 2, z: -2, dist: 14, pitch: .45, yaw: 0 }], zbazaar: [-10.6, 11, 0, { x: -11.2, y: 1.6, z: 8.8, dist: 14, pitch: .5, yaw: .1 }], ztower: [-1.2, -8.4, 0, { x: -1.2, y: 2.2, z: -10.6, dist: 16, pitch: .45, yaw: 0 }], zfalls: [-12.6, -8.2, 0, { x: -13.6, y: 1.5, z: -11.6, dist: 15, pitch: .55, yaw: .1 }], who: [-6.5, 15.4, 0, { x: -6.5, y: .72, z: 15.4, dist: 7.2, pitch: .3, yaw: .18 }],
};
const names = want === 'all' ? Object.keys(P) : want.split(','), c = await launch({ width: +w, height: +h, scale: +scale });
await c.send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('hd-quality', '${process.env.QUAL || 'high'}')` });
await c.goto(`${base}?night=0&as=小满&town=ZZLD${process.env.Q || ''}`, 500); for (let i = 0; i < 300; i++) { if (await c.js('!!window.__hd&&!__hd.busy').catch(() => 0)) break; if (i === 299 || (i > 5 && await c.js('/old/.test(location.href)').catch(() => 0))) { console.log('没进岛', await c.js('JSON.stringify(window.__e)')); await c.close(); process.exit(1); } await sleep(200); }
for (const n of names) {
  const [x, z, night, shot] = P[n]; await c.js(`(()=>{const i=__hd.isle,h=i.hero;h.halt();h.x=${x};h.z=${z};h.vx=h.vz=0;h.turn.set(.3);i.focus[0].set(h.x);i.focus[2].set(h.z);i.nightWant=${night};i.night.set(${night});document.querySelector('#ui').style.opacity=0;${shot ? `i.jump(${JSON.stringify(shot)})` : 'i.shotK=0;i.toShot=0;i.from=null'};i.shotReady?.()})()`);
  await sleep(600); await c.shot(`${OUT}/${n}.jpg`);
}
if (process.env.INFO) console.log(await c.js('JSON.stringify([__hd.stage.renderer.info.render,__hd.stage.renderer.info.memory,Math.round(__hd.stage.fps)])'));
console.log(names.length, '张', JSON.stringify(await c.js('__e'))); await c.close();
