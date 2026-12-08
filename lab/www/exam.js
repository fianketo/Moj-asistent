/* Probni ispit – pitanja iz svih šema, sa vremenskim ograničenjem, bez povratne informacije do kraja. */
'use strict';
const EX_N = [20, 40, 60];
function EXS() { const L = LX(); if (!L.ex) L.ex = { on: false, setup: false, n: 20, area: '', qs: [], i: 0, t0: 0, dur: 0, done: false, hist: [] }; return L.ex; }
const exGrade = (p) => (p < 51 ? 5 : p < 61 ? 6 : p < 71 ? 7 : p < 81 ? 8 : p < 91 ? 9 : 10);
const exLeft = (E) => Math.max(0, Math.round((E.t0 + E.dur * 1000 - Date.now()) / 1000));
const exMMSS = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function exStart() {
  const E = EXS(), bank = sqBank().filter((q) => !E.area || q.sc.area === E.area);
  // ravnomerno po šemama: najviše 2 pitanja iz iste šeme
  const per = {}, qs = [];
  for (const q of shuffle(bank)) { if (qs.length >= E.n) break; if ((per[q.sc.id] = (per[q.sc.id] || 0) + 1) > 2 && bank.length > E.n * 2) continue; const mk = sqMake(q); if (mk.opts.length < 3) continue; qs.push({ key: q.key, right: mk.right, opts: mk.opts, ans: null }); }
  Object.assign(E, { on: true, setup: false, qs, i: 0, t0: Date.now(), dur: qs.length * 60, done: false });
  save(false);
}
function exFinish() {
  const E = EXS(); if (E.done) return; E.done = true;
  const ok = E.qs.filter((q) => q.ans != null && q.opts[q.ans] === q.right).length;
  E.hist.unshift({ d: Date.now(), ok, n: E.qs.length, s: Math.round((Date.now() - E.t0) / 1000), a: E.area });
  E.hist = E.hist.slice(0, 20);
  // odgovori ulaze u ponavljanje u razmacima: pogrešno → vraća se danas, tačno → pomeri dalje
  if (typeof TR === 'function') {
    const T = TR(), t = T.day.d;
    for (const q of E.qs) { const sq = SQ_BY()[q.key]; if (!sq) continue; const r = T.sr[q.key] || (T.sr[q.key] = { b: 0, d: t, ok: 0, n: 0, a: sq.sc.area }); const good = q.ans != null && q.opts[q.ans] === q.right; r.n++; if (good) { r.ok++; r.b = Math.min(r.b + 1, TR_INT.length); r.d = t + TR_INT[r.b - 1]; } else { r.b = 0; r.d = t; } }
  }
  save(false);
}
function exTab() {
  const E = EXS();
  if (E.on && E.qs.some((q) => !SQ_BY()[q.key])) { E.on = false; E.done = false; E.qs = []; E.setup = true; save(false); } // ispit iz starije verzije
  if (E.on && !E.done && exLeft(E) <= 0) exFinish();
  if (E.on && !E.done) {
    const q = E.qs[E.i], sq = SQ_BY()[q.key], answered = E.qs.filter((x) => x.ans != null).length;
    let h = `<div class="ex-bar"><b>Pitanje ${E.i + 1}/${E.qs.length}</b><span id="exTime" class="ex-t">⏱ ${exMMSS(exLeft(E))}</span><button class="btn small" data-x="exend">Predaj</button></div>`;
    h += `<div class="tr-bar"><i style="width:${Math.round((100 * answered) / E.qs.length)}%"></i></div>`;
    h += `<div class="qz-card">${sqQuestionHtml(sq)}<div class="qz-opts">${q.opts.map((o, i) => `<button class="qz-o ${q.ans === i ? 'sel' : ''}" data-x="exans" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`;
    h += `<div class="ex-nav"><button class="btn" data-x="exgo" data-v="${E.i - 1}" ${E.i ? '' : 'disabled'}>‹ Prethodno</button><button class="btn primary" data-x="exgo" data-v="${E.i + 1}" ${E.i < E.qs.length - 1 ? '' : 'disabled'}>Sledeće ›</button></div>`;
    h += `<div class="ex-grid">${E.qs.map((x, i) => `<button class="${i === E.i ? 'cur' : ''} ${x.ans != null ? 'done' : ''}" data-x="exgo" data-v="${i}">${i + 1}</button>`).join('')}</div><p class="meta">Odgovor možeš promeniti do predaje. Tačni odgovori se vide tek na kraju.</p>`;
    return h;
  }
  if (E.on && E.done) {
    const ok = E.qs.filter((q) => q.ans != null && q.opts[q.ans] === q.right).length, n = E.qs.length, p = Math.round((100 * ok) / n), gr = exGrade(p), last = E.hist[0];
    const A = {}; for (const q of E.qs) { const a = SQ_BY()[q.key].sc.area, x = A[a] || (A[a] = { ok: 0, n: 0 }); x.n++; if (q.ans != null && q.opts[q.ans] === q.right) x.ok++; }
    let h = `<div class="qz-card ex-res"><div class="ex-gr g${gr}">${gr}</div><div><b>${ok}/${n} tačno · ${p} %</b><small>${gr === 5 ? 'Nije položeno (potrebno 51 %)' : 'Položeno'} · vreme ${exMMSS(last ? last.s : 0)}</small></div></div>`;
    h += `<div class="lab-sec">Po oblastima</div>` + Object.entries(A).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([a, x]) => { const pp = Math.round((100 * x.ok) / x.n); return `<div class="tr-ar"><span><b>${esc(a)}</b><small>${x.ok}/${x.n}</small></span><span class="tr-pb"><i class="${pp < 60 ? 'h' : pp < 80 ? 'w' : 'n'}" style="width:${pp}%"></i></span><em>${pp} %</em></div>`; }).join('');
    const wrong = E.qs.filter((q) => !(q.ans != null && q.opts[q.ans] === q.right));
    h += `<div class="lab-sec">Pregled grešaka (${wrong.length})</div>` + (wrong.length ? wrong.map((q) => { const sq = SQ_BY()[q.key]; return `<details class="nv-grp ex-w"><summary><span><b>${esc(sq.sc.name)}</b><small>Tvoj odgovor: ${q.ans == null ? '— (bez odgovora)' : esc(q.opts[q.ans])}<br>Tačno: <b>${esc(q.right)}</b></small></span><small>›</small></summary>${sqQuestionHtml(sq)}${sqExplain(sq)}${schLinks([sq.sc])}</details>`; }).join('') + '<p class="meta">Pogrešna pitanja su dodata u dnevni trening za danas.</p>' : '<p class="meta">Bez grešaka – svaka čast! 🏆</p>');
    h += `<div class="ex-nav"><button class="btn" data-x="exclose">Zatvori</button><button class="btn primary" data-x="exagain">↻ Novi ispit</button></div>`;
    return h;
  }
  // podešavanje
  const areas = [...new Set(sqBank().map((q) => q.sc.area))].sort((a, b) => a.localeCompare(b, 'sr'));
  let h = `<div class="lab-head"><div><b>🎓 Probni ispit</b><small>1 minut po pitanju · rezultat i greške na kraju</small></div><button class="btn small" data-x="exclose">✕</button></div>`;
  h += `<div class="lab-sec">Broj pitanja</div><div class="chips">${EX_N.map((n) => `<button class="chip ${E.n === n ? 'on' : ''}" data-x="exn" data-v="${n}">${n} pitanja · ${n} min</button>`).join('')}</div>`;
  h += `<div class="lab-sec">Oblast</div><div class="chips ex-areas"><button class="chip ${!E.area ? 'on' : ''}" data-x="exarea" data-v="">Sve oblasti</button>${areas.map((a) => `<button class="chip ${E.area === a ? 'on' : ''}" data-x="exarea" data-v="${esc(a)}">${esc(a)}</button>`).join('')}</div>`;
  h += `<button class="btn primary ex-go" data-x="exstart">▶ Počni ispit</button>`;
  if (E.hist.length) h += `<div class="lab-sec">Prethodni ispiti</div>` + E.hist.slice(0, 8).map((x) => { const p = Math.round((100 * x.ok) / x.n), d = new Date(x.d); return `<div class="tr-ar"><span><b>${d.getDate()}.${d.getMonth() + 1}. · ${esc(x.a || 'Sve oblasti')}</b><small>${x.ok}/${x.n} · ${exMMSS(x.s)}</small></span><span class="ex-gr sm g${exGrade(p)}">${exGrade(p)}</span><em>${p} %</em></div>`; }).join('');
  return h;
}
const exOpenHtml = () => { const E = EXS(), last = E.hist[0]; return `<button class="bk-row tr-case" data-x="exopen"><span><b>🎓 ${E.on && !E.done ? 'Nastavi započeti ispit' : 'Probni ispit'}</b><small>${E.on && !E.done ? `Preostalo ${exMMSS(exLeft(E))}` : last ? `Poslednji: ${last.ok}/${last.n} (ocena ${exGrade(Math.round((100 * last.ok) / last.n))})` : '20–60 pitanja na vreme, ocena 5–10'}</small></span><em>›</em></button>`; };
setInterval(() => {
  const el = document.getElementById('exTime'); if (!el) return;
  const E = EXS(), s = exLeft(E); el.textContent = '⏱ ' + exMMSS(s); el.classList.toggle('low', s < 60);
  if (s <= 0 && !E.done) { exFinish(); haptic([40, 60, 40]); render(); window.scrollTo(0, 0); }
}, 1000);
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-x]'); if (!b || b.closest('#sheet')) return;
  const x = b.dataset.x; if (!x.startsWith('ex')) return;
  const E = EXS();
  if (x === 'exopen') E.setup = true;
  else if (x === 'exclose') { E.setup = false; if (E.done) E.on = false; }
  else if (x === 'exn') E.n = +b.dataset.v;
  else if (x === 'exarea') E.area = b.dataset.v;
  else if (x === 'exstart' || x === 'exagain') { if (x === 'exagain') { E.on = false; E.setup = true; save(false); render(); return window.scrollTo(0, 0); } exStart(); }
  else if (x === 'exans') { const q = E.qs[E.i]; q.ans = +b.dataset.i; haptic(8); save(false); $$('.qz-o').forEach((o, i) => o.classList.toggle('sel', i === q.ans)); const g = $$('.ex-grid button')[E.i]; if (g) g.classList.add('done'); return; }
  else if (x === 'exgo') { const v = +b.dataset.v; if (v < 0 || v >= E.qs.length) return; E.i = v; }
  else if (x === 'exend') { const un = E.qs.filter((q) => q.ans == null).length; if (!confirm(un ? `Bez odgovora je još ${un} pitanja. Predati ispit?` : 'Predati ispit?')) return; exFinish(); }
  else return;
  save(false); render(); window.scrollTo(0, 0);
});
