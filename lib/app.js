// Everything the app does: tasks, history, streaks, sleep, counters, reminders and drawing the screens.
import APP from '@/app.config.json';
export function startApp() {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],
esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
P={check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',right:'<path d="M9 5l7 7-7 7"/>',left:'<path d="M15 5l-7 7 7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',back:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',grip:'<path d="M5 9h14M5 15h14"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',bell:'<path d="M6 9a6 6 0 0112 0c0 7 2.5 8 2.5 8h-17S6 16 6 9M10 20.5a2 2 0 004 0"/>',repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 01-3 3H3"/>',
king:'<path d="M3 7.500l4.700 3.700L12 4.500l4.300 6.700L21 7.500 19.200 17H4.800z" fill="currentColor"/><path d="M5 20.500h14"/>',
today:'<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.7L16 9.6"/>',calendar:'<rect x="3.5" y="5" width="17" height="16" rx="4"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',analytics:'<path d="M5 20v-7M12 20V4M19 20v-11"/>',preferences:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.8"/><circle cx="8" cy="17" r="2.8"/>',
Health:'<path d="M12 20S4 15 4 9.3A4.3 4.3 0 0112 7a4.3 4.3 0 018 2.3C20 15 12 20 12 20z" fill="currentColor"/>',Mind:'<path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.500 10.500z" fill="currentColor"/>',Work:'<rect x="3" y="8" width="18" height="12" rx="3" fill="currentColor"/><path d="M9 8V6a2 2 0 012-2h2a2 2 0 012 2v2"/>',Learning:'<path d="M12 6.500C9 4.500 6 4.500 3 5.500v13c3-1 6-1 9 1 3-2 6-2 9-1v-13c-3-1-6-1-9 1zM12 7v12"/>',Home:'<path d="M4 11l8-7 8 7v9H4z" fill="currentColor"/>',Personal:'<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500z" fill="currentColor"/>',Prayer:'<path d="M12 2.500v2.500M2.800 20.500V9M21.200 20.500V9"/><path d="M6.500 12c0-3.800 3.700-4.200 5.500-6.500 1.800 2.300 5.500 2.700 5.500 6.500v8.500H14V18a2 2 0 00-4 0v2.500H6.500z" fill="currentColor" stroke-width="1"/>',
Quran:'<path d="M12 5.500C9.500 3.700 6 3.700 2.800 4.700v9c3.200-1 6.700-.9 9.200.9 2.500-1.800 6-1.900 9.200-.9v-9C18 3.700 14.500 3.700 12 5.500z" fill="currentColor" stroke-width="1"/><path d="M12 6.500v7" stroke="var(--cut,var(--card))" stroke-width="1.600"/><path d="M6.500 21.500l5.500-4.500 5.500 4.500"/>',
Dhikr:'<circle cx="12.0" cy="2.4" r="1.5" fill="currentColor" stroke="none"/><circle cx="15.9" cy="3.7" r="1.5" fill="currentColor" stroke="none"/><circle cx="18.3" cy="7.0" r="1.5" fill="currentColor" stroke="none"/><circle cx="18.3" cy="11.0" r="1.5" fill="currentColor" stroke="none"/><circle cx="15.9" cy="14.3" r="1.5" fill="currentColor" stroke="none"/><circle cx="12.0" cy="15.6" r="1.5" fill="currentColor" stroke="none"/><circle cx="8.1" cy="14.3" r="1.5" fill="currentColor" stroke="none"/><circle cx="5.7" cy="11.0" r="1.5" fill="currentColor" stroke="none"/><circle cx="5.7" cy="7.0" r="1.5" fill="currentColor" stroke="none"/><circle cx="8.1" cy="3.7" r="1.5" fill="currentColor" stroke="none"/><path d="M12 17v5M10 22h4"/>',
Dua:'<path d="M2.700 12V6.500M5.100 11V4M7.500 11V4.700" stroke-width="1.900"/><path d="M1.750 11h6.700v2.500l1.700-1.900c.9-.9 1.900 0 1.300 1.100L8.600 17.500V21H3.400v-3.500c-1.100-1-1.650-2-1.650-3.500z" fill="currentColor" stroke="none"/><g transform="matrix(-1 0 0 1 24 0)"><path d="M2.700 12V6.500M5.100 11V4M7.500 11V4.700" stroke-width="1.900"/><path d="M1.750 11h6.700v2.500l1.700-1.900c.9-.9 1.900 0 1.300 1.100L8.600 17.500V21H3.400v-3.500c-1.100-1-1.650-2-1.650-3.500z" fill="currentColor" stroke="none"/></g>',
Fasting:'<path d="M18.500 16.500A8.800 8.800 0 1110.500 3.200a7.200 7.200 0 008 13.300z" fill="currentColor" stroke-width="1"/><path d="M17.500 4.500l1.150 2.400 2.600.35-1.900 1.850.45 2.600-2.300-1.250-2.300 1.250.45-2.600-1.900-1.850 2.600-.35z" fill="currentColor" stroke="none"/>',
Charity:'<circle cx="13" cy="5.500" r="3" fill="currentColor" stroke-width="1"/><path d="M2.500 13h4l3.500 1.500h3.500a1.600 1.600 0 010 3.200H10M14.800 16.500l4-2.300c1.700-.9 3.200 1.100 1.700 2.400L14.500 21H8l-5.500-1.500"/>',
Hajj:'<path d="M4 6.500L12 3.500l8 3v11.500l-8 3.500-8-3.500z" fill="currentColor" stroke-width="1"/><path d="M3.500 9.700l8.500 3 8.500-3" stroke="var(--cut,var(--card))" stroke-width="1.700"/>',
Sleep:'<path d="M3 19v-6.500h18V19M3 16.500h18"/><path d="M5 12V8a2 2 0 012-2h10a2 2 0 012 2v4z" fill="currentColor" stroke-width="1"/><path d="M8 9.500h3M13 9.500h3" stroke="var(--cut,var(--card))" stroke-width="2.200"/>',
Gym:'<path d="M8 12h8" stroke-width="2.400"/><rect x="5" y="5.500" width="3.600" height="13" rx="1.300" fill="currentColor" stroke-width="1"/><rect x="15.400" y="5.500" width="3.600" height="13" rx="1.300" fill="currentColor" stroke-width="1"/><path d="M2.500 9.500v5M21.500 9.500v5" stroke-width="2.200"/>',
star:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z" fill="currentColor"/>',
sun:'<circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>',
water:'<path d="M12 3s6.500 7 6.500 11.500a6.500 6.500 0 01-13 0C5.500 10 12 3 12 3z" fill="currentColor"/>',
food:'<path d="M7 3v7M4.500 3v4.500a2.500 2.500 0 005 0V3M7 10v11M17 21v-7h-2.500V8c0-3 1.500-5 2.500-5z"/>',
leaf:'<path d="M5 19C4 10 9 4.500 20 4c.5 11-5 16-13 14.500z" fill="currentColor"/><path d="M4 21l5-6"/>',
pen:'<path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z" fill="currentColor"/>',
phone:'<path d="M6 3.500h3l1.500 4.500-2 1.500a12 12 0 006 6l1.500-2 4.500 1.500v3a2 2 0 01-2 2C11 20 4 13 4 5.500a2 2 0 012-2z" fill="currentColor"/>',
money:'<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.500" fill="currentColor"/>',
music:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="16" r="2.500" fill="currentColor"/>',
car:'<path d="M4 16v-4l2-5.500h12l2 5.500v4z" fill="currentColor"/><path d="M6.500 16v3M17.500 16v3"/>',
cart:'<path d="M3 4h2.500l2 11h10l2-8H6.500"/><circle cx="9" cy="19" r="1.500" fill="currentColor"/><circle cx="16" cy="19" r="1.500" fill="currentColor"/>',
code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
tag:'<path d="M3.500 12.500V4h8.500l8.500 8.500-8.500 8z"/><circle cx="8" cy="8.500" r="1"/>'},
ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]||P.tag}</svg>`,
FAITH=['Prayer','Quran','Dhikr','Dua','Fasting','Charity','Hajj'],CATS=[...FAITH,'Sleep','Gym','Health','Mind','Work','Learning','Home','Personal'],ALIAS=[[/\b(salah|salat|namaz|prayers?|mosque|masjid|jumu?.?ah|taraweeh|tahajjud)\b/i,'Prayer'],[/\b(qur.?an|koran|surah|hifz|tafsir)\b/i,'Quran'],[/\b(dh?ikr|zikr|tasbih|adhkar)\b/i,'Dhikr'],[/\bdu.?a\b/i,'Dua'],[/\b(fast|fasting|sawm|ramadh?an|suhoor|iftar)\b/i,'Fasting'],[/\b(zakah|zakat|sadaqah?|charity)\b/i,'Charity'],[/\b(hajj|umrah|kaaba)\b/i,'Hajj'],[/\b(gym|workout|fitness|exercise|training)\b/i,'Gym']],
PICK=[...CATS,'star','sun','water','food','leaf','pen','phone','money','music','car','cart','code','tag'],catO=c=>S.set.cats?.find(q=>q.n===c),catL=c=>catO(c)?.l||c,
catI=c=>ic(catO(c)?.i||(CATS.includes(c)?c:ALIAS.find(a=>a[0].test(c))?.[1]||'tag'));

/* ---------- dates (always local) ---------- */
const p2=n=>String(n).padStart(2,'0'),key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),D=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)},
add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return key(d)},gap=(a,b)=>Math.round((Date.UTC(...ymd(b))-Date.UTC(...ymd(a)))/864e5);
function ymd(k){const a=k.split('-').map(Number);return[a[0],a[1]-1,a[2]]}
const today=()=>key(new Date()),fmt=(k,o)=>D(k).toLocaleDateString('en-GB',o),long=k=>fmt(k,{weekday:'long',day:'numeric',month:'long'}),short=k=>fmt(k,{weekday:'short',day:'numeric',month:'short'}),
wkStart=k=>add(k,-((D(k).getDay()-S.set.week+7)%7)),addM=(m,n)=>{const[y,a]=m.split('-').map(Number),d=new Date(y,a-1+n,1);return d.getFullYear()+'-'+p2(d.getMonth()+1)},mLen=m=>{const[y,a]=m.split('-').map(Number);return new Date(y,a,0).getDate()},
clock=t=>t?new Date(2000,0,1,...t.split(':').map(Number)).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'Any time',pl=(n,w)=>n+' '+w+(n===1?'':'s'),
DAY=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],DAYL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],order7=()=>[0,1,2,3,4,5,6].map(i=>(i+S.set.week)%7);

/* ---------- state ----------
   task  {id,n,c,t,rep:{k,days,n,u},start,from,end,skip[],rem,o,mk,u}
   log   {month:{date:{taskId:{s,u,n,c,t,o}}}}  s: 1 done, 0 missed, 2 pending, -1 removed */
const LS='routine.v1',SET0={theme:'auto',week:1,goal:100,remind:true,sound:true,noDemo:false,epoch:0,sg:8,bed:null,look:{},cats:[],u:0};
let S={tasks:{},log:{},set:{...SET0},uid:null},demo=false,loading=false,T=today(),sel=T,tab='today',mon=T.slice(0,7),calSel=T,range='d',bar=null,ordering=false,memo={};
const isDemo=id=>id.startsWith('s-'),now=()=>Date.now();
function occurs(t,k){
  if(k<t.from||k<t.start||(t.end&&k>t.end)||t.skip?.includes(k))return false;
  const r=t.rep,g=gap(t.start,k);
  if(r.k==='once')return k===t.start;if(r.k==='daily')return true;if(r.k==='weekly')return r.days.includes(D(k).getDay());
  if(r.u==='d')return g%r.n===0;if(r.u==='w')return g%(7*r.n)===0;
  const a=D(t.start),b=D(k),md=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();return md%r.n===0&&b.getDate()===Math.min(a.getDate(),mLen(k.slice(0,7)));
}
const entry=(k,id)=>S.log[k.slice(0,7)]?.[k]?.[id];
// small tasks inside a task: the task holds the list (sub), each day keeps its own ticks (sb). Past days stay as they were
const withTicks=(t,x)=>t?.sub?.length?t.sub.map(q=>({i:q.i,n:q.n,d:x?.sb?.find(z=>z.i===q.i)?.d?1:0})):null;
const steps=(k,id)=>k<T?entry(k,id)?.sb||null:withTicks(S.tasks[id],entry(k,id));
function items(k){
  if(memo[k])return memo[k];const e=S.log[k.slice(0,7)]?.[k]||{},out=[],seen={};
  for(const t of Object.values(S.tasks))if(occurs(t,k)){const x=e[t.id];if(x?.s===-1)continue;if(k<T&&x&&x.s!==2)continue;seen[t.id]=1;
    out.push({id:t.id,n:t.n,c:t.c,t:t.t,o:t.o,rem:t.rem,kg:t.king?1:0,b:x?.b,w:x?.w,ct:x?.ct,rep:t.rep.k,s:k<T?0:x?.s===1?1:2})}
  for(const id in e)if(!seen[id]&&(e[id].s===1||(e[id].s===0&&k<T)))out.push({id,...e[id],rep:S.tasks[id]?.rep.k});
  return memo[k]=out.sort((a,b)=>(b.kg||0)-(a.kg||0)||a.o-b.o);
}
const tally=k=>{const a=items(k),d=a.filter(x=>x.s===1).length,m=a.filter(x=>x.s===0).length;return{all:a.length,d,m}},pct=(d,m)=>d+m?Math.round(d/(d+m)*100):null;
const firstDay=()=>{let a=T;for(const m in S.log)for(const k in S.log[m])if(k<a)a=k;for(const t of Object.values(S.tasks))if(t.from<a)a=t.from;return a};

/* ---------- saving: this device at once, then the account copy ---------- */
let col=null,synced=false,cloud='wait',dirty=new Set(),busy=false,timer=0,saving=0;
function saveLocal(){if(demo)return;try{localStorage[LS]=JSON.stringify({...S,dirty:[...dirty]})}catch{}}
function touch(...ids){memo={};if(demo){demo=false;for(const id in S.tasks)dirty.add('t_'+id);for(const m in S.log)dirty.add('m_'+m);dirty.add('settings')}ids.forEach(i=>dirty.add(i));saveLocal();clearTimeout(timer);timer=setTimeout(flush,1000)}
const doc=id=>id==='settings'?{...S.set}:id[0]==='t'?S.tasks[id.slice(2)]:{days:S.log[id.slice(2)]||{}};
async function flush(){
  if(!col||!synced||busy)return;busy=true;
  while(dirty.size){const ids=[...dirty];dirty.clear();saving=ids.length;
    // hand every change over at once, so closing the page straight away loses nothing
    const done=await Promise.allSettled(ids.map(id=>{const v=doc(id);return v?col.doc(id).set(JSON.parse(JSON.stringify(v))):col.doc(id).delete()}));saving=0;
    const bad=done.findIndex(x=>x.status==='rejected');if(bad<0){cloud='ok';continue}
    done.forEach((x,i)=>{if(x.status==='rejected')dirty.add(ids[i])});const c=done[bad].reason?.code;cloud=c==='unavailable'||c==='resource_exhausted'?'late':'off';if(cloud==='late')timer=setTimeout(flush,15e3);break}
  busy=false;saveLocal();if(tab==='preferences')drawSettings();
}
function setLog(k,id,v){const m=k.slice(0,7);if(v.s!==-1&&!v.sb){const l=steps(k,id);if(l)v.sb=l}((S.log[m]??={})[k]??={})[id]=v;return'm_'+m}
function mergeDoc(id,v){ // newest change wins, per task and per checkmark; returns true if this device had something newer
  if(id==='settings'){if((v.u||0)>=S.set.u){S.set={...SET0,...v};return false}return true}
  if(id.startsWith('t_')){const i=id.slice(2),l=S.tasks[i];if(!v.rep||v.u<=S.set.epoch)return false;if(!l||v.u>=l.u){S.tasks[i]=JSON.parse(JSON.stringify(v));return false}return true}
  if(!id.startsWith('m_'))return false;
  const m=id.slice(2),L=S.log[m]??={};let mine=false;
  for(const k in v.days||{})for(const i in v.days[k]){const r=v.days[k][i],l=L[k]?.[i];if(r.u<=S.set.epoch)continue;if(!l||r.u>=l.u)(L[k]??={})[i]={...r}}
  for(const k in L)for(const i in L[k])if(!(v.days?.[k]?.[i]?.u>=L[k][i].u))mine=true;
  return mine;
}
// another tab saved something: take it in, so this tab never writes over it
addEventListener('storage',e=>{if(e.key!==LS||!e.newValue)return;let v;try{v=JSON.parse(e.newValue)}catch{return}if(!v?.tasks||(v.uid||null)!==(S.uid||null))return;
  if(demo){demo=false;S={tasks:{},log:{},set:{...SET0},uid:S.uid}}if(v.set.epoch>S.set.epoch)purge(v.set.epoch);mergeDoc('settings',v.set);for(const i in v.tasks)mergeDoc('t_'+i,v.tasks[i]);for(const m in v.log)mergeDoc('m_'+m,{days:v.log[m]});memo={};loading=false;applyTheme();if(!dragging)render()});
async function connect(){
  const c=window.claude;if(!c?.use){cloud='off';return ready()}
  const wait=setTimeout(()=>{if(loading){loading=false;if(!hasData())seed();render()}},8000);
  try{const[db,user]=await Promise.all([c.use('db'),c.use('user')]),uid=await user?.id();if(!db||!uid)throw 0;
    if(S.uid&&S.uid!==uid){S={tasks:{},log:{},set:{...SET0},uid};dirty.clear();demo=false}S.uid=uid;col=db.collection('data/users/'+uid);
    col.onSnapshot(q=>{
      const first=!synced&&!q.metadata.fromCache,docs=q.docs.filter(d=>d.exists);
      if(docs.length&&demo){demo=false;S={tasks:{},log:{},set:{...SET0},uid}}
      const seen={},st=docs.find(d=>d.id==='settings');docs.sort((a,b)=>(b.id==='settings')-(a.id==='settings'));
      if(st&&st.data().epoch>S.set.epoch)purge(st.data().epoch);
      for(const d of docs){seen[d.id]=1;if(d.metadata.hasPendingWrites)continue;if(mergeDoc(d.id,d.data())&&first)dirty.add(d.id)}
      if(first){synced=true;cloud='ok';clearTimeout(wait);if(!demo&&hasData()){for(const i in S.tasks)if(!seen['t_'+i])dirty.add('t_'+i);for(const m in S.log)if(!seen['m_'+m])dirty.add('m_'+m);if(!seen.settings)dirty.add('settings')}
        for(const id of dirty)if(id.startsWith('t_')&&!S.tasks[id.slice(2)]&&!seen[id])dirty.delete(id);
        return ready()}
      memo={};saveLocal();if(docs.length)loading=false;if(!dragging)render();
    },()=>{cloud='off';col=null;clearTimeout(wait);ready()});
  }catch{cloud='off';clearTimeout(wait);ready()}
}
const hasData=()=>Object.keys(S.tasks).length>0||S.set.noDemo;
function ready(){loading=false;memo={};if(!hasData())seed();else{rollover();flush()}saveLocal();applyTheme();render()}
function purge(ep){S.set.epoch=ep;for(const i in S.tasks)if(S.tasks[i].u<=ep)delete S.tasks[i];for(const m in S.log)for(const k in S.log[m])for(const i in S.log[m][k])if(S.log[m][k][i].u<=ep)delete S.log[m][k][i];memo={}}

/* ---------- midnight: unfinished tasks become missed, history is frozen ---------- */
function rollover(){
  if(demo)return;const ch=new Set();memo={};
  for(const t of Object.values(S.tasks)){let k=t.from>t.start?t.from:t.start;const stop=t.end&&t.end<T?add(t.end,1):T;
    for(;k<stop;k=add(k,1)){if(t.rep.k==='once'&&k>t.start)break;const x=entry(k,t.id);if(x&&x.s!==2)continue;
      if(occurs(t,k))ch.add(setLog(k,t.id,{s:0,u:Math.max(+D(k),t.mk||0,x?.u||0),n:t.n,c:t.c,t:t.t,o:t.o,kg:t.king?1:0,...(x?.ct?{ct:x.ct}:{}),...(t.sub?.length?{sb:withTicks(t,x)}:{})}))}}
  memo={};if(ch.size)touch(...ch);
}
function tick(){const n=today();if(n!==T){const old=T;T=n;memo={};if(!demo&&(synced||cloud==='off'))rollover();if(sel===old)sel=n;if(calSel===old)calSel=n;if(mon===old.slice(0,7))mon=n.slice(0,7);if(demo)seed();render();const y=tally(old);if(y.all)toast(`A new day. Yesterday you completed ${y.d} of ${y.all}.`)}remind()}

/* ---------- sample routine, kept only once something is changed ---------- */
function seed(){
  demo=true;let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,from=add(T,-160),tk=(id,n,c,t,rep,q,rem=null,start=from)=>({id:'s-'+id,n,c,t,rep,start,from:start,end:null,skip:[],rem,o:+t.replace(':',''),mk:1,u:1,q});
  const wd={k:'weekly',days:[1,2,3,4,5]},dl={k:'daily'};S.log={};S.tasks={};
  for(const t of [tk(1,'Fajr prayer','Prayer','05:15',dl,.92,0),tk(2,'Read Quran','Quran','06:00',dl,.84),tk(3,'Plan the day','Work','08:30',wd,.95),tk(4,'Deep work session','Work','10:00',wd,.8,15),tk(5,'Evening walk','Health','17:45',dl,.74,15),tk(6,'Water the plants','Home','18:30',{k:'custom',n:3,u:'d'},.88),tk(7,'Call the family','Personal','19:00',{k:'weekly',days:[0]},.9),tk(8,'Evening dhikr','Dhikr','21:30',dl,.7,0)]){
    const q=t.q;delete t.q;S.tasks[t.id]=t;
    for(let k=from;k<T;k=add(k,1))if(occurs(t,k)){const g=gap(k,T),good=g<5||(g>16&&g<27),w=D(k).getDay();setLog(k,t.id,{s:good||rnd()<q*(w===0?.72:w===6?.86:1)?1:0,u:1,n:t.n,c:t.c,t:t.t,o:t.o,kg:t.king?1:0})}}
  for(const x of(memo={},items(T)).slice(0,3))setLog(T,x.id,{s:1,u:1,n:x.n,c:x.c,t:x.t,o:x.o,kg:x.kg});memo={};
}
function clearDemo(){const ch=[],u=now(),wasDemo=demo;if(wasDemo){S.tasks={};S.log={};demo=false;ch.push('settings')}else{for(const i in S.tasks)if(isDemo(i)){S.tasks[i].end='0000-01-01';S.tasks[i].u=u;ch.push('t_'+i)}for(const m in S.log)for(const k in S.log[m])for(const i in S.log[m][k])if(isDemo(i)){S.log[m][k][i]={s:-1,u};ch.push('m_'+m)}}S.set.noDemo=true;S.set.u=u;touch('settings',...ch);sel=calSel=T;mon=T.slice(0,7)}
const hasDemo=()=>demo||Object.values(S.tasks).some(t=>isDemo(t.id)&&t.end!=='0000-01-01');

/* ---------- actions ---------- */
function toggle(k,id){
  if(k>T)return toast(`You can check this off on ${long(k)}.`);
  const x=items(k).find(i=>i.id===id);if(!x)return;if(x.c==='Sleep')return openSleep(k,id);if(counts(k,x))return openCount(k,id);const to=x.s===1?(k<T?0:2):1;
  const m=setLog(k,id,{s:to,u:now(),n:x.n,c:x.c,t:x.t,o:x.o,kg:x.kg||0});touch(m);render();
  const li=$(`#tl li[data-id="${CSS.escape(id)}"]`);if(li&&to===1){li.classList.add('pop');setTimeout(()=>li.classList.remove('pop'),500);navigator.vibrate?.(12)}
  const c=tally(k);if(to===1&&c.d===c.all)toast(k===T?'Every task done today.':'That day is now complete.');
}
function toggleStep(k,id,i){
  if(k>T)return toast(`You can check this off on ${long(k)}.`);
  const x=items(k).find(q=>q.id===id),l=steps(k,id);if(!x||!l)return;const sb=l.map(q=>q.i===i?{...q,d:q.d?0:1}:q);
  touch(setLog(k,id,{...entry(k,id),s:x.s===1?1:k<T?0:2,u:now(),n:x.n,c:x.c,t:x.t,o:x.o,kg:x.kg||0,sb}));render();if(sb.find(q=>q.i===i).d)navigator.vibrate?.(12);
}
/* ---------- counter: phrases with a count and a daily goal ---------- */
const AR={'Astaghfirullah':'أستغفر الله','Alhamdulillah':'الحمد لله','SubhanAllah':'سبحان الله','Allahu Akbar':'الله أكبر','La ilaha illallah':'لا إله إلا الله','Salawat':'اللهم صل على محمد'};
function counts(k,x){const t=S.tasks[x.id];if(k<T)return x.ct||(t?.cnt?t.cnt.map(p=>({n:p.n,g:p.g,c:0})):null);return t?.cnt?t.cnt.map(p=>({n:p.n,g:p.g,c:x.ct?.find(q=>q.n===p.n)?.c||0})):null}
const total=x=>(x.ct||[]).reduce((a,p)=>a+p.c,0);
let cc=null;
function openCount(k,id){const x=items(k).find(i=>i.id===id);if(!x)return;const l=counts(k,x),i=l.findIndex(p=>p.c<p.g);cc={k,id,i:Math.max(0,i),add:false};$('#cTitle').textContent=x.n;$('#cDay').textContent=k===T?'Today':long(k);drawCount();$('#count').showModal()}
const cList=()=>counts(cc.k,items(cc.k).find(i=>i.id===cc.id)||{id:cc.id});
function saveCount(l){
  const{k,id}=cc,x=items(k).find(i=>i.id===id);if(!x)return;const done=l.length&&l.every(p=>p.c>=p.g);
  touch(setLog(k,id,{s:done?1:k<T?0:2,u:now(),n:x.n,c:x.c,t:x.t,o:x.o,kg:x.kg||0,ct:l}));drawCount();render();
}
function setCount(v){const l=cList(),p=l[cc.i],was=p.c;p.c=Math.max(0,Math.min(99999,Math.round(v)||0));if(p.c===was)return;const hit=was<p.g&&p.c>=p.g;saveCount(l);navigator.vibrate?.(hit?[60,50,60]:10);if(hit){$('#cTap').classList.add('hit');setTimeout(()=>$('#cTap').classList.remove('hit'),600)}}
function drawCount(){
  const l=cList();cc.i=Math.min(cc.i,l.length-1);const p=l[cc.i],live=cc.k===T,f=document.activeElement;
  $('#cName').textContent=p.n;$('#cAr').textContent=AR[p.n]||'';$('#cNum').textContent=p.c;$('#cOf').textContent=p.c>=p.g?'Goal of '+p.g+' reached':'of '+p.g;$('#cArc').style.strokeDashoffset=603*(1-Math.min(1,p.c/p.g));$('#cArc').style.opacity=p.c?1:0;$('#cTap').setAttribute('aria-label',`Count one ${p.n}. ${p.c} of ${p.g}`);
  if(f!==$('#cSet'))$('#cSet').value=p.c;if(f!==$('#cGoal'))$('#cGoal').value=p.g;$('#cGoal').disabled=!live;
  const h=l.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===cc.i}">${q.c>=q.g?ic('check'):''}${esc(q.n)} <span class="num">${q.c}</span></button>`).join('')+(live?`<button type="button" data-add aria-pressed="${cc.add}">${ic('plus')}Add</button>`:'');$('#cList').innerHTML=h;
  $('#cAdd').hidden=!cc.add;if(cc.add)$('#cSug').innerHTML=Object.keys(AR).filter(n=>!l.some(q=>q.n===n)).map(n=>`<button type="button" data-n="${esc(n)}">${esc(n)}</button>`).join('');
  $('#cDel').hidden=!live||l.length<2;$('#cAll').hidden=l.every(q=>q.c>=q.g);
}
const setCnt=c=>{const t=S.tasks[cc.id];t.cnt=c;t.u=now();touch('t_'+cc.id);saveCount(cList())};
function addPhrase(n){n=n.trim();if(!n)return $('#cNew').focus();const t=S.tasks[cc.id],i=t.cnt.findIndex(p=>p.n.toLowerCase()===n.toLowerCase());cc.add=false;$('#cNew').value='';if(i>=0){cc.i=i;return drawCount()}cc.i=t.cnt.length;setCnt([...t.cnt,{n,g:100}])}
$('#cTap').onclick=()=>setCount(cList()[cc.i].c+1);$('#cStep').onclick=e=>{const b=e.target.closest('button');if(b)setCount(cList()[cc.i].c+ +b.dataset.v)};
$('#cSet').oninput=e=>{if(e.target.value!=='')setCount(+e.target.value)};$('#cSet').onblur=()=>setTimeout(()=>cc&&$('#count').open&&drawCount());
$('#cGoal').onchange=e=>{const g=Math.max(1,Math.min(99999,Math.round(+e.target.value)||0)),t=S.tasks[cc.id];e.target.value=g;setCnt(t.cnt.map((p,i)=>i===cc.i?{n:p.n,g}:p))};
$('#cList').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('add'in b.dataset){cc.add=!cc.add;drawCount();if(cc.add)$('#cAdd').scrollIntoView({block:'nearest'})}else{cc.i=+b.dataset.i;cc.add=false;drawCount()}};
$('#cSug').onclick=e=>{const b=e.target.closest('button');if(b)addPhrase(b.dataset.n)};$('#cAddBtn').onclick=()=>addPhrase($('#cNew').value);$('#cNew').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addPhrase(e.target.value)}};
$('#cDel').onclick=()=>{const p=cList()[cc.i];ask('Remove this phrase?',`“${p.n}” and today’s count of ${p.c} will be removed. Earlier days keep their counts.`,'Remove',()=>setCnt(S.tasks[cc.id].cnt.filter((_,i)=>i!==cc.i)))};
$('#cAll').onclick=()=>{saveCount(cList().map(p=>({...p,c:Math.max(p.c,p.g)})));$('#count').close()};$('#cMore').onclick=()=>{$('#count').close();openInfo(cc.k,cc.id)};
function drawTotals(s){
  const r={};let days=0;s.days.forEach(d=>{let any=0;if(d.k<=T)items(d.k).forEach(x=>(x.ct||[]).forEach(p=>{if(!p.c)return;any=1;const q=r[p.n]??={n:p.n,c:0,t:0,b:0};q.c+=p.c;q.b=Math.max(q.b,p.c);if(d.k===T)q.t+=p.c}));days+=any});
  const v=Object.values(r).sort((a,b)=>b.c-a.c),sum=v.reduce((a,q)=>a+q.c,0),N=n=>n.toLocaleString();$('#ctCard').hidden=!v.length;if(!v.length)return;
  $('#ctSum').textContent=N(sum);$('#ctSub').textContent=`Counted this month over ${pl(days,'day')}`;$('#ctList').innerHTML=v.map(q=>`<li><p><span>${esc(q.n)}</span><b class="num">${N(q.c)}</b></p><div class="bar"><i style="width:${q.c/v[0].c*100}%"></i></div><small>${mon===T.slice(0,7)?`${N(q.t)} today, best`:'Best'} day ${N(q.b)}</small></li>`).join('');
}
/* ---------- sleep: a night belongs to the day you wake up ---------- */
const mn=t=>{const[h,m]=t.split(':').map(Number);return h*60+m},slept=x=>x.b&&x.w&&x.s===1?(mn(x.w)-mn(x.b)+1440)%1440:0,hm=m=>{m=Math.round(m);const h=Math.floor(m/60);return(h?h+' h':'')+(m%60||!h?(h?' ':'')+m%60+' min':'')},hhmm=d=>p2(d.getHours())+':'+p2(d.getMinutes());
let zz=null;
function openSleep(k,id){
  const x=items(k).find(i=>i.id===id);if(!x)return;zz={k,id};const run=k===T&&S.set.bed,has=slept(x),t=S.tasks[id]?.t;
  $('#zTitle').textContent=k===T?'Last night’s sleep':'Sleep before '+short(k);$('#zBed').value=has?x.b:run?hhmm(new Date(S.set.bed)):t||'22:00';$('#zWake').value=has?x.w:k===T&&(run||new Date().getHours()<12)?hhmm(new Date()):'06:00';
  $('#zErr').textContent='';$('#zDel').hidden=!(x.s===1);$('#zGo').hidden=k!==T||!!S.set.bed;drawSleep();$('#sleep').showModal();
}
function drawSleep(){const b=$('#zBed').value,w=$('#zWake').value,m=b&&w?(mn(w)-mn(b)+1440)%1440:0,g=S.set.sg*60;$('#zSum').textContent=m?hm(m):'–';$('#zCmp').textContent=!m?'Enter both times':m>=g?`You reached your ${S.set.sg} hour goal`:`${hm(g-m)} short of your ${S.set.sg} hour goal`;$('#zBar').style.width=Math.min(100,m/g*100)+'%'}
$('#sleep').addEventListener('input',()=>{$('#zErr').textContent='';drawSleep()});
$('#zForm').onsubmit=e=>{e.preventDefault();const{k,id}=zz,b=$('#zBed').value,w=$('#zWake').value,m=b&&w?(mn(w)-mn(b)+1440)%1440:0;if(!m)return $('#zErr').textContent='Enter the time you went to bed and the time you woke up.';if(m>1080)return $('#zErr').textContent='That is more than 18 hours. Check AM and PM.';
  const x=items(k).find(i=>i.id===id),ch=[setLog(k,id,{s:1,u:now(),n:x.n,c:x.c,t:x.t,o:x.o,kg:x.kg||0,b,w})];if(k===T&&S.set.bed){S.set.bed=null;S.set.u=now();ch.push('settings')}touch(...ch);$('#sleep').close();render();toast(`Sleep saved: ${hm(m)}.`)};
