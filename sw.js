// Caché básico para que la app abra rápido y funcione con mala señal.
const CACHE = 'explora-gye-v1';
const CORE = ['./', 'index.html', 'support.js', 'image-slot.js', '.image-slots.state.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png',
  'assets/mundi-amor.png', 'assets/mundi-curioso.png', 'assets/mundi-emocionado.png', 'assets/mundi-feliz.png',
  'assets/mundi-pensativo.png', 'assets/mundi-rie.png', 'assets/mundi-saludando.png', 'assets/mundi-sorprendido.png',
  'photos/cerro.jpg', 'photos/historico.jpg', 'photos/jardines.jpg', 'photos/penas.jpg', 'photos/perla.jpg',
  'photos/rotonda.jpg', 'photos/salado.jpg', 'photos/seminario.jpg', 'photos/torre.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && (new URL(e.request.url).origin === location.origin || /unpkg\.com|fonts\.(googleapis|gstatic)\.com/.test(e.request.url))) {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => hit)));
});
