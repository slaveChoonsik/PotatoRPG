#!/usr/bin/env python3
"""조리 현황: 조리 중인 칸에 겹칠 '불 켜진 냄비' 시트를 만든다.

바탕(assets/ui/cook.jpg)에서 냄비 자리를 그대로 잘라 와 옛 회색 냄비만 바탕색으로 지우고,
그 위에 빨강·주황 냄비 + 불꽃 + 김을 도트(한 칸 = 원본 4px)로 그린다.
바탕을 그대로 복사하므로 겹쳐도 가장자리 이음새·누끼 찌꺼기가 생기지 않는다.

결과: assets/ui/cookpot.png  (가로 4프레임 × 세로 2줄(조리대 1·2), 한 칸 = 원본 100×120의 2배)
사용: python3 tools/cookpot.py
"""
import random
from PIL import Image, ImageDraw, ImageFilter

SRC = 'assets/ui/cook.jpg'
OUT = 'assets/ui/cookpot.png'
BX, BW, BH = 1490, 100, 120          # 원본 좌표에서 냄비 칸
BYS = [557, 713]                      # 조리대 1·2의 칸 위쪽
U = 4                                 # 도트 한 칸 = 원본 4px
SC = 2                                # 결과는 2배 해상도
NF = 4                                # 프레임 수
GW, GH = BW // U, BH // U             # 25 × 30 칸

OL = (58, 14, 10, 255)       # 테두리
BD = (120, 22, 14, 255)      # 몸통 어두움
BM = (196, 44, 24, 255)      # 몸통
BL = (234, 88, 40, 255)      # 몸통 밝음
HI = (255, 176, 88, 255)     # 반짝
HI2 = (255, 226, 150, 255)
RM = (255, 128, 52, 255)     # 테 두리
LD = (214, 66, 30, 255)      # 뚜껑
LH = (255, 150, 72, 255)
KN = (255, 182, 76, 255)
FR = (214, 34, 22, 255)      # 불 바깥(빨강)
FO = (255, 108, 26, 255)     # 불 가운데(주황)
FY = (255, 214, 90, 255)     # 불 속(노랑)


POT = {  # 줄 번호: 25칸 도트 (냄비 본체)
    8:  "...........OOO...........",
    9:  "..........OkKKO..........",
    10: "........OOOOOOOOO........",
    11: "......OOllLLLLLLLOO......",
    12: "....OOlLLLLLLLLLLLLOO....",
    13: "...ORRrrRRRRRRRRRRRRRO...",
    14: ".OOOOdddddddddddddddOOOO.",
    15: ".ORROBHBMMMMMMMMDDDDORRO.",
    16: ".OMMOBHBMMMMMMMMDDDDOMMO.",
    17: ".ODDOBHBMMMMMMMMDDDDODDO.",
    18: "..OOOBHBMMMMMMMMDDDDOOO..",
    19: "....OdddddddddddddddO....",
    20: "....OBHBMMMMMMMMDDDDO....",
    21: "....OBBBMMMMMMMMDDDDO....",
    22: "....OBBBMMMMMMMMDDDDO....",
    23: "....OBBBMMMMMMMMDDDDO....",
    24: ".....OBBMMMMMMMMDDO......",
    25: "......OOOOOOOOOOOOO......",
}
PAL = {'O': OL, 'k': HI2, 'K': KN, 'L': LD, 'l': LH, 'R': RM, 'r': HI, 'd': BD,
       'B': BL, 'H': HI, 'M': BM, 'D': (150, 30, 18, 255)}


def pot_cells():
    """{(c,r): color} — 냄비 본체(프레임마다 같음)."""
    g = {}
    for r, line in POT.items():
        assert len(line) == GW, (r, len(line))
        for c, ch in enumerate(line):
            if ch != '.':
                g[(c, r)] = PAL[ch]
    return g


