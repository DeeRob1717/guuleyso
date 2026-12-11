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

/* ---- log in / register / admin setup ---- */
login=async function(p,w){
  if(busy)return; p=(p||'').trim(); if(!p||!w){toast('Type your phone number and password');return}
  busy=true; let st; try{st=await rpc('app_login',{p,w})}catch(e){busy=false;netErr();return} busy=false;
  if(!st||st.error){toast('Wrong phone number or password');return}
  const u=st.users.find(x=>x.phone===st.me);
  if(!roleOK(u)){rpc('app_logout',{tok:st.token}).catch(()=>{});return}
  setToken(st.token); apply(st); go(home(me),{tab:'overview'});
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
  setToken(st.token); apply(st); toast('Account created'); go(home(me));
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
  setToken(st.token); apply(st); toast('Admin account ready'); go('admin',{tab:'overview'});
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
logout=function(){if(token)rpc('app_logout',{tok:token}).catch(()=>{});setToken(null);stopTest();wipe();go('welcome')};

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


/* ---- "Install app" button ---- */
let dp=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;if(V.view==='welcome'||V.view==='home'||V.view==='parent')render()});
addEventListener('appinstalled',()=>{dp=null;toast('Installed! Open Guuleyso from your home screen.');render()});
window.installApp=async function(){
  if(dp){dp.prompt();const r=await dp.userChoice;dp=null;render();return}
  toast(ios?'Tap Share, then “Add to Home Screen”':'Tap ⋮ (top right), then “Install app” or “Add to Home screen”');
};
function installBox(){
  if(standalone())return '';
  const how=ios?'In Safari tap <b>Share</b> → <b>Add to Home Screen</b>.':'Or tap <b>⋮</b> (top right) → <b>Install app</b> / <b>Add to Home screen</b>.';
  return `<div class="instbox"><button class="btn big" onclick="installApp()">📲 Install the app on this phone</button><p class="small">${dp?'It will appear on your home screen like any other app.':how}</p></div>`;
}
const vw=vWelcome;vWelcome=function(){return vw().replace(/<\/div>\s*$/,installBox()+'</div>')};

/* ---- keep data fresh ---- */
async function refresh(){
  if(!token)return; let st; try{st=await rpc('app_state',{tok:token})}catch(e){return}
  if(st&&st.error==='session'){setToken(null);wipe();go('welcome');return}
  const a=document.activeElement;const typing=a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName);
  apply(st); if(!typing&&!test&&me)render();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
setInterval(()=>{if(document.visibilityState==='visible'&&me&&me.role!=='student')refresh()},45000);

/* ---- start ---- */
try{if(localStorage.getItem('guuleyso_visit')!==today()){localStorage.setItem('guuleyso_visit',today());rpc('app_visit').catch(()=>{})}}catch(e){}
if(token){
  const u=S.users.find(x=>x.phone===S._me);
  if(u){me=u;V={view:home(u),tab:'overview'}}
  refresh().then(()=>{if(me&&V.view==='welcome')go(home(me),{tab:'overview'})});
}else{
  if(S.users.length)wipe();
  rpc('app_public').then(st=>{if(st){apply(st);}}).catch(()=>{});
}
})();
