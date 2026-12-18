"""서브퀘 #16 보상 무기 그림 따기 (사용자가 보낸 시트 → 투명 배경 PNG)
python3 tools/sq16cut.py 메이스시트.png 붓시트.png
- 큰 그림은 가장 큰 덩어리만 남기고(옆 작은 그림·별 줄 제외), 아이콘은 별 줄 위까지만 자른다"""
import sys, importlib.util
spec = importlib.util.spec_from_file_location('c', __file__.replace('sq16cut.py', 'sq1214cut.py'))
src = open(spec.origin, encoding='utf-8').read().split('\nst, be, so, dg')[0]
ns = {}
exec(compile(src, spec.origin, 'exec'), ns)
cut = ns['cut']
mc, br = sys.argv[1:3]
D = 'assets/sq/sq16/'
cut(mc, (100, 0, 1010, 1024), D + 'mace.png', maxw=520, big=True, clear=[(1040, 0, 1536, 1024)])
cut(mc, (1060, 20, 1400, 870), D + 'mace_ic.png', big=True)
cut(br, (120, 0, 1180, 1024), D + 'brush.png', maxw=520, big=True, clear=[(1175, 120, 1536, 1024)])
cut(br, (1180, 120, 1420, 845), D + 'brush_ic.png', big=True)
