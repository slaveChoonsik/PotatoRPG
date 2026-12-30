"""메인 EP.10 그림(2026-12-30 사용자) → assets/ep10/
- CG 8장(1672×941) → cg_*.webp
- 신 이펙트 4×4(godfx) · 포탈 4×4(portal) → 256칸 시트(칸마다 그림 덩어리 가운데, 같은 배율), 조각은 가장 가까운 큰 그림에 붙임
- 도야 시트(3줄×4): 줄1 책상 2·책 읽기·지팡이 / 줄2 지팡이 4포즈(마법진 포함) → dy10.webp 300칸 6장, 줄3 얼굴 4 → dyf0~3.png
python3 tools/ep10cut.py 원본폴더"""
import sys,os,numpy as np
from PIL import Image;from scipy import ndimage as nd
S=sys.argv[1];O='assets/ep10'
for k in ['portal','realm','god','curse','godcast','godfade','doya','town']:
    Image.open(f'{S}/cg_{k}.png').convert('RGB').resize((1672,941),Image.LANCZOS).save(f'{O}/cg_{k}.webp',quality=90)
def grid(src,dst,win=1.3):
    a=np.array(Image.open(src).convert('RGBA'));H,W=a.shape[:2];cw,ch=W/4,H/4;Oc=256;sc=Oc/(max(cw,ch)*win)
    al=a[...,3]>8;l,n=nd.label(al);objs=nd.find_objects(l);sz=nd.sum(al,l,range(1,n+1));best={}
    for j,s in enumerate(objs):
        cy,cx=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2;k=(min(3,int(cy/ch)),min(3,int(cx/cw)))
        if k not in best or sz[j]>sz[best[k]]:best[k]=j
    cells={k:np.zeros((H,W),bool) for k in best}
    bot=[max(objs[i][0].stop for k,i in best.items() if k[0]==r) for r in range(4)];top=[min(objs[i][0].start for k,i in best.items() if k[0]==r) for r in range(4)]
    cut=[(bot[r]+top[r+1])/2 for r in range(3)]
    for j,s in enumerate(objs):
        cy,cx=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2;bd,bk=1e9,None
        rr=sum(cy>c for c in cut)
        for k,i in best.items():
            if k[0]!=rr:continue
            t=objs[i];d=np.hypot(max(t[1].start-cx,0,cx-t[1].stop),max(t[0].start-cy,0,cy-t[0].stop))
            if d<bd:bd,bk=d,k
        if bd>40 and sz[j]<60:continue
        cells[bk]|=l==j+1
    out=Image.new('RGBA',(Oc*4,Oc*4))
    for (r,c),m in cells.items():
        yy,xx=np.where(m);mx,my=(xx.min()+xx.max())/2,(yy.min()+yy.max())/2;x0,y0=int(mx-Oc/sc/2),int(my-Oc/sc/2);x1,y1=x0+int(Oc/sc),y0+int(Oc/sc)
        sub=np.zeros((y1-y0,x1-x0,4),np.uint8);sy0,sx0=max(0,y0),max(0,x0);sy1,sx1=min(H,y1),min(W,x1)
        sub[sy0-y0:sy1-y0,sx0-x0:sx1-x0]=a[sy0:sy1,sx0:sx1]*m[sy0:sy1,sx0:sx1,None]
        lost=m.sum()-m[sy0:sy1,sx0:sx1].sum()
        if lost>80:print('잘림',dst,r,c,lost)
        out.alpha_composite(Image.fromarray(sub).resize((Oc,Oc),Image.LANCZOS),(c*Oc,r*Oc))
    out.save(dst,lossless=True)
grid(f'{S}/godfx.png',f'{O}/godfx.webp',1.5);grid(f'{S}/portal.png',f'{O}/portal.webp')
# 도야
a=np.array(Image.open(f'{S}/doya.png').convert('RGBA'));H,W=a.shape[:2];C=300
cells=[(0,2),(0,3),(1,0),(1,1),(1,2),(1,3)]
al=a[...,3]>16;l,n=nd.label(al);objs=nd.find_objects(l);sz=nd.sum(al,l,range(1,n+1))
def cellmask(r,c):
    m=np.zeros((H,W),bool)
    for j,s in enumerate(objs):
        cy,cx=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2
        if int(cy/(H/3))==r and int(cx/(W/4))==c:m|=l==j+1
    return m
# 기준: 책 읽는 그림 몸 높이 → 250
m0=cellmask(0,2);ys,_=np.where(m0);sc=250/(ys.max()-ys.min()+1)
st=Image.new('RGBA',(C*6,C))
for i,(r,c) in enumerate(cells):
    m=cellmask(r,c);ys,xs=np.where(m);sub=a[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();sub[...,3]=np.where(m[ys.min():ys.max()+1,xs.min():xs.max()+1],sub[...,3],0)
    q=Image.fromarray(sub).resize((round(sub.shape[1]*sc),round(sub.shape[0]*sc)),Image.LANCZOS)
    if q.width>C or q.height>C:f=min(C/q.width,(C-2)/q.height);q=q.resize((int(q.width*f),int(q.height*f)),Image.LANCZOS);print('줄임',i,f)
    st.alpha_composite(q,(i*C+(C-q.width)//2,C-4-q.height))
st.save(f'{O}/dy10.webp',lossless=True)
for k in range(4):
    x0,x1=int(W*k/4),int(W*(k+1)/4);y0=int(H*2/3)-4;cell=a[y0:,x0:x1];m=cell[...,3]>24;ys,xs=np.where(m);t=ys.min();sd=xs.max()-xs.min();cx=(xs.min()+xs.max())//2
    sq=Image.new('RGBA',(sd,sd));sq.alpha_composite(Image.fromarray(cell[t:t+sd,max(0,cx-sd//2):cx+sd//2]),(max(0,sd//2-cx),0));sq.resize((192,192),Image.LANCZOS).save(f'{O}/dyf{k}.png')
print('ok')
