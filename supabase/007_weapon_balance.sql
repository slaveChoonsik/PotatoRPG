-- 용병 길드 RPG · 무기 밸런스 (2026-12-18): 무기 레벨 삭제, 별·강화로만 공격력
-- 006_ranking_server.sql 다음에 SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전해요.
-- 006 의 함수 두 개(rank_consts, rank_merc_power)만 같은 이름으로 다시 만들어요. 테이블·데이터·다른 함수는 건드리지 않아요.
-- 006 파일 자체는 처음 그대로 두고, 이 파일이 그 위에 덮어써요.
--
-- 바뀐 것
--   · 무기(wt 있는 장비)는 장비 Lv·희귀도 표를 보지 않고, 별(wst)·강화(en)로 새 공식 값을 상한으로 써요.
--     공격력 = round((기본[별] + 강화당[별] × 강화) × 종류 배율). 무기 공격력에는 강화 배율(×1.08)을 다시 곱하지 않아요.
--   · 무기의 체력·방어·속도, 추가 옵션 상한도 별 기준. 방어구·장신구는 006 그대로.
--
-- 순서: (게임 새 코드를 본서버에 배포할 때 함께) 1) 이 파일 실행 → 2) 아래 "확인용 쿼리" 실행
-- 게임 쪽 식을 다시 바꾸면 `node tools/rankgen.js --sql` 로 아래 상수를 새로 만들고 이 파일을 다시 실행하세요.

do $$ begin
  if to_regprocedure('public.rank_merc_power(jsonb,jsonb,jsonb)') is null then raise exception '006_ranking_server.sql 을 먼저 실행해 주세요'; end if;
end $$;

