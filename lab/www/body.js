/* Mapa tela: dodir na deo tela → mogući uzroci bola i analize. */
'use strict';
// Silueta: leva polovina slike (od temena do međice), druga polovina je ogledalo; glatka kriva (Catmull-Rom)
const BODY_HALF = [[120, 6], [107, 9], [98, 19], [94, 34], [95, 50], [99, 63], [105, 72], [109, 79], [109, 88], [98, 94], [82, 98], [69, 104], [61, 114], [57, 128],
  [55, 148], [53, 168], [50, 188], [47, 204], [44, 224], [41, 244], [39, 256], [34, 264], [31, 278], [33, 292], [38, 299], [44, 297], [47, 286], [49, 272], [51, 260],
  [55, 240], [60, 218], [63, 202], [66, 184], [69, 160], [72, 140], [76, 130], [77, 150], [79, 175], [82, 198], [80, 222], [76, 248], [75, 272],
  [77, 300], [80, 330], [84, 360], [86, 382], [86, 400], [84, 422], [86, 446], [90, 468], [91, 476], [82, 485], [80, 494], [108, 496], [109, 485], [106, 474],
  [108, 448], [110, 420], [112, 398], [113, 376], [114, 342], [116, 312], [120, 302]];
function bodyPath() {
  if (bodyPath.d) return bodyPath.d;
  const h = BODY_HALF, p = [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [240 - x, y])], n = p.length;
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return (bodyPath.d = d + 'Z');
}
// anatomski detalji (samo crtež)
const BODY_DET_F = `<path d="M103 96 Q112 100 118 98 M137 96 Q128 100 122 98"/><path d="M82 120 Q96 146 118 140 M158 120 Q144 146 122 140"/>
  <path d="M120 150 V222" opacity=".45"/><path d="M90 168 Q104 182 120 176 Q136 182 150 168" opacity=".6"/>
  <circle cx="120" cy="232" r="2.2"/>
  <path d="M86 258 Q104 284 118 300 M154 258 Q136 284 122 300" opacity=".6"/>
  <path d="M90 382 Q99 376 108 382 Q99 400 90 382 M132 382 Q141 376 150 382 Q141 400 132 382" opacity=".7"/>
  <path d="M66 150 Q62 166 58 180 M174 150 Q178 166 182 180" opacity=".45"/>`;
const BODY_DET_B = `<path d="M120 84 V292" stroke-dasharray="3 4"/><path d="M90 110 Q100 140 112 132 M150 110 Q140 140 128 132"/>
  <path d="M90 202 Q105 212 120 206 Q135 212 150 202" opacity=".5"/><path d="M120 256 V300 M84 296 Q100 306 118 300 M156 296 Q140 306 122 300"/>
  <path d="M92 402 Q99 396 106 402 M134 402 Q141 396 148 402" opacity=".6"/><path d="M100 82 Q110 76 120 78 Q130 76 140 82" opacity=".5"/>`;
const BODY_SH_F = [
  ['glava', '<rect x="80" y="0" width="80" height="78"/>'],
  ['vrat', '<rect x="96" y="78" width="48" height="16"/>'],
  ['rame', '<circle cx="74" cy="112" r="17"/>'], ['rame', '<circle cx="166" cy="112" r="17"/>'],
  ['grudi_d', '<path d="M86 94 H108 V178 H77 V128 Z"/>'],
  ['grudi', '<rect x="108" y="94" width="24" height="84"/>'],
  ['grudi_l', '<path d="M132 94 H154 L163 128 V178 H132 Z"/>'],
  ['rgk', '<rect x="70" y="178" width="36" height="34"/>'], ['epig', '<rect x="106" y="178" width="28" height="34"/>'], ['lgk', '<rect x="134" y="178" width="36" height="34"/>'],
  ['pupak', '<rect x="70" y="212" width="100" height="32"/>'],
  ['rdk', '<rect x="70" y="244" width="36" height="28"/>'], ['suprap', '<rect x="106" y="244" width="28" height="28"/>'], ['ldk', '<rect x="134" y="244" width="36" height="28"/>'],
  ['kuk', '<rect x="66" y="272" width="36" height="30"/>'], ['kuk', '<rect x="138" y="272" width="36" height="30"/>'],
  ['prepone', '<rect x="102" y="272" width="36" height="30"/>'],
  ['sake', '<rect x="26" y="252" width="30" height="52"/>'], ['sake', '<rect x="184" y="252" width="30" height="52"/>'],
  ['koleno', '<rect x="78" y="370" width="40" height="32"/>'], ['koleno', '<rect x="122" y="370" width="40" height="32"/>'],
  ['list', '<rect x="78" y="402" width="40" height="68"/>'], ['list', '<rect x="122" y="402" width="40" height="68"/>'],
  ['stopalo', '<rect x="78" y="470" width="40" height="30"/>'], ['stopalo', '<rect x="122" y="470" width="40" height="30"/>'],
];
// pogled pozadi: leva strana osobe je levo na slici
const BODY_SH_B = [
  ['glava', '<rect x="80" y="0" width="80" height="66"/>'],
  ['potiljak', '<rect x="92" y="66" width="56" height="28"/>'],
  ['rame', '<circle cx="74" cy="112" r="17"/>'], ['rame', '<circle cx="166" cy="112" r="17"/>'],
  ['ledja', '<path d="M90 94 H150 L163 128 V170 H77 V128 Z"/>'],
  ['slabina_l', '<rect x="70" y="170" width="38" height="38"/>'], ['krsta', '<rect x="108" y="170" width="24" height="38"/>'], ['slabina_d', '<rect x="132" y="170" width="38" height="38"/>'],
  ['krsta', '<rect x="70" y="208" width="100" height="44"/>'],
  ['gluteus', '<rect x="66" y="252" width="108" height="118"/>'],
  ['sake', '<rect x="26" y="252" width="30" height="52"/>'], ['sake', '<rect x="184" y="252" width="30" height="52"/>'],
  ['koleno', '<rect x="78" y="370" width="40" height="32"/>'], ['koleno', '<rect x="122" y="370" width="40" height="32"/>'],
  ['list', '<rect x="78" y="402" width="40" height="68"/>'], ['list', '<rect x="122" y="402" width="40" height="68"/>'],
  ['stopalo', '<rect x="78" y="470" width="40" height="30"/>'], ['stopalo', '<rect x="122" y="470" width="40" height="30"/>'],
];

