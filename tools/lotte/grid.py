import numpy as np, cv2, json
from scipy import ndimage
from collections import deque
import sys
# 롯데월드(2026-12-27 사용자 그림): 01·02 = 1층 맵·걷는 칸 … 17·18 = 9층, 19 = 10층 보스 광장(걷는 칸 그림 없음 → 광장 타원을 직접 그림)
# 원판(책)은 초록 걷는 칸 안에서만 찾음(호수·물의 청록색을 원판으로 잘못 잡지 않게)
B=(sys.argv[1] if len(sys.argv)>1 else '/home/claude/lotte/maps')+'/%02d.png'
FLS=10
OUT=sys.argv[2] if len(sys.argv)>2 else '/home/claude/lotte'
def rd(i): return cv2.cvtColor(cv2.imread(B%i),cv2.COLOR_BGR2RGB)
def portals(a,inside):
    a=a.astype(int); r,g,b=a[...,0],a[...,1],a[...,2]
    c=(b>200)&(g>170)&(r<180)&(g>r+40)&inside
    wh=(r>235)&(g>235)&(b>235)
    c=ndimage.binary_dilation(c,iterations=6); l,n=ndimage.label(c); out=[]
    for k in range(1,n+1):
        ys,xs=np.where(l==k)
        if len(ys)<1500: continue
        w=xs.max()-xs.min(); h=ys.max()-ys.min()
        if w<45 or w>200 or h>140: continue
        cx=(xs.max()+xs.min())/2; cy=(ys.max()+ys.min())/2
        # 원판 위(원판 높이의 0.4~2배 위)에 흰 화살표가 있으면 다음 층 원판
        y0=int(max(0,ys.min()-h*1.6)); y1=int(ys.min()+h*.1); x0=int(cx-w*.25); x1=int(cx+w*.25)
        arrow=wh[y0:y1,x0:x1].sum()>60
        out.append(dict(cx=cx,cy=cy,w=w,rh=h,arrow=arrow))
    return out
