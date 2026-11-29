/* Mapa: tvoja lokacija, fiksne kamere za brzinu, zone parkinga (Novi Sad), parkirano auto i sačuvana mesta.
 * Leaflet (BSD-2) + podloga © OpenStreetMap saradnici. Učitava se tek kad se mapa otvori. */
'use strict';
let leafLib = null;
const loadLeaflet = () => leafLib || (leafLib = new Promise((res, rej) => {
  if (window.L) return res(window.L);
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'vendor/leaflet/leaflet.css'; document.head.appendChild(css);
  const sc = document.createElement('script'); sc.src = 'vendor/leaflet/leaflet.js'; sc.onload = () => res(window.L); sc.onerror = () => { leafLib = null; rej(new Error('mapa')); }; document.head.appendChild(sc);
}));
const MP = () => (S.map = Object.assign({ cams: true, zones: true, car: true, spots: true }, S.map || {}));
const isDark = () => document.documentElement.dataset.theme === 'dark' || (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
const NS_COL = { ekstra: '#a16207', crvena: '#dc2626', plava: '#2563eb', bela: '#94a3b8' };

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

// ---------------- velika mapa
const MAPST = { map: null, me: null, acc: null, watch: null, follow: false, last: null };
async function openMap(focus) {
  openSheet(`<div class="mp-wrap" data-noprobe>
    <div class="mp-head"><h3 style="margin:0">🗺️ Mapa</h3><span class="grow"></span><button class="iconbtn" data-mp="close" aria-label="Zatvori">✕</button></div>
    <div class="chips mp-chips">
      <button class="chip ${MP().cams ? 'on' : ''}" data-mpl="cams">📷 Kamere</button>
      <button class="chip ${MP().zones ? 'on' : ''}" data-mpl="zones">🅿️ Zone NS</button>
      <button class="chip ${MP().car ? 'on' : ''}" data-mpl="car">🚗 Moje auto</button>
      <button class="chip ${MP().spots ? 'on' : ''}" data-mpl="spots">📍 Moja mesta</button>
    </div>
    <div id="mpMap" class="mp-map" data-noswipe><div class="mp-load">Učitavam mapu…</div></div>
    <div class="mp-fab"><button class="mp-btn" data-mp="me" aria-label="Moja lokacija">◎</button></div>
    <div id="mpInfo" class="mp-info"></div></div>`, () => {
    $('#sheet').classList.add('full');
    $('#sheet').querySelector('.mp-wrap').addEventListener('click', (e) => {
      const b = e.target.closest('[data-mp], [data-mpl]'); if (!b) return;
      if (b.dataset.mp === 'close') return closeSheet();
      if (b.dataset.mp === 'me') { MAPST.follow = true; if (MAPST.last) MAPST.map.setView(MAPST.last, Math.max(MAPST.map.getZoom(), 16)); else toast('Tražim tvoju lokaciju…'); return; }
      if (b.dataset.mp === 'nav') return openExternal(`https://www.google.com/maps/dir/?api=1&destination=${b.dataset.ll}&travelmode=walking`);
      const k = b.dataset.mpl; if (!k) return;
      MP()[k] = !MP()[k]; save(false); b.classList.toggle('on', MP()[k]); MAPST.apply && MAPST.apply();
    });
  });
  const prev = window.onSheetClose;
  window.onSheetClose = () => { stopMap(); $('#sheet').classList.remove('full'); window.onSheetClose = prev; };
  let L; try { L = await loadLeaflet(); } catch { $('#mpMap').innerHTML = '<div class="mp-load">Mapa trenutno nije dostupna (internet)</div>'; return; }
  const el = $('#mpMap'); if (!el) return;
  el.innerHTML = '';
  const map = L.map(el, { zoomControl: false, attributionControl: true, preferCanvas: true }).setView(focus || [45.2551, 19.8452], focus ? 17 : 13);
  MAPST.map = map; baseLayer(L).addTo(map); map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  map.on('dragstart', () => { MAPST.follow = false; });

  const cams = camLayer(L, map, false);
  const zones = L.layerGroup(), car = L.layerGroup(), spots = L.layerGroup();
  // zone parkinga Novi Sad (katastar Parking servisa)
  if (typeof loadNs === 'function') loadNs().then((d) => {
    if (!d) return; const rnd = L.canvas({ padding: 0.3 });
    for (let i = 0; i < d.n; i++) {
      const z = d.zones[d.pts[i * 4 + 2]], ci = d.pts[i * 4 + 3];
      L.circleMarker([d.lat[i], d.lng[i]], { renderer: rnd, radius: 3, weight: 0, fillOpacity: 0.55, fillColor: NS_COL[z] || '#64748b' })
        .bindPopup(`<b>${esc(z[0].toUpperCase() + z.slice(1))} zona</b>${ci >= 0 ? '<br>' + esc(d.codes[ci][0] + ' · ' + d.codes[ci][1]) : ''}`).addTo(zones);
    }
  });
  // parkirano auto (telefon ga sam prepozna) i sačuvana parking mesta
  const lp = typeof homePark === 'function' ? homePark() : null;
  if (lp && lp.loc) {
    const ll = lp.loc.split(',').map(Number);
    L.marker(ll, { icon: L.divIcon({ className: 'mp-car', iconSize: [38, 38], iconAnchor: [19, 19], html: '🚗' }) })
      .bindPopup(`<b>Ovde je auto</b><br>${lp.zone ? esc(lp.zone) + '<br>' : ''}parkirano ${esc(fmtWhen(lp.at))}<br><button class="btn small" data-mp="nav" data-ll="${esc(lp.loc)}" style="margin-top:6px">🧭 Vodi me peške</button>`).addTo(car);
  }
  for (const sp of (S.parking && S.parking.spots) || []) {
    L.marker([sp.lat, sp.lng], { icon: L.divIcon({ className: 'mp-spot', iconSize: [28, 28], iconAnchor: [14, 28], html: '📍' }) })
      .bindPopup(`<b>Sačuvano parking mesto</b>${sp.zone ? '<br>' + esc((typeof zoneById === 'function' && zoneById(sp.zone) || {}).name || '') : ''}`).addTo(spots);
  }
  MAPST.apply = () => {
    cams.set(MP().cams);
    for (const [k, g] of [['zones', zones], ['car', car], ['spots', spots]]) { if (MP()[k]) g.addTo(map); else g.remove(); }
    $('#mpInfo').textContent = MP().cams && map.getZoom() < 10 ? 'Približi mapu da vidiš kamere za brzinu' : '';
  };
  map.on('zoomend', () => MAPST.apply());
  MAPST.apply();
  // tvoja lokacija (plava tačka)
  if (navigator.geolocation) MAPST.watch = navigator.geolocation.watchPosition((pos) => {
    const ll = [pos.coords.latitude, pos.coords.longitude]; MAPST.last = ll;
    if (!MAPST.me) {
      MAPST.acc = L.circle(ll, { radius: pos.coords.accuracy, weight: 0, fillColor: '#1a73e8', fillOpacity: 0.12, interactive: false }).addTo(map);
      MAPST.me = L.circleMarker(ll, { radius: 8, color: '#fff', weight: 3, fillColor: '#1a73e8', fillOpacity: 1 }).addTo(map);
      if (!focus) map.setView(ll, 15);
    } else { MAPST.me.setLatLng(ll); MAPST.acc.setLatLng(ll).setRadius(pos.coords.accuracy); }
    if (MAPST.follow) map.panTo(ll);
  }, () => {}, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
  setTimeout(() => map.invalidateSize(), 250);
}
function stopMap() {
  if (MAPST.watch != null) navigator.geolocation.clearWatch(MAPST.watch);
  try { MAPST.map && MAPST.map.remove(); } catch { /* */ }
  Object.assign(MAPST, { map: null, me: null, acc: null, watch: null, follow: false, last: null, apply: null });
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

function mapTileHtml() {
  return `<button class="tile t-map" data-home="map"><small>🗺️ Mapa</small><b class="t-title">Kamere, zone parkinga i tvoje auto</b><small class="t-foot">Dodirni da otvoriš</small></button>`;
}
