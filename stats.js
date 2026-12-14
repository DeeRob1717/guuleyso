/* ===== Guuleyso analytics: what students use each day (topics, slides, questions, speed, errors) + Admin "Analytics" tab ===== */
(function(){
const MODE=window.APP_MODE||'student';
const RPC='https://yafwykrigtilnfzjmpby.supabase.co/rest/v1/rpc/';
const KEY='sb_publishable_OsPkdH7ksJCsMq9JbN29Gg_-4Wc5SzT';
const TK='guuleyso_token_'+MODE, QK='guuleyso_evq_'+MODE;
const tok=()=>{try{return localStorage.getItem(TK)}catch(e){return null}};
const post=(fn,args,keep)=>fetch(RPC+fn,{method:'POST',keepalive:!!keep,headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(args)});

/* ---------- 1. collect events (students and parents only) ---------- */
let q={};try{q=JSON.parse(localStorage.getItem(QK)||'{}')||{}}catch(e){q={}}
const keep=()=>{try{localStorage.setItem(QK,JSON.stringify(q))}catch(e){}};
function add(k,r,n){if(MODE==='admin'||!r)return;r=String(r).slice(0,140);const key=k+'\u0001'+r;q[key]=(q[key]||0)+(n||1);keep()}
let sending=false;
async function flush(onLeave){
  const t=tok();const keys=Object.keys(q);if(!t||!keys.length||sending)return;
  const ev=keys.slice(0,300).map(x=>{const i=x.indexOf('\u0001');return {k:x.slice(0,i),r:x.slice(i+1),n:q[x]}});
  const sent={};keys.slice(0,300).forEach(x=>{sent[x]=q[x];delete q[x]});keep();sending=true;
  try{const r=await post('app_track',{tok:t,ev},onLeave);if(!r.ok)throw 0}
  catch(e){for(const x in sent)q[x]=(q[x]||0)+sent[x];keep()}
  sending=false;
}
window.gTrack=add;
if(MODE!=='admin'){
  setInterval(()=>flush(false),45000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush(true)});
  window.addEventListener('online',()=>flush(false));
  setTimeout(()=>flush(false),8000);

  /* topics and slides seen */
  let lastTid=null,lastSlide=null;
  const r0=render;render=function(){r0.apply(this,arguments);try{
    if(V.view==='slides'&&V.tid&&TOPICS[V.tid]){
      if(V.tid!==lastTid){lastTid=V.tid;add('topic',V.tid);const T=TOPICS[V.tid];if(T)add('subject',T.subject)}
      const k=V.tid+'.'+(V.i||0);if(k!==lastSlide){lastSlide=k;add('slide',k)}
    }else if(['home','subject','tests','progress'].includes(V.view)){lastTid=null;lastSlide=null}
  }catch(e){}};

  /* questions answered on slides */
  const c0=window.checkQ;window.checkQ=function(id){c0.apply(this,arguments);try{const st=QS[id];if(st&&st.checked&&Q[id])add(st.pick===Q[id].a?'qok':'qbad',id)}catch(e){}};

  /* questions answered in tests and papers */
  let rev=null;const idOf=o=>{if(!rev){rev=new Map();for(const k in Q)rev.set(Q[k],k)}return rev.get(o)};
  const f0=window.finishTest;window.finishTest=function(){try{if(test&&test.qs)test.qs.forEach((x,i)=>{const got=test.ans[i];if(got==null||x.a==null)return;const id=idOf(x);if(id)add(got===x.a?'qok':'qbad',id)})}catch(e){}return f0.apply(this,arguments)};

  /* errors on students' phones */
  window.addEventListener('error',e=>{const m=(e.message||'error')+(e.filename?' @'+e.filename.split('/').pop().split('?')[0]+':'+e.lineno:'');if(!/ResizeObserver|Script error/.test(m))add('err',m)});
  window.addEventListener('unhandledrejection',e=>{const m='promise: '+((e.reason&&e.reason.message)||e.reason||'');if(!/fetch|network|Load failed/i.test(m))add('err',m)});

  /* how fast the app opens */
  window.addEventListener('load',()=>setTimeout(()=>{try{if(sessionStorage.getItem('gSpd'))return;sessionStorage.setItem('gSpd','1');
    const n=performance.getEntriesByType('navigation')[0];const ms=n?n.loadEventEnd||n.domContentLoadedEventEnd:performance.now();
    add('speed',ms<2000?'1 under 2 s':ms<5000?'2 2–5 s':ms<10000?'3 5–10 s':'4 over 10 s')}catch(e){}},300));
}

/* ---------- 2. Admin: Analytics tab ---------- */
if(MODE!=='admin')return;
let AN=null,anDays=7,anBusy=false;
async function loadAN(d){anDays=d;anBusy=true;AN=null;if(V.view==='admin'&&V.tab==='analytics')render();
  try{const r=await post('app_analytics',{tok:tok(),days:d});AN=await r.json()}catch(e){AN={error:'net'}}
  anBusy=false;if(V.view==='admin'&&V.tab==='analytics')render()}
window.anDaysSet=d=>loadAN(d);
const subjName=id=>(SUBJECTS.find(s=>s.id===id)||{}).name||id;
const tName=tid=>{const T=TOPICS[tid];return T?`${esc(T.title)} <small>${subjName(T.subject)} · Form ${T.form}</small>`:esc(tid)};
const slName=r=>{const i=r.lastIndexOf('.');const tid=r.slice(0,i),n=+r.slice(i+1);const T=TOPICS[tid];const s=T&&T.slides[n];return T?`${esc(T.title)}: slide ${n+1}${s?' · '+esc((s.t||'').slice(0,60)):''}`:esc(r)};
const qName=id=>{const x=Q[id];if(!x)return esc(id);const t=String(x.q).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();const T=TOPICS[x.topic];return `${esc(t.slice(0,110))}${t.length>110?'…':''}<small>${T?esc(T.title)+' · ':''}${x.ref?esc(x.ref):''}</small>`};
function bars(rows,val,lab,max){const mx=Math.max(1,max||Math.max(...rows.map(val)));return rows.map(r=>`<div class="anrow"><div class="anl">${lab(r)}</div><div class="anb"><i style="width:${Math.max(2,Math.round(val(r)/mx*100))}%"></i><b>${val(r)}</b></div></div>`).join('')}
function vAnalytics(){
  if(!AN&&!anBusy){loadAN(anDays);return '<p class="small">Loading…</p>'}
  const pick=`<div class="anpick">${[[1,'Today'],[7,'7 days'],[30,'30 days']].map(([d,l])=>`<button class="sm ${d===anDays?'on':''}" onclick="anDaysSet(${d})">${l}</button>`).join('')}<button class="sm" onclick="anDaysSet(${anDays})">Refresh</button></div>`;
  if(anBusy||!AN)return pick+'<p class="small">Loading…</p>';
  if(AN.error)return pick+'<div class="alert">Could not load analytics. Check your internet and press Refresh.</div>';
  const T=AN.totals||{},per=anDays===1?'today':'in the last '+anDays+' days';
  const answered=(T.qok||0)+(T.qbad||0),okp=answered?Math.round(100*(T.qok||0)/answered):0;
  const daily=AN.daily||[],mx=Math.max(1,...daily.map(x=>x.s+x.p));
  const forms=AN.activeForm||{};
  const opened=new Set((AN.topics||[]).map(x=>x.r));
  const unseen=[];SUBJECTS.forEach(s=>(s.topics||[]).forEach(t=>{if(t.ready&&TOPICS[t.id]&&!opened.has(t.id))unseen.push(t.id)}));
  const sp=AN.speed||{},spT=Object.values(sp).reduce((a,b)=>a+b,0);
  return `${pick}
  <div class="kpis"><div class="kpi"><b>${AN.active||0}</b><span>students &amp; parents active ${per}</span></div>
  <div class="kpi"><b>${(T.topic||0)}</b><span>topics opened</span></div><div class="kpi"><b>${T.slide||0}</b><span>slides viewed</span></div>
  <div class="kpi"><b>${answered}</b><span>questions answered · ${okp}% correct</span></div><div class="kpi"><b>${AN.newUsers||0}</b><span>new users</span></div></div>
  <h3>Real users per day (last 30 days)</h3><div class="bars an30">${daily.map(x=>`<div class="bc" title="${x.d}: ${x.s} students, ${x.p} parents"><i style="height:${Math.round((x.s+x.p)/mx*100)}%"></i><span>${+String(x.d).slice(8)}</span></div>`).join('')}</div>
  <p class="small">Each student or parent is counted once per day, however many times they open the app.</p>
  <h3>Active students by class ${per}</h3><div class="anforms">${[1,2,3,4].map(f=>`<div><b>${forms[f]||0}</b><span>Form ${f}</span></div>`).join('')}</div>
  <h3>Most visited topics ${per}</h3>${(AN.topics||[]).length?bars((AN.topics||[]).slice(0,12),r=>+r.students,r=>`${tName(r.r)}<small>${r.students} students · ${r.opens} opens</small>`):'<p class="small">No topics opened yet.</p>'}
  <h3>Most viewed slides ${per}</h3>${(AN.slides||[]).length?bars(AN.slides.slice(0,10),r=>+r.views,r=>slName(r.r)):'<p class="small">No slides viewed yet.</p>'}
  <h3>Hardest questions ${per}</h3><p class="small">Questions answered at least 3 times, by % of wrong answers. These show where students need more teaching.</p>
  ${(AN.hard||[]).length?bars(AN.hard.slice(0,10),r=>+r.wrong_pct,r=>`${qName(r.r)}<small>${r.tries} answers</small>`,100).replace(/<b>(\d+)<\/b>/g,'<b>$1% wrong</b>'):'<p class="small">Not enough answers yet.</p>'}
  <h3>Most active students ${per}</h3>${(AN.students||[]).length?`<table class="tbl"><tr><th>Name</th><th>Class</th><th>Days active</th><th>Topics opened</th><th>Questions answered</th></tr>${AN.students.map(s=>`<tr><td>${esc(s.name)}</td><td>${s.form?'Form '+s.form:'—'}</td><td>${s.days_active}</td><td>${s.topics||0}</td><td>${s.answered||0}</td></tr>`).join('')}</table>`:'<p class="small">No student activity yet.</p>'}
  <h3>Topics nobody opened ${per} (${unseen.length})</h3><p class="small">${unseen.slice(0,25).map(id=>{const t=TOPICS[id];return `${esc(t.title)} <small>(${subjName(t.subject)} F${t.form})</small>`}).join(' · ')}${unseen.length>25?' …':''}</p>
  <h3>App health</h3><div class="anforms">${['1 under 2 s','2 2–5 s','3 5–10 s','4 over 10 s'].map(k=>`<div><b>${spT?Math.round(100*(sp[k]||0)/spT):0}%</b><span>opened in ${k.slice(2)}</span></div>`).join('')}</div>
  ${(AN.errors||[]).length?`<p class="small"><b>Errors on students' phones:</b></p><table class="tbl"><tr><th>Error</th><th>Times</th></tr>${AN.errors.map(e=>`<tr><td><small>${esc(e.r)}</small></td><td>${e.n}</td></tr>`).join('')}</table>`:'<p class="small">No errors reported from students’ phones. 👍</p>'}`;
}
const st=document.createElement('style');st.textContent=`
.anpick{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 12px}.anpick .on{background:#1E7A4A;color:#fff}
.anrow{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #eef2ef}
.anl{font-size:14px;line-height:1.3}.anl small{display:block;color:#6b7c72;font-size:12px}
.anb{display:flex;align-items:center;gap:8px}.anb i{display:block;height:12px;border-radius:6px;background:#2E9E61}.anb b{font-size:13px;white-space:nowrap}
.anforms{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 10px}.anforms div{background:#F3F8F5;border-radius:12px;padding:10px;text-align:center}.anforms b{display:block;font-size:22px;color:#1E7A4A}.anforms span{font-size:12px;color:#55665c}
.an30 .bc span{font-size:9px}`;document.head.appendChild(st);
const a0=vAdmin;vAdmin=function(){
  const isA=V.tab==='analytics';let h=a0();
  h=h.replace(/(>Overview<\/button>)/,`$1<button class="${isA?'on':''}" onclick="go('admin',{tab:'analytics'})">Analytics</button>`);
  if(isA){h=h.replace(/(<div class="atabs">[\s\S]*?<\/div>)<div class="abody">[\s\S]*$/,(m,tabs)=>`${tabs}<div class="abody">${vAnalytics()}</div></div>`);h=h.replace(/<button class="on" onclick="go\('admin',\{tab:'overview'\}\)">/,`<button class="" onclick="go('admin',{tab:'overview'})">`)}
  return h};
})();
