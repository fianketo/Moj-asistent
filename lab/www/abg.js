/* Tumač gasnih analiza (acido-bazni status) – korak po korak, sa vežbama. Edukativno, ne zamenjuje kliničku procenu. */
'use strict';
const KPA = 7.50062; // 1 kPa = 7,5 mmHg
const AB_F = [
  ['ph', 'pH', '', '7,35–7,45'], ['pco2', 'pCO₂', 'u', ''], ['hco3', 'HCO₃⁻', 'mmol/L', '22–26'],
  ['na', 'Na⁺', 'mmol/L', '135–145'], ['cl', 'Cl⁻', 'mmol/L', '98–107'], ['alb', 'Albumin', 'g/L', '35–50'],
  ['k', 'K⁺', 'mmol/L', '3,5–5,1'], ['lakt', 'Laktat', 'mmol/L', '< 2'], ['glu', 'Glukoza', 'mmol/L', '3,9–6,1'],
  ['urea', 'Urea', 'mmol/L', '2,5–7,5'], ['osm', 'Osmolal.', 'merena mOsm/kg', '275–295'],
];
const AB_NV = ['na', 'cl', 'hco3', 'alb', 'k', 'lakt', 'glu', 'urea', 'osm'];
const AB_PRIM = [['mac', 'Metabolička acidoza'], ['malk', 'Metabolička alkaloza'], ['racid', 'Respiratorna acidoza'], ['ralk', 'Respiratorna alkaloza'], ['mix', 'Mešoviti poremećaj'], ['norm', 'Uredan nalaz']];
// vežbe: pCO₂ u mmHg
const AB_EX = [
  { id: 'dka', t: 'Mladić sa DM tip 1', s: 'Tri dana povraća, duboko i ubrzano diše (Kussmaul), zadah na aceton.', v: { ph: 7.19, pco2: 19, hco3: 7, na: 132, cl: 96, alb: 42, glu: 31, urea: 9, lakt: 1.8, k: 5.6 }, a: 'mac', p: 'DKA: povišen AG, delta odnos ≈ 1 (čista HAGMA), respiratorna kompenzacija po Winteru adekvatna. K⁺ je „visok” iako je ukupni kalijum u telu snižen.' },
  { id: 'dij', t: 'Žena sa koleričnim prolivom', s: 'Pet dana vodenaste stolice, suva sluzokoža.', v: { ph: 7.29, pco2: 30, hco3: 14, na: 138, cl: 114, alb: 38, k: 3.1 }, a: 'mac', p: 'Gubitak HCO₃⁻ stolicom → hiperhloremijska acidoza sa NORMALNIM anjonskim procepom. Urinarni anjonski procep je negativan (bubreg dobro izlučuje NH₄⁺) – za razliku od RTA.' },
  { id: 'pov', t: 'Muškarac sa stenozom pilorusa', s: 'Nedelju dana povraća sve što pojede.', v: { ph: 7.52, pco2: 48, hco3: 38, na: 136, cl: 86, alb: 42, k: 2.9 }, a: 'malk', p: 'Gubitak HCl → hlorid-responzivna metabolička alkaloza (Cl u urinu < 20). Leči se fiziološkim rastvorom i nadoknadom K⁺. Hipoventilacija kao kompenzacija je očekivana.' },
  { id: 'hobp', t: 'Pušač sa HOBP, egzacerbacija', s: 'Pospan, cijanotičan, „pink puffer” prešao u „blue bloater”.', v: { ph: 7.28, pco2: 70, hco3: 32 }, a: 'racid', p: 'HCO₃⁻ je između očekivanog za akutnu (27) i hroničnu (34) – akutna egzacerbacija na hroničnu respiratornu acidozu.' },
  { id: 'opi', t: 'Mladić nađen bez svesti', s: 'Mioza, frekvenca disanja 6/min, tragovi uboda.', v: { ph: 7.21, pco2: 65, hco3: 26 }, a: 'racid', p: 'Akutna respiratorna acidoza (bubreg nije stigao da kompenzuje) – predoziranje opioidima → nalokson.' },
  { id: 'anks', t: 'Studentkinja pred ispit', s: 'Trnjenje oko usta i prstiju, karpopedalni spazam, ubrzano diše.', v: { ph: 7.55, pco2: 25, hco3: 22 }, a: 'ralk', p: 'Akutna respiratorna alkaloza – hiperventilacija. Alkaloza snižava jonizovani Ca²⁺ → tetanija. Pre „anksioznosti” isključi hipoksemiju i plućnu emboliju!' },
  { id: 'asa', t: 'Žena popila „šaku” aspirina', s: 'Zujanje u ušima, mučnina, ubrzano disanje.', v: { ph: 7.45, pco2: 20, hco3: 14, na: 140, cl: 103, alb: 40 }, a: 'mix', p: 'Salicilati: primarna respiratorna alkaloza (stimulacija centra za disanje) + metabolička acidoza sa povišenim AG. pH može biti normalan!' },
  { id: 'eg', t: 'Muškarac popio „antifriz”', s: 'Pijan bez mirisa na alkohol, kasnije oligurija; u urinu kristali oksalata.', v: { ph: 7.15, pco2: 18, hco3: 6, na: 140, cl: 102, alb: 40, glu: 5, urea: 5, osm: 322 }, a: 'mac', p: 'Visok AG + visok OSMOLALNI procep → toksični alkoholi (etilen-glikol, metanol). Lečenje: fomepizol/etanol, hemodijaliza.' },
  { id: 'sep', t: 'Septični bolesnik u JIL', s: 'Hipotenzija, laktat visok, albumin nizak.', v: { ph: 7.33, pco2: 35, hco3: 18, na: 136, cl: 106, alb: 20, lakt: 5 }, a: 'mac', p: 'Zamka: nekorigovani AG = 12 izgleda normalno, ali korigovan za albumin je ~17 → laktatna acidoza. Albumin je glavni „nemereni anjon”.' },
  { id: 'dkap', t: 'Dijabetičar koji i povraća', s: 'Glikemija 28, ketoni u urinu +++, povraća dva dana.', v: { ph: 7.40, pco2: 39, hco3: 23, na: 140, cl: 96, alb: 40, glu: 28 }, a: 'mix', p: 'Normalan pH, pCO₂ i HCO₃⁻ – a AG je 21! Delta odnos > 2: HAGMA (ketoacidoza) prikrivena metaboličkom alkalozom (povraćanje). Uvek izračunaj AG.' },
  { id: 'trud', t: 'Trudnica u 3. trimestru', s: 'Bez tegoba, rutinska gasna analiza.', v: { ph: 7.44, pco2: 30, hco3: 20 }, a: 'ralk', p: 'Fiziološka hronična respiratorna alkaloza (progesteron stimuliše disanje), bubrežna kompenzacija spušta HCO₃⁻.' },
  { id: 'ckd', t: 'Bolesnik sa hroničnom bubrežnom slabošću', s: 'Umor, mučnina, svrab; eGFR 12.', v: { ph: 7.30, pco2: 30, hco3: 15, na: 138, cl: 104, alb: 38, urea: 35, k: 5.8 }, a: 'mac', p: 'Uremijska acidoza: zadržavanje sulfata i fosfata → povišen AG; delta odnos 0,8–1 (često udružena i hiperhloremijska komponenta).' },
];
const AB_BY = Object.fromEntries(AB_EX.map((x) => [x.id, x]));
function ABS() {
  const L = LX();
  if (!L.abg) { L.abg = { v: {}, u: 'kpa', ex: null, ans: null }; for (const k of AB_NV) if (L.nv && L.nv[k] != null && L.nv[k] !== '') L.abg.v[k] = L.nv[k]; }
  return L.abg;
}
const abF = (x, d = 1) => (x == null ? '–' : (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ','));
const abP = (mm, u) => (u === 'kpa' ? abF(mm / KPA, 1) + ' kPa' : abF(mm, 0) + ' mmHg');
// glavni algoritam: vraća korake i šifru primarnog poremećaja
function abgInterp(S) {
  const g = (k) => num(S.v[k]);
  const ph = g('ph'), pr = g('pco2'), hc = g('hco3'), na = g('na'), cl = g('cl'), alb = g('alb'), lak = g('lakt'), glu = g('glu'), ur = g('urea'), osm = g('osm');
  if (ph == null || pr == null || hc == null) return { steps: [], miss: true };
  const pc = S.u === 'kpa' ? pr * KPA : pr, P = (x) => abP(x, S.u), st = [], dis = new Set();
  const add = (h, b, c = 'n') => st.push({ h, b, c });
  // 0 – provera unosa (Henderson)
  const H = (24 * pc) / hc, phc = 9 - Math.log10(H);
  if (Math.abs(phc - ph) > 0.04) add('Provera unosa', `Po Hendersonovoj jednačini (H⁺ = 24 × pCO₂ / HCO₃⁻) ovim vrednostima odgovara pH ≈ <b>${abF(phc, 2)}</b>, a uneto je ${abF(ph, 2)}. Proveri jedinice (kPa/mmHg) i da li su vrednosti iz istog uzorka.`, 'w');
  // 1 – pH
  const acid = ph < 7.35, alk = ph > 7.45;
  add('1. pH – acidemija ili alkalemija?', acid ? `pH ${abF(ph, 2)} &lt; 7,35 → <b>acidemija</b>.` : alk ? `pH ${abF(ph, 2)} &gt; 7,45 → <b>alkalemija</b>.` : `pH ${abF(ph, 2)} je u granicama 7,35–7,45. Normalan pH NE isključuje poremećaj – gledaj pCO₂, HCO₃⁻ i anjonski procep.`, acid || alk ? 'h' : 'n');
  // 2 – primarni poremećaj
  let prim = 'norm', pb = '';
  const lowH = hc < 22, hiH = hc > 26, hiC = pc > 45, lowC = pc < 35;
  if (acid) {
    if (lowH && hiC) { prim = 'mix'; dis.add('mac'); dis.add('racid'); pb = 'I HCO₃⁻ nizak i pCO₂ visok – <b>mešovita metabolička i respiratorna acidoza</b> (npr. srčani zastoj, teški edem pluća).'; }
    else if (lowH) { prim = 'mac'; pb = `HCO₃⁻ ${abF(hc, 0)} &lt; 22 objašnjava acidemiju → <b>metabolička acidoza</b>.`; }
    else if (hiC) { prim = 'racid'; pb = `pCO₂ ${P(pc)} je povišen i objašnjava acidemiju → <b>respiratorna acidoza</b>.`; }
    else pb = 'Ni pCO₂ ni HCO₃⁻ ne objašnjavaju acidemiju – proveri unos.';
  } else if (alk) {
    if (hiH && lowC) { prim = 'mix'; dis.add('malk'); dis.add('ralk'); pb = 'I HCO₃⁻ visok i pCO₂ nizak – <b>mešovita metabolička i respiratorna alkaloza</b> (npr. povraćanje + bol/sepsa).'; }
    else if (hiH) { prim = 'malk'; pb = `HCO₃⁻ ${abF(hc, 0)} &gt; 26 objašnjava alkalemiju → <b>metabolička alkaloza</b>.`; }
    else if (lowC) { prim = 'ralk'; pb = `pCO₂ ${P(pc)} je snižen i objašnjava alkalemiju → <b>respiratorna alkaloza</b>.`; }
    else pb = 'Ni pCO₂ ni HCO₃⁻ ne objašnjavaju alkalemiju – proveri unos.';
  } else {
    if (lowH && lowC) { prim = ph < 7.40 ? 'mac' : 'ralk'; pb = `HCO₃⁻ i pCO₂ su oba sniženi uz normalan pH: ili potpuno kompenzovan poremećaj ili mešovit. pH ${ph < 7.40 ? '&lt;' : '≥'} 7,40 ukazuje da je primaran verovatno <b>${ph < 7.40 ? 'metabolička acidoza' : 'respiratorna alkaloza'}</b> (kompenzacija retko vraća pH do potpune normale – sumnjaj i na mešovit).`; }
    else if (hiH && hiC) { prim = ph < 7.40 ? 'racid' : 'malk'; pb = `HCO₃⁻ i pCO₂ su oba povišeni uz normalan pH. pH ${ph < 7.40 ? '&lt;' : '≥'} 7,40 → verovatno primarna <b>${ph < 7.40 ? 'respiratorna acidoza (hronična)' : 'metabolička alkaloza'}</b>, ili mešovit poremećaj.`; }
    else if (lowH && hiC) { prim = 'mix'; dis.add('mac'); dis.add('racid'); pb = 'Nizak HCO₃⁻ i visok pCO₂ uz normalan pH – suprotni poremećaji se poništavaju → <b>mešovit</b>.'; }
    else if (hiH && lowC) { prim = 'mix'; dis.add('malk'); dis.add('ralk'); pb = 'Visok HCO₃⁻ i nizak pCO₂ uz normalan pH → <b>mešovit</b>.'; }
    else pb = 'pCO₂ i HCO₃⁻ su u granicama. Ako je anjonski procep povišen – postoji skriveni poremećaj (videti korak 4).';
  }
  if (['mac', 'malk', 'racid', 'ralk'].includes(prim)) dis.add(prim);
  add('2. Primarni poremećaj', pb, prim === 'norm' ? 'n' : 'h');
  // 3 – kompenzacija
  if (prim === 'mac' || (prim === 'mix' && dis.has('mac') && !dis.has('racid'))) {
    const e = 1.5 * hc + 8; let b = `Winterova formula: očekivani pCO₂ = 1,5 × HCO₃⁻ + 8 ± 2 = <b>${P(e - 2)} – ${P(e + 2)}</b>. Izmereno ${P(pc)}`, c = 'n';
    if (pc > e + 2) { b += ' – <b>viši od očekivanog → pridružena respiratorna acidoza</b> (zamor, depresija disanja).'; c = 'h'; dis.add('racid'); prim = 'mix'; }
    else if (pc < e - 2) { b += ' – <b>niži od očekivanog → pridružena respiratorna alkaloza</b> (sepsa, salicilati, ciroza).'; c = 'h'; dis.add('ralk'); prim = 'mix'; }
    else b += ' – adekvatna respiratorna kompenzacija.';
    add('3. Kompenzacija (pluća)', b + ' <small>Brza provera: pCO₂ (mmHg) ≈ poslednje dve cifre pH.</small>', c);
  } else if (prim === 'malk') {
    const e = 0.7 * hc + 21; let b = `Očekivani pCO₂ = 0,7 × HCO₃⁻ + 21 ± 2 = <b>${P(e - 2)} – ${P(e + 2)}</b>. Izmereno ${P(pc)}`, c = 'n';
    if (pc > e + 2) { b += ' – viši → <b>pridružena respiratorna acidoza</b>.'; c = 'h'; dis.add('racid'); prim = 'mix'; }
    else if (pc < e - 2) { b += ' – niži → <b>pridružena respiratorna alkaloza</b>.'; c = 'h'; dis.add('ralk'); prim = 'mix'; }
    else b += ' – adekvatna kompenzacija (hipoventilacija; pCO₂ retko raste preko ~55 mmHg).';
    add('3. Kompenzacija (pluća)', b, c);
  } else if (prim === 'racid') {
    const d = pc - 40, ea = 24 + 0.1 * d, ec = 24 + 0.35 * d; let b = `pCO₂ je ${abF(d, 0)} mmHg iznad 40. Očekivani HCO₃⁻: akutno 24 + 0,1 × Δ = <b>${abF(ea, 0)}</b>, hronično 24 + 0,35 × Δ = <b>${abF(ec, 0)}</b>. Izmereno ${abF(hc, 0)} → `, c = 'n';
    if (hc < ea - 2) { b += '<b>niži od akutnog → pridružena metabolička acidoza</b>.'; c = 'h'; dis.add('mac'); prim = 'mix'; }
    else if (hc <= ea + 2) b += '<b>akutna</b> respiratorna acidoza (bubreg još nije kompenzovao).';
    else if (hc < ec - 2) b += '<b>akutna na hroničnu</b> (delimična bubrežna kompenzacija).';
    else if (hc <= ec + 2) b += '<b>hronična</b> respiratorna acidoza (puna bubrežna kompenzacija za 3–5 dana).';
    else { b += '<b>viši od hroničnog → pridružena metabolička alkaloza</b> (npr. diuretici kod HOBP).'; c = 'h'; dis.add('malk'); prim = 'mix'; }
    add('3. Kompenzacija (bubreg)', b, c);
  } else if (prim === 'ralk') {
    const d = 40 - pc, ea = 24 - 0.2 * d, ec = 24 - 0.4 * d; let b = `pCO₂ je ${abF(d, 0)} mmHg ispod 40. Očekivani HCO₃⁻: akutno 24 − 0,2 × Δ = <b>${abF(ea, 0)}</b>, hronično 24 − 0,4 × Δ = <b>${abF(ec, 0)}</b>. Izmereno ${abF(hc, 0)} → `, c = 'n';
    if (hc > ea + 2) { b += '<b>viši od akutnog → pridružena metabolička alkaloza</b>.'; c = 'h'; dis.add('malk'); prim = 'mix'; }
    else if (hc >= ea - 2) b += '<b>akutna</b> respiratorna alkaloza.';
    else if (hc > ec + 2) b += '<b>delimično kompenzovana</b> (između akutne i hronične).';
    else if (hc >= ec - 2) b += '<b>hronična</b> respiratorna alkaloza.';
    else { b += '<b>niži od hroničnog → pridružena metabolička acidoza</b>.'; c = 'h'; dis.add('mac'); prim = 'mix'; }
    add('3. Kompenzacija (bubreg)', b, c);
  }
  // 4 – anjonski procep
  let agc = null;
  if (na != null && cl != null) {
    const ag = na - (cl + hc); agc = alb != null ? ag + 0.25 * (40 - alb) : ag;
    const hi = agc > 12;
    let b = `AG = Na⁺ − (Cl⁻ + HCO₃⁻) = ${abF(na, 0)} − (${abF(cl, 0)} + ${abF(hc, 0)}) = <b>${abF(ag, 0)}</b> mmol/L (norma 8–12).`;
    if (alb != null && alb !== 40) b += ` Korigovan za albumin: AG + 0,25 × (40 − ${abF(alb, 0)}) = <b>${abF(agc, 1)}</b>.${alb < 35 && ag <= 12 && hi ? ' <b>Hipoalbuminemija je maskirala povišen AG!</b>' : ''}`;
    else if (alb == null) b += ' <small>Unesi albumin – svakih 10 g/L ispod 40 „sakrije” ~2,5 mmol/L AG-a.</small>';
    if (hi) { b += ' → <b>metabolička acidoza sa povišenim AG (HAGMA)</b>.'; dis.add('hag'); if (!dis.has('mac')) { dis.add('mac'); if (prim === 'norm') prim = 'mix'; else if (prim !== 'mac') prim = 'mix'; } }
    else if (dis.has('mac')) { b += ' → acidoza sa <b>normalnim AG (hiperhloremijska, NAGMA)</b>.'; dis.add('nag'); }
    else b += ' → u granicama.';
    add('4. Anjonski procep', b, hi ? 'h' : 'n');
    // 5 – delta odnos
    if (hi) {
      const dd = 24 - hc, dr = dd > 0.5 ? (agc - 12) / dd : Infinity; let b2 = `Δ odnos = (AG − 12) / (24 − HCO₃⁻) = ${abF(agc - 12, 1)} / ${abF(Math.max(dd, 0), 1)} = <b>${dr === Infinity ? '∞' : abF(dr, 2)}</b> → `, c2 = 'n';
      if (dr < 0.4) { b2 += 'pretežno <b>hiperhloremijska</b> acidoza (NAGMA).'; dis.add('nag'); c2 = 'w'; }
      else if (dr < 0.8) { b2 += '<b>HAGMA + NAGMA</b> zajedno (npr. DKA u oporavku, bubrežna insuficijencija, proliv + laktat).'; dis.add('nag'); c2 = 'h'; prim = 'mix'; }
      else if (dr <= 2) b2 += `čista HAGMA (DKA tipično ≈ 1, laktatna ≈ 1,6).`;
      else { b2 += '<b>HAGMA + metabolička alkaloza</b> (povraćanje, diuretici) ili prethodna hronična respiratorna acidoza.'; dis.add('malk'); c2 = 'h'; prim = 'mix'; }
      add('5. Delta odnos – ima li još nešto?', b2, c2);
    }
  } else if (dis.has('mac')) add('4. Anjonski procep', 'Unesi Na⁺ i Cl⁻ (i albumin) da se izračuna anjonski procep – ključan za uzrok metaboličke acidoze.', 'w');
  // 6 – osmolalni procep
  if (osm != null && na != null && glu != null && ur != null) {
    const co = 2 * na + glu + ur, og = osm - co, hi = og > 10;
    add('6. Osmolalni procep', `Izračunata osmolalnost = 2 × Na⁺ + glukoza + urea = <b>${abF(co, 0)}</b>; procep = ${abF(osm, 0)} − ${abF(co, 0)} = <b>${abF(og, 0)}</b> (norma &lt; 10). ${hi ? '<b>Povišen → osmotski aktivna supstanca: metanol, etilen-glikol, etanol, izopropanol (bez acidoze), manitol, propilen-glikol.</b>' + (dis.has('hag') ? ' HAGMA + visok osmolalni procep = toksični alkohol dok se ne dokaže suprotno.' : '') : 'U granicama.'}`, hi ? 'h' : 'n');
  } else if (dis.has('hag')) add('6. Osmolalni procep', 'Kod HAGMA nepoznatog uzroka unesi merenu osmolalnost, glukozu i ureu – visok osmolalni procep ukazuje na toksične alkohole.', 'w');
  // 7 – uzroci
  const C = [];
  if (dis.has('hag')) { const hl = (k) => (k ? ' ⬅' : ''); C.push(['Acidoza sa povišenim AG – GOLDMARK', [`<b>G</b>likoli (etilen-, propilen-glikol)`, `<b>O</b>ksoprolin (hronični paracetamol)`, `<b>L</b>-laktat (šok, sepsa, hipoksija, metformin)${hl(lak != null && lak > 2)}`, `<b>D</b>-laktat (kratko crevo)`, `<b>M</b>etanol`, `<b>A</b>spirin (salicilati)`, `<b>R</b>enalna insuficijencija (uremija)${hl(ur != null && ur > 20)}`, `<b>K</b>etoacidoza – dijabetesna, alkoholna, gladovanje${hl(glu != null && glu > 14)}`]]); }
  if (dis.has('nag') || (dis.has('mac') && !dis.has('hag') && agc != null)) C.push(['Acidoza sa normalnim AG (hiperhloremijska)', ['Dijareja, fistule (pankreasna, bilijarna), ileostoma', 'Renalna tubulska acidoza (tip 1, 2, 4)', 'Acetazolamid, ureteroenterostomija', 'Velike količine fiziološkog rastvora', 'Rani stadijum bubrežne slabosti', 'Razlikovanje: urinarni AG (Na + K − Cl) negativan = proliv; pozitivan = RTA']]);
  if (dis.has('malk')) C.push(['Metabolička alkaloza', ['<b>Hlorid-responzivna</b> (Cl u urinu &lt; 20): povraćanje, NG sonda, ranije uzimani diuretici, posthiperkapnija, vilozni adenom', '<b>Hlorid-rezistentna</b> (Cl u urinu &gt; 20): hiperaldosteronizam, Kušing, Barter/Gitelman, aktuelni diuretici, teška hipokalijemija', 'Unos alkalija (bikarbonat, mleko-alkali sindrom)']]);
  if (dis.has('racid')) C.push(['Respiratorna acidoza (hipoventilacija)', ['Depresija CNS: opioidi, benzodiazepini, anestezija, moždani udar', 'Neuromišićne: Guillain-Barré, miastenija, ALS, hipokalijemija', 'Pluća/disajni put: HOBP, teška astma (zamor!), opstrukcija', 'Zid grudnog koša: gojaznost-hipoventilacija, kifoskolioza, pneumotoraks']]);
  if (dis.has('ralk')) C.push(['Respiratorna alkaloza (hiperventilacija)', ['Hipoksemija: plućna embolija, pneumonija, edem pluća, visina', 'Sepsa (rani znak!), ciroza, trudnoća', 'Salicilati (rano), progesteron', 'Bol, anksioznost, panični napad – tek kad se ostalo isključi', 'Prekomerna mehanička ventilacija, bolesti CNS']]);
  if (C.length) add('7. Najčešći uzroci', C.map(([t, l]) => `<div class="abg-c"><b>${t}</b><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join(''), 'n');
  const nm = Object.fromEntries(AB_PRIM);
  const sum = [...dis].filter((d) => nm[d]).map((d) => nm[d]);
  if (dis.has('hag')) { const i = sum.indexOf(nm.mac); if (i >= 0) sum[i] = 'Metabolička acidoza sa povišenim AG'; }
  else if (dis.has('nag') && sum.includes(nm.mac)) sum[sum.indexOf(nm.mac)] = 'Metabolička acidoza sa normalnim AG';
  if (dis.has('hag') && dis.has('nag')) sum.push('hiperhloremijska komponenta');
  return { steps: st, prim, sum };
}
function abgResHtml() {
  const S = ABS(), r = abgInterp(S);
  if (r.miss) return '<p class="meta">Unesi najmanje pH, pCO₂ i HCO₃⁻.</p>';
  const ex = S.ex && AB_BY[S.ex];
  if (ex && S.ans == null) return `<div class="qz-card"><b>Koji je poremećaj?</b><div class="qz-opts">${AB_PRIM.map(([k, t]) => `<button class="qz-o" data-x="abans" data-v="${k}">${t}</button>`).join('')}</div></div>`;
  let h = '';
  if (ex) { const ok = S.ans === ex.a; h += `<div class="qz-res ${ok ? 'ok' : 'bad'}"><b>${ok ? '✅ Tačno!' : '❌ Netačno'}</b> ${ok ? '' : `Tačno je: <b>${AB_PRIM.find((x) => x[0] === ex.a)[1]}</b>.`}</div>`; }
  h += `<div class="abg-sum ${r.prim === 'norm' ? 'n' : 'h'}"><small>Zaključak</small><b>${r.sum.length ? r.sum.join(' + ') : 'Bez acido-baznog poremećaja'}</b></div>`;
  h += r.steps.map((s) => `<div class="abg-st ${s.c}"><b>${s.h}</b><div>${s.b}</div></div>`).join('');
  if (ex) h += `<div class="lab-note">💡 ${ex.p}</div>`;
  return h;
}
function abgTab() {
  const S = ABS(), ex = S.ex && AB_BY[S.ex];
  const fld = ([k, l, u, r]) => { const un = u === 'u' ? (S.u === 'kpa' ? 'kPa' : 'mmHg') : u, rr = k === 'pco2' ? (S.u === 'kpa' ? '4,7–6,0' : '35–45') : r;
    return `<label class="abg-f"><span><b>${l}</b><small>${un}${rr ? ' · ' + rr : ''}</small></span><input class="input nv-in" inputmode="decimal" data-ab="${k}" value="${esc(S.v[k] ?? '')}" autocomplete="off" placeholder="–"></label>`; };
  let h = `<div class="lab-head"><div><b>Tumač gasnih analiza</b><small>Acido-bazni status korak po korak</small></div><button class="btn small" data-x="abclr">Obriši</button></div>`;
  if (ex) h += `<div class="abg-ex"><small>🧩 Vežba</small><b>${esc(ex.t)}</b><p>${esc(ex.s)}</p></div>`;
  h += `<div class="seg abg-u"><button class="${S.u === 'kpa' ? 'on' : ''}" data-x="abu" data-v="kpa">kPa</button><button class="${S.u === 'mm' ? 'on' : ''}" data-x="abu" data-v="mm">mmHg</button></div>`;
  h += `<div class="abg-g">${AB_F.slice(0, 3).map(fld).join('')}</div><div class="abg-g">${AB_F.slice(3, 6).map(fld).join('')}</div>`;
  h += `<details class="nv-grp abg-more" ${AB_F.slice(6).some(([k]) => S.v[k] != null && S.v[k] !== '') ? 'open' : ''}><summary><b>Dodatno: K⁺, laktat, glukoza, urea, osmolalnost</b><small>›</small></summary><div class="abg-g">${AB_F.slice(6).map(fld).join('')}</div></details>`;
  if (Object.keys(LX().nv || {}).some((k) => AB_NV.includes(k))) h += '<button class="btn small abg-nv" data-x="abnv">↧ Preuzmi iz „Unos nalaza”</button>';
  h += `<div id="abgRes">${abgResHtml()}</div>`;
  h += `<div class="lab-sec">Vežbe – ${AB_EX.length} slučajeva</div><div class="abg-exl">${AB_EX.map((x) => `<button class="chip ${S.ex === x.id ? 'on' : ''}" data-x="abex" data-v="${x.id}">${esc(x.t)}${S.done && S.done[x.id] ? (S.done[x.id] === 1 ? ' ✅' : ' ❌') : ''}</button>`).join('')}</div>`;
  h += `<details class="nv-grp"><summary><b>📐 Formule na jednom mestu</b><small>›</small></summary><div class="abg-fm">
    <p><b>Henderson:</b> H⁺ (nmol/L) = 24 × pCO₂ (mmHg) / HCO₃⁻; pH 7,40 ↔ H⁺ 40</p>
    <p><b>Met. acidoza (Winter):</b> pCO₂ = 1,5 × HCO₃⁻ + 8 ± 2</p>
    <p><b>Met. alkaloza:</b> pCO₂ = 0,7 × HCO₃⁻ + 21 ± 2</p>
    <p><b>Resp. acidoza:</b> ↑HCO₃⁻ 1 (akutno) / 3,5 (hronično) na svakih 10 mmHg pCO₂</p>
    <p><b>Resp. alkaloza:</b> ↓HCO₃⁻ 2 (akutno) / 4–5 (hronično) na svakih 10 mmHg pCO₂</p>
    <p><b>AG</b> = Na⁺ − (Cl⁻ + HCO₃⁻), norma 8–12; korekcija +2,5 na svakih 10 g/L albumina ispod 40</p>
    <p><b>Δ odnos</b> = (AG − 12) / (24 − HCO₃⁻): &lt;0,4 NAGMA · 0,4–0,8 mešovita · 0,8–2 HAGMA · &gt;2 HAGMA + met. alkaloza</p>
    <p><b>Osmolalni procep</b> = merena − (2 × Na⁺ + glukoza + urea), norma &lt; 10</p>
    <p><b>Urinarni AG</b> = Na⁺ + K⁺ − Cl⁻ (urin): negativan = gastrointestinalni gubitak, pozitivan = RTA</p>
    <p><b>1 kPa = 7,5 mmHg</b></p></div></details>`;
  return h + '<p class="meta">Edukativni alat – konačno tumačenje uvek uz kliničku sliku.</p>';
}
function abgAfter() {}
document.addEventListener('input', (e) => {
  const el = e.target; if (!el.dataset || el.dataset.ab === undefined) return;
  const S = ABS(); if (el.value.trim() === '') delete S.v[el.dataset.ab]; else S.v[el.dataset.ab] = el.value;
  save(false); const r = $('#abgRes'); if (r) r.innerHTML = abgResHtml();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-x]'); if (!b || b.closest('#sheet')) return;
  const x = b.dataset.x; if (!x.startsWith('ab')) return;
  const S = ABS();
  if (x === 'abu') { const nu = b.dataset.v; if (nu !== S.u) { const p = num(S.v.pco2); if (p != null) S.v.pco2 = (nu === 'kpa' ? abF(p / KPA, 1) : abF(p * KPA, 0)); S.u = nu; } }
  else if (x === 'abclr') { S.v = {}; S.ex = null; S.ans = null; }
  else if (x === 'abnv') { const N = LX().nv || {}; for (const k of AB_NV) if (N[k] != null && N[k] !== '') S.v[k] = N[k]; S.ex = null; S.ans = null; }
  else if (x === 'abex') { const ex = AB_BY[b.dataset.v]; S.ex = ex.id; S.ans = null; S.v = {}; for (const [k, v] of Object.entries(ex.v)) S.v[k] = k === 'pco2' ? (S.u === 'kpa' ? abF(v / KPA, 1) : String(v)) : k === 'ph' ? abF(v, 2) : String(v).replace('.', ','); save(false); render(); const t = $('.abg-ex'); if (t) t.scrollIntoView({ block: 'start' }); return; }
  else if (x === 'abans') { const ex = AB_BY[S.ex]; if (!ex) return; S.ans = b.dataset.v; S.done = S.done || {}; S.done[ex.id] = S.ans === ex.a ? 1 : 2; haptic(S.ans === ex.a ? 10 : [30, 40, 30]); save(false); render(); const t = $('#abgRes'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  else return;
  save(false); render();
});
