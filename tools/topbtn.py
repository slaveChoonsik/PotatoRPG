# 마을 오른쪽 위 단추(랭킹·설정)를 친구 단추(assets/ui/friend/btn.png)와 같은 틀로 만든다.
#  친구 그림만 지운 빈 틀 + 같은 색의 금색 아이콘.  새 단추는 ICON 에 함수만 추가.   python3 tools/topbtn.py
import numpy as np,cv2,math
K=16;CX,CY=75.4,77.8   # 테두리 원의 중심 (재서 구한 값)
SCALE={'trophy':.93,'gear':.9,'mail':.9}
SRC=cv2.imread('assets/ui/friend/btn.png',-1);H,W=SRC.shape[:2]
def blank():
    a=SRC.astype(np.float32);b,g,r=a[...,0],a[...,1],a[...,2];yy,xx=np.mgrid[:H,:W].astype(np.float32);c=(W/2,H/2-.5)
    m=np.zeros((H,W),np.uint8)                         # 사람·반짝임이 있는 자리만 (맞닿은 월계수 잎은 남김)
    m[33:54,56:97]=1;m[52:80,40:112]=1;m[78:98,38:113]=1;m[98:100,41:111]=1;m[100:103,42:110]=1;m[103:105,49:104]=1
    pur=(b>r-6)&(g<90)&(np.hypot(xx-c[0],yy-c[1])<57)
    near=cv2.dilate((~pur).astype(np.uint8),np.ones((5,5),np.uint8));m&=near;ok=pur&(near==0)
    X,Y=(xx-76)/60,(yy-76)/60;B=np.stack([np.ones_like(X),X,Y,X*X,X*Y,Y*Y],-1);w=ok.astype(np.float32).ravel()
    A=B.reshape(-1,6);V=a[...,:3].reshape(-1,3)
    for _ in range(8):
        co=np.linalg.lstsq(A*w[:,None],V*w[:,None],rcond=None)[0];e=np.abs(V-A@co).max(1);w=ok.ravel()*np.clip(1-(e/26)**2,0,1)
    f=(B@co);k=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.0)[...,None];k=np.where(pur[...,None]|(m[...,None]>0),np.maximum(k,m[...,None]),0);a[...,:3]=a[...,:3]*(1-k)+np.clip(f,0,255)*k
    return a
def cv():return np.zeros((H*K,W*K),np.uint8)
P=lambda L:[np.round(np.array(L,np.float64)*K).astype(np.int32)]
def poly(m,L,v=255):cv2.fillPoly(m,P(L),v)
def circ(m,x,y,r,v=255):cv2.circle(m,(round(x*K),round(y*K)),round(r*K),v,-1)
def trophy():
    m=cv()
    for s in(-1,1):                                   # 손잡이
        cv2.ellipse(m,(round((76+s*21)*K),round(54*K)),(round(11*K),round(12.5*K)),0,0,360,255,-1)
        cv2.ellipse(m,(round((76+s*21)*K),round(54*K)),(round(5.2*K),round(6.6*K)),0,0,360,0,-1)
    cup=[(55,42)]+[(76-21*math.cos(t)**.75 if math.cos(t)>0 else 76,52+27*math.sin(t)) for t in np.linspace(0,math.pi/2,24)]
    cup+=[(152-x,y) for x,y in cup[::-1]];poly(m,cup)
    cv2.rectangle(m,(round(53*K),round(37.5*K)),(round(99*K),round(44.5*K)),255,-1)
    poly(m,[(72,76),(80,76),(81.5,90),(70.5,90)]);poly(m,[(65,88),(87,88),(89,95),(63,95)]);cv2.rectangle(m,(round(59*K),round(94*K)),(round(93*K),round(101*K)),255,-1)
    return m,[((53,44.5),(99,44.5)),((63,94.2),(89,94.2))],(64,55,3.2,8)
