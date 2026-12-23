#!/usr/bin/env python3
"""给 sw.js 写入内容指纹清单：每个会被页面用到的静态文件 → 内容的短哈希。
用法（在 game-platform 目录下）：python3 tools/sw-manifest.py   （tools/bump.sh 会自动调用）
文件内容没变，指纹就不变，玩家本机缓存里的那份就一直有效；改了哪个文件，只有那个文件会重新下载。
"""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIRS = ['build', 'assets', 'shared', 'games']
EXTS = {'.js', '.css', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.woff2', '.json', '.mp3', '.ogg', '.wav', '.m4a', '.bin'}
SKIP = re.compile(r'(^|/)(\.|art-src/)|/shots/|/licenses/')

manifest = {}
for d in DIRS:
    for f in sorted((ROOT / d).rglob('*')):
        rel = f.relative_to(ROOT).as_posix()
        if not f.is_file() or f.suffix.lower() not in EXTS or SKIP.search(rel):
            continue
        manifest[rel] = hashlib.sha1(f.read_bytes()).hexdigest()[:10]

sw = ROOT / 'sw.js'
text = sw.read_text(encoding='utf-8')
block = '// MANIFEST-BEGIN\nconst MANIFEST = ' + json.dumps(manifest, ensure_ascii=False, separators=(',', ':')) + ';\n// MANIFEST-END'
new = re.sub(r'// MANIFEST-BEGIN\n.*?// MANIFEST-END', lambda _: block, text, flags=re.S)
# index.html 里 app.js 的版本号：页面比 sw.js 新时，sw.js 靠它知道该走网络
v = re.search(r'build/app\.js\?v=([\w.-]+)', (ROOT / 'index.html').read_text(encoding='utf-8'))
new, n = re.subn(r"const BUILD = '[^']*'", f"const BUILD = '{v.group(1) if v else ''}'", new)
assert v and n == 1, '没找到版本号'
if new != text:
    sw.write_text(new, encoding='utf-8')
print(f'sw.js：{len(manifest)} 个文件的指纹')
