# 화면 그림에서 글자·아이콘을 지운 자국을 없앤다.
#  원본은 git 커밋 BASE 의 그림. 몇 번을 돌려도 결과가 같다(항상 원본에서 시작).
#  python3 tools/uiclean.py [smelt enh craft ...]
import sys,subprocess,io
import numpy as np,cv2
BASE='fc9860f'
rng=np.random.default_rng(7)
def load(p):
    b=subprocess.run(['git','show',f'{BASE}:{p}'],capture_output=True,check=True).stdout
    return cv2.imdecode(np.frombuffer(b,np.uint8),cv2.IMREAD_UNCHANGED).astype(np.float32)
def basis(x,y,o):
    x=x/200.;y=y/100.;c=[np.ones_like(x),x,y]
    if o>1:c+=[x*x,x*y,y*y]
    return np.stack(c,-1)
def robust(A,v,it=12):
    # 글자·얼룩을 뺀 바탕색의 흐름만 추정
    w=np.ones(len(v));co=None
    for k in range(it):
        W=w[:,None];co=np.linalg.lstsq(A*W,v*W,rcond=None)[0];r=np.abs(v-A@co).max(1)
        if k==0:co0=np.median(v,0);r=np.minimum(r,np.abs(v-co0).max(1))
        s=max(1.5,1.4826*np.median(r));w=np.sqrt(np.clip(1-(r/(4*s))**2,0,1)**2+1e-9)
    return co
def feather(h,w,f):
    if f<=0:return np.ones((h,w),np.float32)
    a=np.minimum(np.arange(w)+1,np.arange(w)[::-1]+1);b=np.minimum(np.arange(h)+1,np.arange(h)[::-1]+1)
    return np.clip(np.minimum(a[None],b[:,None])/(f+1),0,1).astype(np.float32)
def put(a,x0,y0,x1,y1,n,f=3,m=None):
    k=feather(y1-y0,x1-x0,f)
    if m is not None:k=k*m
    k=k[...,None];a[y0:y1,x0:x1,:3]=a[y0:y1,x0:x1,:3]*(1-k)+n*k
def flat(a,*R,o=1,f=3,keep=0,tex=.8):
    """R 안을 바탕 흐름으로 다시 칠한다. keep>0 이면 그만큼 색이 다른 것(테두리·장식)은 남긴다."""
    X=[];V=[]
    for x0,y0,x1,y1 in R:
        yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);X.append(basis(xx.ravel(),yy.ravel(),o));V.append(a[y0:y1,x0:x1,:3].reshape(-1,3))
    A=np.concatenate(X);v=np.concatenate(V)
    if len(v)>40000:
        i=rng.choice(len(v),40000,replace=False);co=robust(A[i],v[i])
    else:co=robust(A,v)
    x0=min(q[0] for q in R);y0=min(q[1] for q in R);x1=max(q[2] for q in R);y1=max(q[3] for q in R)
    U=np.zeros((y1-y0+2,x1-x0+2),np.uint8)
    for q in R:U[q[1]-y0+1:q[3]-y0+1,q[0]-x0+1:q[2]-x0+1]=1
    D=cv2.distanceTransform(U,cv2.DIST_L2,5)[1:-1,1:-1];m=np.clip(D/(f+1),0,1).astype(np.float32)
    yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);n=(basis(xx,yy,o)@co).astype(np.float32)
    n+=cv2.GaussianBlur(rng.normal(0,1,(y1-y0,x1-x0)).astype(np.float32),(0,0),.8)[...,None]*tex*2
    if keep:
        d=np.abs(a[y0:y1,x0:x1,:3]-n).max(2);hard=cv2.dilate((d>keep).astype(np.uint8),np.ones((5,5),np.uint8))
        m=m*np.clip(1-cv2.GaussianBlur(hard.astype(np.float32),(0,0),1.2),0,1)*(1-hard)
    put(a,x0,y0,x1,y1,n,0,m)
