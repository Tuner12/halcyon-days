#!/bin/bash
# 排队跑重活：tools/lane.sh 命令…　Blender 全机一次一个，浏览器和其他最多两个，都让着前台的程序；超过 5 分钟（Blender 30 分钟）就停掉。
# tools/lane.sh --perf 命令…　量帧数用：两个名额一起占，保证旁边没有别的测试。
D=/tmp/hd-lanes; mkdir -p $D; NICE="nice -n 12"; MAX=300; NEED=1; [ "$1" = --perf ] && { shift; NEED=2; NICE=""; }
case "$1 $2" in *lender*) SLOTS="blender"; MAX=1800 ;; *) SLOTS="1 2" ;; esac
GOT=""; [ $NEED = 2 ] && SLOTS="perf 1 2" NEED=3   # 先拿 perf 牌，免得两个量帧数的各占一个名额互相等
free() { for g in $GOT; do rm -rf $D/$g; done; }; trap free EXIT; trap '[ -n "$P" ] && kill -- -$P -$W 2>/dev/null; exit 130' INT TERM   # 停下时连它开的浏览器一起停
while :; do for i in $SLOTS; do L=$D/$i
  # 有人排着要量帧数：普通测试先别进场
  if [ $NEED = 1 ] && [ $i != blender ]; then P=$(cat $D/perf/pid 2>/dev/null); [ -n "$P" ] && kill -0 $P 2>/dev/null && continue; fi
  case " $GOT " in *" $i "*) continue ;; esac
  [ $NEED = 3 ] && [ $i != perf ] && case "$GOT" in *perf*) ;; *) break ;; esac   # 没拿到 perf 牌，就什么都不占
  if mkdir $L 2>/dev/null; then echo $$ > $L/pid; GOT="$GOT $i"
    if [ $(echo $GOT | wc -w) -ge $NEED ]; then set -m; $NICE "$@" & P=$!; ( sleep $MAX; kill -- -$P ) 2>/dev/null & W=$!; set +m; wait $P; R=$?; kill -- -$W -$P 2>/dev/null; exit $R; fi
  else P=$(cat $L/pid 2>/dev/null); [ -n "$P" ] && ! kill -0 $P 2>/dev/null && rm -rf $L; fi
done; sleep .5; done
