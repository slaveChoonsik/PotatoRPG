"""꿈결 정원 50층 걷는 칸 (사용자 초록 그림) → grid.json, 미리보기 prev/N.jpg
사용: python3 tools/dream/grid.py [원본폴더]. 층 순서·이름은 order.py, 그림과 초록 그림이 어긋난 층은 align.py(ECC)로 맞춤. 맵 1672×941 = 53×30칸.
원판은 초록 그림의 하늘색 고리로 자동 검출(위에 화살표가 있는 쪽 = 출구), 틀리는 층만 FIX에 직접 적음."""
import sys,json,os
import numpy as np, cv2
from scipy import ndimage as ni
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from order import ORDER,S
B=sys.argv[1] if len(sys.argv)>1 else '/home/claude/d50/src';W,H=53,30;FW,FH=1672,941
FIX={26:((836,852,64,34),(836,240,60,26)),23:((836,868,44,34),(836,92,40,24)),15:((836,869,64,38),(836,100,64,34)),16:((836,861,72,42),(836,168,62,28))}
def disc(m):
    hsv=cv2.cvtColor(m,cv2.COLOR_BGR2HSV);h_,s_,v_=[hsv[...,i].astype(int) for i in range(3)]
    c=((h_>84)&(h_<118)&(s_>60)&(v_>120)).astype('u1');c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,np.ones((9,15),'u1'));l,n=ni.label(c);o=[]
    for i,s in enumerate(ni.find_objects(l)):
        h,w=s[0].stop-s[0].start,s[1].stop-s[1].start
        if 50<=w<=260 and h>=22: x,y=(s[1].start+s[1].stop)//2,(s[0].start+s[0].stop)//2;b=m[max(0,y-h//2-62):max(1,y-h//2+4),max(0,x-24):x+24].astype(int);o.append((int((l[s]==i+1).sum()),x,y,w,h,int(((b[...,2]>225)&(b[...,1]>200)).sum())))
    o=sorted(o,reverse=True)[:2];e=max(o,key=lambda q:q[5]);s=[q for q in o if q is not e][0];return [(q[1],q[2],int(q[3]*.5),int(q[4]*.5)) for q in (s,e)]
def green(p):
    m=cv2.resize(cv2.imread(p),(FW,FH));q=m.astype(int);return m,ni.binary_closing((q[...,1]>q[...,2]+30)&(q[...,1]>q[...,0]+20)&(q[...,1]>120),iterations=4).astype('float32')
G={};PZ={}
def link(a,A,Z):
    import heapq
    D={(y,x):0. for y,x in zip(*np.where(A))};Q=[(0.,p) for p in D];P={};heapq.heapify(Q)
    while Q:
        d,(y,x)=heapq.heappop(Q)
        if d>D[(y,x)]: continue
        if Z[y,x]:
            r=[];p=(y,x)
            while p in P: r.append(p);p=P[p]
            return r
        for u,v in ((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0<=u<H and 0<=v<W and (a[u,v]>.1 or Z[u,v]):
                e=d+1/(a[u,v]+.05)
                if e<D.get((u,v),1e9): D[(u,v)]=e;P[(u,v)]=(y,x);heapq.heappush(Q,(e,(u,v)))
if __name__=='__main__':
  os.makedirs(B+'/../prev',exist_ok=True)
  for i,k in enumerate(ORDER):
    f=i+1;m,gm=green(f'{B}/{S(k)}g.png');s,e=FIX.get(f) or disc(m)
    if f==26:
        from align import al
        c,M=al(f'{B}/{S(k)}.png',f'{B}/{S(k)}g.png');M=M.copy();M[:,2]*=2;gm=cv2.warpAffine(gm,M,(FW,FH),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP);print('맞춤',c,M.round(3).tolist())
    for c in (s,e): cv2.ellipse(gm,(c[0],c[1]),(c[2],c[3]),0,0,360,1.0,-1)
    a=cv2.resize(gm,(W,H),interpolation=cv2.INTER_AREA);cw,ch=FW/W,FH/H;st=(int(s[0]//cw),int(s[1]//ch));ex=(int(e[0]//cw),int(e[1]//ch))
    g=a>.5;g[st[1],st[0]]=g[ex[1],ex[0]]=True;th=0
    for _ in range(12):   # 좁은 다리·길목이 끊긴 곳: 초록이 가장 많은 칸을 따라 이어 줌
        l,n=ni.label(g);main=l[st[1],st[0]];sz=ni.sum(g,l,range(1,n+1));rest=[j for j in range(1,n+1) if j!=main and (sz[j-1]>8 or j==l[ex[1],ex[0]])]
        if not rest: break
        j=max(rest,key=lambda q:(q==l[ex[1],ex[0]],sz[q-1]));path=link(a,l==main,l==j)
        if not path: g[l==j]=False;print('  못 이음',int(sz[j-1]));continue
        th+=len(path)
        for y,x in path: g[y,x]=True
    l,n=ni.label(g);main=l[st[1],st[0]];ok=l[ex[1],ex[0]]==main;drop=int((g&(l!=main)).sum())
    g=l==main;print(f,k,'칸',int(g.sum()),'버림',drop,'이은 칸',th,'시작',st,'출구',ex,'' if ok else '★끊김★')
    G[f]={'g':[''.join('1' if v else '0' for v in r) for r in g],'st':list(st),'ex':list(ex)};PZ[f]=[round(e[0]/cw,2),round(e[1]/ch,2),round(e[2]/cw*1.05,2),round(e[3]/ch*1.05,2)]
    v=cv2.resize(cv2.imread(f'{B}/{S(k)}.png'),(FW,FH));Mk=cv2.resize(g.astype('uint8'),(FW,FH),interpolation=cv2.INTER_NEAREST)>0;v[Mk]=(v[Mk]*.6+np.array([0,255,0])*.4);v[~Mk]=(v[~Mk]*.7+np.array([0,0,255])*.3)
    for q,c in ((st,(255,255,0)),(ex,(0,255,255))): cv2.circle(v,(int((q[0]+.5)*cw),int((q[1]+.5)*ch)),12,c,-1)
    cv2.putText(v,str(f),(14,80),0,2.6,(255,255,255),10);cv2.putText(v,str(f),(14,80),0,2.6,(0,0,0),4);cv2.imwrite(f'{B}/../prev/{f}.jpg',v)
  json.dump({'G':G,'PZ':PZ},open(B+'/../grid.json','w'))
