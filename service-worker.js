// Service Worker para PWA - HSJD (iOS optimizado)
// Version 1.0.1

const CACHE_NAME = 'hsjd-turnos-v1.0.1';
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data.js",
  "./empleados_info.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Instalación
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE)).then(() => self.skipWaiting())
  );
});

// Activación (limpieza de cachés viejas)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(names => Promise.all(names.map(n => n !== CACHE_NAME && caches.delete(n)))).
      then(() => self.clients.claim())
  );
});

// Cache first con fallback a red
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request).then(networkResp => {
      // Solo cachear respuestas válidas básicas
      if(!networkResp || networkResp.status !== 200 || networkResp.type !== 'basic') return networkResp;
      const copy = networkResp.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return networkResp;
    }))
  );
});

// Mensajes
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then(names => Promise.all(names.map(n => caches.delete(n)))).then(() => {
        if (event.ports[0]) event.ports[0].postMessage({ success: true });
      })
    );
  }
});

