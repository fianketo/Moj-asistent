// Istraživanje: smerovi kamera, oznake i ugrađeni prenosi; slike idu samo u privremeni artefakt.
const { chromium } = require('playwright'); const fs = require('fs');
fs.mkdirSync('/tmp/kam', { recursive: true });
const P = [['MUP-RS', 'https://www.mup.gov.rs/wps/portal/sr/kamer%D0%B5/kamer%D0%B5GP'], ['AMSS', 'https://kamere.amss.org.rs/'], ['ME', 'https://amscg.org/granicni-prelazi'], ['ME', 'https://kamere.mup.gov.me/'], ['MK', 'https://roads.org.mk/patna-mreza/video-kameri/'],
  ...['raca', 'pavlovica-most', 'sepak', 'karakaj', 'visegrad'].map((x) => ['BA', `https://ams-rs.com/granicni-prelaz-${x}/`]), ['HR', 'https://www.hak.hr/'], ['RO', 'https://www.drdptm.ro/'], ['HU', 'https://www.mkif.hu/'], ['BG', 'https://www.bgtoll.bg/']];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const [c, u] of P) {
    const ctx = await b.newContext({ locale: 'sr-RS' }); const p = await ctx.newPage(); const m = new Map();
    p.on('response', (r) => { const x = r.url(), h = r.headers(), t = h['content-type'] || ''; if (/m3u8|\.mpd|mjpg|mpegurl|whep|webrtc/i.test(x + t) || /json/.test(t)) m.set(x.slice(0, 220), `${r.status()} ${t} ACAO=${h['access-control-allow-origin'] || '-'}`); });
    p.on('requestfailed', (r) => { if (/m3u8|kamer|cam/i.test(r.url())) m.set('NEUSPEH ' + r.url().slice(0, 220), r.failure().errorText); });
    try {
      await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(9000);
      const html = await p.content();
      console.log(`\n##### ${c} ${u} -> ${p.url()} | ${await p.title()} | html ${html.length}`);
      const urls = [...new Set(html.match(/(?:https?:)?\/\/[^"'\s<>\\)]+/g) || [])].filter((x) => /m3u8|kamer|камер|cam|satwork|stream|live|video|tabanov|granic/i.test(x) && !/schema|gstatic|googleapis|wp-content\/(plugins|themes)/i.test(x)).slice(0, 70);
      console.log(urls.join('\n'));
      const el = await p.evaluate(() => [...document.querySelectorAll('[data-src],[data-url],[data-stream],[data-id],[data-camera],[data-kamera],[onclick],option,video,iframe')].map((e) => e.outerHTML.replace(/\s+/g, ' ').slice(0, 260)).filter((x) => /cam|kam|камер|m3u8|granic|stream|табан|dobrak|ranč|dračen|tabanov|video/i.test(x)).slice(0, 60));
      if (el.length) console.log('-- elementi:\n' + el.join('\n'));
      if (m.size) console.log('-- mreža:\n' + [...m].map(([k, v]) => k + ' :: ' + v).slice(0, 40).join('\n'));
      const t = await p.evaluate(() => document.body.innerText.replace(/\s*\n\s*/g, ' | '));
      const i = Math.max(0, t.search(/улаз|излаз|ulaz|izlaz|kamere na gran|Видео камери|Табановце|camere|kamera/i) - 100); console.log('-- tekst: ' + t.slice(i, i + (c === 'HR' ? 200 : 1600)));
      const legal = await p.evaluate(() => [...document.querySelectorAll('a')].filter((a) => /uvjet|uslov|pravne|zaštita|impressum|услов|правил|termeni/i.test(a.textContent)).map((a) => a.textContent.trim() + ' => ' + a.href).slice(0, 10)); if (legal.length) console.log('-- uslovi: ' + legal.join(' | '));
      if (['ME', 'MK', 'BA', 'MUP-RS'].includes(c)) await p.screenshot({ path: `/tmp/kam/_${c}_${u.replace(/\W+/g, '_').slice(-28)}.png`, fullPage: true });
    } catch (e) { console.log(`\n##### ${c} ${u} GREŠKA ${String(e.message).split('\n')[0]}`); if (m.size) console.log([...m].map(([k, v]) => k + ' :: ' + v).join('\n')); }
    await ctx.close();
  }
  // slike: da se vidi šta koja kamera gleda
  const IMG = { HAK: [1, 2, 3, 419, 420, 417, 418, 415, 416, 1017, 1018].map((i) => [i, `https://www.hak.hr/info/kamere/${i}.jpg`]),
    AMSRS: ['02_GP_RA01', '02_GP_RA02', '05_GP_PM01', '05_GP_PM02', '06_GP_SP01', '06_GP_SP02', '07_GP_KA01', '07_GP_KA02', '16_GP_VA01', '16_GP_VA02'].map((i) => [i, `https://gp.satwork.net/AMSRS_${i}/slika.jpg`]),
    BIHAMK: [['SEPAK', 'https://video-nadzor.bihamk.ba/videosurveillence/SEPAK.jpg']] };
  for (const [k, l] of Object.entries(IMG)) for (const [i, u] of l) { try { const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://localhost/' } }); const buf = Buffer.from(await r.arrayBuffer()); fs.writeFileSync(`/tmp/kam/${k}_${i}.jpg`, buf); console.log(k, i, r.status, buf.length, r.headers.get('last-modified')); } catch (e) { console.log(k, i, 'GREŠKA', e.message); } }
  await b.close();
})();
