const esc=x=>String(x??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
let state=null, dayView='home', activeGroup='life', selectedAction=null;const app=document.getElementById('app'),modal=document.getElementById('modal');
function read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
// Rarity is a designer-assigned display tier, not a probability or a gameplay requirement.
const endingRarityDefaults={"missing":"R","married":"SR","gray_spy":"SSR","xz_war_god":"SSR","fan_sponsor":"SR","insolvent":"N","burnout":"N","end_mx918t5i":"SR","mama":"R","indie_brand":"R","debt":"N","viral":"SR","solo":"R","worker":"N","ordinary":"N","ssr":"SSR","queen":"SSR","host_tower_smash_achievement":"SSR","fem_natural_hero":"SSR","rich":"SR","director_cannes_ach":"SR","xz_counter_hero":"SR","model_friend":"SR","karaoke_goose":"SR","ach_bro_mxlzcpt1":"SR","ach_bro_mxm393qn":"SR","charity_free":"SR","xz_escape":"R","tech":"R","sister":"R","pay":"R","loan_free":"R","ach_bro_mxm1nql8":"R","health_black_clinic":"N","ach_bro_mxlzzhxl":"N"};
const endingRarityColors={N:'#5aa9ff',R:'#38d9e8',SR:'#c87dff',SSR:'#f5c451'};
function endingRarity(e){const r=DATA.endings.find(x=>x.id===e?.id)?.rarity;return Object.hasOwn(endingRarityColors,r)?r:(endingRarityDefaults[e?.id]||'N');}
function endingRarityBadge(e,withLabel=false){const r=endingRarity(e);return `<span class="ending-rarity" data-rarity="${r}" style="--ending-tier:${endingRarityColors[r]}" title="设计稀有等级，非玩家达成率">${withLabel?'<span>结局稀有度</span> ':''}<b>${r}</b></span>`;}
const historicalEnds=()=>['street_text_flex_v8','street_text_flex_v7','street_text_flex_v6','street_text_flex_v5','street_text_flex_v4','street_text_flex_v3','street_text_flex_v2'].flatMap(k=>read(k+'_ends')||[]);
const archive=()=>[...new Set([...historicalEnds(),...(read(KEY+'_achievements')||[])])].filter(id=>ENDS.some(e=>e.id===id));
const achievementArchive=()=>[...new Set([...historicalEnds(),...(read(KEY+'_achievements')||[])])].filter(id=>ACHIEVEMENTS.some(e=>e.id===id));
const cardArchive=()=>(read(KEY+'_cards')||read('street_text_flex_v7_cards')||read('street_text_flex_v6_cards')||read('street_text_flex_v5_cards')||read('street_text_flex_v4_cards')||read('street_text_flex_v3_cards')||read('street_text_flex_v2_cards')||[]).filter(id=>!!CL[id]);
function save(){if(!state)return;collectAchievements(state);quietObserve(state);let savedAchievements=achievementArchive();window.NightStats?.observe(state);write(KEY,state);write(KEY+'_cards',[...new Set([...cardArchive(),...state.clients])]);write(KEY+'_achievements',[...new Set([...savedAchievements,...(state.achievements||[])])]);if(state.ending)write(KEY+'_ends',[...new Set([...archive(),state.ending])]);}
function achievementHTML(s,today=false){const found=ACHIEVEMENTS.filter(a=>(s.achievements||[]).includes(a.id)&&(!today||s.achievementDays?.[a.id]===s.day));if(!found.length)return today?'':'<section class="achievement-section"><h3>本局成就 · 0</h3><p class="mini">这次没有获得额外成就。</p></section>';return `<section class="achievement-section"><div class="achievement-heading">${ico('gift')} <b>${today?'今日解锁成就':'本局成就'} · ${found.length}</b></div>${found.map(a=>{const r=endingRarity(a);return `<div class="achievement-item" data-rarity="${r}" style="--tier:${endingRarityColors[r]}"><strong><span class="album-ach-tag" data-rarity="${r}">${r}</span>${esc(a.name)}</strong><p>${esc(a.desc)}</p></div>`;}).join('')}</section>`;}
const paths={cash:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M16 15h2"/>',charm:'<path d="m12 3 2.2 6.8H21l-5.5 4 2.1 6.7-5.6-4.1-5.6 4.1 2.1-6.7L3 9.8h6.8z"/>',power:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',fame:'<path d="M4 10v4h3l9 5V5l-9 5zM19 8l2-2m-2 10 2 2"/>',energy:'<rect x="3" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10h9v4H6z"/>',mind:'<path d="M12 20s-8-4.6-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.4-8 10-8 10Z"/>',tech:'<path d="m5 19 12-12M13 5l6 6M16 3l5 5M3 21l3-7 4 4z"/>',map:'<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',job:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18"/>',menu:'<path d="M5 6h14M5 12h14M5 18h14"/>',alert:'<path d="m12 3 10 18H2zM12 9v5m0 3v1"/>',rest:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',meal:'<path d="M4 3v8c0 3 6 3 6 0V3M7 3v18M18 3c-3 3-3 9 0 9h2V3zm2 9v9"/>',look:'<path d="m12 3 2 6 6 3-6 2-2 7-2-7-6-2 6-3z"/>',network:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20v-3a6 6 0 0 1 12 0v3m1-5a4 4 0 0 1 7 3v2"/>',host:'<path d="M8 3h8l-1 6-3 3-3-3zM12 12v8m-5 0h10"/>',stream:'<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',quit:'<path d="M10 4H4v16h6m4-12 5 4-5 4m5-4H8"/>',shiftprep:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>',solo:'<path d="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-2a8 8 0 0 1 16 0v2"/>',move:'<path d="M4 12h16m-6-6 6 6-6 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
const ico=(k)=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[k]||paths.job}</svg>`;
function effects(d){return `<div class="effects">${Object.entries(d||{}).filter(([k,v])=>v!==0).map(([k,v])=>`<span class="effect ${v<0?'minus':''}">${STATS[k]} ${v>=0?'+':'−'}${k==='cash'?'¥':''}${Math.abs(v)}</span>`).join('')}</div>`;}
function chooseButton(label,hint,act,disabled=false,flavor='',risk=null){return `<button class="choice${label==='《舞女泪》'?' song-self':''}" data-act="${act}" ${disabled?'disabled':''}><strong>${esc(label)}</strong><span class="arrow">${disabled?'·':'›'}</span>${hint||risk?`<span class="hint${risk?' risk-hint':''}">${risk?`<span class="risk-tone ${esc(risk.tone)}"><i aria-hidden="true"></i>${esc(risk.label)}</span>${hint?' · ':''}`:''}${esc(hint||'')}</span>`:''}${flavor?`<span class="flavor">${esc(flavor)}</span>`:''}</button>`;}
// Qualitative feedback is presentation only. Never simulate a probability or advance the real seed.
const encounterChecks={
 'first:0':{stat:'power',type:'minor',good:'更容易获得同行认可',bad:'容易被同行压一头'},
 'hairpull:0':{stat:'power',type:'danger',good:'',bad:'受伤风险'},
 'street_bag:0':{stat:'power',type:'danger',good:'',bad:'受伤及财物损失风险'},
 'street_harass:0':{stat:'power',type:'danger',good:'',bad:'受伤风险'},
 'xz_trap:0':{stat:'power',type:'fatal',good:'仍有较大损耗',bad:'可能提前结束本局'},
 'event_mx7kn3g2:0':{stat:'mind',type:'fatal',good:'仍会受到精神冲击',bad:'可能提前结束本局'},
 'fan_daughter:0':{stat:'power',type:'danger',good:'',bad:'损耗较大'},
 'anon_stalker:0':{stat:'power',type:'danger',good:'',bad:'损耗较大'},
 'live:1':{stat:'tech',type:'minor',good:'直播效果更好',bad:'直播效果有限'},
 'publicity:0':{stat:'charm',type:'minor',good:'更容易获得认可',bad:'评选效果有限'},
 'soloRich:0':{stat:'fame',type:'minor',good:'更有把握获得高稀有度客卡',bad:'普通高阶客卡'}
};
const encounterRescues={'fan_daughter:2':{name:'红姐',hint:'姐妹救援'},'anon_stalker:1':{name:'阿杰',hint:'朋友救援'}};
function encounterCosts(e,c,i,s,o){
 const d=o.e||{},m=mindForEvent(e.id,c.legacyIndex??i,o,s),parts=[];
 if(o.skip&&!o.end)parts.push('休班');
 if(d.cash)parts.push((d.cash>0?'+':'−')+'¥'+Math.abs(d.cash));
 if(d.energy)parts.push('体力 '+(d.energy>0?'+':'−')+Math.abs(d.energy));
 if(m)parts.push('精神 '+(m>0?'+':'−')+Math.abs(m));
 // Growth is qualitative here; exact attributes remain available in their detail sheet.
 for(const k of ['charm','power','fame','tech'])if(d[k])parts.push(STATS[k]+(d[k]>0?'提升':'下降'));
 if(d.online)parts.push('网络人气 '+(d.online>0?'+':'−')+Math.abs(d.online));
 return parts;
}
function encounterCheckResult(e,i,s,spec){
 const cfg=DATA.events.find(x=>x.id===e.id)?.choices[i];if(!cfg)return null;
 const bs=cfg.branches||[],matching=bs.find(b=>conditionsPass(s,b.conditions));
 const checks=bs.filter(b=>(b.conditions||[]).some(x=>x.field===spec.stat));
 if(checks.length){
   if(matching)return checks.includes(matching);
   if(cfg.outcome!=='legacy')return false;
 }
 if(cfg.outcome==='legacy'){
   // Read the live legacy function, not the editable example/hint or a duplicated threshold.
   const original=ORIGINAL_EVENTS[e.id]?.choices[cfg.legacyIndex]?.fn;
   const match=String(original||'').match(new RegExp('s\\.'+spec.stat+'\\s*(>=|<=|===|>|<)\\s*(-?\\d+(?:\\.\\d+)?)'));
   if(match){const op={'>=':'gte','<=':'lte','===':'eq','>':'gt','<':'lt'}[match[1]];return conditionsPass(s,[{field:spec.stat,op,value:Number(match[2])}]);}
 }
 return null;
}
function encounterChoice(e,c,i,s){
 const key=e.id+':'+i,ok=window.__nsDirFree?true:c.ok(s),spec=encounterChecks[key],rescue=encounterRescues[key];
 /* NS_V10_13_UI */
 if(c.hiddenWhenLocked&&!ok)return '';
 if(c.id==='xz_counter'&&ok){const o=c.fn(deepCopy(s));return chooseButton(c.title,['隐藏反杀路线',...encounterCosts(e,c,i,s,o)].filter(Boolean).join(' · '),'night:'+i,false,'',{label:'战神反杀 · 有胜算',tone:'good'});}
 if(c.id==='xz_continue_fight'){return `<button class="choice battle-cta" data-act="night:${i}"><strong>${esc(c.title)}</strong><span class="arrow">⚡</span><span class="hint">无需判定 · 一击反杀 · 解锁隐藏结局</span></button>`;}
 let hint='',risk=null;
 if(rescue){
   if(!ok){const broGone=key==='anon_stalker:1'&&(has(s,'bro_blocked')||has(s,'bro_wedding_fail')||has(s,'bro_divorced'));return chooseButton(c.title,broGone?(has(s,'bro_blocked')?'对方已将你拉黑':'你们早已不再联系'):'关系尚未到位','night:'+i,true,'',{label:broGone?'已断联':'暂不可求助',tone:'muted'});}
   const o=c.fn(deepCopy(s));hint=[rescue.hint,...encounterCosts(e,c,i,s,o)].join(' · ');risk={label:'有人撑腰',tone:'good'};
 }else if(spec){
   if(!ok)return chooseButton(c.title,'当前条件不足','night:'+i,true);
   const passed=encounterCheckResult(e,i,s,spec),copy=deepCopy(s),o=c.fn(copy);
   if(passed!==null){
     const mindRisk=s.mind+mindForEvent(e.id,c.legacyIndex??i,o,copy)<=0;
     const fatal=o.end==='missing'||mindRisk;
     const label=fatal?'非常危险':passed?(spec.type==='minor'?'较有把握':'有胜算'):(spec.type==='minor'?'把握不大':spec.type==='fatal'?'非常危险':'比较危险');
     risk={label,tone:fatal||(!passed&&spec.type==='fatal')?'severe':passed?'good':spec.type==='minor'?'muted':'warning'};
     hint=[o.end==='missing'?'可能提前结束本局':mindRisk?'精神可能耗尽':passed?spec.good:spec.bad,...encounterCosts(e,c,i,s,o)].filter(Boolean).join(' · ');
   }else{
     // If the creator replaces a conditional result with a fixed result, do not invent a check.
     hint=encounterCosts(e,c,i,s,o).join(' · ')||'按当前剧情结果结算';
   }
 }else hint=eventMindHint(e,c,i,s);
 return chooseButton(c.title,hint,'night:'+i,!ok,'',risk);
}
function rescueStatus(e,s){const entry=Object.entries(encounterRescues).find(([key])=>key.startsWith(e.id+':'));if(!entry)return '';const [key,r]=entry,i=Number(key.split(':').at(-1));const broGone=key==='anon_stalker:1'&&(has(s,'bro_blocked')||has(s,'bro_wedding_fail')||has(s,'bro_divorced'));return `<p class="mini rescue-status">${esc(r.name)} · ${e.choices[i]?.ok(s)?'可以求助':broGone?'已断联，无法求助':'暂时无法求助'}</p>`;}

function logs(s){if(!s.history.length)return '';return `<details><summary>夜班流水 · ${s.history.length} 天</summary>${s.history.slice().reverse().map(h=>`<div class="logitem"><b>第${h.day}天 · ${esc(DIST[h.district])}</b> <span class="mini">${esc(JOBS[h.job]?.name||h.job)}</span><p>${esc(h.action)} / ${esc(h.event)}</p><p class="mini">班次到账 ${money(h.income)} · 余额 ${money(h.cash)}${h.rejected?' · 拒接'+(h.encounteredCard&&CL[h.encounteredCard]?'：'+esc(CL[h.encounteredCard].name):''):h.card&&CL[h.card]?' · '+CL[h.card].r+' '+esc(CL[h.card].name):''}</p>${ambientHTML(h.ambient)}</div>`).join('')}</details>`;}
const signedMoney=n=>`${n>=0?'+':'−'}¥${Math.abs(n).toLocaleString('zh-CN')}`;
function silhouette(kind='suit'){
 const shapes={student:'<path d="M30 38c-1-19 10-29 25-26 11-7 28 1 30 15l-4 16-7-13-12 8-14-9-9 14Z"/><path d="M20 112l14-28 17-8 9 11 9-11 18 8 14 28Z"/>',fit:'<path d="M32 35Q34 13 60 13T88 35L83 49H36Z"/><path d="M5 112 18 85 47 76 60 92 73 76 102 85 115 112Z"/>',round:'<path d="M26 39Q26 15 60 15T94 39L86 56H34Z"/><path d="M9 112Q12 82 42 77L60 88 78 77Q109 82 112 112Z"/>',cap:'<path d="M30 40V26Q33 13 61 13T88 32L105 40H30Z"/><path d="M15 112l14-27 19-9 12 12 12-12 19 9 14 27Z"/>',helmet:'<path d="M25 39Q24 15 50 12V8H70V12Q96 15 95 39H104V45H16V39Z"/><path d="M10 112l17-28 19-7 14 12 14-12 19 7 17 28Z"/>',woman:'<path d="M29 88V37Q29 12 60 12T91 37V88L76 78H44Z"/><path d="M12 112l14-23 22-12 12 13 12-13 22 12 14 23Z"/>',glasses:'<path d="M30 37Q26 12 58 14Q86 7 90 34L84 48 75 31 56 33 40 30 34 48Z"/><path d="M12 112l13-25 22-10 13 12 13-12 22 10 13 25Z"/>',suit:'<path d="M31 35Q28 18 48 15L61 8 84 19 90 36 84 48 75 28 44 31 35 48Z"/><path d="M7 112l18-27 22-9 13 16 13-16 22 9 18 27Z"/>'};
 return `<svg class="silhouette" aria-hidden="true" viewBox="0 0 120 112"><g fill="currentColor"><path d="M38 40Q35 29 60 28T82 40V53Q82 70 68 76V85H52V76Q38 70 38 53Z"/>${shapes[kind]||shapes.suit}</g>${kind==='glasses'?'<path d="M39 43h17v10H39zM64 43h17v10H64zM56 47h8" fill="none" stroke="var(--cardtint)" stroke-width="2.5"/>':kind==='suit'?'<path d="M47 79l13 13 13-13-5 33H52Z" fill="var(--cardtint)"/><path d="M60 92l4 6-4 12-4-12Z" fill="currentColor"/>':''}</svg>`;
}
function customerCard(c){return `<div class="customer-card rarity-${esc(c.r)}"><div class="portrait has-art">${albumClientArtHTML(c,true)}</div><div class="customer-copy"><div class="rarity-label">${esc(c.r)} <span>客卡</span></div><h2>${esc(c.name)}</h2><p>${esc(c.desc)}</p></div></div>`;}
/* NS_V10_16: contextual ledger and ring status. No task list or unread markers. */
function workLabel(s){return job(s).name+(s.job==='biz'?' · '+ringNames[ringRank(s)]:'');}
function ringProgressLine(s){if(s.job!=='biz')return '';const r=ringRank(s);if(r===2)return '黑环 · 可参加门店宣传拍摄';const event=DATA.events.find(e=>e.id===(r===0?'ring_orange':'ring_black'));if(!event||event.enabled===false)return ringNames[r];const goal=(field,fallback)=>event.conditions.find(c=>c.field===field&&c.op==='gte')?.value??fallback;const n=goal('bizShifts',r===0?3:7),k=goal('bizServed',r===0?2:5),f=goal('fame',r===0?16:28);return `${r===0?'橙环':'黑环'}评选：班次 ${Math.min(bizShifts(s),n)}/${n} · 接待 ${Math.min(bizServed(s),k)}/${k} · 名声 ${Math.min(s.fame,f)}/${f}`;}
function financeHTML(s){const loans=loanList(s).filter(l=>loanBalance(l)>0);const opts=financeOptions(s);return `<div class="resultmoney"><span>当前存款</span><b>${money(s.cash)}</b></div><div class="detailrows"><div><span>未偿债务</span><b>${money(debtBalance(s))}</b></div>${loans.length?`<div><span>扣除债务后的余额</span><b>${money(netWorth(s))}</b></div>`:''}</div>${loans.map(l=>`<div class="loan-note"><b>${l.source==='micro'?'小额贷款':esc(DATA.npcs.find(n=>n.id===l.source)?.name||'姐妹')} · ${money(loanBalance(l))}</b><p class="mini">本金 ${money(l.principal)}${l.source==='micro'?` · 利息 ${money(l.interest)} · D${l.dueDay} 到期${s.day>l.dueDay?'（已逾期）':''}`:' · 无息'}</p></div>`).join('')}${opts.map(o=>`<button class="secondary finance-choice" data-act="finance-do:${esc(o.id)}"><b>${esc(o.title)}</b><small>${esc(o.hint)}</small></button>`).join('')}${s.phase!=='result'&&(loans.length||s.cash<0)?'<p class="mini">收工后可以在账单中处理借款与还款，不占行动点。</p>':''}${s.phase==='result'&&s.cash<0&&!opts.some(x=>x.kind==='borrow')?'<p class="mini">目前没有可用借款机会。</p>':''}${s.phase==='result'&&s.cash<rescueLimit(s)&&s.forcedEnd==='insolvent'?'<p class="mini">如果不改善余额，本局将在收工后结束。</p>':''}<button class="secondary" data-act="close">返回</button>`;}
function financeResult(s){const show=(s.cash<0||debtBalance(s)>0)&&(!s.forcedEnd||s.forcedEnd==='insolvent');if(!show)return '';const hasBorrow=financeOptions(s).some(x=>x.kind==='borrow');return `<div class="finance-entry"><button class="secondary" data-act="finance">${s.cash<0&&hasBorrow?'余额不足 · 查看借款':debtBalance(s)>0?'欠款 '+money(debtBalance(s))+' · 查看账本':'余额不足 · 查看账本'} ${arrow()}</button></div>`;}

// Motion 3: pure presentation. Compare actual night net income, not loans or projected wages.
function payRecord(s){const amount=s.result?.income?.net;if(!Number.isFinite(amount)||amount<=0)return false;const prev=(s.history||[]).filter(h=>h.day<s.day&&Number.isFinite(h.income)&&h.income>0).map(h=>h.income);return prev.length>0&&amount>Math.max(...prev);}
function payFeedbackHTML(amount,record=false){const pos=amount>0,kind=pos?'positive':amount<0?'negative':'zero';return `<div class="ns-pay-feedback ${kind}${record?' record':''}"><div class="ns-pay-main"><small>${record?'刷新本班到账纪录':pos?'本班实际到账':amount<0?'本班净支出':'本班未到账'}</small><strong class="ns-pay-amount">${signedMoney(amount)}</strong></div><span class="ns-pay-stamp">${pos?ico('cash'):''}${record?'NEW BEST':pos?'已结算':amount<0?'支出':'已记录'}</span></div>`;}
function drawReceipt(r){let x=r.income;return `<div class="night-breakdown"><div class="kicker">夜班工资单</div>${x.why?`<p class="mini">${esc(x.why)}</p>`:''}${x.base?`<div class="receiptline"><span>${x.bizShift?'接待班费':'当班底薪'}</span><b>${money(x.base)}</b></div>`:''}<div class="receiptline"><span>${x.fixedPay?'额外工作报酬':'客卡收益'}</span><b>${money(x.gross)}</b></div>${x.tip?`<div class="receiptline"><span>${x.gross===0?'额外收益':'额外小费'}</span><b>+${money(x.tip)}</b></div>`:''}${!x.fixedPay&&JOBS[x.j]?.cut?`<div class="receiptline"><span>门店抽成（${cut(x.j)}）</span><b>−${money(x.cut)}</b></div>`:''}${r.karaoke?`<div class="receiptline"><span>点歌奖惩</span><b>${signedMoney(x.songAdjustment||0)}</b></div>`:''}${x.held?`<div class="receiptline"><span>暂缓到账</span><b>−${money(x.held)}</b></div>`:''}${x.bizShift?`<div class="receiptline"><span>商K手环费</span><b>${signedMoney(-(x.ringFee||0))}</b></div>`:''}<div class="receiptline total"><span>夜班到账</span><b>${signedMoney(x.net)}</b></div></div>`;}
function validSave(s){return s?.v===8&&['day','dayextra','night','hunt','client','result'].includes(s.phase)&&!!JOBS[s.job]&&s.district>=0&&s.district<3&&(!['dayextra','night'].includes(s.phase)||!!EV[s.event]&&EV[s.event].choices.some(c=>window.__nsDirFree||c.ok(s)))&&(s.phase!=='hunt'||Array.isArray(s.pending?.hunt)&&s.pending.hunt.length===3)&&(s.phase!=='client'||!!s.pending?.income?.card&&!!CL[s.pending.income.card])&&(s.phase!=='result'||!!s.result?.income);}
function closeModal(){EndingPoster.close();modal.hidden=true;modal.innerHTML='';}
let albumTab='endings',albumFilter='all',albumOpen=null;
const rarityRank={SSR:0,SR:1,R:2,N:3};
const CLIENT_ART_SPECIAL={c12:0,c13:1,c15:2,c8:3,c9:4,c10:5,c11:6,c14:7,cos:8,client_mxa0e49a:9,client_mxa0l3g5:10,c_mxlks29q:11};
const CLIENT_ART_GEN={cap:12,helmet:13,glasses:14,round:15,student:16,suit:17,fit:18,woman:19};
function clientArtSlot(c){
 if(c&&(c.r==='SSR'||c.r==='SR')&&Object.hasOwn(CLIENT_ART_SPECIAL,c.id))return CLIENT_ART_SPECIAL[c.id];
 return Object.hasOwn(CLIENT_ART_GEN,c?.silhouette)?CLIENT_ART_GEN[c.silhouette]:17;
}
function albumClientArtHTML(c,hit){
 if(!hit)return `${silhouette(c.silhouette)}<span class="album-client-q">?</span>`;
 const idx=clientArtSlot(c),col=idx%5,row=Math.floor(idx/5);
 const x=(col/4*100).toFixed(4),y=(row/3*100).toFixed(4);
 return `<span class="client-art-sprite" style="background-position:${x}% ${y}%" role="img" aria-label="${esc(c.name)}"></span>`;
}
function collectionHTML(){
 const a=archive(),b=cardArchive(),ac=achievementArchive();
 const mig=`<button class="secondary migrate-inline-btn" data-act="migrate-modal">${isOldOrigin()?'把这里的图鉴与成就迁到新域名 →':'换域名图鉴 / 成就没了？从旧网址一键找回 →'}</button>`;
 const tabs=`<div class="album-tabs" role="tablist">${[['endings','结局',`${a.length}/${ENDS.length}`],['achievements','成就',`${ac.length}/${ACHIEVEMENTS.length}`],['clients','客卡',`${b.length}/${clients.length}`]].map(([k,n,cnt])=>`<button type="button" role="tab" aria-selected="${albumTab===k}" class="${albumTab===k?'active':''}" data-act="album-tab:${k}">${n}<span>${cnt}</span></button>`).join('')}</div>`;
 if(albumTab==='endings'){
  const ordered=ENDS.slice().sort((x,y)=>(rarityRank[endingRarity(x)]??9)-(rarityRank[endingRarity(y)]??9));
  const list=ordered.filter(e=>{const hit=a.includes(e.id),r=endingRarity(e);return albumFilter==='all'?true:albumFilter==='done'?hit:albumFilter==='todo'?!hit:r===albumFilter;});
  const fbar=`<div class="album-bar"><div class="album-filters">${[['all','全部'],['done','已解锁'],['todo','未解锁'],['SSR','SSR'],['SR','SR'],['R','R'],['N','N']].map(([k,n])=>`<button type="button" class="${albumFilter===k?'active':''}" data-act="album-filter:${k}">${n}</button>`).join('')}</div></div>`;
  return mig+tabs+fbar+`<div class="album-grid">${list.map(e=>{const hit=a.includes(e.id),open=albumOpen==='e:'+e.id,r=endingRarity(e),col=endingRarityColors[r];return `<button type="button" class="album-card is-end ${hit?'':'locked'} ${open?'is-open':''}" data-rarity="${r}" style="--tier:${col}" data-act="album-open:e:${esc(e.id)}" aria-expanded="${open}"><div class="album-card-head">${endingRarityBadge(e)}<span class="album-state">${hit?'已解锁':'线索'}</span></div><b>${hit?esc(e.name):'？？？'}</b><p>${hit?esc(e.desc):esc(e.hint||'尝试不同的选择，探索这段人生。')}</p></button>`;}).join('')||'<div class="album-empty">当前筛选下还没有结局。</div>'}</div><p class="mini">点击任意卡片可展开完整文案或线索。</p>`;
 }
 if(albumTab==='achievements'){
  const ordered=ACHIEVEMENTS.slice().sort((x,y)=>(rarityRank[endingRarity(x)]??9)-(rarityRank[endingRarity(y)]??9));
  const list=ordered.filter(e=>{const hit=ac.includes(e.id),r=endingRarity(e);return albumFilter==='all'?true:albumFilter==='done'?hit:albumFilter==='todo'?!hit:r===albumFilter;});
  const fbar=`<div class="album-bar"><div class="album-filters">${[['all','全部'],['done','已解锁'],['todo','未解锁'],['SSR','SSR'],['SR','SR'],['R','R'],['N','N']].map(([k,n])=>`<button type="button" class="${albumFilter===k?'active':''}" data-act="album-filter:${k}">${n}</button>`).join('')}</div></div>`;
  return mig+tabs+fbar+`<div class="album-grid">${list.map(e=>{const hit=ac.includes(e.id),open=albumOpen==='a:'+e.id,r=endingRarity(e),col=endingRarityColors[r];return `<button type="button" class="album-card is-ach ${hit?'':'locked'} ${open?'is-open':''}" data-rarity="${r}" style="--tier:${col}" data-act="album-open:a:${esc(e.id)}" aria-expanded="${open}"><div class="album-card-head"><span class="album-ach-tag" data-rarity="${r}">${r} · 成就</span><span class="album-state">${hit?'已达成':'线索'}</span></div><b>${hit?esc(e.name):'？？？'}</b><p>${hit?esc(e.desc):esc(e.hint||'探索不同的人生经历。')}</p></button>`;}).join('')||'<div class="album-empty">当前筛选下还没有成就。</div>'}</div><p class="mini">点击任意卡片可展开完整说明或线索。</p>`;
 }
 const orderedC=clients.slice().sort((x,y)=>(rarityRank[x.r]??9)-(rarityRank[y.r]??9));
 const listC=orderedC.filter(c=>albumFilter==='all'?true:albumFilter==='done'?b.includes(c.id):albumFilter==='todo'?!b.includes(c.id):c.r===albumFilter);
 const activeC=listC.find(c=>albumOpen==='c:'+c.id)||null;
 const lockClue={N:'普通客卡，日常营业中有机会遇见。',R:'稀有客卡，提升地盘与工作场所可增加遇见机会。',SR:'超稀有客卡，更高级的地盘和门店更容易遇见。',SSR:'极稀有客卡，高级场所的正常营业中机会更高。'};
 const detail=activeC?(()=>{const hit=b.includes(activeC.id);return `<div class="album-client-detail rarity-${esc(activeC.r)} ${hit?'':'locked'}"><div class="album-client-pic ${hit?'has-art':''}">${albumClientArtHTML(activeC,hit)}</div><div class="album-client-copy"><strong><span class="rarity r${activeC.r}">${activeC.r}</span>${hit?esc(activeC.name):'未遇见客卡'}</strong><p>${hit?esc(activeC.desc):esc(lockClue[activeC.r]||'继续营业，等待偶遇。')}</p></div></div>`;})():'';
 const fbar=`<div class="album-bar"><div class="album-filters">${[['all','全部'],['done','已遇见'],['todo','未遇见'],['SSR','SSR'],['SR','SR'],['R','R'],['N','N']].map(([k,n])=>`<button type="button" class="${albumFilter===k?'active':''}" data-act="album-filter:${k}">${n}</button>`).join('')}</div></div>`;
 return mig+tabs+fbar+detail+`<div class="album-clients">${listC.map(c=>{const hit=b.includes(c.id),sel=albumOpen==='c:'+c.id;return `<button type="button" class="album-client rarity-${esc(c.r)} ${hit?'':'locked'} ${sel?'selected':''}" data-act="album-open:c:${esc(c.id)}"><div class="album-client-pic ${hit?'has-art':''}">${albumClientArtHTML(c,hit)}</div><span class="rarity r${c.r}">${c.r}</span><b>${hit?esc(c.name):'？？？'}</b></button>`;}).join('')||'<div class="album-empty">当前筛选下还没有客卡。</div>'}</div><p class="mini">点击客卡查看简介与出没提示。</p>`;
}
function refreshCollection(){const content=modal.querySelector('.modalcontent');if(content)content.innerHTML=collectionHTML();}
function collection(){albumFilter='all';albumOpen=null;openModal('人生图鉴',collectionHTML());}
function help(){openModal('公主的员工手册',`<p>最多${DAYS}天一局，可能因经济或精神压力提前离场。淡村路尾每天安排一次全天行动；探索天下人间后分为上午和下午。两个时段均可休息、消费、交友或提升；提升与事业合计每天限一次，睡觉可重复，其他同一行动每天限一次。下午可以免费逛街或直接结束白班。夜班仍每天一次。夜晚处理遭遇事件，然后结算底薪、客卡收益、抽成和生活费。每天自然恢复 ${DATA.settings.recovery.energy} 体力、${DATA.settings.recovery.mind} 精神。每班额外消耗精神：个体户5/8/11，场所8/11/15（随地盘）。精神低于30时客卡收益降20%，≤14触发休班事件；归零提前结束。每日生活费为 ¥${DATA.settings.living.join("/")}。余额低于负债红线（${DATA.settings.debtLimit.join("/")}）提前结束。</p><p>个体户不抽成但可能空军；进店需到达对应街区、满足最低天数和名声，再等待拉拢；两次邀约至少间隔2天，通常有底薪和更高的 SSR 概率，也可能空台、停业或欠薪。顶部风险为当班基础事件概率（休班、冷却、特殊事件等会影响实际触发）；停业可能持续三天，欠薪不会立刻补发。客卡为随机遇见，无付费抽卡。个体户部分夜班可选择街口来客，身份线索可能有误；争抢时魅力、战力与名声会影响额外损耗。门店保留原本的客卡流程。扫黄跨场所共享冷却；高级门店正常班次优先安排初遇人物。部分客人有专属互动：免费服务不收客卡费（在职底薪另计），可以恢复精神，但仍消耗体力并扣生活费；额外小费按门店抽成结算。SSR 概率为正常非空台客卡的概率，特殊事件可能改变结果。</p><p>点击首页地盘入口可查看探索下一地盘的天数、名声、存款与交通搬迁费要求，以及各场所的入职条件；探索新地盘后旧工作自动结束，需在新街区重新入职。所有价格、概率、名称和情节都是虚构游戏数值，不反映真实场所。</p><p>个体户成长从直播开始，网络人气独立于名声，直播可以积累网络人气并开启榜一与主播分支剧情。高级场所可能认识特别人物；选择会影响后续事件与结局。部分关键结局会提前结束本局。淡村路尾的小婷事件解锁参拜；普通KTV和商务KTV可触发点歌环节，选择客人喜欢的歌曲获得奖励，选错扣当晚收入；《舞女泪》不加钱也不扣钱，恢复${DATA.settings.selfSongMind}精神（当班消耗另计）。歌曲仅展示名称，不播放音频。</p><p>结局按条件优先级判定，每局一个。成就达到条件即解锁，可以同时获得多项，不会结束游戏或覆盖结局。图鉴在本浏览器保存；买断式无内购抽卡，后续常规小版本更新免费同步。</p>`);}
const AFDIAN_URL='https://afdian.com/a/goldfishwork';const XHS_ID='374944547';const XHS_NAME='好饿';
function supportModal(){openModal('支持与追更作者',`<div class="support-panel"><p>感谢支持正版《公主请上班》（无内购抽卡，后续常规小版本更新免费同步）。</p><div class="xhs-follow-box"><div class="xhs-follow-head"><b>小红书追更 &amp; 催更群</b><span>昵称：${XHS_NAME}</span></div><p class="mini">小红书号：<b>${XHS_ID}</b> · 关注主页可进粉丝群看全攻略、反馈 Bug 与蹲新地盘 DLC！</p><button type="button" class="primary" data-act="support-copy-xhs">复制小红书号 ${XHS_ID}（找「${XHS_NAME}」）</button><p class="mini" id="xhs-copy-status" style="min-height:14px;margin-top:4px"></p></div><div class="support-qr-box"><img src="support_qr.png" width="196" height="196" alt="爱发电主页二维码" loading="lazy"></div><p class="support-tip">也可以在爱发电请作者喝杯奶茶，支持后续新路线与 DLC 开发</p><a class="secondary support-link" href="${AFDIAN_URL}" target="_blank" rel="noopener noreferrer">前往爱发电主页 ↗</a><button type="button" class="secondary" data-act="support-copy">复制爱发电链接</button><p class="mini" id="support-copy-status"></p></div>`);}
function resetDayUI(){dayView='home';activeGroup='life';selectedAction=null;}
function begin(){if(!isDirectorAuthed()){renderDirectorGate();return;}if(window.NightStats?.askNeeded()){openModal("匿名游戏统计（可选）",`<p>${esc(window.NightStats.privacyText)}</p><button class="primary" data-act="stats-on-start">允许匿名统计</button><button class="secondary" data-act="stats-off-start">不参与，直接开始</button>`);return;}resetDayUI();state=fresh();window.NightStats?.begin(state);closeModal();render();window.scrollTo(0,0);}
// V10.11: standalone, local PNG ending poster. No network or extra dependencies.
const EndingPoster=(()=>{
 const URL_GAME="https://nightshift.goldfishwork.com/", QR=["0000000000000000000000000000000000000","0000000000000000000000000000000000000","0000000000000000000000000000000000000","0000000000000000000000000000000000000","0000111111101100110100111011111110000","0000100000101001010011101010000010000","0000101110100001100100011010111010000","0000101110101110101001010010111010000","0000101110100101101101010010111010000","0000100000100100010001111010000010000","0000111111101010101010101011111110000","0000000000001001000011010000000000000","0000101101110101110111100010010110000","0000110110010001011011111011100010000","0000100010101011110011000101001100000","0000001011010110000100101010100010000","0000101110111001001001000000011000000","0000011010011010101111110110001110000","0000000011100100110001010011101110000","0000110001011110001000011011100100000","0000001110101100101000111101110100000","0000001000000010001101000001011100000","0000101011101101111100100111101000000","0000000001000010111111000001101000000","0000010110101010011111111111111000000","0000000000001010000000011000111110000","0000111111101100101010111010110100000","0000100000101110011110101000110010000","0000101110100001100001001111101000000","0000101110101110010110000101110010000","0000101110101001001011100001001010000","0000100000100010000000001110010100000","0000111111101111010010111100100100000","0000000000000000000000000000000000000","0000000000000000000000000000000000000","0000000000000000000000000000000000000","0000000000000000000000000000000000000"];
 const W=1080, M=64, CW=W-M*2, CN='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif', EN='"Clash Display Preview",'+CN;
 let session=null,serial=0;
 const modes={qr:'带二维码',clean:'无二维码'};
 const badEnds=new Set(['missing','insolvent','burnout','debt','health_pep_pos']);
 const motif={married:'ring',gray_spy:'passport',fan_sponsor:'heart',mama:'sign',viral:'live',end_mx918t5i:'live',indie_brand:'sign',solo:'sign',worker:'badge',missing:'signal',insolvent:'wallet',debt:'wallet',burnout:'moon',ordinary:'lamp'};
 const icons={charm:'#f088c8',power:'#6cb8ff',fame:'#f5c451',tech:'#b68cff'};
 function setFont(c,size,weight=500,latin=false){c.font=`${weight} ${size}px ${latin?EN:CN}`;}
 function txt(c,s,x,y,size=28,color='#fff',weight=500,latin=false,align='left'){setFont(c,size,weight,latin);c.fillStyle=color;c.textAlign=align;c.textBaseline='top';c.fillText(String(s),x,y);c.textAlign='left';}
 function rr(c,x,y,w,h,r,fill){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else{r=Math.min(r,w/2,h/2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}c.fillStyle=fill;c.fill();}
 function line(c,x,y,w,color='#ffffff20'){c.fillStyle=color;c.fillRect(x,y,w,2);}
 // Preserve paragraph breaks; keep CJK closing punctuation with its previous glyph.
 function wrap(c,text,max){let all=[];for(const paragraph of String(text).split(/\n/)){if(!paragraph){all.push('');continue;}let row='',lines=[];for(const token of (paragraph.match(/[A-Za-z0-9]+(?:[.,/+-][A-Za-z0-9]+)*|./gu)||[])){if(row&&c.measureText(row+token).width>max){if(/^[，。！？、；：）】」』…,.!?;:]/u.test(token)&&row.length>1){let last=Array.from(row).pop();row=row.slice(0,-last.length);lines.push(row.trimEnd());row=last+token;}else{lines.push(row.trimEnd());row=token.trimStart();}}else row+=token;}lines.push(row.trimEnd());if(lines.length>1&&Array.from(lines.at(-1)).length<=4){let prev=lines.at(-2),last=lines.at(-1);let m=prev.match(/([\u3400-\u9fff]{4,6})$/u);if(m&&c.measureText(m[1]+last).width<=max){lines[lines.length-2]=prev.slice(0,-m[1].length);lines[lines.length-1]=m[1]+last;}}all.push(...lines);}return all;}
 function fit(c,s,max,start,min,weight=600,latin=false){let n=start;for(;n>min;n-=2){setFont(c,n,weight,latin);if(c.measureText(s).width<=max)break;}return n;}
 function drawIcon(c,key,x,y,size,color){const svg=growthIconPaths[key];if(!svg)return; // copy the original filled glyphs, not a new icon family
 c.save();c.translate(x,y);c.scale(size/24,size/24);c.fillStyle=color;
 for(const m of svg.matchAll(/<path\b([^>]*)\/?\s*>/g)){let a=m[1],d=a.match(/\bd="([^"]+)"/);if(!d)continue;c.save();if(/fill="#000"/.test(a)){c.fillStyle='#000';c.globalAlpha=.55;}if(key==='bandage'){c.translate(12,12);c.rotate(-40*Math.PI/180);c.translate(-12,-12);}c.fill(new Path2D(d[1]),/fill-rule="evenodd"/.test(a)?'evenodd':'nonzero');c.restore();}c.restore();}
 function decoration(c,id){c.save();c.translate(890,210);c.rotate(-.16);c.globalAlpha=.25;c.fillStyle='#0a0017';c.strokeStyle='#0a0017';c.lineCap='round';c.lineJoin='round';let k=motif[id]||'star';
  if(k==='ring'){c.lineWidth=45;c.beginPath();c.arc(0,54,110,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(-52,-69);c.lineTo(-30,-123);c.lineTo(30,-123);c.lineTo(52,-69);c.lineTo(0,-38);c.closePath();c.fill();}
  else if(k==='passport'||k==='badge'){rr(c,-120,-126,235,294,24,'#0a0017');c.globalCompositeOperation='destination-out';c.globalAlpha=.16;c.lineWidth=9;c.beginPath();c.arc(0,-22,47,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(-47,-22);c.lineTo(47,-22);c.stroke();c.globalCompositeOperation='source-over';c.globalAlpha=.3;rr(c,-75,66,150,12,6,'#080015');}
  else if(k==='heart'){c.beginPath();c.moveTo(0,115);c.bezierCurveTo(-190,10,-152,-120,-68,-110);c.bezierCurveTo(-29,-110,-7,-72,0,-55);c.bezierCurveTo(7,-72,29,-110,68,-110);c.bezierCurveTo(152,-120,190,10,0,115);c.fill();}
  else if(k==='live'||k==='signal'){c.lineWidth=26;for(let r of [70,121,170]){c.beginPath();c.arc(0,0,r,-.78,.78);c.stroke();c.beginPath();c.arc(0,0,r,Math.PI-.78,Math.PI+.78);c.stroke();}c.beginPath();c.arc(0,0,28,0,Math.PI*2);c.fill();}
  else if(k==='wallet'){rr(c,-143,-90,286,180,26,'#0a0017');rr(c,15,-31,151,62,15,'#0a0017');}
  else if(k==='sign'){rr(c,-138,-65,276,140,16,'#0a0017');c.lineWidth=14;c.beginPath();c.moveTo(-88,-65);c.lineTo(0,-137);c.lineTo(88,-65);c.stroke();}
  else if(k==='moon'){c.beginPath();c.arc(0,0,122,.6,5.7);c.quadraticCurveTo(-50,0,101,69);c.fill();}
  else{c.lineWidth=23;c.beginPath();c.moveTo(-40,150);c.lineTo(-40,-68);c.quadraticCurveTo(-40,-133,35,-133);c.lineTo(98,-133);c.stroke();c.beginPath();c.moveTo(49,-144);c.lineTo(126,-144);c.lineTo(109,-105);c.lineTo(49,-105);c.fill();}
 c.restore();}
 function make(s,withQR){
  const e=ENDS.find(x=>x.id===s.ending)||ENDS.find(x=>x.id==='ordinary');if(!e)throw Error('没有结局数据');
  const failure=badEnds.has(e.id),secretEnd=e.id==='gray_spy',tierKey=endingRarity(e),ink=failure?'#e0526c':secretEnd?'#4ade9e':endingRarityColors[tierKey]||'#c87dff',sub='#b8b2c8',white='#ffffff',surface='#ffffff0d';
  const c0=document.createElement('canvas').getContext('2d');
  const titleParts=String(e.name).split(/\s*·\s*/u),prefix=titleParts.length>1?titleParts.shift():'',title=titleParts.join(' · ');
  let size=88;setFont(c0,size,700,true);let titleLines=wrap(c0,title,CW);if(titleLines.length>2){size=76;setFont(c0,size,700,true);titleLines=wrap(c0,title,CW);}
  const titleY=prefix?219:190, titleH=titleLines.length*(size+10), storyY=titleY+titleH+32;
  setFont(c0,35,400,true);const story=wrap(c0,e.desc,CW-64),storyH=story.length*53+64;
  const cashY=storyY+storyH+24,statsY=cashY+184,detailY=statsY+222,achY=detailY+114;
  const ach=ACHIEVEMENTS.filter(a=>(s.achievements||[]).includes(a.id));
  let pills=[], row=0, xx=M;setFont(c0,29,500,true);for(const a of ach){const width=Math.min(CW,c0.measureText(a.name).width+78);if(xx+width>W-M&&xx>M){row++;xx=M;}pills.push({a,x:xx,row,w:width});xx+=width+12;}
  const achH=ach.length?55+(row+1)*66:91, footerY=achY+achH+32;
  const H=Math.max(1440,footerY+(withQR?260:146));
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d',{alpha:false});
  c.fillStyle='#000';c.fillRect(0,0,W,H);let g=c.createLinearGradient(0,0,W*.18,Math.max(680,storyY+storyH*.6));g.addColorStop(0,failure?'#9e1834':secretEnd?'#137a58':tierKey==='SSR'?'#6e32b8':tierKey==='SR'?'#7c22a8':'#2c249e');g.addColorStop(.38,failure?'#3d0815':secretEnd?'#072b20':tierKey==='SSR'?'#28104a':tierKey==='SR'?'#2e0c45':'#120e42');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,W,H);decoration(c,e.id);
  txt(c,'NIGHT SHIFT',M,55,38,white,600,true);txt(c,'公主请上班 / 人生档案',M,108,28,'#f0d6ff',500,true);
  const idx=ENDS.findIndex(x=>x.id===e.id)+1;txt(c,'ENDING '+String(idx).padStart(2,'0')+' / '+String(ENDS.length).padStart(2,'0'),W-M,60,30,white,500,true,'right');
  const tier=endingRarity(e);txt(c,'结局稀有度',W-M-125,110,26,'#f0d6ff',500,false,'right');txt(c,tier,W-M,104,39,endingRarityColors[tier],700,true,'right');
  line(c,M,160,CW,'#ffffff30');
  if(prefix)txt(c,prefix,M,180,32,ink,500,true);
  titleLines.forEach((t,i)=>txt(c,t,M,titleY+i*(size+10),size,white,700,true));
  rr(c,M,storyY,CW,storyH,28,'#ffffff0e');story.forEach((t,i)=>txt(c,t,M+32,storyY+31+i*53,35,white,400,true));
  // Financial and time summary: strong typography, no claim that the displayed amount is a reward.
  rr(c,M,cashY,CW,160,28,surface);txt(c,'最终存款',M+30,cashY+25,29,sub,500);const amount=money(s.cash);let amountSize=fit(c,amount,590,86,50,600,true);txt(c,amount,M+27,cashY+63,amountSize,s.cash<0?'#f19ca8':white,600,true);
  c.fillStyle='#ffffff1a';c.fillRect(M+650,cashY+28,2,104);txt(c,'本局天数',W-M-30,cashY+25,29,sub,500,false,'right');txt(c,String(s.day).padStart(2,'0')+' / '+DAYS,W-M-30,cashY+65,63,white,600,true,'right');
  txt(c,'最终状态',M,statsY,30,sub,500);const keys=['charm','power','fame','tech'];const tw=(CW-14)/2;keys.forEach((k,i)=>{let x=M+(i%2)*(tw+14),y=statsY+49+Math.floor(i/2)*77;rr(c,x,y,tw,66,18,surface);txt(c,growthStateName(k),x+20,y+20,27,sub,500);let [_,t,ic]=growthState(s,k).current;const fs=fit(c,t,tw-156,30,22,600,true);txt(c,t,x+tw-60,y+19,fs,white,600,true,'right');drawIcon(c,ic,x+tw-43,y+20,26,icons[k]);});
  line(c,M,detailY-12,CW);txt(c,'IP：'+DIST[s.district],M,detailY+8,32,white,600,true);txt(c,job(s).name,W-M,detailY+8,fit(c,job(s).name,460,31,22),sub,500,true,'right');txt(c,'结识人物 '+knownNpcs(s).length+' 人',M,detailY+57,28,sub,500,true);txt(c,'SSR '+s.ssr,W-M,detailY+51,36,'#f5c451',600,true,'right');
  txt(c,'本局成就',M,achY,30,sub,500);txt(c,String(ach.length).padStart(2,'0'),W-M,achY-2,36,white,600,true,'right');
  if(!ach.length)txt(c,'暂无额外成就',M,achY+52,28,'#aba1b4',400);else for(const {a,x,row,w} of pills){let y=achY+49+row*66;rr(c,x,y,w,55,15,'#ffffff11');drawIcon(c,'star',x+18,y+17,22,ink);const fs=fit(c,a.name,w-57,29,20,500,true);txt(c,a.name,x+49,y+12,fs,white,500,true);}
  const fy=H-(withQR?230:116);line(c,M,fy-22,CW,'#ffffff2a');
  if(withQR){let n=QR.length,scale=Math.floor(190/n),q=n*scale,qx=W-M-q,qy=fy;rr(c,qx,qy,q,q,0,'#fff');c.fillStyle='#120c17';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(QR[y][x]==='1')c.fillRect(qx+x*scale,qy+y*scale,scale,scale);txt(c,'换你来过这30天',M,fy+14,43,white,700,true);txt(c,'扫码进入游戏 · 免费试玩',M,fy+78,30,sub,500);txt(c,'asuka041942.github.io/night-shift/',M,fy+132,25,'#d7c6e0',500,true);}
  else{txt(c,'公主请上班',M,fy+4,38,white,600);txt(c,'NIGHT SHIFT',W-M,fy+4,38,white,600,true,'right');txt(c,'虚构人生模拟 · 本局已结束',M,fy+59,26,sub,400);}
  return canvas;
 }
 function status(t){const el=modal.querySelector('.poster-status');if(el)el.textContent=t;}
 function readyButtons(enabled){modal.querySelectorAll('[data-act="share-save"],[data-act="share-native"]').forEach(b=>b.disabled=!enabled);}
 function textSummary(s,withQR){let e=ENDS.find(x=>x.id===s.ending)||ENDS.find(x=>x.id==='ordinary');return `《公主请上班》\n结局：${e.name}\n结局稀有度：${endingRarity(e)}\n第${s.day}/${DAYS}天｜${DIST[s.district]}｜${job(s).name}\n最终存款：${money(s.cash)}\n${['charm','power','fame','tech'].map(k=>growthStateName(k)+'：'+growthState(s,k).current[1]).join('｜')}\n${e.desc}\n本局成就：${ACHIEVEMENTS.filter(a=>(s.achievements||[]).includes(a.id)).map(a=>a.name).join('、')||'无'}${withQR?'\n'+URL_GAME:''}`;}
 async function refresh(mode){if(!session)return;const current=session, id=++serial;current.mode=mode;current.file=null;current.png=null;const panel=modal.querySelector('.ending-poster-controls');if(!panel)return;panel.querySelectorAll('[data-poster-mode]').forEach(b=>{let on=b.dataset.posterMode===mode;b.setAttribute('aria-pressed',String(on));b.classList.toggle('active',on);});readyButtons(false);status('正在生成海报…');const preview=modal.querySelector('.poster-preview');preview.setAttribute('aria-busy','true');try{if(document.fonts){await document.fonts.load('600 80px "Clash Display Preview"','NIGHT SHIFT 123¥').catch(()=>{});await document.fonts.ready;}if(id!==serial||session!==current||!panel.isConnected)return;const canvas=make(current.s,mode==='qr');const png=canvas.toDataURL('image/png');const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(id!==serial||session!==current||!panel.isConnected)return;if(!blob)throw Error('PNG生成失败');current.png=png;current.file=new File([blob],`night-shift-${current.s.ending}-${mode}.png`,{type:'image/png'});const img=preview.querySelector('img');img.src=png;img.width=canvas.width;img.height=canvas.height;img.hidden=false;preview.setAttribute('aria-busy','false');readyButtons(true);let can=false;try{can=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[current.file]}));}catch{}const native=panel.querySelector('[data-act="share-native"]');native.hidden=!can;status('长按图片也可保存或分享');}catch(e){if(id!==serial||!panel.isConnected)return;preview.setAttribute('aria-busy','false');status('海报生成失败，请切换版本重试，或复制文字。');console.warn('Ending poster',e);}}
 function open(s){if(!s||!s.ending)return;session={s:deepCopy(s),mode:'qr',file:null,png:null};openModal('分享人生结局',`<div class="ending-poster-controls"><div class="poster-switch" aria-label="选择分享版本">${Object.entries(modes).map(([k,v])=>`<button data-act="share-mode:${k}" data-poster-mode="${k}" class="${k==='qr'?'active':''}" aria-pressed="${k==='qr'}">${v}</button>`).join('')}</div><div class="poster-preview" aria-busy="true"><img alt="本局人生结局分享海报" hidden></div><p class="poster-status" role="status">正在生成海报…</p><div class="poster-actions"><button class="primary" data-act="share-save" disabled>保存分享图</button><button class="secondary" data-act="share-native" hidden disabled>系统分享</button><button class="secondary poster-copy" data-act="share-copy">复制结局文字</button></div><div class="poster-copy-fallback" hidden></div></div>`);modal.querySelector('.modalbox')?.classList.add('poster-modal');refresh('qr');}
 function saveImage(){if(!session?.file||!session.png)return;window.NightStats?.markShare(state,"export");save();const a=document.createElement('a');a.href=session.png;a.download=session.file.name;document.body.append(a);a.click();a.remove();status('已请求保存图片；若未下载，可长按海报保存。');}
 async function nativeShare(){if(!session?.file)return;window.NightStats?.markShare(state,"export");save();try{await navigator.share({files:[session.file]});}catch(e){if(e.name!=='AbortError')status('系统分享未完成，可保存图片后分享。');}}
 async function copyText(){if(!session)return;const t=textSummary(session.s,session.mode==='qr');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);status('结局文字已复制');return;}}catch{}const f=modal.querySelector('.poster-copy-fallback');if(f){f.hidden=false;f.innerHTML=`<textarea readonly aria-label="结局文字">${esc(t)}</textarea><p class="mini">长按文字复制。</p>`;f.querySelector('textarea').select();}}
 function close(){serial++;session=null;}
 function act(a){if(a.startsWith('share-mode:'))refresh(a.slice(11)==='clean'?'clean':'qr');else if(a==='share-save')saveImage();else if(a==='share-native')nativeShare();else if(a==='share-copy')copyText();}
 return {open,act,close,make};
})();
function share(){window.NightStats?.markShare(state,"open");save();EndingPoster.open(state);}

// V7 player interface: the daily rule engine remains data-driven.
Object.assign(paths,{
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="8"/>',
 home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>', book:'<path d="M12 5v15M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2z"/>', chart:'<path d="M4 20h16M7 16v-5m5 5V4m5 12V8"/>', lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/>', check:'<path d="m5 12 4 4L19 6"/>', arrow:'<path d="m9 5 7 7-7 7"/>', up:'<path d="M12 20V4m-7 7 7-7 7 7"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', music:'<path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>', gift:'<rect x="4" y="9" width="16" height="12" rx="2"/><path d="M2 9h20v5H2zM12 9v12M12 9C1 9 6 0 12 9c6-9 11 0 0 0Z"/>', trend:'<path d="m3 18 7-7 4 4 7-11m-7 0h7v7"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>', back:'<path d="m15 5-7 7 7 7"/>', heartpulse:'<path d="M20.5 5.5a5 5 0 0 0-8.5 2 5 5 0 0 0-8.5-2C0 10 5 15 12 20c7-5 12-10 8.5-14.5Z"/><path d="M3 11h5l2-3 3 6 2-3h6"/>', dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
});
const arrow=()=>ico('arrow');

/* V12 Global Holographic Obsidian UI System: High-Chroma Plasma Icons + Uneven Specular Rims + Electric Mist + 3D Home Spray */
const NS_TITLE_ICON_KEYS=new Set(["mirror","lips","diamond","crown","bandage","bolt","shield","fist","quiet","megaphone","star","starburst","phone","syringe","scan","chip"]);
function nsTitleIconKey(statKey,t){
 const raw=t?.current?.[2]||'';
 const idx=t?.index||0;
 if(statKey==='charm'){if(raw==='spark')return 'lips';return NS_TITLE_ICON_KEYS.has(raw)?raw:'mirror';}
 if(statKey==='power'){if(idx>=4)return 'fist';return NS_TITLE_ICON_KEYS.has(raw)?raw:'bandage';}
 if(statKey==='tech'){if(raw==='scan'&&idx===1)return 'syringe';return NS_TITLE_ICON_KEYS.has(raw)?raw:'phone';}
 return NS_TITLE_ICON_KEYS.has(raw)?raw:'quiet';
}
function nsTitleIconImg(statKey,t){const key=nsTitleIconKey(statKey,t);return `<span class="stat-holo-img" data-icon="${key}" role="img" aria-hidden="true"></span>`;}
function nsChromeIcon(name,size=18,active=false){
 const sw=active?2.0:1.55;
 const d={
  gear:'<circle cx="12" cy="12" r="3.1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 3.2v2.1M12 18.7v2.1M3.2 12h2.1M18.7 12h2.1M5.8 5.8l1.5 1.5M16.7 16.7l1.5 1.5M18.2 5.8l-1.5 1.5M7.3 16.7l-1.5 1.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  bolt:'<path d="M13.2 2.8L5.4 13h5.7l-1 8.2L18.6 11h-5.7z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>',
  heartSolid:'<path d="M12 19.6S4.2 14.7 4.2 9.3A4.3 4.3 0 0 1 12 6.7a4.3 4.3 0 0 1 7.8 2.6c0 5.4-7.8 10.3-7.8 10.3Z" fill="currentColor"/>',
  play:'<path d="M8.2 5.8v12.4L18.2 12z" fill="currentColor"/>',
  sun:'<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>',
  moon:'<path d="M18.8 14.6A7.3 7.3 0 0 1 9.4 5.2a7.5 7.5 0 1 0 9.4 9.4Z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/>',
  cards:'<rect x="4.6" y="6.2" width="10.2" height="13.2" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9.6 6.2V5.4a2 2 0 0 1 2-2h5.8a2 2 0 0 1 2 2v11.2a2 2 0 0 1-2 2h-.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  trophy:'<path d="M7 4h10v5.5a5 5 0 0 1-10 0V4Z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M7 6H4.2v2.4a3.2 3.2 0 0 0 2.8 3.1M17 6h2.8v2.4a3.2 3.2 0 0 1-2.8 3.1M12 14.5V19M8.5 19h7" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>',
  cash:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M9.2 8.2 12 11.4l2.8-3.2M9.2 12h5.6M9.2 14.5h5.6M12 11.4v5.2" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>',
  warn:'<path d="M10.7 4.4 3.4 17a1.5 1.5 0 0 0 1.3 2.2h14.6a1.5 1.5 0 0 0 1.3-2.2L13.3 4.4a1.5 1.5 0 0 0-2.6 0Z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M12 9.5v3.8M12 16v.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  nav_today:active
    ?'<path d="M12 2.4l2.2 6.8L21 11.4l-6.8 2.2L12 20.4l-2.2-6.8-6.8-2.2 6.8-2.2Z" fill="currentColor"/>'
    :'<path d="M12 3.5l2 5.9 5.9 2-5.9 2-2 5.9-2-5.9-5.9-2 5.9-2Z" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linejoin="round"/>',
  nav_district:'<path d="M12 20.4s6.2-5.1 6.2-10.2a6.2 6.2 0 1 0-12.4 0c0 5.1 6.2 10.2 6.2 10.2Z" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linejoin="round"/><circle cx="12" cy="10.2" r="2.1" fill="none" stroke="currentColor" stroke-width="'+sw+'"/>',
  nav_bond:'<path d="M12 19.4S4.6 14.7 4.6 9.6A4.1 4.1 0 0 1 12 7.1a4.1 4.1 0 0 1 7.4 2.5c0 5.1-7.4 9.8-7.4 9.8Z" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linejoin="round"/>',
  nav_album:'<rect x="4.6" y="6.2" width="10.2" height="13.2" rx="2.2" fill="none" stroke="currentColor" stroke-width="'+sw+'"/><path d="M9.6 6.2V5.4a2 2 0 0 1 2-2h5.8a2 2 0 0 1 2 2v11.2a2 2 0 0 1-2 2h-.8" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round"/>',
  nav_ledger:'<path d="M6 4.4h12a1.6 1.6 0 0 1 1.6 1.6v13.6l-2.6-1.5-2.5 1.5-2.5-1.5-2.5 1.5-2.5-1.5-2.6 1.5V6A1.6 1.6 0 0 1 6 4.4Z" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linejoin="round"/><path d="M8.8 9.2h6.4M8.8 12.6h4.4" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round"/>',
  shortcut:'<rect x="5.2" y="3.2" width="13.6" height="17.6" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 8.2v5.6M9.2 11h5.6" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/><circle cx="12" cy="17.5" r=".9" fill="currentColor"/>'
 }[name]||'';
 return `<svg class="ns-chrome" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
}

