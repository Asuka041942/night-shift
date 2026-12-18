/* Night Shift optional per-run aggregate reporting. Never loads on file:// or the editor. */
(()=>{
'use strict';
const C={"endpoint":"https://stats.goldfishwork.com/v1/run","version":"demo-free1-15.20","origins":["https://demo.goldfishwork.com"],"paths":["/","/index.html","/night-shift/","/night-shift","/night-shift/index.html"],"local":false};
const PREF='night_stats_consent_v1', QUEUE='night_stats_queue_v1';
const key=()=>crypto.randomUUID();
let configured=false;try{const endpoint=new URL(C.endpoint);configured=!!C.endpoint&&C.origins.includes(location.origin)&&C.paths.includes(location.pathname)&&(endpoint.protocol==='https:'||(C.local&&endpoint.protocol==='http:'&&['localhost','127.0.0.1'].includes(endpoint.hostname)))&&typeof crypto.randomUUID==='function';}catch{}
const read=(k,def)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??def;}catch{return def;}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}};
let pref=read(PREF,{answer:null,epoch:null}), fallbackQueue=read(QUEUE,[]), sending=false, timer=null, controller=null, retry=2000;if(configured&&pref.answer===null){pref={answer:true,epoch:key()};write(PREF,pref);}
const getPref=()=>read(PREF,pref);
const consent=()=>configured&&getPref().answer===true;
const queue=()=>{const x=read(QUEUE,fallbackQueue);return Array.isArray(x)?x:[];};
function store(q){fallbackQueue=q;write(QUEUE,q);}
function cancel(){clearTimeout(timer);timer=null;controller?.abort();controller=null;}
function setConsent(on){if(!configured)return false;cancel();pref={answer:!!on,epoch:key()};write(PREF,pref);store([]);retry=2000;return true;}
function active(s){const p=getPref(),m=s?.__nightStats;return configured&&p.answer===true&&m?.epoch===p.epoch&&typeof m.version==='string'&&m.version.startsWith('demo-')&&typeof m.id==='string';}
function begin(s){try{if(consent()){s.__nightStats={id:key(),version:C.version,epoch:getPref().epoch,signature:'',share_open:false,share_export:false};observe(s);}}catch{}return s;}
function observe(s){try{if(!active(s))return;const m=s.__nightStats;const record={run_id:m.id,version:m.version,day:s.day,district:s.district,ending_id:s.phase==='end'&&typeof s.ending==='string'?s.ending:null,share_open:!!m.share_open,share_export:!!m.share_export};const signature=JSON.stringify(record);if(m.signature!==signature){const q=queue().filter(x=>x.record?.run_id!==m.id&&x.epoch===m.epoch);q.push({record,epoch:m.epoch,queued:Date.now()});store(q.slice(-100));m.signature=signature;}schedule();}catch{}}
function markShare(s,kind){try{if(!active(s)||s.phase!=='end')return;s.__nightStats.share_open=true;if(kind==='export')s.__nightStats.share_export=true;}catch{}}
function schedule(delay=0){if(!consent()||sending||timer!==null||navigator.onLine===false||!queue().length)return;timer=setTimeout(()=>{timer=null;void flush();},delay);}
async function flush(){if(!consent()||sending||navigator.onLine===false)return;const p=getPref();const q=queue().filter(x=>x.epoch===p.epoch&&typeof x.record?.version==='string'&&x.record.version.startsWith('demo-')&&Date.now()-x.queued<7*86400000);store(q);if(!q.length)return;const x=q[0];sending=true;let error=false, timeout=null;try{controller=new AbortController();timeout=setTimeout(()=>controller?.abort(),8000);const res=await fetch(C.endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(x.record),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true,signal:controller.signal});if(res.ok||[400,413,422].includes(res.status)){if(getPref().epoch===p.epoch)store(queue().filter(y=>!(y.epoch===x.epoch&&JSON.stringify(y.record)===JSON.stringify(x.record))));retry=2000;}else{error=true;if(res.status===429)retry=Math.max(retry,60000);}}catch{error=true;}finally{clearTimeout(timeout);controller=null;sending=false;if(consent())schedule(error?(retry=Math.min(60000,retry*2)):0);}}
window.addEventListener('online',()=>schedule());window.addEventListener('storage',e=>{if(e.key===PREF&&!consent())cancel();else if(e.key===QUEUE)schedule();});
window.NightStats={configured,askNeeded:()=>configured&&getPref().answer===null,consent,begin,observe,markShare,setConsent,settingsText:()=>configured?(consent()?'匿名统计：已开启':'匿名统计：未开启'):'匿名统计：未配置',privacyText:'自愿参与：仅上报随机局ID、发布版本、游戏天数、地盘、结局ID及是否请求分享图。不上报完整存档、姓名、现实位置或设备指纹。关闭后停止新上报并清除待上传记录；既有记录按保留期清理。仅从开启后的新局开始统计。',flush};
if(configured)schedule();
})();
