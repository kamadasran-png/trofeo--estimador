const CACHE_NAME = 'jh-cazascore-v24';
const APP_SHELL = ['./', './index.html', './styles.css', './app.js', './ciervo-engine.js', './other-species-engine.js', './manifest.webmanifest', './icon.svg', './logo-pjhunters.png', './logo-cazascore.svg', './favicon.svg', './cazascore-ciervo-berreando.jpg', './cazascore-horizontal.svg', './cazascore-monochrome.svg', './brand/README.md', './guides/ciervo.svg', './guides/jabali.svg', './guides/montes.svg', './guides/gamo.svg', './guides/muflon.svg', './guides/arrui.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && (response.ok || response.type === 'opaque') && (new URL(event.request.url).origin === self.location.origin || event.request.destination === 'image')) {
      const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
