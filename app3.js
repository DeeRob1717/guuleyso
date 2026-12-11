/* ============ Version 3: blackboard slides, key words as last slide, all Maths topics ============ */

/* ---------- Blackboard renderer ---------- */
// b = {l:[lines], g:{graph}}  Line colour prefix: "y|" yellow, "p|" pink, "b|" blue, "g|" green, "h|" heading
function boardHTML(b){
 if(!b) return '';
 if(Array.isArray(b)) return b.map(boardHTML).join('');
 const col={y:'#ffe27a',p:'#ff9fc4',b:'#9fd8ff',g:'#b6f5a0',h:'#ffffff'};
 const lines=(b.l||[]).map(x=>{let c='#f4f4ee',cls='';const m=/^([ypbghs])\|/.exec(x);if(m){c=col[m[1]]||'#e9efe9';x=x.slice(2);if(m[1]==='h')cls=' bh';if(m[1]==='s')cls=' bs'}return `<div class="bl${cls}" style="color:${c}">${x}</div>`}).join('');
 const g=b.g?`<div class="bg">${chalkGraph(b.g)}</div>`:'';
 return `<div class="board${b.g?' hasg':''}${b.g&&!(b.l||[]).length?' gonly':''}"><div class="btx">${lines}</div>${g}<div class="chalk"></div></div>`;
}
function chalkGraph(g){
 const W=240,H=180,P=18; const C={w:'#f4f4ee',y:'#ffe27a',p:'#ff9fc4',b:'#9fd8ff',g:'#b6f5a0'};
 const st=(c,w)=>`stroke="${C[c]||c||C.w}" stroke-width="${w||2.2}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
 const T=(x,y,t,c,s,a)=>`<text x="${x}" y="${y}" fill="${C[c]||c||C.w}" font-size="${s||13}" text-anchor="${a||'middle'}" font-family="Kalam,cursive">${t}</text>`;
 let o='';
 if(g.t==='plot'){ // {xr:[a,b], yr:[c,d], fn:[['x*x','y']], pts:[[x,y,'label']], shade:{f:'x*x',a:0,b:2}, poly:[[[x,y],...],'p'], ticks:true}
  const [x0,x1]=g.xr,[y0,y1]=g.yr; const X=x=>P+(x-x0)/(x1-x0)*(W-2*P), Y=y=>H-P-(y-y0)/(y1-y0)*(H-2*P);
  if(g.shade){const f=new Function('x','return '+g.shade.f);let d=`M${X(g.shade.a)},${Y(0)}`;for(let i=0;i<=40;i++){const x=g.shade.a+(g.shade.b-g.shade.a)*i/40;d+=`L${X(x)},${Y(f(x))}`}d+=`L${X(g.shade.b)},${Y(0)}Z`;o+=`<path d="${d}" fill="#ffe27a" opacity=".28"/>`}
  if(g.region){o+=`<path d="${g.region.map((p,i)=>(i?'L':'M')+X(p[0])+','+Y(p[1])).join('')}Z" fill="#9fd8ff" opacity=".3"/>`}
  if(x0<=0&&x1>=0)o+=`<line x1="${X(0)}" y1="${P-6}" x2="${X(0)}" y2="${H-P+6}" ${st('w',1.4)}/>`+T(X(0)+8,P-4,'y','w',12);
  if(y0<=0&&y1>=0)o+=`<line x1="${P-6}" y1="${Y(0)}" x2="${W-P+6}" y2="${Y(0)}" ${st('w',1.4)}/>`+T(W-P+4,Y(0)-6,'x','w',12);
  if(g.ticks!==false){for(let x=Math.ceil(x0);x<=x1;x++)if(x&&(x1-x0<=12||x%2===0))o+=`<line x1="${X(x)}" y1="${Y(0)-3}" x2="${X(x)}" y2="${Y(0)+3}" ${st('w',1)}/>`+T(X(x),Y(0)+14,x,'w',10);
   for(let y=Math.ceil(y0);y<=y1;y++)if(y&&(y1-y0<=12||y%2===0))o+=`<line x1="${X(0)-3}" y1="${Y(y)}" x2="${X(0)+3}" y2="${Y(y)}" ${st('w',1)}/>`+T(X(0)-6,Y(y)+4,y,'w',10,'end')}
  (g.fn||[]).forEach(([e,c,lab])=>{const f=new Function('x','return '+e);let d='',pen=false;for(let i=0;i<=160;i++){const x=x0+(x1-x0)*i/160,y=f(x);const m=(y1-y0)*0.04;if(!isFinite(y)||y<y0-m||y>y1+m){pen=false;continue}d+=(pen?'L':'M')+X(x).toFixed(1)+','+Y(y).toFixed(1);pen=true}o+=`<path d="${d}" ${st(c||'y',2.6)}/>`;if(lab)o+=T(W-P-4,P+8,lab,c||'y',12,'end')});
  (g.poly&&typeof g.poly[1]==='string'?[g.poly]:(g.poly||[])).forEach(([pts,c,close])=>{o+=`<path d="${pts.map((p,i)=>(i?'L':'M')+X(p[0])+','+Y(p[1])).join('')}${close===false?'':'Z'}" ${st(c||'b',2.4)}/>`});
  (g.vec||[]).forEach(([a,b2,c2,d2,c,lab])=>{const xa=X(a),ya=Y(b2),xb=X(c2),yb=Y(d2),an=Math.atan2(yb-ya,xb-xa);o+=`<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" ${st(c||'p',2.6)}/><path d="M${xb},${yb}L${xb-10*Math.cos(an-0.4)},${yb-10*Math.sin(an-0.4)}M${xb},${yb}L${xb-10*Math.cos(an+0.4)},${yb-10*Math.sin(an+0.4)}" ${st(c||'p',2.6)}/>`;if(lab)o+=T((xa+xb)/2+8,(ya+yb)/2-6,lab,c||'p',13)});
  (g.pts||[]).forEach(([x,y,l,c])=>{o+=`<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${C[c]||C.p}"/>`;if(l)o+=T(X(x)+6,Y(y)-7,l,c||'p',11,'start')});
 }
 else if(g.t==='tri'){ // right triangle: g.a (vertical), g.b (base), g.c (hyp), g.ang label at base-left
  o+=`<path d="M30,150 L210,150 L210,30 Z" ${st('w',2.6)}/><path d="M196,150 L196,136 L210,136" ${st('w',1.6)}/>`;
  if(g.ang)o+=`<path d="M62,150 A32,32 0 0 0 58,135" ${st('y',2)}/>`+T(76,143,g.ang,'y',14);
  o+=T(120,168,g.b||'','b',14)+T(226,95,g.a||'','p',14,'start')+T(108,82,g.c||'','g',14,'end');
 }
 else if(g.t==='venn'){
  o+=`<rect x="10" y="12" width="220" height="156" rx="6" ${st('w',1.6)}/><circle cx="92" cy="92" r="56" ${st('y',2.4)}/><circle cx="148" cy="92" r="56" ${st('b',2.4)}/>`+T(22,30,'U','w',13,'start')+T(62,44,g.A||'A','y',15)+T(180,44,g.B||'B','b',15);
  if(g.a)o+=T(66,97,g.a,'w',13);if(g.ab)o+=T(120,97,g.ab,'p',13);if(g.b)o+=T(176,97,g.b,'w',13);if(g.out)o+=T(212,160,g.out,'w',12,'end');
 }
 else if(g.t==='circle'){ // sector: g.ang degrees, g.r label, g.arc label
  const a=(g.ang||70)*Math.PI/180,cx=120,cy=96,r=70;const x2=cx+r*Math.cos(-a),y2=cy+r*Math.sin(-a);
  o+=`<circle cx="${cx}" cy="${cy}" r="${r}" ${st('w',2)}/><path d="M${cx},${cy}L${cx+r},${cy}A${r},${r} 0 0 0 ${x2},${y2}Z" fill="#ffe27a" opacity=".25"/><path d="M${cx},${cy}L${cx+r},${cy}M${cx},${cy}L${x2},${y2}" ${st('b',2.4)}/><path d="M${cx+r},${cy}A${r},${r} 0 0 0 ${x2},${y2}" ${st('p',3.4)}/>`;
  o+=T(cx+r/2,cy+16,g.r||'r','b',14)+T(cx+18,cy-6,g.th||'θ','y',13)+T(cx+r*Math.cos(-a/2)+16,cy+r*Math.sin(-a/2),g.arc||'arc','p',13,'start');
 }
 else if(g.t==='bars'){ // g.v values, g.lab labels
  const m=Math.max(...g.v),bw=(W-2*P)/g.v.length;
  o+=`<line x1="${P}" y1="${H-P}" x2="${W-P/2}" y2="${H-P}" ${st('w',1.6)}/><line x1="${P}" y1="${H-P}" x2="${P}" y2="${P-4}" ${st('w',1.6)}/>`;
  g.v.forEach((v,i)=>{const h=(H-2*P-10)*v/m;o+=`<rect x="${P+i*bw+5}" y="${H-P-h}" width="${bw-10}" height="${h}" ${st(['y','b','p','g'][i%4],2.2)}/>`+T(P+i*bw+bw/2,H-P+14,(g.lab||[])[i]||'','w',11)+T(P+i*bw+bw/2,H-P-h-5,v,'w',11)});
 }
 else if(g.t==='numline'){ // g.a..g.b, g.pt value, g.open, g.dir 'r'|'l'
  const a=g.a,b=g.b,X=x=>P+(x-a)/(b-a)*(W-2*P),y=100;
  o+=`<line x1="${P-8}" y1="${y}" x2="${W-P+8}" y2="${y}" ${st('w',2)}/>`;for(let x=a;x<=b;x++)o+=`<line x1="${X(x)}" y1="${y-5}" x2="${X(x)}" y2="${y+5}" ${st('w',1.4)}/>`+T(X(x),y+22,x,'w',12);
  if(g.pt!=null){const xe=g.dir==='l'?X(a)-4:X(b)+4;o+=`<line x1="${X(g.pt)}" y1="${y-16}" x2="${xe}" y2="${y-16}" ${st('y',3)}/><circle cx="${X(g.pt)}" cy="${y-16}" r="6" fill="${g.open?'#203a2c':'#ffe27a'}" stroke="#ffe27a" stroke-width="2.4"/>`}
  if(g.cap)o+=T(W/2,40,g.cap,'p',15);
 }
 else if(g.t==='svg'){ o+=g.s }
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Board drawing">${o}</svg>`;
}

