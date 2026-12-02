importScripts("./version.js");

const CACHE_NAME = "acsc-control-v" + APP_VERSION;

const FILES_TO_CACHE = [
    "./index.html",
    "./style.css",
    "./version.js",
    "./app.js",
    "./connection.js",
    "./synchronisation.js",
    "./logo.png",
    "./icon-192.png",
    "./icon-512.png",
    "./manifest.json",
    "./pwa-tools.js",
    "./share-qr.png"
];

// Installation et sauvegarde des fichiers actualisés
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache =>
            cache.addAll(FILES_TO_CACHE.map(file =>
                new Request(new URL(file, self.registration.scope), {
                    cache: "reload"
                })
            ))
        )
    );
});

// Activation après fermeture des clients de l'ancienne version
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.filter(key =>
                    key.startsWith("acsc-control-") &&
                    key !== CACHE_NAME
                ).map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Fonctionnement avec ou sans connexion
self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);
    const scope = self.registration.scope;
    const indexURL = new URL("./index.html", scope).href;

    if (request.method !== "GET") return;
    if (url.origin !== self.location.origin) return;
    if (!url.href.startsWith(scope)) return;

    const appFiles = FILES_TO_CACHE.map(file =>
        new URL(file, scope).href
    );

    if (request.mode === "navigate" &&
        (url.pathname === new URL(scope).pathname ||
         url.pathname === new URL(indexURL).pathname)) {
        event.respondWith(
            caches.open(CACHE_NAME).then(cache =>
                cache.match(indexURL).then(response =>
                    response || fetch(request)
                )
            )
        );
        return;
    }

    if (!appFiles.includes(url.href)) return;

    event.respondWith(
        caches.open(CACHE_NAME).then(cache =>
            cache.match(request).then(response =>
                response || fetch(request)
            )
        )
    );
});
