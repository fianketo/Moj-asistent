/* Simptomi: čekiranje simptoma → moguća stanja (po podudarnosti) → preporučene analize. */
'use strict';
const SYM_BY = Object.fromEntries(SYMS.map((s) => [s[0], { id: s[0], grp: s[1], name: s[2], al: s[3] || '', red: !!s[4] }]));
const SYMC_BY = Object.fromEntries(SYM_COND.map((c) => [c.id, c]));
const SYM_U = [['', ''], ['u1', 'Pregled istog dana'], ['u2', 'HITNO']];

// rangiranje: udeo ključnih simptoma + prateći simptomi + koliki deo čekiranih simptoma stanje objašnjava
function symMatch(sel, sx) {
  const S1 = new Set(sel), n = sel.length, out = [];
  if (!n) return out;
  for (const c of SYM_COND) {
    if (c.sx && sx && c.sx !== sx) continue;
    const kh = c.k.filter((x) => S1.has(x)), sh = c.s.filter((x) => S1.has(x));
    if (!kh.length) continue;
    const fit = 0.65 * kh.length / c.k.length + 0.35 * Math.min(1, sh.length / 3);
    const expl = (kh.length + sh.length) / n;
    const score = 0.6 * fit + 0.4 * expl;
    out.push({ c, kh, sh, score, pct: Math.max(5, Math.round(100 * score)) });
  }
  return out.sort((a, b) => b.score - a.score || (b.c.u || 0) - (a.c.u || 0));
}
// zbirne analize iz vodećih stanja (redosled: koliko stanja ih traži, pa redosled u bazi)
function symLabs(res) {
  if (!res.length) return [];
  const top = res.filter((r, i) => i < 5 && r.score >= res[0].score * 0.6), cnt = {};
  for (const r of top) for (const id of r.c.labs) if (LAB_BY[id]) (cnt[id] = cnt[id] || []).push(r.c.name);
  return Object.entries(cnt).sort((a, b) => b[1].length - a[1].length || LAB_GORD[a[0]] - LAB_GORD[b[0]]).map(([id, by]) => ({ id, by }));
}

const symChip = (s, on) => `<button class="sym-c ${on ? 'on' : ''} ${s.red ? 'red' : ''}" data-sym="t" data-id="${s.id}">${s.red ? '⚠️ ' : ''}${esc(s.name)}</button>`;
function symList() {
  const L = LB(), q = fold(L.syq || '').trim();
  if (q) {
    // svaka reč upita treba da se poklopi bar po korenu (zeludcu → zelud…)
    const ws = q.split(/\s+/).map((w) => (w.length > 5 ? w.slice(0, w.length - 2) : w));
    const list = SYMS.map((s) => SYM_BY[s[0]]).filter((s) => { const h = fold(s.name + ' ' + s.al); return ws.every((w) => h.includes(w)); });
    return list.length ? `<div class="sym-w">${list.map((s) => symChip(s, L.sy[s.id])).join('')}</div>` : '<p class="meta" style="text-align:center;padding:20px">Nema takvog simptoma</p>';
  }
  return SYM_GROUPS.map(([g, name]) => `<div class="lab-gh">${esc(name)}</div><div class="sym-w">${SYMS.filter((s) => s[1] === g).map((s) => symChip(SYM_BY[s[0]], L.sy[s[0]])).join('')}</div>`).join('');
}
// plutajuće dugme iznad donje navigacije – vidi se dok se skroluje lista simptoma
function symBar() {
  const L = LB(), sel = Object.keys(L.sy);
  if (!sel.length) return '';
  const res = symMatch(sel, L.sx), top = res[0], red = sel.some((k) => SYM_BY[k].red) || res.slice(0, 3).some((r) => r.c.u === 2);
  return `<button class="sym-fab ${red ? 'alarm' : ''}" data-sym="show"><span class="lab-cnt">${sel.length}</span>
    <span class="sym-ft"><b>Moguća stanja ›</b><small>${red ? '⚠️ ' : ''}${top ? esc(top.c.name) : 'nema podudaranja'}</small></span></button>`;
}
function symTab() {
  const L = LB(), cnt = Object.keys(L.sy).length;
  const seg = `<div class="seg bd-seg">${[['lista', '☑️ Lista simptoma'], ['telo', '🧍 Mapa tela – bol']].map(([k, v]) => `<button class="${(L.symv || 'lista') === k ? 'on' : ''}" data-sym="v" data-v="${k}">${v}</button>`).join('')}</div>`;
  if (L.symv === 'telo' && typeof bodyView === 'function') return seg + bodyView() + `<div id="symBar">${symBar()}</div>`;
  return seg + `<div class="lab-head"><div><small>Čekiraj simptome → moguća stanja i koje analize uraditi</small></div>${cnt ? '<button class="btn small" data-sym="clear">Obriši</button>' : ''}</div>
    <div class="chips lab-chips">${[['', 'Pol: svi'], ['z', 'Žena'], ['m', 'Muškarac']].map(([k, v]) => `<button class="chip ${L.sx === k ? 'on' : ''}" data-sym="sx" data-v="${k}">${v}</button>`).join('')}</div>
    <input class="input" id="symQ" placeholder="🔍 Traži simptom (npr. proliv, noge, žutica)" value="${esc(L.syq || '')}" autocomplete="off">
    ${cnt ? `<div class="sym-sel">${Object.keys(L.sy).map((k) => `<button class="sym-c on" data-sym="t" data-id="${k}">${esc(SYM_BY[k].name)} ✕</button>`).join('')}</div>` : ''}
    <div id="symList">${symList()}</div>
    <div id="symBar">${symBar()}</div>`;
}

