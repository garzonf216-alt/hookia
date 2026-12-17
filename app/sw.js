// Cache mínima para que la app sea instalable y abra sin conexión.
const C = 'hookia-v21';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'manifest.json', 'icono.png', 'icono.svg', 'config.js', 'catalogo.js']))));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).catch(() => caches.match(e.request))));
