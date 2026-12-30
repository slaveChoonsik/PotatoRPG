"""몽환의 바다 10층 NPC(진주 망토 대머리, 2026-12-30 사용자 시트 1536×1024 투명) → assets/sea/npc/
시트: 왼쪽 큰 그림 · 오른쪽 1줄(앞·옆·옆·뒤·웃으며 합장) · 2줄 앞 걷기 6 · 3줄 뒤 걷기 6 · 아래 얼굴 6.
출력 walk.webp(120칸 17장: 0 앞 · 1 오른쪽 · 2 왼쪽 · 3 뒤 · 4 합장 · 5~10 앞 걷기 · 11~16 뒤 걷기, 발 118) · full.png · f0~5.png(192)
사용: python3 tools/sea/npccut.py 시트.png"""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'assets/sea/npc/');os.makedirs(OUT,exist_ok=True)
a=np.array(Image.open(sys.argv[1]).convert('RGBA'));a[...,3]=np.where(a[...,3]<40,0,a[...,3]);al=a[...,3]>0
def runs(v,mx=2,mn=10):
    out=[];i=0;n=len(v)
    while i<n:
        if v[i]>mx:
            s=i
            while i<n and v[i]>mx:i+=1
            if i-s>mn:out.append((s,i))
        i+=1
    return out
def crop(y0,y1,x0,x1):
    m=al[y0:y1,x0:x1];l,n=nd.label(m);s=nd.sum(m,l,range(1,n+1));keep=np.isin(l,[i+1 for i in range(n) if s[i]>=s.max()*.02])
    ys,xs=np.where(keep);p=a[y0:y1,x0:x1].copy();p[...,3]=np.where(keep,p[...,3],0);return p[ys.min():ys.max()+1,xs.min():xs.max()+1]
F=[];RW=[]
R=runs(al[:740,480:].sum(1))
for ri,(y0,y1) in enumerate(R):
    for x0,x1 in runs(al[y0:y1,480:].sum(0)):F.append(crop(y0,y1,480+x0,480+x1));RW.append(ri)
assert len(F)==17,len(F)
S=120;FOOT=118
RH={r:max(F[i].shape[0] for i in range(17) if RW[i]==r) for r in set(RW)}   # 줄마다 키를 111로(시트의 걷기 줄은 원래 조금 작게 그려짐)
out=Image.new('RGBA',(S*17,S))
for i,p in enumerate(F):
    sc=111/RH[RW[i]];q=Image.fromarray(p);q=q.resize((max(1,round(q.width*sc)),max(1,round(q.height*sc))),Image.LANCZOS)
    out.alpha_composite(q,(i*S+(S-q.width)//2,FOOT-q.height))
out.save(OUT+'walk.webp',lossless=True)
full=crop(0,740,0,470);Image.fromarray(full).save(OUT+'full.png')
for i,(x0,x1) in enumerate(runs(al[740:].sum(0))):
    p=crop(740,1024,x0,x1);q=Image.fromarray(p);h,w=p.shape[:2];z=max(h,w);c=Image.new('RGBA',(z,z));c.alpha_composite(q,((z-w)//2,0));c.resize((192,192),Image.LANCZOS).save(OUT+f'f{i}.png')
print('ok',[p.shape[:2] for p in F[:5]])
