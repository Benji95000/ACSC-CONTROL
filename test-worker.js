const CACHE = "acsc-test-retour-v1";
const PAGE = new URL("./test-esp32.html", self.location.href).href;
self.addEventListener("install", event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await cache.add(new Request(PAGE, {cache:"reload"}));
        await self.skipWaiting();
    })());
});
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET" || event.request.mode !== "navigate" || event.request.url.split("#")[0] !== PAGE) return;
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        return (await cache.match(PAGE)) || fetch(event.request);
    })());
});
