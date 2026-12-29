"""서브퀘 #49 공명회 포즈(2026-12-30 사용자 시트 3줄×6명: 기본·팔 벌림+반짝·크게 번쩍)
→ assets/npc/pb/r{0..5}.webp (260칸 3장, 몸 크기는 b{k}와 같게 172)
빛(정수리 별·번쩍 줄기)은 몸 윤곽 밖이면 밝기로 투명하게(흰 네모가 남지 않게).
조각은 가장 가까운 몸(윤곽으로 닫힌 덩어리)에 붙임 → 옆 사람 손끝이 섞이지 않음.
python3 tools/pb49cut.py 시트"""
import sys,os,numpy as np;sys.path.insert(0,os.path.join(os.path.dirname(__file__),'lotte'))
from cutlib import load,clean,bgmask
from PIL import Image;from scipy import ndimage as nd
OUT='assets/npc/pb';C=260
a=load(sys.argv[1])
if (a[...,3]<16).mean()>.3:A=G=a   # 이미 투명 바탕
else:bg=bgmask(a);A=clean(a,bg);G=clean(a,bg,glow=True)
rgb=a[...,:3].astype(int);dark=(rgb.max(-1)<110)&(a[...,3]>128)
body=nd.binary_fill_holes(nd.binary_closing(dark,iterations=2))
M=np.where(body[...,None],A,G);al=M[...,3]>24;H,W=al.shape
lb,n=nd.label(body);sl=nd.find_objects(lb)
mains=[i+1 for i,s in enumerate(sl) if (lb[s]==i+1).sum()>3000]
assert len(mains)==18,len(mains)
info=[]
for i in mains:
    ys,xs=np.where(lb==i);info.append((i,ys.min(),ys.max(),xs.min(),xs.max()))
info.sort(key=lambda t:(int((t[1]+t[2])/2/(H/3)),t[3]))
own=np.zeros((H,W),int)  # 몸 번호(1~18)
for idx,(i,*_ ) in enumerate(info):own[lb==i]=idx+1
la,na=nd.label(al)
for j,s in enumerate(nd.find_objects(la)):
    cm=la==j+1
    hit=np.unique(own[cm]);hit=hit[hit>0]
    if len(hit):own[cm&(own==0)]=hit[0];continue
    if cm.sum()<12:continue
    ys,xs=np.where(cm);cy,cx=ys.mean(),xs.mean()
    best,bd=None,1e9
    for idx,(i,y0,y1,x0,x1) in enumerate(info):
        dx=max(x0-cx,0,cx-x1);dy=max(y0-cy,0,cy-y1);d=np.hypot(dx,dy)
        if d<bd:bd,best=d,idx
    if bd<110 and cy<info[best][2]-30:own[cm]=best+1   # 발밑 점은 버림
for k in range(6):
    st=Image.new('RGBA',(C*3,C));sc=None
    for r in range(3):
        idx=r*6+k;i,y0,y1,x0,x1=info[idx]
        if r==0:sc=172/(y1-y0+1)
        m=own==idx+1;ys,xs=np.where(m)
        sub=M[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();sub[...,3]=np.where(m[ys.min():ys.max()+1,xs.min():xs.max()+1],sub[...,3],0)
        q=Image.fromarray(sub).resize((max(1,round(sub.shape[1]*sc)),max(1,round(sub.shape[0]*sc))),Image.LANCZOS)
        footy=(y1-ys.min()+1)*sc;cx=((x0+x1)/2-xs.min())*sc
        ox=int(round(C/2-cx));oy=int(round(C-6-footy))
        assert ox>=0 and ox+q.width<=C and oy>=0,(k,r,ox,oy,q.size)
        st.alpha_composite(q,(r*C+ox,oy))
    st.save(f'{OUT}/r{k}.webp',lossless=True)
print('ok')