const NS_MESHES={
 0:{e0:'#110542',e1:'#1d10ff',e2:'#a814ff',e3:'#3a0ec2',theme:'#090420',motif:'pole'},
 1:{e0:'#240333',e1:'#a600d6',e2:'#ff007f',e3:'#5206a8',theme:'#160220',motif:'glass'},
 2:{e0:'#12043c',e1:'#6a00ff',e2:'#00c8ff',e3:'#3800cc',theme:'#0d0326',motif:'bag'},
 crisis:{e0:'#240008',e1:'#9c0022',e2:'#ff003c',e3:'#4d0010',theme:'#1a0006'}
};
function nsMotifMarkup(kind){
 if(kind==='pole'){
  return '<g transform="translate(22 -4) scale(0.96)" opacity=".64"><g fill="none" stroke="rgba(6,2,22,.64)" stroke-linecap="round"><path d="M-12 28 Q118 72 258 55 Q332 48 402 70" stroke-width="1.6"/><path d="M-12 52 Q124 98 277 57 Q346 54 402 86" stroke-width="1.4"/><path d="M-12 88 Q140 132 268 95 Q338 92 402 126" stroke-width="1.4"/></g><g transform="translate(268 0) rotate(-2.4)"><path d="M18 8 L28 8 L36 286 L10 286 Z" fill="url(#blk-m)"/><rect x="-38" y="52" width="122" height="5.4" rx="1.5" fill="url(#blk-m)"/><rect x="-24" y="96" width="94" height="4.8" rx="1.4" fill="url(#blk-m)"/><path d="M18 75 Q-24 54 -58 72" fill="none" stroke="rgba(8,2,26,.80)" stroke-width="3.2" stroke-linecap="round"/><path d="M-72 72 Q-57 64 -43 72 L-47 78 Q-57 80 -68 78 Z" fill="rgba(8,2,26,.84)"/></g></g>';
 }
 if(kind==='glass'){
  return '<g transform="translate(20 -6) scale(0.96)" opacity=".64"><g transform="translate(215 36) rotate(-9)"><path d="M14 44 L144 44 L132 62 L26 62 Z" fill="rgba(8,2,22,.58)"/><path d="M30 68 L128 68 L79 144 Z" fill="url(#blk-m)"/><polygon points="86,102 89.5,104 132,24 128.5,22" fill="rgba(8,2,22,.82)"/><circle cx="110" cy="59" r="8" fill="rgba(8,2,22,.84)"/><rect x="76" y="141" width="6" height="104" rx="3" fill="url(#blk-m)"/></g></g>';
 }
 if(kind==='bag'){
  return '<g transform="translate(20 -6) scale(0.96)" opacity=".62"><g transform="translate(218 34) rotate(-7)"><path d="M54 68 C54 20 102 18 102 65" fill="none" stroke="rgba(8,2,26,.54)" stroke-width="3.4" stroke-linecap="round"/><path d="M38 82 C38 24 84 21 84 78" fill="none" stroke="rgba(8,2,26,.80)" stroke-width="4.2" stroke-linecap="round"/><path fill-rule="evenodd" d="M12 66 L108 60 L116 226 L3 226 Z M38 78 a3 3 0 1 0 0 6 a3 3 0 1 0 0 -6 Z M84 74 a3 3 0 1 0 0 6 a3 3 0 1 0 0 -6 Z" fill="url(#blk-m)"/><path d="M113 60 L142 71 L150 226 L121 226 Z" fill="rgba(8,2,26,.55)"/></g></g>';
 }
 return '';
}
function applySceneBackdrop(district,crisis,showMotif){
 const baseSpec=NS_MESHES[district]||NS_MESHES[0];
 const layer=document.getElementById('motif-layer');
 if(layer)layer.innerHTML=showMotif?nsMotifMarkup(baseSpec.motif):'';
}


