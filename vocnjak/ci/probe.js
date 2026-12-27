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
  const broj = `LN.getPending().then((r) => r.notifications.length)`, zeli = `podsetnici().filter((q) => q.ts > Date.now()).length`;
  x = await ev(`Promise.all([${broj}, ${zeli}, tacno()])`); ok(x[0] > 20 && x[0] === x[1], 'zakazano = očekivano', x);
  x = await ev(`(async () => { const p = sva().find((q) => stanje(q) === 'ceka'); st.preskoci[p.key] = true; snimi(); await red; const a = await ${broj}, b = ${zeli}; delete st.preskoci[p.key]; snimi(); await red; return [a, b, await ${broj}]; })()`);
  ok(x[0] === x[1] && x[2] > x[0], 'preskočeno se otkazuje i vraća', x);
  x = await ev(`(async () => { podesavanja(); await new Promise((r) => setTimeout(r, 1500)); const t = document.querySelector('#stn').innerText; document.querySelector('#dlg').close(); return t; })()`); ok(/Zakazano podsetnika: \d+/.test(x) && !/Greška/.test(x), 'stanje u podešavanjima', x);
  x = await ev(`(async () => { const i = [...document.images]; i.forEach((q) => { q.loading = 'eager'; }); await Promise.all(i.map((q) => q.decode().catch(() => 0))); return [i.length, i.filter((q) => !q.naturalWidth).length, document.fonts.check('16px "Roboto Flex"')]; })()`); ok(x[0] > 0 && !x[1] && x[2], 'slike i font', x);
  x = await ev(`Fajlovi.writeFile({ path: 'proba.json', data: 'čšž', directory: 'CACHE', encoding: 'utf8' }).then((f) => f.uri)`); ok(/^file:/.test(x), 'upis kopije', x);
  x = await ev(`Baterija.status()`); ok(typeof x?.unrestricted === 'boolean', 'baterija', x);
  x = await ev(`LN.schedule({ notifications: [poruka(999, 'Zakazano obaveštenje radi', 'test', Date.now() + 25e3, true)] }).then(() => 'zakazano')`); ok(x === 'zakazano', 'proba', x);
  ws.close(); if (lose) process.exit(1);
})().catch((e) => { console.log('GREŠKA', e.message); process.exit(1); });
