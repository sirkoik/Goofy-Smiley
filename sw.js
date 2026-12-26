// Lets Goofy Smiley open without a connection once it has been visited or installed.
// The page is always fetched fresh when there is a connection, so updates show up right away;
// the saved copy is only for when there isn't one, or it's very slow.

const PREFIX = 'goofy-smiley-';
const CACHE = PREFIX + '1';
const THREE_JS = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';   // the same address as in index.html
const OWN = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const SLOW_MS = 4000;

const HOME = new URL('./', self.location).href;
const OWN_URLS = OWN.map((file) => new URL(file, HOME).href);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...OWN_URLS.map((url) => new Request(url, { cache: 'reload' })), THREE_JS]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // other pages on this site may keep saved files too: only clear out our own old ones
    for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.href === THREE_JS) return event.respondWith(savedFirst(event.request));   // this version never changes
  url.search = url.hash = '';                                                       // ?season= and &time= are the same page
  const file = url.href === HOME + 'index.html' ? HOME : url.href;
  if (OWN_URLS.includes(file)) event.respondWith(freshFirst(file, event));
});

async function savedFirst(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request.url, { ignoreVary: true });
  return saved || fetch(request);
}

async function freshFirst(file, event) {
  const cache = await caches.open(CACHE);
  const fresh = fetch(file, { cache: 'no-cache' });
  event.waitUntil(fresh.then((response) => response.ok && cache.put(file, response.clone())).catch(() => {}));
  const saved = await cache.match(file, { ignoreVary: true });
  if (!saved) return fresh;
  const slow = new Promise((resolve) => setTimeout(resolve, SLOW_MS, saved));
  return Promise.race([fresh.then((response) => (response.ok ? response : saved), () => saved), slow]);
}
