"""백룸 맵 5장 걷는 칸·포탈·주인 자리 (2026-12-27 사용자 초록 그림) → src/js/26x-br-data.js, 미리보기 /home/claude/d50/bprev
사용: python3 tools/backrooms/grid.py [원본폴더(b1..b5.png, b1g..b5g.png)]"""
import sys,json,os
import numpy as np,cv2
from scipy import ndimage as ni
B=sys.argv[1] if len(sys.argv)>1 else '/home/claude/d50/src';FW,FH=1672,941;W,H=128,72;O=[];os.makedirs(B+'/../bprev',exist_ok=True)
P={1:[(847,186),(333,301),(1287,357),(365,808),(1176,815)],2:[(395,290),(1312,271),(219,555),(935,585),(1388,722),(921,763)],3:[(487,168),(1535,220),(918,465),(365,741),(1512,818)],4:[(667,146),(1576,290),(278,870),(1250,843)],5:[(233,172),(1445,187),(836,425),(188,779),(1452,791)]}
NM=['불 꺼진 학교','해 지지 않는 거리','물 없는 소리의 수영장','방송이 끝난 세트장','끝나지 않는 빨래방']
# 그림에서는 지나갈 수 있는 문·기둥 사이인데 초록이 끊긴 곳 (그림 픽셀 선분)
LINK={1:[((570,812),(660,812))],4:[((532,295),(546,355)),((516,555),(516,612)),((1160,680),(1160,740)),((1505,392),(1505,480)),((425,640),(470,640))]}
for k in range(1,6):
    m=cv2.resize(cv2.imread(f'{B}/b{k}g.png'),(FW,FH)).astype(int);gm=(m[...,1]>m[...,2]+40)&(m[...,1]>m[...,0]+20)&(m[...,1]>90);gm=ni.binary_closing(gm,iterations=3).astype('float32')
    for x,y in P[k]: cv2.ellipse(gm,(x,y),(30,18),0,0,360,1.0,-1)
    for u,v in LINK.get(k,[]): cv2.line(gm,u,v,1.0,34)
    a=cv2.resize(gm,(W,H),interpolation=cv2.INTER_AREA);g=a>.55;c=lambda x,y:(int(x/FW*W),int(y/FH*H));l,n=ni.label(g);ids={l[c(x,y)[1],c(x,y)[0]] for x,y in P[k]};keep=np.isin(l,list(ids-{0}))
    print(k,NM[k-1],'칸',int(keep.sum()),'버림',int((g&~keep).sum()),'포탈 묶음',[int(l[c(x,y)[1],c(x,y)[0]]) for x,y in P[k]])
    # 주인 자리: 포탈에서 멀고 둘레가 트인 칸 3곳
    D=np.full((H,W),1e9);Q=[c(x,y) for x,y in P[k]];Y,X=np.mgrid[:H,:W]
    for x,y in Q: D=np.minimum(D,np.hypot(X-x,(Y-y)))
    open_=ni.uniform_filter(keep.astype(float),7);S=[];sc=np.where(keep&(open_>.8),D,-1)
    for _ in range(4):
        y,x=np.unravel_index(np.argmax(sc),sc.shape)
        if sc[y,x]<0: break
        S.append((round((x+.5)/W,3),round((y+.7)/H,3)));sc=np.where(np.hypot(X-x,Y-y)<18,-1,sc)
    lk=ni.label(keep)[0];rg=lambda x,y:int(lk[min(H-1,int(y*H)),int(x*W)])
    O.append(dict(n=NM[k-1],p=[[round(x/FW,4),round(y/FH,4),rg(x/FW,y/FH)] for x,y in P[k]],o=[[x,y,rg(x,y-.004)] for x,y in S],m='|'.join(''.join('1' if v else '0' for v in r) for r in keep)))
    v=cv2.resize(cv2.imread(f'{B}/b{k}.png'),(FW,FH));M=cv2.resize(keep.astype('u1'),(FW,FH),interpolation=cv2.INTER_NEAREST)>0;v[M]=(v[M]*.6+np.array([0,255,0])*.4)
    for x,y in S: cv2.circle(v,(int(x*FW),int(y*FH)),16,(0,0,255),-1)
    cv2.imwrite(f'{B}/../bprev/{k}.jpg',cv2.resize(v,(836,470)))
R=lambda s:'.'.join(f"{int(r,2):x}" for r in s.split('|'))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../src/js/26x-br-data.js'),'w').write('/* 자동 생성: python3 tools/backrooms/grid.py — 백룸 5곳 {이름, 포탈 자리, 주인 자리, 줄마다 걷는 칸(16진수, 128칸)} */\nconst BRMAPS='+json.dumps([dict(q,m=R(q['m'])) for q in O],ensure_ascii=False,separators=(',',':'))+';\n')
