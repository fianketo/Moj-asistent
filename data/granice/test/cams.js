// Test na GitHubu: pravi Chrome, pravi prenosi MUP-a – da li slika teče sama, bez dodira?
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await (await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:8080/'); await p.waitForTimeout(1500);
  const out = [];
  for (const [name, src] of [['Horgoš', 'mup'], ['Horgoš', 'amss'], ['Batrovci', 'mup'], ['Kelebija', 'mup'], ['Sremska Rača', 'mup']]) {
    await p.evaluate((n) => { S.notifDismiss = true; window.__camLog = []; camSheet(n); }, name);
    if (src === 'amss') { await p.waitForTimeout(500); await p.click('[data-cam=src][data-v=amss]'); }
    const rows = [];
    for (let i = 0; i < 20; i++) {
      await p.waitForTimeout(2000);
      rows.push(await p.evaluate(() => [...document.querySelectorAll('.cam-v')].map((b) => { const v = b.querySelector('video'); return `${v.currentTime.toFixed(1)}${v.paused ? 'P' : ''}${b.classList.contains('loading') ? 'L' : ''}${b.classList.contains('err') ? 'E' : ''}`; }).join(' | ')));
    }
    
    const log = await p.evaluate(() => [...new Set(window.__camLog || [])].slice(0, 10));
    const info = await p.evaluate(() => camPlayers.map((x) => x.h ? JSON.stringify({ lv: x.h.levels && x.h.levels.map((l) => [l.width, l.height, l.videoCodec, l.audioCodec]), live: x.h.liveSyncPosition }) : 'native'));
    out.push(`== ${name} (${src})\n` + rows.map((r, i) => `${(i + 1) * 2}s: ${r}`).join('\n') + '\nLOG:\n' + log.join('\n') + '\nINFO: ' + info.join(' || '));
    await p.evaluate(() => closeSheet());
  }
  out.push('greške: ' + JSON.stringify(errs));
  require('fs').writeFileSync('data/granice/test/rezultat.txt', out.join('\n\n')); console.log(out.join('\n\n'));
  await b.close();
})();
