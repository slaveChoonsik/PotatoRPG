# 슈가 보스 패턴 재료 그림 (도트풍, 안티앨리어싱 없음) → assets/boss/sg_*.webp
import numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
O=sys.argv[1];R='/home/claude/potatorpg/assets/'
rng=np.random.default_rng(7)
def grid(n):
    y,x=np.mgrid[0:n,0:n].astype(float);c=(n-1)/2;return x-c,y-c
def put(a,m,c,al=255): a[m]=[*c,al]
def outline(a,c=(70,16,40),w=1):
    m=a[...,3]>0;e=nd.binary_dilation(m,iterations=w)&~m;a[e]=[*c,255];return a
USER={'sg_berry','sg_choco','sg_cherry','sg_whip','sg_lemon','sg_blue','sg_plate','sg_sheet','sg_parfait','sg_mac'}   # 사용자 그림으로 바뀐 것(cut.py) — 덮어쓰지 않음
def save(a,n):
    if n in USER:return
    return save0(a,n)
def save0(a,n): Image.fromarray(a.astype(np.uint8)).save(f'{O}/{n}.webp',lossless=True);print(n,a.shape)
# 1) 롤케이크 앞면 (소용돌이)
n=52;x,y=grid(n);r=np.hypot(x,y);t=np.arctan2(y,x);a=np.zeros((n,n,4))
Rr=24;put(a,r<=Rr,(206,52,112));put(a,r<=Rr-1.5,(255,143,188))           # 겉빵
put(a,r<=Rr-4,(255,226,168))
p=6.2;s=((r/p)-(t/(2*np.pi)))%1
put(a,(r<=Rr-4)&(s<.36),(255,132,176));put(a,(r<=Rr-4)&(s<.2),(255,250,246))
put(a,(r<=Rr-4)&(s>.86),(238,196,130));put(a,r<=2.2,(255,250,246))
put(a,(r<=Rr-1.5)&(r>Rr-4)&(t<-1.0)&(t>-2.3),(255,214,232))
save(outline(a),'sg_roll')
# 2) 도넛 (위에서 본 모습) — 반지름 5.1칸 = 바깥, 2.2칸 = 구멍
n=220;x,y=grid(n);r=np.hypot(x,y);t=np.arctan2(y,x);a=np.zeros((n,n,4));u=(n/2-2)/5.1
Ro=5.1*u;Ri=2.2*u;ring=(r<=Ro)&(r>=Ri)
put(a,ring,(196,122,62));put(a,(r<=Ro-2)&(r>=Ri+2),(232,164,92));put(a,(r<=Ro-3)&(r>Ro-7)&(t>.3)&(t<2.4),(206,134,70))
wo=Ro-9+3.2*np.sin(t*11)+1.6*np.sin(t*5+1);wi=Ri+7+2.4*np.sin(t*9+2)
g=(r<=wo)&(r>=wi);put(a,(r<=wo+2)&(r>=wi-2)&ring,(176,44,104));put(a,g,(246,104,164))
mid=(Ro+Ri)/2;put(a,g&(np.abs(r-mid-3)>17),(226,78,142));put(a,g&(np.abs(r-(mid+8))<3)&(((t>-2.7)&(t<-1.9))|((t>-1.75)&(t<-1.5))),(255,214,234))
cols=[(255,244,120),(130,226,255),(255,255,255),(168,255,170),(255,176,90)]
k=0
while k<120:
    th=rng.uniform(-np.pi,np.pi);rr=rng.uniform(Ri+13,Ro-15);an=rng.uniform(0,np.pi);cx,cy=rr*np.cos(th),rr*np.sin(th)
    dx,dy=x-cx,y-cy;l=dx*np.cos(an)+dy*np.sin(an);q=-dx*np.sin(an)+dy*np.cos(an);put(a,(np.abs(l)<=4)&(np.abs(q)<=1.9)&g,(150,34,88));put(a,(np.abs(l)<=3)&(np.abs(q)<=1.0)&g,cols[k%5]);k+=1
