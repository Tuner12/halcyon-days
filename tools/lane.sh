#!/bin/bash
# 排队跑重活：tools/lane.sh 命令…　Blender 全机一次一个（一个就要 4 GB 内存），无界面浏览器和其他最多三个。
D=/tmp/hd-lanes; mkdir -p $D; case "$1 $2" in *lender*) SLOTS="blender" ;; *) SLOTS="1 2 3" ;; esac
while :; do for i in $SLOTS; do L=$D/$i
  if mkdir $L 2>/dev/null; then echo $$ > $L/pid; trap "rm -rf $L" EXIT INT TERM; "$@"; exit $?; fi
  P=$(cat $L/pid 2>/dev/null); [ -n "$P" ] && ! kill -0 $P 2>/dev/null && rm -rf $L
done; sleep .5; done