def vsoft(a,x0,y0,x1,y1):
    """위아래 색 차이를 세로로 부드럽게 잇는다"""
    k=lambda y:cv2.blur(np.median(a[y-1:y+2,x0:x1,:3],0)[None],(41,1))
    p,q=k(y0),k(y1);T=np.linspace(0,1,y1-y0)[:,None,None]
    n=p*(1-T)+q*T;n=n+cv2.GaussianBlur(rng.normal(0,1,(y1-y0,x1-x0)).astype(np.float32),(0,0),.8)[...,None]*1.6
    a[y0:y1,x0:x1,:3]=n
def rows(a,x0,y0,x1,y1,src=None,src2=None,f=3):
    """가로로 이어지는 줄·막대: 행마다 대표색으로 다시 그린다. src~src2 를 주면 두 곳의 색을 이어 준다."""
    W=x1-x0
    if src:
        p=np.median(a[y0:y1,src[0]:src[1],:3],1);q=np.median(a[y0:y1,src2[0]:src2[1],:3],1) if src2 else p
        t=np.linspace(0,1,W)[None,:,None];n=p[:,None]*(1-t)+q[:,None]*t
    else:
        n=np.zeros((y1-y0,W,3),np.float32);t=np.linspace(-1,1,W)
        for i in range(y1-y0):
            v=a[y0+i,x0:x1,:3];n[i]=np.median(v,0)
    n=n.astype(np.float32)+cv2.GaussianBlur(rng.normal(0,1,(y1-y0,W)).astype(np.float32),(0,0),.8)[...,None]*1.2
    k=np.clip(np.minimum(np.arange(W)+1,np.arange(W)[::-1]+1)/(f+1),0,1)[None,:,None].astype(np.float32)
    a[y0:y1,x0:x1,:3]=a[y0:y1,x0:x1,:3]*(1-k)+n*k
def cp(a,x0,y0,x1,y1,dx,dy=0,f=2):
    put(a,x0,y0,x1,y1,a[y0+dy:y1+dy,x0+dx:x1+dx,:3].copy(),f)
def mirx(a,x0,y0,x1,y1,ax,f=1):
    xs=np.round(2*ax-np.arange(x0,x1)).astype(int);put(a,x0,y0,x1,y1,a[y0:y1][:,xs,:3].copy(),f)
def ring(a,cx,cy,r0,r1,side):
    """동그란 아이콘의 뭉개진 한쪽을 반대쪽으로 되살린다 (side=-1 왼쪽, 1 오른쪽)"""
    x0,x1,y0,y1=int(cx-r1-1),int(cx+r1+2),int(cy-r1-1),int(cy+r1+2);yy,xx=np.mgrid[y0:y1,x0:x1]
    d=np.hypot(xx-cx,yy-cy);m=((d<=r1)&(d>=r0)&((xx-cx)*side>0))[...,None]
    s=a[y0:y1][:,np.round(2*cx-np.arange(x0,x1)).astype(int),:3];a[y0:y1,x0:x1,:3]=np.where(m,s,a[y0:y1,x0:x1,:3])

def smelt(a):
    cp(a,240,330,370,463,251);cp(a,366,330,378,463,125);cp(a,1054,334,1070,458,125)
    rows(a,262,588,606,605,(266,340),(545,604));rows(a,346,606,363,662,(346,351),f=1)
    flat(a,(563,600,622,662));flat(a,(418,613,507,655),f=2)
    flat(a,(732,630,944,673),o=2)
    flat(a,(1284,274,1412,311));rows(a,1098,261,1402,271);rows(a,1080,313,1404,325)
    ring(a,1303,35,0,16.5,-1);ring(a,1640.5,35,0,16.5,-1)
    flat(a,(1148,21,1285,52),f=2);flat(a,(1412,21,1622,52),f=2)
    rows(a,301,826,408,876);rows(a,556,820,738,829,(532,550),f=4);rows(a,480,779,738,797,(440,480))
    flat(a,(617,835,724,868),f=2)
    flat(a,(905,791,1126,826),(1036,836,1126,872))
    ring(a,1021.5,851.5,8,13.5,1)
def pills(a,g,w,i,d,y0=19,y1=66):
    for x0,x1 in(g,w,i,d):rows(a,x0,y0,x1,y1,f=2)
