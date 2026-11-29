/* Režim vožnje: upozorenje na FIKSNE kamere za brzinu (OpenStreetMap, ODbL).
 * Na Androidu radi i u pozadini (usluga sa trajnim obaveštenjem) – dok koristiš navigaciju, muziku ili druge aplikacije.
 * Za zemlje u kojima su takva upozorenja zabranjena podaci se ne preuzimaju. Mobilne kontrole se ne prikazuju. */
'use strict';
const RAD_URL = 'https://raw.githubusercontent.com/fianketo/Moj-asistent/radari-data/radari.json';
const BG = () => typeof Geo !== 'undefined' && !!Geo && !!Geo.driveStart; // Android: pozadinska usluga
const DV = () => (S.drive = Object.assign({ on: false, voice: true }, S.drive || {}));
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
    for (const [cc, pts] of Object.entries(d.c)) for (const [la, lo, lim, dir] of pts) {
      const lat = la / 1e5, lon = lo / 1e5, k = Math.floor(lat * 10) + ':' + Math.floor(lon * 10);
      (grid.get(k) || grid.set(k, []).get(k)).push({ lat, lon, lim, dir, cc }); n++;
    }
    d.grid = grid; d.n = n; RAD = d; return d;
  })().finally(() => { radLoading = null; });
  return radLoading;
}
const R_E = 6371000, rad = (x) => (x * Math.PI) / 180;
const distM2 = (a, b) => { const dLa = rad(b.lat - a.lat), dLo = rad(b.lon - a.lon), x = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R_E * Math.asin(Math.sqrt(x)); };
const bearing = (a, b) => { const y = Math.sin(rad(b.lon - a.lon)) * Math.cos(rad(b.lat)), x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lon - a.lon)); return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360; };
const angDiff = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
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
  if (RAD) {
    const look = DR.speed > 90 ? 1500 : 1000;
    const ahead = camsNear(p, look).filter((c) => {
      if (DR.heading == null) return c.d < 400; // bez smera – samo vrlo blizu
      if (angDiff(bearing(p, c), DR.heading) > (c.d < 120 ? 60 : 30)) return false; // mora biti ispred
      // ako je poznat smer kamere: snima vozila koja joj dolaze u susret (ili, ređe, odlaze)
      return c.dir < 0 || angDiff(DR.heading, (c.dir + 180) % 360) < 70 || angDiff(DR.heading, c.dir) < 70;
    }).sort((a, b) => a.d - b.d);
    DR.next = ahead[0] || null;
    if (DR.next) {
      const c = DR.next, key = c.lat.toFixed(5) + c.lon.toFixed(5), w = DR.warned.get(key) || 0;
      const steps = DR.speed > 90 ? [1000, 500, 150] : [600, 300, 120];
      const stage = c.d <= steps[2] ? 3 : c.d <= steps[1] ? 2 : c.d <= steps[0] ? 1 : 0;
      if (stage > w) {
        DR.warned.set(key, stage);
        if (DR.bg) return drawDrive(); // upozorava pozadinska usluga – bez duplog glasa
        const over = c.lim && DR.speed > c.lim + 3;
        beep(stage === 3 || over ? 3 : stage, over);
        try { navigator.vibrate && navigator.vibrate(over ? [300, 120, 300, 120, 300] : [200, 100, 200]); } catch { /* */ }
        if (stage < 3) say(`Kamera za ${Math.round(c.d / 50) * 50} metara${c.lim ? ', ograničenje ' + c.lim : ''}${over ? '. Uspori!' : ''}`);
        else if (over) say('Uspori!');
      }
    }
    if (DR.warned.size > 200) DR.warned.clear();
  }
  drawDrive();
}
function drawDrive() {
  const el = $('#drv'); if (!el) return;
  const c = DR.next, over = c && c.lim && DR.speed > c.lim + 3;
  el.innerHTML = `<div class="drv-top"><span>${DR.last ? (DR.acc > 40 ? '📡 Slab GPS signal' : '📡 GPS') : '📡 Tražim GPS…'}</span><span>${RAD ? `${fmtNum(RAD.n)} kamera` : 'Učitavam kamere…'}</span></div>
    <div class="drv-speed ${over ? 'over' : ''}"><b>${Math.round(DR.speed)}</b><small>km/h</small></div>
    ${c ? `<div class="drv-cam ${c.d < 200 ? 'near' : ''} ${over ? 'over' : ''}"><div class="drv-sign">${c.lim || '?'}</div><div><small>📷 KAMERA ISPRED</small><b>${c.d >= 1000 ? fmtNum(Math.round(c.d / 100) / 10) + ' km' : Math.round(c.d / 10) * 10 + ' m'}</b><span>${c.lim ? 'ograničenje ' + c.lim + ' km/h' : 'ograničenje nepoznato'}</span></div></div>`
      : `<div class="drv-cam none"><div class="drv-sign ok">✓</div><div><small>NEMA KAMERA ISPRED</small><b>Srećan put</b><span>${DR.heading == null ? 'smer će se odrediti kad kreneš' : 'pratim put ispred tebe'}</span></div></div>`}
    ${DR.bg ? '<p class="drv-bg">✅ Radi i u pozadini – slobodno otvori navigaciju, muziku ili zatvori ovaj prozor. Upozorenja stižu glasom, a obaveštenje „🚗 Vožnja“ ostaje gore dok ne završiš.</p>' : ''}
    <div class="drv-foot"><label class="switch" style="margin:0"><input type="checkbox" id="drvVoice" ${DV().voice ? 'checked' : ''}> 🔊 Glasovna upozorenja</label>
      <button class="btn danger" id="drvStop">Završi vožnju</button></div>
    <p class="nut-src">Samo FIKSNE kamere iz OpenStreetMap-a (© OSM saradnici, ODbL), bez mobilnih kontrola – podaci mogu biti nepotpuni. U zemljama gde je zabranjeno (${RAD ? esc(Object.values(RAD.banned).join(', ')) : 'Nemačka, Švajcarska, Francuska…'}) upozorenja nema. Uvek poštuj saobraćajne znake.</p>`;
}
async function startDrive() {
  openSheet('<div id="drv" class="drv"></div>', () => {
    $('#sheet').classList.add('full');
    $('#drv').addEventListener('click', (e) => { if (e.target.id === 'drvStop') stopDrive(); });
    $('#drv').addEventListener('change', (e) => { if (e.target.id === 'drvVoice') { DV().voice = e.target.checked; save(false); if (DR.bg) Geo.driveStart({ url: RAD_URL, voice: DV().voice }).catch(() => {}); } });
  });
  if (BG() && !DR.bg) {
    try {
      const r = await Geo.requestLocation().catch(() => ({}));
      if (r && r.location === false) toast('Dozvoli lokaciju da bi upozorenja radila', 4000);
      await Geo.driveStart({ url: RAD_URL, voice: DV().voice });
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
    <p>Dok voziš, aplikacija prikazuje brzinu i upozorava na fiksne kamere za brzinu ispred tebe (OpenStreetMap). Na telefonu radi i u pozadini: posle „▶ Kreni“ možeš da otvoriš Google Maps, Waze, muziku ili bilo šta drugo – upozorenja stižu glasom (muzika se na trenutak utiša) i vibracijom, a gore stoji obaveštenje „🚗 Vožnja“ sa dugmetom „Završi vožnju“. Mobilne kontrole se ne prikazuju. U zemljama gde su takva upozorenja zabranjena (Nemačka, Švajcarska, Francuska, Belgija, Kipar, S. Makedonija, Lihtenštajn) nema podataka.</p></div>`;
}
document.addEventListener('change', (e) => { if (e.target.id === 'drvOn') { DV().on = e.target.checked; save(false); render(); } });

// posle ponovnog otvaranja aplikacije: da li pozadinska vožnja još traje (npr. ugašena iz obaveštenja)
setTimeout(async () => { if (!BG() || !Geo.driveStatus) return; try { const r = await Geo.driveStatus(); if (!!r.running !== !!DR.bg) { DR.bg = !!r.running; render(); } } catch { /* */ } }, 800);
document.addEventListener('visibilitychange', async () => { if (document.visibilityState !== 'visible' || !DR.bg || !Geo.driveStatus) return; try { const r = await Geo.driveStatus(); if (!r.running) { DR.bg = false; render(); } } catch { /* */ } });
