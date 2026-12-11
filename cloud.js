/* ===== Guuleyso online database (Supabase): one shared set of accounts, payments and progress ===== */
(function(){
const MODE=window.APP_MODE||'student';
const URL='https://yafwykrigtilnfzjmpby.supabase.co/rest/v1/rpc/';
const KEYH='sb_publishable_OsPkdH7ksJCsMq9JbN29Gg_-4Wc5SzT';
const TK='guuleyso_token_'+MODE;
let token=null; try{token=localStorage.getItem(TK)}catch(e){}
let busy=false;

async function rpc(fn,args){
  const r=await fetch(URL+fn,{method:'POST',headers:{'apikey':KEYH,'Content-Type':'application/json'},body:JSON.stringify(args||{})});
  if(!r.ok)throw new Error('server '+r.status);
  const t=await r.text(); return t?JSON.parse(t):null;
}
function netErr(){toast('No internet connection. Please try again.')}
function setToken(t){token=t;try{t?localStorage.setItem(TK,t):localStorage.removeItem(TK)}catch(e){}}

function apply(st){
  if(!st||st.error)return false;
  const keepLocal={};for(const k in S.edits)if(k.startsWith('last:'))keepLocal[k]=S.edits[k];
  if(st.settings)S.settings=st.settings;
  if(st.premium)S.premium=st.premium;
  if(st.edits)S.edits=Object.assign({},st.edits,keepLocal);
  if(st.users){S.users=st.users;S.payments=st.payments||[];S.activity=st.activity||[];S.attempts=st.attempts||[];S.visits=st.visits||{};}
  if(st.me)S._me=st.me;
  save();
  if(st.me)me=user(st.me)||null;
  return true;
}
function home(u){return u.role==='admin'?'admin':u.role==='parent'?'parent':'home'}
function roleOK(u){
  if(MODE==='admin'&&u.role!=='admin'){toast('This app is for the administrator only');return false}
  if(MODE==='parent'&&u.role!=='parent'){toast('This is the Parents app. Students use the main Guuleyso app.');return false}
  if(MODE==='student'&&u.role!=='student'){toast(u.role==='admin'?'Please use the Admin app':'Please use the Parents app');return false}
  return true;
}
function wipe(){S=seed();save();me=null}

const render0=render;render=function(){if(V.view==='loading'){document.getElementById('app').innerHTML='<div class="welcome"><div class="logo"><img src="img/logo-'+MODE+'.webp" alt="" width="110" height="110"></div><div class="lz"><div class="lzspin"></div><p>Opening your account…</p><p class="small"><a href="#" onclick="logout();return false">Log out</a></p></div></div>';return}render0()};
/* ---- log in / register / admin setup ---- */
login=async function(p,w){
  if(busy)return; p=(p||'').trim(); if(!p||!w){toast('Type your phone number and password');return}
  busy=true; let st; try{st=await rpc('app_login',{p,w})}catch(e){busy=false;netErr();return} busy=false;
  if(!st||st.error){toast('Wrong phone number or password');return}
  const u=st.users.find(x=>x.phone===st.me);
  if(!roleOK(u)){rpc('app_logout',{tok:st.token}).catch(()=>{});return}
  setToken(st.token); apply(st); keepMe(); go(home(me),{tab:'overview'});
};
register=async function(){
  if(busy)return;
  const r=$('#rr').value,n=$('#rn').value.trim(),p=$('#rp').value.trim(),w=$('#rw').value;
  if(r!=='student'&&r!=='parent')return;
  if(!n||!p||!w){toast('Please fill in every box');return}
  if(w.length<4){toast('Use a password of at least 4 characters');return}
  const args={n,p,w,r,f:r==='student'?+$('#rf').value:null,ch:r==='parent'?$('#rc').value.trim():null,cw:r==='parent'&&$('#rcw')?$('#rcw').value:null};
  busy=true; let st; try{st=await rpc('app_register',args)}catch(e){busy=false;netErr();return} busy=false;
  if(!st||st.error){toast({exists:'This phone number already has an account',child:'Child’s phone number or password is not correct',fill:'Please fill in every box'}[st&&st.error]||'Could not create the account');return}
  setToken(st.token); apply(st); keepMe(); toast('Account created'); go(home(me));
};
if(MODE==='parent'){
  const r1=vRegister;vRegister=function(){return r1().replace('<button class="btn big" onclick="register()">','<label id="cwl">My child’s Guuleyso password<input id="rcw" type="password"></label><p class="small">We ask for your child’s password so that only their real parent can follow them.</p><button class="btn big" onclick="register()">')};
}
window.setupAdmin=async function(){
  if(busy)return;
  const k=$('#ok').value.trim().toUpperCase(),n=$('#an').value.trim(),p=$('#ap').value.trim(),w=$('#aw').value;
  if(!k||!n||!p||!w){toast('Please fill in every box');return}
  if(w.length<6){toast('Use a password of at least 6 characters');return}
  busy=true; let st; try{st=await rpc('app_setup_admin',{k,n,p,w})}catch(e){busy=false;netErr();return} busy=false;
  if(!st||st.error){toast(st&&st.error==='key'?'Wrong owner key':'Please check every box');return}
  setToken(st.token); apply(st); keepMe(); toast('Admin account ready'); go('admin',{tab:'overview'});
};
if(MODE==='admin'){
  const w0=vWelcome;
  vWelcome=function(){
    if(V.setup)return `<div class="welcome"><div class="logo"><img src="img/logo-admin.webp" alt="" width="110" height="110"></div><h1>Guuleyso Admin</h1><p>Set up your administrator account.</p>
    <div class="pad" style="text-align:left"><label>Owner key<input id="ok" autocomplete="off" placeholder="GUUL-...."></label><label>Your name<input id="an"></label><label>Phone number<input id="ap" inputmode="tel" placeholder="063..."></label><label>Choose a password<input id="aw" type="password"></label>
    <button class="btn big" onclick="setupAdmin()">Set up admin</button><p class="small"><a href="#" onclick="go('welcome');return false">Back</a></p></div></div>`;
    return `<div class="welcome"><div class="logo"><img src="img/logo-admin.webp" alt="" width="110" height="110"></div><h1>Guuleyso Admin</h1><p>Manage students, Zaad payments, premium topics and settings.</p>
    <button class="btn big" onclick="go('login')">Log in</button><p class="small">First time? <a href="#" onclick="go('welcome',{setup:1});return false">Set up with your owner key</a></p></div>`};
  vRegister=vWelcome;
}
logout=function(){if(token)rpc('app_logout',{tok:token}).catch(()=>{});setToken(null);stopTest();wipe();keepMe();go('welcome')};

/* ---- student actions ---- */
const log0=log;
log=function(what){
  log0(what);
  if(!token||!me||me.role!=='student')return;
  let att=null;
  if(what.startsWith('Took ')){const a=S.attempts.filter(x=>x.u===me.phone).slice(-1)[0];if(a&&a.d===today()&&'Took '+a.test===what)att={test:a.test,score:a.score,total:a.total}}
  rpc('app_log',{tok:token,wh:what,att}).catch(()=>{});
};
payReq=async function(){
  const tx=$('#tx').value.trim(); if(!tx){toast('Type the transaction number');return}
  let st; try{st=await rpc('app_pay',{tok:token,txn:tx,sender:$('#sp').value.trim()})}catch(e){netErr();return}
  if(!apply(st)){toast('Please log in again');return}
  toast('Sent! The teacher will check it and open premium for you.'); go('home');
};

/* ---- admin actions ---- */
async function admin(act,a,msg){
  let st; try{st=await rpc('app_admin',{tok:token,act,a})}catch(e){netErr();return}
  if(!apply(st)){toast('Please log in again');return}
  if(msg)toast(msg); render();
}
grant=function(p,n){admin('grant',{phone:p,days:n},'Premium given for '+n+' days')};
revoke=function(p){admin('revoke',{phone:p},'Premium removed')};
toggleFree=function(p){admin('free',{phone:p})};
payOK=function(k){const p=S.payments[k];if(p)admin('pay',{id:p.id,status:'approved'},'Approved. Premium open for 30 days.')};
payNo=function(k){const p=S.payments[k];if(p)admin('pay',{id:p.id,status:'rejected'},'Payment rejected')};
setPrem=function(id,v){S.premium[id]=v;admin('prem',{id,v},v?'Topic is now Premium':'Topic is now Free')};
const saveSlide0=saveSlide;
saveSlide=function(tid,i){saveSlide0(tid,i);admin('edit',{key:tid+':'+i,val:S.edits[tid+':'+i]},'Slide saved for every student')};
resetSlide=function(tid,i){admin('edit',{key:tid+':'+i,val:null})};
saveSettings=function(){const s={chances:Math.max(1,+$('#sc').value||3),examDate:$('#sd').value||S.settings.examDate,zaad:$('#sz').value.trim(),price:+$('#sp2').value||30};admin('settings',{settings:s},'Settings saved')};
window.resetPass=function(p){const w=prompt('New password for '+p+' (at least 4 characters)');if(!w)return;if(w.length<4){toast('Too short');return}admin('password',{phone:p,pass:w},'Password changed')};
window.delUser=function(p){if(Date.now()-(window._du||0)<4000&&window._dup===p){admin('delete',{phone:p},'Account deleted')}else{window._du=Date.now();window._dup=p;toast('Tap Delete again to confirm')}};
const vAdmin0=vAdmin;
vAdmin=function(){let h=vAdmin0();
  if((V.tab||'overview')==='users')h=h.replace(/<button class="sm" onclick="grant\('([^']+)',30\)">/g,(m,p)=>`<button class="sm" onclick="resetPass('${p}')">New password</button><button class="sm red" onclick="delUser('${p}')">Delete</button>`+m);
  return h};


/* ---- "Install app" bar (shown on every screen until installed) ---- */
let dp=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
const inapp=/FBAN|FBAV|Instagram|WhatsApp|; wv\)/i.test(navigator.userAgent);
const APPNAME={student:'Guuleyso',parent:'Guuleyso Waalid',admin:'Guuleyso Admin'}[MODE];
const css=document.createElement('style');css.textContent=`
#ib{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:10px 10px 10px 12px;box-shadow:0 6px 24px rgba(10,60,30,.18);border:1px solid #E3F1E8;max-width:520px;margin:0 auto;font-family:inherit}
#ib img{width:44px;height:44px;border-radius:12px;flex:none}
#ib .t{flex:1;min-width:0;line-height:1.2}#ib .t b{display:block;font-size:15px;color:#0F3D24}#ib .t span{font-size:12.5px;color:#5B7266}
#ib .go{border:0;background:#1E9E5A;color:#fff;font-weight:800;font-size:15px;padding:10px 18px;border-radius:999px;cursor:pointer;font-family:inherit}
#ib .x{border:0;background:none;color:#9AB0A3;font-size:20px;line-height:1;padding:4px 2px;cursor:pointer}
body.hasib{padding-bottom:84px}
#ish{position:fixed;inset:0;z-index:60;background:rgba(8,30,18,.45);display:flex;align-items:flex-end;justify-content:center}
#ish .s{background:#fff;width:100%;max-width:520px;border-radius:24px 24px 0 0;padding:22px 20px 26px;font-family:inherit}
#ish h3{margin:0 0 4px;font-size:19px;color:#0F3D24}#ish p{margin:0 0 14px;color:#5B7266;font-size:14px}
#ish ol{margin:0;padding:0;list-style:none;counter-reset:n}#ish li{counter-increment:n;display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #EEF5F0;font-size:15px;color:#173}#ish li span{flex:1;line-height:1.45}
#ish li:before{content:counter(n);flex:none;width:28px;height:28px;border-radius:50%;background:#E6F6EC;color:#1E9E5A;font-weight:800;display:grid;place-items:center}
#ish .k{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 6px;border-radius:8px;background:#F1F5F2;border:1px solid #DCE7E0;font-weight:800;color:#0F3D24}
#ish .ok{margin-top:16px;width:100%;border:0;background:#1E9E5A;color:#fff;font-weight:800;font-size:16px;padding:14px;border-radius:14px;font-family:inherit}`;
document.head.appendChild(css);
function hideBar(){const b=document.getElementById('ib');if(b)b.remove();document.body.classList.remove('hasib')}
function showBar(){
  if(standalone()||(typeof test!=='undefined'&&test)){hideBar();return}
  let snooze=0;try{snooze=+localStorage.getItem('guuleyso_ib_'+MODE)||0}catch(e){}
  if(Date.now()<snooze){hideBar();return}
  if(document.getElementById('ib'))return;
  const b=document.createElement('div');b.id='ib';
  b.innerHTML=`<img src="img/icon-${MODE}-192.png" alt=""><div class="t"><b>Get the ${APPNAME} app</b><span>Opens from your home screen, like any app</span></div><button class="go" onclick="installApp()">Install</button><button class="x" aria-label="Not now" onclick="snoozeBar()">×</button>`;
  document.body.appendChild(b);document.body.classList.add('hasib');
}
window.snoozeBar=function(){try{localStorage.setItem('guuleyso_ib_'+MODE,Date.now()+24*3600e3)}catch(e){}hideBar()};
function sheet(){
  const steps=ios?`<li><span>Tap the <span class="k">⬆︎</span> Share button at the bottom of Safari</span></li><li><span>Scroll down and tap <b>Add to Home Screen</b></span></li><li><span>Tap <b>Add</b></span></li>`
   :inapp?`<li><span>Tap <span class="k">⋮</span> at the top right of this screen</span></li><li><span>Tap <b>Open in Chrome</b></span></li><li><span>In Chrome tap <b>Install</b> at the bottom</span></li>`
   :`<li><span>Tap <span class="k">⋮</span> at the top right of Chrome</span></li><li><span>Tap <b>Add to Home screen</b> (or <b>Install app</b>)</span></li><li><span>Tap <b>Install</b></span></li>`;
  const d=document.createElement('div');d.id='ish';d.onclick=e=>{if(e.target===d)d.remove()};
  d.innerHTML=`<div class="s"><h3>Install ${APPNAME}</h3><p>Three quick steps. The icon will appear on your home screen.</p><ol>${steps}</ol><button class="ok" onclick="this.closest('#ish').remove()">OK</button></div>`;
  document.body.appendChild(d);
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;showBar()});
addEventListener('appinstalled',()=>{dp=null;hideBar();toast('Installed! Open '+APPNAME+' from your home screen.')});
window.installApp=async function(){
  if(dp){const e=dp;dp=null;e.prompt();try{const r=await e.userChoice;if(r.outcome==='accepted'){hideBar();return}}catch(x){}return}
  sheet();
};
const render1=render;render=function(){render1();showBar()};

