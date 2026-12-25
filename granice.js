/* Granični prelazi: samo kamere, sa obe strane granice, prelazi u parovima (Batrovci ↔ Bajakovo…).
 * Prikazuju se isključivo zvanični javni prenosi i slike, onako kako ih izvor objavljuje (sa oznakom izvora i vremena);
 * aplikacija ih ne snima i ne čuva. Gde izvor ne dozvoljava prikaz van svog sajta (AMS RS) ili nije mogao da se proveri
 * (MUP Crne Gore), otvara se zvanična stranica. */
'use strict';
const CAM_MUP = 'https://www.mup.gov.rs/wps/portal/sr/kamer%D0%B5/kamer%D0%B5GP';
const CAM_AMSS = 'https://kamere.amss.org.rs/';
// zvanični javni video prenosi MUP-a (isti koje prikazuje sajt MUP-a): [ulaz u Srbiju, izlaz iz Srbije]
const M = (dir, a, b) => [`https://kamere.mup.gov.rs:4443/${dir}/${a}.m3u8`, `https://kamere.mup.gov.rs:4443/${dir}/${b}.m3u8`];
const A = (id) => [`https://kamere.amss.org.rs/${id}1/${id}1.m3u8`, `https://kamere.amss.org.rs/${id}2/${id}2.m3u8`];
const CAMS = {
  'Horgoš': { mup: M('Horgos', 'horgos1', 'horgos2'), amss: A('horgos') }, 'Kelebija': { mup: M('Kelebija', 'kelebija1', 'kelebija2') }, 'Đala': { mup: M('Djala', 'djala2', 'djala1') },
  'Batrovci': { mup: M('Batrovci', 'batrovci1', 'batrovci2'), amss: A('batrovci') }, 'Šid': { mup: M('Sid', 'sid1', 'sid2') },
  'Sremska Rača': { mup: M('SremskaRaca', 'sremskaraca1', 'sremskaraca2') }, 'Mali Zvornik': { mup: M('MaliZvornik', 'malizvornik1', 'malizvornik2') },
  'Kotroman': { mup: M('Kotroman', 'kotroman2', 'kotroman1') }, 'Trbušnica': { mup: M('Trbusnica', 'trbusnica1', 'trbusnica2') },
  'Vatin': { mup: M('Vatin', 'vatin1', 'vatin2') }, 'Gradina': { mup: M('Gradina', 'gradina1', 'gradina2'), amss: A('gradina') },
  'Vrška Čuka': { mup: M('VrskaCuka', 'vrskacuka1', 'vrskacuka2') }, 'Preševo': { mup: M('Presevo', 'presevo1', 'presevo2'), amss: A('presevo') },
  'Jabuka': { mup: M('Jabuka', 'jabuka1', 'jabuka2') }, 'Gostun': { mup: M('Gostun', 'gostun1', 'gostun2') }, 'Špiljani': { mup: M('Spiljani', 'spiljani1', 'spiljani2') },
};
// ---- druga strana granice. pic = zvanične slike koje se same osvežavaju, hls = video prenos, link = samo zvanična stranica
const HAK = (...l) => ({ src: 'HAK – Hrvatski autoklub', site: 'https://www.hak.hr/info/kamere/#granicni-prijelazi', btn: 'Sajt HAK-a',
  pic: l.map(([id, t]) => [t, `https://www.hak.hr/info/kamere/${id}.jpg`]) });
