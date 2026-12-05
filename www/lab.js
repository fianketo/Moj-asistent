/* Zdravlje → Analize: označi ↓ / N / ↑ za analize, aplikacija predlaže moguća tumačenja (obrasce),
 * patofiziologiju i dalju dijagnostiku. Prototip – pomoćno edukativno sredstvo, ne zamenjuje kliničku procenu. */
'use strict';
const LB = () => (S.lab = Object.assign({ m: {}, g: 'sve', q: '' }, S.lab || {}));
const LAB_BY = Object.fromEntries(LAB_A.map((a) => [a[0], { id: a[0], grp: a[1], name: a[2], ab: a[3], ref: a[4], hi: a[5], lo: a[6] }]));
const ARW = { h: '↑', l: '↓', n: 'N' };
const okv = (want, got) => (Array.isArray(want) ? want.includes(got) : want === got);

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

function labRow(a) {
  const v = LB().m[a.id] || '';
  return `<div class="lab-row ${v ? 'set ' + v : ''}" data-lab-row="${a.id}">
    <div class="lab-nm"><b>${esc(a.name)}</b> <span class="lab-ab">${esc(a.ab)}</span><small>${esc(a.ref)}</small></div>
    <div class="lab-tri">${['l', 'n', 'h'].map((x) => `<button class="${v === x ? 'on ' + x : ''}" data-lab="set" data-id="${a.id}" data-v="${x}" aria-label="${x === 'l' ? 'sniženo' : x === 'h' ? 'povišeno' : 'normalno'}">${ARW[x]}</button>`).join('')}</div></div>`;
}
function labList() {
  const L = LB(), q = fold(L.q || '').trim();
  const list = LAB_A.map((a) => LAB_BY[a[0]]).filter((a) => (L.g === 'sve' || (L.g === 'oznaceno' ? L.m[a.id] : a.grp === L.g)) && (!q || fold(a.name + ' ' + a.ab).includes(q)));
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
function hAnalize() {
  const L = LB(), cnt = Object.keys(L.m).length;
  return `<div class="lab-head"><div><b>🧪 Tumačenje analiza</b><small>Odrasli · orijentacione referentne vrednosti</small></div>${cnt ? '<button class="btn small" data-lab="clear">Obriši</button>' : ''}</div>
    <input class="input" id="labQ" placeholder="🔍 Traži analizu (npr. feritin, ALT, TSH)" value="${esc(L.q || '')}" autocomplete="off">
    <div class="chips lab-chips">${[['sve', 'Sve'], ['oznaceno', `Označeno${cnt ? ' (' + cnt + ')' : ''}`], ...LAB_GROUPS].map(([k, v]) => `<button class="chip ${L.g === k ? 'on' : ''}" data-lab="grp" data-v="${k}">${esc(v)}</button>`).join('')}</div>
    <div id="labList">${labList()}</div>
    <div id="labBar">${labBar()}</div>`;
}

// ---------------- tumačenje (prozor)
function labSheet() {
  const m = LB().m, ids = Object.keys(m), dev = ids.filter((k) => m[k] !== 'n'), res = labMatch(m);
  const chip = (k, v, cls = '') => `<span class="lab-chip ${cls} ${v || ''}">${esc(LAB_BY[k].ab)} ${v ? ARW[v] : ''}</span>`;
  const wantTxt = (w) => (Array.isArray(w) ? w.map((x) => ARW[x]).join('/') : ARW[w]);
  let html = `<div class="lab-sh"><h3>Tumačenje nalaza</h3>
    <div class="lab-sel">${ids.map((k) => chip(k, m[k])).join('')}</div>`;
  if (!dev.length) {
    html += `<div class="lab-ok">✅ <b>Sve označene vrednosti su u referentnim granicama.</b><br><small>Normalan nalaz ne isključuje bolest koju ove analize ne pokrivaju – tumačiti uz kliničku sliku.</small></div>`;
  }
  if (res.length) {
    html += '<div class="lab-sec">Moguća tumačenja</div>';
    res.slice(0, 6).forEach((r, i) => {
      const ok = r.rows.filter((x) => x.st === 'ok'), miss = r.rows.filter((x) => x.st === 'miss'), bad = r.rows.filter((x) => x.st === 'bad');
      html += `<details class="lab-res" ${i === 0 ? 'open' : ''}><summary><span class="lab-rank">${i + 1}</span><span class="lab-rt"><b>${esc(r.p.name)}</b><small>${esc(r.p.area)} · ključni ${r.nHit}/${r.nCnt}</small></span>
          <span class="lab-meter"><i style="width:${r.pct}%"></i></span></summary>
        <div class="lab-rb">
          <div class="lab-why"><span>U prilog:</span> ${ok.map((x) => chip(x.k, x.got, 'ok')).join('')}</div>
          ${bad.length ? `<div class="lab-why"><span>Protiv:</span> ${bad.map((x) => chip(x.k, x.got, 'bad')).join('')}</div>` : ''}
          ${miss.length ? `<div class="lab-why"><span>Proveriti:</span> ${miss.map((x) => `<span class="lab-chip miss">${esc(LAB_BY[x.k].ab)} ${wantTxt(x.want)}${x.need ? ' ★' : ''}</span>`).join('')}</div>` : ''}
          <div class="lab-pf"><b>Patofiziologija</b><p>${esc(r.p.pf)}</p></div>
          <div class="lab-pf"><b>Dalje</b><p>${esc(r.p.next)}</p></div>
        </div></details>`;
    });
    if (res.some((r) => r.rows.some((x) => x.st === 'miss' && x.need))) html += '<p class="meta" style="margin:4px 2px">★ ključna analiza za taj obrazac koja još nije uneta</p>';
  } else if (dev.length) {
    html += `<div class="lab-note">Nijedan obrazac ne odgovara dovoljno – pogledaj pojedinačna odstupanja ispod. Za pouzdanije tumačenje unesi i povezane analize (npr. uz Hb: MCV, feritin, retikulocite; uz ALT: AST, GGT, ALP, bilirubin).</div>`;
  }
  if (dev.length) {
    html += '<div class="lab-sec">Pojedinačni nalazi – mogući uzroci</div>';
    for (const k of dev) {
      const a = LAB_BY[k], v = m[k];
      html += `<div class="lab-one"><div class="lab-oh">${chip(k, v)} <b>${esc(a.name)}</b><small>${esc(a.ref)}</small></div><p>${esc(v === 'h' ? a.hi : a.lo)}</p></div>`;
    }
    if (dev.length === 1) html += `<div class="lab-note">${esc(LAB_MILD)}</div>`;
  }
  html += `<p class="h-note">⚕️ Prototip za pomoć u razmišljanju (diferencijalna dijagnoza) – ne zamenjuje kliničku procenu, anamnezu i pregled. Referentne vrednosti su orijentacione; uvek koristiti opseg laboratorije sa nalaza. Hitna stanja (K > 6,0, Na < 120, Ca > 3,5, Tr < 20, Neu < 0,5, troponin u porastu, laktat > 4) zahtevaju hitnu reakciju bez obzira na ovaj prikaz.</p>
    <div class="foot"><button class="btn" data-lab="close">Zatvori</button></div></div>`;
  openSheet(html, () => { $('#sheet').classList.add('full'); $('#sheet').querySelector('.lab-sh').addEventListener('click', (e) => { if (e.target.closest('[data-lab="close"]')) closeSheet(); }); });
  const prev = window.onSheetClose; window.onSheetClose = () => { $('#sheet').classList.remove('full'); window.onSheetClose = prev; };
}

// ---------------- događaji (bez ponovnog crtanja celog ekrana – lista ostaje na mestu)
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lab]'); if (!b || !$('#labList') || b.closest('#sheet')) return;
  const L = LB(), a = b.dataset.lab;
  if (a === 'set') {
    const id = b.dataset.id; if (L.m[id] === b.dataset.v) delete L.m[id]; else L.m[id] = b.dataset.v;
    save(false); haptic(8);
    const row = b.closest('.lab-row'); if (row) row.outerHTML = labRow(LAB_BY[id]);
    if (L.g === 'oznaceno' && !L.m[id]) $('#labList').innerHTML = labList();
    $('#labBar').innerHTML = labBar(); return;
  }
  if (a === 'grp') { L.g = b.dataset.v; save(false); return render(); }
  if (a === 'clear') { if (!confirm('Obrisati sve označene analize?')) return; L.m = {}; save(false); return render(); }
  if (a === 'show') return labSheet();
});
document.addEventListener('input', (e) => {
  if (e.target.id !== 'labQ') return;
  LB().q = e.target.value; $('#labList').innerHTML = labList();
});
