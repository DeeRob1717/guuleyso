/* ============ APP ============ */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const dayAdd=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const KEY='slx_app_v1';

/* ---------- Store (saved in this browser; a real server replaces this later) ---------- */
function seed(){
 const t=today(), act=[], att=[];
 [1,2,3,5,6,8,9,10,12].forEach(k=>{act.push({u:'0634000001',d:dayAdd(t,-k),what:'Studied Maths · Indices, standard form and logarithms',n:3+(k%4)})});
 att.push({u:'0634000001',d:dayAdd(t,-3),test:'Prediction test: Indices (A)',score:7,total:10});
 att.push({u:'0634000001',d:dayAdd(t,-9),test:'Maths 2016 · Paper 1 · Part One',score:17,total:28});
 return {
  users:[
   {name:'Hodan Ali',phone:'0634000001',pass:'1234',role:'student',form:1,joined:dayAdd(t,-20),premiumUntil:null,fullFree:false},
   {name:'Ayaan Yusuf',phone:'0634000002',pass:'1234',role:'student',form:4,joined:dayAdd(t,-6),premiumUntil:dayAdd(t,18),fullFree:false},
   {name:'Abdi Warsame',phone:'0634000003',pass:'1234',role:'student',form:2,joined:dayAdd(t,-2),premiumUntil:null,fullFree:true},
   {name:'Hodan’s parent',phone:'0634000009',pass:'1234',role:'parent',child:'0634000001',joined:dayAdd(t,-19)},
   {name:'Teacher (admin)',phone:'0000',pass:'admin',role:'admin',joined:dayAdd(t,-30)}],
  payments:[{phone:'0634000001',name:'Hodan Ali',txn:'ZD8812345',sender:'0634000001',date:dayAdd(t,0),status:'pending'}],
  premium:{}, edits:{}, activity:act, attempts:att,
  settings:{chances:3,examDate:'2027-06-01',zaad:'[your Zaad number]',price:30},
  visits:Object.fromEntries(Array.from({length:14},(_,i)=>[dayAdd(t,-i),[34,41,29,52,47,38,61,44,36,50,58,40,33,45][i]])),
 };
}
let S; try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){} if(!S||!S.users)S=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
S.visits[today()]=(S.visits[today()]||0)+1; save();

/* ---------- State ---------- */
let me=null, V={view:'welcome'}, test=null, timerH=null;
const go=(view,extra={})=>{V=Object.assign({view},extra);render();window.scrollTo(0,0)};
const user=p=>S.users.find(u=>u.phone===p);
const topicById=id=>{for(const s of SUBJECTS)for(const t of s.topics)if(t.id===id)return {s,t};return null};
const isPrem=t=>S.premium[t.id]??t.premiumDefault;
const hasPremium=u=>u&&(u.fullFree||(u.premiumUntil&&u.premiumUntil>=today()));
const canOpen=t=>!isPrem(t)||hasPremium(me);
const daysLeft=()=>Math.max(0,Math.ceil((new Date(S.settings.examDate)-new Date())/864e5));
function log(what){ if(!me||me.role!=='student')return; const d=today(); const a=S.activity.find(x=>x.u===me.phone&&x.d===d&&x.what===what); if(a)a.n++; else S.activity.push({u:me.phone,d,what,n:1}); save(); }
function streak(p){ let n=0,d=today(); const days=new Set(S.activity.filter(a=>a.u===p).map(a=>a.d)); if(!days.has(d))d=dayAdd(d,-1); while(days.has(d)){n++;d=dayAdd(d,-1)} return n; }
var slideOf=(tid,i)=>{const sl=TOPICS[tid].slides[i]; const e=S.edits[tid+':'+i]||{}; return Object.assign({},sl,{t:e.t??sl.t,notes:e.notes??sl.notes,so:e.so??''})};

