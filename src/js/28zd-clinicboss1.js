/* 연세탈모의원 원장 1막 새 도트(2026-12-29 사용자 시트, tools/bosscut.py 300 150 g4x4) — 앞 4·뒤 4·왼쪽 걷기 4·공격 4(레이저). 2막(hboss2, 가발 탈락) 2026-12-29 사용자 시트 6×4 → boss2.webp 300칸 24장: 앞 6·뒤 6·왼쪽 걷기 6·공격 6(치료기 내려치기, 원본은 오른쪽을 봐서 좌우 뒤집음) */
Object.assign(EN.hboss,{ws:'assets/clinic/boss1.webp?v=2',S:300,lf:0,wf:{d:[0,1,2,3],u:[4,5,6,7],l:[8,9,10,11],a:[12,13,14,15]},hf:null,bigA:1});
{const _bs=bossScale;bossScale=function(u){return u&&(u.type==='hboss'||u.type==='hboss2')?2.7:_bs.apply(this,arguments)}}
Object.assign(EN.hboss2,{ws:'assets/clinic/boss2.webp?v=2',S:300,lf:0,wf:{d:[0,1,2,3,4,5],u:[6,7,8,9,10,11],l:[12,13,14,15,16,17],a:[18,19,20,21,22,23]},hf:null,bigA:1});
/* 원장 1막 특수 동작(2026-12-29 사용자 시트 4×4 → boss1.webp 16~31칸): 16~19 샴푸 흔들기·뿌리기 · 20~23 손가락 튕겨 부르기 · 24~27 기절(별) · 28~31 놀람 → 가발 날아감 → 머리 감싸기 */
EN.hboss.pose=function(u,now){
 if(u.wigAt){const e=now-u.wigAt;return e<400?28:e<800?29:e<1300?30:31}
 if(u.chHair&&now-u.chHair<1000)return [28,29][Math.floor((now-u.chHair)/170)%2];
 if(u.down>0)return [24,25,26,25][Math.floor(now/280)%4];
 const W=D&&D.warn;if(W&&W.u===u.id&&W.k==='ch_soap')return W.cd<=1?[18,19][Math.floor(now/260)%2]:[16,17][Math.floor(now/180)%2];
 if(u.snapAt&&now-u.snapAt<900)return 20+Math.min(3,Math.floor((now-u.snapAt)/220));
 return null};
/* 치료 의자·인턴·진단처럼 예고 없이 바로 쓰는 패턴은 손가락 튕기기 */
{const _s=BPAT.hboss.start;BPAT.hboss.start=function(u){const r=_s.apply(this,arguments);try{if(r&&u.type==='hboss'&&!(D.warn&&D.warn.u===u.id))u.snapAt=performance.now()}catch(e){}return r}}
/* 50%에서 2막으로 넘어갈 때: 장면 전에 전장에서 가발이 날아가는 동작을 먼저 보여 줌(1막 그림으로) */
{const _e=ep2Phase;ep2Phase=async function(){try{const b=D&&D.units.find(z=>z.on&&z.type==='hboss2');if(b){try{sqBgm('')}catch(e){}b.wigAt=performance.now();try{SFX.play('warn')}catch(e){}await wait(1700);b.wigAt=0}}catch(e){}return _e.apply(this,arguments)}}
{const _bd=bigDraw;bigDraw=function(x,u){if(u&&u.type==='hboss2'&&u.wigAt){u.type='hboss';try{return _bd.apply(this,arguments)}finally{u.type='hboss2'}}return _bd.apply(this,arguments)}}
/* 원장 2막 특수 동작(2026-12-29 사용자 시트 4×4 → boss2.webp 24~39칸): 24~27 샴푸(지금 패턴엔 안 씀) · 28~31 머리 광내기 → 번쩍(반사광 예고) · 32~35 집게(모발 이식 예고) · 36~39 벽에 부딪혀 넘어짐(그로기) */
EN.hboss2.pose=function(u,now){
 if(u.down>0){if(!u._dn)u._dn=now;const e=now-u._dn;return e<250?36:e<550?37:e<900?38:39}u._dn=0;
 const W=D&&D.warn;if(W&&W.u===u.id){
  if(W.k==='ch_ray'||W.k==='ch_mir')return W.second||W.cd<=1?31:[28,29,30,29][Math.floor(now/200)%4];
  if(W.k==='ch_graft')return W.cd<=1?[34,35][Math.floor(now/300)%2]:[32,33][Math.floor(now/260)%2]}
 return null};
/* 원장 2막 얼굴 8개(2026-12-29 사용자 시트, assets/clinic/f2/0~7: 기본·웃음·크게 웃음·놀람·화남·당황·비웃음·아파함). 전투 중 대사는 내용에 따라 고름 */
BFACE.hboss2='assets/clinic/f2/0.png?v=1';
{const F2=k=>'assets/clinic/f2/'+k+'.png?v=1',_bs=bSay;bSay=function(u,t){if(u&&u.type==='hboss2'){const k=/가발.*어디|아파|으악|기절/.test(t)?7:/가발|거기 서|!!!/.test(t)?4:/광택|반사/.test(t)?2:/모발|이식|환자분/.test(t)?6:/들킴|비밀|보지 마/.test(t)?5:0;BFACE.hboss2=F2(k);setTimeout(()=>{BFACE.hboss2=F2(0)},(arguments[2]??600)+50)}return _bs.apply(this,arguments)}}
/* 1막 그로기 대사: 아직 가발을 쓰고 있어서 「가발 어디 감」은 2막에만 */
BGRG.hboss='으윽… 치료가… 나한테 들어옴…';
