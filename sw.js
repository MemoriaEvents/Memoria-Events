/* Memoria Events · service worker
   Permet l'installation et l'ouverture hors connexion.
   Les fichiers de l'appli sont pris sur internet en priorité (pour recevoir les mises à jour),
   et la copie gardée sur l'appareil sert quand il n'y a pas de réseau.
   Les échanges avec Google Sheets ne passent jamais par ici. */
const CACHE = 'memoria-v44';
const FICHIERS = [
  './', 'index.html', 'manifest.webmanifest',
  'lib/jspdf.umd.min.js', 'lib/jspdf.plugin.autotable.min.js', 'lib/cormorant.js', 'lib/pdf-lib.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo.png', 'cgp.pdf'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then(rep => {
        const copie = rep.clone();
        caches.open(CACHE).then(c => c.put(req, copie));
        return rep;
      })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html')))
  );
});
