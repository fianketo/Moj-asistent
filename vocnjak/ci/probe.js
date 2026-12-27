// Spaja se na WebView aplikacije i proverava zakazane podsetnike.
(async () => {
  const list = await (await fetch('http://localhost:9222/json')).json();
  const ws = new WebSocket(list.find((p) => p.type === 'page').webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let n = 0, lose = 0; const ceka = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (ceka.has(d.id)) ceka.get(d.id)(d); };
  const ev = (izraz) => new Promise((res) => { const id = ++n; ceka.set(id, (d) => res(d.result?.exceptionDetails ? `GREŠKA ${JSON.stringify(d.result.exceptionDetails)}` : d.result?.result?.value)); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: `(async () => (${izraz}))()`, awaitPromise: true, returnByValue: true } })); });
  const ok = (uslov, ime, x) => { if (!uslov) lose++; console.log(uslov ? 'ok  ' : 'LOŠE', ime, JSON.stringify(x)); };
  let x = await ev(`({ n: NATIVNO, d: dozN, g: greska, v: navigator.userAgent.match(/Chrome\\/\\d+/)[0], ld: CSS.supports('color', 'light-dark(#fff,#000)') })`);
  ok(x.n && x.d === 'granted' && !x.g, 'okruženje', x);
  x = await ev(`[getComputedStyle(document.body).backgroundColor, getComputedStyle(document.querySelector('#nav')).backgroundColor]`); ok(x.every((q) => /^rgb\(/.test(q)), 'boje', x);
  const broj = `LN.getPending().then((r) => r.notifications.length)`, zeli = `podsetnici().filter((q) => q.ts > Date.now()).length`;
  x = await ev(`Promise.all([${broj}, ${zeli}, tacno()])`); ok(x[0] > 20 && x[0] === x[1], 'zakazano = očekivano', x);
  x = await ev(`(async () => { const p = sva().find((q) => stanje(q) === 'ceka'); st.preskoci[p.key] = true; snimi(); await red; const a = await ${broj}, b = ${zeli}; delete st.preskoci[p.key]; snimi(); await red; return [a, b, await ${broj}]; })()`);
  ok(x[0] === x[1] && x[2] > x[0], 'preskočeno se otkazuje i vraća', x);
  x = await ev(`(async () => { podesavanja(); await new Promise((r) => setTimeout(r, 1500)); const t = document.querySelector('#stn').innerText; document.querySelector('#dlg').close(); return t; })()`); ok(/Zakazano podsetnika: \d+/.test(x) && !/Greška/.test(x), 'stanje u podešavanjima', x);
  x = await ev(`(async () => { const i = [...document.images]; i.forEach((q) => { q.loading = 'eager'; }); await Promise.all(i.map((q) => q.decode().catch(() => 0))); return [i.length, i.filter((q) => !q.naturalWidth).length, document.fonts.check('16px "Roboto Flex"')]; })()`); ok(x[0] > 0 && !x[1] && x[2], 'slike i font', x);
  x = await ev(`Fajlovi.writeFile({ path: 'proba.json', data: 'čšž', directory: 'CACHE', encoding: 'utf8' }).then((f) => f.uri)`); ok(/^file:/.test(x), 'upis kopije', x);
  // ista pravila i ista prognoza moraju da daju isto u aplikaciji i u pozadinskoj proveri
  x = await ev(`(async () => {
    const RD = Date, cuvaj = JSON.stringify(st), R = { poredjenja: 0, ukupno: 0, razlike: [], tipovi: {} }; let X = 0, z = 7; const sl = () => (z = (z * 16807) % 2147483647) / 2147483647;
    st.dnevnik = [];
    try {
      window.Date = class extends RD { constructor(...a) { if (a.length) super(...a); else super(X); } static now() { return X; } };
      for (let k = 0; k < 72; k++) {
        X = new RD(2027, 0, 1 + k * 5, 6 + (k * 5) % 15).getTime(); const dd = new Date(), m = dd.getMonth();
        st.dnevnik = m === 3 ? [{ id: 'a', v: 'kruska', key: 'k3-2027', dat: ymd(plus(danas(), -5)), kar: 0 }] : [];
        const h = { time: [], temperature_2m: [], precipitation: [], precipitation_probability: [], wind_speed_10m: [] }, o = 12 - 13 * Math.cos((m + 0.5) / 12 * 6.283), kisno = m === 3 ? k % 2 : sl() < 0.5, hl = m === 3 && !kisno ? 11 : 0, jako = m === 3 ? 3 : 1;
        for (let i = -240; i < 168; i++) { const d = plus(danas(), Math.floor(i / 24)), s = ((i % 24) + 24) % 24; h.time.push(ymd(d) + 'T' + pad(s) + ':00'); h.temperature_2m.push(i > 160 ? null : Math.round((o - hl + 6 * Math.sin((s - 9) / 24 * 6.283) + sl() * 4 - 3) * 10) / 10); const r = kisno && sl() < 0.12; h.precipitation.push(r ? Math.round(sl() * 40 * jako) / 10 : 0); h.precipitation_probability.push(i < 0 ? null : r ? 80 : 10); h.wind_speed_10m.push(sl() * (sl() < 0.1 ? 25 : 12)); }
        const L = pravila(), sad = sadSat(), g = JSON.parse(JSON.stringify(h)); const n = g.temperature_2m.indexOf(null); for (const q in g) g[q].length = n;
        const a = dogadjaji(g, L, sad), b = JSON.parse((await Prognoza.oceni({ podaci: JSON.stringify(h), pravila: JSON.stringify(L), sad })).rezultat);
        const f = (q) => JSON.stringify(q.map((e) => [e.id, e.dan, e.w, e.naslov, e.tekst]));
        R.poredjenja++; R.ukupno += a.length; for (const e of b) R.tipovi[e.tip] = (R.tipovi[e.tip] || 0) + 1; if (f(a) !== f(b)) R.razlike.push([sad, f(a), f(b)]);
      }
    } finally { window.Date = RD; st = cist(JSON.parse(cuvaj)); }
    R.razlike = R.razlike.slice(0, 2); return R; })()`);
  ok(x?.razlike?.length === 0 && x.ukupno > 30 && Object.keys(x.tipovi).length === 5, 'prognoza: aplikacija = pozadina', x);
  x = await ev(`(async () => { const h = { time: [], temperature_2m: [], precipitation: [], precipitation_probability: [], wind_speed_10m: [] }; for (let i = 0; i < 168; i++) { h.time.push(ymd(plus(danas(), Math.floor(i / 24))) + 'T' + pad(i % 24) + ':00'); h.temperature_2m.push(-3); h.precipitation.push(0); h.precipitation_probability.push(0); h.wind_speed_10m.push(3); }
    const q = { podaci: JSON.stringify(h), sad: sadSat(), javi: true, pravila: JSON.stringify([{ id: 'ci', tip: 'mraz', od: '2000-01-01', do: '2100-01-01', prag: 0, pauza: 1, tab: 'danas', n: 'Mraz preti: proba', t: '{kad} {v} °C' }]) }; return [(await Prognoza.oceni(q)).broj, (await Prognoza.oceni(q)).broj]; })()`);
  ok(x?.[0] === 1 && x[1] === 0, 'obaveštenje po prognozi, bez ponavljanja', x);
  x = await ev(`(async () => { st.mesto = { ime: 'Novi Sad', lat: 45.3, lon: 19.8 }; snimi(); await ucitajVreme(true); await red; const k = preporukeHtml().replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').slice(0, 400); return [!!vreme.h, vreme.h && vreme.h.time.length, k, greska]; })()`);
  console.log(x?.[0] ? 'ok   prava prognoza' : 'UPOZORENJE prava prognoza nije stigla', JSON.stringify(x)); if (x?.[3]) lose++;
  x = await ev(`Baterija.status()`); ok(typeof x?.unrestricted === 'boolean', 'baterija', x);
  x = await ev(`LN.schedule({ notifications: [poruka(999, 'Zakazano obaveštenje radi', 'test', Date.now() + 25e3, true)] }).then(() => 'zakazano')`); ok(x === 'zakazano', 'proba', x);
  ws.close(); if (lose) process.exit(1);
})().catch((e) => { console.log('GREŠKA', e.message); process.exit(1); });
