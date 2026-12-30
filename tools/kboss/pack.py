"""cut.py 결과(/tmp/kb/cells) → assets/fox/kboss2.webp (528칸 24개) · kboss_f0~3.png(256)
칸: 0~5 대기(s1, 오른쪽을 봐서 좌우 뒤집음) · 6~11 걷기 · 12~17 발톱 · 18~20 술법 · 21 맞음 · 22~23 그로기. 모두 왼쪽을 봄.
크기는 줄이지 않음(원본 그대로) — 칸 528은 예전 160칸 그림과 몸 비율이 같게(키 113/160 ≈ 372/528).
가로 자리: 시트마다 첫 칸 몸 가운데를 칸 가운데로, 같은 시트는 같은 만큼 옮김(돌진·몸 기울기 유지). 세로: 칸마다 맨 아래를 바닥선 FOOT에.
python3 tools/kboss/pack.py 얼굴원본.png"""
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
S=528;FOOT=502;C='/tmp/kb/cells'
def load(s,k):
    a=np.array(Image.open(f'{C}/{s}_{k}.png'));H,W=a.shape[:2];cw,ch=W//3,H//2
    return a[(k//3)*ch:(k//3+1)*ch,(k%3)*cw:(k%3+1)*cw]
order=[('s1',k,1) for k in range(6)]+[('s2',k,0) for k in range(6)]+[('s3',k,0) for k in range(6)]+[('s4',k,0) for k in range(6)]
out=np.zeros((S,S*24,4),np.uint8);dxs={}
def body_cx(a):
    m=a[...,3]>40;lab,n=nd.label(m);big=np.argmax(nd.sum(m,lab,range(1,n+1)))+1;xs=np.nonzero(lab==big)[1];return (xs.min()+xs.max())/2
for i,(s,k,fl) in enumerate(order):
    a=load(s,k)
    if fl:a=a[:,::-1]
    if s not in dxs:dxs[s]=S/2-body_cx(a)
    ys,xs=np.nonzero(a[...,3]>24);dy=FOOT-ys.max();dx=int(round(dxs[s]))
    if xs.max()-xs.min()<S:dx=min(max(dx,-xs.min()),S-1-xs.max())   # 돌진·이펙트가 칸 밖으로 나가면 그만큼만 덜 옮김
    h,w=a.shape[:2];cell=np.zeros((S,S,4),np.uint8)
    for yy in range(h):
        ty=yy+dy
        if not 0<=ty<S:continue
        x0=max(0,dx);x1=min(S,w+dx);cell[ty,x0:x1]=a[yy,x0-dx:x1-dx]
    lost=(a[...,3]>24).sum()-(cell[...,3]>24).sum()
    if lost>50:print('잘림',i,s,k,lost)
    out[:,i*S:(i+1)*S]=cell
Image.fromarray(out).save('assets/fox/kboss2.webp',quality=92,alpha_quality=100,method=6)
# 얼굴: 4등분, 머리 쪽 정사각형
f=np.array(Image.open(sys.argv[1]).convert('RGBA'));H,W=f.shape[:2];q=W//4
for i in range(4):
    c=f[:,i*q:(i+1)*q];m=c[...,3]>40;ys,xs=np.nonzero(m);x0,x1=xs.min(),xs.max();y0=ys.min()
    side=min(x1-x0,H-y0);cx=(x0+x1)//2;l=max(0,min(q-side,cx-side//2))
    Image.fromarray(c[y0:y0+side,l:l+side]).resize((256,256),Image.LANCZOS).save(f'assets/fox/kboss_f{i}.png')
print('ok')
