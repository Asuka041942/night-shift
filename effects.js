/* NIGHT SHIFT V10.16 Motion 3 — presentation only. No game RNG, state mutations, or network assets. */
(() => {
  'use strict';
  const PREF_KEY = KEY+'_av', old = read(PREF_KEY)||{};
  const prefs = {sound:old.sound!==false,motion:old.motion!==false,volume:Number.isFinite(old.volume)?Math.max(0,Math.min(1,old.volume)):.38};
  const media = window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  // Advanced presentation needs WAAPI + CSS animation; otherwise keep the normal UI, skip overlays.
  const advanced = !!(window.Element&&Element.prototype.animate&&window.CSS&&CSS.supports&&CSS.supports('animation','ns-ms-in 1s linear'));
  if(!advanced)document.documentElement.classList.add('motion-lite');
  const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const soft = 'cubic-bezier(0.32, 0.72, 0, 1)';
  const $ = (s,root=document)=>root.querySelector(s);
  const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
  const reduced=()=>!prefs.motion||media.matches;
  const activeAnimations=new Set(), audioNodes=new Set();
  let audio=null, master=null, audioEpoch=0, rolling=[], frame=0, toast=null, toastTimer=0, prior=null, revealStage=null, revealTimer=0, revealFocus=null, deferredNotices=null;
  const debug={cues:[],animations:0,reveals:0,settlements:0,upgrades:0,promotions:0,firstAchievements:0,endings:0,payRecords:0};
  const safeLog=(name)=>{debug.cues.push(name);if(debug.cues.length>50)debug.cues.shift()};
  function savePrefs(){write(PREF_KEY,prefs);document.documentElement.classList.toggle('motion-off',!prefs.motion);}
  savePrefs();
  // Original, short Web Audio synth sounds. No samples, external downloads, or music.
  // One context per page, initialized only by a user gesture. Every voice has a finite envelope.
  const sounds={
    tap:[[0,460,.045,.15,'sine']],
    select:[[0,620,.055,.13,'sine']],
    confirm:[[0,440,.075,.16,'sine'],[.045,587,.085,.14,'sine']],
    gain:[[0,660,.075,.18,'sine'],[.075,880,.13,.15,'sine']],
    loss:[[0,330,.12,.17,'triangle',255]],
    upgrade:[[0,523,.12,.17,'sine'],[.09,659,.12,.16,'sine'],[.18,784,.26,.19,'sine']],
    cardN:[[0,440,.09,.15,'triangle']],
    cardR:[[0,523,.08,.15,'triangle'],[.07,659,.12,.13,'sine']],
    cardSR:[[0,220,.12,.13,'triangle',440],[.10,659,.18,.17,'sine'],[.19,880,.25,.18,'sine'],[.26,1319,.22,.08,'sine']],
    cardSSR:[[0,110,.44,.14,'triangle',440],[.10,220,.32,.07,'sine',880],[.46,88,.24,.24,'triangle',42],[.46,523.25,.52,.14,'triangle'],[.46,659.25,.50,.12,'sine'],[.46,783.99,.56,.13,'sine'],[.49,1046.5,.36,.13,'sine'],[.64,1318.5,.28,.12,'sine'],[.79,1568,.33,.10,'sine'],[.92,2093,.28,.08,'sine']],
    money:[[0,660,.07,.12,'triangle'],[.10,784,.12,.15,'sine'],[.21,988,.12,.14,'sine'],[.34,1319,.24,.13,'sine']],
    moneyRecord:[[0,523,.12,.14,'triangle'],[.10,659,.12,.13,'sine'],[.20,784,.12,.13,'sine'],[.34,1047,.34,.15,'triangle'],[.48,1568,.20,.10,'sine']],
    message:[[0,740,.12,.16,'sine'],[.115,554,.15,.13,'sine']],
    danger:[[0,145,.19,.17,'triangle',103],[.15,110,.19,.13,'sine',82]],
    comedy:[[0,587,.065,.15,'triangle'],[.07,392,.11,.14,'sine',330]],
    emotion:[[0,440,.17,.15,'sine'],[.11,523,.22,.12,'sine']],
    twist:[[0,294,.13,.15,'sine'],[.12,440,.21,.14,'triangle']],
    promotion:[[0,130,.32,.15,'triangle',260],[.22,392,.20,.15,'triangle'],[.43,523,.44,.14,'triangle'],[.43,659,.43,.13,'sine'],[.43,784,.55,.13,'sine'],[.61,1047,.42,.12,'sine'],[.80,1319,.35,.09,'sine']],
    achievement:[[0,659,.10,.16,'sine'],[.08,784,.14,.16,'sine'],[.17,988,.26,.15,'sine']],
    achievementFirst:[[0,440,.12,.12,'triangle'],[.12,659,.18,.15,'sine'],[.23,880,.24,.15,'sine'],[.34,1175,.30,.12,'triangle'],[.40,1760,.22,.06,'sine']],
    ending:[[0,392,.27,.15,'sine'],[.14,523,.28,.15,'sine'],[.30,659,.37,.13,'sine'],[.48,784,.37,.13,'sine']],
    endingRare:[[0,196,.45,.10,'triangle',294],[.32,392,.52,.13,'sine'],[.32,523,.6,.13,'sine'],[.32,659,.6,.12,'sine'],[.65,784,.45,.15,'triangle'],[.83,1047,.5,.12,'sine'],[1.04,1319,.45,.09,'sine']],
    endingSecret:[[0,110,.33,.12,'triangle'],[.22,660,.08,.08,'sine'],[.37,880,.08,.08,'sine'],[.61,80,.28,.20,'triangle',48],[.61,392,.67,.13,'triangle'],[.61,523,.67,.11,'sine'],[.61,659,.7,.10,'sine'],[.92,1047,.45,.12,'sine'],[1.25,1568,.46,.08,'sine']],
    champagne:[[0,392,.11,.15,'triangle'],[.20,523,.11,.15,'triangle'],[.40,659,.11,.15,'triangle'],[.65,523,.60,.14,'sine'],[.65,659,.60,.13,'sine'],[.65,784,.62,.13,'sine'],[.70,1047,.45,.12,'triangle'],[.97,1568,.38,.08,'sine']],
    champagneSmash:[[0,165,.14,.17,'triangle',80],[.20,980,.10,.13,'sawtooth',430],[.26,1470,.18,.09,'triangle',550],[.34,210,.26,.17,'triangle',70]],
    battleHit:[[0,240,.08,.18,'sawtooth',95],[.05,86,.16,.24,'triangle',42],[.12,440,.15,.11,'sawtooth',290]],
    battleKO:[[0,180,.09,.16,'sawtooth',620],[.09,78,.26,.26,'triangle',34],[.10,1240,.11,.14,'sawtooth',440],[.19,1760,.16,.10,'triangle',880],[.36,392,.36,.15,'triangle'],[.36,523,.40,.14,'sine'],[.50,659,.42,.15,'triangle'],[.64,784,.50,.16,'sine'],[.80,1047,.52,.15,'triangle'],[.98,1568,.40,.10,'sine']],
    endingQuiet:[[0,330,.42,.10,'sine'],[.23,262,.56,.09,'sine']]
  };
  function unlock(){
    if(!prefs.sound)return;
    try{if(!audio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio=new AC();master=audio.createGain();master.gain.value=prefs.volume;master.connect(audio.destination);}if(audio.state==='suspended'||audio.state==='interrupted')audio.resume().catch(()=>{});}catch{}
  }
  function stopAudio(){
    audioEpoch++;for(const v of audioNodes){try{v.stop()}catch{}}audioNodes.clear();
  }
  function cue(name){
    if(!prefs.sound||prefs.volume<=0||!audio||document.hidden||!sounds[name])return;
    stopAudio();const epoch=audioEpoch;
    const play=()=>{
      if(epoch!==audioEpoch||!prefs.sound||document.hidden||audio.state!=='running')return;
      safeLog(name);const start=audio.currentTime+.008;
      for(const [delay,f,dur,vol,shape,end] of sounds[name]){
        try{const osc=audio.createOscillator(),g=audio.createGain(),at=start+delay;osc.type=shape;osc.frequency.setValueAtTime(f,at);if(end)osc.frequency.exponentialRampToValueAtTime(end,at+dur);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+Math.min(.012,dur/3));g.gain.exponentialRampToValueAtTime(.0001,at+dur);osc.connect(g);g.connect(master);audioNodes.add(osc);osc.onended=()=>{audioNodes.delete(osc);osc.disconnect();g.disconnect()};osc.start(at);osc.stop(at+dur+.015);}catch{}
      }
    };
    if(audio.state==='running')play();else audio.resume().then(play).catch(()=>{});
  }
  function closeReveal(restore=true){
    clearTimeout(revealTimer);revealTimer=0;
    if(!revealStage)return;
    const stage=revealStage;revealStage=null;stage.remove();
    const focus=revealFocus;revealFocus=null;
    if(restore&&focus?.isConnected)try{focus.focus({preventScroll:true})}catch{}
    const pending=deferredNotices;deferredNotices=null;if(restore&&pending)notify(pending);
  }
  function stopMotion(){
    deferredNotices=null;closeReveal(false);
    for(const a of activeAnimations){try{a.cancel()}catch{}}activeAnimations.clear();
    if(frame)cancelAnimationFrame(frame);frame=0;
    for(const r of rolling)if(r.el.isConnected)r.el.textContent=r.final;rolling=[];
    clearTimeout(toastTimer);if(toast)toast.remove();toast=null;
  }
  function anim(el,keys,ms=220,delay=0,curve=ease){
    if(!el||!prefs.motion||!el.animate||document.hidden)return;
    if(media.matches){keys=[{opacity:.82},{opacity:1}];ms=Math.min(ms,120);delay=0;}
    try{const a=el.animate(keys,{duration:ms,delay,easing:curve,fill:delay?'backwards':'none'});activeAnimations.add(a);debug.animations++;a.onfinish=a.oncancel=()=>activeAnimations.delete(a);return a;}catch{}
  }
  const appear=(el,ms=220,delay=0)=>anim(el,[{opacity:.35,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],ms,delay);
  function number(el,from,to,fmt,ms=360){
    if(!el||reduced()||!Number.isFinite(from)||!Number.isFinite(to)||from===to)return;
    const final=el.textContent;el.setAttribute('aria-label',final);rolling.push({el,from,to,fmt,ms,final,start:performance.now()});
    el.textContent=fmt(from);
    if(frame)return;
    const update=(now)=>{rolling=rolling.filter(r=>{if(!r.el.isConnected)return false;let p=Math.min(1,(now-r.start)/r.ms);r.el.textContent=p===1?r.final:r.fmt(Math.round(r.from+(r.to-r.from)*(1-Math.pow(1-p,3))));return p<1;});frame=rolling.length?requestAnimationFrame(update):0;};
    frame=requestAnimationFrame(update);
  }
  // Independent badge designs. Unknown author-added achievements use the trophy fallback.
  const badges={xz_escape:'shield',tech:'scan',queen:'crown',ssr:'spark',rich:'coins',sister:'people',pay:'receipt',model_friend:'mirror',xz_counter_hero:'shield',loan_free:'broken',host_tower_smash_achievement:'broken'};
  const badgePaths={shield:'<path d="M12 2 21 6v6c0 5-9 10-9 10S3 17 3 12V6z"/><path d="m7.5 12 3 3 6-6"/>',scan:'<path d="M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5M2 12h20"/><path d="m12 6 2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>',crown:'<path d="m3 6 5 5 4-7 4 7 5-5-2 12H5zM6 21h12"/>',spark:'<path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7z"/><path d="M20 2v4m-2-2h4"/>',coins:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 4 16 4 16 0V6M4 12v5c0 4 16 4 16 0v-5"/>',people:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="2.5"/><path d="M2 21v-4a6 6 0 0 1 12 0v4m1-7a5 5 0 0 1 7 4v3"/>',receipt:'<path d="M5 2h14v20l-3-2-4 2-4-2-3 2zM8 7h8M8 11h4m0 5 2 2 4-4"/>',mirror:'<ellipse cx="12" cy="9" rx="7" ry="8"/><path d="M12 17v5m-3 0h6M8 6l3-2"/>',broken:'<path d="M4 3h7l-2 6 4 2-4 4 2 6H4zM14 3h6v18h-6l2-6-4-2 4-4z"/>',trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v3a5 5 0 0 0 4 5m10-8h4v3a5 5 0 0 1-4 5M12 15v5m-5 1h10"/>'};
  function badge(id){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${badgePaths[badges[id]]||badgePaths.trophy}</svg>`;}
  function notify(items){
    if(!items.length)return;
    if(revealStage){deferredNotices=items;return;}
    if(toast)toast.remove();clearTimeout(toastTimer);
    const first=items.some(x=>x.first);toast=document.createElement('div');toast.className='ns-feedback'+(first?' ns-award-first':'');toast.setAttribute('role','status');
    const sorted=[...items].sort((a,b)=>Number(!!b.first)-Number(!!a.first));
    toast.innerHTML=sorted.slice(0,4).map(x=>`<div class="ns-feedback-row${x.first?' ns-award-row':''}"><span class="ns-feedback-symbol${x.id?' ns-medal':''}">${x.id?badge(x.id):(x.icon||'✦')}</span><div><small>${esc(x.label)}</small><strong>${esc(x.title)}</strong>${x.first?'<em>已收录至成就图鉴</em>':''}</div></div>`).join('')+(sorted.length>4?`<small class="ns-more-awards">另有 ${sorted.length-4} 项更新，详见图鉴或状态</small>`:'');
    document.body.appendChild(toast);
    if(!reduced()&&first){anim(toast,[{opacity:0,transform:'translateY(-25px) scale(.88)'},{opacity:1,transform:'translateY(2px) scale(1.035)',offset:.58},{opacity:1,transform:'translateY(0) scale(1)'}],480);$$('.ns-medal',toast).forEach((el,i)=>anim(el,[{opacity:0,transform:'rotate(-28deg) scale(.45)'},{opacity:1,transform:'rotate(6deg) scale(1.12)',offset:.65},{opacity:1,transform:'rotate(0) scale(1)'}],520,i*70));}
    else if(!reduced())anim(toast,[{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'translateY(0)'}],240);
    toastTimer=setTimeout(()=>{toast?.remove();toast=null},first?3200:2100);
  }
  // One full-screen stage at a time; no state changes. Reuse the skip/focus lifecycle.
  function milestoneStage(kind,title,markup,ms,accent){
    if(!advanced||reduced()||document.hidden)return false;
    closeReveal(false);
    const layer=document.createElement('div');layer.className='ns-milestone ns-ms-'+kind;layer.style.setProperty('--ms-duration',ms+'ms');if(accent){layer.style.setProperty('--ms-accent',accent);const m=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(accent);if(m)layer.style.setProperty('--ms-accent-rgb',[1,2,3].map(i=>parseInt(m[i],16)).join(','));}
    layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',title);
    layer.innerHTML=`<div class="ns-ms-aura" aria-hidden="true"></div><div class="ns-ms-rings" aria-hidden="true"></div><div class="ns-ms-inner">${markup}</div><button type="button" class="ns-jackpot-skip ns-ms-skip">点击跳过 <span>»</span></button>`;
    revealFocus=document.activeElement?.isConnected&&document.activeElement!==document.body?document.activeElement:(!modal.hidden?$('button:not(:disabled)',modal):$('button:not(:disabled)',app));
    revealStage=layer;document.body.appendChild(layer);
    const skip=()=>{if(revealStage===layer){closeReveal();stopAudio();}};
    layer.addEventListener('click',skip);layer.addEventListener('keydown',e=>{if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();skip()}else if(e.key==='Tab'){e.preventDefault();$('.ns-ms-skip',layer).focus({preventScroll:true});}});
    $('.ns-ms-skip',layer).focus({preventScroll:true});revealTimer=setTimeout(()=>{if(revealStage===layer)closeReveal();},ms);return true;
  }
  /* NS_CHAMPAGNE_V1: two fictional story outcomes; never mutate game state. */
  function champagneReveal(smash){
    const cups=[];for(let row=0;row<5;row++){for(let col=0;col<=row;col++){
      const x=120+(col-row/2)*37,y=19+row*31,dx=(col-row/2)*48+(col%2?20:-20),dy=70+row*13;
      cups.push(`<g transform="translate(${x} ${y})"><g class="ns-champ-cup" style="--cx:${dx}px;--cy:${dy}px;--cr:${(col-row/2)*45+26}deg"><path class="ns-champ-glass" d="M-16 0H16Q13 13 0 14Q-13 13-16 0Z M0 14V27 M-9 27H9"/><path class="ns-champ-liquid" d="M-12 5H12Q8 11 0 12Q-8 11-12 5Z"/></g></g>`);
    }}
    const tower=`<svg class="ns-champ-tower" viewBox="0 0 240 182" aria-hidden="true">${cups.join('')}</svg>`;
    const confetti=smash?'':`<div class="ns-champ-confetti" aria-hidden="true">${Array.from({length:22},(_,i)=>{const angle=i*Math.PI*2/22,dist=110+i%5*25;return `<i style="--cx:${Math.round(Math.cos(angle)*dist)}px;--cy:${Math.round(Math.sin(angle)*dist+46)}px;--cr:${i*77}deg"></i>`}).join('')}</div>`;
    const heading=smash?'公主今天不营业':'CHAMPAGNE!';
    return milestoneStage(smash?'smash':'champagne',smash?'香槟仪式中断':'香槟 Call',`${confetti}<div class="ns-ms-kicker">NIGHT SHIFT / CHAMPAGNE NIGHT</div>${tower}<div class="ns-champ-count">${smash?'咔——！':'3 · 2 · 1'}</div><div class="ns-champ-call">${heading}</div><div class="ns-champ-copy">${smash?'我的塔，我做主。':'今夜，你是全场的公主。'}</div>`,smash?1750:2600,smash?'#e8629c':'#f5c451');
  }
  function promotionReveal(tier,from){
    debug.promotions++;
    const jobs=Object.values(JOBS).filter(j=>j.tier===tier).map(j=>j.name);
    const route=DIST.map((d,i)=>`<div class="${i===tier?'now':i<tier?'done':'locked'}"><i></i><b>${esc(d)}</b></div>`).join('');
    const skyline=`<svg class="ns-ms-skyline" viewBox="0 0 360 104" aria-hidden="true"><path d="M0 98V69h21V45h18v18h14V33h22v36h22V18h29v24h18V9h21v13h20V0h25v31h19v15h18V22h29v34h21V39h18v25h21v34Z" fill="currentColor" opacity=".16"/><path d="M0 100h360M0 98V80h26V52h19v27h16V66h24V32h30v36h26V46h22V16h26v29h16V31h35v38h20V52h27v21h27V91h46" fill="none" stroke="currentColor" stroke-width="1.3"/><g stroke="currentColor" stroke-width="2" opacity=".48"><path d="M94 42v3m9-3v3m-9 7v3m9-3v3m67-29v5m10-5v5m-10 9v5m10-5v5m45-3v5m10-5v5m-10 8v5m10-5v5m39-3v4m10-4v4"/></g></svg>`;
    return milestoneStage('promotion','探索成功：'+DIST[tier],`${skyline}<div class="ns-ms-kicker">NIGHT SHIFT / DISTRICT ${String(tier+1).padStart(2,'0')}</div><div class="ns-ms-pill">${badge('queen')} 探索成功</div><div class="ns-ms-heading">${esc(DIST[tier])}</div><div class="ns-ms-sub">新地盘已解锁</div><div class="ns-ms-route" style="--old-progress:${Math.max(0,from)*50}%;--new-progress:${tier*50}%"><div class="ns-ms-track"><i></i></div>${route}</div><div class="ns-ms-unlocks"><span>新场所 · 新人物 · 新剧情</span><small>${esc(tier===1?'上午 / 下午行动解锁':jobs.length?'新门店邀约待解锁':'全新街区，今晚开始')}</small></div>`,2050,tier===2?'#8c7aff':'#d95cff');
  }
  function battleStrikeFlash(){
    if(!advanced||reduced()||document.hidden)return false;
    anim(app,[{transform:'translate(0,0)'},{transform:'translate(-7px,3px)',offset:.18},{transform:'translate(7px,-4px)',offset:.36},{transform:'translate(-4px,2px)',offset:.56},{transform:'translate(3px,-1px)',offset:.76},{transform:'translate(0,0)'}],340,0,'ease-out');
    const fx=document.createElement('div');fx.className='ns-battle-flash';fx.setAttribute('aria-hidden','true');
    fx.innerHTML='<svg viewBox="0 0 320 220" preserveAspectRatio="none"><path class="ns-slash-line" d="M-20 185 L340 25"/><path class="ns-slash-core" d="M-20 185 L340 25"/></svg><span class="ns-hit-tag">第一击 · 击倒小支！</span>';
    document.body.appendChild(fx);
    setTimeout(()=>fx.remove(),760);
    return true;
  }
  function battleReveal(){
    const sparks=`<div class="ns-battle-sparks" aria-hidden="true">${Array.from({length:22},(_,i)=>{const angle=i*Math.PI*2/22,dist=105+i%5*28;return `<i style="--cx:${Math.round(Math.cos(angle)*dist)}px;--cy:${Math.round(Math.sin(angle)*dist)}px;--cr:${i*63}deg;--d:${(i%5)*28}ms"></i>`}).join('')}</div>`;
    const slash=`<svg class="ns-battle-svg" viewBox="0 0 260 160" aria-hidden="true"><defs><linearGradient id="ns-ko-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4cc"/><stop offset="48%" stop-color="#f5c451"/><stop offset="100%" stop-color="#ff3b6b"/></linearGradient></defs><path class="ns-ko-slash ns-ko-s1" d="M18 134 L242 22" stroke="url(#ns-ko-g)" stroke-width="9" stroke-linecap="round" fill="none"/><path class="ns-ko-slash ns-ko-s2" d="M36 28 L224 138" stroke="#ff3b6b" stroke-width="5" stroke-linecap="round" fill="none"/><polygon class="ns-ko-burst" points="130,18 144,62 192,48 156,82 202,110 148,104 130,148 112,104 58,110 104,82 68,48 116,62" fill="url(#ns-ko-g)"/></svg>`;
    return milestoneStage('battle','战神反杀 K.O.',`${sparks}<div class="ns-ms-kicker">NIGHT SHIFT / COUNTER-STRIKE</div>${slash}<div class="ns-battle-sub">一击必杀 · HIGH HEEL K.O.</div><div class="ns-battle-ko">K.O.!</div><div class="ns-battle-quote">「你们，找错对手了。」</div>`,2300,'#ff4d6d');
  }
  const quietEndings=new Set(['missing','insolvent','burnout','debt','health_pep_pos']);
  function endingReveal(e,day,amount){
    if(!e)return;debug.endings++;
    const tier=endingRarity(e),quiet=quietEndings.has(e.id),isSpy=e.id==='gray_spy',isWarGod=e.id==='xz_war_god',secret=isSpy||isWarGod;
    const mode=quiet?'quiet':isWarGod?'wargod':isSpy?'secret':tier==='SSR'?'grand':tier==='SR'?'rare':'ending';
    const lead=isWarGod?'隐藏战神线 / 传说诞生':isSpy?'机密档案 / 身份揭晓':quiet?'这一段夜班人生结束了':'人生结局已达成';
    const duration=secret||tier==='SSR'&&!quiet?2550:quiet?1900:tier==='SR'?2200:1750;
    const dossier=isWarGod?'<div class="ns-ms-dossier ns-ms-wargod-bar"><span>HIDDEN SSR</span><span>LEGEND UNLOCKED</span><i></i></div>':isSpy?'<div class="ns-ms-dossier"><span>FILE NO. J</span><span>CONFIDENTIAL</span><i></i></div>':'';
    const stamp=isWarGod?'<div class="ns-ms-stamp">WAR GOD<br>UNDEFEATED</div>':isSpy?'<div class="ns-ms-stamp">IDENTITY<br>REVEALED</div>':'';
    milestoneStage(mode,'人生结局：'+e.name,`<div class="ns-ms-kicker">NIGHT SHIFT / DAY ${String(day).padStart(2,'0')}</div>${dossier}<div class="ns-ms-sub">${lead}</div><div class="ns-ms-tier">${esc(tier)}</div><div class="ns-ms-heading ns-ms-ending-name">${esc(e.name)}</div>${stamp}<div class="ns-ms-final"><span>最终存款</span><b>${esc(money(amount))}</b></div>`,duration,quiet?'#e0526c':isWarGod?'#ff4d6d':isSpy?'#4ade9e':endingRarityColors[tier]);
    return quiet?'endingQuiet':secret||tier==='SSR'?'endingSecret':tier==='SR'?'endingRare':'ending';
  }
  function payMotion(root,amount,record){
    if(!root)return;const val=$('.ns-pay-amount',root);number(val,0,amount,signedMoney,record?690:480);
    if(reduced())return;appear(root,220);
    if(amount>0){anim(val,[{transform:'scale(.92)',opacity:.5},{transform:'scale(1.075)',opacity:1,offset:.65},{transform:'scale(1)',opacity:1}],record?780:540);const strip=$('.ns-pay-stamp',root);anim(strip,[{opacity:0,transform:'scale(1.3) rotate(-9deg)'},{opacity:1,transform:'scale(1) rotate(-4deg)'}],260,400);if(record){debug.payRecords++;anim(root,[{boxShadow:'0 0 0 0 #f5c45100'},{boxShadow:'0 0 18px 2px #f5c45155',offset:.35},{boxShadow:'0 0 0 0 #f5c45100'}],850,100);}}
  }
  function view(){
    if(!state)return 'home';
    if($('.endingpage',app))return 'ending';if($('.encounterpage',app))return 'encounter';if($('.huntpage',app))return 'hunt';if($('.clientpage',app))return 'client';if($('.v9-result',app))return 'result';
    if($('.shift-event',app))return state.phase==='dayextra'?'message':'event';
    return $('.actionworkspace',app)?'choose':$('.daylanding.completed',app)?'dayresult':'dashboard';
  }
  function snap(){
    const s=state,v=view();if(!s)return {v,root:app.firstElementChild,dialog:modal.firstElementChild};
    return {v,root:app.firstElementChild,dialog:modal.firstElementChild,day:s.day,phase:s.phase,event:s.event,district:s.district,cash:s.cash,energy:s.energy,mind:s.mind,online:s.online,crisis:s.energy<20||s.mind<30||s.cash<0,card:s.pending?.income?.card||s.result?.income?.card,ending:s.ending,achievements:[...(s.achievements||[])],archiveAchievements:achievementArchive(),titles:Object.fromEntries(['charm','power','fame','tech'].map(k=>[k,growthState(s,k).index])),statVals:Object.fromEntries(['charm','power','fame','tech'].map(k=>[k,Number(s[k])||0])),statPcts:Object.fromEntries(['charm','power','fame','tech'].map(k=>{const t=growthState(s,k),v=Number(s[k])||0;return [k,t.next?Math.max(0,Math.min(100,Math.round((v-t.current[0])/Math.max(1,t.next[0]-t.current[0])*100))):100];})),actionCount:s.dayActions?.length||0,lastAction:s.dayActions?.at(-1)?.id,seen:s.seen?.length||0};
  }
  // Authors may override the visual tone of an event; the setting never affects engine results.
  const dangerEvents=new Set(['street_bag','street_harass','hairpull','xz_trap','xz_trap_round2','event_mx7kn3g2','fan_daughter','anon_leak','anon_stalker','burnout','broke','raid','scan','live_face_crash']);
  const comedyEvents=new Set(['techface','opening_hunt','opening_li','lottery','lottery2','host','host2','k歌','ting_fairy']);
  function toneFor(id){const e=DATA.events.find(x=>x.id===id),t=e?.presentation;if(t&&t!=='auto')return t;return dangerEvents.has(id)?'danger':comedyEvents.has(id)?'comedy':e?.dayMessage?'emotion':'normal';}
  function actionTone(id){let a=DATA.customActions.find(x=>x.id===id)||DATA.actions.find(x=>x.id===id&&x.district===state?.district);return a?.presentation||'auto';}
  function eventMotion(tone,where){
    if(tone==='quiet')return;
    if(tone==='danger')anim(where,[{opacity:.85,transform:'translateX(-2px)'},{opacity:1,transform:'translateX(2px)'},{opacity:1,transform:'translateX(0)'}],170);
    else appear(where,tone==='twist'?300:220);
  }
  // Premium reveal: only after the actual result is known. No extra RNG or state writes.
  function premiumReveal(el){
    if(!advanced||reduced()||document.hidden||!el.animate)return false;
    closeReveal(false);
    const title=$('.customer-copy h2',el)?.textContent||'稀有客卡';
    const layer=document.createElement('div');layer.className='ns-jackpot';
    layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label','SSR 客卡揭晓：'+title);
    layer.innerHTML=`<div class="ns-jackpot-veil"></div><div class="ns-jackpot-aura"></div><div class="ns-jackpot-rays"></div><div class="ns-jackpot-ring ns-jackpot-ring-a"></div><div class="ns-jackpot-ring ns-jackpot-ring-b"></div><div class="ns-jackpot-embers" aria-hidden="true"></div><div class="ns-jackpot-stage"><div class="ns-jackpot-kicker">NIGHT SHIFT <i></i> RARE ENCOUNTER</div><div class="ns-jackpot-back" aria-hidden="true"><span>✦</span></div><div class="ns-jackpot-copy"><div class="ns-jackpot-overline">超稀有来客</div><div class="ns-jackpot-rank">SSR</div><div class="ns-jackpot-name">${esc(title)}</div><div class="ns-jackpot-rule"></div></div></div><div class="ns-jackpot-flare"></div><button type="button" class="ns-jackpot-skip" aria-label="跳过SSR演出">点击跳过 <span>»</span></button>`;
    const embers=$('.ns-jackpot-embers',layer);
    // Fixed geometry, no game RNG, no perpetual animation.
    for(let i=0;i<24;i++){
      const dot=document.createElement('i'),angle=i*2.39996323,r=105+(i%6)*26;
      dot.style.setProperty('--dx',Math.round(Math.cos(angle)*r)+'px');dot.style.setProperty('--dy',Math.round(Math.sin(angle)*r)+'px');dot.style.setProperty('--d',((i%5)*24)+'ms');dot.style.setProperty('--sz',(i%4===0?9:4+i%4)+'px');if(i%4===0)dot.className='spark';embers.appendChild(dot);
    }
    revealFocus=document.activeElement?.isConnected&&document.activeElement!==document.body?document.activeElement:$('.clientpage button:not(:disabled)',app)||$('.ns-demo-list button',modal);
    revealStage=layer;document.body.appendChild(layer);
    const skip=()=>{if(revealStage!==layer)return;closeReveal();stopAudio();};
    layer.addEventListener('click',skip);layer.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Enter'||e.key===' '){e.preventDefault();skip()}else if(e.key==='Tab'){e.preventDefault();$('.ns-jackpot-skip',layer).focus({preventScroll:true});}});
    $('.ns-jackpot-skip',layer).focus({preventScroll:true});
    revealTimer=setTimeout(()=>{if(revealStage===layer)closeReveal();},1660);
    return true;
  }
  function cardReveal(rarity,el=$('.customer-card',app)){
    if(!el)return;
    debug.reveals++;
    if(rarity==='SSR'&&premiumReveal(el))return;
    if(rarity==='SR'){
      anim(el,[{opacity:.42,transform:'perspective(900px) rotateY(-58deg) scale(.91)'},{opacity:1,transform:'perspective(900px) rotateY(0deg) scale(1.025)',offset:.63},{opacity:1,transform:'scale(1)'}],650,0,'cubic-bezier(.20,.76,.27,1)');
      if(!reduced()){
        const halo=document.createElement('span');halo.className='ns-card-bloom';halo.setAttribute('aria-hidden','true');el.appendChild(halo);
        const burst=anim(halo,[{opacity:0,transform:'scale(.35)'},{opacity:.85,offset:.27},{opacity:0,transform:'scale(1.9)'}],420,170);if(burst)burst.finished.then(()=>halo.remove(),()=>halo.remove());else halo.remove();
      }
    }else anim(el,[{opacity:.60,transform:'perspective(900px) rotateY(-18deg) scale(.97)'},{opacity:1,transform:'perspective(900px) rotateY(0) scale(1)'}],200);
    if(rarity==='SSR'||rarity==='SR'){
      let sheen=document.createElement('span');sheen.className='ns-card-sheen';sheen.setAttribute('aria-hidden','true');el.appendChild(sheen);
      if(!reduced()){let a=anim(sheen,[{opacity:0,transform:'translateX(-110%) skewX(-18deg)'},{opacity:.85,offset:.25},{opacity:0,transform:'translateX(420%) skewX(-18deg)'}],460,140);if(a)a.finished.then(()=>sheen.remove(),()=>sheen.remove());else sheen.remove();}else sheen.remove();
      appear($('.rarity-label',el),250,120);
    }
  }
  function values(before,after){
    if(before.cash!==after.cash){for(const el of $$('.balance strong',app))number(el,before.cash,after.cash,money,340);let v=$('.shift-vitals > div:first-child b',app);number(v,before.cash,after.cash,money,340);}
    ['energy','mind'].forEach((k,i)=>{
      if(before[k]===after[k])return;
      const el=$$('.vital',app)[i];if(el){number($('.vitalhead b',el),before[k],after[k],String,250);let fill=$('.meter > i',el);if(after[k]>0&&before[k]>=0)anim(fill,[{transform:`scaleX(${before[k]/after[k]})`},{transform:'scaleX(1)'}],260);}
      const val=$$('.shift-vitals > div b',app)[i+1];number(val,before[k],after[k],String,250);
    });
    ['charm','power','fame','tech'].forEach(k=>{
      if(!before.statVals||!after.statVals||before.statVals[k]===after.statVals[k])return;
      const bar=$(`.growth-status[data-stat="${k}"] .growth-bar > i`,app);
      const bp=before.statPcts?.[k]||0, ap=after.statPcts?.[k]||0;
      if(bar&&ap>0){const ratio=after.titles?.[k]>before.titles?.[k]?0.08:Math.max(0.05,Math.min(1.6,bp/ap));anim(bar,[{transform:`scaleX(${ratio})`,opacity:.65},{transform:'scaleX(1)',opacity:1}],320);}
    });
  }
  function settingsHTML(){return `<section class="ns-av-settings"><div class="ns-setting-row"><div><b>游戏音效</b><small>仅短促提示音，无背景音乐</small></div><button class="ns-toggle" data-act="av-sound" role="switch" aria-checked="${prefs.sound}">${prefs.sound?'开启':'关闭'}</button></div><div class="ns-setting-row"><div><b>动效演出</b><small>全屏揭晓、探索及结局可跳过，关闭后即时显示</small></div><button class="ns-toggle" data-act="av-motion" role="switch" aria-checked="${prefs.motion}">${prefs.motion?'开启':'关闭'}</button></div><label class="ns-volume">音量 <input aria-label="游戏音量" type="range" min="0" max="100" value="${Math.round(prefs.volume*100)}" data-av-volume><span>${Math.round(prefs.volume*100)}%</span></label><button class="secondary ns-demo-btn" data-act="av-demo">演出与音效试播 ›</button></section>`;}
  const demos=[['cardN','N 客卡'],['cardR','R 客卡'],['cardSR','SR 客卡'],['cardSSR','SSR 客卡 · 全屏演出'],['upgrade','头衔升级'],['money','到账结算'],['moneyRecord','到账新纪录'],['message','人物消息'],['danger','危险遭遇'],['promotion','探索新地盘'],['achievementFirst','首次成就'],['ending','普通结局'],['endingRare','SR 结局'],['endingSecret','SSR 特务结局'],['endingWarGod','SSR 淡村战神结局'],['endingQuiet','低落结局'],['battleKO','战神反杀 · K.O.演出'],['champagne','香槟 Call'],['champagneSmash','香槟塔碎裂']];
  function showDemo(){openModal('演出与音效试播',`<p class="mini">仅演示表现效果，不会改变游戏进度。</p><div class="ns-demo-list">${demos.map(([k,t])=>`<button class="secondary" data-act="av-test:${k}">${t} <span>▶</span></button>`).join('')}</div><div class="ns-demo-output" aria-live="polite">选择一个项目试播</div><button class="secondary" data-act="menu">返回设置</button>`);appear($('.modalbox',modal),220);}
  function demo(name){
    const pair=demos.find(x=>x[0]===name);if(!pair)return;let output=$('.ns-demo-output',modal);if(!output)return;cue(name==='endingWarGod'?'endingSecret':name);
    if(name.startsWith('card')){let r=name.slice(4);output.innerHTML=`<div class="ns-demo-card rarity-${r}"><span class="ns-demo-rank">${r}</span><b>客卡揭晓</b></div>`;cardReveal(r,output.firstElementChild);}
    else if(name==='money'||name==='moneyRecord'){const amount=name==='money'?328:1380,record=name==='moneyRecord';output.innerHTML=payFeedbackHTML(amount,record);payMotion(output.firstElementChild,amount,record);}
    else if(name==='promotion'){output.innerHTML='<small>演出预览 · 探索成功</small><strong>'+esc(DIST[2])+'</strong>';promotionReveal(2,1);}
    else if(name==='achievementFirst'){const item=ACHIEVEMENTS.find(e=>e.id==='loan_free')||ACHIEVEMENTS[0];if(item){output.innerHTML=`<small>演出预览 · 首次解锁</small><strong>${esc(item.name)}</strong>`;notify([{label:'首次解锁成就',title:item.name,id:item.id,first:true}]);}}
    else if(name.startsWith('ending')){const id={ending:'ordinary',endingRare:'married',endingSecret:'gray_spy',endingWarGod:'xz_war_god',endingQuiet:'burnout'}[name],base=ENDS.find(x=>x.id===id)||ENDS[0],e={...base,name:{ending:'普通人生 · 演出示例',endingRare:'稀有人生 · 演出示例',endingSecret:'隐藏人生 · 演出示例',endingWarGod:'淡村战神 · 演出示例',endingQuiet:'夜班落幕 · 演出示例'}[name]};if(e){output.innerHTML=`<small>演出预览 · ${esc(endingRarity(e))} 结局</small><strong>${esc(e.name)}</strong>`;endingReveal(e,DAYS,name==='endingQuiet'?0:12480);}}
    else if(name==='battleKO'){output.innerHTML='<small>演出预览</small><strong>战神反杀 · K.O.</strong>';battleReveal();}
    else if(name==='champagne'||name==='champagneSmash'){output.innerHTML=`<small>演出预览</small><strong>${esc(pair[1])}</strong>`;champagneReveal(name==='champagneSmash');}
    else if(name==='upgrade'){output.innerHTML='<small>名声 · 新头衔</small><strong>街区红人</strong>';appear(output,260);}
    else{output.innerHTML=`<small>演出预览</small><strong>${esc(pair[1])}</strong>`;eventMotion(name==='danger'?'danger':'normal',output);}
  }
  function handleSettings(a){
    if(a==='av-sound'){prefs.sound=!prefs.sound;savePrefs();if(prefs.sound){unlock();cue('confirm')}else stopAudio();$('.ns-av-settings',modal).outerHTML=settingsHTML();return;}
    if(a==='av-motion'){prefs.motion=!prefs.motion;savePrefs();stopMotion();$('.ns-av-settings',modal).outerHTML=settingsHTML();return;}
    if(a==='av-demo'){showDemo();return;}
    if(a.startsWith('av-test:'))demo(a.slice(8));
  }
  document.addEventListener('input',e=>{if(!e.target.matches('[data-av-volume]'))return;prefs.volume=Number(e.target.value)/100;if(master&&audio)master.gain.setTargetAtTime(prefs.volume,audio.currentTime,.02);e.target.nextElementSibling.textContent=e.target.value+'%';savePrefs();});
  document.addEventListener('change',e=>{if(e.target.matches('[data-av-volume]')){unlock();cue('tap')}});
  // Capture the pre-action snapshot; the original synchronous click handler then performs the only game mutation.
  document.addEventListener('click',e=>{
    let b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
    stopMotion();stopAudio();unlock();prior={action:b.dataset.act,before:snap()};
    if(b.dataset.act.startsWith('av-')){e.stopImmediatePropagation();handleSettings(b.dataset.act);prior=null;}
  },true);
  document.addEventListener('click',e=>{
    if(!prior)return;const {action:a,before:b}=prior;prior=null;const n=snap();
    if(a==='menu'&&!modal.hidden){const content=$('.modalcontent',modal);if(content&&!$('.ns-av-settings',content))content.insertAdjacentHTML('afterbegin',settingsHTML());}
    if(n.dialog&&n.dialog!==b.dialog&&!modal.hidden)anim($('.modalbox',modal),[{opacity:.55,transform:'translateY(10px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],230,0,soft);
    if(a==='resume'||a==='new'||a==='confirmnew'||a==='home'){cue('tap');return;}
    if(n.root===b.root&&n.dialog===b.dialog)return;
    if(!state||b.day===undefined){if(a==='menu')cue('tap');return;}
    const notices=[];let sound=null,changed=n.root!==b.root;
    if(changed){
      const vChanged=n.v!==b.v||(n.v==='event'||n.v==='message')&&n.event!==b.event||n.day!==b.day;
      const realMutation=n.achievements.some(x=>!b.achievements.includes(x))||n.phase!==b.phase||n.day!==b.day||n.seen!==b.seen||n.actionCount!==b.actionCount||n.cash!==b.cash||n.energy!==b.energy||n.mind!==b.mind||n.district!==b.district;
      if(realMutation){values(b,n);for(const k of Object.keys(n.titles||{}))if(n.titles[k]>b.titles[k]){const title=growthState(state,k).current[1];notices.push({label:growthStateName(k)+' · 新头衔',title,icon:'↑'});anim($(`.growth-status[data-stat="${k}"]`,app),[{opacity:.55,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],260);debug.upgrades++;sound='upgrade';}
        for(const id of n.achievements.filter(x=>!b.achievements.includes(x))){const item=ACHIEVEMENTS.find(x=>x.id===id),first=!b.archiveAchievements.includes(id);if(item){notices.push({label:first?'首次解锁成就':'本局成就达成',title:item.name,id,first});if(first)debug.firstAchievements++;}sound=first?'achievementFirst':'achievement';}
      }
      if(vChanged){
        if(n.v==='client'){const r=CL[n.card]?.r||'N';cardReveal(r);sound='card'+r;}
        else if(n.v==='result'){
          debug.settlements++;const total=$('.net-total strong',app),net=state.result?.dayNet;if(Number.isFinite(net))number(total,0,net,signedMoney,440);
          const record=payRecord(state);payMotion($('.ns-pay-feedback',app),state.result?.income?.net||0,record);
          $$('.daily-total .receiptline',app).slice(-5).forEach((el,i)=>appear(el,210,i*65));appear($('.net-total',app),300,120);
          $$('.achievement-item',app).slice(0,3).forEach((el,i)=>appear(el,240,120+i*40));sound=state.result?.income?.net>0?(record?'moneyRecord':'money'):state.result?.income?.net<0?'loss':'confirm';
        }else if(n.v==='ending'){
          appear($('.endingpage .eyebrow',app),250);anim($('.endingpage .unlockicon',app),[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],420);appear($('.endtitle',app),430,100);appear($('.endingpage .resultmoney',app),300,180);sound=endingReveal(ENDS.find(e=>e.id===state.ending),state.day,state.cash)||'ending';
        }else if(n.v==='message'||n.v==='event'){
          const tone=toneFor(n.event);eventMotion(tone,$('.shift-event h1',app));sound=tone==='quiet'?null:tone==='danger'?'danger':n.v==='message'?'message':tone==='normal'?'confirm':tone;
        }else if(n.v==='encounter'){const id=state.pending?.eventId||state.result?.eventId;const tone=toneFor(id);eventMotion(tone,$('.encounterpage h1',app));sound=tone==='quiet'?null:tone==='danger'?'danger':tone==='normal'?'confirm':tone;}
        else if(n.v==='hunt'){appear($('.huntpage h1',app),180);sound='confirm';}
        else if(n.v==='dayresult'){appear($('.day-receipt-item',app),200);sound=sound||'confirm';}
      }
      if(realMutation&&n.v!=='ending'&&n.v!=='client'){
        const loss=n.mind-b.mind<=-15||n.energy-b.energy<=-22||(!b.crisis&&n.crisis);
        if(n.district>b.district){appear($('.ip-label',app),300);appear($('.promotionhero',modal),330);promotionReveal(n.district,b.district);sound='promotion';}
        else if(loss&&n.v!=='result')sound='danger';
        else if(n.actionCount>b.actionCount){const tone=actionTone(n.lastAction);if(tone==='quiet')sound=null;else if(['comedy','danger','emotion','twist'].includes(tone)){sound=tone;eventMotion(tone,$('.day-receipt-item',app)||$('.daylanding h1',app));}else sound=sound||(n.cash>b.cash?'gain':'confirm');}
      }
      if(realMutation&&b.event==='host_champagne_call'&&/^night:/.test(a)){
        if(state.flags?.host_tower_smashed){champagneReveal(true);sound='champagneSmash';}
        else if(state.flags?.host_ending_chosen){champagneReveal(false);sound='champagne';}
      }
      if(realMutation&&b.event==='xz_trap'&&n.event==='xz_trap_round2'){
        battleStrikeFlash();sound='battleHit';
      }
      if(realMutation&&b.event==='xz_trap_round2'&&/^night:/.test(a)&&state.flags?.xz_war_god_win){
        battleReveal();sound='battleKO';
      }
      if(notices.length){notify(notices);if(n.v!=='client'&&n.v!=='ending'&&sound!=='danger'&&sound!=='promotion'&&sound!=='champagneSmash'&&sound!=='champagne'&&sound!=='battleHit'&&sound!=='battleKO'){if(notices.some(x=>x.first))sound='achievementFirst';else if(notices.some(x=>x.id))sound='achievement';else sound=sound||'upgrade';}}
    }
    if(!sound&&/^select-action:/.test(a))sound='select';
    if(!sound&&/^(menu|open-actions|back-actions|stat-detail:|group:)/.test(a))sound='tap';
    if(sound)cue(sound);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMotion();stopAudio();}});
  media.addEventListener?.('change',stopMotion);
  window.NightMotion={settingsHTML,debug,get prefs(){return {...prefs}},get audioState(){return audio?.state||'idle'},get activeVoices(){return audioNodes.size},get activeAnimations(){return activeAnimations.size},get rolling(){return rolling.length},stop:()=>{stopAudio();stopMotion()}};
})();
