# 도박장 대머리 직원 시트 자르기: python3 tools/cascut.py 원본.png → assets/npc/cas/staff.webp(360칸 12개) + f0~4.png(얼굴 192)
# 원본: 1536×1024 투명 PNG, 4×3 칸(2026-12-23 사용자 그림). 칸 안의 조각(날리는 카드·칩·! 표시·입김)은 같이 두고, 칸 밖 것은 자름.
import sys,cv2,numpy as np
im=cv2.imread(sys.argv[1],-1);im[im[:,:,3]<20]=0
XS=[0,384,768,1152,1536];YS=[0,342,684,1024];C=360;FOOT=352
sheet=np.zeros((C,C*12,4),np.uint8);heads=[]
for r in range(3):
    for c in range(4):
        i=r*4+c;cell=im[YS[r]:YS[r+1],XS[c]:XS[c+1]].copy();a=cell[:,:,3]>20
        n,lab,st,_=cv2.connectedComponentsWithStats(a.astype(np.uint8));big=1+np.argmax(st[1:,4])
        keep=np.zeros_like(a)
        for k in range(1,n):
            if st[k,4]>=40:keep|=lab==k            # 작은 먼지만 버림
        cell[~keep]=0;ys,xs=np.nonzero(cell[:,:,3]>20);cell=cell[ys.min():ys.max()+1,xs.min():xs.max()+1]
        # 발 기준: 본체(가장 큰 덩어리)의 맨 아래, 가로 중심: 본체 머리 쪽 가운데
        bm=(lab==big)[ys.min():ys.max()+1,xs.min():xs.max()+1];by,bx=np.nonzero(bm)
        top=by.min();hx=np.nonzero(bm[top:top+int((by.max()-top)*.35)].any(0))[0];hc=(hx.min()+hx.max())/2
        h,w=cell.shape[:2];ox=int(round(C/2-hc));oy=FOOT-by.max()-1
        x0=max(0,-ox);y0=max(0,-oy);x1=min(w,C-ox);y1=min(h,C-oy)
        sheet[oy+y0:oy+y1,i*C+ox+x0:i*C+ox+x1]=cell[y0:y1,x0:x1]
        heads.append((i,cell,top,hx.min(),hx.max()))
cv2.imwrite('assets/npc/cas/staff.webp',sheet,[cv2.IMWRITE_WEBP_QUALITY,101])
# 대사창 얼굴: 각 인물 대표 칸의 머리(위쪽 45%)를 192로
for j,i in enumerate([0,5,2,3,11]):
    if i==11:
        c=im[688:842,1218:1420].copy();R,G,Bc=c[:,:,2].astype(int),c[:,:,1].astype(int),c[:,:,0].astype(int)
        gl=(np.arange(c.shape[1])[None,:]>165)&(((R>205)&(G>205)&(Bc>205))|((R<120)&(G<90)&(Bc<90)&(np.arange(c.shape[0])[:,None]<70)))   # 오른쪽 흰 장갑과 그 외곽선만
        skin=(R>185)&(G>120)&(R-Bc>35);gl|=(np.arange(c.shape[1])[None,:]>172)&(np.arange(c.shape[0])[:,None]<88)&~cv2.dilate(skin.astype(np.uint8),np.ones((5,5),np.uint8)).astype(bool);c[gl]=0;n2,l2,s2,_=cv2.connectedComponentsWithStats((c[:,:,3]>20).astype(np.uint8));c[l2!=1+np.argmax(s2[1:,4])]=0
        ys,xs=np.nonzero(c[:,:,3]>20);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1];h,w=c.shape[:2];s=176/max(h,w)
        c=cv2.resize(c,(round(w*s),round(h*s)),interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
        o=np.zeros((192,192,4),np.uint8);h,w=c.shape[:2];o[(192-h)//2:(192-h)//2+h,(192-w)//2:(192-w)//2+w]=c;cv2.imwrite(f'assets/npc/cas/f{j}.png',o);continue
    _,cell,top,a,b=heads[i];hh=int((cell.shape[0]-top)*(.50 if i==11 else .46));p=8
    c=cell[top:top+hh,max(0,a-p):b+p+1].copy()          # 머리 폭만: 손에 든 카드·칩·흔드는 손 같은 옆 조각은 빼기
    n2,l2,s2,_=cv2.connectedComponentsWithStats((c[:,:,3]>20).astype(np.uint8));c[l2!=1+np.argmax(s2[1:,4])]=0
    ys,xs=np.nonzero(c[:,:,3]>20);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1];h,w=c.shape[:2];s=176/max(h,w)
    c=cv2.resize(c,(round(w*s),round(h*s)),interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
    o=np.zeros((192,192,4),np.uint8);h,w=c.shape[:2];o[(192-h)//2:(192-h)//2+h,(192-w)//2:(192-w)//2+w]=c;cv2.imwrite(f'assets/npc/cas/f{j}.png',o)
print('ok', max(h for _,h in []) if 0 else '')
