// Pinnacle Service Worker — v1.0.0
const CACHE = 'pinnacle-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// Install — cache core assets
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — serve from cache, fall back to network
self.addEventListener('fetch', e => {
  // Skip Stripe and non-GET requests
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('stripe.com')) return;

  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(response => {
        // Cache successful HTML/CSS/JS/image responses
        if (response.ok && ['text/html','text/css','application/javascript','image/'].some(t => response.headers.get('content-type')?.includes(t))) {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, clone));
        }
        return response;
      });
    }).catch(() => {
      // Offline fallback — serve index.html for navigation requests
      if (e.request.mode === 'navigate') return caches.match('/index.html');
    })
  );
});