$('#zDel').onclick=()=>{const{k,id}=zz,x=items(k).find(i=>i.id===id);touch(setLog(k,id,{s:k<T?0:2,u:now(),n:x.n,c:x.c,t:x.t,o:x.o,kg:x.kg||0}));$('#sleep').close();render()};
const setBed=v=>{S.set.bed=v;S.set.u=now();touch('settings');render()};
$('#zGo').onclick=()=>{$('#sleep').close();setBed(now());toast('Sleep well. Tap “I’m awake” in the morning.')};
$('#bedStop').onclick=()=>ask('Cancel this sleep?','The bedtime you started will be cleared.','Clear bedtime',()=>setBed(null));
$('#bedWake').onclick=()=>{sel=T;render();const x=items(T).find(i=>i.c==='Sleep');x?openSleep(T,x.id):setBed(null)};
let night=null;
function drawNights(s){
  const N=s.days.map(d=>{const x=items(d.k).find(z=>slept(z));return{k:d.k,x,m:x?slept(x):0}}),v=N.filter(n=>n.m),live=Object.values(S.tasks).some(t=>t.c==='Sleep'&&(!t.end||t.end>=T));$('#slCard').hidden=!v.length&&!live;if($('#slCard').hidden)return;
  const avg=a=>a.reduce((p,c)=>p+c,0)/a.length,tm=f=>{const m=Math.round(avg(v.map(n=>(mn(f(n.x))+720)%1440))+720)%1440;return clock(p2(Math.floor(m/60))+':'+p2(m%60))},g=S.set.sg*60,mx=Math.max(g,...v.map(n=>n.m))*1.12;
  $('#slAvg').textContent=v.length?hm(avg(v.map(n=>n.m))):'–';$('#slSub').textContent=v.length?`${pl(v.length,"night")} logged, goal reached on ${v.filter(n=>n.m>=g).length}`:'Log your first night to see your average.';$('#slBed').textContent=v.length?tm(x=>x.b):'–';$('#slWake').textContent=v.length?tm(x=>x.w):'–';
  $('#nights').innerHTML=`<hr style="bottom:${g/mx*100}%"><em style="bottom:${g/mx*100}%">${S.set.sg} h</em>`+N.map((n,i)=>`<button data-i="${i}" tabindex="${n.m?0:-1}" aria-label="${short(n.k)}: ${n.m?hm(n.m):'not logged'}" class="${n.m>=g?'':'lo'} ${night===i?'on':''}"><i style="height:${n.m/mx*100}%"></i></button>`).join('');
  $('#nAxis').innerHTML=N.map((n,i)=>`<span>${i===0||(i+1)%5===0?i+1:''}</span>`).join('');const q=N[night];$('#nRead').textContent=q?`${short(q.k)}: ${q.m?`${clock(q.x.b)} to ${clock(q.x.w)}, ${hm(q.m)}`:'not logged'}`:'Tap a night to see its times.';
}
$('#nights').onclick=e=>{const b=e.target.closest('button');if(b){night=+b.dataset.i;drawNights(monthStat(mon));$(`#nights [data-i="${night}"]`)?.focus({preventScroll:true})}};
const clone=o=>JSON.parse(JSON.stringify(o));
function remove(k,id,all){
  const t=S.tasks[id],oldT=t&&clone(t),e=entry(k,id),oldE=e&&clone(e),u=now(),ch=[],nm=t?.n||e?.n;let ek=null;
  if(all){const at=k<T?T:k;t.end=add(at,-1);t.u=u;ch.push('t_'+id);if(at===T&&entry(T,id))ek=T}
  else{if(t&&k>=T){(t.skip??=[]).push(k);t.u=u;ch.push('t_'+id)}ek=k}
  const was=ek&&entry(ek,id)&&clone(entry(ek,id));if(ek&&(was||ek<=T))ch.push(setLog(ek,id,{s:-1,u}));
  touch(...ch);render();
  toast(`Deleted “${nm}”.`,()=>{const u=now(),c=[];if(oldT){S.tasks[id]={...oldT,u};c.push('t_'+id)}if(ek&&(was||ek<=T))c.push(setLog(ek,id,was?{...was,u}:{s:ek<T?0:2,u,n:nm,c:oldT?.c,t:oldT?.t,o:oldT?.o,kg:oldT?.king?1:0}));touch(...c);render()});
}

