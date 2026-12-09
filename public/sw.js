const CACHE = 'carry-in-shell-v6';
const ASSET = /^\/(?:_next\/static\/|images\/|icons\/|documents\/)/;

async function preloadPage(cache, path) {
  const response = await fetch(path, { cache: 'reload' });
  if (!response.ok) throw new Error('Unable to preload ' + path);
  const html = await response.clone().text();
  const assets = [...html.matchAll(/(?:src|href)="(\/(?:_next\/static\/|images\/)[^"]+)"/g)]
    .map(match => match[1]);
  await cache.addAll([...new Set(assets)]);
  await cache.put(path, response);
  return html;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const html = await preloadPage(cache, '/');
    const venues = [...html.matchAll(/href="(\/venues\/[a-z-]+)"/g)]
      .map(match => match[1]).filter(path => path !== '/venues/new');
    const paths = [...new Set(venues)];
    for (let offset = 0; offset < paths.length; offset += 6) {
      await Promise.allSettled(paths.slice(offset, offset + 6).map(path => preloadPage(cache, path)));
    }
    await cache.addAll([
      '/offline.html', '/icons/icon-192.png', '/icons/icon-512.png',
      '/documents/loading-route.pdf', '/documents/vehicle-application.pdf',
    ]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('carry-in-shell-') && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone()).catch(console.error);
        return response;
      } catch {
        return await cache.match(request) || await cache.match('/offline.html') || Response.error();
      }
    })());
    return;
  }
  if (!ASSET.test(url.pathname) || request.headers.has('Range')) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone()).catch(console.error);
    return response;
  })());
});