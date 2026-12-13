/* ================= Engine for all subjects (English, Physics, Biology, Chemistry, History, Geography) ================= */
const SUBJ_CODE={eng:'english',phy:'physics',bio:'biology',che:'chemistry',his:'history',geo:'geography'};
const SEC_NAME={q:'Q',r:'Reading Q',b:'Reading Section B Q',g:'Grammar Q',v:'Vocabulary Q',t:'Part Three Q',h:'Phrasal verbs Q',e:'English Q',s:'Section B Q',c:'Section C Q',d:'Section D Q',a:'Section A Q',w:'Part Two Q',k:'Reading Two Q',z:'Cloze passage, blank ',m:'Q'};
const PASS={};            // reading passages: PASS[key]={t:title,x:html}
const KWS={};             // keyword counts per subject: KWS[sid][word]=[count,papers]
const SPAPERS={};         // prediction papers per subject: SPAPERS[sid]=[paper,...]
function SETTOPICS(sid,list){const s=SUBJECTS.find(x=>x.id===sid);s.topics=list.map((t,i)=>({id:sid+'_'+i,form:t[0],title:t[1],ready:false,premiumDefault:i%3===2}))}
function TPX(sid,i,d){
 const subj=SUBJECTS.find(s=>s.id===sid),id=sid+'_'+i,meta=subj.topics.find(t=>t.id===id);meta.ready=true;
 const num=subj.topics.filter(t=>t.form===meta.form).indexOf(meta)+1;
 const slides=d.s.map(s=>({t:s.t,board:s.b,ph:s.ph,chart:s.c,simple:s.sim,notes:s.n||[],so:s.so,ex:s.ex?{q:s.ex[0],steps:s.ex.slice(1)}:null,img:s.img,pv:s.pv,qslide:s.qslide,exam:[]}));
 if((d.kw||[]).length)slides.push({t:'Key exam words for this topic',kwslide:true,notes:[],exam:[]});
 TOPICS[id]={subject:sid,form:meta.form,num,title:meta.title,intro:d.intro,tmp:d.tmp,soon:d.soon,keywords:(d.kw||[]).map(([w,en,so,ex])=>({w,en,so,ex})),slides};
}
/* QX: a national exam question (or x… exam-style) placed on topic slide "i.s" of its subject.
   ids: eng2024p1g5 → "2024 · Paper 1 · Grammar Q5"; bio2018q12 → "2018 · Q12"; trailing m = missing part completed */
function QX(id,ts,q,o,a,why,x){
 x=x||{};const m=/^(eng|phy|bio|che|his|geo)(\d{4})(?:p(\d))?([a-z])(\d+)([a-z]?)$/.exec(id);
 const sid=m?SUBJ_CODE[m[1]]:SUBJ_CODE[id.slice(1,4)];
 const ref=m?`${m[2]}${m[3]?' · Paper '+m[3]:''} · ${SEC_NAME[m[4]]||'Q'}${m[5]}${m[6]==='m'?' (missing part completed)':m[6]?' ('+m[6]+')':''}`:'Exam-style question';
 const [tn,sn]=ts.split('.').map(Number),tid=sid+'_'+tn;
 Q[id]={ref,real:!!m,q,o,a,why,p:x.p,topic:tid,slide:sn};
 if(x.d){if(typeof x.d==='object'){PD['d_'+id]=chalkGraph(x.d,true);Q[id].d='d_'+id}else{PD['d_'+id]=x.d;Q[id].d='d_'+id}}
 const T=TOPICS[tid];if(!T||!T.slides[sn]){console.warn('QX bad',id,ts);return}
 T.slides[sn].exam.push(id);if(Q[id].real)(TOPIC_TEST[tid]=TOPIC_TEST[tid]||[]).push(id);
}
function passHTML(k){const P=PASS[k];return P?`<details class="pass"><summary>Read the passage: <b>${P.t}</b></summary><div class="ptext">${P.x}</div></details>`:''}

