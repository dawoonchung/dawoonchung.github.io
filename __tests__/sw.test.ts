import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Script, createContext } from 'node:vm';
import { beforeEach, describe, expect, it, vi } from 'vitest';

type SwListener = (event: unknown) => void;

class MockCache {
  private readonly store = new Map<string, Response>();

  async addAll(urls: string[]) {
    for (const url of urls) {
      this.store.set(url, new Response(`precached:${url}`, { status: 200 }));
    }
  }

  async match(request: Request | string) {
    const key = typeof request === 'string' ? request : request.url;
    const hit = this.store.get(key);
    return hit ? hit.clone() : undefined;
  }

  async put(request: Request | string, response: Response) {
    const key = typeof request === 'string' ? request : request.url;
    this.store.set(key, response.clone());
  }

  has(key: string) {
    return this.store.has(key);
  }
}

class MockCacheStorage {
  readonly buckets = new Map<string, MockCache>();

  async open(name: string) {
    let bucket = this.buckets.get(name);
    if (!bucket) {
      bucket = new MockCache();
      this.buckets.set(name, bucket);
    }
    return bucket;
  }

  async keys() {
    return Array.from(this.buckets.keys());
  }

  async delete(name: string) {
    return this.buckets.delete(name);
  }

  async match(request: Request | string) {
    for (const bucket of this.buckets.values()) {
      const hit = await bucket.match(request);
      if (hit) return hit;
    }
    return undefined;
  }
}

function loadServiceWorker() {
  const swSource = readFileSync(
    resolve(process.cwd(), 'public/sw.js'),
    'utf-8',
  );
  const listeners = new Map<string, SwListener>();
  const caches = new MockCacheStorage();
  const fetchMock = vi.fn();
  const skipWaiting = vi.fn(() => Promise.resolve());
  const claim = vi.fn(() => Promise.resolve());

  const selfObj = {
    location: { origin: 'https://dawoonchung.com' },
    addEventListener(type: string, listener: SwListener) {
      listeners.set(type, listener);
    },
    skipWaiting,
    clients: { claim },
  };

  const sandbox = createContext({
    self: selfObj,
    caches,
    fetch: fetchMock,
    URL,
    Response,
    Request,
    Headers,
  });

  new Script(swSource, { filename: 'public/sw.js' }).runInContext(sandbox);

  async function dispatchLifecycle(type: 'install' | 'activate') {
    const handler = listeners.get(type);
    if (!handler) throw new Error(`Missing ${type} listener`);
    const waits: Promise<unknown>[] = [];
    handler({
      waitUntil(promise: Promise<unknown>) {
        waits.push(promise);
      },
    });
    await Promise.all(waits);
  }

  function dispatchFetch(request: Request) {
    const handler = listeners.get('fetch');
    if (!handler) throw new Error('Missing fetch listener');
    let responded: Promise<Response> | undefined;
    handler({
      request,
      respondWith(promise: Promise<Response>) {
        responded = promise;
      },
    });
    return responded;
  }

  return {
    caches,
    fetchMock,
    skipWaiting,
    claim,
    dispatchLifecycle,
    dispatchFetch,
  };
}

