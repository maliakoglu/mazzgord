// Kill switch — eski service worker'lari temizler ve kendini iptal eder.
// Bu dosya artik yeni kayit yapmiyor; sadece eski surumleri devre disi birakir.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch (e) { /* yoksay */ }
      try {
        await self.registration.unregister();
      } catch (e) { /* yoksay */ }
      try {
        const clients = await self.clients.matchAll({ type: "window" });
        clients.forEach((c) => c.navigate(c.url));
      } catch (e) { /* yoksay */ }
    })()
  );
});
