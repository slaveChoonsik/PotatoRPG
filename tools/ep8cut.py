# EP.08 그림 자르기 (2026-12-24 사용자 시트): python3 tools/ep8cut.py 원본폴더(s1~s9.png)
#  s1 도야 앉아서 자료 보기 4×4 · s2 마법진 이펙트 4×2 · s3 리선족 3명 탈모 4단계 3×4 · s5 도야 서서 손짓 1줄 + 앉아서 사진 2줄 4×3
#  s6 도야 표정 4×2 · s7 젊은 리선족 4명 웃음 4×4 · s8 아이템 2×2(졸업 사진 액자·연구서·설계도·연구 노트) · s9 아이템 3개(사진·자료 묶음·낡은 사진)
#  칸마다 가장 큰 덩어리 + 가까운 조각(이펙트는 칸 전체)만 남기고, 알파 20 미만 찌꺼기 제거 → 발(아래)·가운데 맞춰 같은 크기 칸에 다시 놓음
import sys,os,cv2,numpy as np
S=sys.argv[1];O='assets/ep8/';os.makedirs(O,exist_ok=True)
def rd(n):
    a=cv2.imread(f'{S}/s{n}.png',-1);a[a[:,:,3]<20]=0;return a
def cells(a,cols,rows,keep='main'):
    H,W=a.shape[:2];out=[]
    fg=(a[:,:,3]>20).astype(np.uint8);n,lab,st,cen=cv2.connectedComponentsWithStats(cv2.dilate(fg,np.ones((9,9),np.uint8)))
    for r in range(rows):
        for c in range(cols):
            x0,x1,y0,y1=int(c*W/cols),int((c+1)*W/cols),int(r*H/rows),int((r+1)*H/rows)
            ids=[k for k in range(1,n) if x0<=cen[k][0]<x1 and y0<=cen[k][1]<y1 and st[k][4]>150]
            if keep=='main' and ids:
                big=max(ids,key=lambda k:st[k][4]);ids=[k for k in ids if st[k][4]>st[big][4]*.02]
            m=np.isin(lab,ids);c2=a.copy();c2[~m]=0
            ys,xs=np.nonzero(c2[:,:,3]>20)
            out.append(c2[ys.min():ys.max()+1,xs.min():xs.max()+1] if len(ys) else None)
    return out
def sheet(L,C,foot,name,center='bbox',q=95):
    sh=np.zeros((C[1],C[0]*len(L),4),np.uint8)
    for i,c in enumerate(L):
        h,w=c.shape[:2];s=min(1,(C[0]-4)/w,(foot-2)/h)
        if s<1:c=cv2.resize(c,(int(w*s),int(h*s)),interpolation=cv2.INTER_AREA);h,w=c.shape[:2]
        ox=(C[0]-w)//2;oy=foot-h;sh[oy:oy+h,i*C[0]+ox:i*C[0]+ox+w]=c
    cv2.imwrite(O+name,sh,[cv2.IMWRITE_WEBP_QUALITY,q]);return sh
mx=lambda L:(max(c.shape[1] for c in L),max(c.shape[0] for c in L))
# 도야 앉은 모습 + 서 있는 손짓 + 표정: 같은 배율(원본 픽셀 그대로)로 한 시트
# 시트마다 그린 크기가 달라서 머리(보닛) 너비를 서 있는 모습(s5, 약 180px)에 맞춤: s1 ×1.19 · s6 ×0.81
sc=lambda L,k:[cv2.resize(c,(int(c.shape[1]*k),int(c.shape[0]*k)),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC) for c in L]
s1=sc(cells(rd(1),4,4),1.19);s5=cells(rd(5),4,3);s6=sc(cells(rd(6),4,2),.81)
D=s1+s5+s6;w,h=mx(D);print('doya cell',w,h,len(D));sheet(D,(w+8,h+8),h+4,'doya8.webp')
s3=cells(rd(3),4,3);w,h=mx(s3);print('ris',w,h);sheet(s3,(w+8,h+8),h+4,'ris.webp')
s7=cells(rd(7),4,4);w,h=mx(s7);print('young',w,h);sheet(s7,(w+8,h+8),h+4,'young.webp')
s2=cells(rd(2),4,2,keep='all');w,h=mx(s2);print('fx',w,h);sheet(s2,(w+8,h+8),h+4,'fx_circle8.webp')
it=cells(rd(8),2,2)+cells(rd(9),3,1)
names=['it_frame','it_book','it_plan','it_note','it_photo','it_bundle','it_photo_old']
for n,c in zip(names,it):
    h,w=c.shape[:2];s=480/max(h,w);c=cv2.resize(c,(int(w*s),int(h*s)),interpolation=cv2.INTER_AREA)
    o=np.zeros((512,512,4),np.uint8);h,w=c.shape[:2];o[(512-h)//2:(512-h)//2+h,(512-w)//2:(512-w)//2+w]=c;cv2.imwrite(O+n+'.webp',o,[cv2.IMWRITE_WEBP_QUALITY,92])
print('ok')
