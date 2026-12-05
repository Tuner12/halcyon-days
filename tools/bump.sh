#!/bin/zsh
# 给 css/js 引用加版本号，避免浏览器/GitHub Pages 缓存旧文件
cd "${0:A:h}/.."
V=$(date +%Y%m%d%H%M%S)
for f in index.html games/*/index.html games/*/*.js shared/*.js(N); do
  [[ $f == shared/mqtt.min.js ]] && continue
  perl -pi -e "s/((?:style\.css|base\.css|app\.js|engine\.js|net\.js|room\.js|fx\.js|sound\.js|vfx\.js|props\.js|avatar\.js|account\.js|door\.js|gate\.js|gate\.css|fonts\.css|host\.js|bots\.js|party\.js|words\.js|music\.js|mqtt\.min\.js))(\?v=\d+)?(['\"])/\1?v=$V\3/g" "$f"
done
echo "version $V"
# 离线缓存的内容指纹（sw.js）
python3 tools/sw-manifest.py
