#!/usr/bin/env python3
"""把 art-src/magic 里 codex 画的原图压成网页用的尺寸；还没画完的先放纯色占位图。"""
import os
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src, dst = os.path.join(root, 'art-src/magic'), os.path.join(root, 'assets/magic')
os.makedirs(dst, exist_ok=True)
COL = ['#c8452f', '#7a4a9c', '#c76a8c', '#4a5f9a', '#b07a2e', '#3f9ab8', '#3f8f5f', '#c08a2a']
jobs = [(f's{i}', 512, None, COL[i - 1]) for i in range(1, 9)] + [('table', 1920, None, '#3a2616'), ('bg', 1920, None, '#2a1512'), ('bg2', 1920, None, '#1c2a2a'), ('slate', 512, None, '#34403d'), ('ivory', 400, None, '#efe4cc'), ('parch', 640, None, '#e6d8ba')]
missing = []
for name, w, _, col in jobs:
    f = os.path.join(src, name + '.png')
    out = os.path.join(dst, name + '.jpg')
    if os.path.exists(f):
        im = Image.open(f).convert('RGB')
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im.save(out, quality=84, optimize=True)
    else:
        missing.append(name)
        Image.new('RGB', (64, 64), col).save(out, quality=80)
print('missing:', ' '.join(missing) or 'none')
