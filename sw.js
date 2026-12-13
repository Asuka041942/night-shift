/* NIGHT SHIFT Service Worker: Network-First for HTML/JS (fresh updates on 1st load), Cache-First for binary assets. */
const CACHE = 'ns-cache-v13-7';
const ASSETS = ['./', './index.html', './data.js', './icons_titles.jpg', './clash.woff2', './manifest.webmanifest', './icon-192.png', './support_qr.png'];
const STATIC_RE = /\.(?:woff2|jpg|jpeg|png|webp|svg|ico)$/i;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).catch(() => {}));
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

  // Binary static assets: Cache-First with silent refresh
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

  // HTML, JS, manifest: Network-First so new storylines & fixes apply on the very first load, with offline cache fallback
  event.respondWith(
    caches.open(CACHE).then(cache =>
      fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      }).catch(() => cache.match(req, { ignoreSearch: true }))
    )
  );
});
