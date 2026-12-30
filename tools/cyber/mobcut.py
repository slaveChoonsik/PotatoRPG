"""인천광역시(사이버펑크) 몹 시트 6장 → 몹 12종 (2026-12-30 사용자 그림)
시트마다 몹 2종, 몹 하나 = 3줄(대기 6 · 맞음 3 · 공격 6), 6칸 격자.
출력: assets/cyber/m/키.png (120칸 9장: 0~3 대기·걷기 · 4~7 공격 · 8 맞음, 발 116) + 키_full.png(대기 첫 칸, 키 300)
사용: python3 tools/cyber/mobcut.py 원본폴더(mob1~6.png)"""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
SRC=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'assets/cyber/m/')
KEYS=[('spider','tank'),('slime','hacker'),('cell','hound'),('guard','drone'),('cam','sign'),('box','worker')]
S=120;FOOT=116
def strip_of(F,s):
    out=Image.new('RGBA',(S*len(F),S))
    for i,(p,bx,_) in enumerate(F):
        sc=s;h,w=p.shape[:2]
        sc=min(sc,(S-4)/w*1.0 if w*s>S-4 else sc,(FOOT-2)/h if h*s>FOOT-2 else sc)
        q=Image.fromarray(p).resize((max(1,round(w*sc)),max(1,round(h*sc))),Image.LANCZOS)
        ox=int(round(S/2-bx*sc));ox=max(2,min(S-2-q.width,ox));oy=FOOT-q.height
        out.alpha_composite(q,(i*S+ox,max(0,oy)))
    return out
for si,(k1,k2) in enumerate(KEYS):
    a=np.array(Image.open(f'{SRC}/mob{si+1}.png').convert('RGBA'));a[...,3]=np.where(a[...,3]<20,0,a[...,3]);H,W=a.shape[:2];al=a[...,3]>0
    ch,cw=H/6,W/6;l,n=nd.label(nd.binary_dilation(al,iterations=2)&al|al);ob=nd.find_objects(l);sz=nd.sum(al,l,range(1,n+1))
    cell={}
    for i,sl in enumerate(ob):
        if sl is None or sz[i]<40:continue
        m=l[sl]==i+1;ys,xs=np.where(m);cy=sl[0].start+ys.mean();cx=sl[1].start+xs.mean()
        r=min(5,int(cy/ch));c=min(5,int(cx/cw));cell.setdefault((r,c),[]).append(i+1)
    for mi,key in enumerate((k1,k2)):
        fr={}
        for rr in range(3):
            for c in range(6):
                ids=cell.get((mi*3+rr,c));
                if not ids:continue
                m=np.isin(l,ids);big=max(ids,key=lambda j:sz[j-1]);bm=l==big
                ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
                p=a[y0:y1,x0:x1].copy();p[...,3]=np.where(m[y0:y1,x0:x1],p[...,3],0)
                by,bx_=np.where(bm);foot=by.max()
                # 몸 가운데(몸 덩어리 아래쪽 30% 가로 가운데) · 발은 몸 덩어리 바닥
                low=bx_[by>by.max()-(by.max()-by.min())*.3];bxc=(low.min()+low.max())/2-x0
                p2=p[:foot-y0+1+3] if y1-foot>4 else p   # 몸 밑으로 늘어진 이펙트는 그대로 두고 바닥 기준만 맞춤
                fr[(rr,c)]=(p,bxc,foot-y0)
        idle=[fr[(0,c)] for c in range(6) if (0,c) in fr]
        ih=max(f[2] for f in idle);iw=max(f[0].shape[1] for f in idle);s=min(86/ih,104/iw)
        pick=[(0,0),(0,1),(0,2),(0,3),(2,1),(2,2),(2,3),(2,4),(1,1)]
        F=[]
        for q in pick:
            f=fr.get(q) or fr.get((q[0],0)) or idle[0];p,bx,ft=f
            F.append((p[:ft+3] if p.shape[0]>ft+3 and q[0]!=2 else p,bx,ft))
        strip_of(F,s).save(OUT+key+'.png')
        p,bx,ft=idle[0];q=Image.fromarray(p[:ft+4]);sc=300/q.height;q.resize((round(q.width*sc),300),Image.LANCZOS).save(OUT+key+'_full.png')
        print(key,'칸',sorted(fr.keys()),'s',round(s,3))
