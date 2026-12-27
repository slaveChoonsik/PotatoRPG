"""새 ★4 대머리 7명 그림 (2026-12-27 사용자 시트) — hero9cut.py의 자르기를 그대로 쓰고, 시트 모양이 다른 탐정·다이노만 따로 맞춤.
사용: python3 tools/hero7cut.py [키…]   (원본: /home/claude/h7_키/src — 저장소에 없음)
이펙트: 5명은 궁극기 시트 16장 + 스킬 시트 2줄(서류가방만 보호막 돔)·명중 줄. 탐정·다이노는 줄마다 다른 이펙트라 마법진 4장 뒤에 돋보기/인형 친구들 → 폭발을 겹쳐 12장으로 이음.
기본 공격 그림 assets/fx/b/{키}_{pr|sl|h}.png, 궁극기 아이콘은 설정 그림의 스킬 아이콘 → 아이콘 모음 180~186칸."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import hero9cut as H9
from hero9cut import *
K7=['detect','dino','brief','san','fight','ballet','skate']
H9.SKIN.update({'san','fight'});H9.SOFT.update(K7);H9.WPN.update({'detect','dino','skate','san'})
FR={'detect':.5,'dino':.52,'brief':.5,'san':.5,'fight':.5,'ballet':.5,'skate':.46}
for k in K7: H9.H[k]=(f'h7_{k}','03_sheet','02_acquire','04_fx_skills','05_fx_ult',FR[k])
H9.FX.update(dino=.32,ballet=.36,san=.22)
ERASE={'detect':[(60,335,588,670)],'dino':[(360,662,0,58),(1112,1376,0,58),(392,724,228,280),(1046,1391,228,280),(366,724,412,465),(366,707,600,653),(796,1115,784,838),(60,340,588,672)]}
DROP={'dino':(10,125,25,130)}   # 머리 옆 느낌표처럼 따로 떨어진 표시   # 이름표가 머리에 닿은 시트: 이름표 자리를 먼저 지움
_rd=H9.rd
def rd7(p):
    S=_rd(p)
    for k,L in ERASE.items():
        if f'h7_{k}/src/03_sheet' in p:
            for x0,x1,y0,y1 in L:
                S[y0:y1,x0:x1,3]=0
                if x0<340: continue
                col=ni.binary_dilation(S[y1+8,x0:x1,3]>90,iterations=2)   # 바로 아래 남은 이름표 테두리 (머리가 있는 칸만 남김)
                S[y1:y1+8,x0:x1,3]*=col[None,:]
    for k,(x0,x1,y0,y1) in DROP.items():
        if f'h7_{k}/src/03_sheet' in p:
            l,n=ni.label(S[...,3]>40,E8)
            for i,q in enumerate(ni.find_objects(l)):
                if q[0].start>=y0 and q[0].stop<=y1 and q[1].start>=x0 and q[1].stop<=x1: S[ni.binary_dilation(l==i+1,iterations=4),3]=0
    if any(f'h7_{k}/src/0{n}' in p for k in ('detect','dino','brief') for n in (4,5)):   # 이펙트 둘레의 뿌연 흰 안개 지우기
        w=np.clip((S[...,:3].min(2)/255-.80)/.14,0,1);g=np.clip(1-(S[...,:3].max(2)-S[...,:3].min(2)-14)/22,0,1);S[...,3]*=1-np.maximum(w,g)*(1-np.clip((S[...,3]-150)/80,0,1))
    return S
H9.rd=rd7
# 얼굴 192: 큰 그림에서 머리 자리 [가운데 x, 위 y, 크기] (큰 그림 높이에 대한 비율)
FBOX={'detect':(.288,-.012,.49),'dino':(.292,-.01,.55),'san':(.300,.098,.46),'ballet':(.235,-.01,.475)}
_face=H9.face
def face7(k,B,fr):
    if k not in FBOX: return _face(k,B,fr)
    cx,ty,z=[v*B.shape[0] for v in FBOX[k]];h,w=B.shape[:2]
    if k=='san':   # 머리 뒤 깃발·사슬은 뺌: 머리 타원 + 귀걸이·털깃 아래만
        B=B.copy();Y,X=np.mgrid[:h,:w];hd=((X-.300*h)/(.190*h))**2+((Y-.262*h)/(.156*h))**2<1.0;low=(Y>.315*h)&(X>.09*h)&(X<.52*h);B[...,3]*=(hd|low)
    x0,y0,z=int(cx-z/2),int(ty),int(z);P=np.zeros((z,z,4),'float32');ax,ay=max(0,x0),max(0,y0);bx,by=min(w,x0+z),min(h,y0+z);P[ay-y0:by-y0,ax-x0:bx-x0]=B[ay:by,ax:bx]
    l3,n3=ni.label(P[...,3]>60,E8);c3=ni.sum(l3>0,l3,range(1,n3+1));P[...,3][~ni.binary_dilation(l3==1+int(np.argmax(c3)),iterations=2)]=0
    im(rs(P,1,(192,192))).save(O+f'u/{k}_face.png')
H9.face=face7
HITROW={'brief':3,'san':3,'fight':3,'ballet':3,'skate':3}
W7,U7,D7=352,300,52   # 마법진 칸(원본 px): 옆·위가 안 잘리게 넉넉히 → 268px
def cell7(S,l,C,r,c,ch,cw,base,al=1.,w=W7,up=U7,dn=D7,ctr=False):
    ids=C.get((r,c),[]);m=np.isin(l,ids);m=ni.binary_dilation(m,iterations=5)&(S[...,3]>0);cx=int((c+.5)*cw)
    if ctr and len(ids): xx=np.where(np.isin(l,ids).sum(0)>3)[0];cx=int((xx.min()+xx.max())/2)
    P=S.copy();P[...,3]=np.where(m,P[...,3],0)*al;o=np.zeros((up+dn,w,4),'float32')
    sx=cx-w//2;sy=int(base-up);ax,ay=max(0,sx),max(0,sy);bx,by=min(S.shape[1],sx+w),min(S.shape[0],sy+up+dn);o[ay-sy:by-sy,ax-sx:bx-sx]=P[ay:by,ax:bx];return o
def over(a,b):
    x,y=a[...,3:]/255,b[...,3:]/255;z=y+x*(1-y);return np.dstack([np.where(z>0,(b[...,:3]*y+a[...,:3]*x*(1-y))/np.maximum(z,1e-4),0),z*255])
def fx7(k,T=34):
    d=f'/home/claude/h7_{k}/src/';M={};S,l,C,ch,cw=grid(d+'05_fx_ult.png',t=T);z=268/W7
    if k in HITROW:
        F=[]
        for r in range(4):
            b=rowbase(S,l,C,r,ch);F+=[cell7(S,l,C,r,c,ch,cw,b+8) for c in range(4)]
        M[k]=strip(F,f'fx/circ/{k}.png',z)
        S,l,C,ch,cw=grid(d+'04_fx_skills.png',t=T)
        if k=='brief': b=rowbase(S,l,C,1,ch);M[k+'_dome']=strip([cell(S,l,C,1,c,ch,cw,b+8,300,250,40) for c in range(4)],f'fx/circ/{k}_dome.png',.8)
        r=HITROW[k];b=rowbase(S,l,C,r,ch);n=3 if k in('ballet','skate') else 4
    else:
        g,f,h=(3,2,1) if k=='detect' else (0,1,3)   # 마법진 줄, 가운데 그림 줄, 폭발/빛기둥 줄
        bg,bf,bh=[rowbase(S,l,C,r,ch) for r in (g,f,h)];lift=26 if k=='detect' else 0;X=dict(ctr=True)
        A=[cell7(S,l,C,g,c,ch,cw,bg+8,**X) for c in range(4)];B=[]
        for c in range(4):
            q=cell7(S,l,C,f,c,ch,cw,bf+8,**X)
            if lift: q=np.vstack([q[lift:],np.zeros((lift,)+q.shape[1:],q.dtype)])
            B.append(over(A[3]*np.array([1,1,1,.8]),q))
        E=[over(A[3]*np.array([1,1,1,.6]),cell7(S,l,C,h,c,ch,cw,bh+8,**X)) for c in range(4)]
        M[k]=strip(A+B+E,f'fx/circ/{k}.png',z);r=1 if k=='detect' else 2;b=rowbase(S,l,C,r,ch);n=4
    M[k+'_hit']=strip([cell7(S,l,C,r,c,ch,cw,b+8,w=340,up=280,dn=48,ctr=k in('detect','dino')) for c in range(n)],f'fx/circ/{k}_hit.png',240/340)
    print(k,M)
# 기본 공격: (날아가는 그림 | 베는 그림) = 스킬 시트 [줄, 칸], 맞는 그림 = 그 줄 4장
ATK={'detect':('sl',2,3,1),'dino':('pr',0,2,2),'brief':('pr',2,3,3),'san':('sl',2,3,3),'fight':('pr',1,3,2),'ballet':('sl',2,3,3),'skate':('sl',1,3,3)}
def trim(o):
    ys,xs=np.where(o[...,3]>10);return o[ys.min():ys.max()+1,xs.min():xs.max()+1]
def atk7(k):
    t,r,c,h=ATK[k];S,l,C,ch,cw=grid(f'/home/claude/h7_{k}/src/04_fx_skills.png',t=34)
    q=trim(cell7(S,l,C,r,c,ch,cw,(r+1)*ch,w=400,up=int(ch)+30,dn=40,ctr=True));q=rs(q,140/q.shape[1]);im(q).save(O+f'fx/b/{k}_{t}.png')
    n=3 if k in('ballet','skate') else 4;F=[cell7(S,l,C,h,i,ch,cw,(h+1)*ch,w=400,up=int(ch)+30,dn=40,ctr=k in('detect','dino')) for i in range(n)]
    a=np.max([f[...,3] for f in F],0);ys,xs=np.where(a>10);F=[f[ys.min():ys.max()+1,xs.min():xs.max()+1] for f in F]
    print(f"{k}_{t}:[140,{q.shape[0]}]  {k}_h:",strip(F,f'fx/b/{k}_h.png',200/F[0].shape[1]))
# 궁극기 아이콘: 설정 그림 속 스킬 아이콘(가운데 정사각형) → 아이콘 모음 64px 칸
ICO={'dino':(180,877,840,1000,945),'brief':(181,576,840,686,945),'san':(182,1190,838,1305,946),'fight':(183,1197,838,1315,946),'ballet':(184,1200,838,1316,946),'skate':(185,1199,838,1316,946)}
def icons():
    p=O+'i/atlas_v15.png';A=Image.open(p).convert('RGBA')
    def put(i,q): q=q.convert('RGBA').resize((64,64),Image.LANCZOS);A.paste(q,(i%16*64,i//16*64))
    for k,(i,x0,y0,x1,y1) in ICO.items(): put(i,Image.open(f'/home/claude/h7_{k}/src/01_set.png').convert('RGB').crop((x0,y0,x1,y1)))
    S,l,C,ch,cw=grid('/home/claude/h7_detect/src/05_fx_ult.png',t=34);q=trim(cell7(S,l,C,0,3,ch,cw,ch,w=400,up=int(ch)+30,dn=40,ctr=True));b=Image.new('RGBA',(400,400),(44,26,78,255));f=im(q);z=460/f.width;f=f.resize((460,int(f.height*z)));b.alpha_composite(f.crop((30,max(0,(f.height-400)//2),430,max(0,(f.height-400)//2)+400)),(0,max(0,(400-f.height)//2)));put(186,b)
    A.save(p)
if __name__=='__main__':
    for k in (sys.argv[1:] or K7):
        sheet(k);fx7(k);atk7(k)
    if not sys.argv[1:]: icons()