/* ---------- photo panels and charts on slides ---------- */
function photoHTML(ph){return ph.map(p=>{const nm=p.src.indexOf('/')<0?p.src:'';const src=nm?'img/x/'+nm+'.webp':p.src;const cr=(typeof IMGCRED!=='undefined'&&IMGCRED[nm||src.replace(/^.*\//,'').replace('.webp','')]);return `<figure class="photo"><div class="phwrap"><img src="${src}" alt="${esc(p.cap||'')}" loading="lazy">${(p.L||[]).map(l=>`<span class="phl" style="left:${l[0]}%;top:${l[1]}%">${l[2]}</span>`).join('')}</div>${p.cap?`<figcaption>${p.cap}</figcaption>`:''}${p.info?`<div class="phinfo">${p.info.map(r=>`<div><b>${r[0]}</b> ${r[1]}</div>`).join('')}</div>`:''}${cr?`<div class="phcr">Image: ${cr}</div>`:''}</figure>`}).join('')}
function chartHTML(c){return (Array.isArray(c)?c:[c]).map(t=>`<div class="tchart">${t.h?`<div class="tch">${t.h}</div>`:''}<table>${t.r.map((r,i)=>`<tr>${r.map(x=>i===0&&!t.noh?`<th>${x}</th>`:`<td>${x}</td>`).join('')}</tr>`).join('')}</table>${t.f?`<div class="tcf">${t.f}</div>`:''}</div>`).join('')}
const _vSlides=vSlides;
vSlides=function(){const T=TOPICS[V.tid];if(T&&T.slides[V.i]&&T.slides[V.i].img)return imgSlideHTML(T);let h=_vSlides();if(!T||T.subject==='maths')return h;
 const sl=slideOf(V.tid,V.i);if(T.tmp&&V.i===0)h=h.replace('<article class="slide2 v3">','<div class="tmpnote" style="margin:8px 12px 0">New slides for this topic are coming soon. These are short notes for now.</div><article class="slide2 v3">');setTimeout(preloadNear,80);const extra=(sl.ph?`<div class="phgrid">${photoHTML(sl.ph)}</div>`:'')+(sl.chart?chartHTML(sl.chart):'');
 h=h.replace('<div class="sbody">',`<div class="sbody">${extra}`);
 h=h.replace('appears in the Maths papers from 2007 to 2024',`appears in the ${(SUBJECTS.find(s=>s.id===T.subject)||{}).name} national exam papers from 2007 to 2024`);
 return h};
const _kwSlide=kwSlide;
kwSlide=function(T){if(T.subject==='maths')return _kwSlide(T);const kc=KWS[T.subject]||{};
 const cnt=k=>kc[k.w.toLowerCase()]||[0,0];const list=T.keywords.slice().sort((a,b)=>cnt(b)[0]-cnt(a)[0]);
 return `<div class="kwgrid">${list.map(k=>{const c=cnt(k);return `<div class="kw"><div class="kwh"><b>${k.w}</b>${c[0]?`<span class="freq">${c[0]}× in ${c[1]} papers</span>`:`<span class="freq" style="opacity:.7">syllabus word</span>`}</div><div class="kwe">${k.en}</div>${V.so?`<div class="so"><div><b>Af-Soomaali:</b> ${k.so}</div>${k.ex?`<div class="sx">${k.ex}</div>`:''}</div>`:''}</div>`}).join('')}</div>`};
/* passages inside question cards */
const _qcard=qcard;
qcard=function(id,cur,tid){const h=_qcard(id,cur,tid);const q=Q[id];return q&&q.p?h.replace('<div class="qq">',passHTML(q.p)+'<div class="qq">'):h};

/* ---------- Topic page, Exams page and paper header for every subject ---------- */
const subjOf=tid=>SUBJECTS.find(s=>s.id===(TOPICS[tid]||{}).subject)||SUBJECTS[0];
const _vTopic=vTopic;
vTopic=function(){const s=subjOf(V.tid);let h=_vTopic();return h.replace(`'Maths · Form`,`'${s.name} · Form`).replace(/Maths · Form/,s.name+' · Form').replace("img/maths.webp",s.icon)};
vTests=function(){
 const subs=SUBJECTS.filter(s=>s.topics.some(t=>TOPIC_TEST[t.id]));const sid=V.sid2&&subs.find(s=>s.id===V.sid2)?V.sid2:(subs[0]||{}).id;const s=SUBJECTS.find(x=>x.id===sid);
 const chips=`<div class="chips">${subs.map(x=>`<button class="chip ${x.id===sid?'on':''}" onclick="go('tests',{sid2:'${x.id}'})">${x.name}</button>`).join('')}</div>`;
 const papers=sid==='maths'?Object.values(PAPERS).map(P=>['maths',P]):(SPAPERS[sid]||[]).map(P=>[sid,P]);
 const pp=papers.map(([x,P])=>`<button class="cont" onclick="startTest('paper','${P.id}')">${icon('img/exam.webp',52)}<div><div class="cl">PREDICTION PAPER</div><div class="ct">${P.title}</div><div class="small">${P.minutes/60} hours · ${P.parts.reduce((a,p)=>a+p.qs.length,0)} questions · same layout as the real paper</div></div>${si('arrow')}</button>`).join('');
 const tt=s.topics.filter(t=>TOPIC_TEST[t.id]&&TOPICS[t.id]).map(t=>`<button class="cont" onclick="startTest('topic','${t.id}')">${icon(s.icon,52)}<div><div class="cl">FORM ${t.form} · END-OF-TOPIC TEST</div><div class="ct">${t.title}</div><div class="small">${TOPIC_TEST[t.id].length} real exam questions</div></div>${si('arrow')}</button>`).join('');
 return `${topBar('Exams','Practise like the real exam')}<div class="pad"><div class="card warnc">${icon('img/clock.webp',40)}<div><b>Exam rules:</b> stay inside the app. If you leave it ${S.settings.chances} times, the paper changes.</div></div>${chips}
 <h2>Full prediction papers</h2>${pp||'<div class="card">Coming soon.</div>'}<h2>End-of-topic tests</h2>${tt}</div>${navbar()}`};
usePaper=function(id){let p=PAPERS[id];if(!p)for(const k in SPAPERS){const f=SPAPERS[k].find(x=>x.id===id);if(f)p=f}p=p||PAPERS.mp1;Object.keys(PAPER).forEach(k=>delete PAPER[k]);Object.assign(PAPER,p)};
const _vTest=vTest;
vTest=function(){let h=_vTest();if(!test)return h;
 const sname=test.kind==='paper'?(PAPER.subject?SUBJECTS.find(s=>s.id===PAPER.subject).name:'Mathematics'):subjOf(test.id).name;
 h=h.replace('MATHEMATICS · TOPIC TEST',sname.toUpperCase()+' · TOPIC TEST');
 // passages before questions
 const seen={};test.qs.forEach(q=>{if(q.p&&PASS[q.p]&&!seen[q.p]){seen[q.p]=1;const k=`<div class="pqt">${q.q}`;h=h.replace(k,passHTML(q.p)+k)}});
 return h};
/* a different paper works for any number of choices */
changePaper=function(){test.ans={};test.version++;const byPart={};test.qs.forEach(q=>{(byPart[q.part||0]=byPart[q.part||0]||[]).push(q)});
 test.qs=Object.keys(byPart).sort().flatMap(p=>shuffle(byPart[p])).map(q=>{const idx=shuffle(q.o.map((_,i)=>i));return Object.assign({},q,{o:idx.map(k=>q.o[k]),a:idx.indexOf(q.a)})})};

function ADDSLIDE(tid,sl){const T=TOPICS[tid];const kw=T.slides.pop();T.slides.push({t:sl.t,board:sl.b,ph:sl.ph,chart:sl.c,simple:sl.sim,notes:sl.n||[],so:sl.so,ex:sl.ex?{q:sl.ex[0],steps:sl.ex.slice(1)}:null,exam:[]});T.slides.push(kw);return T.slides.length-2}
function MOVEQ(tid,from,to,test){const T=TOPICS[tid];const keep=[],mv=[];T.slides[from].exam.forEach(id=>(test(Q[id],id)?mv:keep).push(id));T.slides[from].exam=keep;mv.forEach(id=>{Q[id].slide=to;T.slides[to].exam.push(id)})}
/* ink drawing helpers for exam diagrams (dark on paper) */
function DSVG(w,h,inner){return `<svg viewBox="0 0 ${w} ${h}" style="max-width:${Math.min(w*1.4,420)}px;width:100%" font-family="Arial,sans-serif" font-size="12" fill="#111" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`}
const ARW=(x1,y1,x2,y2,c,lbl,lx,ly)=>{const a=Math.atan2(y2-y1,x2-x1),h=7;c=c||'#111';return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2"/><path d="M${x2},${y2}L${x2-h*Math.cos(a-0.4)},${y2-h*Math.sin(a-0.4)}L${x2-h*Math.cos(a+0.4)},${y2-h*Math.sin(a+0.4)}Z" fill="${c}"/>`+(lbl?`<text x="${lx}" y="${ly}" fill="${c}">${lbl}</text>`:'')};
const WAVE=(x,y,len,amp,n,c)=>{let d=`M${x},${y}`;const step=len/(n*20);for(let i=1;i<=n*20;i++){d+=`L${(x+i*step).toFixed(1)},${(y-amp*Math.sin(i/20*2*Math.PI)).toFixed(1)}`}return `<path d="${d}" fill="none" stroke="${c||'#111'}" stroke-width="2"/>`};

/* ---------- Image slides (the teacher's Canva slides): fast phone version, full-HD full screen ---------- */
(function(){const st=document.createElement('style');st.textContent=`
.islide{position:relative;margin:8px 12px 0;border-radius:14px;overflow:hidden;aspect-ratio:16/9;background:#123D27 center/cover no-repeat;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:zoom-in;touch-action:pan-y}
.islide img{display:block;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .25s}
.islide img.ok{opacity:1}
.islide .ifull{position:absolute;right:8px;bottom:8px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:20px;line-height:38px;padding:0}
.ihead{display:flex;gap:8px;align-items:baseline;margin:12px 16px 0;color:#fff}.ihead .n{color:#A7E3BE;font-weight:800}.ihead h2{margin:0;font-size:18px;color:#fff;line-height:1.3}
.ihint{margin:8px 16px 0;color:#A7E3BE;font-size:13px}
.tmpnote{background:#FFF4D6;color:#6B4E00;border-radius:12px;padding:10px 12px;margin-bottom:10px;font-size:14px}
#bfs{position:fixed;inset:0;background:#000;z-index:9999;display:flex;align-items:center;justify-content:center;overflow:hidden}
#bfs .fimg{position:relative;width:min(100vw,177.78vh);height:min(56.25vw,100vh);background:#111 center/contain no-repeat;flex:none}
#bfs .fimg img{width:100%;height:100%;object-fit:contain;display:block}
@media (orientation:portrait){#bfs .fimg{width:min(100vh,177.78vw);height:min(56.25vh,100vw);transform:rotate(90deg)}}
#bfs button{position:absolute;border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:50%;width:46px;height:46px;font-size:22px;z-index:2}
#bfs .x{top:12px;right:12px}#bfs .pv{left:10px;top:50%;margin-top:-23px}#bfs .nx{right:10px;top:50%;margin-top:-23px}
#bfs .c{position:absolute;bottom:12px;left:0;right:0;text-align:center;color:#ccc;font-size:13px;z-index:2}
@media (orientation:portrait){#bfs .pv{left:50%;top:auto;bottom:16px;margin:0 0 0 -60px}#bfs .nx{left:50%;right:auto;top:auto;bottom:16px;margin:0 0 0 14px}#bfs .c{bottom:70px}}
`;document.head.appendChild(st)})();
const isrc=(sl,big)=>'img/'+sl.img+(big?'':'s')+'.webp';
function imgSlideHTML(T){
 const n=T.slides.length,sl=T.slides[V.i],subjName=(SUBJECTS.find(s=>s.id===T.subject)||{}).name||'';
 const qs=(sl.exam||[]).filter(id=>Q[id]).map(id=>qcard(id,V.i,V.tid)).join('');
 setTimeout(preloadNear,60);
 return `<div class="sviewer">
 <div class="topbar dark"><button class="iconbtn" onclick="go('topic',{tid:'${V.tid}'})" aria-label="Back">${si('back')}</button><div class="tt"><div class="sub">${subjName} · Form ${T.form} · Topic ${T.num}</div><div class="ttl">${esc(T.title)}</div></div><div class="cnt">${V.i+1} / ${n}</div></div>
 <div class="ihead"><span class="n">${V.i+1}.</span><h2>${esc(sl.t)}</h2></div>
 <div class="islide" id="islide" style="background-image:url('${sl.pv||''}')" onclick="bioFS(${V.i})"><img src="${isrc(sl)}" alt="${esc(sl.t)}" decoding="async" fetchpriority="high" onload="this.classList.add('ok')"><button class="ifull" aria-label="Full screen" onclick="event.stopPropagation();bioFS(${V.i})">⤢</button></div>
 <div class="ihint">Tap the slide for full screen · swipe to change slide</div>
 ${qs?`<div class="pad"><div class="qsec">Questions from the national exam on this slide</div>${qs}</div>`:''}
 <div class="pad"><div class="row2">${V.i>0?`<button class="btn light" onclick="slideGo(${V.i-1})">Back</button>`:''}${V.i<n-1?`<button class="btn" onclick="slideGo(${V.i+1})">Next slide</button>`:(TOPIC_TEST[V.tid]?`<button class="btn gold" onclick="startTest('topic','${V.tid}')">End-of-topic test</button>`:`<button class="btn gold" onclick="go('topic',{tid:'${V.tid}'})">Finish topic</button>`)}</div>
 <div class="dots">${T.slides.map((_,k)=>`<button class="${k===V.i?'on':''}" onclick="slideGo(${k})" aria-label="Slide ${k+1}"></button>`).join('')}</div></div></div>${navbar()}`}
function slideGo(k){const T=TOPICS[V.tid];if(!T||k<0||k>=T.slides.length)return;if(me){S.edits['last:'+me.phone]=k;save()}go('slides',{tid:V.tid,i:k,step:0,so:V.so});window.scrollTo(0,0)}
const _pl={};function preload(u){if(!u||_pl[u])return;_pl[u]=1;const im=new Image();im.decoding='async';im.src=u}
function preloadNear(){const T=TOPICS[V.tid];if(V.view!=='slides'||!T)return;[V.i+1,V.i+2,V.i-1].forEach(k=>{const s=T.slides[k];if(s&&s.img)preload(isrc(s))})}
/* full screen viewer */
let FS=null;
function bioFS(i){const T=TOPICS[V.tid];if(!T)return;FS={tid:V.tid,i};let d=document.getElementById('bfs');if(!d){d=document.createElement('div');d.id='bfs';document.body.appendChild(d)}
 const el=document.documentElement;try{const r=el.requestFullscreen&&el.requestFullscreen();if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}
 fsDraw();history.pushState({bfs:1},'')}
function fsDraw(){const d=document.getElementById('bfs');if(!d||!FS)return;const T=TOPICS[FS.tid],sl=T.slides[FS.i];
 if(!sl.img){fsClose(true);slideGo(FS.i);return}
 d.innerHTML=`<div class="fimg" style="background-image:url('${isrc(sl)}')"><img src="${isrc(sl,1)}" alt="${esc(sl.t)}"></div><button class="x" onclick="fsClose()" aria-label="Close">✕</button>${FS.i>0?'<button class="pv" onclick="fsMove(-1)" aria-label="Previous">‹</button>':''}${FS.i<T.slides.length-1?'<button class="nx" onclick="fsMove(1)" aria-label="Next">›</button>':''}<div class="c">${FS.i+1} / ${T.slides.length}</div>`;
 [FS.i+1,FS.i-1].forEach(k=>{const s=T.slides[k];if(s&&s.img)preload(isrc(s,1))})}
function fsMove(dx){const T=TOPICS[FS.tid];const k=FS.i+dx;if(k<0||k>=T.slides.length)return;FS.i=k;if(!T.slides[k].img){fsClose();slideGo(k);return}fsDraw()}
function fsClose(noBack){const d=document.getElementById('bfs');if(d)d.remove();try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
 if(FS&&V.view==='slides'&&FS.i!==V.i){const k=FS.i;FS=null;slideGo(k)}else FS=null;if(!noBack&&history.state&&history.state.bfs)history.back()}
window.addEventListener('popstate',()=>{if(document.getElementById('bfs')){FS&&(FS._pop=1);fsClose(true)}});
document.addEventListener('keydown',e=>{if(!document.getElementById('bfs'))return;if(e.key==='Escape')fsClose();if(e.key==='ArrowRight')fsMove(1);if(e.key==='ArrowLeft')fsMove(-1)});
/* swipe in full screen (the app already swipes normal slides). Turned picture when the phone is upright. */
let _tx=null,_ty=null;
window.addEventListener('touchstart',e=>{if(!document.getElementById('bfs'))return;const t=e.touches[0];_tx=t.clientX;_ty=t.clientY;e.stopPropagation()},{capture:true,passive:true});
window.addEventListener('touchend',e=>{if(!document.getElementById('bfs')||_tx===null)return;e.stopPropagation();const t=e.changedTouches[0];const dx=t.clientX-_tx,dy=t.clientY-_ty;_tx=null;
 const rot=innerHeight>innerWidth;const m=rot?dy:dx,o=rot?dx:dy;if(Math.abs(m)>50&&Math.abs(m)>Math.abs(o)*1.3)fsMove(m<0?1:-1)},{capture:true,passive:true});
