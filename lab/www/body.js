/* Mapa tela: dodir na deo tela → mogući uzroci bola i analize. */
'use strict';
// [regija, oblik] – koordinate u viewBox 0 0 240 478; pogled spreda: desna strana osobe je levo na slici
const BODY_SIL_F = [
  '<rect x="73" y="86" width="94" height="218" rx="26"/>', '<rect x="78" y="296" width="84" height="20" rx="8"/>',
  '<rect x="52" y="112" width="18" height="72" rx="9"/>', '<rect x="170" y="112" width="18" height="72" rx="9"/>',
  '<rect x="45" y="186" width="17" height="66" rx="8"/>', '<rect x="178" y="186" width="17" height="66" rx="8"/>',
  '<rect x="80" y="302" width="36" height="78" rx="15"/>', '<rect x="124" y="302" width="36" height="78" rx="15"/>',
];
const BODY_SIL_B = BODY_SIL_F.slice(0, 6);
const BODY_SH_F = [
  ['glava', '<ellipse cx="120" cy="40" rx="27" ry="33"/>'],
  ['vrat', '<rect x="106" y="72" width="28" height="20" rx="6"/>'],
  ['rame', '<circle cx="70" cy="104" r="15"/>'], ['rame', '<circle cx="170" cy="104" r="15"/>'],
  ['grudi_d', '<rect x="78" y="94" width="30" height="79" rx="10"/>'],
  ['grudi', '<rect x="110" y="94" width="20" height="79" rx="6"/>'],
  ['grudi_l', '<rect x="132" y="94" width="30" height="79" rx="10"/>'],
  ['rgk', '<rect x="78" y="175" width="26" height="33" rx="7"/>'],
  ['epig', '<rect x="106" y="175" width="28" height="33" rx="7"/>'],
  ['lgk', '<rect x="136" y="175" width="26" height="33" rx="7"/>'],
  ['pupak', '<rect x="78" y="210" width="84" height="28" rx="7"/>'],
  ['rdk', '<rect x="78" y="240" width="26" height="31" rx="7"/>'],
  ['suprap', '<rect x="106" y="240" width="28" height="31" rx="7"/>'],
  ['ldk', '<rect x="136" y="240" width="26" height="31" rx="7"/>'],
  ['kuk', '<rect x="76" y="273" width="27" height="27" rx="10"/>'], ['kuk', '<rect x="137" y="273" width="27" height="27" rx="10"/>'],
  ['prepone', '<rect x="105" y="273" width="30" height="20" rx="7"/>'],
  ['sake', '<ellipse cx="53" cy="267" rx="11" ry="15"/>'], ['sake', '<ellipse cx="187" cy="267" rx="11" ry="15"/>'],
  ['koleno', '<ellipse cx="98" cy="392" rx="17" ry="13"/>'], ['koleno', '<ellipse cx="142" cy="392" rx="17" ry="13"/>'],
  ['list', '<rect x="85" y="407" width="26" height="46" rx="11"/>'], ['list', '<rect x="129" y="407" width="26" height="46" rx="11"/>'],
  ['stopalo', '<ellipse cx="94" cy="464" rx="17" ry="9"/>'], ['stopalo', '<ellipse cx="146" cy="464" rx="17" ry="9"/>'],
];
// pogled pozadi: leva strana osobe je levo na slici
const BODY_SH_B = [
  ['glava', '<ellipse cx="120" cy="38" rx="27" ry="31"/>'],
  ['potiljak', '<rect x="102" y="64" width="36" height="28" rx="9"/>'],
  ['rame', '<circle cx="70" cy="104" r="15"/>'], ['rame', '<circle cx="170" cy="104" r="15"/>'],
  ['ledja', '<rect x="78" y="94" width="84" height="70" rx="12"/>'],
  ['slabina_l', '<rect x="78" y="166" width="28" height="40" rx="8"/>'],
  ['krsta', '<rect x="108" y="166" width="24" height="40" rx="6"/>'], ['krsta', '<rect x="78" y="208" width="84" height="38" rx="8"/>'],
  ['slabina_d', '<rect x="134" y="166" width="28" height="40" rx="8"/>'],
  ['gluteus', '<rect x="78" y="248" width="41" height="52" rx="16"/>'], ['gluteus', '<rect x="121" y="248" width="41" height="52" rx="16"/>'],
  ['gluteus', '<rect x="80" y="302" width="36" height="76" rx="15"/>'], ['gluteus', '<rect x="124" y="302" width="36" height="76" rx="15"/>'],
  ['sake', '<ellipse cx="53" cy="267" rx="11" ry="15"/>'], ['sake', '<ellipse cx="187" cy="267" rx="11" ry="15"/>'],
  ['koleno', '<ellipse cx="98" cy="392" rx="17" ry="13"/>'], ['koleno', '<ellipse cx="142" cy="392" rx="17" ry="13"/>'],
  ['list', '<rect x="85" y="407" width="26" height="46" rx="11"/>'], ['list', '<rect x="129" y="407" width="26" height="46" rx="11"/>'],
  ['stopalo', '<ellipse cx="98" cy="464" rx="15" ry="9"/>'], ['stopalo', '<ellipse cx="142" cy="464" rx="15" ry="9"/>'],
];

function bodySvg(side) {
  const L = LB(), sh = side === 'b' ? BODY_SH_B : BODY_SH_F, sil = side === 'b' ? BODY_SIL_B : BODY_SIL_F;
  const [lt, rt] = side === 'b' ? ['L', 'D'] : ['D', 'L'];
  return `<svg class="bd-svg" viewBox="0 0 240 478" role="img" aria-label="Mapa tela ${side === 'b' ? 'pozadi' : 'spreda'}">
    <g class="bd-sil">${sil.join('')}</g>
    ${sh.map(([id, s]) => `<g class="bd-r ${L.bdr === id ? 'on' : ''}" data-bd="r" data-id="${id}"><title>${esc(BODY_R[id].n)}</title>${s}</g>`).join('')}
    <text x="14" y="140" class="bd-lr">${lt}</text><text x="226" y="140" class="bd-lr" text-anchor="end">${rt}</text>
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
