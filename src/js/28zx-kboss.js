/* ===== 여우신(kboss) 새 도트 (2026-12-31 사용자 「여우신 그림도 흐리잖아」) =====
 그림 assets/fox/kboss2.webp(528칸 24개, tools/kboss/cut.py → pack.py): 0~5 대기 · 6~11 걷기 · 12~17 발톱 · 18~20 술법(울부짖기) · 21 맞음 · 22~23 그로기. 모두 왼쪽을 봄.
 얼굴 kboss_f0~3(차분·윙크·화남·지침). 예전 160칸 시트·고해상도(_hd)는 안 씀. 패턴은 아직 17e 그대로(리마스터 설계안 FX 그림 대기). */
Object.assign(EN.kboss,{ws:'assets/fox/kboss2.webp?v=1',S:528,hd:1,lf:0,rage:null,wf:{d:[0,1,2,3,4,5],u:[6,7,8,9,10,11],l:[6,7,8,9,10,11],a:[12,13,14,15,16,17]},hf:[21],
 pose(u,now){
  if(u.down)return 22+Math.floor(now/400)%2;                       // 그로기
  if(u.hitAt&&now-u.hitAt<260)return 21;                           // 맞음
  if(u.lt&&now-u.lt<540)return 12+Math.min(5,Math.floor((now-u.lt)/90)); // 때리는 순간 발톱 6칸
  const W=D&&D.warn;if(W&&W.u===u.id){W._kb=W._kb||now;return 18+Math.min(2,Math.floor((now-W._kb)/260))} // 예고 중 = 울부짖기
  const mv=u.ax!=null&&(now-(u.at||0))/STEP<1;if(mv)return 6+Math.floor(now/120)%6;
  return Math.floor(now/200)%6}});
BFACE.kboss='assets/fox/kboss_f0.png?v=1';
