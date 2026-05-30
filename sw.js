const CACHE_NAME = 'reactivapp-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json'
];

// Installation du Service Worker et mise en cache des fichiers essentiels
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Mise en cache des ressources de l\'application');
      return cache.addAll(ASSETS);
    })
  );
});

// Interception des requêtes réseau pour servir le cache quand on est hors-ligne
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      // Retourne le fichier du cache s'il existe, sinon va sur le réseau
      return cachedResponse || fetch(e.request);
    })
  );
});