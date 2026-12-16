# 초월 화면 조각(별·닫기·자물쇠)의 가장자리를 깨끗이 다시 딴다. 원본은 git BASE
import cv2,numpy as np,subprocess
BASE='fc9860f'
def load(f):return cv2.imdecode(np.frombuffer(subprocess.run(['git','show',f'{BASE}:assets/tr/{f}.png'],capture_output=True,check=True).stdout,np.uint8),-1)
def up(a,k=2):
    a=a.copy();m=a[...,3]>0   # 투명한 곳의 색이 번지지 않게 먼저 채운다
    rgb=cv2.inpaint(a[...,:3],(~m).astype(np.uint8),3,cv2.INPAINT_TELEA)
    f=lambda z:cv2.resize(z,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
    return f(rgb).astype(np.float32),f(a[...,3]).astype(np.float32)/255
def unwhite(c):
    al=np.clip(1-c.min(2)/255,0,1);return al,np.clip((c-(1-al[...,None])*255)/np.maximum(al[...,None],.06),0,255)
P={'st0':(3.28,[(227,42),(288,158),(417,178),(332,265),(352,396),(228,342),(104,396),(125,262),(38,178),(165,158)]),
 'st1':(3.28,[(225,42),(288,160),(415,178),(332,265),(348,394),(225,335),(100,394),(120,262),(40,178),(165,158)]),
 'st2':(2.838,[(216,66),(264,170),(380,184),(305,262),(325,364),(217,312),(110,364),(130,260),(54,184),(170,170)])}
for f,(s,p) in P.items():
    rgb,al=up(load(f));h,w=al.shape;q=np.array(p,np.float32)/s*2;c=q.mean(0);q=c+(q-c)*.985
    M=np.zeros((h*4,w*4),np.uint8);cv2.fillPoly(M,[np.round(q*4).astype(int)],255);cv2.polylines(M,[np.round(q*4).astype(int)],True,255,10)
    M=cv2.resize(M,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255;out=rgb;A=M
    if f!='st0':
        yy,xx=np.mgrid[:h,:w];r=np.hypot(xx-c[0],yy-c[1]);R=min(c[0],c[1],w-c[0],h-c[1])
        gc=np.array((255,200,150) if f=='st1' else (235,150,255),np.float32);ga=np.clip(1-r/R,0,1)**1.1*1.5;ga=np.clip(ga,0,.85)
        A=M+(1-M)*ga;out=(rgb*M[...,None]+gc*((1-M)*ga)[...,None])/np.maximum(A[...,None],1e-3)
    cv2.imwrite(f'assets/tr/{f}.png',np.dstack([np.clip(out,0,255),A*255]).astype(np.uint8))
for f in('x',):
    a=load(f);rgb,al=up(a);d=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5)
    wa,wc=unwhite(rgb);edge=np.clip(1-d/6,0,1);white=(rgb.min(2)>175)*edge
    A=np.clip((d-1.6)/1.8,0,1)*(1-white);cv2.imwrite(f'assets/tr/{f}.png',np.dstack([np.clip(rgb,0,255),cv2.GaussianBlur(A,(0,0),.6)*255]).astype(np.uint8))
rgb,al=up(load('rowL'),3);cx,cy,r=369*3,29.5*3,24.9*3;yy,xx=np.mgrid[:al.shape[0],:al.shape[1]];A=np.clip(r-np.hypot(xx-cx,yy-cy),0,1)
x0,y0=int(cx-r-2),int(max(0,cy-r-2));n=int(2*r+4);cv2.imwrite('assets/tr/lock.png',np.dstack([np.clip(rgb,0,255),A*255]).astype(np.uint8)[y0:y0+n,x0:x0+n])
R=[]
for f in('st0','st1','st2','x','stone','lock'):
    a=cv2.imread(f'assets/tr/{f}.png',-1);k=a[...,3:]/255.
    for bg in((60,200,60),(70,25,45)):
        c=cv2.resize((a[...,:3]*k+np.array(bg)*(1-k)).astype(np.uint8),(300,300));R.append(c)
cv2.imwrite('/tmp/a.png',cv2.vconcat([cv2.hconcat(R[:6]),cv2.hconcat(R[6:])]))
