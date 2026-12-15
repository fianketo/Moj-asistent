/* Asistent lab – dodatni alati:
 *  Tumačenje: 🔢 unos nalaza sa brojevima (automatsko ↑/↓, izvedene vrednosti, obrasci) i 🧮 kalkulatori
 *  Učenje:    🩺 klinički slučajevi (korak po korak) i 📊 kviz iz šema (sa ponavljanjem grešaka)
 * Referentne vrednosti su orijentacione (odrasli) – uvek koristiti opseg laboratorije sa nalaza. */
'use strict';
const fx = (n, d = 1) => (Number.isFinite(n) ? n.toFixed(d).replace('.', ',') : '–');
const num = (s) => { const v = parseFloat(String(s ?? '').replace(',', '.').trim()); return Number.isFinite(v) ? v : null; };
const LX = () => { const L = LB(); const d = { tm: 'mark', um: 'qz', nv: {}, nsx: 'z', nage: '', cv: {}, cs: { cur: null, st: 0, ord: [], ans: [], res: {} }, csa: 'sve', sq: { ok: 0, n: 0, st: 0, best: 0, w: {}, seen: {} }, sqc: null, sqa: 'sve' }; for (const k in d) if (L[k] === undefined) L[k] = d[k]; return L; };

// ================================================================ REFERENTNE VREDNOSTI (odrasli, orijentaciono)
const INF = Infinity;
const NUMREF = {
  hb: { m: [135, 175], z: [120, 160], u: 'g/L' }, er: { m: [4.5, 5.9], z: [4.0, 5.2], u: '×10¹²/L' }, hct: { m: [0.40, 0.52], z: [0.36, 0.48], u: 'L/L' },
  mcv: [80, 100, 'fL'], mch: [27, 33, 'pg'], rdw: [11.5, 14.5, '%'], ret: [0.5, 2.5, '%'], le: [4.0, 10.0, '×10⁹/L'], neu: [2.0, 7.5, '×10⁹/L'],
  ly: [1.0, 4.0, '×10⁹/L'], mo: [0.2, 1.0, '×10⁹/L'], eo: [0, 0.5, '×10⁹/L'], tr: [150, 400, '×10⁹/L'],
  crp: [0, 5, 'mg/L'], pct: [0, 0.5, 'µg/L'], se: { m: [0, 15], z: [0, 20], u: 'mm/h' }, fib: [2.0, 4.0, 'g/L'],
  glu: [3.9, 5.5, 'mmol/L'], hba1c: [4.0, 5.6, '%'], uric: { m: [200, 420], z: [140, 360], u: 'µmol/L' },
  ast: [0, 40, 'U/L'], alt: { m: [0, 45], z: [0, 35], u: 'U/L' }, ggt: { m: [0, 55], z: [0, 38], u: 'U/L' }, alp: [40, 130, 'U/L'],
  bil: [3, 21, 'µmol/L'], dbil: [0, 5, 'µmol/L'], ldh: [120, 250, 'U/L'], alb: [35, 50, 'g/L'], prot: [60, 80, 'g/L'], amil: [28, 100, 'U/L'], lip: [0, 60, 'U/L'],
  urea: [2.5, 7.5, 'mmol/L'], krea: { m: [62, 106], z: [44, 80], u: 'µmol/L' }, na: [135, 145, 'mmol/L'], k: [3.5, 5.1, 'mmol/L'], cl: [98, 107, 'mmol/L'],
  hco3: [22, 28, 'mmol/L'], ca: [2.2, 2.6, 'mmol/L'], mg: [0.7, 1.0, 'mmol/L'], p: [0.8, 1.5, 'mmol/L'],
  fe: [9, 30, 'µmol/L'], tibc: [45, 75, 'µmol/L'], tsat: [20, 45, '%'], ferit: { m: [30, 400], z: [15, 150], u: 'µg/L' }, b12: [145, 640, 'pmol/L'], fol: [7, 45, 'nmol/L'], vitd: [50, 125, 'nmol/L'],
  chol: [0, 5.2, 'mmol/L'], ldl: [0, 3.0, 'mmol/L'], hdl: { m: [1.0, INF], z: [1.2, INF], u: 'mmol/L' }, tg: [0, 1.7, 'mmol/L'],
  tsh: [0.4, 4.0, 'mIU/L'], ft4: [12, 22, 'pmol/L'], ft3: [3.1, 6.8, 'pmol/L'], pth: [1.6, 6.9, 'pmol/L'],
  ck: { m: [0, 190], z: [0, 170], u: 'U/L' }, trop: [0, 14, 'ng/L'], bnp: [0, 125, 'pg/mL'], ddim: [0, 500, 'µg/L'], inr: [0.8, 1.2, ''], aptt: [25, 37, 's'], lakt: [0.5, 2.2, 'mmol/L'],
};
const NUM_GROUPS = [
  ['Krvna slika', ['hb', 'er', 'hct', 'mcv', 'mch', 'rdw', 'ret', 'le', 'neu', 'ly', 'mo', 'eo', 'tr']],
  ['Zapaljenje', ['crp', 'pct', 'se', 'fib']],
  ['Šećer i mokraćna kiselina', ['glu', 'hba1c', 'uric']],
  ['Jetra i pankreas', ['ast', 'alt', 'ggt', 'alp', 'bil', 'dbil', 'ldh', 'alb', 'prot', 'amil', 'lip']],
  ['Bubrezi i elektroliti', ['urea', 'krea', 'na', 'k', 'cl', 'hco3', 'ca', 'mg', 'p']],
  ['Gvožđe i vitamini', ['fe', 'tibc', 'tsat', 'ferit', 'b12', 'fol', 'vitd']],
  ['Lipidi', ['chol', 'ldl', 'hdl', 'tg']],
  ['Štitna i paraštitna žlezda', ['tsh', 'ft4', 'ft3', 'pth']],
  ['Srce, mišići, koagulacija', ['ck', 'trop', 'bnp', 'ddim', 'inr', 'aptt', 'lakt']],
];
// hitne (kritične) vrednosti – uvek se ističu
const CRIT = [['k', (v) => v >= 6.5 || v < 2.5, 'K'], ['na', (v) => v < 120 || v > 160, 'Na'], ['ca', (v) => v > 3.5 || v < 1.75, 'Ca'], ['glu', (v) => v < 2.5 || v > 25, 'glukoza'],
  ['hb', (v) => v < 70, 'Hb'], ['tr', (v) => v < 20, 'trombociti'], ['neu', (v) => v < 0.5, 'neutrofili'], ['inr', (v) => v > 5, 'INR'], ['lakt', (v) => v >= 4, 'laktat'], ['ck', (v) => v > 5000, 'CK']];
function nref(id, sx) { const r = NUMREF[id]; if (!r) return null; return Array.isArray(r) ? { lo: r[0], hi: r[1], u: r[2] } : { lo: r[sx === 'm' ? 'm' : 'z'][0], hi: r[sx === 'm' ? 'm' : 'z'][1], u: r.u }; }
const nrefTxt = (r) => (r.hi === INF ? `> ${fx(r.lo, r.lo < 10 ? 1 : 0)}` : r.lo === 0 ? `< ${fx(r.hi, r.hi < 10 ? 1 : 0)}` : `${fx(r.lo, r.lo < 10 ? 1 : 0)}–${fx(r.hi, r.hi < 10 ? 1 : 0)}`);
function nflag(id, v, sx) { const r = nref(id, sx); if (!r || v == null) return ''; if (id === 'hct' && v > 1.5) v /= 100; return v < r.lo ? 'l' : v > r.hi ? 'h' : 'n'; }