-- 1) 게임 상수 (tools/rankgen.js 가 게임 코드에서 뽑아 채워요. 손으로 고치지 마세요) ---------------------
-- @@CONSTS@@ 시작
create or replace function public.rank_consts() returns jsonb language sql immutable as $c$ select $j${"v":2,"maxlv":100,"cl":{"war":{"hp":130,"atk":13,"def":9,"spd":8,"g":[13,1.8,1.3,0.35]},"arc":{"hp":95,"atk":15,"def":5,"spd":11,"g":[9,2.1,0.8,0.5]},"rog":{"hp":90,"atk":14,"def":4,"spd":13,"g":[8,2,0.7,0.6]},"mag":{"hp":80,"atk":17,"def":3,"spd":9,"g":[7,2.4,0.5,0.4]},"hea":{"hp":90,"atk":10,"def":5,"spd":10,"g":[9,1.3,0.8,0.45]}},"jobs":{"war":{"base":"war","from":null,"b":{}},"arc":{"base":"arc","from":null,"b":{}},"rog":{"base":"rog","from":null,"b":{}},"mag":{"base":"mag","from":null,"b":{}},"hea":{"base":"hea","from":null,"b":{}},"knight":{"base":"war","from":"war","b":{"hp":1.3,"def":1.45}},"gsword":{"base":"war","from":"war","b":{"hp":1.1,"atk":1.25}},"fencer":{"base":"war","from":"war","b":{"atk":1.15,"spd":1.3}},"xbow":{"base":"arc","from":"arc","b":{"atk":1.3,"spd":0.9}},"archer":{"base":"arc","from":"arc","b":{"atk":1.1,"spd":1.2}},"dual":{"base":"rog","from":"rog","b":{"atk":1.15,"spd":1.15}},"thief":{"base":"rog","from":"rog","b":{"spd":1.2}},"thunder":{"base":"mag","from":"mag","b":{"atk":1.2,"spd":1.1}},"ice":{"base":"mag","from":"mag","b":{"hp":1.1,"atk":1.15}},"fire":{"base":"mag","from":"mag","b":{"atk":1.25}},"priest":{"base":"hea","from":"hea","b":{"hp":1.1,"atk":1.2}},"bard":{"base":"hea","from":"hea","b":{"atk":1.15,"spd":1.1}},"music":{"base":"hea","from":"hea","b":{"hp":1.1,"spd":1.2}},"druid":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.15}},"juggler":{"base":"mag","from":"mag","b":{"atk":1.15,"spd":1.2}},"judge":{"base":"mag","from":"mag","b":{"hp":1.1,"atk":1.3}},"cheer":{"base":"hea","from":"hea","b":{"hp":1.15,"spd":1.1}},"gungs":{"base":"arc","from":"arc","b":{"atk":1.25,"spd":1.2}},"samdo":{"base":"rog","from":"rog","b":{"atk":1.3,"spd":1.15}},"flameb":{"base":"war","from":"war","b":{"hp":1.1,"atk":1.35}},"dawn":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.2}},"chainb":{"base":"war","from":"war","b":{"hp":1.15,"atk":1.25}},"icewall":{"base":"war","from":"war","b":{"hp":1.45,"def":1.45}},"nekosh":{"base":"war","from":"war","b":{"hp":1.4,"def":1.4}},"taoist":{"base":"mag","from":"mag","b":{"hp":1.1,"atk":1.2}},"rosefist":{"base":"war","from":"war","b":{"hp":1.2,"atk":1.3,"spd":1.1}},"gunner":{"base":"arc","from":"arc","b":{"atk":1.3}},"crossk":{"base":"war","from":"war","b":{"hp":1.35,"atk":1.1,"def":1.3}},"windarc":{"base":"arc","from":"arc","b":{"atk":1.25,"spd":1.15}},"wavebl":{"base":"rog","from":"rog","b":{"atk":1.3,"spd":1.1}},"idol":{"base":"hea","from":"hea","b":{"hp":1.1,"atk":1.1,"spd":1.15}},"fanblade":{"base":"rog","from":"rog","b":{"atk":1.25,"spd":1.15}},"tidelance":{"base":"war","from":"war","b":{"hp":1.24,"def":1.24}},"swordmaid":{"base":"war","from":"war","b":{"hp":1.15,"atk":1.2,"def":1.1}},"gentleguard":{"base":"war","from":"war","b":{"hp":1.24,"def":1.3}},"bearguard":{"base":"war","from":"war","b":{"hp":1.3,"def":1.21}},"allround":{"base":"hea","from":"hea","b":{"hp":1.1,"atk":1.15,"spd":1.1}},"teddyguard":{"base":"war","from":"war","b":{"hp":1.3,"def":1.21}},"packguard":{"base":"war","from":"war","b":{"hp":1.33,"def":1.18}},"crusader":{"base":"war","from":"war","b":{"hp":1.18,"atk":1.15,"def":1.09}},"sproutguard":{"base":"war","from":"war","b":{"hp":1.36,"def":1.15}},"moonguard":{"base":"war","from":"war","b":{"hp":1.3,"def":1.24}},"crimguard":{"base":"war","from":"war","b":{"hp":1.33,"def":1.27}},"labguard":{"base":"mag","from":"mag","b":{"hp":1.3,"def":1.24}},"aquaknight":{"base":"war","from":"war","b":{"hp":1.21,"atk":1.03,"def":1.15}},"cheerleader":{"base":"mag","from":"mag","b":{"atk":1.15,"spd":1.2}},"lazyman":{"base":"hea","from":"hea","b":{"hp":1.1}},"shadowagent":{"base":"arc","from":"arc","b":{"atk":1.18,"spd":1.12}},"dreampainter":{"base":"mag","from":"mag","b":{"atk":1.35,"spd":1.15}},"beachhero":{"base":"arc","from":"arc","b":{"atk":1.18,"spd":1.12}},"fandancer":{"base":"rog","from":"rog","b":{"atk":1.3,"spd":1.25}},"foxlancer":{"base":"war","from":"war","b":{"atk":1.18,"spd":1.12}},"shrinemiko":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.15}},"lilyblade":{"base":"war","from":"war","b":{"hp":1.09,"atk":1.18}},"ninefox":{"base":"mag","from":"mag","b":{"atk":1.4,"spd":1.15}},"forestarcher":{"base":"arc","from":"arc","b":{"atk":1.18}},"shadowassn":{"base":"rog","from":"rog","b":{"atk":1.18,"spd":1.15}},"heartsnip":{"base":"arc","from":"arc","b":{"atk":1.3,"spd":1.1}},"angelheal":{"base":"hea","from":"hea","b":{"hp":1.1,"atk":1.1,"spd":1.05}},"spadejack":{"base":"rog","from":"rog","b":{"atk":1.35,"spd":1.25}},"goldbard":{"base":"mag","from":"mag","b":{"atk":1.35,"spd":1.1}},"docheal":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.15}},"starseraph":{"base":"mag","from":"mag","b":{"atk":1.4,"spd":1.1}},"headnurse":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.2}},"fieldfixer":{"base":"war","from":"war","b":{"hp":1.3,"def":1.24}},"smileheal":{"base":"hea","from":"hea","b":{"hp":1.1,"atk":1.15,"spd":1.05}},"photonblade":{"base":"war","from":"war","b":{"atk":1.18,"spd":1.09}},"lorekeeper":{"base":"mag","from":"mag","b":{"hp":1.1,"atk":1.15,"spd":1.1}},"idolheal":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.3,"spd":1.1}},"paradeguard":{"base":"war","from":"war","b":{"hp":1.45,"def":1.35}},"balloonsup":{"base":"hea","from":"hea","b":{"hp":1.08,"atk":1.12,"spd":1.05}},"dreamparade":{"base":"hea","from":"hea","b":{"hp":1.1,"atk":1.12}},"studybuff":{"base":"hea","from":"hea","b":{"hp":1.1,"atk":1.2,"spd":1.1}},"gymguard":{"base":"war","from":"war","b":{"hp":1.5,"def":1.35}},"angelguard":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.15,"spd":1.05}},"beatrapper":{"base":"mag","from":"mag","b":{"atk":1.35,"spd":1.12}},"cluesleuth":{"base":"mag","from":"mag","b":{"atk":1.18}},"trotstar":{"base":"mag","from":"mag","b":{"atk":1.18,"spd":1.05}},"gamerpro":{"base":"mag","from":"mag","b":{"atk":1.18,"spd":1.06}},"chefcook":{"base":"war","from":"war","b":{"hp":1.08,"atk":1.15}},"moonheal":{"base":"hea","from":"hea","b":{"hp":1.08,"atk":1.15}},"cupidfake":{"base":"arc","from":"arc","b":{"atk":1.18,"spd":1.04}},"tuxshot":{"base":"arc","from":"arc","b":{"atk":1.18}},"cybertank":{"base":"war","from":"war","b":{"hp":1.42,"def":1.33}},"mirrorguard":{"base":"war","from":"war","b":{"hp":1.4,"def":1.35}},"sharkguard":{"base":"war","from":"war","b":{"hp":1.45,"atk":1.05,"def":1.3}},"bridesong":{"base":"hea","from":"hea","b":{"hp":1.12,"atk":1.25}},"windblade":{"base":"rog","from":"rog","b":{"atk":1.35,"spd":1.18}},"bananaking":{"base":"arc","from":"arc","b":{"atk":1.35,"spd":1.1}},"magicpierrot":{"base":"arc","from":"arc","b":{"atk":1.35,"spd":1.12}},"bloomsage":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.3,"spd":1.1}},"butterfae":{"base":"mag","from":"mag","b":{"atk":1.18,"spd":1.06}},"theorist":{"base":"mag","from":"mag","b":{"atk":1.18}},"northduke":{"base":"war","from":"war","b":{"hp":1.06,"atk":1.16}},"bubblesage":{"base":"mag","from":"mag","b":{"hp":1.08,"atk":1.12,"spd":1.04}},"techblade":{"base":"rog","from":"rog","b":{"atk":1.16,"spd":1.1}},"a20porter":{"base":"hea","from":"hea","b":{"hp":1.12,"atk":1.15,"spd":1.1}},"ramenchef":{"base":"mag","from":"mag","b":{"atk":1.35,"spd":1.06}},"frostmage":{"base":"mag","from":"mag","b":{"atk":1.35,"spd":1.08}},"hanbokguard":{"base":"war","from":"war","b":{"hp":1.45,"def":1.4}},"baldtective":{"base":"mag","from":"mag","b":{"atk":1.35,"spd":1.1}},"dinofriend":{"base":"mag","from":"mag","b":{"atk":1.35,"spd":1.1}},"officeguard":{"base":"war","from":"war","b":{"hp":1.5,"def":1.4}},"stagedagger":{"base":"rog","from":"rog","b":{"atk":1.35,"spd":1.18}},"fistguard":{"base":"war","from":"war","b":{"hp":1.42,"atk":1.15,"def":1.25}},"ribbondance":{"base":"rog","from":"rog","b":{"atk":1.3,"spd":1.25}},"thunderboard":{"base":"rog","from":"rog","b":{"atk":1.32,"spd":1.25}},"swordknight":{"base":"war","from":"war","b":{"hp":1.15,"atk":1.25,"def":1.05}},"dragonfist":{"base":"war","from":"war","b":{"hp":1.06,"atk":1.18}},"rainarc":{"base":"arc","from":"arc","b":{"atk":1.2,"spd":1.2}},"pollyh":{"base":"hea","from":"hea","b":{"hp":1.15,"atk":1.15}},"rosemage":{"base":"mag","from":"mag","b":{"atk":1.25,"spd":1.1}},"clubber":{"base":"war","from":"war","b":{"hp":1.12,"atk":1.15}},"monk":{"base":"war","from":"war","b":{"hp":1.4,"def":1.5}},"verdict":{"base":"mag","from":"judge","b":{"hp":1.2,"atk":1.45}},"stargaze":{"base":"hea","from":"bard","b":{"hp":1.15,"atk":1.3,"spd":1.1}},"saint":{"base":"war","from":"monk","b":{"hp":1.6,"def":1.7}},"dancer":{"base":"hea","from":"hea","b":{"atk":1.1,"spd":1.25}},"paladin":{"base":"war","from":"knight","b":{"hp":1.3,"atk":1.1,"def":1.35}},"berserk":{"base":"war","from":"gsword","b":{"hp":1.15,"atk":1.3}},"smaster":{"base":"war","from":"fencer","b":{"atk":1.3,"spd":1.15}},"siege":{"base":"arc","from":"xbow","b":{"atk":1.3}},"sniper":{"base":"arc","from":"archer","b":{"atk":1.2,"spd":1.15}},"bmaster":{"base":"rog","from":"dual","b":{"atk":1.25,"spd":1.15}},"assassin":{"base":"rog","from":"thief","b":{"atk":1.25}},"tgod":{"base":"mag","from":"thunder","b":{"atk":1.3,"spd":1.1}},"frost":{"base":"mag","from":"ice","b":{"hp":1.15,"atk":1.25}},"archmage":{"base":"mag","from":"fire","b":{"atk":1.35}},"bishop":{"base":"hea","from":"priest","b":{"hp":1.15,"atk":1.25}},"bmast":{"base":"hea","from":"bard","b":{"atk":1.25,"spd":1.1}},"diva":{"base":"hea","from":"dancer","b":{"hp":1.1,"atk":1.2,"spd":1.3}},"maestro":{"base":"hea","from":"music","b":{"hp":1.15,"spd":1.25}}},"gt":{"bal":[1,1,1,1],"hp":[1.25,0.95,1,0.95],"atk":[0.95,1.2,0.95,1],"def":[1.1,0.95,1.2,0.9],"spd":[0.95,1.05,0.9,1.25]},"grade":{"C":0.95,"N":1,"R":1.06,"E":1.12,"L":1.3},"gstar":{"C":1,"N":2,"R":3,"E":4,"L":5},"cap":{"a":{"hp":[[24,30,36,48,62],[38,48,57,76,99],[52,65,78,104,135],[66,83,99,132,172],[80,100,120,160,208],[94,118,141,188,244],[108,135,162,216,281],[122,153,183,244,317],[136,170,204,272,354],[150,188,225,300,390]],"atk":[[2,2,2,3,4],[3,4,5,6,8],[5,6,7,9,12],[6,8,9,12,16],[8,9,11,15,20],[9,11,14,18,23],[11,13,16,21,27],[12,15,18,24,31],[14,17,20,27,35],[15,19,23,30,39]],"def":[[5,6,8,10,13],[8,10,12,16,21],[11,14,17,22,29],[14,18,21,28,36],[17,21,26,34,44],[20,25,30,40,52],[23,29,35,46,60],[26,33,39,52,68],[29,36,44,58,75],[32,40,48,64,83]],"spd":[[1,1,1,1,2],[1,2,2,2,3],[2,2,3,4,5],[2,3,4,5,6],[3,4,5,6,8],[4,5,5,7,9],[4,5,6,8,11],[5,6,7,10,12],[5,7,8,11,14],[6,8,9,12,16]]},"c":{"hp":[[5,6,8,10,13],[10,13,15,20,26],[15,19,23,30,39],[20,25,30,40,52],[25,31,38,50,65],[30,38,45,60,78],[35,44,53,70,91],[40,50,60,80,104],[45,56,68,90,117],[50,63,75,100,130]],"atk":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"def":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"spd":[[2,2,3,4,5],[3,3,4,5,7],[3,4,5,7,9],[4,5,6,8,11],[5,6,8,10,13],[6,7,9,12,15],[7,8,10,13,17],[7,9,11,15,19],[8,10,12,16,21],[9,11,14,18,23]]},"h":{"hp":[[10,13,15,20,26],[16,20,24,32,42],[22,28,33,44,57],[28,35,42,56,73],[34,43,51,68,88],[40,50,60,80,104],[46,58,69,92,120],[52,65,78,104,135],[58,73,87,116,151],[64,80,96,128,166]],"atk":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"def":[[3,3,4,5,7],[4,5,6,8,10],[6,7,8,11,14],[7,9,11,14,18],[9,11,13,17,22],[10,13,15,20,26],[12,14,17,23,30],[13,16,20,26,34],[15,18,22,29,38],[16,20,24,32,42]],"spd":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]},"g":{"hp":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"atk":[[3,3,4,5,7],[4,5,6,8,10],[6,7,8,11,14],[7,9,11,14,18],[9,11,13,17,22],[10,13,15,20,26],[12,14,17,23,30],[13,16,20,26,34],[15,18,22,29,38],[16,20,24,32,42]],"def":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"spd":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]},"b":{"hp":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"atk":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"def":[[1,1,2,2,3],[2,3,3,4,5],[3,4,5,6,8],[4,5,6,8,10],[5,6,8,10,13],[6,8,9,12,16],[7,9,11,14,18],[8,10,12,16,21],[9,11,14,18,23],[10,13,15,20,26]],"spd":[[2,2,2,3,4],[2,3,3,4,5],[3,3,4,5,7],[3,4,5,6,8],[4,4,5,7,9],[4,5,6,8,10],[5,6,7,9,12],[5,6,8,10,13],[6,7,8,11,14],[6,8,9,12,16]]},"k":{"hp":[[9,11,14,18,23],[14,18,21,28,36],[19,24,29,38,49],[24,30,36,48,62],[29,36,44,58,75],[34,43,51,68,88],[39,49,59,78,101],[44,55,66,88,114],[49,61,74,98,127],[54,68,81,108,140]],"atk":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"def":[[2,3,3,4,5],[3,4,5,6,8],[4,5,6,8,10],[5,6,8,10,13],[6,8,9,12,16],[7,9,11,14,18],[8,10,12,16,21],[9,11,14,18,23],[10,13,15,20,26],[11,14,17,22,29]],"spd":[[0,0,0,1,1],[1,1,1,1,2],[1,1,1,2,2],[1,2,2,2,3],[2,2,2,3,4],[2,2,3,4,5],[2,3,3,4,5],[2,3,4,5,6],[3,3,4,5,7],[3,4,5,6,8]]},"n":{"hp":[[12,15,18,24,31],[19,24,29,38,49],[26,33,39,52,68],[33,41,50,66,86],[40,50,60,80,104],[47,59,71,94,122],[54,68,81,108,140],[61,76,92,122,159],[68,85,102,136,177],[75,94,113,150,195]],"atk":[[1,1,2,2,3],[2,3,3,4,5],[3,4,5,6,8],[4,5,6,8,10],[5,6,8,10,13],[6,8,9,12,16],[7,9,11,14,18],[8,10,12,16,21],[9,11,14,18,23],[10,13,15,20,26]],"def":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"spd":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]}},"opt":{"hp":[12,16,20,24,28,32,36,40,44,48],"atk":[3,4,5,6,7,8,9,10,11,12],"def":[2,3,4,5,6,7,8,9,10,11],"spd":[2,2,2,3,3,3,4,4,4,5]},"am":{"0":1,"1":0.9,"2":0.5,"3":1.15,"4":1.1,"5":0.9,"6":1.1,"7":1.1},"wb":[3,12,28,48,72],"we":[0.8,1.4,1.8,2.2,2.6],"wsv":[1,3,5,7,9],"wcap":{"0":[{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0}],"1":[{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0}],"2":[{"hp":14,"def":4,"spd":0},{"hp":54,"def":17,"spd":0},{"hp":126,"def":39,"spd":0},{"hp":216,"def":67,"spd":0},{"hp":324,"def":101,"spd":0}],"3":[{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0}],"4":[{"hp":9,"def":0,"spd":0},{"hp":36,"def":0,"spd":0},{"hp":84,"def":0,"spd":0},{"hp":144,"def":0,"spd":0},{"hp":216,"def":0,"spd":0}],"5":[{"hp":0,"def":0,"spd":2},{"hp":0,"def":0,"spd":3},{"hp":0,"def":0,"spd":4},{"hp":0,"def":0,"spd":5},{"hp":0,"def":0,"spd":6}],"6":[{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0},{"hp":0,"def":0,"spd":0}],"7":[{"hp":0,"def":0,"spd":2},{"hp":0,"def":0,"spd":3},{"hp":0,"def":0,"spd":4},{"hp":0,"def":0,"spd":5},{"hp":0,"def":0,"spd":6}]},"enmax":10,"forgemax":10,"elixmax":5,"tbmax":15,"mpow":{"hp":0.5,"atk":3,"def":2,"spd":2}}$j$::jsonb $c$;
-- @@CONSTS@@ 끝

