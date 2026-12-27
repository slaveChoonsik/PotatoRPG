"""백룸주인 대머리 도트·얼굴 8개, 노란 문 (2026-12-27 사용자 그림) → assets/sq/sq36
사용: python3 tools/backrooms/cut.py 대머리시트.png 문.png
bald.webp: 160×200 칸 16개 = 0 앞 · 1 오른쪽 · 2 뒤 · 3 왼쪽 · 4~9 앞 걷기 · 10~15 뒤 걷기 (키 172, 발 192)"""
import sys,os
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from hero9cut import *
O2=O+'sq/sq36/'
S=rd(sys.argv[1]);S[...,3]=np.where(S[...,3]<24,0,S[...,3]);l,n=ni.label(S[...,3]>90,E8);C=[]
for i,q in enumerate(ni.find_objects(l)):
    a=(l[q]==i+1).sum()
    if a>2500: C.append((q[0].start,q[0].stop,q[1].start,q[1].stop,i+1))
B=[c for c in C if c[2]>400 and c[1]<720];F=sorted([c for c in C if c[0]>740],key=lambda c:c[2]);B.sort(key=lambda c:c[0])
R=[sorted(B[:5],key=lambda c:c[2]),sorted(B[5:11],key=lambda c:c[2]),sorted(B[11:17],key=lambda c:c[2])];print([len(r) for r in R],len(F))
W=Image.new('RGBA',(160*16,200))
def get(c,dy=2):
    m=ni.binary_dilation(l==c[4],iterations=2)&(S[...,3]>0);y0,y1,x0,x1=max(0,c[0]-2),min(S.shape[0],c[1]+2),max(0,c[2]-2),min(S.shape[1],c[3]+2);P=S[y0:y1,x0:x1].copy();P[...,3]=np.where(m[y0:y1,x0:x1],P[...,3],0);return P
for i,(c,r) in enumerate([(c,R[0]) for c in R[0][:4]]+[(c,R[1]) for c in R[1]]+[(c,R[2]) for c in R[2]]):
    h=np.median([k[1]-k[0] for k in r]);p=im(rs(get(c),172/h));W.paste(p,(i*160+80-p.width//2,192-p.height+1))
W.save(O2+'bald.webp',lossless=True)
for i,c in enumerate(F):
    y1=min(k[1] for k in F)-1;P=S[c[0]-4:y1,c[2]-3:c[3]+3].copy();P[...,3]=np.where(ni.binary_dilation(l==c[4],iterations=2)[c[0]-4:y1,c[2]-3:c[3]+3],P[...,3],0);z=max(P.shape[:2]);q=np.zeros((z,z,4),'float32');o=(z-P.shape[1])//2;q[z-P.shape[0]:,o:o+P.shape[1]]=P;im(rs(q,1,(192,192))).save(O2+f'f{i}.png')
D=rd(sys.argv[2]);D[...,3]=np.where(D[...,3]<60,0,D[...,3]);l2,n2=ni.label(D[...,3]>90);k=1+int(np.argmax(ni.sum(l2>0,l2,range(1,n2+1))));m=ni.binary_dilation(l2==k,iterations=2)&(D[...,3]>0);ys,xs=np.where(m);D[...,3]=np.where(m,D[...,3],0);D=D[ys.min():ys.max()+1,xs.min():xs.max()+1];im(rs(D,360/D.shape[0])).save(O2+'door.webp',quality=92);print('문',D.shape)
