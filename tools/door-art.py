#!/usr/bin/env python3
"""把一张对开门的图沿中缝切成左右两扇。用法: door-art.py art-src/magic/door-tower.png tower"""
import sys
from PIL import Image
src, kind = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
W, H = im.size
h = 1024
w = round(W * h / H) // 2 * 2
im = im.resize((w, h), Image.LANCZOS)
im.crop((0, 0, w // 2, h)).save(f'assets/doors/{kind}-l.jpg', quality=84, optimize=True, progressive=True)
im.crop((w // 2, 0, w, h)).save(f'assets/doors/{kind}-r.jpg', quality=84, optimize=True, progressive=True)
print(kind, w // 2, h)
