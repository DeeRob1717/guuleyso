/* ===== Fast start: subject files load in the background, app modes, offline cache ===== */
(function(){
const MODE=window.APP_MODE||'student';
const FILES=['eng','phy','bio','che','his','geo'];
const SUBJ_RX=/english|physics|biology|chemistry|history|geography/;
let done=false, waiting=false;
const baseRender=render;
const loadingHTML='<div class="lz"><div class="lzspin"></div><p>Loading lessons…</p></div>';
render=function(){
  if(!done&&SUBJ_RX.test(JSON.stringify(V))){waiting=true;document.getElementById('app').innerHTML=loadingHTML;return}
  try{baseRender()}catch(e){if(!done){waiting=true;document.getElementById('app').innerHTML=loadingHTML}else throw e}
};
function loadAll(){
  let left=FILES.length;
  FILES.forEach(f=>{const s=document.createElement('script');s.src=f+'.js?v='+(window.APP_VER||1);s.async=false;
    s.onload=s.onerror=()=>{if(--left===0){done=true;
      const a=document.activeElement;const typing=a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName);
      if(waiting||(!typing&&['home','tests','progress','admin'].includes(V.view)))baseRender();waiting=false}};
    document.body.appendChild(s)});
}
if('requestIdleCallback' in window)requestIdleCallback(loadAll,{timeout:600});else setTimeout(loadAll,50);

/* ---- separate apps: student (/), parents (/parent), admin (/admin) ---- */
const LOGO='<img src="img/logo-'+MODE+'.webp" alt="" width="110" height="110">';
if(MODE==='student'){
  vWelcome=function(){return `<div class="welcome"><div class="logo">${LOGO}</div><h1>Guuleyso</h1><p><b>Pass your national exam!</b> Easy notes, real past-paper questions and prediction exams for Somaliland secondary students.</p>
  <button class="btn big" onclick="go('login')">Log in</button><button class="btn big light" onclick="go('register')">Create an account</button>
  <div class="demo"><div class="dl">Try the demo account:</div><button onclick="demo('0634000001','1234')">Student (Form 1)</button></div>
  <p class="small">Parent? Use the <a href="/parent">Parents app</a>.</p></div>`};
}
if(MODE==='parent'){
  vWelcome=function(){return `<div class="welcome"><div class="logo">${LOGO}</div><h1>Guuleyso Waalid</h1><p>Follow your child’s daily study, scores and premium status.</p>
  <button class="btn big" onclick="go('login')">Log in</button><button class="btn big light" onclick="go('register')">Create a parent account</button>
  <div class="demo"><div class="dl">Try the demo account:</div><button onclick="demo('0634000009','1234')">Parent</button></div></div>`};
  const r0=vRegister;vRegister=function(){return r0().replace('<option value="student">Student</option><option value="parent">Parent</option>','<option value="parent">Parent</option>').replace('id="fc"','id="fc" style="display:none"').replace('id="cc" style="display:none"','id="cc"')};
}
if(MODE==='admin'){
  vWelcome=function(){return `<div class="welcome"><div class="logo">${LOGO}</div><h1>Guuleyso Admin</h1><p>Manage students, Zaad payments, premium topics and settings.</p>
  <button class="btn big" onclick="go('login')">Log in</button></div>`};
  vRegister=vWelcome;
}
const l0=login;login=function(p,w){
  const u=user((p||'').trim());
  if(u&&u.pass===w){
    if(MODE==='admin'&&u.role!=='admin'){toast('This app is for the administrator only');return}
    if(MODE==='parent'&&u.role!=='parent'){toast('This is the Parents app. Students use the main app.');return}
    if(MODE==='student'&&u.role==='admin'){toast('Please use the Admin app');return}
  }
  l0(p,w)};
window.demo=function(p,w){login(p,w)};

/* ---- offline cache ---- */
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
})();
