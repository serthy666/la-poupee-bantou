const CACHE_VERSION = 'lpb-offline-v5';
const SHELL_CACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/logos/logo-gold-light.webp',
  './assets/logos/icon-192.png',
  './assets/logos/apple-touch-icon.png',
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

async function fetchWithRetry(request) {
  try {
    return await fetch(request);
  } catch {
    await new Promise((r) => setTimeout(r, 350));
    try {
      return await fetch(request);
    } catch {
      return null;
    }
  }
}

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
  if (isSameOrigin && url.pathname.endsWith('/sw.js')) return;

  // Navigation requests for HTML pages: Stale-While-Revalidate + offline shell fallback
  const isHtmlNav =
    request.mode === 'navigate' &&
    !/\.(js|css|json|webp|png|jpg|glb|mp4|webmanifest)$/i.test(url.pathname);

  if (isHtmlNav) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached =
          (await cache.match(request)) ||
          (await cache.match('./index.html')) ||
          (await cache.match('./'));

        const networkFetch = fetchWithRetry(request).then((response) => {
          if (response && response.ok && response.status === 200) {
            void cache.put(request, response.clone());
            void cache.put('./index.html', response.clone());
          }
          return response;
        });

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

  // Static WebP images, animated WebPs, GLB 3D models, JS/CSS chunks, fonts: Cache + Retry + Revalidate
  const isStaticAsset =
    CACHEABLE_DESTINATIONS.has(request.destination) ||
    (isSameOrigin && CACHEABLE_PATH_RE.test(url.pathname));

  if (isStaticAsset && !url.pathname.endsWith('.mp4')) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request, { ignoreSearch: true });
        const networkPromise = fetchWithRetry(request).then((response) => {
          if (response && response.ok && response.status === 200) {
            const cleanUrl = url.search.includes('r=')
              ? `${url.origin}${url.pathname}`
              : request;
            void cache.put(cleanUrl, response.clone());
          }
          return response;
        });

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
