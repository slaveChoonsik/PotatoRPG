"""보스·영웅 시트(흰 바탕, 그림이 줄·칸으로 놓인 것) → 같은 크기 칸 strip
사용: python3 tools/bosscut.py 시트.png 출력.png 칸 키높이 '줄:칸,줄:칸,...' [join]
  키높이 = 칸 안에서 기준 그림(첫 번째로 고른 칸)의 높이(px). 모든 칸은 같은 배율.
  발밑은 칸 아래 3%, 가로 가운데는 그림 아래쪽 40%(다리)의 가운데.
  '목록'만 쓰면(4번째 인자 list) 줄·칸 번호와 상자만 출력."""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'lotte'))
from cutlib import load, clean
src = sys.argv[1]; a = clean(load(src)); al = a[..., 3] > 20
join = int(sys.argv[6]) if len(sys.argv) > 6 else 10
l, n = nd.label(nd.binary_dilation(al, iterations=join))
B = []
for i, sl in enumerate(nd.find_objects(l)):
    m = (l[sl] == i + 1) & al[sl]
    if m.sum() < 1500: continue
    B.append(dict(y0=sl[0].start, y1=sl[0].stop, x0=sl[1].start, x1=sl[1].stop, i=i + 1, n=int(m.sum())))
# 줄 묶기: 세로 가운데가 가까운 것끼리
B.sort(key=lambda b: (b['y0'] + b['y1']) / 2); rows = []
for b in B:
    cy = (b['y0'] + b['y1']) / 2
    if rows and abs(cy - rows[-1][-1]['cy']) < (b['y1'] - b['y0']) * .35: rows[-1].append(dict(b, cy=cy))
    else: rows.append([dict(b, cy=cy)])
for r in rows: r.sort(key=lambda b: b['x0'])
if sys.argv[4] == 'list':
    for ri, r in enumerate(rows): print(ri, [(c, b['x0'], b['y0'], b['x1'] - b['x0'], b['y1'] - b['y0']) for c, b in enumerate(r)])
    sys.exit()
out, S, H = sys.argv[2], int(sys.argv[3]), float(sys.argv[4])
GRID = None
if sys.argv[5].startswith('g'):
    g, lst = sys.argv[5][1:].split(':'); gc, gr = map(int, g.split('x')); GRID = (gc, gr)
    pick = [(int(t) // gc, int(t) % gc) for t in lst.split(',')]
elif sys.argv[5].startswith('b'):
    BOX = [tuple(map(int, t.split(','))) for t in sys.argv[5][1:].split(';')]; pick = [(-1, i) for i in range(len(BOX))]
else: pick = [tuple(map(int, t.split(':'))) for t in sys.argv[5].split(',')]
def piece(b):
    m = (l[b['y0']:b['y1'], b['x0']:b['x1']] == b['i']) & al[b['y0']:b['y1'], b['x0']:b['x1']]
    p = a[b['y0']:b['y1'], b['x0']:b['x1']].copy(); p[..., 3] = np.where(m, p[..., 3], 0)
    ys, xs = np.where(m); low = xs[ys > ys.max() - (ys.max() - ys.min()) * .4]
    return p, (np.percentile(low, 5) + np.percentile(low, 95)) / 2, ys.max()
def cellb(r, c):
    Hh, Ww = al.shape; y0, y1, x0, x1 = int(r * Hh / GRID[1]), int((r + 1) * Hh / GRID[1]), int(c * Ww / GRID[0]), int((c + 1) * Ww / GRID[0])
    m = np.zeros(al.shape, bool); m[y0:y1, x0:x1] = al[y0:y1, x0:x1]; ys, xs = np.where(m)
    return dict(y0=ys.min(), y1=ys.max() + 1, x0=xs.min(), x1=xs.max() + 1, m=m)
_pc = piece
def piece(b):
    if 'm' not in b: return _pc(b)
    m = b['m'][b['y0']:b['y1'], b['x0']:b['x1']]; p = a[b['y0']:b['y1'], b['x0']:b['x1']].copy(); p[..., 3] = np.where(m, p[..., 3], 0)
    # 가운데: 가장 큰 덩어리(몸)의 아래쪽
    lb, k_ = nd.label(m); big = np.argmax(nd.sum(m, lb, range(1, k_ + 1))) + 1; mb = lb == big
    ys, xs = np.where(mb); low = xs[ys > ys.max() - (ys.max() - ys.min()) * .4]
    return p, (np.percentile(low, 5) + np.percentile(low, 95)) / 2, ys.max()
def boxb(i):
    x0, y0, x1, y1 = BOX[i]; m = np.zeros(al.shape, bool); m[y0:y1, x0:x1] = al[y0:y1, x0:x1]; ys, xs = np.where(m)
    return dict(y0=ys.min(), y1=ys.max() + 1, x0=xs.min(), x1=xs.max() + 1, m=m)
get = (lambda r, c: cellb(r, c)) if GRID else (lambda r, c: boxb(c)) if sys.argv[5].startswith('b') else (lambda r, c: rows[r][c])
first = get(*pick[0]); p0, _, yb = piece(first)
if len(sys.argv) > 7: k = float(sys.argv[7])
if len(sys.argv) <= 7: k = H / (np.ptp(np.where(p0[..., 3] > 20)[0]) + 1)
strip = Image.new('RGBA', (S * len(pick), S), (0, 0, 0, 0)); cut = 0
for i, (r, c) in enumerate(pick):
    p, cx, ymax = piece(get(r, c)); q = Image.fromarray(p).resize((max(1, round(p.shape[1] * k)), max(1, round(p.shape[0] * k))), Image.LANCZOS)
    ox = int(round(S / 2 - cx * k)); oy = int(round(S * .97 - ymax * k))
    if ox < 0 or oy < 0 or ox + q.width > S: cut += 1
    cell = Image.new('RGBA', (S, S)); cell.alpha_composite(q, (0, 0), (max(0, -ox), max(0, -oy))) if False else None
    tmp = Image.new('RGBA', (S * 3, S * 3)); tmp.alpha_composite(q, (ox + S, oy + S)); strip.alpha_composite(tmp.crop((S, S, 2 * S, 2 * S)), (i * S, 0))
if os.environ.get('FLIP'):
    for i in range(len(pick)): c_ = strip.crop((i * S, 0, (i + 1) * S, S)).transpose(Image.FLIP_LEFT_RIGHT); strip.paste(c_, (i * S, 0))
strip.save(out); print(out, strip.size, 'cut', cut, 'k', round(k, 4))
