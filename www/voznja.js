/* Režim vožnje: upozorenje na FIKSNE kamere za brzinu (OpenStreetMap, ODbL).
 * Na Androidu radi i u pozadini (usluga sa trajnim obaveštenjem) – dok koristiš navigaciju, muziku ili druge aplikacije.
 * Za zemlje u kojima su takva upozorenja zabranjena podaci se ne preuzimaju. Mobilne kontrole se ne prikazuju. */
'use strict';
const RAD_URL = 'https://raw.githubusercontent.com/fianketo/Moj-asistent/radari-data/radari.json';
const BG = () => typeof Geo !== 'undefined' && !!Geo && !!Geo.driveStart; // Android: pozadinska usluga
const DV = () => (S.drive = Object.assign({ on: false, voice: true, bubble: true }, S.drive || {}));
let RAD = null, radLoading = null;
async function loadRad() {
  if (RAD) return RAD;
  if (radLoading) return radLoading;
  radLoading = (async () => {
    let cache = null; try { cache = await caches.open('asistent-okolina'); } catch { /* */ }
    let d = null;
    try { const r = await fetch(RAD_URL, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); if (cache) await cache.put(RAD_URL, r.clone()); d = await r.json(); }
    catch (e) { if (cache) { const r = await cache.match(RAD_URL); if (r) d = await r.json().catch(() => null); } if (!d) throw e; }
    // mreža ćelija 0,1° za brzu pretragu
    const grid = new Map(); let n = 0;
    for (const [cc, pts] of Object.entries(d.c)) for (const [la, lo, lim, dir, rb = -1] of pts) {
      const lat = la / 1e5, lon = lo / 1e5, k = Math.floor(lat * 10) + ':' + Math.floor(lon * 10);
      (grid.get(k) || grid.set(k, []).get(k)).push({ lat, lon, lim, dir, rb, cc }); n++;
    }
    d.grid = grid; d.n = n; RAD = d; return d;
  })().finally(() => { radLoading = null; });
  return radLoading;
}
const R_E = 6371000, rad = (x) => (x * Math.PI) / 180;
const distM2 = (a, b) => { const dLa = rad(b.lat - a.lat), dLo = rad(b.lon - a.lon), x = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R_E * Math.asin(Math.sqrt(x)); };
const bearing = (a, b) => { const y = Math.sin(rad(b.lon - a.lon)) * Math.cos(rad(b.lat)), x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lon - a.lon)); return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360; };
const angDiff = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
const ang180 = (a, b) => { const d = Math.abs(a - b) % 180; return d > 90 ? 180 - d : d; };
function camsNear(p, maxM) {
  const out = [], cy = Math.floor(p.lat * 10), cx = Math.floor(p.lon * 10);
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) for (const c of RAD.grid.get((cy + dy) + ':' + (cx + dx)) || []) {
    const d = distM2(p, c); if (d <= maxM) out.push({ ...c, d });
  }
  return out;
}

