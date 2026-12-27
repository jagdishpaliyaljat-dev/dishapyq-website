// DISHA PYQ — Self-destructing kill-switch for legacy PWA Service Worker on dishapyq.online
// Removes old Workbox precaches (which now live at https://app.dishapyq.online) so visitors always get fresh updates.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    } catch {}
    try {
      await self.registration.unregister();
    } catch {}
  })());
});
