/* NIGHT SHIFT V10.10 — presentation only. No game RNG, state mutations, or network assets. */
(() => {
  'use strict';
  const PREF_KEY = KEY+'_av', old = read(PREF_KEY)||{};
  const prefs = {sound:old.sound!==false,motion:old.motion!==false,volume:Number.isFinite(old.volume)?Math.max(0,Math.min(1,old.volume)):.38};
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const soft = 'cubic-bezier(0.32, 0.72, 0, 1)';
  const $ = (s,root=document)=>root.querySelector(s);
  const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
  const reduced=()=>!prefs.motion||media.matches;
  const activeAnimations=new Set(), audioNodes=new Set();
  let audio=null, master=null, audioEpoch=0, rolling=[], frame=0, toast=null, toastTimer=0, prior=null;
  const debug={cues:[],animations:0,reveals:0,settlements:0,upgrades:0};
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
    cardSR:[[0,523,.13,.16,'sine'],[.085,659,.16,.16,'sine'],[.17,880,.21,.18,'sine']],
    cardSSR:[[0,392,.20,.17,'sine'],[.09,523,.18,.16,'triangle'],[.18,659,.22,.16,'sine'],[.28,880,.29,.18,'sine'],[.37,1047,.35,.12,'sine']],
    money:[[0,784,.10,.18,'sine'],[.085,1047,.16,.15,'sine']],
    message:[[0,740,.12,.16,'sine'],[.115,554,.15,.13,'sine']],
    danger:[[0,145,.19,.17,'triangle',103],[.15,110,.19,.13,'sine',82]],
    comedy:[[0,587,.065,.15,'triangle'],[.07,392,.11,.14,'sine',330]],
    emotion:[[0,440,.17,.15,'sine'],[.11,523,.22,.12,'sine']],
    twist:[[0,294,.13,.15,'sine'],[.12,440,.21,.14,'triangle']],
    promotion:[[0,392,.13,.17,'sine'],[.09,587,.18,.17,'sine'],[.18,784,.28,.19,'sine']],
    achievement:[[0,659,.10,.16,'sine'],[.08,784,.14,.16,'sine'],[.17,988,.26,.15,'sine']],
    ending:[[0,392,.27,.15,'sine'],[.14,523,.28,.15,'sine'],[.30,659,.37,.13,'sine'],[.48,784,.37,.13,'sine']],
    endingQuiet:[[0,330,.25,.14,'sine'],[.19,262,.33,.13,'sine']]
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
  function stopMotion(){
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
  function notify(items){
    if(!items.length)return;
    if(toast)toast.remove();clearTimeout(toastTimer);
    toast=document.createElement('div');toast.className='ns-feedback';toast.setAttribute('role','status');
    toast.innerHTML=items.slice(0,4).map(x=>`<div class="ns-feedback-row"><span class="ns-feedback-symbol">${x.icon||'✦'}</span><div><small>${esc(x.label)}</small><strong>${esc(x.title)}</strong></div></div>`).join('');
    document.body.appendChild(toast);appear(toast,240);toastTimer=setTimeout(()=>{toast?.remove();toast=null},2100);
  }
  function view(){
    if(!state)return 'home';
    if($('.endingpage',app))return 'ending';if($('.encounterpage',app))return 'encounter';if($('.huntpage',app))return 'hunt';if($('.clientpage',app))return 'client';if($('.v9-result',app))return 'result';
    if($('.shift-event',app))return state.phase==='dayextra'?'message':'event';
    return $('.actionworkspace',app)?'choose':$('.daylanding.completed',app)?'dayresult':'dashboard';
  }
  function snap(){
    const s=state,v=view();if(!s)return {v,root:app.firstElementChild,dialog:modal.firstElementChild};
    return {v,root:app.firstElementChild,dialog:modal.firstElementChild,day:s.day,phase:s.phase,event:s.event,district:s.district,cash:s.cash,energy:s.energy,mind:s.mind,online:s.online,crisis:s.energy<20||s.mind<30||s.cash<0,card:s.pending?.income?.card||s.result?.income?.card,ending:s.ending,achievements:[...(s.achievements||[])],titles:Object.fromEntries(['charm','power','fame','tech'].map(k=>[k,growthState(s,k).index])),actionCount:s.dayActions?.length||0,lastAction:s.dayActions?.at(-1)?.id,seen:s.seen?.length||0};
  }
  // Authors may override the visual tone of an event; the setting never affects engine results.
  const dangerEvents=new Set(['street_bag','street_harass','hairpull','xz_trap','event_mx7kn3g2','fan_daughter','anon_leak','anon_stalker','burnout','broke','raid','scan','live_face_crash']);
  const comedyEvents=new Set(['techface','opening_hunt','opening_li','lottery','lottery2','host','host2','k歌','ting_fairy']);
  function toneFor(id){const e=DATA.events.find(x=>x.id===id),t=e?.presentation;if(t&&t!=='auto')return t;return dangerEvents.has(id)?'danger':comedyEvents.has(id)?'comedy':e?.dayMessage?'emotion':'normal';}
  function actionTone(id){let a=DATA.customActions.find(x=>x.id===id)||DATA.actions.find(x=>x.id===id&&x.district===state?.district);return a?.presentation||'auto';}
  function eventMotion(tone,where){
    if(tone==='quiet')return;
    if(tone==='danger')anim(where,[{opacity:.85,transform:'translateX(-2px)'},{opacity:1,transform:'translateX(2px)'},{opacity:1,transform:'translateX(0)'}],170);
    else appear(where,tone==='twist'?300:220);
  }
  function cardReveal(rarity,el=$('.customer-card',app)){
    if(!el)return;
    debug.reveals++;
    let ms=rarity==='SSR'?820:rarity==='SR'?470:200;
    anim(el,[{opacity:.60,transform:`perspective(900px) rotateY(${rarity==='SSR'?-45:-18}deg) scale(.97)`},{opacity:1,transform:'perspective(900px) rotateY(0) scale(1)'}],ms);
    if(rarity==='SSR'||rarity==='SR'){
      let sheen=document.createElement('span');sheen.className='ns-card-sheen';sheen.setAttribute('aria-hidden','true');el.appendChild(sheen);
      if(!reduced()){let a=anim(sheen,[{opacity:0,transform:'translateX(-110%) skewX(-18deg)'},{opacity:.72,offset:.25},{opacity:0,transform:'translateX(180%) skewX(-18deg)'}],rarity==='SSR'?680:400,80);if(a)a.finished.then(()=>sheen.remove(),()=>sheen.remove());else sheen.remove();}else sheen.remove();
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
  }
  function settingsHTML(){return `<section class="ns-av-settings"><div class="ns-setting-row"><div><b>游戏音效</b><small>仅短促提示音，无背景音乐</small></div><button class="ns-toggle" data-act="av-sound" role="switch" aria-checked="${prefs.sound}">${prefs.sound?'开启':'关闭'}</button></div><div class="ns-setting-row"><div><b>动效演出</b><small>关闭后即时显示结果</small></div><button class="ns-toggle" data-act="av-motion" role="switch" aria-checked="${prefs.motion}">${prefs.motion?'开启':'关闭'}</button></div><label class="ns-volume">音量 <input aria-label="游戏音量" type="range" min="0" max="100" value="${Math.round(prefs.volume*100)}" data-av-volume><span>${Math.round(prefs.volume*100)}%</span></label><button class="secondary ns-demo-btn" data-act="av-demo">演出与音效试播 ›</button></section>`;}
  const demos=[['cardN','N 客卡'],['cardR','R 客卡'],['cardSR','SR 客卡'],['cardSSR','SSR 客卡'],['upgrade','头衔升级'],['money','到账结算'],['message','人物消息'],['danger','危险遭遇'],['promotion','晋升地盘'],['achievement','成就解锁'],['ending','结局揭晓'],['endingQuiet','低落结局']];
  function showDemo(){openModal('演出与音效试播',`<p class="mini">仅演示表现效果，不会改变游戏进度。</p><div class="ns-demo-list">${demos.map(([k,t])=>`<button class="secondary" data-act="av-test:${k}">${t} <span>▶</span></button>`).join('')}</div><div class="ns-demo-output" aria-live="polite">选择一个项目试播</div><button class="secondary" data-act="menu">返回设置</button>`);appear($('.modalbox',modal),220);}
  function demo(name){
    const pair=demos.find(x=>x[0]===name);if(!pair)return;let output=$('.ns-demo-output',modal);if(!output)return;cue(name);
    if(name.startsWith('card')){let r=name.slice(4);output.innerHTML=`<div class="ns-demo-card rarity-${r}"><span class="ns-demo-rank">${r}</span><b>客卡揭晓</b></div>`;cardReveal(r,output.firstElementChild);}
    else if(name==='money'){output.innerHTML='<small>今日结余</small><strong class="ns-demo-number">+¥328</strong>';number($('strong',output),0,328,signedMoney,440);appear(output,200);}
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
      const realMutation=n.phase!==b.phase||n.day!==b.day||n.seen!==b.seen||n.actionCount!==b.actionCount||n.cash!==b.cash||n.energy!==b.energy||n.mind!==b.mind||n.district!==b.district;
      if(realMutation){values(b,n);for(const k of Object.keys(n.titles||{}))if(n.titles[k]>b.titles[k]){const title=growthState(state,k).current[1];notices.push({label:growthStateName(k)+' · 新头衔',title,icon:'↑'});anim($(`.growth-status[data-stat="${k}"]`,app),[{opacity:.55,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],260);debug.upgrades++;sound='upgrade';}
        for(const id of n.achievements.filter(x=>!b.achievements.includes(x))){const item=ACHIEVEMENTS.find(x=>x.id===id);if(item)notices.push({label:'成就解锁',title:item.name,icon:'✦'});sound='achievement';}
      }
      if(vChanged){
        if(n.v==='client'){const r=CL[n.card]?.r||'N';cardReveal(r);sound='card'+r;}
        else if(n.v==='result'){
          debug.settlements++;const total=$('.net-total strong',app),net=state.result?.dayNet;if(Number.isFinite(net))number(total,0,net,signedMoney,440);
          $$('.daily-total .receiptline',app).slice(-5).forEach((el,i)=>appear(el,180,i*28));appear($('.net-total',app),260,100);
          $$('.achievement-item',app).slice(0,3).forEach((el,i)=>appear(el,240,120+i*40));sound=state.result?.income?.net>0?'money':'confirm';
        }else if(n.v==='ending'){
          appear($('.endingpage .eyebrow',app),250);anim($('.endingpage .unlockicon',app),[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],420);appear($('.endtitle',app),430,100);appear($('.endingpage .resultmoney',app),300,180);sound=['missing','insolvent','burnout','debt'].includes(state.ending)?'endingQuiet':'ending';
        }else if(n.v==='message'||n.v==='event'){
          const tone=toneFor(n.event);eventMotion(tone,$('.shift-event h1',app));sound=tone==='quiet'?null:tone==='danger'?'danger':n.v==='message'?'message':tone==='normal'?'confirm':tone;
        }else if(n.v==='encounter'){const id=state.pending?.eventId||state.result?.eventId;const tone=toneFor(id);eventMotion(tone,$('.encounterpage h1',app));sound=tone==='quiet'?null:tone==='danger'?'danger':tone==='normal'?'confirm':tone;}
        else if(n.v==='hunt'){appear($('.huntpage h1',app),180);sound='confirm';}
        else if(n.v==='dayresult'){appear($('.day-receipt-item',app),200);sound=sound||'confirm';}
      }
      if(realMutation&&n.v!=='ending'&&n.v!=='client'){
        const loss=n.mind-b.mind<=-15||n.energy-b.energy<=-22||(!b.crisis&&n.crisis);
        if(loss&&n.v!=='result')sound='danger';
        else if(n.district>b.district){appear($('.ip-label',app),300);appear($('.promotionhero',modal),330);sound='promotion';}
        else if(n.actionCount>b.actionCount){const tone=actionTone(n.lastAction);if(tone==='quiet')sound=null;else if(['comedy','danger','emotion','twist'].includes(tone)){sound=tone;eventMotion(tone,$('.day-receipt-item',app)||$('.daylanding h1',app));}else sound=sound||(n.cash>b.cash?'gain':'confirm');}
      }
      if(notices.length&&n.v!=='ending'){notify(notices);if(n.v!=='client'&&sound!=='danger'&&sound!=='promotion')sound=notices.some(x=>x.label==='成就解锁')?'achievement':'upgrade';}
    }
    if(!sound&&/^select-action:/.test(a))sound='select';
    if(!sound&&/^(menu|open-actions|back-actions|stat-detail:|group:)/.test(a))sound='tap';
    if(sound)cue(sound);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMotion();stopAudio();}});
  media.addEventListener?.('change',stopMotion);
  window.NightMotion={settingsHTML,debug,get prefs(){return {...prefs}},get audioState(){return audio?.state||'idle'},get activeVoices(){return audioNodes.size},get activeAnimations(){return activeAnimations.size},get rolling(){return rolling.length},stop:()=>{stopAudio();stopMotion()}};
})();
