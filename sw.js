/* Guuleyso – offline cache. Images: cache first. Code: fresh copy when online, cache when offline. */
const V='guuleyso-v13';
const CORE=['/student','/parent','/admin','/content.js','/content2.js','/app.js','/app2.js','/app3.js','/maths_f1.js','/maths_f2.js','/maths_f3.js','/maths_f4.js','/maths_boards.js','/maths_q.js','/kwc.js','/maths_papers.js','/imgcred.js','/subj.js','/lazy.js','/cloud.js','/eng.js','/phy.js','/bio.js','/che.js','/his.js','/geo.js','/studio_data.js','/studio_app.js','/stats.js','/studio_ui.js','/parentview.js','/img/logo3-student.webp','/img/icon4-student-96.webp','/img/icon4-student-192.png','/img/logo3-parent.webp','/img/icon4-parent-96.webp','/img/icon4-parent-192.png','/img/logo3-admin.webp','/img/icon4-admin-96.webp','/img/icon4-admin-192.png','/manifest-student.webmanifest','/manifest-parent.webmanifest','/manifest-admin.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin){if(/fonts\.(googleapis|gstatic)\.com/.test(u.host))e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));return}
 if(/\.(webp|png|jpg|svg)$/.test(u.pathname)){e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('/student'))));
});
