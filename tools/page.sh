#!/bin/zsh
# usage: tools/page.sh <id> <W,H> <out.png> : the real page at one scene
cd "$(dirname $0)/.."; B=$(ls -d ~/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-mac*/headless_shell | head -1)
"$B" --headless --disable-gpu --allow-file-access-from-files --hide-scrollbars --window-size=$2 --virtual-time-budget=${4:-9000} --screenshot=$3 "file://$PWD/index.html#$1" 2>&1 | grep -i console
