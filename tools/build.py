"""src/ 조각 파일들을 이어 붙여 단일 HTML 게임을 만든다.
사용: python3 tools/build.py [출력 경로, 기본 /tmp/game.html]
  배포(본서버): python3 tools/build.py index.html
  테스트서버:   python3 tools/build.py /tmp/game.html && python3 tools/mktest.py /tmp/game.html
조각 순서 = 파일 이름 순서 (src/css/*.css, src/js/*.js). 이어 붙이기만 하므로 원래 한 파일과 똑같이 동작한다."""
import sys,os,glob
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out=sys.argv[1] if len(sys.argv)>1 else '/tmp/game.html'
R=lambda p:open(p,encoding='utf-8').read()
shell=R(os.path.join(root,'src/shell.html'))
css=''.join(R(p) for p in sorted(glob.glob(os.path.join(root,'src/css/*.css'))))
js=''.join(R(p) for p in sorted(glob.glob(os.path.join(root,'src/js/*.js'))))
assert shell.count('/*@@CSS@@*/')==1 and shell.count('//@@JS@@')==1
html=shell.replace('/*@@CSS@@*/',css).replace('//@@JS@@',js)
if not os.path.isabs(out):out=os.path.join(root,out)
open(out,'w',encoding='utf-8').write(html);print('built',out,len(html))
