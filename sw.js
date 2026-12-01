// Service worker so Android installs TAPE·94 as a full-screen app.
// Page loads always revalidate with GitHub Pages, so updates show up on the next launch.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-cache' }));
});
