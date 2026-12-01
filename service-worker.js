const CACHE_NAME = "acsc-control-v0.13";

const FILES_TO_CACHE = [
    "./index.html",
    "./style.css",
    "./app.js",
    "./logo.png",
    "./icon-192.png",
    "./icon-512.png",
    "./manifest.json"
];

// Installation et sauvegarde des fichiers
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

// Suppression des anciennes versions du cache
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key =>
                        key.startsWith("acsc-control-") &&
                        key !== CACHE_NAME
                    )
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Fonctionnement avec ou sans connexion
self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);

    if (request.method !== "GET") return;
    if (url.origin !== self.location.origin) return;

    const appFiles = FILES_TO_CACHE.map(file =>
        new URL(file, self.registration.scope).href
    );

    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request).catch(() =>
                caches.match(
                    new URL("./index.html",
                        self.registration.scope).href
                )
            )
        );
        return;
    }

    if (!appFiles.includes(url.href)) return;

    event.respondWith(
        caches.match(request).then(response =>
            response || fetch(request)
        )
    );
});