/* ---------- Topic loader ---------- */
// Q bank helper: id like '2018p1q9' → "2018 · Paper 1 · Q9"; ids starting with 'x' are exam-style (predicted values, no year)
function QQ(id,q,o,a,why,d){const m=/^(\d{4})p(\d)q(\d+)([a-z]*)$/.exec(id);Q[id]={ref:m?`${m[1]} · Paper ${m[2]} · Q${m[3]}${m[4]==='m'?' (missing part completed)':m[4]?'('+m[4]+')':''}`:'Exam-style question (values predicted)',real:!!m,q,o,a,why,d}}
function TP(id,d){
 const subj=SUBJECTS.find(s=>s.id==='maths'),meta=subj.topics.find(t=>t.id===id);meta.ready=true;
 const num=subj.topics.filter(t=>t.form===meta.form).indexOf(meta)+1;
 const slides=d.s.map((s,i)=>{(s.q||[]).forEach(k=>{if(Q[k]){Q[k].slide=i;Q[k].topic=id}});
  return {t:s.t,board:s.b,simple:s.sim,notes:s.n||[],so:s.so,ex:s.ex?{q:s.ex[0],steps:s.ex.slice(1)}:null,exam:s.q||[]}});
 const keywords=(d.kw||[]).map(([w,en,so,ex])=>({w,en,so,ex}));
 slides.push({t:'Key exam words for this topic',kwslide:true,notes:[],exam:[]});
 TOPICS[id]={subject:'maths',form:meta.form,num,title:meta.title,intro:d.intro,keywords,slides};
 const real=slides.flatMap(s=>s.exam).filter(k=>Q[k]&&Q[k].real);
 if(real.length)TOPIC_TEST[id]=real;
}

