const C='e8-radio-v14',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('e8-radio')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Network first cho vỏ app; stream (khác origin) không đi qua cache
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
