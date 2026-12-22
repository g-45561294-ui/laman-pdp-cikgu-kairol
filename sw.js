const CACHE_NAME = "laman-pdp-cikgu-kairol-v1";
const APP_BASE = self.registration.scope;
const APP_INDEX = new URL("index.html", APP_BASE).href;
const APP_FILES = [
  APP_INDEX,
  new URL("manifest.webmanifest", APP_BASE).href,
  new URL("icons/icon-192.png", APP_BASE).href,
  new URL("icons/icon-512.png", APP_BASE).href,
  new URL("icons/icon-maskable-512.png", APP_BASE).href,
  new URL("icons/apple-touch-icon.png", APP_BASE).href,
  new URL("icons/favicon-48.png", APP_BASE).href
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(APP_INDEX, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(APP_INDEX)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
