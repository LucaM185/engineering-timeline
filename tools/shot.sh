#!/bin/zsh
# usage: tools/shot.sh <id> <t1,t2,t3,t4> [width per frame, default 800]  -> shots/<id>.png (2 per row) and prints errors
cd "$(dirname $0)/.."; W=${3:-800}; n=$(echo $2 | tr ',' '\n' | wc -l); cols=$(( n>1 ? 2 : 1 )); H=$(( (n+cols-1)/cols * W*9/16 ))
B=$(ls -d ~/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-mac*/headless_shell | head -1)
U="file://$PWD/tools/sheet.html?id=$1&t=$2&w=$W"; node --check scenes/$1.js || exit 1
"$B" --headless --disable-gpu --allow-file-access-from-files --hide-scrollbars --window-size=$((W*cols)),$H --virtual-time-budget=4000 --screenshot=shots/$1.png "$U" 2>&1 | grep -i -E "console|error" | grep -v -i "ssl\|dbus\|display_link"
"$B" --headless --disable-gpu --allow-file-access-from-files --virtual-time-budget=4000 --dump-dom "$U" 2>/dev/null | grep -o "<title>[^<]*"
