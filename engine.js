
'use strict';
let DATA=window.STREET_DATA; let DAYS=DATA.settings.days; const KEY='street_text_flex_v8_director';window.__nsDirFree=true;
let DIST=DATA.settings.districts;
// All locations, companies, events, values and adult characters are fictional game labels.
let JOBS=Object.fromEntries(DATA.jobs.map(j=>[j.id,j]));
const STATS={cash:'存款',charm:'魅力',power:'战力',fame:'名声',energy:'体力',mind:'精神',tech:'科技值',online:'网络人气'};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fresh=(seed=Date.now()>>>0)=>({v:8,hostSpent:0,dayActions:[],actionCounts:{},actionTextHistory:{},relations:{},storyQueue:{},ambientSeen:[],knownPeople:[],achievements:[],achievementDays:{},indie:0,cardStyle:null,gray:0,grayMet:0,xzMet:0,seed:seed||1,day:1,phase:'day',district:0,arrived:1,job:'solo',cash:130,charm:4,power:4,fame:0,online:0,energy:76,mind:85,tech:0,flags:{},hong:0,li:0,bro:0,closed:{},arrears:0,arrearsSince:0,earned:0,ssr:0,freeCount:0,clients:[],seen:[],last:{},lastOffer:0,history:[],event:null,dayResult:null,result:null,ending:null});
function rng(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296;}
const rand=(s,a,b)=>a+Math.floor(rng(s)*(b-a+1));
const has=(s,f)=>!!s.flags[f];const set=(s,f)=>s.flags[f]=true;
// Account activity is independent of historical reputation and achievement flags.
const liveAccountActive=s=>!has(s,'live_closed')&&(has(s,'stream_started')||s.indie>=4)?1:0;
const anonAccountActive=s=>has(s,'anon_opened')&&!has(s,'anon_closed')?1:0;
const activeAccounts=s=>liveAccountActive(s)+anonAccountActive(s);
const grayPending=s=>has(s,'gray_account_request')&&!has(s,'gray_account_agreed');
const grayAccountReady=s=>((s.actionCounts?.gray_date||0)>=2&&!activeAccounts(s)&&!has(s,'gray_declined'))?1:0;
const money=n=>(n<0?'−':'')+'¥'+Math.abs(n).toLocaleString('zh-CN');
const cut=j=>Math.round(JOBS[j].cut*100)+'%';
const job=s=>JOBS[s.job]; const solo=s=>s.job==='solo';const closed=s=>(s.closed[s.job]||0)>=s.day;
const techCost=s=>65+s.tech*32+s.district*18;
function apply(s,e={}){const d={};for(const[k,v]of Object.entries(e)){if(!(k in STATS))continue;let before=Number(s[k]||0);s[k]=['energy','mind'].includes(k)?clamp(before+v,0,100):k==='cash'?before+v:Math.max(0,before+v);if(s[k]!==before)d[k]=s[k]-before;}return d;}
function merge(a,b){for(const[k,v]of Object.entries(b))a[k]=(a[k]||0)+v;return a;}
function res(text,e={},opts={}){return{text,e,...opts};}
const C=(title,hint,fn,ok=()=>true)=>({title,hint,fn,ok});
const E=(id,title,body,choices,opts={})=>({id,title,body,choices,...opts});
const txt=(v,s)=>typeof v==='function'?v(s):v;
let reqs=DATA.settings.promotion; // fame, savings before travel, minimum day
function canMove(s){if(s.district>=2)return false;let [f,m,d]=reqs[s.district+1];return s.fame>=f&&s.cash>=m&&s.day>=d;}
const movingCost=s=>DATA.settings.moveCost[s.district]??0;
const livingCost=s=>DATA.settings.living[s.district];
const risks=s=>solo(s)?{raid:DATA.settings.raidSolo[s.district]/100,delay:0}:{raid:DATA.settings.raidJob[s.district]/100,delay:DATA.settings.delayJob[s.district]/100};
const rescueLimit=s=>DATA.settings.debtLimit[s.district];
const mindForAction=(id,s)=>({rest:12,meal:[24,30,36][s.district],power:-3,look:4,network:20,host:45,tech:-6,stream:-7,quit:6,shiftprep:-5,solo:0,move:-10,indie_wechat:-2,indie_account:-4,indie_card_a:-2,indie_card_b:-2,indie_card_c:2,indie_content:-6,gray_date:5,ting_pray:24}[id]??0);
const shortTitle={rest:'补觉',meal:'',power:'',look:'',network:'姐妹局',host:'逛牛郎店',tech:'医美升级',stream:'开直播',quit:'辞职',shiftprep:'参加班前会',solo:'灵活就业'};
const INDIE=['散户','初代主播','收获打赏','社交好友','自媒体人','个人品牌'];
const highJob=s=>['club','biz'].includes(s.job)&&!closed(s);
const skill=(s,n)=>s.charm>=n;
function join(s,j){s.job=j;set(s,'job_'+j);}
const JOB_STAY_REQ={foot:2,hair:3,ktv:1,club:1,biz:1};
const JOB_DEFAULT_DAY={foot:2,hair:3,ktv:6,club:10,biz:12};
function jobReqInfo(s,j){
 const q=JOBS[j];if(!q||q.tier<0)return {summary:'',status:'',missing:[]};
 const minDay=DATA.settings.offerDays?.[j]??JOB_DEFAULT_DAY[j]??1;
 const stayNeed=JOB_STAY_REQ[j]??1;
 const fameNeed=[2,6,12][q.tier]??0;
 const parts=[minDay>1?`第 ${minDay} 天起`:``,`本区住满 ${stayNeed} 天`,`名声 ≥ ${fameNeed}`,'夜班收到拉拢'].filter(Boolean);
 const missing=[];
 if(s){
  if(s.district<q.tier)missing.push(`需先探索${DIST[q.tier]}`);
  else if(s.district===q.tier){
   if(s.day<minDay)missing.push(`需到第 ${minDay} 天`);
   const stayLeft=stayNeed-(s.day-s.arrived);
   if(stayLeft>0)missing.push(`还需在本区待 ${stayLeft} 天`);
   if(s.fame<fameNeed)missing.push(`还差名声 ${fameNeed-s.fame}`);
  }
 }
 const status=!s||s.district<q.tier?'未解锁':s.job===j?'在职':(s.closed[j]||0)>=s.day?`停业至 D${s.closed[j]}`:offerable(s,j)?'可入职':missing.length?missing[0]:'条件已齐 · 等夜班拉拢';
 return {minDay,stayNeed,fameNeed,summary:parts.join(' · '),missing,status};
}

