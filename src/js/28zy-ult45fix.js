/* ===== 2026-12-31 ★4·★5 궁극기 점검 반영 (사용자 「4,5성도 위에랑 똑같이」) =====
   - 부채킹(dancer) 원이 화면 밖으로 나가던 크기 8.3칸→5.9칸
   - 슈슈 원·명중은 사용자가 새로 뽑은 그림으로 교체(아래)
   - 칸 끝에서 잘려 직선으로 끊기던 장면 가장자리 흐림(tools/edgefade.py) → 주소 ?v 올림
   - 최신부(wbride) 원이 왼쪽으로 9% 쏠린 것은 18-fx.js CXO로 보정
   - ★4 6명(바나나·라면·신부·광대·빙결·A20)의 제네시스 소리 → 다른 소리 (각 파일에서 직접) */
{const ga=(k,n)=>{const im=new Image();im.src=n;GA_[k]=im};
 /* 2026-12-31 슈슈 새 그림(사용자가 새로 뽑음): 6장면 512칸. 원 shushu6.webp, 명중 shushu6_hit.webp(흰 체크무늬 바탕 → tools/unwhite.py 누끼) */
 ga('assets/fx/circ/shushu.png?v=5','assets/fx/circ/shushu21.webp?v=1');
 ga('assets/fx/circ/shushu_hit.png?v=2','assets/fx/circ/shushu21_hit.webp?v=1');
 CIRC.shushu=[384,384,21,.684,1.1];CGY.shushu=.684;   /* 바닥 원 가운데(칸 높이 68%)를 발밑에, 원 폭 약 3칸 */
 HITFX.shushu=[384,384,21,.74,1.1,'fox',1800,40];HGY.shushu=.74;   /* 21장면 × 0.04초 = 예전 길이 0.84초 */
 ga('assets/fx/circ/sonnet.png?v=5','assets/fx/circ/sonnet21.webp?v=1');   /* 소넷 「만개하는 생명의 나무」 새 그림(tools/newfx.py: 바닥 원 맞춤 + 21장면) */
 CIRC.sonnet=[384,384,21,.678,1.25];CGY.sonnet=.678;
 ga('assets/fx/circ/ai.png?v=5','assets/fx/circ/ai21.webp?v=1');   /* 아이 「스타라이트 라이브」 새 그림: 무대 윗면 가운데를 발밑에 */
 CIRC.ai=[384,384,21,.685,1.4];CGY.ai=.685;
 ga('assets/fx/circ/gungsung.png?v=5','assets/fx/circ/gungsung21.webp?v=2');   /* 도트 「이슈타르의 별비」 새 그림: 활이 칸 오른쪽·빛이 왼쪽으로 → 기존 CFLIP(대상이 오른쪽이면 뒤집기) 그대로. 사용자 「커지면서 뒤 이펙트를 가림」 → 크기 약 22% 줄이고 옅은 빛 안개 투명하게 */
 CIRC.gungsung=[384,384,21,.723,1.6];CGY.gungsung=.723;
 ga('assets/fx/circ/kafne.png?v=5','assets/fx/circ/kafne21.webp?v=1');   /* 카프네 「새벽꽃 성역」 새 그림: 초록 원 가운데(칸 높이 61%)를 발밑에, 원 아래로 넘어온 아랫줄 빛줄기 조각 지움 */
 CIRC.kafne=[384,384,21,.61,1.15];CGY.kafne=.61;
 ga('assets/fx/circ/seokju.png?v=5','assets/fx/circ/seokju21.webp?v=1');   /* 석주 「황금 선율 협주곡」 새 그림: 금빛 원 가운데(칸 높이 74%)를 발밑에 */
 CIRC.seokju=[384,384,21,.74,1.3];CGY.seokju=.74;
 ga('assets/fx/circ/jeogyeok.png?v=5','assets/fx/circ/jeogyeok21.webp?v=2');   /* 저격 큐피드 활 새 그림 — 흐릿한 네모 안개는 밝기로 걸러 냄 */
 CIRC.jeogyeok=[384,384,21,.645,1.15];CGY.jeogyeok=.645;
 ga('assets/fx/circ/dancer.png?v=4','assets/fx/circ/dancer21.webp?v=1');   /* 부채킹 「화풍 부채 연무」 새 그림 */
 CIRC.dancer=[384,384,21,.766,1.2];CGY.dancer=.766;
 ga('assets/fx/circ/beach_hit.png?v=2','assets/fx/circ/beach21_hit.webp?v=1');   /* 서핑 명중 새 그림: 파도 밑동을 대상 발밑에, 21장면 × 0.04초 */
 HITFX.beach=[384,384,21,.862,1.25,'fox',3000,40];HGY.beach=.862;
 ga('assets/fx/circ/ber_hit.png?v=2','assets/fx/circ/ber_sword.webp?v=2');   /* 베르 「천화난무」: 하늘에서 거대한 칼이 떨어져 꽂힘(swingFx 'drop': 칼 ber_sword + 꼬리·충격선 ber_iai16 + 베인 자국 ber_cut21 + 장미 꽃잎). 예전 바닥 원 지움 */
 HITFX.ber=[1100,1,1,.5,1,'drop',0];if(UFX.hwaryeon){UFX.hwaryeon.d0=UCUT+600;UFX.hwaryeon.dt=18;UFX.hwaryeon.dur=UCUT+2000}   /* 숫자는 꽂히는 순간 한꺼번에 */
 /* 2026-12-31 사용자 「체력 높은 애를 먼저 타겟」: 천화난무는 베르 5칸 안 적 중 체력이 가장 높은 적에게 떨어짐(같으면 원래 대상) */
 if(SK.hwaryeon){const f0=SK.hwaryeon.f;SK.hwaryeon.d='하늘에서 거대한 화염검을 떨어뜨려 5칸 안 체력이 가장 높은 적을 16번 베어 38%씩 피해 + 3턴 화상. [고유] 베르의 모든 공격은 수호자에게 피해 +40%';
  SK.hwaryeon.f=(u,t)=>{try{const L=(D?onMap(u.side==='a'?'e':'a'):foes(u)).filter(e=>e.hp>0&&e.on!==false&&cheb(u,e)<=5);let b=t;for(const e of L)if(!b||e.hp>b.hp)b=e;if(b&&t&&b.hp<=t.hp)b=t;if(b){b.aware=true;return f0(u,b)}}catch(_){}return f0(u,t)}}delete CIRC.ber;
 ['parade','angel4','shark','banana','ramen','uniform','rapper','fight','wbride','pierrot','icemage','gym','hanbok','reflect','windsw','a20','chunsik'].forEach(k=>ga(`assets/fx/circ/${k}.png?v=5`,`assets/fx/circ/${k}.png?v=6`));
 ['detect','rapper','cyber','wbride','pierrot','sonnet','windsw','a20'].forEach(k=>ga(`assets/fx/circ/${k}_hit.png?v=2`,`assets/fx/circ/${k}_hit.png?v=3`));
 }
