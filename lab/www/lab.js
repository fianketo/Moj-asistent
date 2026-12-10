/* Laboratorija – poseban tab: Tumačenje (↓ / N / ↑ → moguća tumačenja), Učenje (kviz iz obrazaca)
 * i Priručnik (obrasci, analize, kriterijumi iz smernica i literatura).
 * Edukativno sredstvo za stručno usavršavanje – ne zamenjuje kliničku procenu. */
'use strict';
const LAB_DEF = () => ({ m: {}, g: 'sve', q: '', sub: 'sim', pick: [], sy: {}, sx: '', syq: '', pg: 'sch', pq: '', qa: 'sve', qz: { ok: 0, n: 0, st: 0, best: 0, w: {}, seen: {} }, qc: null });
// isti objekat uvek (dopunjavaju se samo nedostajuća polja), da izmene ne bi otišle na kopiju
const LB = () => { const L = S.lab || (S.lab = {}), d = LAB_DEF(); for (const k in d) if (L[k] === undefined) L[k] = d[k]; return L; };
if (typeof LAB_GROUP_ORDER !== 'undefined') LAB_A.sort((a, b) => LAB_GROUP_ORDER.indexOf(a[1]) - LAB_GROUP_ORDER.indexOf(b[1]));
const LAB_AL = typeof LAB_ALIAS !== 'undefined' ? LAB_ALIAS : {};
// q = kvalitativna analiza (negativno/pozitivno): u podacima „n” = negativan, „h” = pozitivan
const LAB_BY = Object.fromEntries(LAB_A.map((a) => [a[0], { id: a[0], grp: a[1], name: a[2], ab: a[3], ref: a[4], hi: a[5], lo: a[6], q: a[7] === 'q', al: [a[8] || '', LAB_AL[a[0]] || ''].join(' ') }]));
const labHay = (a) => fold(a.name + ' ' + a.ab + ' ' + a.al);
const LAB_PBY = Object.fromEntries(LAB_P.map((p) => [p.id, p]));
const LAB_AREAS = [...new Set(LAB_P.map((p) => p.area))];
const LAB_GORD = Object.fromEntries(LAB_A.map((a, i) => [a[0], i]));
const ARW = { h: '↑', l: '↓', n: 'N' };
const ARW_T = { h: 'povišen', l: 'snižen', n: 'u referentnim vrednostima' };
const ARQ = { h: '+', n: '−', l: '−' }, ARQ_T = { h: 'pozitivan', n: 'negativan', l: 'negativan' };
const isQ = (k) => !!(LAB_BY[k] && LAB_BY[k].q);
const arw = (k, v) => (isQ(k) ? ARQ : ARW)[v] || '';
const arwT = (k, v) => (isQ(k) ? ARQ_T : ARW_T)[v] || '';
const okv = (want, got) => (Array.isArray(want) ? want.includes(got) : want === got);
const wantTxt = (w, k) => [].concat(w).map((x) => arw(k, x)).join('/');

// rangiranje obrazaca prema označenim vrednostima
function labMatch(m) {
  const out = [];
  for (const p of LAB_P) {
    let score = 0, max = 0, nHit = 0, bad = false; const rows = [];
    const add = (k, want, w, need) => {
      const got = m[k];
      max += w;
      if (!got) { rows.push({ k, want, st: 'miss', need }); return; }
      if (okv(want, got)) { score += w; if (need) nHit++; rows.push({ k, want, got, st: 'ok', need }); }
      else { score -= w; if (need) bad = true; rows.push({ k, want, got, st: 'bad', need }); }
    };
    for (const [k, v] of Object.entries(p.n)) add(k, v, 2, true);
    for (const [k, v] of Object.entries(p.o)) add(k, v, 1, false);
    const nCnt = Object.keys(p.n).length;
    if (bad || nHit === 0) continue; // ključni kriterijum u suprotnosti ili nijedan ključni nije prisutan
    if (nHit < Math.min(2, nCnt)) continue;
    // obrasci koji se oslanjaju samo na „N” (normalne) vrednosti nisu tumačenje
    if (!rows.some((r) => r.st === 'ok' && r.got !== 'n')) continue;
    const oTot = Object.keys(p.o).length, oOk = rows.filter((r) => !r.need && r.st === 'ok').length, oBad = rows.filter((r) => !r.need && r.st === 'bad').length;
    const pct = Math.max(5, Math.round(100 * (0.7 * nHit / nCnt + 0.3 * (oTot ? Math.max(0, oOk - oBad) / oTot : 0))));
    out.push({ p, score, max, nHit, nCnt, rows, pct });
  }
  return out.sort((a, b) => (b.nHit / b.nCnt) - (a.nHit / a.nCnt) || b.score - a.score);
}

