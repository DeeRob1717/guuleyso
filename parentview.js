/* ===== Parents app: open your child's app (read-only view of exactly what the child sees) ===== */
(function(){
if((window.APP_MODE||'student')!=='parent')return;
let AS=null;            /* child's phone while viewing the child's app */
const first=n=>esc(String(n||'').split(' ')[0]);
const kid=()=>AS?user(AS):null;
const parentMe=()=>user(S._me)||me;

window.openChild=function(){
  const p=parentMe(),c=p&&user(p.child);
  if(!c){toast('We could not find your child’s account');return}
  AS=c.phone; me=c; go('home',{form:c.form});
};
window.exitChild=function(){AS=null;try{stopTest()}catch(e){} me=parentMe(); go('parent');};

/* keep "me" pointing at the child while viewing (the 45-second refresh resets it to the parent) */
const r0=render;
render=function(){
  if(AS){const c=kid();if(!c||V.view==='parent'||V.view==='welcome'||V.view==='login'){AS=null;me=parentMe()}else me=c}
  r0.apply(this,arguments);
  const old=document.getElementById('cvbar');if(old)old.remove();
  document.body.classList.toggle('cview',!!AS);
  if(AS){const c=kid();const b=document.createElement('div');b.id='cvbar';
    const tv=V.view==='test'||V.view==='result';
    b.innerHTML=`<span>${tv?'📝 Practice only: marks are <b>not</b> saved to '+first(c.name)+'’s results':'👀 You are viewing <b>'+first(c.name)+'’s</b> app'}</span><button onclick="exitChild()">← Parent view</button>`;
    document.body.appendChild(b)}
};

/* parent dashboard: big button to open the child's app */
const vp0=vParent;
vParent=function(){let h=vp0();const p=parentMe(),c=p&&user(p.child);if(!c)return h;
  return h.replace('<div class="pad"><h2>Last 14 days',`<div class="pad"><button class="btn big cvopen" onclick="openChild()">📱 Open ${first(c.name)}’s app</button>
  <p class="small">See exactly what ${first(c.name)} sees: subjects, notes, slides, videos, exams and progress. You can try the exams too. Looking does not change ${first(c.name)}’s progress or marks.</p></div><div class="pad"><h2>Last 14 days`)};

/* bottom bar: "Log out" becomes "Parent view" while viewing */
const nb0=navbar;
navbar=function(){let h=nb0();if(AS)h=h.replace('<button onclick="logout()">','<button onclick="exitChild()">').replace(/Log out<\/button><\/nav>$/,'Parent view</button></nav>');return h};
const lo0=logout;logout=function(){if(AS){exitChild();return}lo0.apply(this,arguments)};

/* nothing a parent does here is saved as the child's work */
/* tests: the parent can take them as practice, but marks are never saved as the child's */
const ft0=finishTest;
finishTest=function(){if(!AS)return ft0.apply(this,arguments);const c=kid();me=Object.assign({},c,{role:'viewer'});
  try{return ft0.apply(this,arguments)}finally{if(AS)me=kid()}};
const lg0=log;log=function(){if(AS)return;return lg0.apply(this,arguments)};
const pr0=vPremium;
vPremium=function(){if(!AS)return pr0();const c=kid();
  return `${topBar('Premium','')}<div class="pad"><div class="card">${hasPremium(c)?first(c.name)+' already has '+(c.fullFree?'full access':'premium until '+c.premiumUntil)+'.':'To open premium for '+first(c.name)+', pay by Zaad from '+first(c.name)+'’s own app, or ask the teacher.'}</div></div>${navbar()}`};

const css=document.createElement('style');
css.textContent=`#cvbar{position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:480px;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#FF7A45;color:#fff;font-size:14px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.15)}
#cvbar button{border:0;border-radius:999px;background:#fff;color:#C2410C;font-weight:900;padding:7px 12px;font-size:13px;white-space:nowrap}
body.cview #app{padding-top:46px}body.cview .topbar,body.cview .examtop{top:46px}body:has(#bfs) #cvbar{display:none}.cvopen{background:#FF7A45!important}`;
document.head.appendChild(css);
})();