-- 2) 용병 한 명의 전투력 = 게임의 rkPow (006과 같고, 무기 부분만 새 공식) (stats → mPow, 요리·펫 버프·피로·부상 제외) --------------------------
-- m: 세이브의 roster 항목, its: {아이템번호: 아이템}, forge: 세이브의 forge
create or replace function public.rank_merc_power(m jsonb, its jsonb, forge jsonb) returns int
language plpgsql stable set search_path = public as $$
declare kc jsonb := public.rank_consts(); c jsonb; gg jsonb; b text; j text; L float8; mx int;
        hp float8; atk float8; def float8; spd float8; it jsonb; k text; lv int; ri int; en float8; cap jsonb; o jsonb; n int;
        st int; enn float8; wc jsonb; wt text;
        gr text; tr int; e float8; q jsonb; depth int := 0;
begin
  if jsonb_typeof(m) <> 'object' then return 0; end if;
  b := m->>'base'; c := kc->'cl'->b; if c is null then return 0; end if;
  mx := (kc->>'maxlv')::int;
  lv := case when jsonb_typeof(m->'lv') = 'number' then least(greatest(floor((m->>'lv')::numeric)::int, 1), mx) else 1 end;
  L := lv - 1;
  gg := coalesce(kc->'gt'->(m->>'gt'), kc->'gt'->'bal');
  hp  := (c->>'hp')::float8  + (c->'g'->>0)::float8 * L * (gg->>0)::float8;
  atk := (c->>'atk')::float8 + (c->'g'->>1)::float8 * L * (gg->>1)::float8;
  def := (c->>'def')::float8 + (c->'g'->>2)::float8 * L * (gg->>2)::float8;
  spd := (c->>'spd')::float8 + (c->'g'->>3)::float8 * L * (gg->>3)::float8;
  -- 직업 사슬 (전직은 삭제됐지만 예전 세이브의 직업 배율은 게임이 그대로 쓰므로 똑같이)
  j := m->>'job';
  while j is not null and kc->'jobs' ? j and depth < 6 loop
    o := kc->'jobs'->j->'b';
    hp := hp * coalesce((o->>'hp')::float8, 1); atk := atk * coalesce((o->>'atk')::float8, 1);
    def := def * coalesce((o->>'def')::float8, 1); spd := spd * coalesce((o->>'spd')::float8, 1);
    j := kc->'jobs'->j->>'from'; depth := depth + 1;
  end loop;
  gr := m->>'gr';
  if coalesce(m->>'uq', '') <> '' and coalesce(gr, 'L') = 'L' then hp := hp*1.15; atk := atk*1.15; def := def*1.15; spd := spd*1.1; end if;
  -- 장비: 칸(무기·투구·갑옷·장갑·신발·망토·목걸이·반지)마다 한 개, 수치는 그 장비 Lv·희귀도에서 나올 수 있는 최대치(+2% 반올림 여유)까지만
  if jsonb_typeof(m->'eq') = 'object' and jsonb_typeof(its) = 'object' then
    for k, it in select e2.key, its->(e2.value#>>'{}') from jsonb_each(m->'eq') e2 where e2.key in ('w','h','a','g','b','k','n','c') loop
      continue when it is null or jsonb_typeof(it) <> 'object';
      -- 무기(종류 wt가 있는 것): 레벨 없음. 공격력 상한 = round((기본[별] + 강화당[별] × 강화) × 종류 배율), 강화 배율을 다시 곱하지 않음
      --   체력·방어·속도 상한은 그 종류·별의 값 × (1 + .08 × 강화). 추가 옵션 상한은 별 값(★1~5 → 1,3,5,7,9) 기준
      if coalesce(it->>'slot', k) = 'w' then
        continue when jsonb_typeof(it->'wt') <> 'number';
        wt := floor((it->>'wt')::numeric)::int::text; continue when not (kc->'wcap' ? wt) or not (kc->'am' ? wt);
        st := case when jsonb_typeof(it->'wst') = 'number' then least(greatest(floor((it->>'wst')::numeric)::int, 1), 5) else 2 end;
        enn := case when jsonb_typeof(it->'en') = 'number' then least(greatest(floor((it->>'en')::numeric), 0), (kc->>'enmax')::int) else 0 end;
        en := 1 + .08 * enn; wc := kc->'wcap'->wt->(st-1);
        atk := atk + least(greatest(coalesce(case when jsonb_typeof(it->'atk') = 'number' then (it->>'atk')::float8 end, 0), 0),
                           floor(((kc->'wb'->>(st-1))::float8 + (kc->'we'->>(st-1))::float8 * enn) * (kc->'am'->>wt)::float8 + .5));
        hp  := hp  + least(greatest(coalesce(case when jsonb_typeof(it->'hp')  = 'number' then (it->>'hp')::float8  end, 0), 0), (wc->>'hp')::float8)  * en;
        def := def + least(greatest(coalesce(case when jsonb_typeof(it->'def') = 'number' then (it->>'def')::float8 end, 0), 0), (wc->>'def')::float8) * en;
        spd := spd + least(greatest(coalesce(case when jsonb_typeof(it->'spd') = 'number' then (it->>'spd')::float8 end, 0), 0), (wc->>'spd')::float8) * en;
        lv := (kc->'wsv'->>(st-1))::int;
      else
      cap := kc->'cap'->coalesce(it->>'slot', k); continue when cap is null;
      lv := case when jsonb_typeof(it->'lv') = 'number' then least(greatest(floor((it->>'lv')::numeric)::int, 1), 10) else 1 end;
      ri := case when jsonb_typeof(it->'rar') = 'number' then least(greatest(floor((it->>'rar')::numeric)::int, 0), 4) else 0 end;
      en := 1 + .08 * case when jsonb_typeof(it->'en') = 'number' then least(greatest(floor((it->>'en')::numeric), 0), (kc->>'enmax')::int) else 0 end;
      hp  := hp  + least(greatest(coalesce(case when jsonb_typeof(it->'hp')  = 'number' then (it->>'hp')::float8  end, 0), 0), (cap->'hp'->(lv-1)->>ri)::float8*1.02+1)  * en;
      atk := atk + least(greatest(coalesce(case when jsonb_typeof(it->'atk') = 'number' then (it->>'atk')::float8 end, 0), 0), (cap->'atk'->(lv-1)->>ri)::float8*1.02+1) * en;
      def := def + least(greatest(coalesce(case when jsonb_typeof(it->'def') = 'number' then (it->>'def')::float8 end, 0), 0), (cap->'def'->(lv-1)->>ri)::float8*1.02+1) * en;
      spd := spd + least(greatest(coalesce(case when jsonb_typeof(it->'spd') = 'number' then (it->>'spd')::float8 end, 0), 0), (cap->'spd'->(lv-1)->>ri)::float8*1.02+1) * en;
      end if;
      -- 추가 옵션: 3개까지, 각 값은 그 장비 Lv의 최대치까지
      if jsonb_typeof(it->'opt') = 'array' then
        n := 0;
        for o in select value from jsonb_array_elements(it->'opt') loop
          exit when n >= 3;
          n := n + 1;
          continue when jsonb_typeof(o) <> 'array' or jsonb_typeof(o->1) <> 'number' or not (kc->'opt' ? (o->>0));
          e := least(greatest((o->>1)::float8, 0), (kc->'opt'->(o->>0)->>(lv-1))::float8);
          case o->>0 when 'atk' then atk := atk + e; when 'def' then def := def + e; when 'hp' then hp := hp + e; when 'spd' then spd := spd + e; end case;
        end loop;
      end if;
    end loop;
  end if;
  -- 대장간 (계정 공통)
  e := case when jsonb_typeof(forge->'w') = 'number' then least(greatest((forge->>'w')::float8, 0), (kc->>'forgemax')::float8) else 0 end; atk := atk * (1 + .08*e);
  e := case when jsonb_typeof(forge->'a') = 'number' then least(greatest((forge->>'a')::float8, 0), (kc->>'forgemax')::float8) else 0 end; def := def * (1 + .08*e); hp := hp * (1 + .05*e);
  -- 단련의 비약
  if jsonb_typeof(m->'elix') = 'number' then e := 1 + .04 * least(greatest(floor((m->>'elix')::numeric), 0), (kc->>'elixmax')::int); hp := hp*e; atk := atk*e; def := def*e; end if;
  -- 등급
  if gr is not null and kc->'grade' ? gr then e := (kc->'grade'->>gr)::float8; hp := hp*e; atk := atk*e; def := def*e; end if;
  -- 초월 (등급 별 수까지, 최대 5)
  tr := case when jsonb_typeof(m->'tr') = 'number' then least(greatest(floor((m->>'tr')::numeric)::int, 0), least(5, coalesce((kc->'gstar'->>coalesce(gr,'L'))::int, 5))) else 0 end;
  if m->>'uq' = 'lazy' then e := case when tr >= 3 then 1.3 else .7 end; hp := hp*e; atk := atk*e; def := def*e; end if;
  if tr > 0 then e := 1 + .1*tr; hp := hp*e; atk := atk*e; def := def*e; end if;
  -- 기벽 (앞의 3개까지만 봐요. 게임에서 용병은 많아야 2개)
  if jsonb_typeof(m->'qk') = 'array' then
    select coalesce(jsonb_agg(v), '[]'::jsonb) into q from (select value v from jsonb_array_elements(m->'qk') with ordinality t(value, i) where i <= 3) s;
    if q ? 'tough' then def := def*1.15; end if; if q ? 'swift' then spd := spd*1.15; end if; if q ? 'brute' then atk := atk*1.12; end if;
    if q ? 'glass' then hp := hp*.88; end if; if q ? 'clumsy' then atk := atk*.95; end if; if q ? 'sloth' then spd := spd*.85; end if;
    if q ? 'stubborn' then hp := hp*1.08; end if; if q ? 'hothead' then atk := atk*1.15; def := def*.85; end if;
  end if;
  -- 훈련 보너스 (%)
  if jsonb_typeof(m->'tb') = 'object' then
    hp  := hp  * (1 + least(greatest(coalesce(case when jsonb_typeof(m->'tb'->'hp')  = 'number' then (m->'tb'->>'hp')::float8  end, 0), 0), (kc->>'tbmax')::float8)/100);
    atk := atk * (1 + least(greatest(coalesce(case when jsonb_typeof(m->'tb'->'atk') = 'number' then (m->'tb'->>'atk')::float8 end, 0), 0), (kc->>'tbmax')::float8)/100);
    def := def * (1 + least(greatest(coalesce(case when jsonb_typeof(m->'tb'->'def') = 'number' then (m->'tb'->>'def')::float8 end, 0), 0), (kc->>'tbmax')::float8)/100);
  end if;
  -- 성격
  case m->>'ps' when 'brave' then atk := atk*1.03; when 'calm' then def := def*1.03; when 'lazy' then spd := spd*.97; else null; end case;
  -- 게임과 같은 반올림(Math.round): 스탯마다 한 번, 합계에서 한 번
  hp := floor(hp + .5); atk := floor(atk + .5); def := floor(def + .5); spd := floor(spd + .5);
  return floor(hp/2 + atk*3 + def*2 + spd*2 + .5)::int;
end $$;

-- 3) 실행 권한 (006 과 같음: 계산 함수는 아무도 직접 못 불러요) ------------------------------------------
revoke all on function public.rank_consts(), public.rank_merc_power(jsonb, jsonb, jsonb) from public, anon, authenticated;

