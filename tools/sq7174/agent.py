# 서브퀘 #75 보험설계사 대머리 (2026-12-31 사용자 시트). 사용: agent.py 인물시트(4×3) 물건시트(2×2)
# 결과 assets/sq/sq75/: bald.webp(260칸 8개: 0 자신만만 · 1 서류 · 2 난처 · 3 당황 · 4 가방 내밂 · 5 도망 / 청구인 6 지퍼백 · 7 쫓아감) · f0~3 얼굴 · form·zip·bag·bag2
import sys,os
from PIL import Image
import numpy as np
from scipy import ndimage
O=os.path.dirname(os.path.abspath(__file__)).rsplit('/tools/',1)[0]+'/assets/sq/sq75/';os.makedirs(O,exist_ok=True)
def cells(f,nx,ny):
    im=np.array(Image.open(f).convert('RGBA'));H,W=im.shape[:2]
    return [[im[j*H//ny:(j+1)*H//ny,i*W//nx:(i+1)*W//nx].copy() for i in range(nx)] for j in range(ny)]
def clean(c,lo=40,rel=.004):
    a=c[:,:,3];a[a<lo]=0;lab,n=ndimage.label(a>0)
    if n>1:
        sz=ndimage.sum(np.ones_like(a),lab,range(1,n+1));k=np.zeros(n+1,bool);k[1:]=sz>=max(40,sz.max()*rel);a[~k[lab]]=0
    c[:,:,3]=a;c[a==0]=0;ys,xs=np.where(a>0);return Image.fromarray(c[ys.min():ys.max()+1,xs.min():xs.max()+1])
pp,it=sys.argv[1:3];P=cells(pp,4,3)
fr=[clean(P[j][i]) for j in range(2) for i in range(4)]
H=np.median([fr[k].size[1] for k in (0,1,2,4)]);C=260;S=Image.new('RGBA',(C*8,C))
for i,im in enumerate(fr):
    s=225/H;im=im.resize((round(im.size[0]*s),round(im.size[1]*s)),Image.LANCZOS)
    if im.size[0]>C:im=im.resize((C,round(im.size[1]*C/im.size[0])),Image.LANCZOS)
    S.paste(im,(i*C+(C-im.size[0])//2,C-4-im.size[1]),im)
S.save(O+'bald.webp',lossless=True)
for i in range(4):
    im=clean(P[2][i],rel=.06);w,h=im.size;s=max(w,h);o=Image.new('RGBA',(s,s));o.paste(im,((s-w)//2,s-h));o.resize((192,192),Image.LANCZOS).save(O+f'f{i}.png')
I=cells(it,2,2)
for (j,i),nm in zip([(0,0),(0,1),(1,0),(1,1)],['form','zip','bag','bag2']):
    im=clean(I[j][i]);w,h=im.size;s=int(max(w,h)*1.06);o=Image.new('RGBA',(s,s));o.paste(im,((s-w)//2,(s-h)//2));o.resize((256,256),Image.LANCZOS).save(O+nm+'.png')
print('ok',H)