/* ---------- small pieces ---------- */
let tt=0;function toast(m,undo){const e=$('#toast'),b=e.lastElementChild;e.firstElementChild.textContent=m;b.hidden=!undo;b.onclick=()=>{undo?.();e.classList.remove('on')};e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),undo?6500:3200)}
let askCb=null;function ask(title,text,yes,cb,opts){$('#aTitle').textContent=title;$('#aText').textContent=text;$('#aYes').textContent=yes;$('#aOpts').innerHTML=(opts||[]).map((o,i)=>`<label class="opt"><input type="radio" name="ao" value="${o[0]}" ${i?'':'checked'}><span>${esc(o[1])}</span></label>`).join('');askCb=cb;$('#ask').showModal()}
$('#aYes').onclick=()=>{const v=$('#aOpts input:checked')?.value;$('#ask').close();askCb?.(v)};$('#aNo').onclick=()=>$('#ask').close();
function repText(t){const r=t.rep;if(r.k==='once')return'Once, on '+short(t.start);if(r.k==='daily')return'Every day';if(r.k==='weekly'){const s=[...r.days].sort().join();return s==='1,2,3,4,5'?'Every weekday':s==='0,6'?'Every weekend':'Every '+order7().filter(d=>r.days.includes(d)).map(d=>DAY[d]).join(', ')}const w={d:'day',w:'week',m:'month'}[r.u];return r.n===1?'Every '+w:`Every ${r.n} ${w}s`}
const remText=r=>r===0?'Reminder at the scheduled time':r===60?'Reminder 1 hour before':`Reminder ${r} minutes before`;
function applyTheme(){const r=document.documentElement,m=S.set.theme;m==='auto'?r.removeAttribute('data-mode'):r.setAttribute('data-mode',m);
  const L=S.set.look||{},v=(k,x)=>x?r.style.setProperty(k,x):r.style.removeProperty(k),mix=(c,p,b)=>`color-mix(in oklab,${c} ${p}%,${b})`;
  v('--fs',L.fs&&L.fs!==1?String(+L.fs):'');v('--done',hex(L.done)&&L.done);v('--wait',hex(L.wait)&&L.wait);v('--waitlite',hex(L.wait)&&`light-dark(${mix(L.wait,55,'#fff')},${mix(L.wait,45,'#1c1f1c')})`);v('--goldink',hex(L.wait)&&`light-dark(${mix(L.wait,68,'#000')},${L.wait})`);
  v('--miss',hex(L.miss)&&L.miss);v('--redink',hex(L.miss)&&`light-dark(${mix(L.miss,75,'#000')},${mix(L.miss,85,'#fff')})`);v('--bg',hex(L.bg)&&`light-dark(${L.bg},${mix(L.bg,7,'#0e100e')})`)}