/* ---------- Small UI parts ---------- */
const icon=(src,size=44)=>`<img src="${src}" alt="" width="${size}" height="${size}" style="object-fit:contain">`;
const svgI={
 back:'<path d="M15 5l-7 7 7 7"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',book:'<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>',
 exam:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 13l2 2 4-4"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',out:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',chat:'<path d="M4 20l1.5-4A8 8 0 1 1 8 19z"/>',check:'<path d="M5 12l5 5 9-10"/>'};
const si=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgI[n]}</svg>`;
const topBar=(title,sub='',back='home')=>`<div class="topbar"><button class="iconbtn" onclick="go('${back}')" aria-label="Back">${si('back')}</button><div class="tt"><div class="sub">${sub}</div><div class="ttl">${title}</div></div></div>`;
function navbar(){const it=[['home','home','Home'],['tests','exam','Exams'],['progress','star','Progress']];return `<nav class="nav">${it.map(([v,i,l])=>`<button class="${V.view===v?'on':''}" onclick="go('${v}')">${si(i)}${l}</button>`).join('')}<button onclick="logout()">${si('out')}Log out</button></nav>`}

/* ---------- Question card (used in slides) ---------- */
let QS={}; // per-question state {pick,checked}
function qcard(id,curSlide,tid){
 const q=Q[id], st=QS[id]||{};
 const badge=q.real?`<div class="badge exam">NATIONAL EXAM · ${q.ref}</div>`:`<div class="badge prac">TEST YOUR UNDERSTANDING</div>`;
 const opts=q.o.map((o,i)=>{let c='opt';if(st.pick===i)c+=' sel';if(st.checked&&i===q.a)c+=' right';else if(st.checked&&st.pick===i)c+=' wrong';return `<button class="${c}" onclick="pickQ('${id}',${i})"><span class="L">${'ABCD'[i]}</span><span class="ot">${o}</span></button>`}).join('');
 let fb='';
 if(st.checked){const ok=st.pick===q.a;
  fb=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'Correct! Well done.':'Not correct.'}</b> The right answer is <b>${'ABCD'[q.a]}</b>.<div class="why">${q.why}</div>
  ${!ok&&q.slide!==curSlide?`<button class="goslide" onclick="openSlides('${tid}',${q.slide})">Go to slide ${q.slide+1}: ${esc(TOPICS[tid].slides[q.slide].t)} ${si('arrow',18)}</button>`:''}
  ${!ok&&q.slide===curSlide?`<div class="why"><b>Read this slide again</b>, then try once more.</div>`:''}
  <button class="ghost" onclick="QS['${id}']={};render()">Try again</button></div>`;}
 return `<div class="qcard">${badge}<div class="qq">${q.q}</div><div class="opts">${opts}</div>${st.checked?fb:`<button class="btn" onclick="checkQ('${id}')">Check correct answer</button>`}</div>`;
}
function pickQ(id,i){const st=QS[id]||{};if(st.checked)return;QS[id]={pick:i};render();}
function checkQ(id){const st=QS[id];if(!st||st.pick==null){toast('Choose an answer first');return}st.checked=true;render();}

/* ---------- Auth ---------- */
function vWelcome(){return `<div class="welcome"><div class="logo">${icon('img/trophy.webp',84)}</div><h1>Guuleyso</h1><p>Easy notes, real past-paper questions and prediction exams for Somaliland secondary students.</p>
 <button class="btn big" onclick="go('login')">Log in</button><button class="btn big light" onclick="go('register')">Create an account</button>
 <div class="demo"><div class="dl">Try the demo accounts:</div><button onclick="demo('0634000001','1234')">Student (Form 1)</button><button onclick="demo('0634000009','1234')">Parent</button><button onclick="demo('0000','admin')">Admin (you)</button></div></div>`}
function vLogin(){return `${topBar('Log in','Welcome back','welcome')}<div class="pad"><label>Phone number<input id="ph" inputmode="tel" placeholder="063..."></label><label>Password<input id="pw" type="password"></label><button class="btn big" onclick="login($('#ph').value,$('#pw').value)">Log in</button><p class="small">No account? <a href="#" onclick="go('register');return false">Create one</a></p></div>`}
function vRegister(){return `${topBar('Create an account','Free to join','welcome')}<div class="pad">
 <label>I am a<select id="rr" onchange="$('#fc').style.display=this.value==='student'?'block':'none';$('#cc').style.display=this.value==='parent'?'block':'none'"><option value="student">Student</option><option value="parent">Parent</option></select></label>
 <label>Full name<input id="rn"></label><label>Phone number<input id="rp" inputmode="tel" placeholder="063..."></label><label>Password<input id="rw" type="password"></label>
 <label id="fc">My class<select id="rf"><option value="1">Form 1</option><option value="2">Form 2</option><option value="3">Form 3</option><option value="4">Form 4</option></select></label>
 <label id="cc" style="display:none">My child's phone number<input id="rc" inputmode="tel"></label>
 <button class="btn big" onclick="register()">Create my account</button></div>`}
function demo(p,w){login(p,w)}
function login(p,w){const u=user((p||'').trim());if(!u||u.pass!==w){toast('Wrong phone number or password');return}me=u;go(u.role==='admin'?'admin':u.role==='parent'?'parent':'home',{tab:'overview'})}
function logout(){me=null;stopTest();go('welcome')}
function register(){const r=$('#rr').value,n=$('#rn').value.trim(),p=$('#rp').value.trim(),w=$('#rw').value;
 if(!n||!p||!w){toast('Please fill in every box');return} if(user(p)){toast('This phone number already has an account');return}
 const u={name:n,phone:p,pass:w,role:r,joined:today()}; if(r==='student'){u.form=+$('#rf').value;u.premiumUntil=null;u.fullFree=false}else{u.child=$('#rc').value.trim()}
 S.users.push(u);save();me=u;toast('Account created');go(r==='parent'?'parent':'home')}

