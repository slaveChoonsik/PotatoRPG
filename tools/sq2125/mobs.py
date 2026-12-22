import numpy as np,sys
from PIL import Image
from cut import *
SH=[('/home/claude/up3/3-30c3f40f.png',['ball','turf','ghost','cone','whistle','mega']),('/home/claude/up3/4-cb5a1374.png',['seat','glove','locker','bottle','pompom','board'])]
CS=120
for path,names in SH:
    A=np.array(Image.open(path).convert('RGBA'))
    for (y0,y1),nm in zip(rows(A,6),names):
        cs=cells(A[y0:y1],11)
        print(nm,(y0,y1),len(cs),[c['p'].shape[1] for c in cs])
        walk=cs[1:5];atk=cs[5:9];hurt=cs[9:11]
        H=max(c['bh'] for c in walk);sc=min(92/H,1.0)
        frames=walk
        strip(frames,CS,sc,6).save('out/m_%s.png'%nm)
        pt=tidy(cs[0]['p']);Image.fromarray(np.clip(pt,0,255).astype('uint8')).save('out/m_%s_full.png'%nm)