// ---------------- zajednički prikaz: kriterijumi, patofiziologija, dalje, literatura
const labChip = (k, v, cls = '') => `<span class="lab-chip ${cls} ${v || ''}">${esc(LAB_BY[k].ab)} ${v ? arw(k, v) : ''}</span>`;
function labKeyHtml(p) {
  const row = (o, star) => Object.entries(o).map(([k, v]) => `<span class="lab-chip ${Array.isArray(v) ? '' : v}">${esc(LAB_BY[k].ab)} ${wantTxt(v, k)}${star ? ' ★' : ''}</span>`).join('');
  return `<div class="lab-why"><span>Ključni:</span> ${row(p.n, true)}</div>${Object.keys(p.o).length ? `<div class="lab-why"><span>Prateći:</span> ${row(p.o)}</div>` : ''}`;
}
function labRefHtml(id, open) {
  const r = LAB_REF[id]; if (!r) return '';
  return `<div class="lab-pf"><b>📐 Dijagnostički kriterijumi</b><ul class="lab-ul">${r.crit.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
    <details class="lab-src" ${open ? 'open' : ''}><summary>📚 Literatura (${r.src.length})</summary><ol>${r.src.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></details>`;
}
function labDetailHtml(p, opt = {}) {
  return `${opt.key === false ? '' : labKeyHtml(p)}
    ${labRefHtml(p.id, opt.srcOpen)}
    <div class="lab-pf"><b>🧬 Patofiziologija</b><p>${esc(p.pf)}</p></div>
    <div class="lab-pf"><b>➡️ Dalja dijagnostika</b><p>${esc(p.next)}</p></div>
    ${typeof SCH !== 'undefined' ? schLinks(schForPat(p.id)) : ''}`;
}

// ================================================================ TUMAČENJE
function labRow(a) {
  const v = LB().m[a.id] || '';
  return `<div class="lab-row ${v ? 'set ' + v : ''}" data-lab-row="${a.id}">
    <div class="lab-nm"><b>${esc(a.name)}</b> <span class="lab-ab">${esc(a.ab)}</span><small>${esc(a.ref)}</small></div>
    <div class="lab-tri ${a.q ? 'q' : ''}">${(a.q ? ['n', 'h'] : ['l', 'n', 'h']).map((x) => `<button class="${v === x ? 'on ' + x : ''}" data-lab="set" data-id="${a.id}" data-v="${x}" aria-label="${a.q ? (x === 'h' ? 'pozitivno' : 'negativno') : x === 'l' ? 'sniženo' : x === 'h' ? 'povišeno' : 'normalno'}">${arw(a.id, x)}</button>`).join('')}</div></div>`;
}
function labList() {
  const L = LB(), q = fold(L.q || '').trim();
  const list = LAB_A.map((a) => LAB_BY[a[0]]).filter((a) => (L.g === 'sve' || (L.g === 'oznaceno' ? L.m[a.id] : L.g === 'pick' ? L.pick.includes(a.id) : a.grp === L.g)) && (!q || labHay(a).includes(q)));
  if (!list.length) return '<p class="meta" style="text-align:center;padding:20px">Nema analiza za ovaj izbor</p>';
  let html = '', last = '';
  for (const a of list) {
    if (L.g === 'sve' && !q && a.grp !== last) { last = a.grp; html += `<div class="lab-gh">${esc(LAB_GROUPS.find((g) => g[0] === a.grp)[1])}</div>`; }
    html += labRow(a);
  }
  return html;
}
function labBar() {
  const m = LB().m, ids = Object.keys(m), dev = ids.filter((k) => m[k] !== 'n');
  if (!ids.length) return '<div class="lab-bar empty">Označi analize: ↓ snižena · N normalna · ↑ povišena</div>';
  const top = labMatch(m)[0];
  return `<button class="lab-bar" data-lab="show"><span class="lab-cnt">${ids.length}</span>
    <span class="lab-bt"><b>${top ? esc(top.p.name) : dev.length ? 'Pojedinačna odstupanja' : 'Nalaz u referentnim vrednostima'}</b>
    <small>${top ? `najverovatnije · ${top.nHit}/${top.nCnt} ključnih` : dev.length ? `${dev.length} van opsega – vidi šta znači` : 'označene vrednosti su normalne'}</small></span><span class="lab-go">Tumačenje ›</span></button>`;
}
function labTum() {
  const L = LB(), cnt = Object.keys(L.m).length;
  return `<div class="lab-head"><div><b>Tumačenje nalaza</b><small>Odrasli · orijentacione referentne vrednosti</small></div>${cnt ? '<button class="btn small" data-lab="clear">Obriši</button>' : ''}</div>
    <input class="input" id="labQ" placeholder="🔍 Traži analizu (npr. feritin, ALT, TSH)" value="${esc(L.q || '')}" autocomplete="off">
    <div class="chips lab-chips">${[['sve', 'Sve'], ['oznaceno', `Označeno${cnt ? ' (' + cnt + ')' : ''}`], ...(L.pick.length ? [['pick', `🩺 Iz simptoma (${L.pick.length})`]] : []), ...LAB_GROUPS].map(([k, v]) => `<button class="chip ${L.g === k ? 'on' : ''}" data-lab="grp" data-v="${k}">${esc(v)}</button>`).join('')}</div>
    <div id="labList">${labList()}</div>
    <div id="labBar">${labBar()}</div>`;
}

