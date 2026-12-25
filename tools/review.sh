#!/bin/zsh
# usage: tools/review.sh out.png id:t1,t2,t3,t4 ...  -> one stacked contact sheet
cd "$(dirname $0)/.."; o=$1; shift; f=()
one(){ echo "$1 $(tools/shot.sh $1 $2 700)"; cp shots/$1.png $o.$1.png }
for i in $@; do f+=$o.${i%%:*}.png; one ${i%%:*} ${i##*:} & (( ++n % 4 )) || wait; done; wait
python3 - $o $f <<'P'
import sys
from PIL import Image
a=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
o=Image.new('RGB',(a[0].width,sum(i.height for i in a)));y=0
for i in a:o.paste(i,(0,y));y+=i.height
o.save(sys.argv[1])
P
rm -f $f
