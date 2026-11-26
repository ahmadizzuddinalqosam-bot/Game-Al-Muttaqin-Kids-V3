// Al Muttaqin Kids V5.5 — Smart Offline PWA Service Worker
const CACHE_NAME = 'al-muttaqin-kids-v5.5-cache';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/badge-biji-subur.jpg",
  "./assets/badge-musholla.jpg",
  "./assets/badge-rumah.jpg",
  "./assets/badge-taman.jpg",
  "./assets/bin-ibadah.jpg",
  "./assets/bin-kebersihan.jpg",
  "./assets/chr-abi.jpg",
  "./assets/chr-alqosam.jpg",
  "./assets/chr-umi.jpg",
  "./assets/chr-zahra.jpg",
  "./assets/hero-keluarga.jpg",
  "./assets/icon-512.png",
  "./assets/loc-musholla.jpg",
  "./assets/loc-rumah.jpg",
  "./assets/loc-studio.jpg",
  "./assets/loc-taman.jpg",
  "./assets/logo-reverse.png",
  "./assets/logo.png",
  "./assets/prop-alat-sholat.jpg",
  "./assets/prop-bola.jpg",
  "./assets/prop-buku-cerita.jpg",
  "./assets/prop-kendi-air.jpg",
  "./assets/prop-mushaf.jpg",
  "./assets/prop-piring-rapi.jpg",
  "./assets/prop-rak-sandal.jpg",
  "./assets/prop-sajadah.jpg",
  "./assets/prop-salam-rumah.jpg",
  "./assets/prop-siram-tanaman.jpg",
  "./assets/prop-tas-buku.jpg",
  "./assets/prop-tempat-sampah.jpg",
  "./assets/prop-tempat-tidur.jpg",
  "./assets/ui-biji.jpg",
  "./assets/ui-medali.jpg",
  "./assets/ui-piala.jpg",
  "./assets/world-map.jpg"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isTrustedCdn = /(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);
  if (!isSameOrigin && !isTrustedCdn) return;

  // Network-First for HTML navigation so GitHub Pages updates appear immediately!
  const isHtml = event.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  if (isSameOrigin && isHtml) {
    event.respondWith(
      fetch(event.request).then(resp => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() => caches.match(event.request).then(c => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-First for static assets & Three.js/Google Fonts CDN
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        if (resp && (resp.status === 200 || resp.type === 'opaque')) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() => cached);
    })
  );
});