const allCats=()=>[...new Set([...CATS,...(S.set.cats||[]).map(q=>q.n),...Object.values(S.tasks).filter(t=>!t.end||t.end>=T).map(t=>t.c)])];

/* ---------- today ---------- */
function drawToday(){
  const k=sel,a=loading?[]:items(k),c=loading?{all:0,d:0,m:0}:tally(k),g=gap(T,k);
  $('#dTitle').textContent=g===0?'Today':g===-1?'Yesterday':g===1?'Tomorrow':fmt(k,{weekday:'long'});$('#dDate').textContent=g>=-1&&g<=1?long(k):fmt(k,{day:'numeric',month:'long',year:'numeric'});$('#goToday').hidden=!g;
  const p=c.all?Math.round(c.d/c.all*100):0;$('#pText').textContent=loading?'Loading your tasks':!c.all?'No tasks':k>T?pl(c.all,'task')+' planned':`${c.d} of ${c.all} completed`;$('#pPct').textContent=c.all?p+'%':'';$('#pBar i').style.width=p+'%';$('#pBar').setAttribute('aria-valuenow',p);
  // week strip: nodes are kept so the pill can glide
  const st=wkStart(k),days=[...Array(7)].map((_,i)=>add(st,i)),el=$('#strip');if(el.children.length!==7)el.innerHTML='<button><small></small><span></span></button>'.repeat(7);
  const a1=days[0],a2=days[6];$('#wkLabel').textContent=a1.slice(0,7)===a2.slice(0,7)?fmt(k,{month:'long',year:'numeric'}):fmt(a1,{month:'short'})+' to '+fmt(a2,{month:'short',year:'numeric'});
  days.forEach((d,i)=>{const b=el.children[i],on=d===k,q=loading?{all:0}:tally(d),full=d<=T&&q.all&&q.d===q.all;b.dataset.k=d;b.className=(on?'on ':'')+(d===T?'now':'');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',long(d)+(full?', all completed':''));b.firstChild.textContent=fmt(d,{weekday:'short'})[0];const h=on?fmt(d,{day:'numeric',month:'short'}):full?ic('check'):String(D(d).getDate());if(b._h!==h)b.lastChild.innerHTML=b._h=h});
  // timeline
  let nx=false;const st2=a.map(x=>x.s===1?'done':x.s===0?'missed':k===T&&!nx?(nx=true,'next'):'later'),tl=$('#tl'),lab={done:'Completed',missed:'Missed',next:'Pending',later:'Pending'};
  const ids=a.map(x=>x.id).join('|')+k;
  if(tl.dataset.ids!==ids){tl.dataset.ids=ids;tl.innerHTML=a.map(x=>`<li data-id="${esc(x.id)}"><button class="ck"><i>${ic('check').replace('"i"','"i y"')}${ic('x').replace('"i"','"i x"')}</i></button><button class="row"><span><b></b><span class="meta"></span></span>${ic('right')}</button><button class="grip">${ic('grip')}</button><div class="subs" role="group"></div></li>`).join('')}
  a.forEach((x,i)=>{const li=tl.children[i];li.dataset.s=st2[i];li.dataset.n=st2[i+1]||'';const[ck,row,gr,sb]=li.children,sl=steps(k,x.id),sh=(sl||[]).map(q=>`<button data-b="${esc(q.i)}" aria-pressed="${!!q.d}"><i>${ic('check')}</i><span>${esc(q.n)}</span></button>`).join('');li.classList.toggle('has',!!sl);sb.setAttribute('aria-label','Inside '+x.n);if(sb._h!==sh){const f=sb.contains(document.activeElement)&&document.activeElement.dataset.b;sb.innerHTML=sb._h=sh;if(f)sb.querySelector(`[data-b="${CSS.escape(f)}"]`)?.focus({preventScroll:true})}ck.setAttribute('aria-label',`${x.kg?'King task, ':''}${x.n}: ${lab[st2[i]]}. ${x.s===1?'Undo':'Mark as completed'}`);gr.setAttribute('aria-label',`Move ${x.n}. Use the up and down arrow keys`);row.querySelector('b').textContent=x.n;li.classList.toggle('king',!!x.kg);if(x.kg)row.querySelector('b').insertAdjacentHTML('afterbegin',ic('king'));
    const cl=k<=T&&counts(k,x),h=`<span class="cat">${catI(x.c)}${esc(catL(x.c))}</span><span class="tm"${cl&&!x.t?' hidden':''}>${ic('clock')}${esc(x.c==='Sleep'?(slept(x)?`${clock(x.b)} to ${clock(x.w)}`:k===T?'Last night':'Night before'):clock(x.t))}${x.rem!=null&&x.s===2?ic('bell'):''}</span>${cl?`<span class="cts">${cl.map(p=>`<span>${esc(p.n)} <b class="num">${p.c}</b>/${p.g}</span>`).join('')}</span>`:''}${slept(x)?`<span class="hrs">${hm(slept(x))}</span>`:''}${x.s===0?'<span class="red">Missed</span>':''}`,mt=row.querySelector('.meta');li.classList.toggle('ctr',!!(S.tasks[x.id]?.cnt||x.ct));if(mt._h!==h)mt.innerHTML=mt._h=h});
  const canOrd=k>=T&&a.length>1;if(!canOrd)ordering=false;$('#ordBtn').hidden=!canOrd;$('#ordBtn').textContent=ordering?'Finish':'Reorder';tl.classList.toggle('ord',ordering);
  const em=$('#tlEmpty');em.hidden=!!a.length;if(!a.length){em.children[0].textContent=loading?'One moment':k<T?'Nothing was scheduled':'A clear day';em.children[1].textContent=loading?'Loading your tasks.':k<T?'There is no history for this day.':'Add a task to start your routine.'}
  const rp=due();$('#rpBar').hidden=!rp;if(rp)$('#rpBar p').textContent=`Your ${fmt(rp.m+'-01',{month:'long'})} report is ready`;
  $('#bedBar').hidden=loading||!S.set.bed;if(S.set.bed)$('#bedBar p').textContent='Went to bed at '+new Date(S.set.bed).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});$('#addFoot').hidden=loading;$('#demoNote').hidden=loading||!hasDemo();
}
$('#strip').onclick=e=>{const b=e.target.closest('button');if(b&&!swiped){sel=b.dataset.k;render()}};
let sx=0,swiped=false;$('#strip').addEventListener('pointerdown',e=>{sx=e.clientX;swiped=false});$('#strip').addEventListener('pointermove',e=>{if(sx&&Math.abs(e.clientX-sx)>44&&(e.buttons||e.pointerType==='touch')){swiped=true;sel=add(sel,e.clientX<sx?7:-7);sx=0;render()}});addEventListener('pointerup',()=>sx=0);
$('#tl').onclick=e=>{const li=e.target.closest('li');if(!li||dragged)return;const st=e.target.closest('.subs button');if(st){if(!ordering)toggleStep(sel,li.dataset.id,st.dataset.b)}else if(e.target.closest('.ck'))toggle(sel,li.dataset.id);else if(e.target.closest('.row')&&!ordering){const x=items(sel).find(i=>i.id===li.dataset.id);x&&sel<=T&&counts(sel,x)?openCount(sel,x.id):openInfo(sel,li.dataset.id)}};

