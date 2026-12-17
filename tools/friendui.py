"""친구 창 그림 → assets/ui/friend/ (창은 webp, 부품은 png)
사용: python3 tools/friendui.py 창배경.png 부품시트.png [마을버튼.png]   (원본은 저장소에 없음 — 사용자가 보낸 그림)
장식은 그대로 두고 평평한 줄·칸만 이어 붙여 크기를 맞춘다(통째로 늘리면 보석·리본이 찌그러진다)."""
import sys
from PIL import Image
import numpy as np
BG,PT=[np.array(Image.open(p).convert('RGBA')).astype('float32') for p in sys.argv[1:3]]
OUT='assets/ui/friend/'
def rs(p,w,h):  # 알파를 곱한 상태로 크기 조절 (테두리에 색이 번지지 않게)
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);c=[np.array(Image.fromarray(q[...,i].copy()).resize((round(w),round(h)),Image.LANCZOS)) for i in range(4)]
    al=np.clip(c[3],0,255);al[al<8]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def save(p,n,webp=False):
    i=Image.fromarray(np.clip(p,0,255).astype('uint8'))
    i.save(OUT+n+'.webp',quality=94,alpha_quality=100,method=6) if webp else i.save(OUT+n+'.png')
    print(n,p.shape[1],p.shape[0])
def clean(p,glow=False):
    p=p.copy();al=p[...,3]
    if not glow: al[al<90]=0
    else: al[:]=np.clip((al-70)*255/185,0,255)      # 옅은 빛 번짐의 네모난 끝을 없앤다
    al[al<16]=0;al[al>225]=255;p[...,3]=al;return p
def flatcol(p,x0,x1): return np.median(p[:,x0:x1],axis=1)[:,None]
def flatrow(p,y0,y1): return np.median(p[y0:y1],axis=0)[None]
def rows(p,y,n,k=3): return np.vstack([p[:y],np.repeat(flatrow(p,y-k,y+k),n,0),p[y:]])
def cols(p,x,n,k=3): return np.hstack([p[:,:x],np.repeat(flatcol(p,x-k,x+k),n,1),p[:,x:]])

# ---------- 창 ----------
bg=clean(BG)
H=bg.shape[0]
# 탭은 따로 그리므로 배경의 탭 3개를 지운다: 같은 줄의 바로 왼쪽 바탕(금선 포함)을 이어서
src=np.median(bg[166:266,158:176],axis=1)[:,None]
bg[166:266,176:1360]=np.repeat(src,1184,1)
save(bg,'win',True)
# 세로 화면용: 좌우 평평한 칸은 줄이고, 탭 줄·크림 칸·목록을 늘린다
p=np.hstack([bg[:,:200],bg[:,380:1156],bg[:,1336:]])
def stretch(p,y0,y1,n): return np.vstack([p[:y0],rs(p[y0:y1],p.shape[1],n),p[y1:]])
p=stretch(p,700,860,160+700);p=stretch(p,300,350,50+110);p=stretch(p,190,236,46+70)
save(p,'win_p',True)