save(outline(a,w=2),'sg_donut')
# 3) 딸기
n=40;y,x=np.mgrid[0:n,0:n].astype(float);x-=19.5;a=np.zeros((n,n,4));Y=y-9   # 위 9줄은 꼭지
z=np.clip((Y-8)/20,0,1);hw=np.where(Y<8,12.4*np.sqrt(np.clip(1-((8-Y)/9.5)**2,0,1)),12.4*np.clip(1-z**1.7,0,1)**.62)
b=(Y>=0)&(Y<=27)&(np.abs(x)<=hw);put(a,b,(196,22,58));put(a,b&(np.abs(x+1.2)<=hw-2.2)&(Y<=24.5),(238,48,84));put(a,b&(((x+5)/4.2)**2+((Y-7)/5)**2<=1),(255,116,140));put(a,b&(((x+6)/1.8)**2+((Y-5.5)/2.2)**2<=1),(255,222,228))
for sx,sy in((-6,13),(0,8),(6,11),(-2,17),(4,18),(8,6),(1,23),(-7,19)):put(a,b&(np.abs(x-sx)<=.8)&(np.abs(Y-sy)<=1.3),(255,226,120))
for an in(-1.25,-.62,0,.62,1.25):
    cx,cy=np.sin(an)*5.2,1.4-np.cos(an)*.4;l=(x-cx)*np.sin(an)+(Y-cy)*np.cos(an)*.9;q=(x-cx)*np.cos(an)-(Y-cy)*np.sin(an);m=(l/5.2)**2+(q/1.9)**2<=1;put(a,m,(70,150,60));put(a,m&(q<0),(124,200,84))
put(a,(np.abs(x-.5)<=1.2)&(Y<0)&(Y>-6),(84,150,60))
save(outline(a),'sg_berry')
# 4) 케이크 (위에서 본 모습, 8조각) — 반지름 4.9칸
n=220;x,y=grid(n);r=np.hypot(x,y);t=np.arctan2(y,x);a=np.zeros((n,n,4));Rc=n/2-3
put(a,r<=Rc,(238,196,176));put(a,r<=Rc-3,(255,244,236));put(a,(r<=Rc-16),(255,232,226));put(a,(r<=Rc-18),(255,248,242))
for i in range(40):                                                      # 가장자리 크림 방울
    th=i*2*np.pi/40;cx,cy=(Rc-9)*np.cos(th),(Rc-9)*np.sin(th);d=np.hypot(x-cx,y-cy);put(a,d<=8.4,(236,176,186));put(a,d<=7.2,(255,255,255));put(a,np.hypot(x-cx-1,y-cy-2)<=3.4,(255,226,232));put(a,np.hypot(x-cx,y-cy-1)<=1.6,(255,255,255))
put(a,(r<=30),(214,40,84));put(a,(r<=27),(240,72,112));put(a,(np.abs(r-21)<2)&(t<-1)&(t>-2.4),(255,170,190))
save(outline(a,w=2),'sg_cake')
# 5) 크림 한 덩이 (날아가는 것)
n=26;x,y=grid(n);a=np.zeros((n,n,4))
for cy,rr in((6,8.5),(0,6.5),(-5,4.2),(-9,2)):
    d=np.hypot(x*.92,(y-cy)*1.25);put(a,d<=rr,(240,186,204));put(a,np.hypot(x*.92+1,(y-cy+1)*1.25)<=rr-1.6,(255,252,250))
save(outline(a,(150,60,100)),'sg_cream')
# ===== 주문서 패턴 재료 (임시 — 사용자 그림이 오면 같은 이름으로 교체) =====
def C(n=40):
    y,x=np.mgrid[0:n,0:n].astype(float);return x-(n-1)/2,y-(n-1)/2,np.zeros((n,n,4))
# 초콜릿 조각
x,y,a=C();u=x*.94+y*.34;v=-x*.34+y*.94;m=(np.abs(u)<=14)&(np.abs(v)<=11.5);put(a,m,(92,48,30));put(a,m&(v<=8.5)&(u<=11.5),(140,78,46))
for i in range(3):
    for j in range(2):
        q=(np.abs(u+9.2-i*9.2)<=3.4)&(np.abs(v+5.6-j*9.2)<=3.3);put(a,q,(112,58,34));put(a,q&(u+9.2-i*9.2<=1.8)&(v+5.6-j*9.2<=1.6),(170,100,62))
put(a,m&(np.abs(u+12.4)<.8)&(v<4),(204,140,100));save(outline(a),'sg_choco')
# 체리 두 알
x,y,a=C();
for bx,by in((-7,7),(7.5,9)):
    d=np.hypot(x-bx,y-by);t0=np.clip((y+15)/(by+13),0,1);sx=3+(bx-3)*t0**1.4;put(a,(np.abs(x-sx)<=1.1)&(y>=-15)&(y<=by-5),(98,140,52))
for bx,by in((-7,7),(7.5,9)):
    d=np.hypot(x-bx,y-by);put(a,d<=8.4,(140,8,40));put(a,np.hypot(x-bx+1,y-by+1)<=6.8,(214,24,60));put(a,np.hypot(x-bx+3,y-by+3)<=2,(255,196,206))
