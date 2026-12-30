"""서브퀘 #61 배달원 대머리 그림 자르기.
사용: python3 tools/sq61/cut.py 시트.png
시트(4칸×3줄, 투명 PNG): 1줄 정면·3/4·뒤·옆 걷기 / 2줄 손 흔들기·가방 열기·상자 건네기·지침 / 3줄 얼굴 4(기본·활짝·놀람·곤란)
→ assets/sq/sq61/bald.webp (240×200 칸 20개: 포즈 0~7, 옆 걷기 8~11, 앞 걷기 12~15, 뒤 걷기 16~19 — 걷기는 한 장을 위아래로 흔들어 씀)
→ assets/sq/sq61/f0~3.png (128×128)
원본의 반투명 빨강·노랑 번짐(알파 64 미만)과 떨어진 효과 조각(느낌표 줄·입김)은 지우고 가장 큰 덩어리만 남김.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT='assets/sq/sq61'; os.makedirs(OUT,exist_ok=True)
a=np.array(Image.open(sys.argv[1]).convert('RGBA'))
H,W=a.shape[:2]; cw,ch=W/4,H/3
def big(sub):
    s=sub.copy(); al=s[...,3]; s[...,3]=np.where(al<64,0,al)
    m=s[...,3]>0; lab,n=nd.label(nd.binary_dilation(m,iterations=1))
    if n>1:
        sz=nd.sum(m,lab,range(1,n+1)); k=int(np.argmax(sz))+1; s[...,3]=np.where(lab==k,s[...,3],0)
    # 가장자리 반투명 번짐 중 빨강·노랑(원본 흰 테두리 대신 생긴 색 띠)만 지움 — 검은 윤곽선은 그대로
    al=s[...,3].astype(int); r,g,b=[s[...,k].astype(int) for k in range(3)]
    halo=(al<230)&(((r-g>70)&(r-b>70))|((r>200)&(g>170)&(b<120)))
    s[...,3]=np.where(halo,0,s[...,3])
    return Image.fromarray(s)
def cell(r,c):
    return a[int(r*ch):int((r+1)*ch),int(c*cw):int((c+1)*cw)]
fr=[big(cell(r,c)) for r in range(2) for c in range(4)]
CW,CH,TALL,FOOT=240,200,164,192
def bb(f):
    al=np.array(f)[...,3]>0; ys=np.where(al.any(1))[0]; return ys[0],ys[-1]
t0,b0=bb(fr[0]); sc=TALL/(b0-t0+1)
cells=[]
def place(f,dy=0):
    al=np.array(f)[...,3]>0; ys=np.where(al.any(1))[0]; t,b=ys[0],ys[-1]
    low=al[(t+b)//2:]; xs=np.where(low.any(0))[0]; cx=(xs[0]+xs[-1])/2
    g=f.resize((round(f.width*sc),round(f.height*sc)),Image.LANCZOS)
    c=Image.new('RGBA',(CW,CH),(0,0,0,0)); c.paste(g,(round(CW/2-cx*sc),round(FOOT-b*sc)+dy),g); cells.append(c)
for f in fr: place(f)
for base in (3,0,2):
    for dy in (0,-3,0,-3): place(fr[base],dy)
sh=Image.new('RGBA',(CW*len(cells),CH))
for i,c in enumerate(cells):
    x=np.array(c)[...,3]
    if x[:,0].max() or x[:,-1].max() or x[0].max(): print('경고: 칸',i,'가장자리 닿음')
    sh.paste(c,(i*CW,0))
sh.save(f'{OUT}/bald.webp',lossless=True); print('frames',len(cells),'scale',round(sc,3))
for c in range(4):
    f=big(cell(2,c)); f=f.crop(f.getbbox()); w,h=f.size; s=max(w,h)
    q=Image.new('RGBA',(s,s)); q.paste(f,((s-w)//2,s-h),f); q.resize((128,128),Image.LANCZOS).save(f'{OUT}/f{c}.png')
