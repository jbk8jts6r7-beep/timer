// Service Worker: macht den Starttimer offline-fähig.
//
// Strategie "stale-while-revalidate": Jede Datei kommt sofort aus dem
// Cache (funktioniert also ohne Netz auf dem Wasser). Gleichzeitig wird
// im Hintergrund die neueste Version geholt und für den NÄCHSTEN Start
// gespeichert. Nach einem Update auf GitHub die App also einmal mit Netz
// öffnen, schließen und neu öffnen.
//
// Bei neuen/umbenannten Dateien: CACHE-Version hochzählen.

const CACHE = 'starttimer-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/oswald-700.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Seitenaufrufe (auch mit ?param) immer auf die App-Seite abbilden
  const key = req.mode === 'navigate' ? './' : req;

  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(key, { ignoreSearch: true });
    const network = fetch(req)
      .then(res => {
        if (res.ok) cache.put(key, res.clone());
        return res;
      })
      .catch(() => cached);
    if (cached) {
      event.waitUntil(network);   // im Hintergrund aktualisieren
      return cached;
    }
    return network;
  }));
});
