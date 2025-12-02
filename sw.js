const CACHE_NAME = 'pwa-cache-v2'; 
const urlsToCache = [
    './',                 
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './offline.html',
    './images/icons/icon-baru-192.png' 
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log("Membuka cache baru...");
            return cache.addAll(urlsToCache);
        })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    if (cache !== CACHE_NAME) {
                        console.log("Menghapus cache lama:", cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request).catch(() => caches.match('./offline.html'));
        })
    );
});