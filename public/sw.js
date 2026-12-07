// Cabivella UK Offline-First & 5xx-Resilient Service Worker (Mandate v9.2)
const CACHE_NAME = 'cabivella-v16-en-gb';
const OFFLINE_URL = '/offline.html';

const ASSETS_TO_CACHE = [
  '/',
  '/offline.html',
  '/favicon-48x48.png',
  '/favicon-192x192.png',
  '/site.webmanifest',
  '/assets/img/cabivella-crest-transparent.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : Promise.resolve()))
      )
    )
  );
  self.clients.claim();
});

async function handleNavigation(request) {
  try {
    let response = await fetch(request);

    // Retry once bypassing HTTP cache if the edge/origin returns a transient 5xx
    if (response.status >= 500) {
      try {
        const retryResponse = await fetch(request.url, {
          method: 'GET',
          cache: 'no-store',
          credentials: 'same-origin'
        });
        if (retryResponse && retryResponse.status < 500) {
          response = retryResponse.redirected
            ? Response.redirect(retryResponse.url, 302)
            : retryResponse;
        }
      } catch {
        // Fall through to cached fallback below
      }
    }

    if (response.status < 500) {
      if (response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
      }
      return response;
    }
  } catch {
    // Network failure: fall through to cached fallback
  }

  const cachedPage = await caches.match(request);
  if (cachedPage) return cachedPage;

  const cachedHome = await caches.match('/');
  if (cachedHome) return cachedHome;

  const cachedOffline = await caches.match(OFFLINE_URL);
  if (cachedOffline) return cachedOffline;

  return new Response(
    '<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cabivella UK — Temporary Connection Issue</title></head><body style="font-family:sans-serif;text-align:center;padding:48px 20px;background:#182320;color:#f8f6f1"><h1>Cabivella UK</h1><p>Temporary server connection issue. Please try refreshing in a moment.</p><button onclick="location.reload()" style="padding:10px 20px;background:#dec4a5;color:#182320;border:0;border-radius:4px;font-weight:700;cursor:pointer">Retry</button></body></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(request).catch(() => {
        if (request.destination === 'image') {
          return caches.match('/assets/img/cabivella-crest-transparent.webp').then(
            (fallback) => fallback || Response.error()
          );
        }
        return Response.error();
      });
    })
  );
});
