"""서브퀘 #49·#50 그림(2026-12-30 사용자): 반짝임 이펙트 시트 4×3 → assets/sq/sq49/fx.webp (256칸 4×3, 칸 가운데 그대로, 같은 배율)
줄1 반짝임 4(작은 별·무리·큰 별·흩어짐) / 줄2 빛줄기(가로·오름·내림·호) / 줄3 육각형(빈·채움·마법진·흩어짐)
+ 아이콘: 머리띠·훈장 → 256 정사각
python3 tools/sq49fx.py fx시트 머리띠 훈장"""
import sys,numpy as np
from PIL import Image;from scipy import ndimage as nd
a=np.array(Image.open(sys.argv[1]).convert('RGBA'));H,W=a.shape[:2];cw,ch=W/4,H/3;sc=256/(max(cw,ch)*1.3);O=256
al=a[...,3]>8;l,n=nd.label(al);out=Image.new('RGBA',(O*4,O*3))
cells=[[np.zeros((H,W),bool) for c in range(4)] for r in range(3)]
objs=nd.find_objects(l);sz=nd.sum(al,l,range(1,n+1));best={}
for j,s in enumerate(objs):
    cy,cx=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2;k=(min(2,int(cy/ch)),min(3,int(cx/cw)))
    if k not in best or sz[j]>sz[best[k]]:best[k]=j
for j,s in enumerate(objs):   # 조각은 가장 가까운 칸의 큰 그림에 붙임
    cy,cx=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2;bd,bk=1e9,None
    for k,i in best.items():
        t=objs[i];d=np.hypot(max(t[1].start-cx,0,cx-t[1].stop),max(t[0].start-cy,0,cy-t[0].stop))
        if d<bd:bd,bk=d,k
    if bd>25 and sz[j]<80:continue
    cells[bk[0]][bk[1]]|=l==j+1
for r in range(3):
    for c in range(4):
        m=cells[r][c];yy,xx=np.where(m);mx,my=(xx.min()+xx.max())/2,(yy.min()+yy.max())/2;x0,y0=int(mx-O/sc/2),int(my-O/sc/2);x1,y1=x0+int(O/sc),y0+int(O/sc)
        sub=np.zeros((y1-y0,x1-x0,4),np.uint8);sy0,sx0=max(0,y0),max(0,x0);sy1,sx1=min(H,y1),min(W,x1)
        sub[sy0-y0:sy1-y0,sx0-x0:sx1-x0]=a[sy0:sy1,sx0:sx1]*m[sy0:sy1,sx0:sx1,None]
        lost=m.sum()-m[sy0:sy1,sx0:sx1].sum()
        if lost>50:print('잘림',r,c,lost)
        out.alpha_composite(Image.fromarray(sub).resize((O,O),Image.LANCZOS),(c*O,r*O))
out.save('assets/sq/sq49/fx.webp',lossless=True)
def icon(src,dst):
    b=np.array(Image.open(src).convert('RGBA'));m=b[...,3]>8;ys,xs=np.where(m);p=b[ys.min():ys.max()+1,xs.min():xs.max()+1];h,w=p.shape[:2];sd=int(max(h,w)*1.06)
    q=Image.new('RGBA',(sd,sd));q.alpha_composite(Image.fromarray(p),((sd-w)//2,(sd-h)//2));q.resize((256,256),Image.LANCZOS).save(dst)
icon(sys.argv[2],'assets/sq/sq49/band.png');icon(sys.argv[3],'assets/sq/sq49/medal.png')
print('ok')