// Health FSM v1: Cosmetic Complications (none->swollen->infected->recovering) + 72h PEP Risk (none->window->overdue->cleared)
const HIGH_RISK_SERVICES={
 'c2:service_mx92aaqs':{prob:35,label:'多人高危接触'},
 'c12:vip':{prob:32,label:'多人高危接触'},
 'student:free':{prob:22,label:'免费放松警惕'},
 'fit:free':{prob:22,label:'免费放松警惕'},
 'client_mxa0l3g5:service_mxa0whya':{prob:25,label:'高危亲密接触'},
 'c_mxlks29q:service_mxlkt1pu':{prob:22,label:'免费放松警惕'}
};
function clientOptionRisk(cardId,optId){return HIGH_RISK_SERVICES[cardId+':'+optId]||null;}
function ensureHealth(s){s.health??={cosmetic:'none',cosmeticDays:0,pep:'none',pepDays:0,pepSymptomSeen:false};return s.health;}
function cosmeticRiskChance(s){return s.tech>=4?32:s.tech>=2?18:0;}
function healthAlerts(s){
 const h=ensureHealth(s),out=[];
 if(h.pep==='window')out.push(`高危暴露 · 阻断窗口剩 ${Math.max(1,h.pepDays)} 天（白班购药）`);
 else if(h.pep==='overdue')out.push('已错失72小时窗口 · 持续焦虑乏力（每日体力−6 / 精神−6）· 尽快去医院检测');
 else if(h.pep==='symptomatic')out.push('持续低烧皮疹（每日体力−12 / 精神−10 / 魅力−1 · 客卡收益−25%）· 急需白班检测');
 if(h.cosmetic==='swollen')out.push('医美部位红肿排异 · 建议白班处理');
 else if(h.cosmetic==='infected')out.push('医美感染恶化（每日魅力−2）· 急需三甲清创');
 else if(h.cosmetic==='recovering')out.push('医美恢复期 · 明日痊愈');
 return out;
}
function applyHealthOutcome(s,o){
 if(!o?.healthAction)return;
 const h=ensureHealth(s);
 if(o.healthAction==='cosmetic_er_clear'){h.cosmetic='recovering';h.cosmeticDays=1;}
 else if(o.healthAction==='pep_clear'){h.pep='none';h.pepDays=0;h.pepSymptomSeen=false;}
 else if(o.healthAction==='pep_symptomatic'){h.pep='symptomatic';h.pepSymptomSeen=true;}
 else if(o.healthAction==='pep_symptomatic_hard'){h.pep='symptomatic';h.pepSymptomSeen=true;h.pepDays=Math.max(h.pepDays,3);}
}
function tickHealthOnNextDay(s){
 const h=ensureHealth(s);
 // Cosmetic FSM daily progression
 if(h.cosmetic==='recovering'){
  h.cosmeticDays--;
  if(h.cosmeticDays<=0){h.cosmetic='none';h.cosmeticDays=0;}
 }else if(h.cosmetic==='swollen'){
  h.cosmeticDays++;
  if(h.cosmeticDays>=2){h.cosmetic='infected';h.cosmeticDays=0;}
 }else if(h.cosmetic==='infected'){
  h.cosmeticDays++;
  apply(s,{charm:-2,mind:-4});
 }
 // 72h PEP FSM daily progression: window -> overdue -> symptomatic -> mandatory checkup
 if(h.pep==='window'){
  h.pepDays--;
  if(h.pepDays<=0){h.pep='overdue';h.pepDays=0;h.pepSymptomSeen=false;}
 }else if(h.pep==='overdue'){
  h.pepDays++;
  apply(s,{energy:-6,mind:-6});
  if(h.pepDays>=3)h.pep='symptomatic';
 }else if(h.pep==='symptomatic'){
  h.pepDays++;
  apply(s,{energy:-12,mind:-10,charm:-1});
 }
}
function offerable(s,j){return JOBS[j].tier===s.district&&s.job!==j&&(s.closed[j]||0)<s.day&&has(s,'offer_'+j);}
function eventOffers(s,j){set(s,'offer_'+j);}
const legacyActions=(s)=>{
 const a=[];const add=(id,group,title,hint,flavor,ok,fn)=>a.push({id,group,title,hint,flavor,ok,fn});
 const afford=(n)=>s.cash>=n; const energy=s.energy>=10;
 add('rest','日常','睡到自然醒','体力 +32','早八不存在，晚八不能迟到。',true,()=>res('睡醒发现太阳已经准备下班。',{energy:32}));
 if(s.district===0){
 add('network','人物关系','姐妹局：街口喝奶茶','−¥20 · 名声 +1 · 体力 +5 · 姐妹好感 +1','红姐和小丽都在。',afford(20),()=>res('红姐、小丽和你凑在一张小桌边。',{cash:-20,fame:1,energy:5,mind:10},{relations:{hong:1,li:1}}));
 add('meal','日常','路边嗦粉，加个蛋','−¥12 · 体力 +22','今天也是淡村路尾的高净值消费者。',afford(12),()=>res('老板问要不要辣，你说要有生活的那种。',{cash:-12,energy:22}));
 add('power','养成','跟红姐练习扯头花防身','战力 +2 · 体力 −12','不一定打得过，但不能输在气势。',energy,()=>res('红姐说头发是消耗品，尊严不是。',{power:2,energy:-12}));
 add('look','养成','十元店全套战袍','−¥20 · 魅力 +2 · 名声 +1','豹纹、亮片、塑料珍珠，一个都不能少。',afford(20),()=>res('你全身上下最贵的东西是自信。',{cash:-20,charm:2,fame:1}));
 }else if(s.district===1){
 add('meal','日常','吃猪脚饭，补一补','−¥28 · 体力 +30','一碗猪脚饭，夜场有盼头。',afford(28),()=>res('老板给你多舀了一勺卤汁，今日唯一的无条件的爱。',{cash:-28,energy:30}));
 add('power','养成','健身房办次卡','−¥35 · 战力 +3 · 体力 −14','扯头花也需要核心力量。',afford(35)&&energy,()=>res('教练说你非常适合爆发式运动。',{cash:-35,power:3,energy:-14}));
 add('look','养成','拼团做全套美甲美睫','−¥70 · 魅力 +3 · 名声 +2','指甲长度超过剩余存款位数。',afford(70),()=>res('你挥手打车，司机以为你在示意航班起飞。',{cash:-70,charm:3,fame:2}));
 add('network','养成','姐妹局：喝茶吃瓜','−¥35 · 名声 +2 · 体力 +8','这是一场非正式行业交流会。',afford(35),()=>res('三杯奶茶，四个版本的同一桩八卦。',{cash:-35,fame:2,energy:8}));
 }else{
 add('meal','日常','商场做个水疗','−¥85 · 体力 +43','终于也轮到你在别人店里当顾客。',afford(85),()=>res('躺下的那一刻，你和资本达成短暂和解。',{cash:-85,energy:43}));
 add('power','养成','报私教：新时代女性力量','−¥110 · 战力 +4 · 体力 −12','主打一个体面地有战斗力。',afford(110)&&energy,()=>res('教练第一次见到做完深蹲还在骂领班的人。',{cash:-110,power:4,energy:-12}));
 add('look','养成','万o广场柜姐式改造','−¥180 · 魅力 +4 · 名声 +3','不买房，先买一个像有房的样子。',afford(180),()=>res('镜子里的你像终于从发工资的人变成发工资的人。',{cash:-180,charm:4,fame:3}));
 add('host','消费','逛牛郎店：公主请消费','−¥220 · 体力 +20 · 名声 +2','角色互换。今天你是尊贵的甲方。',afford(220),()=>res('少爷叫你宝宝，你只想问有没有满减。',{cash:-220,energy:20,fame:2},{flags:['host_visit']}));
 add('network','养成','去商场姐妹局','−¥60 · 名声 +2 · 体力 +10','合影九张，实际消费两杯柠檬水。',afford(60),()=>res('你们的朋友圈看起来已经实现财务自由。',{cash:-60,fame:2,energy:10}));
 }
 const cost=techCost(s);const gain=3+Math.floor(s.district/1);const cRisk=cosmeticRiskChance(s);add('tech','养成',s.tech<2?'永远十八·医美体验':s.tech<5?'科技与狠活·进阶项目':'亲妈不识·终极返厂',`−${money(cost)} · 魅力 +${gain} · 科技 +1 · 体力 −8${cRisk?' · ⚠ 排异风险 '+cRisk+'%':''}`,cRisk?'多次返厂有红肿排异风险，需及时消炎。':'本作虚构属性，不是现实医疗建议。',afford(cost)&&energy,()=>{const h=ensureHealth(s);const hit=cRisk>0&&h.cosmetic==='none'&&rng(s)*100<cRisk;if(hit){h.cosmetic='swollen';h.cosmeticDays=0;}return res((s.tech<2?'老板递来镜子，说这叫原生感。':s.tech<5?'人脸识别已经开始跟你保持距离。':'系统提示：请上传本人照片。')+(hit?'\n⚠ 离开诊所没多久，注射部位开始隐隐发红发烫，最好这两天处理一下。':''),{cash:-cost,charm:gain,tech:1,energy:-8,mind:hit?-4:0});});
 add('stream',solo(s)?'个体成长':'养成','开直播：灵活就业的一天','名声 +1～4 · 网络人气 +2～6 · 体力 −9'+(s.tech>=3?' · 科技：走红概率 +18个百分点':''),'互联网有没有记忆不清楚，房东肯定有。',energy,()=>{let hit=rng(s)<.18+Math.min(s.fame,.12*10)/25+(s.tech>=3?.18:0);return res(hit?'直播间忽然涌进一群人问你什么工种。弹幕：公主请上班。':'直播间三个人，你、红姐，以及一个卖减肥药的机器人。',{fame:hit?4:1,online:hit?6:2,cash:hit?40:5,energy:-9},{flags:hit?['viral','stream_started']:['stream_started'],indie:solo(s)?Math.max(s.indie,1):s.indie});});
 if(!solo(s)){
 add('quit','工作','向领班提交口头离职','切回个体户 · 无抽成','从被资本压榨到自我压榨。',true,()=>res('领班说年轻人别冲动。你说年轻人已经冲动好几天了。',{fame:1},{job:'solo'}));
 add('shiftprep','工作','今天准时参加班前会','体力 −8 · 名声 +2','员工手册比你的劳动合同还厚。',!closed(s)&&energy,()=>res('领班讲了半天服务意识，最后宣布纸巾要自带。',{fame:2,energy:-8},{flags:['briefed']}));
 }else{
 const dayPay=[35,55,75][s.district],dayCost=[18,22,26][s.district];add('solo','工作','灵活就业',`+${money(dayPay)} · 体力 −${dayCost}`,'白班日结，不保证夜班有收入。',s.energy>=dayCost,()=>res('白天接了份日结零工。没有工牌，没有年终奖，好在今天的工钱今天到账。',{cash:dayPay,energy:-dayCost,mind:0}));
 }
 
 const h=ensureHealth(s);
 if(h.pep==='window'){
  add('pep_med','日常','72小时阻断药（PEP）','−¥480 · 体力 −6 · 精神 +8 · 立即解除高危风险',`距 72 小时黄金窗口结束还剩 ${Math.max(1,h.pepDays)} 天，越早服用阻断成功率越高。`,afford(480)&&s.energy>=6,()=>{h.pep='none';h.pepDays=0;h.pepSymptomSeen=false;return res('你在定点医院开到全套 72 小时阻断药，咽下第一片时手还在抖，心总算落回肚子里。',{cash:-480,energy:-6,mind:8},{flags:['pep_taken']});});
 }
 if(h.pep==='overdue'||h.pep==='symptomatic'){
  const sym=h.pep==='symptomatic';
  add('pep_test','日常',sym?'三甲医院急诊排查检测':'三甲医院匿名检测','−¥160 · 体力 −6 · 立刻查看检测结果',sym?'持续低烧皮疹已严重影响状态，必须立刻去医院做匿名排查。':'已错失 72 小时阻断窗口，越早检测越安心，拖延会出现症状。',afford(160)&&s.energy>=6,()=>{const pos=rng(s)<(sym?0.45:0.30);s._pepPos=pos?1:0;return res('抽血化验很快出了初筛报告。',{cash:-160,energy:-6,mind:0},{dayLinkedEvent:'health_pep_result'});});
 }
 if(h.cosmetic==='swollen'){
  add('cosmetic_hosp','日常','三甲医院消炎修复','−¥220 · 体力 −4 · 精神 +4 · 稳妥恢复','正规消炎止肿，次日痊愈。',afford(220),()=>{h.cosmetic='recovering';h.cosmeticDays=1;return res('挂了个皮肤科专家号，开了消炎针和外用药，红肿很快压了下去。',{cash:-220,energy:-4,mind:4});});
  add('cosmetic_black','日常','城中村黑诊所退肿针','−¥65 · 体力 −4 · ⚠ 35% 翻车加重风险','便宜但无资质，翻车会直接感染。',afford(65),()=>{const botch=rng(s)<0.35;if(botch){h.cosmetic='infected';h.cosmeticDays=0;return res('黑诊所一针下去不仅没消肿，半夜反而彻底发炎渗液，得赶紧去三甲清创了！',{cash:-65,energy:-6,mind:-10},{flags:['black_clinic_botch']});}h.cosmetic='none';h.cosmeticDays=0;return res('小诊所大夫下手糙，好在这回算蒙对了，第二天脸居然真消了肿。',{cash:-65,energy:-4,mind:2});});
 }
 if(h.cosmetic==='infected'){
  add('cosmetic_clean','日常','三甲清创抗感染','−¥360 · 体力 −8 · 魅力 +3 · 解除感染','立即止损，避免拖进急诊。',afford(360),()=>{h.cosmetic='recovering';h.cosmeticDays=1;return res('医生做了彻底清创加静滴消炎，叮嘱以后千万别再找没资质的小作坊乱打针。',{cash:-360,energy:-8,charm:3,mind:6});});
 }
 if(s.district===0&&has(s,'ting_revealed'))add('ting_pray','人物关系','参拜小婷','免费 · 体力 +6','小婷：别求财，先别急。',true,()=>res('你双手合十。小婷说：「随缘。」你说：「好的仙子。」你们对着一只塑料凳静坐了五分钟，世界突然不急着让你成功了。',{energy:6}));
 if(has(s,'gray_met')&&!has(s,'gray_declined')&&s.day>(s.last.gray_meet||s.grayMet||0)&&(!s.seen.includes('gray_absence')||s.day-(s.last.gray_absence||0)>=2))add('gray_date','人物关系','灰灰男：一起吃饭','−¥50 · 好感 +2（上限10） · 体力 +12','他说他不打工，工作打他。',(afford(50)||(grayPending(s)&&activeAccounts(s)>0)),()=>res('你们吃了顿饭。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。',{cash:-50,energy:12},{gray:2}));
 for(const j of Object.keys(JOBS).filter(j=>j!=='solo'&&JOBS[j].tier===s.district&&s.job!==j)){
 const q=JOBS[j];let allowed=offerable(s,j);const req=jobReqInfo(s,j);add('join_'+j,'工作',`入职：${q.name}`,allowed?`底薪 ${money(q.base)} · 客卡抽成 ${cut(j)} · SSR ${q.rar[3]}%`:`${req.status}（${req.summary}）`,allowed?'有班上了，未必有自由。':`${q.desc} · 满足条件后夜班收到邀约即可入职。`,allowed,()=>res('领班把你拉进了一个叫「相亲相爱一家人」的工作群。',{fame:1},{job:j}));
 }
 if(s.district<2){let [f,m,d]=reqs[s.district+1];add('move','地盘',`探索 ${DIST[s.district+1]}`,`需第${d}天起 · 名声 ${f} · 存款 ${money(m)}；搬迁费 ${money(movingCost(s))}`, '换个街区，换一套消费标准。',canMove(s),()=>res('行李只有一个箱子，雄心壮志倒装了两车。',{cash:-movingCost(s),fame:1,energy:-8},{move:true}));}
 return a;
};
let clients=DATA.clients;let CL=Object.fromEntries(clients.map(c=>[c.id,c]));
const tiers=['N','R','SR','SSR'];
function odds(s,j=s.job){if(j!=='solo')return JOBS[j].rar;return DATA.settings.soloRarity[s.district];}
/* NS_V10_15 */
// Draw from available rarity pools without repeating a real card in the same encounter.
function draw(s,j,forced,excluded=new Set()){
 const available=clients.filter(c=>c&&c.id&&!excluded.has(c.id));if(!available.length)return null;
 let pool=forced?available.filter(c=>c.r===forced):[];
 if(!pool.length){const a=odds(s,j)||[100,0,0,0];const groups=tiers.map((r,i)=>({cards:available.filter(c=>c.r===r),weight:Math.max(0,Number(a[i])||0)})).filter(g=>g.cards.length&&g.weight>0);const total=groups.reduce((n,g)=>n+g.weight,0);
 if(total>0){let roll=rng(s)*total;pool=groups.at(-1).cards;for(const g of groups){roll-=g.weight;if(roll<0){pool=g.cards;break;}}}else return null;}
 return pool[rand(s,0,pool.length-1)];
}
function nightIncome(s,o,startJob,selectedCard=undefined){const q=JOBS[startJob];let isSolo=startJob==='solo';let x={j:startJob,base:0,gross:0,cut:0,net:0,card:null,held:0,why:'',energy:0};
 if(Number.isFinite(o.fixedNightPay)&&o.fixedNightPay>=0){x.fixedPay=true;x.gross=Math.round(o.fixedNightPay);x.net=x.gross;x.why=o.skipReason||'额外工作已结算。';return x;}
 if(o.skip||s.energy===0){x.why=o.skipReason||(s.energy===0?'体力耗尽，今日休班。':'今天休班，收入为零。');return x;}
 if(!isSolo&&(s.closed[startJob]||0)>=s.day){x.why='门店停业，领班群里只剩一个「收到」。';return x;}
 if(startJob==='biz'){x.bizShift=true;x.ringFee=ringFee();}
 let empty=isSolo?clamp(.43-.008*s.charm-.004*s.fame,.22,.43):[.06,.09,.12][s.district];
 if(selectedCard===null||selectedCard===undefined&&!o.force&&!o.karaoke&&rng(s)<empty){x.why=isSolo?'今晚空军。你成功在路灯下完成了八千步。':startJob==='biz'?'打白板：没有接待收入，入场费照付。':'今晚空台，工资条只剩底薪。';x.energy=isSolo?-10:-12;x.base=startJob==='biz'?0:q.base;x.net=x.base;if(o.hold){x.held=x.net;x.net=0;s.arrears+=x.held;}return x;}
 let c=selectedCard===undefined?draw(s,startJob,o.force):CL[selectedCard];if(!c)return nightIncome(s,o,startJob,null);x.card=c.id;if(!s.clients.includes(c.id))s.clients.push(c.id);x.ssrPending=c.r==='SSR';
 let mult=(.91+s.district*.12+Math.min(s.charm,20)*.012)*(s.mind<30?.8:1)*(s.health?.pep==='symptomatic'?.75:1);
 x.gross=Math.round(c.value*mult*(o.mult??1));x.base=q.base;x.cut=Math.round(x.gross*q.cut);x.songAdjustment=o.songAdjustment||0;x.net=x.base+x.gross-x.cut+x.songAdjustment;
 if(o.hold){x.hold=true;x.why='财务把今晚的工资发到了未来。';}
 x.energy=isSolo?-15:-21;x.energy+=o.energyShift||0;
 return x;
}
const recruit=(j,day,body,priority=90)=>E('offer_'+j,`收到拉拢：${JOBS[j].name}`,body,[
 C('入职！从此有组织有纪律',`明晚起入职 · 每班底薪 ${money(JOBS[j].base)} · 抽成 ${cut(j)}`,s=>res('你被拉进了工作群。群公告第一条：严禁在群内讨论工资。',{fame:1},{offers:[j],job:j})),
 C('先把领班的微信加上','保留入职机会 · 继续目前工作',s=>res('你把备注改成了「可能的甲方」。',{fame:1},{offers:[j]})),
 C('谢邀，暂时灵活就业','继续目前工作 · 名声 +1',s=>res('自由诚可贵，底薪价更高。你决定再考虑考虑。',{fame:1},{offers:[j]}))
],{when:s=>s.district===JOBS[j].tier&&s.day>=(DATA.settings.offerDays[j]??day)&&s.day-s.arrived>=(JOB_STAY_REQ[j]??1)&&s.day-s.lastOffer>=2&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j,priority:0,recruit:true});
let SONGS=DATA.songs;
const songCash=s=>DATA.settings.songReward[s.job]??40;
const makeKaraokeEvents=()=>SONGS.map(k=>E('song_'+k.id,'点歌台 · '+k.who,k.clue,[
 ...k.songs.map((name,i)=>C(name,'点歌',s=>i===k.right?res(k.win+' 本班点歌奖励 +'+money(songCash(s))+'。',{mind:0},{karaoke:true,songAdjustment:songCash(s)}):res(k.lose+' 本班点歌扣款 '+money(songCash(s))+'。',{mind:0},{karaoke:true,songAdjustment:-songCash(s)}))),
 C('《舞女泪》','不加钱 · 不扣钱',s=>res('你拿起麦克风，本来想随便唱唱，唱到一半突然把自己唱性情了。你坐下来擦眼泪。大哥很困惑：「妹妹，你怎么先哭了？」你没解释。今天终于有三分钟是唱给自己的。',{mind:DATA.settings.selfSongMind},{karaoke:true,songAdjustment:0}))
],{when:()=>false}));
const legacyEvents=[

 E('ting_meet','淡村路尾·人淡如菊','路灯下多了个穿素色衣服的姑娘，叫小婷。别人讨论业绩，她讨论随缘。别人问她怎么不争位置，她只说：「一切有为法。」红姐评价：这人很清高，连群红包都不抢。',[
 C('请教小婷如何做到不内耗','结识小婷',s=>res('小婷淡淡一笑：「放下。」你问房租也能放下吗？她笑得更淡了。',{mind:5},{flags:['ting_met']})),
 C('远远欣赏一下这份清高','结识小婷',s=>res('她看了你一眼，点点头。你觉得她不像来上班的，像来渡劫的。',{mind:3},{flags:['ting_met']}))],{when:s=>s.district===0&&s.day>=2,priority:100}),
 E('ting_fairy','小婷竟然是仙子来的','今天你又见到了小婷。红姐说，小婷不是来竞争业绩的，她是仙子下凡体验人间。小婷身后甚至出现了一个很不科学的发光圆环。你仔细一看，居然不是补光灯。',[
 C('参拜小婷仙子','解锁日常参拜',s=>res('你双手合十：「仙子保佑工资到账。」小婷说：「工资要自己去讨，精神可以先放下。」你的心情突然好了不少。',{mind:20},{flags:['ting_revealed']})),
 C('仙子也需要休息吗？','解锁日常参拜',s=>res('小婷说：「仙子也要下班。」她掏出一只保温杯，给你倒了杯热水。',{mind:12,energy:8},{flags:['ting_revealed']}))],{when:s=>s.district===0&&has(s,'ting_met')&&s.day>(s.last.ting_meet||0),priority:110}),
 E('model_meet','商K来了一位东欧名模','休息室里来了一位一米九的东欧模特，长腿、轮廓分明，坐着都像在拍杂志。小丽悄悄问你：「她穿高跟鞋是不是得跟天花板请假？」',[
 C('过去聊聊，问问做什么工作的','结识东欧名模',s=>res('对方说自己叫米沙，做过男装也走过女装秀。「我是男的，你们叫我米沙就好。」你重新看了看自己今天的增高鞋。米沙穿的是平底鞋。你决定不再跟身高较劲。',{mind:6,fame:1},{flags:['model_met']})),
 C('请教一下拍照姿势','结识东欧名模',s=>res('米沙笑着说：「我是男模，不过什么风格都拍。」他教你如何在合照时不被一米九的同事挡住。方法是站在最前面。',{charm:1,mind:4},{flags:['model_met']}))],{when:s=>s.job==='biz'&&!closed(s),priority:95}),

 E('first','淡村路尾，新人报到','你刚站到路灯下面，豹纹红姐便看了你一眼。\n「谁把共享单车停我工位上了？」\n你往左右看了看。她说的是你。',[
 C('姐，工位是公共资源吧？','战力 ≥ 6：获得街头威望；否则挨一顿嘴炮',s=>s.power>=6?res('红姐收回了她的豹纹袖子。你成功实现职场平权。',{fame:3,energy:-12},{hong:-1}):res('你进行了三分钟有关公共资源的演讲。红姐问你是不是大学生。',{fame:1,energy:-12},{hong:-1})),
 C('红姐，你这豹纹真高级','名声 +2 · 红姐关系改善',s=>res('「识货，拼夕夕三十九块九。」她当场给你发了链接。',{fame:2},{hong:2})),
 C('换个路灯，今天不内耗','体力 +6',s=>res('你给自己换了个工位，工位旁边甚至有一只猫。',{energy:6}))],{when:s=>s.day===1,priority:120}),
 recruit('foot',4,'金盆洗脚的领班来发名片。\n「妹妹，站着挣钱多累。来我们这儿，站着开会。」\n她说店里客流稳定，工资按班结算，就是账单上多了个管理费。',105),
 recruit('hair',6,'街对面的一剪没突然开始招人。老板顶着一头令人肃然起敬的锡纸烫。\n「来吧，包工作服，不包审美。」\n你看了看海报：入职即赠同款发型。',91),
 recruit('ktv',6,'天下人间的第一份工作邀约来自金嗓子KTV。领班自称从不画饼，因为饼都放在员工餐里。\n「包厢多，姐妹多，规矩也多。」',110),
 recruit('club',10,'东方魅力的经理拿着一份镀金招聘简介。上面写着「格局、平台、赋能」三个词。\n具体工资在最后一页，抽成在倒数第二页。',110),
 recruit('biz',12,'万o商务KTV的领班叫你去看看。她介绍公司文化时说了五遍「家人们」。\n你决定先看看家人们的工资条。',95),
 E('hairpull','同行扯头花，今日团建','小丽说你占了她的工位，红姐说小丽占了她的工位。三个人站在一条线上，形成了极其复杂的劳动关系。',[
 C('今天用实力说话','战力 ≥ 8：名声 +4；不足则体力大降',s=>s.power>=8?res('一场短暂的卡通混战后，路灯下面多了两个空位。',{fame:4,energy:-16},{hong:-1,li:-1}):res('你的嘴是王者，你的体力是青铜。姐妹们扶你坐到了塑料凳上。',{energy:-28,fame:-1})),
 C('姐妹，别把资本的矛盾转嫁给劳动者','名声 +2 · 关系改善',s=>res('红姐本来准备骂人，听完开始讨论房租涨价。',{fame:2,energy:-4},{hong:1,li:1})),
 C('今天提前收工','休班 · 体力 +25',s=>res('你带着完整的假睫毛回了家。',{energy:25},{skip:true,skipReason:'主动休班，避免继续冲突。'}))],{when:s=>solo(s)&&s.day>=2}),
 E('rain','淡村路尾，今日空军','天气预报说小雨，结果雨大到共享单车开始自由漂流。\n你发朋友圈：今天接到的唯一客人，是冷空气。',[
 C('回去补觉','休班 · 体力 +34',s=>res('你睡得很好，钱包睡得更好。',{energy:34},{skip:true,skipReason:'暴雨休班。'})),
 C('照常上班，顺便发条朋友圈','体力 −7 · 名声 +2；本班收益打折',s=>res('「人在工位，魂在三亚。」这条朋友圈获得了红姐的一个赞。',{energy:-7,fame:2},{mult:.5})),
 C('跟姐妹去吃粉','−¥15 · 体力 +20 · 休班',s=>res('街上没有生意，粉店倒是坐满了你的同行。',{cash:-15,energy:20},{skip:true,hong:1}),s=>s.cash>=15)],{when:s=>solo(s)&&s.district===0}),
 E('bro','路遇男同行','路灯下面来了一个穿紧身衬衫的男人。他对着手机说自己是「情绪价值自由职业者」。\n他看见你，点了点头：「同行？」\n聊了一会儿才知道他叫阿杰，是男同。他说：「姐妹，我只喜欢男的。」',[
 C('交换一下打工经验','名声 +2 · 结识阿杰',s=>res('你们发现无论男女，职业生涯最大的竞争对手都是房东。',{fame:2,energy:4},{bro:2,flags:['bro_met']})),
 C('请教他的护肤心得','魅力 +2 · 结识阿杰',s=>res('他严肃推荐了一个叫「睡够八小时」的项目。你表示不具备消费条件。',{charm:2},{bro:1,flags:['bro_met']})),
 C('祝他早日上岸','名声 +1',s=>res('他也祝你上岸。你俩站在同一条路边，像两个互相送别的船长。',{fame:1},{flags:['bro_met']}))],{when:s=>s.day>=2&&s.district<=1,priority:72}),
 E('bro2','阿杰转行做男装主播了','阿杰突然换了西装，朋友圈签名从「人间值得」变成了「努力搞钱」。\n他说直播间每天都有人问链接，只有他喜欢的那个男的问他下班没有。',[
 C('给他发个恭喜','名声 +2 · 阿杰关系提升',s=>res('他给你回了个大拇指，然后发来三条励志语录。',{fame:2},{bro:2})),
 C('约他吃顿饭，交流行业变迁','−¥35 · 体力 +18 · 名声 +2',s=>res('你们在火锅店讨论了半天，结论是打工在哪里都是打工。',{cash:-35,energy:18,fame:2},{bro:2}),s=>s.cash>=35),
 C('互相拉黑资本家','名声 +1 · 体力 +8',s=>res('你们拉黑的第一个人是给你们发成功学视频的朋友。',{fame:1,energy:8},{bro:1}))],{when:s=>s.district>=1&&has(s,'bro_met')&&s.day>=6,priority:70}),
 E('hongmeal','红姐今天不扯头花','红姐拎着两份猪脚饭，问你有没有空。\n「我发现这条街最大的敌人不是你，是房租。」',[
 C('陪姐吃饭，今天交心','体力 +18 · 名声 +2 · 关系改善',s=>res('你们讨论了五套致富方案，最后一致决定先吃饱。',{energy:18,fame:2},{hong:3})),
 C('AA一下','−¥20 · 体力 +12 · 关系改善',s=>res('红姐说不用，转头收了你的红包。',{cash:-20,energy:12},{hong:2}),s=>s.cash>=20),
 C('姐，我要去更大的平台','名声 +3',s=>res('她沉默了片刻，说「出去见世面也好，别忘了吃饭」。',{fame:3},{hong:1}))],{when:s=>s.hong>=2&&s.day>=4,priority:69}),
 E('honghelp','红姐给你撑场面','红姐远远就喊你的名字。她说今天听见有人在背后议论你，顺手把那个人的朋友圈屏蔽了。',[
 C('姐妹互助协会正式成立','名声 +4 · 体力 +10',s=>res('会长、会员、会计全部由红姐兼任。',{fame:4,energy:10},{flags:['union'],hong:2})),
 C('给红姐买两杯奶茶','−¥28 · 体力 +20 · 关系改善',s=>res('她一边说不要甜的，一边点了全糖加双份珍珠。',{cash:-28,energy:20},{hong:2}),s=>s.cash>=28)
 ],{when:s=>s.hong>=4&&s.day>=7,priority:65}),
 E('li','小丽的朋友圈','小丽发了一条自拍：「做自己的光，不必照亮别人。」\n配图是你工位上的那盏路灯。',[
 C('评论：好亮啊，这是我的灯','名声 +2 · 小丽关系下降',s=>res('评论区突然出现了十三个「哈哈哈」。',{fame:2},{li:-2})),
 C('互拍两张美照','魅力 +2 · 小丽关系改善',s=>res('你俩的照片里一共修掉了六条电线和四个路人。',{charm:2},{li:2})),
 C('不看朋友圈，省流量','体力 +8',s=>res('今天的情绪稳定程度超越百分之九十九的朋友圈用户。',{energy:8}))],{when:s=>solo(s)}),
 E('live','直播走红：当代灵活就业观察','你直播时顺手把红姐的塑料凳拍进去了。\n弹幕忽然开始复读：\n「公主请上班！」\n「这什么产业园？」',[
 C('让红姐来讲两句','名声 +5 · 触发走红线',s=>res('红姐对镜头讲了十分钟自己的劳动观。网友剪成了一段职场鸡汤。',{fame:5,energy:-8},{flags:['viral'],hong:1})),
 C('展示科技与狠活','科技 ≥ 2：名声 +6；否则 +2',s=>res(s.tech>=2?'你的脸在美颜滤镜里触发了套娃效果。':'网友说你最大的科技就是灯光。',{fame:s.tech>=2?6:2,online:s.tech>=2?4:2,energy:-7},{flags:s.tech>=2?['viral']:[]})),
 C('关播，网友的生活不归我管','体力 +10',s=>res('你关掉手机，世界终于少了一位情绪博主。',{energy:10}))],{when:s=>s.day>=3,priority:60}),
 E('live2','网友千里迢迢来打卡','有个大学生扛着自拍杆来找「路灯女神」。另一个说要把你写进城市社会学作业。\n你发现淡村路尾突然拥有了文化旅游价值。',[
 C('搞签名照和周边','+¥150 · 名声 +4 · 体力 −16',s=>res('第一款周边是印着「公主请上班」的塑料凳。',{cash:150,fame:4,energy:-16},{flags:['merch']})),
 C('认真接受访谈','名声 +5 · 体力 −5',s=>res('你给他上了一节有关工资、房租和抽成的公开课。',{fame:5,energy:-5})),
 C('不做景点了，今天休班','体力 +30 · 无本班收入',s=>res('网友对着一盏空路灯拍了九张照片。',{energy:30},{skip:true,skipReason:'自愿休班。'}))],{when:s=>has(s,'viral')&&s.day>=5,priority:82}),
 E('live3','MCN想签你：赛道红利','商务负责人说你有「下沉市场人设的天然势能」。你问给不给底薪，他突然说自己网不好。',[
 C('只接有明码标价的广告','+¥240 · 名声 +3',s=>res('对方最终同意按合同付款。广告主是一家塑料凳制造厂。',{cash:240,fame:3},{flags:['signed']})),
 C('拒绝，继续做自己的老板','名声 +3',s=>res('你没签约，网友说你不忘初心。',{fame:3},{flags:['indie_viral']})),
 C('我先问问他们交不交社保','名声 +2 · 体力 +10',s=>res('对方显示正在输入，直到第二天也没输入完。',{fame:2,energy:10}))],{when:s=>has(s,'viral')&&s.fame>=10&&s.day>=9,priority:67}),
 E('scan','扫黄打非专项整治','街区贴出了整治通知，今晚停止相关营业。红姐把塑料凳收进屋里，说：「老板有通知，灵活就业也要有通知。」',[
 C('配合管理，今天休班','今晚零收入 · 体力 +25',s=>res('你回家吃饭、睡觉，手机里一堆同行在互发晚安。',{energy:25},{skip:true,skipReason:'公共整治期间停止营业。',flags:['scan']})),
 C('顺便考虑转行','休班 · 名声 +2 · 体力 +18',s=>res('你打开招聘软件，发现有一家公司把无薪加班写成了年轻人的机会。',{fame:2,energy:18},{skip:true,skipReason:'整治期间休班。',flags:['scan','career_thought']}))],{when:s=>solo(s)&&s.day>=4,priority:0}),
 E('raid','场所被扫黄：停业通知',s=>`${job(s).name}发出停业通知，今晚起暂停营业三天。领班在群里发了一张莲花图片，配文：「愿一切安好。」\n下面清一色的回复：收到。`,[
 C('配合停业，休息三天',s=>`本班无收入 · 门店停业至第 ${s.day+2} 天`,s=>res('你把工牌收起来，获得了三天没有收入的休假。',{energy:32},{skip:true,close:2,skipReason:'依法暂停营业。',flags:['scan']})),
 C('领取离职材料','本班无收入 · 切回个体户身份（次日）',s=>res('你拿走自己的东西，领班在群里宣布「人员结构正常优化」。',{energy:20},{skip:true,close:2,job:'solo',skipReason:'停业并离职。',flags:['scan','quit_after_scan']}))],{when:s=>!solo(s)&&!closed(s)&&s.day>=5}),
 E('delay','财务说工资在走流程','发薪群里，所有人都发了问号。\n财务回：系统故障。\n红姐回：建议系统先吃饭。',[
 C('保留记录，要求明确结算时间','本班工资暂缓到账 · 记入应收款',s=>res('财务说下次统一结算，你把聊天记录和工资单都存好了。',{fame:1},{hold:true,flags:['pay_delay']})),
 C('暂停当晚工作，书面沟通','无本班收入 · 体力 +20',s=>res('你不是不配合工作，你只是在等待工资和工作建立联系。',{energy:20},{skip:true,skipReason:'暂停工作，沟通工资结算。',flags:['pay_delay']})),
 C('要求核对账目后辞职','本班工资暂缓 · 次日恢复个体户',s=>res('领班说咱们都是一家人。你说那也得把账算清楚。',{fame:2},{hold:true,job:'solo',flags:['pay_delay']}))],{when:s=>!solo(s)&&!closed(s)&&s.day>=4}),
 E('payback','工资终于到账',s=>`你保存的工资单总算派上用场。门店通知可以结算拖欠的 ${money(s.arrears)}。`,[
 C('核对账目，先收一部分',s=>`到账 ${money(Math.ceil(s.arrears*.65))} · 剩余继续应收`,s=>res('财务终于发来一个转账，比表情包实用多了。',{cash:Math.ceil(s.arrears*.65),fame:1},{recover:Math.ceil(s.arrears*.65),flags:['paid_back']})),
 C('收款后请姐妹吃饭',s=>`到账 ${money(Math.ceil(s.arrears*.65))} · −¥40 · 体力 +20`,s=>res('姐妹们一致同意，工资本来就是自己的，没必要感谢老板。',{cash:Math.ceil(s.arrears*.65)-40,energy:20},{recover:Math.ceil(s.arrears*.65),hong:1,flags:['paid_back'] }),s=>Math.ceil(s.arrears*.65)+s.cash>=40)
 ],{when:s=>s.arrears>0&&s.day>=5,priority:88}),
 E('rush','天降大客户','门口来了一位大客户，穿衣非常朴素，手机壳的四个角都碎了。\n领班看见他的会员卡，瞬间从方言切换到普通话。',[
 C('从容接待，不搞个人崇拜','本班必出 SSR 客卡 · 体力 −8',s=>res('大客户说他最喜欢的就是大家都把他当普通人。领班在旁边疯狂点头。',{energy:-8,fame:2},{force:'SSR',flags:['big_client']})),
 C('请同事一块接待','本班必出 SR 客卡 · 名声 +5',s=>res('姐妹们第一次体验到共同富裕的短暂瞬间。',{fame:5},{force:'SR',hong:1,li:1}))],{when:s=>!solo(s)&&!closed(s)&&s.district>=1&&s.day>=6,priority:0}),
 E('leader','领班开会：向行业标杆看齐','领班在白板上写了三个字：执行力。\n你等了四十分钟，发现会议内容只是重新解释这三个字。',[
 C('认真做笔记','名声 +3 · 体力 −9',s=>res('领班说你学习能力很强，并安排你明天写会议纪要。',{fame:3,energy:-9})),
 C('问问底薪能不能涨','名声 +1 · 体力 −4',s=>res('会议突然进入总结环节。',{fame:1,energy:-4})),
 C('申请今天休班','体力 +32 · 无本班收入',s=>res('你请假成功，领班把你从会议照片里裁了出去。',{energy:32},{skip:true,skipReason:'已请假。'}))],{when:s=>!solo(s)&&!closed(s)}),
 E('publicity','本店推出年度员工评选','员工大会上，老板说最佳员工奖品是「董事长亲笔签名」。\n你问有没有现金。主持人说下一位。',[
 C('参与评选','魅力 ≥ 9：名声 +4；否则 +1',s=>res(s.charm>=9?'你拿到了奖状，奖状相框需要自己购买。':'你获得了精神鼓励。',{fame:s.charm>=9?4:1,energy:-6})),
 C('不参赛，帮姐妹拉票','名声 +2 · 小丽关系提升',s=>res('小丽拿了奖，把奖状挂在员工更衣柜的门背后。',{fame:2},{li:2})),
 C('收工前吃完员工餐','体力 +15',s=>res('员工餐是本场大会唯一具有实际价值的奖品。',{energy:15}))],{when:s=>!solo(s)&&!closed(s)&&s.day>=4}),
 E('empty','全员空台，公主们开始斗地主','包厢没动静，领班一遍遍从走廊经过。\n小丽打出一对二：「谁要？」\n全场没人要，包括客人。',[
 C('斗地主，等待下班','无客卡，仅领当班底薪 · 体力 +8',s=>res('你输给了红姐五包纸巾。',{energy:8},{noCard:true,flags:['empty_shift']})),
 C('帮忙整理员工休息室','无客卡，仅领底薪 · 名声 +2',s=>res('领班表扬了你，还把整理休息室写进了你的岗位职责。',{fame:2},{noCard:true})),
 C('申请早点回去','休班 · 体力 +28 · 无工资',s=>res('你一路走回家，路上的共享单车都比店里忙。',{energy:28},{skip:true,skipReason:'提前休班。'}))],{when:s=>!solo(s)&&!closed(s)&&s.day>=3}),
 E('techface','亲妈不识，人脸识别罢工','你去取快递，屏幕说「非本人」。你又试了一遍，屏幕说「请勿使用他人照片」。\n店里的医美广告上写着：新的人生，从脸开始。',[
 C('给医美老板打电话','名声 +3 · 触发后续',s=>res('老板沉默两秒：「这是我们的典型成功案例。」',{fame:3},{flags:['face_fail']})),
 C('去人工窗口办理','体力 −8 · 名声 +1',s=>res('工作人员核对完成，说你确实是你本人。你感觉获得了哲学上的肯定。',{energy:-8,fame:1})),
 C('发个短视频：科技改变命运','名声 +5 · 触发走红线',s=>res('视频标题《我现在连我自己都高攀不起》。',{fame:5,energy:-8},{flags:['viral','face_fail']}))],{when:s=>s.tech>=3&&s.day>=4,priority:74}),
 E('ad','医美店缺一个活体广告牌','老板要拍术前术后对比。你看完排版，发现两张照片的主要区别是右边那个收了钱。',[
 C('签短期广告合同','+¥200 · 名声 +4',s=>res('你成了广告代言人。红姐看完海报说：这一看就很贵。',{cash:200,fame:4},{flags:['clinic_ad']})),
 C('坚持先看授权条款','+¥90 · 名声 +2',s=>res('老板第一次发现自己的顾客认识合同两个字。',{cash:90,fame:2})),
 C('不当模板，做自己','名声 +3 · 体力 +10',s=>res('老板立刻把「做自己」三个字放到下一版广告上。',{fame:3,energy:10}))],{when:s=>s.tech>=3&&s.day>=6,priority:68}),
 E('loan','医美销售的灵魂拷问','老板把镜子递给你：「你舍得给自己的梦想定价吗？」\n你看了一眼价签。梦想今天售价168。',[
 C('付全款，买个自信','−¥168 · 魅力 +6 · 科技 +2',s=>res('镜子里的你已经快需要一个新的身份证头像。',{cash:-168,charm:6,tech:2,energy:-10}),s=>s.cash>=168),
 C('不买，余额也是颜值','名声 +2',s=>res('销售说你还不够爱自己。你说你比较爱自己的余额。',{fame:2})),
 C('只和老板拍合照','名声 +1 · 魅力 +1',s=>res('你们的合照看起来像一款脸部滤镜的两个版本。',{fame:1,charm:1}))],{when:s=>s.day>=4}),
 E('rent','房东来收租了','房东说他最近经济压力很大，三套房子的贷款都快还不上了。\n你说自己也有压力。\n他说那咱们互相理解一下，你先转账。',[
 C('交房租','−¥65 · 体力 +6',s=>res('房东收完钱，朋友圈发了一条「自律的人生」。',{cash:-65,energy:6})),
 C('协商延期，先付一部分','−¥35 · 名声 −1',s=>res('你们进行了友好的民事协商，房东终于肯先走了。',{cash:-35,fame:-1})),
 C('找姐妹聊聊，还是先付','−¥65 · 体力 +12 · 名声 +1',s=>res('姐妹群里所有人都发表了关于房东的独立见解。',{cash:-65,energy:12,fame:1},{hong:1}))],{when:s=>s.day>=4}),
 E('lottery','格子衫哥的人生规划','老熟客说他有一个宏大的计划：今天买彩票，明天退休，后天回老家修别墅。\n他问你信不信。',[
 C('信，你以后可是某总','名声 +1 · 埋下后续',s=>res('他认真记下了你的祝福，甚至把你备注成事业贵人。',{fame:1},{flags:['lottery_kind']})),
 C('先把花呗还了再说','名声 +1 · 埋下后续',s=>res('他沉默片刻，说你这种人不懂长期主义。',{fame:1},{flags:['lottery_mock']})),
 C('我也祝自己财务自由','体力 +5',s=>res('两个人对着街口的福彩广告进行了三秒钟的精神富裕。',{energy:5},{flags:['lottery_kind']}))],{when:s=>s.day>=2}),
 E('lottery2','老熟客中了彩票','格子衫哥再出现的时候，格子衫仍然是那件，只是手腕上多了一个非常巨大的手表。',[
 C('哟，某总','过去的态度决定红包',s=>has(s,'lottery_kind')?res('「当初你是唯一信我的人。」他请全街喝奶茶，并给你一个感谢红包。',{cash:300,fame:3},{flags:['lottery_reward']}):res('他给你看了一眼余额，然后把手机锁屏。',{cash:10,fame:1})),
 C('提醒他先存一点钱','名声 +3',s=>res('他沉思之后把自己的别墅规划缩小成了一套房。',{fame:3})),
 C('求财运，不求他','体力 +8',s=>res('你摸了摸他的手表，完成了一次民间转运仪式。',{energy:8}))],{when:s=>s.day>=7&&(has(s,'lottery_kind')||has(s,'lottery_mock')),priority:76}),
 E('host','牛郎店·角色反转','你终于到了万o广场，红姐发来一张店铺促销海报。你决定体验一次消费者的生活。\n少爷整齐地站成一排，经理笑着问：「姐，今天是放松还是谈心？」\n你忽然意识到自己成了甲方。',[
 C('点一杯水，听听打工人故事','−¥90 · 名声 +3 · 体力 +15',s=>res('一桌人聊到劳动合同，少爷们差点现场成立读书会。',{cash:-90,fame:3,energy:15},{flags:['host_visit']}),s=>s.cash>=90),
 C('公主请买单','−¥260 · 体力 +35 · 名声 +4',s=>res('你结账时面不改色，回家后连计算器都不敢打开。',{cash:-260,energy:35,fame:4},{flags:['host_visit','host_big']}),s=>s.cash>=260),
 C('把消费降级到楼下奶茶','−¥18 · 体力 +12',s=>res('少爷很失落，奶茶店很高兴。',{cash:-18,energy:12},{flags:['host_visit']}),s=>s.cash>=18)],{when:s=>s.district===2&&s.cash>=18,priority:81}),
 E('host2','少爷的情绪价值售后','牛郎店给你发消息：「姐，想你啦。」\n你仔细一看，消息后面附了一张促销海报。',[
 C('姐也想你们的打折活动','名声 +3 · 体力 +5',s=>res('对方回复：姐真幽默。随后又发了张海报。',{fame:3,energy:5})),
 C('不回，做人要有职业边界','体力 +12',s=>res('你在自己身上实践了一次健康的消费者保护。',{energy:12})),
 C('把促销海报发给红姐','名声 +2',s=>res('红姐看了一眼价格：「还是猪脚饭提供的情绪价值稳定。」',{fame:2},{hong:1}))],{when:s=>s.district===2&&has(s,'host_visit'),priority:66}),
 E('boss','万o广场的高净值人群','一个穿着拖鞋的姐姐和一个穿着昂贵西装的男人同时进店。西装男一直在谈现金流。\n拖鞋姐直接刷了卡。',[
 C('认真接待，不以穿着论英雄','本班必出 SSR · 名声 +2',s=>res('姐姐说「你倒是比那些讲格局的实在」。',{fame:2},{force:'SSR'})),
 C('让同事也来认识一下','本班 SR · 名声 +5',s=>res('大家一致决定以后再也不根据鞋子的价格判断一个人的钱包。',{fame:5},{force:'SR',li:1}))],{when:s=>s.district===2&&!solo(s)&&!closed(s)&&s.day>=9}),
 E('k歌','大哥别摸了唱一会儿吧','包厢里大哥的手不太安分。你挡开他的手，把麦克风递过去：「大哥别摸了，唱一会儿吧。」他看着点歌屏，开始聊自己喜欢什么歌。',[
 C('打开点歌台','根据客人特点选歌',s=>res('进入点歌环节。',{},{nextEvent:'song_'+SONGS[rand(s,0,SONGS.length-1)].id}))],{when:s=>['ktv','biz'].includes(s.job)&&!closed(s),repeat:true,priority:82}),
 E('hairjob','一剪没的客户说随便','客人要求「随便剪剪」。老板非常认真地执行了随便。客人照完镜子，说自己下个月要出国。',[
 C('帮忙安抚，安排售后','名声 +3 · 体力 −5',s=>res('你用十分钟让客户和自己新的发际线达成和解。',{fame:3,energy:-5})),
 C('替客人打电话请老板负责','名声 +2 · 体力 +6',s=>res('老板说：这是一款有态度的发型。你把原话转述给了客户。',{fame:2,energy:6}))],{when:s=>s.job==='hair'&&!closed(s)}),
 E('footjob','金盆洗脚的企业文化','老板宣布今日口号：「金盆洗脚，明天更好！」\n员工集体跟读三次，隔壁面馆老板听见都进来问有没有优惠。',[
 C('当一天优秀员工','名声 +3 · 体力 −10',s=>res('你拿到了优秀员工贴纸一张，贴纸成本两毛。',{fame:3,energy:-10})),
 C('举手问能不能取消晨会','名声 +1 · 体力 +7',s=>res('老板说建议很好，明天开会专门讨论。',{fame:1,energy:7}))],{when:s=>s.job==='foot'&&!closed(s)}),
 E('closed','门店还是没开','你问领班什么时候恢复营业。领班发来一张群通知截图，内容和昨天一模一样。',[
 C('安心休息','休班 · 体力 +35',s=>res('今日完成的主要工作是等待。',{energy:35},{skip:true,skipReason:'门店停业中。'})),
 C('办理离职手续','休班 · 次日切回个体户',s=>res('你收好自己的工资单，结束了这一段劳动关系。',{energy:22},{skip:true,job:'solo',skipReason:'停业期间办理离职。'}))],{when:s=>!solo(s)&&closed(s),repeat:true,priority:130}),
 E('tired','你在工位上修仙','你的肉体到岗了，灵魂正在出租屋里睡觉。\n体力不足的你突然理解了为什么人类需要周末。',[
 C('今天休班，命比钱贵','体力 +45 · 本班零收入',s=>res('你睡得非常扎实，梦里也没给老板回消息。',{energy:45},{skip:true,skipReason:'健康休班。'})),
 C('先补觉再决定','体力 +25 · 低强度班次，客卡收益减半',s=>res('一觉醒来，你终于从一具移动的工牌恢复成了人。',{energy:25},{mult:.5,energyShift:8}))],{when:s=>s.energy<=18,repeat:true,priority:135}),
 E('burnout','精神状态：勿扰模式','你看着工作群的99+消息，突然不想回任何一个。红姐说：「今天人先下班，钱明天再说。」',[
 C('关手机，休班一天','精神 +30 · 体力 +20 · 无收入',s=>res('你把所有群都设成免打扰。今天最成功的一笔投资是睡眠。',{mind:30,energy:20},{skip:true,skipReason:'健康休班。'})),
 C('请姐妹陪你吃顿饭','−¥25 · 精神 +40 · 体力 +10 · 休班',s=>res('没人聊业绩，大家一起吃完一顿热饭。',{cash:-25,mind:40,energy:10},{skip:true,skipReason:'健康休班。',hong:1}),s=>s.cash>=25)],{repeat:true}),
 E('broke','余额申请破产保护','你的余额已经不太像一个数字了，更像数学题里等待填入的负号。\n红姐给你发了一张猪脚饭照片。',[
 C('收下姐妹的饭，继续生活','体力 +22 · +¥35',s=>res('红姐给你打了三十五块钱，说等你发财了请她吃烤串。',{energy:22,cash:35},{hong:1})),
 C('今天休息，整理账本','体力 +35 · 无班次收入',s=>res('你发现最贵的东西不是生活，而是你幻想中的生活。',{energy:35},{skip:true,skipReason:'休班理账。'}))],{when:s=>s.cash<0,repeat:true,priority:115}),
 E('bag','假包遇到真包','一位姐姐拿着和你一模一样的名牌包。你花了八十，她花了八万。\n两个人同时开始研究对方的包。',[
 C('夸她选款有品位','名声 +2 · 魅力 +1',s=>res('她也夸你很有品位。你们完成了一次跨越阶层的审美交流。',{fame:2,charm:1})),
 C('认真研究品牌溢价','名声 +3',s=>res('你的结论是装一百块现金的时候，两只包功能完全相同。',{fame:3})),
 C('赶紧把钱收好','体力 +8',s=>res('你的包里最珍贵的不是包，而是里面的钱。',{energy:8}))],{when:s=>s.day>=3}),
 E('taxi','打车遇到前老板','司机问你最近在哪里发财。你刚要回答，突然认出这是以前给你开会的领班。',[
 C('原来大家都在灵活就业','名声 +2 · 体力 +8',s=>res('你们讨论了从企业文化到平台抽成的进化史。',{fame:2,energy:8})),
 C('师傅，能不能别走远路','体力 +12',s=>res('他哈哈一笑，给你少收了五块钱。',{cash:5,energy:12}))],{when:s=>s.district>=1}),
 E('richlie','某总的商业计划','一个自称做投资的大哥说能带你一起做事业，打开PPT的第一页是「万亿蓝海」。第二页是他的收款码。',[
 C('谢谢某总，拒绝预付投资','名声 +2 · 体力 +5',s=>res('你问他能不能先投他自己。他说格局不够的人看不到机会。',{fame:2,energy:5})),
 C('把PPT发给红姐鉴赏','名声 +3 · 红姐关系改善',s=>res('红姐回复：连我卖假睫毛的都没这么敢吹。',{fame:3},{hong:1})),
 C('建议他去打螺丝体验人生','名声 +1',s=>res('某总说自己以前也是从基层做起来的。你问具体做过什么，他看了看表。',{fame:1}))],{when:s=>s.district>=1}),
 E('landlord','退租时的七宗罪','房东检查房间，说墙上有个以前就有的钉眼，地砖上有你留下的呼吸痕迹。',[
 C('拿入住照片，正常协商','+¥75 · 名声 +2',s=>res('你拿回了押金。房东朋友圈发文：人心不古。',{cash:75,fame:2})),
 C('把经过写成吐槽','名声 +4 · 体力 −5',s=>res('评论区人人都在分享自己的押金故事。',{fame:4,energy:-5})),
 C('先吃饭，回头处理','体力 +15',s=>res('你不能控制房东的人格，但可以控制今天的碳水。',{energy:15}))],{when:s=>s.district>=1}),
 E('union','姐妹群的周末研讨会','群公告：禁止互抢工位，禁止造谣，禁止在别人刚睡着时发60秒语音。\n最后一条由红姐本人违反。',[
 C('担任调解员','名声 +4 · 体力 −8',s=>res('你用了二十分钟总结问题，红姐用三秒钟总结了你。',{fame:4,energy:-8},{hong:1,li:1})),
 C('发奶茶券庆祝和平','−¥30 · 体力 +12 · 关系提升',s=>res('和平维持到大家开始讨论谁拿到了最大杯。',{cash:-30,energy:12},{hong:2,li:2}),s=>s.cash>=30),
 C('把群静音','体力 +18',s=>res('这个世界的音量终于降低了百分之八十。',{energy:18}))],{when:s=>has(s,'union')||s.hong>=3||s.li>=2}),
 E('dinner','今日份员工餐是空气炸锅','老板发群消息：公司新购置空气炸锅一台，今后大家都能享受健康的生活方式。\n今天员工餐只有空气，没有炸锅。',[
 C('自带猪脚饭','−¥22 · 体力 +22',s=>res('你用自己的钱实现了公司倡导的健康生活。',{cash:-22,energy:22}),s=>s.cash>=22),
 C('向领班反映','名声 +2 · 体力 +5',s=>res('领班发来一个抱抱表情，让你先克服一下。',{fame:2,energy:5})),
 C('和姐妹拼单','−¥12 · 体力 +15 · 关系提升',s=>res('你们用团购达成了微型共同富裕。',{cash:-12,energy:15},{li:1}),s=>s.cash>=12)],{when:s=>!solo(s)&&!closed(s)}),
 E('soloRich','全村唯一的神秘大哥','街边停下一辆车，窗户缓缓降下。你以为是来问路的，结果对方掏出一张金灿灿的会员卡。\n红姐在远处露出了看见拆迁公告的表情。',[
 C('平常心，正常接待','本班必出 SR；名声 ≥ 12 时 SSR',s=>res('对方觉得你说话很实在，夸你有专业素养。',{fame:2},{force:s.fame>=12?'SSR':'SR'})),
 C('喊姐妹来帮忙','本班 R · 名声 +4 · 关系提升',s=>res('你们一致认为今晚最好的生意是交情。',{fame:4},{force:'R',hong:1,li:1}))],{when:s=>solo(s)&&s.day>=5}),
 E('indie_gift','直播间空降榜一大佬','开播半天，在线人数终于超过了你微信未读消息的数量。\n一个叫「人生如茶」的账号连送了几个虚拟礼物。弹幕：姐，拿到结果了！',[
 C('感谢榜一，继续直播','打赏 +¥55 · 名声 +2',s=>res('你终于知道了直播间里除了你和机器人，还有活人。平台结算完，你的余额多了五十五。',{cash:55,fame:2,energy:-5},{indie:2})),
 C('礼貌感谢，不加班','打赏 +¥25 · 名声 +1',s=>res('你感谢完就下播了。榜一说下次见，房东说今晚见。',{cash:25,fame:1},{indie:2}))],{when:s=>solo(s)&&s.indie===1&&s.day>=2,priority:90}),
 E('xz_meet','东方魅力的气质姐','新来的同事叫小支。她说话轻声细语，头发永远很整齐，连在员工休息室吃泡面都像在参加茶会。\n红姐看了她半天，问你：「她是不是从隔壁艺术学院下班过来的？」',[
 C('和她打个招呼','结识小支 · 名声 +1',s=>res('小支笑了笑，说很喜欢你今天的衣服。你觉得在这儿遇到这样的人不容易。',{fame:1},{flags:['xz_met'],xzMet:s.day})),
 C('各干各的，保持同事关系','结识小支',s=>res('她把休息室的门替你扶了一下。你们没有多聊。',{},{flags:['xz_met'],xzMet:s.day}))],{when:s=>s.job==='club'&&!closed(s)&&s.day<=DAYS-2,priority:90}),
 E('xz_offer','小支：有个私活','散场前，小支找到你。她说外面有个临时工作，问你愿不愿意一起去。\n「就我们两个人。」\n她笑起来还是那么有气质。',[
 C('跟小支一起去','离开夜总会 · 未知遭遇',s=>res('你答应了小支。',{},{nextEvent:'xz_trap',flags:['xz_accepted']})),
 C('谢邀，今晚只想下班','拒绝邀约 · 保持正常班次',s=>res('小支没有坚持。她道了声晚安，你回到员工休息室。',{mind:3},{flags:['xz_refused']}))],{when:s=>s.job==='club'&&!closed(s)&&has(s,'xz_met')&&s.day>s.xzMet&&s.day<DAYS,priority:120}),
 E('xz_trap','气质姐的另一面','到了地方，你才发现事情不对。小支拿出绳子，企图绑住你。你明白所谓的私活根本不存在。',[
 C('反抗，设法脱身',s=>`战力判定：${s.power}/16 · 胜负决定命运`,s=>s.power>=16?res('你打倒了小支，逃到安全的地方并报警。直到回家，你才想起她第一次见你时夸过你的衣服。',{energy:-35,mind:-30,fame:4},{skip:true,skipReason:'离开危险现场，今晚休班。',flags:['xz_survived']}):res('你没能逃出去。次日，工作群里有人问你是不是辞职了。你的头像再也没有亮起来。',{mind:-20},{skip:true,skipReason:'本班未能结算。',end:'missing'}))],{when:s=>false,priority:0}),
 E('xz_rumor','姐妹群：重磅新闻','群里突然都在转发一则新闻：夜总会里曾藏着一名杀人犯。小支的名字出现在了消息里。\n红姐发来一条语音：「你前几天是不是跟她很熟？」',[
 C('还好那天没去','精神 −8 · 解锁传闻',s=>res('你重新看了一眼那条没有赴约的聊天记录，关掉手机。',{mind:-8},{flags:['xz_rumor']})),
 C('跟姐妹确认平安','精神 +3 · 名声 +1',s=>res('那晚姐妹群里没有人发业绩截图，大家只互相报了平安。',{mind:3,fame:1},{flags:['xz_rumor']}))],{when:s=>has(s,'xz_refused')&&s.day>(s.last.xz_offer||0),priority:110}),
 E('gray_meet','灰灰男：你叫我灰哥就行','来了个穿得很普通的男人，手机倒是从来没停止振动。\n有人说他做灰产，问具体干什么，领班只回了句：「别问我，我也不知道。」\n他给自己起了个外号，灰灰男。',[
 C('聊天，看看他人怎么样','好感 +2 · 结识灰灰男',s=>res('他没给你看账户余额，倒是给你看了他家猫的视频。猫比他本人更像正经人。',{fame:1},{gray:2,grayMet:s.day,flags:['gray_met']})),
 C('保持距离，专心上班','不发展关系',s=>res('他问你是不是话很少。你说下班后话比较多，主要跟房东说。',{},{flags:['gray_declined']}))],{when:s=>highJob(s)&&s.day<=DAYS-2,priority:90}),
 E('gray_proposal','灰灰男：要不要拿个大结果','灰灰男今天没穿平时的衣服。他说想结束这段不着调的生活，也想和你认真过日子。\n他拿出一枚戒指。\n姐妹群里，红姐已经打好了八个字：恭喜公主，拿到结果。',[
 C('答应结婚，结束夜班生涯','达成婚姻结局 · 虚构彩礼 ¥8,888',s=>res('你领了证，也收到了结婚礼金。领班问你什么时候回来上班。你把群昵称改成了「已下班」。',{cash:8888,mind:25},{skip:true,skipReason:'结束夜班生涯。',end:'married'})),
 C('不结婚，继续自己的生活','保持自由 · 名声 +2',s=>res('你没有接受戒指。红姐撤回了那条还没发出去的朋友圈。',{fame:2,mind:5},{flags:['gray_declined']}))],{when:s=>highJob(s)&&has(s,'gray_met')&&!has(s,'gray_declined')&&s.gray>=6&&s.day>=s.grayMet+2,priority:130}),
 E('final','今晚是最后一班','三十天过去了，街口的路灯还亮着，领班还在发群公告。\n你的余额、脸、朋友圈，已经和第一天不太一样。',[
 C('上完这班，明天开始新生活','正常结算 · 名声 +2',s=>res('你对镜子里的自己说：公主，下班。',{fame:2})),
 C('今天不营业，给自己放个假','休班 · 体力 +40',s=>res('你关了手机，在还没天亮的时候就回到了家。',{energy:40},{skip:true,skipReason:'最后一天自主休班。'}))],{when:s=>s.day===DAYS,priority:100}),
 E('ordinary','夜班日常',s=>solo(s)?'你到街口报到。路灯依然免费，房租依然收费。':'领班发来一句「家人们，加油」。你已经在工位上，等着今天的结算。',[
 C('正常营业','按本班规则结算',s=>res('今天没什么大事发生，但日子总得过。')),
 C('少上一会儿','客卡收益减半 · 体力 +15',s=>res('你决定把一点时间还给自己。',{energy:15},{mult:.5,energyShift:6})),
 C('休班','体力 +32 · 无班次收入',s=>res('今天的最大成就是没有把自己累坏。',{energy:32},{skip:true,skipReason:'主动休班。'}))],{repeat:true,fallback:true})
];
let events=[],EV={};
// Story queue: chance controls early appearance, never the overdue guarantee.
// Crisis shifts do not count as available story slots. If several are overdue,
// the longest-waiting one wins; the others retain their place.
function storyQueue(s,eligibleEvents){
 const q=s.storyQueue??={};const active=new Set(eligibleEvents.map(e=>e.id));
 for(const id of Object.keys(q))if(!active.has(id))delete q[id];
 for(const e of eligibleEvents){let v=q[e.id]??={count:0,first:s.day,last:0};q[e.id]=v;if(v.last!==s.day){v.count++;v.last=s.day;}}
 return eligibleEvents.filter(e=>q[e.id].count>=Math.max(1,e.maxWait||3)).sort((a,b)=>q[b.id].count-q[a.id].count||q[a.id].first-q[b.id].first||(b.priority||0)-(a.priority||0)||a.id.localeCompare(b.id));
}
function pickEvent(s){
 const available=e=>!!e&&e.enabled!==false&&(!e.when||e.when(s))&&e.choices.some(c=>c.ok(s));
 const eligible=(id,gap=2)=>s.day-(s.last[id]??-100)>=gap;
 const possible=e=>available(e)&&!e.opening&&!e.dayMessage&&!e.afterActions?.length&&(e.repeat?eligible(e.id,e.cooldown??DATA.settings.repeatCooldown??4):!s.seen.includes(e.id));
 const chances=new Map();const chance=e=>{if(!e||e.chance===undefined||e.chance===100)return true;if(!chances.has(e.id))chances.set(e.id,rng(s)*100<e.chance);return chances.get(e.id)};
 const get=id=>EV[id];const specialAvailable=id=>{let e=get(id);return available(e)&&(e.repeat||!s.seen.includes(id));};
 const choose=arr=>{if(!arr.length)return get('ordinary');let n=rng(s)*arr.reduce((a,e)=>a+(e.weight??1),0);for(const e of arr){n-=e.weight??1;if(n<0)return e;}return arr[arr.length-1];};
 // Livestream gifts are dispatched immediately after a livestream action, outside the night pool.
 if(s.day===1){const openings=events.filter(e=>e.opening&&available(e)&&!s.seen.includes(e.id)&&chance(e));return openings.length?choose(openings):get('first');}
 if(!solo(s)&&closed(s))return get('closed');
 if(s.energy<=12)return get('tired');
 if(s.mind<=14)return get('burnout');
 // T0 Health Emergencies: untreated cosmetic infection (>=3d), overdue PEP symptom onset (>=2d), or forced checkup (>=5d)
 const hh=ensureHealth(s);
 if(hh.cosmetic==='infected'&&hh.cosmeticDays>=3&&EV.health_cosmetic_er)return get('health_cosmetic_er');
 if(hh.pep==='overdue'&&hh.pepDays>=2&&!hh.pepSymptomSeen&&EV.health_pep_symptom)return get('health_pep_symptom');
 if((hh.pep==='overdue'||hh.pep==='symptomatic')&&hh.pepDays>=5&&EV.health_pep_result){s._pepPos=rng(s)<(hh.pep==='symptomatic'?0.45:0.30)?1:0;return get('health_pep_result');}
 // A newly entered venue introduces its unique people before ordinary business interruptions.
 if(DATA.settings.venueIntroPriority!==false&&highJob(s)){
   const intro=events.filter(e=>e.venueIntro&&possible(e));
   const exclusive=intro.filter(e=>e.id!=='gray_meet');
   if(exclusive.length||intro.length)return choose(exclusive.length?exclusive:intro);
 }
 const serials=events.filter(e=>e.serial&&possible(e)).sort((a,b)=>(b.priority||0)-(a.priority||0)||a.id.localeCompare(b.id));
 if(serials.length)return serials[0];
 let risk=risks(s),r=rng(s),raidId=solo(s)?'scan':'raid';
 const lastRaid=Math.max(s.last.scan??-100,s.last.raid??-100);
 if(s.day>=3&&s.day-lastRaid>=Math.max(1,DATA.settings.raidCooldown??7)&&eligible(raidId,get(raidId)?.cooldown??7)&&r<risk.raid&&specialAvailable(raidId)&&chance(get(raidId)))return get(raidId);
 if(!solo(s)&&s.day>=4&&eligible('delay',get('delay')?.cooldown??2)&&r>=risk.raid&&r<risk.raid+risk.delay&&specialAvailable('delay')&&chance(get('delay')))return get('delay');
 if(s.arrears>0&&s.day-s.arrearsSince>=3&&eligible('payback',get('payback')?.cooldown??3)&&rng(s)<.35&&specialAvailable('payback')&&chance(get('payback')))return get('payback');
 const karaoke=get('k歌');
 if(possible(karaoke)&&chance(karaoke)&&!s.seen.includes('k歌'))return karaoke;
 const reserved=new Set(['scan','raid','delay','payback','first','closed','tired','burnout','broke','final','ordinary','indie_gift']);
 const stories=events.filter(e=>!reserved.has(e.id)&&e.schedule==='story'&&possible(e));
 const due=storyQueue(s,stories);if(due.length)return due[0];
 const early=['street_bag','street_harass'].map(get).filter(e=>e&&possible(e)&&chance(e));
 if(early.length&&rng(s)<.28)return choose(early);
 const offer=stories.filter(e=>e.recruit&&chance(e));if(offer.length&&rng(s)<.65)return choose(offer);
 if(possible(karaoke)&&chance(karaoke)&&rng(s)<(DATA.settings.karaokeChance??48)/100)return karaoke;
 const plot=stories.filter(e=>!e.recruit&&chance(e));if(plot.length&&rng(s)<.70)return choose(plot);
 if(s.day===DAYS)return get('final');
 if(s.cash<0&&eligible('broke',3)&&rng(s)<.35&&specialAvailable('broke')&&chance(get('broke')))return get('broke');
 let pool=events.filter(e=>!e.fallback&&!reserved.has(e.id)&&possible(e)&&e.id!=='k歌'&&chance(e));
 // Exhaust unseen content before repeatables.
 const unseen=pool.filter(e=>!s.seen.includes(e.id));
 if(unseen.length){const urgent=unseen.filter(e=>(e.priority||0)>=65);return choose(urgent.length&&rng(s)<.42?urgent:unseen);}
 if(pool.length)return choose(pool);
 return get('ordinary');
}
// Narrative-only slices use a separate deterministic random stream so reading
// them cannot alter the job/customer RNG or the player's resources.
function pickAmbient(s){
 if(s.forcedEnd)return null;
 const seen=s.ambientSeen??=[];if(s.ambientDay===s.day)return null;s.ambientDay=s.day;
 const list=(DATA.ambient||[]).filter(a=>a.enabled!==false&&!seen.includes(a.id)&&conditionsPass(s,a.conditions));
 let seed=(s.seed^Math.imul(s.day,2654435761)^0x42cafe11)>>>0;
 const roll=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 if(!list.length||roll()*100>=(DATA.settings.ambientChance??75))return null;
 const pool=list.filter(a=>roll()*100<(a.chance??100));if(!pool.length)return null;
 let n=roll()*pool.reduce((x,a)=>x+(a.weight??1),0),a=pool.at(-1);
 for(const c of pool){n-=c.weight??1;if(n<0){a=c;break;}}
 seen.push(a.id);return {id:a.id,title:a.title,body:a.body};
}
function mindForEvent(id,i,o,s){
 if(id==='burnout'||o.e.mind!==undefined)return o.e.mind||0;
 const custom={scan:[-8,-5],raid:[-14,-17],delay:[-13,-9,-15],payback:[14,19],hairpull:[-12,3,5],rent:[-8,-12,-3],empty:[-7,-6,4],live:[-5,-8,7],live2:[-10,-7,12],host:[14,25,7],host2:[-4,7,4],hongmeal:[13,10,5],honghelp:[10,12],li:[-8,5,5],broke:[5,-5],tired:[14,7],closed:[4,0],ordinary:[0,5,10],first:[-6,3,5]};
 if(custom[id]?.[i]!==undefined)return custom[id][i];
 if(id==='hairpull'&&i===0)return s.power>=8?-4:-14;
 let energy=o.e.energy||0;return clamp(Math.round(energy*.3),-8,12);
}
function dayHint(a,s){if(a.id==='gray_date'&&grayPending(s))return '联系他 · 若见面才扣 ¥50';let m=a.customMind??mindForAction(a.id,s);return a.hint+(m?` · 精神 ${m>0?'+':''}${m}`:'');}
function eventMindHint(e,c,i,s){let h=txt(c.hint,s);if(e.id==='burnout'||!c.ok(s))return h;let copy=JSON.parse(JSON.stringify(s)),o=c.fn(copy),m=mindForEvent(e.id,c.legacyIndex??i,o,copy);return h+(m?` · 精神 ${m>0?'+':''}${m}`:'');}

