"""서브퀘 #63 가로등 대머리·충전 이펙트·보조배터리 그림 자르기.
사용: python3 tools/sq63/cut.py 대머리시트.png 이펙트시트.png
대머리 시트(4칸×3줄): 1줄 가로등에 정수리 대기 3 + 떨어져 나옴 / 2줄 머리 긁기·배터리 꺼냄·배터리 들기·걸어 나감 / 3줄 얼굴 4(기본·긁적·심드렁·실망)
 - 시트 속 검은 가로등 기둥은 지움(마을광장의 진짜 가로등 옆에 세움). 머리와 맞닿은 윤곽선은 남김.
 - 원본 반투명 빨강 번짐, 떨어진 효과 조각(물음표·느낌표 줄·입김)은 지움.
 → assets/sq/sq63/bald.webp (240×200 칸 16개: 포즈 0~7, 옆 걷기 8~11(7번 한 장을 위아래로), 서 있기 흔들 12~15), f0~3.png
이펙트 시트(3칸×2줄): 정수리 깜빡임 약·강·약 / 방전 배터리·1% 충전 배터리·보조배터리(별 3개 빼고)
 → glow0~2.png, bat0.png, bat1.png, powerbank.png
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT='assets/sq/sq63'; os.makedirs(OUT,exist_ok=True)
def unfringe(s, glow=False):
    s=s.copy(); al=s[...,3].astype(int); r,g,b=[s[...,k].astype(int) for k in range(3)]
    kill=(al<64)|((al<235)&(r-g>70)&(r-b>70))
    if not glow: kill|=(al<230)&(r>200)&(g>170)&(b<120)
    s[...,3]=np.where(kill,0,s[...,3]); return s
def biggest(s):
    m=s[...,3]>0; lab,n=nd.label(nd.binary_dilation(m,iterations=1))
    if n>1:
        sz=nd.sum(m,lab,range(1,n+1)); k=int(np.argmax(sz))+1; s[...,3]=np.where(lab==k,s[...,3],0)
    return s
def depole(s):
    al=s[...,3]>128; cnt=al.sum(0); tall=np.where(cnt>0.8*cnt.max())[0]
    if cnt.max()<0.7*s.shape[0] or not len(tall): return s
    x0,x1=tall.min(),tall.max(); r,g,b=[s[...,k].astype(int) for k in range(3)]
    mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b)
    polec=((mx<160)&(mx-mn<40))|((r>140)&(g>100)&(b<100)&(r-b>60))
    skin=(r>200)&(g>150)&(b>120)
    near=nd.binary_dilation(skin,iterations=2)
    band=np.zeros_like(al); band[:,max(0,x0-22):x1+32]=True
    kill=band&polec&~near
    s=s.copy(); s[...,3]=np.where(kill,0,s[...,3]); return biggest(s)
a=np.array(Image.open(sys.argv[1]).convert('RGBA')); H,W=a.shape[:2]; cw,ch=W/4,H/3
cell=lambda r,c:a[int(r*ch):int((r+1)*ch),int(c*cw):int((c+1)*cw)]
fr=[]
for r in range(2):
    for c in range(4):
        s=unfringe(cell(r,c))
        if r==0 and c<3: s=depole(s)
        fr.append(Image.fromarray(biggest(s)))
CW,CH,TALL,FOOT=240,200,164,192
def box(f):
    al=np.array(f)[...,3]>0; ys=np.where(al.any(1))[0]; return ys[0],ys[-1]
t,b=box(fr[4]); sc=TALL/(b-t+1)   # 서 있는 4번 키 기준
cells=[]
def place(f,dy=0,anchor=None):
    al=np.array(f)[...,3]>0; ys=np.where(al.any(1))[0]; bt=ys[-1]
    low=al[bt-int(40/sc):bt+1]; xs=np.where(low.any(0))[0]; cx=(xs[0]+xs[-1])/2 if anchor is None else anchor
    g=f.resize((round(f.width*sc),round(f.height*sc)),Image.LANCZOS)
    c=Image.new('RGBA',(CW,CH)); c.paste(g,(round(CW/2-cx*sc),round(FOOT-bt*sc)+dy),g); cells.append(c)
for f in fr: place(f)
for dy in (0,-3,0,-3): place(fr[7],dy)
for dy in (0,0,-1,-1): place(fr[6],dy)
sh=Image.new('RGBA',(CW*len(cells),CH))
for i,c in enumerate(cells):
    x=np.array(c)[...,3]
    if x[:,0].max() or x[:,-1].max() or x[0].max(): print('경고: 칸',i,'가장자리 닿음')
    sh.paste(c,(i*CW,0))
sh.save(f'{OUT}/bald.webp',lossless=True); print('frames',len(cells),'scale',round(sc,3))
for c in range(4):
    f=Image.fromarray(biggest(unfringe(cell(2,c)))); f=f.crop(f.getbbox()); w,h=f.size; s=max(w,h)
    q=Image.new('RGBA',(s,s)); q.paste(f,((s-w)//2,s-h),f); q.resize((128,128),Image.LANCZOS).save(f'{OUT}/f{c}.png')
e=np.array(Image.open(sys.argv[2]).convert('RGBA')); H,W=e.shape[:2]; cw,ch=W/3,H/2
names=[['glow0','glow1','glow2'],['bat0','bat1','powerbank']]
for r in range(2):
    for c in range(3):
        s=unfringe(e[int(r*ch):int((r+1)*ch),int(c*cw):int((c+1)*cw)],glow=True)
        if names[r][c]=='powerbank':
            # 위쪽 별 3개 빼기: 가장 큰 덩어리(배터리+케이블)만
            s=biggest(s)
        im=Image.fromarray(s); im=im.crop(im.getbbox()); w,h=im.size; m=max(w,h)
        q=Image.new('RGBA',(m,m)); q.paste(im,((m-w)//2,(m-h)//2),im); q.resize((256,256),Image.LANCZOS).save(f'{OUT}/{names[r][c]}.png')
print('fx ok')