/* ---------- Student: home ---------- */
function vHome(){
 const f=V.form||me.form;
 const subj=SUBJECTS.map(s=>{const ready=s.topics.filter(t=>t.ready).length;return `<button class="tile" onclick="go('subject',{sid:'${s.id}',form:${f}})">${icon(s.icon,58)}<div class="tn">${s.name}</div><div class="ts">${ready?ready+(ready===1?' topic ready':' topics ready'):'Coming soon'}</div></button>`}).join('');
 const st=streak(me.phone);
 const prem=hasPremium(me)?`<div class="pill gold">${icon('img/crown.webp',20)} ${me.fullFree?'Full access':'Premium until '+me.premiumUntil}</div>`:`<button class="pill gold" onclick="go('premium')">${icon('img/crown.webp',20)} Get Premium</button>`;
 return `<div class="hero"><div class="hrow"><div><div class="hs">Form ${me.form} student</div><h1>Salaan, ${esc(me.name.split(' ')[0])}!</h1></div>${prem}</div>
 <div class="stats"><div class="stat">${icon('img/streak.webp',38)}<div><b>${st} day${st===1?'':'s'}</b><span>study streak</span></div></div><div class="stat">${icon('img/clock.webp',38)}<div><b>${daysLeft()} days</b><span>to the national exam</span></div></div></div></div>
 <div class="pad">
 <div class="chips">${[1,2,3,4].map(x=>`<button class="chip ${x===f?'on':''}" onclick="go('home',{form:${x}})">Form ${x}</button>`).join('')}</div>
 <button class="cont" onclick="openSlides('m1',${(S.edits['last:'+me.phone]||0)})">${icon('img/maths.webp',52)}<div><div class="cl">CONTINUE</div><div class="ct">Maths · Indices, standard form and logarithms</div><div class="bar"><i style="width:${Math.min(100,Math.round(((S.edits['last:'+me.phone]||0)+1)/TOPICS.m1.slides.length*100))}%"></i></div></div>${si('arrow')}</button>
 <h2>My subjects</h2><div class="grid">${subj}</div>
 <h2>Most tested topics</h2><div class="card"><div class="mt"><span>Maths · Logarithms</span><b>16 times in 9 papers</b></div><div class="mt"><span>Maths · Laws of indices</span><b>in most papers</b></div><div class="small">Counted from the 23 Maths papers from 2007 to 2024. More subjects are added as they are finished.</div></div>
 </div>${navbar()}`}

/* ---------- Subject: topic list ---------- */
function vSubject(){
 const s=SUBJECTS.find(x=>x.id===V.sid); const f=V.form||me.form;
 const list=s.topics.filter(t=>t.form===f).map((t,i)=>{const lock=isPrem(t)&&!hasPremium(me);
  return `<button class="trow" onclick="openTopic('${t.id}')"><span class="tnum">${i+1}</span><span class="tti">${esc(t.title)}<small>${t.ready?'Notes, slides and exam questions':'Coming soon'}</small></span>${isPrem(t)?`<span class="tag ${lock?'lock':''}">${lock?si('lock',14):''} Premium</span>`:'<span class="tag free">Free</span>'}</button>`}).join('');
 return `${topBar(s.name,'Choose a topic')}<div class="pad"><div class="chips">${[1,2,3,4].map(x=>`<button class="chip ${x===f?'on':''}" onclick="go('subject',{sid:'${s.id}',form:${x}})">Form ${x}</button>`).join('')}</div>
 <div class="small" style="margin:6px 0 10px">Questions that test more than one class appear in every class they test.</div>${list||'<div class="card">No topics for this class yet.</div>'}</div>${navbar()}`}
function openTopic(id){const {t}=topicById(id);if(!canOpen(t)){go('premium',{want:id});return} if(!t.ready){toast('This topic is coming soon');return} go('topic',{tid:id})}

/* ---------- Topic page with key words ---------- */
function vTopic(){
 const T=TOPICS[V.tid]; const exams=[...new Set(T.slides.flatMap(s=>s.exam||[]))];
 const kw=T.keywords.map((k,i)=>`<div class="kw"><div class="kwh"><b>${k.w}</b>${k.count?`<span class="freq">${k.count}× in ${k.papers} papers</span>`:''}</div><div class="kwe">${k.en}</div>
  ${V.showSo?`<div class="so"><div><b>Af-Soomaali:</b> ${k.so}</div><div class="sx">${k.ex}</div></div>`:''}</div>`).join('');
 return `${topBar(T.title,'Maths · Form '+T.form+' · Topic '+T.num)}<div class="pad">
 <div class="card intro">${icon('img/maths.webp',56)}<div>${T.intro}</div></div>
 <div class="row2"><button class="btn big" onclick="openSlides('${V.tid}',0)">${si('book')} Start the slides (${T.slides.length})</button></div>
 <h2>Key words for this topic</h2><div class="small">How often each word appears in the Maths national exams (2007–2024).</div>
 <div class="kws">${kw}</div><button class="btn light" onclick="V.showSo=!V.showSo;render()">${V.showSo?'Hide the translations':'Check the translations'}</button>
 <h2>National exam questions from this topic</h2><div class="card">${exams.map(e=>`<button class="erow" onclick="openSlides('${V.tid}',${Q[e].slide})"><span>${Q[e].ref}</span><span class="small">Slide ${Q[e].slide+1} ${si('arrow',16)}</span></button>`).join('')}</div>
 <button class="cont" onclick="startTest('pred','${V.tid}')">${icon('img/exam.webp',52)}<div><div class="cl">PREDICTION TEST</div><div class="ct">10 real exam questions with the numbers changed</div></div>${si('arrow')}</button>
 </div>${navbar()}`}