// The original slot IDs are retained for save compatibility. They now mean morning and afternoon.
const dayCapacity=s=>s.district>=1?2:1;
const mainUsed=s=>(s.dayActions||[]).some(x=>x.slot==='main');
const freeUsed=s=>(s.dayActions||[]).some(x=>x.slot==='free');
const dayStage=s=>s.phase!=='day'?'done':!mainUsed(s)?'main':s.district>=1&&!freeUsed(s)?'free':'done';
const dayRemaining=s=>dayStage(s)==='main'?dayCapacity(s):dayStage(s)==='free'?1:0;
// One development/career action per day, in either time slot. Leisure is not subject to that quota.
function majorAction(a){if(['rest','meal','walk_free','network','pep_med','pep_test','cosmetic_hosp','cosmetic_black','cosmetic_clean'].includes(a.id))return false;if(a.id==='move'||a.id.startsWith('join_')||a.id.startsWith('indie_')||['power','look','tech','stream','solo','quit','shiftprep'].includes(a.id))return true;return a.slot==='main'||(a.slot==null&&!['日常','消费','人物关系'].includes(a.group));}
function usedMajor(s){return (s.dayActions||[]).some(x=>x.major??majorAction(DATA.customActions?.find(a=>a.id===x.id)||DATA.actions?.find(a=>a.id===x.id)||{id:x.id}));}
const canUseMain=s=>dayStage(s)!=='done'&&!usedMajor(s);
function readyDayMessages(s){return events.filter(e=>e.dayMessage&&e.enabled!==false&&e.when(s)&&e.choices.some(c=>c.ok(s))&&!s.seen.includes(e.id)).sort((a,b)=>b.priority-a.priority);}
function finishDay(s){
 // Final invitations are guaranteed daytime messages, not night-pool competitors.
 // Cap to one dayMessage per day so late-game milestones do not chain back-to-back.
 if(!s.dayLinkedEvent&&s.dayMessageDay!==s.day){const message=readyDayMessages(s)[0];if(message){s.dayMessageDay=s.day;s.event=message.id;s.phase='dayextra';s.dayMessage=true;s.dayExtraResume='night';s.dayExtraSlot=s.dayActions?.at(-1)?.slot||'main';s.awaitDayExtra=true;delete s.awaitNight;return true;}}
 delete s.dayMessage;let e=s.dayLinkedEvent&&EV[s.dayLinkedEvent]?EV[s.dayLinkedEvent]:pickEvent(s);delete s.dayLinkedEvent;s.event=e.id;s.phase=e.id==='indie_gift'?'dayextra':'night';if(s.phase==='night')s.awaitNight=true;else delete s.awaitNight;return true;}
