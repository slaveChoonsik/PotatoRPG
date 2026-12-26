"""서브퀘 #34 낯선 대머리 그림 자르기.
사용: python3 tools/sq34cut.py 표정시트.png 전신시트.png
 - 표정 시트(2줄×4칸, 머리+어깨)  → assets/sq/sq34/f0~7.png (128×128, 어깨 잘린 선이 아래 끝)
 - 전신 시트(4줄×4칸: 포즈 12 + 오른쪽 걷기 4) → assets/sq/sq34/bald.webp (240×200 칸 16개, 키 164·발 192 = #29 대머리와 같은 크기)
흰 바탕은 가장자리에서 이어진 흰색만 지운다(안쪽 흰 티셔츠·말풍선 효과는 남김).
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd

OUT = 'assets/sq/sq34'

def bgmask(a, sides=(1, 1, 1, 1), thr=232):
    """가장자리에서 이어진 흰색(밝고 채도 낮음) = 바탕. sides = 위,아래,왼,오른쪽에서 시작할지"""
    rgb = a[..., :3].astype(int)
    white = (rgb.min(-1) >= thr) & (rgb.max(-1) - rgb.min(-1) < 18)
    if a.shape[-1] == 4:
        white |= a[..., 3] < 16
    lab, n = nd.label(white)
    seeds = set()
    t, b, l, r = sides
    if t: seeds |= set(lab[0, :].tolist())
    if b: seeds |= set(lab[-1, :].tolist())
    if l: seeds |= set(lab[:, 0].tolist())
    if r: seeds |= set(lab[:, -1].tolist())
    seeds.discard(0)
    bg = np.isin(lab, list(seeds))
    return bg

def clean(a, bg):
    """바탕을 투명하게. 바탕에 닿은 연한 테두리(흰 번짐)도 지움"""
    out = a.copy()
    if out.shape[-1] == 3:
        out = np.dstack([out, np.full(out.shape[:2], 255, np.uint8)])
    rgb = out[..., :3].astype(int)
    lite = (rgb.min(-1) >= 200) & (rgb.max(-1) - rgb.min(-1) < 30)
    near = nd.binary_dilation(bg, iterations=2)
    kill = bg | (near & lite)
    out[..., 3] = np.where(kill, 0, out[..., 3])
    # 작은 부스러기(점 몇 개) 지우기
    lab, n = nd.label(out[..., 3] > 0)
    if n:
        sz = nd.sum(np.ones_like(lab), lab, range(1, n + 1))
        for i, s in enumerate(sz, 1):
            if s < 25:
                out[..., 3][lab == i] = 0
    return out

def faces(path):
    im = np.array(Image.open(path).convert('RGBA'))
    H, W = im.shape[:2]
    rgb = im[..., :3].astype(int)
    ink = ~((rgb.min(-1) >= 232) & (rgb.max(-1) - rgb.min(-1) < 18)) & (im[..., 3] >= 16)
    # 줄·칸 경계: 그림이 없는 가로·세로 띠
    rows = ink.sum(1) > 4; cols = ink.sum(0) > 4
    def bands(v):
        seg = []; s = None
        for i, x in enumerate(v):
            if x and s is None: s = i
            if not x and s is not None:
                if i - s > 40: seg.append((s, i))
                s = None
        if s is not None: seg.append((s, len(v)))
        return seg
    rb = bands(rows); cb = bands(cols)
    print('face rows', rb, 'cols', cb)
    k = 0
    for (y0, y1) in rb:
        for (x0, x1) in cb:
            a = im[y0:y1, x0:x1]
            bg = bgmask(a, sides=(1, 0, 1, 1))
            a = clean(a, bg)
            bb = Image.fromarray(a).getbbox()
            c = Image.fromarray(a).crop(bb)
            w, h = c.size; s = max(w, h)
            sq = Image.new('RGBA', (s, s), (0, 0, 0, 0))
            sq.paste(c, ((s - w) // 2, s - h))  # 어깨 잘린 선을 아래 끝에
            sq = sq.resize((128, 128), Image.LANCZOS)
            sq.save(f'{OUT}/f{k}.png')
            k += 1
    print('faces', k)

def body(path):
    im = np.array(Image.open(path).convert('RGBA'))
    bg = bgmask(im)
    a = clean(im, bg)
    alpha = a[..., 3] > 0
    lab, n = nd.label(nd.binary_dilation(alpha, iterations=6))
    objs = nd.find_objects(lab)
    sizes = nd.sum(alpha, lab, range(1, n + 1))
    big = [i for i in range(n) if sizes[i] > 3000]
    cent = []
    for i in big:
        sl = objs[i]
        cent.append(((sl[0].start + sl[0].stop) / 2, (sl[1].start + sl[1].stop) / 2, i))
    print('big parts', len(cent))
    # 4줄로 나누고 줄마다 왼→오
    cent.sort()
    rowsC = [sorted(cent[r * 4:(r + 1) * 4], key=lambda t: t[1]) for r in range(4)]
    CW, CH, TALL, FOOT = 240, 200, 164, 192
    # 모든 칸에 같은 배율: 몸(효과 빼고) 키 기준. 서 있는 첫 칸 키로 정함
    frames = []
    for r in rowsC:
        for (_, _, i) in r:
            sl = objs[i]
            m = (lab[sl] == i + 1) & alpha[sl]
            sub = a[sl].copy(); sub[..., 3] = np.where(m, sub[..., 3], 0)
            frames.append(Image.fromarray(sub))
    # 키 = 발바닥까지 높이. 효과(노란 표시)가 머리 위에 있으면 키가 커지므로, 피부색 맨 위 ~ 맨 아래로 잼
    def bodyH(f):
        x = np.array(f); rgb = x[..., :3].astype(int)
        skin = (x[..., 3] > 0) & (rgb[..., 0] > 200) & (rgb[..., 1] > 150) & (rgb[..., 1] < 215) & (rgb[..., 2] > 130) & (rgb[..., 2] < 195)
        ys = np.where(skin.any(1))[0]; ya = np.where((x[..., 3] > 0).any(1))[0]
        return ya[-1] - ys[0], ys[0]
    h0, _ = bodyH(frames[0])
    sc = TALL / h0
    sheet = Image.new('RGBA', (CW * len(frames), CH), (0, 0, 0, 0))
    for k, f in enumerate(frames):
        x = np.array(f); al = x[..., 3] > 0
        ys = np.where(al.any(1))[0]
        # 몸 가로 가운데: 아래쪽 절반(다리·몸통) 가운데
        _, top = bodyH(f)
        lower = al[top + (ys[-1] - top) // 2:]
        xs = np.where(lower.any(0))[0]
        cx = (xs[0] + xs[-1]) / 2
        g = f.resize((max(1, round(f.width * sc)), max(1, round(f.height * sc))), Image.LANCZOS)
        ox = round(k * CW + CW / 2 - cx * sc)
        oy = round(FOOT - ys[-1] * sc)
        sheet.alpha_composite(g, (max(k * CW, ox), max(0, oy)) if False else (0, 0), ) if False else sheet.paste(g, (ox, oy), g)
    # 칸 밖으로 넘친 부분이 옆 칸에 들어가지 않았는지 검사
    sa = np.array(sheet)[..., 3]
    for k in range(len(frames)):
        for edge in (k * CW, k * CW + CW - 1):
            if 0 <= edge < sa.shape[1] and sa[:, edge].max() > 0:
                print('경고: 칸', k, '가장자리에 그림이 닿음', edge)
    sheet.save(f'{OUT}/bald.webp', lossless=True)
    print('body frames', len(frames), 'scale', round(sc, 3))

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    faces(sys.argv[1]); body(sys.argv[2])
