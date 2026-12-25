// Severna Makedonija: koji zvanični prenos je Tabanovce i da li sme da se prikaže u aplikaciji.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] }); const p = await b.newPage({ viewport: { width: 1300, height: 1000 } });
  await p.goto('https://roads.org.mk/patna-mreza/video-kameri/', { timeout: 60000, waitUntil: 'domcontentloaded' }); await p.waitForTimeout(10000);
  const n = await p.evaluate(() => document.querySelectorAll('.leaflet-marker-icon').length); const seen = new Set();
  for (let i = 0; i < n; i++) {
    await p.evaluate((i) => { const c = document.querySelector('.leaflet-popup-close-button'); if (c) c.click(); const m = document.querySelectorAll('.leaflet-marker-icon')[i]; if (m) m.click(); }, i); await p.waitForTimeout(3500);
    const t = await p.evaluate(() => { const q = document.querySelector('.leaflet-popup'); return q ? q.innerText.trim().replace(/\s+/g, ' ').slice(0, 160) + ' => ' + [...q.querySelectorAll('iframe,video,img,a')].map((e) => e.src || e.href).filter(Boolean).join(' , ') : '-'; });
    if (!seen.has(t)) { seen.add(t); console.log('MK', i, t); }
  }
  const S = [...new Set([...seen].join(' ').match(/https:\/\/[^ ,=]+m3u8/g) || [])];
  for (const u of S.filter((x) => /taban|bogor|blace/i.test(x)).concat(S.slice(0, 1))) for (const h of [{}, { Origin: 'https://localhost', Referer: 'https://localhost/' }]) try { const r = await fetch(u, { headers: h }); console.log('HLS', u, JSON.stringify(h), r.status, 'ACAO=' + r.headers.get('access-control-allow-origin'), (await r.text()).slice(0, 200).replace(/\n/g, ' ')); } catch (e) { console.log('HLS', u, e.message); }
  try { const r = await fetch('https://roads.org.mk/streamer.html'); console.log('STREAMER', r.status, 'XFO=' + r.headers.get('x-frame-options'), 'CSP=' + r.headers.get('content-security-policy'), (await r.text()).slice(0, 1800)); } catch (e) { console.log(e.message); }
  for (const k of ['Dobrakovo', 'Dracenovac', 'Rance']) for (const s of ['http', 'https']) try { const r = await fetch(`${s}://kamere.mup.gov.me/kamere.php?kamere=${k}`, { signal: AbortSignal.timeout(20000) }); console.log('ME', s, k, r.status, 'XFO=' + r.headers.get('x-frame-options'), (await r.text()).slice(0, 900)); } catch (e) { console.log('ME', s, k, e.message, e.cause && e.cause.code); }
  await b.close();
})();
