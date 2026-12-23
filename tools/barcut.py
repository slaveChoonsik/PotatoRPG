"""제련소 금속 그림 만들기 (구리괴·금괴·은괴).

철괴 그림(assets/forge/oreing.png 오른쪽 칸)의 밝기를 금속 색으로 다시 칠해서 괴 아이콘을 만든다.
알파(누끼)는 철괴 그림 그대로 쓴다.

만드는 것
  assets/forge/oreing2.png  128px 칸 8개: 철광석·철괴·구리광석·구리괴·금광석·금괴·은광석·은괴 (제련소 칸 그림)
  assets/i/cbar.png, gbar.png, sbar.png  128px (시설 강화 그림 창 비용 칸)
  assets/i/atlas_v15.png  빈 칸 171·172·173 에 64px 괴 아이콘 (II('cbar') 등)
  assets/forge/smbar_{c,g,s}.webp  제련소 바탕의 「예상 생산 수량」 칸 철괴 그림 자리를 해당 괴로 바꾼 조각

실행: python3 tools/barcut.py   (저장소 루트에서)
"""
from PIL import Image
import numpy as np

A = 'assets/i/atlas_v15.png'
ORE = 'assets/forge/oreing.png'
BG = 'assets/forge/smelt2.jpg'
PATCH = (548, 820, 632, 884)

GR = {
    'c': [(0, (38, 14, 6)), (.3, (120, 48, 22)), (.58, (200, 105, 55)), (.8, (240, 160, 100)), (1, (255, 225, 190))],
    'g': [(0, (48, 26, 4)), (.3, (150, 95, 15)), (.58, (228, 170, 40)), (.8, (252, 218, 100)), (1, (255, 248, 215))],
    's': [(0, (24, 27, 38)), (.3, (100, 108, 126)), (.58, (176, 184, 200)), (.8, (220, 226, 236)), (1, (255, 255, 255))],
}


def grad(stops, t):
    t = np.clip(t, 0, 1)
    out = np.zeros(t.shape + (3,), np.float32)
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        m = (t >= a) & (t <= b)
        f = ((t - a) / (b - a))[m][:, None]
        out[m] = np.array(ca) * (1 - f) + np.array(cb) * f
    return out


def recolor(im, key):
    a = np.asarray(im.convert('RGBA')).astype(np.float32)
    L = a[..., :3] @ np.array([.299, .587, .114])
    vis = a[..., 3] > 20
    lo, hi = np.percentile(L[vis], 2), np.percentile(L[vis], 99.5)
    t = (L - lo) / max(1, hi - lo)
    rgb = grad(GR[key], t)
    o = np.dstack([rgb, a[..., 3]]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(o, 'RGBA')


def cell(i, n=64):
    at = Image.open(A).convert('RGBA')
    return at.crop(((i % 16) * n, (i // 16) * n, (i % 16) * n + n, (i // 16) * n + n))


def main():
    ore = Image.open(ORE).convert('RGBA')
    iron_ore, iron_bar = ore.crop((0, 0, 128, 128)), ore.crop((128, 0, 256, 128))
    bars = {k: recolor(iron_bar, k) for k in 'cgs'}
    # 광석 그림: 구리광석 4, 금광석 156, 은광석 157 (64px → 128px, 4배 확대 후 줄여서 계단 줄이기)
    ores = {}
    for k, i in (('c', 4), ('g', 156), ('s', 157)):
        c = cell(i)
        big = c.resize((512, 512), Image.NEAREST).resize((128, 128), Image.LANCZOS)
        ores[k] = big
    sheet = Image.new('RGBA', (128 * 8, 128), (0, 0, 0, 0))
    for j, im in enumerate([iron_ore, iron_bar, ores['c'], bars['c'], ores['g'], bars['g'], ores['s'], bars['s']]):
        sheet.alpha_composite(im, (j * 128, 0))
    sheet.save('assets/forge/oreing2.png')
    names = {'c': 'cbar', 'g': 'gbar', 's': 'sbar'}
    for k, b in bars.items():
        b.save(f'assets/i/{names[k]}.png')
    at = Image.open(A).convert('RGBA')
    for k, idx in (('c', 171), ('g', 172), ('s', 173)):
        x, y = (idx % 16) * 64, (idx // 16) * 64
        at.paste(Image.new('RGBA', (64, 64), (0, 0, 0, 0)), (x, y))
        at.alpha_composite(bars[k].resize((64, 64), Image.LANCZOS), (x, y))
    at.save(A)
    # 「예상 생산 수량」 칸에 새겨진 철괴 그림 자리 (바탕 1672×941 기준)
    # 철괴가 덮은 열(x 561~619)을 같은 칸의 빈 열(x 623)로 다시 채운 뒤 새 괴를 얹는다
    bg = Image.open(BG).convert('RGBA')
    x0, y0, x1, y1 = PATCH
    base = bg.crop((x0, y0, x1, y1))
    col = bg.crop((623, y0, 624, y1))
    for x in range(561 - x0, 620 - x0):
        base.paste(col, (x, 0))
    for k, b in bars.items():
        im = base.copy()
        ic = b.resize((70, 70), Image.LANCZOS)
        im.alpha_composite(ic, (589 - x0 - 35, 851 - y0 - 35))
        im.convert('RGB').save(f'assets/forge/smbar_{k}.webp', quality=92)
    clean = base.copy()
    clean.convert('RGB').save('/tmp/bar/clean.png')


if __name__ == '__main__':
    main()
