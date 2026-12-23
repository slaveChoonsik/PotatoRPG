# 길드 안내 데스크 대머리 시트 자르기: python3 tools/deskcut.py 원본.png  → assets/npc/desk.webp(256칸 28개) + desk_f0~4.png
# 원본(1536×1024 투명 PNG, 2026-12-23 사용자 그림) 칸 위치는 아래 B·F. 걷기 줄은 다른 줄보다 작게 그려져 있어 1.27배.
import sys,cv2,numpy as np
im=cv2.imread(sys.argv[1],-1);im[im[:,:,3]<20]=0
B=[(420,14,130,205),(637,11,127,208),(853,11,127,208),(1066,13,128,206),
(376,236,103,162),(547,236,102,161),(719,235,102,162),(891,236,102,161),(1062,236,102,161),(1231,236,102,161),
(379,420,101,156),(549,420,102,155),(722,420,100,155),(893,419,102,156),(1065,420,101,155),(1236,420,101,155),
(376,594,104,165),(544,594,103,162),(715,593,103,165),(886,594,102,164),(1060,595,101,163),(1230,594,104,164),
(22,784,131,207),(166,781,155,210),(357,782,145,209),(522,782,127,209),(679,782,141,209),(848,782,140,209)]
F=[(51,109,259,300),(1022,834,119,112),(1143,820,126,127),(1277,832,119,115),(1402,832,121,116)]
fg=(im[:,:,3]>20).astype(np.uint8);n,lab,st,_=cv2.connectedComponentsWithStats(cv2.dilate(fg,np.ones((7,7),np.uint8)))
def crop(b,pad=3):
    x,y,w,h=b;x0,y0=max(0,x-pad),max(0,y-pad);c=im[y0:y+h+pad,x0:x+w+pad].copy();L=lab[y0:y+h+pad,x0:x+w+pad]
    ids,cnt=np.unique(L[L>0],return_counts=True);c[L!=ids[np.argmax(cnt)]]=0;return c   # 옆 그림 조각 제거
C=256;FOOT=250;sheet=np.zeros((C,C*len(B),4),np.uint8)
for i,b in enumerate(B):
    c=crop(b)
    if 4<=i<=21:c=cv2.resize(c,None,fx=1.27,fy=1.27,interpolation=cv2.INTER_NEAREST)
    a=c[:,:,3]>20;ys,xs=np.nonzero(a);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1];a=c[:,:,3]>20
    hx=np.nonzero(a[:int(a.shape[0]*.45)].any(0))[0];hc=(hx.min()+hx.max())/2;h,w=c.shape[:2]
    ox=int(round(C/2-hc));oy=FOOT-h;assert ox>=0 and ox+w<=C and oy>=0,i
    sheet[oy:oy+h,i*C+ox:i*C+ox+w]=c
cv2.imwrite('assets/npc/desk.webp',sheet,[cv2.IMWRITE_WEBP_QUALITY,101])
for j,b in enumerate(F):
    c=crop(b,4)
    if j==0:c=c[:int(c.shape[0]*.70)]
    a=c[:,:,3]>20;ys,xs=np.nonzero(a);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1];h,w=c.shape[:2];s=176/max(h,w)
    c=cv2.resize(c,(round(w*s),round(h*s)),interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_NEAREST)
    o=np.zeros((192,192,4),np.uint8);h,w=c.shape[:2];o[(192-h)//2:(192-h)//2+h,(192-w)//2:(192-w)//2+w]=c;cv2.imwrite(f'assets/npc/desk_f{j}.png',o)
print('ok')