/* ---------- drag: hold a task, pull with a mouse, or use the handles ---------- */
let dragging=null,dragged=false,press=null;
function move(id,to){const a=items(sel),i=a.findIndex(x=>x.id===id);if(i<0||to<0||to>=a.length||i===to)return;if(a[i].kg)return render(),toast('The king task always stays at the top.');const pins=a.filter(x=>x.kg).length,b=a.filter(x=>x.id!==id&&!x.kg);to=Math.max(0,to-pins);const l=b[to-1]?.o,r=b[to]?.o,t=S.tasks[id];if(!t)return;t.o=l==null?r-10:r==null?l+10:(l+r)/2;t.u=now();const ch=['t_'+id],en=entry(T,id);if(en&&en.s===1&&!occurs(t,T)){en.o=t.o;en.u=now();ch.push('m_'+T.slice(0,7))}touch(...ch);render()}
function dragStart(li,y){const tl=$('#tl'),ls=[...tl.children];dragging={li,y,ls,i:ls.indexOf(li),to:ls.indexOf(li),r:ls.map(l=>({t:l.offsetTop,h:l.offsetHeight})),s:scrollY};li.classList.add('drag');tl.classList.add('sorting');navigator.vibrate?.(15);dragged=true;edge()}
function dragMove(y){const d=dragging;if(!d)return;d.last=y;const dy=y-d.y+scrollY-d.s,me=d.r[d.i],mid=me.t+dy+me.h/2;d.li.style.transform=`translateY(${dy}px) scale(1.02)`;d.to=d.r.filter((q,j)=>j!==d.i&&mid>q.t+q.h/2+(j>d.i?-me.h/2:me.h/2)*.2).length;d.ls.forEach((l,j)=>{if(j!==d.i)l.style.transform=j>d.i&&j<=d.to?`translateY(${-me.h}px)`:j<d.i&&j>=d.to?`translateY(${me.h}px)`:''})}
function dragEnd(ok){clearTimeout(press?.t);press=null;const d=dragging;if(!d)return;dragging=null;d.li.classList.remove('drag');$('#tl').classList.remove('sorting');d.ls.forEach(l=>l.style.transform='');if(ok&&d.to!==d.i)move(d.li.dataset.id,d.to);else render();setTimeout(()=>dragged=false,60)}
$('#tl').addEventListener('pointerdown',e=>{const li=e.target.closest('li');if(!li||sel<T||e.button||$('#tl').children.length<2)return;dragged=false;const y=e.clientY,x=e.clientX;if(e.target.closest('.grip')){e.preventDefault();return dragStart(li,y)}if(e.target.closest('.ck'))return;press={li,x,y,mouse:e.pointerType==='mouse',t:setTimeout(()=>{if(press)dragStart(li,press.y)},380)}});
addEventListener('pointermove',e=>{if(dragging)return dragMove(e.clientY);if(press){const m=Math.hypot(e.clientX-press.x,e.clientY-press.y);if(press.mouse&&m>7){clearTimeout(press.t);dragStart(press.li,press.y);dragMove(e.clientY)}else if(!press.mouse&&m>9){clearTimeout(press.t);press=null}}});
addEventListener('pointerup',()=>dragEnd(true));addEventListener('pointercancel',()=>dragEnd(false));
document.addEventListener('touchmove',e=>{if(dragging)e.preventDefault()},{passive:false});$('#tl').addEventListener('contextmenu',e=>e.preventDefault());
const edge=()=>{if(!dragging)return;requestAnimationFrame(edge);if(!dragging.last)return;const y=dragging.last,v=y<90?-9:y>innerHeight-130?9:0;if(v){scrollBy(0,v);dragMove(y)}};
$('#tl').addEventListener('keydown',e=>{const g=e.target.closest('.grip'),d={ArrowUp:-1,ArrowDown:1}[e.key];if(!g||!d)return;e.preventDefault();const li=g.closest('li'),id=li.dataset.id;move(id,[...$('#tl').children].indexOf(li)+d);$(`#tl li[data-id="${CSS.escape(id)}"] .grip`)?.focus()});
$('#ordBtn').onclick=()=>{ordering=!ordering;render()};

/* ---------- task details ---------- */
let cur=null;
function openInfo(k,id){
  const x=items(k).find(i=>i.id===id);if(!x)return;const t=S.tasks[id],live=t&&!(t.end&&t.end<T);cur={k,id};$('#iTitle').textContent=x.n;
  $('#iFacts').innerHTML=`${x.kg?`<p>${ic('king')}King task</p>`:''}<p>${catI(x.c)}${esc(catL(x.c))}</p>${slept(x)?`<p>${ic('Sleep')}${clock(x.b)} to ${clock(x.w)}, ${hm(slept(x))}</p>`:''}<p>${ic('clock')}${x.c==='Sleep'&&x.t?'Bedtime ':''}${esc(clock(x.t))}</p>${t?`<p>${ic('repeat')}${esc(live?repText(t):'No longer scheduled')}</p>`:''}${t?.rem!=null&&live?`<p>${ic('bell')}${remText(t.rem)}</p>`:''}`;
  const past=[];for(let d=T,i=0;past.length<14&&i<120;i++,d=add(d,-1)){const e=items(d).find(z=>z.id===id);if(e&&e.s!==2)past.unshift(e.s)}
  $('#iPast').innerHTML=past.length>1?`<p class="sub">Last ${past.length} times: ${past.filter(Boolean).length} completed</p><div class="dots" aria-hidden="true">${past.map(s=>`<i style="background:var(--${s?'done':'miss'})"></i>`).join('')}</div>`:'';
  const b=$('#iToggle');b.hidden=k>T;b.textContent=counts(k,x)?'Open counter':x.c==='Sleep'?(slept(x)?'Edit sleep times':'Log sleep'):x.s===1?(k<T?'Mark as missed':'Mark as not done'):'Mark as completed';$('#iEdit').hidden=!live||(t.rep.k==='once'&&k<T);$('#info').showModal();
}
$('#iToggle').onclick=()=>{$('#info').close();toggle(cur.k,cur.id)};
$('#iEdit').onclick=()=>{$('#info').close();openEdit(cur.id)};
$('#iDel').onclick=()=>{const{k,id}=cur,t=S.tasks[id],x=items(k).find(i=>i.id===id);$('#info').close();const rec=t&&t.rep.k!=='once'&&!(t.end&&t.end<T);
  rec?ask('Delete this task?',`“${x.n}” repeats. Past history stays in your records.`,'Delete',v=>remove(k,id,v==='all'),[['one','Only '+short(k)],['all',k<T?'All days from today on':k===T?'Today and all future days':'This and all future days']])
  :ask('Delete this task?',`“${x.n}” will be removed from ${short(k)}.`,'Delete',()=>remove(k,id,false))};

