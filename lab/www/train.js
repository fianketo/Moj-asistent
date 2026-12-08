/* Dnevni trening – ponavljanje u razmacima (Leitner) nad svim pitanjima iz šema + slučaj dana. */
'use strict';
const TR_INT = [1, 2, 4, 7, 15, 30, 60]; // dani do sledećeg ponavljanja po „kutiji”
const trToday = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
function TR() {
  const L = LX();
  if (!L.tr) L.tr = { sr: {}, goal: 15, day: null, streak: { n: 0, best: 0, last: -1 }, hist: {} };
  const T = L.tr, t = trToday();
  if (!T.day || T.day.d !== t) T.day = { d: t, done: 0, ok: 0, queue: [], i: 0, cur: null, re: {} };
  // pitanja iz starijih verzija koja više ne postoje – ukloni (inače bi ekran pao)
  const D = T.day, has = (k) => !!SQ_BY()[k];
  if (D.cur && !has(D.cur.key)) D.cur = null;
  if (D.queue.some((k) => !has(k))) { const rest = D.queue.slice(D.i).filter(has); D.queue = D.queue.slice(0, D.i).concat(rest); }
  return T;
}
// sastavi red pitanja: prvo dospela ponavljanja (najstarija prvo), pa nova – ravnomerno po oblastima
function trBuild(n) {
  const T = TR(), t = T.day.d, bank = sqBank(), have = new Set(T.day.queue.slice(T.day.i));
  const due = bank.filter((q) => T.sr[q.key] && T.sr[q.key].d <= t && !have.has(q.key)).sort((a, b) => T.sr[a.key].d - T.sr[b.key].d || T.sr[a.key].b - T.sr[b.key].b);
  const add = due.slice(0, n).map((q) => q.key);
  if (add.length < n) {
    const byArea = {};
    for (const q of shuffle(bank.filter((x) => !T.sr[x.key] && !have.has(x.key)))) (byArea[q.sc.area] = byArea[q.sc.area] || []).push(q.key);
    const areas = shuffle(Object.keys(byArea)); let k = 0, guard = 0;
    while (add.length < n && areas.length && guard++ < 5000) { const a = areas[k % areas.length], l = byArea[a]; if (l.length) add.push(l.shift()); else areas.splice(k % areas.length, 1); k++; }
  }
  // izmešaj ponavljanja i nova da ne idu u bloku
  T.day.queue.push(...shuffle(add));
}
function trNext() {
  const T = TR(), D = T.day;
  for (let g = 0; g < 50; g++) {
    if (D.i >= D.queue.length) { D.cur = null; return; }
    const q = SQ_BY()[D.queue[D.i]]; D.i++;
    if (!q) continue; const mk = sqMake(q); if (mk.opts.length < 3) continue;
    D.cur = { key: q.key, right: mk.right, opts: mk.opts, ans: null }; return;
  }
  D.cur = null;
}
function trAnswer(i) {
  const L = LX(), T = TR(), D = T.day, c = D.cur; if (!c || c.ans != null) return;
  c.ans = i; const ok = c.opts[i] === c.right, t = D.d, q = SQ_BY()[c.key];
  const r = T.sr[c.key] || (T.sr[c.key] = { b: 0, d: t, ok: 0, n: 0, a: q ? q.sc.area : '' });
  r.n++; if (q) r.a = q.sc.area;
  if (ok) { r.ok++; r.b = Math.min(r.b + 1, TR_INT.length); r.d = t + TR_INT[r.b - 1]; }
  else { r.b = 0; r.d = t; if (!D.re[c.key]) { D.re[c.key] = 1; D.queue.push(c.key); } } // pogrešno → vraća se još danas
  D.done++; if (ok) D.ok++;
  T.hist[t] = D.done;
  if (D.done === T.goal) { const s = T.streak; if (s.last !== t) { s.n = s.last === t - 1 ? s.n + 1 : 1; s.last = t; s.best = Math.max(s.best, s.n); } }
  // isto se računa i u statistici kviza iz šema
  const Q = L.sq; Q.n++; Q.seen[c.key] = 1; if (ok) { Q.ok++; Q.st++; Q.best = Math.max(Q.best, Q.st); } else { Q.st = 0; Q.w[c.key] = (Q.w[c.key] || 0) + 1; }
  save(false); return ok;
}
function trAreas() {
  const T = TR(), A = {};
  for (const [key, r] of Object.entries(T.sr)) { if (!r.a || !SQ_BY()[key]) continue; const x = A[r.a] || (A[r.a] = { ok: 0, n: 0, m: 0, k: 0 }); x.ok += r.ok; x.n += r.n; x.k++; if (r.b >= 3) x.m++; }
  return Object.entries(A).map(([a, x]) => ({ a, ...x, p: x.n ? x.ok / x.n : 0 }));
}
function trTab() {
  if (typeof EXS === 'function') { const E = EXS(); if (E.setup || (E.on && !E.done) || (E.on && E.done)) return exTab(); }
  if (typeof lkTab === 'function') { const lv = lkTab(); if (lv) return lv; }
  const L = LX(), T = TR(), D = T.day, t = D.d, bank = sqBank();
  if (!D.queue.length || (!D.cur && D.i >= D.queue.length && D.done < T.goal)) trBuild(T.goal - D.done);
  if (!D.cur && D.i < D.queue.length) trNext();
  const dueLeft = bank.filter((q) => T.sr[q.key] && T.sr[q.key].d <= t).length;
  const live = Object.entries(T.sr).filter(([key]) => SQ_BY()[key]).map(([, r]) => r), master = live.filter((r) => r.b >= 3).length, seen = live.length;
  const pg = Math.min(100, Math.round((100 * D.done) / T.goal));
  const streakOn = T.streak.last === t || T.streak.last === t - 1 ? T.streak.n : 0;
  let h = `<div class="tr-top"><div class="tr-fire ${T.streak.last === t ? 'on' : ''}"><b>🔥 ${streakOn}</b><small>${streakOn === 1 ? 'dan' : 'dana'} zaredom</small></div>
    <div class="tr-goal"><div class="tr-bar"><i style="width:${pg}%"></i></div><small><b>${D.done}/${T.goal}</b> danas${D.done ? ` · ${Math.round((100 * D.ok) / D.done)} % tačno` : ''}${D.done >= T.goal ? ' · ✅ cilj ispunjen' : ''}</small></div></div>`;
  if (typeof lkCardHtml === 'function') h += lkCardHtml();
  const c = D.cur;
  if (c) {
    const q = SQ_BY()[c.key], done = c.ans != null, r = T.sr[c.key], tag = !r || (r.n === 1 && done) ? '🆕 novo' : `🔁 ponavljanje · nivo ${r.b}/${TR_INT.length}`;
    h += `<div class="qz-card"><div class="tr-tag">${tag} · ${esc(q.sc.area)}</div>${sqQuestionHtml(q)}<div class="qz-opts">${c.opts.map((o, i) => { const cls = !done ? '' : o === c.right ? 'right' : i === c.ans ? 'wrong' : 'dim'; return `<button class="qz-o ${cls}" data-x="trans" data-i="${i}" ${done ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div></div>`;
    if (done) {
      const ok = c.opts[c.ans] === c.right, rr = T.sr[c.key];
      h += `<div class="qz-res ${ok ? 'ok' : 'bad'}"><b>${ok ? '✅ Tačno!' : '❌ Netačno'}</b> ${ok ? `Sledeće ponavljanje za ${TR_INT[rr.b - 1]} ${TR_INT[rr.b - 1] === 1 ? 'dan' : 'dana'}.` : `Tačno je: <b>${esc(c.right)}</b> – pitanje se vraća još danas.`}</div>`;
      h += sqExplain(q) + schLinks([q.sc]) + `<button class="btn primary qz-next" data-x="trnext">${D.i < D.queue.length ? 'Sledeće ›' : 'Završi ›'}</button>`;
    }
  } else {
    h += `<div class="qz-card tr-done"><div class="kc-score ok">${D.done >= T.goal ? '🏆 Današnji cilj je ispunjen!' : '✅ Nema više pitanja u redu'}</div>
      <p class="meta">${dueLeft ? `Još ${dueLeft} ponavljanja čeka.` : 'Sva ponavljanja za danas su urađena.'} Pitanja koja znaš vraćaju se tek kad počneš da ih zaboravljaš.</p>
      <button class="btn primary" data-x="trmore">➕ Još 10 pitanja</button></div>`;
  }
  if (typeof exOpenHtml === 'function') h += exOpenHtml();
  // slučaj dana
  const C = L.cs, un = CASES.filter((x) => !C.res[x.id]), cd = un.length ? un[t % un.length] : CASES[t % CASES.length];
  h += `<button class="bk-row tr-case" data-x="trcase" data-id="${cd.id}"><span><b>🩺 Slučaj dana: ${esc(cd.pt)}</b><small>${esc(cd.area)} · ${esc(cd.st.slice(0, 80))}…</small></span>${C.res[cd.id] ? `<i class="kc-mark ok">${C.res[cd.id].ok}/${C.res[cd.id].n}</i>` : ''}<em>›</em></button>`;
  // napredak
  const ar = trAreas().filter((x) => x.n >= 4).sort((a, b) => a.p - b.p);
  h += `<div class="lab-sec">Napredak</div><div class="qz-stats"><div><b>${seen}/${bank.length}</b><small>viđeno</small></div><div><b>${master}</b><small>savladano</small></div><div><b>${dueLeft}</b><small>čeka danas</small></div><div><b>${T.streak.best}</b><small>najduži niz</small></div></div>`;
  const days = []; for (let d = t - 13; d <= t; d++) days.push(T.hist[d] || 0);
  const mx = Math.max(T.goal, ...days);
  h += `<div class="tr-cal" role="img" aria-label="Broj odgovora po danu, poslednjih 14 dana">${days.map((v, i) => `<i class="${v >= T.goal ? 'ok' : v ? 'part' : ''}" style="height:${Math.max(4, Math.round((54 * v) / mx))}px" title="${v}"></i>`).join('')}</div><small class="meta">Poslednjih 14 dana · zeleno = cilj ispunjen</small>`;
  if (ar.length) {
    h += `<div class="lab-sec">Oblasti – od najslabije</div>` + ar.slice(0, 6).map((x) => { const p = Math.round(100 * x.p); return `<button class="tr-ar" data-x="trarea" data-v="${esc(x.a)}"><span><b>${esc(x.a)}</b><small>${x.ok}/${x.n} tačno · savladano ${x.m}/${x.k}</small></span><span class="tr-pb"><i class="${p < 60 ? 'h' : p < 80 ? 'w' : 'n'}" style="width:${p}%"></i></span><em>${p} %</em></button>`; }).join('') + '<small class="meta">Dodirni oblast za dodatnu vežbu samo iz nje.</small>';
  } else h += '<p class="meta">Posle nekoliko dana treninga ovde ćeš videti najslabije oblasti.</p>';
  h += `<div class="lab-sec">Dnevni cilj</div><div class="chips">${[10, 15, 25, 40].map((g) => `<button class="chip ${T.goal === g ? 'on' : ''}" data-x="trgoal" data-v="${g}">${g} pitanja</button>`).join('')}</div>`;
  return h;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-x]'); if (!b || b.closest('#sheet')) return;
  const x = b.dataset.x; if (!x.startsWith('tr')) return;
  const L = LX(), T = TR();
  if (x === 'trans') { const ok = trAnswer(+b.dataset.i); haptic(ok ? 10 : [30, 40, 30]); render(); const r = $('.qz-res'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (x === 'trnext') { trNext(); save(false); render(); return window.scrollTo(0, 0); }
  if (x === 'trmore') { trBuild(10); trNext(); save(false); render(); return window.scrollTo(0, 0); }
  if (x === 'trgoal') { T.goal = +b.dataset.v; const need = T.goal - (T.day.queue.length - 0); if (need > 0) trBuild(need); save(false); return render(); }
  if (x === 'trcase') { L.um = 'case'; caseStart(b.dataset.id); render(); return window.scrollTo(0, 0); }
  if (x === 'trarea') { L.um = 'sq'; L.sqa = b.dataset.v; L.sqc = null; save(false); render(); return window.scrollTo(0, 0); }
});
