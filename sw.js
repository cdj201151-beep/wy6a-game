const CACHE = 'wy6a-v1.0.0';
const ASSETS = ['./', './index.html', './data.js', './version.json', './manifest.json', './favicon.ico', './icons/icon-192x192.png', './icons/icon-512x512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(()=>{})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.indexOf('version.json') >= 0) {
    e.respondWith(fetch(e.request).catch(() => caches.match('./version.json')));
    return;
  }
  e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(x => x.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match('./index.html'))));
});