const HR = 'Pogled ka Hrvatskoj', RS = 'Pogled ka Srbiji';
const AMSRS = (slug) => ({ src: 'AMS Republike Srpske', site: `https://ams-rs.com/granicni-prelaz-${slug}/`, btn: 'Otvori kamere AMS RS', link: 'AMS Republike Srpske svoje slike dozvoljava samo na svom sajtu, pa se kamere otvaraju tamo (ulaz i izlaz).' });
const MUPCG = (id) => ({ src: 'MUP Crne Gore', site: `http://kamere.mup.gov.me/kamere.php?kamere=${id}`, btn: 'Otvori kameru MUP-a CG', link: 'Kamera se otvara na zvaničnom sajtu MUP-a Crne Gore.' });
const NEMA = null; // nije pronađena zvanična javna kamera
const GR_LAND = { hr: ['🇭🇷', 'Hrvatska'], ba: ['🇧🇦', 'Bosna i Hercegovina'], me: ['🇲🇪', 'Crna Gora'], hu: ['🇭🇺', 'Mađarska'], ro: ['🇷🇴', 'Rumunija'], bg: ['🇧🇬', 'Bugarska'], mk: ['🇲🇰', 'Severna Makedonija'] };
// [srpska strana, druga strana, država, kamere druge strane]
const PAIRS = [
  ['Batrovci', 'Bajakovo', 'hr', HAK([1, HR + ' 1'], [3, HR + ' 2'], [2, RS])],
  ['Šid', 'Tovarnik', 'hr', HAK([419, HR], [420, RS])],
  ['Bačka Palanka', 'Ilok', 'hr', HAK([417, HR], [418, RS])],
  ['Bogojevo', 'Erdut', 'hr', HAK([415, HR], [416, RS])],
  ['Bezdan', 'Batina', 'hr', HAK([1017, HR], [1018, RS])],
  ['Sremska Rača', 'Rača', 'ba', AMSRS('raca')],
  ['Badovinci', 'Pavlovića most', 'ba', AMSRS('pavlovica-most')],
  ['Trbušnica', 'Šepak', 'ba', { src: 'BIHAMK', site: 'https://bihamk.ba/spi/kamere', btn: 'Sajt BIHAMK-a', pic: [['GP Šepak', 'https://video-nadzor.bihamk.ba/videosurveillence/SEPAK.jpg']] }],
  ['Mali Zvornik', 'Karakaj', 'ba', AMSRS('karakaj')],
  ['Kotroman', 'Vardište', 'ba', AMSRS('visegrad')],
  ['Horgoš', 'Röszke', 'hu', NEMA], ['Kelebija', 'Tompa', 'hu', NEMA], ['Đala', 'Tiszasziget', 'hu', NEMA],
  ['Vatin', 'Moravița', 'ro', NEMA],
  ['Gradina', 'Kalotina', 'bg', NEMA], ['Vrška Čuka', 'Vraška Čuka', 'bg', NEMA],
  ['Preševo', 'Tabanovce', 'mk', { src: 'JP za državne puteve Severne Makedonije', site: 'https://roads.org.mk/patna-mreza/video-kameri/', btn: 'Sajt puteva S. Makedonije', hls: [['GP Tabanovce', 'https://streaming1.neotel.net.mk/stream/tabanovce.m3u8']] }],
  ['Gostun', 'Dobrakovo', 'me', MUPCG('Dobrakovo')], ['Špiljani', 'Dračenovac', 'me', MUPCG('Dracenovac')], ['Jabuka', 'Ranče', 'me', MUPCG('Rance')],
].map(([rs, nb, land, far]) => ({ rs, nb, land, far, near: CAMS[rs] || null }));
const pairOf = (rs) => PAIRS.find((x) => x.rs === rs);
const pairName = (x) => `${x.rs} ↔ ${x.nb}`;
const seen = (x) => !!(x.far && (x.far.pic || x.far.hls)); // druga strana se vidi u samoj aplikaciji

