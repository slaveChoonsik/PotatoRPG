"""롯데월드 층 그림: Real-ESRGAN 4배 결과(/tmp/lt/sr/NNx4.png, tools/esr.py로 만듦)를 2배 크기로 줄이고 원본(Lanczos 2배)을 25% 섞어 원래 느낌 유지 → assets/lotte/fN.webp(3072×2048)
사용: python3 tools/lotte/maps.py /home/claude/lotte/maps /tmp/lt/sr"""
import sys, cv2
MAPS, SR = sys.argv[1], sys.argv[2]
for f in range(1, 11):
    i = 2 * f - 1
    o = cv2.imread(f'{MAPS}/{i:02d}.png'); H, W = o.shape[:2]
    x4 = cv2.imread(f'{SR}/{i:02d}x4.png')
    if x4 is None: print('없음', i); continue
    x2 = cv2.resize(x4, (W * 2, H * 2), interpolation=cv2.INTER_AREA)
    l2 = cv2.resize(o, (W * 2, H * 2), interpolation=cv2.INTER_LANCZOS4)
    m = cv2.addWeighted(x2, .75, l2, .25, 0)
    cv2.imwrite(f'assets/lotte/f{f}.webp', m, [cv2.IMWRITE_WEBP_QUALITY, 88])
    print(f, m.shape)