/* ---------- add and edit ---------- */
let F=null;
function openEdit(id,draft){
  const t=id&&S.tasks[id],st=t?t.start:sel<T?T:sel;
  F=draft||{id:id||null,name:t?.n||'',cat:t?.c||'Health',other:false,catNew:'',time:t?.t||'',date:t?(t.rep.k==='once'&&st<T?T:st):st,rep:t?.rep.k||'daily',days:t?.rep.days||[D(st).getDay()],n:t?.rep.n||2,unit:t?.rep.u||'d',rem:t?.rem??'',king:!!t?.king,count:!!t?.cnt,sub:clone(t?.sub||[])};F.sub??=[];
  $('#eTitle').textContent=F.id?'Edit task':'New task';$('#fName').value=F.name;$('#fCatNew').value=F.catNew;$('#fTime').value=F.time;$('#fDate').value=F.date;$('#fN').value=F.n;$('#fUnit').value=F.unit;$('#fRem').value=String(F.rem);$('#fKing').checked=!!F.king;$('#fCount').checked=!!F.count;$('#fErr').textContent='';drawForm();drawSubs();if(!$('#edit').open)$('#edit').showModal();$('#edit').scrollTop=0;if(!F.id&&!draft)$('#fName').focus();else $('#eTitle').focus?.();
}
function drawForm(){
  const cs=[...new Set([...allCats(),F.cat])];
  const chip=c=>`<button type="button" data-c="${esc(c)}" aria-pressed="${!F.other&&c===F.cat}">${catI(c)}${esc(catL(c))}</button>`,show=c=>c===F.cat||!catO(c)?.off;$('#fCats').innerHTML='<h3>Faith</h3>'+FAITH.filter(show).map(chip).join('')+'<h3>Everyday</h3>'+cs.filter(c=>!FAITH.includes(c)&&show(c)).map(chip).join('')+`<button type="button" data-o aria-pressed="${F.other}">${ic('plus')}New</button>`;$('#fCatNew').hidden=!F.other;
  $$('#fRep button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===F.rep));$('#fDays').hidden=F.rep!=='weekly';$('#fDays').innerHTML=order7().map(d=>`<button type="button" data-d="${d}" aria-label="${DAYL[d]}" aria-pressed="${F.days.includes(d)}">${DAY[d]}</button>`).join('');$('#fEvery').hidden=F.rep!=='custom';$('#fTimeL').textContent=!F.other&&F.cat==='Sleep'?'Bedtime':'Time (optional)';$('#fDateL').textContent=F.rep==='once'?'Date':'Starts on';
}
// the small tasks inside this one
const SUGGEST=[[/\b(fajr|fajir|subh|sobh)\b/i,['Adkar sabah','2 pages Quran']]],newStep=n=>({i:now().toString(36)+Math.random().toString(36).slice(2,6),n});
function drawSug(){const has=F.sub.map(q=>q.n.trim().toLowerCase()),l=(SUGGEST.find(a=>a[0].test(F.name))?.[1]||[]).filter(n=>!has.includes(n.toLowerCase()));$('#fSug').hidden=!l.length;$('#fSug').innerHTML=l.map(n=>`<button type="button" data-n="${esc(n)}">${ic('plus')}${esc(n)}</button>`).join('')}
function drawSubs(focus){$('#fSubs').innerHTML=F.sub.map((q,i)=>`<div class="addr"><input value="${esc(q.n)}" maxlength="60" autocomplete="off" enterkeyhint="next" aria-label="Task inside, number ${i+1}" placeholder="Name of the small task"><button type="button" class="ib" data-x="${i}" aria-label="Remove ${esc(q.n||'this small task')}">${ic('x')}</button></div>`).join('');drawSug();if(focus)$$('#fSubs input').at(-1)?.focus()}
const addStep=n=>{pull();if(n)F.sub=F.sub.filter(q=>q.n.trim());F.sub.push(newStep(n||''));drawSubs(!n)};
$('#fSubAdd').onclick=()=>addStep();$('#fSug').onclick=e=>{const b=e.target.closest('button');if(b)addStep(b.dataset.n)};
$('#fSubs').onclick=e=>{const b=e.target.closest('[data-x]');if(b){pull();F.sub.splice(+b.dataset.x,1);drawSubs()}};
$('#fSubs').onkeydown=e=>{if(e.key!=='Enter'||!e.target.matches('input'))return;e.preventDefault();const l=$$('#fSubs input'),i=l.indexOf(e.target);if(l[i+1])l[i+1].focus();else if(e.target.value.trim())addStep()};
const pull=()=>{$$('#fSubs input').forEach((e,i)=>{if(F.sub[i])F.sub[i].n=e.value});Object.assign(F,{name:$('#fName').value,catNew:$('#fCatNew').value,time:$('#fTime').value,date:$('#fDate').value,n:$('#fN').value,unit:$('#fUnit').value,rem:$('#fRem').value,king:$('#fKing').checked,count:$('#fCount').checked})};
$('#form').addEventListener('input',()=>{pull();drawSug();$('#fErr').textContent=''});
$('#fCats').onclick=e=>{const b=e.target.closest('button');if(!b)return;pull();F.other='o'in b.dataset;if(!F.other)F.cat=b.dataset.c;drawForm();if(F.other)$('#fCatNew').focus()};
$('#fRep').onclick=e=>{const b=e.target.closest('button');if(b){pull();F.rep=b.dataset.v;drawForm();$('#fErr').textContent=''}};
$('#fDays').onclick=e=>{const b=e.target.closest('button');if(b){const d=+b.dataset.d;F.days=F.days.includes(d)?F.days.filter(x=>x!==d):[...F.days,d];b.setAttribute('aria-pressed',F.days.includes(d));$('#fErr').textContent=''}};
$('#form').onsubmit=e=>{e.preventDefault();pull();
  const old=F.id&&S.tasks[F.id],bad=(m,s)=>{$('#fErr').textContent=m;$(s)?.focus()},n=F.name.trim(),c=F.other?F.catNew.trim():F.cat,N=Math.round(+F.n);
  if(!n)return bad('Give the task a name.','#fName');if(!c)return bad('Name the new category.','#fCatNew');if(!F.date)return bad('Choose a date.','#fDate');if(F.date<T&&!(old&&F.date===old.start&&F.rep!=='once'))return bad('Choose today or a later date.','#fDate');
  if(F.rep==='weekly'&&!F.days.length)return bad('Choose at least one day of the week.');if(F.rep==='custom'&&!(N>=1&&N<=99))return bad('Enter a number from 1 to 99.','#fN');if(F.rem!==''&&!F.time)return bad('Set a time to use a reminder.','#fTime');
  if(!demo&&(synced||cloud==='off'))rollover();
  const id=F.id||now().toString(36)+Math.random().toString(36).slice(2,6),rep=F.rep==='weekly'?{k:'weekly',days:[...F.days].sort()}:F.rep==='custom'?{k:'custom',n:N,u:F.unit}:{k:F.rep},u=now();
  let o=old?.o;if(!old||old.t!==F.time){const v=Object.values(S.tasks).filter(t=>t.id!==id&&(!t.end||t.end>=T)).sort((a,b)=>a.o-b.o),i=F.time?v.findIndex(t=>!t.t||t.t>F.time):-1;o=!v.length?100:i<0?v.at(-1).o+10:i===0?v[0].o-10:(v[i-1].o+v[i].o)/2}
  if(demo)touch();
  S.tasks[id]={id,n,c,t:F.time,rep,start:F.date,from:F.date>T?F.date:T,end:old?.end||null,skip:old?.skip||[],rem:F.rem===''?null:+F.rem,o,king:!!F.king,cnt:F.count?old?.cnt||[{n:c==='Dhikr'&&!old?(Object.keys(AR).find(a=>a.toLowerCase()===n.toLowerCase())||n):n,g:100}]:null,sub:F.sub.map(q=>({i:q.i,n:q.n.trim()})).filter(q=>q.n),mk:old?.mk||u,u};
  const ch=['t_'+id];if(F.king)for(const t of Object.values(S.tasks))if(t.king&&t.id!==id){t.king=false;t.u=u;ch.push('t_'+t.id)}
  const en=entry(T,id);if(en&&en.s>0){Object.assign(en,{n,c,t:F.time,o,u,kg:F.king?1:0});const sb=withTicks(S.tasks[id],en);if(sb)en.sb=sb;else delete en.sb;ch.push('m_'+T.slice(0,7))}else if(en?.s===-1&&!old)delete S.log[T.slice(0,7)][T][id];
  touch(...ch);$('#edit').close();if(!occurs(S.tasks[id],sel)){for(let k=T,i=0;i<400;i++,k=add(k,1))if(occurs(S.tasks[id],k)){sel=k;break}}
  if(tab!=='today')go('today');render();toast(old?'Changes saved.':`Added for ${sel===T?'today':short(sel)}.`);F=null;
};
$('#edit').addEventListener('close',()=>F=null);

/* ---------- calendar ---------- */
function drawCal(){
  $('#dow').innerHTML=order7().map(d=>`<span>${DAY[d]}</span>`).join('');
  const f=mon+'-01',lead=(D(f).getDay()-S.set.week+7)%7;let h='<span style="visibility:hidden"></span>'.repeat(lead);
  for(let i=1;i<=mLen(mon);i++){const k=mon+'-'+p2(i),c=tally(k),n=c.d+c.m,cl=k>T?(c.all?'plan':'none'):!c.all?'none':k===T?(c.d===c.all?'full':c.d?'':'plan'):c.m?'':'full',base=k===T?c.all:n;
    h+=`<button data-k="${k}" class="${cl} ${k===T?'now':''} ${k===calSel?'on':''}" aria-pressed="${k===calSel}" aria-label="${long(k)}: ${k>T?pl(c.all,'task')+' planned':`${c.d} completed, ${c.m} missed`}"><span style="--p:${base?c.d/base*100:0}%;${k===T&&c.d<c.all&&c.d?`background:conic-gradient(var(--done) var(--p),var(--waitlite) 0)`:''}"><em>${i}</em></span></button>`}
  $('#cal').innerHTML=h;const a=items(calSel),c=tally(calSel);$('#hTitle').textContent=long(calSel);$('#hSub').textContent=!c.all?'No tasks':calSel>T?pl(c.all,'task')+' planned':calSel===T?`${c.d} of ${c.all} completed so far`:`${c.d} completed, ${c.m} missed`;
  $('#hist').innerHTML=a.map(x=>`<li><i style="background:var(--${x.s===1?'done':x.s===0?'miss':'wait'})">${x.s===2?'<u style="width:14px;height:14px;border-radius:50%;background:var(--card)"></u>':ic(x.s?'check':'x')}</i><span>${esc(x.n)}</span><small>${slept(x)?hm(slept(x)):total(x)?pl(total(x),'time'):x.s===0?'Missed':x.s===1?'Completed':esc(clock(x.t))}</small></li>`).join('');
}
$('#cal').onclick=e=>{const b=e.target.closest('button');if(b){calSel=b.dataset.k;render();$(`#cal [data-k="${calSel}"]`)?.focus({preventScroll:true})}};$('#hOpen').onclick=()=>{sel=calSel;go('today')};
const shift=n=>{mon=addM(mon,n);bar=null;night=null;if(calSel.slice(0,7)!==mon)calSel=mon===T.slice(0,7)?T:mon+'-01';render()};$$('.mPrev').forEach(b=>b.onclick=()=>shift(-1));$$('.mNext').forEach(b=>b.onclick=()=>shift(1));

/* ---------- analytics ---------- */
const monthStat=m=>{const r={d:0,m:0,days:[]};for(let i=1;i<=mLen(m);i++){const k=m+'-'+p2(i),c=k>T?{d:0,m:0}:tally(k);r.d+=c.d;r.m+=c.m;r.days.push({k,d:c.d,m:c.m})}return r};
function streaks(){let run=0,best=0;for(let k=firstDay();k<=T;k=add(k,1)){const c=tally(k);if(!c.all)continue;const ok=c.d/c.all*100>=S.set.goal;if(ok)run++;else if(k<T)run=0;best=Math.max(best,run)}return[run,best]}
let bars=[];
function drawChart(){
  const svg=$('#chart'),W=svg.clientWidth,H=210,b=24,t=16;if(!W)return;const L=26;
  bars=range==='d'?monthStat(mon).days.map(x=>({...x,l:String(+x.k.slice(8)),name:short(x.k)})):[-5,-4,-3,-2,-1,0].map(i=>{const m=addM(mon,i),s=monthStat(m);return{d:s.d,m:s.m,l:fmt(m+'-01',{month:'short'}),name:fmt(m+'-01',{month:'long',year:'numeric'}),mon:m}});
  const max=Math.max(1,...bars.map(x=>range==='d'?x.d+x.m:Math.max(x.d,x.m))),step=[1,2,5,10,20,25,50,100,200,500].find(s=>max/s<=4)||1000,top=Math.ceil(max/step)*step,y=v=>t+(H-b-t)*(1-v/top),w=(W-L)/bars.length;
  const rr=(x,v0,v1,bw,c,round)=>{const y1=y(v1),h=y(v0)-y1;if(h<=0)return'';const r=round?Math.min(4,h,bw/2):0;return`<path fill="${c==='miss'?'url(#hatch)':'var(--done)'}" d="M${x},${y1+h}V${y1+r}q0,${-r} ${r},${-r}H${x+bw-r}q${r},0 ${r},${r}V${y1+h}z"/>`};
  let h='<defs><pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="var(--miss)"/><rect width="1.6" height="5" fill="var(--card)" opacity=".55"/></pattern></defs>';if(bar!=null)h+=`<rect class="hot" x="${L+bar*w}" y="${t-8}" width="${w}" height="${H-b-t+8}" rx="6"/>`;
  for(let v=0;v<=top;v+=step)h+=`<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="0" y="${y(v)+4}">${v}</text>`;
  bars.forEach((x,i)=>{const cx=L+i*w+w/2;if(range==='d'){const bw=Math.min(14,Math.max(4,w-3));h+=rr(cx-bw/2,0,x.d,bw,'done',!x.m);if(x.m){const g=x.d?2/(H-b-t)*top:0;h+=rr(cx-bw/2,x.d+g,x.d+x.m,bw,'miss',true)}}else{const bw=Math.min(20,w/2-4);h+=rr(cx-bw-1,0,x.d,bw,'done',true)+rr(cx+1,0,x.m,bw,'miss',true)}
    if(range==='m'||i===0||(i+1)%5===0&&i<bars.length-0)h+=`<text x="${cx}" y="${H-5}" text-anchor="middle">${x.l}</text>`});
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h;const s=monthStat(mon);svg.setAttribute('aria-label',range==='d'?`Tasks each day: ${s.d} completed and ${s.m} missed this month. Use the arrow keys to read each day.`:'Completed and missed tasks for six months. Use the arrow keys to read each month.');
  const q=bars[bar];$('#read').innerHTML=q?`<span><b style="color:var(--ink);font-weight:600">${esc(q.name)}</b><br>${q.d} completed, ${q.m} missed</span>${q.k?'<button class="link" id="rOpen">Open day</button>':q.mon!==mon?'<button class="link" id="rOpen">Open month</button>':''}`:`<span>Tap a bar to see the ${range==='d'?'day':'month'}.</span>`;
  const o=$('#rOpen');if(o)o.onclick=()=>{if(q.k){sel=q.k;go('today')}else{mon=q.mon;calSel=mon===T.slice(0,7)?T:mon+'-01';range='d';bar=null;render()}};
}
const pick=x=>{const r=$('#chart').getBoundingClientRect(),i=Math.floor((x-r.left-26)/((r.width-26)/bars.length));if(i>=0&&i<bars.length&&i!==bar){bar=i;drawChart()}};
$('#chart').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pick(e.clientX)});$('#chart').addEventListener('click',e=>pick(e.clientX));
$('#chart').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();bar=bar==null?0:Math.max(0,Math.min(bars.length-1,bar+d));drawChart()}});
$('#range').onclick=e=>{const b=e.target.closest('button');if(b){range=b.dataset.v;bar=null;render()}};const ro=new ResizeObserver(()=>drawChart());ro.observe($('#chart'));
function drawStats(){
  const s=monthStat(mon),p=pct(s.d,s.m),pr=monthStat(addM(mon,-1)),pp=pct(pr.d,pr.m),pm=fmt(addM(mon,-1)+'-01',{month:'long'});
  $('#ring .arc').style.strokeDashoffset=377*(1-(p||0)/100);$('#ring .arc').style.opacity=p?1:0;$('#ring text').textContent=p==null?'–':p+'%';$('#ring').setAttribute('aria-label',p==null?'No results yet':`${p}% of tasks completed`);$('#aDone').textContent=s.d;$('#aMiss').textContent=s.m;
  $('#aCmp').textContent=p==null?'Results appear once you complete your first task.':pp==null?'Overall completion for the month.':p===pp?`The same as ${pm}.`:`${Math.abs(p-pp)} points ${p>pp?'higher':'lower'} than ${pm}.`;
  const[a,b]=streaks(),d=n=>`${n} <small>${n===1?'day':'days'}</small>`;$('#sNow').innerHTML=d(a);$('#sMax').innerHTML=d(b);
  $('#xlText').textContent=mon===T.slice(0,7)?'Every task and chart so far this month':'Every task and chart for this month';$('#xlCard').hidden=mon>T.slice(0,7);
  $$('#range button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===range));drawChart();drawNights(s);drawTotals(s);
  const w=order7().map(i=>({i,d:0,m:0}));s.days.forEach(x=>{const q=w.find(z=>z.i===D(x.k).getDay());if(x.k<T){q.d+=x.d;q.m+=x.m}});w.forEach(q=>q.p=pct(q.d,q.m));const v=w.filter(q=>q.p!=null),hi=Math.max(...v.map(q=>q.p)),lo=Math.min(...v.map(q=>q.p)),two=v.length>1&&hi!==lo,nm=x=>{const l=v.filter(q=>q.p===x).map(q=>DAYL[q.i]);return l.length>2?pl(l.length,'day'):l.join(' and ')};
  $('#bwText').textContent=two?`Best: ${nm(hi)}, ${hi}%. Worst: ${nm(lo)}, ${lo}%.`:v.length?'Every day is level so far.':'Not enough finished days this month.';
  $('#days').innerHTML=w.map(q=>`<div class="${two&&q.p===hi?'hi':two&&q.p===lo?'lo':''}"><span class="num">${q.p??'–'}</span><i style="height:${(q.p||0)*.96}px"></i><span>${DAY[q.i]}</span></div>`).join('');
  const r={};s.days.forEach(x=>{if(x.k<=T)items(x.k).forEach(z=>{if(z.s!==2){const q=r[z.id]??={d:0,m:0,n:z.n};q.n=S.tasks[z.id]?.n||z.n;z.s?q.d++:q.m++}})});
  $('#rates').innerHTML=Object.values(r).map(q=>({...q,p:pct(q.d,q.m)})).sort((a,b)=>b.p-a.p||b.d-a.d).map(q=>`<li><p><span>${esc(q.n)}</span><b class="num">${q.p}%</b></p><div class="bar"><i style="width:${q.p}%"></i></div><small>${q.d} completed, ${q.m} missed</small></li>`).join('')||'<li class="sub">No finished tasks this month.</li>';
}

const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'');
/* ---------- monthly Excel report (the file itself is made in report.js) ---------- */
function reportData(m){
  const L=S.set.look||{},c6=(v,d)=>(hex(v)?v:d).slice(1).toUpperCase(),serial=k=>Date.UTC(...ymd(k))/864e5+25569,cats={},counted={},tasks={},log=[],days=[];let done=0,missed=0,full=0,run=0,best=0;
  for(let i=1;i<=mLen(m);i++){
    const k=m+'-'+p2(i),a=k>T?[]:items(k),c=tally(k),ix=i-1,past=k<=T;let sleep=0;
    if(past){done+=c.d;missed+=c.m;if(c.all&&c.d===c.all){full++;run++;best=Math.max(best,run)}else if(c.all&&k<T)run=0}
    a.forEach((x,at)=>{
      const cat=catL(x.c),q=tasks[x.id]??={o:at,done:0,missed:0,cells:[],sub:{}};q.n=S.tasks[x.id]?.n||x.n;q.c=cat;q.o=at-(x.kg?100:0);q.cells[ix]=x.s;x.s===1?(q.done++,cats[cat]=(cats[cat]||0)+1):x.s===0&&q.missed++;
      const note=[],ct=counts(k,x),st=steps(k,x.id);if(slept(x)){sleep=slept(x);note.push(`${clock(x.b)} to ${clock(x.w)}, ${hm(sleep)}`)}
      (ct||[]).forEach(p=>{if(p.c){const z=counted[p.n]??={n:p.n,total:0,best:0,days:0};z.total+=p.c;z.best=Math.max(z.best,p.c);z.days++}});if(ct)note.push(ct.map(p=>`${p.n} ${p.c}/${p.g}`).join(', '));
      (st||[]).forEach(p=>{const z=q.sub[p.i]??={done:0,missed:0,cells:[]};z.n=p.n;const v=p.d?1:k<T?0:2;z.cells[ix]=v;v===1?z.done++:v===0&&z.missed++});if(st)note.push(st.map(p=>`${p.d?'✓':k<T?'✕':'•'} ${p.n}`).join(', '));
      log.push({serial:serial(k),day:fmt(k,{weekday:'long'}),n:x.n,c:cat,time:x.t?clock(x.t):'Any time',s:x.s,note:note.join('. ')})});
    days.push({d:fmt(k,{weekday:'short'})[0],done:past?c.d:0,missed:past?c.m:0,sleep})}
  const mn1=fmt(m+'-01',{month:'long',year:'numeric'}),live=m===T.slice(0,7)&&T!==m+'-'+p2(mLen(m));
  return{app:APP.name,title:mn1+' report',period:live?`So far, up to ${long(T)}`:`${fmt(m+'-01',{day:'numeric',month:'long'})} to ${fmt(m+'-'+p2(mLen(m)),{day:'numeric',month:'long',year:'numeric'})}`,done,missed,full,best,sleepGoal:S.set.sg,colors:{done:c6(L.done,BASE.done),miss:c6(L.miss,BASE.miss),wait:c6(L.wait,BASE.wait)},days,log,
    cats:Object.entries(cats).map(([n,v])=>({n,v})).sort((a,b)=>b.v-a.v),counts:Object.values(counted).sort((a,b)=>b.total-a.total),tasks:Object.values(tasks).sort((a,b)=>a.o-b.o).flatMap(t=>[t,...Object.values(t.sub).map(s=>({...s,inside:true}))])};
}
async function getReport(m,btn){
  if(demo)return toast('Add your first task, then your report will be ready here.');const data=reportData(m);if(!data.log.length)return toast(`Nothing to report for ${fmt(m+'-01',{month:'long'})}.`);
  btn.disabled=true;const name=`${APP.name} ${fmt(m+'-01',{month:'long',year:'numeric'})}.xlsx`.replace(/[^\p{L}\p{N}.]+/gu,'-');
  try{const{makeReport}=await import('@/lib/report'),bytes=makeReport(data);
    if(window.appHost?.saveFile){if(!await window.appHost.saveFile(name,bytes))return}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);toast('Your report is in your downloads.')}
    if(due()?.m===m)hideDue();
  }catch(e){console.error('report',e);toast('The report could not be made. Try again.')}finally{btn.disabled=false}
}
// offered on the last day of the month, and again for the first five days after it, when every result is in
function due(){if(demo||loading)return null;const last=add(T,1).slice(0,7)!==T.slice(0,7),d=+T.slice(8),m=last?T.slice(0,7):d<=5?addM(T.slice(0,7),-1):null;if(!m)return null;const id=m+(last?'-last':'');return S.set.rp===id||!S.log[m]||!monthStat(m).d?null:{m,id}}
const hideDue=()=>{const r=due();if(r)setTo('rp',r.id)};
$('#xlBtn').onclick=e=>getReport(mon,e.currentTarget);$('#rpGet').onclick=e=>{const r=due();if(r)getReport(r.m,e.currentTarget)};$('#rpNo').onclick=hideDue;

