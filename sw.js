const PREFIX='moba-photo-shell:'+self.registration.scope+':';
const CACHE=PREFIX+'v0.4';
const BASE=new URL('./',self.location.href);
const INDEX=new URL('index.html',BASE).href;
const ASSETS=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>new URL(x,BASE).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));const page=await c.match(INDEX);if(!page||!(await page.text()).includes('Ver.0.4 / TEST'))throw new Error('Shell version mismatch');})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const k of await caches.keys()){if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);}await self.clients.claim();})());});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;if(req.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL(INDEX).pathname)){event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(INDEX)||fetch(req);})());return;}if(ASSETS.includes(u.href))event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(req)||fetch(req);})());});
