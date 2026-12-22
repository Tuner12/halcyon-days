"""把 art-src 里的原画裁好、去掉脏边、压成 webp，放进 assets/v2。运行: python3 tools/art.py"""
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import uniform_filter as blur
S, O = 'art-src/', 'assets/v2/'; os.makedirs(O, exist_ok=True)
def clean(im, lo=110):                       # 原图透明处有杂色：低透明直接归零，再把边上的颜色往外扩一圈
    a = np.array(im.convert('RGBA')).astype('f4'); al = np.clip((a[..., 3] - lo) / (250 - lo), 0, 1); rgb = a[..., :3].copy(); w = (al > .98).astype('f4'); acc, wt = rgb * w[..., None], w.copy()
    for r in (2, 6):
        b = blur(acc, (r * 2 + 1, r * 2 + 1, 1)); q = blur(wt, r * 2 + 1); m = (wt < .5) & (q > 1e-3); acc[m] = (b / np.maximum(q, 1e-3)[..., None])[m]; wt[m] = 1
    return Image.fromarray(np.dstack([np.clip(acc, 0, 255), al * 255]).astype('u1'))
def save(im, name, q=84): im.save(O + name + '.webp', quality=q, method=6, exact=True, alpha_quality=90); print(name, im.size, os.path.getsize(O + name + '.webp') // 1024, 'KB')
def main():
    for n in 'maggie tom jorn bard karl monk knight scholar'.split(): save(clean(Image.open(f'{S}people/{n}.png')).resize((880, 880), 3), 'p-' + n)
    save(Image.open(S + 'room/room.png'), 'room', 80); save(clean(Image.open(S + 'room/top.png')).resize((1024, 1024), 3), 'top', 80)
    save(clean(Image.open(S + 'props/gun.png')).resize((900, 563), 3), 'gun'); save(clean(Image.open(S + 'props/drum.png')).resize((512, 512), 3), 'drum')
    save(Image.open(S + 'cards/back.png').convert('RGB').resize((600, 840), 3), 'card-back', 82)
    ic = Image.open(S + 'ui/icons.png'); names = 'mug - - - letter sign gear book door stool coin wave smile heart bell bird'.split(); k = 1254 / 4
    for i, n in enumerate(names):
        if n == '-': continue
        c = clean(ic.crop([round(v) for v in ((i % 4) * k, (i // 4) * k, (i % 4 + 1) * k, (i // 4 + 1) * k)]), 150); a = np.array(c)[..., 3]
        lab = np.array(Image.fromarray((a > 128).astype('u1') * 255).filter(ImageFilter.MinFilter(5))) > 0; ys, xs = np.where(lab); x0, x1, y0, y1 = xs.min() - 5, xs.max() + 6, ys.min() - 5, ys.max() + 6; s = max(x1 - x0, y1 - y0); cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
        c = c.crop((cx - s // 2 - 4, cy - s // 2 - 4, cx + s // 2 + 4, cy + s // 2 + 4)).resize((144, 144), 3); save(c, 'i-' + n, 88)
    pl = Image.open(S + 'ui/plates.png').convert('RGB')
    from PIL import ImageDraw
    for n, (y0, y1) in dict(yellow=(86, 322), coral=(390, 624), cream=(689, 907), wood=(979, 1209), green=(1275, 1498)).items():
        b = pl.crop((33, y0, 991, y1)); m = Image.new('L', (b.width * 2, b.height * 2)); ImageDraw.Draw(m).rounded_rectangle((3, 3, b.width * 2 - 4, b.height * 2 - 4), b.height - 3, fill=255); b.putalpha(m.resize(b.size, 3)); save(b.resize((480, round(b.height * 480 / b.width)), 3), 'b-' + n, 86)
main()
