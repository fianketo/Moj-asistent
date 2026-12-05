/* Mapa u režimu vožnje: tvoja pozicija i fiksne kamere za brzinu, okrenuta u pravcu kretanja.
 * Leaflet (BSD-2) + podloga © OpenStreetMap saradnici. Učitava se tek kad se mapa otvori. */
'use strict';
let leafLib = null;
const loadLeaflet = () => leafLib || (leafLib = new Promise((res, rej) => {
  if (window.L) return res(window.L);
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'vendor/leaflet/leaflet.css'; document.head.appendChild(css);
  const sc = document.createElement('script'); sc.src = 'vendor/leaflet/leaflet.js'; sc.onload = () => res(window.L); sc.onerror = () => { leafLib = null; rej(new Error('mapa')); }; document.head.appendChild(sc);
}));
const isDark = () => document.documentElement.dataset.theme === 'dark' || (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);

function baseLayer(L) {
  // standardne OSM pločice (CARTO sada traži ključ); tamna tema = isti prikaz, invertovan u CSS-u
  return L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, className: isDark() ? 'mp-dark' : '',
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> saradnici',
  });
}
// znak ograničenja (beli krug, crvena ivica) – kamera za brzinu
function camIcon(L, c, big) {
  const s = big ? 34 : 26;
  return L.divIcon({ className: 'mp-cam', iconSize: [s, s], iconAnchor: [s / 2, s / 2], html: `<span style="font-size:${big ? 13 : 11}px">${c.lim || '📷'}</span>` });
}
function camsInBounds(b, max = 800) {
  if (!RAD) return [];
  const out = [];
  for (let y = Math.floor(b.getSouth() * 10); y <= Math.floor(b.getNorth() * 10); y++)
    for (let x = Math.floor(b.getWest() * 10); x <= Math.floor(b.getEast() * 10); x++)
      for (const c of RAD.grid.get(y + ':' + x) || []) { if (b.contains([c.lat, c.lon])) { out.push(c); if (out.length >= max) return out; } }
  return out;
}

// ---- zajedničko: kamere koje se osvežavaju pri pomeranju mape
function camLayer(L, map, big) {
  const g = L.layerGroup().addTo(map); let on = true;
  const draw = () => {
    g.clearLayers(); if (!on || !RAD) return;
    if (map.getZoom() < 10) return;
    for (const c of camsInBounds(map.getBounds())) L.marker([c.lat, c.lon], { icon: camIcon(L, c, big), keyboard: false, interactive: !big })
      .bindPopup(`<b>📷 Fiksna kamera</b><br>${c.lim ? 'ograničenje ' + c.lim + ' km/h' : 'ograničenje nepoznato'}`).addTo(g);
  };
  map.on('moveend zoomend', draw);
  loadRad().then(draw).catch(() => {});
  return { draw, set: (v) => { on = v; draw(); } };
}

// ---------------- mapa u režimu vožnje: okrenuta u pravcu kretanja (kao navigacija), ti si dole u sredini
// Leaflet ne okreće mapu, pa se okreće unutrašnji (veći) sloj oko tvoje tačke; strelica i natpis stoje van njega.
const MINI = { map: null, cams: null, L: null, rot: 0, pivot: 0.74 };
async function driveMapMount(el) {
  try { MINI.L = await loadLeaflet(); } catch { el.innerHTML = '<div class="mp-load">Mapa nije dostupna</div>'; return; }
  if (!el.isConnected) return;
  const L = MINI.L;
  el.innerHTML = '<div class="drv-map-in"></div><div class="drv-me">▲</div><div class="drv-attr">© OpenStreetMap</div>';
  const inner = el.firstElementChild;
  MINI.el = el; MINI.inner = inner; sizeMini();
  MINI.map = L.map(inner, { zoomControl: false, attributionControl: false, preferCanvas: true, dragging: false, touchZoom: false, doubleClickZoom: false, scrollWheelZoom: false, boxZoom: false, keyboard: false, fadeAnimation: false, zoomSnap: 0 })
    .setView(DR.last ? [DR.last.lat, DR.last.lon] : [45.2551, 19.8452], 16);
  baseLayer(L).addTo(MINI.map);
  MINI.cams = camLayer(L, MINI.map, true);
  MINI.rs = () => { sizeMini(); MINI.map && MINI.map.invalidateSize(); driveMapUpdate(); };
  addEventListener('resize', MINI.rs);
  setTimeout(MINI.rs, 250);
  driveMapUpdate();
}
// unutrašnji sloj mora da pokrije ceo prozor i kad je okrenut: kvadrat oko tačke (W/2, 74% visine)
function sizeMini() {
  const W = MINI.el.clientWidth, H = MINI.el.clientHeight, px = W / 2, py = H * MINI.pivot;
  const r = Math.ceil(Math.hypot(Math.max(px, W - px), Math.max(py, H - py))) + 24, S2 = r * 2;
  Object.assign(MINI.inner.style, { width: S2 + 'px', height: S2 + 'px', left: (px - r) + 'px', top: (py - r) + 'px' });
  MINI.el.querySelector('.drv-me').style.top = py + 'px';
}
function driveMapUpdate() {
  if (!MINI.map || !DR.last) return;
  const ll = [DR.last.lat, DR.last.lon];
  // okretanje: najkraćim putem (359° → 1° ne vrti ceo krug)
  if (DR.heading != null) { let d = (-DR.heading - MINI.rot) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; MINI.rot += d; }
  MINI.inner.style.transform = `rotate(${MINI.rot}deg)`;
  MINI.el.style.setProperty('--rot', (-MINI.rot) + 'deg'); // brojevi na kamerama ostaju uspravni
  MINI.el.querySelector('.drv-me').textContent = DR.heading == null ? '●' : '▲';
  MINI.map.setView(ll, DR.speed > 100 ? 15 : DR.speed > 60 ? 15.5 : 16.3, { animate: true, duration: 0.9, easeLinearity: 1 });
}
function driveMapStop() {
  try { MINI.map && MINI.map.remove(); } catch { /* */ }
  if (MINI.rs) removeEventListener('resize', MINI.rs);
  Object.assign(MINI, { map: null, cams: null, rot: 0, rs: null, el: null, inner: null });
}