/* ---- keep data fresh ---- */
const MK='guuleyso_me_'+MODE;
function keepMe(){try{me?localStorage.setItem(MK,JSON.stringify(me)):localStorage.removeItem(MK)}catch(e){}}
let tries=0;
async function refresh(){
  if(!token)return; let st;
  try{st=await rpc('app_state',{tok:token})}catch(e){ if(!me&&tries++<20)setTimeout(refresh,4000); return }
  tries=0;
  if(st&&st.error==='session'){setToken(null);wipe();keepMe();go('welcome');toast('Please log in again');return}
  const a=document.activeElement;const typing=a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName);
  const was=me; apply(st); keepMe();
  if(!was&&me){go(home(me),{tab:'overview'});return}
  if(!typing&&!test&&me)render();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
setInterval(()=>{if(document.visibilityState==='visible'&&me&&me.role!=='student')refresh()},45000);

/* ---- start ---- */
try{if(localStorage.getItem('guuleyso_visit')!==today()){localStorage.setItem('guuleyso_visit',today());rpc('app_visit').catch(()=>{})}}catch(e){}
if(token){
  let u=S.users.find(x=>x.phone===S._me);
  if(!u){try{u=JSON.parse(localStorage.getItem(MK))}catch(e){} if(u&&u.phone){S.users.push(u);S._me=u.phone}else u=null}
  if(u){me=u;V={view:home(u),tab:'overview'}}
  else V={view:'loading'};
  refresh();
}else{
  if(S.users.length)wipe();
  rpc('app_public').then(st=>{if(st)apply(st)}).catch(()=>{});
}
})();