/* ---------- Slides ---------- */
function openSlides(tid,i){stopTest();if(!TOPICS[tid])return;const {t}=topicById(tid);if(!canOpen(t)){go('premium',{want:tid});return}S.edits['last:'+(me?me.phone:'')]=i;save();log('Studied Maths · '+TOPICS[tid].title);go('slides',{tid,i,step:0})}
function vSlides(){
 const T=TOPICS[V.tid], n=T.slides.length, sl=slideOf(V.tid,V.i), st=V.step||0;
 const ex=sl.ex, maxS=Math.max(ex?ex.steps.length:0,sl.dsteps||0);
 const media=sl.diag?`<div class="media dg-wrap">${DIAG[sl.diag](Math.min(st,sl.dsteps||0))}</div>`:sl.img?`<figure class="media"><img src="img/${sl.img}.webp" alt=""><figcaption>${sl.cap}</figcaption></figure>`:'';
 const exHtml=ex?`<div class="ex"><div class="exh">WORKED EXAMPLE</div><div class="exq">${ex.q}</div><ol>${ex.steps.map((s,k)=>k<st?`<li>${s}</li>`:'').join('')}</ol>
  ${st<ex.steps.length?`<button class="btn" onclick="V.step=${st+1};render()">${st===0?'Show the first step':'Next step'} (${st}/${ex.steps.length})</button>`:`<button class="ghost" onclick="V.step=0;render()">Start the steps again</button>`}</div>`
  :(sl.diag?`<button class="btn" onclick="V.step=${st<sl.dsteps?st+1:0};render()">${st<sl.dsteps?'Next step':'Start again'}</button>`:'');
 const qs=[...(sl.exam||[]),...(sl.practice||[])].map(id=>qcard(id,V.i,V.tid)).join('');
 return `<div class="topbar"><button class="iconbtn" onclick="go('topic',{tid:'${V.tid}'})" aria-label="Back">${si('back')}</button><div class="tt"><div class="sub">Maths · Form ${T.form} · Topic ${T.num}</div><div class="ttl">${T.title}</div></div><div class="cnt">${V.i+1} / ${n}</div></div>
 <div class="dots">${T.slides.map((_,k)=>`<button class="${k===V.i?'on':''}" onclick="go('slides',{tid:'${V.tid}',i:${k},step:0})" aria-label="Slide ${k+1}"></button>`).join('')}</div>
 <div class="pad"><article class="slide"><div class="snum">${V.i+1}.</div><h2 class="stitle">${esc(sl.t)}</h2><div class="bar2"></div>
 ${media}<ul class="notes">${sl.notes.map(x=>`<li>${x}</li>`).join('')}</ul>
 ${sl.so?`<div class="sobox"><b>(Af-Soomaali)</b> ${esc(sl.so)}</div>`:''}${exHtml}</article>${qs}
 <div class="row2">${V.i>0?`<button class="btn light" onclick="go('slides',{tid:'${V.tid}',i:${V.i-1},step:0})">Back</button>`:''}${V.i<n-1?`<button class="btn" onclick="S.edits['last:'+me.phone]=${V.i+1};save();go('slides',{tid:'${V.tid}',i:${V.i+1},step:0})">Next slide</button>`:`<button class="btn gold" onclick="startTest('pred','${V.tid}')">Take the prediction test</button>`}</div></div>${navbar()}`}

/* ---------- Tests: prediction tests and real past papers, with anti-cheating ---------- */
function vTests(){
 const preds=Object.entries(PRED).map(([tid,p])=>`<button class="cont" onclick="startTest('pred','${tid}')">${icon('img/exam.webp',52)}<div><div class="cl">PREDICTION TEST · MATHS</div><div class="ct">${p.title.replace('Prediction test: ','')}</div><div class="small">${p.minutes} minutes · 10 questions</div></div>${si('arrow')}</button>`).join('');
 const past=PAST.map(p=>`<button class="cont" onclick="startTest('past','${p.id}')">${icon('img/history.webp',52)}<div><div class="cl">REAL PAST PAPER</div><div class="ct">${p.title}</div><div class="small">${p.minutes} minutes · ${p.qs.length} questions</div></div>${si('arrow')}</button>`).join('');
 return `${topBar('Exams','Practise like the real exam')}<div class="pad"><div class="card warnc">${icon('img/clock.webp',40)}<div><b>Exam rules:</b> stay inside the app. If you leave it ${S.settings.chances} times, you get a different paper.</div></div>
 <h2>Prediction exams</h2>${preds}<div class="small">The full Maths prediction paper is added once every Maths topic is finished.</div><h2>Real past papers</h2>${past}<div class="small">More years and subjects are being added.</div></div>${navbar()}`}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startTest(kind,id){stopTest();
 let qs,title,minutes;
 if(kind==='pred'){const p=PRED[id];title=p.title;minutes=p.minutes;qs=p.versions[0].map(q=>Object.assign({},q,{topic:id}))}
 else{const p=PAST.find(x=>x.id===id);title=p.title;minutes=p.minutes;qs=p.qs.map(q=>Object.assign({},q))}
 test={kind,id,title,qs,ans:{},version:0,leaves:0,end:Date.now()+minutes*60e3,started:Date.now()};
 timerH=setInterval(()=>{const el=$('#timer');if(!test){clearInterval(timerH);return}const s=Math.max(0,Math.round((test.end-Date.now())/1e3));if(el)el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s<=0)finishTest()},1000);
 go('test')}
