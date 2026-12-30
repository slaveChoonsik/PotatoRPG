"""롯데월드·건대부고 등 새 용병 9명 그림 (2026-12-27 사용자 시트) → assets/u, assets/acq, assets/fx/circ
사용: python3 tools/hero9cut.py   (원본 폴더는 저장소에 없음: /home/claude/hero*/src)
시트는 모두 같은 틀(왼쪽 큰 그림 · 1줄 대기 5+앞/뒤 · 2줄 걷기 6+뒤 걷기 6 · 3줄 공격 6 · 이펙트·아이콘 줄)이라 자동으로 딴다.
- 도트 120칸 23장: 대기 0~4 · 걷기 5~10 · 뒤 걷기 11~16 · 공격 17~22 (27d-hero6 과 같은 배치)
- 큰 그림 → 키_full.png(키 520) · 얼굴 192 (머리 전체, 떨어진 조각은 버림)
- 이펙트: 궁극기 시트(4×4 = 16장)는 마법진 줄, 스킬 시트 2·3줄은 보호막 돔(4장)·명중(4장)"""
import os
from PIL import Image
import numpy as np
from scipy import ndimage as ni
O=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets/')
E8=np.ones((3,3))
H={ # 키: (폴더, 시트, 획득, 스킬 이펙트, 궁극기 이펙트, 얼굴 비율(머리 높이/전체))
 'ai':('hero5new','02_sheet','03_acquire','04_fx_small','05_fx_ult',.30),
 'parade':('hero4parade','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),
 'balloon':('hero3balloon','04_sheet','02_acquire','03_fx',None,.66),
 'lotteb':('hero3lotte','03_sheet','02_acquire','04_fx',None,.50),
 'uniform':('hero4uniform','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),
 'gym':('hero4gym','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.46),
 'angel4':('hero4angel','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),
 'rapper':('hero4rapper','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.46),
 'hanbok':('hero4hanbok','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),
 'sherlock':('h3_sherlock','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'trot':('h3_trot','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'gamer':('h3_gamer','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'chefb':('h3_chefb','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'archb':('h3_archb','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'moonmg':('h3_moonmg','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'cupid':('h3_cupid','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'tuxgun':('h3_tuxgun','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-28 ★3
 'a20':('hero4a20','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-28 A20 대머리
 'pierrot':('hero4pierrot','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-28 마술 삐에로 대머리 한건실
 'shark':('hero4shark','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-28 샤크 대머리
 'reflect':('hero4ref','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-28 리플렉트 대머리
 'wbride':('hero4bride','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-28 신부 대머리
 'banana':('hero4ban','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-27 바나나 대머리
 'ramen':('hero4ram','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-27 라면 대머리
 'windsw':('hero4wind','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50),   # 2026-12-27 바람검사 대머리(공격 줄이 큰 그림 아래까지 옴)
 'sonnet':('h5_sonnet','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.40),   # 2026-12-29 ★5 소넷
 'bfairy':('h3_bfairy','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-29 ★3 나비 요정 대머리
 'scholarb':('h3_scholarb','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-29 ★3 학자 대머리(금테 안경)
 'duke':('h3_duke','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-29 ★3 북부대공 대머리
 'techw':('h3_techw','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-29 ★3 테크웨어 대머리
 'bubblem':('h3_bubble','03_sheet','02_acquire','04_fx',None,.50),   # 2026-12-30 ★3 거품 마법사 대머리
 'cyber':('h4_cyber','sheet','acq','fx1','fx2',.50),   # 2026-12-30 ★4 사이버 탱커 대머리(서브퀘 #55 동료)
 'icemage':('hero4ice','03_sheet','02_acquire','04_fx_skills','05_fx_ult',.50)}   # 2026-12-27 얼음마법사 대머리(1줄 대기 4+앞/뒤라 6칸)
SKIN={'bubblem','bfairy','scholarb','duke','techw','a20','pierrot','banana','ramen','reflect','wbride','shark','sherlock','trot','gamer','chefb','archb','moonmg','cupid','tuxgun'}   # hero7cut 에서 씀
SOFT=set();WPN=set()
rd=lambda p:np.array(Image.open(p).convert('RGBA')).astype('float32')
im=lambda p:Image.fromarray(np.clip(p,0,255).round().astype('uint8'))
def rs(p,s,z=None):   # 곱한 알파로 줄여 가장자리에 흰빛이 안 생기게
    a=p[...,3:]/255;q=np.dstack([p[...,:3]*a,a*255]);h,w=q.shape[:2];z=z or (max(1,round(w*s)),max(1,round(h*s)))
    c=[np.array(Image.fromarray(q[...,i].copy()).resize(z,Image.LANCZOS)) for i in range(4)];al=np.clip(c[3],0,255);al[al<8]=0
    return np.dstack([np.clip(np.where(al>0,c[i]/np.maximum(al/255,1e-3),0),0,255) for i in range(3)]+[al])
def labels(S):
    """이름표(진보라 띠 + 금색 글자) 지우고 덩어리 나누기"""
    A=S[...,3]>90;l,n=ni.label(ni.binary_dilation(A,E8,iterations=2)&A|A,E8);o=ni.find_objects(l)
    keep=[]
    for i,q in enumerate(o):
        h=q[0].stop-q[0].start;w=q[1].stop-q[1].start;z=l[q]==i+1;px=S[q][z];dark=((px[:,:3].max(1)<90)).mean()
        if h<60 and w>2.2*h and dark>.35: l[q][z]=0;continue   # 이름표 띠
        keep.append(i+1)
    return l,o
BARCLR={'bubblem','cyber','sonnet','bfairy','scholarb','duke','techw','a20','pierrot','icemage','windsw','banana','ramen','reflect','wbride','shark','sherlock','trot','gamer','chefb','archb','moonmg','cupid','tuxgun'}
def barclr(S):
    """보라 이름표 띠(진보라 바탕+금테+흰 글자)를 통째로 지움 — 띠가 바로 옆 도트에 붙어 한 덩어리가 되는 시트.
    띠 안쪽(진보라)을 찾고, 그것과 이어진 불투명 덩어리(테두리·글자 포함)가 가로로 긴 상자 모양이면 전부 지움"""
    R,G,B,A=S[...,0],S[...,1],S[...,2],S[...,3];dk=(A>200)&(R<135)&(G<95)&(B<160)&(R-G>20)&(B>G)
    l,n=ni.label(ni.binary_closing(dk,iterations=3),E8);al,_=ni.label(A>30,E8);kill=set()
    for i,q in enumerate(ni.find_objects(l)):
        h=q[0].stop-q[0].start;w=q[1].stop-q[1].start
        if 14<=h<=70 and w>=200 and w>=2.5*h and (l[q]==i+1).mean()>.55:
            ids,cnt=np.unique(al[q][l[q]==i+1],return_counts=True)
            for j in ids[ids>0]:
                yy,xx=np.where(al==j)
                if (xx.max()-xx.min())>=2.2*(yy.max()-yy.min()) and yy.max()-yy.min()<45: kill.add(int(j))
            S[max(0,q[0].start-9):q[0].stop+9,max(0,q[1].start-12):q[1].stop+12,3]=0
            for y0_,y1_ in ((max(0,q[0].start-22),max(0,q[0].start-9)),(q[0].stop+9,q[0].stop+22)):   # 띠 위·아래에 남은 얇은 금테 줄(세로 6칸 미만)
                Z=S[y0_:y1_,max(0,q[1].start-12):q[1].stop+12,3];m=Z>30
                if m.any():
                    kp=ni.binary_dilation(ni.binary_opening(m,structure=np.ones((7,1))),iterations=1);rm=m&~kp
                    for r_ in range(rm.shape[0]):
                        if rm[r_].sum()>=.4*w: Z[r_][rm[r_]]=0   # 띠 너비 대부분을 가로지르는 줄만
    if kill: S[...,3][np.isin(al,list(kill))]=0
WIPE={'a20':[(388,406,676,453)]}
def sheet(k):
    d,sh,acq,fx,ult,fr=H[k];S=rd(f'/home/claude/{d}/src/{sh}.png');S[...,3]=np.where(S[...,3]<20,0,S[...,3])
    for (a,b,c,e) in WIPE.get(k,()): S[b:e,a:c,3]=0   # 시트 이름표처럼 도트에 닿은 조각을 자리로 지움
    if k in BARCLR: barclr(S)
    l,o=labels(S);W=S.shape[1]
    comp=[]
    for i,q in enumerate(o):
        if q is None: continue
        z=l[q]==i+1;a=z.sum()
        if a<30: continue
        comp.append(dict(i=i+1,y0=q[0].start,y1=q[0].stop,x0=q[1].start,x1=q[1].stop,a=a))
    big=max([c for c in comp if c['x0']<W*.2],key=lambda c:c['a'])
    sp=[c for c in comp if c is not big and (c['x1']>=big['x1']+20 or c['y0']>=big['y1']+10) and 70<=c['y1']-c['y0']<=260 and c['a']>2500]
    sp.sort(key=lambda c:(c['y0']+c['y1'])/2)
    rows=[];
    for c in sp:
        cy=(c['y0']+c['y1'])/2
        if rows and c['y0']<np.mean([q['y1'] for q in rows[-1]])-.35*(c['y1']-c['y0']): rows[-1].append(c)
        else: rows.append([c])
        c['cy']=cy
    rows=[sorted(r,key=lambda c:c['x0']) for r in rows if len(r)>=3][:4]
    R1=rows[1];mw=min(c['x1']-c['x0'] for c in R1)
    if len(R1)<12 and all(c['x1']-c['x0']<1.6*mw for c in R1) and len(rows)>=4:   # 뒤 걷기가 따로 한 줄인 시트
        rows=[rows[0],R1[:6]+rows[2][:6],rows[3]];print('  뒤 걷기 따로',k)
    for ri,need in ((0,7),(1,12)):   # 머리카락이 붙어 한 덩어리가 된 칸들: 세로 합이 가장 얇은 곳에서 나눔
        R=rows[ri]
        if len(R)>=need: continue
        medw=min(c['x1']-c['x0'] for c in R);out=[]
        for c in R:
            w=c['x1']-c['x0'];kk=int(round(w/medw))
            if k in BARCLR and kk>=2: xs=[q['x0'] for q in R];pt=min([b-a for a,b in zip(xs,xs[1:])]+[10**6]);kk=max(1,int(round((w+max(0,pt-medw))/pt))) if pt<10**6 else kk
            if kk<2: out.append(c);continue
            if kk<2: out.append(c);continue
            col=(l[c['y0']:c['y1'],c['x0']:c['x1']]==c['i']).sum(0);cut=[0]
            for j in range(1,kk):
                g=int(j*w/kk);a0=max(1,g-int(medw*.3));a1=min(w-1,g+int(medw*.3));cut.append(a0+int(np.argmin(col[a0:a1])))
            cut.append(w)
            for a_,b_ in zip(cut,cut[1:]): out.append(dict(c,x0=c['x0']+a_,x1=c['x0']+b_))
            print('  나눔',k,ri,kk)
        rows[ri]=out
    if len(rows[2])>6 and k in SKIN:   # 휘두른 자국이 따로 떨어진 시트: 살색이 있는 덩어리(사람)만
        def skin(c): q=S[c['y0']:c['y1'],c['x0']:c['x1']][l[c['y0']:c['y1'],c['x0']:c['x1']]==c['i']];return ((q[:,0]>225)&(q[:,1]>170)&(q[:,1]<225)&(q[:,2]>150)&(q[:,2]<215)).mean()
        md=np.median([c['a'] for c in rows[2]]);rows[2]=[c for c in rows[2] if c['a']>=.55*md and skin(c)>.04]
    n=[len(r) for r in rows];print(k,'줄',n,[(int(min(q['y0'] for q in r)),int(max(q['y1'] for q in r))) for r in rows])
    assert n[0]>=6 and n[1]>=12 and n[2]>=6,(k,n)
    st=rows[0][:5] if n[0]>=7 else rows[0][:4]+rows[0][:1]   # 대기 4장인 시트
    order=st+rows[1][:12]+rows[2][:6]
    T=108;hs=lambda L:[c['y1']-c['y0'] for c in L]
    RS=[T/np.median(hs(rows[0][:5]))]*5+[T/np.median(hs(rows[1][:6]))]*6+[T/np.median(hs(rows[1][6:12]))]*6+[T/np.percentile(hs(rows[2][:6]),25)]*6   # 줄마다 서 있는 키를 맞춤
    F=[]
    for j,c in enumerate(order):
        y0,y1,x0,x1=c['y0'],c['y1'],c['x0'],c['x1'];m=np.zeros(l.shape,bool);m[y0:y1,x0:x1]=l[y0:y1,x0:x1]==c['i']
        s0=RS[j]
        if j>=17:   # 공격 칸: 바로 붙은 작은 반짝이·음표도 같이 (몸 둘레 25px 안)
            zone=ni.binary_dilation(m,iterations=25)
            for c2 in comp:
                if c2 is c or c2 in sp: continue
                if c2['a']<c['a']*.4 and x0-60<=(c2['x0']+c2['x1'])/2<=x1+60 and c2['y0']>=y0-40 and c2['y1']<=y1+30 and zone[c2['y0']:c2['y1'],c2['x0']:c2['x1']].any(): m[c2['y0']:c2['y1'],c2['x0']:c2['x1']]|=l[c2['y0']:c2['y1'],c2['x0']:c2['x1']]==c2['i']
        if j<17 and k in BARCLR:   # 다리·그림자가 몸과 떨어져 따로 잡힌 칸: 바로 밑·옆 조각을 붙임
            zone=ni.binary_dilation(m,iterations=8)
            for c2 in comp:
                if c2 is c or c2 in sp or c2 is big: continue
                if x0-10<=(c2['x0']+c2['x1'])/2<=x1+10 and c2['y0']>=y0-10 and c2['y1']<=y1+70 and c2['a']<c['a']*.6 and zone[c2['y0']:c2['y1'],c2['x0']:c2['x1']].any():
                    m[c2['y0']:c2['y1'],c2['x0']:c2['x1']]|=l[c2['y0']:c2['y1'],c2['x0']:c2['x1']]==c2['i']
            yb=np.where(m.any(1))[0].max()+1
            if yb>c['y1']: c=dict(c,y1=yb);LB=m
        m=ni.binary_dilation(m,iterations=2)&(S[...,3]>0)
        yy,xx=np.where(m);Y0,Y1,X0,X1=yy.min(),yy.max()+1,xx.min(),xx.max()+1
        P=S[Y0:Y1,X0:X1].copy();P[...,3]=np.where(m[Y0:Y1,X0:X1],P[...,3],0)
        cx=(X0+X1)/2;_b=c['y1'];_f=np.where((l[_b-max(3,int((c['y1']-c['y0'])*.12)):_b,x0:x1]==c['i'])|(m[_b-max(3,int((c['y1']-c['y0'])*.12)):_b,x0:x1]))[1]+x0;cx=(_f.min()+_f.max()+1)/2;s=min(s0,117/(X1-X0),116/(Y1-Y0));soft=k in SOFT and j>=17 and s<s0*.9
        if soft: s=max(s,s0*.74,min(s0*.88,(117-40)/(X1-cx))) if k in WPN else max(s,s0*.88)
        # 발 가운데 (몸 덩어리 아래 12%)
        by=c['y1'];ft=np.where((l[by-max(3,int((c['y1']-c['y0'])*.12)):by,x0:x1]==c['i'])|(m[by-max(3,int((c['y1']-c['y0'])*.12)):by,x0:x1]))[1]+x0;cx=(ft.min()+ft.max()+1)/2
        r=rs(P,s);ys,xs=np.where(r[...,3]>0);ox=round(60-(cx-X0)*s);ox=max(1-xs.min(),min(118-xs.max(),ox));oy=117-round((c['y1']-Y0)*s)
        oy=max(1-ys.min(),min(118-ys.max(),oy))
        if soft:   # 무기 쪽(오른쪽)은 다 보이게 몸을 옆으로 옮기고, 왼쪽·위로 넘치는 이펙트만 흐리게
            ox=round(60-(cx-X0)*s);ox=max(ox-20,min(ox,117-xs.max())) if k in WPN else ox;oy=117-round((c['y1']-Y0)*s)
        cv=Image.new('RGBA',(120,120));cv.paste(im(r),(int(ox),int(oy)))
        if soft:
            q=np.array(cv).astype('float32')
            if ox+xs.max()>119: q[...,3]*=np.clip((119-np.arange(120))/12,0,1)[None,:]
            if ox+xs.min()<0: q[...,3]*=np.clip(np.arange(120)/12,0,1)[None,:]
            if oy+ys.min()<0: q[...,3]*=np.clip(np.arange(120)/12,0,1)[:,None]
            cv=im(q)
        F.append(cv)
    Wd=Image.new('RGBA',(120*len(F),120))
    for i,f in enumerate(F): Wd.paste(f,(i*120,0))
    Wd.save(O+f'u/{k}_w.png');F[0].save(O+f'u/{k}.png')
    # 큰 그림: 가장 큰 덩어리 + 붙은 조각(같은 영역 안)
    m=np.zeros(l.shape,bool);bx=(big['y0'],big['y1'],big['x0'],big['x1'])
    for c2 in comp:
        if c2['x0']>=bx[2]-5 and c2['x1']<=bx[3]+5 and c2['y0']>=bx[0]-5 and c2['y1']<=bx[1]+5: m[c2['y0']:c2['y1'],c2['x0']:c2['x1']]|=l[c2['y0']:c2['y1'],c2['x0']:c2['x1']]==c2['i']
    m[l==big['i']]=1;m=ni.binary_dilation(m,iterations=2)&(S[...,3]>0)
    yy,xx=np.where(m);B=S[yy.min():yy.max()+1,xx.min():xx.max()+1].copy();B[...,3]=np.where(m[yy.min():yy.max()+1,xx.min():xx.max()+1],B[...,3],0)
    if k in BARCLR:   # 큰 그림 둘레의 떨어진 작은 조각(! 표시·반짝이)은 버림
        l4,n4=ni.label(B[...,3]>0,E8);c4=ni.sum(l4>0,l4,range(1,n4+1));mx=c4.max()
        B[...,3][np.isin(l4,[j+1 for j in range(n4) if c4[j]<mx*.03])]=0
        l4,n4=ni.label(B[...,3]>40,E8);H4=B.shape[0]   # 발 밑에 따로 있는 별 배지 같은 덩어리
        for j in range(1,n4+1):
            ys_=np.where((l4==j).any(1))[0]
            if ys_.min()>H4*.8: B[...,3][ni.binary_dilation(l4==j,iterations=3)]=0
        if k=='cupid': B=B[:int(H4*.872)].copy()   # 그림자에 붙은 별 배지(시트 y 565부터)
        if k=='cyber':   # 발밑·오른쪽에 붙은 별 배지의 금테 조각(금색)만 지움
            R_,G_,B_=B[...,0],B[...,1],B[...,2];gd=(R_>150)&(G_>100)&(B_<90)&(R_-B_>90);yy0=np.arange(H4)[:,None]>H4*.82
            l6,n6=ni.label(ni.binary_dilation(gd,iterations=2)&(B[...,3]>0),E8)
            for j in range(1,n6+1):
                z6=l6==j
                if (gd&z6).sum()>.25*z6.sum() and (z6&yy0).any() or (gd&z6).sum()>.5*z6.sum() or (z6.sum()<600 and (gd&z6).sum()>.2*z6.sum()): B[...,3][ni.binary_dilation(z6,iterations=1)]=0
        yy,xx=np.where(B[...,3]>0);B=B[yy.min():yy.max()+1,xx.min():xx.max()+1]
    im(rs(B,520/B.shape[0])).save(O+f'u/{k}_full.png')
    face(k,B,fr)
    Image.open(f'/home/claude/{d}/src/{acq}.png').convert('RGB').resize((1280,720),Image.LANCZOS).save(O+f'acq/{k}.jpg',quality=88)
    return len(F)
FACEBOX={'bubblem':(.08,-.02,.72),'cyber':(.12,-.01,.62),'a20':(.04,.13,.8),'pierrot':(-.03,-.02,.74),'sherlock':(.2,.06,.72),'trot':(.2,.03,.62),'gamer':(.1,.02,.72),'chefb':(.1,.02,.7),'archb':(.08,.05,.66),'moonmg':(.18,.03,.6),'cupid':(.18,.06,.64),'tuxgun':(.02,.03,.76),'banana':(.14,.0,.82),'shark':(.02,.02,.9),'reflect':(.0,.0,.96),'wbride':(.14,.02,.74)}
FACECUT={'pierrot':.7,'a20':(.78,.16,.1)}
FX={'ai':.55,'parade':.5}   # 머리 둘레 여유(머리카락이 긴 용병은 넓게)
def face(k,B,fr):
    """얼굴 192: 위쪽에서 살색 덩어리(얼굴)를 찾아 머리 전체(모자·후광 포함)가 들어가는 정사각형"""
    if k in FACEBOX:   # 모자·후드로 얼굴 살색이 갈라지는 용병: 큰 그림에서 직접 정한 자리(가로 비율 x, 세로 비율 y, 크기 = 가로 비율)
        fx_,fy_,fz_=FACEBOX[k];z=int(B.shape[1]*fz_);sx=int(B.shape[1]*fx_);sy=int(B.shape[0]*fy_)
        P=np.zeros((z,z,4),'float32');ax,ay=max(0,sx),max(0,sy);bx,by=min(B.shape[1],sx+z),min(B.shape[0],sy+z);P[ay-sy:by-sy,ax-sx:bx-sx]=B[ay:by,ax:bx]
        if k in FACECUT:   # 머리 옆에 든 카드 등: 턱 위 줄에서는 민머리(살색 둘레)만 남김
            R,G,Bb,A=P[...,0],P[...,1],P[...,2],P[...,3];sk=(A>200)&(R>215)&(G>165)&(Bb>130)&(R-Bb>25)&(R-G<70)
            l2,n2=ni.label(ni.binary_opening(sk,iterations=2),E8);c2=ni.sum(l2>0,l2,range(1,n2+1));hd=l2==1+int(np.argmax(c2))
            if isinstance(FACECUT[k],tuple):   # 안경 등으로 갈라진 얼굴 조각도 합침(턱 위 덩어리만)
                cm=ni.center_of_mass(l2>0,l2,range(1,n2+1))
                for j in range(n2):
                    if c2[j]>=c2.max()*.06 and cm[j][0]<z*.62: hd|=l2==j+1
            from skimage.morphology import convex_hull_image;hd=convex_hull_image(hd)
            fc=FACECUT[k];fc=fc if isinstance(fc,tuple) else (fc,0);cy=int(z*fc[0]);m=ni.binary_dilation(hd,iterations=max(3,z//45))
            if fc[1]:   # 왼쪽(헤드폰 등)은 넓게 남김
                xs0=np.where(hd.any(0))[0];cx0=(xs0.min()+xs0.max())//2;wide=ni.binary_dilation(hd,iterations=int(z*fc[1]));wide[:,cx0:]=0;m|=wide
            xs=np.where(hd.any(0))[0]
            if len(fc)>2:   # 턱 아래는 목·옷깃만 조금(fc[2] = 남길 높이, 가운데 폭)
                ys0=np.where(hd.any(1))[0];c0=ys0.max();w0=xs.max()-xs.min();m[c0:c0+int(z*fc[2]),xs.min()+int(w0*.2):xs.max()-int(w0*.2)]=1
            else: m[cy:,xs.min():xs.max()+1]=1
            P[...,3][~m]=0
        im(rs(P,1,(192,192))).save(O+f'u/{k}_face.png');return
    h=int(B.shape[0]*min(.7,fr+.15));q=B[:h];R,G,Bb,A=q[...,0],q[...,1],q[...,2],q[...,3]
    sk=(A>200)&(R>215)&(G>165)&(Bb>130)&(R-Bb>25)&(R-G<70);l2,n2=ni.label(ni.binary_opening(sk,iterations=2),E8);cs=ni.sum(l2>0,l2,range(1,n2+1))
    mi=1+int(np.argmax(cs));yy,xx=np.where(l2==mi);y0,y1,x0,x1=yy.min(),yy.max(),xx.min(),xx.max();w=x1-x0
    for j in range(1,n2+1):   # 눈·입 선으로 갈라진 얼굴 조각도 합침
        if j==mi or cs[j-1]<cs[mi-1]*.08: continue
        y_,x_=np.where(l2==j)
        if y_.min()<y1 and y_.max()>y0 and x_.min()<x1+w*.6 and x_.max()>x0-w*.6 and y_.max()<y1+(y1-y0)*.3: y0,y1,x0,x1=min(y0,y_.min()),max(y1,y_.max()),min(x0,x_.min()),max(x1,x_.max())
    w=x1-x0;m=FX.get(k,.18)
    X0,X1=int(x0-w*m),int(x1+w*m);cols=(A[:,max(0,X0):X1]>60).any(1);top=int(np.argmax(cols))   # 모자·후광 꼭대기
    Y1=int(y1+(y1-y0)*.12);z=max(X1-X0,Y1-top);cx=(X0+X1)/2;sx=int(cx-z/2);sy=Y1-z
    P=np.zeros((z,z,4),'float32');ax,ay=max(0,sx),max(0,sy);bx,by=min(B.shape[1],sx+z),min(B.shape[0],sy+z);P[ay-sy:by-sy,ax-sx:bx-sx]=B[ay:by,ax:bx]
    l3,n3=ni.label(P[...,3]>60,E8);c3=ni.sum(l3>0,l3,range(1,n3+1));P[...,3][~ni.binary_dilation(l3==1+int(np.argmax(c3)),iterations=2)]=0
    if k in BARCLR:   # 민머리 옆에 걸친 무기 끝(지팡이 머리 등)은 지움: 머리(살색 덩어리 둘레)와 턱 아래 옷깃만 남김
        sk2=np.zeros(P.shape[:2],bool);oy,ox=sy,sx;yy,xx=np.where(l2==mi)
        for j in range(1,n2+1):
            if cs[j-1]>=cs[mi-1]*.08:
                y_,x_=np.where(l2==j);ok=(y_-oy>=0)&(y_-oy<z)&(x_-ox>=0)&(x_-ox<z);sk2[y_[ok]-oy,x_[ok]-ox]=1
        h0=ni.binary_fill_holes(ni.binary_closing(sk2,iterations=6));hm=ni.binary_dilation(h0,iterations=5)|(ni.binary_dilation(h0,iterations=14)&(P[...,:3].max(-1)<70))
        cy0=int(y1-oy-(y1-y0)*.05);col=np.zeros_like(hm);col[cy0:,max(0,int(x0-ox+w*.02)):int(x1-ox-w*.02)]=1
        P[...,3][~(hm|col)]=0
        l5,n5=ni.label(P[...,3]>20,E8)
        if n5>1: c5=ni.sum(l5>0,l5,range(1,n5+1));P[...,3][~ni.binary_dilation(l5==1+int(np.argmax(c5)),iterations=1)]=0
        P[...,3][~ni.binary_dilation(ni.binary_opening(P[...,3]>20,iterations=3),iterations=3)]=0
    im(rs(P,1,(192,192))).save(O+f'u/{k}_face.png')
def grid(p,rows=4,cols=4,t=26):
    """4×4 이펙트 시트를 칸마다 (덩어리 가운데로 칸을 정함)"""
    S=rd(p);H_,W_=S.shape[:2];S[...,3]=np.where(S[...,3]<t,0,S[...,3]);l,n=ni.label(S[...,3]>t+14,E8);o=ni.find_objects(l)
    C={}
    for i,q in enumerate(o):
        cy=(q[0].start+q[0].stop)/2;cx=(q[1].start+q[1].stop)/2;r=min(rows-1,int(cy/(H_/rows)));c=min(cols-1,int(cx/(W_/cols)));C.setdefault((r,c),[]).append(i+1)
    return S,l,C,H_/rows,W_/cols
def cell(S,l,C,r,c,ch,cw,base,w,up,dn):
    ids=C.get((r,c),[]);m=np.isin(l,ids);m=ni.binary_dilation(m,iterations=5)&(S[...,3]>0)
    cx=int((c+.5)*cw);P=S.copy();P[...,3]=np.where(m,P[...,3],0);o=np.zeros((up+dn,w,4),'float32')
    sx=cx-w//2;sy=int(base-up);ax,ay=max(0,sx),max(0,sy);bx,by=min(S.shape[1],sx+w),min(S.shape[0],sy+up+dn);o[ay-sy:by-sy,ax-sx:bx-sx]=P[ay:by,ax:bx];return o
def rowbase(S,l,C,r,ch):
    b=[]
    for (rr,c),ids in C.items():
        if rr!=r: continue
        yy=np.where(np.isin(l[int(r*ch):int((r+1)*ch)],ids))[0]
        if len(yy): b.append(yy.max()+int(r*ch))
    return max(b) if b else int((r+.85)*ch)
def strip(F,out,s):
    G=[im(rs(f,s)) for f in F];w,h=G[0].size;Wd=Image.new('RGBA',(w*len(G),h))
    for i,g in enumerate(G): Wd.paste(g,(i*w,0))
    Wd.save(O+out);return w,h,len(G)
HITROW={'pierrot':0,'a20':0}
DOMEROW={'a20':2}   # 보호막 돔으로 쓸 이펙트 시트 줄(기본 2줄)   # 명중 이펙트로 쓸 이펙트 시트 줄(기본 4줄)
HIT3={'bubblem','bfairy','scholarb','duke','techw'}   # 2026-12-29 ★3: 이펙트 시트 1줄을 명중 이펙트로도
def fx(k):
    d,sh,acq,fxs,ult,fr=H[k];M={}
    if ult:
        S,l,C,ch,cw=grid(f'/home/claude/{d}/src/{ult}.png');F=[]
        for r in range(4):
            b=rowbase(S,l,C,r,ch);F+=[cell(S,l,C,r,c,ch,cw,b+8,312,262,50) for c in range(4)]
        M[k]=strip(F,f'fx/circ/{k}.png',.86)
        S,l,C,ch,cw=grid(f'/home/claude/{d}/src/{fxs}.png')
        dr=DOMEROW.get(k,1);b=rowbase(S,l,C,dr,ch);M[k+'_dome']=strip([cell(S,l,C,dr,c,ch,cw,b+8,300,250,40) for c in range(4)],f'fx/circ/{k}_dome.png',.8)
        hr=HITROW.get(k,3);b=rowbase(S,l,C,hr,ch);M[k+'_hit']=strip([cell(S,l,C,hr,c,ch,cw,b+8,300,250,40) for c in range(4)],f'fx/circ/{k}_hit.png',.8)
    else:   # ★3: 이펙트 시트 1줄(마법진)+4줄(띄우기) = 궁극기 8장, 3줄 = 돔
        S,l,C,ch,cw=grid(f'/home/claude/{d}/src/{fxs}.png');F=[]
        for r in (0,1,3):
            b=rowbase(S,l,C,r,ch);F+=[cell(S,l,C,r,c,ch,cw,b+8,312,262,50) for c in range(4)]
        M[k]=strip(F,f'fx/circ/{k}.png',.86)
        b=rowbase(S,l,C,2,ch);M[k+'_dome']=strip([cell(S,l,C,2,c,ch,cw,b+8,300,250,40) for c in range(4)],f'fx/circ/{k}_dome.png',.8)
        if k in HIT3: b=rowbase(S,l,C,0,ch);M[k+'_hit']=strip([cell(S,l,C,0,c,ch,cw,b+8,300,250,40) for c in range(4)],f'fx/circ/{k}_hit.png',.8)
    print(k,M)
if __name__=='__main__':
    import sys
    for k in (sys.argv[1:] or H): sheet(k);fx(k)
