"""서브퀘 #62 대머리의 광합성 — 땅에 묻힌 대머리·흙구덩이·물 이펙트 그림 자르기.
사용: python3 tools/sq62/cut.py 대머리시트.png 이펙트시트.png
대머리 시트(4칸×3줄): 1줄 묻힘 기본·놀람(!)·배고픔(닭다리 말풍선)·젖음 / 2줄 젖음+반짝·기어 나옴·쪼그려 일어남·흙투성이 서기
                      3줄 옆 걷기(왼쪽을 봄)·손 흔들기·얼굴 기본·얼굴 젖음 찡그림
 - 몸에서 떨어진 조각: 흙 부스러기(아래쪽)는 남기고, 머리 위 효과 표시(!·손 흔드는 줄)는 지움. 닭다리 말풍선(2번)·반짝(4번)은 남김.
 → assets/sq/sq62/bald.webp (240×200 칸 16개: 0~9 포즈, 10~13 오른쪽 걷기(걷기 한 장을 뒤집어 위아래로), 14~15 서 있기 흔들), f0·f1.png
이펙트 시트(4칸×2줄): 흙구덩이·넓은 구덩이·흙더미·흩어진 흙 / 물방울·물줄기·물 튀김·물웅덩이
 → hole0~3.png, water0~3.png (가장자리 반투명 흰 번짐 제거)
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT='assets/sq/sq62'; os.makedirs(OUT,exist_ok=True)
def unfringe(s):
    s=s.copy(); al=s[...,3].astype(int); r,g,b=[s[...,k].astype(int) for k in range(3)]
    kill=(al<40)|((al<200)&(r>225)&(g>225)&(b>225))
    s[...,3]=np.where(kill,0,s[...,3]); return s
def comps(s):
    m=s[...,3]>0; lab,n=nd.label(nd.binary_dilation(m,iterations=2)); return m,lab,n
def keep(s, low_keep=0.62, keep_all=False):
    """가장 큰 덩어리 + (keep_all이면 전부) / 아래쪽(셀 높이 low_keep 아래)에 있는 작은 흙 부스러기"""
    m,lab,n=comps(s)
    if n<=1: return s
    sz=nd.sum(m,lab,range(1,n+1)); big=int(np.argmax(sz))+1; H=s.shape[0]
    ok=np.zeros(n+1,bool); ok[big]=True
    for k in range(1,n+1):
        if keep_all: ok[k]=True; continue
        ys=np.where((lab==k).any(1))[0]
        if ys.min()>H*low_keep: ok[k]=True
    s=s.copy(); s[...,3]=np.where(ok[lab]&m,s[...,3],0); return s
a=unfringe(np.array(Image.open(sys.argv[1]).convert('RGBA'))); H,W=a.shape[:2]; cw,ch=W/4,H/3
cell=lambda r,c:a[int(r*ch):int((r+1)*ch),int(c*cw):int((c+1)*cw)]
fr=[]
for i in range(10):
    r,c=divmod(i,4); s=cell(r,c)
    s=keep(s, keep_all=(i in (2,4)), low_keep=(2 if i in (8,9) else 0.62))
    fr.append(Image.fromarray(s))
CW,CH,TALL,FOOT=240,200,150,192
def bbox(f):
    al=np.array(f)[...,3]>0; ys=np.where(al.any(1))[0]; xs=np.where(al.any(0))[0]; return xs[0],ys[0],xs[-1],ys[-1]
# 서 있는 7번(흙 빼고 몸) 키 기준: 맨 위 ~ 신발 바닥
x0,t,x1,b=bbox(fr[7]); sc=TALL/(b-t+1)
cells=[]
def place(f,dy=0,flip=False):
    if flip: f=f.transpose(Image.FLIP_LEFT_RIGHT)
    x0,t,x1,b=bbox(f); cx=(x0+x1)/2
    g=f.resize((round(f.width*sc),round(f.height*sc)),Image.LANCZOS)
    c=Image.new('RGBA',(CW,CH)); c.paste(g,(round(CW/2-cx*sc),round(FOOT-b*sc)+dy),g); cells.append(c)
for f in fr: place(f)
for dy in (0,-3,0,-3): place(fr[8],dy,flip=True)
for dy in (0,-1): place(fr[7],dy)
sh=Image.new('RGBA',(CW*len(cells),CH))
for i,c in enumerate(cells):
    x=np.array(c)[...,3]
    if x[:,0].max() or x[:,-1].max() or x[0].max(): print('경고: 칸',i,'가장자리 닿음')
    sh.paste(c,(i*CW,0))
sh.save(f'{OUT}/bald.webp',lossless=True); print('frames',len(cells),'scale',round(sc,3))
for k,c in ((0,2),(1,3)):
    f=Image.fromarray(keep(cell(2,c))); f=f.crop(f.getbbox()); w,h=f.size; s=max(w,h)
    q=Image.new('RGBA',(s,s)); q.paste(f,((s-w)//2,s-h),f); q.resize((128,128),Image.LANCZOS).save(f'{OUT}/f{k}.png')
e=unfringe(np.array(Image.open(sys.argv[2]).convert('RGBA'))); H,W=e.shape[:2]; cw,ch=W/4,H/2
for r,nm in ((0,'hole'),(1,'water')):
    for c in range(4):
        s=e[int(r*ch):int((r+1)*ch),int(c*cw):int((c+1)*cw)]
        im=Image.fromarray(s); bb=im.getbbox(); im=im.crop(bb); w,h=im.size; m=max(w,h)
        q=Image.new('RGBA',(m,m)); q.paste(im,((m-w)//2,m-h),im)   # 바닥 맞춤
        q.resize((256,256),Image.LANCZOS).save(f'{OUT}/{nm}{c}.png')
print('fx ok')