# ---------- 카드 ----------
def card(x0,x1,glow,g,wide,extra,scale,name):
    y0,y1=40,318;c=clean(PT[y0:y1,x0:x1],glow);o=lambda x:x+g-x0   # g: 왼쪽(기본) 카드 기준 좌표와의 차이
    fr=c[134-y0:278-y0,o(127):o(270)].copy()                      # 얼굴 틀
    fx,fy=np.meshgrid(np.arange(fr.shape[1]),np.arange(fr.shape[0]));m=20
    cor=np.minimum(fx,fr.shape[1]-1-fx)+np.minimum(fy,fr.shape[0]-1-fy);fmask=(cor>13)&(fx>2)&(fy>3)&(fx<fr.shape[1]-2)&(fy<fr.shape[0]-3)
    fc=np.median(c[:,o(548):o(578)],axis=1)[:,None]               # 평평한 세로줄
    orn=c[:,o(250):o(541)].copy()
    c[130-y0:284-y0,o(124):o(330)]=fc[130-y0:284-y0]              # 틀 지우기
    left=c[:,:o(168)];right=left[:,::-1].copy()   # 오른쪽은 반짝이가 없는 왼쪽 장식을 뒤집어 쓴다
    mid=wide-left.shape[1]-right.shape[1];M=np.repeat(fc,mid,1)
    ox=(wide-291)//2-left.shape[1]
    M[:118-y0,ox:ox+291]=orn[:118-y0];M[118-y0:170-y0,ox+30:ox+291]=orn[118-y0:170-y0,30:]
    c=np.hstack([left,M,right])
    if extra: c=rows(c,EX-y0,extra,1)
    fh=fr.shape[0];Y=(124-y0+ (286+extra-y0))//2-fh//2+1;X=o(127)
    a=fmask[...,None];c[Y:Y+fh,X:X+fr.shape[1]]=np.where(a,fr,c[Y:Y+fh,X:X+fr.shape[1]])
    print('  얼굴 칸(%)',[round(v*100,2) for v in ((X+14)/c.shape[1],(Y+15)/c.shape[0],116/c.shape[1],115/c.shape[0])])
    save(rs(c,c.shape[1]*scale,c.shape[0]*scale),name)
# 좌우 장식이 없는 곧은 줄 찾기
d=np.abs(np.diff(PT[225:290,28:140],axis=0)).mean((1,2));EX=225+int(np.argmin(np.convolve(d,np.ones(3)/3,'same')[2:-2]))+2;print('곧은 줄',EX)
card(8,770,False,0,1960,0,.62,'card');card(754,1530,True,745,1960,0,.62,'card_on')
card(8,770,False,0,762,106,1.2,'card_p');card(754,1530,True,745,762,106,1.2,'card_p_on')

# ---------- 탭 · 버튼 · 나머지 ----------
def tab(x0,x1,n):
    t=clean(PT[354:518,x0:x1]);w=t.shape[1];l=t[:,:150];r=t[:,w-150:];mid=t[:,150:w-150]
    f1,f2=flatcol(t,155,185),flatcol(t,w-185,w-155);N=85
    save(rs(np.hstack([l,np.repeat(f1,N,1),mid,np.repeat(f2,N,1),r]),(w+2*N)*.8,164*.8),n)
tab(172,721,'tab_on');tab(806,1357,'tab')
def tabp(x0,x1,n):  # 세로 화면용 짧은 탭: 잎 장식을 빼고 평평한 칸을 줄인다
    t=clean(PT[354:518,x0:x1]);w=t.shape[1];f=flatcol(t,155,185)
    t=np.hstack([t[:,:105],t[:,w//2-60:w//2+60],t[:,w-105:]]);t[80:142,24:-24]=np.repeat(f[80:142],t.shape[1]-48,1);save(t,n)
tabp(172,721,'tab_p_on');tabp(806,1357,'tab_p')
for n,x0,x1 in [('b_pink',34,388),('b_pur',412,765),('b_red',777,1128),('b_gray',1150,1503)]: save(rs(clean(PT[578:692,x0:x1]),300,97),n)
save(rs(clean(PT[746:955,76:267]),150,164),'x');save(clean(PT[798:934,342:975]),'inp')
save(rs(clean(PT[813:928,1041:1158]),72,71),'dot');save(rs(clean(PT[737:968,1230:1449]),150,158),'face')
if len(sys.argv)>3:  # 마을 친구 버튼
    b=clean(np.array(Image.open(sys.argv[3]).convert('RGBA')).astype('float32'));ys,xs=np.where(b[...,3]>0);b=b[ys.min():ys.max()+1,xs.min():xs.max()+1];k=max(b.shape[:2]);q=np.zeros((k,k,4),'float32');q[(k-b.shape[0])//2:(k-b.shape[0])//2+b.shape[0],(k-b.shape[1])//2:(k-b.shape[1])//2+b.shape[1]]=b
    save(rs(q,152,152),'btn')