function syncTheme(s){const live=!!s,d=live?s.district:0,crisis=live&&(s.energy<20||s.mind<30||s.cash<0||s.health?.pep==='symptomatic'||s.health?.cosmetic==='infected');const onDash=live&&s.phase==='day'&&(dayView==='choose'||(dayView==='home'&&dayStage(s)!=='free'));const pageClass=!live?'title-screen':onDash?'in-game on-dashboard':'in-game sub-page';document.body.className='night-theme scene-'+d+(crisis?' crisis':'')+' '+pageClass;const theme=!live?'#a100df':(crisis?NS_MESHES.crisis:(NS_MESHES[d]||NS_MESHES[0])).theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme);applySceneBackdrop(d,crisis,live);}
function locationLabel(s){return `<span class="ip-label"><span class="ip-num clash-num">0${s.district+1}</span> ${esc(DIST[s.district])}</span>`;}
function head(s=null){return `<header class="topbar"><div class="brand">${s?`<span class="loc-btn"><span class="loc-dot"></span>${locationLabel(s)}</span>`:'<span class="brandmark"></span>公主请上班'}</div><button class="icon-ghost" data-act="menu" aria-label="菜单">${nsChromeIcon('gear',16)}</button></header>`;}
function footer(){return `<div class="footer">虚构人生模拟 · 全员成年 <button data-act="help" class="textbutton">规则</button></div>`;}
function bottomNav(s=state){const ready=!!(s&&canMove(s)&&canUseMain(s));return `<nav class="bottomnav" aria-label="导航">${[['dashboard','nav_today','今日'],['territory','nav_district','地盘'],['relationships','nav_bond','关系'],['collection','nav_album','图鉴'],['ledger','nav_ledger','账单']].map(([a,k,t],i)=>`<button data-act="${a}" ${i===0?'class="selected"':''}><span class="nav-ico-wrap">${nsChromeIcon(k,19,i===0)}${a==='territory'&&ready?'<i class="nav-promo-dot" aria-hidden="true"></i>':''}</span><span>${t}</span></button>`).join('')}</nav>`;}
function titleDay(s,compact=false){return `<section class="dayhero ${compact?'compact':''}"><div class="daytop"><div><div class="eyebrow">${s.phase==='day'?'白天':s.phase==='night'?'夜班':s.phase==='result'?'收工':'结局'} <span class="subdot"></span> DAY</div><div class="daynum"><b>${String(s.day).padStart(2,'0')}</b><span> / ${DAYS}</span></div></div><div class="balance"><span>${ico('job')} ${esc(job(s).name)}</span><strong class="${s.cash<0?'low':''}">${money(s.cash)}</strong><small>日支 ${money(livingCost(s))}</small></div></div>${compact?'':`<div class="progress" aria-label="第${s.day}天，共${DAYS}天">${Array.from({length:DAYS},(_,i)=>`<i class="${i<s.day?'on':''}"></i>`).join('')}</div>`}</section>`;}
function routeHTML(s){return `<div class="route">${DIST.map((d,i)=>`<div class="stop ${i===s.district?'current':i<s.district?'past':i===s.district+1?'nextstop':'future'}"><span class="dot">${i<s.district?ico('check'):i===s.district?ico('map'):i===s.district+1&&canMove(s)?ico('up'):ico('lock')}</span><b>${esc(d)}</b><small>${i<s.district?'已解锁':i===s.district?'当前':i===s.district+1?'下一站':'未解锁'}</small></div>`).join('<i class="route-line"></i>')}</div>`;}
function criteria(s){if(s.district>=DIST.length-1)return [];let [f,c,d]=reqs[s.district+1];return [{k:'clock',name:'天数',cur:s.day,need:d},{k:'fame',name:'名声',cur:s.fame,need:f},{k:'cash',name:'存款',cur:s.cash,need:c}];}
function criteriaHTML(s){return `<div class="criteria">${criteria(s).map(x=>`<div class="criterion ${x.cur>=x.need?'met':''}"><div>${ico(x.k)}<span>${x.name}</span>${x.cur>=x.need?ico('check'):''}</div><b>${x.k==='cash'?'¥':''}${x.cur}<span> / ${x.need}</span></b><i><em style="width:${Math.max(0,Math.min(100,x.cur/Math.max(1,x.need)*100))}%"></em></i></div>`).join('')}</div>`;}
function promotionCard(s,detail=false){let next=DIST[s.district+1],ready=canMove(s),eligible=canUseMain(s)&&ready,checks=criteria(s),met=checks.filter(x=>x.cur>=x.need).length, label=eligible?`探索 ${next}`:ready?'明日白天可探索':`探索条件 ${met}/${checks.length}`;return `<section class="territorycard ${eligible?'ready':''}"><div class="sectionhead"><span>${ico('map')} 探索地盘</span>${next?`<span class="${eligible?'accent':''}">${eligible?'可探索':`0${s.district+1} / 0${DIST.length}`}</span>`:'<span class="accent">已探索全部地盘</span>'}</div>${routeHTML(s)}${next?`<div class="promoline"><div><small>下一站</small><strong>${esc(next)}</strong></div><span>${eligible?'解锁新场所与剧情':'解锁更多场所与剧情'}</span></div>${criteriaHTML(s)}<p class="mini" style="margin:8px 0 12px">探索需消耗 1 次白班提升／事业额度 · 搬迁费 ${money(movingCost(s))} · 新区生活费 ${money(DATA.settings.living[s.district+1])}/天${solo(s)?'':' · 旧门店将自动离职'}</p><button class="promote ${eligible?'gradient':'lockedbutton'}" data-act="${eligible?'promote-confirm':'territory'}" ${detail&&!eligible?'disabled':''}>${ico(eligible?'up':'lock')}${esc(label)}${eligible?arrow():''}</button>`:`<div class="topdistrict">${ico('check')} 全部地盘已解锁</div>`}</section>`;}
const defaultGrowthTitleTiers={
 charm:[[0,'路人甲','mirror'],[8,'小有姿色','spark'],[14,'永远十八','spark'],[21,'合照C位','diamond'],[28,'人间绝色','crown']],
 power:[[0,'一碰就散','bandage'],[6,'能扯两下','bolt'],[9,'不好惹','bolt'],[12,'头花战神','shield'],[16,'街区拳王','shield']],
 fame:[[0,'籍籍无名','quiet'],[5,'初出茅庐','megaphone'],[12,'街口熟脸','megaphone'],[18,'街区红人','star'],[26,'江湖传说','starburst']],
 tech:[[0,'原厂设置','phone'],[1,'略施科技','scan'],[3,'亲妈不识','scan'],[5,'美颜顶号','chip'],[6,'赛博飞升','chip']]
};
const growthTitleTiers=Object.fromEntries(Object.entries(defaultGrowthTitleTiers).map(([k,fallback])=>{const v=window.STREET_DATA?.settings?.growthTitleTiers?.[k];return [k,Array.isArray(v)&&v.length>0&&v.every((t,i)=>Array.isArray(t)&&Number.isInteger(t[0])&&t[0]>=0&&(i===0?t[0]===0:t[0]>v[i-1][0])&&typeof t[1]==='string'&&t[1].trim()&&['mirror','spark','diamond','crown','bandage','bolt','shield','quiet','megaphone','star','starburst','phone','scan','chip'].includes(t[2]))?v:fallback]}));
const growthIconPaths={"mirror":"<path fill-rule=\"evenodd\" d=\"M12 2a7 7 0 0 0-2 13.71V21a2 2 0 1 0 4 0v-5.29A7 7 0 0 0 12 2Zm-2 3.5 1.6-1.1 1 1.4-1.6 1.1Z\"/>","spark":"<path d=\"M12 1 14.8 9.2 23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8Z\"/>","diamond":"<path fill-rule=\"evenodd\" d=\"M5.5 3h13L23 9 12 22 1 9Zm-1 7L10 17 7.5 10Zm5.2 0L12 17l2.3-7Zm6.8 0L14 17l5.5-7Z\"/>","crown":"<path d=\"M2 6a1 1 0 0 1 1.7-.8L8 9l3.1-6.4a1 1 0 0 1 1.8 0L16 9l4.3-3.8A1 1 0 0 1 22 6l-2 12H4ZM4.5 20h15v2h-15Z\"/>","bandage":"<g transform=\"rotate(-40 12 12)\"><path fill-rule=\"evenodd\" d=\"M5 6h14a5 5 0 0 1 0 12H5A5 5 0 0 1 5 6Zm4 3v6h6V9Zm-4 3a.8.8 0 1 0 0 .01Zm14 0a.8.8 0 1 0 0 .01Z\"/></g>","bolt":"<path d=\"M13.7 1.3 2.9 13.5a.7.7 0 0 0 .5 1.2H10l-1 7.6a.6.6 0 0 0 1.1.4L21 10.4a.7.7 0 0 0-.5-1.2H14l.8-7.4a.6.6 0 0 0-1.1-.5Z\"/>","shield":"<path fill-rule=\"evenodd\" d=\"m12 1 9 4v7c0 5.3-3.9 9.2-9 11-5.1-1.8-9-5.7-9-11V5Zm1.8 5L8 13h4l-1 5 5.8-7h-4Z\"/>","quiet":"<path d=\"M3 9h4l8-5v16l-8-5H3ZM18.5 8.5l1.5 2 2-2 1.5 1.5-2.1 2 2.1 2L22 15.5l-2-2-1.5 2L17 14l1.8-2L17 10Z\"/>","megaphone":"<path d=\"M2 9h5l12-6v18L7 15H2a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Zm4 7 3 1.5V22H6ZM21 8l2-2v4l-2 1Zm0 5 2 1v4l-2-2Z\"/>","star":"<path d=\"m12 1.5 3.2 6.9 7.5 1-5.5 5.2 1.4 7.4-6.6-3.6-6.6 3.6 1.4-7.4L1.3 9.4l7.5-1Z\"/>","starburst":"<path d=\"m12 5 2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM12 0l1 3-1 1-1-1Zm0 20 1 1-1 3-1-3ZM0 12l3-1 1 1-1 1Zm20 0 1-1 3 1-3 1ZM3 3l4 2-2 2Zm14 2 4-2-2 4ZM3 21l2-4 2 2Zm16-4 2 4-4-2Z\"/>","phone":"<path fill-rule=\"evenodd\" d=\"M7 1h10a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Zm3 2v1.5h4V3Zm2 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z\"/>","scan":"<path d=\"M2 2h6v3H5v3H2Zm14 0h6v6h-3V5h-3ZM2 16h3v3h3v3H2Zm17 0h3v6h-6v-3h3Z\"/><path fill-rule=\"evenodd\" d=\"M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-2 4a1 1 0 1 0 0 .01Zm4 0a1 1 0 1 0 0 .01ZM9 13h6a3 3 0 0 1-6 0Z\"/>","chip":"<path d=\"M8 1h2v4h4V1h2v4h3v3h4v2h-4v4h4v2h-4v3h-3v4h-2v-4h-4v4H8v-4H5v-3H1v-2h4v-4H1V8h4V5h3Z\" fill-rule=\"evenodd\"/><path d=\"M9 9h6v6H9Z\" fill=\"#000\" fill-opacity=\".55\"/>"};
const growthStateName=k=>k==='tech'?'科技':STATS[k];
function growthState(s,k){const tiers=growthTitleTiers[k];let index=0;for(let i=0;i<tiers.length;i++){if(Number(s[k])>=tiers[i][0])index=i;}return {index,tiers,current:tiers[index],next:tiers[index+1]};}
const growthStatusIcon=(kind)=>`<svg class="growth-status-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" stroke="none">${growthIconPaths[kind]}</svg>`;
function growthStatusHTML(s,k){const t=growthState(s,k),v=Number(s[k]),next=t.next,pct=next?Math.max(0,Math.min(100,Math.round((v-t.current[0])/Math.max(1,next[0]-t.current[0])*100))):100;return `<button type="button" class="growthstat growth-status" data-stat="${k}" data-act="stat-detail:${k}" aria-label="${growthStateName(k)}：${esc(t.current[1])}，进度 ${pct}%，查看具体数值" aria-haspopup="dialog"><span class="stat-holo-wrap">${nsTitleIconImg(k,t)}</span><strong class="growth-title">${esc(t.current[1])}</strong><span class="growth-bar" aria-hidden="true"><i style="width:${pct}%"></i></span></button>`;}
function showGrowthDetail(s,k){if(!growthTitleTiers[k])return;const t=growthState(s,k),v=Number(s[k]),next=t.next,ratio=next?Math.max(0,Math.min(100,(v-t.current[0])/(next[0]-t.current[0])*100)):100;openModal(growthStateName(k),`<section class="growth-detail" data-stat="${k}"><div class="growth-detail-kicker">CURRENT STATUS</div><div class="growth-detail-title">${nsTitleIconImg(k,t)}<span>${esc(t.current[1])}</span></div><div class="growth-detail-value">${v}<span>当前${growthStateName(k)}值</span></div><div class="growth-detail-progress"><div class="growth-detail-between"><span>${next?'下一档 · '+esc(next[1]):'已达最高头衔'}</span><span>${next?`还差 ${next[0]-v} 点`:'MAX'}</span></div><div class="growth-detail-track"><i style="width:${ratio}%"></i></div></div><p class="growth-detail-note">头衔仅表示属性阶段，不改变原有数值和剧情判定。</p><button type="button" class="secondary" data-act="close">返回</button></section>`);}


