# 조커 리마스터 그림(2026-12-30 사용자 시트 8장)
# 사용: cut.py 원본폴더   원본: 1_illust 2_base 2b_walk 3_act 3b_mid 4_last 5_card 6_fx 7_floor 8_mark
#  → assets/castle/jk.webp(405칸 27개)·jk_clone.webp(220칸 13개, 분신 = 보랏빛)·jk_face.webp, assets/boss/intro/joker2.webp, assets/boss/jk_{card,fx,floor}.webp
import sys,os,numpy as np,cv2
from PIL import Image
S=sys.argv[1];A=__file__.rsplit('/tools/',1)[0]+'/assets/'
def load(k):return np.array(Image.open(f'{S}/{k}.png').convert('RGBA'))
def hard(k,small=60,th=170):
    """흐린 번짐·먼지 지우고 또렷한 부분만"""
    a=load(k);m=(a[...,3]>th).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(m)
    for i in range(1,n):
        if s[i,4]<small:m[l==i]=0
    a[...,3]=m*255;return a
def shrink(a,w,h):
    p=a.astype(np.float32);al=p[...,3:]/255;q=cv2.resize(np.dstack([p[...,:3]*al,p[...,3]]),(max(1,w),max(1,h)),interpolation=cv2.INTER_AREA);z=np.maximum(q[...,3:]/255,1e-3)
    return Image.fromarray(np.dstack([np.clip(q[...,:3]/z,0,255),q[...,3]]).astype(np.uint8))
def pick(a,i):
    """i번째 칸(3×2)에 가운데가 들어 있는 덩어리만"""
    n,l,s,c=cv2.connectedComponentsWithStats((a[...,3]>40).astype(np.uint8));ids=[k for k in range(1,n) if int(c[k][0]//512)==i%3 and int(c[k][1]//512)==i//3];b=a.copy();b[...,3]=np.where(np.isin(l,ids),b[...,3],0);return b
def feet(b,sit=False):
    y,x=np.where(b[...,3]>40);bot=y.max();f=y>bot-(45 if not sit else 90);return (x[f].min()+x[f].max())/2,bot
def body(a,i,K,C,FY,fx=None,tint=False):
    b=pick(a,i);f,bot=feet(b);f=(i%3*512+fx) if fx is not None else f;y,x=np.where(b[...,3]>40);X0,X1,Y0,Y1=x.min(),x.max()+1,y.min(),y.max()+1
    t=shrink(b[Y0:Y1,X0:X1],round((X1-X0)*K),round((Y1-Y0)*K));px=round(C/2-(f-X0)*K);py=round(FY-(bot-Y0)*K)
    if px<0 or py<0 or px+t.width>C or py+t.height>C:print('넘침',i,px,py,px+t.width,py+t.height)
    c=Image.new('RGBA',(C,C));c.paste(t,(px,py))
    if tint:
        q=np.array(c).astype(np.float32);g=q[...,:3]@np.array([.3,.55,.15],np.float32);q[...,:3]=np.clip(q[...,:3]*.35+np.stack([g*.72+34,g*.42+10,g*1.05+62],-1)*.75,0,255);c=Image.fromarray(q.astype(np.uint8))
    return c
def strip(L,out,q=92):
    w,h=L[0].size;P=Image.new('RGBA',(w*len(L),h))
    for i,c in enumerate(L):P.paste(c,(i*w,0))
    P.save(A+out,quality=q,method=6);print(out,P.size,os.path.getsize(A+out)//1024,'KB')
b,w,a,m,l=[hard(k) for k in('2_base','2b_walk','3_act','3b_mid','4_last')]
# 발 가운데: 걷기는 모자 가운데(칸마다 몸이 앞뒤로 안 흔들리게), 앉은 칸은 몸 가운데
WX=[283,271,262,283,268,263];WF=248
F=[(b,0,None),(b,1,None),(b,2,None)]+[(w,i,WX[i]-20) for i in range(6)]+[(m,0,None),(m,1,None),(a,0,None),(a,1,None),(a,2,None),(m,2,None),(a,3,None),(m,3,None),(a,4,None),(m,4,None),(a,5,None),(m,5,None)]+[(l,i,None) for i in(0,1,2,3)]+[(l,4,300),(l,5,None)]
strip([body(s,i,.72,405,388,fx) for s,i,fx in F],'castle/jk.webp')
strip([body(*F[k][:2],.36,220,205,F[k][2],True) for k in(0,1,3,4,5,6,7,8,17,18,19,20,26)],'castle/jk_clone.webp')
# 카드 6장: 뒷면 하트 스페이드 다이아 클로버 조커
c=hard('5_card');L=[]
for i in range(6):
    q=pick(c,i);y,x=np.where(q[...,3]>0);L.append(shrink(q[y.min():y.max()+1,x.min():x.max()+1],240,340))
strip(L,'boss/jk_card.webp')
# 이펙트: 칼날 폭탄 폭탄(터지기 직전) 폭발 클로버연기 표식
f=hard('6_fx',30,120);L=[]
for i in range(6):
    q=pick(f,i);X=i%3*512;Y=i//3*512;L.append(shrink(q[Y:Y+512,X:X+512],300,300))
strip(L,'boss/jk_fx.webp')
# 바닥 타일: 빨강 검정 / 달아오름 2 / 부서짐 2
t=load('7_floor');strip([shrink(np.dstack([t[i//3*512:i//3*512+512,i%3*512:i%3*512+512,:3],np.full((512,512),255,np.uint8)]),240,240) for i in range(6)],'boss/jk_floor.webp',88)
# 등장 일러스트·얼굴
p=Image.open(f'{S}/1_illust.png').convert('RGBA');p=p.crop(p.getbbox());h=1240;p.resize((round(p.width*h/p.height),h),Image.LANCZOS).save(A+'boss/intro/joker2.webp',quality=90,method=6);print(p.size)
g=Image.open(f'{S}/1_illust.png').convert('RGBA').crop((330,60,790,520)).resize((256,256),Image.LANCZOS);g.save(A+'castle/jk_face.webp',quality=92,method=6)
# 가짜 안전지대 문양(2026-12-30 사용자 그림 8_mark)
k=hard('8_mark',400,150);y,x=np.where(k[...,3]>0);k=k[y.min():y.max()+1,x.min():x.max()+1];h,w=k.shape[:2];s=max(h,w);t=shrink(k,round(w*188/s),round(h*188/s));c=Image.new('RGBA',(192,192));c.paste(t,((192-t.width)//2,(192-t.height)//2));c.save(A+'boss/jk_mark.webp',quality=92,method=6);print('mark',w,h)
