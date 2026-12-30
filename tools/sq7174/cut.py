# 서브퀘 #71~#73 그림 자르기 (2026-12-31 사용자 시트). 사용: cut.py 정수리빛시트 돈까스시트 의사맨시트 전단지시트
# 시트를 칸(가로×세로)으로 나눠 칸마다 알파 덩어리 상자로 잘라 저장. 빛 그림(fx)은 흐린 가장자리를 남기고, 나머지는 알파 40 밑을 지움.
import sys,os
from PIL import Image
import numpy as np
from scipy import ndimage
O=os.path.dirname(os.path.abspath(__file__)).rsplit('/tools/',1)[0]+'/assets/sq/'
def cells(f,nx,ny):
    im=np.array(Image.open(f).convert('RGBA'));H,W=im.shape[:2]
    for j in range(ny):
        for i in range(nx):
            yield j,i,im[j*H//ny:(j+1)*H//ny,i*W//nx:(i+1)*W//nx].copy()
def clean(c,fx=False,lo=40):
    a=c[:,:,3]
    if not fx:
        a[a<lo]=0
        lab,n=ndimage.label(a>0)
        if n>1:
            sz=ndimage.sum(np.ones_like(a),lab,range(1,n+1));keep=np.zeros(n+1,bool);keep[1:]=sz>=max(60,sz.max()*.004);a[~keep[lab]]=0
    else:
        a[a<6]=0
    c[:,:,3]=a;c[a==0]=0
    ys,xs=np.where(a>0)
    if not len(ys):return None
    return Image.fromarray(c[ys.min():ys.max()+1,xs.min():xs.max()+1])
def box(im,s,pad=.06):
    w,h=im.size;k=s*(1-2*pad)/max(w,h);im=im.resize((max(1,round(w*k)),max(1,round(h*k))),Image.LANCZOS);o=Image.new('RGBA',(s,s));o.paste(im,((s-im.size[0])//2,(s-im.size[1])//2));return o
gl,food,doc,post=sys.argv[1:5]
# --- #71 정수리 빛 8칸(같은 바탕 크기로: 칸 그대로 줄임) + 수면안대 2 + 작은 반짝·점
d=O+'sq71/';os.makedirs(d,exist_ok=True)
for j,i,c in cells(gl,4,3):
    if j<2:
        c[:,:,3][c[:,:,3]<6]=0;Image.fromarray(c).resize((256,256),Image.LANCZOS).save(d+f'glow{j*4+i}.png')
    else:
        im=clean(c,fx=i>=2)
        if im:box(im,256).save(d+['mask','mask2','spark','dot'][i]+'.png')
# --- #72 돈까스 2 + 곰돌이 열쇠고리 2
d=O+'sq72/';os.makedirs(d,exist_ok=True)
for j,i,c in cells(food,2,2):
    im=clean(c);box(im,256,.04).save(d+[['katsu','katsu2'],['bear','bear2']][j][i]+'.png')
# --- #72 의사맨 앉은 그림 8 · 얼굴 3 · 건네기 1 (모두 같은 비율로 줄여 칸 맞춤)
SC=None
for j,i,c in cells(doc,4,3):
    im=clean(c)
    if j<2:
        k=['sit','eat','fork','sweat'][i]+('4' if j else '3');w,h=im.size;o=Image.new('RGBA',(340,330));im2=im.resize((round(w*.95),round(h*.95)),Image.LANCZOS);o.paste(im2,((340-im2.size[0])//2,330-im2.size[1]));o.save(d+k+'.png')
    elif i<3:box(im,192,.03).save(d+f'f{i}.png')
    else:
        w,h=im.size;o=Image.new('RGBA',(340,330));im2=im.resize((round(w*.95),round(h*.95)),Image.LANCZOS);o.paste(im2,((340-im2.size[0])//2,330-im2.size[1]));o.save(d+'give.png')
# --- #73 전단지
d=O+'sq73/';os.makedirs(d,exist_ok=True)
# 전단지 시트는 칸 크기가 고르지 않아 덩어리(4개)로 나눔: 위 왼쪽 = 정면, 위 오른쪽 = 기운 것, 아래 왼쪽 = 말린 것, 아래 오른쪽 = 사진
P=np.array(Image.open(post).convert('RGBA'));A=P[:,:,3]>40;lab,n=ndimage.label(ndimage.binary_dilation(A,iterations=6));sl=ndimage.find_objects(lab)
big=sorted([(s_[0].stop-s_[0].start)*(s_[1].stop-s_[1].start),k] for k,s_ in enumerate(sl))[-4:]
bs=[(sl[k],k) for _,k in big];bs.sort(key=lambda t:(t[0][0].start>P.shape[0]*.55,t[0][1].start))
for (s_,k),nm in zip(bs,['poster','poster2','roll','photo']):
    c=P[s_].copy();c[(lab[s_]!=k+1)]=0;im=clean(c);box(im,320,.03).save(d+nm+'.png')
print('ok')