/* ---------- Slides (v3) ---------- */
function kwSlide(T){
 const kc=typeof KWC!=='undefined'?KWC:{};
 const cnt=k=>kc[k.w.toLowerCase()]||(k.count?[k.count,k.papers]:[0,0]);const list=T.keywords.slice().sort((a,b)=>cnt(b)[0]-cnt(a)[0]);
 return `<div class="kwgrid">${list.map(k=>{const c=cnt(k);return `<div class="kw"><div class="kwh"><b>${k.w}</b>${c[0]?`<span class="freq">${c[0]}× in ${c[1]} papers</span>`:`<span class="freq" style="opacity:.7">syllabus word</span>`}</div><div class="kwe">${k.en}</div>${V.so?`<div class="so"><div><b>Af-Soomaali:</b> ${k.so}</div>${k.ex?`<div class="sx">${k.ex}</div>`:''}</div>`:''}</div>`}).join('')}</div>`;
}
vSlides=function(){
 const T=TOPICS[V.tid], n=T.slides.length, sl=slideOf(V.tid,V.i), st=V.step||0, ex=sl.ex;
 const subjName=(SUBJECTS.find(s=>s.id===T.subject)||{}).name||'';
 const diag=sl.diag&&typeof DIAG!=='undefined'&&DIAG[sl.diag]?`<div class="dpanel">${DIAG[sl.diag](Math.min(st,sl.dsteps||0))}${!ex?`<button class="btn sm2" onclick="V.step=${st<sl.dsteps?st+1:0};render()">${st<sl.dsteps?'Next step':'Start again'}</button>`:''}</div>`:'';
 const exHtml=ex?`<div class="ex"><div class="exh">WORKED EXAMPLE</div><div class="exq">${ex.q}</div><ol>${ex.steps.map((s,k)=>k<st?`<li>${s}</li>`:'').join('')}</ol>
  ${st<ex.steps.length?`<button class="btn" onclick="V.step=${st+1};render()">${st===0?'Show the first step':'Next step'} (${st}/${ex.steps.length})</button>`:`<button class="ghost" onclick="V.step=0;render()">Start the steps again</button>`}</div>`:'';
 const qs=(sl.exam||[]).filter(id=>Q[id]).map(id=>qcard(id,V.i,V.tid)).join('');
 const soOpen=!!V.so;
 const body=sl.kwslide?`<div class="sbody"><div class="simple"><b>Learn these words.</b> They are the words the national exam uses most for this topic. The number shows how many times each word appears in the Maths papers from 2007 to 2024.</div>${kwSlide(T)}<button class="sobtn" onclick="V.so=!V.so;render()">${soOpen?SO_HIDE:SO_SHOW}</button></div>`
 :`<div class="sbody">${sl.simple?`<div class="simple"><b>In simple words:</b> ${sl.simple}</div>`:''}${diag}
   <ul class="notes2">${sl.notes.map(x=>`<li>${x}</li>`).join('')}</ul>
   <button class="sobtn" onclick="V.so=!V.so;render()">${soOpen?SO_HIDE:SO_SHOW}</button>
   ${soOpen?`<div class="sobox2"><div class="sol">Af-Soomaali</div>${esc(sl.so2||sl.so||'')}</div>`:''}
   ${sl.teacher?`<div class="sobox2 t"><div class="sol">Macallinka (teacher's note)</div>${esc(sl.teacher)}</div>`:''}</div>`;
 const head=`<div class="shead3"><div class="snum2">${V.i+1}.</div><h2 class="stitle2">${esc(sl.t)}</h2></div>`;
 const visual=sl.kwslide?`<div class="board kwb"><div class="btx"><div class="bl bh" style="color:#fff">Key exam words</div><div class="bl" style="color:#ffe27a">${T.keywords.slice(0,6).map(k=>k.w).join(' · ')}</div></div><div class="chalk"></div></div>`:(sl.board?boardHTML(sl.board):'');
 return `<div class="sviewer">
 <div class="topbar dark"><button class="iconbtn" onclick="go('topic',{tid:'${V.tid}'})" aria-label="Back">${si('back')}</button><div class="tt"><div class="sub">${subjName} · Form ${T.form} · Topic ${T.num}</div><div class="ttl">${esc(T.title)}</div></div><div class="cnt">${V.i+1} / ${n}</div></div>
 <article class="slide2 v3">${head}${visual}${body}</article>
 ${exHtml?`<div class="pad">${exHtml}</div>`:''}
 ${qs?`<div class="pad"><div class="qsec">Questions from the national exam on this slide</div>${qs}</div>`:''}
 <div class="pad"><div class="row2">${V.i>0?`<button class="btn light" onclick="go('slides',{tid:'${V.tid}',i:${V.i-1},step:0,so:V.so})">Back</button>`:''}${V.i<n-1?`<button class="btn" onclick="S.edits['last:'+me.phone]=${V.i+1};save();go('slides',{tid:'${V.tid}',i:${V.i+1},step:0,so:V.so})">Next slide</button>`:(TOPIC_TEST[V.tid]?`<button class="btn gold" onclick="startTest('topic','${V.tid}')">End-of-topic test</button>`:`<button class="btn gold" onclick="go('topic',{tid:'${V.tid}'})">Finish topic</button>`)}</div>
 <div class="dots">${T.slides.map((_,k)=>`<button class="${k===V.i?'on':''}" onclick="go('slides',{tid:'${V.tid}',i:${k},step:0})" aria-label="Slide ${k+1}"></button>`).join('')}</div></div></div>${navbar()}`};

/* ---------- Topic page: no key words before the slides ---------- */
vTopic=function(){
 const T=TOPICS[V.tid]; const exams=TOPIC_TEST[V.tid]||[];
 const list=T.slides.map((s,i)=>`<button class="erow" onclick="openSlides('${V.tid}',${i})"><span><b>${i+1}.</b> ${esc(s.t)}</span>${si('arrow',16)}</button>`).join('');
 return `${topBar(T.title,'Maths · Form '+T.form+' · Topic '+T.num)}<div class="pad">
 <div class="card intro">${icon('img/maths.webp',56)}<div>${T.intro}</div></div>
 <button class="btn big" style="margin-top:6px" onclick="openSlides('${V.tid}',0)">${si('book')} Start the slides (${T.slides.length})</button>
 <h2>Slides in this topic</h2><div class="card">${list}</div>
 ${exams.length?`<h2>National exam questions from this topic</h2><div class="card">${exams.map(e=>`<button class="erow" onclick="openSlides('${V.tid}',${Q[e].slide})"><span>${Q[e].ref}</span><span class="small">Slide ${Q[e].slide+1} ${si('arrow',16)}</span></button>`).join('')}</div>
 <button class="cont" onclick="startTest('topic','${V.tid}')">${icon('img/exam.webp',52)}<div><div class="cl">END-OF-TOPIC TEST</div><div class="ct">${exams.length} real national exam questions</div></div>${si('arrow')}</button>`:''}
 </div>${navbar()}`};

/* ---------- Home and Exams: remove the "most tested" lists ---------- */
vHome=function(){let h=_vHome();
 return h.replace(/<h2>Most tested topics<\/h2><div class="card">[\s\S]*?More subjects are added as they are finished\.<\/div><\/div>/,'')};
vTests=function(){
 const topicTests=Object.keys(TOPIC_TEST).filter(t=>TOPICS[t]).sort((a,b)=>TOPICS[a].form-TOPICS[b].form||TOPICS[a].num-TOPICS[b].num).map(tid=>`<button class="cont" onclick="startTest('topic','${tid}')">${icon('img/maths.webp',52)}<div><div class="cl">FORM ${TOPICS[tid].form} · END-OF-TOPIC TEST</div><div class="ct">${TOPICS[tid].title}</div><div class="small">${TOPIC_TEST[tid].length} real exam questions</div></div>${si('arrow')}</button>`).join('');
 return `${topBar('Exams','Practise like the real exam')}<div class="pad"><div class="card warnc">${icon('img/clock.webp',40)}<div><b>Exam rules:</b> stay inside the app. If you leave it ${S.settings.chances} times, the paper changes.</div></div>
 <h2>Full prediction papers</h2>${(typeof PAPERS!=='undefined'?Object.values(PAPERS):[PAPER]).map((P,k)=>`<button class="cont" onclick="startTest('paper','${P.id||'mp'+(k+1)}')">${icon('img/exam.webp',52)}<div><div class="cl">PREDICTION PAPER · ${k?'PAPER TWO':'PAPER ONE'}</div><div class="ct">${P.title}</div><div class="small">2 hours · ${P.parts.reduce((s,p)=>s+p.qs.length,0)} questions · 100 marks · same layout as the real paper</div></div>${si('arrow')}</button>`).join('')}
 <h2>End-of-topic tests</h2>${topicTests}</div>${navbar()}`};

/* ---------- Boards for topic m1 (replaces the photos) ---------- */
(function(){
 const B=[
  {l:['h|What is a power?','y|2<sup>5</sup> = 2×2×2×2×2 = 32','b|base = 2 &nbsp; index = 5','p|a<sup>n</sup> = a × a × … × a (n times)']},
  {l:['h|Powers to know','y|2<sup>10</sup> = 1024','b|3<sup>4</sup> = 81 &nbsp; 4<sup>3</sup> = 64','g|5<sup>3</sup> = 125 &nbsp; 10<sup>3</sup> = 1000','p|1<sup>n</sup> = 1']},
  {l:['h|Law 1: multiply → add','y|a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>','b|x<sup>3</sup> × x<sup>4</sup> = x<sup>7</sup>','p|3a<sup>2</sup> × 4a<sup>5</sup> = 12a<sup>7</sup>']},
  {l:['h|Law 2: divide → subtract','y|a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup>','b|x<sup>9</sup> ÷ x<sup>4</sup> = x<sup>5</sup>','p|12y<sup>6</sup> ÷ 3y<sup>2</sup> = 4y<sup>4</sup>']},
  {l:['h|Law 3: power of a power','y|(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>','b|(x<sup>3</sup>)<sup>4</sup> = x<sup>12</sup>','p|(2a<sup>3</sup>)<sup>2</sup> = 4a<sup>6</sup>']},
  {l:['h|Zero and negative powers','y|a<sup>0</sup> = 1','b|a<sup>−n</sup> = 1 / a<sup>n</sup>','p|2<sup>−3</sup> = 1/8 &nbsp;&nbsp; 5<sup>0</sup> = 1']},
  {l:['h|Fractional powers = roots','y|a<sup>1/n</sup> = <sup>n</sup>√a','b|a<sup>m/n</sup> = (<sup>n</sup>√a)<sup>m</sup>','p|64<sup>1/2</sup> = 8 &nbsp; 8<sup>2/3</sup> = 4']},
  {l:['h|Standard form: big','y|A × 10<sup>n</sup> &nbsp; (1 ≤ A < 10)','b|4 500 000 = 4.5 × 10<sup>6</sup>','p|Move the point 6 places left']},
  {l:['h|Standard form: small','y|0.00072 = 7.2 × 10<sup>−4</sup>','b|Small number → negative power','p|6.56 × 10<sup>−9</sup>']},
  {l:['h|What is a logarithm?','y|log<sub>a</sub> b = c &nbsp;⇔&nbsp; a<sup>c</sup> = b','b|log<sub>2</sub> 8 = 3 because 2<sup>3</sup> = 8','p|log<sub>3</sub> 9 = 2']},
  {l:['h|Special logs','y|log<sub>a</sub> a = 1 &nbsp;&nbsp; log<sub>a</sub> 1 = 0','b|log<sub>2</sub>(1/8) = −3','p|2<sup>−3</sup> = 1/8']},
  {l:['h|Laws of logarithms','y|log(xy) = log x + log y','b|log(x/y) = log x − log y','p|log x<sup>n</sup> = n log x']},
  {l:['h|Using log 2 and log 3','y|log 2 = 0.3010 &nbsp; log 3 = 0.4771','b|log 12 = 2log 2 + log 3','p|= 0.6020 + 0.4771 = 1.0791']},
  {l:['h|Solving log equations','y|log<sub>8</sub>(x+1) = 2/3','b|x + 1 = 8<sup>2/3</sup> = 4','p|x = 3']},
  {l:['h|Summary','y|multiply → add &nbsp; divide → subtract','b|a<sup>0</sup> = 1 &nbsp; a<sup>−n</sup> = 1/a<sup>n</sup>','p|log<sub>a</sub> b = c ⇔ a<sup>c</sup> = b']}
 ];
 if(TOPICS.m1){TOPICS.m1.slides.forEach((s,i)=>{if(B[i]){s.board=B[i];delete s.img}});
  if(!TOPICS.m1.slides.some(s=>s.kwslide))TOPICS.m1.slides.push({t:'Key exam words for this topic',kwslide:true,notes:[],exam:[]});}
})();

/* ---------- Prediction paper: point every correction to the right topic and slide ---------- */
(function(){const M={'Angles':['maths_3',0],'Arithmetic progressions':['maths_10',1],'Calculus':['maths_26',1],'Complex numbers':['maths_29',0],'Coordinate geometry':['maths_15',0],'Equations':['maths_2',0],'Functions':['maths_21',0],'Matrices':['maths_17',2],'Number: decimals and significant figures':['maths_1',6],'Order of operations':['maths_1',1],'Percentages':['maths_1',4],'Permutations':['maths_28',1],'Probability':['maths_23',3],'Quadratic equations':['maths_12',1],'Quadratic graphs':['maths_21',3],'Radians':['maths_25',0],'Ratio':['maths_1',5],'Sets and Venn diagrams':['maths_14',3],'Sets':['maths_14',1],'Simultaneous equations':['maths_2',5],'Statistics':['maths_6',1],'Trigonometry':['maths_7',2]};
 (PAPER.parts||[]).forEach(p=>p.qs.forEach(q=>{const m=M[q.topic];if(m){q.topic=m[0];if(q.slide==null)q.slide=m[1]}}));})();

/* ================= v4: figure library, ink diagrams in questions ================= */
const _chalkGraph=chalkGraph;
chalkGraph=function(g,ink){
 let s=g.t==='fig'?figSVG(g):_chalkGraph(g);
 if(ink){s=s.replace(/#f4f4ee/g,'#1d1d1d').replace(/#ffe27a/g,'#b06a00').replace(/#9fd8ff/g,'#1f5fa8').replace(/#ff9fc4/g,'#b0245e').replace(/#b6f5a0/g,'#2c7a2c').replace(/#203a2c/g,'#ffffff').replace(/Kalam,cursive/g,'Georgia,serif').replace(/font-family="Kalam"/g,'font-family="Georgia,serif"');}
 return s;
};
function figSVG(g){
 const W=240,H=180,L=g.L||{};const C={w:'#f4f4ee',y:'#ffe27a',p:'#ff9fc4',b:'#9fd8ff',g:'#b6f5a0'};
 const st=(c,w,d)=>`stroke="${C[c]||c}" stroke-width="${w||2.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"${d?' stroke-dasharray="6 5"':''}`;
 const T=(x,y,t,c,s,a)=>t==null||t===''?'':`<text x="${x}" y="${y}" fill="${C[c]||c||C.w}" font-size="${s||14}" text-anchor="${a||'middle'}" font-family="Kalam,cursive">${t}</text>`;
 const P=(pts,c,w,d,close)=>`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0]+','+p[1]).join('')}${close===false?'':'Z'}" ${st(c||'w',w,d)}/>`;
 const ra=(x,y,dx,dy)=>`<path d="M${x+dx},${y}L${x+dx},${y+dy}L${x},${y+dy}" ${st('w',1.5)}/>`;
 let o='';const k=g.k;
 if(k==='rect'){o+=P([[25,40],[175,40],[175,140],[25,140]],'y')+T(100,160,L.l,'b')+T(182,95,L.w,'p',14,'start')+T(100,95,L.A,'g',15)}
 else if(k==='square'){o+=P([[70,30],[170,30],[170,130],[70,130]],'y')+T(120,152,L.s,'b')+T(182,85,L.s,'b',14,'start')+T(120,85,L.A,'g',15)}
 else if(k==='tri'){o+=P([[25,145],[215,145],[150,35]],'y')+`<line x1="150" y1="35" x2="150" y2="145" ${st('p',2,1)}/>`+ra(150,145,10,-10)+T(120,166,L.b,'b')+T(158,95,L.h,'p',14,'start')+T(70,110,L.A,'g',14)}
 else if(k==='para'){o+=P([[30,140],[170,140],[215,40],[75,40]],'y')+`<line x1="75" y1="40" x2="75" y2="140" ${st('p',2,1)}/>`+ra(75,140,10,-10)+T(100,162,L.b,'b')+T(70,95,L.h,'p',14,'end')+T(205,100,L.s,'w',13,'start')+T(140,95,L.A,'g',14)}
 else if(k==='trap'){o+=P([[20,145],[220,145],[165,45],[75,45]],'y')+`<line x1="120" y1="45" x2="120" y2="145" ${st('p',2,1)}/>`+ra(120,145,10,-10)+T(120,35,L.a,'b')+T(120,166,L.b,'b')+T(128,100,L.h,'p',14,'start')}
 else if(k==='rhombus'){o+=P([[120,20],[200,90],[120,160],[40,90]],'y')+`<path d="M120,20L120,160M40,90L200,90" ${st('p',2,1)}/>`+T(128,60,L.d1,'p',13,'start')+T(80,84,L.d2,'p',13)}
 else if(k==='circ'){o+=`<circle cx="120" cy="90" r="68" ${st('y')}/><circle cx="120" cy="90" r="3" fill="${C.w}"/><line x1="120" y1="90" x2="188" y2="90" ${st('b',2.4)}/><line x1="72" y1="42" x2="168" y2="138" ${st('p',2,1)}/>`+T(154,84,L.r||'r','b')+T(112,82,'O','w',13,'end')+T(178,150,L.d||'d','p',14,'start')+T(30,30,L.C,'g',13,'start')}
 else if(k==='cuboid'){o+=P([[30,70],[160,70],[160,150],[30,150]],'y')+P([[30,70],[80,30],[210,30],[160,70]],'y',2.4,0,false)+P([[160,150],[210,110],[210,30]],'y',2.4,0,false)+`<path d="M30,150L80,110L210,110M80,110L80,30" ${st('w',1.6,1)}/>`+T(95,168,L.l,'b')+T(192,148,L.w,'p',13,'start')+T(20,112,L.h,'g',14,'end')}
 else if(k==='cyl'){o+=`<ellipse cx="120" cy="40" rx="60" ry="16" ${st('y')}/><path d="M60,40L60,140M180,40L180,140" ${st('y')}/><path d="M60,140A60,16 0 0 0 180,140" ${st('y')}/><path d="M60,140A60,16 0 0 1 180,140" ${st('w',1.5,1)}/><line x1="120" y1="40" x2="180" y2="40" ${st('b',2.2)}/>`+T(150,18,L.r||'r','b')+T(188,95,L.h||'h','p',14,'start')}
 else if(k==='cone'){o+=`<path d="M60,140L120,25L180,140" ${st('y')}/><path d="M60,140A60,16 0 0 0 180,140" ${st('y')}/><path d="M60,140A60,16 0 0 1 180,140" ${st('w',1.5,1)}/><line x1="120" y1="25" x2="120" y2="140" ${st('p',2,1)}/><line x1="120" y1="140" x2="180" y2="140" ${st('b',2.2)}/>`+ra(120,140,10,-10)+T(150,158,L.r||'r','b')+T(114,90,L.h||'h','p',14,'end')+T(160,80,L.l||'l','g',14,'start')}
 else if(k==='sphere'){o+=`<circle cx="120" cy="90" r="68" ${st('y')}/><path d="M52,90A68,18 0 0 0 188,90" ${st('w',1.8)}/><path d="M52,90A68,18 0 0 1 188,90" ${st('w',1.4,1)}/><line x1="120" y1="90" x2="188" y2="90" ${st('b',2.2)}/>`+T(154,84,L.r||'r','b')}
 else if(k==='prism'){o+=P([[30,150],[110,150],[70,80]],'y')+P([[70,80],[180,40],[220,110],[110,150]],'y',2.4,0,false)+`<path d="M30,150L140,110L220,110M140,110L180,40" ${st('w',1.5,1)}/>`+T(70,168,L.b,'b')+T(60,118,L.h,'p',13,'end')+T(180,145,L.l,'g',14,'start')}
 else if(k==='pyr'){o+=P([[40,140],[160,140],[205,105]],'y',2.4,0,false)+`<path d="M40,140L85,105L205,105" ${st('w',1.5,1)}/>`+`<path d="M40,140L120,25L160,140M120,25L205,105M120,25L85,105" ${st('y')}/><line x1="120" y1="25" x2="122" y2="122" ${st('p',2,1)}/>`+T(100,162,L.b,'b')+T(128,80,L.h,'p',14,'start')}
 else if(k==='poly'){const n=g.n||6,R=70;let pts=[];for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;pts.push([120+R*Math.cos(a),92+R*Math.sin(a)])}o+=P(pts,'y')+T(120,98,L.c||'','b',14)}
 else if(k==='semicircle'){o+=`<circle cx="120" cy="95" r="70" ${st('w',2)}/><path d="M50,95L190,95L150,32Z" ${st('y')}/><circle cx="120" cy="95" r="3" fill="${C.w}"/><path d="M141,40L145,50L155,46" ${st('p',1.8)}/>`+T(40,100,'A','w',14,'end')+T(198,100,'B','w',14,'start')+T(156,26,'C','w',14,'start')+T(150,62,'90°','p',13)+T(120,112,'O','w',12)}
 else if(k==='centre'){o+=`<circle cx="120" cy="95" r="70" ${st('w',2)}/><path d="M64,137L120,95L176,137" ${st('b')}/><path d="M64,137L120,25L176,137" ${st('y')}/>`+T(120,118,L.c||'2x','b',14)+T(120,50,L.e||'x','y',14)+T(120,90,'O','w',12)}
 else if(k==='cyclic'){o+=`<circle cx="120" cy="92" r="72" ${st('w',2)}/>`+P([[60,52],[175,40],[188,120],[70,152]],'y')+T(54,48,'A','w',13,'end')+T(180,36,'B','w',13,'start')+T(194,126,'C','w',13,'start')+T(64,166,'D','w',13,'end')+T(78,66,L.A||'a','p',13,'start')+T(176,114,L.C||'180° − a','p',12,'end')}
 else if(k==='tangent'){o+=`<circle cx="100" cy="95" r="60" ${st('w',2)}/><line x1="100" y1="95" x2="160" y2="95" ${st('b',2.4)}/><line x1="160" y1="20" x2="160" y2="170" ${st('y')}/><path d="M150,95L150,85L160,85" ${st('p',1.8)}/>`+T(130,110,'radius','b',12)+T(166,40,'tangent','y',13,'start')+T(152,78,'90°','p',12,'end')}
 else if(k==='parallel'){o+=`<path d="M10,60L230,60M10,130L230,130" ${st('w')}/><path d="M20,70L32,60L20,50M20,140L32,130L20,120" ${st('w',1.5)}/><line x1="70" y1="175" x2="175" y2="10" ${st('b')}/>`+T(150,54,L.a||'a','y',15)+T(115,146,L.b||'a','y',15)+T(124,54,L.c||'b','p',15)+T(92,124,L.d||'b','p',15)+T(232,182,L.t||'','w',12,'end')}
 else if(k==='angles'){o+=`<path d="M20,120L220,120M120,120L190,30" ${st('w')}/><path d="M150,120A30,30 0 0 0 138,96" ${st('y')}/><path d="M138,96A30,30 0 0 0 90,120" ${st('p')}/>`+T(160,108,L.a||'a','y',15)+T(110,100,L.b||'b','p',15)+T(120,160,L.t||'a + b = 180°','g',14)}
 else if(k==='simtri'){o+=P([[15,150],[85,150],[40,95]],'y')+P([[105,150],[225,150],[150,55]],'b')+T(50,168,L.a||'4','y',13)+T(165,168,L.b||'10','b',13)+T(120,28,L.k||'','p',14)}
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Figure">${o}</svg>`;
}
// questions: d may be a diagram spec object → drawn in ink on the exam paper
const _QQ=QQ;
QQ=function(id,q,o,a,why,d){_QQ(id,q,o,a,why);if(d&&typeof d==='object'){PD['d_'+id]=chalkGraph(d,true);Q[id].d='d_'+id}else if(d)Q[id].d=d};
// slide question cards: show the diagram; exam-style badge
qcard=function(id,curSlide,tid){
 const q=Q[id], st=QS[id]||{};
 const badge=q.real?`<div class="badge exam">NATIONAL EXAM · ${q.ref}</div>`:`<div class="badge prac">EXAM-STYLE QUESTION</div>`;
 const opts=q.o.map((o,i)=>{let c='opt';if(st.pick===i)c+=' sel';if(st.checked&&i===q.a)c+=' right';else if(st.checked&&st.pick===i)c+=' wrong';return `<button class="${c}" onclick="pickQ('${id}',${i})"><span class="L">${'ABCD'[i]}</span><span class="ot">${o}</span></button>`}).join('');
 let fb='';
 if(st.checked){const ok=st.pick===q.a;
  fb=`<div class="fb ${ok?'ok':'no'}"><b>${ok?'Correct! Well done.':'Not correct.'}</b> The right answer is <b>${'ABCD'[q.a]}</b>.<div class="why">${q.why}</div>
  ${!ok&&q.slide!==curSlide&&TOPICS[tid]?`<button class="goslide" onclick="openSlides('${tid}',${q.slide})">Go to slide ${q.slide+1}: ${esc(TOPICS[tid].slides[q.slide].t)} ${si('arrow',18)}</button>`:''}
  ${!ok&&q.slide===curSlide?`<div class="why"><b>Read this slide again</b>, then try once more.</div>`:''}
  <button class="ghost" onclick="QS['${id}']={};render()">Try again</button></div>`;}
 return `<div class="qcard">${badge}<div class="qq">${q.q}</div>${q.d&&PD[q.d]?`<div class="pdiag qd">${PD[q.d]}</div>`:''}<div class="opts">${opts}</div>${st.checked?fb:`<button class="btn" onclick="checkQ('${id}')">Check correct answer</button>`}</div>`;
};
/* QT: real exam question placed on a topic slide. ts = "topicNumber.slideIndex" (0 = topic m1) */
function QT(id,ts,q,o,a,why,d){
 if(/q\d+[a-d]+$/.test(id)&&o.length===4){let h=0;for(const ch of id)h+=ch.charCodeAt(0);const r=h%4;if(r){o=o.slice(r).concat(o.slice(0,r));a=(a-r+4)%4}}
 const [tn,sn]=ts.split('.').map(Number);const tid=tn===0?'m1':'maths_'+tn;
 const old=Q[id];if(old&&old.topic&&TOPICS[old.topic]&&old.slide!=null){const ex=TOPICS[old.topic].slides[old.slide].exam||[];const k=ex.indexOf(id);if(k>=0)ex.splice(k,1);if(TOPIC_TEST[old.topic]){const j=TOPIC_TEST[old.topic].indexOf(id);if(j>=0)TOPIC_TEST[old.topic].splice(j,1)}}
 QQ(id,q,o,a,why,d);const T=TOPICS[tid];if(!T||!T.slides[sn]){console.warn('QT bad',id,ts);return}
 Q[id].topic=tid;Q[id].slide=sn;(T.slides[sn].exam=T.slides[sn].exam||[]).push(id);
 if(Q[id].real){(TOPIC_TEST[tid]=TOPIC_TEST[tid]||[]).push(id)}
}
