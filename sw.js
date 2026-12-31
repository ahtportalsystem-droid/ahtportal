// AHT portal shell only. Never caches other apps, records, or authentication.
const CACHE='aht-portal-shell-2027-r4';
const ROOT=new URL('./',self.location.href);
const FILES=['./','./index.html','./manifest.webmanifest','./assets/wallpaper.png','./ACUTE_Original_192.png','./ACUTE_Original_512.png','./task.html','./task.webmanifest','./ACUTE_Task_512.png','./assets/IHR_192.png','./assets/FPA_192.png','./assets/TASK_192.png','./assets/QCM_192.png','./assets/TSC_192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('aht-portal-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(u.pathname===new URL('./task.html',ROOT).pathname?'./task.html':'./index.html')));return;}if(FILES.some(f=>new URL(f,ROOT).href===u.href)){e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(e.request)));}});

