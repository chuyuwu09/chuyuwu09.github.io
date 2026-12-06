const CACHE = "jitsumu-static-a6ecc5b1";
const ASSETS = ["./","./assets/index-BwFQVtQJ.js","./assets/base64-js-CjlJLvOI.js","./assets/lib-CnI3FE5P.js","./assets/lib-tYjXNQhb.js","./assets/index-DcLqKzDk.css"];
self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (event) => event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('jitsumu-static-') && key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const allowed = ASSETS.map((path) => new URL(path, self.registration.scope).href);
  if (url.origin !== self.location.origin || url.search || !allowed.includes(url.href)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
  } else {
    event.respondWith(caches.match(event.request).then((hit) => hit || fetch(event.request)));
  }
});