const CACHE_VERSION = 'lpb-offline-v3';
const SHELL_CACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/logos/logo-gold-light.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(SHELL_CACHE).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

const CACHEABLE_DESTINATIONS = new Set(['style', 'script', 'image', 'font', 'manifest']);
const CACHEABLE_PATH_RE = /\/assets\/(images|hover|logos|models|.*?\.(js|css|webp|png|jpg|glb|woff2?))$/i;

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (request.headers.has('range')) return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFonts =
    url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com';

  if (!isSameOrigin && !isGoogleFonts) return;

  // Navigation requests (HTML pages): Stale-While-Revalidate + offline fallback to cached shell
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached =
          (await cache.match(request)) ||
          (await cache.match('./index.html')) ||
          (await cache.match('./'));

        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok && response.status === 200) {
              void cache.put(request, response.clone());
              void cache.put('./index.html', response.clone());
            }
            return response;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }
        const netRes = await networkFetch;
        return netRes || Response.error();
      })
    );
    return;
  }

  // Static images, WebP animations, GLB 3D models, CSS/JS chunks, fonts: Stale-While-Revalidate
  const isStaticAsset =
    CACHEABLE_DESTINATIONS.has(request.destination) ||
    (isSameOrigin && CACHEABLE_PATH_RE.test(url.pathname));

  if (isStaticAsset && !url.pathname.endsWith('.mp4')) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok && response.status === 200) {
              void cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        const netRes = await networkPromise;
        return netRes || Response.error();
      })
    );
  }
});
