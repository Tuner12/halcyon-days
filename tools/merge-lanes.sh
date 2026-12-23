#!/bin/bash
# 把各工作区的分支合进当前分支；build/ 和 index.html 是产物，冲突时丢掉，最后统一重打
for n in "$@"; do
  git merge --no-edit -q rebuild-$n >/dev/null 2>&1
  [ -f .git/MERGE_HEAD ] || { echo "$n 已合"; continue; }
  git diff --name-only --diff-filter=U | grep "^build/\|__pycache__\|^index.html" | while read -r f; do git checkout -q HEAD -- "$f" 2>/dev/null || git rm -q --cached "$f"; done
  U=$(git diff --name-only --diff-filter=U); [ -n "$U" ] && { echo "$n 有冲突，要手工合："; echo "$U"; exit 1; }
  git commit -qm "合并 $n" && echo "$n 已合"
done
