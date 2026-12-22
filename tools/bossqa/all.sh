#!/bin/bash
# th fl L G
cd /home/claude/qa
N=${N:-4}
while read th fl L G PN; do [ -z "$th" ] && continue
 PN=${PN:-4} timeout 1500 node run.js $th $fl $L $G $N ${CAP:-250} > out/$th$fl-$L$G${TAG}.json 2>out/$th$fl.err
 python3 sum.py out/$th$fl-$L$G${TAG}.json
done
