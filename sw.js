/* newest page when online, saved copy when not */
const NAME='omkar-5',CORE=['./','index.html','work.html','saarthi.html','main.css','tools.html','templates.html','posts.html','certificates.html','break.html','resume.html','site.css','site.js','chess.js','games.js','manifest.webmanifest','assets/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('omkar-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(a=>{if(a.ok||a.type==='opaque'){const c=a.clone();e.waitUntil(caches.open(NAME).then(s=>s.put(r,c)))}return a})));return}
if(u.origin!==location.origin)return;
e.respondWith(fetch(r).then(a=>{if(a.status===200){const c=a.clone();u.search='';u.hash='';e.waitUntil(caches.open(NAME).then(s=>s.put(u.href,c)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
