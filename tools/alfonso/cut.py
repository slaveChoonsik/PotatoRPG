# 알폰소 리마스터 그림(2026-12-30 사용자 시트) → assets/book/alf1.webp(1페이즈 18칸)·alf2.webp(왕관 깨짐 5 + 2페이즈), guard.webp, assets/boss/al_*.webp
# 사용: cut.py 원본폴더   원본: 1_base 2_dance 3_act1 4a_crack 4_crown 5_p2walk (5b_p2atk) 6_guard 7_rose 8_sword 9_mark (9b_wall)
import sys,os,numpy as np,cv2
from PIL import Image
S=sys.argv[1];A=__file__.rsplit('/tools/',1)[0]+'/assets/'
def load(k):return np.array(Image.open(f'{S}/{k}.png').convert('RGBA'))
def hard(k,small=60):
    a=load(k);m=(a[...,3]>200).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(m)
    for i in range(1,n):
        if s[i,4]<small:m[l==i]=0
    a[...,3]=m*255;return a
def ink(k,sat=None,small=3000,close=5):
    """회색 얼룩·흰 번짐: 바깥에서 어두운 외곽선까지 지움"""
    a=load(k);r=a[...,:3].astype(int);al=a[...,3];d=((r.max(2)<(62 if sat is None else 95))&(al>150)).astype(np.uint8);w=cv2.morphologyEx(d,cv2.MORPH_CLOSE,np.ones((close,close),np.uint8)).astype(bool)
    f=~w if sat is None else ((al<235)|((r.min(2)>195)&(r.max(2)-r.min(2)<sat)))&~w
    n,l,s,_=cv2.connectedComponentsWithStats(f.astype(np.uint8),connectivity=4);m=(l!=l[2,2]).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m)
    for i in range(1,n):
        if s[i,4]<small:m[l==i]=0
    a[...,3]=m*255;return a
def shrink(a,w,h):
    p=a.astype(np.float32);al=p[...,3:]/255;q=cv2.resize(np.dstack([p[...,:3]*al,p[...,3]]),(max(1,w),max(1,h)),interpolation=cv2.INTER_AREA);z=np.maximum(q[...,3:]/255,1e-3);return Image.fromarray(np.dstack([np.clip(q[...,:3]/z,0,255),q[...,3]]).astype(np.uint8))
def pick(a,x0,x1,row):
    """칸에 가운데가 들어 있는 덩어리만"""
    n,l,s,c=cv2.connectedComponentsWithStats((a[...,3]>40).astype(np.uint8));ids=[i for i in range(1,n) if x0<=c[i][0]<x1 and (c[i][1]>=512)==(row==1)];b=a.copy();b[...,3]*=np.isin(l,ids);return b
def cell(a,x0,x1,row,fx,fy,K,C,FY,flip):
    b=pick(a,x0,x1,row);y,x=np.where(b[...,3]>40);X0,X1,Y0,Y1=x.min(),x.max()+1,y.min(),y.max()+1;t=shrink(b[Y0:Y1,X0:X1],round((X1-X0)*K),round((Y1-Y0)*K));px=round(C/2-(fx-X0)*K);py=round(FY-(fy-Y0)*K)
    if px<0 or py<0 or px+t.width>C or py+t.height>C:print('넘침',x0,row,px,py,px+t.width,py+t.height)
    c=Image.new('RGBA',(C,C));c.paste(t,(px,py));return c.transpose(Image.FLIP_LEFT_RIGHT) if flip else c
def eyes(a):
    """2페이즈 눈을 밝은 초록으로"""
    h=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV);H,Sa,V=h[...,0],h[...,1],h[...,2];yy=np.arange(a.shape[0])[:,None]%512;top=np.where(np.arange(a.shape[0])[:,None]<512,160,672);y=np.arange(a.shape[0])[:,None]
    m=(H>24)&(H<60)&(Sa>90)&(V>90)&(a[...,3]>0)&(((y>150)&(y<205))|((y>662)&(y<712)));n,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(m.astype(np.uint8),np.ones((3,3))));print('눈 덩어리',[tuple(map(int,x)) for x in s[1:] if x[4]>25])
    b=a.copy();b[...,0]=np.where(m,np.clip(V*.55,0,255),b[...,0]);b[...,1]=np.where(m,np.clip(V*1.5+60,0,255),b[...,1]);b[...,2]=np.where(m,np.clip(V*.35,0,255),b[...,2]);return b.astype(np.uint8)
