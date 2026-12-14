/* ===== Guuleyso Studio (Admin app → Studio tab): paste notes and prompts, press Make, get slides and videos published ===== */
(function(){
if((window.APP_MODE||'')!=='admin')return;
const RPC='https://yafwykrigtilnfzjmpby.supabase.co/rest/v1/rpc/';
const KEY='sb_publishable_OsPkdH7ksJCsMq9JbN29Gg_-4Wc5SzT';
const tok=()=>{try{return localStorage.getItem('guuleyso_token_admin')}catch(e){return null}};
const call=async(fn,args)=>{const r=await fetch(RPC+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(args)});if(!r.ok)throw new Error('server '+r.status);return r.json()};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let SD=null,busy=false,openJob=null,LOG=null,INPUT=null,timer=null,sub='slides',lastStatus={},FILE=null;
const EXAMPLE=`@ Biology
# 1 | The Light Microscope
= How we see cells: parts, use and magnification
* Parts of the Light Microscope | IMAGE: realistic compound light microscope; labels: eyepiece lens, objective lenses, stage, coarse focus knob
- Eyepiece (ocular) lens: the lens you look through, usually ×10.
- Stage: flat platform that holds the slide.
> (optional, for videos) The microscope helps us see things too small for our eyes.
* Magnification | IMAGE: chalkboard worked example: eyepiece ×10; objective ×40; total ×400
- Total magnification = eyepiece magnification × objective magnification.
| Light microscope | Electron microscope |
| uses light | uses electrons |
? 2019 P2 Q5 | State two differences between a light and an electron microscope.
! Light uses light, electron uses electrons; electron microscope magnifies much more.
~ stage = masraxa`;

async function load(silent){if(busy)return;busy=true;
  try{const r=await call('studio_list',{tok:tok(),logs_for:openJob});if(r.error)throw new Error(r.error);SD=r;
    if(openJob){LOG=r.log;INPUT=r.input}
    for(const j of r.jobs){const was=lastStatus[j.id];if(was&&was!==j.status&&(j.status==='published'||j.status==='review'||j.status==='failed'))notify(j);lastStatus[j.id]=j.status}
  }catch(e){if(!silent)toast('Could not reach the Studio. Check your internet.')}
  busy=false;if(V.view==='admin'&&V.tab==='studio')render()}
function notify(j){const msg=j.status==='published'?`Done ✓ ${j.title||'Job '+j.id}`:j.status==='review'?`${j.title||'Job '+j.id} is waiting for your approval`:`${j.title||'Job '+j.id} stopped: ${j.error||''}`;
  toast(msg);try{if('Notification' in window&&Notification.permission==='granted')new Notification('Guuleyso Studio',{body:msg,icon:'img/logo3-admin.webp'})}catch(e){}}
function ensureTimer(){if(timer)return;timer=setInterval(()=>{if(V.view==='admin'&&V.tab==='studio'&&document.visibilityState==='visible')load(true)},12000)}

const subjOpts=(sel)=>SUBJECTS.map(s=>`<option value="${s.id}" ${s.id===sel?'selected':''}>${E(s.name)}</option>`).join('');
function topicOpts(sid,form,sel){const s=SUBJECTS.find(x=>x.id===sid);if(!s)return '';
  return `<option value="">New topic (from the notes)</option>`+s.topics.filter(t=>!form||t.form==form).map(t=>`<option value="${t.id}" ${t.id===sel?'selected':''}>F${t.form} · ${E(t.title)}${TOPICS[t.id]?'':' (no slides yet)'}${TOPICS[t.id]&&TOPICS[t.id].video?' · has video':''}</option>`).join('')}
const F={sid:'biology',form:'',tid:'',text:'',night:false,past:true,existing:false};
window.stF=(k,v)=>{F[k]=v;if(k==='sid'||k==='form')F.tid='';render()};
window.stFile=async(inp)=>{const f=inp.files[0];if(!f)return;if(f.size>2.2e6){toast('File too big (max 2 MB)');return}
  const b=await f.arrayBuffer();let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));FILE={name:f.name,b64:btoa(s)};toast('File ready: '+f.name);render()};