function statsHTML(s){
 const alerts=[...healthAlerts(s),s.energy<20?'体力不足':'',s.mind<30?'精神告急':'',s.cash<0?'负债警报':'',closed(s)?`停业至 D${s.closed[s.job]}`:''].filter(Boolean);
 const vitalRow=k=>{const isLow=k==='energy'?s.energy<20:s.mind<30;const glyph=k==='energy'?nsChromeIcon('bolt',13):`<span class="mind-heart">${nsChromeIcon('heartSolid',13)}</span>`;return `<div class="vital ${isLow?'lowstat':''}"><div class="vitalhead"><span>${glyph}${STATS[k]}</span><span class="vital-val">${isLow?'<span class="vital-low-tag clash-num">LOW</span>':''}<b class="clash-num">${s[k]}</b></span></div><i class="meter"><i style="width:${Math.max(0,Math.min(100,s[k]))}%"></i></i></div>`;};
 return `<section class="statuspanel"><div class="vitalstats">${['energy','mind'].map(vitalRow).join('')}</div>${alerts.length?`<div class="crisis-whisper"><span class="crisis-dot"></span><span>${esc(alerts.join(' · '))}</span></div>`:''}<div class="growthstats">${['charm','power','fame','tech'].map(k=>growthStatusHTML(s,k)).join('')}</div></section>`;
}
const groups=[{name:'日常',key:'life',icon:'rest',groups:['日常','消费']},{name:'提升',key:'growth',icon:'trend',groups:['养成']},{name:'事业',key:'career',icon:'job',groups:['工作','个体成长']},{name:'关系',key:'social',icon:'network',groups:['人物关系']}];
function actionGroups(s){const a=actions(s).filter(a=>a.group!=='地盘'&&a.id!=='move'),known=groups.flatMap(x=>x.groups);return [...groups,...[...new Set(a.map(x=>x.group).filter(x=>!known.includes(x)))].map((g,i)=>({name:g,key:'extra'+i,icon:'dots',groups:[g]}))].map(g=>({...g,items:a.filter(x=>g.groups.includes(x.group))}));}
/* NS_V10_14_1_QUIET — presentation only, no pending notifications. */
function quietObserve(s){
 if(!s)return;
 // Retire the old notification queue, including old saves. No unread backlog.
 delete s.uiOpportunities;
 if(s.phase!=='day')return;
 const ids=[...new Set(actionGroups(s).flatMap(g=>g.items.map(a=>a.id)))];
 let q=s.uiQuiet;
 if(!q||q.v!==1||!Array.isArray(q.seen)||!Array.isArray(q.arrived)){
  s.uiQuiet={v:1,day:s.day,seen:ids,arrived:[]};return;
 }
 if(q.day!==s.day){q.day=s.day;q.arrived=[];}
 const prior=new Set(q.seen);for(const id of ids)if(!prior.has(id)){q.seen.push(id);prior.add(id);if(s.day>1)q.arrived.push(id);}
}
// No dots, no tab counters, no animation, no pending tasks. One muted accent at most;
// it is consumed on the first view of the row and expires at the end of the day.
function quietFreshRow(s,items){
 const q=s.uiQuiet;if(!q||q.day!==s.day)return null;
 const seenNow=new Set(items.map(a=>a.id)),id=items.find(a=>a.ok&&q.arrived.includes(a.id))?.id||null;
 const next=q.arrived.filter(k=>!seenNow.has(k));
 if(next.length!==q.arrived.length){q.arrived=next;write(KEY,s);}
 return id;
}
function quietAccounts(s){return [liveAccountActive(s)?'直播／个人账号':'',anonAccountActive(s)?'匿名账号':''].filter(Boolean);}
function quietGrayRisk(s){return has(s,'gray_met')&&!has(s,'gray_declined')&&!has(s,'gray_blocked')&&grayPending(s)&&activeAccounts(s)>0;}
function quietGrayConfirm(s){
 openModal('确定现在联系他？',`<p>你还有${esc(quietAccounts(s).join('、'))}未关闭。现在联系灰灰男会导致永久失联。</p><button class="primary" data-act="close">先不联系</button><button class="secondary" data-act="day:gray_date">仍然联系</button>`);
}
function quietActionHint(s,a){
 if(a.id==='shiftprep'&&s.job==='biz')return ringProgressLine(s);
 if(['mentor_consult','mentor_program'].includes(a.id))return a.id==='mentor_consult'?(has(s,'mentor_show_done')?'已收到节目邀约，可录制专栏。':'继续录节目，名声达26后有机会获邀。'):'栏目成熟后将有长期合作邀约。';
 if(a.id==='fan_date'&&has(s,'fan_family_resolved')&&!has(s,'fan_reconnect_first'))return '风波已过，再约他见一面即可确认心意。';
 if(a.id==='gray_date'){
  if(quietGrayRisk(s))return '账号尚未关闭，再联系他会永久失联。';
  if(grayPending(s)&&!activeAccounts(s))return '账号已注销，可约他见面确认（或满好感后等他消息）。';
  if(activeAccounts(s)>0&&has(s,'gray_met')&&!has(s,'gray_declined'))return '他似乎在意你在网络上的曝光。';
 }
 // Show one next-step hint in context, and only for the corresponding ongoing account.
 const prefix=['stream','indie_content'].includes(a.id)?'live':a.id==='anon_update'?'anon':null;
 if(!prefix||!(prefix==='live'?liveAccountActive(s):anonAccountActive(s)))return '';
 const next=DATA.events.filter(e=>e.enabled!==false&&new RegExp('^'+prefix+'_milestone[0-9]+$').test(e.id)&&!s.seen.includes(e.id)).sort((a,b)=>Number(a.id.match(/\d+$/)[0])-Number(b.id.match(/\d+$/)[0]))[0];
 if(!next)return '';
 const conditions=next.conditions||[],goal=conditions.find(c=>c.field==='fame'&&c.op==='gte')?.value,field=prefix==='live'?'liveUpdates':'actionCount:anon_update',updates=conditions.find(c=>c.field===field&&c.op==='gte')?.value;
 const gap=Math.max(0,(Number(goal)||0)-s.fame),remaining=Math.max(0,(Number(updates)||0)-Number(conditionValue(s,field)||0));
 if(!gap&&!remaining)return '下一阶段的条件已满足，更新后留意消息。';
 return gap?`下一阶段：名声 ${s.fame}/${goal}${remaining?'，还需更新 '+remaining+' 次':''}。`:`再更新 ${remaining} 次，有机会迎来新的阶段。`;
}
function quietRelationAction(s,id){const a=s.phase==='day'?actions(s).find(x=>x.id===id):null;return a?`<button class="rel-action" data-act="relationship-action:${esc(id)}" ${a.ok?'':'disabled'}>${esc(actionName(a))} ${arrow()}</button>`:'';}

