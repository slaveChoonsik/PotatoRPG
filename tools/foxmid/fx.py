"""홍련 여우무녀 이펙트·동작 시트 바탕 지우기 (2026-12-30 사용자 그림 7장)
사용: python3 tools/foxmid/fx.py 원본폴더   → 원본폴더/<이름>_t.png (투명), 그다음 tools/foxmid/pack.py"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import bg
S=sys.argv[1]
def cells(a,f,cols=4,rows=2):
    H,W=a.shape[:2];out=np.zeros((H,W,4),np.uint8)
    for r in range(rows):
        for c in range(cols):
            y0,y1,x0,x1=r*H//rows,(r+1)*H//rows,c*W//cols,(c+1)*W//cols;out[y0:y1,x0:x1]=f(a[y0:y1,x0:x1],r,c)
    return out
def save(n,o):Image.fromarray(o).save(f'{S}/{n}_t.png')
ld=lambda n:np.array(Image.open(f'{S}/{n}.png').convert('RGBA'))
# 투명으로 온 것(알파 40 미만 찌꺼기만)
for n in ['swing','bloom','ring']:
    a=ld(n);a[...,3]=np.where(a[...,3]<40,0,a[...,3]);save(n,a)
# 흰·체크무늬 바탕으로 온 캐릭터
for n in ['hurt','shot']:save(n,cells(ld(n)[...,:3],lambda c,r,k:bg.unbg_char(c)))
# 이펙트: 여우불(심지는 그대로)
save('orb',bg.unbg_fx(ld('orb')[...,:3]))
# 부적: 둘레가 분홍인 닫힌 흰 칸 = 빛 안의 빈틈(첫 장은 바탕 → 투명), 종이·불꽃 심지(둘레가 노르스름)는 남김
pk=lambda c:c[1]-c[2]<15
def tal(c,r,k):
    o=bg.unbg_fx(c,pocket=pk,pa=0 if (r,k)==(0,0) else 1)
    if r==0 and k>0:bg.hullfill(o,(0,0,o.shape[1],o.shape[0]))
    return o
save('tal',bg.fillholes(cells(ld('tal')[...,:3],tal)))
print('ok')
