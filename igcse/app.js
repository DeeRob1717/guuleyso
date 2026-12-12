/* Guuleyso IGCSE — simple notes + questions app (Pearson Edexcel International GCSE) */
(function(){
const SUBJECTS=[
  {id:'physics',name:'Physics',code:'4PH1',icon:'⚡',live:true},
  {id:'maths',name:'Maths A (Higher)',code:'4MA1',icon:'📐',live:false},
  {id:'biology',name:'Biology',code:'4BI1',icon:'🌿',live:false},
  {id:'chemistry',name:'Chemistry',code:'4CH1',icon:'⚗️',live:false},
  {id:'english',name:'English Language A',code:'4EA1',icon:'📖',live:false},
  {id:'ict',name:'ICT',code:'4IT1',icon:'💻',live:false}
];
const cache={};
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function load(id){
  if(cache[id]) return cache[id];
  const r=await fetch('/igcse/'+id+'.json?v=1'); cache[id]=await r.json(); return cache[id];
}
function top(title,back){
  return `<div class="top">${back?`<button class="back" onclick="history.back()" aria-label="Back">‹</button>`:''}<h1>${esc(title)}</h1></div>`;
}
function home(){
  app.innerHTML=top('Guuleyso IGCSE')+`<div class="wrap"><div class="hello"><h2>Pearson Edexcel International GCSE</h2><p>Choose a subject. Every topic has notes written to the mark scheme and all its past paper questions.</p></div>`+
  SUBJECTS.map(s=>`<button class="subj ${s.live?'':'off'}" ${s.live?`onclick="go('#/${s.id}')"`:''}><div class="ic">${s.icon}</div><div><b>${esc(s.name)}</b><span>${s.code} · ${s.live?'Ready':'Coming soon'}</span></div></button>`).join('')+`</div>`;
}
async function subject(id){
  const d=await load(id); const s=SUBJECTS.find(x=>x.id===id);
  let html=top(s.name,true)+`<div class="wrap"><input class="search" id="q" placeholder="Search topics" oninput="filterTopics(this.value)">`;
  let last='';
  d.topics.forEach((t,i)=>{
    if(t.sec!==last){html+=`<div class="sec" data-sec="${esc(t.sec)}">${esc(t.sec)}</div>`; last=t.sec;}
    const mq=t.past.filter(p=>p.rel==='main'); const main=mq.length; const p2=mq.filter(p=>/^2|^PR/.test(p.p)).length; const tag=main&&p2/main>=0.75?' · Mostly Paper 2':(main&&p2/main<=0.25?' · Mostly Paper 1':'');
    html+=`<div class="topic" data-t="${esc((t.title+' '+t.sec).toLowerCase())}"><h3>${i+1}. ${esc(t.title)}</h3><div class="meta">Tested in ${main} past paper questions${tag}</div>
    <div class="two"><button class="btn main" onclick="go('#/${id}/${t.id}/notes')">Notes</button><button class="btn alt" onclick="go('#/${id}/${t.id}/questions')">Questions</button></div></div>`;
  });
  app.innerHTML=html+`</div>`;
}
window.filterTopics=v=>{
  v=v.toLowerCase().trim();
  document.querySelectorAll('.topic').forEach(e=>e.style.display=!v||e.dataset.t.includes(v)?'':'none');
  document.querySelectorAll('.sec').forEach(e=>e.style.display=v?'none':'');
};
async function notes(id,tid){
  const d=await load(id); const t=d.topics.find(x=>x.id===tid);
  let html=top(t.title,true)+`<div class="wrap"><p class="note">${esc(t.sec)}</p>`;
  t.notes.forEach(s=>{
    const cls=/marked|mark scheme/i.test(s.h)?'ms':/Equation/i.test(s.h)?'eq':'';
    html+=`<div class="card ${cls}"><h4>${esc(s.h)}</h4><ul>${s.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`;
  });
  if(t.model) html+=`<div class="card model"><h4>Model answer</h4><div class="q">${esc(t.model.q)}</div><div class="a">${esc(t.model.a).replace(/ • /g,'<br>')}</div></div>`;
  html+=`<button class="btn main" style="width:100%" onclick="go('#/${id}/${tid}/questions')">Go to the questions</button></div>`;
  app.innerHTML=html; scrollTo(0,0);
}
let qtab='past', showAlso=false;
async function questions(id,tid){
  const d=await load(id); const t=d.topics.find(x=>x.id===tid);
  const past=t.past.filter(p=>showAlso||p.rel==='main');
  let html=top(t.title,true)+`<div class="wrap"><div class="tabs"><button class="${qtab==='past'?'on':''}" onclick="setTab('past')">Past papers (${t.past.filter(p=>p.rel==='main').length})</button><button class="${qtab==='prac'?'on':''}" onclick="setTab('prac')">Practice (${t.practice.length})</button></div>`;
  if(qtab==='past'){
    html+=`<p class="note">Each button opens the original Pearson paper at that question. Answer it on paper, then open the mark scheme.</p>
    <label class="filter"><input type="checkbox" ${showAlso?'checked':''} onchange="setAlso(this.checked)">Also show questions where this topic is only part of the question</label>`;
    if(!past.length) html+=`<div class="empty">No past paper questions yet.</div>`;
    past.forEach(p=>{
      const [qu,mu]=d.papers[p.k]||['',''];
      const parts=p.parts&&p.parts.length?` · parts (${p.parts.join('), (')})`:'';
      html+=`<div class="pq"><div class="row1"><b>${esc(p.s)} · Paper ${esc(p.p)} · Q${p.n}${p.rel==='also'?'<span class="tag">part of question</span>':''}</b><span class="mk">${p.mk} marks</span></div>
      <div class="sub">Page ${p.pg} of the paper${parts}</div>
      <div class="two"><a class="btn main" href="${qu}#page=${p.pg}" target="_blank" rel="noopener">Question</a><a class="btn alt" href="${mu}" target="_blank" rel="noopener">Mark scheme</a></div></div>`;
    });
  } else {
    html+=`<p class="note">Original exam-style questions. Try each one, then check it against the mark scheme.</p>`;
    t.practice.forEach((q,i)=>{
      html+=`<div class="pq prac" id="pr${i}"><div class="q">${i+1}. ${esc(q.q)}</div><div class="mk">${q.m} mark${q.m>1?'s':''}</div>
      <div class="ans"><b>Mark scheme</b><ul>${q.a.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div>
      <button class="show" onclick="this.parentNode.classList.toggle('open');this.textContent=this.parentNode.classList.contains('open')?'Hide mark scheme':'Show mark scheme'">Show mark scheme</button></div>`;
    });
  }
  app.innerHTML=html+`</div>`;
}
window.setTab=v=>{qtab=v;route();};
window.setAlso=v=>{showAlso=v;route();};
window.go=h=>{location.hash=h;};
async function route(){
  const p=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
  try{
    if(!p.length) return home();
    if(p.length===1) return subject(p[0]);
    if(p[2]==='notes') return notes(p[0],p[1]);
    if(p[2]==='questions') return questions(p[0],p[1]);
    home();
  }catch(e){app.innerHTML=top('Guuleyso IGCSE',true)+`<div class="wrap"><div class="empty">Could not load. Check your internet connection and try again.</div></div>`;}
}
let lastTopic='';
addEventListener('hashchange',()=>{const t=location.hash.split('/')[2]||''; if(t!==lastTopic){qtab='past';showAlso=false;lastTopic=t;} route();});
route();
/* install */
let dp=null; const ib=document.getElementById('ib');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;if(!localStorage.getItem('ig_noinst'))ib.style.display='flex';});
document.getElementById('ibgo').onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;ib.style.display='none';};
document.getElementById('ibx').onclick=()=>{ib.style.display='none';try{localStorage.setItem('ig_noinst','1')}catch(e){}};
if('serviceWorker' in navigator) navigator.serviceWorker.register('/igcse/sw.js',{scope:'/igcse/'}).catch(()=>{});
})();
