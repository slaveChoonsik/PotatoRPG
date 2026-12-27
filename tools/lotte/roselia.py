"""보스 로젤리아(2026-12-27 사용자 시트) → assets/lotte/boss/ros.webp(160칸) + 얼굴 f0~15 + 소멸 16칸
사용: python3 tools/lotte/roselia.py /home/claude/lotte/src /home/claude/ep9/assets
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from cutlib import *
SRC, EA = sys.argv[1], sys.argv[2]
OUT = 'assets/lotte/boss'; os.makedirs(OUT, exist_ok=True)
a = clean(load(SRC + '/02_sheet.png'))
R = [  # (y0,y1, [x 경계들])
    (0, 138, [520, 664, 812, 960, 1108, 1256, 1404]),
    (138, 282, [488, 666, 814, 960, 1110, 1260, 1414]),
    (282, 425, [488, 616, 750, 884, 1020, 1052, 1182, 1300, 1412, 1532]),
    (428, 578, [452, 586, 700, 818, 952, 972, 1100, 1210, 1316, 1532]),
    (578, 728, [398, 546, 700, 846, 978, 998, 1142, 1266, 1392, 1532]),
    (728, 892, [328, 470, 614, 736, 896, 900, 1046, 1186, 1336, 1532]),
]
boxes = []
for y0, y1, xs in R:
    for i in range(len(xs) - 1):
        if xs[i + 1] - xs[i] < 40: continue
        boxes.append((xs[i], xs[i + 1], y0, y1))
fr = boxcut(a, boxes, rect={29, 30})
print(len(fr), [None if f is None else f.size for f in fr])
# 칸 순서: 0~5 대기 · 6~11 걷기 · 12~15 신남 · 16~19 눈감고 웃음 · 20~23 별 던지기 준비 · 24~27 별 쏘기 · 28~31 지팡이 휘두르기 · 32~35 돌진 · 36~39 빙글 · 40~43 쓰러짐
fr = [f for f in fr if f is not None]
fr[27] = fr[27].crop((0, 0, 140, fr[27].height))  # 날아가는 별은 패턴 그림이 따로 그림
S = 200
# 배율: 대기 첫 칸 키 = 128px(160칸의 80%와 같은 픽셀 크기, 게임에서 ROSK=1.25배로 키워 그림)
sc = 128 / fr[0].height
sh, _ = sheet(fr, S, foot=S * .96, scale=sc)
sh.save(OUT + '/ros.webp', lossless=True)
# 넘침 확인
import numpy as np
al = np.array(sh)[..., 3]
for k in range(len(fr)):
    for e in (k * S, k * S + S - 1):
        if al[:, e].max() > 0: print('칸 가장자리 닿음', k)
    if al[:2, k * S:(k + 1) * S].max() > 0: print('칸 위 닿음', k)
# 전신 그림(왼쪽 큰 그림) = 보스 소개·체력바 얼굴용
big = boxcut(a, [(0, 490, 0, 900)])[0]
big.save(OUT + '/ros_full.png')
# 얼굴 16
fa = load(SRC + '/01_faces.png'); H, W = fa.shape[:2]
fa = clean(fa)
for i, b in enumerate(grid_cells(fa, 4, 4)):
    f = boxcut(fa, [(b[2], b[3], b[0], b[1])], minpx=8)[0]
    w, h = f.size; s = max(w, h)
    sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(f, ((s - w) // 2, s - h), f)
    sq.resize((192, 192), Image.LANCZOS).save(f'{OUT}/f{i}.png')
# 소멸 16칸(4×4)
da = clean(load(EA + '/a2.png'), glow=False)
H, W = da.shape[:2]
fr2 = []
for b in grid_cells(da, 4, 4):
    f = boxcut(da, [(b[2], b[3], b[0], b[1])], minpx=4)[0]
    fr2.append(f if f else Image.new('RGBA', (4, 4)))
sc2 = sc * fr[0].height / fr2[0].height * (fr2[0].height / fr[0].height)  # 같은 키로
sh2, _ = sheet(fr2, S, foot=S * .96, scale=sc2)
sh2.save(OUT + '/ros_die.webp', lossless=True)
print('ok', sh.size, sh2.size)
