#!/usr/bin/env python3
"""把四种字体裁成“只含游戏里用到的字”的 woff2，放进 assets/fonts/，并生成 shared/fonts.css。

用法（在 game-platform 目录下）：python3 -I tools/fonts.py
源字体在 art-src/fonts-src/（不进仓库，缺了就照下面 SOURCES 里的地址重新下载）。

什么时候要重跑：页面、规则、日志、机器人名字里加了新的汉字之后。没裁进去的字会退回到
系统字体（楷体 / 宋体），能看但不统一；重跑一遍就好。
玩家自己起的名字也可能用到没裁进去的字，那几个字同样退回系统字体。
"""
import io
import os
import re
import shutil
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import _c_m_a_p
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'art-src' / 'fonts-src'
OUT = ROOT / 'assets' / 'fonts'

# 来源：都是 SIL Open Font License 1.1
SOURCES = {
    'lxgw': 'https://github.com/lxgw/LxgwWenKai/releases/tag/v1.330（LXGWWenKai-Regular.ttf / -Bold.ttf）',
    'noto': 'https://github.com/google/fonts/tree/main/ofl/notoserifsc（NotoSerifSC[wght].ttf）',
    'kreon': 'https://github.com/google/fonts/tree/main/ofl/kreon（Kreon[wght].ttf）',
    'uncial': 'https://github.com/google/fonts/tree/main/ofl/uncialantiqua（UncialAntiqua-Regular.ttf）',
}

# 输出文件名, 源文件, CSS 字族名, 字重, 可变字体要固定到的字重（None 表示静态字体）, 是否只要拉丁字母
# 玩家名字可能用到任何字：再给“名字会用到的字体”各做一份扩展包（GB2312 全部 6763 个汉字里基础包没有的）。
# 扩展包先声明、范围写整个汉字区，基础包后声明：浏览器先用基础包，基础包里没有的字才去取扩展包
def common_chars():
    out = []
    for hi in range(0xB0, 0xF8):
        for lo in range(0xA1, 0xFF):
            try:
                out.append(bytes([hi, lo]).decode('gb2312'))
            except UnicodeDecodeError:
                pass
    return set(out)


EXT = {'wenkai-700', 'notoserif-900'}

FACES = [
    ('wenkai-400', 'lxgw/LXGWWenKai-Regular.ttf', 'LXGW WenKai', 400, None, False),
    ('wenkai-700', 'lxgw/LXGWWenKai-Bold.ttf', 'LXGW WenKai', 700, None, False),
    ('notoserif-900', 'noto/NotoSerifSC-wght.ttf', 'Noto Serif SC', 900, 900, False),
    ('kreon-700', 'kreon/Kreon-wght.ttf', 'Kreon', 700, 700, True),
    ('uncial-400', 'uncial/UncialAntiqua-Regular.ttf', 'Uncial Antiqua', 400, None, True),
]

SCAN = ['index.html', 'games', 'shared']
EXTS = {'.html', '.js', '.css', '.mjs'}
# 无论代码里有没有，都要带上的：全部可见 ASCII、常用中文标点、游戏里会出现的符号
ALWAYS = ''.join(chr(c) for c in range(0x20, 0x7f)) + (
    '，。、；：？！…—～·“”‘’（）《》〈〉【】「」『』〔〕　'
    '★☆♥♦♣♠×÷±−→←↑↓·•°％‰'
    '零一二三四五六七八九十百千万亿两'
)


def used_chars():
    chars = set(ALWAYS)
    for top in SCAN:
        p = ROOT / top
        files = [p] if p.is_file() else [f for f in p.rglob('*') if f.suffix in EXTS]
        for f in files:
            if 'mqtt.min.js' in f.name:
                continue
            text = f.read_text(encoding='utf-8', errors='ignore')
            # 把 \uXXXX 写法也展开，免得漏字
            text += ''.join(chr(int(h, 16)) for h in re.findall(r'\\u([0-9a-fA-F]{4})', text))
            chars.update(ch for ch in text if ord(ch) >= 0x20 and not 0xD800 <= ord(ch) <= 0xDFFF)
    return chars


def load(path):
    """读字体。文楷 v1.330 的 format 4 字符映射表不规范（浏览器会跳过它，fontTools 会报错）：
    读到坏表时先当成空表，再用完整的 format 12 表把它补回来。"""
    orig = _c_m_a_p.cmap_format_4.decompile

    def tolerant(self, data, ttFont):
        try:
            orig(self, data, ttFont)
        except (IndexError, ValueError):
            self.cmap = {}
            self.broken = True
    _c_m_a_p.cmap_format_4.decompile = tolerant
    try:
        font = TTFont(path)
        tables = font['cmap'].tables
        for t in tables:
            _ = t.cmap  # 立刻解开，免得之后才碰到坏表
    finally:
        _c_m_a_p.cmap_format_4.decompile = orig
    full = next((t.cmap for t in tables if t.format == 12 and t.cmap), None)
    for t in tables:
        if t.format == 4 and getattr(t, 'broken', False) and full:
            t.cmap = {k: v for k, v in full.items() if k <= 0xFFFF}
            t.broken = False
    return font


