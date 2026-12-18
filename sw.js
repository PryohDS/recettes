// Service worker minimal : permet l'installation sur l'écran d'accueil Android.
// Toujours réseau d'abord (l'appli a besoin d'Internet pour l'IA et OneNote).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
