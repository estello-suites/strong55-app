/* Strong 55 — service worker (version TEST v6)
   Rend l'application installable et fait fonctionner la coquille hors ligne.
   Stratégie : cache d'abord pour la coquille et les visuels, réseau d'abord pour les navigations. */
const CACHE = "strong55-test-v6";
const COQUILLE = [
  "./",
  "./index.html",
  "./installer.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./assets/hero-cuisine.webp",
  "./assets/kit-muscle-v2.webp",
  "./assets/kit-post-glp1-v2.webp",
  "./assets/kit-sommeil-v2.webp",
  "./assets/kit-articulations-v2.webp",
  "./assets/kit-memoire-v2.webp",
  "./assets/kit-hommes-v2.webp",
  "./assets/kit-immunite-v2.webp",
  "./assets/repas-saumon.webp",
  "./assets/repas-dejeuner.webp",
  "./assets/frigo.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(COQUILLE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const requete = event.request;
  if (requete.method !== "GET") return;

  // Navigations : réseau d'abord, coquille en secours (hors ligne).
  if (requete.mode === "navigate") {
    event.respondWith(
      fetch(requete).catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Ressources de la coquille : cache d'abord.
  event.respondWith(
    caches.match(requete).then((enCache) => enCache || fetch(requete))
  );
});
