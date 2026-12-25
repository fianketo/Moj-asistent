// Istraživanje: koje zvanične javne kamere postoje sa druge strane granice i kako se prikazuju.
const { chromium } = require('playwright');
const PAGES = [
  ['HR', 'https://www.hak.hr/info/kamere/'], ['HR', 'https://m.hak.hr/kamere.asp'], ['HR', 'https://granica.mup.hr/'],
  ['BA', 'https://ams-rs.com/'], ['BA', 'https://ams-rs.com/kamere/'], ['BA', 'https://bihamk.ba/bs/spi/kamere'], ['BA', 'https://bihamk.ba/'],
  ['ME', 'https://kamere.mup.gov.me/'], ['ME', 'https://www.gov.me/mup/granice'], ['ME', 'https://amscg.org/'],
  ['MK', 'https://roads.org.mk/'], ['MK', 'https://www.amsm.com.mk/'], ['MK', 'https://amsm.mk/'], ['MK', 'https://mvr.gov.mk/'],
  ['BG', 'https://www.api.bg/'], ['BG', 'https://lima.api.bg/'], ['BG', 'https://www.mvr.bg/gdgp'],
  ['HU', 'https://www.utinform.hu/hu'], ['HU', 'https://www.police.hu/hu/hirek-es-informaciok/hatarinfo'],
  ['RO', 'https://www.politiadefrontiera.ro/ro/traficonline/'], ['RO', 'https://www.drdptm.ro/'], ['RO', 'https://www.cnadnr.ro/'],
  ['AGR', 'https://nakordoni.eu/en/id/id_409'], ['AGR', 'https://nakordoni.eu/en/id/id_391'], ['AGR', 'https://nakordoni.eu/en/id/id_411'], ['AGR', 'https://nakordoni.eu/en/id/id_294'], ['AGR', 'https://nakordoni.eu/hu/bcp/tompa-kelebiia'], ['AGR', 'https://nakordoni.eu/en/bcp/bayakovo-batrovtsi'],
];
const NAMES = /bajakov|tovarnik|rača|raca|karakaj|zvornik|šepak|sepak|vardi|kotroman|badovin|pavlovi|bratun|trbu|dobrakov|gostun|ranč|ranc|jabuk|dračen|dracen|špilj|spilj|табан|tabanov|preš|прешев|калотин|kalotin|връшка|vrask|vrška|стрезим|олтоман|олтома|röszke|roszke|tompa|hercegsz|tiszaszig|moravi|vatin|naidă|naida|stamora|kamer|камер|camer|webcam|granic|гранич|frontier|határ/i;
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const [c, u] of PAGES) {
    const ctx = await b.newContext({ locale: 'sr-RS', ignoreHTTPSErrors: false }); const p = await ctx.newPage(); const media = new Map();
    p.on('response', (r) => { const x = r.url(), t = r.headers()['content-type'] || ''; if (/m3u8|\.mpd|mjpg|mjpeg|mpegurl|dash\+xml|webrtc|rtsp/i.test(x + t) || (/image\/jpe?g/.test(t) && /cam|kam|камер|video|snap|live/i.test(x))) media.set(x.slice(0, 220), `${r.status()} ${t} ACAO=${r.headers()['access-control-allow-origin'] || '-'} CORP=${r.headers()['cross-origin-resource-policy'] || '-'} LM=${r.headers()['last-modified'] || '-'}`); });
    try {
      const r = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 40000 }); await p.waitForTimeout(6000);
      const h = r.headers();
      console.log(`\n##### ${c} ${u} -> ${r.status()} ${p.url()} XFO=${h['x-frame-options'] || '-'} CSP=${(h['content-security-policy'] || '-').slice(0, 120)} | ${await p.title()}`);
      const links = await p.evaluate((re) => { const R = new RegExp(re, 'i'), o = new Set(); document.querySelectorAll('a[href],iframe[src],img[src],video[src],source[src],option[value]').forEach((e) => { const s = e.href || e.src || e.value || '', t = (e.textContent || e.alt || e.title || '').trim().replace(/\s+/g, ' ').slice(0, 70); if (R.test(s) || R.test(t)) o.add(`${e.tagName} ${t} => ${s.slice(0, 200)}`); }); return [...o].slice(0, 90); }, NAMES.source);
      console.log(links.join('\n')); if (media.size) console.log('-- medij:\n' + [...media].map(([k, v]) => k + ' :: ' + v).slice(0, 40).join('\n'));
    } catch (e) { console.log(`\n##### ${c} ${u} GREŠKA ${String(e.message).split('\n')[0]}`); }
    await ctx.close();
  }
  await b.close();
})();