def strip(L,C,out):
    P=Image.new('RGBA',(C*len(L),C))
    for i,c in enumerate(L):P.paste(c,(i*C,0))
    P.save(out,quality=92,method=5);print(out.split('/')[-1],P.size,os.path.getsize(out)//1024,'KB')
C,K,FY=405,.72,388
def seq(a,F):return [cell(a,i%3*512-(20 if i%3 else 0),i%3*512+512,i//3,fx,fy,K,C,FY,True) for i,fx,fy in F]
b1=hard('1_base');b2=hard('2_dance');b3=hard('3_act1');b4=hard('4_crown',40);b4a=ink('4a_crack');b5=eyes(hard('5_p2walk'))
f1=seq(b1,[(0,265,473),(1,778,473),(2,1310,465),(3,302,977),(4,812,973),(5,1318,977)])
f2=seq(b2,[(0,277,437),(1,755,437),(2,1295,437),(3,266,949),(4,742,949),(5,1307,952)])
f3=seq(b3,[(0,264,472),(1,775,472),(2,1325,472),(3,265,982),(4,791,980),(5,1290,978)])
strip(f1+f2+f3,C,A+'book/alf1.webp')
c1=seq(b4a,[(2,1290,460),(3,265,973),(5,1290,973)]);c2=seq(b4,[(0,268,467),(1,777,467),(2,1287,467),(3,280,981),(4,786,981),(5,1290,987)]);w2=seq(b5,[(0,265,475),(1,778,475),(2,1310,467),(3,302,979),(4,812,975),(5,1318,979)])
if os.path.exists(f'{S}/5b_p2atk.png'):a2=seq(hard('5b_p2atk'),[(0,265,421),(1,752,421),(2,1290,421),(3,268,933),(4,735,933),(5,1294,935)])
else:a2=[c2[3],c2[4],c2[3],c2[5],c2[4],w2[0]]
strip(c1+c2+w2+a2,C,A+'book/alf2.webp')
# 근위대: 220칸 7장 = 서기 · 걷기2 · 찌르기 준비 · 찌르기 · 맞음 (그림이 오른쪽을 봄)
g=hard('6_guard',300);G=[(0,0,460,0,265,452),(1,460,980,0,775,452),(2,1000,1536,0,1300,452),(3,0,490,1,290,960),(4,490,1062,1,752,960),(5,1066,1536,1,1275,958)]
strip([cell(g,x0,x1,r,fx,fy,.36,220,205,False) for _,x0,x1,r,fx,fy in G],220,A+'book/al_guard.webp')
# 장미 6칸(한 칸 200), 바닥 중심이 칸의 y=165
ro=hard('7_rose',25);R=[(0,0,512,0,264,372),(1,512,1024,0,763,372),(2,1024,1536,0,1280,372),(3,0,515,1,257,930),(4,520,1024,1,762,930),(5,1024,1536,1,1282,930)]
strip([cell(ro,x0,x1,r,fx,fy,.36,200,165,False) for _,x0,x1,r,fx,fy in R],200,A+'boss/al_rose.webp')
# 성검 3칸: 떨어짐 · 꽂힘(지운 칼날 아래는 떨어지는 검 칼날로 채움) · 부서짐
w=ink('8_sword',60,60,3);sw=w[:,0:512].copy();n,l,s,_=cv2.connectedComponentsWithStats((sw[...,3]>0).astype(np.uint8));k=1+s[1:,4].argmax();sw[...,3]*=(l==k)
d=w[:,512:1030].copy();raw=load('8_sword')[:,512:1030]
poly=np.zeros(d.shape[:2],np.uint8);cv2.fillPoly(poly,[np.array([[228,560],[290,560],[290,700],[286,800],[276,880],[258,918],[240,880],[230,800],[226,700]])],1)
rock=((raw[...,:3].max(2)<190)&(raw[...,3]>200)&(np.arange(1024)[:,None]>835))
f=(poly>0)&(d[...,3]==0)&(raw[...,3]>120)&~rock;d[f]=raw[f];d[f,3]=255
n,l,s,_=cv2.connectedComponentsWithStats((d[...,3]>0).astype(np.uint8))
rr=d[...,:3].astype(int)
for i in range(1,n):
    q=l==i
    if s[i,4]<900 and (rr[q].min(1).mean()>150):d[q,3]=0      # 남은 빛줄기 조각
e=w[:,1030:].copy()
def put(a,cx,by,H=520,Wd=300,K=.5):
    y,x=np.where(a[...,3]>0);X0,X1,Y0,Y1=x.min(),x.max()+1,y.min(),y.max()+1;t=shrink(a[Y0:Y1,X0:X1],round((X1-X0)*K),round((Y1-Y0)*K));c=Image.new('RGBA',(Wd,H));px,py=round(Wd/2-(cx-X0)*K),round(H-40-(by-Y0)*K)
    if px<0 or py<0 or px+t.width>Wd or py+t.height>H:print('검 넘침',px,py,px+t.width,py+t.height)
    c.paste(t,(px,py));return c
L=[put(sw,263,822),put(d,258,925),put(e,247,925)];P=Image.new('RGBA',(900,520))
for i,c in enumerate(L):P.paste(c,(i*300,0))
P.save(A+'boss/al_sword.webp',quality=92,method=5);print('al_sword',os.path.getsize(A+'boss/al_sword.webp')//1024,'KB')
# 표식 6칸(한 칸 256): 멈춰라 · 다가오라 · 물러서라 · 결투 · 무릎 · 깨진 왕관
m=hard('9_mark');P=Image.new('RGBA',(256*6,256))
for i in range(6):
    b=m[i//3*512:i//3*512+512,i%3*512:i%3*512+512];t=shrink(b,248,248);P.paste(t,(i*256+4,4))
P.save(A+'boss/al_mark.webp',quality=92,method=5);print('al_mark',os.path.getsize(A+'boss/al_mark.webp')//1024,'KB')

# 콜로세움: 맵 그대로 webp · 솟는 벽 6칸(한 칸 360×300, 바닥 가운데가 칸의 아래에서 30)
if os.path.exists(f'{S}/9a_map.png'):
    Image.open(f'{S}/9a_map.png').convert('RGB').save(A+'boss/al_arena.webp',quality=86,method=6);print('al_arena',os.path.getsize(A+'boss/al_arena.webp')//1024,'KB')
if os.path.exists(f'{S}/9b_wall.png'):
    w=hard('9b_wall',25);P=Image.new('RGBA',(360*6,300))
    for i,(x0,x1,r,fx,fy) in enumerate([(0,512,0,266,405),(512,1010,0,757,405),(1010,1536,0,1256,405),(0,520,1,267,905),(520,1010,1,763,905),(1010,1536,1,1253,905)]):
        b=pick(w,x0,x1,r);y,x=np.where(b[...,3]>40);X0,X1,Y0,Y1=x.min(),x.max()+1,y.min(),y.max()+1;K2=.7;t=shrink(b[Y0:Y1,X0:X1],round((X1-X0)*K2),round((Y1-Y0)*K2));px,py=round(180-(fx-X0)*K2),round(270-(fy-Y0)*K2)
        if px<0 or py<0 or px+t.width>360 or py+t.height>300:print('벽 넘침',i,px,py,px+t.width,py+t.height)
        c=Image.new('RGBA',(360,300));c.paste(t,(px,py));P.paste(c,(i*360,0))
    P.save(A+'boss/al_wall.webp',quality=92,method=5);print('al_wall',os.path.getsize(A+'boss/al_wall.webp')//1024,'KB')

# 결투 전용 동작 6칸: 돌진 준비 · 돌진 · 검 박힘 · 잡아당김 · 치켜듦 · 튕겨남 → alf3.webp
if os.path.exists(f'{S}/9c_duel.png'):
    d=hard('9c_duel',60);D=[(0,512,0,240,437),(512,1030,0,790,437),(1030,1536,0,1270,437),(0,512,1,270,944),(512,1026,1,775,944),(1026,1536,1,1255,950)]
    strip([cell(d,x0,x1,r,fx,fy,K,C,FY,True) for x0,x1,r,fx,fy in D],C,A+'book/alf3.webp')

# 2페이즈 공격 백장미 꽃잎 6칸(한 칸 220): 봉오리 → 활짝 → 흩어짐
if os.path.exists(f'{S}/9d_petal.png'):
    q=load('9d_petal');al=q[...,3].astype(float);q[...,3]=np.clip((al-110)/90*255,0,255).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats((q[...,3]>60).astype(np.uint8))
    for i in range(1,n):
        if st[i,4]<40:q[l==i,3]=0
    q[l==0,3]=0;P=Image.new('RGBA',(220*6,220))
    for i in range(6):P.paste(shrink(q[i//3*512+(20 if i<3 else 0):i//3*512+512+(0 if i<3 else 0),i%3*512:i%3*512+512],220,round(220*(492 if i<3 else 512)/512)),(i*220,0))
    P.save(A+'boss/al_petal.webp',quality=92,method=5);print('al_petal',os.path.getsize(A+'boss/al_petal.webp')//1024,'KB')