def flame_cells(f):
    """냄비 아래·옆으로 올라오는 불꽃(프레임마다 흔들림). 냄비보다 먼저 그려 냄비에 가려진다."""
    g = {}
    # (가운데 칸, 기본 높이) — 바닥 줄 28에서 위로
    tongues = [(3, 5), (6, 6), (9, 5), (12, 6), (15, 5), (18, 6), (21, 5)]
    for i, (x, h0) in enumerate(tongues):
        h = h0 + [0, 1, 0, -1][(f + i * 3) % 4]
        sway = [0, 1, 0, -1][(f + i) % 4]
        for k in range(h):
            r = 29 - k
            top = h - k            # 위로 갈수록 좁게
            w = 1 if top <= 1 else 2 if top <= 2 else 3
            cx = x + (sway if top <= 2 else 0)
            cs = range(cx - (w - 1) // 2, cx - (w - 1) // 2 + w)
            for c in cs:
                inner = w == 3 and c == cx
                col = FR if top <= 1 or not inner and w == 3 else FO
                if inner and 1 <= k <= 2:
                    col = FY
                if w == 2:
                    col = FO if top == 2 and c == cx else FR
                if k == 0:
                    col = FO if inner else FR
                old = g.get((c, r))
                rank = {FR: 0, FO: 1, FY: 2}
                if old is None or rank[col] > rank[old]:
                    g[(c, r)] = col
    return g


def steam_cells(f):
    """뚜껑 위 김 세 줄기(주황빛 물결, 프레임마다 위로 흐름)."""
    g = {}
    wave = [0, 0, 1, 1, 0, 0, -1, -1]
    for x0, top, ph in ((9, 3, 0), (12, 1, 0), (15, 3, 0)):
        for r in range(top, 8):
            k = 7 - r                      # 아래에서 몇 번째
            c = x0 + wave[(r + f * 2 + ph) % 8]
            a = 240 - k * 30
            col = (255, 206, 110, a) if k < 3 else (255, 150, 70, a)
            g[(c, r)] = col
    return g


def glow(img_size):
    """냄비 뒤 계단식 붉은 빛(도트 느낌)."""
    gl = Image.new('RGBA', (GW, GH), (0, 0, 0, 0))
    px = gl.load()
    cx, cy = 12, 21
    for r in range(GH):
        for c in range(GW):
            d = ((c - cx) / 1.15) ** 2 + (r - cy) ** 2
            d = d ** .5
            if d < 7: a = 70
            elif d < 10: a = 46
            elif d < 13: a = 24
            else: continue
            px[c, r] = (255, 70, 24, a)
    return gl.resize(img_size, Image.NEAREST)


def base_bg(im, by):
    crop = im.crop((BX, by, BX + BW, by + BH)).convert('RGB')
    pp = crop.load()
    # 옛 회색 냄비·김 자리(바탕보다 붉고 밝은 점) 찾기
    m = Image.new('L', crop.size, 0)
    mp = m.load()
    for y in range(BH):
        for x in range(BW):
            r, g, b = pp[x, y]
            if r > 0x6a and r < 0xa8 and r - b > 20:
                mp[x, y] = 255
    m = m.filter(ImageFilter.MaxFilter(5))
    rnd = random.Random(1)
    fill = crop.copy()
    fp = fill.load()
    for y in range(BH):
        for x in range(BW):
            if mp[x, y]:
                n = rnd.randint(-1, 1)
                fp[x, y] = (0x61 + n, 0x40 + n, 0x3b + n)
    return fill


def main():
    im = Image.open(SRC)
    FW, FH = BW * SC, BH * SC
    sheet = Image.new('RGBA', (FW * NF, FH * len(BYS)), (0, 0, 0, 0))
    pot = pot_cells()
    for si, by in enumerate(BYS):
        bg = base_bg(im, by).resize((FW, FH), Image.LANCZOS).convert('RGBA')
        for f in range(NF):
            fr = bg.copy()
            fr.alpha_composite(glow((FW, FH)))
            layer = Image.new('RGBA', (GW, GH), (0, 0, 0, 0))
            lp = layer.load()
            for cells in (flame_cells(f), pot, steam_cells(f)):
                for (c, r), col in cells.items():
                    if 0 <= c < GW and 0 <= r < GH:
                        if col[3] < 255 and lp[c, r][3]:
                            continue
                        lp[c, r] = col
            fr.alpha_composite(layer.resize((FW, FH), Image.NEAREST))
            sheet.paste(fr, (f * FW, si * FH))
    sheet.save(OUT, optimize=True)
    print('saved', OUT, sheet.size)


if __name__ == '__main__':
    main()
