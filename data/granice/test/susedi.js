// Provera: uslovi korišćenja, da li slike rade sa strane aplikacije (localhost), smerovi, MK mapa kamera.
const { chromium } = require('playwright'); const http = require('http');
const now = () => Date.now();
const L = [...[1, 2, 3, 419, 420, 417, 418, 415, 416, 1017, 1018].map((i) => ['HAK ' + i, `https://www.hak.hr/info/kamere/${i}.jpg?v=${now()}`]),
  ...['02_GP_RA02', '02_GP_RA01', '05_GP_PM02', '05_GP_PM01', '06_GP_SP02', '06_GP_SP01', '07_GP_KA02', '07_GP_KA01', '16_GP_VA02', '16_GP_VA01'].map((i) => ['RS ' + i, `https://gp.satwork.net/AMSRS_${i}/slika.jpg?t=${now()}`]),
  ['BIHAMK SEPAK', `https://video-nadzor.bihamk.ba/videosurveillence/SEPAK.jpg?${now()}`]];
(async () => {
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end('<!doctype html><body></body>'); }).listen(8099);
  const b = await chromium.launch({ channel: 'chrome' });
  { const p = await b.newPage(); try { await p.goto('https://www.hak.hr/hak/uvjeti-koristenja/', { timeout: 40000, waitUntil: 'domcontentloaded' }); await p.waitForTimeout(2500); const t = await p.evaluate(() => document.body.innerText.replace(/\s*\n\s*/g, ' | ')); const i = Math.max(0, t.search(/uvjeti korištenja \|/i)); console.log('##### HAK USLOVI\n' + t.slice(i, i + 7000)); } catch (e) { console.log('HAK uslovi', e.message.split('\n')[0]); } await p.close(); }
  for (const pol of ['', 'no-referrer']) {
    const p = await b.newPage({ viewport: { width: 1300, height: 900 } }); await p.goto('http://localhost:8099/'); const st = {}; p.on('response', async (r) => { if (/satwork|hak\.hr|bihamk/.test(r.url())) { st[r.url()] = r.status(); if (r.status() >= 400 && !st.x) { st.x = 1; console.log('telo greške', r.status(), JSON.stringify(r.headers()).slice(0, 400), (await r.text().catch(() => '')).slice(0, 300)); } } });
    const o = await p.evaluate(async ([L, pol]) => { document.body.style.cssText = 'margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font:14px sans-serif'; return Promise.all(L.map(([n, u]) => new Promise((ok) => { const d = document.createElement('div'), i = new Image(); if (pol) i.referrerPolicy = pol; i.style.cssText = 'width:100%;display:block'; i.onload = () => ok(`${n} OK ${i.naturalWidth}x${i.naturalHeight}`); i.onerror = () => ok(`${n} NE RADI`); i.src = u; d.append(n, i); document.body.append(d); setTimeout(() => ok(n + ' čekanje'), 20000); }))); }, [L, pol]);
    console.log(`##### SLIKE iz aplikacije, referrer="${pol || 'podrazumevano'}"\n` + o.join('\n'));
    if (pol) { const s = await p.screenshot({ fullPage: true, type: 'jpeg', quality: 45 }); console.log('B64START'); console.log(s.toString('base64').match(/.{1,4000}/g).join('\n')); console.log('B64END'); }
    await p.close();
  }
  { const p = await b.newPage(); const scr = new Map(); p.on('response', async (r) => { if (/roads\.org\.mk/.test(r.url()) && /javascript|json|html/.test(r.headers()['content-type'] || '')) scr.set(r.url(), await r.text().catch(() => '')); });
    try { await p.goto('https://roads.org.mk/patna-mreza/video-kameri/', { timeout: 45000, waitUntil: 'domcontentloaded' }); await p.waitForTimeout(9000);
      console.log('##### MK markeri', await p.evaluate(() => document.querySelectorAll('.leaflet-marker-icon').length));
      for (const [u, t] of scr) { const re = /табанов|tabanov|rtsp|m3u8|\.mp4|webrtc|whep|bindPopup/ig; let m, n = 0; while ((m = re.exec(t)) && n++ < 14) console.log(u.slice(0, 110), '…', t.slice(Math.max(0, m.index - 160), m.index + 260).replace(/\s+/g, ' ')); }
      const mk = await p.$$('.leaflet-marker-icon'); for (const x of mk.slice(0, 1)) { await x.click({ force: true }).catch(() => {}); await p.waitForTimeout(5000); console.log('popup', await p.evaluate(() => [...document.querySelectorAll('.leaflet-popup,.modal,video,iframe')].map((e) => e.outerHTML.slice(0, 500)).join('\n'))); }
    } catch (e) { console.log('MK', e.message.split('\n')[0]); } await p.close(); }
  { const p = await (await b.newContext({ locale: 'bg-BG' })).newPage(); for (const u of ['https://www.youtube.com/@KalotinaLive/about', 'https://www.youtube.com/@KalotinaLive/streams']) try { await p.goto(u, { timeout: 40000, waitUntil: 'domcontentloaded' }); await p.waitForTimeout(5000); console.log('##### YT', p.url(), (await p.evaluate(() => document.body.innerText.replace(/\s*\n\s*/g, ' | '))).slice(0, 1200)); console.log((await p.content()).match(/"videoId":"[\w-]{11}"/g)?.slice(0, 5)); } catch (e) { console.log('YT', e.message.split('\n')[0]); } }
  await b.close(); srv.close();
})();
