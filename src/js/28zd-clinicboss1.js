/* 연세탈모의원 원장 1막 새 도트(2026-12-29 사용자 시트, tools/bosscut.py 300 150 g4x4) — 앞 4·뒤 4·왼쪽 걷기 4·공격 4(레이저). 2막(hboss2, 가발 탈락) 2026-12-29 사용자 시트 6×4 → boss2.webp 300칸 24장: 앞 6·뒤 6·왼쪽 걷기 6·공격 6(치료기 내려치기, 원본은 오른쪽을 봐서 좌우 뒤집음) */
Object.assign(EN.hboss,{ws:'assets/clinic/boss1.webp?v=1',S:300,lf:0,wf:{d:[0,1,2,3],u:[4,5,6,7],l:[8,9,10,11],a:[12,13,14,15]},hf:null,bigA:1});
{const _bs=bossScale;bossScale=function(u){return u&&(u.type==='hboss'||u.type==='hboss2')?2.7:_bs.apply(this,arguments)}}
Object.assign(EN.hboss2,{ws:'assets/clinic/boss2.webp?v=1',S:300,lf:0,wf:{d:[0,1,2,3,4,5],u:[6,7,8,9,10,11],l:[12,13,14,15,16,17],a:[18,19,20,21,22,23]},hf:null,bigA:1});