// ================================================================ KALKULATORI
// ulaz: { k, l, u, t: 'num' (podrazumevano) | 'sel' | 'chk', o: [[vrednost, tekst]], p: bodovi, opt: neobavezno, from: ključ iz unosa nalaza }
const SEX = { k: 'sx', l: 'Pol', t: 'sel', o: [['z', 'žensko'], ['m', 'muško']] };
const AGE = { k: 'age', l: 'Godine', u: 'god' };
const stageG = (g) => (g >= 90 ? 'G1 (≥ 90)' : g >= 60 ? 'G2 (60–89)' : g >= 45 ? 'G3a (45–59)' : g >= 30 ? 'G3b (30–44)' : g >= 15 ? 'G4 (15–29)' : 'G5 (< 15)');
function ckdEpi(krea, age, sx) { const s = krea / 88.4, f = sx === 'z', kk = f ? 0.7 : 0.9, a = f ? -0.241 : -0.302; return 142 * Math.min(s / kk, 1) ** a * Math.max(s / kk, 1) ** -1.2 * 0.9938 ** age * (f ? 1.012 : 1); }
const CALCS = [
  { id: 'corca', name: 'Korigovani kalcijum', area: 'Elektroliti', sch: 'kalcij', in: [{ k: 'ca', l: 'Kalcijum (ukupni)', u: 'mmol/L' }, { k: 'alb', l: 'Albumin', u: 'g/L' }],
    f: (v) => { const r = v.ca + 0.02 * (40 - v.alb); return { val: fx(r, 2) + ' mmol/L', cls: r < 2.2 ? 'l' : r > 2.6 ? 'h' : 'n', txt: r < 2.2 ? 'hipokalcemija' : r > 2.6 ? 'hiperkalcemija' + (r > 3.5 ? ' – HITNO' : '') : 'u granicama (2,2–2,6)' }; },
    info: 'Korigovani Ca = Ca + 0,02 × (40 − albumin g/L). Kod teške hipoalbuminemije, acidoze/alkaloze i HBB pouzdaniji je jonizovani Ca.' },
  { id: 'ag', name: 'Anjonski zjap (i delta odnos)', area: 'Acido-bazni status', sch: 'acidobaza', in: [{ k: 'na', l: 'Na', u: 'mmol/L' }, { k: 'cl', l: 'Cl', u: 'mmol/L' }, { k: 'hco3', l: 'HCO₃⁻', u: 'mmol/L' }, { k: 'alb', l: 'Albumin', u: 'g/L', opt: true }],
    f: (v) => {
      const ag = v.na - v.cl - v.hco3, agc = v.alb != null ? ag + 0.25 * (40 - v.alb) : ag, hi = agc > 12;
      let t = hi ? 'povišen → višak kiselina (laktat, ketoni, uremija, toksini – metanol, etilen-glikol, salicilati)' : agc < 6 ? 'nizak (hipoalbuminemija, mijelom, greška)' : 'normalan (8–12)';
      if (hi && v.hco3 < 24) { const dd = (agc - 12) / (24 - v.hco3); t += ` · delta odnos ${fx(dd, 1)}: ${dd < 1 ? 'uz to i acidoza sa normalnim zjapom' : dd > 2 ? 'uz to i metabolička alkaloza' : 'čista acidoza sa povišenim zjapom'}`; }
      return { val: `${fx(ag, 0)}${v.alb != null ? ` (korigovan na albumin: ${fx(agc, 0)})` : ''} mmol/L`, cls: hi ? 'h' : 'n', txt: t };
    }, info: 'AZ = Na − (Cl + HCO₃⁻); normalno 8–12 mmol/L. Svakih 10 g/L albumina ispod 40 snižava zjap za ~2,5 – zato korekcija. Delta odnos = (AZ − 12) / (24 − HCO₃⁻).' },
  { id: 'osm', name: 'Osmolalnost i osmolalni zjap', area: 'Elektroliti', sch: 'osmgap', in: [{ k: 'na', l: 'Na', u: 'mmol/L' }, { k: 'glu', l: 'Glukoza', u: 'mmol/L' }, { k: 'urea', l: 'Urea', u: 'mmol/L' }, { k: 'osmm', l: 'Izmerena osmolalnost', u: 'mOsm/kg', opt: true }],
    f: (v) => { const c = 2 * v.na + v.glu + v.urea; if (v.osmm == null) return { val: fx(c, 0) + ' mOsm/kg (izračunata)', cls: c < 275 ? 'l' : c > 295 ? 'h' : 'n', txt: 'za osmolalni zjap upiši i izmerenu osmolalnost' }; const g = v.osmm - c; return { val: `zjap ${fx(g, 0)} mOsm/kg`, cls: g > 10 ? 'h' : 'n', txt: g > 10 ? 'povišen → etanol, metanol, etilen-glikol, izopropanol, manitol' : 'normalan (< 10) – ne isključuje kasno trovanje' }; },
    info: 'Izračunata = 2 × Na + glukoza + urea (mmol/L). Zjap = izmerena − izračunata.' },
  { id: 'nakor', name: 'Natrijum korigovan za glukozu', area: 'Elektroliti', sch: 'hipona', in: [{ k: 'na', l: 'Na', u: 'mmol/L' }, { k: 'glu', l: 'Glukoza', u: 'mmol/L' }],
    f: (v) => { const d = Math.max(0, v.glu - 5.5), k = v.na + 0.29 * d, h = v.na + 0.43 * d; return { val: `${fx(k, 0)}–${fx(h, 0)} mmol/L`, cls: k < 135 ? 'l' : h > 145 ? 'h' : 'n', txt: 'stvarni Na kada se glukoza normalizuje (Katz 1,6 · Hillier 2,4 po 100 mg/dL)' }; },
    info: 'Hiperglikemija izvlači vodu iz ćelija i razblažuje Na (pseudohiponatremija nije ovo – to je prava translokaciona). Korekcija: +1,6 do 2,4 mmol/L Na na svakih 5,6 mmol/L glukoze iznad 5,5.' },
  { id: 'fena', name: 'FENa – frakciona ekskrecija natrijuma', area: 'Bubrezi', sch: 'aki', in: [{ k: 'na', l: 'Na u serumu', u: 'mmol/L' }, { k: 'una', l: 'Na u urinu', u: 'mmol/L' }, { k: 'krea', l: 'Kreatinin u serumu', u: 'µmol/L' }, { k: 'ukrea', l: 'Kreatinin u urinu', u: 'mmol/L' }],
    f: (v) => { const r = (v.una * v.krea / 1000) / (v.na * v.ukrea) * 100; return { val: fx(r, 2) + ' %', cls: r < 1 ? 'n' : r > 2 ? 'h' : 'w', txt: r < 1 ? 'prerenalno (bubreg čuva Na)' : r > 2 ? 'renalno – akutna tubulska nekroza' : 'nejasno (1–2 %)' }; },
    info: 'FENa = (UNa × SKrea) / (SNa × UKrea) × 100. Posle diuretika nepouzdana – tada FE ureje (< 35 % prerenalno).' },
  { id: 'egfr', name: 'eGFR (CKD-EPI 2021)', area: 'Bubrezi', sch: 'hbb', in: [{ k: 'krea', l: 'Kreatinin', u: 'µmol/L' }, AGE, SEX],
    f: (v) => { const g = ckdEpi(v.krea, v.age, v.sx); return { val: fx(g, 0) + ' mL/min/1,73 m²', cls: g < 60 ? 'h' : g < 90 ? 'w' : 'n', txt: 'kategorija ' + stageG(g) + (g < 60 ? ' – smanjena funkcija bubrega' : '') }; },
    info: 'Jednačina CKD-EPI 2021 bez rase. Nepouzdana kod akutne promene kreatinina, ekstremne mišićne mase, amputacija, trudnoće – tada cistatin C ili klirens.' },
  { id: 'cg', name: 'Klirens kreatinina (Cockcroft-Gault)', area: 'Bubrezi', sch: 'hbb', in: [{ k: 'krea', l: 'Kreatinin', u: 'µmol/L' }, AGE, { k: 'kg', l: 'Telesna težina', u: 'kg' }, SEX],
    f: (v) => { const c = ((140 - v.age) * v.kg * (v.sx === 'z' ? 0.85 : 1)) / (0.815 * v.krea); return { val: fx(c, 0) + ' mL/min', cls: c < 30 ? 'h' : c < 60 ? 'w' : 'n', txt: 'koristi se za doziranje lekova (npr. DOAK, antibiotici)' }; },
    info: 'CrCl = (140 − godine) × kg × (0,85 za žene) / (0,815 × kreatinin µmol/L).' },
  { id: 'fib4', name: 'FIB-4 – fibroza jetre', area: 'Jetra', sch: 'hcvser', in: [AGE, { k: 'ast', l: 'AST', u: 'U/L' }, { k: 'alt', l: 'ALT', u: 'U/L' }, { k: 'tr', l: 'Trombociti', u: '×10⁹/L' }],
    f: (v) => { const r = v.age * v.ast / (v.tr * Math.sqrt(v.alt)), lo = v.age >= 65 ? 2.0 : 1.3; return { val: fx(r, 2), cls: r < lo ? 'n' : r > 2.67 ? 'h' : 'w', txt: r < lo ? 'uznapredovala fibroza malo verovatna' : r > 2.67 ? 'uznapredovala fibroza verovatna → elastografija, hepatolog' : 'neodređeno → elastografija' }; },
    info: `FIB-4 = (godine × AST) / (trombociti × √ALT). Donja granica ${'1,3'} (posle 65 god: 2,0), gornja 2,67.` },
  { id: 'child', name: 'Child-Pugh – ciroza', area: 'Jetra', sch: 'ciroza', in: [{ k: 'bil', l: 'Bilirubin', u: 'µmol/L' }, { k: 'alb', l: 'Albumin', u: 'g/L' }, { k: 'inr', l: 'INR', u: '' },
    { k: 'asc', l: 'Ascites', t: 'sel', o: [['1', 'nema'], ['2', 'blag'], ['3', 'umeren/težak']] }, { k: 'enc', l: 'Encefalopatija', t: 'sel', o: [['1', 'nema'], ['2', 'gradus 1–2'], ['3', 'gradus 3–4']] }],
    f: (v) => { const s = (v.bil < 34 ? 1 : v.bil <= 50 ? 2 : 3) + (v.alb > 35 ? 1 : v.alb >= 28 ? 2 : 3) + (v.inr < 1.7 ? 1 : v.inr <= 2.3 ? 2 : 3) + +v.asc + +v.enc, c = s <= 6 ? 'A' : s <= 9 ? 'B' : 'C';
      return { val: `${s} bodova – klasa ${c}`, cls: c === 'A' ? 'n' : c === 'B' ? 'w' : 'h', txt: c === 'A' ? 'kompenzovana ciroza (1-god. preživljavanje ~100 %)' : c === 'B' ? 'značajno oštećenje (~80 %)' : 'dekompenzovana (~45 %)' }; },
    info: 'Bodovi za bilirubin, albumin, INR, ascites i encefalopatiju (1–3 svaki). A 5–6 · B 7–9 · C 10–15.' },
  { id: 'meld', name: 'MELD i MELD-Na', area: 'Jetra', sch: 'ciroza', in: [{ k: 'bil', l: 'Bilirubin', u: 'µmol/L' }, { k: 'krea', l: 'Kreatinin', u: 'µmol/L' }, { k: 'inr', l: 'INR', u: '' }, { k: 'na', l: 'Na', u: 'mmol/L' }, { k: 'dial', l: 'Dijaliza ≥ 2× u poslednjih 7 dana', t: 'chk' }],
    f: (v) => {
      const b = Math.max(1, v.bil / 17.1), cr = v.dial ? 4 : Math.min(4, Math.max(1, v.krea / 88.4)), i = Math.max(1, v.inr);
      const m = Math.round(10 * (0.957 * Math.log(cr) + 0.378 * Math.log(b) + 1.12 * Math.log(i) + 0.643)), na = Math.min(137, Math.max(125, v.na));
      const mn = m > 11 ? Math.round(m + 1.32 * (137 - na) - 0.033 * m * (137 - na)) : m;
      return { val: `MELD ${m} · MELD-Na ${mn}`, cls: mn < 10 ? 'n' : mn < 20 ? 'w' : 'h', txt: mn < 10 ? '3-mesečna smrtnost niska (~2 %)' : mn < 20 ? 'umeren rizik (~6 %)' : mn < 30 ? 'visok rizik (~20 %) – razmotriti transplantaciju' : 'vrlo visok rizik (> 50 %)' };
    }, info: 'MELD = 10 × (0,957 ln kreatinin + 0,378 ln bilirubin + 1,12 ln INR + 0,643), vrednosti u mg/dL (najmanje 1; kreatinin najviše 4).' },
  { id: 'mentzer', name: 'Mentzerov indeks', area: 'Hematologija', sch: 'anemija', in: [{ k: 'mcv', l: 'MCV', u: 'fL' }, { k: 'er', l: 'Eritrociti', u: '×10¹²/L' }],
    f: (v) => { const r = v.mcv / v.er; return { val: fx(r, 1), cls: r < 13 ? 'w' : 'n', txt: r < 13 ? 'talasemija minor verovatnija → elektroforeza Hb' : 'sideropenija verovatnija → feritin' }; },
    info: 'MCV / broj eritrocita. Kod talasemije je broj eritrocita relativno visok uz vrlo mali MCV. Samo za mikrocitozu (MCV < 80).' },
  { id: 'rpi', name: 'Indeks produkcije retikulocita (RPI)', area: 'Hematologija', sch: 'anemija', in: [{ k: 'ret', l: 'Retikulociti', u: '%' }, { k: 'hct', l: 'Hematokrit', u: 'L/L ili %' }],
    f: (v) => { const h = v.hct > 1.5 ? v.hct / 100 : v.hct, mt = h >= 0.4 ? 1 : h >= 0.35 ? 1.5 : h >= 0.25 ? 2 : h >= 0.15 ? 2.5 : 3, r = v.ret * (h / 0.45) / mt; return { val: fx(r, 1), cls: r >= 2 ? 'n' : 'l', txt: r >= 2 ? 'srž odgovara – hemoliza ili krvarenje' : 'nedovoljan odgovor srži – hipoproliferativna anemija (gvožđe, B12, HBB, srž)' }; },
    info: 'RPI = Ret % × (Hct / 0,45) / vreme sazrevanja (1–3 dana zavisno od Hct).' },
  { id: 'ldl', name: 'LDL (Friedewald) i non-HDL', area: 'Lipidi', sch: 'lipidi', in: [{ k: 'chol', l: 'Ukupni holesterol', u: 'mmol/L' }, { k: 'hdl', l: 'HDL', u: 'mmol/L' }, { k: 'tg', l: 'Trigliceridi', u: 'mmol/L' }],
    f: (v) => { const nh = v.chol - v.hdl; if (v.tg > 4.5) return { val: `non-HDL ${fx(nh, 1)} mmol/L`, cls: 'w', txt: 'TG > 4,5 – Friedewald nije pouzdan; koristiti non-HDL ili direktni LDL' }; const l = v.chol - v.hdl - v.tg / 2.2; return { val: `LDL ${fx(l, 1)} · non-HDL ${fx(nh, 1)} mmol/L`, cls: l > 3 ? 'h' : 'n', txt: 'cilj LDL zavisi od kardiovaskularnog rizika (vidi šemu)' }; },
    info: 'LDL = holesterol − HDL − TG/2,2 (mmol/L). Non-HDL = holesterol − HDL (cilj = cilj LDL + 0,8).' },
  { id: 'tsat', name: 'Saturacija transferina (TSAT)', area: 'Hematologija', sch: 'gvozdje', in: [{ k: 'fe', l: 'Gvožđe', u: 'µmol/L' }, { k: 'tibc', l: 'TIBC', u: 'µmol/L' }],
    f: (v) => { const r = v.fe / v.tibc * 100; return { val: fx(r, 0) + ' %', cls: r < 20 ? 'l' : r > 45 ? 'h' : 'n', txt: r < 20 ? 'nizak – manjak gvožđa ili anemija hronične bolesti' : r > 45 ? 'visok – moguće preopterećenje gvožđem (vidi feritin, HFE)' : 'normalan (20–45 %)' }; },
    info: 'TSAT = Fe / TIBC × 100. Gvožđe ima dnevne oscilacije – uzorak ujutru, našte.' },
  { id: 'homa', name: 'HOMA-IR – insulinska rezistencija', area: 'Metabolizam', sch: 'obrok', in: [{ k: 'glu', l: 'Glukoza našte', u: 'mmol/L' }, { k: 'ins', l: 'Insulin našte', u: 'mU/L' }],
    f: (v) => { const r = v.glu * v.ins / 22.5; return { val: fx(r, 1), cls: r > 2.5 ? 'h' : 'n', txt: r > 2.5 ? 'insulinska rezistencija verovatna' : 'bez jasne insulinske rezistencije' }; },
    info: 'HOMA-IR = glukoza (mmol/L) × insulin (mU/L) / 22,5. Granice zavise od populacije i metode (najčešće 2,5).' },
  { id: 'winter', name: 'Očekivani pCO₂ (Winterova formula)', area: 'Acido-bazni status', sch: 'acidobaza', in: [{ k: 'hco3', l: 'HCO₃⁻', u: 'mmol/L' }, { k: 'pco2', l: 'Izmereni pCO₂', u: 'kPa' }],
    f: (v) => { const e = (1.5 * v.hco3 + 8) / 7.5, d = 2 / 7.5; const t = v.pco2 > e + d ? 'pCO₂ viši od očekivanog → i respiratorna acidoza' : v.pco2 < e - d ? 'pCO₂ niži od očekivanog → i respiratorna alkaloza' : 'kompenzacija odgovarajuća'; return { val: `očekivano ${fx(e - d, 1)}–${fx(e + d, 1)} kPa`, cls: t.startsWith('komp') ? 'n' : 'w', txt: t }; },
    info: 'Kod metaboličke acidoze: očekivani pCO₂ (mmHg) = 1,5 × HCO₃⁻ + 8 ± 2 (1 kPa = 7,5 mmHg).' },
  { id: 'wells', name: 'Wells skor – plućna embolija', area: 'Hemostaza', sch: 'ddimer', in: [{ k: 'w1', l: 'Klinički znaci duboke venske tromboze', t: 'chk', p: 3 }, { k: 'w2', l: 'PE je najverovatnija dijagnoza', t: 'chk', p: 3 }, { k: 'w3', l: 'Puls > 100/min', t: 'chk', p: 1.5 },
    { k: 'w4', l: 'Imobilizacija ≥ 3 dana ili operacija u poslednje 4 nedelje', t: 'chk', p: 1.5 }, { k: 'w5', l: 'Ranija DVT ili PE', t: 'chk', p: 1.5 }, { k: 'w6', l: 'Hemoptizije', t: 'chk', p: 1 }, { k: 'w7', l: 'Aktivan malignitet', t: 'chk', p: 1 }],
    f: (v, c) => { const s = c.in.reduce((a, i) => a + (v[i.k] ? i.p : 0), 0); return { val: fx(s, 1).replace(',0', '') + ' bodova', cls: s > 4 ? 'h' : 'n', txt: s > 4 ? 'PE verovatna → odmah CT angiografija' : 'PE malo verovatna → D-dimer (negativan isključuje)' }; },
    info: 'Dvostepeni Wells: ≤ 4 malo verovatna, > 4 verovatna.' },
  { id: 'curb', name: 'CURB-65 – težina pneumonije', area: 'Zapaljenje', sch: 'pctodl', in: [{ k: 'c1', l: 'Konfuzija (nova)', t: 'chk', p: 1 }, { k: 'c2', l: 'Urea > 7 mmol/L', t: 'chk', p: 1 }, { k: 'c3', l: 'Disanje ≥ 30/min', t: 'chk', p: 1 }, { k: 'c4', l: 'Pritisak sist. < 90 ili dijast. ≤ 60 mmHg', t: 'chk', p: 1 }, { k: 'c5', l: 'Starost ≥ 65 godina', t: 'chk', p: 1 }],
    f: (v, c) => { const s = c.in.reduce((a, i) => a + (v[i.k] ? 1 : 0), 0); return { val: s + ' / 5', cls: s <= 1 ? 'n' : s === 2 ? 'w' : 'h', txt: s <= 1 ? 'nizak rizik – lečenje kod kuće' : s === 2 ? 'umeren – razmotriti bolnicu' : 'težak oblik – bolnica, razmotriti intenzivnu negu' }; },
    info: 'Smrtnost za 30 dana raste sa bodovima: 0–1 < 3 %, 2 ~9 %, 3–5 15–40 %.' },
  { id: 'qsofa', name: 'qSOFA – brza procena sepse', area: 'Zapaljenje', sch: 'sepsa', in: [{ k: 'q1', l: 'Disanje ≥ 22/min', t: 'chk', p: 1 }, { k: 'q2', l: 'Sistolni pritisak ≤ 100 mmHg', t: 'chk', p: 1 }, { k: 'q3', l: 'Izmenjena svest', t: 'chk', p: 1 }],
    f: (v, c) => { const s = c.in.reduce((a, i) => a + (v[i.k] ? 1 : 0), 0); return { val: s + ' / 3', cls: s >= 2 ? 'h' : 'n', txt: s >= 2 ? 'visok rizik lošeg ishoda – laktat, hemokulture, SOFA' : 'manji rizik (ali qSOFA nije test za isključivanje sepse)' }; },
    info: 'qSOFA nije dijagnostički kriterijum – služi za brzo prepoznavanje pacijenata sa infekcijom i višim rizikom.' },
];
const CALC_BY = Object.fromEntries(CALCS.map((c) => [c.id, c]));
function calcVals(c, L) {
  const v = {}; let ok = true;
  for (const i of c.in) {
    const raw = L.cv[i.k] ?? (i.k === 'sx' ? L.nsx : i.k === 'age' ? L.nage : L.nv[i.k]);
    if (i.t === 'chk') v[i.k] = !!raw; else if (i.t === 'sel') v[i.k] = raw ?? i.o[0][0];
    else { const n = num(raw); v[i.k] = n; if (n == null && !i.opt) ok = false; }
  }
  return ok ? v : null;
}
const calcRaw = (i, L) => L.cv[i.k] ?? (i.k === 'sx' ? L.nsx : i.k === 'age' ? L.nage : L.nv[i.k]) ?? '';
function calcOutHtml(c) {
  const L = LX(), v = calcVals(c, L);
  if (!v) return '<div class="cc-out empty">Upiši vrednosti da vidiš rezultat</div>';
  try { const r = c.f(v, c); return `<div class="cc-out ${r.cls}"><b>${esc(r.val)}</b><span>${esc(r.txt)}</span></div>`; } catch (e) { return '<div class="cc-out empty">Proveri unete vrednosti</div>'; }
}
function calcOpen(id) {
  const c = CALC_BY[id], L = LX(); if (!c) return;
  const fld = (i) => {
    if (i.t === 'chk') return `<label class="cc-chk"><input type="checkbox" data-cc="${i.k}" ${L.cv[i.k] ? 'checked' : ''}><span>${esc(i.l)}${i.p ? ` <small>+${fx(i.p, 1).replace(',0', '')}</small>` : ''}</span></label>`;
    if (i.t === 'sel') return `<label class="cc-f"><span>${esc(i.l)}</span><select class="input" data-cc="${i.k}">${i.o.map(([k, t]) => `<option value="${k}" ${String(calcRaw(i, L)) === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    return `<label class="cc-f"><span>${esc(i.l)}${i.opt ? ' <small>(neobavezno)</small>' : ''}</span><span class="cc-in"><input class="input" inputmode="decimal" data-cc="${i.k}" value="${esc(calcRaw(i, L))}" autocomplete="off"><em>${esc(i.u || '')}</em></span></label>`;
  };
  openSheet(`<div class="lab-sh cc-sh"><h3>🧮 ${esc(c.name)}</h3><p class="meta" style="margin:-4px 0 10px">${esc(c.area)}</p>
    <div class="cc-form">${c.in.map(fld).join('')}</div><div id="ccOut">${calcOutHtml(c)}</div>
    <div class="lab-note">💡 ${esc(c.info)}</div>${c.sch && typeof SCH_BY !== 'undefined' && SCH_BY[c.sch] ? schLinks([SCH_BY[c.sch]]) : ''}
    <p class="meta">Vrednosti iz „Unos nalaza” se popunjavaju same. Rezultat je pomoć u učenju, ne klinička odluka.</p>
    <div class="foot"><button class="btn" data-cc="clear">Očisti</button><button class="btn primary" data-cc="close">Zatvori</button></div></div>`, (sh) => {
    sh.classList.add('full');
    const upd = (e) => { const el = e.target.closest('[data-cc]'); if (!el || el.tagName === 'BUTTON') return; L.cv[el.dataset.cc] = el.type === 'checkbox' ? el.checked : el.value; save(false); $('#ccOut').innerHTML = calcOutHtml(c); };
    sh.addEventListener('input', upd); sh.addEventListener('change', upd);
    sh.addEventListener('click', (e) => { const b = e.target.closest('button[data-cc],[data-lab]'); if (!b) return;
      if (b.dataset.cc === 'close') return closeSheet();
      if (b.dataset.cc === 'clear') { c.in.forEach((i) => { L.cv[i.k] = i.t === 'chk' ? false : ''; }); save(false); return calcOpen(id); }
      if (b.dataset.lab === 'sch') return schOpen(b.dataset.id, () => calcOpen(id)); });
    const prev = window.onSheetClose; window.onSheetClose = () => { sh.classList.remove('full'); window.onSheetClose = prev; render(); };
  });
}
function calcTab() {
  const areas = [...new Set(CALCS.map((c) => c.area))];
  return `<p class="meta" style="margin:2px 2px 10px">Upiši vrednosti i odmah vidiš rezultat i šta znači. Brojevi iz „🔢 Unos nalaza” se prenose automatski.</p>` +
    areas.map((a) => `<div class="lab-gh">${esc(a)}</div>` + CALCS.filter((c) => c.area === a).map((c) => { const L = LX(), v = calcVals(c, L); let r = null; try { r = v && c.f(v, c); } catch (e) { r = null; }
      return `<button class="bk-row" data-x="calc" data-id="${c.id}"><span><b>${esc(c.name)}</b><small>${r ? `<i class="cc-dot ${r.cls}"></i>${esc(r.val)}` : esc(c.in.filter((i) => i.t !== 'chk' && i.t !== 'sel').map((i) => i.l).join(' · ') || 'bodovni skor')}</small></span><em>›</em></button>`; }).join('')).join('');
}

// ================================================================ UNOS NALAZA SA BROJEVIMA
function numDerived(L) {
  const v = Object.fromEntries(Object.entries(L.nv).map(([k, x]) => [k, num(x)]).filter(([, x]) => x != null)), out = [], age = num(L.nage), sx = L.nsx;
  const add = (cid, extra) => { const c = CALC_BY[cid], vv = Object.assign({}, extra); for (const i of c.in) { if (vv[i.k] !== undefined) continue; if (i.k === 'age') vv.age = age; else if (i.k === 'sx') vv.sx = sx; else vv[i.k] = v[i.k] ?? null; }
    if (c.in.some((i) => !i.opt && i.t !== 'chk' && i.t !== 'sel' && vv[i.k] == null)) return; try { out.push({ c, r: c.f(vv, c) }); } catch (e) { /* preskoči */ } };
  if (v.ca != null && v.alb != null) add('corca');
  if (v.na != null && v.cl != null && v.hco3 != null) add('ag');
  if (v.mcv != null && v.er != null && v.mcv < 80) add('mentzer');
  if (v.fe != null && v.tibc != null && v.tsat == null) add('tsat');
  if (v.chol != null && v.hdl != null && v.tg != null) add('ldl');
  if (v.krea != null && age) add('egfr');
  if (age && v.ast != null && v.alt != null && v.tr != null) add('fib4');
  if (v.na != null && v.glu != null && v.urea != null) add('osm', { osmm: null });
  if (v.ret != null && v.hct != null && v.hb != null && nflag('hb', v.hb, sx) === 'l') add('rpi');
  if (v.na != null && v.glu != null && v.glu > 11) add('nakor');
  if (v.ast != null && v.alt != null && v.ast > 40) out.push({ c: { id: '', name: 'De Ritisov odnos (AST/ALT)' }, r: { val: fx(v.ast / v.alt, 1), cls: v.ast / v.alt > 2 ? 'w' : 'n', txt: v.ast / v.alt > 2 ? '> 2 – tipično za alkoholnu bolest jetre (i cirozu)' : v.ast / v.alt < 1 ? '< 1 – tipično za virusni hepatitis i masnu jetru' : '1–2' } });
  return out;
}
function numResHtml() {
  const L = LX(), sx = L.nsx, m = {}, dev = [], crit = [];
  for (const [k, x] of Object.entries(L.nv)) { const n = num(x); if (n == null || !NUMREF[k]) continue; const f = nflag(k, n, sx); m[k] = f; if (f !== 'n') dev.push(k); }
  for (const [k, t, nm] of CRIT) { const n = num(L.nv[k]); if (n != null && t(n)) crit.push(`${nm} ${fx(n, n < 10 ? 1 : 0)}`); }
  const ids = Object.keys(m); if (!ids.length) return '<div class="lab-bar empty">Upiši vrednosti sa nalaza – aplikacija sama označava ↑ i ↓</div>';
  let h = crit.length ? `<div class="nv-crit">🚨 <b>Kritična vrednost:</b> ${esc(crit.join(' · '))} – zahteva hitnu reakciju</div>` : '';
  h += `<div class="lab-sec">Van referentnog opsega (${dev.length} od ${ids.length})</div>`;
  h += dev.length ? `<div class="lab-sel">${dev.map((k) => { const r = nref(k, sx), n = num(L.nv[k]), pct = m[k] === 'h' ? (r.hi > 0 && r.hi !== INF ? Math.round((n / r.hi - 1) * 100) : 0) : Math.round((1 - n / r.lo) * 100); return `<button class="lab-chip ${m[k]}" data-x="ana" data-id="${k}">${esc(LAB_BY[k].ab)} ${arw(k, m[k])} <small>${pct > 0 ? (m[k] === 'h' ? '+' : '−') + pct + ' %' : ''}</small></button>`; }).join('')}</div>` : '<div class="lab-ok">✅ Sve unete vrednosti su u referentnim granicama.</div>';
  if (dev.length && typeof numInfoHtml === 'function') h += numInfoHtml(dev, L);
  const der = numDerived(L);
  if (der.length) h += '<div class="lab-sec">Izračunato iz tvojih brojeva</div>' + der.map(({ c, r }) => `<${c.id ? `button data-x="calc" data-id="${c.id}"` : 'div'} class="nv-der ${r.cls}"><b>${esc(c.name)}</b><span><i>${esc(r.val)}</i> ${esc(r.txt)}</span></${c.id ? 'button' : 'div'}>`).join('');
  const res = labMatch(m).slice(0, 3);
  if (res.length) h += '<div class="lab-sec">Obrasci koji se uklapaju</div>' + res.map((r, i) => `<button class="bk-row" data-lab="pat" data-id="${r.p.id}"><span><b>${i + 1}. ${esc(r.p.name)}</b><small>ključni ${r.nHit}/${r.nCnt} · ${esc(r.p.area)}</small></span><em>›</em></button>`).join('');
  const sch = typeof schFor === 'function' ? [...new Map(dev.flatMap((k) => schFor(k)).map((s) => [s.id, s])).values()].slice(0, 6) : [];
  if (sch.length) h += schLinks(sch);
  h += `<button class="btn" style="margin-top:10px;width:100%" data-x="tomark">➡️ Prebaci u ↓N↑ tumačenje (detaljna diferencijalna)</button>`;
  return h;
}
function numTab() {
  const L = LX(), sx = L.nsx;
  const row = (k) => { const a = LAB_BY[k], r = nref(k, sx), n = num(L.nv[k]), f = n != null ? nflag(k, n, sx) : '';
    return `<label class="nv-row"><span class="nv-l"><b>${esc(a.ab)}</b><small>${esc(a.name)}</small></span><span class="nv-r"><small>${esc(nrefTxt(r))} ${esc(r.u)}</small></span>
      <input class="input nv-in" inputmode="decimal" data-nv="${k}" value="${esc(L.nv[k] ?? '')}" autocomplete="off" placeholder="–"><span class="nv-f ${f}" id="nvf-${k}">${f ? arw(k, f) : ''}</span></label>`; };
  const filled = (ks) => ks.filter((k) => num(L.nv[k]) != null).length;
  return `<div class="lab-head"><div><b>Unos nalaza sa brojevima</b><small>Prepiši vrednosti sa papira – ↑/↓ se računa samo</small></div>${Object.keys(L.nv).length ? '<button class="btn small" data-x="nclear">Obriši</button>' : ''}</div>${typeof ocrBtnHtml === 'function' ? ocrBtnHtml() : ''}
    <div class="nv-top"><div class="seg">${[['z', 'Žena'], ['m', 'Muškarac']].map(([k, t]) => `<button class="${sx === k ? 'on' : ''}" data-x="nsx" data-v="${k}">${t}</button>`).join('')}</div>
      <label class="nv-age"><span>Godine</span><input class="input" inputmode="numeric" data-nv="_age" value="${esc(L.nage)}" placeholder="–"></label></div>
    ${NUM_GROUPS.map(([g, ks], i) => `<details class="nv-grp" ${i === 0 || filled(ks) ? 'open' : ''}><summary><b>${esc(g)}</b><small>${filled(ks) ? filled(ks) + ' uneto' : ks.length + ' analiza'}</small></summary>${ks.map(row).join('')}</details>`).join('')}
    <div id="nvRes">${numResHtml()}</div>${typeof histHtml === 'function' ? histHtml() : ''}
    <p class="h-note">⚕️ Referentni opsezi su orijentacioni za odrasle (zavise od laboratorije i metode) – ako se razlikuju, važi opseg sa tvog nalaza. Hematokrit može da se unese kao 0,42 ili 42.</p>`;
}

// ================================================================ KLINIČKI SLUČAJEVI
function caseList() {
  const L = LX(), C = L.cs, areas = ['sve', ...new Set(CASES.map((c) => c.area))], list = CASES.filter((c) => L.csa === 'sve' || c.area === L.csa);
  const done = CASES.filter((c) => C.res[c.id]).length, perfect = CASES.filter((c) => C.res[c.id] && C.res[c.id].ok === C.res[c.id].n).length;
  return `<div class="qz-stats"><div><b>${done}/${CASES.length}</b><small>rešeno</small></div><div><b>${perfect}</b><small>bez greške</small></div><div><b>${CASES.filter((c) => C.res[c.id] && C.res[c.id].ok < C.res[c.id].n).length}</b><small>za ponavljanje</small></div></div>
    <button class="btn primary" style="width:100%;margin-bottom:10px" data-x="crand">🎲 ${done < CASES.length ? 'Sledeći nerešen slučaj' : 'Nasumičan slučaj (ponavljanje grešaka)'}</button>
    <div class="chips lab-chips">${areas.map((a) => `<button class="chip ${L.csa === a ? 'on' : ''}" data-x="csa" data-v="${esc(a)}">${a === 'sve' ? 'Sve oblasti' : esc(a)}</button>`).join('')}</div>
    ${list.map((c) => { const r = C.res[c.id]; return `<button class="bk-row" data-x="copen" data-id="${c.id}"><span><b>${esc(c.pt)}</b><small>${esc(c.area)} · ${esc(c.st.slice(0, 70))}…</small></span>${r ? `<i class="kc-mark ${r.ok === r.n ? 'ok' : 'bad'}">${r.ok}/${r.n}</i>` : ''}<em>›</em></button>`; }).join('')}`;
}
function caseStart(id) {
  const L = LX(), c = CASES.find((x) => x.id === id); if (!c) return;
  L.cs.cur = id; L.cs.st = 0; L.cs.ans = []; L.cs.ord = c.steps.map((s) => shuffle(s.o.map((_, i) => i))); save(false);
}
function caseView() {
  const L = LX(), C = L.cs, c = CASES.find((x) => x.id === C.cur); if (!c) { C.cur = null; return caseList(); }
  let h = `<button class="lab-link" data-x="cback">‹ Svi slučajevi</button>
    <div class="qz-card kc"><div class="kc-h"><span>🩺 ${esc(c.area)}</span><b>${esc(c.pt)}</b></div><p class="kc-st">${esc(c.st)}</p>
    <div class="qz-find">${c.labs.map(([n, v, f]) => `<div class="qz-f ${f || ''}"><span>${esc(n)}</span><b>${esc(v)} ${f === 'h' ? '↑' : f === 'l' ? '↓' : ''}</b></div>`).join('')}</div></div>`;
  c.steps.forEach((s, si) => {
    if (si > C.st) return;
    const a = C.ans[si], done = a != null, ord = C.ord[si] || s.o.map((_, i) => i);
    h += `<div class="qz-card kc-step"><div class="qz-q">${si + 1}. ${esc(s.q)}</div><div class="qz-opts">${ord.map((oi) => { const cls = !done ? '' : oi === 0 ? 'right' : oi === a ? 'wrong' : 'dim'; return `<button class="qz-o ${cls}" data-x="cans" data-si="${si}" data-oi="${oi}" ${done ? 'disabled' : ''}>${esc(s.o[oi])}</button>`; }).join('')}</div>
      ${done ? `<div class="qz-res ${a === 0 ? 'ok' : 'bad'}"><b>${a === 0 ? '✅ Tačno' : '❌ Netačno'}</b>${a === 0 ? '' : ` – tačno je: <b>${esc(s.o[0])}</b>`}</div><div class="kc-why">💡 ${esc(s.why)}</div>` : ''}</div>`;
  });
  const fin = C.ans.length === c.steps.length && C.ans.every((x) => x != null);
  if (fin) {
    const ok = C.ans.filter((x) => x === 0).length;
    h += `<div class="qz-card kc-end"><div class="kc-score ${ok === c.steps.length ? 'ok' : 'bad'}">${ok === c.steps.length ? '🏆' : '📌'} ${ok}/${c.steps.length} tačno</div>
      <div class="lab-pf"><b>Dijagnoza</b><p>${esc(c.dx)}</p></div>${c.pearl ? `<div class="lab-note">⭐ ${esc(c.pearl)}</div>` : ''}
      ${typeof SCH_BY !== 'undefined' ? schLinks((c.sch || []).map((x) => SCH_BY[x]).filter(Boolean)) : ''}
      <button class="btn primary qz-next" data-x="crand">Sledeći slučaj ›</button></div>`;
  } else if (C.ans[C.st] != null) h += `<button class="btn primary qz-next" data-x="cnext">Dalje ›</button>`;
  return h;
}

// ================================================================ KVIZ IZ ŠEMA
const isArrowish = (t) => /^(↑↑|↑|↓|N|\+|−|–|\+\/−|N\/↑|N\/↓|↓\/N|↑\/N)$/.test(String(t).trim());
function sqBank() {
  if (sqBank.b) return sqBank.b;
  const B = [];
  for (const sc of SCH) sc.blocks.forEach((b, bi) => {
    if (false && b.type === 'table' && b.rows.length >= 4 && b.cols.length >= 2) {
      const col = (j) => b.rows.map((r) => String(r[j]));
      const uniq = (a) => new Set(a).size === a.length;
      let ac = -1;
      if (b.cols[0] && uniq(col(0)) && !col(0).some(isArrowish)) ac = 0; else if (uniq(col(b.cols.length - 1)) && !col(b.cols.length - 1).some(isArrowish)) ac = b.cols.length - 1;
      if (ac < 0) return;
      const clue = (r) => b.cols.map((c, j) => (j === ac ? null : `${c || '•'}: ${r[j]}`)).filter(Boolean).join(' | ');
      const clues = b.rows.map(clue);
      b.rows.forEach((r, ri) => { if (clues.filter((x) => x === clues[ri]).length === 1) B.push({ key: `${sc.id}:t${bi}:${ri}`, kind: 'tab', sc, b, ri, ac }); });
    }
    if (false && b.type === 'tree') {
      const all = []; const walk = (n, par, anc) => { all.push({ n, anc }); (n.k || []).forEach((ch) => walk(ch, n, [...anc, n])); }; walk(b.root, null, []);
      all.forEach(({ n, anc }, i) => { if (!n.e || !anc.length) return; const par = anc[anc.length - 1]; const pool = all.filter((x) => x.n !== n && !anc.includes(x.n) && x.n.t !== n.t);
        if (pool.length >= 3) B.push({ key: `${sc.id}:r${bi}:${i}`, kind: 'tree', sc, n, par, pool: pool.map((x) => x.n.t), sib: (par.k || []).filter((x) => x !== n).map((x) => x.t) }); });
    }
    if (false && b.type === 'chart' && b.series.length >= 3) {
      const pk = b.series.map((s) => { let m = s.p[0]; for (const p of s.p) if (p[1] > m[1]) m = p; return m[0]; });
      for (const dir of ['first', 'last']) { const sorted = pk.map((x, i) => [x, i]).sort((a, c) => (dir === 'first' ? a[0] - c[0] : c[0] - a[0])); if (Math.abs(sorted[0][0] - sorted[1][0]) >= b.xmax * 0.06) B.push({ key: `${sc.id}:c${bi}:${dir}`, kind: 'peak', sc, b, bi, dir, ans: sorted[0][1] }); }
    }
    if (b.type === 'epf') b.pats.forEach((p, pi) => B.push({ key: `${sc.id}:e${bi}:${pi}`, kind: 'epf', sc, b, pi }));
    if (b.type === 'micro') b.items.forEach((it, i) => B.push({ key: `${sc.id}:m${bi}:${it.k}`, kind: 'micro', sc, it, pool: sc.blocks.filter((x) => x.type === 'micro').flatMap((x) => x.items) }));
    if (b.type === 'swatch') b.items.forEach((it, i) => B.push({ key: `${sc.id}:s${bi}:${i}`, kind: 'swatch', sc, it, pool: b.items }));
  });
  if (typeof MCQ !== 'undefined') for (const m of MCQ) B.push({ key: 'q:' + m.id, kind: 'mcq', sc: MCQ_SC(m), m });
  return (sqBank.b = B);
}
const SQ_BY = () => (sqBank.m || (sqBank.m = Object.fromEntries(sqBank().map((q) => [q.key, q]))));
function sqMake(q) {
  if (q.kind === 'mcq') return { right: q.m.o[0], opts: shuffle([...q.m.o]) };
  if (q.kind === 'tab') { const right = String(q.b.rows[q.ri][q.ac]), cl = (r) => q.b.cols.map((c, j) => (j === q.ac ? '' : r[j])).join('|'); const others = shuffle(q.b.rows.filter((r, i) => i !== q.ri && cl(r) !== cl(q.b.rows[q.ri])).map((r) => String(r[q.ac]))).slice(0, 3); return { right, opts: shuffle([right, ...others]) }; }
  if (q.kind === 'tree') { const right = q.n.t, s = shuffle(q.sib.filter((t) => t !== right)), rest = shuffle(q.pool.filter((t) => !s.includes(t) && t !== right)); const o = [...new Set([...s, ...rest])].slice(0, 3); return { right, opts: shuffle([right, ...o]) }; }
  if (q.kind === 'peak') { const right = q.b.series[q.ans].n, o = shuffle(q.b.series.filter((_, i) => i !== q.ans).map((s) => s.n)).slice(0, 3); return { right, opts: shuffle([right, ...o]) }; }
  if (q.kind === 'micro' || q.kind === 'swatch') { const right = q.it.n, o = shuffle(q.pool.filter((x) => x !== q.it).map((x) => x.n)).slice(0, 3); return { right, opts: shuffle([right, ...o]) }; }
  const right = q.b.pats[q.pi].n, o = shuffle(q.b.pats.filter((_, i) => i !== q.pi).map((p) => p.n)).slice(0, 3); return { right, opts: shuffle([right, ...o]) };
}
function sqNew() {
  const L = LX(), Q = L.sq, pool = sqBank().filter((q) => L.sqa === 'sve' || q.sc.area === L.sqa);
  if (!pool.length) { L.sqc = null; return; }
  const wt = pool.map((q) => 1 + 4 * (Q.w[q.key] || 0) + (Q.seen[q.key] ? 0 : 1.2));
  for (let t = 0; t < 20; t++) {
    let x = Math.random() * wt.reduce((s, w) => s + w, 0), i = 0; while (x > wt[i]) { x -= wt[i]; i++; }
    const q = pool[Math.min(i, pool.length - 1)]; if (L.sqc && L.sqc.key === q.key && pool.length > 1) continue;
    const mk = sqMake(q); if (mk.opts.length < 3) continue;
    L.sqc = { key: q.key, right: mk.right, opts: mk.opts, ans: null }; save(false); return;
  }
}
function sqQuestionHtml(q) {
  if (q.kind === 'mcq') return `<div class="qz-q sq-mcq">${esc(q.m.q)}</div>`;
  if (q.kind === 'tab') return `<div class="qz-q">📊 ${esc(q.sc.name)}</div><div class="qz-find">${q.b.cols.map((c, j) => (j === q.ac ? '' : `<div class="qz-f"><span>${esc(c || '•')}</span><b>${typeof schCell === 'function' ? schCell(q.b.rows[q.ri][j]) : esc(q.b.rows[q.ri][j])}</b></div>`)).join('')}</div><div class="qz-q">${esc(q.b.cols[q.ac] || 'Šta je')} – koji odgovor odgovara?</div>`;
  if (q.kind === 'tree') return `<div class="qz-q">🌳 ${esc(q.sc.name)}</div><div class="sq-path"><span>${esc(q.par.t)}</span><i>↓</i><span class="sq-e">${esc(q.n.e)}</span><i>↓</i><span class="sq-x">?</span></div><div class="qz-q">Šta sledi u šemi?</div>`;
  if (q.kind === 'peak') return `<div class="qz-q">📈 ${esc(q.sc.name)}</div><p class="meta">${esc(q.b.title || '')}</p><div class="qz-q">Koji marker ${q.dir === 'first' ? '<b>najranije</b>' : '<b>najkasnije</b>'} dostiže svoj maksimum?</div>`;
  if (q.kind === 'micro') return `<div class="qz-q">🔬 ${esc(q.sc.name)}</div><div class="sq-mx">${typeof UFOTO !== 'undefined' && UFOTO[q.it.k] ? `<img class="sq-img" src="${UFOTO[q.it.k].f}" alt="">` : umxSvg(q.it.k, true)}</div><div class="qz-q">Šta se vidi u vidnom polju?</div>`;
  if (q.kind === 'swatch') return `<div class="qz-q">🎨 Boja urina</div><div class="sq-sw"><i class="us-tube big" style="--uc:${q.it.col}"></i><p>${esc(q.it.d)}</p></div><div class="qz-q">Kako se opisuje ovakav urin?</div>`;
  return `<div class="qz-q">🧪 Elektroforeza proteina seruma</div>${schEpf({ pats: [Object.assign({}, q.b.pats[q.pi], { n: '?', d: '' })] }).replace('epf-g', 'epf-g one')}<div class="qz-q">Koji je ovo obrazac?</div>`;
}
function sqExplain(q) {
  let h = '';
    if (q.kind === 'mcq') h += `<div class="kc-why">💡 ${esc(q.m.w)}</div>`;
    if (q.kind === 'tree' && q.n.d) h += `<div class="kc-why">💡 ${esc(q.n.d)}</div>`;
    if (q.kind === 'peak') h += `<div class="sq-ch">${schChart(q.b, q.bi)}</div>`;
    if (q.kind === 'micro' && typeof UFOTO !== 'undefined' && UFOTO[q.it.k]) h += `<div class="sq-mx">${umxSvg(q.it.k)}<small class="meta">Šema · 📷 ${esc(UFOTO[q.it.k].a)}, ${esc(UFOTO[q.it.k].l)}</small></div>`;
    if (q.kind === 'micro') h += `<div class="kc-why">💡 ${q.it.ph ? `<b>pH ${esc(q.it.ph)}</b> · ` : ''}${esc(q.it.d)}</div>`;
    if (q.kind === 'epf' && q.b.pats[q.pi].d) h += `<div class="kc-why">💡 ${esc(q.b.pats[q.pi].d)}</div>`;
  return h;
}
function sqTab() {
  const L = LX(), Q = L.sq, areas = ['sve', ...new Set(sqBank().map((q) => q.sc.area))];
  if (!L.sqc || !SQ_BY()[L.sqc.key]) sqNew();
  const pct = Q.n ? Math.round(100 * Q.ok / Q.n) : 0;
  let h = `<div class="qz-stats"><div><b>${Q.ok}/${Q.n}</b><small>tačno${Q.n ? ' · ' + pct + ' %' : ''}</small></div><div><b>${Q.st}</b><small>niz</small></div><div><b>${Q.best}</b><small>najbolji niz</small></div><div><b>${Object.keys(Q.seen).length}/${sqBank().length}</b><small>pitanja</small></div></div>
    <div class="chips lab-chips">${areas.map((a) => `<button class="chip ${L.sqa === a ? 'on' : ''}" data-x="sqa" data-v="${esc(a)}">${a === 'sve' ? 'Sve oblasti' : esc(a)}</button>`).join('')}</div>`;
  const c = L.sqc; if (!c) return h + '<p class="meta">Nema pitanja za ovu oblast.</p>';
  const q = SQ_BY()[c.key], done = c.ans != null;
  h += `<div class="qz-card">${sqQuestionHtml(q)}<div class="qz-opts">${c.opts.map((o, i) => { const cls = !done ? '' : o === c.right ? 'right' : i === c.ans ? 'wrong' : 'dim'; return `<button class="qz-o ${cls}" data-x="sqans" data-i="${i}" ${done ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div></div>`;
  if (done) {
    const ok = c.opts[c.ans] === c.right;
    h += `<div class="qz-res ${ok ? 'ok' : 'bad'}"><b>${ok ? '✅ Tačno!' : '❌ Netačno'}</b> ${ok ? '' : `Tačno je: <b>${esc(c.right)}</b>`}</div>`;
    h += sqExplain(q);
    h += schLinks([q.sc]) + `<button class="btn primary qz-next" data-x="sqnext">Sledeće pitanje ›</button>`;
  }
  h += `<div class="qz-foot">${Q.n ? '<button class="btn small" data-x="sqreset">Poništi statistiku</button>' : ''}<small>Pitanja se prave iz svih ${SCH.length} šema; ona na koja pogrešiš vraćaju se češće dok ih ne savladaš.</small></div>`;
  return h;
}

// ================================================================ NAVIGACIJA UNUTAR TABOVA
const TM = [['mark', '↓N↑ Označi'], ['num', '🔢 Unos nalaza'], ['calc', '🧮 Kalkulatori'], ['abg', '🫁 Gasne']];
const UM = [['dan', '📅 Danas'], ['lek', '📚 Lekcije'], ['qz', '🧪 Obrasci'], ['case', '🩺 Slučaj'], ['sq', '📊 Šeme']];
const modeNav = (list, cur, x) => `<div class="seg md-seg">${list.map(([k, t]) => `<button class="${cur === k ? 'on' : ''}" data-x="${x}" data-v="${k}">${t}</button>`).join('')}</div>`;
function tumView() { const L = LX(); return modeNav(TM, L.tm, 'tm') + (L.tm === 'num' ? numTab() : L.tm === 'calc' ? calcTab() : L.tm === 'abg' && typeof abgTab === 'function' ? abgTab() : labTum()); }
function uciView() { const L = LX(); return modeNav(UM, L.um, 'um') + (L.um === 'dan' && typeof trTab === 'function' ? trTab() : L.um === 'case' ? (L.cs.cur ? caseView() : caseList()) : L.um === 'sq' ? sqTab() : L.um === 'lek' && typeof lkLibTab === 'function' ? lkLibTab() : labQuiz()); }
function afterRender() { const L = LX(); const c = L.sub === 'uci' ? (L.um === 'sq' ? L.sqc : L.um === 'dan' && L.tr && L.tr.day ? L.tr.day.cur : null) : null; if (c && c.ans != null) { const q = SQ_BY()[c.key]; if (q && q.kind === 'peak') schChartBind($('#view'), q.sc); } if (L.sub === 'uci' && typeof LK_VIS !== 'undefined' && LK_VIS.length && $('#view .lk-vis .ch[data-ch]')) schChartBind($('#view'), { blocks: LK_VIS }); if (L.sub === 'uci' && L.um === 'lek') document.querySelectorAll('.lk-chips').forEach((c) => { const o = c.querySelector('.chip.on'); if (o) c.scrollLeft = Math.max(0, o.offsetLeft - c.offsetLeft - 16); }); if (L.sub === 'tum' && L.tm === 'abg' && typeof abgAfter === 'function') abgAfter(); }

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-x]'); if (!b || b.closest('#sheet')) return;
  const L = LX(), x = b.dataset.x; haptic();
  if (x === 'tm') { L.tm = b.dataset.v; save(false); render(); return window.scrollTo(0, 0); }
  if (x === 'um') { if (b.dataset.v === 'lek' && L.um !== 'lek' && typeof LKS === 'function') { const K = LKS(); K.cur = null; K.q = null; K.list = false; } L.um = b.dataset.v; save(false); render(); return window.scrollTo(0, 0); }
  if (x === 'calc') return calcOpen(b.dataset.id);
  if (x === 'ana') { const a = LAB_BY[b.dataset.id], v = b.dataset.v != null ? num(b.dataset.v) : null; return labSheetOpen(`<h3>${esc(a.name)} <span class="lab-ab">${esc(a.ab)}</span></h3><p class="meta" style="margin:-4px 0 8px">Ref. ${esc(a.ref)}</p>${labAnaHtml(a, v)}`); }
  if (x === 'nsx') { L.nsx = b.dataset.v; save(false); return render(); }
  if (x === 'nclear') { if (!confirm('Obrisati sve unete vrednosti?')) return; L.nv = {}; save(false); return render(); }
  if (x === 'tomark') { L.m = {}; for (const [k, v] of Object.entries(L.nv)) { const n = num(v); if (n != null && NUMREF[k]) L.m[k] = nflag(k, n, L.nsx); } L.tm = 'mark'; L.g = 'oznaceno'; save(false); render(); return window.scrollTo(0, 0); }
  if (x === 'csa') { L.csa = b.dataset.v; save(false); return render(); }
  if (x === 'copen') { caseStart(b.dataset.id); render(); return window.scrollTo(0, 0); }
  if (x === 'cback') { L.cs.cur = null; save(false); render(); return window.scrollTo(0, 0); }
  if (x === 'crand') {
    const C = L.cs, pool = CASES.filter((c) => (L.csa === 'sve' || c.area === L.csa) && c.id !== C.cur), un = pool.filter((c) => !C.res[c.id]);
    const wr = pool.filter((c) => C.res[c.id] && C.res[c.id].ok < C.res[c.id].n), pick = (a) => a[rnd(a.length)];
    const c = un.length ? pick(un) : wr.length && Math.random() < 0.7 ? pick(wr) : pick(pool.length ? pool : CASES);
    caseStart(c.id); render(); return window.scrollTo(0, 0);
  }
  if (x === 'cans') {
    const C = L.cs, si = +b.dataset.si; if (C.ans[si] != null) return; C.ans[si] = +b.dataset.oi;
    const c = CASES.find((y) => y.id === C.cur);
    if (C.ans.filter((y) => y != null).length === c.steps.length) C.res[C.cur] = { ok: C.ans.filter((y) => y === 0).length, n: c.steps.length };
    haptic(C.ans[si] === 0 ? 10 : [30, 40, 30]); save(false); render();
    const r = $$('.kc-step')[si]; if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); return;
  }
  if (x === 'cnext') { L.cs.st++; save(false); render(); const r = $$('.kc-step')[L.cs.st]; if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (x === 'sqa') { L.sqa = b.dataset.v; L.sqc = null; save(false); return render(); }
  if (x === 'sqans') {
    const c = L.sqc; if (!c || c.ans != null) return; c.ans = +b.dataset.i; const ok = c.opts[c.ans] === c.right, Q = L.sq;
    Q.n++; Q.seen[c.key] = 1; if (ok) { Q.ok++; Q.st++; Q.best = Math.max(Q.best, Q.st); if (Q.w[c.key]) { Q.w[c.key]--; if (!Q.w[c.key]) delete Q.w[c.key]; } } else { Q.st = 0; Q.w[c.key] = (Q.w[c.key] || 0) + 1; }
    haptic(ok ? 10 : [30, 40, 30]); save(false); render(); const r = $('.qz-res'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
  }
  if (x === 'sqnext') { sqNew(); render(); return window.scrollTo(0, 0); }
  if (x === 'sqreset') { if (!confirm('Poništiti statistiku kviza iz šema?')) return; L.sq = { ok: 0, n: 0, st: 0, best: 0, w: {}, seen: {} }; save(false); return render(); }
});
document.addEventListener('input', (e) => {
  const el = e.target; if (!el.dataset || el.dataset.nv === undefined || el.closest('#sheet')) return;
  const L = LX(), k = el.dataset.nv;
  if (k === '_age') L.nage = el.value; else if (el.value.trim() === '') delete L.nv[k]; else L.nv[k] = el.value;
  save(false);
  if (k !== '_age') { const f = $('#nvf-' + k), n = num(el.value), fl = n != null ? nflag(k, n, L.nsx) : ''; if (f) { f.className = 'nv-f ' + fl; f.textContent = fl ? arw(k, fl) : ''; } }
  const r = $('#nvRes'); if (r) r.innerHTML = numResHtml();
});
