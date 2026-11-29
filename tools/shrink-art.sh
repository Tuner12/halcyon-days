#!/bin/zsh
# 把 assets/ing 里 codex 生成的大图备份到 art-src/，原位压成 192px
cd "${0:A:h}/.."
for f in assets/ing/*.png(N); do
  w=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}')
  [[ $w -le 256 ]] && continue
  # 跳过 30 秒内还在写的文件
  (( $(date +%s) - $(stat -f %m "$f") < 30 )) && continue
  cp "$f" "art-src/${f:t}"
  sips -Z 192 "$f" >/dev/null && echo "shrunk $f"
done