def gear():
    m=cv();c=(76,69.5);circ(m,*c,23.5)
    for i in range(8):
        t=i*math.pi/4;u=np.array([math.cos(t),math.sin(t)]);v=np.array([-u[1],u[0]]);o=np.array(c);poly(m,[o+u*18+v*8,o+u*32.5+v*5.8,o+u*32.5-v*5.8,o+u*18-v*8])
    circ(m,*c,10.2,0);return m,[],(64.5,56.5,3.4,6.5)
def mail():
    m=cv();cv2.rectangle(m,(round(48*K),round(50*K)),(round(104*K),round(88*K)),255,-1)
    return m,[((49.5,51.5),(76,72)),((76,72),(102.5,51.5)),((49.5,86.5),(68,66)),((102.5,86.5),(84,66))],(58,57,3.2,5)
def icon(fn):
    m,lines,(hx,hy,ha,hb)=fn();yy,xx=np.where(m>0);s=SCALE[fn.__name__]   # 크기를 맞춘 뒤 테두리 원의 중심(CX,CY)에 정확히 놓는다
    ox,oy=(xx.min()+xx.max())/2/K,(yy.min()+yy.max())/2/K;mv=lambda x,y:((x-ox)*s+CX,(y-oy)*s+CY)
    m=cv2.warpAffine(m,np.float32([[s,0,(CX-ox*s)*K],[0,s,(CY-oy*s)*K]]),(W*K,H*K),flags=cv2.INTER_NEAREST)
    lines=[(mv(*p),mv(*q)) for p,q in lines];hx,hy=mv(hx,hy);ha*=s;hb*=s;el=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(2*r*K)+1,)*2)
    sm=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_OPEN,el(1.1)),cv2.MORPH_CLOSE,el(.6));out=cv2.dilate(sm,el(2.1))
    y=np.linspace(0,1,H*K,dtype=np.float32)[:,None];y0=(CY-32)/H;y1=(CY+32)/H;t=np.clip((y-y0)/(y1-y0),0,1)
    top=np.array((128,232,255),np.float32);bot=np.array((82,204,248),np.float32);fill=(top*(1-t)+bot*t)[:,None,:]*np.ones((1,W*K,1),np.float32)
    sh=lambda dx,dy:cv2.warpAffine(sm,np.float32([[1,0,dx*K],[0,1,dy*K]]),(W*K,H*K))
    fill[(sm>0)&(sh(-1.5,-2.2)==0)]=(62,164,232)      # 아래·오른쪽 그늘
    fill[(sm>0)&(sh(1.2,1.5)==0)]=(190,246,255)       # 위·왼쪽 빛
    for p,q in lines:cv2.line(fill,tuple(round(v*K) for v in p),tuple(round(v*K) for v in q),(58,132,206),round(1.7*K))
    h=cv();cv2.ellipse(h,(round(hx*K),round(hy*K)),(round(ha*K),round(hb*K)),24 if fn is gear else 0,0,360,255,-1);fill[(h>0)&(sm>0)]=(232,252,255)
    rgb=np.where(sm[...,None]>0,fill,np.array((24,44,104),np.float32));al=(out>0).astype(np.float32)
    d=lambda z:cv2.resize(z,(W,H),interpolation=cv2.INTER_AREA);A=d(al);C=d(rgb*al[...,None])/np.maximum(A,1e-4)[...,None]
    A=np.clip((A-.5)*2.2+.5,0,1);return C,A           # 도트처럼 또렷한 가장자리
ICON={'btn_rank':trophy,'btn_set':gear,'btn_mail':mail}
if __name__=='__main__':
    B=blank()
    import sys
    for n,fn in ICON.items():
        if len(sys.argv)>1 and n not in sys.argv[1:]:continue
        C,A=icon(fn);o=B.copy();o[...,:3]=o[...,:3]*(1-A[...,None])+C*A[...,None];cv2.imwrite(f'assets/ui/{n}.png',np.clip(o+.5,0,255).astype(np.uint8))
    cv2.imwrite('/tmp/blank.png',np.clip(B,0,255).astype(np.uint8))
