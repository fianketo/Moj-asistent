// Proverava da li se Asistent lab pravilno iscrtava u WebView-u na emulatoru.
(async () => {
  const list = await (await fetch('http://localhost:9222/json')).json();
  const ws = new WebSocket(list.find((p) => p.type === 'page').webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let n = 0; const waiting = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } };
  let fail = 0;
  const ev = (label, expr, ok) => new Promise((res) => {
    const id = ++n;
    waiting.set(id, (d) => { const r = d.result || {}, v = r.result && r.result.value; const good = !r.exceptionDetails && (!ok || ok(v)); if (!good) fail++;
      console.log(good ? 'OK  ' : 'FAIL', label, r.exceptionDetails ? JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails.text) : JSON.stringify(v)); res(); });
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: `(async () => { try { return await (${expr}); } catch (e) { return 'ERR: ' + e.message; } })()`, awaitPromise: true, returnByValue: true } }));
  });
  // sačekaj da se učitaju svi skriptovi i da se ekran iscrta (do 30 s)
  await ev('UCITANO', `new Promise((r) => { const t0 = Date.now(); const k = () => (typeof LB === 'function' && typeof uciView === 'function' && document.readyState === 'complete' && document.querySelector('#view') && document.querySelector('#view').children.length) || Date.now() - t0 > 30000 ? r(Date.now() - t0) : setTimeout(k, 250); k(); })`, (v) => v < 30000);
  await ev('ENV', `({ native: IS_NATIVE, platform: Capacitor.getPlatform(), app: !!AppP })`, (v) => v && v.native === true && v.app);
  await ev('SIMPTOMI', `document.querySelectorAll('#symList .sym-c').length`, (v) => v > 100);
  await ev('IZBOR', `(document.querySelector('[data-id="dij"]').click(), document.querySelector('[data-id="nadim"]').click(), document.querySelector('#symBar').innerText)`, (v) => /Celijakija/.test(v));
  await ev('TUMACENJE', `(setSub('tum'), document.querySelectorAll('#labList .lab-row').length)`, (v) => v > 400);
  await ev('KVIZ', `(setSub('uci'), !!document.querySelector('.qz-card'))`, (v) => v === true);
  await ev('SEME', `(setSub('pri'), LB().pg='sch', render(), document.querySelectorAll('#labBook .bk-row').length)`, (v) => v >= 19);
  await ev('SEMA', `(schOpen('hbvser'), document.querySelectorAll('#sheet svg').length)`, (v) => v > 0);
  await ev('PRIRUCNIK', `(closeSheet(), LB().pg='obr', render(), document.querySelectorAll('#labBook .bk-row').length)`, (v) => v > 50);
  await ev('NAZAD', `(setSub('sim'), document.querySelector('#title').textContent)`, (v) => v === 'Simptomi');
  ws.close(); process.exit(fail ? 1 : 0);
})();
