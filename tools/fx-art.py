#!/usr/bin/env python3
"""把黑底的 2x2 特效图切成四张带透明通道的贴图。
用法: fx-art.py art-src/magic/fxsheet.png assets/magic
透明度取自亮度（黑底上画的光效/血迹），颜色做反预乘，叠在任何底色上都不会带黑边。
"""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
W, H = im.size
# name, 象限(col,row), 透明度增益, 输出最长边, 是否转成水平
CELLS = [('fx-x', 0, 0, 2.2, 520, False), ('fx-slash', 1, 0, 1.6, 720, True),
         ('fx-splat', 0, 1, 2.4, 420, False), ('fx-crack', 1, 1, 1.8, 520, False)]

for name, cx, cy, gain, size, level in CELLS:
    cell = im.crop((cx * W // 2, cy * H // 2, (cx + 1) * W // 2, (cy + 1) * H // 2))
    a = np.asarray(cell).astype(np.float32) / 255
    m = a.max(axis=2)
    alpha = np.clip((m - .05) * gain, 0, 1)
    rgb = np.clip(a / np.maximum(m, 1e-3)[..., None] * np.clip(m * 1.08 + .06, 0, 1)[..., None], 0, 1)
    # 画面边缘 3% 渐隐，防止相邻象限的内容漏进来
    h, w = alpha.shape
    yy, xx = np.mgrid[0:h, 0:w]
    edge = np.minimum.reduce([xx, yy, w - 1 - xx, h - 1 - yy]) / (w * .03)
    alpha *= np.clip(edge, 0, 1)
    rgba = Image.fromarray((np.dstack([rgb, alpha]) * 255).astype(np.uint8), 'RGBA')
    if level:
        ys, xs = np.nonzero(alpha > .35)
        cov = np.cov(np.vstack([xs - xs.mean(), ys - ys.mean()]))
        vals, vecs = np.linalg.eigh(cov)
        vx, vy = vecs[:, np.argmax(vals)]
        ang = np.degrees(np.arctan2(vy, vx))
        rgba = rgba.rotate(ang, resample=Image.BICUBIC, expand=True)
    box = rgba.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    rgba = rgba.crop(box)
    k = size / max(rgba.size)
    rgba = rgba.resize((round(rgba.width * k), round(rgba.height * k)), Image.LANCZOS)
    rgba.save(f'{out}/{name}.png', optimize=True)
    print(name, rgba.size)