// ---- stanje vožnje
const DR = { watch: null, wake: null, last: null, heading: null, speed: 0, warned: new Map(), next: null, audio: null };
function beep(times = 1, hi = false) {
  try {
    DR.audio = DR.audio || new (window.AudioContext || window.webkitAudioContext)();
    const ac = DR.audio;
    for (let i = 0; i < times; i++) {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.22;
      o.frequency.value = hi ? 1320 : 880; o.type = 'sine'; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.2);
    }
  } catch { /* */ }
}
function say(text) {
  if (!DV().voice || !('speechSynthesis' in window)) return;
  try { const u = new SpeechSynthesisUtterance(text); const v = speechSynthesis.getVoices().find((x) => /^(sr|hr|bs)/i.test(x.lang)); if (v) u.voice = v; u.lang = v ? v.lang : 'sr-RS'; u.rate = 1.05; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* */ }
}
function onFix(pos) {
  const p = { lat: pos.coords.latitude, lon: pos.coords.longitude, t: pos.timestamp };
  // brzina i smer: iz GPS-a, ili izračunato iz prethodne tačke
  let sp = pos.coords.speed, hd = pos.coords.heading;
  if (DR.last) {
    const d = distM2(DR.last, p), dt = (p.t - DR.last.t) / 1000;
    if ((sp == null || isNaN(sp)) && dt > 0) sp = d / dt;
    if ((hd == null || isNaN(hd)) && d > 8) hd = bearing(DR.last, p);
  }
  if (sp != null && !isNaN(sp) && sp * 3.6 < 260) DR.speed = DR.speed ? DR.speed * 0.35 + sp * 3.6 * 0.65 : sp * 3.6; // izglađeno, bez GPS skokova
  if (hd != null && !isNaN(hd) && DR.speed > 8) DR.heading = hd;
  DR.last = p; DR.acc = pos.coords.accuracy;
  DR.next = null;
  // pozadinska usluga zna u kojoj si zemlji (Android Geocoder) – osveži na ~15 s
  if (DR.bg && Geo.driveStatus && Date.now() - (DR.banAt || 0) > 15000) { DR.banAt = Date.now(); Geo.driveStatus().then((r) => { const b = r.banned ? r.bannedName || r.country : ''; if (b !== (DR.ban || '')) { DR.ban = b; drawDrive(); } }).catch(() => {}); }
  if (RAD && !DR.ban) {
    // pragovi po vremenu do kamere + ~2 s kompenzacije (GPS kasni, glas treba vremena)
    const ms = DR.speed / 3.6, base = DR.speed > 90 ? [1000, 500, 150] : [600, 300, 120];
    const s1 = Math.max(base[0], ms * 24), s2 = Math.max(base[1], ms * 12), s3 = Math.max(base[2], ms * 5), lead = ms * 2;
    const now = p.t || Date.now(), seen = new Map(), prev = DR.track || new Map();
    // da li stvarno skrećeš ka pravcu puta kamere (poslednje ~3 s)
    DR.hh = (DR.hh || []).filter((x) => now - x[0] < 4500); if (DR.heading != null) DR.hh.push([now, DR.heading]);
    const h0 = DR.hh.find((x) => now - x[0] >= 2500);
    const turning = (rb) => !!h0 && DR.heading != null && ang180(DR.heading, rb) < ang180(h0[1], rb) - 2;
    const ahead = camsNear(p, s1 + lead + 400).filter((c) => {
      const k = c.lat + ',' + c.lon, pv = prev.get(k); seen.set(k, [c.d, now]);
      let closing = false, strong = false;
      if (pv && now - pv[1] > 300 && now - pv[1] < 8000) {
        const rate = (pv[0] - c.d) / ((now - pv[1]) / 1000);
        if (rate < -1.5 && c.d > 40) return false; // već prođena
        closing = ms > 3 && rate >= 0.5 * ms; strong = ms > 3 && rate >= 0.8 * ms;
      }
      if (DR.heading == null) return c.d < 400 && (c.rb < 0 || strong);
      const toCam = bearing(p, c), off = angDiff(toCam, DR.heading);
      const dirOk = c.dir < 0 || angDiff(DR.heading, (c.dir + 180) % 360) <= 80 || angDiff(DR.heading, c.dir) <= 80;
      const lateralOk = c.d * Math.sin(rad(Math.min(off, 90))) <= 30 + c.d * c.d / 1000; // blizu linije kretanja
      if (c.rb >= 0) { // pravac puta kamere mora da se poklapa sa tvojim – sporedni i poprečni putevi otpadaju
        const tol = c.d < 150 ? 40 : 30;
        // krivina: linija do kamere zaklapa ISTI ugao sa tvojim smerom i sa putem kod kamere (luk); odvojak to nema
        const arc = closing && turning(c.rb) && off <= 40 && Math.abs(ang180(toCam, c.rb) - off) <= 8 && ang180(DR.heading, c.rb) <= 80;
        const roadOk = ang180(DR.heading, c.rb) <= tol || arc;
        return roadOk && dirOk && lateralOk && (off <= (c.d < 150 ? 75 : 45) || closing);
      }
      return dirOk && lateralOk && (off <= (c.d < 150 ? 60 : 30) || (strong && off <= 50));
    }).sort((a, b) => a.d - b.d);
    DR.track = seen;
    DR.next = ahead[0] || null; DR.nextAt = Date.now();
    if (DR.next) {
      const c = DR.next, key = c.lat.toFixed(5) + c.lon.toFixed(5), w = DR.warned.get(key) || 0;
      const de = Math.max(0, c.d - lead);
      const stage = de <= s3 ? 3 : de <= s2 ? 2 : de <= s1 ? 1 : 0;
      if (stage > w) {
        DR.warned.set(key, stage);
        if (DR.bg) { drawDrive(); return driveMapUpdate(); } // upozorava pozadinska usluga – bez duplog glasa
        const over = c.lim && DR.speed > c.lim + 3;
        if (DV().voice) beep(stage === 3 || over ? 3 : stage, over);
        try { navigator.vibrate && navigator.vibrate(over ? [300, 120, 300, 120, 300] : [200, 100, 200]); } catch { /* */ }
        if (stage < 3) say(`Kamera za ${Math.round(de / 50) * 50} metara${c.lim ? ', ograničenje ' + c.lim : ''}${over ? '. Uspori!' : ''}`);
        else if (over) say('Uspori!');
      }
    }
    if (DR.warned.size > 200) DR.warned.clear();
  }
  drawDrive(); driveMapUpdate();
}
function drawDrive() {
  const el = $('#drv'); if (!el) return;
  const c = DR.next, over = c && c.lim && DR.speed > c.lim + 3;
  el.innerHTML = `<div class="drv-top"><span>${DR.last ? (DR.acc > 40 ? '📡 Slab GPS signal' : '📡 GPS') : '📡 Tražim GPS…'}</span><span>${RAD ? `${fmtNum(RAD.n)} kamera` : 'Učitavam kamere…'}</span></div>
    <div class="drv-row"><div class="drv-speed ${over ? 'over' : ''}"><b>${Math.round(DR.speed)}</b><small>km/h</small></div>
    ${DR.ban ? `<div class="drv-cam none ban"><div class="drv-sign off">⛔</div><div><small>${esc(DR.ban.toUpperCase())}</small><b>Isključeno</b><span>ovde su upozorenja zabranjena</span></div></div>`
      : c ? `<div class="drv-cam ${c.d < 200 ? 'near' : ''} ${over ? 'over' : ''}"><div class="drv-sign">${c.lim || '?'}</div><div><small>📷 KAMERA ISPRED</small><b>${c.d >= 1000 ? fmtNum(Math.round(c.d / 100) / 10) + ' km' : Math.round(c.d / 10) * 10 + ' m'}</b><span>${c.lim ? 'ograničenje ' + c.lim : 'ograničenje ?'}</span></div></div>`
      : `<div class="drv-cam none"><div class="drv-sign ok">✓</div><div><small>NEMA KAMERA ISPRED</small><b>Srećan put</b><span>${DR.heading == null ? 'smer kad kreneš' : 'pratim put'}</span></div></div>`}</div>
    ${DR.bg ? `<p class="drv-bg">✅ Radi i u pozadini${DV().bubble ? ' · kad spustiš aplikaciju vidiš mali prozor sa ograničenjem' : ''}</p>` : ''}
    <div class="chips drv-mode" style="margin:2px 0 0"><button data-drvmode="voice" class="chip ${DV().voice ? 'on' : ''}">🗣️ Glas</button><button data-drvmode="beep" class="chip ${!DV().voice ? 'on' : ''}">📶 Pištanje</button></div>
    <small class="meta" style="display:block;margin:4px 2px 0">${DV().voice ? 'Izgovara „Kamera za 500 metara, ograničenje 80“.' : 'Bez govora: pi … pi .. pi . pipipi – sve brže kako se približavaš kameri.'}</small>
    ${BG() ? `<label class="switch" style="margin:8px 0 0"><input type="checkbox" id="drvBubble" ${DV().bubble ? 'checked' : ''}> 🫧 Plutajući prozor kad spustiš aplikaciju</label>` : ''}
    <div class="drv-foot">
      <button class="btn danger" id="drvStop">Završi vožnju</button></div>
    <p class="nut-src">Samo FIKSNE kamere iz OpenStreetMap-a (© OSM saradnici, ODbL), bez mobilnih kontrola – podaci mogu biti nepotpuni. U zemljama gde je zabranjeno (${RAD ? esc(Object.values(RAD.banned).join(', ')) : 'Nemačka, Švajcarska, Francuska…'}) upozorenja nema. Uvek poštuj saobraćajne znake.</p>`;
}
function syncDrive() { if (DR.bg) Geo.driveStart({ url: RAD_URL, voice: DV().voice, bubble: DV().bubble }).catch(() => {}); }
// „Prikaz preko drugih aplikacija“ – Android traži da se dozvoli ručno u podešavanjima
async function ensureOverlay() {
  if (!Geo.overlayStatus) return;
  try {
    const r = await Geo.overlayStatus(); if (r.granted) return;
    toast('Uključi „Moj Asistent“ u listi „Prikaz preko drugih aplikacija“, pa se vrati ovde', 6000);
    await Geo.overlayRequest();
  } catch { /* */ }
}
// pištanje u aplikaciji (kad nema pozadinske usluge, npr. web verzija)
setInterval(() => {
  if (DR.bg || DR.watch == null || DV().voice || !DR.next || !DR.nextAt) return;
  const d = Math.max(0, DR.next.d - DR.speed / 3.6 * (Date.now() - DR.nextAt) / 1000);
  if (Date.now() - DR.nextAt > 6000 || Date.now() < (DR.beepAt || 0)) return;
  const over = DR.next.lim && DR.speed > DR.next.lim + 3;
  beep(1, over); DR.beepAt = Date.now() + Math.max(140, Math.min(2200, 120 + d * 2.1)) * (over ? 0.66 : 1);
}, 60);
async function startDrive() {
  openSheet('<div id="drvMap" class="drv-map" data-noswipe data-noprobe></div><div id="drv" class="drv"></div>', () => {
    driveMapMount($('#drvMap'));
    $('#sheet').classList.add('full');
    $('#drv').addEventListener('click', (e) => {
      if (e.target.id === 'drvStop') return stopDrive();
      const m = e.target.closest('[data-drvmode]');
      if (m) { DV().voice = m.dataset.drvmode === 'voice'; save(false); syncDrive(); drawDrive(); if (!DV().voice) beep(1); }
    });
    $('#drv').addEventListener('change', async (e) => {
      if (e.target.id !== 'drvBubble') return;
      DV().bubble = e.target.checked; save(false);
      if (DV().bubble) await ensureOverlay();
      syncDrive();
    });
  });
  if (BG() && !DR.bg) {
    try {
      const r = await Geo.requestLocation().catch(() => ({}));
      if (r && r.location === false) toast('Dozvoli lokaciju da bi upozorenja radila', 4000);
      if (DV().bubble) await ensureOverlay();
      await Geo.driveStart({ url: RAD_URL, voice: DV().voice, bubble: DV().bubble });
      DR.bg = true; render();
    } catch (e) { toast('Pozadinska upozorenja: ' + (e.message || 'greška') + ' – radim dok je aplikacija otvorena', 4500); }
  }
  drawDrive();
  if (!DR.bg) beep(1); // „otključava“ zvuk na telefonu (mora iz dodira)
  try { DR.wake = await navigator.wakeLock.request('screen'); } catch { /* */ }
  loadRad().then(drawDrive).catch(() => toast('Kamere trenutno nisu dostupne (internet)'));
  if (!navigator.geolocation) return toast('Lokacija nije dostupna');
  DR.warned.clear(); DR.last = null; DR.heading = null; DR.speed = 0;
  DR.watch = navigator.geolocation.watchPosition(onFix, (err) => { if (err.code === 1) toast('Dozvoli lokaciju da bi upozorenja radila'); }, { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 });
  const prev = window.onSheetClose;
  window.onSheetClose = () => { stopDrive(true); window.onSheetClose = prev; };
}
function stopDrive(fromClose) {
  DR.ban = ""; DR.banAt = 0;
  driveMapStop();
  // zatvaranje prozora NE gasi pozadinska upozorenja – gasi ih samo „Završi vožnju“ (ovde ili u obaveštenju)
  if (!fromClose && DR.bg) { Geo.driveStop().catch(() => {}); DR.bg = false; setTimeout(render, 50); toast('Vožnja završena'); }
  if (DR.watch != null) navigator.geolocation.clearWatch(DR.watch);
  DR.watch = null; try { DR.wake && DR.wake.release(); } catch { /* */ } DR.wake = null;
  try { speechSynthesis.cancel(); } catch { /* */ }
  $('#sheet').classList.remove('full');
  if (!fromClose) closeSheet();
}
document.addEventListener('visibilitychange', async () => { if (DR.watch != null && document.visibilityState === 'visible') { try { DR.wake = await navigator.wakeLock.request('screen'); } catch { /* */ } } });
function driveTileHtml() {
  if (DR.bg) return `<button class="tile t-drive on" data-home="drive"><small>🚗 Vožnja u toku</small><div class="t-row" style="align-items:flex-end"><div><b class="t-title">Pratim kamere u pozadini</b><small style="display:block">upozorenja stižu i dok koristiš druge aplikacije</small></div><span class="t-cta">Otvori</span></div></button>`;
  if (!DV().on) return '';
  return `<button class="tile t-drive" data-home="drive"><small>🚗 Vožnja</small><div class="t-row" style="align-items:flex-end"><div><b class="t-title">Upozorenja na kamere za brzinu</b><small style="display:block">fiksne kamere · zvuk, glas i vibracija</small></div><span class="t-cta">▶ Kreni</span></div></button>`;
}
function driveSettingsCard() {
  return `<h2>Vožnja – kamere za brzinu</h2><div class="card">
    <label class="switch" style="margin-top:0"><input type="checkbox" id="drvOn" ${DV().on ? 'checked' : ''}> Prikaži „Vožnja“ na ekranu Danas</label>
    <p>Dok voziš, aplikacija prikazuje brzinu i upozorava na fiksne kamere za brzinu ispred tebe (OpenStreetMap). Na telefonu radi i u pozadini: posle „▶ Kreni“ možeš da otvoriš Google Maps, Waze, muziku ili bilo šta drugo – upozorenja stižu glasom (muzika se na trenutak utiša) ili pištanjem koje se ubrzava kako se približavaš kameri, uz vibraciju; mali plutajući prozor sa ograničenjem menja boju (zelena – nema kamere, žuta – kamera ispred, crvena – blizu ili prebrzo), a gore stoji obaveštenje „🚗 Vožnja“ sa dugmetom „Završi vožnju“. Mobilne kontrole se ne prikazuju. U zemljama gde su takva upozorenja zabranjena (Nemačka, Švajcarska, Francuska, Belgija, Kipar, S. Makedonija, Lihtenštajn) nema podataka.</p></div>`;
}
document.addEventListener('change', (e) => { if (e.target.id === 'drvOn') { DV().on = e.target.checked; save(false); render(); } });

// posle ponovnog otvaranja aplikacije: da li pozadinska vožnja još traje (npr. ugašena iz obaveštenja)
setTimeout(async () => { if (!BG() || !Geo.driveStatus) return; try { const r = await Geo.driveStatus(); if (!!r.running !== !!DR.bg) { DR.bg = !!r.running; render(); } } catch { /* */ } }, 800);
document.addEventListener('visibilitychange', async () => { if (document.visibilityState !== 'visible' || !DR.bg || !Geo.driveStatus) return; try { const r = await Geo.driveStatus(); if (!r.running) { DR.bg = false; render(); } } catch { /* */ } });
