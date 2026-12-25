// Istraživanje: koje zvanične javne kamere postoje sa druge strane granice i kako se prikazuju.
const { chromium } = require('playwright');
const AMS = ['raca', 'pavlovica-most', 'sepak', 'karakaj', 'visegrad'].map((x) => ['BA', `https://ams-rs.com/granicni-prelaz-${x}/`]);
const PAGES = [['HR', 'https://www.hak.hr/info/kamere/#granicni-prijelazi', 'Granični prijelazi'], ['HR', 'https://www.hak.hr/info/kamere/', 'A3 Bregana-Zagreb-Lipovac'],
  ['HR', 'https://www.hak.hr/uvjeti-koristenja/'], ...AMS, ['BA', 'https://ams-rs.com/granicni-prelazi-hrvatska/'], ['BA', 'https://bihamk.ba/spi/kamere'],
  ['ME', 'https://amscg.org/granicni-prelazi'], ['MK', 'https://roads.org.mk/patna-mreza/video-kameri/'], ['MK', 'https://amsm.mk/sostojba-na-patishta/video-kameri/'],
  ['RO', 'https://www.politiadefrontiera.ro/ro/traficonline/?vw=2'], ['RO', 'https://www.cnair.ro/'], ['HU', 'https://www.kozut.hu/'], ['HU', 'https://utinform.hu/'], ['BG', 'https://api.bg/'], ['BG', 'https://www.customs.bg/']];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const [c, u, click] of PAGES) {
    const ctx = await b.newContext({ locale: 'sr-RS' }); const p = await ctx.newPage(); const media = new Map();
    p.on('response', (r) => { const x = r.url(), h = r.headers(), t = h['content-type'] || ''; if (/m3u8|\.mpd|mjpg|mjpeg|mpegurl|dash\+xml|whep|webrtc|rtsp/i.test(x + t) || (/image\/jpe?g/.test(t) && !/wp-content|assets\/(img|photos)/i.test(x))) media.set(x.slice(0, 240), `${r.status()} ${t} len=${h['content-length'] || '-'} ACAO=${h['access-control-allow-origin'] || '-'} XFO=${h['x-frame-options'] || '-'} LM=${h['last-modified'] || '-'}`); });
    p.on('framenavigated', (f) => { if (f !== p.mainFrame()) media.set('FRAME ' + f.url().slice(0, 240), ''); });
    try {
      const r = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 40000 }); await p.waitForTimeout(4000);
      if (click) { await p.getByText(click, { exact: false }).first().click({ timeout: 5000, force: true }).catch((e) => console.log('klik nije uspeo', String(e.message).slice(0, 100))); await p.waitForTimeout(5000); for (let i = 0; i < 12; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(350); } }
      await p.waitForTimeout(6000);
      console.log(`\n##### ${c} ${u} -> ${r.status()} ${p.url()} | ${await p.title()}`);
      const d = await p.evaluate(() => { const o = []; document.querySelectorAll('img,iframe,video,source').forEach((e) => { const s = e.currentSrc || e.src || e.dataset.src || ''; if (!s || /logo|icon|\.svg|\.png/i.test(s)) return; const b = e.closest('figure,li,.item,.card,article,div'); o.push(`${e.tagName} [${(e.alt || e.title || '').slice(0, 80)}] {${(b && b.parentElement ? b.parentElement.innerText : '').trim().replace(/\s+/g, ' ').slice(0, 90)}} ${s.slice(0, 220)}`); });
        const src = [...new Set((document.documentElement.outerHTML.match(/https?:[^"'\s<>\\]+(?:m3u8|\.mpd|webrtc|whep|mjpg|embed|player)[^"'\s<>\\]*/gi) || []))].slice(0, 40);
        return { o: [...new Set(o)].slice(0, 90), src, txt: document.body.innerText.replace(/\n\s*\n+/g, '\n').slice(0, 1500) }; });
      console.log(d.o.join('\n')); if (d.src.length) console.log('-- u kodu:\n' + d.src.join('\n'));
      if (media.size) console.log('-- medij:\n' + [...media].map(([k, v]) => k + ' :: ' + v).slice(0, 60).join('\n'));
      console.log('-- tekst: ' + d.txt.replace(/\n/g, ' | '));
      const rights = await p.evaluate(() => document.body.innerText.split(/\n|(?<=\.)\s/).filter((l) => /preuzim|zabranj|autorsk|pridržan|zadržan|dozvol|suglasnost|saglasnost|забран|авторск|дозвол/i.test(l)).slice(0, 12).map((l) => l.slice(0, 300)));
      if (rights.length) console.log('-- prava: ' + rights.join(' || '));
    } catch (e) { console.log(`\n##### ${c} ${u} GREŠKA ${String(e.message).split('\n')[0]}`); }
    await ctx.close();
  }
  await b.close();
})();
