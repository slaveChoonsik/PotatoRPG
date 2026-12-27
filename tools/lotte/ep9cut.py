"""EP.09 그림(2026-12-27 사용자): 컷신 6장 + 에셋 시트 → assets/ep9/
사용: python3 tools/lotte/ep9cut.py /home/claude/ep9
 cg1 교실(똑같은 학생들) cg2 웃는 사람들 cg3 로젤리아 등장 cg4 로젤리아 소멸 cg5 도야 연구 cg6 도야 마법진
 a6 → it_device(정상화의 마법 도구) it_core(정상화의 핵심 매개체) / a3 국어교사 얼굴 t_face / a5 도야 연구복 16칸 dy9.webp + 얼굴 4"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from cutlib import *
B = sys.argv[1]; OUT = 'assets/ep9'; os.makedirs(OUT, exist_ok=True)
for i in range(1, 7):
    Image.open(f'{B}/cg/cg{i}.png').convert('RGB').save(f'{OUT}/cg{i}.webp', quality=90)
def keep(a):  # 원본이 투명 PNG → 알파 그대로, 작은 찌꺼기만 지움
    a = a.copy(); al = a[..., 3]; al[al < 10] = 0; return a
a6 = keep(load(f'{B}/assets/a6.png'))
H6, W6 = a6.shape[:2]; cw = W6 / 4; rh = H6 / 3
BX = {'it_device': (0, cw, 0, rh), 'it_core': (2 * cw, 3 * cw, 0, rh), 'desk': (0, cw, rh, 2 * rh), 'desk_items': (cw, 2 * cw, rh, 2 * rh),
      'circle_on': (0, 390, 2 * rh, H6), 'circle_crack': (385, 775, 2 * rh, H6), 'circle_off': (770, 1150, 2 * rh, H6)}
for nm, (x0, x1, y0, y1) in BX.items():
    im = boxcut(a6, [(x0, x1, y0, y1)], minpx=20)[0]; im.save(f'{OUT}/{nm}.webp', lossless=True); print(nm, im.size)
# 국어교사: a3 맨 아랫줄 4·5·6번째(서기·외침·주저앉음) → 얼굴은 서 있는 그림 머리
a3 = keep(load(f'{B}/assets/a3.png')); C = grid_cells(a3, 4, 6)
tch = [boxcut(a3, [(C[i][2], C[i][3], C[i][0], C[i][1])])[0] for i in (21, 22, 23)]
S = 200; sc = S * .88 / tch[0].height
sh, _ = sheet(tch, S, foot=S * .97, scale=sc); sh.save(f'{OUT}/teacher.webp', lossless=True)
t0 = tch[0]; w, h = t0.size; f = t0.crop((0, 0, w, int(h * .62))); s = max(f.size); sq = Image.new('RGBA', (s, s)); sq.paste(f, ((s - f.width) // 2, s - f.height), f); sq.resize((192, 192), Image.LANCZOS).save(f'{OUT}/t_face.png')
t1 = tch[1]; w, h = t1.size; f = t1.crop((0, 0, int(w * .8), int(h * .62))); s = max(f.size); sq = Image.new('RGBA', (s, s)); sq.paste(f, ((s - f.width) // 2, s - f.height), f); sq.resize((192, 192), Image.LANCZOS).save(f'{OUT}/t_face2.png')
# 학생들(교실 장면 배경용 아님, 필요할 때 쓰도록 보관)
# 도야 연구복 a5: 4×4 (1줄 책 읽기 · 2줄 지팡이 · 3줄 마법 · 4줄 얼굴)
a5 = keep(load(f'{B}/assets/a5.png')); C5 = grid_cells(a5, 4, 4)
dy = [boxcut(a5, [(c[2], c[3], c[0], c[1])])[0] for c in C5[:12]]
S2 = 300; sc2 = S2 * .78 / max(f.height for f in dy[4:8])
sh2, _ = sheet(dy, S2, foot=S2 * .97, scale=sc2); sh2.save(f'{OUT}/dy9.webp', lossless=True)
for i, c in enumerate(C5[12:]):
    f = boxcut(a5, [(c[2], c[3], c[0], c[1])])[0]; s = max(f.size); sq = Image.new('RGBA', (s, s)); sq.paste(f, ((s - f.width) // 2, s - f.height), f); sq.resize((192, 192), Image.LANCZOS).save(f'{OUT}/dyf{i}.png')
print('ok')
