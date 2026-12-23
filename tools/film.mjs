// 把一段界面动画录成一排小图，看它顺不顺：film(c, 文件, 动作, 毫秒, 张数)
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { sleep } from './cdp.mjs';
export async function film(c, out, act, ms = 900, n = 8, cell = 300) {
  const got = []; c.on((d) => { if (d.method !== 'Page.screencastFrame') return; got.push([d.params.metadata.timestamp * 1000, d.params.data]); c.send('Page.screencastFrameAck', { sessionId: d.params.sessionId }); });
  await c.send('Page.startScreencast', { format: 'jpeg', quality: 70 }); await sleep(150); const t0 = Date.now(); await act(); await sleep(ms); await c.send('Page.stopScreencast');
  const dir = mkdtempSync(join(tmpdir(), 'hd-film-')), files = []; for (let i = 0; i < n; i++) { const t = t0 + (ms * i) / (n - 1), f = got.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a)); const p = join(dir, i + '.jpg'); writeFileSync(p, Buffer.from(f[1], 'base64')); files.push(p); }
  execFileSync(process.env.PY || 'python3', ['-c', 'import sys\nfrom PIL import Image\no,w,*f=sys.argv[1:];I=[Image.open(x) for x in f];w=int(w);h=int(I[0].height*w/I[0].width);c=min(len(I),max(1,1800//w));r=-(-len(I)//c);M=Image.new("RGB",(c*w,r*h))\nfor i,x in enumerate(I):M.paste(x.resize((w,h)),(i%c*w,i//c*h))\nM.save(o,quality=86)', out, String(cell), ...files]); rmSync(dir, { recursive: true }); return got.length;
}