// ---- plejer: hls.js se učitava tek kad zatreba
let hlsLib = null;
const loadHls = () => hlsLib || (hlsLib = new Promise((res, rej) => { if (window.Hls) return res(window.Hls); const sc = document.createElement('script'); sc.src = 'vendor/hls.light.min.js'; sc.onload = () => res(window.Hls); sc.onerror = rej; document.head.appendChild(sc); }));
let camPlayers = [], camStop = 0, camWatch = 0, camGen = 0, picTimer = 0;
const SPORO = /neotel\.net\.mk/; // segmenti od ~40 s: manje kašnjenje iza uživo i strpljiviji čuvar, da se učitavanje ne prekida
function stopCams() {
  clearTimeout(camStop); clearInterval(camWatch); clearInterval(picTimer);
  camPlayers.forEach((p) => { try { p.h && p.h.destroy(); } catch { /* */ } }); camPlayers = [];
  document.querySelectorAll('.cam-v video').forEach((v) => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch { /* */ } });
}
// slike sa druge strane: nova se učita u pozadini pa zameni staru (bez treptanja), na 20 s
function playPics() {
  clearInterval(picTimer);
  const boxes = [...document.querySelectorAll('.cam-v.pic')]; if (!boxes.length) return;
  const one = (box) => {
    const im = new Image();
    im.onload = () => { if (!box.isConnected) return; im.alt = box.dataset.alt; const o = box.querySelector('img'); o ? o.replaceWith(im) : box.prepend(im); box.classList.remove('loading', 'err'); };
    im.onerror = () => { if (!box.isConnected) return; box.classList.remove('loading'); if (!box.querySelector('img')) box.classList.add('err'); };
    im.src = box.dataset.u + '?v=' + Date.now();
  };
  boxes.forEach((b) => { b.classList.remove('paused', 'err'); if (!b.querySelector('img')) b.classList.add('loading'); one(b); });
  picTimer = setInterval(() => { if (!document.hidden) boxes.forEach((b) => b.isConnected && one(b)); }, 20e3);
}
async function playCams(urls) {
  stopCams();
  playPics();
  const gen = ++camGen; // radi samo poslednje pokretanje (dva plejera na istom videu se „otimaju“ o sliku)
  const H = await loadHls().catch(() => null);
  if (gen !== camGen) return;
  const vids = [...document.querySelectorAll('.cam-v video')];
  vids.forEach((v, k) => {
    const box = v.closest('.cam-v'), slow = SPORO.test(urls[k]), p = { v, box, h: null, stuck: 0, lastT: -1, tries: 0, t1: slow ? 45 : 4, t2: slow ? 90 : 10 };
    box.classList.add('loading'); box.classList.remove('err', 'paused');
    v.muted = true; v.playsInline = true;
    const go = () => v.play().catch(() => {});
    v.addEventListener('playing', () => { box.classList.remove('loading', 'err'); p.stuck = 0; });
    v.addEventListener('canplay', go);
    if (H && H.isSupported()) {
      // malo dalje od „živog“ kraja – manje zastajkivanja; sam se oporavlja od grešaka mreže
      const h = new H({ liveSyncDurationCount: slow ? 1 : 3, liveMaxLatencyDurationCount: slow ? 4 : 8, maxBufferLength: 24, backBufferLength: 10,
        manifestLoadingMaxRetry: 6, levelLoadingMaxRetry: 6, fragLoadingMaxRetry: 6, lowLatencyMode: false });
      h.on(H.Events.MANIFEST_PARSED, go);
      h.on(H.Events.ERROR, (e, d) => {
        if (window.__camLog) window.__camLog.push(`${k}:${d.type}/${d.details}${d.fatal ? ' FATAL' : ''}${d.reason ? ' ' + d.reason : ''}${d.error ? ' ' + (d.error.message || d.error) : ''}`.slice(0, 200));
        if (!d.fatal) return;
        const off = d.details === 'manifestLoadError' && d.response && d.response.code === 404; // kamera ne emituje
        if (off) { box.classList.remove('loading'); box.classList.add('err'); setTimeout(() => { if (gen === camGen && box.isConnected && camPlayers.includes(p)) { box.classList.remove('err'); box.classList.add('loading'); h.loadSource(urls[k]); } }, 30e3); return; }
        if (d.type === H.ErrorTypes.NETWORK_ERROR && p.tries++ < 5) { setTimeout(() => h.startLoad(), 1500); }
        else if (d.type === H.ErrorTypes.MEDIA_ERROR && p.tries++ < 5) { h.recoverMediaError(); }
        else { // prenos se prekinuo: javi, pa se posle 15 s sam poveži iz početka
          box.classList.remove('loading'); box.classList.add('err');
          clearTimeout(p.re); p.re = setTimeout(() => { if (gen !== camGen || !box.isConnected || !camPlayers.includes(p)) return; p.tries = 0; p.stuck = 0; box.classList.remove('err'); box.classList.add('loading'); h.detachMedia(); h.loadSource(urls[k]); h.attachMedia(v); }, 15e3);
        }
      });
      h.loadSource(urls[k]); h.attachMedia(v); p.h = h;
    } else { v.src = urls[k]; go(); }
    camPlayers.push(p);
  });
  // čuvar: ako slika stoji, vrati na „uživo“ i ponovo pusti (bez dodira)
  camWatch = setInterval(() => camPlayers.forEach((p) => {
    const { v, box, h } = p;
    if (box.classList.contains('paused') || box.classList.contains('err')) return;
    const moving = v.currentTime !== p.lastT && !v.paused; p.lastT = v.currentTime;
    if (moving) { p.stuck = 0; box.classList.remove('loading'); return; }
    p.stuck++;
    if (v.paused) v.play().catch(() => {});
    if (p.stuck === p.t1 && h) { // ~4 s bez pomaka: skoči na živi kraj
      if (h.liveSyncPosition) { try { v.currentTime = h.liveSyncPosition; } catch { /* */ } }
      h.startLoad(); v.play().catch(() => {});
    }
    if (p.stuck === p.t2 && h) { try { h.recoverMediaError(); } catch { /* */ } v.play().catch(() => {}); }
    if (p.stuck > 3) box.classList.add('loading');
  }), 1000);
  // kao i sajt MUP-a: prenos se sam zaustavi posle 2 min (štedi mobilni internet)
  camStop = setTimeout(() => { stopCams(); document.querySelectorAll('.cam-v').forEach((b) => b.classList.add('paused')); }, 120e3);
}
const vidBox = (l) => `<div class="cam-v" data-cam="tap"><span class="cam-l">${esc(l)}</span><video playsinline muted autoplay></video><span class="cam-st"></span><button class="cam-play" data-cam="play">▶ Nastavi prenos</button></div>`;
// natpis je ispod slike, da ne prekrije oznaku izvora i vreme koje je izvor upisao u sliku
const picBox = ([l, u], nb) => `<figure class="cam-f"><div class="cam-v pic" data-u="${esc(u)}" data-alt="${esc(nb + ' – ' + l)}"><span class="cam-st"></span><button class="cam-play" data-cam="play">▶ Nastavi</button></div><figcaption>${esc(l)}</figcaption></figure>`;
function camSheet(name, back) {
  const x = pairOf(name); if (!x) return;
  const c = x.near, f = x.far, [flag, land] = GR_LAND[x.land];
  GS().last = name; save(false);
  let src = 'mup';
  const urls = () => [...(c ? c[src] : []), ...(f && f.hls ? f.hls.map((h) => h[1]) : [])];
  const draw = () => `<div class="pr-wrap" id="camWrap" data-noprobe><h3>📹 ${esc(pairName(x))}</h3>
    <div class="cam-h">🇷🇸 Srpska strana · ${esc(x.rs)}</div>
    ${c ? `${c.amss ? `<div class="seg seg-in" style="position:static"><button class="${src === 'mup' ? 'on' : ''}" data-cam="src" data-v="mup">MUP Srbije</button><button class="${src === 'amss' ? 'on' : ''}" data-cam="src" data-v="amss">AMSS</button></div>` : ''}
    ${['Ulaz u Srbiju', 'Izlaz iz Srbije'].map(vidBox).join('')}
    <p class="nut-src">Prenos uživo: ${src === 'mup' ? 'MUP Srbije – Uprava granične policije' : 'AMSS i MUP Srbije'}. <a href="#" data-cam="site">Otvori sajt ${src === 'mup' ? 'MUP-a' : 'AMSS-a'}</a></p>` : '<p class="cam-no">Za srpsku stranu ovog prelaza aplikacija nema kameru.</p>'}
    <div class="cam-h">${flag} Druga strana · ${esc(x.nb)}</div>
    ${!f ? `<p class="cam-no">Na drugoj strani (${esc(x.nb)}, ${esc(land)}) nije pronađena zvanična javna kamera.</p>`
    : f.link ? `<p class="cam-no">${esc(f.link)}</p><button class="btn" data-cam="far" style="width:100%">🌐 ${esc(f.btn)}</button>`
    : `${(f.pic || []).map((q) => picBox(q, x.nb)).join('')}${(f.hls || []).map((h) => vidBox(h[0])).join('')}
    <p class="nut-src">Izvor: ${esc(f.src)}. ${f.pic ? 'Slike se osvežavaju na 20 sekundi, a vreme snimka piše na samoj slici.' : 'Prenos kasni oko minut i kreće nešto sporije.'} <a href="#" data-cam="far">${esc(f.btn)}</a></p>`}
    <p class="nut-src">Zvanični javni prenosi; aplikacija ništa ne snima niti čuva. Posle 2 minuta sve se zaustavlja da štedi mobilni internet.</p>
    <div class="foot">${back ? '<button class="btn" data-cam="back">← Svi prelazi</button>' : ''}<button class="btn" data-cam="close">Zatvori</button></div></div>`;
  const mount = () => {
    playCams(urls());
    $('#camWrap').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cam]'); if (!b) return;
      const a = b.dataset.cam;
      if (b.tagName === 'A') e.preventDefault();
      if (a === 'close') { stopCams(); closeSheet(); return render(); }
      if (a === 'back') { stopCams(); return back(); }
      if (a === 'site') return openExternal(src === 'mup' ? CAM_MUP : CAM_AMSS);
      if (a === 'far') return openExternal(f.site);
      if (a === 'play') return playCams(urls());
      if (a === 'tap') { const v = b.querySelector('video'); if (v && v.paused) v.play().catch(() => {}); return; }
      if (a === 'src') { src = b.dataset.v; stopCams(); $('#sheet').innerHTML = draw(); mount(); }
    });
  };
  // i zatvaranje prozora (dodir van njega, povlačenje nadole) zaustavlja prenos; posle toga vrati prethodnu kuku
  if (!window.onSheetClose || !window.onSheetClose.cams) {
    const prev = window.onSheetClose;
    const hook = () => { stopCams(); window.onSheetClose = prev; if (prev) prev(); };
    hook.cams = true; window.onSheetClose = hook;
  }
  openSheet(draw(), mount);
  $('#sheet').scrollTop = 0;
}