/* ---------- settings ---------- */
const NT=()=>'Notification'in window?Notification.permission:'none';
function drawSettings(){
  $$('[data-set]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(S.set[g.dataset.set]))));$('#setRemind').checked=S.set.remind;$('#setSound').checked=S.set.sound;
  if(window.appHost?.native){$('#ntRow').hidden=true;$('#rmText').textContent='Sent to your phone, even when the app is closed'}const n=NT();$('#ntBtn').hidden=n!=='default';$('#ntText').textContent=n==='granted'?'On for this device':n==='default'?'Also alert you outside the app':'Not available here, so reminders appear inside the app';
  $('#svHead').textContent=demo?'Nothing saved yet':cloud==='ok'&&(saving||dirty.size)?'Saving…':cloud==='ok'?'Saved to your account':cloud==='off'?'Saved on this device':'Saved here, syncing';$('#svText').textContent=demo?'Saving starts with your first change':cloud==='ok'?'Available wherever you sign in':cloud==='off'?'Clearing browser data will remove it':'Your account copy updates once connected';$('#freshRow').hidden=!hasDemo();
}
const setTo=(k,v)=>{S.set[k]=v;S.set.u=now();if(demo&&k!=='x'){memo={};touch('settings')}else touch('settings');applyTheme();render()};
$$('[data-set]').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(b)setTo(g.dataset.set,g.dataset.set==='theme'?b.dataset.v:+b.dataset.v)});
$('#setRemind').onchange=e=>setTo('remind',e.target.checked);$('#setSound').onchange=e=>{setTo('sound',e.target.checked);if(e.target.checked)chime()};
$('#ntBtn').onclick=async()=>{try{await Notification.requestPermission()}catch{}drawSettings();if(NT()!=='granted')toast('Notifications were not allowed here. Reminders still appear in the app.')};
const askFresh=()=>ask('Start fresh?','The sample tasks and their history will be removed. Anything you added stays.','Remove samples',()=>{clearDemo();render();toast('Ready for your first task.')});$('#fresh').onclick=$('#fresh2').onclick=askFresh;
$('#wipe').onclick=()=>ask('Erase everything?','All tasks, history and streaks will be deleted. This cannot be undone.','Erase everything',()=>{demo=false;const ids=[...Object.keys(S.tasks).map(i=>'t_'+i),...Object.keys(S.log).map(m=>'m_'+m)],u=now();S.tasks={};S.log={};S.set={...S.set,epoch:u,noDemo:true,u};touch('settings',...ids);sel=calSel=T;mon=T.slice(0,7);render();toast('Everything has been erased.')});

