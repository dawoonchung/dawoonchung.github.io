/**
 * Service Worker for dawoonchung.com
 *
 * Strategy:
 * - Content-hashed Astro/Vite bundles (/_astro/*, /assets/*): Cache-First (immutable).
 * - Other static assets: Stale-While-Revalidate.
 * - HTML pages: Network-First with cache fallback.
 */

const CACHE_NAME = 'dwc-v4.0.0';

/** Extensions to cache for non-hashed static assets. */
const CACHEABLE_EXTENSIONS = [
  '.js',
  '.css',
  '.woff2',
  '.woff',
  '.ttf',
  '.avif',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.svg',
  '.ico',
  '.mp4',
  '.webm',
  '.pdf',
];

/** Paths to pre-cache on install (critical resources). */
const PRECACHE_URLS = ['/', '/favicon.ico', '/logo192.png'];

/**
 * Check if a request pathname points to a content-hashed Astro/Vite asset.
 */
function isImmutableAsset(pathname) {
  return pathname.startsWith('/_astro/') || pathname.startsWith('/assets/');
}

/**
 * Check if a request pathname points to a cacheable static asset.
 */
function isCacheableAsset(pathname) {
  const lower = pathname.toLowerCase();
  return CACHEABLE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

/**
 * Install: pre-cache critical resources and activate immediately.
 */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

/**
 * Activate: clean up old caches from previous versions.
 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

/**
 * Fetch handler.
 */
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET requests.
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Skip cross-origin requests (Google Fonts, GTM, etc.).
  if (url.origin !== self.location.origin) return;

  // Never intercept Vite/Astro dev server module requests.
  if (
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/src/')
  ) {
    return;
  }

  if (isImmutableAsset(url.pathname)) {
    // Cache-First for content-hashed Vite assets.
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request)
            .then((response) => {
              // Guard against 206 Partial Content (unsupported by Cache.put).
              if (response.status === 200) {
                cache.put(request, response.clone());
              }
              return response;
            })
            .catch(() => new Response('Offline', { status: 503 }));
        }),
      ),
    );
  } else if (isCacheableAsset(url.pathname)) {
    // Stale-While-Revalidate for unhashed static assets.
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          const fetchPromise = fetch(request)
            .then((response) => {
              if (response.status === 200) {
                cache.put(request, response.clone());
              }
              return response;
            })
            .catch(() => cached || new Response('Offline', { status: 503 }));

          return cached || fetchPromise;
        }),
      ),
    );
  } else {
    // Network-First for HTML pages.
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() =>
          caches
            .match(request)
            .then(
              (cached) => cached || new Response('Offline', { status: 503 }),
            ),
        ),
    );
  }
});
