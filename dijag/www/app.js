/* Dijagnostičar – lekcije korak po korak, testovi, slučajevi i ponavljanje grešaka. Podaci ostaju na uređaju. */
'use strict';
const BUILD = '__BUILD__';
const Cap = window.Capacitor;
const IS_NATIVE = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
let AppP = null;
try { AppP = IS_NATIVE && Cap.registerPlugin ? Cap.registerPlugin('App') : null; } catch (e) { AppP = null; }

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const haptic = (p = 8) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* */ } };
const KEY = 'dijagnosticar-v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.les = S.les || {}; S.err = S.err || {}; S.fav = S.fav || {}; S.st = S.st || { n: 0, last: '' }; S.ans = S.ans || { ok: 0, n: 0 };
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* */ } }
function toast(m, ms = 2400) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), ms); }

const LBY = Object.fromEntries(LES.map((l) => [l.id, l]));
const MBY = Object.fromEntries(MODS.map((m) => [m.id, m]));
const LS = (id) => (S.les[id] = S.les[id] || { pg: 0, done: false, best: null, ans: {} });

/* ---------- indeks svih pitanja (za vežbe i ponavljanje grešaka) ---------- */
const QIX = {};
for (const l of LES) {
  l.steps.forEach((s, i) => {
    if (s.k === 'q') QIX[`${l.id}:${i}`] = { q: s.q, o: s.o, e: s.e, lid: l.id };
    if (s.k === 'case') s.qs.forEach((q, j) => (QIX[`${l.id}:${i}:${j}`] = { q: q.q, o: q.o, e: q.e, lid: l.id, ctx: s, cj: j }));
  });
  (l.test || []).forEach((q, j) => (QIX[`${l.id}:t${j}`] = { q: q.q, o: q.o, e: q.e, lid: l.id }));
}
/* ---------- pretraga (bez obzira na kvačice) ---------- */
const norm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj');
const plain = (x) => String(x || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const LTXT = {};
for (const l of LES) {
  const parts = l.steps.map((s) => plain([s.h, s.q, s.b, s.key, s.tip, s.z, s.s, s.items && s.items.map((x) => x[0] + ' ' + x[2]), s.pts, s.qs && s.qs.map((x) => x.q + ' ' + x.e), s.lab && s.lab.map((x) => x[0])].flat(3).filter(Boolean).join(' ')));
  LTXT[l.id] = { head: norm(l.t + ' ' + l.d), parts, np: parts.map(norm) };
}
function lesSearch(q) {
  const n = norm(q).trim(); if (!n) return null;
  const words = n.split(/\s+/);
  return LES.map((l) => {
    const T = LTXT[l.id], all = T.head + ' ' + T.np.join(' ');
    if (!words.every((w) => all.includes(w))) return null;
    const si = T.np.findIndex((p) => words.every((w) => p.includes(w))), k = si >= 0 ? si : T.np.findIndex((p) => p.includes(words[0]));
    let snip = '';
    if (k >= 0) { const p = T.parts[k], pos = Math.max(0, T.np[k].indexOf(words[0]) - 50); snip = (pos ? '…' : '') + p.slice(pos, pos + 150) + '…'; }
    return { l, k, snip, sc: (T.head.includes(words[0]) ? 2 : 0) + (si >= 0 ? 1 : 0) };
  }).filter(Boolean).sort((a, b) => b.sc - a.sc);
}
const DIA = { c: '[cčć]', s: '[sš]', z: '[zž]', d: '(?:dj|đ|d)' };
const hl = (txt, q) => { const ws = norm(q).split(/\s+/).filter((x) => x.length > 1); if (!ws.length) return esc(txt); const re = new RegExp('(' + ws.map((w) => w.replace(/dj/g, 'đ').split('').map((ch) => (ch === 'đ' ? DIA.d : DIA[ch] || ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('')).join('|') + ')', 'gi'); return txt.split(re).map((part, k) => (k % 2 ? `<mark>${esc(part)}</mark>` : esc(part))).join(''); };

const CASES = []; for (const l of LES) l.steps.forEach((s, i) => s.k === 'case' && CASES.push({ lid: l.id, i, s }));

/* ---------- mešanje odgovora (stabilno po pitanju dok je ekran otvoren) ---------- */
const PERM = {};
function perm(qid, n) {
  if (!PERM[qid]) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } PERM[qid] = a; }
  return PERM[qid];
}
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- rezultat odgovora: niz dana, greške ---------- */
function today() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function markDay() {
  const t = today(); if (S.st.last === t) return;
  const y = new Date(Date.now() - 864e5); const yt = `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`;
  S.st.n = S.st.last === yt ? S.st.n + 1 : 1; S.st.last = t;
}
function record(qid, ok) {
  S.ans.n++; if (ok) S.ans.ok++;
  const e = S.err[qid];
  if (!ok) S.err[qid] = { n: (e ? e.n : 0) + 1, ok: 0 };
  else if (e) { e.ok++; if (e.ok >= 2) delete S.err[qid]; }
  markDay(); save();
}

/* ---------- prikaz pitanja ---------- */
function qHtml(qid, q, chosen) {
  const p = perm(qid, q.o.length), done = chosen != null;
  return `<div class="qq">${q.q}</div><div class="opts">${p.map((oi) => {
    const cls = !done ? '' : oi === 0 ? 'ok' : oi === chosen ? 'bad' : 'dim';
    return `<button class="opt ${cls}" data-a="ans" data-q="${qid}" data-o="${oi}" ${done ? 'disabled' : ''}>${q.o[oi]}</button>`;
  }).join('')}</div>${done ? `<div class="fb ${chosen === 0 ? 'ok' : 'bad'}"><b>${chosen === 0 ? '✅ Tačno' : '❌ Netačno'}</b><p>${q.e}</p></div>` : ''}`;
}
function labTable(lab) {
  return `<table class="lab"><thead><tr><th>Analiza</th><th>Rezultat</th><th>Ref.</th></tr></thead><tbody>${lab.map(([n, v, u, r, f]) => `<tr class="${f || ''}"><td>${n}</td><td><b>${v}</b> ${u || ''}${f === 'h' ? ' ↑' : f === 'l' ? ' ↓' : ''}</td><td>${r || ''}</td></tr>`).join('')}</tbody></table>`;
}
const paras = (b) => (Array.isArray(b) ? b.map((x) => (Array.isArray(x) ? `<ul>${x.map((y) => `<li>${y}</li>`).join('')}</ul>` : `<p>${x}</p>`)).join('') : b ? `<p>${b}</p>` : '');

/* ---------- koraci lekcije ---------- */
function stepHtml(l, i) {
  const s = l.steps[i], st = LS(l.id), A = st.ans, id = `${l.id}:${i}`;
  switch (s.k) {
    case 't': return `<div class="card"><button class="fav ${S.fav[id] ? 'on' : ''}" data-a="fav" data-k="${id}" aria-label="Sačuvaj">${S.fav[id] ? '★' : '☆'}</button><div class="kind">📖 Objašnjenje</div><h2>${s.h}</h2>${paras(s.b)}${s.v ? `<div class="vis">${s.v}</div>` : ''}${s.key ? `<div class="key">🔑 ${s.key}</div>` : ''}${s.tip ? `<div class="tip">💡 ${s.tip}</div>` : ''}</div>`;
    case 'q': return `<div class="card"><div class="kind">🤔 Šta misliš?</div>${s.h ? `<h2>${s.h}</h2>` : ''}${qHtml(id, s, A[id])}</div>`;
    case 'tf': return `<div class="card"><div class="kind">✔️ Tačno ili netačno</div>${s.h ? `<h2>${s.h}</h2>` : ''}${s.items.map((it, j) => {
      const k = `${id}:${j}`, a = A[k], done = a != null, ok = done && a === it[1];
      return `<div class="tf"><p>${it[0]}</p><div class="tfb"><button class="opt ${done ? (it[1] ? 'ok' : a === true ? 'bad' : 'dim') : ''}" data-a="tf" data-k="${k}" data-v="1" ${done ? 'disabled' : ''}>Tačno</button><button class="opt ${done ? (!it[1] ? 'ok' : a === false ? 'bad' : 'dim') : ''}" data-a="tf" data-k="${k}" data-v="0" ${done ? 'disabled' : ''}>Netačno</button></div>${done ? `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? '✅' : '❌'} ${it[1] ? 'Tačno' : 'Netačno'}</b><p>${it[2]}</p></div>` : ''}</div>`;
    }).join('')}</div>`;
    case 'log': {
      const n = A[id] || 0;
      return `<div class="card"><div class="kind">🧭 Logika razmišljanja</div><h2>${s.h}</h2><div class="prob">${s.q}</div><ol class="logs">${s.s.slice(0, n).map((x) => `<li>${x}</li>`).join('')}</ol>
        ${n < s.s.length ? `<button class="btn soft wide" data-a="logn" data-k="${id}">${n ? 'Sledeći korak razmišljanja ›' : 'Kako razmišljam? Prvi korak ›'}</button><p class="hint">Pre svakog koraka pokušaj sam da odgovoriš.</p>` : s.z ? `<div class="key">🎯 ${s.z}</div>` : ''}</div>`;
    }
    case 'case': {
      let h = `<div class="card"><div class="kind">🩺 Slučaj</div><h2>${s.h}</h2>${paras(s.b)}${s.lab ? labTable(s.lab) : ''}</div>`;
      for (let j = 0; j < s.qs.length; j++) {
        const k = `${id}:${j}`;
        h += `<div class="card sub"><div class="kind">Pitanje ${j + 1} od ${s.qs.length}</div>${qHtml(k, s.qs[j], A[k])}</div>`;
        if (A[k] == null) break;
      }
      return h;
    }
    case 'veza': return `<div class="card veza"><div class="kind">🔗 Poveži</div><h2>${s.h}</h2>${paras(s.b)}${(s.to || []).filter((x) => LBY[x]).map((x) => `<button class="chip" data-a="open" data-id="${x}">${LBY[x].ic || '📘'} ${LBY[x].t} ›</button>`).join('')}</div>`;
    case 'sum': return `<div class="card sumc"><div class="kind">📌 Rezime lekcije</div><ul>${s.pts.map((x) => `<li>${x}</li>`).join('')}</ul></div>`;
  }
  return '';
}
function stepReady(l, i) {
  const s = l.steps[i], A = LS(l.id).ans, id = `${l.id}:${i}`;
  if (s.k === 'q') return A[id] != null;
  if (s.k === 'tf') return s.items.every((_, j) => A[`${id}:${j}`] != null);
  if (s.k === 'log') return (A[id] || 0) >= s.s.length;
  if (s.k === 'case') return s.qs.every((_, j) => A[`${id}:${j}`] != null);
  return true;
}

/* ---------- ekrani ---------- */
let V = { tab: 'home' }; // tab | lesson {lid} | test {lid,list,i,ch,score} | drill {...}
function lesPct(l) { const st = S.les[l.id]; return st ? (st.done ? 100 : Math.round(100 * st.pg / l.steps.length)) : 0; }
function lesCard(l, n) {
  const st = S.les[l.id], pct = lesPct(l);
  return `<button class="lc ${st && st.done ? 'done' : ''}" data-a="open" data-id="${l.id}"><span class="lnum">${st && st.done ? '✓' : n}</span>
    <span class="lt"><b>${l.t}</b><small>${l.d}</small><small class="meta">⏱ ~${l.min} min · ${l.steps.length} koraka${st && st.best != null ? ` · test ${st.best}%` : ''}</small>
    ${pct && pct < 100 ? `<span class="bar"><i style="width:${pct}%"></i></span>` : ''}</span></button>`;
}
function nextLesson() { return LES.find((l) => !(S.les[l.id] && S.les[l.id].done)); }
function homeView() {
  const last = S.last && LBY[S.last] && !(S.les[S.last] || {}).done ? LBY[S.last] : null, nx = nextLesson(), ne = Object.keys(S.err).filter((k) => QIX[k]).length;
  const done = LES.filter((l) => (S.les[l.id] || {}).done).length;
  return `<div class="hero"><div><b>${S.st.n ? `🔥 ${S.st.n} ${S.st.n === 1 ? 'dan' : 'dana'} zaredom` : 'Dobro došao!'}</b><small>${done}/${LES.length} lekcija završeno · ${S.ans.n ? Math.round(100 * S.ans.ok / S.ans.n) : 0}% tačnih odgovora</small></div></div>
    ${last ? `<div class="sec">Nastavi gde si stao</div>${lesCard(last, LES.indexOf(last) + 1)}` : ''}
    ${nx && nx !== last ? `<div class="sec">Sledeća lekcija</div>${lesCard(nx, LES.indexOf(nx) + 1)}` : ''}
    ${!nx ? '<div class="card"><b>🎉 Sve lekcije su završene.</b><p>Utvrđuj znanje kroz vežbe i slučajeve.</p></div>' : ''}
    <div class="sec">Vežbaj</div>
    <div class="grid2">
      <button class="tile" data-a="drill" data-m="mix"><span>🎯</span><b>Brzi test</b><small>10 pitanja</small></button>
      <button class="tile ${ne ? 'warn' : ''}" data-a="drill" data-m="err" ${ne ? '' : 'disabled'}><span>🔁</span><b>Ponovi greške</b><small>${ne ? ne + ' pitanja' : 'nema grešaka'}</small></button>
      <button class="tile" data-a="drill" data-m="graf"><span>📊</span><b>Grafici</b><small>skatergrami, histogrami, razmaz, elektroforeza, krive</small></button>
      <button class="tile" data-a="tab" data-v="vez"><span>🩺</span><b>Slučajevi</b><small>${CASES.length} slučajeva</small></button>
      <button class="tile" data-a="tab" data-v="alt"><span>🧮</span><b>Kalkulatori</b><small>${CALCS.length} formula iz lekcija</small></button>
      <button class="tile" data-a="sheet"><span>📌</span><b>Podsetnik</b><small>ključni zaključci svih lekcija</small></button>
      <button class="tile" data-a="tab" data-v="les"><span>📚</span><b>Sve lekcije</b><small>${LES.length} lekcija · pretraga</small></button>
    </div>
    <div class="tip" style="margin-top:14px">💡 Svaka lekcija ide korak po korak: objašnjenje → pitanje „šta misliš?” → obrazloženje. Pre nego što odgovoriš, pokušaj da zaključiš sam – tako se znanje najbolje pamti.</div>`;
}
function lesList() {
  const q = V.q || '', f = V.f || '';
  const res = lesSearch(q);
  if (res) { const rr = res.filter((r) => !f || r.l.m === f), n = rr.length; return n ? `<p class="meta">${n} ${n % 10 >= 2 && n % 10 <= 4 && (n < 12 || n > 14) ? 'lekcije sadrže' : n % 10 === 1 && n !== 11 ? 'lekcija sadrži' : 'lekcija sadrži'} „${esc(q)}”</p>` + rr.map((r) => `<button class="lc" data-a="open" data-id="${r.l.id}" data-pg="${r.k}"><span class="lnum">${r.l.ic || '📘'}</span><span class="lt"><b>${esc(r.l.t)}</b>${r.snip ? `<small class="snip">${hl(r.snip, q)}</small>` : `<small>${r.l.d}</small>`}<small class="meta">${MBY[r.l.m].t}${r.k >= 0 ? ` · korak ${r.k + 1}` : ''}</small></span></button>`).join('') : `<p class="meta">Nema lekcije koja sadrži „${esc(q)}”.</p>`; }
  return MODS.filter((m) => !f || m.id === f).map((m) => {
    const ls = LES.filter((l) => l.m === m.id);
    return `<div class="mod"><div class="mh"><span>${m.ic}</span><div><b>${m.t}</b><small>${m.d}</small></div></div>
      ${m.soon || !ls.length ? '<p class="meta soon">Uskoro – dodaje se u sledećim verzijama.</p>' : ls.map((l) => lesCard(l, LES.indexOf(l) + 1)).join('')}</div>`;
  }).join('');
}
const chips = (act) => `<div class="chips"><button class="fchip ${!V.f ? 'on' : ''}" data-a="filt" data-f="">Sve</button>${MODS.map((m) => { const ls = LES.filter((l) => l.m === m.id), d = ls.filter((l) => (S.les[l.id] || {}).done).length; return `<button class="fchip ${V.f === m.id ? 'on' : ''}" data-a="filt" data-f="${m.id}">${m.ic} ${m.t} <i>${d}/${ls.length}</i></button>`; }).join('')}</div>`;
function lesView() {
  return `<div class="srch"><input id="q" type="search" placeholder="🔍 Pretraži lekcije (npr. feritin, anjonski procep)" value="${esc(V.q || '')}" autocomplete="off"></div>${chips()}<div id="lesList">${lesList()}</div>`;
}
/* Alati: kalkulatori, podsetnik, sačuvano */
function altView() {
  const nf = Object.keys(S.fav).filter((k) => LBY[k.split(':')[0]]).length;
  return `<div class="grid2"><button class="tile" data-a="sheet"><span>📌</span><b>Podsetnik</b><small>svi ključni zaključci i rezimei na jednom mestu</small></button>
    <button class="tile" data-a="sheet" data-fav="1" ${nf ? '' : 'disabled'}><span>⭐</span><b>Sačuvano</b><small>${nf ? nf + ' sačuvanih objašnjenja' : 'zvezdicom ☆ sačuvaj objašnjenje u lekciji'}</small></button></div>
    <div class="sec">Kalkulatori</div>
    ${CALCS.map((c) => `<button class="row" data-a="calc" data-id="${c.id}"><span>${c.ic}</span><span class="lt"><b>${c.t}</b><small>${esc(c.fx.split(';')[0])}</small></span><span>›</span></button>`).join('')}`;
}
function sheetView() {
  const fav = V.fav, q = V.q2 || '', nq = norm(q).trim();
  let body = '';
  if (fav) {
    const ks = Object.keys(S.fav).filter((k) => LBY[k.split(':')[0]]);
    body = ks.length ? ks.map((k) => { const [lid, i] = k.split(':'); const l = LBY[lid]; return `<p class="meta favsrc">${l.ic} ${esc(l.t)} · korak ${+i + 1}</p>${stepHtml(l, +i)}`; }).join('') : '<p class="meta">Još ništa nije sačuvano. U lekciji dodirni ☆ na objašnjenju.</p>';
  } else {
    body = LES.filter((l) => !V.f || l.m === V.f).map((l) => {
      let pts = [];
      l.steps.forEach((s) => { if (s.k === 't' && s.key) pts.push(['🔑', s.key]); if (s.k === 'log' && s.z) pts.push(['🎯', s.z]); });
      const sum = (l.steps.find((s) => s.k === 'sum') || {}).pts || [];
      if (nq) { const w = nq.split(/\s+/), ok = (x) => w.every((y) => norm(plain(x)).includes(y)); pts = pts.filter((p) => ok(p[1])); const sm = sum.filter(ok); if (!pts.length && !sm.length && !w.every((y) => norm(l.t).includes(y))) return ''; return `<details class="card sh" open><summary>${l.ic} ${l.t}</summary>${pts.map((p) => `<div class="key">${p[0]} ${p[1]}</div>`).join('')}${sm.length ? `<ul>${sm.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}<button class="chip" data-a="open" data-id="${l.id}">Otvori lekciju ›</button></details>`; }
      return `<details class="card sh"><summary>${l.ic} ${l.t}</summary>${pts.map((p) => `<div class="key">${p[0]} ${p[1]}</div>`).join('')}${sum.length ? `<ul>${sum.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}<button class="chip" data-a="open" data-id="${l.id}">Otvori lekciju ›</button></details>`;
    }).join('') || `<p class="meta">Ništa ne odgovara pretrazi „${esc(q)}”.</p>`;
  }
  return `<div class="lhd"><button class="x" data-a="cclose">✕</button><span class="cnt">${fav ? '⭐ Sačuvano' : '📌 Podsetnik'}</span></div>
    ${fav ? '' : `<p class="meta">Ključni zaključci (🔑, 🎯) i rezime svake lekcije. Dodirni naslov da otvoriš.</p><div class="srch"><input id="q2" type="search" placeholder="🔍 Pretraži podsetnik" value="${esc(q)}" autocomplete="off"></div>${chips()}`}<div id="shList">${body}</div>`;
}
function vezView() {
  const ne = Object.keys(S.err).filter((k) => QIX[k]).length;
  return `<div class="grid2">
      <button class="tile" data-a="drill" data-m="mix"><span>🎯</span><b>Brzi test</b><small>10 nasumičnih pitanja</small></button>
      <button class="tile ${ne ? 'warn' : ''}" data-a="drill" data-m="err" ${ne ? '' : 'disabled'}><span>🔁</span><b>Ponovi greške</b><small>${ne ? ne + ' pitanja' : 'nema grešaka'}</small></button>
      <button class="tile" data-a="drill" data-m="graf"><span>📊</span><b>Grafici</b><small>skatergrami, histogrami, razmaz, elektroforeza, krive</small></button>
    </div>
    <div class="sec">Test po lekciji</div>
    ${LES.map((l) => `<button class="row" data-a="test" data-id="${l.id}"><span>${l.ic || '📘'}</span><span class="lt"><b>${l.t}</b><small>${(l.test || []).length} pitanja${(S.les[l.id] || {}).best != null ? ` · najbolje ${S.les[l.id].best}%` : ''}</small></span><span>›</span></button>`).join('')}
    <div class="sec">Klinički slučajevi</div>
    ${CASES.map((c, n) => `<button class="row" data-a="case" data-n="${n}"><span>🩺</span><span class="lt"><b>${c.s.h}</b><small>${LBY[c.lid].t}</small></span><span>›</span></button>`).join('')}`;
}
function napView() {
  const rows = MODS.filter((m) => !m.soon).map((m) => {
    const ls = LES.filter((l) => l.m === m.id), d = ls.filter((l) => (S.les[l.id] || {}).done).length, tb = ls.map((l) => (S.les[l.id] || {}).best).filter((x) => x != null);
    return `<div class="card"><b>${m.ic} ${m.t}</b><span class="bar big"><i style="width:${ls.length ? Math.round(100 * d / ls.length) : 0}%"></i></span><small class="meta">${d}/${ls.length} lekcija · prosečan test ${tb.length ? Math.round(tb.reduce((a, b) => a + b, 0) / tb.length) + '%' : '–'}</small></div>`;
  }).join('');
  const ne = Object.keys(S.err).filter((k) => QIX[k]);
  const byL = {}; ne.forEach((k) => (byL[QIX[k].lid] = (byL[QIX[k].lid] || 0) + 1));
  return `<div class="grid2"><div class="stat"><b>${S.st.n}</b><small>dana zaredom</small></div><div class="stat"><b>${S.ans.n ? Math.round(100 * S.ans.ok / S.ans.n) : 0}%</b><small>tačnih od ${S.ans.n}</small></div></div>${rows}
    <div class="sec">Gde grešiš najviše</div>${Object.keys(byL).length ? Object.entries(byL).sort((a, b) => b[1] - a[1]).map(([lid, n]) => `<button class="row" data-a="open" data-id="${lid}"><span>❗</span><span class="lt"><b>${LBY[lid].t}</b><small>${n} ${n === 1 ? 'pitanje' : 'pitanja'} za ponavljanje</small></span><span>›</span></button>`).join('') : '<p class="meta">Još nema grešaka za ponavljanje.</p>'}
    <div class="sec">Veličina teksta</div><div class="card zrow">${[[0.9, 'Manji'], [1, 'Normalan'], [1.12, 'Veći'], [1.25, 'Najveći']].map(([z, t]) => `<button class="fchip ${(S.zoom || 1) === z ? 'on' : ''}" data-a="zoom" data-z="${z}" style="font-size:${Math.round(14 * z)}px">${t}</button>`).join('')}</div>
    <div class="sec">O aplikaciji</div><div class="card"><p><b>Dijagnostičar</b> – verzija 1.${BUILD.startsWith('__') ? 'dev' : BUILD}. Edukativne lekcije za laboratorijske i zdravstvene radnike. Ne zamenjuje kliničku procenu ni referentne vrednosti laboratorije. Sav napredak ostaje samo na ovom uređaju.</p>
    <button class="btn" data-a="reset">Obriši napredak</button></div>`;
}

/* lekcija */
function lessonView() {
  const l = LBY[V.lid], st = LS(l.id), i = Math.min(st.pg, l.steps.length);
  if (i >= l.steps.length) {
    return `<div class="lhd"><button class="x" data-a="close">✕</button><span class="bar"><i style="width:100%"></i></span></div>
      <div class="card fin"><div class="big">🎉</div><h2>Lekcija završena</h2><p>${l.t}</p>${(l.test || []).length ? `<button class="btn primary wide" data-a="test" data-id="${l.id}">📝 Uradi test (${l.test.length} pitanja)</button>` : ''}
      <button class="btn wide" data-a="restart">↺ Prođi lekciju ponovo</button><button class="btn wide" data-a="close">Nazad na lekcije</button></div>
      ${(l.rel || []).length ? `<div class="sec">Nastavi sa</div>${l.rel.filter((x) => LBY[x]).map((x) => lesCard(LBY[x], LES.indexOf(LBY[x]) + 1)).join('')}` : ''}`;
  }
  const intro = i === 0 ? `<div class="card intro"><div class="kind">${l.ic || '📘'} ${MBY[l.m].t}</div><h1>${l.t}</h1><p>${l.uvod || l.d}</p>${l.cilj ? `<div class="goal"><b>🎯 Posle ove lekcije umećeš da:</b><ul>${l.cilj.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}${(l.pre || []).filter((x) => LBY[x]).length ? `<p class="meta">Preporučeno pre: ${l.pre.filter((x) => LBY[x]).map((x) => `<a data-a="open" data-id="${x}">${LBY[x].t}</a>`).join(', ')}</p>` : ''}</div>` : '';
  const ready = stepReady(l, i);
  return `<div class="lhd"><button class="x" data-a="close">✕</button><span class="bar"><i style="width:${Math.round(100 * i / l.steps.length)}%"></i></span><span class="cnt">${i + 1}/${l.steps.length}</span></div>
    ${intro}${stepHtml(l, i)}
    <div class="lnav"><button class="btn" data-a="prev" ${i ? '' : 'disabled'}>‹</button><button class="btn primary" data-a="next" ${ready ? '' : 'disabled'}>${ready ? (i === l.steps.length - 1 ? 'Završi ✓' : 'Dalje ›') : 'Odgovori da nastaviš'}</button></div>`;
}

/* test, brzi test, greške, pojedinačni slučaj */
function startQuiz(list, title, lid) { V = { mode: 'quiz', list, i: 0, ch: {}, title, lid, score: 0, back: V.tab || 'home', tab: V.tab }; render(); }
function quizView() {
  const Q = V, n = Q.list.length;
  if (Q.i >= n) {
    const pct = Math.round(100 * Q.score / n);
    if (Q.lid) { const st = LS(Q.lid); st.best = Math.max(st.best || 0, pct); save(); }
    const wrong = Q.list.filter((k) => Q.ch[k] !== 0);
    return `<div class="lhd"><button class="x" data-a="qclose">✕</button><span class="bar"><i style="width:100%"></i></span></div>
      <div class="card fin"><div class="big">${pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚'}</div><h2>${Q.score} / ${n} tačno (${pct}%)</h2><p>${pct >= 80 ? 'Odlično – gradivo je usvojeno.' : pct >= 60 ? 'Dobro, ali vredi ponoviti pitanja gde si pogrešio.' : 'Vrati se na lekciju i ponovi korake sa obrazloženjima.'}</p>
      ${wrong.length ? `<button class="btn primary wide" data-a="redo">🔁 Ponovi samo pogrešna (${wrong.length})</button>` : ''}${Q.lid ? `<button class="btn wide" data-a="open" data-id="${Q.lid}">📘 Otvori lekciju</button>` : ''}<button class="btn wide" data-a="qclose">Gotovo</button></div>`;
  }
  const k = Q.list[Q.i], q = QIX[k], ch = Q.ch[k];
  const ctx = q.ctx ? `<div class="card"><div class="kind">🩺 ${q.ctx.h}</div>${paras(q.ctx.b)}${q.ctx.lab ? labTable(q.ctx.lab) : ''}</div>` : '';
  return `<div class="lhd"><button class="x" data-a="qclose">✕</button><span class="bar"><i style="width:${Math.round(100 * Q.i / n)}%"></i></span><span class="cnt">${Q.i + 1}/${n}</span></div>
    <p class="meta qt">${esc(Q.title)} · ${LBY[q.lid].t}</p>${ctx}<div class="card">${qHtml('Z' + k, q, ch)}</div>
    <div class="lnav"><button class="btn primary wide" data-a="qnext" ${ch == null ? 'disabled' : ''}>${ch == null ? 'Izaberi odgovor' : Q.i === n - 1 ? 'Rezultat ›' : 'Sledeće ›'}</button></div>`;
}

function render() {
  const view = $('#view'), inLesson = !!V.mode;
  document.documentElement.style.zoom = S.zoom || 1;
  document.body.classList.toggle('full', inLesson);
  if (V.mode === 'lesson') view.innerHTML = lessonView();
  else if (V.mode === 'quiz') view.innerHTML = quizView();
  else if (V.mode === 'calc') { view.innerHTML = calcView(V.cid); calcRun(CBY[V.cid]); }
  else if (V.mode === 'sheet') view.innerHTML = sheetView();
  else {
    const T = { home: ['Dijagnostičar', 'Učenje kroz mehanizme i slučajeve'], les: ['Lekcije', 'Izaberi oblast i lekciju'], vez: ['Vežbe', 'Testovi, greške i slučajevi'], alt: ['Alati', 'Kalkulatori, podsetnik i sačuvano'], nap: ['Napredak', 'Kako napreduješ'] }[V.tab];
    $('#hdTitle').textContent = T[0]; $('#hdSub').textContent = T[1];
    view.innerHTML = { home: homeView, les: lesView, vez: vezView, alt: altView, nap: napView }[V.tab]();
    document.querySelectorAll('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.tab === V.tab));
  }
}
function openLesson(id) { S.last = id; LS(id); save(); V = { mode: 'lesson', lid: id, tab: V.tab || 'les' }; render(); window.scrollTo(0, 0); }
function goTab(t) { V = { tab: t }; render(); window.scrollTo(0, 0); }

document.addEventListener('input', (e) => {
  if (e.target.id === 'q') { V.q = e.target.value; $('#lesList').innerHTML = lesList(); }
  else if (e.target.id === 'q2') { V.q2 = e.target.value; const keep = V.q2; $('#shList').innerHTML = (sheetView().split('<div id="shList">')[1] || '').replace(/<\/div>$/, ''); V.q2 = keep; }
  else if (e.target.dataset && e.target.dataset.ck && V.mode === 'calc') calcRun(CBY[V.cid]);
});
document.addEventListener('change', (e) => { if (e.target.dataset && e.target.dataset.ck && V.mode === 'calc') calcRun(CBY[V.cid]); });
document.addEventListener('click', (e) => {
  const nb = e.target.closest('#nav button'); if (nb) { haptic(); return goTab(nb.dataset.tab); }
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  const a = b.dataset.a;
  if (a === 'tab') return goTab(b.dataset.v);
  if (a === 'open') { const pg = +b.dataset.pg; if (b.dataset.pg != null && pg >= 0 && (S.les[b.dataset.id] || {}).done) LS(b.dataset.id).pg = pg; return openLesson(b.dataset.id); }
  if (a === 'filt') { V.f = b.dataset.f; haptic(); if (V.mode === 'sheet') { $('#view').innerHTML = sheetView(); return; } return render(); }
  if (a === 'calc') { V = { mode: 'calc', cid: b.dataset.id, tab: V.tab || 'alt' }; render(); return window.scrollTo(0, 0); }
  if (a === 'sheet') { V = { mode: 'sheet', fav: !!b.dataset.fav, tab: V.tab || 'alt', f: '' }; render(); return window.scrollTo(0, 0); }
  if (a === 'cclose') { const t = V.tab || 'alt'; V = { tab: t }; render(); return window.scrollTo(0, 0); }
  if (a === 'fav') { const k = b.dataset.k; if (S.fav[k]) delete S.fav[k]; else S.fav[k] = 1; save(); haptic(); toast(S.fav[k] ? '⭐ Sačuvano – nađi u Alati › Sačuvano' : 'Uklonjeno iz sačuvanog'); b.classList.toggle('on', !!S.fav[k]); b.textContent = S.fav[k] ? '★' : '☆'; return; }
  if (a === 'zoom') { S.zoom = +b.dataset.z; save(); return render(); }
  if (a === 'close') { const t = V.tab || 'les'; V = { tab: t }; render(); return window.scrollTo(0, 0); }
  if (V.mode === 'lesson') {
    const l = LBY[V.lid], st = LS(l.id);
    if (a === 'ans') { const o = +b.dataset.o, q = b.dataset.q; if (st.ans[q] != null) return; st.ans[q] = o; record(q, o === 0); haptic(o === 0 ? 10 : [30, 40, 30]); return render(); }
    if (a === 'tf') { const k = b.dataset.k; if (st.ans[k] != null) return; const [, i, j] = k.split(':'); const v = b.dataset.v === '1'; st.ans[k] = v; const ok = v === l.steps[+i].items[+j][1]; S.ans.n++; if (ok) S.ans.ok++; markDay(); save(); haptic(ok ? 10 : [30, 40, 30]); return render(); }
    if (a === 'logn') { st.ans[b.dataset.k] = (st.ans[b.dataset.k] || 0) + 1; save(); return render(); }
    if (a === 'next') { st.pg++; if (st.pg >= l.steps.length) { st.done = true; markDay(); } save(); render(); return window.scrollTo(0, 0); }
    if (a === 'prev') { st.pg = Math.max(0, st.pg - 1); save(); render(); return window.scrollTo(0, 0); }
    if (a === 'restart') { st.pg = 0; st.ans = {}; save(); render(); return window.scrollTo(0, 0); }
  }
  if (a === 'test') { const l = LBY[b.dataset.id]; Object.keys(PERM).forEach((k) => delete PERM[k]); return startQuiz(shuffle((l.test || []).map((_, j) => `${l.id}:t${j}`)), 'Test', l.id); }
  if (a === 'drill') {
    Object.keys(PERM).forEach((k) => delete PERM[k]);
    if (b.dataset.m === 'graf') return startQuiz(shuffle(Object.keys(QIX).filter((k) => /<svg/.test(QIX[k].q))).slice(0, 12), 'Grafici');
    if (b.dataset.m === 'err') return startQuiz(shuffle(Object.keys(S.err).filter((k) => QIX[k])).slice(0, 15), 'Ponavljanje grešaka');
    const doneIds = LES.filter((l) => (S.les[l.id] || {}).pg > 0).map((l) => l.id), pool = Object.keys(QIX).filter((k) => !doneIds.length || doneIds.includes(QIX[k].lid));
    return startQuiz(shuffle(pool).slice(0, 10), 'Brzi test');
  }
  if (a === 'case') { const c = CASES[+b.dataset.n]; Object.keys(PERM).forEach((k) => delete PERM[k]); return startQuiz(c.s.qs.map((_, j) => `${c.lid}:${c.i}:${j}`), 'Slučaj'); }
  if (V.mode === 'quiz') {
    if (a === 'ans') { const k = b.dataset.q.slice(1); if (V.ch[k] != null) return; const o = +b.dataset.o; V.ch[k] = o; if (o === 0) V.score++; record(k, o === 0); haptic(o === 0 ? 10 : [30, 40, 30]); return render(); }
    if (a === 'qnext') { V.i++; render(); return window.scrollTo(0, 0); }
    if (a === 'redo') { const w = V.list.filter((k) => V.ch[k] !== 0); w.forEach((k) => delete PERM['Z' + k]); return startQuiz(shuffle(w), V.title + ' – ponavljanje', V.lid); }
    if (a === 'qclose') return goTab(V.back || 'home');
  }
  if (a === 'reset') { if (confirm('Obrisati sav napredak, rezultate i greške?')) { S = { les: {}, err: {}, st: { n: 0, last: '' }, ans: { ok: 0, n: 0 } }; save(); render(); toast('Napredak je obrisan'); } }
});

if (AppP) AppP.addListener('backButton', () => {
  if (V.mode) { const t = V.tab || 'home'; V = { tab: t }; return render(); }
  if (V.tab !== 'home') return goTab('home');
  AppP.exitApp();
});
render();
