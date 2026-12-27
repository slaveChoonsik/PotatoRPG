"""꿈결 정원 걷는 칸 (2026-12-27 사용자 초록 그림) → grid.json, 미리보기 prev/N.jpg
사용: python3 tools/dream/grid.py [원본폴더(m1..m4, m1g..m4g .png)]. 맵 1672×941 = 53×30칸. 원판 자리는 그림을 보고 직접 적음."""
import sys,json,os
import numpy as np, cv2
from scipy import ndimage as ni
B=sys.argv[1] if len(sys.argv)>1 else '/home/claude/dream/src';W,H=53,30;FW,FH=1672,941
# 원판: [시작 cx,cy,가로반,세로반], [출구 …] (그림 픽셀)
P={1:((836,869,64,38),(836,100,64,34)),2:((180,838,58,30),(1538,152,58,30)),3:((805,882,64,32),(1470,128,64,30)),4:((836,861,72,42),(836,168,62,28))}
G={};PZ={};os.makedirs(B+'/../prev',exist_ok=True)
for k,(s,e) in P.items():
    m=cv2.resize(cv2.imread(f'{B}/m{k}g.png'),(FW,FH)).astype(int);gm=((m[...,1]>m[...,2]+50)&(m[...,1]>m[...,0]+20)&(m[...,1]>120)).astype('float32')
    gm=ni.binary_closing(gm>0,iterations=4).astype('float32')
    for c in (s,e): cv2.ellipse(gm,(c[0],c[1]),(c[2],c[3]),0,0,360,1.0,-1)
    g=cv2.resize(gm,(W,H),interpolation=cv2.INTER_AREA)>.5;cw,ch=FW/W,FH/H;st=(int(s[0]//cw),int(s[1]//ch));ex=(int(e[0]//cw),int(e[1]//ch));g[st[1],st[0]]=g[ex[1],ex[0]]=True
    l,n=ni.label(g);main=l[st[1],st[0]];drop=int((g&(l!=main)).sum());g=l==main;print(k,'칸',int(g.sum()),'버림',drop,'시작',st,'출구',ex,'이어짐',bool(g[ex[1],ex[0]]))
    G[k]={'W':W,'H':H,'g':[''.join('1' if v else '0' for v in r) for r in g],'st':list(st),'ex':list(ex)};PZ[k]=[round(e[0]/cw,2),round(e[1]/ch,2),round(e[2]/cw*1.05,2),round(e[3]/ch*1.05,2)]
    v=cv2.resize(cv2.imread(f'{B}/m{k}.png'),(FW,FH));M=cv2.resize(g.astype('uint8'),(FW,FH),interpolation=cv2.INTER_NEAREST)>0;v[M]=(v[M]*.6+np.array([0,255,0])*.4);v[~M]=(v[~M]*.7+np.array([0,0,255])*.3)
    cv2.imwrite(f'{B}/../prev/{k}.jpg',v)
json.dump({'G':G,'PZ':PZ},open(B+'/../grid.json','w'))
