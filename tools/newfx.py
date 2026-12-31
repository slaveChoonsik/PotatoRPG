"""사용자가 뽑은 1536×1024(3칸×2줄, 6장면) 이펙트를 게임용 시트로: 누끼 확인 → 바닥 원 높이 맞춤(ground) → 6장면 줄 → 중간 장면 21장(tween).
사용: python3 tools/newfx.py 입력 출력6.webp 출력21.webp [ground|center|none] [bg=auto|white|black]
결과: 바닥 원 가운데 높이(칸 비율)를 출력해요(CIRC cy)."""
import sys,subprocess,numpy as np
from PIL import Image
src,o6,o21=sys.argv[1:4];mode=sys.argv[4] if len(sys.argv)>4 else 'ground';bg=sys.argv[5] if len(sys.argv)>5 else 'auto'
im=Image.open(src).convert('RGBA');a=np.array(im)
if bg=='auto':bg='none' if a[...,3].min()<200 else ('black' if a[...,:3].mean()<80 else 'white')
if bg=='black':subprocess.run(['python3','tools/unblack.py',src,'/tmp/_nf.png'],check=True);a=np.array(Image.open('/tmp/_nf.png').convert('RGBA'))
elif bg=='white':subprocess.run(['python3','tools/unwhite.py',src,'/tmp/_nf.png','16','70'],check=True);a=np.array(Image.open('/tmp/_nf.png').convert('RGBA'))
cells=[];info=[]
for r in range(2):
  for c in range(3):
    x=a[r*512:(r+1)*512,c*512:(c+1)*512].copy();al=x[...,3];al[al<10]=0;cells.append(x)
    w=(al>100).sum(1);rows=np.nonzero(w>max(160,w.max()*.55))[0]
    cy=(al.astype(float).sum(1)*np.arange(512)).sum()/max(al.sum(),1)
    info.append((rows.max() if len(rows) else 400,cy))
if mode=='ground':ref=max(i[0] for i in info);sh=[ref-i[0] for i in info]
elif mode=='center':ref=int(np.mean([i[1] for i in info]));sh=[int(ref-i[1]) for i in info]
else:sh=[0]*6
out=[]
for x,s in zip(cells,sh):
  if s>0:x=np.concatenate([np.zeros((s,512,4),np.uint8),x[:512-s]],0)
  elif s<0:x=np.concatenate([x[-s:],np.zeros((-s,512,4),np.uint8)],0)
  if mode=='ground':x[min(511,ref+45):,:,3]=0   # 바닥 원 아래로 넘어온 아랫줄 그림 조각 지움
  m=np.ones((512,512),np.float32);k=np.linspace(0,1,10)
  m[:10,:]*=k[:,None];m[-10:,:]*=k[::-1][:,None];m[:,:10]*=k[None,:];m[:,-10:]*=k[::-1][None,:]
  x[...,3]=(x[...,3]*m).astype(np.uint8);out.append(x)
Image.fromarray(np.concatenate(out,1)).save(o6,quality=92,method=6)
print('배경',bg,'내린 칸',sh)
if mode=='ground':
  al=out[0][...,3].astype(float);w=(al>100).sum(1);rows=np.nonzero(w>max(160,w.max()*.55))[0]
  print('바닥 원 위·아래',rows.min(),rows.max(),'→ 가운데 cy %.3f'%(((rows.min()+rows.max())/2)/512))
subprocess.run(['python3','tools/tween.py',o6,'6',o21,'3','384'],check=True)
