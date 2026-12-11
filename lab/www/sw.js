const CACHE = 'asistent-lab-v19';
const SHELL = ['./', './index.html', './style.css', './vendor/capacitor.js', './app.js', './lab-data.js', './lab-data2.js', './lab-sero.js', './lab-ref.js', './lab-pat2.js', './sym-data.js', './lab-info1.js', './lab-info2.js', './lab-info3.js', './lab-info4.js', './lab-info5.js', './lab-info6.js', './lab-info7.js', './lab-info8.js', './lab.js', './sym.js', './sch-data.js', './sch-data2.js', './sch-data3.js', './sch-data4.js', './sch-data5.js', './sch-data6.js', './urin-foto.js', './krv-foto.js', './sch.js', './cases-data.js', './cases-data2.js', './questions.js', './questions2.js', './questions3.js', './questions4.js', './learn.js', './train.js', './lessons.js', './les1.js', './les2.js', './les3.js', './les4.js', './les5.js', './les6.js', './les7.js', './les8.js', './les9.js', './exam.js', './hist.js', './ocr.js', './abg.js', './abbr.js', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './fonts/roboto-flex-latin.woff2', './fonts/roboto-flex-latin-ext.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