G={};PZ={};ST={}
for fl in range(1,FLS+1):
    if fl<10:
        img=rd(2*fl-1); m=rd(2*fl).astype(int)
        gm=((m[...,1]>m[...,0]+50)&(m[...,1]>130)).astype(np.float32)
    else:
        img=rd(19); gm=np.zeros(img.shape[:2],np.float32)
        cv2.ellipse(gm,(768,650),(770,370),0,0,360,1.0,-1); gm[:300]=0; gm[1000:]=0
    ins=ndimage.binary_dilation(gm>.5,iterations=30)
    P=portals(img,ins)
    # 자동 검출이 틀리는 층(분수 물·현수막도 청록색): 그림을 보고 직접 적은 원판 상자(x0,x1,y0,y1). ex None = 보스층
    # 자동 판별이 틀리는 층: 원판 상자(x0,x1,y0,y1)를 그림 보고 직접 적음
    OVR={1:{'st':(149,273,864,938),'ex':(499,613,190,250)},8:{'st':(1362,1450,166,226),'ex':(138,226,908,968)}}
    if fl in OVR:
        def mk(b,arrow):
            x0,x1,y0,y1=b;w=x1-x0;h=y1-y0;rh=w*0.72 if arrow else h
            return dict(cx=(x0+x1)/2,cy=y1-rh/2,w=w,rh=rh,arrow=arrow)
        o=OVR[fl];P=[mk(o['st'],False)]+([mk(o['ex'],True)] if o['ex'] else [])
    # portal areas count as walkable
    for p in P:
        cv2.ellipse(gm,(int(p['cx']),int(p['cy'])),(int(p['w']/2),int(p['rh']/2)),0,0,360,1.0,-1)
    gcell=cv2.resize(gm,(48,32),interpolation=cv2.INTER_AREA); g=gcell>.5
    st=[p for p in P if not p['arrow']][0]; ex=[p for p in P if p['arrow']]
    sx,sy=int(st['cx']//32),int(st['cy']//32)
    if ex:
        e=ex[0]; exr=(e['cx'],e['cy'])
    else:
        # boss floor: boss in front of the stage, centre
        exr=(768,420)
    exx,exy=int(exr[0]//32),int(exr[1]//32)
    g[sy,sx]=True; g[exy,exx]=True
    import heapq
    for _ in range(12):
        l,n=ndimage.label(g); main=l[sy,sx]
        comps=sorted([k for k in range(1,n+1) if k!=main and (l==k).sum()>=5],key=lambda k:-(l==k).sum())
        if not comps: break
        k=comps[0]; src=[(x,y) for y,x in zip(*np.where(l==k))]
        dist={p:0 for p in src}; pq=[(0,p) for p in src]; prv={}; end=None
        while pq:
            d,(x,y)=heapq.heappop(pq)
            if l[y,x]==main: end=(x,y); break
            if d>dist.get((x,y),1e9): continue
            for a_,b_ in ((1,0),(-1,0),(0,1),(0,-1)):
                X,Y=x+a_,y+b_
                if 0<=X<48 and 0<=Y<32:
                    c=0 if g[Y,X] else (1+8*(1-gcell[Y,X]) if gcell[Y,X]>.12 else 1e6)
                    nd=d+c
                    if nd<dist.get((X,Y),1e9): dist[(X,Y)]=nd; prv[(X,Y)]=(x,y); heapq.heappush(pq,(nd,(X,Y)))
        if end is None or dist[end]>40:
            print('  cannot bridge comp size',(l==k).sum(),'cost',None if end is None else dist[end]); g[l==k]=False; continue
        p=end; nb=0
        while p in prv:
            if not g[p[1],p[0]]: nb+=1
            g[p[1],p[0]]=True; p=prv[p]
        print('  bridged comp size',(l==k).sum(),'with',nb,'cells cost',round(dist[end],1))
    seen=np.zeros_like(g); q=deque([(sx,sy)]); seen[sy,sx]=1
    while q:
        x,y=q.popleft()
        for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+a,y+b
            if 0<=X<48 and 0<=Y<32 and g[Y,X] and not seen[Y,X]: seen[Y,X]=1; q.append((X,Y))
    drop=int(g.sum()-seen.sum()); ok=bool(seen[exy,exx]); g=seen.astype(bool)
    G[str(fl)]={'W':48,'H':32,'g':[''.join('1' if v else '0' for v in r) for r in g],'st':[sx,sy],'ex':[exx,exy]}
    if ex: PZ[fl]=[round(exr[0]/32,2),round(exr[1]/32,2),round(e['w']/64*1.05,2),round(e['rh']/64*1.05,2)]
    print(fl,'walk',int(g.sum()),'drop',drop,'st',(sx,sy),'ex',(exx,exy),'reach',ok,'pz',PZ.get(fl))
    v=img.copy(); Gm=cv2.resize(g.astype(np.uint8),(1536,1024),interpolation=cv2.INTER_NEAREST).astype(bool)
    v[Gm]=(v[Gm]*.6+np.array([0,255,0])*.4).astype(np.uint8); v[~Gm]=(v[~Gm]*.7+np.array([255,0,0])*.3).astype(np.uint8)
    v[:,::32]//=2; v[::32,:]//=2
    cv2.rectangle(v,(sx*32,sy*32),(sx*32+31,sy*32+31),(0,0,255),4); cv2.rectangle(v,(exx*32,exy*32),(exx*32+31,exy*32+31),(255,255,0),4)
    if fl in PZ:
        a=PZ[fl]; cv2.ellipse(v,(int(a[0]*32),int(a[1]*32)),(int(a[2]*32),int(a[3]*32)),0,0,360,(255,255,255),2)
    cv2.imwrite(OUT+'/prev/%02d.jpg'%fl,cv2.cvtColor(v,cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,80])
json.dump({'G':G,'PZ':PZ},open(OUT+'/grid.json','w'))
