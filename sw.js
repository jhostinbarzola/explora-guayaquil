// Explora Guayaquil — service worker
// Páginas y código: primero la red (siempre la versión más nueva) y, sin señal, la copia guardada.
// Imágenes: primero la copia guardada, para que abra rápido.
const CACHE = 'explora-gye-v4';
const CORE = ['./', 'index.html', 'support.js', 'image-slot.js', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // mapas, fuentes y librerías externas: sin tocar
  const isImage = /\.(png|jpe?g|webp|svg)$/i.test(url.pathname);
  if (isImage) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; })));
    return;
  }
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; })
    .catch(() => caches.match(req).then(hit => hit || caches.match('index.html'))));
});