function bodySvg(side) {
  const L = LB(), sh = side === 'b' ? BODY_SH_B : BODY_SH_F, d = bodyPath();
  const [lt, rt] = side === 'b' ? ['L', 'D'] : ['D', 'L'];
  return `<svg class="bd-svg" viewBox="0 0 240 500" role="img" aria-label="Mapa tela ${side === 'b' ? 'pozadi' : 'spreda'}">
    <defs><clipPath id="bdClip"><path d="${d}"/></clipPath>
      <linearGradient id="bdSkin" x1="0" x2="1"><stop offset="0" class="bd-s1"/><stop offset=".5" class="bd-s2"/><stop offset="1" class="bd-s1"/></linearGradient></defs>
    <path class="bd-body" d="${d}"/>
    <g clip-path="url(#bdClip)">${sh.map(([id, s]) => `<g class="bd-r ${L.bdr === id ? 'on' : ''}" data-bd="r" data-id="${id}"><title>${esc(BODY_R[id].n)}</title>${s}</g>`).join('')}</g>
    <g class="bd-det">${side === 'b' ? BODY_DET_B : BODY_DET_F}</g>
    <path class="bd-out" d="${d}"/>
    <text x="10" y="150" class="bd-lr">${lt}</text><text x="230" y="150" class="bd-lr" text-anchor="end">${rt}</text>
  </svg>`;
}
function bodyView() {
  const L = LB(), side = L.bds || 'f';
  const ids = Object.keys(BODY_R).filter((id) => BODY_R[id].s === side || (side === 'b' && ['glava', 'rame', 'sake', 'koleno', 'list', 'stopalo'].includes(id)));
  return `<div class="chips lab-chips">${[['f', '🧍 Spreda'], ['b', '🔙 Pozadi']].map(([k, v]) => `<button class="chip ${side === k ? 'on' : ''}" data-bd="side" data-v="${k}">${v}</button>`).join('')}</div>
    <p class="meta bd-hint">Dodirni deo tela koji boli. D = desna, L = leva strana osobe.</p>
    <div class="bd-wrap">${bodySvg(side)}</div>
    <div class="sym-w bd-list">${ids.map((id) => `<button class="sym-c ${L.bdr === id ? 'on' : ''}" data-bd="r" data-id="${id}">${esc(BODY_R[id].n)}</button>`).join('')}
      <button class="sym-c" data-bd="r" data-id="_gen">🔄 ${esc(BODY_GEN.n)}</button></div>`;
}
const bodyReg = (id) => (id === '_gen' ? BODY_GEN : BODY_R[id]);
function bodyLabs(r) {
  const cnt = {};
  r.c.forEach((c) => c.l.forEach((id) => { if (LAB_BY[id]) cnt[id] = (cnt[id] || 0) + 1; }));
  return Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || LAB_GORD[a] - LAB_GORD[b]).map((id) => [id, cnt[id]]);
}
function bodySheet(id) {
  const r = bodyReg(id); if (!r) return;
  const labs = bodyLabs(r), cs = [...r.c].sort((a, b) => b.u - a.u);
  let h = `<h3>${esc(r.n)}</h3>
    <div class="lab-pf"><b>🫀 Šta je ispod i odakle bol dolazi</b><p>${esc(r.o)}</p></div>
    <div class="sym-alarm"><b>⚠️ Odmah hitna pomoć (194) ako</b><p>${esc(r.red)}</p></div>
    <div class="lab-sec">Mogući uzroci (${cs.length}) – prvo hitni</div>`;
  cs.forEach((c, i) => {
    h += `<details class="lab-res" ${i === 0 ? 'open' : ''}><summary><span class="lab-rank bd-u${c.u}">${i + 1}</span><span class="lab-rt"><b>${esc(c.n)} ${c.u ? `<span class="sym-u u${c.u}">${SYM_U[c.u][1]}</span>` : ''}</b></span></summary>
      <div class="lab-rb"><div class="lab-pf"><b>📋 Tipično</b><p>${esc(c.t)}</p></div>
      ${c.l.filter((x) => LAB_BY[x]).length ? `<div class="lab-pf"><b>🧪 Analize</b><div class="sym-labs">${c.l.filter((x) => LAB_BY[x]).map((x) => `<button class="lab-chip sym-lc" data-bd="ana" data-id="${x}">${esc(LAB_BY[x].ab)}</button>`).join('')}</div></div>` : '<p class="meta">Laboratorija ne pomaže u dijagnozi; potreban je klinički pregled ili snimanje.</p>'}
      ${c.k && SYMC_BY[c.k] ? `<button class="lab-link" data-bd="cond" data-id="${c.k}">📖 Više o stanju: ${esc(SYMC_BY[c.k].name)} ›</button>` : ''}</div></details>`;
  });
  if (labs.length) h += `<div class="lab-sec">Zbirno: analize za ovaj bol</div>
    <div class="sym-labs">${labs.map(([x, n]) => `<button class="lab-chip sym-lc" data-bd="ana" data-id="${x}">${esc(LAB_BY[x].ab)}${n > 1 ? ` <small>×${n}</small>` : ''}</button>`).join('')}</div>
    <p class="meta" style="margin:4px 2px">×N = analiza pomaže kod više mogućih uzroka. Dodirni analizu za opis.</p>
    <button class="btn primary" style="width:100%;margin-top:8px" data-bd="tum">🔬 Unesi rezultate ovih analiza ›</button>`;
  if (r.sy && r.sy.length) h += `<button class="btn" style="width:100%;margin-top:8px" data-bd="sy">☑️ Označi simptome ove regije u listi ›</button>`;
  h += `<p class="h-note">⚕️ Edukativni prikaz: redosled ide od hitnih ka planskim stanjima, a ne po verovatnoći. Ne zamenjuje pregled i lekara.</p>`;
  bodyOpen(h, id);
}
function bodyOpen(html, rid) {
  openSheet(`<div class="lab-sh sym-sh">${html}<div class="foot"><button class="btn" data-bd="close">Zatvori</button></div></div>`, (sh) => {
    sh.classList.add('full');
    sh.querySelector('.sym-sh').addEventListener('click', (e) => bodyClick(e, rid));
  });
  const prev = window.onSheetClose; window.onSheetClose = () => { $('#sheet').classList.remove('full'); window.onSheetClose = prev; };
}
function bodyClick(e, rid) {
  const b = e.target.closest('[data-bd],[data-sym],[data-lab]'); if (!b) return;
  const a = b.dataset.bd || b.dataset.sym || b.dataset.lab, L = LB(), r = bodyReg(rid);
  if (a === 'close') return closeSheet();
  if (a === 'back') return bodySheet(rid);
  if (a === 'ana') {
    const x = LAB_BY[b.dataset.id]; if (!x) return;
    return bodyOpen(`<button class="lab-link" data-bd="back">‹ Nazad: ${esc(r.n)}</button><h3>${esc(x.name)} <span class="lab-ab">${esc(x.ab)}</span></h3><p class="meta" style="margin:-4px 0 8px">Ref. ${esc(x.ref)}</p>${labAnaHtml(x)}`, rid);
  }
  if (a === 'cond') {
    const c = SYMC_BY[b.dataset.id]; if (!c) return;
    return bodyOpen(`<button class="lab-link" data-bd="back">‹ Nazad: ${esc(r.n)}</button><h3>${esc(c.name)} ${symUBadge(c)}</h3><p class="meta" style="margin:-4px 0 8px">${esc(c.area)}</p>${symCondBody(c, null)}`, rid);
  }
  if (a === 'pat') { closeSheet(); return labPattern(b.dataset.id); }
  if (a === 'sch') return schOpen(b.dataset.id);
  if (a === 'tum') { L.pick = bodyLabs(r).map((x) => x[0]); L.g = 'pick'; L.q = ''; L.sub = 'tum'; save(false); closeSheet(); render(); return window.scrollTo(0, 0); }
  if (a === 'sy') { r.sy.forEach((k) => { if (SYM_BY[k]) L.sy[k] = 1; }); L.symv = 'lista'; save(false); closeSheet(); render(); toast('Simptomi su označeni – izbaci one koje nemaš'); }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-bd]'); if (!b || b.closest('#sheet')) return;
  const L = LB(), a = b.dataset.bd;
  if (a === 'side') { L.bds = b.dataset.v; save(false); return render(); }
  if (a === 'r') { L.bdr = b.dataset.id; save(false); haptic(8); const y = window.scrollY; render(); window.scrollTo(0, y); return bodySheet(b.dataset.id); }
});