function labSheetOpen(html) {
  openSheet(`<div class="lab-sh">${html}<div class="foot"><button class="btn" data-lab="close">Zatvori</button></div></div>`, () => {
    $('#sheet').classList.add('full');
    $('#sheet').querySelector('.lab-sh').addEventListener('click', (e) => {
      const b = e.target.closest('[data-lab]'); if (!b) return;
      if (b.dataset.lab === 'close') return closeSheet();
      if (b.dataset.lab === 'sch') return schOpen(b.dataset.id);
      if (b.dataset.lab === 'try') { const p = LAB_PBY[b.dataset.id], L = LB(); L.m = {}; for (const [k, v] of Object.entries(p.n)) L.m[k] = Array.isArray(v) ? v.find((x) => x !== 'n') || v[0] : v; L.sub = 'tum'; L.g = 'oznaceno'; save(false); closeSheet(); render(); window.scrollTo(0, 0); }
    });
  });
  const prev = window.onSheetClose; window.onSheetClose = () => { $('#sheet').classList.remove('full'); window.onSheetClose = prev; };
}
function labSheet() {
  const m = LB().m, ids = Object.keys(m), dev = ids.filter((k) => m[k] !== 'n'), res = labMatch(m);
  let html = `<h3>Tumačenje nalaza</h3><div class="lab-sel">${ids.sort((a, b) => LAB_GORD[a] - LAB_GORD[b]).map((k) => labChip(k, m[k])).join('')}</div>`;
  if (!dev.length) html += `<div class="lab-ok">✅ <b>Sve označene vrednosti su u referentnim granicama.</b><br><small>Normalan nalaz ne isključuje bolest koju ove analize ne pokrivaju – tumačiti uz kliničku sliku.</small></div>`;
  if (res.length) {
    html += '<div class="lab-sec">Diferencijalna dijagnoza – po podudarnosti</div>';
    res.slice(0, 6).forEach((r, i) => {
      const ok = r.rows.filter((x) => x.st === 'ok'), miss = r.rows.filter((x) => x.st === 'miss'), bad = r.rows.filter((x) => x.st === 'bad');
      html += `<details class="lab-res" ${i === 0 ? 'open' : ''}><summary><span class="lab-rank">${i + 1}</span><span class="lab-rt"><b>${esc(r.p.name)}</b><small>${esc(r.p.area)} · ključni ${r.nHit}/${r.nCnt}</small></span>
          <span class="lab-meter"><i style="width:${r.pct}%"></i></span></summary>
        <div class="lab-rb">
          <div class="lab-why"><span>U prilog:</span> ${ok.map((x) => labChip(x.k, x.got, 'ok')).join('')}</div>
          ${bad.length ? `<div class="lab-why"><span>Protiv:</span> ${bad.map((x) => labChip(x.k, x.got, 'bad')).join('')}</div>` : ''}
          ${miss.length ? `<div class="lab-why"><span>Proveriti:</span> ${miss.map((x) => `<span class="lab-chip miss">${esc(LAB_BY[x.k].ab)} ${wantTxt(x.want, x.k)}${x.need ? ' ★' : ''}</span>`).join('')}</div>` : ''}
          ${labDetailHtml(r.p, { key: false })}
        </div></details>`;
    });
    if (res.some((r) => r.rows.some((x) => x.st === 'miss' && x.need))) html += '<p class="meta" style="margin:4px 2px">★ ključna analiza za taj obrazac koja još nije uneta · traka pokazuje stepen podudarnosti (heuristika, ne verovatnoću)</p>';
  } else if (dev.length) {
    html += `<div class="lab-note">Nijedan obrazac ne odgovara dovoljno – pogledaj pojedinačna odstupanja ispod. Za pouzdanije tumačenje unesi i povezane analize (npr. uz Hb: MCV, feritin, retikulocite; uz ALT: AST, GGT, ALP, bilirubin).</div>`;
  }
  if (dev.length) {
    html += '<div class="lab-sec">Pojedinačni nalazi – mogući uzroci</div>';
    for (const k of dev) {
      const a = LAB_BY[k], v = m[k];
      html += `<div class="lab-one"><div class="lab-oh">${labChip(k, v)} <b>${esc(a.name)}</b><small>${esc(a.ref)}</small></div><p>${esc(v === 'h' ? a.hi : a.lo)}</p></div>`;
    }
    if (dev.length === 1) html += `<div class="lab-note">${esc(LAB_MILD)}</div>`;
  }
  html += `<p class="h-note">⚕️ Edukativni alat za diferencijalno razmišljanje – ne zamenjuje kliničku procenu, anamnezu i pregled. Referentne vrednosti su orijentacione; uvek koristiti opseg laboratorije sa nalaza. Hitna stanja (K ≥ 6,5 ili promene na EKG-u, Na < 120, Ca > 3,5, Tr < 20, Neu < 0,5 uz febrilnost, troponin u porastu, laktat ≥ 4) zahtevaju hitnu reakciju bez obzira na ovaj prikaz.</p>`;
  labSheetOpen(html);
}

