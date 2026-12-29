"""몹 시트(6줄, 줄마다 큰 그림 1 + 동작 10칸: 대기 4 · 공격 4 · 놀람 1 · 맞음 1, 흰 바탕) → 120px 칸 9개 strip
칸: 0~3 대기·걷기, 4~7 공격(이펙트가 칸을 넘으면 앞 칸 그림), 8 맞음 + _full.png(큰 그림)
  (N9=1: 대기 4 · 공격 3 · 놀람 · 맞음 = 9칸 시트, 2026-12-29 연세탈모의원)
사용: python3 tools/mob10cut.py 시트.png 출력폴더 이름1,이름2,...(6개)  (2026-12-29 꿈결 정원·연모의 저택 몹)"""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'lotte'))
from cutlib import load, clean
SRC, OUT, NAMES = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
os.makedirs(OUT, exist_ok=True)
a = clean(load(SRC)); al = a[..., 3] > 20; H, W = al.shape
# 줄 나누기: 가로 투영이 비는 곳
rows = al.any(1); lab, n = nd.label(rows)
bands = [(s[0].start, s[0].stop) for s in nd.find_objects(lab) if s[0].stop - s[0].start > 60]
if len(bands) != 6:
    # 붙은 줄은 높이로 고르게 자름
    bands = [(int(i * H / 6), int((i + 1) * H / 6)) for i in range(6)]
print('rows', bands)
def comps(y0, y1, join):
    m = np.zeros_like(al); m[y0:y1] = al[y0:y1]
    l, k = nd.label(nd.binary_dilation(m, iterations=join) & (np.pad(m, 0) | True))
    out = []
    for i, sl in enumerate(nd.find_objects(l)):
        if sl is None: continue
        mm = (l[sl] == i + 1) & m[sl]
        if mm.sum() < 300: continue
        ys, xs = np.where(mm)
        out.append(dict(x0=sl[1].start, x1=sl[1].stop, y0=sl[0].start, y1=sl[0].stop, n=int(mm.sum()), cx=sl[1].start + xs.mean(), lab=(l, i + 1)))
    return sorted(out, key=lambda c: c['cx'])
# 기준 칸 자리: 큰 그림 다음 10칸이 또렷하게 나뉜 줄들의 평균
allc = [comps(y0, y1, 4) for y0, y1 in bands]
NF = 9 if os.environ.get('N9') else 10
anc = None
for C in allc:
    body = [c for c in C if c['n'] > 1500]
    if len(body) == NF + 1:
        xs = [c['cx'] for c in body[1:]]
        anc = xs if anc is None else [(p + q) / 2 for p, q in zip(anc, xs)]
print('anchors', None if anc is None else [int(v) for v in anc])
S = 120; FOOT = 116
NF = len(anc)
def put(strip, i, p, s, bx):
    q = Image.fromarray(p).resize((max(1, round(p.shape[1] * s)), max(1, round(p.shape[0] * s))), Image.LANCZOS)
    w, h = q.size; ox = int(round(S / 2 - bx * s)); oy = FOOT - h
    if ox < 1 or ox + w > S - 1 or oy < 1: return False
    strip.alpha_composite(q, (i * S + ox, oy)); return True
sp = np.median(np.diff(anc[:4])); bnd = [anc[0] - sp / 2] + [(anc[j] + anc[j + 1]) / 2 for j in range(NF - 1)] + [W]
for r, (y0, y1) in enumerate(bands):
    C = comps(y0, y1, 2)
    M = [np.zeros(al.shape, bool) for _ in range(NF)]; P = np.zeros(al.shape, bool); BODY = [None] * NF
    for c in C:
        cm = (c['lab'][0] == c['lab'][1]) & al
        if c['x1'] <= bnd[0] + 10 or c['cx'] < bnd[0]: P |= cm; continue
        if c['x1'] - c['x0'] < sp * 1.3:
            j = min(range(NF), key=lambda j: abs(anc[j] - c['cx'])); M[j] |= cm
            if BODY[j] is None or c['n'] > BODY[j][1]: BODY[j] = (cm, c['n'])
        else:
            for j in range(NF):
                part = cm.copy(); part[:, :int(bnd[j])] = False; part[:, int(bnd[j + 1]):] = False
                if part.sum() > 200:
                    M[j] |= part
                    if BODY[j] is None or part.sum() > BODY[j][1]: BODY[j] = (part, int(part.sum()))
    frames = []
    for j in range(NF):
        m = M[j]
        if m.sum() < 400: frames.append(None); continue
        ys, xs = np.where(m); bx_ = np.where(BODY[j][0])[1]; bxc = (np.percentile(bx_, 10) + np.percentile(bx_, 90)) / 2
        p = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy(); p[..., 3] = np.where(m[ys.min():ys.max() + 1, xs.min():xs.max() + 1], p[..., 3], 0)
        frames.append((p, bxc - xs.min(), 0))
    ys, xs = np.where(P); portrait = dict(y0=ys.min(), y1=ys.max() + 1, x0=xs.min(), x1=xs.max() + 1, m=P)
    F = {j: [1] if frames[j] else [] for j in range(NF)}
    idle = [f for f in frames[:4] if f]
    ih = max(f[0].shape[0] for f in idle); iw = max(f[0].shape[1] for f in idle)
    s = min(84 / ih, 104 / iw)
    order = [0, 1, 2, 3, 4, 5, 6, 7, 9] if NF == 10 else [0, 1, 2, 3, 4, 5, 6, 6, 8]  # N9: 공격 3칸이면 마지막 공격 칸을 한 번 더
    strip = Image.new('RGBA', (S * len(order), S), (0, 0, 0, 0)); last = None
    for i, j in enumerate(order):
        f = frames[j] or last or next(x for x in frames if x)
        ok = put(strip, i, f[0], s, f[1])
        if not ok:
            # 이펙트가 칸을 넘음: 몸만 남기고 다시, 그래도 안 되면 앞 칸
            if last is not None: put(strip, i, last[0], s, last[1]); f = last
        last = f if j < 8 else last
    nm = NAMES[r]
    strip.save(f'{OUT}/{nm}.png')
    p = a[portrait['y0']:portrait['y1'], portrait['x0']:portrait['x1']].copy()
    mm = portrait['m'][portrait['y0']:portrait['y1'], portrait['x0']:portrait['x1']]
    p[..., 3] = np.where(mm, p[..., 3], 0)
    im = Image.fromarray(p); k = min(150 / im.width, 150 / im.height); im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).save(f'{OUT}/{nm}_full.png')
    print(nm, 'scale', round(s, 3), 'frames', [len(F[j]) for j in range(NF)])
