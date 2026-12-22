/* Alati: kalkulatori za svakodnevno tumačenje (formule iz lekcija) */
'use strict';
const r1 = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d).replace('.', ',') : '–');
const lvl = (cls, txt) => `<div class="res ${cls}">${txt}</div>`;
const CALCS = [
  { id: 'ag', ic: '⚗️', t: 'Anjonski procep i delta odnos', lid: 'l_abs',
    f: [['na', 'Na', 'mmol/L', 140], ['cl', 'Cl', 'mmol/L', 104], ['hco3', 'HCO₃', 'mmol/L', 24], ['alb', 'Albumin (opciono)', 'g/L', '']],
    fx: 'AP = Na − (Cl + HCO₃); korigovan = AP + 0,25 × (40 − albumin); Δ/Δ = (AP − 12) / (24 − HCO₃)',
    calc: (v) => {
      const ag = v.na - (v.cl + v.hco3), agc = Number.isFinite(v.alb) ? ag + 0.25 * (40 - v.alb) : null, A = agc ?? ag;
      const dd = v.hco3 < 24 ? (A - 12) / (24 - v.hco3) : null;
      let h = lvl(A > 12 ? 'bad' : 'ok', `<b>Anjonski procep: ${r1(ag, 0)}</b>${agc != null ? ` · korigovan za albumin: <b>${r1(agc, 1)}</b>` : ''}<br>${A > 12 ? 'Povišen → acidoza sa povišenim procepom (ketoni, laktat, bubreg, otrovi).' : 'Normalan (8–12) → ako je HCO₃ nizak, misli na hiperhloremijsku acidozu (proliv, RTA).'}`);
      if (dd != null && A > 12) h += lvl('', `Δ/Δ odnos: <b>${r1(dd, 2)}</b> – ${dd < 0.8 ? 'uz to i acidoza sa normalnim procepom' : dd > 2 ? 'uz to i metabolička alkaloza (ili hronična resp. acidoza)' : 'čista acidoza sa povišenim procepom'}.`);
      return h;
    } },
  { id: 'osm', ic: '💧', t: 'Osmolalnost i osmolalni procep', lid: 'l_na',
    f: [['na', 'Na', 'mmol/L', 140], ['glu', 'Glukoza', 'mmol/L', 5.5], ['urea', 'Urea', 'mmol/L', 5], ['mo', 'Izmerena osmolalnost (opciono)', 'mOsm/kg', '']],
    fx: 'Izračunata = 2 × Na + glukoza + urea; efektivna = 2 × Na + glukoza; procep = izmerena − izračunata',
    calc: (v) => {
      const c = 2 * v.na + v.glu + v.urea, ef = 2 * v.na + v.glu;
      let h = lvl('', `Izračunata osmolalnost: <b>${r1(c, 0)} mOsm/kg</b><br>Efektivna (tonicitet): <b>${r1(ef, 0)}</b>${ef > 320 ? ' – hiperosmolarno (HHS?)' : ef < 275 ? ' – hipotonično' : ''}`);
      if (Number.isFinite(v.mo)) { const g = v.mo - c; h += lvl(g > 10 ? 'bad' : 'ok', `Osmolalni procep: <b>${r1(g, 0)}</b> – ${g > 10 ? 'povišen: alkoholi (etanol, metanol, etilen-glikol), manitol, pseudohiponatremija' : 'normalan (< 10)'}`); }
      return h;
    } },
  { id: 'nak', ic: '🍬', t: 'Korigovani natrijum (hiperglikemija)', lid: 'l_dkah',
    f: [['na', 'Na', 'mmol/L', 130], ['glu', 'Glukoza', 'mmol/L', 30]],
    fx: 'Korigovani Na = Na + 0,3 × (glukoza − 5,5)  (neki autori 0,4)',
    calc: (v) => {
      const a = v.na + 0.3 * (v.glu - 5.5), b = v.na + 0.4 * (v.glu - 5.5);
      return lvl(a > 145 ? 'bad' : a < 135 ? 'warn' : 'ok', `Korigovani Na: <b>${r1(a, 0)}</b> (faktor 0,4: ${r1(b, 0)}) mmol/L<br>${a > 145 ? 'Stvarni manjak slobodne vode (hipernatremija prikrivena glukozom).' : a < 135 ? 'I posle korekcije nizak – prava hiponatremija.' : 'Vodena ravnoteža praktično normalna – nizak Na je od glukoze.'}`);
    } },
  { id: 'ca', ic: '🦴', t: 'Korigovani kalcijum', lid: 'l_ca',
    f: [['ca', 'Ukupni Ca', 'mmol/L', 2.1], ['alb', 'Albumin', 'g/L', 30]],
    fx: 'Korigovani Ca = Ca + 0,02 × (40 − albumin)',
    calc: (v) => { const c = v.ca + 0.02 * (40 - v.alb); return lvl(c > 2.6 ? 'bad' : c < 2.2 ? 'warn' : 'ok', `Korigovani Ca: <b>${r1(c, 2)} mmol/L</b><br>${c > 2.6 ? 'Hiperkalcemija → PTH.' : c < 2.2 ? 'Hipokalcemija → potvrditi jonizovanim Ca, Mg, PTH, vitamin D.' : 'U granicama.'} Formula je gruba – kod teške bolesti, acidobaznih poremećaja i bubrežne insuficijencije meri jonizovani Ca.`); } },
  { id: 'egfr', ic: '🫘', t: 'eGFR (CKD-EPI 2021, kreatinin)', lid: 'l_bub',
    f: [['cr', 'Kreatinin', 'µmol/L', 90], ['age', 'Godine', '', 50], ['sex', 'Pol', 'sel:Ž|M', 'Ž']],
    fx: '142 × min(Scr/κ,1)^α × max(Scr/κ,1)^−1,200 × 0,9938^godine × 1,012 (žene); κ 0,7/0,9; α −0,241/−0,302',
    calc: (v) => {
      const f = v.sex === 'Ž', s = v.cr / 88.4, k = f ? 0.7 : 0.9, a = f ? -0.241 : -0.302;
      const e = 142 * Math.min(s / k, 1) ** a * Math.max(s / k, 1) ** -1.2 * 0.9938 ** v.age * (f ? 1.012 : 1);
      const g = e >= 90 ? 'G1' : e >= 60 ? 'G2' : e >= 45 ? 'G3a' : e >= 30 ? 'G3b' : e >= 15 ? 'G4' : 'G5';
      return lvl(e < 60 ? 'bad' : 'ok', `eGFR: <b>${r1(e, 0)} mL/min/1,73 m²</b> · stadijum <b>${g}</b><br>${e < 60 ? 'Ako traje > 3 meseca – hronična bolest bubrega; uz to proceni albuminuriju (ACR).' : 'G1–G2 su bolest bubrega samo uz drugi znak oštećenja (albuminurija, sediment, snimak).'} Netačno kod ekstremne mišićne mase, amputacija, akutnih promena kreatinina.`);
    } },
  { id: 'ment', ic: '🧮', t: 'Mentzerov indeks', lid: 'l_anem',
    f: [['mcv', 'MCV', 'fL', 64], ['rbc', 'RBC', '× 10¹²/L', 5.8]],
    fx: 'Mentzer = MCV / RBC',
    calc: (v) => { const m = v.mcv / v.rbc; return lvl(m < 13 ? 'warn' : 'ok', `Mentzer: <b>${r1(m, 1)}</b><br>${m < 13 ? '< 13 → u prilog talasemijskog nosilaštva (mnogo malih ćelija). Potvrda: HbA2/HPLC, feritin.' : '> 13 → u prilog manjka gvožđa. Potvrda: feritin, saturacija.'} Indeks je orijentacioni; kombinacije su česte.`); } },
  { id: 'ret', ic: '🩸', t: 'Korigovani retikulociti i RPI', lid: 'l_anem',
    f: [['ret', 'Retikulociti', '%', 4], ['hct', 'Hematokrit', 'L/L', 0.25]],
    fx: 'Korigovani = Ret % × Hct / 0,45; RPI = korigovani / vreme sazrevanja (1 / 1,5 / 2 / 2,5)',
    calc: (v) => {
      const h = v.hct > 1 ? v.hct / 100 : v.hct, c = v.ret * h / 0.45, mt = h >= 0.4 ? 1 : h >= 0.3 ? 1.5 : h >= 0.2 ? 2 : 2.5, rpi = c / mt;
      return lvl(rpi >= 2 ? 'ok' : 'warn', `Korigovani retikulociti: <b>${r1(c, 1)} %</b> · RPI: <b>${r1(rpi, 1)}</b><br>${rpi >= 2 ? 'RPI ≥ 2 → srž adekvatno odgovara (hemoliza, krvarenje).' : 'RPI < 2 → nedovoljan odgovor srži (gvožđe, B12, bubreg, upala, bolest srži).'}`);
    } },
  { id: 'sat', ic: '🧲', t: 'Saturacija transferina', lid: 'l_fe',
    f: [['fe', 'Gvožđe', 'µmol/L', 8], ['tibc', 'TIBC', 'µmol/L', 70]],
    fx: 'Saturacija = Fe / TIBC × 100  (ako imaš transferin u g/L: TIBC ≈ transferin × 25)',
    calc: (v) => { const s = (100 * v.fe) / v.tibc; return lvl(s < 20 ? 'warn' : s > 45 ? 'bad' : 'ok', `Saturacija: <b>${r1(s, 0)} %</b><br>${s < 20 ? '< 20 % → nedovoljno gvožđa za eritropoezu (manjak ili upala – vidi feritin i CRP).' : s > 45 ? '> 45 % (natašte, ponovljeno) → sumnja na preopterećenje gvožđem (HFE).' : 'U granicama.'}`); } },
  { id: 'abs', ic: '🛡️', t: 'Apsolutni broj leukocita', lid: 'l_wbc',
    f: [['wbc', 'WBC', '× 10⁹/L', 3.2], ['pct', 'Procenat populacije', '%', 30]],
    fx: 'Apsolutni broj = WBC × % / 100',
    calc: (v) => { const a = (v.wbc * v.pct) / 100; return lvl('', `Apsolutno: <b>${r1(a, 2)} × 10⁹/L</b><br>Orijentir (odrasli): neutrofili 2,0–7,5 (< 0,5 agranulocitoza); limfociti 1,0–4,0; monociti 0,2–1,0; eozinofili < 0,5.`); } },
  { id: 'homa', ic: '🔑', t: 'HOMA-IR', lid: 'l_ir',
    f: [['glu', 'Glukoza natašte', 'mmol/L', 5.4], ['ins', 'Insulin natašte', 'mU/L', 14]],
    fx: 'HOMA-IR = glukoza × insulin / 22,5',
    calc: (v) => { const h = (v.glu * v.ins) / 22.5; return lvl(h > 2.5 ? 'warn' : 'ok', `HOMA-IR: <b>${r1(h, 2)}</b><br>Granice zavise od metode za insulin i populacije (često 2,5–2,7). Ne dijagnostikuje bolest – tumačiti uz glukozu, HbA1c, lipide, ALT, obim struka.`); } },
  { id: 'fai', ic: '🌸', t: 'Indeks slobodnih androgena (FAI)', lid: 'l_pcos',
    f: [['t', 'Testosteron', 'nmol/L', 2.2], ['shbg', 'SHBG', 'nmol/L', 25]],
    fx: 'FAI = testosteron / SHBG × 100',
    calc: (v) => { const f = (100 * v.t) / v.shbg; return lvl(f > 5 ? 'warn' : 'ok', `FAI: <b>${r1(f, 1)}</b><br>Kod žena vrednosti iznad ~4–5 govore za biohemijski hiperandrogenizam (granica zavisi od laboratorije). Nizak SHBG (IR, gojaznost) podiže FAI i uz normalan testosteron.`); } },
  { id: 'ldl', ic: '🫧', t: 'LDL (Friedewald) i non-HDL', lid: 'l_lip',
    f: [['tc', 'Ukupni holesterol', 'mmol/L', 5.8], ['hdl', 'HDL', 'mmol/L', 1.2], ['tg', 'Trigliceridi', 'mmol/L', 1.8]],
    fx: 'LDL = UH − HDL − TG / 2,2; non-HDL = UH − HDL',
    calc: (v) => { const l = v.tc - v.hdl - v.tg / 2.2, n = v.tc - v.hdl; return lvl(v.tg > 4.5 ? 'bad' : '', `${v.tg > 4.5 ? '<b>TG > 4,5 mmol/L – Friedewald nije validan</b>; meri LDL direktno ili koristi non-HDL.<br>' : `LDL: <b>${r1(l, 2)} mmol/L</b><br>`}non-HDL: <b>${r1(n, 2)} mmol/L</b> (cilj je obično za ~0,8 mmol/L iznad LDL cilja). Kod niskog LDL i visokih TG Friedewald potcenjuje LDL.`); } },
  { id: 'glob', ic: '🧬', t: 'Globulinski jaz', lid: 'l_elfo',
    f: [['tp', 'Ukupni proteini', 'g/L', 85], ['alb', 'Albumin', 'g/L', 38]],
    fx: 'Globulini = ukupni proteini − albumin',
    calc: (v) => { const g = v.tp - v.alb; return lvl(g > 40 || g < 20 ? 'warn' : 'ok', `Globulini: <b>${r1(g, 0)} g/L</b><br>${g > 40 ? 'Visoki → hronična upala, ciroza ili paraprotein → elektroforeza (+ imunofiksacija, slobodni laki lanci).' : g < 20 ? 'Niski → hipogamaglobulinemija (mijelom lakih lanaca, HLL, gubitak proteina, imunodeficijencija).' : 'Uobičajeno (~20–40).'}`); } },
  { id: 'cit', ic: '🧪', t: 'Citrat za koagulaciju pri visokom Hct', lid: 'l_koag',
    f: [['hct', 'Hematokrit', 'L/L', 0.62], ['vol', 'Zapremina krvi u epruveti', 'mL', 2.7]],
    fx: 'Citrat (mL) = 0,00185 × (100 − Hct %) × zapremina krvi (mL)',
    calc: (v) => { const h = v.hct > 1 ? v.hct : v.hct * 100, c = 0.00185 * (100 - h) * v.vol; return lvl(h > 55 ? 'warn' : 'ok', `Potrebno citrata: <b>${r1(c, 2)} mL</b> (standardna epruveta za ${r1(v.vol, 1)} mL krvi ima ~${r1(v.vol / 9, 2)} mL)<br>${h > 55 ? 'Hct > 0,55 → ukloniti višak citrata pre uzorkovanja, inače su PT/aPTT lažno produženi.' : 'Korekcija nije potrebna (Hct ≤ 0,55).'}`); } },
];
const CBY = Object.fromEntries(CALCS.map((c) => [c.id, c]));
function calcRead(c) {
  const v = {};
  for (const [k, , u] of c.f) { const el = document.querySelector(`[data-ck="${k}"]`); if (!el) continue; v[k] = String(u).startsWith('sel:') ? el.value : el.value.trim() === '' ? NaN : parseFloat(el.value.replace(',', '.')); }
  return v;
}
function calcRun(c) {
  const v = calcRead(c), out = document.querySelector('#cres'); if (!out) return;
  const need = c.f.filter(([k, , u, d]) => d !== '' && !String(u).startsWith('sel:') && !Number.isFinite(v[k]));
  out.innerHTML = need.length ? `<p class="meta">Unesi: ${need.map((x) => x[1]).join(', ')}</p>` : c.calc(v);
}
function calcView(id) {
  const c = CBY[id];
  const inp = c.f.map(([k, lab, u, d]) => String(u).startsWith('sel:')
    ? `<label class="fld"><span>${lab}</span><select data-ck="${k}">${u.slice(4).split('|').map((o) => `<option ${o === d ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`
    : `<label class="fld"><span>${lab}${u ? ` <i>${u}</i>` : ''}</span><input data-ck="${k}" inputmode="decimal" autocomplete="off" value="${String(d).replace('.', ',')}"></label>`).join('');
  return `<div class="lhd"><button class="x" data-a="cclose">✕</button><span class="cnt">${c.ic} Kalkulator</span></div>
    <div class="card"><h2>${c.t}</h2><div class="flds">${inp}</div><div id="cres"></div><p class="meta fx">ƒ ${c.fx}</p>
    ${LBY[c.lid] ? `<button class="chip" data-a="open" data-id="${c.lid}">${LBY[c.lid].ic} Lekcija: ${LBY[c.lid].t} ›</button>` : ''}</div>
    <p class="meta">Rezultat je pomoć pri učenju i tumačenju; referentne vrednosti i granice proveri u svojoj laboratoriji.</p>`;
}