function stopTest(){if(timerH)clearInterval(timerH);timerH=null;if(V.view==='test')test=null}
function changePaper(){
 test.ans={};
 if(test.kind==='pred'){const p=PRED[test.id];test.version=(test.version+1)%p.versions.length;test.qs=p.versions[test.version].map(q=>Object.assign({},q,{topic:test.id}))}
 else{test.version++;test.qs=shuffle(test.qs).map(q=>{if(q.a==null)return q;const idx=shuffle([0,1,2,3]);return Object.assign({},q,{o:idx.map(k=>q.o[k]),a:idx.indexOf(q.a)})})}
}
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState!=='hidden'||!test||V.view!=='test')return;
 test.leaves++; const c=S.settings.chances;
 if(test.leaves>=c){changePaper();test.leaves=0;test.msg={k:'new',t:`You left the exam ${c} times, so you now have a NEW paper. Your old answers were removed.`}}
 else test.msg={k:'warn',t:`Warning ${test.leaves} of ${c}: you left the exam. ${c-test.leaves} more and the paper changes.`};
 render();});
function vTest(){
 if(!test)return vTests();
 const qs=test.qs.map((q,qi)=>`<div class="qcard" id="q${qi}"><div class="qh"><b>Q${q.n||qi+1}</b>${q.from?`<span class="badge exam">Twisted from ${q.from}</span>`:''}</div><div class="qq">${q.q}</div>
  ${q.a==null?`<div class="small">${q.skip}</div>`:`<div class="opts">${q.o.map((o,i)=>`<button class="opt ${test.ans[qi]===i?'sel':''}" onclick="test.ans[${qi}]=${i};render()"><span class="L">${'ABCD'[i]}</span><span class="ot">${o}</span></button>`).join('')}</div>`}</div>`).join('');
 const done=Object.keys(test.ans).length, total=test.qs.filter(q=>q.a!=null).length;
 return `<div class="topbar"><button class="iconbtn" onclick="if(confirmLeave()){test=null;go('tests')}" aria-label="Leave">${si('back')}</button><div class="tt"><div class="sub">${test.kind==='pred'?'Prediction paper '+'AB'[test.version%2]:'Real past paper'}</div><div class="ttl">${test.title}</div></div><div class="timer" id="timer">${fmtT()}</div></div>
 <div class="pad">${test.msg?`<div class="alert ${test.msg.k}">${test.msg.t}</div>`:`<div class="alert">Stay inside the app. Leaving it ${S.settings.chances} times gives you a new paper.</div>`}
 ${qs}<button class="btn big" onclick="finishTest()">Finish and get my marks (${done}/${total} answered)</button></div>`}