function skipFree(s){if(dayStage(s)!=='free')return false;delete s.dayExtraReceipt;s.freeSkipped=true;return finishDay(s);}
function maybeDayGift(s,id,stage){
 const eligible=e=>e&&e.enabled!==false&&e.when(s)&&e.choices.some(c=>c.ok(s))&&(e.repeat?s.day-(s.last[e.id]??-100)>=(e.cooldown||4):!s.seen.includes(e.id));
 const rolls=e=>e.chance>=100||rng(s)*100<e.chance;
 let e=null;const gift=EV.indie_gift;
 if(['stream','indie_content'].includes(id)&&s.day>1&&eligible(gift)&&rolls(gift))e=gift;
 if(!e){const pool=events.filter(v=>v.afterActions?.includes(id)&&eligible(v)).sort((a,b)=>(b.priority||0)-(a.priority||0));e=pool.find(rolls);}
 if(!e)return false;
 s.dayExtraResume=dayStage(s)==='free'?'day':'night';s.dayExtraSlot=stage;s.event=e.id;s.phase='dayextra';s.awaitDayExtra=true;return true;
}
/* NS_V10_13 */
/* NS_V10_16: fictional game finance and venue rank. All persistent data stays in the existing save. */
const financeRules=()=>{
 const c=DATA.settings.finance||{},n=(k,d,min,max)=>Number.isFinite(c[k])?clamp(c[k],min,max):d;
 return {sisterRelation:Math.round(n('sisterRelation',3,0,15)),sisterPenalty:Math.round(n('sisterPenalty',2,0,15)),sisterLimit:Math.round(n('sisterLimit',450,1,5000)),microLimit:Math.round(n('microLimit',700,1,5000)),microRate:n('microRate',2,0,20),microTerm:Math.round(n('microTerm',7,1,30))};
};
const loanList=s=>Array.isArray(s.loans)?s.loans:[];
const loanBalance=l=>Math.max(0,Number(l.principal)||0)+Math.max(0,Number(l.interest)||0);
const debtBalance=s=>loanList(s).reduce((a,l)=>a+loanBalance(l),0);
const loanOverdue=s=>loanList(s).some(l=>l.source==='micro'&&loanBalance(l)>0&&s.day>l.dueDay);
const netWorth=s=>s.cash-debtBalance(s);
const ringFee=()=>Math.round(clamp(Number.isFinite(DATA.settings.ringFee)?DATA.settings.ringFee:35,0,500));
const ringRank=s=>has(s,'ring_black')?2:has(s,'ring_orange')?1:0;
const ringNames=['红环·新人','橙环·资深员工','黑环·门店红牌'];
const bizShifts=s=>(s.history||[]).filter(h=>h.bizShift===true).length;
const bizServed=s=>(s.history||[]).filter(h=>h.bizShift===true&&!!h.card&&!h.rejected).length;
const bizLastEmpty=s=>{const h=s.history?.at(-1);return !!(h?.bizShift&&!h.card);};
function loanTick(s){let total=0;for(const l of loanList(s)){if(l.source!=='micro'||!loanBalance(l))continue;const days=Math.max(0,s.day-(l.lastDay??l.day));if(!days)continue;const fee=Math.ceil(l.principal*l.rate/100)*days;l.interest+=fee;l.lastDay=s.day;total+=fee;}return total;}
function financeOptions(s){
 if(s.phase!=='result'||s.forcedEnd&&s.forcedEnd!=='insolvent')return [];
 const rules=financeRules(),loans=loanList(s),opts=[];
 if(s.cash<0&&s.day<DAYS){
  const needed=Math.max(-s.cash+livingCost(s),[120,220,350][s.district]);
  for(const source of ['hong','li','micro']){
   if(loans.some(l=>l.source===source))continue;
   const micro=source==='micro',npc=DATA.npcs.find(n=>n.id===source);
   if(!micro&&(!npc||!knownNpc(s,npc)||relation(s,source)<rules.sisterRelation))continue;
   const amount=Math.min(needed,micro?rules.microLimit:rules.sisterLimit);
   if(amount<=0)continue;
   opts.push({id:'borrow:'+source,kind:'borrow',source,amount,title:micro?'借一笔小贷':'向'+npc.name+'借钱',hint:micro?`到账 ${money(amount)} · 每日按剩余本金计息 ${rules.microRate}%（游戏数值） · ${rules.microTerm}天到期`:`到账 ${money(amount)} · 无息 · ${npc.name}好感 −${rules.sisterPenalty}`});
  }
 }
 if(s.cash>0){for(const l of loans){const amount=Math.min(Math.floor(s.cash),loanBalance(l));if(amount<=0)continue;const title=l.source==='micro'?'小贷':DATA.npcs.find(n=>n.id===l.source)?.name||'姐妹';opts.push({id:'repay:'+l.source+':'+amount,kind:'repay',source:l.source,amount,title:'还'+title+' '+money(amount),hint:amount===loanBalance(l)?'一次还清':'部分偿还，先还利息'});if(amount>100)opts.push({id:'repay:'+l.source+':100',kind:'repay',source:l.source,amount:100,title:'先还'+title+' ¥100',hint:'保留其余现金'});}}
 return opts;
}
function financeAct(s,id){const opt=financeOptions(s).find(x=>x.id===id);if(!opt)return false;const rules=financeRules();let change=0;
 if(opt.kind==='borrow'){
  const micro=opt.source==='micro';const l={source:opt.source,day:s.day,lastDay:s.day,dueDay:micro?s.day+rules.microTerm:null,principal:opt.amount,interest:0,rate:micro?rules.microRate:0,borrowed:opt.amount,penalty:micro?0:rules.sisterPenalty};(s.loans??=[]).push(l);change=opt.amount;
  if(!micro)applyRelations(s,{[opt.source]:-l.penalty});
 }else{
  const l=loanList(s).find(l=>l.source===opt.source);const toInterest=Math.min(l.interest,opt.amount),toPrincipal=opt.amount-toInterest;l.interest-=toInterest;l.principal-=toPrincipal;s.loanPaid=(Number(s.loanPaid)||0)+toPrincipal;change=-opt.amount;
  if(!loanBalance(l)&&l.source!=='micro'&&!l.repaid){applyRelations(s,{[l.source]:l.penalty});l.repaid=true;}
 }
 apply(s,{cash:change});const r=s.result;const move={kind:opt.kind,source:opt.source,title:opt.title,amount:change};(r.financeMoves??=[]).push(move);r.financeNet=(r.financeNet||0)+change;r.delta??={};r.delta.cash=(r.delta.cash||0)+change;r.dayNet=(r.dayNet??0)+change;const h=s.history?.at(-1);if(h&&h.day===s.day){h.delta??={};h.delta.cash=(h.delta.cash||0)+change;h.dayNet=(h.dayNet??0)+change;h.cash=s.cash;(h.financeMoves??=[]).push({...move});h.debtBalance=debtBalance(s);}
 if(s.forcedEnd==='insolvent'&&s.cash>=rescueLimit(s)){delete s.forcedEnd;if(s.mind===0)s.forcedEnd='burnout';}collectAchievements(s);return true;
}

