"""롯데월드 묶음(2026-12-27 사용자 그림) 자르기 공용 함수.
흰 바탕은 가장자리에서 이어진 흰색만 지우고(안쪽 흰 옷·장갑은 남김), 그림 덩어리를 찾아 줄·칸 순서로 번호를 매긴다.
"""
import numpy as np
from PIL import Image
from scipy import ndimage as nd


def load(p):
    return np.array(Image.open(p).convert('RGBA'))


def bgmask(a, thr=236, sat=22):
    rgb = a[..., :3].astype(int)
    white = ((rgb.min(-1) >= thr) & (rgb.max(-1) - rgb.min(-1) < sat)) | (a[..., 3] < 16)
    lab, n = nd.label(white)
    edge = set(lab[0].tolist()) | set(lab[-1].tolist()) | set(lab[:, 0].tolist()) | set(lab[:, -1].tolist())
    edge.discard(0)
    return np.isin(lab, list(edge))


def clean(a, bg=None, halo=2, glow=False):
    """바탕 투명화. glow=True면 이펙트(빛 번짐)용: 흰색에 가까울수록 투명하게(밝은 빛이 흰 네모로 남지 않게)."""
    if bg is None:
        bg = bgmask(a)
    out = a.copy()
    rgb = out[..., :3].astype(np.float32)
    if glow:
        # 흰 바탕과의 거리로 알파를 만든다(빛나는 이펙트의 부드러운 가장자리를 살림)
        d = 255 - rgb.min(-1)
        al = np.clip(d * 2.2, 0, 255)
        # 알파를 줄인 만큼 색을 원래 색으로 되돌림(흰색과 섞였던 것 빼기)
        k = np.maximum(al / 255, 1e-3)[..., None]
        col = np.clip((rgb - 255 * (1 - k)) / k, 0, 255)
        out[..., :3] = col.astype(np.uint8)
        out[..., 3] = np.minimum(out[..., 3], al.astype(np.uint8))
        out[..., 3][bg & (al < 40)] = 0
    else:
        lite = (rgb.min(-1) >= 205) & (rgb.max(-1) - rgb.min(-1) < 30)
        near = nd.binary_dilation(bg, iterations=halo)
        out[..., 3] = np.where(bg | (near & lite), 0, out[..., 3])
    al = out[..., 3] > 20
    lab, n = nd.label(al)
    if n:
        sz = nd.sum(np.ones_like(lab), lab, range(1, n + 1))
        small = np.isin(lab, [i + 1 for i, s in enumerate(sz) if s < 30])
        out[..., 3][small] = 0
    out[..., 3][out[..., 3] <= 20] = 0
    return out


def blobs(a, join=8, minpx=2500, region=None):
    """그림 덩어리 상자 목록 [(y0,y1,x0,x1)] — 가까운 조각(이펙트 점·별)은 join 픽셀만큼 붙여서 한 덩어리로."""
    al = a[..., 3] > 20
    if region is not None:
        y0, y1, x0, x1 = region
        m = np.zeros_like(al); m[y0:y1, x0:x1] = al[y0:y1, x0:x1]; al = m
    lab, n = nd.label(nd.binary_dilation(al, iterations=join))
    out = []
    for i, sl in enumerate(nd.find_objects(lab)):
        if sl is None:
            continue
        if (al[sl] & (lab[sl] == i + 1)).sum() < minpx:
            continue
        out.append((sl[0].start, sl[0].stop, sl[1].start, sl[1].stop))
    return out


def rows(boxes, tol=0.5):
    """y 가운데로 줄을 나누고 줄마다 왼→오"""
    bs = sorted(boxes, key=lambda b: (b[0] + b[1]) / 2)
    R = []
    for b in bs:
        cy = (b[0] + b[1]) / 2; h = b[1] - b[0]
        if R and abs(cy - R[-1][0]) < h * tol:
            R[-1][1].append(b); R[-1][0] = np.mean([(c[0] + c[1]) / 2 for c in R[-1][1]])
        else:
            R.append([cy, [b]])
    return [sorted(r[1], key=lambda b: b[2]) for r in R]


