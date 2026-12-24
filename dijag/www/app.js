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
S.srs = S.srs || { c: {}, nd: { day: 0, n: 0 }, ret: 0.9, newMax: 10, log: {} };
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
/* ---------- kartice za ponavljanje: sva pitanja + tvrdnje tačno/netačno ---------- */
const TIX = {};
for (const l of LES) l.steps.forEach((s, i) => { if (s.k === 'tf') s.items.forEach((it, j) => (TIX[`${l.id}:${i}:${j}`] = { st: it[0], v: it[1], e: it[2], lid: l.id, h: s.h })); });
const LIX = {};
for (const l of LES) l.steps.forEach((s, i) => { if (s.k === 'log') LIX[`${l.id}:${i}`] = { h: s.h, q: s.q, s: s.s, z: s.z, lid: l.id }; });
const CIX = (k) => QIX[k] || TIX[k] || LIX[k];
const SR = S.srs;
function srsGrade(k, g) {
  if (!CIX(k)) return;
  const now = Date.now(), c = SR.c[k] || {}, wasNew = !c.s, nx = fsrsNext(c, g, now);
  let ivl = fsrsIvl(nx.s, SR.ret);
  if (ivl > 2) ivl = Math.max(2, Math.round(ivl * (0.95 + Math.random() * 0.1)));
  if (wasNew && c.nw && typeof V !== 'undefined' && V.mode === 'rev') { if (SR.nd.day !== dayNum()) SR.nd = { day: dayNum(), n: 0 }; SR.nd.n++; }
  SR.c[k] = { s: +nx.s.toFixed(3), d: +nx.d.toFixed(3), last: now, due: dayNum(now) + ivl, n: (c.n || 0) + 1, l: (c.l || 0) + (g === 1 && !wasNew ? 1 : 0) };
  const t = dayNum(now); SR.log[t] = (SR.log[t] || 0) + 1;
}
const srsNew = (k, add = dayNum()) => { if (CIX(k) && !SR.c[k]) SR.c[k] = { nw: 1, add }; };
const srsPrev = (k, g) => fsrsIvl(fsrsNext(SR.c[k] || {}, g, Date.now()).s, SR.ret);
const cardR = (c, now = Date.now()) => (c && c.s ? fsrsR(Math.max(0, (now - c.last) / 864e5), c.s) : null);
function srsQueue(max = 20) {
  const t = dayNum(), all = Object.entries(SR.c).filter(([k]) => CIX(k));
  const due = all.filter(([, c]) => !c.nw && c.due <= t).sort((a, b) => a[1].due - b[1].due || cardR(a[1]) - cardR(b[1])).map(([k]) => k);
  const left = Math.max(0, SR.newMax - (SR.nd.day === t ? SR.nd.n : 0));
  const nw = all.filter(([, c]) => c.nw && c.add < t).map(([k]) => k);
  return { due, nw, left, pick: () => { const a = due.slice(0, max); return interleave(shuffle(a.concat(shuffle(nw).slice(0, Math.min(left, max - a.length))))); } };
}
/* mešanje oblasti: dve kartice iz iste lekcije ne idu jedna za drugom kad god je moguće */
function interleave(a) {
  const out = [], rest = [...a];
  while (rest.length) { const last = out.length ? CIX(out[out.length - 1]).lid : null; let i = rest.findIndex((k) => CIX(k).lid !== last); if (i < 0) i = 0; out.push(rest.splice(i, 1)[0]); }
  return out;
}
/* prvo pokretanje: već odgovorena pitanja iz pređenih lekcija ulaze u ponavljanje, raspoređena po danima */
if (!SR.v) {
  const now = Date.now(), t = dayNum(now), items = [];
  for (const l of LES) {
    const st = S.les[l.id]; if (!st) continue;
    for (const [k, a] of Object.entries(st.ans || {})) {
      if (QIX[k]) items.push([k, a === 0 && !S.err[k]]); else if (TIX[k]) items.push([k, a === TIX[k].v]);
    }
    if (st.done) (l.test || []).forEach((_, j) => { const k = `${l.id}:t${j}`; if (S.err[k]) items.push([k, false]); else SR.c[k] = { nw: 1, add: t - 1 }; });
  }
  const bad = shuffle(items.filter((x) => !x[1])), good = shuffle(items.filter((x) => x[1]));
  [...bad, ...good].forEach(([k, ok], idx) => (SR.c[k] = { s: FSRS_W[ok ? 2 : 0], d: +fsrsD0(ok ? 3 : 1).toFixed(3), last: now, due: t + 1 + Math.floor(idx / 25), n: 1, l: ok ? 0 : 1 }));
  SR.v = 1; save();
}
/* primeri „logika razmišljanja” iz pređenih lekcija i sve dopune pređenih lekcija → nove kartice (idempotentno) */
(function () {
  const y = dayNum() - 1;
  for (const l of LES) {
    const st = S.les[l.id]; if (!st || !st.done) continue;
    l.steps.forEach((s, i) => {
      const id = `${l.id}:${i}`;
      if (s.k === 'log' && (SR.v < 2 || s.nov)) srsNew(id, y);
      if (!s.nov) return;
      if (s.k === 'q') srsNew(id, y);
      if (s.k === 'case') s.qs.forEach((_, j) => srsNew(`${id}:${j}`, y));
      if (s.k === 'tf') s.items.forEach((_, j) => srsNew(`${id}:${j}`, y));
    });
    (l.test || []).forEach((q, j) => q.nov && srsNew(`${l.id}:t${j}`, y));
  }
  SR.v = 2; save();
})();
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
function record(qid, ok, g) {
  S.ans.n++; if (ok) S.ans.ok++;
  if (g !== 0) srsGrade(qid, g || (ok ? 3 : 1));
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
const paras = (b) => richParas(b);

/* ---------- koraci lekcije ---------- */
function stepHtml(l, i) {
  const s = l.steps[i], st = LS(l.id), A = st.ans, id = `${l.id}:${i}`;
  switch (s.k) {
    case 't': {
      const pg = tPages(s), np = pg.length, sp = Math.min(V.mode === 'lesson' && st.pg === i ? st.sp || 0 : 0, np - 1), last = sp === np - 1;
      const dots = np > 1 ? `<div class="spg"><span>deo ${sp + 1} od ${np}</span>${pg.map((_, k) => `<i class="${k === sp ? 'on' : k < sp ? 'pa' : ''}"></i>`).join('')}</div>` : '';
      return `<div class="card"><button class="fav ${S.fav[id] ? 'on' : ''}" data-a="fav" data-k="${id}" aria-label="Sačuvaj">${S.fav[id] ? '★' : '☆'}</button><div class="kind">📖 Objašnjenje</div><h2>${s.h}</h2>${dots}${paras(pg[sp])}${last && s.v ? `<div class="vis">${s.v}</div>` : ''}${last && s.key ? `<div class="key">🔑 ${fmFx(s.key)}</div>` : ''}${last && s.tip ? `<div class="tip">💡 ${s.tip}</div>` : ''}${last ? '' : '<p class="hint">Nastavak objašnjenja je na sledećoj strani ›</p>'}</div>`;
    }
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
    case 'sum': return A[id] ? `<div class="card sumc"><div class="kind">📌 Rezime lekcije</div><ul>${s.pts.map((x) => `<li>${x}</li>`).join('')}</ul><p class="meta">Uporedi sa onim čega si se setio. Ono što ti je promaklo – vrati se na taj korak.</p></div>`
      : `<div class="card sumc"><div class="kind">📌 Rezime lekcije</div><h2>Prvo se seti sam</h2><p>Pre nego što otvoriš rezime, pokušaj da se setiš <b>3–5 najvažnijih poruka</b> ove lekcije – u glavi, naglas ili na papiru. Prisećanje bez gledanja učvršćuje znanje više od ponovnog čitanja.</p><button class="btn soft wide" data-a="sumr" data-k="${id}">Prikaži rezime i uporedi ›</button></div>`;
  }
  return '';
}
function stepReady(l, i) {
  const s = l.steps[i], A = LS(l.id).ans, id = `${l.id}:${i}`;
  if (s.k === 'q') return A[id] != null;
  if (s.k === 'tf') return s.items.every((_, j) => A[`${id}:${j}`] != null);
  if (s.k === 'log') return (A[id] || 0) >= s.s.length;
  if (s.k === 'case') return s.qs.every((_, j) => A[`${id}:${j}`] != null);
  if (s.k === 'sum') return !!A[id];
  return true;
}

/* ---------- ekrani ---------- */
let V = { tab: 'home' }; // tab | lesson {lid} | test {lid,list,i,ch,score} | drill {...}
function lesPct(l) { const st = S.les[l.id]; return st ? (st.done ? 100 : Math.round(100 * st.pg / l.steps.length)) : 0; }
let MEMC = null;
function lesMem(lid) {
  if (!MEMC) { MEMC = {}; const now = Date.now(); for (const [k, c] of Object.entries(SR.c)) { const r = cardR(c, now), q = CIX(k); if (r == null || !q) continue; const m = (MEMC[q.lid] = MEMC[q.lid] || [0, 0]); m[0] += r; m[1]++; } }
  const m = MEMC[lid]; return m ? Math.round(100 * m[0] / m[1]) : null;
}
const lesNov = (l) => { const st = S.les[l.id]; return st && st.done ? l.steps.filter((s) => s.nov && !(st.sn || {})[s.nov]).length : 0; };
function lesCard(l, n) {
  const st = S.les[l.id], pct = lesPct(l), mem = lesMem(l.id), nn = lesNov(l);
  return `<button class="lc ${st && st.done ? 'done' : ''}" data-a="open" data-id="${l.id}"><span class="lnum">${st && st.done ? '✓' : n}</span>
    <span class="lt"><b>${l.t}</b><small>${l.d}</small><small class="meta">⏱ ~${l.min} min · ${l.steps.length} koraka${st && st.best != null ? ` · test ${st.best}%` : ''}${mem != null ? ` · 🧠 ${mem}%` : ''}</small>${nn ? `<small class="novb">✨ dopunjeno: ${nn} ${nn === 1 ? 'novi korak' : nn < 5 ? 'nova koraka' : 'novih koraka'}</small>` : ''}
    ${pct && pct < 100 ? `<span class="bar"><i style="width:${pct}%"></i></span>` : ''}</span></button>`;
}
function nextLesson() { return LES.find((l) => !(S.les[l.id] && S.les[l.id].done)); }
function revCard() {
  const Q = srsQueue(), nd = Q.due.length, nn = Math.min(Q.left, Q.nw.length), t = dayNum();
  const nc = Object.values(SR.c).filter((c) => !c.nw).length;
  if (!nc && !Q.nw.length) return `<div class="card revc"><div class="kind">🧠 Dnevno ponavljanje</div><p>Pitanja na koja odgovoriš u lekcijama ulaze u ponavljanje. Aplikacija ih vraća baš kada počinješ da ih zaboravljaš – tako se znanje najbolje zadržava.</p></div>`;
  if (!nd && !nn) { const tm = Object.values(SR.c).filter((c) => !c.nw && c.due === t + 1).length; return `<div class="card revc done"><div class="kind">🧠 Dnevno ponavljanje</div><b>✓ Za danas je sve ponovljeno.</b><p class="meta">Sutra na redu: ${tm} ${tm === 1 ? 'pitanje' : 'pitanja'}. Ponavljanje u razmacima je ono što znanje prebacuje u dugoročno pamćenje.</p></div>`; }
  const tot = nd + nn, ses = Math.min(20, tot);
  return `<button class="card revc go" data-a="rev"><div class="kind">🧠 Dnevno ponavljanje</div><b>${nd} za ponavljanje${nn ? ` + ${nn} ${nn === 1 ? 'novo' : 'novih'}` : ''}</b><small class="meta">sledeća serija: ${ses} pitanja iz različitih oblasti · ~${Math.max(1, Math.round(ses * 0.6))} min</small><span class="revgo">Počni ›</span></button>`;
}
function homeView() {
  const last = S.last && LBY[S.last] && !(S.les[S.last] || {}).done ? LBY[S.last] : null, nx = nextLesson(), ne = Object.keys(S.err).filter((k) => QIX[k]).length;
  const done = LES.filter((l) => (S.les[l.id] || {}).done).length;
  return `${revCard()}<div class="hero"><div><b>${S.st.n ? `🔥 ${S.st.n} ${S.st.n === 1 ? 'dan' : 'dana'} zaredom` : 'Dobro došao!'}</b><small>${done}/${LES.length} lekcija završeno · ${S.ans.n ? Math.round(100 * S.ans.ok / S.ans.n) : 0}% tačnih odgovora</small></div></div>
    ${last ? `<div class="sec">Nastavi gde si stao</div>${lesCard(last, LES.indexOf(last) + 1)}` : ''}
    ${nx && nx !== last ? `<div class="sec">Sledeća lekcija</div>${lesCard(nx, LES.indexOf(nx) + 1)}` : ''}
    ${(() => { const dl = LES.filter((l) => lesNov(l)); return dl.length ? `<div class="sec">✨ Dopunjene pređene lekcije (${dl.length})</div>${dl.slice(0, 3).map((l) => lesCard(l, LES.indexOf(l) + 1)).join('')}${dl.length > 3 ? `<button class="btn wide" data-a="tab" data-v="les">Sve dopunjene lekcije su označene u spisku ›</button>` : ''}` : ''; })()}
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
    <div class="tip" style="margin-top:14px">💡 Svaka lekcija ide korak po korak: objašnjenje → pitanje „šta misliš?” → obrazloženje. Pre nego što odgovoriš, pokušaj da zaključiš sam – tako se znanje najbolje pamti.</div>
    <div class="tip">🧠 Najbolji raspored: <b>prvo dnevno ponavljanje</b> (10–15 min), pa jedna nova lekcija. Kratko svaki dan pamti se bolje nego dugo jednom nedeljno. <a data-a="metod">Zašto ovako?</a></div>`;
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
  return `${revCard()}<div class="grid2">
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
  return `${memView()}<div class="grid2"><div class="stat"><b>${S.st.n}</b><small>dana zaredom</small></div><div class="stat"><b>${S.ans.n ? Math.round(100 * S.ans.ok / S.ans.n) : 0}%</b><small>tačnih od ${S.ans.n}</small></div></div>${rows}
    <div class="sec">Gde grešiš najviše</div>${Object.keys(byL).length ? Object.entries(byL).sort((a, b) => b[1] - a[1]).map(([lid, n]) => `<button class="row" data-a="open" data-id="${lid}"><span>❗</span><span class="lt"><b>${LBY[lid].t}</b><small>${n} ${n === 1 ? 'pitanje' : 'pitanja'} za ponavljanje</small></span><span>›</span></button>`).join('') : '<p class="meta">Još nema grešaka za ponavljanje.</p>'}
    <div class="sec">Veličina teksta</div><div class="card zrow">${[[0.9, 'Manji'], [1, 'Normalan'], [1.12, 'Veći'], [1.25, 'Najveći']].map(([z, t]) => `<button class="fchip ${(S.zoom || 1) === z ? 'on' : ''}" data-a="zoom" data-z="${z}" style="font-size:${Math.round(14 * z)}px">${t}</button>`).join('')}</div>
    <div class="sec">O aplikaciji</div><div class="card"><p><b>Dijagnostičar</b> – verzija 1.${BUILD.startsWith('__') ? 'dev' : BUILD}. Edukativne lekcije za laboratorijske i zdravstvene radnike. Ne zamenjuje kliničku procenu ni referentne vrednosti laboratorije. Sav napredak ostaje samo na ovom uređaju.</p>
    <button class="btn" data-a="reset">Obriši napredak</button></div>`;
}

/* pamćenje: stanje kartica, prognoza i podešavanja */
function memView() {
  const now = Date.now(), t = dayNum(now), cs = Object.values(SR.c).filter((c) => !c.nw && c.s);
  const rs = cs.map((c) => cardR(c, now)), avg = rs.length ? Math.round(100 * rs.reduce((a, b) => a + b, 0) / rs.length) : 0;
  const lt = cs.filter((c) => c.s >= 21).length, td = SR.log[t] || 0;
  const fc = [...Array(7)].map((_, i) => cs.filter((c) => (i ? c.due === t + i : c.due <= t)).length), mx = Math.max(1, ...fc);
  const dn = ['ned', 'pon', 'uto', 'sre', 'čet', 'pet', 'sub'];
  return `<div class="sec">🧠 Pamćenje</div><div class="grid2"><div class="stat"><b>${avg}%</b><small>prosečna verovatnoća da se sada setiš (${cs.length} pitanja)</small></div><div class="stat"><b>${lt}</b><small>u dugoročnom pamćenju (stabilno ≥ 3 nedelje)</small></div></div>
    <div class="card"><b>Ponavljanja u narednih 7 dana</b><div class="fc">${fc.map((v, i) => `<div><i>${v}</i><span style="height:${Math.round(60 * v / mx) + 2}px"></span><small>${i ? dn[new Date(now + i * 864e5).getDay()] : 'danas'}</small></div>`).join('')}</div><small class="meta">Danas ponovljeno: ${td}</small></div>
    <div class="card"><b>Ciljano pamćenje</b><p class="meta">Koliko sigurno želiš da se setiš pitanja kada ti se vrati. Više = češća ponavljanja.</p><div class="zrow">${[[0.85, '85 %'], [0.9, '90 % (preporuka)'], [0.95, '95 %']].map(([r, txt]) => `<button class="fchip ${SR.ret === r ? 'on' : ''}" data-a="sret" data-v="${r}">${txt}</button>`).join('')}</div>
    <b>Nova pitanja dnevno</b><p class="meta">Pitanja iz testova pređenih lekcija koja još nisi video u ponavljanju.</p><div class="zrow">${[5, 10, 20, 30].map((n) => `<button class="fchip ${SR.newMax === n ? 'on' : ''}" data-a="snew" data-v="${n}">${n}</button>`).join('')}</div>
    <button class="btn wide" data-a="metod">📖 Kako aplikacija uči sa tobom</button></div>`;
}
function metodView() {
  return `<div class="lhd"><button class="x" data-a="cclose">✕</button><span class="cnt">📖 Kako učiš</span></div>
  <div class="card"><h2>Šta je dokazano da radi</h2><p>Pregledi stotina eksperimenata (Dunlosky i sar. 2013; Roediger i Karpicke 2006; Cepeda i sar. 2006; Rawson i Dunlosky – „uzastopno ponovno učenje”) daju dve tehnike sa <b>najvišom</b> ocenom korisnosti: <b>prisećanje (samotestiranje)</b> i <b>raspoređeno ponavljanje</b>. Ponovno čitanje, podvlačenje i sažimanje su znatno slabiji. Aplikacija je napravljena oko tih nalaza:</p></div>
  <div class="card"><div class="kind">1 · Prisećanje umesto čitanja</div><p>Posle svakog objašnjenja sledi pitanje, a na kraju lekcije prvo se sam setiš glavnih poruka pa tek onda vidiš rezime. Svako izvlačenje iz pamćenja jača trag više nego ponovno čitanje – i onda kada pogrešiš, ako odmah dobiješ obrazloženje.</p></div>
  <div class="card"><div class="kind">2 · Ponavljanje u razmacima (FSRS)</div><p>Svako pitanje na koje odgovoriš postaje kartica sa svojim modelom pamćenja: <b>stabilnost</b> (za koliko dana verovatnoća da se setiš padne na 90 %) i <b>težina</b>. Raspored računa algoritam <b>FSRS</b> – u javnim poređenjima na stotinama miliona ponavljanja tačnije predviđa zaboravljanje od starijih algoritama (SM-2 i drugih). Pitanje se vraća baš kada počinješ da ga zaboravljaš: lako znanje sve ređe, teško češće.</p></div>
  <div class="card"><div class="kind">3 · Odložen test</div><p>Pitanja iz testa lekcije ulaze u ponavljanje od sledećeg dana. Test posle razmaka meri i učvršćuje pravo pamćenje, a ne ono što je još „u radnoj memoriji”.</p></div>
  <div class="card"><div class="kind">4 · Mešanje oblasti</div><p>U dnevnoj seriji se mešaju hematologija, biohemija i endokrinologija. Mešanje je teže, ali uči da prepoznaš <b>koji problem je pred tobom</b> – baš kao kod pravog nalaza.</p></div>
  <div class="card"><div class="kind">5 · Ponovno učenje do tačnog odgovora</div><p>Pitanje na koje pogrešiš vraća se još jednom u istoj seriji (posle nekoliko drugih), a sledećeg dana opet. Tako se greška ispravi dok je sveža.</p></div>
  <div class="card"><div class="kind">6 · Procena sigurnosti</div><p>Posle tačnog odgovora oceniš: <b>Pogodio sam</b>, <b>Znao sam</b> ili <b>Lako</b>. Iskrena ocena je važna – „pogodio sam” vraća pitanje ranije. Razlikovanje „znam” od „mislim da znam” je posebna veština koja se vežba.</p></div>
  <div class="card"><div class="kind">Kako da koristiš</div><ul><li>Svaki dan prvo <b>dnevno ponavljanje</b>, pa jedna nova lekcija.</li><li>Bolje 15 minuta svaki dan nego 2 sata jednom nedeljno.</li><li>Pre odgovora zaista odluči – ne gledaj ponuđene odgovore kao podsetnik.</li><li>Kada pogrešiš, pročitaj obrazloženje i, ako treba, otvori lekciju na tom koraku.</li></ul><p class="meta">Napomena: pitanja sa ponuđenim odgovorima su prepoznavanje, a ne slobodno prisećanje – zato je korak „prvo se seti sam” na kraju lekcije dodatak koji vredi ne preskakati.</p></div>`;
}
/* dnevno ponavljanje */
function startRev() { Object.keys(PERM).forEach((k) => delete PERM[k]); const list = srsQueue().pick(); if (!list.length) return toast('Za danas nema pitanja za ponavljanje'); V = { mode: 'rev', list, i: 0, ch: {}, g: {}, rq: {}, n1: 0, ok1: 0, tab: V.tab || 'home' }; render(); window.scrollTo(0, 0); }
function revView() {
  const R = V, n = R.list.length;
  if (R.i >= n) {
    const pct = R.n1 ? Math.round(100 * R.ok1 / R.n1) : 0, Q = srsQueue(), more = Q.due.length + Math.min(Q.left, Q.nw.length), t = dayNum();
    const tm = Object.values(SR.c).filter((c) => !c.nw && c.due === t + 1).length;
    return `<div class="lhd"><button class="x" data-a="rclose">✕</button><span class="bar"><i style="width:100%"></i></span></div>
      <div class="card fin"><div class="big">🧠</div><h2>Serija završena</h2><p>${R.n1} pitanja · tačno iz prvog pokušaja <b>${pct}%</b></p><p class="meta">${more ? `Danas je na redu još ${more}.` : 'Za danas je sve ponovljeno.'} Sutra: ${tm}.</p>
      ${more ? '<button class="btn primary wide" data-a="rev">Nastavi ponavljanje ›</button>' : ''}<button class="btn wide" data-a="rclose">Gotovo</button></div>`;
  }
  const k = R.list[R.i], q = QIX[k], tf = TIX[k], lg = LIX[k], ch = R.ch[R.i], done = ch != null, first = !R.g[k];
  if (lg) {
    const c0 = SR.c[k] || {};
    const nav0 = !done ? '<button class="btn primary wide" data-a="rlog">Razmislio sam – prikaži rešenje ›</button>'
      : first ? `<p class="meta">Koliko si se setio pre nego što si otvorio rešenje?</p><div class="rate r4">${[[1, '❌ Nisam znao'], [2, '😬 Delimično'], [3, '🙂 Znao sam'], [4, '😎 Lako']].map(([g, txt]) => `<button class="btn ${g === 3 ? 'primary' : ''}" data-a="rgr" data-g="${g}"><b>${txt}</b><small>${g === 1 ? 'ponovo danas' : fmtIvl(srsPrev(k, g))}</small></button>`).join('')}</div>`
      : '<button class="btn primary wide" data-a="rnext">Sledeće ›</button>';
    return `<div class="lhd"><button class="x" data-a="rclose">✕</button><span class="bar"><i style="width:${Math.round(100 * R.i / n)}%"></i></span><span class="cnt">${R.i + 1}/${n}</span></div>
      <p class="meta qt">🧭 ${LBY[lg.lid].t}${first ? '' : ' · ponovo'}${c0.nw ? ' · novo' : ''}</p><div class="card"><div class="kind">🧭 Logika razmišljanja – seti se sam</div><h2>${lg.h}</h2><div class="prob">${lg.q}</div>
      ${done ? `<ol class="logs">${lg.s.map((x) => `<li>${x}</li>`).join('')}</ol>${lg.z ? `<div class="key">🎯 ${lg.z}</div>` : ''}` : '<p class="hint">Pre nego što otvoriš rešenje, prođi u glavi (ili naglas) korake razmišljanja i zaključak. Slobodno prisećanje je najjači oblik vežbe.</p>'}</div><div class="lnav col">${nav0}</div>`;
  }
  const ok = done && (q ? ch === 0 : ch === tf.v);
  let body;
  if (q) body = `${q.ctx ? `<div class="card"><div class="kind">🩺 ${q.ctx.h}</div>${paras(q.ctx.b)}${q.ctx.lab ? labTable(q.ctx.lab) : ''}</div>` : ''}<div class="card">${qHtml('R' + R.i, q, ch)}</div>`;
  else body = `<div class="card"><div class="kind">✔️ Tačno ili netačno${tf.h ? ' · ' + tf.h : ''}</div><div class="qq">${tf.st}</div><div class="tfb"><button class="opt ${done ? (tf.v ? 'ok' : ch === true ? 'bad' : 'dim') : ''}" data-a="rtf" data-v="1" ${done ? 'disabled' : ''}>Tačno</button><button class="opt ${done ? (!tf.v ? 'ok' : ch === false ? 'bad' : 'dim') : ''}" data-a="rtf" data-v="0" ${done ? 'disabled' : ''}>Netačno</button></div>${done ? `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? '✅' : '❌'} ${tf.v ? 'Tačno' : 'Netačno'}</b><p>${tf.e}</p></div>` : ''}</div>`;
  const c = SR.c[k] || {};
  const nav = !done ? `<button class="btn primary wide" disabled>${c.nw ? 'Novo pitanje – izaberi odgovor' : 'Izaberi odgovor'}</button>`
    : ok && first ? `<div class="rate">${[[2, '😬 Pogodio sam'], [3, '🙂 Znao sam'], [4, '😎 Lako']].map(([g, txt]) => `<button class="btn ${g === 3 ? 'primary' : ''}" data-a="rgr" data-g="${g}"><b>${txt}</b><small>${fmtIvl(srsPrev(k, g))}</small></button>`).join('')}</div>`
    : `<button class="btn primary wide" data-a="rnext">${ok ? 'Sledeće ›' : 'Vratiće se još jednom u ovoj seriji · Sledeće ›'}</button>${ok ? '' : `<button class="btn wide" data-a="open" data-id="${(q || tf).lid}">📘 Otvori lekciju</button>`}`;
  return `<div class="lhd"><button class="x" data-a="rclose">✕</button><span class="bar"><i style="width:${Math.round(100 * R.i / n)}%"></i></span><span class="cnt">${R.i + 1}/${n}</span></div>
    <p class="meta qt">🧠 ${LBY[(q || tf).lid].t}${first ? '' : ' · ponovo'}</p>${body}<div class="lnav col">${nav}</div>`;
}
function revAnswer(ok) {
  const R = V, k = R.list[R.i];
  record(k, ok, 0);
  if (!R.g[k]) { R.n1++; if (ok) R.ok1++; if (!ok) { srsGrade(k, 1); R.g[k] = 1; save(); } }
  if (!ok && (R.rq[k] || 0) < 2) { R.rq[k] = (R.rq[k] || 0) + 1; R.list.splice(Math.min(R.list.length, R.i + 4), 0, k); }
  haptic(ok ? 10 : [30, 40, 30]); render();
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
  const intro = i === 0 && !st.sp ? `<div class="card intro"><div class="kind">${l.ic || '📘'} ${MBY[l.m].t}</div><h1>${l.t}</h1><p>${l.uvod || l.d}</p>${l.cilj ? `<div class="goal"><b>🎯 Posle ove lekcije umećeš da:</b><ul>${l.cilj.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}${(l.pre || []).filter((x) => LBY[x]).length ? `<p class="meta">Preporučeno pre: ${l.pre.filter((x) => LBY[x]).map((x) => `<a data-a="open" data-id="${x}">${LBY[x].t}</a>`).join(', ')}</p>` : ''}</div>` : '';
  const ready = stepReady(l, i), cs = l.steps[i];
  if (cs.nov) { st.sn = st.sn || {}; if (!st.sn[cs.nov]) { st.sn[cs.nov] = 1; save(); } }
  return `<div class="lhd"><button class="x" data-a="close">✕</button><span class="bar"><i style="width:${Math.round(100 * (i + (cs.k === 't' ? (Math.min(st.sp || 0, tPageCount(cs) - 1)) / tPageCount(cs) : 0)) / l.steps.length)}%"></i></span><span class="cnt">${i + 1}/${l.steps.length}</span></div>
    ${intro}${cs.nov && st.done ? '<p class="meta novb">✨ Novi korak u lekciji koju si već prešao</p>' : ''}${stepHtml(l, i)}
    <div class="lnav"><button class="btn" data-a="prev" ${i || st.sp ? '' : 'disabled'}>‹</button><button class="btn primary" data-a="next" ${ready ? '' : 'disabled'}>${ready ? (i === l.steps.length - 1 && (st.sp || 0) >= tPageCount(cs) - 1 ? 'Završi ✓' : 'Dalje ›') : 'Odgovori da nastaviš'}</button></div>`;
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
  const view = $('#view'), inLesson = !!V.mode; MEMC = null;
  document.documentElement.style.zoom = S.zoom || 1;
  document.body.classList.toggle('full', inLesson);
  if (V.mode === 'lesson') view.innerHTML = lessonView();
  else if (V.mode === 'quiz') view.innerHTML = quizView();
  else if (V.mode === 'calc') { view.innerHTML = calcView(V.cid); calcRun(CBY[V.cid]); }
  else if (V.mode === 'sheet') view.innerHTML = sheetView();
  else if (V.mode === 'rev') view.innerHTML = revView();
  else if (V.mode === 'metod') view.innerHTML = metodView();
  else {
    const T = { home: ['Dijagnostičar', 'Učenje kroz mehanizme i slučajeve'], les: ['Lekcije', 'Izaberi oblast i lekciju'], vez: ['Vežbe', 'Testovi, greške i slučajevi'], alt: ['Alati', 'Kalkulatori, podsetnik i sačuvano'], nap: ['Napredak', 'Kako napreduješ'] }[V.tab];
    $('#hdTitle').textContent = T[0]; $('#hdSub').textContent = T[1];
    view.innerHTML = { home: homeView, les: lesView, vez: vezView, alt: altView, nap: napView }[V.tab]();
    document.querySelectorAll('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.tab === V.tab));
  }
}
function openLesson(id, jump = true) { S.last = id; const st = LS(id), l = LBY[id]; if (jump && st.done) { const k = l.steps.findIndex((s) => s.nov && !(st.sn || {})[s.nov]); if (k >= 0) { st.pg = k; st.sp = 0; } } if (st.pg >= l.steps.length) st.sp = 0; save(); V = { mode: 'lesson', lid: id, tab: V.tab || 'les' }; render(); window.scrollTo(0, 0); }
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
  if (a === 'open') { const pg = +b.dataset.pg; if (b.dataset.pg != null && pg >= 0 && (S.les[b.dataset.id] || {}).done) LS(b.dataset.id).pg = pg; return openLesson(b.dataset.id, b.dataset.pg == null); }
  if (a === 'filt') { V.f = b.dataset.f; haptic(); if (V.mode === 'sheet') { $('#view').innerHTML = sheetView(); return; } return render(); }
  if (a === 'calc') { V = { mode: 'calc', cid: b.dataset.id, tab: V.tab || 'alt' }; render(); return window.scrollTo(0, 0); }
  if (a === 'sheet') { V = { mode: 'sheet', fav: !!b.dataset.fav, tab: V.tab || 'alt', f: '' }; render(); return window.scrollTo(0, 0); }
  if (a === 'cclose') { const t = V.tab || 'alt'; V = { tab: t }; render(); return window.scrollTo(0, 0); }
  if (a === 'fav') { const k = b.dataset.k; if (S.fav[k]) delete S.fav[k]; else S.fav[k] = 1; save(); haptic(); toast(S.fav[k] ? '⭐ Sačuvano – nađi u Alati › Sačuvano' : 'Uklonjeno iz sačuvanog'); b.classList.toggle('on', !!S.fav[k]); b.textContent = S.fav[k] ? '★' : '☆'; return; }
  if (a === 'zoom') { S.zoom = +b.dataset.z; save(); return render(); }
  if (a === 'sret') { SR.ret = +b.dataset.v; save(); return render(); }
  if (a === 'snew') { SR.newMax = +b.dataset.v; save(); return render(); }
  if (a === 'metod') { V = { mode: 'metod', tab: V.tab || 'nap' }; render(); return window.scrollTo(0, 0); }
  if (a === 'rev') return startRev();
  if (V.mode === 'rev') {
    if (a === 'ans') { if (V.ch[V.i] != null) return; const o = +b.dataset.o; V.ch[V.i] = o; return revAnswer(o === 0); }
    if (a === 'rtf') { if (V.ch[V.i] != null) return; const v = b.dataset.v === '1'; V.ch[V.i] = v; return revAnswer(v === TIX[V.list[V.i]].v); }
    if (a === 'rlog') { V.ch[V.i] = 's'; return render(); }
    if (a === 'rgr') { const k = V.list[V.i], g = +b.dataset.g; if (LIX[k] && !V.g[k]) { V.n1++; if (g > 1) V.ok1++; markDay(); if (g === 1 && (V.rq[k] || 0) < 2) { V.rq[k] = (V.rq[k] || 0) + 1; V.list.splice(Math.min(V.list.length, V.i + 4), 0, k); } } srsGrade(k, g); V.g[k] = g; save(); V.i++; render(); return window.scrollTo(0, 0); }
    if (a === 'rnext') { V.i++; render(); return window.scrollTo(0, 0); }
    if (a === 'rclose') { const t = V.tab || 'home'; V = { tab: t }; render(); return window.scrollTo(0, 0); }
  }
  if (a === 'close') { const t = V.tab || 'les'; V = { tab: t }; render(); return window.scrollTo(0, 0); }
  if (V.mode === 'lesson') {
    const l = LBY[V.lid], st = LS(l.id);
    if (a === 'ans') { const o = +b.dataset.o, q = b.dataset.q; if (st.ans[q] != null) return; st.ans[q] = o; record(q, o === 0); haptic(o === 0 ? 10 : [30, 40, 30]); return render(); }
    if (a === 'tf') { const k = b.dataset.k; if (st.ans[k] != null) return; const [, i, j] = k.split(':'); const v = b.dataset.v === '1'; st.ans[k] = v; const ok = v === l.steps[+i].items[+j][1]; S.ans.n++; if (ok) S.ans.ok++; srsGrade(k, ok ? 3 : 1); markDay(); save(); haptic(ok ? 10 : [30, 40, 30]); return render(); }
    if (a === 'logn') { const k = b.dataset.k; st.ans[k] = (st.ans[k] || 0) + 1; if (LIX[k] && st.ans[k] >= LIX[k].s.length) srsNew(k); save(); return render(); }
    if (a === 'sumr') { st.ans[b.dataset.k] = 1; save(); return render(); }
    if (a === 'next') { const cs = l.steps[st.pg]; if (cs && (st.sp || 0) < tPageCount(cs) - 1) { st.sp = (st.sp || 0) + 1; save(); render(); return window.scrollTo(0, 0); } st.sp = 0; st.pg++; if (st.pg >= l.steps.length) { st.done = true; markDay(); (l.test || []).forEach((_, j) => srsNew(`${l.id}:t${j}`)); } save(); render(); return window.scrollTo(0, 0); }
    if (a === 'prev') { if ((st.sp || 0) > 0) st.sp--; else { st.pg = Math.max(0, st.pg - 1); st.sp = Math.max(0, tPageCount(l.steps[st.pg]) - 1); } save(); render(); return window.scrollTo(0, 0); }
    if (a === 'restart') { st.pg = 0; st.sp = 0; st.ans = {}; save(); render(); return window.scrollTo(0, 0); }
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
  if (a === 'reset') { if (confirm('Obrisati sav napredak, rezultate i greške?')) { Object.keys(SR).forEach((k) => delete SR[k]); Object.assign(SR, { c: {}, nd: { day: 0, n: 0 }, ret: 0.9, newMax: 10, log: {}, v: 1 }); S = { les: {}, err: {}, fav: {}, st: { n: 0, last: '' }, ans: { ok: 0, n: 0 }, srs: SR }; save(); render(); toast('Napredak je obrisan'); } }
});

if (AppP) AppP.addListener('backButton', () => {
  if (V.mode) { const t = V.tab || 'home'; V = { tab: t }; return render(); }
  if (V.tab !== 'home') return goTab('home');
  AppP.exitApp();
});
render();