describe('Service Worker (public/sw.js)', () => {
  let sw: ReturnType<typeof loadServiceWorker>;

  beforeEach(() => {
    sw = loadServiceWorker();
  });

  it('precaches critical URLs and calls skipWaiting on install', async () => {
    await sw.dispatchLifecycle('install');

    const cache = sw.caches.buckets.get('dwc-v3.2.0');
    expect(cache).toBeDefined();
    expect(cache!.has('/')).toBe(true);
    expect(cache!.has('/favicon.ico')).toBe(true);
    expect(cache!.has('/logo192.png')).toBe(true);
    expect(sw.skipWaiting).toHaveBeenCalledTimes(1);
  });

  it('evicts outdated caches and claims clients on activate', async () => {
    await sw.caches.open('dwc-v3.1.0');
    await sw.caches.open('dwc-v3.2.0');

    await sw.dispatchLifecycle('activate');

    expect(await sw.caches.keys()).toEqual(['dwc-v3.2.0']);
    expect(sw.claim).toHaveBeenCalledTimes(1);
  });

  it('ignores non-GET and cross-origin requests', () => {
    const postRes = sw.dispatchFetch(
      new Request('https://dawoonchung.com/api', { method: 'POST' }),
    );
    const crossOriginRes = sw.dispatchFetch(
      new Request('https://fonts.googleapis.com/css2?family=Quicksand'),
    );

    expect(postRes).toBeUndefined();
    expect(crossOriginRes).toBeUndefined();
  });

  it('uses Cache-First for /assets/* bundles and skips caching HTTP 206 responses', async () => {
    const bundleUrl = 'https://dawoonchung.com/assets/chunk-abc.js';
    sw.fetchMock.mockResolvedValueOnce(
      new Response('console.log("v1")', { status: 200 }),
    );

    // First request: cache miss -> fetches and caches 200 response.
    const first = await sw.dispatchFetch(new Request(bundleUrl));
    expect(await first!.text()).toBe('console.log("v1")');
    expect(sw.fetchMock).toHaveBeenCalledTimes(1);

    // Second request: cache hit -> does not hit network.
    const second = await sw.dispatchFetch(new Request(bundleUrl));
    expect(await second!.text()).toBe('console.log("v1")');
    expect(sw.fetchMock).toHaveBeenCalledTimes(1);

    // HTTP 206 Partial Content (e.g., ranged video asset) must not be cached.
    const videoUrl = 'https://dawoonchung.com/assets/demo.mp4';
    sw.fetchMock.mockResolvedValueOnce(
      new Response('partial-bytes', { status: 206 }),
    );
    const partial = await sw.dispatchFetch(new Request(videoUrl));
    expect(partial!.status).toBe(206);
    const cache = sw.caches.buckets.get('dwc-v3.2.0');
    expect(cache!.has(videoUrl)).toBe(false);
  });

  it('uses Stale-While-Revalidate for unhashed static assets including .avif', async () => {
    const avifUrl = 'https://dawoonchung.com/hero.avif';
    const cache = await sw.caches.open('dwc-v3.2.0');
    await cache.put(avifUrl, new Response('stale-avif', { status: 200 }));

    sw.fetchMock.mockResolvedValueOnce(
      new Response('fresh-avif', { status: 200 }),
    );

    // Returns cached stale response immediately while updating cache in background.
    const res = await sw.dispatchFetch(new Request(avifUrl));
    expect(await res!.text()).toBe('stale-avif');

    // Flush microtasks for background cache update.
    await new Promise((r) => setTimeout(r, 0));
    const updated = await cache.match(avifUrl);
    expect(await updated!.text()).toBe('fresh-avif');
  });

  it('uses Network-First for HTML pages with cached fallback and offline 503', async () => {
    const pageUrl = 'https://dawoonchung.com/work/visual-intelligence';
    sw.fetchMock.mockResolvedValueOnce(
      new Response('<html>live</html>', { status: 200 }),
    );

    const live = await sw.dispatchFetch(new Request(pageUrl));
    expect(await live!.text()).toBe('<html>live</html>');
    await new Promise((r) => setTimeout(r, 0));

    // Offline -> falls back to cached HTML.
    sw.fetchMock.mockRejectedValueOnce(new Error('Network offline'));
    const cached = await sw.dispatchFetch(new Request(pageUrl));
    expect(await cached!.text()).toBe('<html>live</html>');

    // Uncached page while offline -> returns safe 503 Response.
    sw.fetchMock.mockRejectedValueOnce(new Error('Network offline'));
    const offline = await sw.dispatchFetch(
      new Request('https://dawoonchung.com/never-visited'),
    );
    expect(offline!.status).toBe(503);
  });
});
