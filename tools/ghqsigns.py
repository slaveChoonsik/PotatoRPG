"""길드 본부(ghq1~3) 간판 글자를 게임 글꼴로 다시 새긴다. 글자를 바꾸려면 아래 SIGNS만 고치고 다시 실행.
사용: python3 tools/ghqsigns.py <원본 그림 폴더> <출력 폴더>   (원본 = 이 도구를 돌리기 전의 ghq1~3.jpg)
erase: 지울 칸들(x0,y0,x1,y1) · icon: 아이콘 칸 · cx/w: 판 가운데·글자 최대 너비 · t/s: 제목·부제 (글, 크기, 세로 중심)
mode 'stack'=[아이콘 제목]/부제 · 'side'=아이콘 옆에 제목/부제 두 줄"""
import sys,os
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT=os.path.join(ROOT,'assets/font/NotoSansKR-Bold.woff')
CREAM=(255,243,220);SUB=(240,226,210);INK=(58,36,30)
S=lambda erase,cx,w,t,s=None,icon=None,mode='stack',src=None,col=CREAM,gap=8:dict(erase=erase,cx=cx,w=w,t=t,s=s,icon=icon,mode=mode,src=src,col=col,gap=gap)
SIGNS={
'ghq1':[
 S([(190,131,338,160)],260,150,('길드 체크인',20,145.5),icon=(194,131,220,159)),
 S([(652,255,812,289)],724,190,('안내 데스크',22,271.5),icon=(655,256,688,288)),
 S([(1096,101,1232,131)],1161,136,('위층으로',17,107.5),('(2층 / 3층)',12.5,124.5),icon=(1097,101,1127,130),mode='side'),
 S([(148,436,300,463)],221,150,('길드 게시판',20,449.5),icon=(149,436,174,464)),
 S([(1166,436,1300,463)],1234,140,('명예의 전당',20,449),icon=(189,137,221,168),src='ghq3'),
],
'ghq2':[
 S([(134,83,350,118),(140,124,346,145)],242,215,('2층 길드 사무실',27,100),('길드 운영 · 행정 · 기획 · 회의',13.5,134.5),icon=(135,84,168,117),gap=12),
 S([(636,229,812,271)],723,180,('길드 사무처',20,242),('행정 지원 · 서류 접수 · 문의 안내',12.5,262),icon=(662,229,692,256)),
 S([(1096,97,1210,129)],1154,132,('아래층으로',17,105),('(1층)',13,120.5),icon=(1097,97,1131,128),mode='side'),
 S([(242,279,388,319)],312,168,('길드 운영팀',19,291.5),('인사 · 소속 관리 · 멤버 지원',12.5,310.5),icon=(257,279,287,305)),
 S([(1022,284,1204,326)],1111,192,('기획·이벤트팀',19,297),('행사 기획 · 의뢰 운영 · 보상 관리',12.5,317),icon=(1045,284,1074,311)),
 S([(264,527,436,569)],349,184,('총무·문서관리실',19,539.5),('문서 보관 · 기록 정리 · 비용 관리',12.5,560),icon=(274,527,304,553)),
 S([(1053,519,1192,551)],1119,170,('길드 회의실',22,534.5),icon=(1053,519,1085,551)),
 S([(204,786,376,826)],289.5,182,('의뢰·계약 접수처',19,797.5),('길드 의뢰 · 계약 관리 · 진행 확인',12.5,817),icon=(220,786,249,810)),
 S([(1080,786,1252,826)],1162,186,('정산·보상 처리실',19,797.5),('의뢰 정산 · 보상 지급 · 경비 관리',12.5,817),icon=(1096,786,1125,811)),
 S([(472,819,545,837)],507.5,78,('길드 공지사항',13.5,828)),
 S([(913,819,967,837)],939,70,('업무 안내',13.5,828)),
 S([(917,844,987,914)],None,68,None,s=[('의뢰 접수 및 배정',11,852.5),('계약 진행 관리',11,870.2),('보상 및 정산 지원',11,888),('이벤트·기획 운영',11,905.3)],mode='list',col=INK),
],
'ghq3':[
 S([(627,48,824,98)],724.5,200,('3층 길드마스터실',27,62.5),('(길드마스터 전용)',15,87)),
 S([(189,137,312,168)],249.5,150,('영예의 전당',20,152.5),icon=(189,137,221,168)),
 S([(1097,98,1226,135)],1160,140,('상하층 이동',18,107.5),('(2층 / 3층)',13,124.5),icon=(1097,98,1133,134),mode='side'),
 S([(1172,417,1303,453)],1235,140,('개인 창고',18,426),('(길드마스터 전용)',12,443),icon=(1173,418,1210,450),mode='side'),
 S([(673,700,790,740)],725,140,('접견실',19,710.5),('(비공개 회의)',13,729),icon=(673,704,712,736),mode='side'),
]}
lum=lambda a:a@np.array([.114,.587,.299])
def fit(img,box,paper):
    """글자·얼룩을 뺀 판 색을 매끈한 면으로 추정"""
    x0,y0,x1,y1=box;a=img[y0:y1,x0:x1].astype(float);h,w=a.shape[:2];L=lum(a)
    yy,xx=np.mgrid[0:h,0:w];u=(xx/w-.5);v=(yy/h-.5);B=np.stack([np.ones_like(u),u,v,u*u,v*v,u*v],-1).reshape(-1,6)
    bright=(L>np.percentile(L,50)+14) if not paper else (L<np.percentile(L,70)-12)
    ok=~cv2.dilate(bright.astype(np.uint8),np.ones((5,5))).astype(bool)
    if ok.sum()<80:ok=~cv2.dilate(bright.astype(np.uint8),np.ones((3,3))).astype(bool)
    if ok.sum()<60:ok=~bright
    P=a.reshape(-1,3);m=ok.ravel();lo=L.ravel()
    for _ in range(4): # 지운 자국(더 어둡거나 붉은 얼룩) 제외
        c,*_r=np.linalg.lstsq(B[m],P[m],rcond=None);e=np.abs(P-B@c).max(1);s=max(2.,np.median(e[m])*2.5);n=ok.ravel()&(e<s)
        if n.sum()<50:break
        m=n
    return (B@c).reshape(h,w,3)