function apGem(used,id=0){return `<svg class="apgem ${used?'spent':''}" viewBox="0 0 36 36" aria-hidden="true"><defs><linearGradient id="apgradient${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="var(--gem-light)"/><stop offset="1" stop-color="var(--gem-dark)"/></linearGradient></defs><path d="M18 2 34 18 18 34 2 18Z" fill="${used?'#292630':`url(#apgradient${id})`}"/><path d="M18 2v32M2 18h32" stroke="${used?'#494550':'#fff'}" stroke-opacity=".35" fill="none"/></svg>`;}
const ONBOARD_KEY='ns_onboard_v1';
let nsOnboardDone=!!read(ONBOARD_KEY), nsOnboardScrollRun=false, nsOnboardRealScrollDone=false, nsOnboardCancel=null;
function isOnboardActive(s){return !nsOnboardDone&&!!s&&s.day===1&&s.phase==='day'&&!(s.dayActions&&s.dayActions.length);}
function cancelOnboardScroll(){if(nsOnboardCancel){try{nsOnboardCancel();}catch{}nsOnboardCancel=null;}}
function finishOnboard(){if(nsOnboardDone)return;nsOnboardDone=true;write(ONBOARD_KEY,1);cancelOnboardScroll();app.querySelectorAll('.ns-ob-tip').forEach(el=>el.remove());app.querySelectorAll('.ns-ob-pulse,.ns-ob-list,.ns-ob-peek').forEach(el=>el.classList.remove('ns-ob-pulse','ns-ob-list','ns-ob-peek'));}
function nsRunOnboardScrollPeek(){
 cancelOnboardScroll();
 if(!isOnboardActive(state)||dayView!=='choose')return;
 if((window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||document.documentElement.classList.contains('motion-off')){nsOnboardScrollRun=true;nsOnboardRealScrollDone=true;return;}
 let stopped=false,rafId=0,t1=0,t2=0,listRef=null;
 const cleanup=()=>{
  if(stopped)return;stopped=true;
  clearTimeout(t1);clearTimeout(t2);
  if(rafId&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(rafId);
  if(listRef)listRef.classList.remove('ns-ob-peek');
  window.removeEventListener?.('touchstart',abort);
  window.removeEventListener?.('pointerdown',abort);
  window.removeEventListener?.('wheel',abort);
  if(nsOnboardCancel===cleanup)nsOnboardCancel=null;
 };
 const abort=()=>cleanup();
 nsOnboardCancel=cleanup;
 window.addEventListener?.('touchstart',abort,{once:true,passive:true});
 window.addEventListener?.('pointerdown',abort,{once:true,passive:true});
 window.addEventListener?.('wheel',abort,{once:true,passive:true});
 const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const animScroll=(from,to,ms,setter,done)=>{
  const start=performance?.now?performance.now():Date.now();
  const step=now=>{
   if(stopped)return;
   const t=Math.min(1,Math.max(0,(now-start)/ms));
   setter(Math.round(from+(to-from)*easeIO(t)));
   if(t<1)rafId=requestAnimationFrame(step);
   else if(done)done();
  };
  rafId=requestAnimationFrame(step);
 };
 t1=setTimeout(()=>{
  if(stopped||!isOnboardActive(state)||dayView!=='choose'){cleanup();return;}
  const list=app.querySelector('.actionlist');if(!list){cleanup();return;}
  listRef=list;
  const listMax=(list.scrollHeight||0)-(list.clientHeight||0);
  const docEl=document.scrollingElement||document.documentElement;
  const pageMax=(docEl?.scrollHeight||0)-(window.innerHeight||0);
  if(listMax>8&&!nsOnboardRealScrollDone){
   nsOnboardScrollRun=true;nsOnboardRealScrollDone=true;
   const dist=Math.min(140,listMax);
   animScroll(0,dist,700,y=>{list.scrollTop=y;},()=>{
    if(stopped)return;
    t2=setTimeout(()=>{animScroll(dist,0,540,y=>{list.scrollTop=y;},cleanup);},280);
   });
  }else if(pageMax>24&&!nsOnboardRealScrollDone){
   nsOnboardScrollRun=true;nsOnboardRealScrollDone=true;
   const startY=window.scrollY||0,dist=Math.min(120,Math.max(0,pageMax-startY));
   if(dist>12){
    animScroll(startY,startY+dist,680,y=>{window.scrollTo(0,y);},()=>{
     if(stopped)return;
     t2=setTimeout(()=>{animScroll(startY+dist,startY,520,y=>{window.scrollTo(0,y);},cleanup);},260);
    });
   }else cleanup();
  }else if(!nsOnboardScrollRun){
   nsOnboardScrollRun=true;
   list.classList.add('ns-ob-peek');
   t2=setTimeout(cleanup,1320);
  }else cleanup();
 },320);
}
function dayHeader(s){
 const n=s.phase==='dayextra'&&s.dayExtraResume==='day'?1:dayRemaining(s),cap=dayCapacity(s),used=n===0,ob=isOnboardActive(s);
 const dots=Array.from({length:cap},(_,i)=>`<i class="ap-dot ${i<n?'on':'off'}"></i>`).join('');
 return `<div class="dashboardtop"><header class="topbar compactbar"><button type="button" class="loc-btn" data-act="territory" aria-label="查看地盘与探索条件"><span class="loc-dot"></span>${locationLabel(s)}<span class="day-inline clash-num">· DAY ${String(s.day).padStart(2,'0')}/${DAYS}</span></button><button class="icon-ghost" data-act="menu" aria-label="菜单">${nsChromeIcon('gear',16)}</button></header><section class="resourcehero"><button class="balance ns-balance cash-hero" data-act="finance" aria-label="查看存款与欠款"><span class="cash-hero-label">当前存款</span><strong class="clash-num ${s.cash<0?'low':''}">${money(s.cash)}</strong>${debtBalance(s)?`<small>欠款 ${money(debtBalance(s))}</small>`:''}</button><div class="ap-hero${ob?' ns-ob-pulse':''}"><div class="resource-label">${used?'今日已完成':'行动点'}</div><div class="ap-dots-row"><span class="ap-dots" aria-hidden="true">${dots}</span><span class="ap-frac clash-num">${n}<span>/${cap}</span></span></div>${cap===2?`<small class="slotcaption">上午${mainUsed(s)?'已完':'待选'} · 下午${used||freeUsed(s)?'已完':'待选'}</small>`:''}</div></section>${statsHTML(s)}${(s.online||has(s,'stream_started'))?`<button class="networkstatus" data-act="status">${ico('stream')} <span>网络人气${has(s,'live_closed')?'（已注销）':''} <b>${s.online||0}</b></span>${has(s,'fan_gift')?`<span><span class="mind-heart">${nsChromeIcon('heartSolid',12)}</span> 榜一 <b>${relation(s,'fan')}/10</b></span>`:''}${arrow()}</button>`:''}</div>`;
}
function territoryLine(s){return '';}
function slotName(s,slot=dayStage(s)){return s.district===0?'白天':slot==='free'?'下午':'上午';}
function receiptHTML(r){return r?`<div class="day-receipt-item"><div class="day-action-title">${ico('check')} ${esc(r.title)}</div><p class="actionresulttext">${esc(r.text||'')}</p>${effects(r.delta)}</div>`:'';}
function actionName(a){return a.editedTitle?a.title:(shortTitle[a.id]||a.title);}
function actionIcon(a){return a.id.startsWith('anon_')?'stream':a.id==='walk_free'?'map':a.id.startsWith('join_')?'job':a.id.startsWith('indie_')?'stream':a.id==='ting_pray'?'look':a.id==='gray_date'?'network':a.id;}
function actionPanel(s){let afternoon=dayStage(s)==='free',period=slotName(s),ob=isOnboardActive(s);if(dayView!=='choose'){
 if(afternoon){let extra=s.dayExtraReceipt,r=extra||s.dayActions?.[0];return `<section class="daylanding completed"><div class="daysettle"><div class="phaseeyebrow">${extra?'LIVESTREAM MESSAGE':'MORNING COMPLETE'}</div><h1>${extra?'追加剧情结果':'上午结算'}</h1>${receiptHTML(r)}<div class="free-slot-note">${nsChromeIcon('sun',15)} <span>下午还有自己的时间。${usedMajor(s)?'今日提升与事业已安排。':'还可以安排一次提升或事业。'}</span></div></div><div class="dayfixedcta"><button class="primary" data-act="open-actions">${nsChromeIcon('play',14)} 进入下午</button><button class="secondary" data-act="skip-free">下午不安排，直接进入夜班 ${arrow()}</button></div></section>`;}
 return `<section class="daylanding">${ob?`<div class="ns-ob-tip" role="status"><span class="ns-ob-dot" aria-hidden="true"></span><span>每天消耗右上角<b>行动点</b>安排白班，点下方开始第一天</span><button type="button" class="ns-ob-skip" data-act="onboard-dismiss">跳过</button></div>`:''}<div class="phasecard"><div class="phase-top-row"><h1>${s.district===0?'今日白班':'上午行动'}</h1><div class="phaseeyebrow clash-num">${s.district===0?'DAYTIME':'MORNING'}</div></div><div class="phase-sub-row"><p>${s.district===0?'村里没什么好逛的，今天安排 1 次白班行动。':'上午和下午各安排一件事，优先顾好成长节奏。'}</p><button type="button" class="phase-job-link" data-act="status">${esc(workLabel(s))} ›</button></div><button class="primary${ob?' ns-ob-pulse':''}" data-act="open-actions">${nsChromeIcon('play',14)}<span>${s.district===0?'开始今日白班':'开始上午行动'}</span><span class="ap-cost-tag clash-num">-1</span></button></div></section>`;}
 const gs=actionGroups(s).filter(g=>g.items.length);if(!gs.some(g=>g.key===activeGroup&&g.items.length))activeGroup=(gs.find(g=>g.items.length)||gs[0])?.key;const group=gs.find(g=>g.key===activeGroup),items=group?.items||[],chosen=items.find(a=>a.id===selectedAction&&a.ok),freshRow=quietFreshRow(s,items);return `<section class="actionworkspace"><div class="actionheading"><button class="iconbutton backbutton" data-act="back-actions" aria-label="返回首页">${ico('back')}</button><h2>${period}行动</h2><small>${esc(DIST[s.district])}</small></div><div class="period-rule">${ico('clock')} ${usedMajor(s)?'今日提升／事业已安排':'提升／事业每日可安排一次'}</div><div class="actiontabs" role="group" aria-label="行动分类">${gs.map(g=>`<button data-act="group:${esc(g.key)}" aria-pressed="${g.key===activeGroup}" class="${g.key===activeGroup?'active':''}" ${g.items.length?'':'disabled'}>${esc(g.name)}</button>`).join('')}</div>${ob?`<div class="ns-ob-tip" role="status"><span class="ns-ob-dot" aria-hidden="true"></span><span>切换分类或<b>上下滑动列表</b>查看更多行动，选中后点底部确认</span><span class="ns-ob-arrow" aria-hidden="true">↓</span><button type="button" class="ns-ob-skip" data-act="onboard-dismiss">知道了</button></div>`:''}<div class="actionlist${ob?' ns-ob-list':''}" aria-label="可选行动">${items.map(a=>`<button class="actionoption ${selectedAction===a.id?'chosen':''}${a.id===freshRow?' quiet-new':''}" data-act="select-action:${esc(a.id)}" aria-pressed="${selectedAction===a.id}" ${a.ok?'':'disabled'}><span class="actionglyph">${ico(actionIcon(a))}</span><span class="actioncopy"><strong>${esc(actionName(a))}</strong><small>${esc(dayHint(a,s))}</small>${selectedAction===a.id&&quietActionHint(s,a)?`<small class="quiet-hint ${a.id==='gray_date'&&quietGrayRisk(s)?'quiet-risk':''}">${esc(quietActionHint(s,a))}</small>`:''}${a.disabledReason?`<small class="action-disabled-reason">${esc(a.disabledReason)}</small>`:''}</span><span class="selectdot">${selectedAction===a.id?ico('check'):''}</span></button>`).join('')||'<div class="emptyactions">暂无可用行动</div>'}</div><div class="confirmarea"><button class="primary" data-act="confirm-action" ${chosen?'':'disabled'}>${chosen?`确认${period}行动`:'请选择一项行动'} ${chosen?arrow():''}</button></div></section>`;}
function afterDayPanel(s){let extra=s.dayExtraReceipt,r=extra||s.dayActions?.at(-1),skipped=s.freeSkipped&&!extra;let period=slotName(s,r?.slot||'main');let title=extra?'追加剧情结果':skipped?'下午未安排':s.district===0?'白班结算':period+'结算';let label=s.awaitDayExtra?(s.dayMessage?'查看新消息':'查看直播消息'):'进入夜班';return `<section class="daylanding completed"><div class="daysettle"><div class="phaseeyebrow">${extra?'LIVESTREAM MESSAGE':skipped?'AFTERNOON COMPLETE':s.district===0?'DAYTIME COMPLETE':r?.slot==='free'?'AFTERNOON COMPLETE':'MORNING COMPLETE'}</div><h1>${title}</h1>${skipped?'<p class="actionresulttext">下午留给自己，没有额外消费或行动。</p>':receiptHTML(r)||`<p class="actionresulttext">${esc(s.dayResult?.text||'白天已结束。')}</p>`}</div><div class="dayfixedcta">${r&&!skipped?`<div class="day-total-line"><span>本次行动收支</span><b>${signedMoney(r.delta?.cash||0)}</b></div>`:''}<button class="primary" data-act="${s.awaitDayExtra?'enter-dayextra':'enter-night'}">${nsChromeIcon('play',14)} ${label}</button></div></section>`;}
function renderDashboard(s,peekScroll=false){cancelOnboardScroll();quietObserve(s);syncTheme(s);app.className='playing day dashboard '+(s.phase==='day'&&dayView==='choose'?'choosing':'');app.innerHTML=dayHeader(s)+(s.phase==='day'?actionPanel(s):afterDayPanel(s))+bottomNav(s);if(peekScroll&&isOnboardActive(s)&&dayView==='choose')nsRunOnboardScrollPeek();}
function relationStageHint(s,n){
 if(n.id==='fan'&&!has(s,'fan_declined')&&!has(s,'live_closed')){
  if(has(s,'fan_family_continue')&&!has(s,'fan_family_resolved'))return '下一步：夜班将触发他的家庭售后风波。';
  if(!has(s,'fan_family_resolved')&&relation(s,'fan')>=5)return '下一步：继续约会并在夜班解开他的家庭风波。';
  if(has(s,'fan_family_resolved')&&!has(s,'fan_reconnect_first'))return '下一步：风波已过，再去白天约他见一面确认心意。';
  if(has(s,'fan_reconnect_first')&&relation(s,'fan')<10)return '下一步：继续约会升温，好感满后留意他的消息。';
  if(has(s,'fan_reconnect_first')&&relation(s,'fan')>=10)return '条件接近达成：近期白班结束后留意他的消息。';
 }
 if(n.id==='gray'&&!has(s,'gray_blocked')&&!has(s,'gray_declined')){
  if(activeAccounts(s)>0)return '下一步：他介意网络曝光，需先注销直播与匿名账号。';
  if((s.seen||[]).includes('gray_absence')&&relation(s,'gray')>=10)return '下一步：他出差失联中，留意明天之后的消息。';
  if(relation(s,'gray')>=10&&(s.actionCounts?.gray_date||0)<3)return '下一步：再约他吃几次饭，感情会更稳。';
  if(relation(s,'gray')>=10&&(s.actionCounts?.gray_date||0)>=3)return '条件已齐：近期白班结束后留意他的消息。';
 }
 return '';
}
function relationVisit(s,n){
 const id=n.id,hint=relationStageHint(s,n);let btn='';
 if(id==='gray'){if(!has(s,'gray_blocked')&&!has(s,'gray_declined'))btn=quietRelationAction(s,'gray_date');}
 else if(id==='fan'){if(!has(s,'fan_declined')&&!has(s,'live_closed'))btn=quietRelationAction(s,'fan_date');}
 else if(id==='npc_mx7j3h5s'&&!has(s,'yu_declined')&&!has(s,'yu_left')&&!has(s,'yu_survived'))btn=quietRelationAction(s,'yu_date');
 else if(id==='bro'&&!has(s,'bro_blocked')&&!has(s,'bro_divorced')&&!has(s,'bro_wedding_fail'))btn=quietRelationAction(s,'bro_date');
 else if(id==='model'&&has(s,'model_style_ready'))btn=quietRelationAction(s,'model_practice');
 return (hint?`<div class="rel-visit"><small>${esc(hint)}</small></div>`:'')+btn;
}
function mamaProgress(s){return '';}
function hostProgress(s){const spent=Math.max(0,Number(s.hostSpent)||0);if(!spent)return '';const seen=s.seen||[];let hint='';if(seen.includes('host_tower_hint')&&!seen.includes('host_final')){const ready=s.district===2&&spent>=1000&&s.day>=23&&s.cash>=888;hint=ready?' · 开塔条件已齐，白班结束后留意阿哲消息':` · 开塔条件：累计 ${money(spent)}/¥1000 · 第23天起 · 现金≥¥888`;}return `<p class="mini">牛郎店累计消费 ${money(spent)}${hint}</p>`;}
function relationshipHTML(s){const list=knownNpcs(s);const labels=v=>v<0?'关系紧张':v===0?'已结识':v>=6?'关系密切':v>=3?'逐渐熟悉':'认识不久';return `<p class="mini">本局已结识 ${list.length} 位人物 · 关系不会随探索新地盘消失。</p><div class="relationship-list">${list.map(n=>{let v=relation(s,n.id),bar=Math.max(0,Math.min(100,v/Math.max(1,n.max)*100));return `<section class="relationship-item"><div class="relationship-head"><span class="rel-icon">${ico('network')}</span><div><strong>${esc(n.name)}</strong><small>${esc(n.role||'熟人')} · ${(n.id==='gray'&&has(s,'gray_blocked'))||(n.id==='bro'&&has(s,'bro_blocked'))||(n.id==='director'&&has(s,'director_blocked'))?'已拉黑失联':n.id==='bro'&&has(s,'bro_wedding_fail')?'关系破裂':n.id==='bro'&&has(s,'bro_divorced')?'渐行渐远':(n.id==='gray'&&has(s,'gray_declined'))||(n.id==='fan'&&has(s,'fan_declined'))||(n.id==='director'&&has(s,'director_declined'))||(n.id==='npc_mx7j3h5s'&&(has(s,'yu_declined')||has(s,'yu_survived')||has(s,'yu_left')))?'关系结束':labels(v)}</small></div><b>${v>0?'+':''}${v}</b></div><p>${esc(n.desc||'已认识的人物')}</p><div class="rel-bar"><i style="width:${bar}%"></i></div>${relationVisit(s,n)}</section>`;}).join('')||'<p class="mini">还没有认识新朋友，今晚也许会遇见。</p>'}</div>${hostProgress(s)}`;}
function relationships(){let s=state;if(!s)return;let available=s.phase==='day'&&actionGroups(s).some(g=>g.key==='social'&&g.items.length);openModal('人物关系',relationshipHTML(s)+(available?'<button class="primary" data-act="relationship-actions">查看全部关系行动 →</button>':'<p class="mini">已认识的人物会保留在这里；以后还会遇到更多人。</p>'));}
function ambientHTML(a){return a?`<aside class="ambient-note"><div class="ambient-label">${ico('look')} 生活切片</div><strong>${esc(a.title)}</strong><p>${esc(a.body)}</p></aside>`:'';}
function detailsHTML(s){const risk=risks(s);return `<div class="detailrows"><div><span>当前工作</span><b>${esc(workLabel(s))}</b></div>${s.job==='biz'?`<div><span>每班手环费</span><b>${money(ringFee())}</b></div><p class="mini">${esc(ringProgressLine(s))}</p>`:''}<div><span>网络人气</span><b>${s.online||0}</b></div><div><span>抽成 / SSR</span><b>${cut(s.job)} / ${odds(s)[3]}%</b></div><div><span>停业风险</span><b>${Math.round(risk.raid*100)}%</b></div>${!solo(s)?`<div><span>欠薪风险</span><b>${Math.round(risk.delay*100)}%</b></div>`:''}${s.arrears>0?`<div><span>应收工资</span><b class="accent">${money(s.arrears)}</b></div>`:''}${liveAccountActive(s)?`<div><span>累计直播</span><b>${(s.actionCounts?.stream||0)+(s.actionCounts?.indie_content||0)} 次</b></div>`:''}</div>`;}

let nsDeferredInstall=window.__nsInstallPrompt||null,nsAppInstalled=false;
window.addEventListener?.('beforeinstallprompt',e=>{e.preventDefault();nsDeferredInstall=e;window.__nsInstallPrompt=e;});
window.addEventListener?.('appinstalled',()=>{nsDeferredInstall=null;window.__nsInstallPrompt=null;nsAppInstalled=true;if(!state)home();else if(state.phase==='end')endScreen();});
function isStandaloneApp(){try{return nsAppInstalled||!!(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator?.standalone===true;}catch{return false;}}
function shortcutButtonHTML(where){if(isStandaloneApp())return '';const label=where==='end'?'添加到桌面 · 方便下次二刷图鉴':'添加到桌面快捷方式 · 下次全屏秒开';return `<button class="secondary shortcut-btn" data-act="install-shortcut">${nsChromeIcon('shortcut',15)}<span>${label}</span></button>`;}
function openShortcutGuide(){
 const ua=navigator.userAgent||'';
 const inApp=/MicroMessenger|QQ\/|Weibo|XiaoHongShu|BytedanceWebview|DingTalk/i.test(ua);
 const isIOS=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const isAndroid=/Android/i.test(ua);
 const isMac=/Macintosh|Mac OS X/i.test(ua)&&!isIOS;
 const url=location.href;
 if(inApp){
  openModal('添加到手机桌面',`<p>当前在应用内置浏览器中，无法直接创建桌面图标。按下面两步操作，以后就能像 App 一样全屏秒开：</p><ol class="shortcut-steps"><li>点击右上角 <b>···</b> 菜单，选择<b>「在默认浏览器中打开」</b>（Safari / Chrome / 系统浏览器）。</li><li>在浏览器里重新点<b>「添加到桌面」</b>即可生成桌面图标。</li></ol><button class="primary" data-act="copy-url">复制游戏链接</button><button class="secondary" data-act="close">知道了</button>`);
  return;
 }
 if(isIOS){
  openModal('添加到 iPhone / iPad 桌面',`<p>只需 3 步，以后直接从手机桌面全屏秒开《公主请上班》：</p><ol class="shortcut-steps"><li>点击 Safari 底部（或地址栏旁）的<b>「分享 ↑」</b>图标。</li><li>在弹出的菜单中往下滑，点击<b>「添加到主屏幕」</b>。</li><li>点击右上角<b>「添加」</b>，桌面即会出现游戏图标。</li></ol><button class="primary" data-act="close">知道了</button>`);
  return;
 }
 if(isAndroid){
  openModal('添加到手机桌面',`<p>按下面步骤创建桌面图标：</p><ol class="shortcut-steps"><li>点击浏览器右上角或底部的菜单按钮（<b>⋮</b> 或 <b>≡</b>），选择<b>「添加到主屏幕」</b>或<b>「安装应用」</b>。</li><li><b>如果点了但桌面没出现图标</b>（小米 / 华为 / OPPO / vivo 常见）：请到手机<b>「设置 → 应用管理 → 当前浏览器 → 权限管理」</b>开启<b>「桌面快捷方式」</b>权限，再试一次。</li></ol><button class="primary" data-act="close">知道了</button>`);
  return;
 }
 if(isMac){
  openModal('添加到 Mac 应用 / 桌面',`<p>在 Mac 浏览器里创建快捷方式有两种方式：</p><ol class="shortcut-steps"><li><b>安装为独立窗口应用</b>：Chrome / Edge 点地址栏右侧安装图标，或菜单<b>「投射、保存和分享 → 安装页面为应用」</b>。注意 Mac 版 Chrome 默认放在<b>「启动台 / 访达 → 应用程序 → Chrome 应用」</b>里，不会直接出现在桌面，需要可自行拖到桌面或程序坞。</li><li><b>直接生成桌面快捷图标</b>：拖动浏览器地址栏左侧的小图标，直接松手扔到 Mac 桌面即可。</li></ol><button class="primary" data-act="copy-url">复制游戏链接</button><button class="secondary" data-act="close">知道了</button>`);
  return;
 }
 openModal('添加到桌面快捷方式',`<p>可在浏览器地址栏右侧点击<b>「安装应用」</b>图标，或打开浏览器菜单选择<b>「投射、保存和分享 → 安装 公主请上班 / 创建快捷方式」</b>。</p><p class="mini">链接：${esc(url)}</p><button class="primary" data-act="copy-url">复制游戏链接</button><button class="secondary" data-act="close">知道了</button>`);
}
async function triggerInstallShortcut(){
 const promptEv=nsDeferredInstall||window.__nsInstallPrompt;
 if(promptEv&&typeof promptEv.prompt==='function'){
  try{
   promptEv.prompt();
   const res=await promptEv.userChoice;
   nsDeferredInstall=null;window.__nsInstallPrompt=null;
   if(res&&res.outcome==='accepted'){
    nsAppInstalled=true;
    const ua=navigator.userAgent||'';
    const isAndroid=/Android/i.test(ua);
    const isMac=/Macintosh|Mac OS X/i.test(ua)&&!/iPhone|iPad|iPod/i.test(ua);
    const tip=isAndroid
      ?'如果手机桌面没看到图标，请到「手机设置 → 应用管理 → 当前浏览器 → 权限」开启「桌面快捷方式」权限后再试。'
      :isMac
      ?'Mac 版 Chrome 会将应用保存在「启动台 / 应用程序 → Chrome 应用」中（非桌面），你可以直接把它拖到桌面或程序坞。'
      :'桌面快捷方式已创建，下次可以直接全屏秒开《公主请上班》。';
    openModal('已发起添加',`<p>${tip}</p><button class="primary" data-act="close">好的</button>`);
    if(!state)home();else if(state.phase==='end')endScreen();
    return;
   }
  }catch{}
 }
 openShortcutGuide();
}
function copyGameUrl(){
 const url=location.href||'https://nightshift.goldfishwork.com/';
 const done=()=>openModal('链接已复制',`<p>已复制游戏地址，切到 Safari / Chrome 等系统浏览器粘贴打开即可添加到桌面。</p><p class="mini">${esc(url)}</p><button class="primary" data-act="close">知道了</button>`);
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done).catch(()=>done());}
 else done();
}
const NS_OLD_URL='https://asuka041942.github.io/night-shift/';
const NS_NEW_URL='https://nightshift.goldfishwork.com/';
const NS_MIGRATED_KEY='ns_migrated_v1';
let nsPendingMigratedRun=null;
function isOldOrigin(){try{return location.hostname==='asuka041942.github.io';}catch{return false;}}
function localTransferSummary(){
 const e=archive(),a=achievementArchive(),c=cardArchive(),saved=read(KEY),run=validSave(saved)?saved:null;
 return {e,a,c,run,hasData:!!(e.length||a.length||c.length||run)};
}
function slimRunForTransfer(s){
 if(!validSave(s))return null;
 try{
  const copy=JSON.parse(JSON.stringify(s));
  delete copy.__nightStats;
  if(JSON.stringify(copy).length>18000&&Array.isArray(copy.history)){
   copy.history=copy.history.map(h=>{if(!h||typeof h!=='object')return h;const {ambient,...rest}=h;return rest;});
  }
  return copy;
 }catch{return null;}
}
function encodeTransferCode(includeRun=true){
 const info=localTransferSummary();
 const payload={v:1,e:info.e,a:info.a,c:info.c};
 if(includeRun&&info.run)payload.s=slimRunForTransfer(info.run);
 const json=JSON.stringify(payload);
 let bin='';
 if(typeof TextEncoder==='function'){
  const bytes=new TextEncoder().encode(json);
  for(let i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);
 }else bin=unescape(encodeURIComponent(json));
 return 'NS1:'+btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeTransferCode(raw){
 let str=String(raw||'').trim();
 if(!str)return null;
 const hashIdx=str.indexOf('#migrate=');
 if(hashIdx>=0){try{str=decodeURIComponent(str.slice(hashIdx+9));}catch{str=str.slice(hashIdx+9);}}
 str=str.replace(/\s+/g,'');
 if(str.startsWith('NS1:')||str.startsWith('ns1:'))str=str.slice(4);
 if(!str)return null;
 const b64=str.replace(/-/g,'+').replace(/_/g,'/');
 const pad=b64.length%4?'='.repeat(4-(b64.length%4)):'';
 try{
  const bin=atob(b64+pad);
  let json='';
  if(typeof TextDecoder==='function'){
   const bytes=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
   json=new TextDecoder().decode(bytes);
  }else json=decodeURIComponent(escape(bin));
  const obj=JSON.parse(json);
  if(!obj||typeof obj!=='object'||obj.v!==1)return null;
  return {
   v:1,
   e:Array.isArray(obj.e)?obj.e.filter(id=>ENDS.some(x=>x.id===id)):[],
   a:Array.isArray(obj.a)?obj.a.filter(id=>ACHIEVEMENTS.some(x=>x.id===id)):[],
   c:Array.isArray(obj.c)?obj.c.filter(id=>!!CL[id]):[],
   s:obj.s&&validSave(obj.s)?obj.s:null
  };
 }catch{return null;}
}
function applyTransferPayload(p,source='code'){
 if(!p)return null;
 const prevE=archive(),prevA=achievementArchive(),prevC=cardArchive();
 const mergedE=[...new Set([...prevE,...p.e])];
 const mergedA=[...new Set([...prevA,...p.a])];
 const mergedC=[...new Set([...prevC,...p.c])];
 write(KEY+'_ends',mergedE);
 write(KEY+'_achievements',mergedA);
 write(KEY+'_cards',mergedC);
 let runStatus='none';
 nsPendingMigratedRun=null;
 if(p.s){
  const cur=read(KEY),hasCur=validSave(cur)||!!state;
  if(!hasCur){write(KEY,p.s);runStatus='restored';}
  else{nsPendingMigratedRun=p.s;runStatus='conflict';}
 }
 write(NS_MIGRATED_KEY,{at:Date.now(),source});
 return {
  endsTotal:mergedE.length,endsAdded:mergedE.length-prevE.length,
  achsTotal:mergedA.length,achsAdded:mergedA.length-prevA.length,
  cardsTotal:mergedC.length,cardsAdded:mergedC.length-prevC.length,
  runStatus,incomingDay:p.s?.day||0
 };
}
function showMigrationResult(r){
 const curDay=(state||read(KEY))?.day||1;
 const addTag=n=>n>0?`（新增 +${n}）`:'（已全部同步）';
 const runNote=r.runStatus==='restored'
  ?`<p class="mini">已同步恢复未完成的第 <b>${r.incomingDay}</b> 天对局进度，返回首页即可继续。</p>`
  :r.runStatus==='conflict'
  ?`<p class="mini">图鉴与成就已合并。检测到当前页面已有第 <b>${curDay}</b> 天对局，你可以保留当前进度，或切换为导入的第 <b>${r.incomingDay}</b> 天进度：</p>`
  :'';
 const btns=r.runStatus==='conflict'
  ?`<button class="primary" data-act="close">完成 · 保留当前第 ${curDay} 天进度</button><button class="secondary" data-act="migrate-use-run">改用导入的第 ${r.incomingDay} 天进度</button><button class="secondary" data-act="collection">查看合并后的图鉴</button>`
  :`<button class="primary" data-act="collection">查看合并后的图鉴 →</button><button class="secondary" data-act="close">返回</button>`;
 openModal('迁移与合并完成',`<div class="detailrows"><div><span>结局图鉴</span><b>${r.endsTotal}/${ENDS.length}${addTag(r.endsAdded)}</b></div><div><span>成就图鉴</span><b>${r.achsTotal}/${ACHIEVEMENTS.length}${addTag(r.achsAdded)}</b></div><div><span>客卡图鉴</span><b>${r.cardsTotal}/${clients.length}${addTag(r.cardsAdded)}</b></div></div>${runNote}${btns}`);
}
function pushToNewDomain(){
 const info=localTransferSummary();
 if(!info.hasData){
  openModal('当前旧网址暂无数据',`<p>这个浏览器的旧网址里没有找到结局、成就或对局存档，可以直接前往新域名开始游戏。</p><button class="primary" data-act="migrate-open-new">前往新域名 ${arrow()}</button><button class="secondary" data-act="close">关闭</button>`);
  return;
 }
 const code=encodeTransferCode(true);
 location.href=NS_NEW_URL+'#migrate='+encodeURIComponent(code);
}
function pullFromOldDomain(){
 location.href=NS_OLD_URL+'#pull-to-new';
}
function openMigrateModal(statusMsg='',isErr=false){
 const info=localTransferSummary(),old=isOldOrigin();
 const topCard=old
  ?`<div class="migrate-card"><h3>一键迁往新域名（推荐）</h3><p class="mini">已检测到本机旧网址数据：结局 ${info.e.length} · 成就 ${info.a.length} · 客卡 ${info.c.length}${info.run?` · 进行中第 ${info.run.day} 天`:''}。点下面按钮自动搬到新域名并与新数据合并。</p><button class="primary" data-act="migrate-push-new">一键迁移到新域名 →</button></div>`
  :`<div class="migrate-card"><h3>方法 1 · 同浏览器一键从旧网址找回</h3><p class="mini">如果之前就在<b>当前浏览器</b>玩过旧版（asuka041942.github.io），点下面按钮会自动跳去旧网址打包并跳回这里，<b>与新数据自动合并，不覆盖</b>。</p><button class="primary" data-act="migrate-pull-old">一键从旧网址找回数据 →</button><p class="mini" style="opacity:.7">提示：如果跳过去停在旧版页面，刷新一下或在旧版首页点「一键迁移到新域名」即可。</p></div>`;
 openModal('存档与图鉴迁移',`${topCard}<div class="migrate-card"><h3>方法 2 · 存档码导入 / 导出（跨浏览器 / 换手机）</h3><p class="mini">之前在<b>微信</b>里玩、现在换到 <b>Safari / Chrome</b> 打开？在旧网址复制存档码，回到这里粘贴即可合并全部结局与成就。</p><div class="row"><button class="secondary" data-act="migrate-copy:codex">复制图鉴与成就码</button>${info.run?`<button class="secondary" data-act="migrate-copy:full">复制含进度完整码</button>`:''}</div><textarea id="ns-export-code" class="migrate-box" rows="2" readonly hidden></textarea><textarea id="ns-import-code" class="migrate-box" rows="3" placeholder="在这里粘贴 NS1:... 存档码（自动合并图鉴，不覆盖）"></textarea><button class="secondary" data-act="migrate-import-code">合并导入存档码</button><p id="ns-migrate-status" class="mini migrate-status${isErr?' err':''}">${esc(statusMsg)}</p></div>`);
}
function copyTransferCode(includeRun){
 const info=localTransferSummary();
 if(!info.hasData){
  const st=document.getElementById('ns-migrate-status');
  if(st){st.className='mini migrate-status err';st.textContent='当前浏览器还没有可导出的图鉴或存档。';}
  return;
 }
 const code=encodeTransferCode(includeRun);
 const box=document.getElementById('ns-export-code');
 const st=document.getElementById('ns-migrate-status');
 if(box){box.hidden=false;box.value=code;try{box.focus();box.select();}catch{}}
 const done=ok=>{if(st){st.className='mini migrate-status';st.textContent=ok?`已复制${includeRun?'完整存档码':'图鉴与成就码'}（共 ${code.length} 字），去新域名粘贴导入即可。`:'已生成存档码在上方输入框，请长按全选复制。';}};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(()=>done(true)).catch(()=>done(false));}
 else done(false);
}
function importTransferCodeFromInput(){
 const input=document.getElementById('ns-import-code');
 const st=document.getElementById('ns-migrate-status');
 const p=decodeTransferCode(input?.value||'');
 if(!p){
  if(st){st.className='mini migrate-status err';st.textContent='存档码格式不对或不完整，请确认复制了整段 NS1:... 内容。';}
  return;
 }
 if(!p.e.length&&!p.a.length&&!p.c.length&&!p.s){
  if(st){st.className='mini migrate-status err';st.textContent='这段存档码里没有查到任何图鉴或对局数据。';}
  return;
 }
 const res=applyTransferPayload(p,'code');
 if(!state)home();
 showMigrationResult(res);
}
function migrateHomeButtonHTML(){
 const info=localTransferSummary();
 if(isOldOrigin()){
  if(!info.hasData)return '';
  return `<button class="secondary migrate-banner" data-act="migrate-push-new">检测到旧网址数据（结局 ${info.e.length} · 成就 ${info.a.length}）· 一键迁到新域名 ${arrow()}</button>`;
 }
 if(read(NS_MIGRATED_KEY))return '';
 return `<button class="secondary migrate-inline-btn" data-act="migrate-modal" style="margin-bottom:0">换域名数据没了？从旧网址找回存档与图鉴</button>`;
}
function handleMigrationHash(){
 const rawHash=String(location.hash||'');
 if(!rawHash)return;
 if(rawHash==='#pull-to-new'&&(isOldOrigin()||String(location.search||'').includes('testPull=1'))){
  window.__nsEarlyAct=null;
  const info=localTransferSummary();
  if(info.hasData){
   location.replace(NS_NEW_URL+'#migrate='+encodeURIComponent(encodeTransferCode(true)));
  }else{
   location.replace(NS_NEW_URL+'#migrate=empty');
  }
  return;
 }
 if(rawHash.startsWith('#migrate=')){
  window.__nsEarlyAct=null;
  const token=rawHash.slice(9);
  try{history.replaceState(null,'',location.pathname+location.search);}catch{try{location.hash='';}catch{}}
  if(token==='empty'){
   openModal('未在当前浏览器的旧网址查到记录',`<p>当前浏览器在旧网址（asuka041942.github.io）里没有查到存档或图鉴。</p><p class="mini">常见原因：之前是在<b>微信内置浏览器</b>、<b>桌面快捷方式</b>或<b>另一款浏览器</b>里玩的（不同浏览器的本地数据互相隔离）。</p><p class="mini">解决办法：用当初玩过的那个浏览器打开旧网址，点首页或菜单里的<b>「复制图鉴与成就码」</b>，再回到这里粘贴导入即可找回！</p><button class="primary" data-act="migrate-modal">去粘贴存档码</button><button class="secondary" data-act="close">知道了</button>`);
   return;
  }
  let decodedStr=token;
  try{decodedStr=decodeURIComponent(token);}catch{}
  const p=decodeTransferCode(decodedStr);
  if(!p){
   openModal('迁移数据解析失败',`<p>链接中的迁移数据不完整，可以改用「复制存档码」手动粘贴导入。</p><button class="primary" data-act="migrate-modal">打开存档迁移</button><button class="secondary" data-act="close">关闭</button>`);
   return;
  }
  const res=applyTransferPayload(p,'url');
  if(!state)home();
  showMigrationResult(res);
 }
}
function home(){syncTheme(null);let saved=read(KEY),valid=validSave(saved);app.className='start';app.innerHTML=head()+`<section class="welcome"><div class="eyebrow">NIGHT SHIFT · 人生模拟</div><h1>公主请上班。<br>工资请到账。</h1><div class="welcome-number"><b>${DAYS}</b><span>天<br>一段夜班人生</span></div><div class="welcome-art" aria-hidden="true"><i></i><i></i><i></i></div><p>从淡村路尾出发。</p><div class="start-route">${DIST.map((d,i)=>`<span><b>0${i+1}</b>${esc(d)}</span>`).join(arrow())}</div>${valid?`<button class="primary" data-act="resume">继续第 ${saved.day} 天 ${arrow()}</button><button class="secondary" data-act="new">重新开始</button>`:`<button class="primary" data-act="new">开始人生 ${arrow()}</button>`}<button class="secondary" data-act="collection">${ico('book')} 图鉴 · 结局 ${archive().length}/${ENDS.length} · 成就 ${achievementArchive().length}/${ACHIEVEMENTS.length}</button>${migrateHomeButtonHTML()}${shortcutButtonHTML('home')}</section>`+footer();}
function shiftTop(s,label){return `<div class="shift-top"><div class="loc-btn"><span class="loc-dot"></span>${locationLabel(s)}<span class="day-inline clash-num">· DAY ${String(s.day).padStart(2,'0')}/${DAYS} · ${esc(label)}</span></div><button class="icon-ghost" data-act="menu" aria-label="菜单">${nsChromeIcon('gear',16)}</button></div>`;}
function shiftVitals(s){return `<div class="shift-vitals">${[['cash','cash'],['energy','bolt'],['mind','heartSolid']].map(([k,i])=>`<div class="${(k==='cash'?s.cash<0:(k==='energy'?s.energy<20:s.mind<30))?'low':''}">${k==='mind'?`<span class="mind-heart">${nsChromeIcon(i,14)}</span>`:nsChromeIcon(i,14)}<span>${STATS[k]}</span><b class="clash-num">${k==='cash'?money(s[k]):s[k]}</b></div>`).join('')}</div>`;}
/* NS_V10_15 */
function serviceButtons(s){const cid=s.pending?.income?.card;return clientOptions(s).map((o,i)=>{let q=serviceQuote(s,o),hr=clientOptionRisk(cid,o.id),blind=!!o.hideQuote;return `<button class="service-option${hr?' risk-service':''}" data-act="client:${i}"><span class="service-head"><strong>${esc(o.title)}</strong><b class="clash-num">${blind?'？？？':money(q.gross+q.tip)}</b>${arrow()}</span><span class="service-note">${esc(o.desc||'')}</span>${hr?`<span class="service-risk-warn">${nsChromeIcon('warn',13)} 高危性行为警示 · ${esc(hr.label)}（约 ${hr.prob}% 概率触发 72 小时阻断警报）</span>`:''}<span class="service-deltas clash-num">${blind?'<span>收益与后果未知</span>':`<span class="${q.energy<0?'loss':'gain'}">${nsChromeIcon('bolt',13)} ${q.energy>=0?'+':'−'}${Math.abs(q.energy)}</span><span class="${q.mind<0?'loss':'gain'}">${nsChromeIcon('heartSolid',13)} ${q.mind>=0?'+':'−'}${Math.abs(q.mind)}</span>${o.mode==='reject'?'<span>今晚空台 · 不再抽客</span>':o.mode==='free'?(q.tip?`<span>客卡 ¥0 · 额外收益 +${money(q.tip)}</span>`:'<span>客卡收入 ¥0</span>'):q.tip?`<span>小费 +${money(q.tip)}</span>`:''}`}</span></button>`;}).join('');}
function currentEncounter(s){
 if(!['hunt','client','result'].includes(s.phase))return null;
 let r=['hunt','client'].includes(s.phase)?s.pending:s.result;if(!r)return null;
 const ordinary=r.eventId?r.eventId==='ordinary':r.title==='夜班日常';
 const delta=['hunt','client'].includes(s.phase)?r.delta:r.encounterDelta;
 // Ordinary full shifts need no extra confirmation; other encounters and choices do.
 if(ordinary&&r.choice==='正常营业'&&!Object.values(delta||{}).some(v=>v!==0))return null;
 return {r,delta,isSong:!!(r.o?.karaoke||r.karaoke||r.eventId?.startsWith('song_'))};
}
function needsEncounter(s){return s.encounterReadDay!==s.day&&!!currentEncounter(s);}
function renderEncounter(s){
 syncTheme(s);
 const {r,delta,isSong}=currentEncounter(s),client=s.phase==='client';
 app.className='playing encounter';
 app.innerHTML=shiftTop(s,'夜班')+`<section class="encounterpage"><div class="eventlabel">${ico(isSong?'music':'book')} ${isSong?'点歌结果':'今晚遭遇 · 结果'}</div><h1>${esc(r.title)}</h1><div class="encounter-choice">${ico('check')}<span>${esc(r.choice)}</span></div><p class="story">${esc(r.text)}</p>${Object.values(delta||{}).some(v=>v!==0)?effects(delta):''}<div class="encounter-next"><div class="encounter-divider"></div><button class="primary" data-act="encounter-next">${s.phase==='hunt'?'看看街口来客':client?'揭晓今晚的客人':'查看今日结算'} ${arrow()}</button></div></section>`+footer();
}
function render(){if(!state){home();return;}const s=state;if(!nsOnboardDone&&s.day===1&&s.dayActions&&s.dayActions.length)finishOnboard();syncTheme(s);if(s.phase==='night'&&s.event==='indie_gift'&&s.awaitNight){s.phase='dayextra';delete s.awaitNight;}save();app.className='playing '+s.phase;
 if(s.phase==='end'){endScreen();return;}
 if(s.phase==='day'){renderDashboard(s);if(dayStage(s)==='main'&&canUseMain(s)&&canMove(s)&&!(s.promotionNotices||[]).includes(s.district)&&modal.hidden){s.promotionNotices=[...(s.promotionNotices||[]),s.district];save();showPromotion(true);}return;}
 if(s.phase==='night'&&s.awaitNight||s.phase==='dayextra'&&s.awaitDayExtra){renderDashboard(s);return;}
 if(['night','dayextra'].includes(s.phase)){let e=EV[s.event],isSong=e.id.startsWith('song_')||e.id==='k歌',dayExtra=s.phase==='dayextra';app.innerHTML=shiftTop(s,dayExtra?'白班':'夜班')+`<section class="eventpage shift-event"><div class="eventlabel">${dayExtra?nsChromeIcon('sun',15):isSong?ico('music'):nsChromeIcon('moon',15)} ${dayExtra?(s.dayMessage?'白班 · 人物消息':'白班 · 追加事件'):isSong?'KTV · 点歌台':'夜班 · 今晚遭遇'}</div><h1>${esc(e.title)}</h1><p class="story">${esc(txt(e.body,s))}</p>${shiftVitals(s)}${['street_bag','street_harass','hairpull','xz_trap','fan_daughter','anon_stalker'].includes(e.id)?`<p class="mini risk-power">${nsChromeIcon('bolt',14)} 当前战力 <button class="inline-stat" data-act="stat-detail:power">${growthState(s,'power').current[1]} ${growthStatusIcon(growthState(s,'power').current[2])}</button></p>`:''}${rescueStatus(e,s)}${e.id.startsWith('fan_')?`<p class="mini risk-power">${ico('stream')} 网络人气 ${s.online||0} · <span class="mind-heart">${nsChromeIcon('heartSolid',13)}</span> 榜一好感 ${relation(s,'fan')}/10</p>`:''}<div class="eventchoices">${e.choices.map((c,i)=>encounterChoice(e,c,i,s)).join('')}</div></section>`+footer();return;}
 if(needsEncounter(s)){renderEncounter(s);return;}
 if(s.phase==='hunt'){app.innerHTML=shiftTop(s,'夜班')+`<section class="clientpage huntpage"><div class="eventlabel">${nsChromeIcon('moon',15)} NIGHT SHIFT / 街口来客</div><h1>今晚的街口</h1><p class="story hunt-intro">三位来客出现在附近。留意他们的外观与细节，再决定先接触哪位。</p>${shiftVitals(s)}<div class="hunt-stats">${['charm','power','fame'].map(k=>`<button class="inline-stat" data-stat="${k}" data-act="stat-detail:${k}">${growthStateName(k)} ${growthState(s,k).current[1]} ${growthStatusIcon(growthState(s,k).current[2])}</button>`).join('')}</div><div class="hunt-list">${huntOptions(s).map(a=>`<button class="hunt-option" data-act="hunt:${a.index}" ${a.ok?'':'disabled'}><span class="hunt-portrait">${silhouette(a.silhouette)}</span><span class="hunt-copy"><strong>${esc(a.name)}</strong><span>${esc(a.clue)}</span>${a.competing?`<small class="hunt-competing">${nsChromeIcon('warn',13)} 同行也在留意${a.energy?' · 体力 −'+a.energy+' / 精神 −'+a.mind:' · 属性足够，无额外损耗'}</small>`:''}</span><span class="arrow">›</span></button>`).join('')}</div><button class="secondary" data-act="hunt:-1">不争了，随机选择未被争抢的来客 ${arrow()}</button><p class="mini">线索对应真实客卡或路人；只揭晓选中的身份。</p></section>`+footer();return;}
 if(s.phase==='client'){let p=s.pending,c=CL[p.income.card];app.innerHTML=shiftTop(s,'夜班')+`<section class="clientpage"><div class="eventlabel">${nsChromeIcon('moon',15)} NIGHT SHIFT</div><h1>今晚的客人</h1>${customerCard(c)}${p.income.huntNote?`<div class="hunt-result"><p>${esc(p.income.huntNote)}</p>${effects(p.income.huntDelta)}</div>`:''}${shiftVitals(s)}${p.income.hold?'<p class="shift-warning">本班收入将暂缓到账，记入应收工资。</p>':''}<div class="service-heading"><h2>选择服务方式</h2><span>${esc(JOBS[p.income.j]?.name||'')}</span></div>${serviceButtons(s)}${JOBS[p.income.j]?.cut?`<p class="mini">金额为客卡及小费合计，门店抽成 ${cut(p.income.j)}；底薪另计。</p>`:''}</section>`+footer();return;}
 let r=s.result,x=r.income,c=x.card?CL[x.card]:null,dayCash=s.dayResult?.delta?.cash||0,other=r.otherCash??((r.delta?.cash||0)-x.net+r.fee),net=r.dayNet??dayCash+x.net+other-r.fee;
 app.innerHTML=shiftTop(s,'收工')+`<section class="resultpage v9-result"><div class="eventlabel">${nsChromeIcon('moon',15)} NIGHT COMPLETE</div><h1>夜班结算</h1>${payFeedbackHTML(x.net,payRecord(s))}${c?customerCard(c):`<div class="empty-shift">${nsChromeIcon('moon',22)}<div><b>${x.fixedPay?'额外工作已结算':'本班未遇到客人'}</b><p>${esc(x.why||'今日休班')}</p></div></div>`}${x.huntNote&&x.card?`<div class="hunt-result"><p>${esc(x.huntNote)}</p>${effects(x.huntDelta)}</div>`:''}${x.service&&x.service!=='正常服务'?`<div class="service-summary"><h3>${esc(x.service)}</h3>${x.serviceText?`<p>${esc(x.serviceText)}</p>`:''}</div>`:''}${effects(Object.fromEntries(Object.entries(r.delta||{}).filter(([k])=>k!=='cash').map(([k,v])=>[k,v-(r.encounterDelta?.[k]||0)])))}<div class="daily-total">${drawReceipt(r)}<div class="kicker daily-label">DAY ${String(s.day).padStart(2,'0')} / 今日账单</div><div class="receiptline"><span>白班净收入</span><b>${signedMoney(dayCash)}</b></div><div class="receiptline"><span>夜班到账</span><b>${signedMoney(x.net)}</b></div>${other?`<div class="receiptline"><span>夜班其他收支</span><b>${signedMoney(other)}</b></div>`:''}<div class="receiptline"><span>生活费</span><b>${signedMoney(-r.fee)}</b></div>${(r.financeMoves||[]).map(m=>`<div class="receiptline"><span>${esc(m.title)}</span><b>${signedMoney(m.amount)}</b></div>`).join('')}${r.debtInterest?`<p class="mini">今日新增应付利息 ${money(r.debtInterest)}（计入欠款，未扣现金）</p>`:''}<div class="net-total"><span>今日结余</span><strong class="${net<0?'negative':''}">${signedMoney(net)}</strong></div></div>${achievementHTML(s,true)}${ambientHTML(r.ambient)}${r.jobChanged?`<div class="notice">身份变更：${esc(job(s).name)}</div>`:''}${canMove(s)&&s.district<2&&!s.forcedEnd&&s.day<DAYS?`<div class="unlockednote">${ico('up')} 探索条件已达成 · 明天可前往${esc(DIST[s.district+1])}</div>`:''}${financeResult(s)}<button class="primary" data-act="next">${nsChromeIcon('play',14)} ${s.day>=DAYS||s.forcedEnd?'查看人生结局':'进入第 '+(s.day+1)+' 天'}</button></section>`+footer();}
function openModal(title,html){modal.innerHTML=`<div class="modalbox" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modalhead"><h2>${esc(title)}</h2><button class="iconbutton" data-act="close" aria-label="关闭">${ico('close')}</button></div><div class="modalcontent">${html}</div></div>`;modal.hidden=false;modal.querySelector('.modalbox').scrollTop=0;}
function showPromotion(first=false){let s=state;if(!s||!canUseMain(s)||!canMove(s))return;let next=DIST[s.district+1];let jobs=Object.values(JOBS).filter(j=>j.tier===s.district+1);openModal(first?'新地盘已可探索':'确认探索新地盘',`<div class="promotionhero"><div class="unlockicon">${ico('up')}</div><div class="eyebrow">EXPLORE DISTRICT</div><h1>${esc(next)}</h1><p>新场所 · 新人物 · 新剧情${s.district===0?' · 解锁上午／下午':''}</p></div><div class="detailrows"><div><span>搬迁费</span><b>${money(movingCost(s))}</b></div><div><span>每日生活费</span><b>${money(livingCost(s))} → ${money(DATA.settings.living[s.district+1])}</b></div><div><span>行动消耗</span><b>消耗今日提升／事业 1 次</b></div>${solo(s)?'':`<div><span>工作变更</span><b>离开当前门店</b></div>`}</div><div class="detailrows">${jobs.map(j=>`<div><span>${esc(j.name)} 入职</span><b>${esc(jobReqInfo(null,j.id).summary)}</b></div>`).join('')}</div><button class="primary" data-act="day:move">立即出发探索 ${arrow()}</button><button class="secondary" data-act="close">暂不探索</button>`);}
function promotionSuccess(s){openModal('探索成功',`<div class="promotionhero"><div class="unlockicon">${ico('check')}</div><div class="eyebrow">NEW DISTRICT</div><h1>${esc(DIST[s.district])}</h1><p>${s.district===1?'从今天起，白天分为上午和下午。今天还可以安排下午的活动。':'全新街区，今晚开始。'}</p></div><div class="detailrows">${Object.values(JOBS).filter(j=>j.tier===s.district).map(j=>`<div><span>${ico('job')} ${esc(j.name)}</span><b>${esc(jobReqInfo(s,j.id).summary)}</b></div>`).join('')}<div><span>每日生活费</span><b>${money(livingCost(s))}</b></div></div><button class="primary" data-act="close">返回今日 ${arrow()}</button>`);}
function territory(){let s=state;if(!s)return;openModal('探索与场所',promotionCard(s,true)+`<div class="venue-list">${DIST.map((d,i)=>{const req=reqs[i];const mv=i>0?(DATA.settings.moveCost[i-1]??0):0;const distNote=i===0?'初始出发地':`探索条件：第 ${req[2]} 天起 · 名声 ≥ ${req[0]} · 存款 ≥ ¥${req[1]} · 搬迁费 ¥${mv}`;return `<section><div class="sectionhead"><h3>${esc(d)}</h3><span>${i<=s.district?'已探索':'未解锁'}</span></div><p class="mini" style="margin:-4px 0 8px">${esc(distNote)}</p>${Object.values(JOBS).filter(j=>j.tier===i).map(j=>{const r=jobReqInfo(s,j.id);return `<div class="venue venue-detail"><div class="venue-top">${ico(i<=s.district?'job':'lock')}<strong>${esc(j.name)}</strong><span class="venue-state">${esc(r.status)}</span></div><div class="venue-meta">入职：${esc(r.summary)}</div><div class="venue-pay">底薪 ${money(j.base)} · 客卡抽成 ${cut(j.id)} · SSR ${j.rar[3]}%</div></div>`;}).join('')}</section>`;}).join('')}</div>`);}
function endScreen(){let s=state,e=ENDS.find(x=>x.id===s.ending)||ENDS.find(x=>x.id==='ordinary'),tier=endingRarity(e),tone=new Set(['missing','insolvent','burnout','debt','health_pep_pos']).has(e.id)?'quiet':new Set(['gray_spy','xz_war_god']).has(e.id)?'secret':'normal';app.innerHTML=head(s)+`<section class="endingpage" data-ending-tier="${tier}" data-ending-tone="${tone}"><div class="ending-tier-head"><div class="eyebrow">ENDING · ${s.day}/${DAYS} DAYS</div>${endingRarityBadge(e,true)}</div><div class="unlockicon">${nsChromeIcon('trophy',28)}</div><h1 class="endtitle">${esc(e.name)}</h1><p class="story">${esc(e.desc)}</p><div class="resultmoney"><span>最终存款</span><b>${money(s.cash)}</b></div>${statsHTML(s)}<div class="detailrows"><div><span>本局结识人物</span><b>${knownNpcs(s).length} 人</b></div><div><span>最后地盘</span><b>${esc(DIST[s.district])}</b></div><div><span>最终身份</span><b>${esc(job(s).name)}</b></div><div><span>累计到账</span><b>${money(s.earned)}</b></div><div><span>SSR / 结局图鉴</span><b>${s.ssr} / ${archive().length}</b></div>${((s.actionCounts?.stream||0)+(s.actionCounts?.indie_content||0))?`<div><span>累计直播</span><b>${(s.actionCounts?.stream||0)+(s.actionCounts?.indie_content||0)} 次</b></div>`:''}</div>${achievementHTML(s)}<button class="primary" data-act="share">生成结局分享图</button><div class="row"><button class="secondary" data-act="new">再来一世</button><button class="secondary" data-act="collection">图鉴</button></div><button type="button" class="secondary support-entry" data-act="support">${nsChromeIcon('heartSolid',14)} 支持作者更新 · 爱发电</button>${shortcutButtonHTML('end')}${logs(s)}<details><summary>本局人物经历</summary>${relationshipHTML(s)}</details></section>`+footer();}
// A single event delegation path for both the dashboard and the modal sheets.
document.addEventListener('click',ev=>{let b=ev.target.closest('button[data-act]');if(!b||b.disabled)return;let a=b.dataset.act;if(a==='new'){if(state&&state.phase!=='end'||!state&&validSave(read(KEY))){openModal('重新开始？','<p>本局进度会被覆盖，图鉴保留。</p><button class="primary" data-act="confirmnew">确认重开</button>');}else begin();return;}if(a==='confirmnew'){begin();return;}if(a==='resume'){let s=read(KEY);if(validSave(s)){s.online??=0;state=s;resetDayUI();closeModal();render();window.scrollTo(0,0);}return;}if(a==='stats-on-start'||a==='stats-off-start'){window.NightStats?.setConsent(a==='stats-on-start');begin();return;}if(a==='stats-config'||a==='stats-enable'||a==='stats-disable'){if(a!=='stats-config')window.NightStats?.setConsent(a==='stats-enable');const t=window.NightStats;openModal('匿名游戏统计',`<p>${esc(t?.settingsText()||'匿名统计：未配置')}</p><p>${esc(t?.privacyText||'')}</p>${t?.configured?`<button class="secondary" data-act="${t.consent()?'stats-disable':'stats-enable'}">${t.consent()?'关闭统计':'允许新局匿名统计'}</button>`:''}`);return;}if(a==='menu'){openModal('设置',`<button class="secondary" data-act="migrate-modal">存档与图鉴迁移（旧网址找回）</button><button class="secondary" data-act="stats-config">${esc(window.NightStats?.settingsText()||'匿名统计')}</button><button class="secondary" data-act="relationships">人物关系</button><button class="secondary" data-act="collection">结局／成就／客卡图鉴</button><button class="secondary" data-act="help">玩法规则</button><button class="secondary" data-act="support">支持作者更新（爱发电）</button><button class="secondary" data-act="home">返回标题页（自动存档）</button><button class="secondary" data-act="new">重新开始</button><p class="mini" style="text-align:center;margin-top:8px;opacity:.55">🎬 导演拍摄测试版 v15.15 · 175 剧情 / 26 结局 / 32 客卡</p>`);return;}if(a==='onboard-dismiss'){finishOnboard();if(state&&state.phase==='day')renderDashboard(state);return;}if(a==='migrate-modal'){openMigrateModal();return;}if(a==='migrate-pull-old'){pullFromOldDomain();return;}if(a==='migrate-push-new'){pushToNewDomain();return;}if(a==='migrate-open-new'){location.href=NS_NEW_URL;return;}if(a==='migrate-copy:codex'){copyTransferCode(false);return;}if(a==='migrate-copy:full'){copyTransferCode(true);return;}if(a==='migrate-import-code'){importTransferCodeFromInput();return;}if(a==='migrate-use-run'){if(nsPendingMigratedRun&&validSave(nsPendingMigratedRun)){nsPendingMigratedRun.online??=0;write(KEY,nsPendingMigratedRun);state=nsPendingMigratedRun;nsPendingMigratedRun=null;resetDayUI();closeModal();render();window.scrollTo(0,0);}return;}if(a==='home'){save();state=null;closeModal();home();window.scrollTo(0,0);return;}if(a==='close'){closeModal();return;}if(a==='collection'){collection();return;}if(a.startsWith('album-tab:')){albumTab=a.slice(10);albumFilter='all';albumOpen=null;refreshCollection();return;}if(a.startsWith('album-filter:')){albumFilter=a.slice(13);albumOpen=null;refreshCollection();return;}if(a.startsWith('album-open:')){const k=a.slice(11);albumOpen=albumOpen===k?null:k;refreshCollection();return;}if(a==='install-shortcut'){triggerInstallShortcut();return;}if(a==='copy-url'){copyGameUrl();return;}if(a==='dir-auth'){submitDirectorPass();return;}if(a==='help'){help();return;}if(a==='support'){supportModal();return;}if(a==='support-copy-xhs'){const st=document.getElementById('xhs-copy-status');const done=()=>{if(st)st.textContent='已复制小红书号 374944547 —— 打开小红书搜「好饿」关注即可！';};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(XHS_ID).then(done).catch(done);}else done();return;}if(a==='support-copy'){const st=document.getElementById('support-copy-status');const done=ok=>{if(st)st.textContent=ok?'已复制链接：'+AFDIAN_URL:'复制失败，请手动访问：'+AFDIAN_URL;};if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(AFDIAN_URL).then(()=>done(true)).catch(()=>done(false));}else{done(false);}return;}if(a==='share'){share();return;}if(a.startsWith('share-')){EndingPoster.act(a);return;}if(!state)return;if(a==='encounter-next'){if(needsEncounter(state)){state.encounterReadDay=state.day;render();window.scrollTo(0,0);}return;}if(needsEncounter(state)&&(/^(hunt:|client:|next$)/.test(a)))return;if(a==='dashboard'){closeModal();if(state.phase==='day'){resetDayUI();render();}window.scrollTo(0,0);return;}if(a==='territory'){territory();return;}if(a==='relationships'){relationships();return;}if(a.startsWith('relationship-action:')&&state.phase==='day'){let id=a.slice('relationship-action:'.length);if(actions(state).some(x=>x.id===id&&x.ok)){closeModal();dayView='choose';activeGroup='social';selectedAction=id;renderDashboard(state);}return;}if(a==='relationship-actions'&&state.phase==='day'){closeModal();dayView='choose';activeGroup='social';selectedAction=null;renderDashboard(state);return;}if(a==='finance'){openModal('收支账本',financeHTML(state));return;}if(a.startsWith('finance-do:')){if(financeAct(state,a.slice(11))){render();openModal('收支账本',financeHTML(state));}return;}if(a==='next'&&state.forcedEnd==='insolvent'&&financeOptions(state).some(x=>x.kind==='borrow')){openModal('不借款，结束本局？','<p>余额已经低于生活保障线。你仍有可用借款机会。</p><button class="primary" data-act="finance">查看借款</button><button class="secondary" data-act="finance-end">不借款，查看结局</button>');return;}if(a==='finance-end'){if(state.phase==='result'&&state.forcedEnd==='insolvent'){nextDay(state);closeModal();render();window.scrollTo(0,0);}return;}if(a==='ledger'){openModal('账单',`<button class="secondary" data-act="finance">查看存款与欠款</button><div class="resultmoney"><span>当前余额</span><b>${money(state.cash)}</b></div>${state.history.length?logs(state).replace('<details>','<details open>'):'<p class="mini">还没有夜班流水。</p>'}`);return;}if(a.startsWith('stat-detail:')){showGrowthDetail(state,a.slice(12));return;}if(a==='status'){openModal('工作与状态',detailsHTML(state)+'<button class="secondary" data-act="relationships">查看人物关系</button>');return;}if(a==='open-actions'&&state.phase==='day'){dayView='choose';selectedAction=null;renderDashboard(state,true);return;}if(a==='back-actions'&&state.phase==='day'){resetDayUI();renderDashboard(state);return;}if(a.startsWith('group:')&&state.phase==='day'){activeGroup=a.slice(6);selectedAction=null;dayView='choose';renderDashboard(state,!nsOnboardRealScrollDone);return;}if(a.startsWith('select-action:')&&state.phase==='day'){let id=a.slice(14);let item=actions(state).find(x=>x.id===id&&x.ok);if(item){let y=app.querySelector('.actionlist')?.scrollTop||0;selectedAction=id;renderDashboard(state);app.querySelector('.actionlist').scrollTop=y;}return;}if(a==='confirm-action'&&state.phase==='day'){if(!selectedAction)return;if(selectedAction==='gray_date'&&quietGrayRisk(state)){quietGrayConfirm(state);return;}a='day:'+selectedAction;}if(a==='enter-dayextra'&&state.phase==='dayextra'&&state.awaitDayExtra){delete state.awaitDayExtra;render();window.scrollTo(0,0);return;}if(a==='enter-night'&&state.phase==='night'&&state.awaitNight){delete state.awaitNight;resetDayUI();render();window.scrollTo(0,0);return;}if(a==='promote-confirm'){showPromotion();return;}let before=state.district;let changed=a==='skip-free'?skipFree(state):a.startsWith('day:')?dayAct(state,a.slice(4)):a.startsWith('night:')?nightAct(state,Number(a.slice(6))):a.startsWith('hunt:')?huntAct(state,Number(a.slice(5))):a.startsWith('client:')?clientAct(state,Number(a.slice(7))):a==='next'?nextDay(state):false;if(changed){if(a.startsWith('day:'))finishOnboard();if(a.startsWith('day:')&&state.phase==='night')state.awaitNight=true;if(a==='skip-free'&&state.phase==='night')delete state.awaitNight;if(a==='next')delete state.awaitNight;resetDayUI();closeModal();render();window.scrollTo(0,0);if(state.district>before&&state.phase!=='end')promotionSuccess(state);}});
window.__game={fresh,actions,dayAct,skipFree,dayStage,dayCapacity,dayRemaining,nightAct,huntAct,huntOptions,clientAct,clientOptions,serviceQuote,nextDay,EV,JOBS,DIST,ENDS,clients,odds,risks,livingCost,canMove,pickEvent,finish,encodeTransferCode,decodeTransferCode,applyTransferPayload};


/* NS_DIRECTOR_START */
const NS_DIR_PASS='HAOE2026';
const NS_DIR_AUTH_KEY='ns_director_auth_v1';
let dirTab='quick', dirClientFilter='all', dirEventQuery='', dirHidden=false;

function isDirectorAuthed(){
 try{
  const qs=new URLSearchParams(location.search);
  if(qs.get('gate')==='1')return false;
  if(localStorage.getItem(NS_DIR_AUTH_KEY)==='1')return true;
  if(location.hostname==='localhost'||location.hostname==='127.0.0.1'||location.protocol==='file:')return true;
 }catch{}
 return false;
}
function renderDirectorGate(err=''){
 syncTheme(null);
 app.className='start';
 app.innerHTML=head()+`<section class="welcome key-gate-wrap"><div class="eyebrow">NIGHT SHIFT · 内部拍摄测试版</div><h1>导演素材拍摄台。<br>请输入暗号进入。</h1><p class="key-gate-desc">本页面仅供内部录屏、截图与剧情跳转测试使用。支持随机跳进度、任意抽客卡、跳 175 剧情、看 26 结局，以及一键隐藏按钮干净录屏。</p><div class="key-gate-card"><label class="key-gate-label" for="dir-pass-input">内部暗号</label><input id="dir-pass-input" class="key-gate-input" type="text" autocomplete="off" spellcheck="false" placeholder="请输入内部拍摄暗号"><button type="button" class="primary" data-act="dir-auth">进入导演拍摄台 ${arrow()}</button><p id="dir-pass-msg" class="mini key-gate-msg${err?' err':''}" role="status">${esc(err)}</p></div><a class="secondary support-link" href="https://demo.goldfishwork.com/">前往对外 12 天免费试玩版 →</a></section>`+footer();
}
function submitDirectorPass(forced){
 const inp=document.getElementById('dir-pass-input');
 const msg=document.getElementById('dir-pass-msg');
 const raw=String(forced!=null?forced:(inp?.value||'')).trim().toUpperCase();
 if(raw===NS_DIR_PASS){
  try{localStorage.setItem(NS_DIR_AUTH_KEY,'1');}catch{}
  try{const u=new URL(location.href);if(u.searchParams.has('pass')||u.searchParams.has('gate')){u.searchParams.delete('pass');u.searchParams.delete('gate');history.replaceState(null,'',u.pathname+u.search+u.hash);}}catch{}
  mountDirectorFab();
  home();
  return;
 }
 if(msg){msg.className='mini key-gate-msg err';msg.textContent='暗号不对，请核对后再试';}
}

const DIR_SCENES=[
 {label:'🍾 香槟之夜（牛郎店）',sub:'万o广场 · 香槟塔高光剧情',event:'host_champagne_call',d:2,day:22,cash:38800,job:'biz',charm:28,power:16,fame:32,tech:18,online:22},
 {label:'⚔️ 淡村战神反杀现场',sub:'含红色脉冲「战神反杀」+ 斩击特效',event:'xz_trap',d:2,day:20,cash:12600,job:'club',charm:20,power:34,fame:24,tech:12,online:10},
 {label:'🎤 关姐唱《红》· 赛前夜',sub:'天下人间 · KTV 高能名场面',event:'karaoke_3a',d:1,day:16,cash:5600,job:'ktv',charm:22,power:14,fame:20,tech:10,online:8},
 {label:'💍 阿杰形婚 · 喜宴',sub:'阿杰彩蛋线 · 彩虹经济名场面',event:'story_mxlq49po',d:2,day:23,cash:18800,job:'club',charm:24,power:16,fame:26,tech:14,online:12},
 {label:'🎬 淡村阿诺拉 · 九块钱婚宴',sub:'阿诺拉彩蛋线高光',event:'anora_2b',d:2,day:19,cash:9400,job:'club',charm:22,power:15,fame:22,tech:10,online:10},
 {label:'📱 直播间榜一大哥',sub:'要不我养你？经典二选一',event:'fan_offer',d:1,day:14,cash:4800,job:'ktv',charm:20,power:12,fame:18,tech:18,online:36},
 {label:'🕵️ 灰灰男 · 要不要拿个大结果',sub:'SSR 特务J 前置名场面',event:'gray_proposal',d:2,day:21,cash:16200,job:'biz',charm:26,power:22,fame:28,tech:16,online:14},
 {label:'🩸 72小时阻断 · 报告出来了',sub:'暗红危机氛围 · 心跳拉满',event:'health_pep_result',d:1,day:13,cash:1120,job:'solo',charm:14,power:10,fame:12,tech:8,online:4,crisis:true}
];

function ensureDirState(){
 if(!state||state.v!==8)state=fresh();
 return state;
}
function dirPrepState(cfg={}){
 const s=ensureDirState();
 if(cfg.d!=null)s.district=clamp(Number(cfg.d),0,2);
 if(cfg.day!=null)s.day=clamp(Number(cfg.day),1,DAYS);
 if(cfg.cash!=null)s.cash=Number(cfg.cash);
 if(cfg.job&&JOBS[cfg.job])s.job=cfg.job;
 else if(cfg.d!=null){s.job=cfg.d===0?'solo':cfg.d===1?'ktv':'biz';}
 if(cfg.charm!=null)s.charm=cfg.charm;
 if(cfg.power!=null)s.power=cfg.power;
 if(cfg.fame!=null)s.fame=cfg.fame;
 if(cfg.tech!=null)s.tech=cfg.tech;
 if(cfg.online!=null)s.online=cfg.online;
 if(cfg.crisis){s.energy=16;s.mind=22;s.health={...(s.health||{}),pep:'symptomatic'};}
 else{s.energy=cfg.energy??82;s.mind=cfg.mind??86;if(s.health?.pep==='symptomatic')s.health.pep='none';}
 if(s.job==='biz'){s.flags.ring_black=true;s.flags.ring_orange=true;}
 s.earned=Math.max(s.earned||0,Math.max(0,s.cash)+2400);
 s.dayActions=[];s.dayResult=null;s.forcedEnd=null;s.ending=null;
 delete s.awaitNight;delete s.awaitDayExtra;
 return s;
}
function dirToast(text){
 let el=document.getElementById('dir-toast');
 if(!el){el=document.createElement('div');el.id='dir-toast';document.body.appendChild(el);}
 el.textContent=text;
 el.classList.add('show');
 clearTimeout(el._t);
 el._t=setTimeout(()=>el.classList.remove('show'),2400);
}
function dirJumpDashboard(cfg={}){
 const s=dirPrepState(cfg);
 s.phase='day';s.event=null;s.pending=null;s.result=null;
 resetDayUI();closeModal();render();window.scrollTo(0,0);
}
function dirJumpActionPicker(){
 const s=ensureDirState();
 s.phase='day';s.event=null;s.dayActions=[];delete s.awaitNight;
 dayView='choose';activeGroup='life';selectedAction=null;
 closeModal();render();window.scrollTo(0,0);
}
function dirJumpEvent(eventId,cfg={}){
 if(!EV[eventId]){dirToast('未找到剧情：'+eventId);return;}
 const s=dirPrepState(cfg);
 s.phase='night';s.event=eventId;s.pending=null;s.result=null;
 delete s.awaitNight;delete s.awaitDayExtra;
 closeModal();render();window.scrollTo(0,0);
}
function dirJumpClient(cardId){
 const c=CL[cardId];if(!c)return;
 const d=c.r==='SSR'?2:c.r==='SR'?1:0;
 const s=dirPrepState({d,day:d===2?21:d===1?11:4,cash:d===2?26800:d===1?4680:680,job:d===2?'biz':d===1?'ktv':'solo',charm:d===2?28:d===1?16:8,power:16,fame:d===2?28:14,tech:12});
 const x=nightIncome(s,{},s.job,cardId);
 s.pending={eventId:'ordinary',title:'夜班日常',choice:'正常营业',text:'今晚来了一位特别的客人。',delta:{},income:x,hadArrears:s.arrears,o:{},startJob:s.job};
 s.encounterReadDay=s.day;
 s.phase='client';
 if(!s.clients.includes(cardId))s.clients.push(cardId);
 closeModal();render();window.scrollTo(0,0);
}
function dirJumpHunt(){
 const s=dirPrepState({d:1,day:8,cash:2380,job:'solo',charm:14,power:14,fame:14,tech:8});
 s.pending={eventId:'opening_hunt',title:'夜班日常',choice:'正常营业',text:'',delta:{},income:null,hadArrears:0,o:{},startJob:'solo',hunt:createHunt(s)};
 s.encounterReadDay=s.day;
 s.phase='hunt';
 closeModal();render();window.scrollTo(0,0);
}
function dirJumpResult(){
 const s=dirPrepState({d:2,day:22,cash:31200,job:'biz',charm:28,power:22,fame:30,tech:18});
 const cardId=CL.c15?'c15':clients[0].id;
 const x=nightIncome(s,{},s.job,cardId);
 s.pending={eventId:'ordinary',title:'夜班日常',choice:'正常营业',text:'',delta:{},income:x,hadArrears:0,o:{},startJob:s.job};
 s.encounterReadDay=s.day;
 s.history=[...(s.history||[]),{day:s.day-1,district:2,job:'biz',action:'精修妆造',event:'夜班日常',income:1200,cash:28000,card:'c8'}];
 s.phase='client';
 settleClient(s,0);
 closeModal();render();window.scrollTo(0,0);
}
function dirJumpEnding(endId){
 const e=ENDS.find(x=>x.id===endId);if(!e)return;
 const tier=endingRarity(e);
 const s=dirPrepState({d:tier==='SSR'||tier==='SR'?2:1,day:30,cash:tier==='SSR'?168000:tier==='SR'?42800:3600,charm:28,power:26,fame:30,tech:22,online:48,crisis:new Set(['insolvent','burnout','missing','health_pep_pos']).has(endId)});
 if(new Set(['insolvent','debt']).has(endId))s.cash=-880;
 s.ssr=Math.max(s.ssr||0,3);
 s.earned=Math.max(s.earned||0,Math.max(s.cash,12000)+18000);
 s.knownPeople=(DATA.npcs||[]).slice(0,8).map(n=>n.id);
 s.achievements=ACHIEVEMENTS.slice(0,3).map(a=>a.id);
 if(endId==='xz_war_god'&&!s.achievements.includes('xz_counter_hero'))s.achievements.unshift('xz_counter_hero');
 s.forcedEnd=endId;s.ending=endId;s.phase='end';
 closeModal();render();window.scrollTo(0,0);
}
function dirUnlockAllCodex(){
 write(KEY+'_ends',ENDS.map(e=>e.id));
 write(KEY+'_achievements',ACHIEVEMENTS.map(a=>a.id));
 write(KEY+'_cards',clients.map(c=>c.id));
 dirToast('已点亮全部 26 结局 + 20 成就 + 32 客卡！');
}
function dirRandomDash(){
 const presets=[
  {d:0,day:3,cash:420,job:'solo',charm:6,power:6,fame:4,tech:2},
  {d:1,day:9,cash:3280,job:'ktv',charm:16,power:12,fame:16,tech:10},
  {d:2,day:18,cash:24680,job:'club',charm:26,power:18,fame:26,tech:16},
  {d:2,day:25,cash:68888,job:'biz',charm:34,power:28,fame:34,tech:24},
  {d:1,day:12,cash:-260,job:'solo',charm:12,power:10,fame:12,tech:6,crisis:true}
 ];
 const pick=presets[Math.floor(Math.random()*presets.length)];
 dirJumpDashboard(pick);
}
function dirRandomEvent(){
 const pool=DATA.events.filter(e=>e.enabled!==false&&EV[e.id]&&(EV[e.id].choices||[]).length>0&&e.id!=='ordinary');
 const ev=pool[Math.floor(Math.random()*pool.length)];
 const d=Math.floor(Math.random()*3);
 dirJumpEvent(ev.id,{d,day:d*9+3,cash:d===2?19800:d===1?3600:520,charm:18,power:18,fame:18,tech:14,online:20});
}
function dirRandomClient(){
 const hi=clients.filter(c=>c.r==='SSR'||c.r==='SR');
 const c=hi[Math.floor(Math.random()*hi.length)]||clients[0];
 dirJumpClient(c.id);
}
function dirRandomEnding(){
 const e=ENDS[Math.floor(Math.random()*ENDS.length)];
 dirJumpEnding(e.id);
}

function setDirectorHidden(hide){
 dirHidden=!!hide;
 const fab=document.getElementById('dir-fab');
 if(fab)fab.style.display=dirHidden?'none':'flex';
 if(dirHidden){closeModal();dirToast('已隐藏导演台，可干净录屏！连点顶部地盘/标题栏 3 下可重新呼出');}
}

function renderDirectorPanel(){
 const s=state;
 const tabs=[['quick','🎲 速跳'],['world','🗺️ 数值'],['clients','🃏 客卡'],['events','📖 剧情'],['endings','🏆 结局']];
 let body='';
 if(dirTab==='quick'){
  body=`<div class="dir-grid-2">
   <button type="button" class="dir-btn hi" data-dir="rand-dash"><b>🎲 随机主界面</b><small>4 套霓虹/暗红主题</small></button>
   <button type="button" class="dir-btn hi" data-dir="rand-event"><b>🎲 随机跳剧情</b><small>175 剧情随机进场</small></button>
   <button type="button" class="dir-btn hi" data-dir="rand-client"><b>🎲 随机抽大客卡</b><small>SSR/SR 像素立绘</small></button>
   <button type="button" class="dir-btn hi" data-dir="rand-ending"><b>🎲 随机看结局</b><small>含 SSR/SR 动效</small></button>
  </div>
  <div class="dir-sec">爆款名场面直通车</div>
  <div class="dir-list">${DIR_SCENES.map((sc,i)=>`<button type="button" class="dir-row" data-dir="scene:${i}"><strong>${esc(sc.label)}</strong><small>${esc(sc.sub)}</small></button>`).join('')}</div>
  <div class="dir-sec">特色界面直达</div>
  <div class="dir-grid-2">
   <button type="button" class="dir-btn" data-dir="jump-hunt"><b>👀 街口三选一</b><small>看线索猜客卡</small></button>
   <button type="button" class="dir-btn" data-dir="jump-result"><b>🧾 夜班工资单</b><small>SSR 高额到账结算</small></button>
   <button type="button" class="dir-btn" data-dir="jump-picker"><b>☀️ 白班选行动</b><small>行动分类与预览</small></button>
   <button type="button" class="dir-btn" data-dir="open-codex"><b>📚 全点亮图鉴</b><small>26结局/20成就/32客卡</small></button>
  </div>`;
 }else if(dirTab==='world'){
  const curD=s?.district??0, curDay=s?.day??1, curCash=s?.cash??130;
  body=`<div class="dir-sec">一键切换地盘 / 氛围主题</div>
  <div class="dir-grid-2">
   <button type="button" class="dir-btn${curD===0?' on':''}" data-dir="theme:0"><b>01 淡村路尾</b><small>蓝紫电线杆</small></button>
   <button type="button" class="dir-btn${curD===1?' on':''}" data-dir="theme:1"><b>02 天下人间</b><small>桃粉霓虹酒杯</small></button>
   <button type="button" class="dir-btn${curD===2?' on':''}" data-dir="theme:2"><b>03 万o广场</b><small>冰蓝紫赛博</small></button>
   <button type="button" class="dir-btn danger" data-dir="theme:crisis"><b>🩸 危机暗红</b><small>低血/负债警报氛围</small></button>
  </div>
  <div class="dir-sec">快捷天数（当前 Day ${curDay}）</div>
  <div class="dir-pills">${[1,3,9,12,18,24,30].map(d=>`<button type="button" class="dir-pill${curDay===d?' on':''}" data-dir="set-day:${d}">Day ${d}</button>`).join('')}</div>
  <div class="dir-sec">快捷存款（当前 ¥${curCash}）</div>
  <div class="dir-pills">${[[-320,'-¥320 负债'],[520,'¥520'],[3880,'¥3,880'],[18888,'¥18,888'],[99999,'¥99,999']].map(([v,l])=>`<button type="button" class="dir-pill" data-dir="set-cash:${v}">${l}</button>`).join('')}</div>
  <div class="dir-sec">属性头衔预设（切换 4 枚炫彩头衔 Icon）</div>
  <div class="dir-pills">
   <button type="button" class="dir-pill" data-dir="stats:low">🌱 Lv.1 萌新</button>
   <button type="button" class="dir-pill" data-dir="stats:mid">✨ Lv.2–3 进阶</button>
   <button type="button" class="dir-pill" data-dir="stats:max">👑 Lv.4 满级全亮</button>
  </div>
  <div class="dir-sec">当前职业切换</div>
  <div class="dir-pills">${DATA.jobs.map(j=>`<button type="button" class="dir-pill${s?.job===j.id?' on':''}" data-dir="set-job:${esc(j.id)}">${esc(j.name)}</button>`).join('')}</div>
  <button type="button" class="primary" style="margin-top:12px" data-dir="close-go-dash">回到主界面查看效果 →</button>`;
 }else if(dirTab==='clients'){
  const list=clients.filter(c=>dirClientFilter==='all'||c.r===dirClientFilter).sort((a,b)=>(rarityRank[a.r]??9)-(rarityRank[b.r]??9));
  body=`<div class="dir-pills" style="margin-bottom:10px">${['all','SSR','SR','R','N'].map(r=>`<button type="button" class="dir-pill${dirClientFilter===r?' on':''}" data-dir="cfilter:${r}">${r==='all'?'全部 ('+clients.length+')':r}</button>`).join('')}</div>
  <div class="dir-list">${list.map(c=>`<button type="button" class="dir-row" data-dir="client:${esc(c.id)}"><strong><span class="dir-tag r-${esc(c.r)}">${esc(c.r)}</span> ${esc(c.name)}</strong><small>${esc((c.desc||'').slice(0,44))}</small></button>`).join('')}</div>`;
 }else if(dirTab==='events'){
  const q=dirEventQuery.trim().toLowerCase();
  const list=DATA.events.filter(e=>e.enabled!==false&&EV[e.id]&&(!q||(e.title||'').toLowerCase().includes(q)||(e.id||'').toLowerCase().includes(q)||(e.body||'').toLowerCase().includes(q)));
  body=`<div class="dir-search-row"><input id="dir-ev-search" class="key-gate-input" style="font-size:13px;padding:9px 11px;text-transform:none;letter-spacing:0" placeholder="搜剧情：香槟 / 阿杰 / 战神 / 直播 / 关姐…" value="${esc(dirEventQuery)}"><button type="button" class="dir-pill on" data-dir="rand-event">随机</button></div>
  <p class="mini" style="margin:6px 0 8px">匹配 ${list.length} / ${DATA.events.length} 条剧情 · 点击直接进场（隐藏选项已全开）</p>
  <div class="dir-list">${list.slice(0,60).map(e=>`<button type="button" class="dir-row" data-dir="event:${esc(e.id)}"><strong>${esc(e.title||e.id)}</strong><small>${esc(e.id)} · ${esc((e.body||'').replace(/\s+/g,' ').slice(0,36))}</small></button>`).join('')}</div>`;
 }else if(dirTab==='endings'){
  const list=[...ENDS].sort((a,b)=>(rarityRank[endingRarity(a)]??9)-(rarityRank[endingRarity(b)]??9));
  body=`<div class="dir-grid-2" style="margin-bottom:10px">
   <button type="button" class="dir-btn hi" data-dir="open-codex"><b>✨ 一键点亮全图鉴</b><small>直接打开炫酷图鉴页</small></button>
   <button type="button" class="dir-btn" data-dir="toggle-free"><b>🔓 强制解锁选项：${window.__nsDirFree?'开':'关'}</b><small>录制隐藏路线必开</small></button>
  </div>
  <div class="dir-list">${list.map(e=>{const r=endingRarity(e);return `<button type="button" class="dir-row" data-dir="ending:${esc(e.id)}"><strong><span class="dir-tag r-${r}">${r}</span> ${esc(e.name)}</strong><small>${esc((e.desc||'').slice(0,40))}</small></button>`;}).join('')}</div>
  <button type="button" class="secondary" style="margin-top:12px" data-dir="reset-dir">🧹 清空本机测试存档 &amp; 图鉴</button>`;
 }

 openModal('🎬 导演拍摄台',`<div class="dir-panel">
  <button type="button" class="dir-hide-btn" data-dir="hide-fab">🎥 隐藏导演台按钮，进入纯享干净录屏</button>
  <div class="dir-tabs">${tabs.map(([k,l])=>`<button type="button" class="dir-tab${dirTab===k?' on':''}" data-dir="tab:${k}">${l}</button>`).join('')}</div>
  <div class="dir-body">${body}</div>
 </div>`);
 const inp=document.getElementById('dir-ev-search');
 if(inp){inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);}
}