function symSheetOpen(html) {
  openSheet(`<div class="lab-sh sym-sh">${html}<div class="foot"><button class="btn" data-sym="close">Zatvori</button></div></div>`, (sh) => {
    sh.classList.add('full');
    sh.querySelector('.sym-sh').addEventListener('click', symSheetClick);
  });
  const prev = window.onSheetClose; window.onSheetClose = () => { $('#sheet').classList.remove('full'); window.onSheetClose = prev; };
}
function symSheetClick(e) {
  const b = e.target.closest('[data-sym],[data-lab]'); if (!b) return;
  const a = b.dataset.sym || b.dataset.lab, L = LB();
  if (a === 'close') return closeSheet();
  if (a === 'back') return symSheet();
  if (a === 'ana') return symAna(b.dataset.id);
  if (a === 'pat') { closeSheet(); return labPattern(b.dataset.id); }
  if (a === 'cond') return symCond(b.dataset.id);
  if (a === 'sch') return schOpen(b.dataset.id);
  if (a === 'totum') {
    L.pick = symLabs(symMatch(Object.keys(L.sy), L.sx)).map((x) => x.id); L.g = 'pick'; L.q = ''; L.sub = 'tum';
    save(false); closeSheet(); render(); window.scrollTo(0, 0);
  }
}
const symLabChip = (id, extra = '') => `<button class="lab-chip sym-lc" data-sym="ana" data-id="${id}" title="${esc(LAB_BY[id].name)}">${esc(LAB_BY[id].ab)}${extra}</button>`;
function symCondBody(c, r) {
  const miss = c.k.filter((x) => !r || !r.kh.includes(x)), also = c.s.filter((x) => !r || !r.sh.includes(x));
  return `${r ? `<div class="lab-why"><span>U prilog:</span> ${[...r.kh.map((x) => `<span class="lab-chip ok">${esc(SYM_BY[x].name)} ★</span>`), ...r.sh.map((x) => `<span class="lab-chip ok">${esc(SYM_BY[x].name)}</span>`)].join('')}</div>` : ''}
    ${miss.length ? `<div class="lab-why"><span>${r ? 'Proveriti' : 'Ključni'}:</span> ${miss.map((x) => `<span class="lab-chip miss">${esc(SYM_BY[x].name)} ★</span>`).join('')}</div>` : ''}
    ${also.length ? `<div class="lab-why"><span>Često i:</span> ${also.map((x) => `<span class="lab-chip miss">${esc(SYM_BY[x].name)}</span>`).join('')}</div>` : ''}
    <div class="lab-pf"><b>📋 O stanju</b><p>${esc(c.d)}</p></div>
    <div class="lab-pf"><b>🧪 Laboratorija</b><div class="sym-labs">${c.labs.filter((id) => LAB_BY[id]).map((id) => symLabChip(id)).join('')}</div><p>${esc(c.lw)}</p></div>
    <div class="lab-pf"><b>🩻 Ostala dijagnostika</b><p>${esc(c.dx)}</p></div>
    ${c.pat && LAB_PBY[c.pat] ? `<button class="lab-link" data-sym="pat" data-id="${c.pat}">📖 Laboratorijski obrazac: ${esc(LAB_PBY[c.pat].name)} ›</button>` : ''}
    <details class="lab-src"><summary>📚 Literatura (${c.src.length})</summary><ol>${c.src.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></details>`;
}
const symUBadge = (c) => (c.u ? `<span class="sym-u ${SYM_U[c.u][0]}">${SYM_U[c.u][1]}</span>` : '');
function symSheet() {
  const L = LB(), sel = Object.keys(L.sy), res = symMatch(sel, L.sx), labs = symLabs(res);
  const redS = sel.filter((k) => SYM_BY[k].red), redC = res.slice(0, 5).filter((r) => r.c.u === 2);
  let html = `<h3>Moguća stanja</h3><div class="lab-sel">${sel.map((k) => `<span class="lab-chip">${esc(SYM_BY[k].name)}</span>`).join('')}</div>`;
  if (redS.length || redC.length) html += `<div class="sym-alarm"><b>⚠️ Znaci za hitnu procenu</b><p>${redS.length ? 'Simptomi: ' + redS.map((k) => esc(SYM_BY[k].name)).join(', ') + '. ' : ''}${redC.length ? 'Među verovatnim stanjima je i hitno: ' + redC.map((r) => esc(r.c.name)).join(', ') + '. ' : ''}Ne čekati laboratoriju – hitna pomoć 194 ili najbliža urgentna služba.</p></div>`;
  if (!res.length) html += '<div class="lab-note">Nijedno stanje iz baze nema ključni simptom među čekiranim. Dodaj još simptoma ili pogledaj priručnik.</div>';
  res.slice(0, 8).forEach((r, i) => {
    html += `<details class="lab-res" ${i === 0 ? 'open' : ''}><summary><span class="lab-rank">${i + 1}</span><span class="lab-rt"><b>${esc(r.c.name)} ${symUBadge(r.c)}</b><small>${esc(r.c.area)} · ključni ${r.kh.length}/${r.c.k.length}</small></span>
      <span class="lab-meter"><i style="width:${r.pct}%"></i></span></summary><div class="lab-rb">${symCondBody(r.c, r)}</div></details>`;
  });
  if (labs.length) {
    html += `<div class="lab-sec">Preporučene analize (zbirno za vodeća stanja)</div>
      <div class="sym-labs">${labs.map((x) => symLabChip(x.id, x.by.length > 1 ? ` <small>×${x.by.length}</small>` : '')).join('')}</div>
      <p class="meta" style="margin:4px 2px">Dodirni analizu za opis · ×N = potrebna za više mogućih stanja</p>
      <button class="btn primary" style="width:100%;margin-top:8px" data-sym="totum">🔬 Unesi rezultate ovih analiza ›</button>`;
  }
  html += `<p class="h-note">⚕️ Edukativni alat: rang je heuristika podudarnosti simptoma (bez prevalencije, godina, trajanja, pregleda), a ne verovatnoća bolesti. Ne zamenjuje anamnezu, klinički pregled ni lekara. Kod hitnih znakova – 194.</p>`;
  symSheetOpen(html);
}
function symAna(id) {
  const a = LAB_BY[id]; if (!a) return;
  symSheetOpen(`<button class="lab-link" data-sym="back">‹ Nazad na moguća stanja</button><h3>${esc(a.name)} <span class="lab-ab">${esc(a.ab)}</span></h3><p class="meta" style="margin:-4px 0 8px">Ref. ${esc(a.ref)}</p>${labAnaHtml(a)}`);
}
function symCond(id) {
  const c = SYMC_BY[id]; if (!c) return;
  symSheetOpen(`<h3>${esc(c.name)} ${symUBadge(c)}</h3><p class="meta" style="margin:-4px 0 8px">${esc(c.area)}</p>${symCondBody(c, null)}`);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-sym]'); if (!b || b.closest('#sheet')) return;
  const L = LB(), a = b.dataset.sym;
  if (a === 't') {
    const id = b.dataset.id; if (L.sy[id]) delete L.sy[id]; else L.sy[id] = 1;
    save(false); haptic(8);
    const y = window.scrollY; render(); window.scrollTo(0, y); return;
  }
  if (a === 'v') { L.symv = b.dataset.v; save(false); render(); return window.scrollTo(0, 0); }
  if (a === 'sx') { L.sx = b.dataset.v; save(false); return render(); }
  if (a === 'clear') { L.sy = {}; save(false); return render(); }
  if (a === 'show') return symSheet();
  if (a === 'cond') return symCond(b.dataset.id);
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'symQ') { LB().syq = e.target.value; $('#symList').innerHTML = symList(); }
});
