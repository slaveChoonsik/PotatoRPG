# 알파·베타가 돌 때 주변을 도는 장미(2026-12-30 사용자 그림) — 사용: rose.py 원본폴더   원본: rose_r.png(붉은) rose_b.png(푸른)
#  → assets/boss/dz_rose.webp  240칸 11×2줄(위 붉은·아래 푸른): 0 활짝 1 옆모습 2 봉오리 3~7 꽃잎 낱장 8 금빛 별 9 꽃잎 회오리 10 꽃잎 터짐
import sys,os,numpy as np,cv2
from PIL import Image
S=sys.argv[1];A=__file__.rsplit('/tools/',1)[0]+'/assets/';C=240
def cc(m):return cv2.connectedComponentsWithStats(m.astype(np.uint8))
def edge(a,keep,peel=0):
    """딴 모양 가장자리: 흰 번짐을 버리고 안쪽 색을 이어 줌"""
    keep=keep.copy()
    for _ in range(peel):# 바깥에 맞닿은 밝은 점부터 벗김(어두운 윤곽선에서 멈춤)
        q=keep&(cv2.erode(keep.astype(np.uint8),np.ones((3,3),np.uint8))==0)&(a[...,:3].min(2)>95)
        if not q.any():break
        keep&=~q
    k=cv2.erode(keep.astype(np.uint8),np.ones((3,3),np.uint8));_,lab=cv2.distanceTransformWithLabels(1-k,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    yx=np.zeros((lab.max()+1,2),int);ys,xs=np.where(k>0);yx[lab[ys,xs]]=np.stack([ys,xs],1);w=keep&(k==0);o=a.copy();q=yx[lab[w]];o[w,:3]=a[q[:,0],q[:,1],:3]
    o[...,3]=np.where(keep,255,0);return o
def fit(a,s):
    im=Image.fromarray(a);im=im.crop(im.getbbox());k=s/max(im.size);p=np.array(im).astype(np.float32);p[...,:3]*=p[...,3:]/255
    w,h=max(1,round(im.width*k)),max(1,round(im.height*k));p=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC);p=np.clip(p,0,255);al=p[...,3:];p[...,:3]=np.where(al>0,p[...,:3]*255/np.maximum(al,1),0)
    t=Image.new('RGBA',(C,C));t.paste(Image.fromarray(np.clip(p,0,255).astype(np.uint8)),((C-w)//2,(C-h)//2));return t
R=np.array(Image.open(f'{S}/rose_r.png').convert('RGBA'));B=np.array(Image.open(f'{S}/rose_b.png').convert('RGBA'))
P=Image.new('RGBA',(C*11,C*2));cell=lambda a,i:a[i//3*512:i//3*512+512,i%3*512:i%3*512+512].copy()
# 꽃잎 자리는 번짐이 없는 붉은 쪽에서 찾음(두 장의 자리가 같음)
r=cell(R,4);n,l,s,_=cc(r[...,3]>140);pick=[next(i for i in range(1,n) if s[i,0]<=x<s[i,0]+s[i,2] and s[i,1]<=y<s[i,1]+s[i,3] and s[i,4]>1000 and l[y,x]==i) for x,y in((350,100),(80,150),(110,360),(425,197),(120,80),(210,82))]
for row,a in enumerate((R,B)):
    T=170 if row else 120
    for i in range(3):
        c=cell(a,i);n,q,s,_=cc(c[...,3]>T);P.paste(fit(edge(c,q==1+s[1:,4].argmax(),3 if row else 0),228),(i*C,row*C))
    for j,i in enumerate(pick):
        g=R if j==5 else a;c=cell(g,4)# 별은 가장자리가 깨끗한 붉은 쪽 것을 같이 씀
        m=(cv2.dilate((l==i).astype(np.uint8),np.ones((5,5),np.uint8))>0)&(c[...,3]>(T if g is B else 120));n,q,s,_=cc(m);P.paste(fit(edge(c,q==1+s[1:,4].argmax(),3 if g is B else 0),[214,190,190,150,140,170][j]),((3+j)*C,row*C))
    for j,i in((9,3),(10,4)):
        c=cell(a,i);al=c[...,3].astype(np.float32);c[...,3]=np.clip((al-(70 if row else 24))/(235-(70 if row else 24)),0,1)*255;P.paste(fit(c,236),(j*C,row*C))
P.save(A+'boss/dz_rose.webp',quality=92,method=6);print(P.size,os.path.getsize(A+'boss/dz_rose.webp')//1024,'KB')
