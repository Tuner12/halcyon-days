#!/usr/bin/env python3
"""把黑底 2x2 的入口物件图切成四张透明 WebP。用法: entry-art.py <图> <输出目录> <主题名> [--gold]
--gold：把大按钮上青蓝色的发光圈改成暖金色（法师塔那套用）"""
import sys, colorsys
import numpy as np
from scipy import ndimage
from PIL import Image, ImageFilter
src, out, theme = sys.argv[1], sys.argv[2], sys.argv[3]
GOLD = '--gold' in sys.argv
im = Image.open(src).convert('RGB')
W, H = im.size
# 名字, 象限, 输出最长边, 是否把物件内部封闭的纯黑也抠掉（旗杆和旗面之间那块）
CELLS = [('banner', 0, 0, 620, True), ('scroll', 1, 0, 760, False), ('stone', 0, 1, 400, False), ('plaque', 1, 1, 640, False)]
for name, cx, cy, size, holes in CELLS:
    cell = im.crop((cx * W // 2, cy * H // 2, (cx + 1) * W // 2, (cy + 1) * H // 2))
    a = np.asarray(cell).astype(np.float32)
    dark = a.max(axis=2) < 30
    lab, n = ndimage.label(dark)
    # 连着四边的黑是底色
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    if holes:
        sizes = ndimage.sum(dark, lab, range(1, n + 1))
        for i, sz in enumerate(sizes, 1):
            if sz > 400 and a[lab == i].mean() < 14: bg |= lab == i
    fg = ~bg
    # 只留最大的一块，隔壁象限漏进来的边角料丢掉
    fl, fn = ndimage.label(fg)
    if fn > 1:
        keep = 1 + int(np.argmax(ndimage.sum(fg, fl, range(1, fn + 1))))
        main = fl == keep
        fg = ndimage.binary_dilation(main, iterations=40) & fg  # 挂穗这类贴着主体的小件保留
    rgb = a.copy()
    if name == 'stone' and GOLD:
        # 把那圈青蓝色的发光符文改成和铜边一路的暖金色
        hsv = np.array(Image.fromarray(a.astype(np.uint8)).convert('HSV')).astype(np.float32)
        h, s, v = hsv[..., 0] / 255 * 360, hsv[..., 1] / 255, hsv[..., 2] / 255
        cy_ = (h > 150) & (h < 205) & (s > .38) & (v > .35)
        w = ndimage.gaussian_filter(cy_.astype(np.float32), 1.2)
        gold = np.zeros_like(a)
        for yy, xx in zip(*np.nonzero(w > .02)):
            r, g, b = colorsys.hsv_to_rgb(40 / 360, min(1, s[yy, xx] * .8), min(1, v[yy, xx] * .92))
            gold[yy, xx] = (r * 255, g * 255, b * 255)
        rgb = a * (1 - w[..., None]) + gold * w[..., None]
    mask = Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.9))
    rgba = Image.fromarray(rgb.astype(np.uint8)).convert('RGBA'); rgba.putalpha(mask)
    rgba = rgba.crop(mask.point(lambda v: 255 if v > 12 else 0).getbbox())
    k = size / max(rgba.size)
    rgba = rgba.resize((round(rgba.width * k), round(rgba.height * k)), Image.LANCZOS)
    rgba.save(f'{out}/{theme}-{name}.webp', quality=88, method=6)
    print(name, rgba.size)