function mountDirectorFab(){
 if(document.getElementById('dir-fab'))return;
 const btn=document.createElement('button');
 btn.id='dir-fab';btn.type='button';btn.className='dir-fab';
 btn.innerHTML='🎬 导演台';
 btn.addEventListener('click',()=>{renderDirectorPanel();});
 document.body.appendChild(btn);
}

// Triple-tap top bar (or press Shift+D) to bring back hidden Director Fab
let dirTapTimes=[];
document.addEventListener('click',ev=>{
 if(dirHidden&&ev.target.closest('.topbar,.shift-top,.brand,.loc-btn')){
  const now=Date.now();
  dirTapTimes=dirTapTimes.filter(t=>now-t<900);
  dirTapTimes.push(now);
  if(dirTapTimes.length>=3){dirTapTimes=[];setDirectorHidden(false);dirToast('导演台已重新呼出');}
 }
 const db=ev.target.closest('button[data-dir]');
 if(!db)return;
 const cmd=db.dataset.dir;
 if(cmd==='hide-fab'){setDirectorHidden(true);return;}
 if(cmd.startsWith('tab:')){dirTab=cmd.slice(4);renderDirectorPanel();return;}
 if(cmd==='rand-dash'){dirRandomDash();return;}
 if(cmd==='rand-event'){dirRandomEvent();return;}
 if(cmd==='rand-client'){dirRandomClient();return;}
 if(cmd==='rand-ending'){dirRandomEnding();return;}
 if(cmd==='jump-hunt'){dirJumpHunt();return;}
 if(cmd==='jump-result'){dirJumpResult();return;}
 if(cmd==='jump-picker'){dirJumpActionPicker();return;}
 if(cmd==='open-codex'){dirUnlockAllCodex();closeModal();collection();return;}
 if(cmd==='toggle-free'){window.__nsDirFree=!window.__nsDirFree;renderDirectorPanel();return;}
 if(cmd==='reset-dir'){try{['', '_ends', '_cards', '_achievements'].forEach(suf=>localStorage.removeItem(KEY+suf));}catch{}state=null;closeModal();home();dirToast('已清空测试存档');return;}
 if(cmd.startsWith('scene:')){const sc=DIR_SCENES[Number(cmd.slice(6))];if(sc)dirJumpEvent(sc.event,sc);return;}
 if(cmd.startsWith('theme:')){const t=cmd.slice(6);if(t==='crisis'){dirJumpDashboard({d:state?.district??1,day:state?.day??12,cash:-280,crisis:true});}else{const d=Number(t);dirJumpDashboard({d,day:d===0?3:d===1?9:18,cash:d===0?420:d===1?3680:28888,charm:d===0?6:d===1?16:28,power:d===0?6:d===1?14:24,fame:d===0?4:d===1?16:28,tech:d===0?2:d===1?10:20});}return;}
 if(cmd.startsWith('set-day:')){const s=ensureDirState();s.day=Number(cmd.slice(8));save();renderDirectorPanel();return;}
 if(cmd.startsWith('set-cash:')){const s=ensureDirState();s.cash=Number(cmd.slice(9));save();renderDirectorPanel();return;}
 if(cmd.startsWith('stats:')){const lv=cmd.slice(6),s=ensureDirState();const v=lv==='max'?34:lv==='mid'?16:4;s.charm=v;s.power=v;s.fame=v;s.tech=v;s.online=lv==='max'?50:lv==='mid'?18:0;save();renderDirectorPanel();dirToast('已切换属性预设');return;}
 if(cmd.startsWith('set-job:')){const jid=cmd.slice(8),s=ensureDirState();if(JOBS[jid]){s.job=jid;s.district=JOBS[jid].tier;if(jid==='biz')s.flags.ring_black=true;save();renderDirectorPanel();}return;}
 if(cmd==='close-go-dash'){dirJumpDashboard({});return;}
 if(cmd.startsWith('cfilter:')){dirClientFilter=cmd.slice(8);renderDirectorPanel();return;}
 if(cmd.startsWith('client:')){dirJumpClient(cmd.slice(7));return;}
 if(cmd.startsWith('event:')){dirJumpEvent(cmd.slice(6),{d:state?.district??1,day:state?.day??12});return;}
 if(cmd.startsWith('ending:')){dirJumpEnding(cmd.slice(7));return;}
});
document.addEventListener('input',ev=>{
 if(ev.target?.id==='dir-ev-search'){dirEventQuery=ev.target.value;renderDirectorPanel();}
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Enter'&&ev.target?.id==='dir-pass-input'){ev.preventDefault();submitDirectorPass();}
 if(ev.shiftKey&&ev.key.toLowerCase()==='d'&&isDirectorAuthed()){ev.preventDefault();setDirectorHidden(false);renderDirectorPanel();}
});

function bootDirectorMode(){
 const qs=new URLSearchParams(location.search);
 const pass=(qs.get('pass')||'').trim().toUpperCase();
 if(pass===NS_DIR_PASS){
  try{localStorage.setItem(NS_DIR_AUTH_KEY,'1');}catch{}
  try{const u=new URL(location.href);u.searchParams.delete('pass');u.searchParams.delete('gate');history.replaceState(null,'',u.pathname+u.search+u.hash);}catch{}
 }
 if(!isDirectorAuthed()){
  window.__nsEarlyAct=null;
  renderDirectorGate();
  return;
 }
 mountDirectorFab();
 home();
}
/* NS_DIRECTOR_END */

bootDirectorMode();