-- 확인용 쿼리 (실행 뒤 SQL Editor 에서 따로 돌려 보세요. 아무것도 바꾸지 않아요) ------------------------------
-- (1) 새 상수가 들어갔는지: v 가 2, wb 가 [3,12,28,48,72] 이면 정상
--   select public.rank_consts()->>'v' as v, public.rank_consts()->'wb' as wb, public.rank_consts()->'am' as am;
-- (2) ★3 +5 활 하나만 든 Lv1 궁수의 전투력: 무기 공격력 37 → 결과 236 이면 정상
--   select public.rank_merc_power('{"base":"arc","lv":1,"eq":{"w":1}}'::jsonb,
--          '{"1":{"id":1,"slot":"w","wt":0,"wst":3,"en":5,"atk":37}}'::jsonb, '{}'::jsonb);
-- (3) 공격력을 부풀린 무기는 상한으로 잘리는지: atk 999 를 넣어도 (2)와 같은 값이면 정상
--   select public.rank_merc_power('{"base":"arc","lv":1,"eq":{"w":1}}'::jsonb,
--          '{"1":{"id":1,"slot":"w","wt":0,"wst":3,"en":5,"atk":999}}'::jsonb, '{}'::jsonb);
-- (4) 지금 랭킹 상위 10명 (새 식은 다음에 "전투력 올리기"를 누를 때 반영돼요)
--   select power, guild_lv, updated_at from public.rankings order by power desc limit 10;