const GS = () => (S.gr = Object.assign({ on: false, last: '' }, S.gr || {}));
function grTileHtml() {
  if (!GS().on) return '';
  const x = pairOf(GS().last);
  return `<button class="tile t-gr" data-home="gr"><small>📹 Kamere na granici${x ? ' · poslednje gledano' : ''}</small>
    <div class="t-row"><b class="t-title">${x ? esc(pairName(x)) : 'Izaberi prelaz'}</b><span class="t-cta">Prikaži</span></div></button>`;
}
const camTag = (x) => (x.near && seen(x) ? '📹 obe strane' : x.near ? '📹 Srbija' : seen(x) ? `📹 ${GR_LAND[x.land][1]}` : '🌐 sajt');
function grSheet() {
  const row = (x) => `<div class="gr-row" data-gr="cam" data-n="${esc(x.rs)}" role="button" tabindex="0"><div class="gr-l"><b>${esc(pairName(x))}</b>${x.far && x.far.link && x.near ? `<small>${esc(x.nb)}: na sajtu ${esc(x.far.src)}</small>` : ''}</div><span class="gr-chip ${x.near && seen(x) ? 'w0' : ''}">${camTag(x)}</span></div>`;
  const last = pairOf(GS().last);
  openSheet(`<div class="pr-wrap" id="grWrap"><h3>🛂 Kamere na granici</h3>
    <p class="meta">Dodirni prelaz da vidiš kamere sa srpske i sa druge strane.</p>
    ${last ? `<div class="grp-h">🕘 Poslednje gledano</div><div class="grp">${row(last)}</div>` : ''}
    ${Object.entries(GR_LAND).map(([k, [fl, n]]) => `<div class="grp-h">${fl} ${n}</div><div class="grp">${PAIRS.filter((x) => x.land === k).map(row).join('')}</div>`).join('')}
    <p class="nut-src">Izvori: MUP Srbije, AMSS, HAK, BIHAMK, AMS Republike Srpske, MUP Crne Gore i JP za državne puteve Severne Makedonije.</p>
    <div class="foot"><button class="btn" data-gr="close">Zatvori</button></div></div>`, () => {
    const act = (e) => { const b = e.target.closest('[data-gr]'); if (!b) return; if (b.dataset.gr === 'close') { closeSheet(); return render(); } camSheet(b.dataset.n, grSheet); };
    $('#grWrap').addEventListener('click', act);
    $('#grWrap').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.classList.contains('gr-row')) act(e); });
  });
  $('#sheet').scrollTop = 0;
}
function grSettingsCard() {
  return `<h2>Granični prelazi</h2><div class="card">
    <label class="switch" style="margin-top:0"><input type="checkbox" id="grOn" ${GS().on ? 'checked' : ''}> Prikaži kamere na granici na ekranu Danas</label>
    <p>Zvanične kamere na graničnim prelazima, u parovima: srpska strana i druga strana granice (Batrovci ↔ Bajakovo, Šid ↔ Tovarnik…).</p>
    <button class="btn small" data-act="gr-open">📹 Otvori kamere</button></div>`;
}
document.addEventListener('change', (e) => { if (e.target.id === 'grOn') { GS().on = e.target.checked; save(false); render(); } });
