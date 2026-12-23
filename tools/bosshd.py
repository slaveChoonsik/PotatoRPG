# 보스 걷기 시트를 Real-ESRGAN(anime 6B)으로 4배 키운 뒤 2배 크기로 저장 (프레임 160 → 320)
# 쓰는 법: python3 tools/bosshd.py assets/cafe/cboss.png   → assets/cafe/cboss_hd.webp
# 모델 /tmp/sr/anime6b.pth (GitHub Real-ESRGAN 릴리스). 투명 부분은 색을 번지게 채운 뒤 키우고, 알파는 따로 키워 가장자리를 깨끗하게.
import sys,subprocess,os,cv2,numpy as np
src=sys.argv[1];base=os.path.splitext(src)[0];dst=base.replace('_c','')+'_hd.webp' if base.endswith('_c') else base+'_hd.webp'
im=cv2.imread(src,cv2.IMREAD_UNCHANGED);assert im.shape[2]==4,src
rgb=im[:,:,:3].astype(np.float32);a=im[:,:,3].astype(np.float32)/255
# 1) 투명한 곳에 이웃 색 번지기 (어두운 테두리 방지)
m=(a>.04).astype(np.float32);c=rgb*m[...,None];w=m.copy()
for k in (3,5,9,17,33):
    cb=cv2.blur(c,(k,k));wb=cv2.blur(w,(k,k));fill=(w<.5)&(wb>1e-3)
    c[fill]=cb[fill]/wb[fill][:,None];w[fill]=1
bled=np.clip(c,0,255).astype(np.uint8)
tmp=f'/tmp/bhd_{os.getpid()}';cv2.imwrite(tmp+'_rgb.png',bled);cv2.imwrite(tmp+'_a.png',cv2.merge([im[:,:,3]]*3))
for t in ('_rgb','_a'):subprocess.run(['python3',os.path.join(os.path.dirname(__file__),'esr.py'),tmp+t+'.png',tmp+t+'4.png'],check=True,stdout=subprocess.DEVNULL)
R=cv2.imread(tmp+'_rgb4.png');A=cv2.imread(tmp+'_a4.png')[:,:,0]
H,W=im.shape[:2];R=cv2.resize(R,(W*2,H*2),interpolation=cv2.INTER_AREA);A=cv2.resize(A,(W*2,H*2),interpolation=cv2.INTER_AREA)
# 2) 알파 정리: 원래 투명했던 곳 찌꺼기 제거
a2=cv2.resize(im[:,:,3],(W*2,H*2),interpolation=cv2.INTER_LINEAR);A[(a2<8)&(A<60)]=0;A[A<20]=0
out=cv2.merge([R[:,:,0],R[:,:,1],R[:,:,2],A])
cv2.imwrite(dst,out,[cv2.IMWRITE_WEBP_QUALITY,95]);print(dst,out.shape)
for t in ('_rgb.png','_a.png','_rgb4.png','_a4.png'):os.remove(tmp+t)