/* ---------- customise ---------- */
const BASE={done:'#58B47C',wait:'#D9B56D',miss:'#E57373',bg:'#F5F6F5'},PRE={Classic:{},Ocean:{done:'#3D8DB5',wait:'#E3B35A',miss:'#E27D6C',bg:'#F2F6F8'},Emerald:{done:'#1F8F6B',wait:'#C9A24B',miss:'#D96C6C',bg:'#F3F6F2'},Rose:{done:'#D0688A',wait:'#E2B36B',miss:'#8D7F86',bg:'#FAF5F6'},Violet:{done:'#7B6FD0',wait:'#E0B062',miss:'#E07A7A',bg:'#F6F5FA'},Ink:{done:'#3F4A45',wait:'#C2A878',miss:'#C97B6E',bg:'#F6F6F4'}};
let lk=null;const setLook=o=>{S.set.look=o;S.set.u=now();touch('settings');applyTheme();drawLook();render()};
function drawLook(){
  const L=S.set.look||{},f=document.activeElement,same=p=>Object.keys(BASE).every(k=>(L[k]||BASE[k]).toLowerCase()===(p[k]||BASE[k]).toLowerCase());
  $('#lkPre').innerHTML=Object.entries(PRE).map(([n,p])=>`<button data-p="${n}" aria-pressed="${same(p)}"><span>${['done','wait','miss'].map(k=>`<i style="background:${p[k]||BASE[k]}"></i>`).join('')}</span>${n}</button>`).join('');
  if(!f?.closest?.('#lkCol'))$('#lkCol').innerHTML=[['done','Completed'],['wait','Pending'],['miss','Missed'],['bg','Background']].map(([k,n])=>`<label>${n}<input type="color" id="lk-${k}" data-k="${k}" value="${L[k]||BASE[k]}"></label>`).join('');
  $$('#lkFs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===(L.fs||1)));
  $('#lkCats').innerHTML=allCats().map(c=>`<button data-c="${esc(c)}" class="${catO(c)?.off?'off':''}" aria-pressed="${c===lk}">${catI(c)}${esc(catL(c))}</button>`).join('')+`<button data-new>${ic('plus')}New</button>`;
  $('#lkOne').hidden=!lk;if(lk){if(f!==$('#lkName'))$('#lkName').value=catL(lk);$('#lkOn').checked=!catO(lk)?.off;const cur=catO(lk)?.i||(CATS.includes(lk)?lk:ALIAS.find(a=>a[0].test(lk))?.[1]||'tag');$('#lkIcons').innerHTML=PICK.map(i=>`<button data-i="${i}" aria-label="${i}" aria-pressed="${i===cur}">${ic(i)}</button>`).join('')}
}
const setCat=o=>{const a=[...(S.set.cats||[])],i=a.findIndex(q=>q.n===lk),v={...(a[i]||{n:lk}),...o};i<0?a.push(v):a[i]=v;S.set.cats=a;S.set.u=now();touch('settings');drawLook();render()};
$('#cuBtn').onclick=()=>{lk=null;drawLook();$('#look').showModal();$('#look').scrollTop=0};
$('#lkPre').onclick=e=>{const b=e.target.closest('button');if(b){const fs=S.set.look?.fs;setLook({...PRE[b.dataset.p],...(fs?{fs}:{})})}};
$('#lkCol').addEventListener('input',e=>setLook({...S.set.look,[e.target.dataset.k]:e.target.value}));
$('#lkFs').onclick=e=>{const b=e.target.closest('button');if(b)setLook({...S.set.look,fs:+b.dataset.v})};$('#lkReset').onclick=()=>setLook({});
$('#lkCats').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('new'in b.dataset){let n='New category',i=2;while(allCats().includes(n))n='New category '+i++;lk=n;setCat({i:'star'});$('#lkName').focus();$('#lkName').select()}else{lk=lk===b.dataset.c?null:b.dataset.c;drawLook()}if(lk)$('#lkOne').scrollIntoView({block:'nearest',behavior:'smooth'})};
$('#lkName').oninput=e=>{const v=e.target.value.trim();setCat({l:v&&v!==lk?v:undefined})};$('#lkOn').onchange=e=>setCat({off:!e.target.checked});$('#lkIcons').onclick=e=>{const b=e.target.closest('button');if(b)setCat({i:b.dataset.i})};
/* ---------- backup ---------- */
const backup=()=>{const tasks={},log={};for(const i in S.tasks)if(S.tasks[i].end!=='0000-01-01')tasks[i]=S.tasks[i];for(const m in S.log)for(const k in S.log[m])for(const i in S.log[m][k])if(S.log[m][k][i].s!==-1||tasks[i])((log[m]??={})[k]??={})[i]=S.log[m][k][i];return JSON.stringify({kind:'daily-backup',v:1,tasks,log,set:{...S.set,epoch:0,noDemo:true}})};
$('#bkBtn').onclick=()=>{$('#bkText').value='';$('#bkErr').textContent='';$('#bkCopy').textContent='Copy my backup';$('#backup').showModal()};
$('#bkCopy').onclick=async()=>{const t=backup();try{await navigator.clipboard.writeText(t);$('#bkCopy').textContent='Copied. Keep it somewhere safe'}catch{$('#bkText').value=t;$('#bkText').select();$('#bkErr').textContent='Copying was blocked, so your backup is in the box. Select it all and copy it.'}};
$('#bkGo').onclick=()=>{let b;try{b=JSON.parse($('#bkText').value.trim());if(b.kind!=='daily-backup'||typeof b.tasks!=='object'||typeof b.log!=='object')throw 0}catch{return $('#bkErr').textContent='That is not a complete backup. Copy it again from the other app.'}
  const u=now(),ids=['settings'];if(demo){S.tasks={};S.log={};demo=false}
  for(const i in b.tasks)if(b.tasks[i]?.rep){S.tasks[i]={...b.tasks[i],id:i,u};ids.push('t_'+i)}for(const m in b.log){for(const k in b.log[m])for(const i in b.log[m][k])((S.log[m]??={})[k]??={})[i]={...b.log[m][k][i],u};ids.push('m_'+m)}
  S.set={...S.set,...b.set,epoch:S.set.epoch,noDemo:true,u};touch(...ids);applyTheme();$('#backup').close();render();toast(`Restored ${pl(Object.keys(b.tasks).length,'task')} and your history.`)};
/* what the phone app needs to schedule its own notifications */
let hostT=0;function tellHost(){const h=window.appHost;if(!h?.reminders||loading||demo)return;clearTimeout(hostT);hostT=setTimeout(()=>{const out=[];if(S.set.remind)for(let d=0,k=T;d<14;d++,k=add(k,1))for(const x of items(k)){const sl=x.c==='Sleep';if(x.rem==null||!x.t||(!sl&&x.s!==2))continue;const at=+D(k)+(Math.max(0,mn(x.t)-x.rem))*6e4;if(at>now())out.push({id:k+x.id,at,title:sl?'Time for bed':x.n,body:sl?`Your bedtime is ${clock(x.t)}`:`${catL(x.c)}, ${clock(x.t)}`})}h.reminders(out.sort((a,b)=>a.at-b.at),{sound:S.set.sound})},800)}

/* ---------- reminders ---------- */
let fired={},snooze={},queue=[],rNow=null,ac=null;try{fired=JSON.parse(localStorage[LS+'.fired']||'{}')}catch{}
addEventListener('pointerdown',()=>{try{ac??=new AudioContext();ac.resume()}catch{}},{once:true});
function chime(){if(!ac||!S.set.sound)return;[659,880].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.16;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1)})}
function remind(){
  if(!S.set.remind||demo||loading)return;const d=new Date(),mins=d.getHours()*60+d.getMinutes();
  for(const x of items(T)){const sl=x.c==='Sleep';if((sl?S.set.bed:x.s!==2)||x.rem==null||!x.t)continue;const[h,m]=x.t.split(':').map(Number),at=Math.max(0,h*60+m-x.rem),id=T+x.id+x.t+x.rem,sn=snooze[x.id];
    if(sn?now()>=sn:!fired[id]&&mins>=at&&mins<=at+Math.max(15,x.rem)){delete snooze[x.id];if(Object.keys(fired).some(q=>!q.startsWith(T)))fired={};fired[id]=1;try{localStorage[LS+'.fired']=JSON.stringify(fired)}catch{}queue.push(x)}}
  if(!rNow&&queue.length){rNow=queue.shift();$('#rem b').textContent=rNow.n;const sl=rNow.c==='Sleep';$('#rem b').textContent=sl?'Time for bed':rNow.n;$('#rem p').textContent=sl?`Your bedtime is ${clock(rNow.t)}`:`${catL(rNow.c)}, ${clock(rNow.t)}`;$('#rDone').textContent=sl?'Sleep now':'Done';$('#rem').classList.add('on');if(!window.appHost?.native)chime();navigator.vibrate?.([80,60,80]);if(NT()==='granted')try{new Notification(rNow.n,{body:clock(rNow.t),tag:rNow.id})}catch{}}
}
const rEnd=()=>{$('#rem').classList.remove('on');rNow=null};$('#rClose').onclick=rEnd;$('#rSnooze').onclick=()=>{snooze[rNow.id]=now()+6e5;rEnd()};$('#rDone').onclick=()=>{const x=items(T).find(i=>i.id===rNow.id);if(rNow.c==='Sleep'){setBed(now());toast('Sleep well. Tap “I’m awake” in the morning.')}else if(x&&x.s===2)toggle(T,rNow.id);rEnd()};

/* ---------- navigation ---------- */
const TABS=['today','calendar','analytics','preferences'];$('#nav').innerHTML=TABS.map(t=>`<button data-t="${t}">${ic(t)}${t==='preferences'?'Settings':t[0].toUpperCase()+t.slice(1)}</button>`).join('');
$('#nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='today'&&tab==='today')sel=T;go(b.dataset.t)};
function go(t){const ch=t!==tab;tab=t;if(location.hash!=='#'+t)try{history.replaceState(null,'','#'+t)}catch{}render();if(ch)scrollTo(0,0)}
addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(TABS.includes(t)&&t!==tab)go(t)});
function render(){
  TABS.forEach(t=>{const v=$('#v-'+t),on=t===tab;if(v.hidden===on){v.hidden=!on;v.classList.toggle('on',on)}});$$('#nav button').forEach(b=>b.dataset.t===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  $('main').classList.toggle('wide',tab==='calendar'||tab==='analytics');$$('.mTitle').forEach(e=>e.innerHTML=`${fmt(mon+'-01',{month:'long'})} <span>${mon.slice(0,4)}</span>`);
  tellHost();tab==='today'?drawToday():tab==='calendar'?drawCal():tab==='analytics'?drawStats():drawSettings();
}
for(const[s,i]of[['#goToday','back'],['#addTop','plus'],['#wkPrev','left'],['#wkNext','right'],['.mPrev','left'],['.mNext','right'],['.close','x'],['#rpNo','x']])$$(s).forEach(e=>e.innerHTML=ic(i));
$('#goToday').onclick=()=>{sel=T;render()};$('#wkPrev').onclick=()=>{sel=add(sel,-7);render()};$('#wkNext').onclick=()=>{sel=add(sel,7);render()};$('#addTop').onclick=$('#addFoot').onclick=()=>{if(!loading)openEdit()};
$$('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d&&d.id!=='edit')d.close()}));

/* ---------- start ---------- */
function start(h){
  try{const v=JSON.parse(localStorage[LS]||'null');if(v?.tasks){dirty=new Set(v.dirty||[]);delete v.dirty;S={...S,...v,set:{...SET0,...v.set}}}}catch{}
  const t=location.hash.slice(1);if(TABS.includes(t))tab=t;if(h?.tab){tab=h.tab;sel=h.sel;mon=h.mon}
  loading=!hasData()&&!!window.claude?.use;if(!loading&&!hasData())seed();applyTheme();render();connect();if(h?.F)openEdit(h.F.id,h.F);
  setInterval(tick,5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
}
window.claude?.hot?.snapshot?.(()=>({tab,sel,mon,F}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