def set_names(font, wght):
    # 固定字重以后，把字体内部的名字和字重值也改成实际的样子（否则会显示成默认的细体名字）
    sub = {400: 'Regular', 700: 'Bold', 900: 'Black'}.get(wght, str(wght))
    family = font['name'].getBestFamilyName().split(' ExtraLight')[0].split(' Light')[0].split(' Thin')[0]
    for rec in list(font['name'].names):
        if rec.nameID in (2, 17):
            rec.string = sub
        elif rec.nameID in (4,):
            rec.string = f'{family} {sub}'
        elif rec.nameID in (6,):
            rec.string = f"{family.replace(' ', '')}-{sub}"
        elif rec.nameID in (1, 16):
            rec.string = family
    font['OS/2'].usWeightClass = wght


def build(name, src, wght, latin_only, chars):
    font = load(SRC / src)
    text = ''.join(ch for ch in chars if (ord(ch) < 0x2000) or not latin_only)
    opts = subset.Options()
    opts.layout_features = ['*']      # 保留字距、连字等排版特性
    opts.name_IDs = ['*']
    opts.name_languages = ['*']
    opts.notdef_outline = True
    opts.drop_tables += ['DSIG', 'FFTM', 'feat', 'morx']
    opts.hinting = False              # 屏幕上用不着微调指令，去掉能小不少
    opts.ignore_missing_glyphs = True
    sub = subset.Subsetter(opts)
    sub.populate(text=text)
    sub.subset(font)                  # 先裁字（可变字体也先裁，固定字重时就快得多）
    if wght is not None and 'fvar' in font:
        font = instancer.instantiateVariableFont(font, {'wght': wght})
    if wght is not None:
        set_names(font, wght)
    out = OUT / f'{name}.woff2'
    font.flavor = 'woff2'
    # 保存时 fontTools 默认把当前时间写进 head 表：字没变文件也会变，玩家每次都要重新下载字体。固定成源字体里的时间
    font.recalcTimestamp = False
    buf = io.BytesIO()
    font.save(buf)
    data = buf.getvalue()
    if not out.exists() or out.read_bytes() != data:
        out.write_bytes(data)
    cmap = font.getBestCmap() or {}
    return out, len(cmap)


def unicode_ranges(codes):
    codes = sorted(set(codes))
    parts, start, prev = [], None, None
    for c in codes:
        if start is None:
            start = prev = c
        elif c == prev + 1:
            prev = c
        else:
            parts.append((start, prev)); start = prev = c
    if start is not None:
        parts.append((start, prev))
    return ','.join(f'U+{a:x}' if a == b else f'U+{a:x}-{b:x}' for a, b in parts)


def main():
    missing = [s for _, s, *_ in FACES if not (SRC / s).exists()]
    if missing:
        print('缺少源字体：', ', '.join(missing))
        for k, v in SOURCES.items():
            print(f'  {k}: {v}')
        sys.exit(1)
    OUT.mkdir(parents=True, exist_ok=True)
    chars = used_chars()
    cjk = sum(1 for c in chars if ord(c) >= 0x2E80)
    print(f'用到的字符 {len(chars)} 个，其中中日韩字符 {cjk} 个')
    css = ['/* 自带的字体（tools/fonts.py 生成，别手改）：只含游戏里用到的字，没裁进去的字退回系统字体 */']
    extra = sorted(common_chars() - chars)
    ranges = 'U+3400-4dbf,U+4e00-9fff,U+f900-faff'
    for name, src, family, weight, wght, latin in FACES:
        if name in EXT:
            out, n = build(f'{name}-more', src, wght, latin, set(extra))
            print(f'  {out.name:22s} {out.stat().st_size // 1024:5d}KB  {n} 个字形（只在出现这些字时下载）')
            css.append(f"@font-face {{ font-family: '{family}'; font-style: normal; font-weight: {weight}; font-display: swap; "
                       f"src: url(../assets/fonts/{name}-more.woff2) format('woff2'); unicode-range: {ranges}; }}")
        out, n = build(name, src, wght, latin, chars)
        print(f'  {out.name:22s} {out.stat().st_size // 1024:5d}KB  {n} 个字形')
        own = ''
        css.append(f"@font-face {{ font-family: '{family}'; font-style: normal; font-weight: {weight}; font-display: swap; "
                   f"src: url(../assets/fonts/{name}.woff2) format('woff2'){own}; }}")
    (ROOT / 'shared' / 'fonts.css').write_text('\n'.join(css) + '\n', encoding='utf-8')
    lic = OUT / 'licenses'
    lic.mkdir(exist_ok=True)
    for d in ('lxgw', 'noto', 'kreon', 'uncial'):
        if (SRC / d / 'OFL.txt').exists():
            shutil.copy(SRC / d / 'OFL.txt', lic / f'{d}-OFL.txt')
    (lic / 'README.txt').write_text(
        '这些字体都按 SIL Open Font License 1.1 授权，网页里用的是只含游戏用字的子集。\n'
        + ''.join(f'{k}: {v}\n' for k, v in SOURCES.items()), encoding='utf-8')
    print('写好 shared/fonts.css')


if __name__ == '__main__':
    main()