def grid_cells(a, nr, nc):
    H, W = a.shape[:2]
    return [(int(r * H / nr), int((r + 1) * H / nr), int(c * W / nc), int((c + 1) * W / nc)) for r in range(nr) for c in range(nc)]


def crop(a, b, pad=2):
    y0, y1, x0, x1 = b
    H, W = a.shape[:2]
    return Image.fromarray(a[max(0, y0 - pad):min(H, y1 + pad), max(0, x0 - pad):min(W, x1 + pad)])


def sheet(frames, S, foot=None, scale=None, anchor='foot', fit=0.96):
    """프레임(Image 목록)을 S×S 칸 한 줄로. 모든 칸 같은 배율(scale, 없으면 가장 큰 프레임이 칸에 들어가게).
    anchor='foot': 발(아래 끝)을 foot(기본 S*0.95)에 맞추고 가로 가운데."""
    if scale is None:
        mh = max(f.height for f in frames); mw = max(f.width for f in frames)
        scale = min(S * fit / mh, S * fit / mw)
    if foot is None:
        foot = S * 0.95
    out = Image.new('RGBA', (S * len(frames), S), (0, 0, 0, 0))
    for k, f in enumerate(frames):
        g = f.resize((max(1, round(f.width * scale)), max(1, round(f.height * scale))), Image.LANCZOS)
        ox = k * S + (S - g.width) // 2
        oy = round(foot - g.height) if anchor == 'foot' else (S - g.height) // 2
        oy = max(0, oy)
        tile = Image.new('RGBA', (S, S), (0, 0, 0, 0))
        tile.paste(g, (ox - k * S, oy), g)
        out.paste(tile, (k * S, 0), tile)
    return out, scale


def contact(a, boxes, path, maxw=1600):
    """번호 붙인 확인용 그림"""
    from PIL import ImageDraw
    im = Image.fromarray(a).convert('RGBA')
    bg = Image.new('RGBA', im.size, (40, 90, 60, 255)); bg.alpha_composite(im)
    d = ImageDraw.Draw(bg)
    for i, (y0, y1, x0, x1) in enumerate(boxes):
        d.rectangle([x0, y0, x1, y1], outline=(255, 60, 60), width=2)
        d.text((x0 + 3, y0 + 2), str(i), fill=(255, 255, 0))
    if bg.width > maxw:
        bg = bg.resize((maxw, round(bg.height * maxw / bg.width)))
    bg.convert('RGB').save(path, quality=85)


def boxcut(a, boxes, minpx=12, rect=()):
    """대충 정한 상자마다: 가운데가 상자 안에 있는 조각들만 모아 자름(옆 그림 리본·이펙트가 섞이지 않게)."""
    al = a[..., 3] > 20
    lab, n = nd.label(al)
    objs = nd.find_objects(lab)
    cents = nd.center_of_mass(al, lab, range(1, n + 1))
    sizes = nd.sum(al, lab, range(1, n + 1))
    out = []
    for bi, (x0, x1, y0, y1) in enumerate(boxes):
        if bi in rect:
            sub = a[y0:y1, x0:x1].copy(); al2 = sub[..., 3] > 20
            ys, xs = np.where(al2); out.append(Image.fromarray(sub[ys.min():ys.max() + 1, xs.min():xs.max() + 1])); continue
        ids = [i for i in range(n) if sizes[i] >= minpx and x0 <= cents[i][1] < x1 and y0 <= cents[i][0] < y1]
        if not ids:
            out.append(None); continue
        m = np.isin(lab, [i + 1 for i in ids])
        ys, xs = np.where(m)
        sub = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy()
        sub[..., 3] = np.where(m[ys.min():ys.max() + 1, xs.min():xs.max() + 1], sub[..., 3], 0)
        out.append(Image.fromarray(sub))
    return out
