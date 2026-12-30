"""몽환의 바다 걷는 칸 (2026-12-30 사용자 맵 10장 + 초록 마스크 9장, 1672×941) → 53×30칸
3층(해초 숲)은 마스크가 없어서 바닥 물빛(청록)으로 골라 냄(위쪽 빛줄기는 뺌). 시작·포탈 원판은 그림 보고 적은 자리.
10층 = 왕좌의 방(보스층, 포탈 없음, 시작은 아래 가운데 원판)
사용: python3 tools/sea/grid.py 원본폴더 > /tmp/sea_grid.json   (미리보기 /tmp/seaprev/NN.jpg)"""
import sys,json,os,numpy as np,cv2
from scipy import ndimage as nd
from collections import deque
B=sys.argv[1];W,H=53,30;FW,FH=1672,941;cw,ch=FW/W,FH/H;NF=10
EST={1:((123,815),(1530,148)),2:((130,808),(1520,145)),3:((128,795),(1532,148)),4:((175,790),(1500,172)),5:((155,808),(1520,182)),
     6:((170,792),(1488,170)),7:((170,715),(1483,160)),8:((130,810),(1545,145)),9:((150,745),(1505,178)),10:((835,860),None)}
os.makedirs('/tmp/seaprev',exist_ok=True)
def kelp_mask(im):
    b=cv2.GaussianBlur(im,(0,0),9);hsv=cv2.cvtColor(b,cv2.COLOR_BGR2HSV).astype(int);h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    m=(h>=78)&(h<=95)&(v>95)&(s>60);m=nd.binary_opening(m,iterations=6);l,n=nd.label(m);sz=nd.sum(m,l,range(1,n+1));m=l==1+int(np.argmax(sz))
    m[:int(FH*.14),:int(FW*.82)]=False   # 위쪽 빛줄기
    return m.astype(np.float32)
G={};PZ={}
for f in range(1,NF+1):
    im=cv2.resize(cv2.imread(f'{B}/f{f}.png'),(FW,FH));img=cv2.cvtColor(im,cv2.COLOR_BGR2RGB)
    if os.path.exists(f'{B}/g{f}.png'):
        q=cv2.resize(cv2.imread(f'{B}/g{f}.png'),(FW,FH)).astype(int)[...,::-1]
        gm=((q[...,1]>q[...,0]+40)&(q[...,1]>q[...,2]+40)&(q[...,1]>110)).astype(np.float32)
    else: gm=kelp_mask(im)
    E0=lambda p:dict(cx=p[0],cy=p[1],w=80,h=40)
    st=E0(EST[f][0]);ex=E0(EST[f][1]) if EST[f][1] else None
    for r in [st]+([ex] if ex else []): cv2.ellipse(gm,(int(r['cx']),int(r['cy'])),(62,36),0,0,360,1.0,-1)
    a=cv2.resize(gm,(W,H),interpolation=cv2.INTER_AREA);g=a>.55
    sx,sy=int(st['cx']//cw),int(st['cy']//ch);g[sy,sx]=True
    if ex: exx,exy=int(ex['cx']//cw),int(ex['cy']//ch)
    else: exx,exy=26,15
    g[exy,exx]=True
    seen=np.zeros_like(g);dq=deque([(sx,sy)]);seen[sy,sx]=1
    while dq:
        x,y=dq.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if 0<=X<W and 0<=Y<H and g[Y,X] and not seen[Y,X]: seen[Y,X]=1;dq.append((X,Y))
    drop=int(g.sum()-seen.sum());g=seen.astype(bool)
    G[f]={'W':W,'H':H,'g':[''.join('1' if v else '0' for v in r) for r in g],'st':[sx,sy],'ex':[exx,exy]}
    if ex: PZ[f]=[round(ex['cx']/cw,2),round(ex['cy']/ch,2),1.3,0.85]
    print(f,'walk',int(g.sum()),'drop',drop,'st',(sx,sy),'ex',(exx,exy),'reach',bool(seen[exy,exx]),file=sys.stderr)
    v=img.copy();Mk=cv2.resize(g.astype('uint8'),(FW,FH),interpolation=cv2.INTER_NEAREST)>0
    v[Mk]=(v[Mk]*.6+np.array([0,255,0])*.4);v[~Mk]=(v[~Mk]*.7+np.array([255,0,0])*.3)
    cv2.rectangle(v,(int(sx*cw),int(sy*ch)),(int((sx+1)*cw),int((sy+1)*ch)),(0,0,255),3);cv2.rectangle(v,(int(exx*cw),int(exy*ch)),(int((exx+1)*cw),int((exy+1)*ch)),(255,255,0),3)
    cv2.imwrite('/tmp/seaprev/%02d.jpg'%f,cv2.cvtColor(cv2.resize(v.astype('uint8'),(560,315)),cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,70])
print(json.dumps({'G':G,'PZ':PZ},separators=(',',':')))
