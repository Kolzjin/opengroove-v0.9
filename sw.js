// OpenGroove service worker: cache-first, works offline after the first visit.
// The cache name carries the SHA-256 of index.html, so shipping a new build replaces the old cache.
const CACHE = 'opengroove-v0.9-14f14ec4ecbd8b087b4ec08fa68b4e14c0f586914f38c62eadbd2d3cdb7fcd9a';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    })).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())
  );
});