put(a,((x-9)*.8+(y+13)*.5)**2/30+(-(x-9)*.5+(y+13)*.8)**2/9<=1,(108,184,72));save(outline(a),'sg_cherry')
# 레몬 조각
x,y,a=C();d=np.hypot(x,y+1);t=np.arctan2(y+1,x);put(a,d<=16,(240,190,30));put(a,d<=14,(255,246,190));put(a,(d<=12.2),(255,222,70))
for i in range(4):
    th=i*np.pi/4;put(a,(np.abs(-x*np.sin(th)+(y+1)*np.cos(th))<=.8)&(d<=12.6),(255,248,206))
put(a,d<=1.8,(255,248,206));put(a,(np.abs(d-15)<1)&(t<-1.2)&(t>-2.4),(255,238,130));save(outline(a),'sg_lemon')
# 블루베리 세 알
x,y,a=C()
for bx,by in((0,-7),(-8,6),(8,6)):
    put(a,np.hypot(x-bx,y-by)<=8.8,(36,44,110));put(a,np.hypot(x-bx,y-by)<=7.6,(66,86,178));put(a,np.hypot(x-bx+2.4,y-by+3)<=2.6,(150,170,236));put(a,np.hypot(x-bx-1,y-by-1)<=2.4,(30,34,90))
save(outline(a),'sg_blue')
# 생크림(재료용, 크게)
x,y,a=C()
for cy,rr in((11,14),(4,11),(-3,8),(-9,4.8),(-13,2)):
    put(a,np.hypot(x*.9,(y-cy)*1.6)<=rr,(240,180,202));put(a,np.hypot(x*.9+1.2,(y-cy+1)*1.6)<=rr-2,(255,252,250))
save(outline(a,(150,60,100)),'sg_whip')
# 접시 (보통 / 빛나는) 64×34 두 칸
P=np.zeros((36,136,4));
for k in range(2):
    y,x=np.mgrid[0:36,0:68].astype(float);x-=33.5;y-=17;d=np.hypot(x/31,y/14.5);q=np.zeros((36,68,4));put(q,d<=1,(196,140,60) if not k else (255,196,60));put(q,d<=.92,(255,250,246) if not k else (255,250,206));put(q,d<=.74,(250,214,226) if not k else (255,236,150));put(q,d<=.66,(255,244,248) if not k else (255,252,220));P[:,k*68:(k+1)*68]=outline(q)
save(P,'sg_plate')
# 주문서 종이 160×64 (빈 동그라미 3칸: 가운데 x 36·80·124, y 36, 반지름 18)
y,x=np.mgrid[0:68,0:160].astype(float);a=np.zeros((68,160,4));m=(x>=4)&(x<=155)&(y>=8)&(y<=63);m2=m.copy()
sc=(np.abs(((x+4)%8)-4)**2+(y-63)**2<=16)|(np.abs(((x+4)%8)-4)**2+(y-8)**2<=16);m|=sc&(x>=3)&(x<=156);put(a,m,(255,170,204));put(a,m2&(x>=8)&(x<=151)&(y>=12)&(y<=59),(255,248,232));put(a,m2&(x>=10)&(x<=149)&(y>=14)&(y<=57)&~((x>=11)&(x<=148)&(y>=15)&(y<=56)),(246,190,150))
for cx in(36,80,124):
    d=np.hypot(x-cx,y-36);put(a,d<=19,(214,150,110));put(a,d<=17.6,(255,232,220));put(a,(d<=17.6)&(d>15.5)&(y<34),(240,204,184))
