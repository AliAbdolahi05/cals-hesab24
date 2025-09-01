
const CACHE = 'calc-v1';
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/index.html','/manifest.webmanifest'])));
});
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url);
  if (url.pathname.startsWith('/api/')) return; // don't cache API
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
