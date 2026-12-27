// Service worker za Moj voćnjak (opseg /vocnjak/): rad bez interneta i podsetnici.
const CACHE_NAME = 'vocnjak-shell-v1';
const PODACI = 'vocnjak-podaci';
const SHELL_ASSETS = ['./', './index.html', './app.js', './podaci.js', './slike/slike.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(async (cache) => {
    await cache.addAll(SHELL_ASSETS);
    // fotografije: da faze i bolesti mogu da se uporede i u voćnjaku bez signala
    const js = await (await cache.match('./slike/slike.js')).text();
    const slike = [...js.matchAll(/"f": ?"([^"]+)"/g)].map((m) => './slike/' + m[1]);
    await Promise.allSettled(slike.map((s) => cache.add(s)));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('vocnjak-shell-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const mreza = () => fetch(event.request, { cache: 'no-store' }).then((response) => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)); }
    return response;
  });
  if (/\.jpg$/.test(url.pathname)) event.respondWith(caches.match(event.request).then((r) => r || mreza()));
  else event.respondWith(mreza().catch(() => caches.match(event.request, { ignoreSearch: true })));
});

/* Stranica šalje spisak podsetnika; ovde se pamti i prikazuje ono što je dospelo. */
const citaj = async (ime) => { const r = await (await caches.open(PODACI)).match(ime); return r ? r.json() : []; };
const pisi = async (ime, x) => (await caches.open(PODACI)).put(ime, new Response(JSON.stringify(x)));
let red = Promise.resolve();
const proveri = (lista) => (red = red.catch(() => {}).then(async () => {
  if (lista) await pisi('./podsetnici.json', lista); else lista = await citaj('./podsetnici.json');
  if (self.Notification?.permission !== 'granted') return;
  const vec = await citaj('./prikazano.json'), sada = Date.now();
  for (const p of lista) {
    if (p.ts > sada || p.ts < sada - 4 * 864e5 || vec.includes(p.id)) continue;
    await self.registration.showNotification(p.naslov, { body: p.tekst, icon: 'icon-192.png', tag: p.id });
    vec.push(p.id);
  }
  await pisi('./prikazano.json', vec.slice(-300));
}));
self.addEventListener('message', (event) => { if (event.data?.tip === 'podsetnici') event.waitUntil(proveri(event.data.lista)); });
self.addEventListener('periodicsync', (event) => { if (event.tag === 'podsetnici') event.waitUntil(proveri()); });

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window' }).then((l) => (l.length ? l[0].focus() : self.clients.openWindow('./'))));
});
