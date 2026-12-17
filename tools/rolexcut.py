"""서브퀘 #11 롤렉스 정장 대머리: 시트 → assets/sq/rolex/*   사용: python3 tools/rolexcut.py <시트.png>
칸(230x190): 0-4 대기 / 5-8 앞·뒤·옆·옆 / 9-16 앞걷기 / 17-24 옆걷기(오른쪽) / 25-32 뒤걷기 / 33-43 이벤트 / 44-52 거절·쓰러짐
이벤트·거절 앞쪽 그림은 원본에 구두가 없어서 대기 그림의 구두를 바지 밑에 이어 붙인다"""
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as nd
P=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype('float32');O='assets/sq/rolex/';E3=np.ones((3,3));CW,CH,FT=230,190,180
im=lambda p:Image.fromarray(np.clip(p,0,255).round().astype('uint8'),'RGBA')
def rs(p,s):
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]).astype('float32');h,w=q.shape[:2];z=(max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(z,Image.LANCZOS)) for i in range(4)];al=np.clip(c[3],0,255);al[al<14]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def fig(b,fx=1,th=238):   # 진한 부분만 남긴다(흰 번짐·그림자 제외). fx=이펙트 조각도 같이
    p=P[b[1]:b[3],b[0]:b[2]].copy();a=p[...,3];mx=p[...,:3].max(-1);mn=p[...,:3].min(-1)
    c=a>=th;l,n=nd.label(c,E3);s=nd.sum(c,l,range(1,n+1));k=1+int(np.argmax(s));m=l==k;keep=[]
    ed=set(np.r_[l[0],l[-1],l[:,0],l[:,-1]])-{0}
    for j in range(1,n+1):
        if j==k:continue
        near=(nd.binary_dilation(m,iterations=2)&(l==j)).any()
        if (near and s[j-1]>=3) or (fx and s[j-1]>=14 and j not in ed):keep.append(j)
    M=m|np.isin(l,keep);al=np.where(M,255,0).astype('float32')
    e=nd.binary_dilation(M,iterations=1)&~M;dk=e&(mx<130);al[dk]=np.minimum(a[dk],150)
    sat=(mx-mn>70)&(a>60)&nd.binary_dilation(np.isin(l,keep),iterations=2)&~M;al[sat]=a[sat]*.9   # 이펙트 가장자리 색
    p[...,3]=al;p[al==0]=0;return p,m
def base(m):   # 바지 밑단 가운데
    ys,xs=np.where(m);y=ys.max();r=xs[ys>=y-5];return (r.min()+r.max())/2,y+1
S0,_=fig((433,181,516,200),0);ys,xs=np.where(S0[...,3]>200);SH=S0[:, :];SC=(xs[ys>=12].min()+xs[ys>=12].max())/2
def cell(b,s,shoe=0,fx=1,cx=None):
    p,m=fig(b,fx);c,y=base(m);r=im(rs(p,s));W=Image.new('RGBA',(CW,CH));up=0
    ox=round(CW/2-(cx if cx is not None else c)*s);
    if shoe:
        t=im(rs(SH,1.12));up=13;W.alpha_composite(t,(round(CW/2-SC*1.12+(c-(cx if cx is not None else c))*s),FT-t.height))
    oy=round(FT-up-y*s);bb=r.getbbox()
    if ox+bb[0]<0 or ox+bb[2]>CW or oy+bb[1]<0:print('!! 넘침',b,ox+bb[0],ox+bb[2],oy+bb[1])
    T=Image.new('RGBA',(CW,CH));T.paste(r,(ox,oy));W.alpha_composite(T);return W
F=[cell((x-3,47,x1+3,201),1.0) for x,x1 in [(433,516),(531,615),(627,711),(723,807),(820,908)]]
F+=[cell(b,.98) for b in [(978,47,1078,205),(1121,47,1229,204),(1273,47,1364,204),(1401,47,1493,205)]]
F+=[cell((x-4,215,x1+4,330),1.32) for x,x1 in [(656,722),(759,826),(862,928),(964,1032),(1070,1136),(1172,1242),(1279,1347),(1384,1452)]]
F+=[cell((x-4,339,x1+4,454),1.32,cx=4+33) for x,x1 in [(656,721),(759,823),(863,926),(965,1029),(1071,1133),(1174,1239),(1278,1343),(1386,1449)]]
F+=[cell((x-4,462,x1+4,579),1.3) for x,x1 in [(652,718),(755,822),(860,926),(963,1030),(1067,1133),(1171,1238),(1277,1343),(1382,1450)]]
F+=[cell(b,1.12,1,0 if b[0]==998 else 1) for b in [(103,621,223,743),(248,618,354,743),(370,617,480,743),(490,615,608,743),(610,613,727,743),(735,611,860,743),(863,613,988,743),(998,616,1115,743),(1126,616,1225,743),(1243,615,1374,743),(1380,615,1523,743)]]
F+=[cell(b,1.12,1,0 if b[0]>400 else 1) for b in [(112,784,230,892),(256,757,410,892),(415,775,535,892),(560,770,706,892)]]+[cell(b,1.12,0,0 if b[0]==728 else 1) for b in [(728,772,835,893),(864,794,996,893),(1004,811,1139,895),(1145,825,1310,897)]]+[cell((1315,813,1507,897),1.12,0,0,cx=96)]
W=Image.new('RGBA',(CW*len(F),CH));[W.paste(f,(i*CW,0)) for i,f in enumerate(F)];W.save(O+'man.png');print(len(F))
big,_=fig((46,70,410,580),0);im(big).save(O+'big.png')
def face(p,b,n):
    q=p[b[1]:b[3],b[0]:b[2]];r=im(rs(q,192/max(q.shape[:2])));c=Image.new('RGBA',(192,192));c.paste(r,((192-r.width)//2,192-r.height));c.save(O+n+'.png')
face(big,(38,0,318,280),'f0')
for b,n in [((370,617,460,707),'f1'),((1002,617,1092,707),'f2'),((112,784,202,874),'f3')]:
    q,_=fig((b[0]-4,b[1]-4,b[2]+30,b[3]+40),0);face(q,(4,4,94,94),n)
for b,n,s in [((754,934,836,1024),'watch',2),((1428,934,1520,1012),'heels',3),((1272,928,1356,1013),'bag',1)]:
    q,_=fig(b,0);ys,xs=np.where(q[...,3]>0);q=q[ys.min():ys.max()+1,xs.min():xs.max()+1];r=im(rs(q,s))
    if n=='heels':c=Image.new('RGBA',(256,256));r.thumbnail((236,236),Image.LANCZOS);c.paste(r,((256-r.width)//2,(256-r.height)//2));r=c
    r.save(O+n+'.png');print(n,r.size)
