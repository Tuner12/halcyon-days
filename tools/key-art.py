#!/usr/bin/env python3
"""把纯黑底的单体图抠成透明底 PNG：从四周往里洪泛，只去掉连通的黑色背景，保留物体内部的暗部。
用法：key-art.py 源图 输出图 输出边长"""
import sys
from PIL import Image, ImageDraw, ImageFilter
src, dst, size = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGB')
W, H = im.size
dark = im.convert('L').point(lambda v: 255 if v < 34 else 0)
for x, y in [(0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1), (W // 2, 0), (W // 2, H - 1), (0, H // 2), (W - 1, H // 2)]:
    if dark.getpixel((x, y)) == 255:
        ImageDraw.floodfill(dark, (x, y), 128)
alpha = dark.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
out = im.convert('RGBA')
out.putalpha(alpha)
box = alpha.point(lambda v: 255 if v > 20 else 0).getbbox()
out = out.crop(box)
side = max(out.size)
sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
sq.paste(out, ((side - out.width) // 2, (side - out.height) // 2))
sq.resize((size, size), Image.LANCZOS).save(dst, optimize=True)
print(dst, box)
