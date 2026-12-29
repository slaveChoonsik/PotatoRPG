"""비밀상인 대머리 시트(1536×1024 투명 PNG) → assets/npc/smer/
사용: python3 tools/smercut.py 시트.png
- smer.webp : 칸 210×180(발 = 176), 0 정면A 1 옆(오른쪽 봄) 2 뒤 3 정면B · 4~9 정면 걷기 · 10~15 뒤 걷기 · 16 인사 17 동전 18 두 팔 벌림
  서 있는 그림·감정 그림은 걷기 그림보다 크게 그려져 있어 걷기 크기에 맞춰 줄임(키 비교)
- f0~f5.webp : 얼굴 192×192 (능글·활짝·생각·놀람·삐침·흐뭇)
- full.webp : 큰 그림(상점 창 왼쪽)
원본이 이미 투명 바탕이라 누끼는 알파 20 미만 먼지만 지움(가장자리는 원래 어두운 테두리)."""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
O='assets/npc/smer';os.makedirs(O,exist_ok=True)
a=np.array(Image.open(sys.argv[1]).convert('RGBA'));a[a[...,3]<20]=0
fg=a[...,3]>0;L,_=nd.label(nd.binary_dilation(fg,iterations=5))
objs=[(s,i+1) for i,s in enumerate(nd.find_objects(L))]
def box(s):return s[1].start,s[0].start,s[1].stop,s[0].stop
def crop(b,lab=None):
  x0,y0,x1,y1=b;c=a[y0:y1,x0:x1].copy()
  if lab is not None:m=np.isin(L[y0:y1,x0:x1],lab);c[~m]=0
  im=Image.fromarray(c);bb=im.getbbox();return im.crop(bb)
def find(x,y):
  for s,i in objs:
    X0,Y0,X1,Y1=box(s)
    if X0<=x<X1 and Y0<=y<Y1:return s,i
  raise SystemExit(f'못 찾음 {x},{y}')
def grp(pts):
  """여러 덩어리(몸 + 느낌표 등)를 한 그림으로"""
  ss=[find(x,y) for x,y in pts];x0=min(box(s)[0] for s,_ in ss);y0=min(box(s)[1] for s,_ in ss);x1=max(box(s)[2] for s,_ in ss);y1=max(box(s)[3] for s,_ in ss)
  return crop((x0,y0,x1,y1),[i for _,i in ss])
stand=[grp([(670,100)]),grp([(870,100)]),grp([(1090,100)]),grp([(1300,100)])]
row=lambda y:[grp([(x,y)]) for x in sorted(box(s)[0]+5 for s,_ in objs if box(s)[1]<=y<box(s)[3] and box(s)[2]-box(s)[0]>80 and box(s)[0]>540)]
wf=row(290);wb=row(450)
emo=[grp([(700,650)]),grp([(950,650),(1020,580)]),grp([(1200,650),(1275,590)])]
assert len(wf)==6 and len(wb)==6,(len(wf),len(wb))
hw=np.median([i.height for i in wf]);k=hw/stand[0].height;kb=np.median([i.height for i in wb])/stand[2].height
print('줄임 정면',round(k,3),'뒤',round(kb,3))
sc=lambda im,s:im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)
fr=[sc(stand[0],k),sc(stand[1],k),sc(stand[2],kb),sc(stand[3],k)]+wf+wb+[sc(e,k) for e in emo]
CW,CH,FT=210,180,176
sh=Image.new('RGBA',(CW*len(fr),CH))
for i,im in enumerate(fr):
  if im.width>CW or im.height>FT:im=sc(im,min(CW/im.width,FT/im.height))
  sh.alpha_composite(im,(i*CW+(CW-im.width)//2,FT-im.height))
sh.save(f'{O}/smer.webp',quality=92,method=6);print('칸',len(fr),sh.size)
# 얼굴: 아래 줄 6개, 각 255칸
for j in range(6):
  x0=j*256;c=a[766:1024,x0:x0+256].copy();im=Image.fromarray(c);bb=im.getbbox();im=im.crop(bb)
  s=max(im.width,im.height);q=Image.new('RGBA',(s,s));q.alpha_composite(im,((s-im.width)//2,s-im.height));q.resize((192,192),Image.LANCZOS).save(f'{O}/f{j}.webp',quality=92)
full=grp([(250,400)]);full.save(f'{O}/full.webp',quality=92,method=6);print('full',full.size)