window.stSubmit=async(kind)=>{const ta=document.getElementById('stText');if(ta)F.text=ta.value;
  if(!F.text.trim()&&!FILE&&!(kind==='video'&&F.existing)){toast('Paste your notes first');return}
  if(kind==='video'&&F.existing&&!F.tid){toast('Choose the topic whose slides the video should use');return}
  const s=SUBJECTS.find(x=>x.id===F.sid);const t=F.tid?(s.topics.find(x=>x.id===F.tid)||{}):{};
  const first=(F.text.match(/^#\s*(?:\d\s*\|)?\s*(.+)$/m)||[])[1];
  const j={kind,subject:s?s.name:'',form:F.form||t.form||'',topic_id:F.tid,title:t.title||first||'Untitled',input:F.text,
    options:{night:F.night,past_questions:F.past,use_existing:kind==='video'&&F.existing,file_b64:FILE&&FILE.b64,file_name:FILE&&FILE.name}};
  try{const r=await call('studio_submit',{tok:tok(),j});if(r.error)throw new Error(r.error);toast('Sent to the Studio ✓ It will start within about 10 minutes.');
    try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}catch(e){}
    F.text='';FILE=null;sub='jobs';openJob=r.id;load()}catch(e){toast('Could not send: '+e.message)}};
window.stAct=async(id,act)=>{if(act==='delete'&&!confirm('Delete this job from the list?'))return;
  try{const r=await call('studio_action',{tok:tok(),id_:id,act});if(r.error)throw new Error(r.error);toast({approve:'Approved: publishing soon',retry:'Restarting',cancel:'Cancelled',delete:'Deleted'}[act]);load()}catch(e){toast('Could not do that: '+e.message)}};
window.stOpen=id=>{openJob=id;LOG=null;load()};
window.stSub=s=>{sub=s;if(s==='jobs'||s==='reports'||s==='check'||s==='todo'||s==='settings')load(true);render()};
window.stCheck=async()=>{try{const r=await call('studio_submit',{tok:tok(),j:{kind:'check',title:'Feature check (all 100 parts)',input:'',options:{}}});if(r.error)throw new Error(r.error);toast('Feature check started: results in about 30–60 minutes');sub='jobs';openJob=r.id;load()}catch(e){toast('Could not start: '+e.message)}};
window.stSave=async()=>{const g=id=>document.getElementById(id);const parse=t=>Object.fromEntries((t||'').split('\n').map(l=>l.split('=')).filter(a=>a.length>=2&&a[0].trim()).map(a=>[a[0].trim(),a.slice(1).join('=').trim()]));
  const s={auto_publish:g('sAuto').checked,voice:g('sVoice').value,voice_speed:+g('sSpeed').value,versions_per_image:+g('sVers').value,video_min_sec:+g('sMin').value*60,video_max_sec:+g('sMax').value*60,
    music:g('sMusic').checked,music_volume:+g('sMvol').value/100,night_hour:+g('sNight').value,detail_pass:g('sDetail').value,pronounce:parse(g('sPron').value),glossary:parse(g('sGlos').value),
    allow_noncommercial_voice:g('sSo').checked,language:g('sLang').value,max_video_mb:+g('sMb').value};
  if(s.language==='so'&&!s.allow_noncommercial_voice){toast('To use the Somali voice, also tick the licence box');return}
  try{const r=await call('studio_settings_set',{tok:tok(),s});if(r.error)throw new Error(r.error);toast('Settings saved');load()}catch(e){toast('Could not save: '+e.message)}};

const PILL={queued:['Waiting','#8a6d00','#FFF4D6'],running:['Working','#0D7B72','#E3F3F1'],review:['Needs your approval','#9a3412','#FFEDD5'],approved:['Approved','#0D7B72','#E3F3F1'],publishing:['Publishing','#0D7B72','#E3F3F1'],published:['Done ✓','#166534','#DCFCE7'],failed:['Stopped','#991b1b','#FEE2E2'],cancelled:['Cancelled','#555','#eee']};
const pill=s=>{const p=PILL[s]||[s,'#333','#eee'];return `<span class="stpill" style="color:${p[1]};background:${p[2]}">${p[0]}</span>`};
const ago=t=>{if(!t)return '';const m=Math.round((Date.now()-new Date(t))/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' days ago'};

function vForm(kind){const vid=kind==='video';
  return `<div class="stcard"><div class="strow"><label>Subject<select onchange="stF('sid',this.value)">${subjOpts(F.sid)}</select></label>
   <label>Class<select onchange="stF('form',this.value)"><option value="">All</option>${[1,2,3,4].map(f=>`<option ${F.form==f?'selected':''} value="${f}">Form ${f}</option>`).join('')}</select></label>
   <label style="flex:2">Topic<select onchange="F.tid=this.value">${topicOpts(F.sid,F.form,F.tid)}</select></label></div>
  ${vid?`<label class="stchk"><input type="checkbox" ${F.existing?'checked':''} onchange="stF('existing',this.checked)"> Use this topic's existing slides (your Canva slides) and my script below</label>`:''}
  <label>${vid?(F.existing?'Your script: one part per slide, in order. Start each part with <b>* Slide title</b>, then <b>&gt; what to say</b>':'Your notes, picture prompts and script (<b>&gt;</b> lines are spoken)'):'Your notes and picture prompts'}
   <textarea id="stText" rows="16" spellcheck="false" placeholder="${E(EXAMPLE)}">${E(F.text)}</textarea></label>
  <div class="strow"><label class="stfile">Or choose a file (Word, PDF or text)<input type="file" accept=".docx,.pdf,.txt,.md" onchange="stFile(this)"></label>${FILE?`<span class="small">📎 ${E(FILE.name)} <a href="#" onclick="stClearFile();return false">remove</a></span>`:''}</div>
  <label class="stchk"><input type="checkbox" ${F.past?'checked':''} onchange="F.past=this.checked"> Add the national exam questions for this topic from Guuleyso (word for word)</label>
  <label class="stchk"><input type="checkbox" ${F.night?'checked':''} onchange="F.night=this.checked"> Run tonight (after ${(SD&&SD.settings&&SD.settings.night_hour)||22}:00) instead of now</label>
  <button class="btn big" onclick="stSubmit('${kind}')">${vid?'🎬 Make video':'🖼️ Make slides'}</button>
  <details class="sthelp"><summary>How to write notes for the Studio</summary><pre>${E(EXAMPLE)}</pre>
   <p class="small"><b>@</b> subject · <b>#</b> Form | topic · <b>=</b> subtitle · <b>*</b> slide title | IMAGE: picture description; labels: part, part · <b>-</b> note · <b>| a | b |</b> table row · <b>?</b> REF | past question · <b>!</b> model answer · <b>&gt;</b> words to say in the video · <b>~</b> term = Somali meaning.
   Picture descriptions starting with <b>PHOTO:</b> use a free real photo; <b>chalkboard</b>, <b>sequence</b>, <b>timeline</b> or <b>diagram:</b> are drawn exactly by the Studio. Your words are never changed.</p></details></div>`}

function vJobs(){if(!SD)return '<p class="small">Loading…</p>';
  const seen=SD.worker_seen?`Free computer last checked ${ago(SD.worker_seen)}.`:'The free computer has not checked in yet.';
  const list=SD.jobs.map(j=>`<div class="stjob ${openJob===j.id?'on':''}" onclick="stOpen(${j.id})"><div><b>${E(j.title||('Job '+j.id))}</b> <span class="small">${j.kind==='video'?'🎬 video':j.kind==='check'?'✅ feature check':'🖼️ slides'} · ${ago(j.created)}</span><div class="small">${E(j.stage)}</div></div>
    <div style="text-align:right">${pill(j.status)}<div class="stbar"><i style="width:${j.progress}%"></i></div></div></div>`).join('')||'<p class="small">No jobs yet. Make slides or a video to start.</p>';
  let det='';const j=SD.jobs.find(x=>x.id===openJob);
  if(j){const res=j.result||{};const prev=(res.previews||[]).map(u=>`<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="preview" class="stprev"></a>`).join('');
    det=`<div class="stcard"><h3>${E(j.title||'Job '+j.id)} ${pill(j.status)}</h3><p class="small">${E(j.stage)}${j.error?' · <b>'+E(j.error)+'</b>':''}</p>
    ${res.done?`<div class="alert" style="background:#DCFCE7;color:#166534">${E(res.done)}</div>`:''}${res.decision&&j.status==='review'?`<div class="alert">${E(res.decision)}</div>`:''}
    ${prev?`<h4>Preview</h4>${prev}`:''}
    ${(j.checks||[]).length?`<h4>Quality checks</h4><div class="stchecks">${j.checks.map(c=>`<div>${c.ok?'✅':'❌'} <b>${E(c.name)}</b>: ${E(c.detail)}</div>`).join('')}</div>`:''}
    <div class="strow">${j.status==='review'?`<button class="btn" onclick="stAct(${j.id},'approve')">Approve and publish</button>`:''}${['failed','cancelled'].includes(j.status)?`<button class="btn" onclick="stAct(${j.id},'retry')">Retry</button>`:''}
     ${['queued','running','review','failed'].includes(j.status)?`<button class="btn light" onclick="stAct(${j.id},'cancel')">Cancel</button>`:''}${['failed','cancelled','published','review'].includes(j.status)?`<button class="btn light" onclick="stAct(${j.id},'delete')">Delete</button>`:''}</div>
    <h4>What the Studio is doing (live)</h4><div class="stlog">${(LOG||[]).slice().reverse().map(l=>`<div class="${l.level}"><span>${new Date(l.t).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</span> <b>${E(l.part)}</b> ${E(l.msg)}</div>`).join('')||'<span class="small">No messages yet.</span>'}</div>
    ${INPUT?`<details><summary>Your notes for this job</summary><pre class="stpre">${E(INPUT.slice(0,20000))}</pre></details>`:''}</div>`}
  return `<p class="small">${seen} New jobs start within about 10 minutes. Pictures are drawn on several free computers at once.</p><div class="stjobs">${list}</div>${det}`}

function latest(kind){return SD&&SD.reports.find(r=>r.kind===kind)}
function vReports(){const d=latest('daily'),w=latest('weekly');const show=(r,t)=>r?`<div class="stcard"><h3>${E(r.body.title||t)}</h3><p class="small">${ago(r.t)}</p><ul>${(r.body.lines||[]).map(l=>`<li>${E(l)}</li>`).join('')}</ul>
  ${(r.body.insights||[]).length?`<h4>Advice</h4><ul>${r.body.insights.map(l=>`<li>${E(l)}</li>`).join('')}</ul>`:''}
  ${r.body.health&&r.body.health.links?`<p class="small">Files checked on the live app: ${r.body.health.links.checked||0}, broken: ${(r.body.health.links.broken||[]).length} ${(r.body.health.links.broken||[]).slice(0,5).map(E).join(', ')}</p>`:''}</div>`:'';
  return (show(d,'Daily report')+show(w,'Weekly insights'))||'<p class="small">The first daily report arrives this evening at 20:00 (Somaliland time).</p>'}
function vTodo(){const d=latest('daily');const t=d&&d.body.todo;if(!t)return '<p class="small">The list of topics still to do appears with the first daily report.</p>';
  const by={};t.forEach(x=>{(by[x.subject]=by[x.subject]||[]).push(x)});
  return Object.entries(by).map(([s,xs])=>`<div class="stcard"><h3>${E(s)} (${xs.length})</h3>${xs.map(x=>`<div class="small">F${x.form} · ${E(x.title)} — needs ${x.needs.join(' and ')}</div>`).join('')}</div>`).join('')}
function vCheck(){const f=latest('features');
  const head=`<div class="stcard"><p>The feature check runs a real test of every one of the 100 parts on the free computer (about 30–60 minutes).</p><button class="btn big" onclick="stCheck()">✅ Run feature check now</button></div>`;
  if(!f)return head+'<p class="small">No feature check has run yet.</p>';
  const b=f.body;const rows=(b.rows||[]);let team='';
  return head+`<div class="stcard"><h2 style="font-size:40px;margin:0">${b.passed}/100</h2><p class="small">parts working · checked ${E(b.t)}${(b.missing||[]).length?' · missing: '+b.missing.join(', '):''}</p>
   <table class="tbl"><tr><th>#</th><th>Part</th><th></th><th>What the test proved</th></tr>${rows.map(r=>{const th=r.team!==team?`<tr><th colspan="4" style="background:#E3F3F1;color:#0D7B72">${E(r.team)}</th></tr>`:'';team=r.team;return th+`<tr><td>${r.n}</td><td>${E(r.name)}</td><td>${r.ok?'✅':'❌'}</td><td class="small">${E(r.proof)}</td></tr>`}).join('')}</table></div>`}
function vSettings(){const s=(SD&&SD.settings)||{};const kv=o=>Object.entries(o||{}).map(([k,v])=>k+' = '+v).join('\n');
  const vo=[['bm_george','British man (George)'],['bm_lewis','British man (Lewis)'],['bf_emma','British woman (Emma)'],['bf_isabella','British woman (Isabella)'],['am_michael','American man (Michael)'],['af_heart','American woman (Heart)']];
  return `<div class="stcard"><label class="stchk"><input id="sAuto" type="checkbox" ${s.auto_publish!==false?'checked':''}> Publish automatically when every quality check passes (otherwise every job waits for your approval)</label>
  <div class="strow"><label>Video voice<select id="sVoice">${vo.map(([k,l])=>`<option value="${k}" ${s.voice===k?'selected':''}>${l}</option>`).join('')}</select></label>
   <label>Language of the voice<select id="sLang"><option value="en" ${s.language!=='so'?'selected':''}>English</option><option value="so" ${s.language==='so'?'selected':''}>Somali (computer voice)</option></select></label>
   <label>Speaking speed<input id="sSpeed" type="number" step="0.05" min="0.7" max="1.3" value="${s.voice_speed||0.95}"></label></div>
  <label class="stchk"><input id="sSo" type="checkbox" ${s.allow_noncommercial_voice?'checked':''}> I understand the Somali computer voice (Meta MMS) is licensed for <b>non-commercial use only</b>: I will only use it in free videos.</label>
  <div class="strow"><label>Picture versions to choose from<input id="sVers" type="number" min="1" max="4" value="${s.versions_per_image||3}"></label>
   <label>Extra detail pass<select id="sDetail">${[['title','Title picture only'],['all','All pictures (slower)'],['none','None']].map(([k,l])=>`<option value="${k}" ${s.detail_pass===k?'selected':''}>${l}</option>`).join('')}</select></label>
   <label>"Tonight" jobs start at<input id="sNight" type="number" min="0" max="23" value="${s.night_hour||22}"></label></div>
  <div class="strow"><label>Shortest video (min)<input id="sMin" type="number" min="0" value="${Math.round((s.video_min_sec||60)/60)}"></label><label>Longest video (min)<input id="sMax" type="number" min="1" value="${Math.round((s.video_max_sec||900)/60)}"></label>
   <label>Biggest video for phones (MB)<input id="sMb" type="number" min="5" max="200" value="${s.max_video_mb||40}"></label></div>
  <div class="strow"><label class="stchk"><input id="sMusic" type="checkbox" ${s.music!==false?'checked':''}> Soft background music</label><label>Music volume (%)<input id="sMvol" type="number" min="0" max="30" value="${Math.round((s.music_volume||0.08)*100)}"></label></div>
  <label>Pronunciation dictionary (how the voice should SAY a word; one per line: word = how to say it)<textarea id="sPron" rows="4" placeholder="Hargeisa = Har-gay-sa">${E(kv(s.pronounce))}</textarea></label>
  <label>Somali glossary (shown under key terms on slides; one per line: term = Somali meaning)<textarea id="sGlos" rows="4" placeholder="nucleus = xudun">${E(kv(s.glossary))}</textarea></label>
  <button class="btn big" onclick="stSave()">Save settings</button></div>`}

function vStudio(){ensureTimer();if(!SD&&!busy)load(true);
  const subs=[['slides','🖼️ Make slides'],['video','🎬 Make video'],['jobs','📋 Jobs'+(SD&&SD.jobs.some(j=>j.status==='review')?' •':'')],['todo','🗂️ To do'],['reports','📈 Reports'],['check','✅ Feature check'],['settings','⚙️ Settings']];
  const body={slides:()=>vForm('slides'),video:()=>vForm('video'),jobs:vJobs,todo:vTodo,reports:vReports,check:vCheck,settings:vSettings}[sub]();
  return `<div class="studio"><div class="stsubs">${subs.map(([k,l])=>`<button class="${k===sub?'on':''}" onclick="stSub('${k}')">${l}</button>`).join('')}</div>${body}</div>`}
const st=document.createElement('style');st.textContent=`
.studio .stsubs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.studio .stsubs button{border:1px solid #cfe3d8;background:#fff;border-radius:20px;padding:8px 14px;font-weight:600;cursor:pointer}.studio .stsubs .on{background:#1E7A4A;color:#fff;border-color:#1E7A4A}
.stcard{background:#fff;border-radius:16px;padding:16px;margin:0 0 14px;box-shadow:0 2px 8px rgba(0,0,0,.05)}.stcard label{display:block;margin:8px 0;font-weight:600;font-size:14px}
.stcard textarea{width:100%;font:13px/1.45 ui-monospace,Menlo,Consolas,monospace;padding:10px;border-radius:10px;border:1px solid #cfd8d3}.stcard select,.stcard input[type=number]{width:100%;padding:8px;border-radius:8px;border:1px solid #cfd8d3}
.strow{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end}.strow>label{flex:1;min-width:150px}.stchk{font-weight:500!important;display:flex!important;align-items:flex-start;gap:8px}.stchk input{width:20px!important;height:20px!important;min-width:20px;margin:2px 0 0;padding:0;box-shadow:none}.stcard input[type=file]{width:100%}
.sthelp pre,.stpre{white-space:pre-wrap;background:#F3F8F5;padding:10px;border-radius:10px;font-size:12px}
.stjobs{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}.stjob{display:flex;justify-content:space-between;gap:12px;background:#fff;border-radius:14px;padding:12px 14px;cursor:pointer;border:2px solid transparent}.stjob.on{border-color:#1E7A4A}
.stpill{display:inline-block;font-size:12px;font-weight:700;padding:3px 10px;border-radius:12px}.stbar{width:120px;height:6px;background:#eee;border-radius:4px;margin-top:6px;overflow:hidden}.stbar i{display:block;height:100%;background:#2E9E61}
.stlog{max-height:360px;overflow:auto;background:#0F1E3C;color:#e6efe9;border-radius:12px;padding:10px;font:12px/1.5 ui-monospace,Menlo,monospace}.stlog span{color:#8fb3a3}.stlog .warn{color:#fde68a}.stlog .error{color:#fca5a5}
.stchecks div{margin:4px 0;font-size:14px}.stprev{width:100%;max-width:720px;border-radius:10px;margin:6px 0;display:block}`;document.head.appendChild(st);
const a0=vAdmin;vAdmin=function(){const isS=V.tab==='studio';let h=a0();
  h=h.replace(/(<div class="atabs">)/,`$1<button class="${isS?'on':''}" onclick="go('admin',{tab:'studio'})">🎨 Studio</button>`);
  if(isS)h=h.replace(/(<div class="atabs">[\s\S]*?<\/div>)<div class="abody">[\s\S]*$/,(m,tabs)=>`${tabs}<div class="abody">${vStudio()}</div></div>`);
  return h};
window.F=F;window.stClearFile=()=>{FILE=null;render()};
})();
