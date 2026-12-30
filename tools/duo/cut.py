# 궁성 6층 발레 듀오 그림(2026-12-30 사용자) — 사용: cut.py 원본폴더   원본: p_illust(핑크) b_illust(블루) …도트 시트는 오는 대로 추가
#  → assets/boss/intro/{alpha,beta}.webp(등장·도감), assets/castle/{alpha,beta}_face.webp(대사 얼굴 256)
import sys,os,numpy as np,cv2
from PIL import Image
S=sys.argv[1];A=__file__.rsplit('/tools/',1)[0]+'/assets/'
def clean(k):
    """몸에서 떨어진 옅은 먼지를 지우고 테두리의 흰 기운을 안쪽 색으로"""
    a=np.array(Image.open(f'{S}/{k}.png').convert('RGBA'));m=(a[...,3]>128).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(m);b=(l==1+s[1:,4].argmax()).astype(np.uint8)
    a[...,3]=np.where(cv2.dilate(b,np.ones((3,3),np.uint8))>0,a[...,3],0);a[a[...,3]<24]=0
    core=cv2.erode((a[...,3]>=250).astype(np.uint8),np.ones((3,3),np.uint8))
    _,lab=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);yx=np.zeros((lab.max()+1,2),int);ys,xs=np.where(core>0);yx[lab[ys,xs]]=np.stack([ys,xs],1)
    e=(a[...,3]>0)&(a[...,3]<250);q=yx[lab[e]];a[e,:3]=a[q[:,0],q[:,1],:3];return Image.fromarray(a)
for k,o,f in(('p_illust','alpha',(296,140,636,480)),('b_illust','beta',(392,118,740,466))):
    p=clean(k);g=p.crop(f).resize((256,256),Image.LANCZOS);g.save(A+f'castle/{o}_face.webp',quality=92,method=6)
    p=p.crop(p.getbbox());h=1240;p=p.resize((round(p.width*h/p.height),h),Image.LANCZOS);p.save(A+f'boss/intro/{o}.webp',quality=90,method=6);print(o,p.size,os.path.getsize(A+f'boss/intro/{o}.webp')//1024,'KB')
# 도트(2026-12-30): 오른쪽을 봄, 405칸. 칸 번호는 src/js/28zl-duo.js 의 duoPose 와 같게
#  alpha: 0~5 base(서기 2·한 팔·두 팔·인사 2) 6~11 walk 12~17 piro 18~23 crash 24~29 kick(옛 시트 임시 — 새 하이킥이 오면 p_kick 만 바꾸고 KS 를 1로)
#  beta : 0~5 base 6~11 walk 12~17 light(가리킴·호령·마무리·모으기·들기·터뜨림) 18~23 leap 24~29 crash
C,FY,K=405,392,.72
def unwhite(a,thr,keep=None):
    """흰 체크무늬가 구워진 시트: 바깥과 이어진 밝은 칸만 흰색을 빼서 투명하게 (윤곽선 안쪽은 그대로)"""
    c=a[...,:3].astype(np.float32);mn=c.min(2);light=(mn>=thr).astype(np.uint8)
    if keep is not None:light[keep]=0
    n,l=cv2.connectedComponents(light,connectivity=4);b=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]))-{0}
    bgw=(mn>=243)&(c.max(2)-mn<=6);big=np.bincount(l[bgw],minlength=n)
    out=np.isin(l,list(b));ring=cv2.dilate(out.astype(np.uint8),np.ones((5,5),np.uint8))>0
    al=np.where(ring,np.clip((247-mn)/247*1.0,0,1),1.0);al=np.where(ring&~out,np.clip((250-mn)/120,0,1),al)
    al3=np.maximum(al,1e-3)[...,None];rgb=np.where(ring[...,None],np.clip((c-250*(1-al3))/al3,0,255),c)
    al[al<.045]=0;return np.dstack([rgb,al*255]).astype(np.uint8)
def peel(a,n,lo=95):
    """투명 칸에 맞닿은 흰·연한 픽셀을 바깥에서부터 벗김(검은 윤곽선에서 멈춤)"""
    c=a[...,:3].astype(int);e=a[...,3]<150
    for i in range(n):
        soft=(c.min(2)>=(lo if i<4 else 222))&(c[...,2]>=c[...,0]-12);q=(cv2.dilate(e.astype(np.uint8),np.ones((3,3),np.uint8))>0)&soft&~e
        if not q.any():break
        e|=q
    a[...,3]=np.where(e,0,a[...,3]);return a
def sheet(k):
    a=np.array(Image.open(f'{S}/{k}.png').convert('RGBA'))
    if a[...,3].min()>=250:return unwhite(a,205)
    if k=='b_crash':# 투명 칸에 붙어 남은 흰·연보라 테두리를 바깥에서 벗겨 냄(검은 윤곽선에서 멈춤), 그러면 붙어 있던 별·땀도 떨어짐
        # 몸에 안 걸치는 별·땀·느낌표·속도선만 상자로 지움. 엎드린 칸의 어지럼 별과 고리는 어울려서 남김
        for x0,y0,x1,y1 in((296,0,385,165),(1387,565,1465,655),(870,610,935,690),(25,760,78,865),(565,75,650,150),(1020,365,1099,440),(1462,400,1536,475)):a[y0:y1,x0:x1,3]=0
        q=a[215:392,0:125];q[...,3]=np.where((q[...,2].astype(int)<150)&(q[...,0]>190)&(q[...,1]>90)&~((q[...,1]<205)&(q[...,2]>115))|(q[...,:3].min(2)>235),0,q[...,3])# 왼쪽 충격 별(노랑·주황)만
        a=peel(a,40)
        for x0,y0,x1,y1 in((1385,244,1448,274),(903,203,936,242)):q=a[y0:y1,x0:x1];q[...,3]=np.where(q[...,:3].min(2)>222,0,q[...,3])# 모자·손 사이에 갇힌 흰 자리
    return a
