# 서브퀘 #74 수행자 대머리 (2026-12-31 사용자 시트 3장). 사용: monk.py 걷기시트(6×3) 포즈시트(4×3) 이펙트시트(4×3)
# 결과 assets/sq/sq74/: monk.webp(마을 배우 260칸 26개) · mkd.webp(던전 걷기 160칸 19개) · f0~3(얼굴) · fx.webp(256칸 8개) · beads·beads2·lotus·spark
import sys,os
from PIL import Image
import numpy as np
from scipy import ndimage
O=os.path.dirname(os.path.abspath(__file__)).rsplit('/tools/',1)[0]+'/assets/sq/sq74/'
def cells(f,nx,ny):
    im=np.array(Image.open(f).convert('RGBA'));H,W=im.shape[:2]
    return [[im[j*H//ny:(j+1)*H//ny,i*W//nx:(i+1)*W//nx].copy() for i in range(nx)] for j in range(ny)]
def clean(c,lo=40,keep_small=False):
    a=c[:,:,3];a[a<lo]=0;lab,n=ndimage.label(a>0)
    if n>1 and not keep_small:
        sz=ndimage.sum(np.ones_like(a),lab,range(1,n+1));k=np.zeros(n+1,bool);k[1:]=sz>=sz.max()*.02;a[~k[lab]]=0
    c[:,:,3]=a;c[a==0]=0;ys,xs=np.where(a>0);return Image.fromarray(c[ys.min():ys.max()+1,xs.min():xs.max()+1])
wk,ps,fx=sys.argv[1:4]
W=cells(wk,6,3);P=cells(ps,4,3);F=cells(fx,4,3)
walk=[clean(W[j][i]) for j in range(3) for i in range(6)]   # 0~2 앞 대기·3~5 뒤 대기·6~11 앞 걷기·12~17 뒤 걷기
pose=[clean(P[j][i],keep_small=(j==1 and i==0)) for j in range(2) for i in range(4)]  # 명상·염주 쥠·윙크·씨익·후광 명상·환호·염주 내밂·옆 걷기
# 크기 맞추기: 포즈 시트의 서 있는 그림(염주 내밂, 6번) 키 = 걷기 그림 키
hw=np.median([im.size[1] for im in walk]);hp=pose[6].size[1];k=hw/hp
# 마을 배우 시트: 칸 260, 발은 칸 아래 4px
C=260;S=Image.new('RGBA',(C*26,C))
def put(sh,idx,im,s=1.0,C=C,foot=4):
    im=im.resize((max(1,round(im.size[0]*s)),max(1,round(im.size[1]*s))),Image.LANCZOS);sh.paste(im,(idx*C+(C-im.size[0])//2,C-foot-im.size[1]),im)
for i,im in enumerate(walk):put(S,i,im,230/hw)
for i,im in enumerate(pose):put(S,18+i,im,230/hw*k)
S.save(O+'monk.webp',lossless=True)
# 던전 걷기 시트 160칸: 0 앞 대기 · 1~6 앞 걷기 · 7 뒤 대기 · 8~13 뒤 걷기 · 14 옆 걷기 · 15 명상 · 16 후광 명상 · 17 환호 · 18 염주 내밂
D=160;Dk=Image.new('RGBA',(D*19,D));L=[walk[0]]+walk[6:12]+[walk[3]]+walk[12:18]
for i,im in enumerate(L):put(Dk,i,im,150/hw,D,2)
for i,j in enumerate([7,0,4,5,6]):put(Dk,14+i,pose[j],150/hw*k,D,2)
Dk.save(O+'mkd.webp',lossless=True)
for i in range(4):
    im=clean(P[2][i]);w,h=im.size;s=max(w,h);o=Image.new('RGBA',(s,s));o.paste(im,((s-w)//2,s-h));o.resize((192,192),Image.LANCZOS).save(O+f'f{i}.png')
# 이펙트: 1줄 오라 4 · 2줄 피어오르는 빛 2 · 후광 2 (칸 그대로 줄임, 흐린 빛 보존)
E=Image.new('RGBA',(256*8,256))
for n,(j,i) in enumerate([(0,0),(0,1),(0,2),(0,3),(1,0),(1,1),(1,2),(1,3)]):
    c=F[j][i];c[-26:,:,3]=0;c[:,:,3][c[:,:,3]<6]=0;c[c[:,:,3]==0]=0;E.paste(Image.fromarray(c).resize((256,256),Image.LANCZOS),(n*256,0))
E.save(O+'fx.webp',quality=92)
for i,nm in enumerate(['beads','beads2','lotus','spark']):
    im=clean(F[2][i],keep_small=(i==3));w,h=im.size;s=int(max(w,h)*1.1);o=Image.new('RGBA',(s,s));o.paste(im,((s-w)//2,(s-h)//2));o.resize((256,256),Image.LANCZOS).save(O+nm+'.png')
print('ok',hw,hp,k)
