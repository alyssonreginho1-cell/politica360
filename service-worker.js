const CACHE_NAME = 'politica360-shell-v2';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/icon-512.png', '/politica-editorial.html', '/privacidade.html'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
// Rede primeiro; cache: 'no-cache' faz o navegador revalidar com o servidor a cada acesso,
// então uma versão nova do site aparece na hora (sem esperar o cache de ~10 min do GitHub Pages).
self.addEventListener('fetch', event => { const req = event.request; if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; event.respondWith(fetch(req, { cache: 'no-cache' }).then(response => { if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(req, copy)); } return response; }).catch(() => caches.match(req).then(cached => cached || caches.match('/index.html')))); });
