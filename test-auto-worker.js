const CACHE='acsc-auto-test-v1';
const PAGE=new URL('./test-auto.html',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.add(new Request(PAGE,{cache:'reload'}));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.mode==='navigate'&&e.request.url.split('#')[0]===PAGE)e.respondWith(caches.open(CACHE).then(async c=>(await c.match(PAGE))||fetch(e.request)));});
