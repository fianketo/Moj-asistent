/* Granični prelazi: zvanična vremena čekanja (mađarska policija, svaki sat) + predlog prelaza i linkovi ka zvaničnim kamerama.
 * Kamere se NE preuzimaju niti prikazuju u aplikaciji – otvara se zvanična stranica MUP-a / AMSS-a. */
'use strict';
const GR_URL = 'https://raw.githubusercontent.com/fianketo/Moj-asistent/granice-data/granice.json';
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
const GR_CAMS = { 'Horgoš': 'Horgoš', 'Kelebija': 'Kelebija', 'Đala': 'Đala' };
const OTHER_CAMS = [['Batrovci', 'Hrvatska'], ['Šid', 'Hrvatska'], ['Sremska Rača', 'BiH'], ['Mali Zvornik', 'BiH'], ['Kotroman', 'BiH'], ['Trbušnica', 'BiH'],
  ['Vatin', 'Rumunija'], ['Gradina', 'Bugarska'], ['Vrška Čuka', 'Bugarska'], ['Preševo', 'S. Makedonija'], ['Jabuka', 'Crna Gora'], ['Gostun', 'Crna Gora'], ['Špiljani', 'Crna Gora']];

// ---- plejer: hls.js se učitava tek kad zatreba
let hlsLib = null;
const loadHls = () => hlsLib || (hlsLib = new Promise((res, rej) => { if (window.Hls) return res(window.Hls); const sc = document.createElement('script'); sc.src = 'vendor/hls.light.min.js'; sc.onload = () => res(window.Hls); sc.onerror = rej; document.head.appendChild(sc); }));
let camPlayers = [], camStop = 0, camWatch = 0, camGen = 0;
function stopCams() {
  clearTimeout(camStop); clearInterval(camWatch);
  camPlayers.forEach((p) => { try { p.h && p.h.destroy(); } catch { /* */ } }); camPlayers = [];
  document.querySelectorAll('.cam-v video').forEach((v) => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch { /* */ } });
}
async function playCams(urls) {
  stopCams();
  const gen = ++camGen; // radi samo poslednje pokretanje (dva plejera na istom videu se „otimaju“ o sliku)
  const H = await loadHls().catch(() => null);
  if (gen !== camGen) return;
  const vids = [...document.querySelectorAll('.cam-v video')];
  vids.forEach((v, k) => {
    const box = v.closest('.cam-v'), p = { v, box, h: null, stuck: 0, lastT: -1, tries: 0 };
    box.classList.add('loading'); box.classList.remove('err', 'paused');
    v.muted = true; v.playsInline = true;
    const go = () => v.play().catch(() => {});
    v.addEventListener('playing', () => { box.classList.remove('loading', 'err'); p.stuck = 0; });
    v.addEventListener('canplay', go);
    if (H && H.isSupported()) {
      // malo dalje od „živog“ kraja – manje zastajkivanja; sam se oporavlja od grešaka mreže
      const h = new H({ liveSyncDurationCount: 3, liveMaxLatencyDurationCount: 8, maxBufferLength: 24, backBufferLength: 10,
        manifestLoadingMaxRetry: 6, levelLoadingMaxRetry: 6, fragLoadingMaxRetry: 6, lowLatencyMode: false });
      h.on(H.Events.MANIFEST_PARSED, go);
      h.on(H.Events.ERROR, (e, d) => {
        if (window.__camLog) window.__camLog.push(`${k}:${d.type}/${d.details}${d.fatal ? ' FATAL' : ''}${d.reason ? ' ' + d.reason : ''}${d.error ? ' ' + (d.error.message || d.error) : ''}`.slice(0, 200));
        if (!d.fatal) return;
        const off = d.details === 'manifestLoadError' && d.response && d.response.code === 404; // kamera ne emituje
        if (off) { box.classList.remove('loading'); box.classList.add('err'); setTimeout(() => { if (gen === camGen && box.isConnected) { box.classList.remove('err'); box.classList.add('loading'); h.loadSource(urls[k]); } }, 30e3); return; }
        if (d.type === H.ErrorTypes.NETWORK_ERROR && p.tries++ < 5) { setTimeout(() => h.startLoad(), 1500); }
        else if (d.type === H.ErrorTypes.MEDIA_ERROR && p.tries++ < 5) { h.recoverMediaError(); }
        else { box.classList.remove('loading'); box.classList.add('err'); }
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
    if (p.stuck === 4 && h) { // ~4 s bez pomaka: skoči na živi kraj
      if (h.liveSyncPosition) { try { v.currentTime = h.liveSyncPosition; } catch { /* */ } }
      h.startLoad(); v.play().catch(() => {});
    }
    if (p.stuck === 10 && h) { try { h.recoverMediaError(); } catch { /* */ } v.play().catch(() => {}); }
    if (p.stuck > 3) box.classList.add('loading');
  }), 1000);
  // kao i sajt MUP-a: prenos se sam zaustavi posle 2 min (štedi mobilni internet)
  camStop = setTimeout(() => { stopCams(); document.querySelectorAll('.cam-v').forEach((b) => b.classList.add('paused')); }, 120e3);
}
function camSheet(name, back) {
  const c = CAMS[name]; if (!c) return;
  let src = 'mup';
  const draw = () => `<div class="pr-wrap" id="camWrap" data-noprobe><h3>📹 ${esc(name)}</h3>
    ${c.amss ? `<div class="seg seg-in" style="position:static"><button class="${src === 'mup' ? 'on' : ''}" data-cam="src" data-v="mup">MUP Srbije</button><button class="${src === 'amss' ? 'on' : ''}" data-cam="src" data-v="amss">AMSS</button></div>` : ''}
    ${['Ulaz u Srbiju', 'Izlaz iz Srbije'].map((l) => `<div class="cam-v" data-cam="tap"><span class="cam-l">${l}</span><video playsinline muted autoplay></video><span class="cam-st"></span><button class="cam-play" data-cam="play">▶ Nastavi prenos</button></div>`).join('')}
    <p class="nut-src">Prenos uživo: ${src === 'mup' ? 'MUP Srbije – Uprava granične policije' : 'AMSS i MUP Srbije'} (javni prenos sa zvaničnog sajta). Aplikacija ništa ne snima niti čuva. Prenos se zaustavlja posle 2 minuta da štedi mobilni internet.</p>
    <div class="foot">${back ? '<button class="btn" data-cam="back">← Nazad</button>' : ''}<button class="btn" data-cam="site">🌐 Sajt ${src === 'mup' ? 'MUP-a' : 'AMSS-a'}</button><button class="btn" data-cam="close">Zatvori</button></div></div>`;
  const mount = () => {
    playCams(c[src]);
    $('#camWrap').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cam]'); if (!b) return;
      const a = b.dataset.cam;
      if (a === 'close') { stopCams(); return closeSheet(); }
      if (a === 'back') { stopCams(); return back(); }
      if (a === 'site') return openExternal(src === 'mup' ? CAM_MUP : CAM_AMSS);
      if (a === 'play') return playCams(c[src]);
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
}
let GR = null;
const GS = () => (S.gr = Object.assign({ on: false, dir: 'hu' }, S.gr || {}));
async function loadGr(force) {
  if (GR && !force && Date.now() - GR.loadedAt < 15 * 60e3) return GR;
  let cache = null; try { cache = await caches.open('asistent-okolina'); } catch { /* */ }
  let d = null;
  try { const r = await fetch(GR_URL, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); if (cache) await cache.put(GR_URL, r.clone()); d = await r.json(); }
  catch (e) { if (cache) { const r = await cache.match(GR_URL); if (r) d = await r.json().catch(() => null); } if (!d) throw e; }
  d.loadedAt = Date.now(); GR = d; return d;
}
function openNow(hours, d = new Date()) {
  const m = String(hours).replace(/\./g, ':').match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/);
  if (!m) return true;
  const a = +m[1] * 60 + +m[2], b = +m[3] * 60 + +m[4], n = d.getHours() * 60 + d.getMinutes();
  return b >= 24 * 60 || a === b ? true : n >= a && n < b;
}
const waitTxt = (w) => (w.min == null ? (w.text || '–') : w.min === 0 ? 'do 15 min' : w.min >= 60 ? `${fmtNum(Math.round(w.min / 6) / 10)} h` : `${w.min} min`);
const waitCls = (w) => (w.min == null ? '' : w.min <= 15 ? 'w0' : w.min <= 60 ? 'w1' : 'w2');
function grRank(dir) {
  const k = dir === 'hu' ? 'to_hu' : 'to_rs';
  return GR.crossings.filter((x) => x.cars).map((x) => ({ ...x, w: x[k], open: openNow(x.hours), total: (x[k].min == null ? 999 : Math.max(x[k].min, 10)) + (x.drive_ns || 150) }))
    .sort((a, b) => (b.open - a.open) || a.total - b.total);
}
function grBest(dir) { const r = grRank(dir).filter((x) => x.open && x.w.min != null); return r[0]; }
function grTileHtml() {
  if (!GS().on) return '';
  if (!GR) return `<button class="tile t-gr" data-home="gr"><small>🛂 Granica</small><b class="t-title">Učitavam…</b></button>`;
  const b = grBest(GS().dir), h = GR.crossings.find((x) => x.rs === 'Horgoš');
  return `<button class="tile t-gr" data-home="gr"><small>🛂 Granica ${GS().dir === 'hu' ? 'ka Mađarskoj' : 'ka Srbiji'} · predlog</small>
    <div class="t-row" style="align-items:flex-end"><div><div class="t-big">${b ? esc(b.rs) : '–'}</div><small>${b ? 'čekanje ' + waitTxt(b.w) : 'nema podataka'}</small></div>
    ${h ? `<span class="gr-chip ${waitCls(h[GS().dir === 'hu' ? 'to_hu' : 'to_rs'])}">Horgoš ${waitTxt(h[GS().dir === 'hu' ? 'to_hu' : 'to_rs'])}</span>` : ''}</div></button>`;
}
const camBtn = (name) => `<button class="btn small" data-gr="cam" data-n="${esc(name)}">📹 Kamere uživo</button>`;
async function grSheet() {
  openSheet('<div class="pr-wrap"><h3>🛂 Granični prelazi</h3><p class="meta">Učitavam…</p></div>');
  try { await loadGr(); } catch (e) { return openSheet(`<div class="pr-wrap"><h3>🛂 Granični prelazi</h3><p>Podaci trenutno nisu dostupni (${esc(e.message)}).</p><div class="foot"><button class="btn" onclick="closeSheet()">Zatvori</button></div></div>`); }
  const draw = () => {
    const dir = GS().dir, list = grRank(dir), best = grBest(dir);
    return `<div class="pr-wrap" id="grWrap"><h3>🛂 Granični prelazi</h3>
      <div class="seg seg-in" style="position:static"><button class="${dir === 'hu' ? 'on' : ''}" data-gr="dir" data-v="hu">Ka Mađarskoj</button><button class="${dir === 'rs' ? 'on' : ''}" data-gr="dir" data-v="rs">Ka Srbiji</button></div>
      ${best ? `<div class="gr-best"><small>💡 PREDLOG IZ NOVOG SADA</small><b>${esc(best.rs)}</b><span>čekanje ${waitTxt(best.w)}${best.drive_ns ? ` · vožnja ≈ ${fmtMin(best.drive_ns)}` : ''} · ${esc(best.hours)}</span></div>` : ''}
      <div class="grp">${list.map((x) => `<div class="gr-row ${x.open ? '' : 'closed'}">
        <div class="gr-l"><b>${esc(x.rs)}</b><small>${esc(x.hu)} · ${x.open ? esc(x.hours) : 'zatvoreno sada (' + esc(x.hours) + ')'}${x.drive_ns ? ` · ≈ ${fmtMin(x.drive_ns)} od NS` : ''}</small>
          ${GR_CAMS[x.rs] ? `<div class="row" style="margin-top:6px">${camBtn(GR_CAMS[x.rs])}</div>` : ''}</div>
        <span class="gr-chip ${waitCls(x.w)}">${waitTxt(x.w)}</span></div>`).join('')}</div>
      <p class="nut-src">Izvor: ${esc(GR.src)}. ${esc(GR.note)} Ažurirano ${esc(hAgo(GR.updated))}. Predlog = čekanje + približno vreme vožnje iz Novog Sada.</p>
      <div class="grp-h">📹 Kamere na ostalim prelazima</div>
      <div class="grp">${OTHER_CAMS.map(([n, c]) => `<div class="gr-row" data-gr="cam" data-n="${esc(n)}" style="cursor:pointer"><div class="gr-l"><b>${esc(n)}</b><small>${esc(c)}</small></div><span class="gr-chip">📹 Uživo ›</span></div>`).join('')}</div>
      <p class="nut-src">Kamere su zvanični javni prenosi MUP-a Srbije i AMSS-a; aplikacija ih samo prikazuje i ništa ne snima niti čuva.</p>
      <div class="foot"><button class="btn" data-gr="close">Zatvori</button></div></div>`;
  };
  const mount = () => $('#grWrap').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gr]'); if (!b) return;
    const a = b.dataset.gr;
    if (a === 'close') { closeSheet(); return render(); }
    if (a === 'cam') return camSheet(b.dataset.n, grSheet);
    if (a === 'dir') { GS().dir = b.dataset.v; save(false); }
    $('#sheet').innerHTML = draw(); mount();
  });
  openSheet(draw(), mount);
}
function refreshGrHome() {
  if (!GS().on) return;
  loadGr().then(() => { const t = $('#grTile'); if (t && tab === 'danas' && $('#sheetBg').hidden) t.outerHTML = grTileHtml().replace('<button', '<button id="grTile"'); }).catch(() => {});
}
function grSettingsCard() {
  return `<h2>Granični prelazi</h2><div class="card">
    <label class="switch" style="margin-top:0"><input type="checkbox" id="grOn" ${GS().on ? 'checked' : ''}> Prikaži gužve na granici na ekranu Danas</label>
    <p>Zvanična vremena čekanja na prelazima prema Mađarskoj (mađarska policija, osvežava se svakog sata), predlog prelaza sa najmanjom gužvom i linkovi ka zvaničnim kamerama MUP-a i AMSS-a.</p>
    <button class="btn small" data-act="gr-open">🛂 Otvori granične prelaze</button></div>`;
}
document.addEventListener('change', (e) => { if (e.target.id === 'grOn') { GS().on = e.target.checked; save(false); render(); } });
document.addEventListener('DOMContentLoaded', () => setInterval(() => tab === 'danas' && refreshGrHome(), 20 * 60e3));
