/**
 * Service Worker for dawoonchung.com
 *
 * Strategy:
 * - Range requests & video streams (.mp4/.webm): Bypass SW (native HTTP cache
 *   + Range seeking).
 * - Content-hashed Astro/Vite bundles (/_astro/*, /assets/*): Cache-First
 *   (immutable).
 * - Other static assets: Stale-While-Revalidate (with event.waitUntil).
 * - HTML pages: Network-First with Navigation Preload + cache fallback.
 */

const CACHE_NAME = 'dwc-v5.0.0';

/** Video extensions delegated directly to native HTTP Range/cache handling. */
const VIDEO_EXTENSIONS = ['.mp4', '.webm'];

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
  '.pdf',
  '.webmanifest',
];

/** Paths to pre-cache on install (critical shell only). */
const PRECACHE_URLS = ['/'];

/**
 * Check if a request pathname points to a streaming video asset.
 */
function isVideoAsset(pathname) {
  const lower = pathname.toLowerCase();
  return VIDEO_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

/**
 * Check if a request pathname points to a content-hashed Astro/Vite asset.
 */
function isImmutableAsset(pathname) {
  return (
    (pathname.startsWith('/_astro/') || pathname.startsWith('/assets/')) &&
    !isVideoAsset(pathname)
  );
}

/**
 * Check if a request pathname points to a cacheable static asset.
 */
function isCacheableAsset(pathname) {
  const lower = pathname.toLowerCase();
  return CACHEABLE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

/**
 * Install: pre-cache critical shell and activate immediately.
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
 * Activate: clean up old caches, enable Navigation Preload, and claim clients.
 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((key) => key !== CACHE_NAME)
              .map((key) => caches.delete(key)),
          ),
        ),
      self.registration?.navigationPreload
        ? self.registration.navigationPreload.enable()
        : Promise.resolve(),
    ]).then(() => self.clients.claim()),
  );
});

/**
 * Fetch handler.
 */
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET requests.
  if (request.method !== 'GET') return;

  // Bypass HTTP Range requests (e.g. Safari/Chromium <video> seeking).
  if (request.headers && request.headers.has('range')) return;

  const url = new URL(request.url);

  // Skip cross-origin requests (GTM, etc.).
  if (url.origin !== self.location.origin) return;

  // Never intercept Vite/Astro dev server module requests or video files.
  if (
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/src/') ||
    isVideoAsset(url.pathname)
  ) {
    return;
  }

  if (isImmutableAsset(url.pathname)) {
    // Cache-First for content-hashed Astro/Vite assets.
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request)
            .then((response) => {
              // Guard against 206 Partial Content (unsupported by Cache.put).
              if (response.status === 200) {
                const putPromise = cache.put(request, response.clone());
                event.waitUntil?.(putPromise);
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
                return cache
                  .put(request, response.clone())
                  .then(() => response);
              }
              return response;
            })
            .catch(() => cached || new Response('Offline', { status: 503 }));

          if (cached) {
            event.waitUntil?.(fetchPromise);
            return cached;
          }
          return fetchPromise;
        }),
      ),
    );
  } else {
    // Network-First for HTML pages with Navigation Preload + cache fallback.
    event.respondWith(
      Promise.resolve(event.preloadResponse)
        .then((preloaded) => preloaded || fetch(request))
        .then((response) => {
          if (response.status === 200) {
            const clone = response.clone();
            const putPromise = caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, clone));
            event.waitUntil?.(putPromise);
          }
          return response;
        })
        .catch(() =>
          caches
            .match(request, { ignoreSearch: true })
            .then(
              (cached) => cached || new Response('Offline', { status: 503 }),
            ),
        ),
    );
  }
});