function fmtT(){const s=Math.max(0,Math.round((test.end-Date.now())/1e3));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
let leaveArm=0;function confirmLeave(){if(Object.keys(test?.ans||{}).length===0||Date.now()-leaveArm<4000){stopTest();return true}leaveArm=Date.now();toast('Tap back again to leave. Your answers will be lost.');return false}
function finishTest(){if(!test)return;clearInterval(timerH);timerH=null;
 const marked=test.qs.map((q,qi)=>({q,qi,got:test.ans[qi]})).filter(x=>x.q.a!=null);
 const score=marked.filter(x=>x.got===x.q.a).length;
 if(me&&me.role==='student'){S.attempts.push({u:me.phone,d:today(),test:test.title,score,total:marked.length});log('Took '+test.title);save()}
 const r={title:test.title,score,total:marked.length,items:marked};test=null;go('result',{r})}
function vResult(){const r=V.r,pct=Math.round(r.score/r.total*100);
 const items=r.items.map(({q,qi,got})=>{const ok=got===q.a;const tid=q.topic;
  const go2=tid&&q.slide!=null&&TOPICS[tid]?`<button class="goslide" onclick="openSlides('${tid}',${q.slide})">Go to Maths · Form ${TOPICS[tid].form} · Topic ${TOPICS[tid].num} · Slide ${q.slide+1}: ${esc(TOPICS[tid].slides[q.slide].t)} ${si('arrow',18)}</button>`:`<div class="small">The notes for this topic are coming soon.</div>`;
  return `<div class="qcard ${ok?'okc':'noc'}"><div class="qh"><b>Q${q.n||qi+1}</b><span class="${ok?'okt':'not'}">${ok?'Correct':'Wrong'}</span></div><div class="qq">${q.q}</div>
  ${ok?`<div class="small">Your answer: ${'ABCD'[got]}. ${q.o[got]}</div>`:`<div class="fb no"><div>You chose: <b>${got==null?'no answer':'ABCD'[got]+'. '+q.o[got]}</b></div><div>Right answer: <b>${'ABCD'[q.a]}. ${q.o[q.a]}</b></div><div class="why">${q.why||''}</div>${go2}</div>`}</div>`}).join('');
 return `${topBar('Your marks','Results','tests')}<div class="pad"><div class="score">${icon('img/trophy.webp',70)}<div><div class="big">${r.score} / ${r.total}</div><div>${pct}% · ${pct>=80?'Excellent!':pct>=50?'Good. Keep going!':'Read the slides again and try once more.'}</div></div></div>
 <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('I scored '+r.score+'/'+r.total+' in \u201C'+r.title+'\u201D on Guuleyso!')}">${si('chat',20)} Share on WhatsApp</a>
 <h2>Corrections</h2>${items}</div>${navbar()}`}
function shareWA(s,t,ti){window.open('https://wa.me/?text='+encodeURIComponent(`I scored ${s}/${t} in "${ti}" on Guuleyso!`),'_blank')}

/* ---------- Progress ---------- */
function vProgress(){const at=S.attempts.filter(a=>a.u===me.phone).slice().reverse();const st=streak(me.phone);const best=Math.max(0,...at.map(a=>a.score/a.total));
 const badges=[['img/streak.webp','3-day streak',st>=3],['img/trophy.webp','Score 80% or more',best>=.8],['img/maths.webp','Finish a Maths topic',(S.edits['last:'+me.phone]||0)>=TOPICS.m1.slides.length-1],['img/crown.webp','Premium learner',hasPremium(me)]];
 return `${topBar('My progress','Keep going!')}<div class="pad"><div class="stats light"><div class="stat">${icon('img/streak.webp',38)}<div><b>${st} days</b><span>streak</span></div></div><div class="stat">${icon('img/exam.webp',38)}<div><b>${at.length}</b><span>exams taken</span></div></div></div>
 <h2>Badges</h2><div class="badges">${badges.map(b=>`<div class="bd ${b[2]?'':'off'}">${icon(b[0],50)}<span>${b[1]}</span></div>`).join('')}</div>
 <h2>My exam marks</h2>${at.map(a=>`<div class="mt card"><span>${esc(a.test)}<small>${a.d}</small></span><b>${a.score}/${a.total}</b></div>`).join('')||'<div class="card">No exams yet.</div>'}</div>${navbar()}`}

/* ---------- Premium (Zaad) ---------- */
function vPremium(){const pend=S.payments.find(p=>p.phone===me.phone&&p.status==='pending');
 return `${topBar('Get Premium','Unlock every topic')}<div class="pad"><div class="card prem">${icon('img/crown.webp',70)}<div><b>$${S.settings.price} for 1 month</b><div>All premium topics, prediction exams and past papers.</div></div></div>
 ${pend?`<div class="alert">Your payment (${esc(pend.txn)}) is waiting for the teacher to check it. You will get access as soon as it is approved.</div>`:`
 <ol class="steps"><li>Send <b>$${S.settings.price}</b> by Zaad to <b>${esc(S.settings.zaad)}</b>.</li><li>You will get an SMS with a transaction number.</li><li>Type it below and press Send.</li></ol>
 <label>Zaad transaction number<input id="tx"></label><label>Phone number you paid from<input id="sp" inputmode="tel" value="${esc(me.phone)}"></label>
 <button class="btn big" onclick="payReq()">Send for checking</button>`}</div>${navbar()}`}
function payReq(){const tx=$('#tx').value.trim();if(!tx){toast('Type the transaction number');return}S.payments.push({phone:me.phone,name:me.name,txn:tx,sender:$('#sp').value.trim(),date:today(),status:'pending'});save();toast('Sent! The teacher will check it soon.');render()}

/* ---------- Parent ---------- */
function vParent(){const c=user(me.child);
 if(!c)return `<div class="hero"><h1>Parent</h1></div><div class="pad"><div class="card">We could not find your child's account. Check the phone number with the teacher.</div><button class="btn" onclick="logout()">Log out</button></div>`;
 const days=Array.from({length:14},(_,i)=>dayAdd(today(),-13+i));
 const cal=days.map(d=>{const on=S.activity.some(a=>a.u===c.phone&&a.d===d);return `<div class="day ${on?'on':''}" title="${d}"><span>${new Date(d).toLocaleDateString('en-GB',{weekday:'short'}).slice(0,2)}</span><b>${+d.slice(8)}</b></div>`}).join('');
 const log=days.slice().reverse().map(d=>{const a=S.activity.filter(x=>x.u===c.phone&&x.d===d);return `<div class="plog"><div class="pd">${new Date(d).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'})}</div>${a.length?a.map(x=>`<div>${esc(x.what)}</div>`).join(''):'<div class="miss">Did not study</div>'}</div>`}).join('');
 const at=S.attempts.filter(a=>a.u===c.phone).slice().reverse();
 const studied=days.filter(d=>S.activity.some(a=>a.u===c.phone&&a.d===d)).length;
 return `<div class="hero"><div class="hrow"><div><div class="hs">Parent view</div><h1>${esc(c.name)}</h1></div><button class="pill" onclick="logout()">Log out</button></div>
 <div class="stats"><div class="stat">${icon('img/streak.webp',38)}<div><b>${studied} of 14</b><span>days studied</span></div></div><div class="stat">${icon('img/exam.webp',38)}<div><b>${at[0]?at[0].score+'/'+at[0].total:'—'}</b><span>last exam</span></div></div></div></div>
 <div class="pad"><h2>Last 14 days</h2><div class="cal">${cal}</div><div class="small">Green = studied. White = missed.</div>
 <h2>Exam marks</h2>${at.map(a=>`<div class="mt card"><span>${esc(a.test)}<small>${a.d}</small></span><b>${a.score}/${a.total}</b></div>`).join('')||'<div class="card">No exams yet.</div>'}
 <h2>What they studied each day</h2>${log}</div>`}

/* ---------- Admin (teacher) ---------- */
function vAdmin(){const tab=V.tab||'overview';
 const tabs=[['overview','Overview'],['users','Users'],['payments','Payments'],['content','Content'],['settings','Settings']];
 let body='';
 if(tab==='overview'){const t=today();const wk=S.users.filter(u=>u.joined>=dayAdd(t,-7));const pend=S.payments.filter(p=>p.status==='pending').length;const prem=S.users.filter(u=>u.role==='student'&&hasPremium(u)).length;
  const vis=Object.entries(S.visits).sort().slice(-14);const mx=Math.max(...vis.map(v=>v[1]));
  body=`<div class="kpis"><div class="kpi"><b>${S.visits[t]||0}</b><span>visits today</span></div><div class="kpi"><b>${wk.length}</b><span>new users this week</span></div><div class="kpi"><b>${prem}</b><span>premium students</span></div><div class="kpi ${pend?'hot':''}"><b>${pend}</b><span>payments to check</span></div></div>
  <h3>Visits, last 14 days</h3><div class="bars">${vis.map(([d,n])=>`<div class="bc"><i style="height:${Math.round(n/mx*100)}%"></i><span>${+d.slice(8)}</span></div>`).join('')}</div>
  <h3>New users</h3><table class="tbl"><tr><th>Name</th><th>Phone</th><th>Role</th><th>Class</th><th>Joined</th></tr>${S.users.filter(u=>u.role!=='admin').slice().reverse().slice(0,8).map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.phone)}</td><td>${u.role}</td><td>${u.form?'Form '+u.form:'—'}</td><td>${u.joined}</td></tr>`).join('')}</table>`}
 if(tab==='users'){body=`<table class="tbl"><tr><th>Name</th><th>Phone</th><th>Role</th><th>Class</th><th>Access</th><th>Actions</th></tr>${S.users.filter(u=>u.role!=='admin').map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.phone)}</td><td>${u.role}${u.child?'<br><small>child: '+esc(u.child)+'</small>':''}</td><td>${u.form?'Form '+u.form:'—'}</td>
  <td>${u.role!=='student'?'—':u.fullFree?'<span class="tag free">Full free access</span>':hasPremium(u)?`<span class="tag">Premium until ${u.premiumUntil}</span>`:'<span class="tag lock">Free only</span>'}</td>
  <td>${u.role==='student'?`<button class="sm" onclick="grant('${u.phone}',30)">+30 days</button><button class="sm" onclick="toggleFree('${u.phone}')">${u.fullFree?'Remove free access':'Give free access'}</button>${u.premiumUntil?`<button class="sm red" onclick="revoke('${u.phone}')">Remove premium</button>`:''}`:''}</td></tr>`).join('')}</table>`}
 if(tab==='payments'){body=`<p class="small">Check the Zaad SMS on your phone, then approve. Premium lasts 30 days from the day you approve.</p><table class="tbl"><tr><th>Date</th><th>Student</th><th>Phone</th><th>Paid from</th><th>Zaad transaction</th><th>Status</th><th></th></tr>${S.payments.slice().reverse().map((p,i)=>{const k=S.payments.length-1-i;return `<tr><td>${p.date}</td><td>${esc(p.name)}</td><td>${esc(p.phone)}</td><td>${esc(p.sender)}</td><td><b>${esc(p.txn)}</b></td><td>${p.status}</td><td>${p.status==='pending'?`<button class="sm" onclick="payOK(${k})">Approve</button><button class="sm red" onclick="payNo(${k})">Reject</button>`:''}</td></tr>`}).join('')}</table>`}
 if(tab==='content'){const s=SUBJECTS.find(x=>x.id===(V.sid||'maths'));
  if(V.edit){const T=TOPICS[V.edit];const i=V.si||0;const sl=slideOf(V.edit,i);
   body=`<button class="sm" onclick="go('admin',{tab:'content',sid:'${s.id}'})">← Back to topics</button><h3>${esc(T.title)}: edit slides</h3><div class="slist">${T.slides.map((x,k)=>`<button class="${k===i?'on':''}" onclick="go('admin',{tab:'content',sid:'${s.id}',edit:'${V.edit}',si:${k}})">${k+1}. ${esc(slideOf(V.edit,k).t)}</button>`).join('')}</div>
   <label>Slide title<input id="et" value="${esc(sl.t)}"></label><label>Notes (one point per line)<textarea id="en" rows="9">${esc(sl.notes.join('\n'))}</textarea></label>
   <label>Somali explanation, shown in brackets on the slide (optional)<textarea id="es" rows="3" placeholder="Qor sharaxaad Af-Soomaali ah...">${esc(sl.so)}</textarea></label>
   <button class="btn" onclick="saveSlide('${V.edit}',${i})">Save this slide</button> <button class="ghost" onclick="resetSlide('${V.edit}',${i})">Undo my changes</button>`}
  else body=`<div class="chips">${SUBJECTS.map(x=>`<button class="chip ${x.id===s.id?'on':''}" onclick="go('admin',{tab:'content',sid:'${x.id}'})">${x.name}</button>`).join('')}</div><p class="small">Tick a topic to make it Premium. Students with full free access can open everything.</p>
  ${[1,2,3,4].map(f=>`<h3>Form ${f}</h3><table class="tbl">${s.topics.filter(t=>t.form===f).map(t=>`<tr><td>${esc(t.title)}</td><td>${t.ready?'<span class="tag free">Ready</span>':'<span class="tag">Coming soon</span>'}</td><td><label class="sw"><input type="checkbox" ${isPrem(t)?'checked':''} onchange="setPrem('${t.id}',this.checked)"> Premium</label></td><td>${t.ready?`<button class="sm" onclick="go('admin',{tab:'content',sid:'${s.id}',edit:'${t.id}',si:0})">Edit slides</button>`:''}</td></tr>`).join('')}</table>`).join('')}`}
 if(tab==='settings'){body=`<label>Chances before the exam paper changes<input id="sc" type="number" min="1" max="10" value="${S.settings.chances}"></label><label>National exam date (for the countdown)<input id="sd" type="date" value="${S.settings.examDate}"></label><label>Your Zaad number<input id="sz" value="${esc(S.settings.zaad)}"></label><label>Premium price for 1 month ($)<input id="sp2" type="number" value="${S.settings.price}"></label><button class="btn" onclick="saveSettings()">Save settings</button>
  <p class="small">Reset the demo data: <button class="sm red" onclick="if(Date.now()-(window._rs||0)<4000){S=seed();save();render();toast('Demo data reset')}else{window._rs=Date.now();toast('Tap Reset again to confirm')}">Reset</button></p>`}
 return `<div class="admin"><header class="ahead">${icon('img/crown.webp',36)}<div><b>Teacher control panel</b><span>Manage students, payments and content</span></div><button class="pill" onclick="logout()">Log out</button></header>
 <div class="atabs">${tabs.map(([k,l])=>`<button class="${k===tab?'on':''}" onclick="go('admin',{tab:'${k}'})">${l}${k==='payments'&&S.payments.some(p=>p.status==='pending')?' •':''}</button>`).join('')}</div><div class="abody">${body}</div></div>`}
