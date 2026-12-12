/* Vizuelne šeme u lekcijama o mehanizmima (krugovi 4–6). Krive su šematske (tipičan tok). */
'use strict';
const LES_VIS2 = [
  // ---------------------------------------------------------------- HEMATOLOGIJA
  ['l_eritro', 0, null, LV('axis', 'Šema: kiseonik upravlja stvaranjem eritrocita', { levels: [['Bubreg (peritubulske ćelije)', 'senzor kiseonika HIF → eritropoetin'], ['Koštana srž', 'eritroidni prekursori (CFU-E) preživljavaju i dele se'], ['Krv', 'više eritrocita → bolja isporuka O₂']], fbFrom: 2, fbTo: [0], fb: 'bolja oksigenacija bubrega razgrađuje HIF i smanjuje EPO' })],
  ['l_eritro', 2, null, LV('chart', 'Kriva disocijacije hemoglobina (šematski) – dodirni za zasićenje', { title: 'Zasićenje Hb kiseonikom prema pO₂', x: 'mmHg pO₂', xmax: 100, ticks: [0, 20, 27, 40, 60, 80, 100],
    series: [
      { n: 'Normalno (P50 ≈ 27)', p: [[0, 0], [10, 0.13], [20, 0.35], [27, 0.5], [40, 0.75], [60, 0.9], [80, 0.95], [100, 0.97]] },
      { n: 'Udesno: acidoza, temperatura, 2,3-BPG', p: [[0, 0], [10, 0.08], [20, 0.22], [35, 0.5], [40, 0.6], [60, 0.83], [80, 0.92], [100, 0.96]] },
      { n: 'Ulevo: alkaloza, CO, HbF, MetHb', p: [[0, 0], [10, 0.22], [20, 0.5], [30, 0.7], [40, 0.85], [60, 0.95], [100, 0.98]] },
    ] })],
  ['l_b12', 1, null, LV('scale', 'Vitamin B12 u serumu – siva zona', { title: 'B12 (pmol/L)', label: 'pmol/L', min: 0, max: 600, ticks: [150, 300, 450], grad: ['#d9534f', '#e6cf3c', '#3f9e6b'],
    bands: [['Manjak verovatan', 0, 150, 'h'], ['Siva zona → MMA', 150, 300, 'w'], ['Manjak malo verovatan', 300, 600, 'n']], hint: 'Anti-IF antitela u visokom titru mogu lažno podići B12 u nekim esejima – kod jasne kliničke slike verovati klinici.' })],
  ['l_b12', 1, null, LV('tree', 'Šema: od niskog B12 do uzroka', { root: { t: 'B12 nizak ili granični, makrocitoza ili neuropatija', c: 'i', k: [
    { e: 'MMA ↑ i homocistein ↑', t: 'Pravi manjak B12', c: 'h', k: [
      { e: 'anti-IF + (ili anti-parijetalna, gastrin ↑)', t: 'Perniciozna anemija', d: 'Doživotno B12 parenteralno; gastroskopija (karcinoid, karcinom).', c: 'h' },
      { e: 'metformin, IPP, operacije želuca/ileuma', t: 'Lekovi ili malapsorpcija', c: 'w' },
      { e: 'vegan, starost, alkohol', t: 'Nizak unos', c: 'w' },
    ] },
    { e: 'homocistein ↑, MMA normalan', t: 'Manjak folata (ili B6)', d: 'Folat u eritrocitima; alkohol, metotreksat, trudnoća, celijakija.', c: 'w' },
    { e: 'MMA i homocistein normalni', t: 'Manjak malo verovatan', d: 'Makrocitoza drugog uzroka: alkohol, jetra, hipotireoza, retikulocitoza, MDS, lekovi.', c: 'n' },
  ] } })],
  ['l_talas', 0, null, LV('chart', 'Prelazak sa fetalnog na adultni hemoglobin (šematski)', { title: 'Zašto se β-talasemija i srpasta anemija javljaju posle 6 meseci', x: 'meseci od začeća', xmax: 21, ticks: [0, 3, 6, 9, 12, 15, 18, 21],
    bands: [{ from: 9, to: 9.4, label: 'rođenje' }],
    series: [
      { n: 'HbF (α₂γ₂)', p: [[0, 0.6], [3, 0.9], [7, 0.9], [9, 0.75], [12, 0.35], [15, 0.08], [21, 0.02]] },
      { n: 'HbA (α₂β₂)', p: [[0, 0.03], [6, 0.08], [8, 0.15], [9, 0.25], [12, 0.6], [15, 0.9], [21, 0.95]] },
      { n: 'HbA2 (α₂δ₂)', p: [[0, 0], [9, 0.01], [15, 0.03], [21, 0.03]] },
    ] })],
  ['l_talas', 2, null, LV('table', 'Šema: talasemija minor ili manjak gvožđa', { title: 'Mikrocitoza – razlikovanje', cols: ['', 'β-talasemija minor', 'Manjak gvožđa'], rows: [
    ['Eritrociti', '↑ (> 5,0)', '↓'], ['MCV', '↓↓ (često < 70)', '↓'], ['Hb', 'N ili blago ↓', '↓ (srazmerno MCV)'], ['RDW', 'N', '↑'], ['Feritin', 'N', '↓'], ['HbA2', '↑ (> 3,5 %)', 'N ili ↓'], ['Mentzer (MCV/Er)', '< 13', '> 13']] })],
  ['l_hemost', 0, null, LV('tree', 'Šema: kakvo krvarenje – koji deo hemostaze', { root: { t: 'Bolesnik krvari', d: 'Obrazac krvarenja usmerava obradu pre laboratorije.', c: 'i', k: [
    { e: 'petehije, sluzokože, nos, menoragija, odmah posle povrede', t: 'Primarna hemostaza', d: 'Trombociti (broj, funkcija), von Willebrand, lekovi (aspirin, klopidogrel, SSRI).', c: 'w' },
    { e: 'zglobovi, mišići, duboki hematomi, kasno krvarenje posle operacije', t: 'Sekundarna hemostaza (faktori)', d: 'PT, aPTT; hemofilija A/B, antikoagulansi, vitamin K, jetra.', c: 'h' },
    { e: 'kasno krvarenje, loše zarastanje, testovi normalni', t: 'Faktor XIII ili fibrinoliza', d: 'XIII, fibrinogen, α2-antiplazmin.', c: 'w' },
  ] } })],
  ['l_trc', 0, null, LVR('trombo', 'tree', 'Šema: trombocitopenija – pristup')],
  ['l_leuk', 0, null, LV('chart', 'Posle jedne doze kortikosteroida (šematski)', { title: 'Demarginacija – nije infekcija', x: 'sati posle kortikosteroida', xmax: 24, ticks: [0, 2, 4, 6, 12, 24],
    series: [
      { n: 'Neutrofili', p: [[0, 0.4], [2, 0.6], [4, 0.8], [6, 0.82], [12, 0.6], [24, 0.42]] },
      { n: 'Limfociti', p: [[0, 0.5], [2, 0.35], [4, 0.2], [6, 0.18], [12, 0.3], [24, 0.48]] },
      { n: 'Eozinofili', p: [[0, 0.4], [4, 0.1], [8, 0.05], [24, 0.35]] },
    ] })],
  ['l_leuk', 1, null, LV('scale', 'Apsolutni broj neutrofila (ANC)', { title: 'ANC (×10⁹/L)', label: '×10⁹/L', min: 0, max: 8, ticks: [0.5, 1, 1.5, 7.5], grad: ['#d9534f', '#f08b2e', '#e6cf3c', '#3f9e6b'],
    bands: [['Teška (rizik sepse)', 0, 0.5, 'h'], ['Umerena', 0.5, 1, 'w'], ['Blaga', 1, 1.5, 'w'], ['Duffy-null (normalno)', 1, 1.5, 'i'], ['Normalno', 1.5, 7.5, 'n']], hint: 'ANC < 0,5 + temperatura = febrilna neutropenija – antibiotik u prvom satu.' })],
  ['l_transf', 0, null, LV('table', 'Šema: ABO kompatibilnost', { title: 'Krvne grupe', cols: ['Grupa', 'Antigen na Er', 'Antitela u plazmi', 'Prima eritrocite', 'Prima plazmu'], rows: [
    ['O', 'nema', 'anti-A i anti-B', 'samo O', 'O, A, B, AB'], ['A', 'A', 'anti-B', 'A, O', 'A, AB'], ['B', 'B', 'anti-A', 'B, O', 'B, AB'], ['AB', 'A i B', 'nema', 'sve', 'samo AB']] })],
  ['l_hemokr', 1, null, LV('scale', 'Saturacija transferina – kada misliti na hemohromatozu', { title: 'TSAT (%)', label: 'TSAT %', min: 0, max: 100, ticks: [20, 45, 60, 80], grad: ['#2e6f99', '#3f9e6b', '#e6cf3c', '#d9534f'],
    bands: [['Manjak gvožđa', 0, 20, 'i'], ['Normalno', 20, 45, 'n'], ['Skrining HFE', 45, 80, 'w'], ['Slobodno gvožđe (NTBI)', 80, 100, 'h']], hint: 'Feritin bez povišene TSAT najčešće nije višak gvožđa (zapaljenje, alkohol, metabolički sindrom).' })],
  // ---------------------------------------------------------------- BIOHEMIJA
  ['l_ca', 3, null, LV('tree', 'Šema: hipokalcemija', { root: { t: 'Ca ↓', d: 'Prvo jonizovani Ca (ili korigovani za albumin) – niski albumin daje „lažnu” hipokalcemiju.', c: 'i', k: [
    { e: 'Mg ↓', t: 'Nadoknaditi Mg', d: 'Bez Mg nema lučenja ni dejstva PTH – Ca se ne ispravlja.', c: 'w' },
    { e: 'PTH ↓ ili neprikladno normalan', t: 'Hipoparatireoidizam', d: 'Posle operacije vrata (najčešće), autoimunski, infiltracija, aktivirajuća mutacija CaSR.', c: 'l' },
    { e: 'PTH ↑', t: 'Sekundarni hiperparatireoidizam', c: 'h', k: [
      { e: '25-OH D ↓', t: 'Manjak vitamina D', c: 'w' },
      { e: 'eGFR ↓, fosfat ↑', t: 'Hronična bolest bubrega', c: 'w' },
      { e: 'akutno: pankreatitis, rabdomioliza, liza tumora, sepsa', t: 'Taloženje ili premeštanje Ca', c: 'h' },
      { e: 'posle paratireoidektomije', t: '„Gladna kost”', c: 'w' },
    ] },
  ] } })],
  ['l_lipo', 1, null, LV('chart', 'Posle masnog obroka (šematski)', { title: 'Zašto se lipidi vade natašte (TG)', x: 'sati posle obroka', xmax: 12, ticks: [0, 2, 4, 6, 8, 10, 12],
    series: [
      { n: 'Hilomikroni', p: [[0, 0.02], [1, 0.3], [3, 0.8], [4, 0.75], [6, 0.4], [8, 0.12], [12, 0.02]] },
      { n: 'Trigliceridi', p: [[0, 0.3], [2, 0.5], [4, 0.7], [6, 0.55], [8, 0.4], [12, 0.32]] },
      { n: 'LDL-holesterol', p: [[0, 0.5], [4, 0.47], [8, 0.49], [12, 0.5]] },
    ] })],
  ['l_lipo', 2, null, LV('scale', 'Ciljni LDL-holesterol prema kardiovaskularnom riziku (ESC)', { title: 'LDL-C (mmol/L)', label: 'mmol/L', min: 0, max: 5, ticks: [1.4, 2.6, 4.9], grad: ['#3f9e6b', '#a8c84b', '#e6cf3c', '#f08b2e', '#d9534f'],
    bands: [['Vrlo visok: < 1,4', 0, 1.4, 'n'], ['Visok: < 1,8', 0, 1.8, 'n'], ['Umeren: < 2,6', 0, 2.6, 'n'], ['Nizak: < 3,0', 0, 3, 'n'], ['Sumnja na FH (odrasli)', 4.9, 5, 'h']], hint: 'Vrlo visok rizik: i pad LDL ≥ 50 % od početne vrednosti. Ponovljeni infarkt za 2 godine uprkos terapiji – razmotriti cilj < 1,0. LDL ≥ 4,9 mmol/L – misliti na porodičnu hiperholesterolemiju (DLCN skor).' })],
  ['l_enz', 1, null, LV('scale', 'De Ritis odnos (AST/ALT)', { title: 'AST/ALT', label: 'odnos', min: 0, max: 4, ticks: [1, 2, 3], grad: ['#3f9e6b', '#e6cf3c', '#d9534f'],
    bands: [['Virusni hepatitis, MASLD', 0, 1, 'n'], ['Ciroza / fibroza', 1, 2, 'w'], ['Alkohol (GGT ↑, MCV ↑)', 2, 4, 'h'], ['Mišić (uz CK ↑)', 1.5, 4, 'i']], hint: 'Alkohol: manjak piridoksal-fosfata smanjuje stvaranje ALT, a mitohondrijski AST se oslobađa – odnos raste.' })],
  ['l_enz', 2, null, LVR('rabdo', 'chart', 'Rabdomioliza – CK i mioglobin kroz dane')],
  ['l_bilm', 3, null, LV('chart', 'Posle uklanjanja kamena iz holedohusa (šematski)', { title: 'Zašto ukupni bilirubin pada sporo', x: 'dani posle ERCP', xmax: 42, ticks: [0, 3, 7, 14, 21, 28, 42],
    series: [
      { n: 'Konjugovani (slobodni)', p: [[0, 0.8], [2, 0.4], [5, 0.12], [10, 0.04], [42, 0.02]] },
      { n: 'Delta-bilirubin (vezan za albumin)', p: [[0, 0.4], [3, 0.42], [7, 0.33], [14, 0.24], [21, 0.17], [28, 0.12], [42, 0.06]] },
      { n: 'Ukupni bilirubin', p: [[0, 0.95], [3, 0.65], [7, 0.45], [14, 0.3], [21, 0.2], [42, 0.08]] },
      { n: 'Bilirubin u urinu', p: [[0, 0.8], [3, 0.3], [7, 0.05], [42, 0]] },
    ] })],
  ['l_amon', 2, null, LV('tree', 'Šema: visok amonijak bez ciroze', { root: { t: 'Amonijak ↑, jetra bez ciroze', d: 'Prvo ponoviti pravilno uzet uzorak (bez povesca, na ledu, odmah).', c: 'i', k: [
    { e: 'valproat', t: 'Lekom izazvana', d: 'Inhibicija karbamoil-fosfat sintetaze; karnitin.', c: 'w' },
    { e: 'akutna insuficijencija jetre', t: 'Rizik edema mozga', d: 'Arterijski amonijak > 150–200 µmol/L.', c: 'h' },
    { e: 'portosistemski šant, posle barijatrijske operacije', t: 'Zaobilaženje jetre', c: 'w' },
    { e: 'mladi, posle proteinskog obroka, porođaja, gladovanja', t: 'Urođeni defekt ciklusa uree', d: 'Aminokiseline u plazmi (glutamin ↑, citrulin), orotska kiselina u urinu; dijetetski stop proteina, hitno metabolički tim.', c: 'h' },
    { e: 'retencija urina + infekcija', t: 'Bakterije koje razlažu ureu', d: 'Amonijak se apsorbuje iz bešike – kateter i antibiotik.', c: 'w' },
  ] } })],
  ['l_laktat', 2, null, LV('scale', 'Laktat u krvi', { title: 'Laktat (mmol/L)', label: 'mmol/L', min: 0, max: 10, ticks: [1, 2, 4, 6, 8], grad: ['#3f9e6b', '#e6cf3c', '#f08b2e', '#d9534f'],
    bands: [['Normalno', 0.5, 2, 'n'], ['Povišen – ponoviti', 2, 4, 'w'], ['Septički šok (uz MAP < 65)', 2, 10, 'h'], ['Visoka smrtnost', 4, 10, 'h']], hint: 'Ponoviti za 2–4 h: pad ≥ 10–20 % pokazuje odgovor na lečenje. Epinefrin i β-agonisti podižu laktat bez hipoperfuzije.' })],
  ['l_urat', 1, null, LV('chart', 'Mokraćna kiselina tokom napada gihta (šematski)', { title: 'Zašto urat u napadu može biti normalan', x: 'dani', xmax: 21, ticks: [0, 3, 7, 10, 14, 21],
    bands: [{ from: 3, to: 10, label: 'napad' }],
    series: [
      { n: 'Urat u serumu', p: [[0, 0.75], [3, 0.72], [5, 0.5], [8, 0.5], [12, 0.7], [21, 0.75]] },
      { n: 'Zapaljenje (CRP)', p: [[0, 0.05], [3, 0.3], [5, 0.85], [8, 0.5], [12, 0.1], [21, 0.05]] },
    ] })],
  ['l_urat', 1, null, LV('scale', 'Mokraćna kiselina – ciljevi lečenja', { title: 'Urat (µmol/L)', label: 'µmol/L', min: 100, max: 700, ticks: [300, 360, 420, 540], grad: ['#3f9e6b', '#a8c84b', '#e6cf3c', '#d9534f'],
    bands: [['Cilj: tofusi, teški giht', 100, 300, 'n'], ['Cilj kod gihta', 100, 360, 'n'], ['Hiperurikemija', 420, 700, 'w'], ['Visok rizik napada', 540, 700, 'h']], hint: 'Iznad ~400 µmol/L urat se taloži kao kristal na 37 °C (na hladnijim zglobovima i ranije).' })],
  ['l_ishr', 2, null, LV('chart', 'Refeeding sindrom – prvi dani ishrane (šematski)', { title: 'Insulin uvlači fosfat, kalijum i magnezijum u ćelije', x: 'dani ishrane', xmax: 7, ticks: [0, 1, 2, 3, 4, 5, 6, 7],
    bands: [{ from: 1.5, to: 4, label: 'najveći rizik' }],
    series: [
      { n: 'Insulin', p: [[0, 0.1], [0.5, 0.6], [2, 0.7], [7, 0.6]] },
      { n: 'Fosfat', p: [[0, 0.5], [1, 0.4], [2.5, 0.15], [4, 0.25], [7, 0.45]] },
      { n: 'Kalijum', p: [[0, 0.5], [1, 0.42], [3, 0.3], [5, 0.4], [7, 0.48]] },
      { n: 'Magnezijum', p: [[0, 0.5], [2, 0.38], [4, 0.33], [7, 0.45]] },
    ] })],
  ['l_tubul', 0, null, LV('table', 'Šema: mapa nefrona – ko šta vraća, šta ga blokira', { title: 'Segmenti nefrona', cols: ['Segment', 'Vraća', 'Lek', 'Urođeni poremećaj'], rows: [
    ['Proksimalni tubul', '~65 % Na, HCO₃⁻, glukoza, fosfat, aminokiseline', 'acetazolamid, SGLT2 inhibitori', 'Fankoni, RTA tip 2'], ['Debeli ushodni krak Henleove petlje', 'Na-K-2Cl, Ca, Mg', 'furosemid', 'Barter'], ['Distalni tubul', 'NaCl (NCC), Ca', 'tiazidi', 'Gitelman'], ['Sabirni kanal', 'Na (ENaC) ↔ K i H⁺; voda (ADH)', 'spironolakton, amilorid', 'Lidl, RTA 1 i 4, nefrogeni DI']] })],
  // ---------------------------------------------------------------- ENDOKRINOLOGIJA
  ['l_osov', 2, null, LV('chart', 'Pulsatilnost: hormon rasta i IGF-1 tokom dana (šematski)', { title: 'Zašto se meri IGF-1, a ne pojedinačni GH', x: 'sati (doba dana)', xmax: 24, ticks: [0, 4, 8, 12, 16, 20, 24],
    series: [
      { n: 'Hormon rasta (GH)', p: [[0, 0.85], [1, 0.95], [2, 0.4], [4, 0.15], [6, 0.3], [8, 0.05], [11, 0.25], [12, 0.05], [16, 0.2], [17, 0.05], [20, 0.1], [23, 0.6], [24, 0.85]] },
      { n: 'IGF-1', p: [[0, 0.5], [12, 0.5], [24, 0.5]] },
    ] })],
  ['l_ins', 0, null, LV('chart', 'Gladovanje – metabolički prekidač (šematski)', { title: 'Od glikogena do ketona', x: 'sati gladovanja', xmax: 72, ticks: [0, 6, 12, 24, 48, 72],
    series: [
      { n: 'Insulin', p: [[0, 0.6], [6, 0.3], [12, 0.15], [24, 0.1], [72, 0.08]] },
      { n: 'Glukagon', p: [[0, 0.3], [12, 0.6], [24, 0.7], [72, 0.65]] },
      { n: 'Glikogen jetre', p: [[0, 0.9], [12, 0.5], [24, 0.15], [36, 0.05], [72, 0.03]] },
      { n: 'Ketoni (β-OHB)', p: [[0, 0.02], [12, 0.05], [24, 0.25], [48, 0.6], [72, 0.8]] },
      { n: 'Glukoza', p: [[0, 0.55], [24, 0.45], [72, 0.4]] },
    ] })],
  ['l_steroid', 3, null, LVR('raas', 'axis', 'Šema: renin – angiotenzin – aldosteron')],
  ['l_tirmeh', 1, null, LV('chart', 'Teška bolest i hormoni štitaste (šematski)', { title: 'Sindrom niskog T3 – prilagođavanje, ne hipotireoza', x: 'dani bolesti i oporavka', xmax: 30, ticks: [0, 3, 7, 14, 21, 30],
    bands: [{ from: 14, to: 24, label: 'oporavak' }],
    series: [
      { n: 'fT3', p: [[0, 0.55], [2, 0.25], [10, 0.2], [14, 0.3], [21, 0.5], [30, 0.55]] },
      { n: 'rT3', p: [[0, 0.3], [2, 0.7], [10, 0.75], [16, 0.5], [24, 0.3], [30, 0.3]] },
      { n: 'fT4', p: [[0, 0.55], [7, 0.45], [12, 0.38], [18, 0.48], [30, 0.55]] },
      { n: 'TSH', p: [[0, 0.4], [5, 0.25], [12, 0.25], [17, 0.75], [22, 0.6], [30, 0.4]] },
    ] })],
  ['l_andro', 0, null, LV('chart', 'Testosteron tokom dana kod mlađeg muškarca (šematski)', { title: 'Zašto jutarnji uzorak, natašte i ponovljeno', x: 'sati (doba dana)', xmax: 24, ticks: [0, 4, 8, 12, 16, 20, 24],
    bands: [{ from: 7, to: 11, label: 'uzorak' }],
    series: [
      { n: 'Testosteron', p: [[0, 0.6], [4, 0.75], [7, 0.85], [10, 0.8], [14, 0.65], [18, 0.58], [22, 0.55], [24, 0.6]] },
      { n: 'Posle obroka (glukoza)', p: [[0, 0.6], [8, 0.82], [9, 0.68], [12, 0.66], [24, 0.6]] },
    ] })],
  ['l_kost', 1, null, LV('chart', 'Markeri prometa kosti na bisfosfonatu (šematski)', { title: 'Razgradnja se smiruje brzo, izgradnja kasnije', x: 'meseci terapije', xmax: 12, ticks: [0, 1, 3, 6, 9, 12],
    series: [
      { n: 'CTX (razgradnja)', p: [[0, 0.8], [1, 0.4], [3, 0.3], [6, 0.28], [12, 0.28]] },
      { n: 'P1NP (izgradnja)', p: [[0, 0.75], [1, 0.7], [3, 0.5], [6, 0.38], [12, 0.33]] },
    ] })],
  ['l_kateh', 1, null, LV('scale', 'Metanefrini u plazmi (× gornje granice)', { title: 'Metanefrini / normetanefrin', label: '× GG', min: 0, max: 6, ticks: [1, 2, 3, 4], grad: ['#3f9e6b', '#e6cf3c', '#f08b2e', '#d9534f'],
    bands: [['Isključuje feohromocitom', 0, 1, 'n'], ['Često lažno pozitivno', 1, 2, 'w'], ['Sumnjivo – dalji testovi', 2, 4, 'w'], ['Feohromocitom siguran', 4, 6, 'h']], hint: '1–2× – najčešće lekovi ili uzorak u sedećem položaju (ponoviti ležeći); 2–4× – klonidinski test i snimak. Uzorak posle 30 min ležanja; triciklici, SNRI, MAO-i, levodopa i fenoksibenzamin lažno podižu nalaz.' })],
  ['l_vodaend', 0, null, LV('scale', 'Osmolalnost plazme – gde se uključuju ADH i žeđ', { title: 'Osmolalnost plazme (mOsm/kg)', label: 'mOsm/kg', min: 255, max: 320, ticks: [270, 285, 300, 310], grad: ['#2e6f99', '#3f9e6b', '#e6cf3c', '#d9534f'],
    bands: [['Hipotonija', 255, 275, 'i'], ['Normalno', 275, 295, 'n'], ['ADH počinje da raste', 280, 286, 'k'], ['Uključuje se žeđ', 292, 298, 'w'], ['Hipertonija', 300, 320, 'h']], hint: 'ADH reaguje na promenu osmolalnosti od 1–2 %; jak pad volumena (> 10 %) uključuje ADH i kod niske osmolalnosti.' })],
  ['l_cvor', 2, null, LV('scale', 'Kalcitonin kod čvora štitaste (zavisi od metode i pola)', { title: 'Kalcitonin (ng/L)', label: 'ng/L', min: 0, max: 200, ticks: [10, 30, 60, 100], grad: ['#3f9e6b', '#e6cf3c', '#f08b2e', '#d9534f'],
    bands: [['Normalno', 0, 10, 'n'], ['Siva zona – ponoviti', 10, 60, 'w'], ['MTC verovatan', 60, 100, 'w'], ['MTC vrlo verovatan', 100, 200, 'h']], hint: 'Siva zona: isključiti IPP, bubrežnu slabost, pušenje, Hašimoto. Kod MTC kalcitonin korelira sa veličinom tumora i metastazama; posle operacije prati se vreme udvostručenja.' })],
];
lesVisApply(LES_VIS2);
