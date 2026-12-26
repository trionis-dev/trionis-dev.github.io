// The game moved to https://tag-chain.pages.dev/. Remove this site's offline caches and unregister.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tag-chain-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister()),
  ),
)
