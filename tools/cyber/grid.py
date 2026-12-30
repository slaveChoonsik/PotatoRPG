"""인천광역시 걷는 칸 (2026-12-30 사용자 맵 8장 + 초록 마스크 8장, 1672×941) → 53×30칸
시작 원판·위층 포탈(화살표 원판)은 그림을 보고 적은 자리 근처에서 밝은 원판 덩어리를 찾아 맞춤. 8층 = 최상층(포탈 없음, 가운데에 NPC)
사용: python3 tools/cyber/grid.py 원본폴더 > /tmp/cy_grid.json   (미리보기 /tmp/cyprev/NN.jpg)"""
import sys,json,os,numpy as np,cv2
from scipy import ndimage as nd
from collections import deque
B=sys.argv[1];W,H=53,30;FW,FH=1672,941;cw,ch=FW/W,FH/H
EST={1:((166,800),(1550,176)),2:((150,836),(1552,104)),3:((126,884),(1540,110)),4:((134,810),(1534,274)),5:((126,844),(1466,130)),6:((118,844),(1524,140)),7:((180,800),(1510,280)),8:((832,856),None)}
os.makedirs('/tmp/cyprev',exist_ok=True)
def ring(img,p,bw=90,bh=60):
    x,y=p;x0,y0=max(0,x-bw),max(0,y-bh);q=img[y0:y+bh,x0:x+bw].astype(int);mx=q.max(2);sat=mx-q.min(2)
    m=(mx>190)&(sat>90);l,n=nd.label(nd.binary_dilation(m,iterations=3))
    if not n:return dict(cx=x,cy=y,w=60,h=30)
    s=nd.sum(m,l,range(1,n+1));k=1+int(np.argmax(s));ys,xs=np.where(l==k)
    return dict(cx=x0+(xs.min()+xs.max())/2,cy=y0+(ys.min()+ys.max())/2,w=xs.max()-xs.min(),h=ys.max()-ys.min())
G={};PZ={}
for f in range(1,9):
    img=cv2.cvtColor(cv2.resize(cv2.imread(f'{B}/f{f}.png'),(FW,FH)),cv2.COLOR_BGR2RGB)
    q=cv2.resize(cv2.imread(f'{B}/g{f}.png'),(FW,FH)).astype(int)[...,::-1]
    gm=((q[...,1]>q[...,0]+40)&(q[...,1]>q[...,2]+40)&(q[...,1]>110)).astype(np.float32)
    E0=lambda p:dict(cx=p[0],cy=p[1],w=70,h=34)   # 원판 자리는 그림을 보고 적은 가운데 그대로(자동 검출은 위 화살표까지 잡아서 위로 쏠림)
    st=E0(EST[f][0]);ex=E0(EST[f][1]) if EST[f][1] else None
    for r in [st]+([ex] if ex else []): cv2.ellipse(gm,(int(r['cx']),int(r['cy'])),(int(max(r['w'],50)/2),int(max(r['h'],26)/2)),0,0,360,1.0,-1)
    a=cv2.resize(gm,(W,H),interpolation=cv2.INTER_AREA);g=a>.55
    sx,sy=int(st['cx']//cw),int(st['cy']//ch);g[sy,sx]=True
    if ex: exx,exy=int(ex['cx']//cw),int(ex['cy']//ch)
    else: exx,exy=26,17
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
    print(f,'walk',int(g.sum()),'drop',drop,'st',(sx,sy),'ex',(exx,exy),'reach',bool(seen[exy,exx]),'pz',PZ.get(f),file=sys.stderr)
    v=img.copy();Mk=cv2.resize(g.astype('uint8'),(FW,FH),interpolation=cv2.INTER_NEAREST)>0
    v[Mk]=(v[Mk]*.6+np.array([0,255,0])*.4);v[~Mk]=(v[~Mk]*.7+np.array([255,0,0])*.3)
    cv2.rectangle(v,(int(sx*cw),int(sy*ch)),(int((sx+1)*cw),int((sy+1)*ch)),(0,0,255),3);cv2.rectangle(v,(int(exx*cw),int(exy*ch)),(int((exx+1)*cw),int((exy+1)*ch)),(255,255,0),3)
    if f in PZ: p=PZ[f];cv2.ellipse(v,(int(p[0]*cw),int(p[1]*ch)),(int(p[2]*cw),int(p[3]*ch)),0,0,360,(255,255,255),2)
    cv2.imwrite('/tmp/cyprev/%02d.jpg'%f,cv2.cvtColor(v.astype('uint8'),cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,75])
print(json.dumps({'G':G,'PZ':PZ},separators=(',',':')))
