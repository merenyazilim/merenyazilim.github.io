const C = 'msf-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('msf-') && x !== C).map((x) => caches.delete(x)))).then(() => clients.claim())));
// Network first for the app's own files, saved copy when offline. Messages and accounts are never cached here.
self.addEventListener('fetch', (e) => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(C).then((x) => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request).then((r) => r || Response.error()))); });
