/* ===== 길드 시설 강화 창 (2026-12-23 사용자: 이동·회전 삭제, 새 시설 짓기 삭제, 업그레이드만, 우리 마을 건물에 맞게) =====
 마을이 한 장짜리 지도(05b-town3)가 되면서 자리 고르기·이동·회전·철거는 의미가 없어져 뺐음.
 목록은 마을에 실제 건물이 있고 레벨 효과가 있는 시설만(FACU). 훈련장은 마을에 건물·입구가 없어 뺌, 편의점은 레벨 효과가 없어 뺌.
 아직 Lv.0 인 시설(예전 「새 시설」)은 「Lv.1로 열기」로 바로 올림(비용 = 기존 facCost 1단계, 필요한 본부 단계 = BDEF.need).
 레벨·비용·효과 계산은 기존 FAC·facCost·facMax·ACT.facup 그대로. */
const FACU=[['guild','모험가 길드 · 길드 본부'],['tavern','춘식이 수용소 · 용병 고용'],['inn','춘식이 수용소 · 숙소'],['forge','대장간'],['alchemy','마법·잡화점'],['shop','무기·방어구 상점'],['kitchen','춘식이 식당'],['store','일반창고'],['farm','서울 감자농장']];
/* 이 창은 세로 화면용(26x-facui.js 가 가로 화면이면 그림 창을 띄우고 세로면 여기로 옴) */
P.build=function(){const st=stageOf();
 const card=([id,nm])=>{const B0=BDEF[id]||{},F=FAC[id];if(!F)return'';const l=fl(id),t=l+1,top=t>5,c=top?null:facCost(id,t),mx=facMax(id),need=B0.need||1,
  gl=id==='guild'&&!top&&S.guild.lv<guildNeed(t),locked=!l&&st<need,over=!top&&t>mx;
  const why=locked?`길드 본부 Lv.${need} 필요`:over?`본부 Lv.${t-1} 필요`:gl?`길드 Lv.${guildNeed(t)} 필요`:'';
  return`<div class="mc fcu">${II('fac_'+id,'big')}<b>${nm} <span class="tag">${l?'Lv.'+l:'Lv.0'}</span></b><small>${l?F.eff(l):F.d}</small>
  ${top?'<small>최고 레벨</small>':`<small class="dim">Lv.${t}: ${F.eff(t)}</small><small>${costTxt(c)}</small>${!canCost(c)&&!why?`<small class="bad">${lackTxt(c)}</small>`:''}
  <button class="pri" data-act="facup2" data-v="${id}" ${why||!canCost(c)?'disabled':''}>${why||(l?'업그레이드':'Lv.1로 열기')}</button>`}</div>`};
 modal(`<div class="mhead"><h2>길드 시설 강화 <small class="dim">길드 본부 Lv.${st}</small></h2><button data-act="close">닫기</button></div>
 <div class="row">${Object.keys(RES).filter(k=>!['wheat','carrot','dried'].includes(k)).map(k=>`<span class="tag" title="${RESD[k]}">${RES[k]} ${S.res[k]||0}</span>`).join('')}<span class="tag">골드 ${S.gold}</span></div>
 <p class="dim">길드 본부 레벨이 오르면 다른 시설을 더 높이 올릴 수 있어요. 시설마다 재료와 골드를 내고 업그레이드해요.</p>
 <div class="cards">${FACU.map(card).join('')}</div>`,'wide')};
ACT.facup2=v=>{const B0=BDEF[v]||{};if(!fl(v)&&stageOf()<(B0.need||1))return toast(`길드 본부 Lv.${B0.need} 이 필요해요`);ACT.facup(v)};
