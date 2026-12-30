"""여우신 이펙트 9장(FX01~09, 2026-12-31 사용자) → assets/boss/kb_fx01~09.webp (한 줄로 이은 띠, 칸 수는 FXN).
python3 tools/kboss/fx.py 원본폴더(fx01.png~fx09.png)
흰·체크무늬 바탕 → foxmid/bg.py unbg(테두리 번짐 + 닫힌 흰 칸), 검은 바탕(FX03) → 밝기를 알파로(빛 그림이라 그대로 겹쳐 그려도 같게).
칸은 그림을 열·행으로 똑같이 나눔(원본 칸 안의 자리 그대로 → 장면이 흔들리지 않음). 긴 쪽 MAXW 로 줄임."""
import sys,os,numpy as np
from PIL import Image
sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..','foxmid'))
from bg import unbg
src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else 'assets/boss'
FXN={1:(4,2),2:(4,1),3:(4,2),4:(4,1),5:(3,2),6:(3,2),7:(4,1),8:(6,1),9:(6,1)}
MAXW={1:256,2:360,3:300,4:360,5:420,6:360,7:400,8:420,9:480}
ISL={5}   # 닫힌 흰 칸도 바탕으로 볼 시트(충격파 고리 안쪽)
for i,(c,r) in FXN.items():
    im=Image.open(f'{src}/fx0{i}.png');a=np.array(im.convert('RGBA'))
    if (a[...,3]<250).mean()<.05:
        rgb=a[...,:3].astype(np.float32)
        if rgb[:6,:6].mean()<40:   # 검은 바탕
            al=rgb.max(2);al=np.clip((al-6)/249,0,1);col=np.where(al[...,None]>.01,rgb/np.maximum(al[...,None],.01),0)
            a=np.dstack([np.clip(col,0,255),al*255]).astype(np.uint8)
        else:a=unbg(a[...,:3],islands=i in ISL)   # 여우불·봉인 폭발은 가운데 흰 빛이 닫힌 흰 칸이라 지우면 안 됨
    H,W=a.shape[:2];cw,ch=W//c,H//r;fr=[]
    for k in range(c*r):
        fr.append(a[(k//c)*ch:(k//c+1)*ch,(k%c)*cw:(k%c+1)*cw])
    s=min(1,MAXW[i]/max(cw,ch));fw,fh=round(cw*s),round(ch*s)
    st=Image.new('RGBA',(fw*len(fr),fh))
    for k,f in enumerate(fr):st.paste(Image.fromarray(f).resize((fw,fh),Image.LANCZOS),(k*fw,0))
    st.save(f'{out}/kb_fx0{i}.webp',quality=90,alpha_quality=95,method=6);print(i,len(fr),fw,fh)
