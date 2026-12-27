/* Moj voćnjak: bez servera, svi podaci su u localStorage ovog uređaja. */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DAN = 864e5, KLJUC = 'vocnjak-v1';
const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const izYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const razlika = (a, b) => Math.round((a - b) / DAN);           // zaokruženo zbog letnjeg računanja vremena
const danas = () => izYmd(ymd(new Date()));
const MES = ['januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'];
const kratko = (d) => `${d.getDate()}. ${MES[d.getMonth()].slice(0, 3)}`;
const opseg = (a, b) => `${kratko(a)} – ${kratko(b)}`;
const dana = (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'dan' : 'dana'}`;
const VK = { tresnja: 'vt', kruska: 'vk', sljiva: 'vs' };

const OSNOVNO = { voce: ['tresnja', 'kruska', 'sljiva'], visina: 0, potvrde: {}, dnevnik: [], preskoci: {}, poslovi: {}, mesto: null };
const cist = (x) => {                                             // i za učitanu kopiju: samo poznata polja ispravnog oblika
  const o = structuredClone(OSNOVNO); if (!x || typeof x !== 'object') return o;
  const obj = (y) => y && typeof y === 'object' && !Array.isArray(y);
  const dat = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s);
  if (Array.isArray(x.voce)) { const v = x.voce.filter((k) => VOCE[k]); if (v.length) o.voce = Object.keys(VOCE).filter((k) => v.includes(k)); }
  if ([0, 7, 14].includes(x.visina)) o.visina = x.visina;
  if (obj(x.potvrde)) for (const v in VOCE) { const p = x.potvrde[v]; if (p && dat(p.dat) && FAZE[v].some((f) => f.id === p.f)) o.potvrde[v] = { f: p.f, dat: p.dat }; }
  if (Array.isArray(x.dnevnik)) o.dnevnik = x.dnevnik.filter((e) => e && VOCE[e.v] && dat(e.dat)).map((e) => ({ id: String(e.id), v: e.v, key: e.key ? String(e.key) : '', ime: String(e.ime ?? ''), dat: e.dat, sred: String(e.sred ?? ''), kol: String(e.kol ?? ''), kar: Math.max(0, Math.min(365, Number(e.kar) || 0)), nap: String(e.nap ?? '') }));
  if (obj(x.preskoci)) for (const k in x.preskoci) if (x.preskoci[k]) o.preskoci[k] = true;
  if (obj(x.poslovi)) for (const k in x.poslovi) if (x.poslovi[k]) o.poslovi[k] = true;
  if (x.mesto && isFinite(x.mesto.lat) && isFinite(x.mesto.lon)) o.mesto = { ime: String(x.mesto.ime), lat: +x.mesto.lat, lon: +x.mesto.lon };
  return o;
};
let st; try { st = cist(JSON.parse(localStorage.getItem(KLJUC))); } catch { st = cist(null); }
const ui = { tab: 'danas', v: st.voce[0], filter: 'sve', po: false };
const snimi = () => { try { localStorage.setItem(KLJUC, JSON.stringify(st)); } catch { toast('Podaci nisu sačuvani, memorija je puna'); } posaljiPodsetnike(); };
let tt; const toast = (s) => { $('#toast').textContent = s; clearTimeout(tt); tt = setTimeout(() => { $('#toast').textContent = ''; }, 3500); };
const slika = (k, alt, cls = '') => (SLIKE[k] ? `<img src="slike/${SLIKE[k].f}" alt="${esc(alt)}" loading="lazy" class="${cls}">` : '<div class="nos"></div>');

/* ---------- Računanje termina ---------- */
const osnova = (d, god) => {                                      // "12-01 → 02-28" počinje prethodne godine
  const [a, b] = d.map((s) => s.split('-').map(Number));
  return [new Date(god - (d[0] > d[1] ? 1 : 0), a[0] - 1, a[1]), new Date(god, b[0] - 1, b[1])];
};
/* Koliko dana ova sezona kasni (+) ili rani (−) u odnosu na prosečne datume. */
function pomak(v, god) {
  const p = st.potvrde[v];
  if (p) {
    const d = izYmd(p.dat), i = FAZE[v].findIndex((f) => f.id === p.f), f = FAZE[v][i];
    if (d.getFullYear() === god && !f.jesen) {
      if (f.id !== 'mir') return Math.max(-35, Math.min(35, razlika(d, osnova(f.d, god)[0])));
      const s = razlika(plus(d, 7), osnova(FAZE[v][i + 1].d, god)[0]);   // još miruje: sledeća faza najranije za 7 dana
      return Math.min(35, Math.max(st.visina, s));
    }
  }
  return st.visina;
}
function termin(v, f, d, god) {
  const [a, b] = osnova(d, god), s = pomak(v, god);
  if (f.jesen) { const p = st.potvrde[v]; if (p && p.f === f.id && izYmd(p.dat).getFullYear() === god) return [izYmd(p.dat), b > izYmd(p.dat) ? b : plus(izYmd(p.dat), 14)]; return [a, b]; }
  if (f.id === 'mir') return [a, plus(b, s)];
  return [plus(a, s), plus(b, s)];
}
const sezona = (d = danas()) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0);
function fazaSada(v) {
  const t = danas(), g = sezona(t); let naj = null;
  for (const god of [g - 1, g]) for (const f of FAZE[v]) { const [a, b] = termin(v, f, f.d, god); if (a <= t && (!naj || a >= naj.a)) naj = { f, a, b, god }; }
  return naj;
}
function prskanja(v, god) {
  return FAZE[v].flatMap((f) => (f.prsk || []).map((p) => {
    const [a, b] = termin(v, f, p.d || f.d, god), key = `${p.id}-${god}`;
    return { v, f, p, a, b, key, god, unos: st.dnevnik.find((e) => e.key === key), pres: !!st.preskoci[key] };
  }));
}
const sva = () => { const g = sezona(); return st.voce.flatMap((v) => [...prskanja(v, g), ...prskanja(v, g + 1)]).sort((x, y) => x.a - y.a); };
const stanje = (x, t = danas()) => (x.unos ? 'gotovo' : x.pres ? 'preskoceno' : t < x.a ? 'ceka' : t <= x.b ? 'sada' : razlika(t, x.b) <= 7 ? 'kasni' : 'proslo');
const rezTermin = (v, god) => { const r = REZIDBA_TERMIN[v], [a, b] = osnova(r.d, god), s = st.visina; return { v, r, a: plus(a, s), b: plus(b, s) }; };
const karence = () => st.dnevnik.filter((e) => e.kar > 0 && st.voce.includes(e.v)).map((e) => ({ e, od: plus(izYmd(e.dat), e.kar) })).filter((k) => k.od > danas());

/* ---------- Obaveštenja ---------- */
function podsetnici() {
  const t = danas(), L = [], dodaj = (id, d, naslov, tekst) => { const r = razlika(d, t); if (r >= -3 && r <= 370) L.push({ id, ts: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 8).getTime(), naslov, tekst }); };
  for (const x of sva()) {
    if (x.unos || x.pres) continue;
    const ime = VOCE[x.v].ime, uslov = x.p.vaznost === 'obavezno' ? '' : ` Radi se ${x.p.vaznost}.`;
    dodaj(x.key + 'a', plus(x.a, -3), `${ime}: za 3 dana počinje rok`, `${x.p.ime}. Pripremi: ${x.p.sredstvo}.${uslov}`);
    dodaj(x.key + 'b', x.a, `${ime}: vreme je za prskanje`, `${x.p.ime} (${opseg(x.a, x.b)}). Proveri fazu na drvetu.${uslov}`);
    const pola = plus(x.a, Math.max(2, Math.floor(razlika(x.b, x.a) * 0.6)));
    if (pola < x.b) dodaj(x.key + 'c', pola, `${ime}: rok ističe ${kratko(x.b)}`, `${x.p.ime} još nije upisano u dnevnik.${uslov}`);
  }
  for (const v of st.voce) for (const g of [sezona(), sezona() + 1]) { const r = rezTermin(v, g); if (!st.poslovi[`rez-${v}-${g}`]) dodaj(`${r.r.id}-${g}`, r.a, r.r.ime, `Pogodno vreme je ${opseg(r.a, r.b)}. U aplikaciji je opisano kako.`); }
  for (const k of karence()) dodaj('kar-' + k.e.id, k.od, `${VOCE[k.e.v].ime}: karenca je istekla`, `Od danas možeš da bereš (prskano ${kratko(izYmd(k.e.dat))}).`);
  return L;
}
/* ---------- Android aplikacija: podsetnike zakazuje sam telefon ---------- */
const Cap = window.Capacitor, NATIVNO = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
const [LN, Baterija, Fajlovi, Deli, Apl, Prognoza] = NATIVNO ? ['LocalNotifications', 'Battery', 'Filesystem', 'Share', 'App', 'Prognoza'].map((n) => Cap.registerPlugin(n)) : [];
if (NATIVNO) document.documentElement.classList.add('native');
let dozN = 'default', greska = '', red = Promise.resolve();
const PROBE = [998, 999], hashId = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (Math.abs(h) % 2e9) + 1000; };
const citajDozvolu = async () => { const p = (await LN.checkPermissions()).display; dozN = p === 'granted' ? 'granted' : p === 'denied' ? 'denied' : 'default'; };
const tacno = async () => { try { return (await LN.checkExactNotificationSetting()).exact_alarm !== 'denied'; } catch { return true; } };
const poruka = (id, naslov, tekst, at, tacan, tab) => ({ id, title: naslov, body: tekst, largeBody: tekst, channelId: 'prskanje', smallIcon: 'ic_stat_notify', extra: { tab }, ...(at ? { schedule: { at: new Date(at), allowWhileIdle: true }, isExactNotification: tacan } : {}) });
async function zakazi() {
  await pratiPrognozu();
  try {
    await citajDozvolu(); if (dozN !== 'granted') return;
    const tacan = await tacno(), L = podsetnici().filter((x) => x.ts > Date.now() + 1000), zeli = new Set(L.map((x) => hashId(x.id)));
    const stari = ((await LN.getPending()).notifications || []).filter((n) => !zeli.has(+n.id) && !PROBE.includes(+n.id));
    if (stari.length) await LN.cancel({ notifications: stari.map((n) => ({ id: +n.id })) });
    if (L.length) await LN.schedule({ notifications: L.map((x) => poruka(hashId(x.id), x.naslov, x.tekst, x.ts, tacan, /^r[tks]-/.test(x.id) ? 'rezidba' : x.id.startsWith('kar-') ? 'dnevnik' : 'prskanje')) });
    greska = '';
  } catch (e) { greska = e.message || String(e); }
}
async function probaNativno() {
  try {
    await LN.schedule({ notifications: [poruka(998, 'Obaveštenja rade', 'Za 10 sekundi stiže i zakazano probno obaveštenje.')] });
    await LN.schedule({ notifications: [poruka(999, 'Zakazano obaveštenje radi', 'Podsetnici stižu i kad je aplikacija zatvorena.', Date.now() + 10e3, await tacno())] });
    toast('Prvo stiže odmah, drugo za 10 sekundi. Zatvori aplikaciju i sačekaj.');
  } catch (e) { toast(`Greška: ${e.message || e}`); }
}
async function stanjeNativno() {
  const el = $('#stn'); if (!el) return; const r = [];
  try { const L = ((await LN.getPending()).notifications || []).map((n) => n.schedule && new Date(n.schedule.at)).filter((d) => d && !isNaN(d)).sort((a, b) => a - b); r.push(`Zakazano podsetnika: ${L.length}${L[0] ? `, sledeći ${kratko(L[0])}` : ''}.`); } catch (e) { greska = e.message; }
  if (!(await tacno())) r.push('Tačni alarmi nisu dozvoljeni, podsetnik može da kasni. <button class="btn g" data-a="tacni">Dozvoli</button>');
  try { r.push((await Baterija.status()).unrestricted ? 'Štednja baterije je isključena za ovu aplikaciju.' : 'Štednja baterije može da uspori podsetnike. <button class="btn g" data-a="baterija">Isključi štednju</button>'); } catch { /* */ }
  if (greska) r.push(`Greška: ${esc(greska)}`);
  el.innerHTML = r.map((x) => `<p>${x}</p>`).join('');
}
async function pokreniNativno() {
  try {
    await LN.createChannel({ id: 'prskanje', name: 'Prskanje i orezivanje', description: 'Podsetnici za voćnjak', importance: 5, visibility: 1, vibration: true });
    LN.addListener('localNotificationActionPerformed', (e) => { const t = e.notification?.extra?.tab; if (P[t]) { if ($('#dlg').open) $('#dlg').close(); idi(t); } });
    Apl.addListener('backButton', () => { if ($('#dlg').open) $('#dlg').close(); else if (ui.tab !== 'danas') idi('danas'); else Apl.minimizeApp(); });
    await citajDozvolu(); if (dozN === 'default') { await LN.requestPermissions(); await citajDozvolu(); }
  } catch (e) { greska = e.message || String(e); }
  await posaljiPodsetnike(); crtaj();
}

/* Service worker prikazuje podsetnike i kad stranica nije otvorena (gde pregledač to dozvoli). */
async function posaljiPodsetnike() {
  if (NATIVNO) return (red = red.then(zakazi));
  if (!('serviceWorker' in navigator)) return;
  try { const r = await navigator.serviceWorker.ready; r.active.postMessage({ tip: 'podsetnici', lista: podsetnici() }); } catch { /* bez SW-a nema obaveštenja */ }
}
async function pozadina() { try { const r = await navigator.serviceWorker.ready; if (r.periodicSync) await r.periodicSync.register('podsetnici', { minInterval: DAN / 2 }); } catch { /* podržava samo instalirana aplikacija u Chrome-u */ } }
const dozvola = () => NATIVNO ? dozN : ('Notification' in window ? Notification.permission : 'nema');
async function ukljuci() {
  if (NATIVNO) { await LN.requestPermissions(); await posaljiPodsetnike(); toast(dozN === 'granted' ? 'Obaveštenja su uključena' : 'Obaveštenja nisu dozvoljena'); crtaj(); if ($('#dlg').open) podesavanja(); return; }
  if (dozvola() === 'nema') return toast('Ovaj pregledač ne podržava obaveštenja. Na iPhone-u prvo dodaj aplikaciju na početni ekran.');
  const p = await Notification.requestPermission(); if (p === 'granted') { await pozadina(); await posaljiPodsetnike(); toast('Obaveštenja su uključena'); } else toast('Obaveštenja nisu dozvoljena');
  crtaj(); if ($('#dlg').open) podesavanja();
}

/* ---------- Kalendar ---------- */
const icsD = (d, h) => `${ymd(d).replace(/-/g, '')}T${pad(h)}0000`;
const icsT = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (c) => '\\' + c);
const presavij = (l) => { let o = '', n = 0; for (const c of l) { const w = new TextEncoder().encode(c).length; if (n + w > 73) { o += '\r\n '; n = 1; } o += c; n += w; } return o; };
function ics() {
  const t = danas(), do_ = plus(t, 365), dog = sva().filter((x) => !x.unos && !x.pres && x.b >= t && x.a <= do_).map((x) => ({ id: x.key, a: x.a < t ? t : x.a, n: `${VOCE[x.v].ime}: ${x.p.ime}`, o: `Rok: ${opseg(x.a, x.b)} (${x.p.vaznost}).\n${x.p.sredstvo}: ${x.p.am}.\n${x.p.kako}` }));
  for (const v of st.voce) for (const g of [sezona(), sezona() + 1]) { const r = rezTermin(v, g); if (r.b >= t && r.a <= do_) dog.push({ id: `${r.r.id}-${g}`, a: r.a < t ? t : r.a, n: r.r.ime, o: `Pogodno vreme: ${opseg(r.a, r.b)}.` }); }
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Moj vocnjak//SR'], z = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  for (const d of dog) L.push('BEGIN:VEVENT', `UID:${d.id}@moj-vocnjak`, `DTSTAMP:${z}`, `DTSTART:${icsD(d.a, 8)}`, `DTEND:${icsD(d.a, 9)}`, `SUMMARY:${icsT(d.n)}`, `DESCRIPTION:${icsT(d.o)}`, ...['-P3D', 'PT0M'].flatMap((k) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsT(d.n)}`, `TRIGGER:${k}`, 'END:VALARM']), 'END:VEVENT');
  return [...L, 'END:VCALENDAR'].map(presavij).join('\r\n') + '\r\n';
}
const gkal = (x) => { const a = x.a < danas() ? danas() : x.a; return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: `${VOCE[x.v].ime}: ${x.p.ime}`, dates: `${icsD(a, 8)}/${icsD(a, 9)}`, details: `Rok: ${opseg(x.a, x.b)}. ${x.p.sredstvo}: ${x.p.am}. ${x.p.kako}` }); };
async function preuzmi(tekst, ime, tip) {
  if (NATIVNO) { try { const f = await Fajlovi.writeFile({ path: ime, data: tekst, directory: 'CACHE', encoding: 'utf8' }); await Deli.share({ title: ime, files: [f.uri] }); } catch (e) { if (!/cancel/i.test(e.message || '')) toast('Fajl nije sačuvan'); } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([tekst], { type: tip })); a.download = ime; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

/* ---------- Vreme (Open-Meteo, samo ako korisnik izabere mesto) ---------- */
const MESTA = [['Beograd', 44.8, 20.5], ['Novi Sad', 45.3, 19.8], ['Subotica', 46.1, 19.7], ['Sombor', 45.8, 19.1], ['Zrenjanin', 45.4, 20.4], ['Vršac', 45.1, 21.3], ['Šabac', 44.8, 19.7], ['Valjevo', 44.3, 19.9], ['Smederevo', 44.7, 20.9], ['Požarevac', 44.6, 21.2], ['Kragujevac', 44.0, 20.9], ['Čačak', 43.9, 20.3], ['Kraljevo', 43.7, 20.7], ['Užice', 43.9, 19.8], ['Kruševac', 43.6, 21.3], ['Niš', 43.3, 21.9], ['Zaječar', 43.9, 22.3], ['Leskovac', 43.0, 21.9], ['Vranje', 42.5, 21.9], ['Novi Pazar', 43.1, 20.5]];
const LOK = 'Moja lokacija', KPROG = 'vocnjak-prognoza';
let vreme = null;                                                 // { m, kad, h, greska }
/* Pravila povezuju poslove i prognozu. Ista pravila dobija i telefon (PrognozaWorker.java), pa proverava i kad je
   aplikacija zatvorena; izmena računanja u dogadjaji() mora da se prenese i tamo (test na emulatoru poredi rezultate).
   radi: ima li dobar termin · mraz · kisa: najavljena · isprano: kiša posle prskanja · susa */
const HLADNO = [[10, 14]], TOPLO = [[7, 10], [18, 20]];
const zimski = (m) => m >= 10 || m <= 2;                            // novembar–mart: prska se sredinom dana
const zaPrskanje = (x) => {
  const q = { od: ymd(x.a), do: ymd(x.b), kp: 6, vetar: 13, tmin: 8, tmax: 25, sati: TOPLO, noc: -50 };
  if (zimski(x.a.getMonth())) { q.sati = HLADNO; q.tmin = x.p.id === 'k1' ? 10 : 5; if (/ulje/i.test(x.p.sredstvo)) q.noc = 0; }
  /* dok voćka cveta, samo uveče kad pčele ne lete */
  if (FAZE[x.v].some((f) => { if (!f.pcele) return false; const [a, b] = termin(x.v, f, f.d, x.god); return a <= x.b && b >= x.a; })) { q.sati = [[18, 20]]; q.tmin = 6; }
  return q;
};
const naUslov = (x) => !['obavezno', 'ako je kišno', 'ako je toplo i kišno'].includes(x.p.vaznost);
function pravila() {
  const t = danas(), g = sezona(), L = [], kraj = plus(t, 200);
  for (const x of sva()) {
    if (x.unos || x.pres || x.b < t || x.a > kraj) continue;
    const kisno = /kišno/.test(x.p.vaznost), ime = VOCE[x.v].ime;
    L.push({ id: x.key, tip: 'radi', ...zaPrskanje(x), uk: kisno ? 5 : 0, tiho: naUslov(x), pauza: 3, tab: 'prskanje', n: `${ime}: dobar termin za prskanje`, t: `${x.p.ime}: {kad}. Bez kiše i jakog vetra.${kisno ? ' Najavljena je kiša, pa je zaštita potrebna.' : ''} Sredstvo: ${x.p.sredstvo}.` });
  }
  for (const v of st.voce) for (const god of [g - 1, g, g + 1]) {
    const r = rezTermin(v, god);
    if (r.b >= t && r.a <= kraj && !st.poslovi[`rez-${v}-${god}`]) L.push({ id: `${r.r.id}-${god}`, tip: 'radi', od: ymd(r.a), do: ymd(r.b), sati: [[9, 15]], kp: v === 'kruska' ? 24 : 48, vetar: 30, tmin: 1, tmax: 25, noc: -5, uk: 0, tiho: false, pauza: 7, tab: 'rezidba', n: `${VOCE[v].ime}: dobar dan za orezivanje`, t: `${r.r.ime}: {kad}. Suvo je i ostaje suvo bar ${v === 'kruska' ? 'dan' : 'dva dana'} posle, bez jačeg mraza, pa rane mogu da se osuše.` });
    for (const f of FAZE[v]) {
      const [a, b] = termin(v, f, f.d, god); if (b < t || a > kraj) continue;
      if (['bal', 'cve', 'pre'].includes(f.id)) L.push({ id: `mraz-${v}-${f.id}-${god}`, tip: 'mraz', od: ymd(a), do: ymd(b), prag: f.id === 'bal' ? -2 : 0, pauza: 1, tab: 'danas', n: `Mraz preti: ${VOCE[v].ime.toLowerCase()}`, t: `{kad} se očekuje {v} °C, a ${f.id === 'bal' ? 'cvetni pupoljci' : 'cvet i mladi plodić'} tada stradaju. Zalij zemlju ispod krošnje dan ranije, a mlada stabla prekrij agrotekstilom preko noći.` });
      if (v === 'tresnja' && f.id === 'ber') L.push({ id: `kisa-${v}-${god}`, tip: 'kisa', od: ymd(a), do: ymd(b), mm: 5, pauza: 3, tab: 'danas', n: 'Trešnja: oberi zrele pre kiše', t: 'U naredna dva dana najavljeno je {v} mm kiše, a zreli plodovi od nje pucaju.' });
    }
  }
  for (const e of st.dnevnik) {
    const x = e.key && sva().find((q) => q.key === e.key), dat = izYmd(e.dat);
    if (x && st.voce.includes(e.v) && /fungicid|bakar/i.test(x.p.sredstvo) && razlika(t, dat) <= 9) L.push({ id: `ispr-${e.id}`, tip: 'isprano', od: ymd(plus(dat, 1)), do: ymd(plus(dat, 9)), mm: 25, pauza: 60, tab: 'dnevnik', n: `${VOCE[e.v].ime}: kiša je verovatno isprala zaštitu`, t: `Od prskanja ${kratko(dat)} palo je {v} mm. Na etiketi proveri kada i da li sme da se ponovi.` });
  }
  for (const god of [t.getFullYear(), t.getFullYear() + 1]) {
    if (new Date(god, 8, 10) >= t && new Date(god, 4, 20) <= kraj) L.push({ id: `susa-${god}`, tip: 'susa', od: `${god}-05-20`, do: `${god}-09-10`, mm: 15, pauza: 7, tab: 'danas', n: 'Vreme je za zalivanje', t: 'Za deset dana palo je {v} mm, a kiša nije na vidiku. Zalij obilno, uveče ili rano ujutru, u zemlju a ne po lišću.' });
    if (new Date(god, 11, 31) >= t && new Date(god, 10, 20) <= kraj && !st.poslovi[`krec-${god}`]) L.push({ id: `krec-${god}`, tip: 'radi', od: `${god}-11-20`, do: `${god}-12-31`, sati: [[10, 14]], kp: 24, vetar: 30, tmin: 4, tmax: 30, noc: -50, uk: 0, tiho: false, pauza: 10, tab: 'danas', n: 'Dobar dan za krečenje debala', t: 'Krečenje debala: {kad}. Biće suvo, pa kreč stigne da se osuši.' });
  }
  return L;
}
const DANI = ['u nedelju', 'u ponedeljak', 'u utorak', 'u sredu', 'u četvrtak', 'u petak', 'u subotu'];
const sadSat = () => { const d = new Date(); return `${ymd(d)}T${pad(d.getHours())}:00`; };
const kadTekst = (d, sad, w) => { const r = razlika(izYmd(d), izYmd(sad.slice(0, 10))); return (r === 0 ? 'danas' : r === 1 ? 'sutra' : DANI[izYmd(d).getDay()]) + (w ? ` ${w[0]}–${w[1]} h` : ''); };
/* Ocena jednog termina: 'dobro' ili razlog zašto nije. p = indeks prvog sata u danu. */
function prozor(h, p, w, r) {
  const a = p + w[0], b = p + w[1], n = h.time.length; if (b + r.kp >= n) return 'nema podataka';
  for (let i = a; i <= b + r.kp; i++) if (h.precipitation[i] > 0.1 || h.precipitation_probability[i] >= 40) return 'kiša';
  let t1 = 99, t2 = -99, noc = 99;
  for (let i = a; i <= b; i++) { if (h.wind_speed_10m[i] > r.vetar) return 'vetar'; t1 = Math.min(t1, h.temperature_2m[i]); t2 = Math.max(t2, h.temperature_2m[i]); }
  if (t1 < r.tmin) return 'hladno'; if (t2 > r.tmax) return 'vruće';
  for (let i = b; i <= Math.min(n - 1, b + Math.max(16, r.kp)); i++) noc = Math.min(noc, h.temperature_2m[i]);
  return noc < r.noc ? 'mraz noću' : 'dobro';
}
const zbir = (h, a, b) => { let z = 0; for (let i = Math.max(0, a); i < Math.min(h.time.length, b); i++) z += h.precipitation[i] || 0; return z; };
/* Šta prognoza kaže za svako pravilo. Vraća { id, dan, w, naslov, tekst } za ono što je ispunjeno. */
function dogadjaji(h, L, sad) {
  const s = h.time.indexOf(sad), O = []; if (s < 0) return O; const dn = sad.slice(0, 10), p0 = h.time.indexOf(`${dn}T00:00`);
  for (const r of L) {
    let dan = null, w = null, v = 0;
    if (r.tip === 'radi') {
      if (r.uk && zbir(h, s, s + 96) < r.uk) continue;
      for (let d = 0; d < 5 && !dan; d++) { const p = p0 + d * 24, D = (h.time[p] || '').slice(0, 10); if (D < r.od || D > r.do) continue; for (const q of r.sati) if (p + q[0] > s && prozor(h, p, q, r) === 'dobro') { dan = D; w = q; break; } }
    } else if (r.tip === 'mraz') {
      v = 99; for (let i = s; i < Math.min(h.time.length, s + 48); i++) { const D = h.time[i].slice(0, 10); if (D >= r.od && D <= r.do && h.temperature_2m[i] <= r.prag && h.temperature_2m[i] < v) { v = h.temperature_2m[i]; dan = D; } }
    } else if (dn >= r.od && dn <= r.do) {
      if (r.tip === 'kisa') { v = zbir(h, s, s + 48); if (v >= r.mm) dan = dn; }
      if (r.tip === 'isprano') { const a = h.time.indexOf(`${r.od}T00:00`); if (a >= 0) { v = zbir(h, a, s); if (v >= r.mm) dan = dn; } }
      if (r.tip === 'susa') { v = zbir(h, s - 240, s); let m = -99; for (let i = s; i < Math.min(h.time.length, s + 72); i++) m = Math.max(m, h.temperature_2m[i]); if (s >= 240 && v < r.mm && zbir(h, s, s + 72) < 5 && m >= 25) dan = dn; }
    }
    if (!dan) continue;
    const k = kadTekst(dan, sad, w), z = r.t.replace('{kad}', k).replace('{v}', String(Math.floor(v + 0.5)));
    O.push({ id: r.id, dan, w, naslov: r.n, tekst: z[0].toUpperCase() + z.slice(1) });
  }
  return O;
}
const adresa = (m) => `https://api.open-meteo.com/v1/forecast?latitude=${m.lat}&longitude=${m.lon}&hourly=temperature_2m,precipitation,precipitation_probability,wind_speed_10m&past_days=10&forecast_days=7&timezone=auto`;
async function ucitajVreme(silom) {
  const m = st.mesto; if (!m) return;
  const kljuc = `${m.lat},${m.lon}`;
  if (!vreme) { try { const c = JSON.parse(localStorage.getItem(KPROG)); if (c && c.kljuc === kljuc && c.h.time.includes(sadSat())) { vreme = c; crtaj(); } } catch { /* nema sačuvane */ } }
  if (!silom && vreme && vreme.h && Date.now() - vreme.kad < 36e5) return;
  try {
    const r = await fetch(adresa(m)); if (!r.ok) throw 0; const j = await r.json(); if (st.mesto !== m) return; const kraj = j.hourly.temperature_2m.findIndex((x) => x === null); if (kraj >= 0) for (const k in j.hourly) j.hourly[k].length = kraj;
    vreme = { kljuc, m: m.ime, kad: Date.now(), h: j.hourly, visina: j.elevation };
    try { localStorage.setItem(KPROG, JSON.stringify(vreme)); } catch { /* radi i bez toga */ }
  } catch { if (!vreme) vreme = { m: m.ime, greska: true }; else vreme.staro = true; }
  if (ui.tab === 'danas') crtaj();
}
function nadjiMe() {
  if (!navigator.geolocation) return toast('Lokacija nije dostupna, izaberi grad u podešavanjima');
  toast('Tražim lokaciju…');
  navigator.geolocation.getCurrentPosition(async (p) => {
    st.mesto = { ime: LOK, lat: +p.coords.latitude.toFixed(2), lon: +p.coords.longitude.toFixed(2) }; vreme = null; promena(); await ucitajVreme(true);
    const n = vreme && vreme.visina, nv = n >= 600 ? 14 : n >= 300 ? 7 : 0;
    if (n !== undefined && nv !== st.visina) { st.visina = nv; promena(); toast(`Visina je oko ${Math.round(n)} m, datumi su usklađeni`); } else toast('Prognoza je povezana');
    if ($('#dlg').open) podesavanja();
  }, () => toast('Lokacija nije dozvoljena, izaberi grad u podešavanjima'), { timeout: 15000, maximumAge: 6e5 });
}
/* Zašto nema termina: razlozi po danima, da preporuka bude jasna i kad je „sačekaj”. */
function razlozi(h, r, sad) { const p0 = h.time.indexOf(`${sad.slice(0, 10)}T00:00`), s = h.time.indexOf(sad), R = new Set(); for (let d = 0; d < 5; d++) { const D = (h.time[p0 + d * 24] || '').slice(0, 10); if (D >= r.od && D <= r.do) for (const q of r.sati) if (p0 + d * 24 + q[0] > s) { const z = prozor(h, p0 + d * 24, q, r); if (z !== 'dobro' && z !== 'nema podataka') R.add(z); } } return [...R]; }
/* Preporuka za jedan posao: { ok, t } */
function savet(id) {
  if (!vreme || !vreme.h) return null; const sad = sadSat(), r = pravila().find((q) => q.id === id); if (!r || !vreme.h.time.includes(sad)) return null;
  if (r.uk && zbir(vreme.h, vreme.h.time.indexOf(sad), vreme.h.time.indexOf(sad) + 96) < r.uk) return { ok: false, t: 'Za sada nije potrebno, nema veće kiše u naredna 4 dana.' };
  const e = dogadjaji(vreme.h, [r], sad)[0]; if (e) return { ok: true, t: `Najbolji termin: ${kadTekst(e.dan, sad, e.w)}.` };
  const z = razlozi(vreme.h, r, sad); return z.length ? { ok: false, t: `Sačekaj. U narednih 5 dana smeta: ${z.join(', ')}.` } : null;
}
const savetHtml = (id) => { const x = savet(id); return x ? `<div class="note ${x.ok ? 'good' : ''}" style="margin:10px 0"><b>Vreme:</b> ${x.t}</div>` : ''; };
function preporukeHtml() {
  if (!st.mesto) return '<div class="card"><h3>Poveži prognozu</h3><p>Pratiću vreme i javiti kad je dobar dan za prskanje i orezivanje, kad preti mraz i kad treba zaliti.</p><div class="row"><button class="btn" data-a="nadji">Gde sam sada</button><button class="btn g" data-a="mesto">Izaberi grad</button></div><p class="m" style="margin:8px 0 0">„Gde sam sada” koristi u voćnjaku. Servisu Open-Meteo se šalje samo približno mesto.</p></div>';
  if (!vreme) return '<div class="card">Učitavam prognozu…</div>';
  if (!vreme.h || !vreme.h.time.includes(sadSat())) return `<div class="card"><p>Prognoza (${esc(vreme.m)}) trenutno nije dostupna.</p><button class="btn g" data-a="vreme">Pokušaj ponovo</button></div>`;
  const L = pravila(), sad = sadSat(), E = dogadjaji(vreme.h, L, sad).map((e) => ({ ...e, r: L.find((r) => r.id === e.id) })), red = { mraz: 0, kisa: 1, isprano: 2, radi: 3, susa: 4 };
  E.sort((a, b) => red[a.r.tip] - red[b.r.tip] || (a.dan < b.dan ? -1 : a.dan > b.dan ? 1 : 0));
  const M = E.filter((e) => e.r.tip === 'mraz'), spojeno = [...M.filter((e, i) => M.findIndex((q) => q.tekst === e.tekst) === i).map((e) => ({ ...e, naslov: `Mraz preti: ${M.filter((q) => q.tekst === e.tekst).map((q) => q.naslov.split(': ')[1]).join(', ')}` })), ...E.filter((e) => e.r.tip !== 'mraz')];
  const kart = spojeno.filter((e) => !e.r.tiho).map((e) => { const kr = /^krec-/.test(e.id), rz = e.r.tab === 'rezidba'; return `<div class="note ${e.r.tip === 'mraz' ? 'bad' : e.r.tip === 'radi' ? 'good' : 'warn'}"><b>${esc(e.naslov)}</b><br>${esc(e.tekst)}${kr || rz ? `<div class="row t">${rz ? `<button class="btn g" data-a="rez" data-x="${st.voce.find((v) => e.id.startsWith(REZIDBA_TERMIN[v].id + '-'))}">Kako</button>` : ''}<button class="btn g" data-a="uradjeno" data-x="${kr ? e.id : `rez-${st.voce.find((v) => e.id.startsWith(REZIDBA_TERMIN[v].id + '-'))}-${e.id.split('-')[1]}`}">Urađeno</button></div>` : ''}</div>`; });
  return `<h2>Šta da radim po prognozi</h2>${kart.join('') || '<div class="card"><p style="margin:0">Narednih dana nema posla za koji je vreme povoljno, i ne preti mraz. Javiću kad se to promeni.</p></div>'}${prognozaHtml(sad)}`;
}
function prognozaHtml(sad) {
  const h = vreme.h, DN = ['ned', 'pon', 'uto', 'sre', 'čet', 'pet', 'sub'], p0 = h.time.indexOf(`${sad.slice(0, 10)}T00:00`), cvet = st.voce.some((v) => fazaSada(v).f.pcele), zima = !cvet && zimski(danas().getMonth()), q = { kp: 6, vetar: 13, tmin: zima ? 5 : 8, tmax: 25, noc: -50 }, W = zima ? [['10–14 h', [10, 14]]] : [...(cvet ? [] : [['jutro', [7, 10]]]), ['veče', [18, 20]]];
  const D = [0, 1, 2, 3, 4].map((d) => { const p = p0 + d * 24, T = h.temperature_2m.slice(p, p + 24); return `<div><b>${DN[izYmd(h.time[p].slice(0, 10)).getDay()]}</b>${Math.round(Math.min(...T))}/${Math.round(Math.max(...T))}°<br>${Math.round(zbir(h, p, p + 24))} mm${W.map(([n, w]) => { const o = prozor(h, p, w, q); return `<div class="${o === 'dobro' ? 'ok' : ''}" style="border-radius:8px;margin-top:5px">${n}<br>${o}</div>`; }).join('')}</div>`; });
  return `<div class="card"><h3>Može li da se prska? (${esc(vreme.m)})</h3><div class="vr">${D.join('')}</div><p class="m" style="margin:8px 0 0">${cvet ? '<b>Voćke cvetaju: prskaj samo uveče, bez insekticida.</b> ' : ''}„Dobro” znači: bez kiše i 6 sati posle, vetar do 13 km/h, ${q.tmin}–25 °C. Prognoza: Open-Meteo, ${vreme.staro ? 'nema veze, sačuvana ' : ''}${kratko(new Date(vreme.kad))} u ${new Date(vreme.kad).getHours()} h.</p></div>`;
}
/* Telefon prati prognozu i dok je aplikacija zatvorena. */
async function pratiPrognozu() { try { await Prognoza.prati({ url: st.mesto ? adresa(st.mesto) : '', pravila: JSON.stringify(pravila().filter((r) => !r.tiho)) }); } catch (e) { greska = e.message || String(e); } }

/* ---------- Prikazi ---------- */
const TAB = [['danas', '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>', 'Danas'], ['prskanje', '<path d="M12 3.5c3.6 4.2 6 7.2 6 10.4a6 6 0 0 1-12 0c0-3.2 2.4-6.2 6-10.4z"/><path d="M9.3 14.5a2.8 2.8 0 0 0 2.5 2.6"/>', 'Prskanje'], ['rezidba', '<circle cx="6.5" cy="6.5" r="2.7"/><circle cx="6.5" cy="17.5" r="2.7"/><path d="M8.8 8 20 17M8.8 16 20 7"/>', 'Orezivanje'], ['bolesti', '<path d="M8 11a4 4 0 0 1 8 0v4a4 4 0 0 1-8 0zM9 7.5 7.5 5M15 7.5 16.5 5M8 12H4M20 12h-4M8.3 16 5 18.5M15.7 16l3.3 2.5M12 10v8"/>', 'Bolesti'], ['dnevnik', '<path d="M6 4h11a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 17 20H6zM6 4v16M9.5 8.5h5.5M9.5 12h5.5"/>', 'Dnevnik']];
const seg = () => `<div class="seg">${st.voce.map((v) => `<button data-a="voce" data-x="${v}" class="${v === ui.v ? 'on' : ''}">${v === 'kruska' ? 'Viljamovka' : VOCE[v].ime}</button>`).join('')}</div>`;
const vaznost = (p) => `<span class="tag ${p.vaznost === 'obavezno' ? 'bad' : 'warn'}">${p.vaznost}</span>`;
const dugmad = (x) => {
  const s = stanje(x);
  if (s === 'gotovo') return `<p class="row t"><span class="tag">✓ Prskano ${kratko(izYmd(x.unos.dat))}</span><button class="btn g" data-a="izmeni" data-x="${esc(x.unos.id)}">Izmeni</button></p>`;
  if (s === 'preskoceno') return `<p class="row t"><span class="tag">Preskočeno</span><button class="btn g" data-a="vrati" data-x="${x.key}">Vrati</button></p>`;
  return `<div class="row t"><button class="btn" data-a="prskao" data-x="${x.key}">Prskao sam</button><button class="btn g" data-a="presk" data-x="${x.key}">Preskoči</button>${s === 'ceka' ? `<a class="btn g" href="${esc(gkal(x))}" target="_blank" rel="noopener">U kalendar</a>` : ''}</div>`;
};
const detalji = (x) => `<dl><dt>Sredstvo</dt><dd><b>${x.p.sredstvo}</b></dd><dt>Aktivna materija</dt><dd>${x.p.am}</dd><dt>Protiv</dt><dd>${x.p.protiv.map((b) => `<a href="#" data-a="bolest" data-x="${b}" style="color:inherit">${STETE[b].ime}</a>`).join(', ')}</dd>${x.p.k ? `<dt>Karenca</dt><dd>obično ${dana(x.p.k)}, proveri etiketu</dd>` : ''}</dl><p>${x.p.kako}</p>`;

const P = {
  danas() {
    const t = danas(), S = sva(), sada = S.filter((x) => ['sada', 'kasni'].includes(stanje(x))), dalje = S.filter((x) => stanje(x) === 'ceka').slice(0, 5);
    const prvi = sada.find((x) => x.p.vaznost === 'obavezno') || sada[0], gl = prvi || dalje[0], rez = st.voce.map((v) => rezTermin(v, t.getFullYear())).filter((r) => r.a <= t && t <= r.b && !st.poslovi[`rez-${r.v}-${t.getFullYear()}`] && !savet(`${r.r.id}-${t.getFullYear()}`)?.ok);
    const m = t.getMonth(), pos = POSLOVI[m].filter(([, v]) => !v || v.some((k) => st.voce.includes(k)));
    const hf = prvi ? prvi.f.slika : fazaSada(gl ? gl.v : st.voce[0]).f.slika;
    return `<section class="hero">${slika(hf, '')}<div>${prvi ? `<h2>Vreme je za prskanje</h2><p>${VOCE[prvi.v].ime}: ${prvi.p.ime.toLowerCase()}, do ${kratko(prvi.b)}</p>` : gl ? `<h2>Danas nema prskanja</h2><p>Sledeće je za ${dana(razlika(gl.a, t))}: ${VOCE[gl.v].ime.toLowerCase()}, ${gl.p.ime.toLowerCase()}, oko ${kratko(gl.a)}</p>` : '<h2>Danas nema prskanja</h2>'}</div></section>
    ${dozvola() === 'default' ? '<div class="note row"><span style="flex:1;min-width:180px">Uključi obaveštenja i javiću ti kad dođe vreme za prskanje.</span><button class="btn" data-a="notif">Uključi</button></div>' : ''}
    ${preporukeHtml()}
    ${karence().map((k) => `<div class="note bad"><b>Ne beri: ${VOCE[k.e.v].ime.toLowerCase()}</b> do ${kratko(k.od)} (još ${dana(razlika(k.od, t))}). Prskano ${kratko(izYmd(k.e.dat))}${k.e.sred ? ', ' + esc(k.e.sred) : ''}.</div>`).join('')}
    ${rez.map((r) => `<div class="note"><b>${r.r.ime}</b>: pogodno vreme je do ${kratko(r.b)}. <button class="btn g" data-a="rez" data-x="${r.v}" style="margin-top:8px">Kako se orezuje</button> <button class="btn g" data-a="uradjeno" data-x="rez-${r.v}-${t.getFullYear()}" style="margin-top:8px">Orezao sam</button>${savetHtml(`${r.r.id}-${t.getFullYear()}`)}</div>`).join('')}
    ${sada.length ? `<h2>Sada na redu</h2>${sada.map((x) => `<div class="card ${VK[x.v]}"><div class="row"><span class="tag v">${VOCE[x.v].ime}</span>${vaznost(x.p)}${stanje(x) === 'kasni' ? '<span class="tag warn">rok je prošao, proveri fazu</span>' : ''}</div><h3 style="margin-top:8px">${x.p.ime}</h3><p class="m">${opseg(x.a, x.b)} · ${x.f.ime}</p>${x.f.pcele ? '<div class="note bad">Cveta: bez insekticida.</div>' : ''}${detalji(x)}${savetHtml(x.key)}${dugmad(x)}</div>`).join('')}` : ''}
    <h2>Gde su moje voćke</h2>
    ${st.voce.map((v) => { const s = fazaSada(v); return `<div class="card fz ${VK[v]}">${slika(s.f.slika, s.f.ime)}<div><span class="tag v">${VOCE[v].ime}</span><h3 style="margin-top:6px">${s.f.ime}</h3><p class="m">${s.f.znak}</p>${s.f.radi ? `<p>${s.f.radi}</p>` : ''}<button class="btn g" data-a="faza" data-x="${v}">Nije ta faza?</button></div></div>`; }).join('')}
    <h2>Poslovi za ${MES[m]}</h2><div class="card">${pos.map(([p, v]) => { const k = `${t.getFullYear()}-${m}-${POSLOVI[m].findIndex((q) => q[0] === p)}`; return `<label class="ck ${st.poslovi[k] ? 'done' : ''}"><input type="checkbox" data-a="posao" data-x="${k}" ${st.poslovi[k] ? 'checked' : ''}><span>${p}</span></label>`; }).join('')}</div>
    ${dalje.length ? `<h2>Sledeća prskanja</h2><div class="card"><ul class="list">${dalje.map((x) => `<li class="${VK[x.v]}"><div class="x"><b>${x.p.ime}</b><br><span class="m">${VOCE[x.v].ime} · ${opseg(x.a, x.b)}</span></div><span class="tag">za ${dana(razlika(x.a, t))}</span></li>`).join('')}</ul></div>` : ''}`;
  },
  prskanje() {
    const v = ui.v, g = sezona(), t = danas(), sad = fazaSada(v), pr = prskanja(v, g);
    return `${seg()}<h2>Prskanje ${VOCE[v].gen}, sezona ${g}.</h2><p class="m">Datumi su okvirni. Merodavno je kako izgleda pupoljak, pa uporedi sa slikom. Kad potvrdiš fazu, svi naredni datumi se pomere.</p>
    <div class="row" style="margin-bottom:14px"><button class="btn" data-a="faza" data-x="${v}">Potvrdi fazu</button><button class="btn g" data-a="pravila">Pravila bezbednog prskanja</button></div>
    ${FAZE[v].map((f) => { const [a, b] = termin(v, f, f.d, g), je = sad.f.id === f.id && sad.god === g; return `<article class="card faza ${je ? 'sad' : b < t ? 'pro' : ''}" ${je ? 'id="sad"' : ''}>${slika(f.slika, `${VOCE[v].ime}: ${f.ime}`)}<div><div class="row">${je ? '<span class="tag v">sada</span>' : ''}<span class="tag">${opseg(a, b)}</span>${f.pcele ? '<span class="tag bad">bez insekticida, pčele lete</span>' : ''}</div><h3 style="margin-top:8px;font-size:20px">${f.ime}</h3><p>${f.znak}</p>${f.radi ? `<p>${f.radi}</p>` : ''}${pr.filter((x) => x.f === f).map((x) => `<div class="pr"><div class="row"><h3 style="margin:0">${x.p.ime}</h3>${vaznost(x.p)}</div>${x.p.d ? `<p class="m" style="margin:2px 0 0">${opseg(x.a, x.b)}</p>` : ''}${detalji(x)}${dugmad(x)}</div>`).join('')}</div></article>`; }).join('')}`;
  },
  rezidba() {
    const v = ui.v, r = REZIDBA[v], pup = { tresnja: ['t_kitica', 't_mir'], kruska: ['k_bub'], sljiva: ['s_bub'] }[v];
    return `${seg()}<h2>${r.kratko}</h2><div class="card"><ul class="d">${r.kada.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <h2>Šta se seče, a šta ostaje</h2><div class="card">${kruna()}<p id="kopis" style="min-height:3em;margin-top:10px">${ui.po ? 'Posle orezivanja: svaka grana ima svoj prostor i svetlo.' : 'Crveno se seče. Dodirni crvenu granu da vidiš zašto.'}</p><button class="btn" data-a="po">${ui.po ? 'Prikaži pre orezivanja' : 'Prikaži posle orezivanja'}</button></div>
    <h2>Koja je grana rodna</h2><p>Gledaj pupoljke: <b>cvetni je okrugao i pun</b>, a <b>lisni je uzan i šiljat</b>. ${v === 'kruska' ? 'Kod kruške iz jednog cvetnog pupoljka izlazi cela cvast sa listovima.' : 'Iz cvetnog pupoljka izlaze samo cvetovi, zato na svakoj grančici mora da ostane i lisni.'}</p>
    <div class="${pup[1] ? 'two' : ''}" style="margin-bottom:12px">${pup.map((k) => `<figure>${slika(k, SLIKE[k].opis || '')}<figcaption>${SLIKE[k].opis || ''}</figcaption></figure>`).join('')}</div>
    ${r.grane.map((g) => `<div class="card gr">${grancica(g.crtez)}<div><span class="tag" style="${g.rodna ? 'background:var(--accent);color:var(--on)' : ''}">${g.rodna ? 'rodna' : 'nije rodna'}</span><h3 style="margin-top:6px">${g.ime}</h3><p>${g.opis}</p><p><b>Rez:</b> ${g.rez}</p></div></div>`).join('')}
    <p class="m">Na crtežima su ružičasti krugovi cvetni pupoljci, a zeleni šiljci lisni.</p>
    <h2>Redosled rada</h2><div class="card"><ol>${r.koraci.map((x) => `<li>${x}</li>`).join('')}</ol></div>
    <h2>Gde tačno da sečeš</h2><div class="tri">${rezovi()}</div>
    <h2>Najčešće greške</h2><div class="card">${NE_RADI.map(([a, b]) => `<p><b>${a}.</b> ${b}</p>`).join('')}</div>
    <h2>Stručna literatura</h2><div class="card">${LITERATURA[v].spor ? `<p>${LITERATURA[v].spor}</p>` : ''}<ul class="d" style="overflow-wrap:anywhere">${LITERATURA[v].izvori.map(([a, b]) => `<li><a href="${b}" target="_blank" rel="noopener" style="color:inherit">${a}</a></li>`).join('')}</ul></div>
    <h2>Dobro je da znaš</h2><div class="card"><ul class="d">${r.saveti.map((x) => `<li>${x}</li>`).join('')}</ul></div>`;
  },
  bolesti() {
    const F = [['sve', 'Sve'], ...st.voce.map((v) => [v, v === 'kruska' ? 'Kruška' : VOCE[v].ime])];
    return `<h2>Bolesti i štetočine</h2><p class="m">Uporedi svoj list ili plod sa slikom, pa dodirni za opis i lek.</p><div class="seg vz">${F.map(([k, i]) => `<button data-a="filter" data-x="${k}" class="${ui.filter === k ? 'on' : ''}">${i}</button>`).join('')}</div>
    <div class="grid">${Object.entries(STETE).filter(([, b]) => (ui.filter === 'sve' ? b.voce.some((v) => st.voce.includes(v)) : b.voce.includes(ui.filter))).map(([k, b]) => `<button data-a="bolest" data-x="${k}">${slika(b.slika, b.ime)}<span>${b.ime}</span></button>`).join('')}</div>`;
  },
  dnevnik() {
    const L = [...st.dnevnik].sort((a, b) => b.dat.localeCompare(a.dat));
    return `<h2>Koliko sredstva da sipam</h2><div class="card"><div class="two"><div><label for="kc" style="margin-top:0">Koncentracija sa etikete (%)</label><input id="kc" inputmode="decimal" placeholder="npr. 0,3"></div><div><label for="kl" style="margin-top:0">Voda u prskalici (l)</label><input id="kl" inputmode="decimal" placeholder="npr. 10"></div></div><p id="kr" style="margin:12px 0 0"><span class="m">Upiši oba broja. Tečnost se meri u ml, prašak u gramima.</span></p></div>
    <div class="row"><h2 style="flex:1">Dnevnik prskanja</h2><button class="btn" data-a="nov">+ Upiši</button></div>
    ${L.length ? `<div class="card"><ul class="list">${L.map((e) => `<li class="${VK[e.v]}"><div class="x"><span class="tag v">${VOCE[e.v].ime}</span> <b>${esc(e.ime)}</b><br><span class="m">${kratko(izYmd(e.dat))} ${izYmd(e.dat).getFullYear()}.${e.sred ? ' · ' + esc(e.sred) : ''}${e.kol ? ' · ' + esc(e.kol) : ''}${e.kar ? ` · karenca ${dana(e.kar)}` : ''}</span>${e.nap ? `<br>${esc(e.nap)}` : ''}</div><button class="btn g" data-a="izmeni" data-x="${esc(e.id)}">Izmeni</button></li>`).join('')}</ul></div>` : '<div class="card"><p>Još nema upisa. Kad prskaš, upiši datum, sredstvo i karencu, pa ću ti javiti od kog dana smeš da bereš.</p></div>'}`;
  },
};

/* ---------- Crteži ---------- */
const cvp = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9698a"/>`;
const lip = (x, y, u = 0, s = 1) => `<path d="M0 0C-5-5-4-11 0-18C4-11 5-5 0 0Z" transform="translate(${x} ${y})rotate(${u})scale(${s})" fill="#5d9e42"/>`;
const drv = (d, w) => `<path d="${d}" stroke="var(--wood)" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
function grancica(k) {
  const osn = drv('M-5 150C40 140 80 146 135 134', 13);
  const C = {
    kitica: osn + [[36, 141], [92, 139]].map(([x, y]) => drv(`M${x} ${y}V${y - 22}`, 8) + cvp(x - 11, y - 27) + cvp(x + 11, y - 27) + cvp(x - 8, y - 38) + cvp(x + 8, y - 38) + cvp(x, y - 28) + lip(x, y - 38, 0, 1.1)).join(''),
    mesovita: osn + drv('M52 140C56 100 66 60 78 26', 5) + cvp(48, 116) + cvp(63, 110) + cvp(53, 97) + cvp(68, 90) + lip(62, 72, -45) + lip(71, 56, 45) + lip(70, 42, -40) + lip(78, 26, 12),
    mesovitas: osn + drv('M52 140C56 100 66 60 78 26', 5) + [[54, 112], [62, 82], [70, 54]].map(([x, y]) => cvp(x - 9, y) + cvp(x + 11, y - 4) + lip(x + 1, y - 2, 0, .9)).join('') + lip(78, 26, 12),
    letorast: osn + drv('M56 140C58 100 62 50 66 18', 6) + [0, 1, 2, 3, 4].map((i) => lip(58 + i * 1.7, 118 - i * 22, i % 2 ? 48 : -48, .95)).join('') + lip(66, 18, 3, 1.2),
    vodopija: osn + drv('M64 142V8', 10) + [0, 1, 2, 3].map((i) => lip(64 + (i % 2 ? 5 : -5), 116 - i * 28, i % 2 ? 40 : -40)).join('') + `<path d="M46 130H84" stroke="var(--bad)" stroke-width="4" stroke-dasharray="6 5"/>`,
    kolac: osn + drv('M62 142V112', 9) + '<ellipse cx="62" cy="100" rx="17" ry="13" fill="var(--wood)"/>' + drv('M50 94L34 70', 6) + drv('M74 94L92 72', 6) + drv('M62 90V66', 5) + cvp(32, 62, 9) + cvp(95, 64, 9) + lip(62, 66),
    stapka: osn + drv('M62 142C60 122 66 108 64 90', 9) + [126, 116, 106].map((y) => `<path d="M56 ${y}H71" stroke="var(--card2)" stroke-width="2"/>`).join('') + '<ellipse cx="64" cy="76" rx="10" ry="14" fill="#d9698a"/>',
    vita: osn + drv('M40 142C44 100 66 70 100 44', 4.5) + lip(45, 112, -50, .9) + lip(60, 84, 70, .9) + lip(74, 66, -40, .9) + '<ellipse cx="105" cy="39" rx="9" ry="12" transform="rotate(48 105 39)" fill="#d9698a"/>',
  };
  return `<svg viewBox="0 0 128 170" role="img" aria-label="Crtež grančice">${C[k]}</svg>`;
}
const SECE = [
  ['Vodopija: raste pravo uvis, troši hranu i ne rađa. Iseci do osnove.', 'M275 171C274 130 276 90 272 38', 7],
  ['Raste ka sredini krune i pravi hlad. Iseci do osnove.', 'M145 194C168 178 188 160 196 124', 7],
  ['Ukršta se sa drugom granom, taru se i prave rane. Ostavi bolju od dve.', 'M122 178C104 150 118 122 138 92', 6],
  ['Suva grana. Seci do zdravog drveta u bilo koje doba.', 'M326 121C346 120 360 126 376 116M350 121L362 138', 6],
  ['Visi ka zemlji i rađa sitno. Skrati je na granu koja ide naviše.', 'M84 154C62 172 50 196 46 228', 6],
  ['Izdanak iz korena ili ispod kalema. Otkopaj ga i iseci do korena.', 'M204 320C226 308 236 286 238 252', 6],
];
const kruna = () => `<svg id="kruna" class="${ui.po ? 'po' : ''}" viewBox="0 0 400 350" role="img" aria-label="Kruna voćke sa označenim granama za sečenje">
  <path d="M0 336C120 326 280 326 400 336V350H0Z" fill="var(--accent)" opacity=".35"/>
  ${drv('M200 338C202 300 198 268 200 236', 24)}${drv('M200 244C170 210 130 180 60 140', 14)}${drv('M200 244C230 206 280 170 344 100', 14)}${drv('M200 240C202 190 206 140 212 40', 13)}
  ${[['M145 194C124 170 104 150 96 106', 6], ['M107 168C84 160 60 162 34 178', 5], ['M259 184C290 174 326 178 364 166', 6], ['M299 147C306 122 304 96 314 60', 5], ['M205 150C230 132 246 108 250 70', 6], ['M204 176C184 156 178 120 180 72', 5]].map(([d, w]) => drv(d, w)).join('')}
  ${[[96, 106], [34, 178], [60, 140], [364, 166], [314, 60], [344, 100], [250, 70], [212, 40], [180, 72], [66, 164], [312, 175], [305, 104], [234, 121], [181, 112]].map(([x, y]) => cvp(x, y, 6)).join('')}
  ${SECE.map(([o, d, w], i) => `<g class="s" data-a="grana" data-x="${i}" tabindex="0" role="button" aria-label="${o}"><path d="${d}" stroke="transparent" stroke-width="30" fill="none"/><path d="${d}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${i === 3 ? '3 9' : 'none'}"/></g>`).join('')}</svg>`;
const rezovi = () => {
  const t = drv('M22 -5V125', 30), pr = '<ellipse cx="40" cy="62" rx="7" ry="17" fill="var(--wood)"/>', f = (s, n, o) => `<figure><svg viewBox="0 0 120 120">${t}${s}</svg><figcaption><b>${n}</b><br>${o}</figcaption></figure>`;
  const g = drv('M36 64L112 26', 13), l = (a) => `<path d="${a}" stroke="var(--bad)" stroke-width="4"/>`;
  return f(g + pr + l('M46 34L58 78'), 'Pravilno', 'Odmah iza prstena na osnovi grane.') + f(g + pr + l('M80 22L94 58'), 'Predaleko', 'Ostaje čep koji trune.') + f(g + pr + l('M37 28V96'), 'Preblizu', 'Skinut je prsten, rana ne zarasta.');
};

/* ---------- Dijalozi ---------- */
const dlg = (h) => { const d = $('#dlg'); d.innerHTML = h; if (!d.open) d.showModal(); d.scrollTop = 0; };
const zatvori = '<button type="button" class="btn g" data-a="zatvori">Zatvori</button>';
function bolest(k) {
  const b = STETE[k], g = sezona(), x = b.voce.filter((v) => st.voce.includes(v)).flatMap((v) => prskanja(v, g).filter((p) => p.p.protiv.includes(k)));
  dlg(`${b.slika ? slika(b.slika, b.ime, 'big') : ''}<div class="in"><h2 style="margin-top:0">${b.ime}</h2><p class="m"><i>${b.lat}</i> · ${b.voce.map((v) => VOCE[v].ime.toLowerCase()).join(', ')}</p><h3>Kako se prepoznaje</h3><p>${b.znak}</p><h3>Šta da radiš</h3><p>${b.sta}</p>${x.length ? `<h3>Kada se prska</h3><ul class="d">${x.map((p) => `<li>${VOCE[p.v].ime}, ${p.f.ime.toLowerCase()} (${opseg(p.a, p.b)}): ${p.p.ime.toLowerCase()}</li>`).join('')}</ul>` : ''}<div class="row t">${zatvori}</div></div>`);
}
function izborFaze(v) {
  const s = fazaSada(v);
  dlg(`<form class="in" id="ff"><h2 style="margin-top:0">${VOCE[v].ime}: koja je faza?</h2><label for="fd">Kada je počela?</label><input type="date" id="fd" required value="${ymd(danas())}" max="${ymd(danas())}" min="${ymd(plus(danas(), -60))}"><p class="m" style="margin-top:10px">Pogledaj pupoljke i dodirni sliku koja im je najsličnija.</p><div class="grid">${FAZE[v].map((f) => `<button type="button" data-a="fok" data-x="${v}|${f.id}" style="${f.id === s.f.id ? 'outline:3px solid var(--accent)' : ''}">${slika(f.slika, f.ime)}<span>${f.ime}</span></button>`).join('')}</div><div class="row t">${st.potvrde[v] ? `<button type="button" class="btn r" data-a="fbris" data-x="${v}">Vrati na prosečne datume</button>` : ''}${zatvori}</div></form>`);
}
function unos(e, x) {
  const n = e || { id: '', v: x ? x.v : ui.v, key: x ? x.key : '', ime: x ? x.p.ime : '', dat: ymd(danas()), sred: '', kol: '', kar: (x && x.p.k) || 0, nap: '' };
  dlg(`<form class="in" id="fu" data-id="${esc(n.id)}" data-key="${esc(n.key)}"><h2 style="margin-top:0">${e ? 'Izmeni upis' : 'Upiši prskanje'}</h2>
  ${n.key ? `<input type="hidden" id="uv" value="${n.v}"><p><b>${VOCE[n.v].ime}</b></p>` : `<label for="uv">Voćka</label><select id="uv">${st.voce.map((v) => `<option value="${v}" ${v === n.v ? 'selected' : ''}>${VOCE[v].ime}</option>`).join('')}</select>`}
  <label for="ui">Prskanje</label><input id="ui" required maxlength="80" value="${esc(n.ime)}"><label for="ud">Datum</label><input id="ud" type="date" required max="${ymd(danas())}" value="${n.dat}"><label for="us">Naziv sredstva</label><input id="us" maxlength="80" value="${esc(n.sred)}" placeholder="sa etikete"><div class="two"><div><label for="uq">Količina</label><input id="uq" maxlength="40" value="${esc(n.kol)}" placeholder="npr. 30 ml na 10 l"></div><div><label for="uk">Karenca (dana)</label><input id="uk" type="number" min="0" max="365" value="${n.kar || ''}" placeholder="sa etikete"></div></div><label for="un">Napomena</label><textarea id="un" rows="2" maxlength="300">${esc(n.nap)}</textarea>
  <div class="row t"><button class="btn">Sačuvaj</button>${zatvori}${e ? `<button type="button" class="btn r" data-a="obrisi" data-x="${esc(n.id)}">Obriši</button>` : ''}</div></form>`);
}
function podesavanja() {
  const d = dozvola();
  dlg(`<div class="in"><h2 style="margin-top:0">Podešavanja</h2><h3>Moje voćke</h3>${Object.keys(VOCE).map((v) => `<label class="ck"><input type="checkbox" data-a="imam" data-x="${v}" ${st.voce.includes(v) ? 'checked' : ''}>${VOCE[v].ime}</label>`).join('')}
  <label for="vis">Gde je voćnjak</label><select id="vis"><option value="0">Ravnica, do 300 m</option><option value="7">Brdo, 300–600 m (oko 7 dana kasnije)</option><option value="14">Preko 600 m (oko 14 dana kasnije)</option></select>
  <label for="mes">Mesto za prognozu</label><select id="mes"><option value="">Bez prognoze</option>${st.mesto?.ime === LOK ? `<option selected>${LOK}</option>` : ''}${MESTA.map(([i]) => `<option ${st.mesto?.ime === i ? 'selected' : ''}>${i}</option>`).join('')}</select><div class="row t"><button class="btn g" data-a="nadji">Uzmi moju lokaciju</button></div><p class="m" style="margin-top:6px">Prognoza se traži od servisa Open-Meteo, šalje se samo približno mesto.<span class="samo-app"> Telefon je proverava na svaka 3 sata i javlja dobar termin, mraz, kišu i sušu.</span></p>
  <h2>Obaveštenja</h2><p>${{ granted: 'Uključena su.', denied: NATIVNO ? 'Blokirana su. Dozvoli ih u podešavanjima telefona: Aplikacije, Moj voćnjak, Obaveštenja.' : 'Blokirana su. Dozvoli ih u podešavanjima pregledača za ovaj sajt.', default: 'Nisu uključena.', nema: 'Ovaj pregledač ih ne podržava. Na iPhone-u prvo dodaj aplikaciju na početni ekran.' }[d]}</p><div class="row">${d === 'default' ? '<button class="btn" data-a="notif">Uključi</button>' : ''}${d === 'granted' ? '<button class="btn g" data-a="proba">Probno obaveštenje</button>' : ''}</div>
  <div id="stn" class="samo-app" style="margin-top:10px"></div><p class="samo-web" style="margin-top:10px">Telefon može da ugasi aplikaciju, pa obaveštenje zakasni ili izostane. <b>Najsigurnije je da sve termine ubaciš u kalendar telefona</b>, on zvoni i kad je aplikacija zatvorena (3 dana ranije i na sam dan).</p><button class="btn ${NATIVNO ? 'g' : ''}" data-a="ics">${NATIVNO ? 'Dodaj termine i u kalendar' : 'Preuzmi sve termine za kalendar'}</button><p class="m" style="margin-top:6px">Datumi u kalendaru se ne pomeraju sami. Ako potvrdiš fazu i termini se pomere, preuzmi ponovo.</p>
  <h2>Rezervna kopija</h2><p>Podaci su samo na ovom uređaju.</p><div class="row"><button class="btn g" data-a="izvoz">Sačuvaj kopiju</button><button class="btn g" data-a="uvoz">Učitaj kopiju</button><input type="file" id="fajl" accept=".json,application/json" hidden></div>
  <h2 class="samo-web">Instaliranje</h2><p class="samo-web"><b>Android (Chrome):</b> meni ⋮, pa „Instaliraj aplikaciju”.<br><b>iPhone (Safari):</b> Podeli, pa „Dodaj na početni ekran”.</p>
  <h2>O podacima</h2><p>Program prskanja je okviran, sastavljen prema preporukama srpskih savetodavnih službi i literaturi. Spisak dozvoljenih sredstava se menja, pa pre kupovine proveri u poljoprivrednoj apoteci da li je sredstvo registrovano za tvoju voćku.</p><button class="btn g" data-a="izvori">Autori fotografija</button><div class="row t">${zatvori}</div></div>`);
  $('#vis').value = String(st.visina); if (NATIVNO) stanjeNativno();
}
const izvori = () => dlg(`<div class="in"><h2 style="margin-top:0">Autori fotografija</h2><p class="m">Fotografije su sa Wikimedia Commons, umanjene i isečene.</p><ul class="d" style="overflow-wrap:anywhere">${Object.values(SLIKE).map((s) => `<li><a href="${esc(s.str)}" target="_blank" rel="noopener" style="color:inherit">${esc(s.nas)}</a>, ${esc(s.aut)}, ${s.lu ? `<a href="${esc(s.lu)}" target="_blank" rel="noopener" style="color:inherit">${esc(s.lic)}</a>` : esc(s.lic)}</li>`).join('')}</ul><div class="row t">${zatvori}</div></div>`);

/* ---------- Događaji ---------- */
function crtaj() {
  if (!st.voce.includes(ui.v)) ui.v = st.voce[0];
  $('#danas').textContent = `${danas().getDate()}. ${MES[danas().getMonth()]}`;
  $('#nas').textContent = ui.tab === 'danas' ? 'Moj voćnjak' : TAB.find((t) => t[0] === ui.tab)[2];
  $('#nav').innerHTML = TAB.map(([k, e, n]) => `<button data-a="tab" data-x="${k}" class="${ui.tab === k ? 'on' : ''}" ${ui.tab === k ? 'aria-current="page"' : ''}><span><svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg></span>${n}</button>`).join('');
  const v = $('#v'); v.dataset.v = ['prskanje', 'rezidba'].includes(ui.tab) ? ui.v : ''; v.innerHTML = P[ui.tab]();
}
const idi = (t) => { ui.tab = t; crtaj(); window.scrollTo(0, 0); if (t === 'prskanje') { const s = $('#sad'); if (s) window.scrollTo(0, s.offsetTop - 76); } };
const nadji = (k) => sva().find((x) => x.key === k);
const promena = () => { snimi(); crtaj(); };
const A = {
  tab: idi, voce: (x) => { ui.v = x; idi(ui.tab); }, filter: (x) => { ui.filter = x; crtaj(); }, bolest, faza: izborFaze, notif: ukljuci, mesto: podesavanja, izvori,
  rez: (x) => { ui.v = x; idi('rezidba'); }, vreme: () => { vreme = null; crtaj(); ucitajVreme(true); }, nadji: nadjiMe, uradjeno: (k) => { st.poslovi[k] = true; promena(); toast('Zabeleženo'); }, zatvori: () => $('#dlg').close(),
  prskao: (k) => unos(null, nadji(k)), nov: () => unos(), izmeni: (id) => unos(st.dnevnik.find((e) => e.id === id)),
  presk: (k) => { st.preskoci[k] = true; promena(); }, vrati: (k) => { delete st.preskoci[k]; promena(); },
  obrisi: (id) => { if (!confirm('Obrisati ovaj upis?')) return; st.dnevnik = st.dnevnik.filter((e) => e.id !== id); $('#dlg').close(); promena(); },
  posao: (k) => { st.poslovi[k] = !st.poslovi[k]; promena(); }, po: () => { ui.po = !ui.po; crtaj(); }, grana: (i) => { $('#kopis').textContent = SECE[i][0]; },
  fok: (x) => { const [v, f] = x.split('|'), i = $('#fd'); if (!i.reportValidity()) return; st.potvrde[v] = { f, dat: i.value }; $('#dlg').close(); promena(); toast('Faza je upisana, datumi su usklađeni'); },
  fbris: (v) => { delete st.potvrde[v]; $('#dlg').close(); promena(); },
  pravila: () => dlg(`<div class="in"><h2 style="margin-top:0">Pravila bezbednog prskanja</h2>${PRAVILA.map(([a, b]) => `<p><b>${a}.</b> ${b}</p>`).join('')}<div class="row t">${zatvori}</div></div>`),
  imam: (v, el) => { const n = el.checked ? Object.keys(VOCE).filter((k) => k === v || st.voce.includes(k)) : st.voce.filter((k) => k !== v); if (!n.length) { el.checked = true; return toast('Mora ostati bar jedna voćka'); } st.voce = n; if (!n.includes(ui.filter)) ui.filter = 'sve'; promena(); },
  proba: async () => { if (NATIVNO) return probaNativno(); try { const r = await navigator.serviceWorker.ready; await r.showNotification('Kruška: vreme je za prskanje', { body: 'Ovako će izgledati podsetnik.', icon: 'icon-192.png', tag: 'proba' }); } catch { toast('Obaveštenje nije prikazano'); } },
  tacni: async () => { try { await LN.changeExactNotificationSetting(); } catch { /* */ } stanjeNativno(); posaljiPodsetnike(); }, baterija: async () => { try { await Baterija.request(); } catch { /* */ } },
  ics: () => { preuzmi(ics(), 'vocnjak-termini.ics', 'text/calendar'); if (!NATIVNO) toast('Otvori preuzeti fajl i dodaj sve u kalendar'); },
  izvoz: () => preuzmi(JSON.stringify(st, null, 1), `vocnjak-kopija-${ymd(danas())}.json`, 'application/json'), uvoz: () => $('#fajl').click(),
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.tagName === 'A') e.preventDefault(); A[b.dataset.a](b.dataset.x, b); });
document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-a]')) { e.preventDefault(); A.grana(e.target.dataset.x); } });
document.addEventListener('submit', (e) => {
  e.preventDefault(); if (e.target.id !== 'fu') return;
  const f = e.target, n = { id: f.dataset.id || `${Date.now()}`, key: f.dataset.key, v: $('#uv').value, ime: $('#ui').value.trim(), dat: $('#ud').value, sred: $('#us').value.trim(), kol: $('#uq').value.trim(), kar: +$('#uk').value || 0, nap: $('#un').value.trim() };
  st.dnevnik = [...st.dnevnik.filter((x) => x.id !== n.id), n]; delete st.preskoci[n.key]; $('#dlg').close(); promena();
  toast(n.kar ? `Upisano. Berba tek od ${kratko(plus(izYmd(n.dat), n.kar))}` : 'Upisano');
});
document.addEventListener('input', (e) => {
  if (!['kc', 'kl'].includes(e.target.id)) return;
  const n = (i) => parseFloat($(i).value.replace(',', '.')), c = n('#kc'), l = n('#kl');
  if (c > 0 && l > 0) { const r = c * l * 10; $('#kr').innerHTML = `Sipaj <b style="font-size:22px">${r.toLocaleString('sr-Latn', { maximumFractionDigits: 1 })} ml</b> (ili g ako je prašak) na ${l.toLocaleString('sr-Latn')} l vode.${c > 5 ? ' <span class="tag bad">Preko 5% je neobično mnogo, proveri etiketu.</span>' : ''}`; } else $('#kr').innerHTML = '<span class="m">Upiši oba broja. Tečnost se meri u ml, prašak u gramima.</span>';
});
document.addEventListener('change', async (e) => {
  if (e.target.id === 'vis') { st.visina = +e.target.value; promena(); }
  if (e.target.id === 'mes') { if (e.target.value === LOK) return; const m = MESTA.find((x) => x[0] === e.target.value); st.mesto = m ? { ime: m[0], lat: m[1], lon: m[2] } : null; vreme = null; promena(); ucitajVreme(); }
  if (e.target.id === 'fajl' && e.target.files[0]) {
    try { const x = JSON.parse(await e.target.files[0].text()); if (!Array.isArray(x.dnevnik) || !Array.isArray(x.voce)) throw 0; if (!confirm('Zameniti sadašnje podatke podacima iz kopije?')) return; st = cist(x); vreme = null; $('#dlg').close(); promena(); ucitajVreme(); toast('Kopija je učitana'); } catch { toast('Ovo nije ispravna kopija'); }
    e.target.value = '';
  }
});
$('#set').addEventListener('click', podesavanja);
let dan = ymd(danas());
const osvezi = () => { if (ymd(danas()) !== dan) { dan = ymd(danas()); crtaj(); } ucitajVreme(); posaljiPodsetnike(); if (NATIVNO && $('#stn')) stanjeNativno(); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) osvezi(); });
setInterval(osvezi, 15 * 60e3);
crtaj(); ucitajVreme();
if (NATIVNO) pokreniNativno();
else if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(() => { posaljiPodsetnike(); if (dozvola() === 'granted') pozadina(); }).catch(() => {});