// ================================================================ UČENJE (kviz)
const rnd = (n) => Math.floor(Math.random() * n);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// slučaj iz obrasca: svi ključni nalazi + deo pratećih; prihvata se samo ako je ciljni obrazac jasno prvi
function qzCase(p) {
  const pick = (v, key) => { if (!Array.isArray(v)) return v; const dev = v.filter((x) => x !== 'n'); return key && dev.length && Math.random() < 0.6 ? dev[rnd(dev.length)] : v[rnd(v.length)]; };
  for (let t = 0; t < 40; t++) {
    const m = {};
    for (const [k, v] of Object.entries(p.n)) m[k] = pick(v, true);
    for (const [k, v] of Object.entries(p.o)) if (Math.random() < (t < 20 ? 0.5 : 0.8)) m[k] = pick(v);
    const res = labMatch(m);
    if (!res.length || res[0].p.id !== p.id) continue;
    const r0 = res[0], tie = res.find((r) => r !== r0 && r.nHit / r.nCnt === 1 && r.score >= r0.score);
    if (tie) continue;
    const near = new Set(res.filter((r) => r.nHit / r.nCnt === 1).map((r) => r.p.id));
    return { m, near };
  }
  return null;
}
function qzNew() {
  const L = LB(), Q = L.qz, pool = LAB_P.filter((p) => L.qa === 'sve' || p.area === L.qa);
  // češće ponavlja pogrešne i one koje još nisi video
  const wt = pool.map((p) => 1 + 3 * (Q.w[p.id] || 0) + (Q.seen[p.id] ? 0 : 1.5));
  for (let t = 0; t < 30; t++) {
    let x = Math.random() * wt.reduce((s, w) => s + w, 0), i = 0;
    while (x > wt[i]) { x -= wt[i]; i++; }
    const p = pool[Math.min(i, pool.length - 1)];
    if (L.qc && L.qc.id === p.id && pool.length > 1) continue;
    const c = qzCase(p); if (!c) continue;
    const others = LAB_P.filter((o) => o.id !== p.id && !c.near.has(o.id));
    const same = shuffle(others.filter((o) => o.area === p.area)).slice(0, 2);
    const rest = shuffle(others.filter((o) => !same.includes(o))).slice(0, 3 - same.length);
    L.qc = { id: p.id, m: c.m, opts: shuffle([p.id, ...same.map((o) => o.id), ...rest.map((o) => o.id)]), ans: null };
    save(false); return;
  }
}
function labQuiz() {
  const L = LB(), Q = L.qz;
  if (!L.qc || !LAB_PBY[L.qc.id]) qzNew();
  const c = L.qc, p = LAB_PBY[c.id], done = !!c.ans;
  const pct = Q.n ? Math.round(100 * Q.ok / Q.n) : 0;
  let html = `<div class="qz-stats"><div><b>${Q.ok}/${Q.n}</b><small>tačno${Q.n ? ' · ' + pct + ' %' : ''}</small></div><div><b>${Q.st}</b><small>niz</small></div><div><b>${Q.best}</b><small>najbolji niz</small></div>
      <div><b>${Object.keys(Q.seen).length}/${LAB_P.length}</b><small>obrađeno</small></div></div>
    <div class="chips lab-chips">${['sve', ...LAB_AREAS].map((a) => `<button class="chip ${L.qa === a ? 'on' : ''}" data-lab="qa" data-v="${esc(a)}">${a === 'sve' ? 'Sve oblasti' : esc(a)}</button>`).join('')}</div>
    <div class="qz-card"><div class="qz-q">🧪 Laboratorijski nalaz odrasle osobe:</div>
      <div class="qz-find">${Object.keys(c.m).sort((a, b) => LAB_GORD[a] - LAB_GORD[b]).map((k) => `<div class="qz-f ${c.m[k]}"><span>${esc(LAB_BY[k].name)} <small>${esc(LAB_BY[k].ab)}</small></span><b>${arw(k, c.m[k])} ${arwT(k, c.m[k])}</b></div>`).join('')}</div>
      <div class="qz-q">Koje je tumačenje najverovatnije?</div>
      <div class="qz-opts">${c.opts.map((id) => {
        const cls = !done ? '' : id === c.id ? 'right' : id === c.ans ? 'wrong' : 'dim';
        return `<button class="qz-o ${cls}" data-lab="ans" data-id="${id}" ${done ? 'disabled' : ''}>${esc(LAB_PBY[id].name)}</button>`;
      }).join('')}</div></div>`;
  if (done) {
    const ok = c.ans === c.id;
    html += `<div class="qz-res ${ok ? 'ok' : 'bad'}"><b>${ok ? '✅ Tačno!' : '❌ Netačno'}</b> ${ok ? '' : `Tačan odgovor: <b>${esc(p.name)}</b>`}</div>`;
    if (!ok) {
      const w = LAB_PBY[c.ans], why = Object.entries(w.n).map(([k, v]) => {
        const got = c.m[k];
        return `<li><b>${esc(LAB_BY[k].ab)}</b> – za ovaj obrazac ključno ${wantTxt(v, k)}, ${got ? (okv(v, got) ? `u nalazu ${arw(k, got)} ✓` : `a u nalazu je ${arw(k, got)} ✗`) : 'a nije ni mereno'}</li>`;
      }).join('');
      html += `<div class="qz-why"><b>Zašto nije „${esc(w.name)}”?</b><ul class="lab-ul">${why}</ul></div>`;
    }
    html += `<div class="qz-ex"><h4>${esc(p.name)} <small>${esc(p.area)}</small></h4>${labDetailHtml(p)}</div>
      <button class="btn primary qz-next" data-lab="next">Sledeći slučaj ›</button>`;
  }
  html += `<div class="qz-foot">${Q.n ? '<button class="btn small" data-lab="qreset">Poništi statistiku</button>' : ''}<small>Slučajevi se sastavljaju iz obrazaca u priručniku; češće se ponavljaju oni koje si pogrešio.</small></div>`;
  return html;
}

