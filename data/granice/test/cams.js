// Test na GitHubu: pravi Chrome, prave kamere – da li video teče sam i da li se slike sa druge strane granice učitavaju u aplikaciji?
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await (await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true })).newPage();
  const errs = [], size = {}; p.on('pageerror', (e) => errs.push(e.message));
  p.on('response', async (r) => { if (/neotel.*\.ts/.test(r.url())) size[r.url().split('/').pop()] = Math.round((+r.headers()['content-length'] || 0) / 1024) + ' KB'; });
  await p.goto('http://localhost:8080/'); await p.waitForTimeout(1500);
  const out = [];
  // 1) svi prelazi: slike druge strane
  for (const n of await p.evaluate(() => { S.notifDismiss = true; return PAIRS.filter((x) => x.far && x.far.pic).map((x) => x.rs); })) {
    await p.evaluate((n) => camSheet(n), n); await p.waitForTimeout(7000);
    out.push(await p.evaluate(() => document.querySelector('#camWrap h3').innerText + ': ' + [...document.querySelectorAll('.cam-v.pic')].map((x) => { const i = x.querySelector('img'); return x.dataset.alt + ' = ' + (i ? `${i.naturalWidth}x${i.naturalHeight}` : 'NE RADI'); }).join(' | ')));
    await p.evaluate(() => closeSheet());
  }
  // 2) video prenosi
  for (const [name, src] of [['Horgoš', 'mup'], ['Horgoš', 'amss'], ['Batrovci', 'mup'], ['Kelebija', 'mup'], ['Sremska Rača', 'mup'], ['Preševo', 'mup']]) {
    await p.evaluate((n) => { window.__camLog = []; camSheet(n); }, name);
    if (src === 'amss') { await p.waitForTimeout(500); await p.click('[data-cam=src][data-v=amss]'); }
    const rows = [];
    for (let i = 0; i < (name === 'Preševo' ? 40 : 15); i++) {
      await p.waitForTimeout(2000);
      rows.push(await p.evaluate(() => [...document.querySelectorAll('.cam-v:not(.pic)')].map((b) => { const v = b.querySelector('video'); return `${v.currentTime.toFixed(1)}${v.paused ? 'P' : ''}${b.classList.contains('loading') ? 'L' : ''}${b.classList.contains('err') ? 'E' : ''}`; }).join(' | ')));
    }
    const log = await p.evaluate(() => [...new Set(window.__camLog || [])].slice(0, 10));
    const info = await p.evaluate(() => camPlayers.map((x) => x.h ? JSON.stringify({ lv: x.h.levels && x.h.levels.map((l) => [l.width, l.height, l.videoCodec, l.audioCodec]), live: x.h.liveSyncPosition }) : 'native'));
    out.push(`== ${name} (${src})\n` + rows.map((r, i) => `${(i + 1) * 2}s: ${r}`).join('\n') + '\nLOG:\n' + log.join('\n') + '\nINFO: ' + info.join(' || '));
    await p.evaluate(() => closeSheet());
  }
  out.push('Tabanovce segmenti: ' + JSON.stringify(size));
  out.push('greške: ' + JSON.stringify(errs));
  require('fs').writeFileSync('data/granice/test/rezultat.txt', out.join('\n\n')); console.log(out.join('\n\n'));
  await b.close();
})();
