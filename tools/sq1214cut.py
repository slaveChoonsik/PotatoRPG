"""서브퀘 #13·#14·#15 그림 따기 (사용자가 보낸 시트 → 투명 배경 PNG)
python3 tools/sq1214cut.py 스태프시트.png 베레모시트.png 감자스프.png 단검시트.png
- 알파 64 미만(붉은·노란 번짐 테두리)은 지우고, 작은 부스러기 조각은 버린다
- 별 줄(★★★★)은 잘라 내는 범위 밖에 둔다"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

def cut(src, box, out, minpx=120, pad=6, maxw=None, big=False, clear=()):
    im = np.array(Image.open(src).convert('RGBA'))
    for cx0, cy0, cx1, cy1 in clear:  # 옆에 붙은 작은 그림·별 줄 자리 비우기
        im[cy0:cy1, cx0:cx1, 3] = 0
    x0, y0, x1, y1 = box
    c = im[y0:y1, x0:x1].copy()
    a = c[..., 3]
    a[a < 64] = 0
    lab, n = ndimage.label(a > 0, structure=np.ones((3, 3)))
    if n:
        sz = ndimage.sum(np.ones_like(a), lab, range(1, n + 1))
        keep = np.zeros(n + 1, bool)
        keep[1:] = sz >= minpx
        if big:  # 가장 큰 덩어리(+그 근처 조각)만: 옆의 작은 그림·별 줄 제외
            keep[1:] &= sz >= sz.max() * .02
            ys0, xs0 = np.nonzero(lab == (np.argmax(sz) + 1))
            for k in range(1, n + 1):
                yy, xx = np.nonzero(lab == k)
                if keep[k] and (xx.min() > xs0.max() + 4 or yy.min() > ys0.max() + 4):
                    keep[k] = False
        a[~keep[lab]] = 0
    c[..., 3] = a
    c[a == 0, :3] = 0
    ys, xs = np.nonzero(a)
    c = c[max(0, ys.min() - pad):ys.max() + pad + 1, max(0, xs.min() - pad):xs.max() + pad + 1]
    o = Image.fromarray(c)
    if maxw and o.width > maxw:
        o = o.convert('RGBa').resize((maxw, round(o.height * maxw / o.width)), Image.LANCZOS).convert('RGBA')
    o.save(out, optimize=True)
    print(out, o.size)

st, be, so, dg = sys.argv[1:5]
D = 'assets/sq/sq1314/'
cut(st, (150, 0, 960, 1024), D + 'staff.png', maxw=520)
cut(st, (1090, 230, 1350, 645), D + 'staff_ic.png')
cut(be, (120, 0, 990, 580), D + 'beret.png', maxw=520)
cut(be, (1080, 170, 1430, 440), D + 'beret_ic.png')
cut(so, (0, 0, 10000, 10000), D + 'soup.png', maxw=360)
cut(dg, (120, 20, 1200, 975), D + 'dagger.png', maxw=520, big=True, clear=[(975, 440, 1536, 1024)])
cut(dg, (980, 430, 1440, 840), D + 'dagger_ic.png')