function grant(p,n){const u=user(p);const base=u.premiumUntil&&u.premiumUntil>=today()?u.premiumUntil:today();u.premiumUntil=dayAdd(base,n);save();toast('Premium given until '+u.premiumUntil);render()}
function revoke(p){user(p).premiumUntil=null;save();render()}
function toggleFree(p){const u=user(p);u.fullFree=!u.fullFree;save();render()}
function payOK(k){const p=S.payments[k];p.status='approved';grant(p.phone,30)}
function payNo(k){S.payments[k].status='rejected';save();render()}
function setPrem(id,v){S.premium[id]=v;save();toast(v?'Topic is now Premium':'Topic is now Free')}
function saveSlide(tid,i){S.edits[tid+':'+i]={t:$('#et').value,notes:$('#en').value.split('\n').filter(x=>x.trim()),so:$('#es').value};save();toast('Slide saved')}
function resetSlide(tid,i){delete S.edits[tid+':'+i];save();render()}
function saveSettings(){S.settings={chances:Math.max(1,+$('#sc').value||3),examDate:$('#sd').value||S.settings.examDate,zaad:$('#sz').value,price:+$('#sp2').value||30};save();toast('Settings saved')}

/* ---------- Render ---------- */
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(el._h);el._h=setTimeout(()=>el.classList.remove('on'),2200)}
function render(){
 const v=V.view, map={welcome:vWelcome,login:vLogin,register:vRegister,home:vHome,subject:vSubject,topic:vTopic,slides:vSlides,tests:vTests,test:vTest,result:vResult,progress:vProgress,premium:vPremium,parent:vParent,admin:vAdmin};
 if(!me&&!['welcome','login','register'].includes(v))V={view:'welcome'};
 $('#app').className=me&&me.role==='admin'?'wide':'';
 $('#app').innerHTML=(map[V.view]||vWelcome)();
}
render();
