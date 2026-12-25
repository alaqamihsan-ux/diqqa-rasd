// الشبكة أولاً ليحصل الجميع على آخر نسخة، والمحفوظ عند انقطاع الإنترنت
const C='dqrasd-1.0.3',A=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dqrasd-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const k=e.request.mode==='navigate'?'./':e.request;
 e.respondWith((e.request.mode==='navigate'?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
