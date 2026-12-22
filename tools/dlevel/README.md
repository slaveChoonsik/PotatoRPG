# 던전 레벨 디자인 계산 (26t-dlevel.js 의 DLV 표)
- `npm i jsdom` 한 다음 저장소 루트에서 빌드(`build.py`→`mktest.py`)하고 `node tools/dlevel/verify.js`.
- `party.js`: 기준 파티(기사·화염 마법사·궁수·성직자, ★3) 레벨·장비(low/mid/high) 능력치.
- `solve.js`: DLV 배율을 다시 구할 때. **26t-dlevel.js를 빼고 빌드한 test/index.html**로 돌려야 함(이미 배율이 붙은 몹을 기준으로 잡지 않게).
- `verify.js`: 던전마다 1층·끝층 일반 몹, 보스(중간 보스)가 기준 파티 평타 몇 대에 쓰러지는지, 한 대에 후열 체력 몇 %를 깎는지.
- `write.py 결과.json`: solve.js 결과로 DLV 표를 다시 씀(미르·여우·버섯숲 층 기울기, 건대부고 +5%).
