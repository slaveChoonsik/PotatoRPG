"""서브퀘 #54 감정평가사 대머리(2026-12-30 사용자 시트 3줄×4칸) → assets/sq/sq54/
줄1 앞·옆(오른쪽을 봄)·뒤·안경 올리기 / 줄2 손가락(웃음)·돋보기·정수리 가리키기·화남 → bald.webp(260칸 8장, 몸 172)
줄3 얼굴 4(으쓱·웃음·물음·화남) → f0~3.png(192) / 안경 → glass.png(256)
python3 tools/sq54cut.py 시트 안경"""
import sys,numpy as np
from PIL import Image;from scipy import ndimage as nd
OUT='assets/sq/sq54';C=260
a=np.array(Image.open(sys.argv[1]).convert('RGBA'));H,W=a.shape[:2]
al=a[...,3]>24;rgb=a[...,:3].astype(int);dark=(rgb.max(-1)<110)&(a[...,3]>128)
top=a.copy();top[int(H*2/3)-8:]=0
body=nd.binary_fill_holes(nd.binary_closing(dark&(np.arange(H)[:,None]<H*2/3-8),iterations=2))
lb,n=nd.label(body);sl=nd.find_objects(lb)
mains=[i+1 for i,s in enumerate(sl) if (lb[s]==i+1).sum()>3000];assert len(mains)==8,len(mains)
info=[]
for i in mains:ys,xs=np.where(lb==i);info.append((i,ys.min(),ys.max(),xs.min(),xs.max()))
info.sort(key=lambda t:(int((t[1]+t[2])/2/(H/3)),t[3]))
own=np.zeros((H,W),int)
for idx,(i,*_ ) in enumerate(info):own[lb==i]=idx+1
la,na=nd.label(al&(np.arange(H)[:,None]<H*2/3-8))
for j,s in enumerate(nd.find_objects(la)):
    cm=la==j+1;hit=np.unique(own[cm]);hit=hit[hit>0]
    if len(hit):own[cm&(own==0)]=hit[0];continue
    if cm.sum()<12:continue
    ys,xs=np.where(cm);cy,cx=ys.mean(),xs.mean();bd,best=1e9,None
    for idx,(i,y0,y1,x0,x1) in enumerate(info):
        d=np.hypot(max(x0-cx,0,cx-x1),max(y0-cy,0,cy-y1))
        if d<bd:bd,best=d,idx
    if bd<120:own[cm]=best+1
sc=172/(info[0][2]-info[0][1]+1);st=Image.new('RGBA',(C*8,C))
for idx,(i,y0,y1,x0,x1) in enumerate(info):
    m=own==idx+1;ys,xs=np.where(m);sub=a[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();sub[...,3]=np.where(m[ys.min():ys.max()+1,xs.min():xs.max()+1],sub[...,3],0)
    q=Image.fromarray(sub).resize((round(sub.shape[1]*sc),round(sub.shape[0]*sc)),Image.LANCZOS)
    footy=(y1-ys.min()+1)*sc;cx=((x0+x1)/2-xs.min())*sc;ox=int(round(C/2-cx));oy=int(round(C-6-footy))
    assert ox>=0 and ox+q.width<=C and oy>=0,(idx,ox,oy,q.size)
    st.alpha_composite(q,(idx*C+ox,oy))
st.save(f'{OUT}/bald.webp',lossless=True)
# 얼굴: 아래 줄 칸마다 머리 둘레 정사각
for k in range(4):
    x0,x1=int(W*k/4),int(W*(k+1)/4);y0=int(H*2/3)-8;cell=a[y0:,x0:x1];m=cell[...,3]>24;ys,xs=np.where(m)
    t=ys.min();sd=int((xs.max()-xs.min())*1.0);cx=(xs.min()+xs.max())//2
    sq=Image.new('RGBA',(sd,sd));sq.alpha_composite(Image.fromarray(cell[t:t+sd,max(0,cx-sd//2):cx+sd//2]),(max(0,sd//2-cx),0))
    sq.resize((192,192),Image.LANCZOS).save(f'{OUT}/f{k}.png')
g=np.array(Image.open(sys.argv[2]).convert('RGBA'));m=g[...,3]>8;ys,xs=np.where(m);p=g[ys.min():ys.max()+1,xs.min():xs.max()+1];h,w=p.shape[:2];sd=int(max(h,w)*1.06)
q=Image.new('RGBA',(sd,sd));q.alpha_composite(Image.fromarray(p),((sd-w)//2,(sd-h)//2));q.resize((256,256),Image.LANCZOS).save(f'{OUT}/glass.png')
print('ok')
