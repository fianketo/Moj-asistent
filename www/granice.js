/* Granični prelazi: zvanična vremena čekanja (mađarska policija, svaki sat) + predlog prelaza i linkovi ka zvaničnim kamerama.
 * Kamere se NE preuzimaju niti prikazuju u aplikaciji – otvara se zvanična stranica MUP-a / AMSS-a. */
'use strict';
const GR_URL = 'https://raw.githubusercontent.com/fianketo/Moj-asistent/granice-data/granice.json';
const CAM_MUP = 'https://www.mup.gov.rs/wps/portal/sr/kamer%D0%B5/kamer%D0%B5GP';
const CAM_AMSS = 'https://kamere.amss.org.rs/';
const GR_CAMS = { 'Horgoš': ['mup', 'amss'], 'Kelebija': ['mup'], 'Đala': ['mup'] };
// ostali prelazi sa zvaničnim kamerama (bez podataka o čekanju)
const OTHER_CAMS = [['Batrovci (Hrvatska)', ['mup', 'amss']], ['Šid (Hrvatska)', ['mup']], ['Sremska Rača (BiH)', ['mup']], ['Mali Zvornik (BiH)', ['mup']], ['Kotroman (BiH)', ['mup']], ['Trbušnica (BiH)', ['mup']],
  ['Vatin (Rumunija)', ['mup']], ['Gradina (Bugarska)', ['mup', 'amss']], ['Vrška Čuka (Bugarska)', ['mup']], ['Preševo (S. Makedonija)', ['mup', 'amss']], ['Jabuka (Crna Gora)', ['mup']], ['Gostun (Crna Gora)', ['mup']], ['Špiljani (Crna Gora)', ['mup']]];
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
const camBtns = (list) => list.map((c) => `<button class="btn small" data-gr="cam" data-u="${c === 'mup' ? CAM_MUP : CAM_AMSS}">📹 ${c === 'mup' ? 'MUP' : 'AMSS'}</button>`).join('');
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
          ${GR_CAMS[x.rs] ? `<div class="row" style="margin-top:6px">${camBtns(GR_CAMS[x.rs])}</div>` : ''}</div>
        <span class="gr-chip ${waitCls(x.w)}">${waitTxt(x.w)}</span></div>`).join('')}</div>
      <p class="nut-src">Izvor: ${esc(GR.src)}. ${esc(GR.note)} Ažurirano ${esc(hAgo(GR.updated))}. Predlog = čekanje + približno vreme vožnje iz Novog Sada.</p>
      <div class="grp-h">📹 Kamere na ostalim prelazima</div>
      <div class="grp">${OTHER_CAMS.map(([n, c]) => `<div class="gr-row"><div class="gr-l"><b>${esc(n)}</b></div><div class="row">${camBtns(c)}</div></div>`).join('')}</div>
      <p class="nut-src">Kamere su na zvaničnim stranicama MUP-a Srbije i AMSS-a; aplikacija ih samo otvara i ništa ne preuzima niti čuva.</p>
      <div class="foot"><button class="btn" data-gr="close">Zatvori</button></div></div>`;
  };
  const mount = () => $('#grWrap').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gr]'); if (!b) return;
    const a = b.dataset.gr;
    if (a === 'close') { closeSheet(); return render(); }
    if (a === 'cam') return openExternal(b.dataset.u);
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
