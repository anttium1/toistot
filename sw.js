// Toistot – service worker: pitää sovelluksen tiedostot puhelimessa, jotta se toimii ilman nettiä.
// Kun päivität sovellusta, nosta versionumeroa, niin vanha välimuisti siivotaan pois.
const CACHE = 'toistot-v4';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Ensin välimuistista (nopea ja toimii offline), taustalla haetaan uusi versio seuraavaa avausta varten.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  const network = fetch(req)
    .then(async (res) => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        const cache = await caches.open(CACHE);
        await cache.put(req, copy);
      }
      return res;
    })
    .catch(() => null);

  event.waitUntil(network.then(() => undefined));

  event.respondWith((async () => {
    const cached =
      (await caches.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? await caches.match('./index.html') : undefined);
    if (cached) return cached;
    const res = await network;
    return res || new Response('Ei yhteyttä', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
