"""여우신(kboss) 새 도트 시트 자르기 (2026-12-31 사용자 그림 5장).
python3 tools/kboss/cut.py 원본폴더  (s1 대기·s2 걷기·s3 발톱·s4 술법/맞음/그로기·face 얼굴 4개)
s2·s3 는 체크무늬 바탕(투명 아님) → foxmid/bg.py 의 unbg_char. 칸은 3×2(512), 덩어리를 가운데가 속한 칸으로 모음.
결과: /tmp/kb/cells/sN_i.png (잘라낸 투명 그림, 원본 크기)"""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..','foxmid'))
from bg import unbg_char
src=sys.argv[1];out='/tmp/kb/cells';os.makedirs(out,exist_ok=True)
for s in ['s1','s2','s3','s4']:
    im=Image.open(f'{src}/{s}.png')
    a=np.array(im.convert('RGBA'))
    if im.mode!='RGBA' or (a[...,3]<250).mean()<.05: a=unbg_char(np.array(im.convert('RGB')))
    al=a[...,3]>24;lab,n=nd.label(al,structure=np.ones((3,3)))
    H,W=al.shape;cw,ch=W//3,H//2;cells=[np.zeros_like(a) for _ in range(6)]
    for i,sl in enumerate(nd.find_objects(lab),1):
        m=lab[sl]==i;cnt=m.sum()
        if cnt<30:continue
        ys,xs=np.nonzero(m);cy=ys.mean()+sl[0].start;cx=xs.mean()+sl[1].start
        k=int(cy//ch)*3+min(2,int(cx//cw))
        blk=cells[k][sl];blk[m]=a[sl][m]
    for k,c in enumerate(cells):
        Image.fromarray(c).save(f'{out}/{s}_{k}.png')
print('ok')
