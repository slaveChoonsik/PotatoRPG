"""머쉬 새 시트(4장) → assets/mush/mush.png(200px 칸) + face0~3.png
사용: python3 tools/mushcut.py 기본시트.png 컷신시트.png 표정시트.png   (원본 시트는 저장소에 없음 — 사용자가 보낸 그림)"""
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as ni
BASE,CUTS,FACE=[np.array(Image.open(p).convert('RGBA')).astype('float32') for p in sys.argv[1:4]]
def resize(p,s):  # 알파를 곱한 상태로 크기를 바꿔 테두리에 흰색·검은색이 번지지 않게
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];sz=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(sz,Image.LANCZOS)) for i in range(4)]
    al=np.clip(c[3],0,255);al[al<10]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def clean(p,fx):
    al=p[...,3].copy()
    if fx: al=np.clip((al-34)*255/221,0,255)                                  # 빛·꽃잎은 은은한 투명도를 살린다
    else:
        l,n=ni.label(al>110,np.ones((3,3)));c=ni.sum(np.ones_like(l),l,range(1,n+1));k=1+int(np.argmax(c))
        al=np.where(ni.binary_dilation(l==k,iterations=1),al,0);al[al<90]=0;al=np.where(al>215,255,al)
    q=p.copy();q[...,3]=al;return q
# 칸: (시트, [(x0,x1)...], 위, 바닥선, 서 있는 키, 빛 효과가 시작되는 칸)
R=[('dir',BASE,[(500,652),(882,1030),(703,837)],40,238,195,9),
 ('idle',BASE,[(517,645),(661,788),(804,931),(947,1075),(1092,1221)],283,461,174,9),
 ('run',BASE,[(755,845),(871,962),(984,1075),(1096,1190),(1212,1303),(1325,1416)],514,648,130,9),
 ('fw',BASE,[(24,130),(142,244),(256,357),(369,471),(479,579),(590,691)],706,861,148,9),
 ('bw',BASE,[(743,852),(865,969),(981,1087),(1099,1202),(1213,1316),(1327,1430)],708,860,146,9),
 ('bow',CUTS,[(389,514),(551,677),(710,837),(869,1001),(1030,1162),(1191,1314)],29,182,150,9),
 ('give',CUTS,[(867,977),(992,1099),(1113,1219),(1232,1351)],215,361,141,9),
 ('cast',CUTS,[(774,878),(885,987),(994,1097),(1105,1207),(1219,1318),(1329,1436)],398,537,132,3),
 ('vanish',CUTS,[(738,836),(843,935),(944,1033),(1044,1134),(1141,1235),(1243,1329),(1343,1432)],766,909,139,1)]
H=170;cells=[];idx={};info=[]
for name,S,B,top,gy,stand,fxi in R:
    idx[name]=list(range(len(cells),len(cells)+len(B)));s=H/stand;ref=None
    for i,(x0,x1) in enumerate(B):
        fx=i>=fxi;pad=5 if not fx else 6
        lf=[b for a,b in B if b<=x0];rt=[a for a,b in B if a>=x1]   # 옆 칸과의 가운데를 넘어가지 않게
        L=max([x0-pad]+[(max(lf)+x0)//2] if lf else [x0-pad]);Rr=min([x1+pad]+[(x1+min(rt))//2] if rt else [x1+pad])
        p=clean(S[top:gy+5,L:Rr],fx);r=resize(p,s);al=r[...,3]
        # 가로 자리: 첫 칸의 실루엣과 겹쳐 보고 맞춘다(동작 중 좌우로 흔들리지 않게)
        c=np.zeros((200,200,4),'float32');oy=round(192-(gy-top)*s)
        def put(ox):
            c[:]=0;y0=max(0,oy);y1=min(200,oy+r.shape[0]);X0=max(0,ox);X1=min(200,ox+r.shape[1]);c[y0:y1,X0:X1]=r[y0-oy:y1-oy,X0-ox:X1-ox]
        mid=100-round(((x0+x1)/2-L)*s)
        if ref is None or (name=='vanish' and i>=5) or name=='dir': put(mid)
        else:
            best=min(range(mid-16,mid+17),key=lambda o:(put(o),np.abs(np.minimum(c[:150,:,3],200)-ref).sum())[1]);put(best)
        if ref is None: ref=np.minimum(c[:150,:,3],200).copy()
        im=Image.fromarray(np.clip(c,0,255).astype('uint8'));cells.append(im);b=im.getbbox();info.append((name,i,b))
cells.append(cells[2].transpose(Image.FLIP_LEFT_RIGHT));idx['sideR']=[len(cells)-1]
W=Image.new('RGBA',(200*len(cells),200))
for i,c in enumerate(cells): W.paste(c,(i*200,0))
W.save('assets/mush/mush.png');print(len(cells),idx)
for t in info:
    if t[2][0]<2 or t[2][2]>198 or t[2][1]<2: print('가장자리 닿음',t)
# 표정: 기본 · 부드러운 미소 · 차가운 시선 · 눈웃음 (이름표 위까지만)
for n,(x0,x1) in enumerate([(322,474),(480,629),(1104,1262),(636,783)]):
    p=clean(FACE[43:182,x0:x1],False);ys,xs=np.where(p[...,3]>0);p=p[ys.min():ys.max()+1,xs.min():xs.max()+1]
    r=resize(p,min(252/p.shape[1],252/p.shape[0]));c=Image.new('RGBA',(256,256));f=Image.fromarray(r.astype('uint8'));c.paste(f,((256-f.width)//2,256-f.height));c.save(f'assets/mush/face{n}.png')