for cx in(58,102):put(a,(np.abs(y-36)<=4-np.clip(x-cx,-9,4)-0)&(x>=cx)&(x<=cx+4),(236,96,140));put(a,(np.abs(y-36)<=1.2)&(x>=cx-4)&(x<=cx),(236,96,140))
put(a,(np.abs(x-80)<=11)&(y>=1)&(y<=11),(224,60,104));put(a,(np.abs(x-80)<=9)&(y>=3)&(y<=6),(255,150,180));save(outline(a),'sg_sheet')
# 완성된 파르페 (가득 / 반 / 빈 그릇) 48×64 세 칸
P=np.zeros((66,150,4))
for k in range(3):
    y,x=np.mgrid[0:66,0:50].astype(float);x-=24.5;q=np.zeros((66,50,4));w=16-(y-28)*.42;g=(y>=28)&(y<=50)&(np.abs(x)<=w);top=28+(0 if k==0 else 9 if k==1 else 17)
    put(q,g,(214,236,250));L=[(255,246,240),(240,84,124),(255,226,150),(112,58,36)]
    for i in range(4):put(q,g&(y>=top+i*4.2)&(y<top+i*4.2+4.2)&(np.abs(x)<=w-1.6),L[i])
    put(q,g&(x<-w+4)&(x>-w+2),(255,255,255));put(q,(y>50)&(y<=57)&(np.abs(x)<=2.2),(190,214,236));put(q,(np.hypot(x/12,(y-59)/3.4)<=1),(232,176,72));put(q,(np.hypot(x/9,(y-58)/2)<=1),(255,222,130))
    if k<2:
        o=0 if k==0 else 9
        for cx,cy,rr in((-8,26,7),(8,26,7),(0,22,8.5)):put(q,np.hypot(x-cx,y-cy-o)<=rr,(236,180,202));put(q,np.hypot(x-cx+1,y-cy-o+1)<=rr-1.8,(255,252,250))
        if k==0:
            put(q,np.hypot((x+9),(y-15)*.9)<=6.4,(196,22,58));put(q,np.hypot((x+10),(y-14)*.9)<=5,(240,56,90));put(q,(np.abs(x+9)<=5)&(np.abs(y-8.6)<=1.4),(110,184,72));put(q,np.hypot(x-2,y-10)<=5.4,(150,10,44));put(q,np.hypot(x-1.2,y-9.4)<=4.2,(222,30,66));put(q,np.hypot(x+.4,y-8)<=1.2,(255,206,214));put(q,(np.abs(x-2-(5-y)*.5)<=.9)&(y<5)&(y>=0),(98,140,52));u=(x-13)*.9+(y-14)*.4;v=-(x-13)*.4+(y-14)*.9;put(q,(np.abs(u)<=3.6)&(np.abs(v)<=9),(100,52,32));put(q,(np.abs(u+.6)<=2)&(np.abs(v)<=7.6),(150,86,52))
    P[:,k*50:(k+1)*50]=outline(q)
save(P,'sg_parfait')
# 마카롱 벽(왼쪽 것, 오른쪽은 뒤집어 씀) 120×272 = 4.1칸×9.3칸. 오른쪽 끝이 속(크림)
H,Wd=272,122;y,x=np.mgrid[0:H,0:Wd].astype(float);a=np.zeros((H,Wd,4));cy=(H-1)/2;ny=np.abs(y-cy)/(H/2-4)
edge=74-66*np.sqrt(np.clip(1-ny**3.2,0,1));sh=(ny<=1)&(x>=edge)&(x<=74)
put(a,sh,(204,58,122));put(a,sh&(x>=edge+3)&(ny<.975),(246,122,172));put(a,sh&(x>=edge+3)&(x<=edge+12)&(y<cy+60)&(y>cy-112),(255,186,214));put(a,sh&(x>=edge+6)&(x<=edge+9)&(y<cy-30)&(y>cy-100),(255,238,246));put(a,sh&(x>58),(228,92,148))
rng=np.random.default_rng(3)
for _ in range(70):
    px,py=rng.uniform(16,60),rng.uniform(14,H-14);put(a,sh&(np.hypot(x-px,y-py)<1.3)&(x>=edge+5),(222,84,142))
for i in range(23):                                                   # 발(오돌토돌)
    py=10+i*(H-20)/22;w=9+2.5*np.sin(i*2.3);m=(((x-76)/w)**2+((y-py)/7.4)**2<=1)&(ny<=.985);put(a,m,(198,52,114));put(a,(((x-75)/(w-2))**2+((y-py+.8)/5.6)**2<=1)&(ny<=.985),(250,140,186));put(a,(((x-74)/3)**2+((y-py+2)/2)**2<=1),(255,214,232))
cr=(ny<=.95)&(x>=84)&(x<=112+3*np.sin(y/7));put(a,cr,(240,190,206));put(a,cr&(x>=86)&(x<=109+3*np.sin(y/7)),(255,250,246));jam=(ny<=.93)&(np.abs(x-97-2*np.sin(y/11))<=5.5);put(a,jam,(196,20,62));put(a,jam&(np.abs(x-96-2*np.sin(y/11))<=3.4),(240,56,96))
for i in range(12):py=20+i*21;put(a,(np.hypot(x-95-2*np.sin(py/11),y-py)<=1.5),(255,206,216))
save(outline(a,w=2),'sg_mac')