def text(img,s,size,cx,cy,col,w,anchor='mm',shadow=True):
    k=6;f=ImageFont.truetype(FONT,int(round(size*k)));tw=f.getlength(s)/k
    if tw>w:f=ImageFont.truetype(FONT,int(size*k*w/tw));tw=f.getlength(s)/k
    H,W=img.shape[:2];X0,Y0=int(cx-(0 if anchor=='lm' else tw/2))-6,int(cy-size)-4;bw,bh=int(tw)+14,int(size*2)+8
    m=Image.new('L',(bw*k,bh*k));d=ImageDraw.Draw(m)
    t,b=f.getbbox('가',anchor='ls')[1],f.getbbox('가',anchor='ls')[3] # 한글 높이 기준으로 세로 중앙
    x=(cx-X0)*k-(0 if anchor=='lm' else tw*k/2);d.text((x,(cy-Y0)*k-(t+b)/2),s,font=f,fill=255,anchor='ls')
    A=cv2.resize(np.array(m),(bw,bh),interpolation=cv2.INTER_AREA).astype(float)/255
    r=img[Y0:Y0+bh,X0:X0+bw]
    if shadow:
        sh=np.roll(A,1,0)*.55;r[:]=r*(1-sh[...,None])+np.array([24,12,20.])*sh[...,None]
    r[:]=r*(1-A[...,None])+np.array(col[::-1],float)*A[...,None]
def width(s,size):return ImageFont.truetype(FONT,int(round(size*6))).getlength(s)/6
def cut(img,box):
    """아이콘만 판에서 떼어 냄 (색 + 투명도, 딱 맞는 크기)"""
    bg=fit(img,box,False);x0,y0,x1,y1=box;a=img[y0:y1,x0:x1].astype(float);d=np.abs(a-bg).max(2)
    al=np.clip((d-22)/70,0,1);n,lb,st,_=cv2.connectedComponentsWithStats((al>.25).astype(np.uint8),connectivity=8)
    al[cv2.dilate((al>.25).astype(np.uint8),np.ones((3,3)))==0]=0 # 아이콘에서 떨어진 옅은 잔선 제거
    for i in range(1,n):
        if st[i,4]<4 or d[lb==i].max()<110:al[lb==i]=0
    ys,xs=np.where(al>.25);b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    al=np.maximum(al,0);c=(a-bg*(1-al[...,None]))/np.maximum(al,.05)[...,None]
    return np.clip(c,0,255)[b[1]:b[3],b[0]:b[2]],al[b[1]:b[3],b[0]:b[2]]
def paste(img,ic,x,y):
    c,a=ic;h,w=a.shape;x=int(round(x));y=int(round(y));r=img[y:y+h,x:x+w];r[:]=r*(1-a[...,None])+c*a[...,None]
def main(src,out):
    I={k:cv2.imread(os.path.join(src,k+'.jpg')) for k in SIGNS}
    for k,L in SIGNS.items():
        O=I[k].astype(float);rng=np.random.default_rng(7)
        for s in L:
            ic=cut(I[s['src'] or k],s['icon']) if s['icon'] else None
            for b in s['erase']:
                bg=fit(I[k],b,s['mode']=='list');h,w=bg.shape[:2];bg+=cv2.GaussianBlur(rng.normal(0,3,(h,w)),(0,0),.8)[...,None]
                m=np.zeros((h,w));m[1:-1,1:-1]=1;m=cv2.GaussianBlur(m,(3,3),0)[...,None];r=O[b[1]:b[3],b[0]:b[2]];r[:]=r*(1-m)+bg*m
            if s['mode']=='list':
                z0=min(z*min(1,s['w']/width(t,z)) for t,z,_ in s['s'])
                for t,z,y in [(t,z0,y) for t,_,y in s['s']]:text(O,t,z,919,y,s['col'],s['w'],'lm',False) # 네 줄 같은 크기
                continue
            t,z,y=s['t'];iw=ic[1].shape[1] if ic else 0;ih=ic[1].shape[0] if ic else 0;g=s['gap'] if ic else 0;W=s['w']
            if s['mode']=='stack':
                tw=min(width(t,z),W-iw-g);x=s['cx']-(iw+g+tw)/2
                if ic:paste(O,ic,x,y-ih/2)
                text(O,t,z,x+iw+g+tw/2,y,CREAM,W-iw-g)
                if s['s']:text(O,s['s'][0],s['s'][1],s['cx'],s['s'][2],SUB,W)
            else:
                tw=min(max(width(t,z),width(*s['s'][:2])),W-iw-g);x=s['cx']-(iw+g+tw)/2
                paste(O,ic,x,(y+s['s'][2])/2-ih/2);text(O,t,z,x+iw+g+tw/2,y,CREAM,tw);text(O,s['s'][0],s['s'][1],x+iw+g+tw/2,s['s'][2],SUB,tw)
        cv2.imwrite(os.path.join(out,k+'.jpg'),np.clip(O,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
if __name__=='__main__':main(*sys.argv[1:3])
