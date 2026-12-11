/* ============ Version 2: real-looking slides, Somali toggle, full prediction paper ============ */
const SO_SHOW='Hubi turjumaadda', SO_HIDE='Qari turjumaadda';

/* ---------- Slides ---------- */
function vSlides(){
 const T=TOPICS[V.tid], n=T.slides.length, sl=slideOf(V.tid,V.i), st=V.step||0;
 const ex=sl.ex;
 const diag=sl.diag?`<div class="dpanel">${DIAG[sl.diag](Math.min(st,sl.dsteps||0))}${!ex?`<button class="btn sm2" onclick="V.step=${st<sl.dsteps?st+1:0};render()">${st<sl.dsteps?'Next step':'Start again'}</button>`:''}</div>`:'';
 const exHtml=ex?`<div class="ex"><div class="exh">WORKED EXAMPLE</div><div class="exq">${ex.q}</div><ol>${ex.steps.map((s,k)=>k<st?`<li>${s}</li>`:'').join('')}</ol>
  ${st<ex.steps.length?`<button class="btn" onclick="V.step=${st+1};render()">${st===0?'Show the first step':'Next step'} (${st}/${ex.steps.length})</button>`:`<button class="ghost" onclick="V.step=0;render()">Start the steps again</button>`}</div>`:'';
 const qs=(sl.exam||[]).map(id=>qcard(id,V.i,V.tid)).join('');
 const soOpen=!!V.so;
 return `<div class="sviewer">
 <div class="topbar dark"><button class="iconbtn" onclick="go('topic',{tid:'${V.tid}'})" aria-label="Back">${si('back')}</button><div class="tt"><div class="sub">Maths · Form ${T.form} · Topic ${T.num}</div><div class="ttl">${T.title}</div></div><div class="cnt">${V.i+1} / ${n}</div></div>
 <article class="slide2">
  <div class="sphoto" style="background-image:url('img/${sl.img}.webp')"><div class="sshade"></div><div class="shead"><div class="snum2">${V.i+1}.</div><h2 class="stitle2">${esc(sl.t)}</h2></div></div>
  <div class="scap">${sl.cap||''}</div>
  <div class="sbody">
   <div class="simple"><b>In simple words:</b> ${sl.simple||''}</div>
   ${diag}
   <ul class="notes2">${sl.notes.map(x=>`<li>${x}</li>`).join('')}</ul>
   <button class="sobtn" onclick="V.so=!V.so;render()">${soOpen?SO_HIDE:SO_SHOW}</button>
   ${soOpen?`<div class="sobox2"><div class="sol">Af-Soomaali</div>${esc(sl.so2||sl.so||'')}</div>`:''}
   ${sl.teacher?`<div class="sobox2 t"><div class="sol">Macallinka (teacher's note)</div>${esc(sl.teacher)}</div>`:''}
  </div>
 </article>
 ${exHtml?`<div class="pad">${exHtml}</div>`:''}
 ${qs?`<div class="pad"><div class="qsec">Questions from the national exam on this slide</div>${qs}</div>`:''}
 <div class="pad"><div class="row2">${V.i>0?`<button class="btn light" onclick="go('slides',{tid:'${V.tid}',i:${V.i-1},step:0,so:V.so})">Back</button>`:''}${V.i<n-1?`<button class="btn" onclick="S.edits['last:'+me.phone]=${V.i+1};save();go('slides',{tid:'${V.tid}',i:${V.i+1},step:0,so:V.so})">Next slide</button>`:`<button class="btn gold" onclick="startTest('topic','${V.tid}')">End-of-topic test</button>`}</div>
 <div class="dots">${T.slides.map((_,k)=>`<button class="${k===V.i?'on':''}" onclick="go('slides',{tid:'${V.tid}',i:${k},step:0})" aria-label="Slide ${k+1}"></button>`).join('')}</div></div></div>${navbar()}`}
// slideOf: keep the original Somali (so) unless the teacher edited it; teacher note shown separately
const _slideOf=slideOf;
slideOf=function(tid,i){const sl=TOPICS[tid].slides[i];const e=S.edits[tid+':'+i]||{};return Object.assign({},sl,{t:e.t??sl.t,notes:e.notes??sl.notes,so2:e.so2??sl.so,teacher:e.so||''})};
// swipe left/right on slides
(function(){let x0=null;document.addEventListener('touchstart',e=>{if(V.view==='slides')x0=e.touches[0].clientX},{passive:true});document.addEventListener('touchend',e=>{if(V.view!=='slides'||x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;const n=TOPICS[V.tid].slides.length;if(Math.abs(dx)<70)return;if(dx<0&&V.i<n-1)go('slides',{tid:V.tid,i:V.i+1,step:0,so:V.so});if(dx>0&&V.i>0)go('slides',{tid:V.tid,i:V.i-1,step:0,so:V.so})},{passive:true})})();

/* ---------- Topic page ---------- */
function vTopic(){
 const T=TOPICS[V.tid]; const exams=TOPIC_TEST[V.tid]||[];
 const kw=T.keywords.map(k=>`<div class="kw"><div class="kwh"><b>${k.w}</b>${k.count?`<span class="freq">${k.count}× in ${k.papers} papers</span>`:''}</div><div class="kwe">${k.en}</div>
  ${V.showSo?`<div class="so"><div><b>Af-Soomaali:</b> ${k.so}</div><div class="sx">${k.ex}</div></div>`:''}</div>`).join('');
 return `${topBar(T.title,'Maths · Form '+T.form+' · Topic '+T.num)}<div class="pad">
 <div class="card intro">${icon('img/maths.webp',56)}<div>${T.intro}</div></div>
 <h2>Key words for this topic</h2><div class="small">How often each word appears in the 23 Maths national exam papers (2007–2024).</div>
 <div class="kws">${kw}</div><button class="btn light" onclick="V.showSo=!V.showSo;render()">${V.showSo?SO_HIDE:SO_SHOW}</button>
 <button class="btn big" style="margin-top:16px" onclick="openSlides('${V.tid}',0)">${si('book')} Start the slides (${T.slides.length})</button>
 <h2>National exam questions from this topic</h2><div class="card">${exams.map(e=>`<button class="erow" onclick="openSlides('${V.tid}',${Q[e].slide})"><span>${Q[e].ref}</span><span class="small">Slide ${Q[e].slide+1} ${si('arrow',16)}</span></button>`).join('')}</div>
 <button class="cont" onclick="startTest('topic','${V.tid}')">${icon('img/exam.webp',52)}<div><div class="cl">END-OF-TOPIC TEST</div><div class="ct">${exams.length} real national exam questions</div></div>${si('arrow')}</button>
 </div>${navbar()}`}

/* ---------- Home: most tested topics ---------- */
const _vHome=vHome;
vHome=function(){let h=_vHome();
 const card=`<h2>Most tested Maths topics</h2><div class="card">${TOPFREQ.slice(0,8).map(([t,n],i)=>`<div class="mt"><span><b>${i+1}.</b> ${t}</span><b>${n}/23 papers</b></div>`).join('')}<div class="small">How many of the 23 Maths papers (2007–2024) tested each topic.</div></div>`;
 return h.replace(/<h2>Most tested topics<\/h2><div class="card">[\s\S]*?More subjects are added as they are finished\.<\/div><\/div>/,card)};

/* ---------- Exams page ---------- */
function vTests(){
 const topicTests=Object.keys(TOPIC_TEST).map(tid=>`<button class="cont" onclick="startTest('topic','${tid}')">${icon('img/maths.webp',52)}<div><div class="cl">END-OF-TOPIC TEST · REAL EXAM QUESTIONS</div><div class="ct">${TOPICS[tid].title}</div><div class="small">${TOPIC_TEST[tid].length} questions</div></div>${si('arrow')}</button>`).join('');
 return `${topBar('Exams','Practise like the real exam')}<div class="pad"><div class="card warnc">${icon('img/clock.webp',40)}<div><b>Exam rules:</b> stay inside the app. If you leave it ${S.settings.chances} times, the paper changes.</div></div>
 <h2>Full prediction paper</h2><button class="cont" onclick="startTest('paper','mp1')">${icon('img/exam.webp',52)}<div><div class="cl">PREDICTION PAPER · ALL TOPICS</div><div class="ct">Mathematics Paper One</div><div class="small">2 hours · 38 questions · 100 marks · same layout as the real paper</div></div>${si('arrow')}</button>
 <h2>End-of-topic tests</h2>${topicTests}<div class="small">Each topic test uses only real national exam questions from that topic.</div>
 <h2>Most tested Maths topics</h2><div class="card">${TOPFREQ.map(([t,n],i)=>`<div class="mt"><span><b>${i+1}.</b> ${t}</span><b>${n}/23</b></div>`).join('')}</div></div>${navbar()}`}

/* ---------- Test engine ---------- */
function startTest(kind,id){stopTest();
 let qs,title,minutes,sub;
 if(kind==='topic'){title='End-of-topic test: '+TOPICS[id].title;sub='Real national exam questions';minutes=30;qs=TOPIC_TEST[id].map((k,i)=>Object.assign({},Q[k],{n:i+1,topic:id,from:Q[k].ref}))}
 else{title=PAPER.title;sub=PAPER.sub;minutes=PAPER.minutes;let n=0;qs=[];PAPER.parts.forEach((p,pi)=>p.qs.forEach(q=>{n++;qs.push(Object.assign({},q,{n:q.n||String(n),part:pi,m:q.m||p.marks}))}))}
 test={kind,id,title,sub,qs,ans:{},version:0,leaves:0,end:Date.now()+minutes*60e3,started:Date.now()};
 timerH=setInterval(()=>{const el=$('#timer');if(!test){clearInterval(timerH);return}if(el)el.textContent=fmtT();if(Date.now()>=test.end)finishTest()},1000);
 go('test')}
function changePaper(){test.ans={};test.version++;
 // a different paper: new question order inside each part and new answer order
 const byPart={};test.qs.forEach(q=>{(byPart[q.part||0]=byPart[q.part||0]||[]).push(q)});
 test.qs=Object.keys(byPart).sort().flatMap(p=>shuffle(byPart[p])).map(q=>{const idx=shuffle([0,1,2,3]);return Object.assign({},q,{o:idx.map(k=>q.o[k]),a:idx.indexOf(q.a)})});
}
function vTest(){
 if(!test)return vTests();
 let lastPart=-1;
 const body=test.qs.map((q,qi)=>{let head='';
  if(test.kind==='paper'&&q.part!==lastPart){lastPart=q.part;head=`<div class="ppart">${PAPER.parts[q.part].name}</div>`}
  const opts=q.o.map((o,i)=>`<button class="popt ${test.ans[qi]===i?'sel':''}" onclick="test.ans[${qi}]=${i};render()"><span class="pl">${'ABCD'[i]}</span><span>${o}</span></button>`).join('');
  return `${head}<div class="pq"><div class="pn">${q.n}</div><div class="pc">${test.kind==='topic'?`<div class="pref">${q.from}</div>`:''}<div class="pqt">${q.q}${q.m&&test.kind==='paper'&&q.part===1?` <span class="pm">(${q.m} marks)</span>`:''}</div>${q.d?`<div class="pdiag">${PD[q.d]}</div>`:''}<div class="popts ${q.o.some(o=>o.length>40)?'long':''}">${opts}</div></div></div>`}).join('');
 const done=Object.keys(test.ans).length;
 return `<div class="examwrap"><div class="examtop"><button class="iconbtn" onclick="if(confirmLeave()){test=null;go('tests')}" aria-label="Leave">${si('back')}</button><div class="tt"><div class="sub" style="color:#cfe3d6">${test.sub}</div><div class="ttl" style="color:#fff">${test.title}</div></div><div class="timer" id="timer">${fmtT()}</div></div>
 ${test.msg?`<div class="alert ${test.msg.k}" style="margin:10px 12px">${test.msg.t}</div>`:''}
 <div class="paper"><div class="phead"><div>REPUBLIC OF SOMALILAND</div><div class="pboard">Somaliland National Examination · Form Four</div><div class="ptitle">${test.kind==='paper'?PAPER.title.toUpperCase():'MATHEMATICS · TOPIC TEST'}</div><div class="psub">${test.kind==='paper'?'PREDICTION PAPER · Time 2 hours · 100 marks':'Real national exam questions · '+test.qs.length+' questions'}</div></div>
 <div class="pinst"><b>INSTRUCTIONS TO CANDIDATES</b><br>${test.kind==='paper'?PAPER.intro:'Choose one answer for each question. Part Two questions show the working in each choice: choose the one with the correct working.'}<br>Stay inside the app. Leaving it ${S.settings.chances} times gives you a different paper.</div>
 ${body}<button class="btn big" onclick="finishTest()">Finish and get my marks (${done}/${test.qs.length} answered)</button></div></div>`}
function finishTest(){if(!test)return;clearInterval(timerH);timerH=null;
 const items=test.qs.map((q,qi)=>({q,qi,got:test.ans[qi]}));
 const w=it=>test.kind==='paper'?(it.q.m||2):1;
 const total=items.reduce((s,it)=>s+w(it),0), score=items.reduce((s,it)=>s+(it.got===it.q.a?w(it):0),0);
 if(me&&me.role==='student'){S.attempts.push({u:me.phone,d:today(),test:test.title,score,total});log('Took '+test.title);save()}
 const r={title:test.title,score,total,items};test=null;go('result',{r})}
function vResult(){const r=V.r,pct=Math.round(r.score/r.total*100);
 const items=r.items.map(({q,got})=>{const ok=got===q.a;const tid=q.topic&&TOPICS[q.topic]?q.topic:null;
  const go2=tid&&q.slide!=null?`<button class="goslide" onclick="openSlides('${tid}',${q.slide})">Go to Maths · Form ${TOPICS[tid].form} · Topic ${TOPICS[tid].num} · Slide ${q.slide+1}: ${esc(TOPICS[tid].slides[q.slide].t)} ${si('arrow',18)}</button>`:`<div class="small">Topic: <b>${esc(q.topic||'')}</b>. The slides for this topic are being added.</div>`;
  return `<div class="qcard ${ok?'okc':'noc'}"><div class="qh"><b>Q${q.n}</b><span class="${ok?'okt':'not'}">${ok?'Correct':'Wrong'}</span></div><div class="qq">${q.q}</div>${q.d?`<div class="pdiag">${PD[q.d]}</div>`:''}
  ${ok?`<div class="small">Your answer: ${'ABCD'[got]}. ${q.o[got]}</div>`:`<div class="fb no"><div>You chose: <b>${got==null?'no answer':'ABCD'[got]+'. '+q.o[got]}</b></div><div>Right answer: <b>${'ABCD'[q.a]}. ${q.o[q.a]}</b></div><div class="why">${q.why||''}</div>${go2}</div>`}</div>`}).join('');
 return `${topBar('Your marks','Results','tests')}<div class="pad"><div class="score">${icon('img/trophy.webp',70)}<div><div class="big">${r.score} / ${r.total}</div><div>${pct}% · ${pct>=80?'Excellent!':pct>=50?'Good. Keep going!':'Read the slides again and try once more.'}</div></div></div>
 <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('I scored '+r.score+'/'+r.total+' in “'+r.title+'” on Guuleyso!')}">${si('chat',20)} Share on WhatsApp</a>
 <h2>Corrections</h2>${items}</div>${navbar()}`}

/* ---------- Admin slide editor: Somali text edits the hidden translation ---------- */
const _vAdmin=vAdmin;
vAdmin=function(){let h=_vAdmin();
 if(V.tab==='content'&&V.edit){const sl=slideOf(V.edit,V.si||0);
  h=h.replace(/<label>Somali explanation, shown in brackets on the slide \(optional\)<textarea id="es"[^>]*>[\s\S]*?<\/textarea><\/label>/,
   `<label>Somali translation (hidden behind the "${SO_SHOW}" button)<textarea id="es2" rows="5">${esc(sl.so2)}</textarea></label><label>Extra teacher note in Somali (optional, always shown)<textarea id="es" rows="3">${esc(sl.teacher)}</textarea></label>`)}
 return h};
saveSlide=function(tid,i){S.edits[tid+':'+i]={t:$('#et').value,notes:$('#en').value.split('\n').filter(x=>x.trim()),so:$('#es').value,so2:$('#es2').value};save();toast('Slide saved')};

