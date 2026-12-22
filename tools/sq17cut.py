"""서브퀘 #17 보상 「홍염의 검」 그림 따기 (사용자가 보낸 시트 → 투명 배경 PNG)
python3 tools/sq17cut.py 홍염의검.png
- 큰 그림 = 왼쪽 대각선 검, 아이콘 = 오른쪽 세로 검. 별 줄(★★★★)은 잘라 내는 범위 밖에 둔다"""
import sys, importlib.util
spec = importlib.util.spec_from_file_location('c', __file__.replace('sq17cut.py', 'sq1214cut.py'))
src = open(spec.origin, encoding='utf-8').read().split('\nst, be, so, dg')[0]
ns = {}
exec(compile(src, spec.origin, 'exec'), ns)
cut = ns['cut']
sw = sys.argv[1]
D = 'assets/sq/sq17/'
cut(sw, (60, 0, 1140, 1024), D + 'sword.png', maxw=520, big=True, clear=[(1140, 0, 1536, 1024), (1090, 860, 1536, 1024)])
cut(sw, (1140, 0, 1400, 868), D + 'sword_ic.png', big=True)
# 바닥에 떨어져 꽂히는 모습(칼끝이 아래): 아이콘을 위아래로 뒤집어 씀
from PIL import Image
Image.open(D + 'sword_ic.png').transpose(Image.FLIP_TOP_BOTTOM).save(D + 'sword_fall.png', optimize=True)
