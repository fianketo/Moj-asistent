// AMS RS: zašto se slika ne učita sa našim refererom – namerna zabrana prikaza na drugim sajtovima ili slučajna greška?
const { chromium } = require('playwright'); const http = require('http');
const U = (c) => `https://gp.satwork.net/AMSRS_${c}/slika.jpg?t=${Date.now()}`;
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
(async () => {
  for (const round of [1, 2]) for (const [n, h] of [['bez referera', {}], ['referer localhost', { Referer: 'https://localhost/' }], ['referer drugi sajt', { Referer: 'https://example.com/' }], ['referer ams-rs.com', { Referer: 'https://ams-rs.com/' }]]) {
    try { const r = await fetch(U('02_GP_RA01'), { headers: { 'User-Agent': UA, ...h } }); const b = Buffer.from(await r.arrayBuffer()); console.log('FETCH', round, n, r.status, r.headers.get('content-type'), b.length, r.status >= 400 ? JSON.stringify(b.toString().slice(0, 300)) : ''); } catch (e) { console.log('FETCH', round, n, e.message, e.cause && e.cause.code); }
  }
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end('<!doctype html><body></body>'); }).listen(8099);
  const b = await chromium.launch({ channel: 'chrome' });
  for (const pol of ['', 'no-referrer', '', 'no-referrer']) { const p = await b.newPage(); await p.goto('http://localhost:8099/');
    p.on('response', (r) => /satwork/.test(r.url()) && console.log('  odgovor', r.status(), r.headers()['content-type'])); p.on('requestfailed', (r) => console.log('  neuspeh', r.failure() && r.failure().errorText));
    console.log('IMG', pol || 'podrazumevano', await p.evaluate(([u, pol]) => new Promise((ok) => { const i = new Image(); if (pol) i.referrerPolicy = pol; i.onload = () => ok('OK ' + i.naturalWidth); i.onerror = () => ok('NE RADI'); i.src = u; }), [U('02_GP_RA01'), pol])); await p.close(); }
  for (const u of ['https://ams-rs.com/robots.txt', 'https://gp.satwork.net/robots.txt', 'https://roads.org.mk/robots.txt', 'https://video-nadzor.bihamk.ba/robots.txt']) try { const r = await fetch(u); console.log('ROBOTS', u, r.status, (await r.text()).slice(0, 300).replace(/\n/g, ' | ')); } catch (e) { console.log('ROBOTS', u, e.message); }
  await b.close(); srv.close();
})();
