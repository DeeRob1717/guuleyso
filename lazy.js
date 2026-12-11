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
  <p class="small">Parent? Use the <a href="/parent">Parents app</a>.</p></div>`};
}
if(MODE==='parent'){
  vWelcome=function(){return `<div class="welcome"><div class="logo">${LOGO}</div><h1>Guuleyso Waalid</h1><p>Follow your child’s daily study, scores and premium status.</p>
  <button class="btn big" onclick="go('login')">Log in</button><button class="btn big light" onclick="go('register')">Create a parent account</button></div>`};
  const r0=vRegister;vRegister=function(){return r0().replace('<option value="student">Student</option><option value="parent">Parent</option>','<option value="parent">Parent</option>').replace('id="fc"','id="fc" style="display:none"').replace('id="cc" style="display:none"','id="cc"')};
}
if(MODE==='admin'){
  const OWNER_HASH='8859b6970e34fe185743979a0e1bb54b5d21db6a83d2ecb1e6db9bf7c800ea1e';
  const hasAdmin=()=>S.users.some(u=>u.role==='admin');
  vWelcome=function(){
    if(!hasAdmin())return `<div class="welcome"><div class="logo">${LOGO}</div><h1>Guuleyso Admin</h1><p>First time on this phone? Set up your administrator account.</p>
    <div class="pad" style="text-align:left"><label>Owner key<input id="ok" autocomplete="off" placeholder="GUUL-...."></label><label>Your name<input id="an"></label><label>Phone number<input id="ap" inputmode="tel" placeholder="063..."></label><label>Choose a password<input id="aw" type="password"></label>
    <button class="btn big" onclick="setupAdmin()">Set up admin</button></div></div>`;
    return `<div class="welcome"><div class="logo">${LOGO}</div><h1>Guuleyso Admin</h1><p>Manage students, Zaad payments, premium topics and settings.</p>
    <button class="btn big" onclick="go('login')">Log in</button></div>`};
  vRegister=vWelcome;
  window.setupAdmin=async function(){
    const k=$('#ok').value.trim().toUpperCase(),n=$('#an').value.trim(),p=$('#ap').value.trim(),w=$('#aw').value;
    if(!k||!n||!p||!w){toast('Please fill in every box');return}
    if(w.length<6){toast('Use a password of at least 6 characters');return}
    let h='';try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(k));h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){}
    if(h!==OWNER_HASH){toast('Wrong owner key');return}
    if(user(p)){toast('This phone number already has an account');return}
    const u={name:n,phone:p,pass:w,role:'admin',joined:today()};S.users.push(u);save();me=u;toast('Admin account ready');go('admin')};
}
const l0=login;login=function(p,w){
  const u=user((p||'').trim());
  if(u&&u.pass===w){
    if(MODE==='admin'&&u.role!=='admin'){toast('This app is for the administrator only');return}
    if(MODE==='parent'&&u.role!=='parent'){toast('This is the Parents app. Students use the main app.');return}
    if(MODE==='student'&&u.role==='admin'){toast('Please use the Admin app');return}
  }
  l0(p,w)};

/* ---- offline cache ---- */
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
})();
