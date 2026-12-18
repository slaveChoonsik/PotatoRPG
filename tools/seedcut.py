"""사용자가 보낸 씨앗 봉투 그림(감자·고구마·당근·밀 가로 한 장, 투명 배경)을 원래 도트 격자(약 11px)로 되돌려
128x128 투명 아이콘으로 만든다: python3 tools/seedcut.py <그림.png> <출력 폴더> → seed_{p,s,c,w}.png 를 assets/farm/ 에 복사"""
import sys
from PIL import Image;import numpy as np
src,outdir=sys.argv[1],sys.argv[2]
im=np.array(Image.open(src).convert('RGBA')).astype(int)
names=['p','s','c','w'];boxes=[(78,465),(621,1008),(1165,1551),(1708,2094)]
res=[]
for nm,(x0,x1) in zip(names,boxes):
    a=im[:,x0:x1+1,3];rows=np.where((a>40).any(1))[0];y0,y1=rows.min(),rows.max()
    sub=im[y0:y1+1,x0:x1+1];H,W=sub.shape[:2]
    nw,nh=round(W/11.15),round(H/11.2)
    out=np.zeros((nh,nw,4),np.uint8)
    for j in range(nh):
        for i in range(nw):
            ya,yb=(j+.25)*H/nh,(j+.75)*H/nh;xa,xb=(i+.25)*W/nw,(i+.75)*W/nw
            c=sub[int(ya):max(int(ya)+1,int(yb)),int(xa):max(int(xa)+1,int(xb))].reshape(-1,4)
            al=np.median(c[:,3])
            if al<128:continue
            c=c[c[:,3]>=128];med=np.median(c[:,:3],axis=0)
            out[j,i,:3]=med;out[j,i,3]=255
    print(nm,W,H,nw,nh)
    res.append((nm,Image.fromarray(out)))
for nm,t in res:
    t.save(f'{outdir}/native_{nm}.png')
    s=3;big=t.resize((t.width*s,t.height*s),Image.NEAREST)
    c=Image.new('RGBA',(128,128),(0,0,0,0));c.alpha_composite(big,((128-big.width)//2,(128-big.height)//2));c.save(f'{outdir}/seed_{nm}.png')
    c.resize((64,64),Image.NEAREST) if False else None
    # 64px: 원본 격자 크기 그대로(≈1.5배) — 가장 가까운 정수 배 대신 박스 축소 후 알파 이진화
    sm=t.resize((round(t.width*1.5),round(t.height*1.5)),Image.NEAREST)
    c2=Image.new('RGBA',(64,64),(0,0,0,0));c2.alpha_composite(sm,((64-sm.width)//2,(64-sm.height)//2));c2.save(f'{outdir}/seed_{nm}_s.png')