def enh(a):
    cp(a,1384,20,1402,64,-460);cp(a,1150,20,1168,64,-226)
    pills(a,(812,927),(1062,1152),(1292,1387),(1508,1602))
    for y0,y1 in((368,426),(431,486),(492,548),(554,610)):rows(a,986,y0,1105,y1,f=2)
    flat(a,(501,370,676,534),keep=34);flat(a,(501,627,676,790),keep=34)
    rows(a,1380,362,1556,546,(1378,1384),f=2);mirx(a,1551,362,1571,546,1391.5)
    for y in(370,432,494):flat(a,(1386,y,1563,y+40),f=2,keep=30)
    flat(a,(745,623,1192,699),(1180,683,1578,699),f=6);vsoft(a,752,655,1192,702);vsoft(a,1192,685,1574,702)
def craft(a):
    cp(a,1382,20,1399,64,-467)
    pills(a,(800,917),(1056,1150),(1288,1384),(1506,1600))
    for y0,y1 in((586,643),(652,710),(719,776),(785,842)):rows(a,534,y0,689,y1,f=2)
    for dx in(0,244):flat(a,(824+dx,254,999+dx,442),o=2,keep=42)
    flat(a,(1022,792,1204,832),f=2)
def party(a):
    flat(a,(1158,498,1318,543),(1318,498,1440,543));flat(a,(1454,506,1533,561),(1436,484,1513,546),(1505,498,1525,520),(1340,498,1454,546))
def chef(a):flat(a,(1200,284,1348,326),(1200,240,1330,284))
def farm(a):
    flat(a,(655,54,764,113),(648,104,700,114),(655,75,1018,113),(864,64,1018,113),o=2);flat(a,(714,119,956,153))
    flat(a,(505,175,1298,256),(456,206,505,256));rows(a,460,162,1386,174);rows(a,460,256,1386,268)
    flat(a,(290,308,430,341),f=2);flat(a,(285,607,414,641),f=2)
    flat(a,(268,366,472,428));flat(a,(268,441,472,501));flat(a,(268,515,472,583));flat(a,(288,652,486,722))
    flat(a,(742,838,1000,893),(742,846,1014,890),o=2);rows(a,690,893,1000,905)
    flat(a,(1262,306,1420,339),f=2);flat(a,(1262,564,1424,597),f=2)
    flat(a,(1262,358,1386,410));flat(a,(1268,420,1386,474));flat(a,(1262,484,1386,537))
    for y in(371,435,498):flat(a,(1428,y,1470,y+29),f=2)
    flat(a,(1246,608,1482,756),(1186,646,1203,660),(1186,688,1203,704))
def tax(a):
    for x0,x1 in((574,611),(652,706)):rows(a,x0,513,x1,523,(712,780),f=1)
    rows(a,574,580,706,589,(712,780),f=1)
    s=a[540:584,578:686,:3];b,g,r=s[...,0],s[...,1],s[...,2];m=(b>g+22)&(b>r-30);s[m]=s[m]*0+np.array([196,206,232],np.float32)
def cvs(a):
    rows(a,620,236,652,257,(600,618),(655,665),f=1);flat(a,(1309,142,1452,184),f=2)
    rows(a,548,303,1048,314);rows(a,548,231,1040,239)
J={'smelt':('assets/forge/smelt.jpg',smelt),'enh':('assets/forge/enh.jpg',enh),'craft':('assets/forge/craft.jpg',craft),'party':('assets/ui/party.jpg',party),'chef':('assets/ui/chef.jpg',chef),'farm':('assets/farm/ui.jpg',farm),'tax':('assets/ui/tax.webp',tax),'cvs':('assets/ui/cvs.jpg',cvs)}
if __name__=='__main__':
    for k in sys.argv[1:] or J:
        p,fn=J[k];a=load(p);fn(a);o=np.clip(a+.5,0,255).astype(np.uint8)
        cv2.imwrite(p,o,[cv2.IMWRITE_WEBP_QUALITY,94] if p.endswith('webp') else [cv2.IMWRITE_JPEG_QUALITY,92,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444]);print(k,p,o.shape)
