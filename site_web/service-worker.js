const CACHE_NAME='v20250908093459';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event); self.skipWaiting() => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request).catch(() => caches.match('./index.html')))
  );
});

self.addEventListener('fetch', function(event){
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')){
    event.respondWith(
      fetch(event.request).then(r=>{ const copy=r.clone(); caches.open(CACHE_NAME).then(c=>c.put(event.request, copy)); return r; })
      .catch(()=>caches.match(event.request))
    );
  }
});