def cells(k):
    """칸마다 가장 큰 덩어리(몸)만 — 떨어진 별·땀·속도선은 게임이 따로 그리므로 뺌"""
    a=sheet(k);m=(a[...,3]>150).astype(np.uint8);n,l,s,c=cv2.connectedComponentsWithStats(m);R=[0]*6
    for j in range(1,n):
        i=int(c[j][1]//512)*3+int(c[j][0]//512)
        if not R[i] or s[j,4]>s[R[i],4]:R[i]=j
    for j in R:
        b=l==j;y,x=np.where(b);q=a.copy();q[...,3]=np.where(b,255,0)
        if k=='b_light':near=cv2.dilate(b.astype(np.uint8),np.ones((9,9),np.uint8))>0;q[...,3]=np.where(b,255,0)
        yield q[y.min():y.max()+1,x.min():x.max()+1]
def shrink(a,w,h):
    p=a.astype(np.float32);al=p[...,3:]/255;q=cv2.resize(np.dstack([p[...,:3]*al,p[...,3]]),(w,h),interpolation=cv2.INTER_AREA);z=np.maximum(q[...,3:]/255,1e-3)
    return Image.fromarray(np.dstack([np.clip(q[...,:3]/z,0,255),q[...,3]]).astype(np.uint8))
def hat(q):x=np.where(q[60:110,:,3]>0)[1];return (x.min()+x.max())/2
def foot(q):x=np.where(q[-30:,:,3]>0)[1];return (x.min()+x.max())/2
def mid(q):return q.shape[1]/2
# (시트, 배율, 가로 기준 h 모자·f 발·m 가운데, 발 높이 올림(공중 칸))
SH={'alpha':[('p_base',1,'hhhhff'),('p_walk',1,'hhhhhh'),('p_piro',1,'hfffff'),('p_crash',1,'hhfhhh',(18,10,0,0,0,0)),('p_kick',1.1,'hhhhhh')],
    'beta':[('b_base',1,'hhhhff'),('b_walk',1,'hhhhhh'),('b_light',.93,'fhfffh'),('b_leap',1,'hhmhhh',(0,14,46,26,0,0)),('b_crash',.88,'hhmmhh')]}
for o,L in SH.items():
    F=[];d=None
    for e in L:
        for i,q in enumerate(cells(e[0])):
            if d is None:d=foot(q)-hat(q)
            F.append((q,e[1]*K,e[2][i],(e[3][i] if len(e)>3 else 0),d*(1 if e[2][i]=='h' else 0)))
    P=Image.new('RGBA',(C*len(F),C))
    for i,(q,k,w,up,dd) in enumerate(F):
        ax=(hat(q)+dd) if w=='h' else foot(q) if w=='f' else mid(q);h,wd=q.shape[:2];t=shrink(q,round(wd*k),round(h*k));X=round(C/2-ax*k);Y=FY-t.height-up
        if X<0 or Y<0 or X+t.width>C:
            print('넘침',o,i,X,Y,X+t.width);X=min(max(X,0),C-t.width);Y=max(Y,0)
        P.paste(t,(i*C+X,Y))
    P.save(A+f'castle/{o}.webp',quality=92,method=6);print(o,P.size,os.path.getsize(A+f'castle/{o}.webp')//1024,'KB')
# 이펙트 6칸(320): 0 푸른 검기 1 분홍 리본 2 조명 3 조명 폭발 4 충돌 5 꽃잎 물결 (fx2 = 배경이 투명한 두 번째 시트)
f=np.array(Image.open(f'{S}/fx2.png').convert('RGBA'));c=f[...,:3].astype(int);e=f[...,3]<60
for _ in range(3):# 가장자리에 남은 흰 점
    q=(cv2.dilate(e.astype(np.uint8),np.ones((3,3),np.uint8))>0)&(c.min(2)>=218)&~e;e|=q
m=(~e).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(m)
for i in range(1,n):
    if s[i,4]<45:e[l==i]=1
f[...,3]=np.where(e,0,f[...,3])
# 조명 빛줄기: 비치게, 위로 갈수록 옅게 (금테·바닥은 그대로) / 폭발 빛기둥 위도 옅게
yy,xx=np.mgrid[0:512,1024:1536];cone=(yy<300)&(((xx-1277)/222)**2+((yy-315)/100)**2>1)&(f[0:512,1024:1536,2]>200)&(c[0:512,1024:1536].min(2)>140);f[0:512,1024:1536,3]=np.where(cone,150*np.clip(yy/150,0,1),f[0:512,1024:1536,3])
yy=np.arange(512,1024)[:,None];f[512:1024,0:512,3]=(f[512:1024,0:512,3]*np.where(yy<640,np.clip((yy-524)/80,0,1),1)).astype(np.uint8)
P=Image.new('RGBA',(320*6,320))
for i in range(6):P.paste(shrink(f[i//3*512:i//3*512+512,i%3*512:i%3*512+512],320,320),(i*320,0))
P.save(A+'boss/dz_fx.webp',quality=92,method=6);print('fx',os.path.getsize(A+'boss/dz_fx.webp')//1024,'KB')
