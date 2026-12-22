import numpy as np
from PIL import Image
from cut import *
A=np.array(Image.open('/home/claude/up3/1-2ec703e4.png').convert('RGBA'))
def reg(x0,y0,x1,y1,n):
    cs=cells(A[y0:y1,x0:x1],n,amin=3000);print((x0,y0),len(cs),[c['p'].shape for c in cs]);return cs
idle=reg(470,0,1536,190,4);walk=reg(440,190,1536,345,6);hit=reg(830,390,1536,545,4);roar=reg(740,690,1536,860,4)
CS=224;W=Image.new('RGBA',(CS*9,CS));k=0
for grp in (idle,hit,roar[1:2]):
    sc=170/max(c['bh'] for c in grp)
    for f in grp: W.paste(Image.fromarray(np.clip(place(f,CS,sc,8),0,255).astype('uint8')),(k*CS,0));k+=1
W.save('out/golem.png')
pt=tidy(A[0:400,0:450]);Image.fromarray(np.clip(pt,0,255).astype('uint8')).save('out/golem_sheetart.png')
# 일러스트 (세로 그림) → 얼굴·전신
B=Image.open('/home/claude/up3/0-f9ac01f4.png').convert('RGB');B.resize((512,768),Image.LANCZOS).save('out/golem_full.jpg',quality=88)