// ================================================================ PRIRUČNIK
function labBook() {
  const L = LB(), q = fold(L.pq || '').trim();
  let html = `<div class="chips lab-chips">${[['sch', '📊 Šeme'], ['obr', 'Laboratorijski obrasci'], ['sta', 'Stanja po simptomima'], ['ana', 'Analize'], ['izv', 'Metodologija i izvori']].map(([k, v]) => `<button class="chip ${L.pg === k ? 'on' : ''}" data-lab="pg" data-v="${k}">${v}</button>`).join('')}</div>`;
  if (L.pg !== 'izv') html += `<input class="input" id="labPQ" placeholder="🔍 Traži ${L.pg === 'ana' ? 'analizu' : L.pg === 'sch' ? 'šemu ili analizu' : 'bolest ili stanje'}" value="${esc(L.pq || '')}" autocomplete="off">`;
  html += `<div id="labBook">${labBookList()}</div>`;
  return html;
}
function labBookList() {
  const L = LB(), q = fold(L.pq || '').trim();
  if (L.pg === 'izv') return labMethod();
  if (L.pg === 'sch' && typeof SCH !== 'undefined') return schList(q);
  if (L.pg === 'sta' && typeof SYM_COND !== 'undefined') {
    const list = SYM_COND.filter((c) => !q || fold(c.name + ' ' + c.area + ' ' + c.d).includes(q)), areas = [...new Set(list.map((c) => c.area))].sort();
    return areas.map((ar) => `<div class="lab-gh">${esc(ar)}</div>` + list.filter((c) => c.area === ar).map((c) => `<button class="bk-row" data-sym="cond" data-id="${c.id}"><span><b>${esc(c.name)}${c.u === 2 ? ' ⚠️' : ''}</b><small>${c.k.map((x) => esc(SYM_BY[x].name)).join(' · ')}</small></span><em>›</em></button>`).join('')).join('') || '<p class="meta" style="text-align:center;padding:20px">Nema rezultata</p>';
  }
  if (L.pg === 'ana') {
    const list = LAB_A.map((a) => LAB_BY[a[0]]).filter((a) => !q || labHay(a).includes(q));
    let html = '', last = '';
    for (const a of list) {
      if (!q && a.grp !== last) { last = a.grp; html += `<div class="lab-gh">${esc(LAB_GROUPS.find((g) => g[0] === a.grp)[1])}</div>`; }
      html += `<details class="lab-res bk"><summary><span class="lab-rt"><b>${esc(a.name)} <span class="lab-ab">${esc(a.ab)}</span></b><small>${esc(a.ref)}</small></span></summary><div class="lab-rb">${labAnaHtml(a)}</div></details>`;
    }
    return html || '<p class="meta" style="text-align:center;padding:20px">Nema rezultata</p>';
  }
  const list = LAB_P.filter((p) => !q || fold(p.name + ' ' + p.area + ' ' + p.pf).includes(q));
  let html = '';
  for (const area of LAB_AREAS) {
    const ps = list.filter((p) => p.area === area); if (!ps.length) continue;
    html += `<div class="lab-gh">${esc(area)}</div>` + ps.map((p) => `<button class="bk-row" data-lab="pat" data-id="${p.id}"><span><b>${esc(p.name)}</b><small>${Object.entries(p.n).map(([k, v]) => esc(LAB_BY[k].ab) + ' ' + wantTxt(v, k)).join(' · ')}</small></span>${L.qz.w[p.id] ? '<i class="bk-w" title="pogrešeno u kvizu">!</i>' : ''}<em>›</em></button>`).join('');
  }
  return html || '<p class="meta" style="text-align:center;padding:20px">Nema rezultata</p>';
}
function labPattern(id) {
  const p = LAB_PBY[id]; if (!p) return;
  labSheetOpen(`<h3>${esc(p.name)}</h3><p class="meta" style="margin:-4px 0 8px">${esc(p.area)}</p>${labDetailHtml(p, { srcOpen: true })}
    <button class="btn" style="margin-top:12px" data-lab="try" data-id="${p.id}">🧪 Isprobaj u tumačenju</button>`);
}
function labMethod() {
  return `<div class="lab-meth">
    <h4>Kako alat radi</h4>
    <p>Svaki obrazac ima <b>ključne nalaze</b> (★, težina 2) i <b>prateće nalaze</b> (težina 1). Obrazac se prikazuje samo ako je prisutno najmanje dva ključna nalaza (ili jedini ključni) i nijedan ključni nije u suprotnosti. Redosled se određuje udelom prisutnih ključnih nalaza, a zatim zbirom težina (podudarni +, suprotni −).</p>
    <p>Traka uz obrazac pokazuje <b>stepen podudarnosti</b> – to je heuristika, a ne statistička verovatnoća bolesti. Ne uzima u obzir prevalenciju, kliničku sliku, stepen odstupanja, godine ni pol.</p>
    ${typeof SYM_COND !== 'undefined' ? `<h4>Simptomi → stanja</h4>
    <p>Svako stanje ima <b>ključne</b> (★) i <b>prateće</b> simptome. Stanje se prikazuje ako je prisutan bar jedan ključni simptom. Ocena = 60 % „uklapanje” (65 % udeo ključnih + 35 % prateći, do 3) + 40 % „objašnjenje” (koliki deo čekiranih simptoma stanje pokriva). Preporučene analize su zbir analiza za vodeća stanja (do 5, sa ocenom ≥ 60 % najboljeg), sortirane po tome koliko ih stanja traži. Hitni simptomi (⚠️) i hitna stanja uvek se ističu.</p>
    <p>${SYMS.length} simptoma i ${SYM_COND.length} stanja; uz svako stanje navedena je smernica ili pregledni rad.</p>
    <h4>Opšti izvori za simptome</h4><ol class="lab-ol">${SYM_SRC_GEN.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
    <h4>Sadržaj</h4>
    <p>${LAB_A.length} analiza i ${LAB_P.length} obrazaca. Dijagnostički kriterijumi i granične vrednosti preuzeti su iz važećih međunarodnih smernica (SZO, ESC, KDIGO, ADA, EASL, ACG, ATA/ETA, ISTH, IMWG, ERC i dr.) i preglednih radova; izvor je naveden uz svaki obrazac. Poslednji pregled: ${LAB_REF_DATE}.</p>
    <h4>Ograničenja</h4>
    <ul class="lab-ul"><li>Referentni opsezi su orijentacioni (odrasli) – razlikuju se po laboratoriji, metodi, uzrastu, polu i trudnoći. Uvek koristiti opseg sa nalaza.</li>
    <li>Sadržaj nije recenziran kao klinički protokol; smernice se menjaju – granice proveriti u aktuelnoj verziji izvora.</li>
    <li>Alat je namenjen učenju i diferencijalnom razmišljanju, ne donošenju odluka o lečenju.</li></ul>
    <h4>Opšti izvori</h4><ol class="lab-ol">${LAB_GEN_SRC.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    <p class="meta">Ukupno ${new Set(Object.values(LAB_REF).flatMap((r) => r.src)).size} jedinstvenih referenci uz obrasce.</p></div>`;
}

// opis jedne analize (priručnik, simptomi)
function labAnaHtml(a, v) {
  const inP = LAB_P.filter((p) => p.n[a.id] || p.o[a.id]);
  const inS = typeof SYM_COND !== 'undefined' ? SYM_COND.filter((c) => c.labs.includes(a.id)) : [];
  return `${typeof labInfoHtml === 'function' ? labInfoHtml(a, v) : ''}<div class="lab-pf"><b><span class="lab-chip h">${a.q ? '+' : '↑'}</span> ${a.q ? 'Svi uzroci – pozitivan' : 'Svi uzroci – povišen'}</b><p>${esc(a.hi)}</p></div>
    ${a.lo && !(a.q && /nema kliničkog/.test(a.lo)) ? `<div class="lab-pf"><b><span class="lab-chip l">${a.q ? '−' : '↓'}</span> ${a.q ? 'Negativan' : 'Svi uzroci – snižen'}</b><p>${esc(a.lo)}</p></div>` : ''}
    ${inP.length ? `<div class="lab-pf"><b>Deo obrazaca</b><p>${inP.map((p) => `<button class="lab-link" data-lab="pat" data-id="${p.id}">${esc(p.name)}${p.n[a.id] ? ' ★' : ''}</button>`).join('')}</p></div>` : ''}
    ${typeof SCH !== 'undefined' ? schLinks(schFor(a.id)) : ''}
    ${inS.length ? `<div class="lab-pf"><b>Preporučuje se kod</b><p class="meta">${inS.map((c) => esc(c.name)).join(' · ')}</p></div>` : ''}`;
}

// ================================================================ ekran
// u samostalnoj aplikaciji delove bira donja navigacija
function renderLab() {
  const L = LB(), T = typeof tumView !== 'undefined', f = { sim: typeof symTab !== 'undefined' ? symTab : null, tum: T ? tumView : labTum, uci: T ? uciView : labQuiz, pri: labBook }[L.sub];
  $('#view').innerHTML = f ? f() : labTum();
  if (typeof afterRender !== 'undefined') afterRender();
}
function labTileHtml() {
  const L = LB(), Q = L.qz, cnt = Object.keys(L.m).length;
  return `<button class="tile t-lab" data-home="lab"><small>🧪 Laboratorija</small><b class="t-title">Tumačenje analiza</b>
    <div class="t-row"><span>${cnt ? `${cnt} označeno u nalazu` : Q.n ? `Kviz: ${Q.ok}/${Q.n} tačno` : 'Tumačenje · učenje · priručnik'}</span><span class="t-cta">Otvori</span></div></button>`;
}

// ---------------- događaji (bez ponovnog crtanja celog ekrana gde nije potrebno)
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lab]'); if (!b || tab !== 'lab' || b.closest('#sheet')) return;
  const L = LB(), a = b.dataset.lab;
  if (a === 'set') {
    const id = b.dataset.id; if (L.m[id] === b.dataset.v) delete L.m[id]; else L.m[id] = b.dataset.v;
    save(false); haptic(8);
    const row = b.closest('.lab-row'); if (row) row.outerHTML = labRow(LAB_BY[id]);
    if (L.g === 'oznaceno' && !L.m[id]) $('#labList').innerHTML = labList();
    $('#labBar').innerHTML = labBar(); return;
  }
  if (a === 'sub') { L.sub = b.dataset.v; save(false); render(); return window.scrollTo(0, 0); }
  if (a === 'grp') { L.g = b.dataset.v; save(false); return render(); }
  if (a === 'clear') { if (!confirm('Obrisati sve označene analize?')) return; L.m = {}; save(false); return render(); }
  if (a === 'show') return labSheet();
  if (a === 'qa') { L.qa = b.dataset.v; L.qc = null; save(false); return render(); }
  if (a === 'ans') {
    const c = L.qc; if (!c || c.ans) return;
    c.ans = b.dataset.id; const Q = L.qz, ok = c.ans === c.id;
    Q.n++; Q.seen[c.id] = 1;
    if (ok) { Q.ok++; Q.st++; Q.best = Math.max(Q.best, Q.st); if (Q.w[c.id]) Q.w[c.id] = Math.max(0, Q.w[c.id] - 1) || undefined; }
    else { Q.st = 0; Q.w[c.id] = (Q.w[c.id] || 0) + 1; }
    Q.w = JSON.parse(JSON.stringify(Q.w));
    haptic(ok ? 10 : [30, 40, 30]); save(false); render();
    const r = $('.qz-res'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  if (a === 'next') { qzNew(); render(); return window.scrollTo(0, 0); }
  if (a === 'qreset') { if (!confirm('Poništiti statistiku kviza?')) return; L.qz = { ok: 0, n: 0, st: 0, best: 0, w: {}, seen: {} }; save(false); return render(); }
  if (a === 'pg') { L.pg = b.dataset.v; L.pq = ''; save(false); return render(); }
  if (a === 'pat') return labPattern(b.dataset.id);
  if (a === 'sch') return schOpen(b.dataset.id);
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'labQ') { LB().q = e.target.value; $('#labList').innerHTML = labList(); }
  if (e.target.id === 'labPQ') { LB().pq = e.target.value; $('#labBook').innerHTML = labBookList(); }
});
