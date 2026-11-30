#!/usr/bin/env python3
"""把 codex 画的 4x2 道具徽章图（art-src/magic/props.png）切成 8 个圆形图标。"""
import os, sys
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = os.path.join(root, 'art-src/magic/props.png')
names = ['fire', 'wind', 'thunder', 'ice', 'kiss', 'bow', 'rose', 'coffee']
im = Image.open(src).convert('RGB')
g = im.convert('L')
W, H = g.size
px = g.load()
def runs(proj, n, thresh):
    on = [v > thresh for v in proj]
    out, start = [], None
    for i, v in enumerate(on + [False]):
        if v and start is None: start = i
        if not v and start is not None: out.append((start, i)); start = None
    out.sort(key=lambda r: r[0] - r[1])
    return sorted(out[:n])
cols = runs([sum(1 for y in range(0, H, 4) if px[x, y] > 40) for x in range(W)], 4, H / 4 * .12)
rows = runs([sum(1 for x in range(0, W, 4) if px[x, y] > 40) for y in range(H)], 2, W / 4 * .12)
if len(cols) != 4 or len(rows) != 2: sys.exit(f'grid not found: cols={cols} rows={rows}')
k = 0
for (y0, y1) in rows:
    for (x0, x1) in cols:
        cx, cy, r = (x0 + x1) / 2, (y0 + y1) / 2, max(x1 - x0, y1 - y0) / 2 * .97
        cell = im.crop((round(cx - r), round(cy - r), round(cx + r), round(cy + r))).resize((160, 160), Image.LANCZOS)
        cell.save(os.path.join(root, f'assets/magic/p-{names[k]}.jpg'), quality=88)
        k += 1
print('cols', cols, 'rows', rows)
