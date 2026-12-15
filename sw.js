/* Strong 55 — service worker (version TEST v24)
   Rend l'application installable et fait fonctionner la coquille hors ligne.
   Stratégie : cache d'abord pour la coquille et les visuels, réseau d'abord pour les navigations. */
const CACHE = "strong55-test-v26";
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
  "./assets/kit-recuperation-v2.webp",
  "./assets/repas-saumon.webp",
  "./assets/repas-dejeuner.webp",
  "./assets/frigo.webp",
  "./assets/repas-dej-1.webp",
  "./assets/repas-dej-2.webp",
  "./assets/repas-dej-3.webp",
  "./assets/repas-dej-4.webp",
  "./assets/repas-dej-5.webp",
  "./assets/repas-dej-6.webp",
  "./assets/repas-din-1.webp",
  "./assets/repas-din-2.webp",
  "./assets/repas-din-3.webp",
  "./assets/repas-din-4.webp",
  "./assets/repas-din-5.webp",
  "./assets/repas-din-6.webp",
  "./assets/repas-sou-1.webp",
  "./assets/repas-sou-2.webp",
  "./assets/repas-sou-3.webp",
  "./assets/repas-sou-4.webp",
  "./assets/repas-sou-5.webp",
  "./assets/repas-sou-6.webp",
  "./assets/repas-col-1.webp",
  "./assets/repas-col-2.webp",
  "./assets/repas-col-3.webp",
  "./assets/repas-col-4.webp",
  "./assets/repas-col-5.webp",
  "./assets/repas-col-6.webp",
  "./assets/training.webp",
  "./assets/exo-eq-transferts.webp",
  "./assets/exo-eq-un-pied.webp",
  "./assets/exo-eq-talon-pointe.webp",
  "./assets/exo-eq-pas-cote.webp",
  "./assets/exo-fo-chaise.webp",
  "./assets/exo-fo-mur.webp",
  "./assets/exo-fo-mollets.webp",
  "./assets/exo-fo-genoux-assis.webp",
  "./assets/exo-fo-marche-basse.webp",
  "./assets/exo-mo-epaules.webp",
  "./assets/exo-mo-cou.webp",
  "./assets/exo-mo-dos-assis.webp",
  "./assets/exo-mo-chevilles.webp",
  "./assets/exo-mo-assise.webp",
  "./assets/exo-mo-respiration.webp",
  "./assets/exo-ca-marche-place.webp",
  "./assets/exo-ca-marche-active.webp",
  "./assets/exo-ca-genoux.webp",
  "./assets/exo-ca-danse.webp",
  "./assets/scene-salle-de-bain.webp"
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
