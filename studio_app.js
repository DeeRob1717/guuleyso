/* ===== Guuleyso Studio content in the app: slides and video lessons published by Guuleyso Studio (studio_data.js) ===== */
(function(){
const S=window.STUDIO||{topics:{},news:[]};
function insertMeta(subj,st,tid){
  const meta={id:tid,form:st.form,title:st.title,ready:false,premiumDefault:false};
  let at=-1;subj.topics.forEach((t,i)=>{if(t.form<=st.form)at=i});
  subj.topics.splice(at+1,0,meta);return meta;
}
function apply(){
  for(const [tid,st] of Object.entries(S.topics||{})){
    const subj=SUBJECTS.find(s=>s.id===st.subject);if(!subj)continue;
    let meta=subj.topics.find(t=>t.id===tid)||insertMeta(subj,st,tid);
    const img=(st.slides||[]).map(s=>({t:s.t,img:s.img,pv:s.pv,notes:[],exam:[],studio:1}));
    let T=TOPICS[tid];
    if(T){
      if(img.length){
        const keep=T.slides.filter(s=>s.qslide||s.kwslide);
        T.slides=img.concat(keep);
        T.slides.forEach((s,i)=>(s.exam||[]).forEach(id=>{if(Q[id])Q[id].slide=i}));
        T.tmp=false;T.soon=false;
        T.intro=`<b>${img.length} slides</b> for this topic. Tap a slide to see it full screen (turn your phone sideways). Swipe left or right to move between slides.`;
      }
    }else{
      meta.ready=true;
      const num=subj.topics.filter(t=>t.form===meta.form).indexOf(meta)+1;
      T=TOPICS[tid]={subject:subj.id,form:meta.form,num,title:meta.title,intro:`<b>${img.length} slides</b> for this topic. Tap a slide to see it full screen.`,keywords:[],slides:img.length?img:[{t:'Video lesson',notes:['Watch the video lesson for this topic.'],exam:[]}]};
    }
    meta.ready=true;
    if(st.video)T.video=st.video;
  }
}
try{apply()}catch(e){console.error('studio apply',e)}
window.STUDIO_APPLIED=true;

/* ---- "Watch the video lesson" on the topic page ---- */
const mm=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const vt=vTopic;vTopic=function(){let h=vt();const T=TOPICS[V.tid];
  if(T&&T.video){const b=`<button class="btn big vidbtn" onclick="openVideo('${V.tid}')">▶ Watch the video lesson${T.video.dur?' ('+mm(T.video.dur)+')':''}</button>`;
    h=h.replace(/(<button class="btn big"[^>]*onclick="openSlides\()/,b+'$1')}
  return h};
window.openVideo=function(tid){const {t}=topicById(tid);if(!canOpen(t)){go('premium',{want:tid});return}go('video',{tid})};
function vVideo(){const T=TOPICS[V.tid],v=T.video;const sname=(SUBJECTS.find(s=>s.id===T.subject)||{}).name||'';
  return `<div class="sviewer"><div class="topbar dark"><button class="iconbtn" onclick="go('topic',{tid:'${V.tid}'})" aria-label="Back">${si('back')}</button><div class="tt"><div class="sub">${sname} · Form ${T.form} · Video lesson</div><div class="ttl">${esc(T.title)}</div></div></div>
  <div class="vwrap"><video id="gvid" controls playsinline preload="metadata" ${v.poster?`poster="${v.poster}"`:''} src="${v.src}">${v.vtt?`<track kind="captions" srclang="en" label="English" src="${v.vtt}" default>`:''}</video></div>
  <div class="pad"><p class="small" style="color:#cfe9dc">Tip: turn your phone sideways for full screen. Captions can be switched on or off in the player.</p>
  <button class="btn big" onclick="openSlides('${V.tid}',0)">Open the slides</button>${TOPIC_TEST[V.tid]?`<button class="btn big gold" onclick="startTest('topic','${V.tid}')">Take the end-of-topic test</button>`:''}</div></div>${navbar()}`}
const st=document.createElement('style');st.textContent='.vwrap{margin:10px 12px;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:16/9}.vwrap video{width:100%;height:100%;display:block;background:#000}.vidbtn{background:#0D7B72}';document.head.appendChild(st);
const r0=render;render=function(){if(V.view==='video'&&me&&TOPICS[V.tid]&&TOPICS[V.tid].video){document.getElementById('app').innerHTML=vVideo();hook();return}r0.apply(this,arguments)};
function hook(){const el=document.getElementById('gvid');if(!el)return;const tid=V.tid,seen=new Set();
  el.addEventListener('play',()=>{if(!seen.has('start')){seen.add('start');window.gTrack&&gTrack('video',tid+' started')}});
  el.addEventListener('timeupdate',()=>{if(!el.duration)return;const p=el.currentTime/el.duration;for(const b of [25,50,75,95]){if(p*100>=b&&!seen.has(b)){seen.add(b);window.gTrack&&gTrack('video',tid+' '+(b===95?'finished':b+'%'))}}});
}
/* ---- "What's new" banner for students ---- */
const hv=window.vHome;if(hv&&(S.news||[]).length){vHome=function(){let h=hv();const n=S.news[S.news.length-1];let seen='';try{seen=localStorage.getItem('gNews')||''}catch(e){}
  if(seen===n.id)return h;const tid=n.tid;
  const ban=`<div class="card" style="background:#E3F3F1;border-left:6px solid #0D7B72;margin:10px 12px" onclick="try{localStorage.setItem('gNews','${n.id}')}catch(e){};${n.video?`openVideo('${tid}')`:`go('topic',{tid:'${tid}'})`}"><b>New:</b> ${esc(n.text)}</div>`;
  return h.replace(/(<div class="pad">)/,ban+'$1')}}
})();
