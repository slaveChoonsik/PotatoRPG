/* ===== 속도 → 추가 행동 (2026-12-23 사용자: 속도에 추가 턴 행동 확률) =====
   아군(용병)만. 전투 중(inCombat)일 때, 한 유닛당 한 턴에 한 번까지.
   확률 = (속도 - 8) × 0.6%, 최대 30%  (Lv1 ≈ 0~1%, Lv40 ≈ 9~11%, Lv100 ≈ 21~27%) */
const SPDX={b:8,k:.006,max:.3};
function spdxP(u){return Math.max(0,Math.min(SPDX.max,(((u&&u.spd)||0)-SPDX.b)*SPDX.k))}
function spdxRoll(u){if(!D||!u||u.side!=='a'||!u.on||u.hp<=0||u._xT===D.turn||!inCombat())return false;
 if(Math.random()>=spdxP(u))return false;u._xT=D.turn;try{dpop(u.id,'추가 행동!','skill')}catch(e){}dlog(`${u.name}의 빠른 몸놀림! 한 번 더 움직여요`);return true}
/* 리더(직접 조종하는 용병): 행동 직후 굴려서 성공하면 다른 유닛 차례 없이 한 번 더 조종 */
{const _a=afterAct;afterAct=L=>{if(D&&L&&D.lead===L&&L.hp>0&&!(L.st&&(L.st.stun||L.st.freeze))&&onMap('e').length&&spdxRoll(L)){reap();if(!D)return;if(!onMap('a').length){dSync();return wipe()}hud();draw();return}return _a(L)}}
/* 자동으로 움직이는 동료: 한 턴이 끝난 뒤 굴려서 성공하면 한 번 더 행동 */
{const _w=worldTurn;worldTurn=eo=>{const r=_w(eo);if(eo||!D||!onMap('a').length)return r;
 for(const u of (D.party||[]).slice()){if(!D||!onMap('e').length)break;if(u===D.lead||!u.on||u.hp<=0||u.skipT||u.st&&(u.st.stun||u.st.freeze))continue;if(D.chained&&D.chained.has(u))continue;if(spdxRoll(u)){aAI(u);reap()}}
 if(D){if(!onMap('a').length){dSync();return wipe()}dSync();hud()}return r}}