function countHostSpend(s,a,d){if(a.hostSpend&&Number.isFinite(d.cash)&&d.cash<0)s.hostSpent=Math.max(0,Number(s.hostSpent)||0)-d.cash;}
function dayAct(s,id){if(s.phase!=='day')return false;let stage=dayStage(s);if(stage==='done')return false;let a=actions(s).find(v=>v.id===id);if(!a||!a.ok)return false;delete s.dayExtraReceipt;let cashStart=s.cash;if(!Number.isFinite(s.dayStartCash))s.dayStartCash=cashStart;let o=actionNarrative(s,id,awardOutcome(s,a.fn()));let delta=apply(s,{...o.e,mind:o.e.mind??mindForAction(id,s)});countHostSpend(s,a,delta);for(let f of o.flags||[])set(s,f);if(o.indie!==undefined)s.indie=o.indie;applyRelations(s,o.relations);if(o.cardStyle)s.cardStyle=o.cardStyle;if(o.gray)s.gray=clamp(s.gray+o.gray,0,10);let extra='';
 if(has(s,'gray_account_agreed')&&!has(s,'gray_declined')&&activeAccounts(s)){set(s,'gray_declined');set(s,'gray_blocked');extra+='\n你重新开通了账号。灰灰男的消息不再送达。';}
if(o.dayLinkedEvent)s.dayLinkedEvent=o.dayLinkedEvent;if(o.job)join(s,o.job);if(o.move){s.district++;s.arrived=s.day;if(!solo(s)){s.job='solo';extra=' 原门店离职，等待新街区招募。';}}let item={id,slot:stage,major:majorAction(a),title:a.title,text:o.text+extra,delta};(s.dayActions??=[]).push(item);s.dayResult??={title:'',text:'',delta:{},actions:[]};(s.dayResult.actions??=[]).push(item);s.dayResult.title=s.dayResult.actions.map(x=>x.title).join(' / ');s.dayResult.text=s.dayResult.actions.map(x=>x.text).join('\n');merge(s.dayResult.delta,delta);rememberNpcs(s);if(o.end){s.forcedEnd=o.end;finish(s);return true;}if(o.nextEvent){s.dayLinkedEvent=o.nextEvent;return finishDay(s);}if(maybeDayGift(s,id,stage))return true;if(dayStage(s)==='free')return true;return finishDay(s);}
// Each observation belongs to its locked card ID. Empty leads have their own plausible clues.
const huntPassers=[
 {name:'在路边等人的来客',clue:'反复看着路口，似乎约好了在这里碰头。',silhouette:'round'},
 {name:'边走边看地图的人',clue:'手机上开着导航，不停确认前面的路名。',silhouette:'cap'},
 {name:'拎东西赶路的人',clue:'手里拎着刚买的东西，脚步一直没有停下来。',silhouette:'suit'}
];
const huntSilhouetteNames={suit:'衣着整齐的来客',student:'背包来客',cap:'戴帽子的来客',helmet:'戴安全帽的来客',glasses:'戴眼镜的来客',round:'站在路边的来客',fit:'穿运动衣的来客',woman:'独自来的姐姐'};
function huntProfile(c,i=0){if(!c)return {...huntPassers[i%huntPassers.length]};const silhouette=Object.hasOwn(huntSilhouetteNames,c.silhouette)?c.silhouette:'suit';return {name:typeof c.huntName==='string'&&c.huntName.trim()?c.huntName:huntSilhouetteNames[silhouette],clue:typeof c.huntClue==='string'&&c.huntClue.trim()?c.huntClue:'暂时看不出更多信息。',silhouette};}
function canHunt(s,o,j,eventId){return j==='solo'&&s.energy>=10&&!Number.isFinite(o.fixedNightPay)&&!o.skip&&!o.noCard&&!o.force&&!o.karaoke&&!o.end&&!o.hold&&o.hunt!==false&&(DATA.settings.huntChance?.[s.district]??0)>0&&(eventId==='opening_hunt'||rng(s)*100<(DATA.settings.huntChance?.[s.district]??0));}
function createHunt(s){
 const empty=clamp(.43-.008*s.charm-.004*s.fame,.22,.43),used=new Set(),candidates=[];
 for(let i=0;i<3;i++){const c=rng(s)<Math.min(.85,empty+(i===0?0:.14))?null:draw(s,'solo',undefined,used);if(c)used.add(c.id);candidates.push({v:2,card:c?.id??null,...huntProfile(c,i),competing:false});}
 // A screen with no viable answer has no deduction value. Guarantee one real lead, when cards exist.
 if(!used.size&&clients.length){const c=draw(s,'solo');if(c){const i=rand(s,0,2);candidates[i]={v:2,card:c.id,...huntProfile(c,i),competing:false};}}
 for(let i=candidates.length-1;i>0;i--){const j=rand(s,0,i);[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
 if(rng(s)<.66)candidates[rand(s,0,2)].competing=true;return candidates;
}
// Old pending encounters may contain duplicate/removed card IDs or unrelated public-library clues.
// Repair display without rolling RNG or changing the first occurrence of any real identity.
function resolvedHunt(s){const used=new Set();return (s.pending?.hunt||[]).map((raw,i)=>{const c=raw||{},card=c.card&&Object.hasOwn(CL,c.card)&&!used.has(c.card)?CL[c.card]:null;if(card)used.add(card.id);if(c.v===2&&c.card===(card?.id??null)&&c.name&&c.clue&&c.silhouette)return c;return {v:2,card:card?.id??null,...huntProfile(card,i),competing:!!c.competing};});}
function huntOptions(s){return resolvedHunt(s).map((c,i)=>{
 const charmGate=12+s.district*3,protectedByFame=s.fame>=15+s.district*4;
 const cost=c.competing&&s.charm<charmGate&&!protectedByFame?(s.power>=8?4:8):0;
 return {index:i,name:c.name,clue:c.clue,silhouette:c.silhouette,competing:c.competing,energy:cost,mind:cost?(s.power>=8?2:4):0,ok:s.energy>cost};});}
function huntAct(s,i){if(s.phase!=='hunt'||!s.pending?.hunt)return false;
 const p=s.pending,leads=resolvedHunt(s),options=huntOptions(s);if(i===-1){const safe=options.filter(a=>!a.competing&&a.ok);if(!safe.length)return false;i=safe[rand(s,0,safe.length-1)].index;}
 const a=options[i],c=leads[i];if(!a?.ok||!c)return false;
 const change=apply(s,{energy:-a.energy,mind:-a.mind});merge(p.delta,change);
 const x=nightIncome(s,p.o,p.startJob,c.card);
 const note=c.card?(c.competing?(a.energy?'你和同行争了几句，好在最终获得了这次机会。':'同行也在留意对方，但这次对方主动选择了你。'):'你走近后，终于认出了这位来客。'):'你走近才发现，对方只是路过。今晚的这条线索落空了。';
 x.huntNote=note;x.huntDelta=change;if(!c.card)x.why=note;p.income=x;delete p.hunt;s.encounterReadDay=s.day;
 if(x.card){s.phase='client';return true;}return settleClient(s,0);
}

function nightAct(s,i){if(!['night','dayextra'].includes(s.phase))return false;let dayExtra=s.phase==='dayextra';if(dayExtra)delete s.awaitDayExtra;let e=EV[s.event],a=e?.choices[i];if(!a||(!window.__nsDirFree&&!a.ok(s)))return false;let startJob=s.job,o=awardOutcome(s,a.fn(s));if(o.nextEvent){let linkDelta=apply(s,o.e);countHostSpend(s,a,linkDelta);s.linkDelta=merge(s.linkDelta||{},linkDelta);applyRelations(s,o.relations);for(let f of o.flags||[])set(s,f);s.last[e.id]=s.day;if(!s.seen.includes(e.id))s.seen.push(e.id);rememberNpcs(s);s.event=o.nextEvent;return true;}let hadArrears=s.arrears;let mental=mindForEvent(e.id,a.legacyIndex??i,o,s);let directDelta=apply(s,{...o.e,mind:mental});countHostSpend(s,a,directDelta);let delta=merge(s.linkDelta||{},directDelta);delete s.linkDelta;applyHealthOutcome(s,o);s.last[e.id]=s.day;if(e.recruit)s.lastOffer=s.day;for(let f of o.flags||[])set(s,f);for(let j of o.offers||[])eventOffers(s,j);if(o.indie!==undefined)s.indie=o.indie;applyRelations(s,o.relations);if(o.gray)s.gray=clamp(s.gray+o.gray,0,10);if(o.grayMet)s.grayMet=o.grayMet;if(o.xzMet)s.xzMet=o.xzMet;s.hong=clamp(s.hong+(o.hong||0),-10,15);s.li=clamp(s.li+(o.li||0),-10,15);s.bro=clamp(s.bro+(o.bro||0),-10,15);if(o.close!==undefined&&startJob!=='solo')s.closed[startJob]=s.day+o.close;if(o.clearArrears)s.arrears=0;if(o.recover)s.arrears=Math.max(0,s.arrears-o.recover);

 // The original livestream reward is a daytime follow-up, not a customer receipt.
 if(dayExtra&&!o.end&&!o.skip&&!o.noCard&&!o.hold&&!o.karaoke&&!o.job&&o.force===undefined&&o.mult===undefined&&!Number.isFinite(o.fixedNightPay)){
   s.dayResult??={title:'白班行动',text:'',delta:{}};s.dayResult.delta=merge(s.dayResult.delta||{},delta);
   const receipt={title:a.title,text:o.text,delta,slot:s.dayExtraSlot||s.dayActions?.at(-1)?.slot||'main'};
   (s.dayResult.extra??=[]).push(receipt);s.dayExtraReceipt=receipt;
   if(!s.seen.includes(e.id))s.seen.push(e.id);rememberNpcs(s);const resume=s.dayExtraResume;delete s.dayExtraResume;delete s.dayExtraSlot;
   if(resume==='day'){s.phase='day';s.event=null;return true;}return finishDay(s);
 }
 if(canHunt(s,o,startJob,e.id)){s.pending={eventId:e.id,title:e.title,choice:a.title,text:o.text,delta,income:null,hadArrears,o,startJob,hunt:createHunt(s)};s.phase='hunt';return true;}
 let x;if(o.noCard&&!solo(s)&&!closed(s)&&!o.skip&&s.energy>0){let q=job(s);x={j:s.job,base:s.job==='biz'?0:q.base,gross:0,cut:0,net:s.job==='biz'?0:q.base,held:0,card:null,energy:-10,why:s.job==='biz'?'打白板，仍需支付手环费。':'今晚空台，仅结算底薪。',bizShift:s.job==='biz',ringFee:s.job==='biz'?ringFee():0};}else x=nightIncome(s,o,startJob);
 s.pending={eventId:e.id,title:e.title,choice:a.title,text:o.text,delta,income:x,hadArrears,o,startJob};
 if(x.card&&!o.karaoke&&!o.end){s.phase='client';return true;}
 return settleClient(s,0);
}
// Card-specific actions use the very same accounting pipeline as the regular shift.
function clientOptions(s){let x=s.pending?.income,c=x?.card?CL[x.card]:null;if(!c)return [];const opts=Array.isArray(c.options)?c.options:[];return [{id:'normal',title:'正常服务',desc:'按本班规则结算。',result:'本班服务结束。',mode:'normal',tip:0,energy:0,mind:0},...opts.filter(o=>o.mode!=='reject'),...opts.filter(o=>o.mode==='reject')];}
function serviceQuote(s,a){let p=s.pending,x=p.income,q=JOBS[x.j],isFree=a.mode==='free';if(a.mode==='reject'){const due=x.bizShift?0:x.base||0;return {gross:0,tip:0,cut:0,energy:0,mind:0,due,net:x.hold?0:due,rejected:true};}let gross=isFree?0:x.gross,tip=Math.max(0,Math.round(a.tip||0));let cut=isFree?0:Math.round((gross+tip)*q.cut);let energy=x.energy+(a.energy||0);let stress=energy<0?-(x.j==='solo'?[5,8,11][s.district]:[8,11,15][s.district]):0;
 // Free service restores mind after the baseline job stress; no customer fee or tip.
 let mental=isFree?(a.mind||0):stress+(a.mind||0);let due=x.base+gross+tip-cut+(x.songAdjustment||0);return {gross,tip,cut,energy,mind:mental,due,net:x.hold?0:due};}
function settleClient(s,i){let p=s.pending;if(!p)return false;let x=p.income,o=p.o,a=clientOptions(s)[i];if(x.card&&!a)return false;
 let extra={};if(x.card){let q=serviceQuote(s,a);if(q.rejected){x.rejected=true;if(x.bizShift)x.base=0;x.songAdjustment=0;x.why=x.base?'主动拒接，今晚空台，仅结算底薪。':'主动拒接，今晚挂零。';if(x.ssrPending===undefined&&CL[x.card]?.r==='SSR')s.ssr=Math.max(0,s.ssr-1);}else if(x.ssrPending)s.ssr++;delete x.ssrPending;Object.assign(x,{gross:q.gross,tip:q.tip,cut:q.cut,energy:q.energy,net:q.net,held:x.hold?q.due:0});if(x.hold)s.arrears+=x.held;extra={mind:q.mind};if(!o.karaoke){x.service=a.title;x.serviceText=a.result||'';if(a.id!=='normal')s.serviceCounts??={};if(a.id!=='normal')s.serviceCounts[a.id]=(s.serviceCounts[a.id]||0)+1;if(a.mode==='free')s.freeCount=(s.freeCount||0)+1;const riskSpec=clientOptionRisk(x.card,a.id);if(riskSpec){const hh=ensureHealth(s);if(hh.pep==='none'&&rng(s)*100<riskSpec.prob){hh.pep='window';hh.pepDays=3;hh.pepSymptomSeen=false;x.serviceText=(x.serviceText?x.serviceText+'\n':'')+'⚠ 今晚属于高危暴露，已触发 72 小时黄金阻断警报（3 天内可在白班购买阻断药）。';}}}}
 else {let worked=x.energy<0;extra={mind:worked?-(x.j==='solo'?[5,8,11][s.district]:[8,11,15][s.district]):0};}
 if(s.arrears>p.hadArrears&&(!p.hadArrears||o.clearArrears))s.arrearsSince=s.day;if(!s.arrears)s.arrearsSince=0;
 if(x.bizShift)x.net-=x.ringFee||0;
 let encounterDelta={...p.delta};let delta=p.delta;merge(delta,apply(s,{cash:x.net,energy:x.energy,...extra}));s.earned+=x.net;
 if(o.job)join(s,o.job);if(!s.seen.includes(p.eventId))s.seen.push(p.eventId);
 const fee=livingCost(s);merge(delta,apply(s,{cash:-fee,mind:s.cash<fee?-5:0}));const debtInterest=loanTick(s);if(o.end)s.forcedEnd=o.end;else if(s.cash<rescueLimit(s))s.forcedEnd='insolvent';else if(s.mind===0)s.forcedEnd='burnout';
 rememberNpcs(s);const ambient=pickAmbient(s);
 const dayNet=Number.isFinite(s.dayStartCash)?s.cash-s.dayStartCash:(s.dayResult?.delta?.cash||0)+(delta.cash||0);
 s.result={ambient,debtInterest,financeNet:0,financeMoves:[],eventId:p.eventId,encounterDelta,title:p.title,choice:p.choice,text:p.text,delta,income:x,fee,karaoke:!!o.karaoke,jobChanged:p.startJob!==s.job,dayNet,otherCash:(delta.cash||0)-x.net+fee};
 s.history.push({ambient,bizShift:!!x.bizShift,ringFee:x.ringFee||0,debtInterest,debtBalance:debtBalance(s),day:s.day,district:s.district,job:p.startJob,action:s.dayResult?.title||'白班',event:p.title,eventId:p.eventId,choice:p.choice,delta:{...delta},income:x.net,card:x.rejected?null:x.card,encounteredCard:x.card,rejected:!!x.rejected,cash:s.cash,dayNet,service:x.service||''});delete s.pending;s.phase='result';return true;
}
function clientAct(s,i){return s.phase==='client'&&settleClient(s,i);}
const legacyEndings=[
 {id:'missing',name:'未读消息 · 失踪',test:s=>s.forcedEnd==='missing',desc:'你的手机再也没有上线。领班把你的名字从排班表上划掉，姐妹群的最后一条消息是「有人见过她吗？」'},
 {id:'married',name:'灰灰男 · 公主拿到大结果',test:s=>s.forcedEnd==='married',desc:'你结束了夜班生涯，和灰灰男结婚。姐妹们在群里刷屏恭喜。至于未来是什么样，三十天的模拟器也没有答案。'},

 {id:'insolvent',name:'余额已退出群聊',test:s=>s.forcedEnd==='insolvent',desc:'房租和生活费没有等到下一笔收入。你决定先离开这份工作，回到能负担的生活里。'},
 {id:'burnout',name:'公主申请长假',test:s=>s.forcedEnd==='burnout',desc:'你关掉工作群，暂停这段职业生涯。你终于给自己安排了一个没有绩效的长假。'},
 {id:'xz_escape',name:'气质姐 · 我不接私活了',test:s=>has(s,'xz_survived'),desc:'那晚你逃了出来。你保留了自己的生活，也不再把看上去体面当作安全的证明。'},
 {id:'indie_brand',name:'一人公司 · 董事长本人',test:s=>s.indie===5&&solo(s)&&s.cash>=500,desc:'你有账号、有自己的虚构名片，还有一份偶尔到账的直播收入。公司只有一个员工，连年终大会都不用订包厢。'},
 {id:'tech',name:'科技飞升·本人已下线',test:s=>s.tech>=6,desc:'人脸识别认不出你，医美店把你的照片放在「行业案例」第一页。你已经不是普通顾客，而是一项技术指标。'},
 {id:'debt',name:'美丽的欠条',test:s=>s.cash<0,desc:'三十天里你努力变美、努力赚钱。最终余额没能跑赢消费。你决定明天先把账本打开。'},
 {id:'host',name:'公主反向消费',test:s=>has(s,'host_big'),desc:'从被领班喊家人，到被少爷喊姐姐。你终于坐到了账单的另一边，唯一遗憾是账单还是你的。'},
 {id:'viral',name:'全网著名灵活就业博主',test:s=>has(s,'viral')&&s.fame>=26&&(has(s,'merch')||has(s,'signed')||has(s,'indie_viral')),desc:'你的表情包被用在了全国打工人的请假申请里。有人问你是哪所大学毕业，你说淡村路尾社会实践基地。'},
 {id:'queen',name:'东方魅力·年度销冠',test:s=>s.district===2&&s.job==='club'&&s.ssr>=1&&s.cash>=900,desc:'领班给你颁了奖，财务给你发了工资。这是你职业生涯中第一次两个部门同时靠谱。'},
 {id:'ssr',name:'SSR收集狂魔',test:s=>s.ssr>=3,desc:'别人抽到紫光都要截图，你的客户图鉴却金光闪闪。好运到底值多少钱，工资条已经告诉了你。'},
 {id:'rich',name:'万o广场高净值散户',test:s=>s.district===2&&s.cash>=1800,desc:'你去了万o广场，消费观发生了天翻地覆的变化：从前嫌奶茶贵，现在嫌所有东西都贵。存款使你保持清醒。'},
 {id:'solo',name:'个体户的终极形态',test:s=>solo(s)&&s.cash>=850&&s.district>=1,desc:'你没有领班，也没有企业文化。没有人给你发优秀员工奖，但至少收入归自己。'},
 {id:'sister',name:'姐妹互助协会会长',test:s=>has(s,'union')||s.hong>=6,desc:'红姐把塑料凳借给你开会。协会第一条宗旨：钱可以再赚，头花不许再扯。'},
 {id:'pay',name:'工资条比男人靠谱',test:s=>has(s,'paid_back'),desc:'你收回了欠薪，顺便学会了保存自己的记录。你发朋友圈庆祝下班，没有提任何老板。'},
 {id:'worker',name:'本店优秀家人',test:s=>!solo(s),desc:'你从灵活就业进入了有组织的就业。领班说你很有潜力，希望你把潜力留在店里。'},
 {id:'ordinary',name:'淡村路尾·仍在营业',test:s=>true,desc:'三十天不算太长，也不算太短。你还在努力过日子。今晚先吃饭，明天再说。'}
];
let ENDS=[],ACHIEVEMENTS=[];
function collectAchievements(s){
 const unlocked=s.achievements??=[];const days=s.achievementDays??={};
 for(const a of ACHIEVEMENTS)if(!unlocked.includes(a.id)&&a.test(s)){unlocked.push(a.id);days[a.id]=s.day;}
 return unlocked;
}
function finish(s){collectAchievements(s);s.ending=(ENDS.find(e=>e.id===s.forcedEnd)||ENDS.find(e=>e.id==='debt'&&e.test(s))||ENDS.find(e=>e.test(s))||ENDS.find(e=>e.id==='ordinary')||{id:'ordinary'}).id;s.phase='end';return s.ending;}
function nextDay(s){if(s.phase!=='result')return false;if(s.day>=DAYS||s.forcedEnd){finish(s);return true;}s.day++;s.phase='day';delete s.dayStartCash;s.dayActions=[];delete s.dayLinkedEvent;delete s.freeSkipped;delete s.dayExtraReceipt;delete s.awaitDayExtra;delete s.dayExtraResume;delete s.dayExtraSlot;delete s.dayMessage;delete s.pending;delete s.linkDelta;delete s.awaitNight;s.event=null;s.result=null;s.dayResult=null;apply(s,DATA.settings.recovery);tickHealthOnNextDay(s);collectAchievements(s);return true;}

const ORIGINAL_EVENTS=Object.fromEntries(legacyEvents.map(e=>[e.id,e]));
const ORIGINAL_ENDS=Object.fromEntries(legacyEndings.map(e=>[e.id,e]));
const deepCopy=x=>JSON.parse(JSON.stringify(x));
function relation(s,id){return ['hong','li','bro','gray'].includes(id)?(s[id]||0):(s.relations?.[id]||0)}
function applyRelations(s,rels){for(const [id,n] of Object.entries(rels||{})){const npc=DATA.npcs.find(n=>n.id===id);if(!npc)continue;const v=clamp(relation(s,id)+Number(n),npc.min??-10,npc.max??15);if(['hong','li','bro','gray'].includes(id))s[id]=v;else(s.relations??={})[id]=v;}}
function knownNpc(s,n){return !!(s.knownPeople?.includes(n.id)||relation(s,n.id)!==0||(n.meetFlag&&has(s,n.meetFlag))||(n.meetEvents||[]).some(id=>s.seen.includes(id)));}
function knownNpcs(s){return DATA.npcs.filter(n=>knownNpc(s,n));}
function rememberNpcs(s){s.knownPeople=[...new Set([...(s.knownPeople||[]),...knownNpcs(s).map(n=>n.id)])];collectAchievements(s);}
function conditionValue(s,f){if(f==='freeCount')return Number(s.freeCount)||0;if(f==='pepPositiveRoll')return Number(s._pepPos)||0;if(f==='debtBalance')return debtBalance(s);if(f==='netWorth')return netWorth(s);if(f==='loanOverdue')return loanOverdue(s);if(f==='loanPaid')return Number(s.loanPaid)||0;if(f==='ringRank')return ringRank(s);if(f==='bizShifts')return bizShifts(s);if(f==='bizServed')return bizServed(s);if(f==='bizLastEmpty')return bizLastEmpty(s);if(f==='hostSpent')return Math.max(0,Number(s.hostSpent)||0);if(f==='liveUpdates')return Number(s.actionCounts?.stream||0)+Number(s.actionCounts?.indie_content||0);if(f==='activeAccounts')return activeAccounts(s);if(f==='liveAccountActive')return liveAccountActive(s);if(f==='anonAccountActive')return anonAccountActive(s);if(f==='grayAccountReady')return grayAccountReady(s);if(f.startsWith('actionCount:'))return Number(s.actionCounts?.[f.slice(12)]||0);if(f.startsWith('clientSeen:'))return (s.clients||[]).includes(f.slice(11));if(f.startsWith('known:')){const n=DATA.npcs.find(n=>n.id===f.slice(6));return !!n&&knownNpc(s,n);}if(f.startsWith('flag:'))return has(s,f.slice(5));if(f.startsWith('seen:'))return s.seen.includes(f.slice(5));if(f.startsWith('daysSince:')){let k=f.slice(10);return Number.isFinite(s.last[k])?s.day-s.last[k]:k==='gray_meet'&&s.grayMet>0?s.day-s.grayMet:-1;}if(f.startsWith('relation:'))return relation(s,f.slice(9));if(f==='closed')return closed(s);if(f==='daysHere')return s.day-s.arrived;if(f==='online')return s.online||0;return s[f];}
function conditionsPass(s,conditions=[]){return conditions.every(c=>{const a=conditionValue(s,c.field),b=c.value;switch(c.op){case 'eq':return a===b;case 'ne':return a!==b;case 'gte':return a>=b;case 'lte':return a<=b;case 'gt':return a>b;case 'lt':return a<b;case 'in':return Array.isArray(b)&&b.includes(a);default:return false;}})}
// Text-only variation: first matching group, deterministic shuffle without using the gameplay RNG.
function actionNarrative(s,id,o){
 const config=DATA.actions.find(a=>a.id===id&&a.district===s.district)||DATA.customActions?.find(a=>a.id===id);
 const groups=Array.isArray(config?.textPool)?config.textPool:[];
 const counts=s.actionCounts??={};const count=Number(counts[id]||0);
 const history=s.actionTextHistory??={};
 const groupKey=(g,i)=>g.key||id+':'+(config?.district??'all')+':'+i;
 const roll=(g,i)=>{let h=(s.seed^Math.imul(count+1,2246822519))>>>0;for(const ch of groupKey(g,i))h=Math.imul(h^ch.codePointAt(0),16777619)>>>0;return (h%10000)/100;};
 const ix=groups.findIndex((g,i)=>Array.isArray(g.texts)&&g.texts.some(t=>typeof t==='string'&&t.trim())&&conditionsPass(s,g.conditions||[])&&(g.maxUses==null||Number(history['uses:'+groupKey(g,i)]||0)<g.maxUses)&&(g.chance==null||roll(g,i)<g.chance));
 counts[id]=count+1;
 if(id==='gray_date'&&o.flags?.some(f=>['gray_account_request','gray_account_agreed','gray_blocked'].includes(f)))return o;
 if(ix<0)return o;
 const texts=[...new Set(groups[ix].texts.filter(t=>typeof t==='string'&&t.trim()).map(t=>t.trim()))];
 const group=groups[ix],key=groupKey(group,ix);if(group.maxUses!=null)history['uses:'+key]=Number(history['uses:'+key]||0)+1;
 const previous=history[id+':last'];let used=(history[key]||[]).filter(t=>texts.includes(t));let available=texts.filter(t=>!used.includes(t));
 if(!available.length){used=[];available=texts.slice();}
 if(available.length>1&&previous)available=available.filter(t=>t!==previous);
 // independent deterministic hash; never call rng(s) here.
 let h=(s.seed^Math.imul(count+1,2654435761))>>>0;for(const ch of key)h=Math.imul(h^ch.codePointAt(0),16777619)>>>0;
 const chosen=available[h%available.length];history[key]=[...used,chosen];history[id+':last']=chosen;
 const success=id==='stream'&&o.flags?.includes('viral');
 return {...o,text:chosen+(success?'\n本场直播意外走红。':'')};
}
function configuredOutcome(config,s,legacy){let branch=(config.branches||[]).find(b=>conditionsPass(s,b.conditions));let o=branch?deepCopy(branch.result):config.outcome==='legacy'&&legacy?legacy():deepCopy(config.result||{text:'',e:{}});
 // The real decision advances the seeded RNG; eventMindHint already uses a deep-cloned state.
 const links=Object.entries(o.randomNext||{}).filter(([id,w])=>EV[id]?.enabled!==false&&EV[id]&&Number.isFinite(w)&&w>0);
 if(links.length&&!o.nextEvent&&!o.end){let roll=rng(s)*links.reduce((n,[,w])=>n+w,0);o.nextEvent=links.at(-1)[0];for(const [id,w] of links){roll-=w;if(roll<0){o.nextEvent=id;break;}}}
 delete o.randomNext;return o;}

function awardOutcome(s,o){if(o.end&&ACHIEVEMENTS.some(a=>a.id===o.end)){const unlocked=s.achievements??=[];if(!unlocked.includes(o.end)){unlocked.push(o.end);(s.achievementDays??={})[o.end]=s.day;}delete o.end;}return o;}
function choiceFrom(c,original){return {id:c.id,hiddenWhenLocked:c.hiddenWhenLocked===true,hostSpend:c.hostSpend===true,title:c.title,hint:c.hint===null?(original?.hint??''):c.hint,legacyIndex:c.legacyIndex,ok:s=>(c.availability==='legacy'?(!original||original.ok(s)):true)&&conditionsPass(s,c.conditions),fn:s=>configuredOutcome(c,s,original?()=>original.fn(s):null)};}
function configureData(d){DATA=d;DAYS=d.settings.days;DIST=d.settings.districts;reqs=d.settings.promotion;JOBS=Object.fromEntries(d.jobs.map(j=>[j.id,j]));clients=d.clients;CL=Object.fromEntries(clients.map(c=>[c.id,c]));SONGS=d.songs;
 events=d.events.map(def=>{const orig=ORIGINAL_EVENTS[def.id];return {id:def.id,title:def.title,body:def.body===null?(orig?.body||def.bodyExample||''):def.body,choices:def.choices.map(c=>choiceFrom(c,orig?.choices[c.legacyIndex])),enabled:def.system==='core'||def.enabled!==false,repeat:!!def.repeat,priority:def.priority||0,chance:def.chance??100,weight:def.weight??1,schedule:def.schedule||'normal',serial:!!def.serial,opening:!!def.opening,dayMessage:!!def.dayMessage,venueIntro:!!def.venueIntro,afterActions:Array.isArray(def.afterActions)?def.afterActions:[],maxWait:def.maxWait??3,cooldown:def.cooldown??d.settings.repeatCooldown??4,recruit:!!orig?.recruit,fallback:!!orig?.fallback,when:s=>def.enabled!==false&&def.trigger!=='linked'&&(def.trigger==='legacy'?(!orig?.when||orig.when(s)):true)&&conditionsPass(s,def.conditions)};});
 events.unshift(...makeKaraokeEvents());EV=Object.fromEntries(events.map(e=>[e.id,e]));
 const outcomes=d.endings.filter(e=>e.enabled!==false||e.id==='ordinary');
 const compile=e=>({id:e.id,name:e.name,desc:e.desc,hint:e.hint||'',test:s=>s.forcedEnd===e.id||(e.id==='ordinary'?true:(e.trigger==='legacy'?!!ORIGINAL_ENDS[e.id]?.test(s):e.trigger!=='linked')&&conditionsPass(s,e.conditions))});
 const isAchievement=e=>e.kind==='achievement'&&!['ordinary','insolvent','burnout'].includes(e.id);
 ENDS=outcomes.filter(e=>!isAchievement(e)).map(compile);
 ACHIEVEMENTS=outcomes.filter(isAchievement).map(e=>({...compile(e),test:s=>(e.trigger==='legacy'?!!ORIGINAL_ENDS[e.id]?.test(s):e.trigger==='custom')&&conditionsPass(s,e.conditions)}));
 // Explicitly requested endings always take precedence, with fallback last.
 const fallback=ENDS.find(e=>e.id==='ordinary');ENDS=ENDS.filter(e=>e.id!=='ordinary');if(fallback)ENDS.push(fallback);
 return d;
}
function actions(s){const defs=DATA.actions;let out=legacyActions(s).filter(a=>defs.find(x=>x.id===a.id&&x.district===s.district)?.enabled!==false||a.id==='move').map(a=>{let c=defs.find(x=>x.id===a.id&&x.district===s.district);if(!c)return a;return {...a,hostSpend:c.hostSpend===true,slot:c.slot,group:c.group||a.group,title:c.title??a.title,editedTitle:c.title!==null&&c.title!==undefined,hint:c.hint??a.hint,flavor:c.flavor??a.flavor,ok:(c.availability==='custom'?true:a.ok)&&conditionsPass(s,c.conditions),customMind:c.outcome==='custom'?c.result?.e?.mind:undefined,fn:()=>configuredOutcome(c,s,a.fn)};});for(const c of DATA.customActions||[]){if(c.enabled===false||!conditionsPass(s,c.showConditions))continue;out.push({id:c.id,hostSpend:c.hostSpend===true,slot:c.slot,group:c.group||'养成',title:c.title,hint:c.hint||'',flavor:c.flavor||'',editedTitle:true,ok:conditionsPass(s,c.conditions),customMind:((c.branches||[]).find(b=>conditionsPass(s,b.conditions))?.result||c.result)?.e?.mind,fn:()=>configuredOutcome(c,s,null)});}if(has(s,'live_closed'))out=out.filter(a=>!['stream','indie_content','indie_account','indie_wechat','fan_date'].includes(a.id));if(s.phase!=='day')return out;return out.map(a=>{let reason='';if(dayStage(s)==='done')reason='今天的行动已经结束';else if(majorAction(a)&&usedMajor(s))reason='今日已安排提升或事业行动';else if(a.id!=='rest'&&(s.dayActions||[]).some(x=>x.id===a.id))reason='今天已经做过这项行动';return {...a,ok:a.ok&&!reason,disabledReason:reason||(!a.ok?'当前条件不足':'')};});}
configureData(DATA);
window.StreetEngine={financeOptions,financeAct,debtBalance,ringRank,bizShifts,bizServed,configureData,get data(){return DATA},get events(){return events},get endings(){return ENDS},get achievements(){return ACHIEVEMENTS},collectAchievements,activeAccounts,liveAccountActive,anonAccountActive,grayAccountReady,readyDayMessages,get jobs(){return JOBS},fresh,actions,dayAct,skipFree,knownNpcs,pickAmbient,dayStage,dayCapacity,dayRemaining,canUseMain,usedMajor,majorAction,nightAct,huntAct,huntOptions,clientAct,clientOptions,serviceQuote,nextDay,pickEvent,finish,conditionsPass,relation,apply,stats:STATS,txt,eventMindHint,dayHint,applyRelations};
