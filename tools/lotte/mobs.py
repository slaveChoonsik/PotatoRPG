"""롯데월드 퍼레이드 몹 2종(EP.09 에셋 a1 맨 아랫줄: 보라 퍼레이드 댄서·드러머, 서기/동작 2칸) → assets/lotte/m_*.png (120칸)"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from cutlib import *
a = clean(load(sys.argv[1]))
C = grid_cells(a, 4, 6)
OUT = 'assets/lotte'; os.makedirs(OUT, exist_ok=True)
for nm, ids in (('dancer', (20, 21)), ('drum', (22, 23))):
    fr = [boxcut(a, [(C[i][2], C[i][3], C[i][0], C[i][1])])[0] for i in ids]
    S = 120; sc = S * .9 / max(f.height for f in fr)
    sh, _ = sheet(fr, S, foot=S * .97, scale=sc)
    sh.save(f'{OUT}/m_{nm}.png')
    fr[0].save(f'{OUT}/m_{nm}_full.png')
    print(nm, sh.size)
