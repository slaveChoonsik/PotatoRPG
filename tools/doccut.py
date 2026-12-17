"""의사맨 ★4 그림: 시트 → assets/u/doctor4{_w,_full,_face,}.png   사용: python3 tools/doccut.py <시트.png>
칸 순서(120px): 0-3 대기 / 4-11 앞걷기 / 12-18 옆걷기 / 19-25 뒤걷기 / 26-33 공격 / 34-37 앞·뒤·왼·오른쪽 서기 / 38-41 피격"""
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as nd
P=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype('float32');O='assets/u/doctor4'
E3=np.ones((3,3));im=lambda p:Image.fromarray(np.clip(p,0,255).round().astype('uint8'),'RGBA')
def rs(p,s):
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]).astype('float32');h,w=q.shape[:2];z=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(z,Image.LANCZOS)) for i in range(4)];al=np.clip(c[3],0,255);al[al<14]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def fig(b,fx=0,hair=26):   # 몸(진한 부분)만 남기고 흰 번짐·그림자를 뺀다. 가는 머리카락·외곽선은 어두운 색으로 따로 이어 붙인다
    p=P[b[1]:b[3],b[0]:b[2]].copy();a=p[...,3];mx=p[...,:3].max(-1);mn=p[...,:3].min(-1);h=a.shape[0]
    core=a>=238;core&=~((np.arange(h)[:,None]>h*.93)&(mx>105)&(mx-mn<75)&(p[...,2]>p[...,1]+8))   # 바닥 보라 그림자
    l,n=nd.label(core);c=nd.sum(core,l,range(1,n+1));k=1+int(np.argmax(c));m=l==k
    for j in range(1,n+1):                                   # 몸에 바로 붙은 조각(머리카락·날개)은 살린다
        if j!=k and c[j-1]>=3 and (nd.binary_dilation(m,iterations=2)&(l==j)).any(): m|=l==j
    dark=(a>105)&(mx<165)&(p[...,0]>=p[...,2]-6);ys,xs=np.where(m);top=ys.min()
    g=dark&((np.arange(h)[:,None]<top+hair)|nd.binary_dilation(m,iterations=1));g&=~((np.arange(h)[:,None]>h*.93)&(mx>60))
    q,n=nd.label(g|m,E3);m=q==q[ys[len(ys)//2],xs[len(xs)//2]]
    m=nd.binary_fill_holes(m) if False else m
    al=np.where(m,255,0).astype('float32')
    e=nd.binary_dilation(m,iterations=1)&~m;al[e&(mx<120)]=np.minimum(a[e&(mx<120)],150)   # 외곽선 바깥 1px만 부드럽게
    if fx:
        gr=(p[...,1]-p[...,2]>45)&(a>40)&~m;q,n=nd.label(gr,E3);c=nd.sum(gr,q,range(1,n+1));ok=np.isin(q,[j+1 for j,v in enumerate(c) if v>=25])
        pad=np.pad(ok,6);ok=nd.binary_fill_holes(nd.binary_closing(pad,iterations=4))[6:-6,6:-6]&(a>40)&~m;ok&=~(nd.binary_dilation(m,iterations=2)&(p[...,1]-p[...,2]<=30)&(mn<225))   # 빛 안쪽 흰 부분은 채우고, 몸 둘레의 흰 번짐은 뺀다
        al=np.where(ok,np.maximum(al,a*.97),al)
    p[...,3]=al;p[al==0]=0;return p
def head(p):   # 머리 중심 x
    ys,xs=np.where(p[...,3]>200);t=ys.min();H=ys.max()-t;r=(ys>t+H*.28)&(ys<t+H*.42);return np.median(xs[r])
def cell(b,s,fx=0,cx=None,foot=114):
    p=fig(b,fx);c=head(p) if cx is None else cx-b[0];r=rs(p,s);ys,xs=np.where(r[...,3]>0);ys2=np.where(r[...,3]>200)[0]
    L,R=xs.min(),xs.max()+1;ox=round(60-c*s);ox=min(ox,119-R);ox=max(ox,1-L);oy=foot-(ys2.max()+1)
    if R-L>118 or ys.min()+oy<0: print('!! 칸보다 큼',b,R-L,ys.min()+oy)
    W=Image.new('RGBA',(120,120));W.paste(im(r),(int(ox),int(oy)));return W
row=lambda L,y0,y1,s,**k:[cell((x0-5,y0,x1+5,y1),s,**k) for x0,x1 in L]
F=row([(335,434),(453,552),(569,669),(686,785)],48,178,.89)
F+=row([(343,421),(443,522),(544,621),(646,722),(747,824),(848,927),(950,1030),(1049,1128)],224,332,1.07)
F+=row([(331,385),(398,452),(462,516),(525,579),(588,641),(649,701),(709,762)],388,497,1.05)
F+=row([(796,853),(860,914),(923,976),(982,1037),(1043,1097),(1103,1157),(1163,1221)],387,498,1.05)
F+=row([(300,390),(408,498),(518,619),(634,722),(751,848)],541,643,1.03)+[cell((852,516,981,643),.92,1),cell((988,516,1116,643),.92,1),cell((1130,538,1264,643),.93,1)]
F+=row([(820,901),(933,1015),(1042,1118),(1147,1222)],48,181,.89)
F+=row([(262,332),(351,415),(442,507),(532,595)],702,802,1.03)
W=Image.new('RGBA',(120*len(F),120));[W.paste(f,(i*120,0)) for i,f in enumerate(F)];W.save(O+'_w.png');F[0].save(O+'.png');print(len(F))
p=fig((12,46,329,502),0,60);ys,xs=np.where(p[...,3]>0);p=p[ys.min():ys.max()+1,xs.min():xs.max()+1];r=rs(p,2);im(r).save(O+'_full.png');print('full',r.shape[1],r.shape[0])
f=p[56:272,24:240];f=rs(f,192/216);c=Image.new('RGBA',(192,192));c.paste(im(f),(0,0));c.save(O+'_face.png')
p=fig((1306,368,1512,552),0,0);ys,xs=np.where(p[...,3]>0);p=p[ys.min():ys.max()+1,xs.min():xs.max()+1];im(rs(p,.8)).save('assets/sq/wand_c.png');print('wand',p.shape)
