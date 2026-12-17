/* NIGHT SHIFT 12-Day Free Demo Service Worker v15.18 (fix Day 12 final event freeze + demo telemetry). */
const CACHE = 'ns-demo-v15-18';
const ASSETS = ['./', './index.html', './data.js?v=demo-15.18', './icons_titles.jpg', './clients_pc98.jpg?v=15.7', './clash.woff2', './manifest.webmanifest', './icon-192.png', './support_qr.png'];
const STATIC_RE = /\.(?:woff2|jpg|jpeg|png|webp|svg|ico)$/i;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      Promise.all(ASSETS.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (r && r.ok) return cache.put(u, r); }).catch(() => {})))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (STATIC_RE.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE).then(cache =>
        cache.match(req, { ignoreSearch: true }).then(cached => {
          const net = fetch(req).then(res => {
            if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
            return res;
          }).catch(() => cached);
          return cached || net;
        })
      )
    );
    return;
  }

  // HTML, JS, manifest: always check network fresh (cache:'no-cache'), fallback to exact cache only when offline
  event.respondWith(
    caches.open(CACHE).then(cache =>
      fetch(req, { cache: 'no-cache' }).then(res => {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      }).catch(() => cache.match(req))
    )
  );
});
