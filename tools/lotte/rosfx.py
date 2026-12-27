"""로젤리아 패턴 이펙트(스킬·궁극기 시트 맨 아래 줄 낱개 그림, 원본이 투명 PNG라 알파 그대로) → assets/lotte/boss/fx_*.webp"""
import sys, os
import numpy as np
from PIL import Image
SRC = sys.argv[1]; OUT = 'assets/lotte/boss'; os.makedirs(OUT, exist_ok=True)
J = {'03_skills': (912, 1020, [('star', 10, 190), ('streak', 190, 300), ('circle', 300, 430), ('horse', 430, 590), ('fire', 590, 800), ('bell', 805, 1000), ('balloon', 1005, 1112), ('dome', 1118, 1272), ('crystal', 1272, 1376), ('ribbon', 1376, 1532)]),
     '04_ult': (890, 1020, [('bigc', 0, 262), ('star2', 262, 426), ('fire2', 426, 645), ('swirl', 645, 892), ('carousel', 898, 1102), ('confetti', 1102, 1322), ('sparkle', 1322, 1536)])}
for nm, (y0, y1, L) in J.items():
    a = np.array(Image.open(f'{SRC}/{nm}.png').convert('RGBA'))
    for k, x0, x1 in L:
        s = a[y0:y1, x0:x1].copy(); al = s[..., 3]
        al[al < 8] = 0; s[..., 3] = al
        ys, xs = np.where(al > 0)
        s = s[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        im = Image.fromarray(s)
        im.save(f'{OUT}/fx_{k}.webp', lossless=True)
        print(k, im.size)
