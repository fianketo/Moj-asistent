/* Vizuelne šeme ugrađene u lekcije: stabla odlučivanja, osovine, šematske krive, skale i tabele.
 * Unos: [id lekcije, indeks poglavlja, pozicija u poglavlju (null = na kraj), blok]. Krive su šematske (tipičan tok). */
'use strict';
const LV = (type, h, o) => ({ v: Object.assign({ type, h }, o) });
const LVR = (id, type, h) => { const sc = SCH_BY[id], b = sc && sc.blocks.find((x) => x.type === type); return b ? { v: Object.assign({}, b, { h }) } : null; };

const LES_VIS = [
  // ---------------------------------------------------------------- HEMATOLOGIJA
  ['l_kks', 0, null, LV('scale', 'Koliko dugo žive ćelije krvi – zato se promene vide različitom brzinom', { title: 'Životni vek u krvi', label: 'dani', min: 0, max: 125, ticks: [0, 10, 30, 60, 90, 120], grad: ['#dfe8f5', '#b9cbe6'],
    bands: [['Neutrofili (krv)', 0, 0.4, 'w'], ['Retikulociti (krv)', 0, 1.5, 'i'], ['Trombociti', 0, 10, 'k'], ['Eritrociti', 0, 120, 'n']], hint: 'Neutropenija i oporavak – za dane; trombocitopenija – za 5–10 dana; anemija zbog prestanka stvaranja – sporo (Hb ~1 %/dan).' })],
  ['l_kks', 4, 2, LV('tree', 'Šema: koliko loza je promenjeno?', { root: { t: 'Promenjena krvna slika', d: 'Prvo: koliko loza, apsolutni brojevi, poređenje sa ranijim nalazom, razmaz ako je nejasno.', c: 'i', k: [
    { e: 'jedna loza', t: 'Obično periferni uzrok', d: 'Krvarenje, manjak gvožđa, infekcija, imunsko razaranje (ITP, AIHA), lekovi.', c: 'n' },
    { e: 'dve ili tri loze ↓', t: 'Bi-/pancitopenija', d: 'Srž (aplazija, leukemija, MDS, infiltracija, B12/folat), slezina (hipersplenizam), sistemski (sepsa, DIK, HIV, SLE).', c: 'l', k: [
      { e: 'MCV ↑, LDH ↑↑, indirektni bilirubin ↑', t: 'Megaloblastna – neefikasna eritropoeza', c: 'w' },
      { e: 'splenomegalija, ciroza', t: 'Hipersplenizam', c: 'w' },
      { e: 'blasti u razmazu', t: 'Akutna leukemija – hitno', c: 'h' },
    ] },
    { e: 'više loza ↑', t: 'Mijeloproliferativna neoplazma?', d: 'JAK2, CALR, MPL; isključiti reaktivne uzroke.', c: 'h' },
  ] } })],
  ['l_anem', 1, null, LV('scale', 'Retikulocitni indeks – da li srž odgovara na anemiju?', { title: 'Retikulocitni indeks', label: 'RI', min: 0, max: 5, ticks: [0.5, 1, 2, 3, 4], grad: ['#d9534f', '#e6cf3c', '#3f9e6b'],
    bands: [['Nedovoljan odgovor', 0, 2, 'h'], ['Granično', 1.8, 2.5, 'w'], ['Odgovarajući odgovor', 2.5, 5, 'n']], hint: 'RI = retikulociti (%) × Hct/0,45 ÷ faktor sazrevanja. < 2 – hipoproliferativna (srž, gvožđe, B12, EPO); > 2–3 – hemoliza ili krvarenje.' })],
  ['l_anem', 3, null, LV('chart', 'Šta se dešava posle prve doze B12 (šematski)', { title: 'Odgovor na terapiju B12', x: 'dani od početka terapije', xmax: 60, ticks: [0, 3, 7, 14, 30, 45, 60],
    bands: [{ from: 5, to: 10, label: 'retikulocitna kriza' }],
    series: [
      { n: 'Retikulociti', p: [[0, 0.1], [3, 0.4], [7, 0.95], [12, 0.5], [20, 0.2], [60, 0.15]] },
      { n: 'Hemoglobin', p: [[0, 0.3], [7, 0.33], [14, 0.45], [30, 0.7], [60, 0.9]] },
      { n: 'LDH', p: [[0, 0.95], [3, 0.6], [7, 0.3], [14, 0.15], [60, 0.12]] },
      { n: 'Kalijum (rizik pada)', p: [[0, 0.5], [2, 0.3], [5, 0.35], [10, 0.5], [60, 0.5]] },
    ] })],
  ['l_fe', 0, null, LV('chart', 'Redosled iscrpljivanja gvožđa kod hroničnog krvarenja (šematski)', { title: 'Feritin pada prvi, hemoglobin poslednji', x: 'meseci gubitka krvi', xmax: 12, ticks: [0, 2, 4, 6, 8, 10, 12],
    bands: [{ from: 0, to: 4, label: 'prelatentni' }, { from: 4, to: 7, label: 'latentni' }, { from: 7, to: 12, label: 'anemija' }],
    series: [
      { n: 'Feritin (depoi)', p: [[0, 0.8], [2, 0.45], [4, 0.12], [6, 0.06], [12, 0.04]] },
      { n: 'Saturacija transferina', p: [[0, 0.6], [4, 0.55], [5.5, 0.3], [7, 0.15], [12, 0.08]] },
      { n: 'Hemoglobin', p: [[0, 0.85], [6, 0.82], [8, 0.65], [10, 0.5], [12, 0.4]] },
      { n: 'MCV', p: [[0, 0.75], [7, 0.72], [9, 0.6], [12, 0.45]] },
    ] })],
  ['l_fe', 2, 0, LV('tree', 'Šema: tri obrasca gvožđa', { root: { t: 'Feritin + TSAT + CRP', d: 'Feritin je i reaktant akutne faze – uvek uz CRP.', c: 'i', k: [
    { e: 'feritin < 30 µg/L', t: 'Apsolutni manjak gvožđa', d: 'Tražiti uzrok: menstruacije, GIT (FOBT, endoskopija), celijakija, H. pylori.', c: 'l' },
    { e: 'feritin 30–100 + CRP ↑ + TSAT < 20 %', t: 'Mešovito: manjak + zapaljenje', d: 'sTfR ↑ ili odnos sTfR/log feritin > 2 potvrđuje manjak.', c: 'w' },
    { e: 'feritin > 100 + TSAT < 20 % + CRP ↑', t: 'Anemija hronične bolesti', d: 'Hepcidin zaključava gvožđe u makrofagima – funkcionalni manjak.', c: 'w' },
    { e: 'feritin ↑ + TSAT > 45 %', t: 'Višak gvožđa', d: 'HFE genotip; i hemoliza, transfuzije, bolesti jetre.', c: 'h' },
  ] } })],
  ['l_hemol', 1, null, LV('tree', 'Šema: od dokaza hemolize do uzroka', { root: { t: 'Hemoliza dokazana', d: 'LDH ↑, indirektni bilirubin ↑, haptoglobin ↓, retikulociti ↑.', c: 'h', k: [
    { e: 'DAT +', t: 'Imunska hemoliza', c: 'h', k: [
      { e: 'IgG ± C3, sferociti', t: 'Topla AIHA', d: 'HLL, limfom, SLE, lekovi; kortikosteroidi.', c: 'h' },
      { e: 'samo C3, aglutinacija', t: 'Hladni aglutinini', d: 'Mycoplasma, EBV, limfoproliferativne; izbegavati hladnoću.', c: 'w' },
      { e: 'posle transfuzije', t: 'Hemolitička transfuzijska reakcija', c: 'h' },
    ] },
    { e: 'DAT −', t: 'Neimunska → razmaz', c: 'w', k: [
      { e: 'šistociti + trombocitopenija', t: 'TMA (TTP, HUS) ili DIK – hitno', d: 'ADAMTS13, PT/aPTT, fibrinogen, kreatinin.', c: 'h' },
      { e: 'sferociti, porodično', t: 'Nasledna sferocitoza', d: 'EMA test (protočna).', c: 'w' },
      { e: '„ugrizene” ćelije, posle leka/boba', t: 'Deficit G6PD', d: 'Enzim meriti posle 2–3 meseca (retikulociti lažno podižu).', c: 'w' },
      { e: 'tromboze, hemoglobinurija', t: 'PNH', d: 'Protočna citometrija (CD55/CD59, FLAER).', c: 'h' },
    ] },
  ] } })],
  // ---------------------------------------------------------------- HEMOSTAZA
  ['l_koag', 1, null, LV('cascade', 'Šema: kaskada koagulacije – koji test meri koji put', {})],
  ['l_koag', 3, 0, LV('tree', 'Šema: obrazac PT i aPTT', { root: { t: 'PT i aPTT', c: 'i', k: [
    { e: 'PT ↑, aPTT N', t: 'Spoljašnji put (VII)', d: 'Rani manjak vitamina K, varfarin, rana bolest jetre, urođeni manjak VII.', c: 'w' },
    { e: 'PT N, aPTT ↑', t: 'Unutrašnji put → test mešanja', d: 'Heparin, VIII/IX/XI (krvarenje), XII i lupus antikoagulans (bez krvarenja – tromboze!).', c: 'w', k: [
      { e: 'korekcija', t: 'Manjak faktora', d: 'Izmeriti VIII, IX, XI, XII; von Willebrand.', c: 'l' },
      { e: 'bez korekcije', t: 'Inhibitor', d: 'Lupus antikoagulans (dRVVT) ili stečeni inhibitor VIII (krvarenje!).', c: 'h' },
    ] },
    { e: 'PT ↑ i aPTT ↑', t: 'Zajednički put ili više faktora', d: 'DIK (fibrinogen ↓, D-dimer ↑, Tr ↓), teška bolest jetre, teški manjak vitamina K, prekomerna antikoagulacija, X/V/II.', c: 'h' },
    { e: 'oba normalna, a krvari', t: 'Primarna hemostaza ili XIII', d: 'Trombociti (broj i funkcija), von Willebrand, XIII, krhki krvni sudovi.', c: 'w' },
  ] } })],
  ['l_tromb', 1, null, LV('tree', 'Šema: D-dimer samo uz kliničku verovatnoću', { root: { t: 'Sumnja na DVT ili PE', d: 'Prvo klinička verovatnoća (Wells, Ženeva; PERC kod niske).', c: 'i', k: [
    { e: 'niska / umerena verovatnoća', t: 'D-dimer', d: 'Prag prilagođen godinama posle 50: godine × 10 µg/L FEU.', c: 'n', k: [
      { e: 'ispod praga', t: 'Tromboza isključena', c: 'n' },
      { e: 'iznad praga', t: 'Snimanje (UZ vena, CT angiografija)', c: 'w' },
    ] },
    { e: 'visoka verovatnoća', t: 'Direktno snimanje', d: 'D-dimer se ne radi – negativan ne bi isključio dovoljno pouzdano.', c: 'h' },
  ] } })],
  ['l_tromb', 2, null, LV('chart', 'Tipičan vremenski tok HIT-a (šematski)', { title: 'Heparinom izazvana trombocitopenija', x: 'dani heparina', xmax: 14, ticks: [0, 2, 4, 5, 7, 10, 14],
    bands: [{ from: 5, to: 10, label: 'tipičan pad' }],
    series: [
      { n: 'Trombociti', p: [[0, 0.85], [4, 0.85], [6, 0.65], [8, 0.38], [10, 0.32], [14, 0.3]] },
      { n: 'Anti-PF4/heparin antitela', p: [[0, 0], [3, 0.05], [5, 0.4], [7, 0.8], [10, 0.95], [14, 0.95]] },
      { n: 'Rizik tromboze', p: [[0, 0.1], [5, 0.15], [7, 0.55], [10, 0.8], [14, 0.85]] },
    ] })],
  // ---------------------------------------------------------------- JETRA, BUBREG, URIN
  ['l_jetra', 1, null, LV('scale', 'R odnos = (ALT / gornja granica) ÷ (ALP / gornja granica)', { title: 'R odnos', label: 'R', min: 0, max: 10, ticks: [1, 2, 5, 8], grad: ['#2e6f99', '#a8c84b', '#f08b2e'],
    bands: [['Holestatski', 0, 2, 'w'], ['Mešoviti', 2, 5, 'i'], ['Hepatocelularni', 5, 10, 'h']], hint: 'Holestatski → ultrazvuk (opstrukcija?). Hepatocelularni → virusi, lekovi, ishemija, autoimunski, Vilson.' })],
  ['l_jetra', 2, null, LV('scale', 'Visina ALT govori o uzroku (× gornje granice)', { title: 'ALT × gornja granica', label: '× GG', min: 0, max: 60, ticks: [1, 10, 25, 50], grad: ['#f6e7a0', '#e9bd4f', '#f08b2e', '#d9534f'],
    bands: [['MASLD, alkohol', 1, 5, 'n'], ['Hronični hepatitis, lek', 1, 10, 'w'], ['Akutni virusni', 10, 40, 'h'], ['Autoimunski (akutni)', 5, 30, 'w'], ['Ishemijski, paracetamol', 25, 60, 'h'], ['Kamen u holedohusu', 5, 20, 'i']],
    hint: 'Ishemijski hepatitis: nagli skok (> 25×) i brz pad za 2–3 dana, LDH vrlo visok. Kamen može dati kratkotrajno vrlo visok ALT.' })],
  ['l_bub', 0, null, LV('scale', 'Stadijumi hronične bolesti bubrega (KDIGO) prema eGFR', { title: 'eGFR (mL/min/1,73 m²)', label: 'eGFR', min: 0, max: 120, ticks: [15, 30, 45, 60, 90], grad: ['#d9534f', '#f08b2e', '#e6cf3c', '#a8c84b', '#3f9e6b'],
    bands: [['G1 normalan', 90, 120, 'n'], ['G2 blago ↓', 60, 90, 'n'], ['G3a', 45, 60, 'w'], ['G3b', 30, 45, 'w'], ['G4 teško ↓', 15, 30, 'h'], ['G5 insuficijencija', 0, 15, 'h']], hint: 'G1–G2 su HBB samo uz drugi znak oštećenja (albuminurija, sediment, snimak) koji traje > 3 meseca.' })],
  ['l_bub', 1, null, LV('chart', 'Zašto kreatinin kasni za padom GFR (šematski)', { title: 'Akutno oštećenje bubrega', x: 'dani od oštećenja', xmax: 6, ticks: [0, 1, 2, 3, 4, 5, 6],
    series: [
      { n: 'Stvarni GFR', p: [[0, 0.9], [0.2, 0.3], [3, 0.3], [4, 0.45], [6, 0.7]] },
      { n: 'Kreatinin', p: [[0, 0.2], [0.5, 0.25], [1, 0.4], [2, 0.65], [3, 0.8], [4, 0.75], [6, 0.5]] },
      { n: 'Cistatin C', p: [[0, 0.2], [0.5, 0.4], [1, 0.65], [2, 0.8], [3, 0.82], [6, 0.5]] },
      { n: 'Diureza', p: [[0, 0.8], [0.3, 0.3], [3, 0.3], [4, 0.6], [6, 0.8]] },
    ] })],
  ['l_bub', 3, null, LV('table', 'Šema: rizik prema eGFR i albuminuriji (KDIGO „toplotna mapa”)', { title: 'Rizik progresije i komplikacija', cols: ['eGFR \\ ACR', 'A1 < 3 mg/mmol', 'A2 3–30', 'A3 > 30'], rows: [
    ['G1–G2 (≥ 60)', 'nizak', 'umeren', 'visok'], ['G3a (45–59)', 'umeren', 'visok', 'vrlo visok'], ['G3b (30–44)', 'visok', 'vrlo visok', 'vrlo visok'], ['G4–G5 (< 30)', 'vrlo visok', 'vrlo visok', 'vrlo visok']] })],
  ['l_urin', 2, null, LV('tree', 'Šema: crven urin i hematurija', { root: { t: 'Traka: krv +', c: 'i', k: [
    { e: 'nema eritrocita u sedimentu', t: 'Pigment, ne krv', d: 'Mioglobin (CK ↑↑ – rabdomioliza) ili hemoglobin (hemoliza: LDH ↑, haptoglobin ↓).', c: 'w' },
    { e: 'eritrociti u sedimentu', t: 'Prava hematurija → izgled eritrocita', c: 'h', k: [
      { e: 'dismorfni (akantociti > 5 %), eritrocitni cilindri, proteinurija', t: 'Glomerulska', d: 'Kreatinin, ACR, C3/C4, ANCA, anti-GBM; nefrolog.', c: 'h' },
      { e: 'izomorfni, ugrušci', t: 'Urološka (ne-glomerulska)', d: 'Kamen, infekcija, tumor bešike/bubrega (> 35–40 god, pušač – cistoskopija + snimak), prostata.', c: 'w' },
    ] },
    { e: 'menstruacija, napor, kateter', t: 'Ponoviti posle prestanka uzroka', c: 'n' },
  ] } })],
  // ---------------------------------------------------------------- ELEKTROLITI I ACIDOBAZNI
  ['l_na', 2, 0, LV('tree', 'Šema: hiponatremija u tri koraka', { root: { t: 'Na < 135 mmol/L', d: 'Korak 1: osmolalnost seruma.', c: 'i', k: [
    { e: 'osmolalnost normalna/visoka', t: 'Nije hipotona', d: 'Hiperglikemija (korigovani Na), manitol, kontrast; pseudohiponatremija (lipemija, paraproteini).', c: 'n' },
    { e: 'osmolalnost < 275', t: 'Hipotona → osmolalnost urina', c: 'w', k: [
      { e: 'Uosm < 100', t: 'ADH ugašen', d: 'Primarna polidipsija, „čaj i tost”, pivo.', c: 'n' },
      { e: 'Uosm > 100 → Na u urinu', t: 'ADH aktivan', c: 'w', k: [
        { e: 'UNa < 30', t: 'Efektivno nizak volumen', d: 'Povraćanje, proliv, srčana slabost, ciroza, nefroza.', c: 'l' },
        { e: 'UNa > 30', t: 'Bubreg gubi Na ili SIADH', d: 'Diuretici (tiazidi!), SIADH, manjak kortizola, hipotireoza, gubitak soli.', c: 'h' },
      ] },
    ] },
  ] } })],
  ['l_na', 3, 0, LV('scale', 'Bezbedna brzina korekcije hronične hiponatremije', { title: 'Porast Na za 24 h', label: 'mmol/L/24 h', min: 0, max: 14, ticks: [4, 6, 8, 10, 12], grad: ['#3f9e6b', '#a8c84b', '#e6cf3c', '#f08b2e', '#d9534f'],
    bands: [['Cilj', 4, 6, 'n'], ['Maksimum (visok rizik)', 6, 8, 'w'], ['Maksimum (ostali)', 8, 10, 'w'], ['Rizik demijelinizacije', 10, 14, 'h']], hint: 'Visok rizik: Na < 105, alkoholizam, pothranjenost, hipokalijemija, ciroza. Simptomatska teška hiponatremija: 3 % NaCl bolus, cilj +4–6 u prvim satima.' })],
  ['l_k', 2, null, LV('tree', 'Šema: hipokalijemija', { root: { t: 'K < 3,5 mmol/L', d: 'Isključiti premeštanje u ćelije (insulin, β-agonisti, alkaloza) i proveriti Mg.', c: 'i', k: [
    { e: 'K u urinu < 20 mmol/dan (K/kreat < 1,5)', t: 'Gubitak van bubrega', d: 'Proliv, laksativi, slab unos.', c: 'l' },
    { e: 'K u urinu ↑', t: 'Bubrežni gubitak → pritisak', c: 'w', k: [
      { e: 'pritisak ↑', t: 'Višak mineralokortikoida', d: 'Renin ↓ + aldosteron ↑ → primarni aldosteronizam; oba ↓ → sladić, Kušing, Lidl; renin ↑ → stenoza renalne arterije.', c: 'h' },
      { e: 'pritisak N/↓ + acidoza', t: 'RTA, DKA', c: 'w' },
      { e: 'pritisak N/↓ + alkaloza', t: 'Diuretici, povraćanje (Cl u urinu < 20), Bartter/Gitelman', c: 'w' },
    ] },
  ] } })],
  ['l_k', 3, null, LV('axis', 'Šema: regulacija kalcijuma', { levels: [['Paratireoidne žlezde', 'PTH'], ['Bubreg i kost', '1,25(OH)₂D ↑, reapsorpcija Ca, oslobađanje iz kosti'], ['Krv', 'jonizovani Ca²⁺ ↑']], fbFrom: 2, fbTo: [0], fb: 'Ca²⁺ preko CaSR receptora koči lučenje PTH' })],
  ['l_ab', 1, null, LV('tree', 'Šema: acidobazni poremećaj korak po korak', { root: { t: 'pH, pCO₂, HCO₃⁻', c: 'i', k: [
    { e: 'pH < 7,35', t: 'Acidemija', c: 'h', k: [
      { e: 'pCO₂ ↑', t: 'Respiratorna acidoza', d: 'Hipoventilacija: KOPB, sedativi, neuromišićne bolesti.', c: 'h' },
      { e: 'HCO₃⁻ ↓', t: 'Metabolička acidoza → anjonski procep', c: 'h', k: [
        { e: 'AG ↑', t: 'Kiseline koje se dodaju', d: 'Laktat, ketoni, uremija, toksini (metanol, etilen-glikol – osmolalni procep), salicilati.', c: 'h' },
        { e: 'AG normalan', t: 'Gubitak HCO₃⁻', d: 'Proliv, RTA, fiziološki rastvor (hiperhloremija).', c: 'w' },
      ] },
    ] },
    { e: 'pH > 7,45', t: 'Alkalemija', c: 'l', k: [
      { e: 'pCO₂ ↓', t: 'Respiratorna alkaloza', d: 'Hiperventilacija, PE, sepsa rano, trudnoća, ciroza.', c: 'l' },
      { e: 'HCO₃⁻ ↑', t: 'Metabolička alkaloza', d: 'Cl u urinu < 20 → povraćanje, diuretici ranije; > 20 → višak mineralokortikoida, aktuelni diuretici.', c: 'l' },
    ] },
  ] } })],
  ['l_ab', 2, null, LV('scale', 'Anjonski procep (bez K)', { title: 'Anjonski procep', label: 'mmol/L', min: 0, max: 35, ticks: [4, 8, 12, 20, 30], grad: ['#2e6f99', '#3f9e6b', '#e6cf3c', '#d9534f'],
    bands: [['Nizak (↓ albumin)', 0, 6, 'i'], ['Normalan', 8, 12, 'n'], ['Blago ↑', 12, 20, 'w'], ['Jasno ↑ – koja kiselina?', 20, 35, 'h']], hint: 'Korigovati za albumin: AG + 2,5 × (40 − albumin g/L)/10. Delta odnos (ΔAG/ΔHCO₃) otkriva pridruženi poremećaj.' })],
  // ---------------------------------------------------------------- ENDOKRINOLOGIJA (osnove)
  ['l_stit', 0, null, LVR('stitna', 'axis', 'Šema: osovina hipotalamus – hipofiza – štitasta žlezda')],
  ['l_stit', 1, null, LVR('stitna', 'table', 'Šema: par TSH i fT4')],
  ['l_nadb', 0, null, LVR('adins', 'chart', 'Kortizol tokom dana – zašto se uzorak uzima ujutru, a za Kušing kasno uveče')],
  ['l_nadb', 1, null, LVR('adins', 'tree', 'Šema: adrenalna insuficijencija')],
  ['l_glu', 0, null, LV('chart', 'Posle obroka – glukoza, insulin i glukagon (šematski)', { title: 'Zdrava osoba posle mešovitog obroka', x: 'minuti posle obroka', xmax: 240, ticks: [0, 30, 60, 120, 180, 240],
    series: [
      { n: 'Glukoza', p: [[0, 0.35], [30, 0.62], [60, 0.55], [120, 0.4], [180, 0.33], [240, 0.35]] },
      { n: 'Insulin', p: [[0, 0.1], [20, 0.6], [45, 0.85], [90, 0.5], [150, 0.2], [240, 0.1]] },
      { n: 'Glukagon', p: [[0, 0.5], [30, 0.3], [90, 0.25], [180, 0.45], [240, 0.5]] },
    ] })],
  ['l_glu', 1, null, LVR('ogttsch', 'scale', 'Šema: pragovi glukoze našte')],
  ['l_glu', 2, null, LV('table', 'Šema: DKA naspram HHS', { title: 'Akutne hiperglikemijske krize', cols: ['', 'DKA', 'HHS'], rows: [
    ['Glukoza', '↑ (> 11; može i normalna na SGLT2)', '↑↑ (> 33 mmol/L)'], ['pH / HCO₃⁻', '↓ (< 7,3 / < 15–18)', 'N (> 7,3 / > 15)'], ['Ketoni (β-OHB)', '↑↑ (> 3 mmol/L)', 'N ili blago'], ['Osmolalnost', 'N/↑', '↑↑ (> 320)'], ['Anjonski procep', '↑', 'N'], ['Tok', 'sati – dan', 'dani'], ['Tipično', 'tip 1, SGLT2', 'stariji, tip 2, infekcija']] })],
  ['l_hipof', 0, null, LV('axis', 'Šema: osovina hormona rasta', { levels: [['Hipotalamus', 'GHRH (+) / somatostatin (−)'], ['Hipofiza', 'GH (pulsno, noću)'], ['Jetra', 'IGF-1 (stabilan – zato se meri)'], ['Tkiva', 'rast, mišići, metabolizam']], fbFrom: 2, fbTo: [0, 1], fb: 'IGF-1 koči GH i GHRH, podstiče somatostatin' })],
  ['l_hipof', 1, null, LV('tree', 'Šema: povišen prolaktin', { root: { t: 'Prolaktin ↑', d: 'Uzorak bez stresa; kod blagog porasta ponoviti.', c: 'i', k: [
    { e: 'trudnoća, dojenje', t: 'Fiziološki', c: 'n' },
    { e: 'lekovi', t: 'Antipsihotici, metoklopramid, antidepresivi, opioidi, verapamil', d: 'Prekinuti/zameniti uz psihijatra ako je moguće i ponoviti.', c: 'w' },
    { e: 'TSH ↑ ili eGFR ↓', t: 'Hipotireoza / bubrežna slabost', c: 'w' },
    { e: 'nema simptoma', t: 'Makroprolaktin?', d: 'PEG precipitacija – biološki neaktivan kompleks; ne leči se.', c: 'n' },
    { e: 'ostalo', t: 'MR hipofize', c: 'h', k: [
      { e: 'PRL > ~250 µg/L', t: 'Prolaktinom (makro)', d: 'Kabergolin.', c: 'h' },
      { e: 'veliki tumor, PRL < ~100', t: 'Kompresija drške (nefunkcionalni adenom)', d: 'Ili „hook” efekat – razblaženje uzorka!', c: 'w' },
    ] },
  ] } })],
  ['l_plod', 0, null, LVR('ciklus', 'chart', 'Hormoni tokom ciklusa – dodirni grafikon za nivoe')],
  ['l_plod', 3, null, LV('tree', 'Šema: β-hCG i prazna materica na ultrazvuku', { root: { t: 'β-hCG +, gestacijska kesa se ne vidi', d: 'Trudnoća nepoznate lokalizacije.', c: 'i', k: [
    { e: 'β-hCG iznad diskriminatorne zone (~1500–3500 IU/L)', t: 'Sumnja na vanmateričnu trudnoću', d: 'Ginekolog odmah, posebno uz bol ili krvarenje.', c: 'h' },
    { e: 'ispod zone → ponoviti za 48 h', t: 'Pratiti dinamiku', c: 'w', k: [
      { e: 'porast ≥ ~35–50 %', t: 'Verovatno vitalna intrauterina', d: 'Ultrazvuk kada pređe zonu.', c: 'n' },
      { e: 'pad > 20–50 %', t: 'Spontani pobačaj u toku', c: 'l' },
      { e: 'plato ili spor porast', t: 'Vanmaterična ili neuspela trudnoća', d: 'Uže praćenje.', c: 'h' },
    ] },
  ] } })],
  ['l_trud', 0, null, LV('table', 'Šema: šta je normalno u trudnoći', { title: 'Fiziološke promene', cols: ['Analiza', 'Smer', 'Zašto'], rows: [
    ['Hemoglobin', '↓ (dilucija)', 'plazma raste više od eritrocita'], ['Leukociti', '↑ (do ~15)', 'neutrofilija; i do 25 u porođaju'], ['Trombociti', '↓/N', 'gestacijska trombocitopenija (> 70)'], ['Kreatinin, urea', '↓', 'GFR ↑ ~50 % – kreatinin 80 je već sumnjiv'], ['ALP', '↑↑', 'placentna ALP – ne znači jetru'], ['Fibrinogen, D-dimer', '↑', 'protrombotsko stanje'], ['TSH (1. trimestar)', '↓', 'hCG stimuliše štitastu'], ['Albumin', '↓', 'dilucija'], ['Holesterol, TG', '↑', 'normalno, ne leči se']] })],
  ['l_trud', 1, null, LV('scale', 'Odnos sFlt-1/PlGF kod sumnje na preeklampsiju (24–37. nedelja)', { title: 'sFlt-1/PlGF', label: 'odnos', min: 0, max: 150, ticks: [38, 85, 110], grad: ['#3f9e6b', '#e6cf3c', '#d9534f'],
    bands: [['Isključuje PE (1 ned.)', 0, 38, 'n'], ['Povećan rizik – kontrola', 38, 85, 'w'], ['PE vrlo verovatna', 85, 150, 'h']], hint: 'PE = preeklampsija. > 85 vrlo verovatna pre 34. nedelje; posle 34. nedelje granica za „verovatno” je viša (~110). Nalaz se tumači uz pritisak, proteinuriju, Tr, ALT, kreatinin.' })],
  // ---------------------------------------------------------------- SRCE, ZAPALJENJE, OSTALO
  ['l_srce', 0, null, LV('chart', 'Kinetika biomarkera posle infarkta (šematski)', { title: 'Posle početka bola', x: 'sati od početka bola', xmax: 240, xs: 'sqrt', ticks: [0, 3, 6, 12, 24, 72, 144, 240],
    series: [
      { n: 'Mioglobin', p: [[0, 0.05], [2, 0.6], [6, 0.95], [12, 0.6], [24, 0.15], [48, 0.02], [240, 0]] },
      { n: 'hs-troponin', p: [[0, 0.05], [1, 0.25], [3, 0.6], [12, 0.9], [24, 1], [72, 0.7], [144, 0.35], [240, 0.12]] },
      { n: 'CK-MB', p: [[0, 0.02], [4, 0.35], [12, 0.8], [24, 0.85], [48, 0.3], [72, 0.05], [240, 0]] },
    ] })],
  ['l_srce', 1, null, LV('tree', 'Šema: algoritam 0/1 h (vrednosti zavise od eseja)', { root: { t: 'Bol u grudima, EKG bez ST elevacije', d: 'hs-troponin na prijemu (0 h) i posle 1 h (ili 2 h).', c: 'i', k: [
    { e: '0 h vrlo nizak (bol > 3 h) ili nizak + mala promena za 1 h', t: 'Isključen infarkt', d: 'Ambulantno praćenje; tražiti drugi uzrok bola.', c: 'n' },
    { e: '0 h visok ili velika promena za 1 h', t: 'Infarkt verovatan', d: 'Koronarografija prema riziku.', c: 'h' },
    { e: 'između', t: 'Opservacija', d: 'Treće merenje na 3 h, ehokardiografija; misliti na miokarditis, PE, disekciju, sepsu, HBB.', c: 'w' },
  ] } })],
  ['l_srce', 2, null, LV('scale', 'NT-proBNP kod akutne dispneje', { title: 'NT-proBNP (ng/L)', label: 'ng/L', min: 0, max: 2500, ticks: [300, 900, 1800], grad: ['#3f9e6b', '#e6cf3c', '#f08b2e', '#d9534f'],
    bands: [['Isključuje akutnu SI', 0, 300, 'n'], ['Siva zona', 300, 900, 'w'], ['Verovatna SI < 50 god', 450, 2500, 'h'], ['Verovatna SI 50–75 god', 900, 2500, 'h'], ['Verovatna SI > 75 god', 1800, 2500, 'h']], hint: 'Gojaznost snižava, a bubrežna slabost, AF, starost i sepsa podižu NT-proBNP.' })],
  ['l_upal', 1, null, LVR('upala', 'chart', 'CRP, PCT i SE posle jednog zapaljenja – različita brzina')],
  ['l_upal', 2, null, LV('scale', 'Prokalcitonin i odluka o antibiotiku (donji respiratorni trakt)', { title: 'PCT (µg/L)', label: 'µg/L', min: 0, max: 3, ticks: [0.25, 0.5, 2], grad: ['#3f9e6b', '#a8c84b', '#e6cf3c', '#d9534f'],
    bands: [['Bez antibiotika', 0, 0.25, 'n'], ['Antibiotik se savetuje', 0.25, 0.5, 'w'], ['Bakterijska verovatna', 0.5, 2, 'h'], ['Sepsa verovatna', 2, 3, 'h']], hint: '< 0,25 – antibiotik se ne preporučuje; > 0,5 – bakterijska infekcija verovatna. Kod sumnje na sepsu antibiotik se ne odlaže zbog PCT. Pad > 80 % od vrha ili < 0,5 – razmotriti prekid antibiotika.' })],
  ['l_prea', 1, null, LV('table', 'Šema: koja greška menja koju analizu', { title: 'Preanalitičke greške', cols: ['Greška', 'K', 'Ca', 'Glukoza', 'Ostalo'], rows: [
    ['Hemoliza', '↑', 'N', 'N', 'LDH ↑, AST ↑, fosfat ↑'], ['EDTA kontaminacija', '↑↑', '↓↓', 'N', 'ALP ↓, Mg ↓'], ['Uzorak stoji (nije centrifugiran)', '↑', 'N', '↓', 'fosfat ↑, LDH ↑'], ['Uzorak iz ruke sa infuzijom', '↓/↑', '↓', '↑↑', 'Na, Cl prema rastvoru'], ['Stezanje povesca, pesnica', '↑', '↑', 'N', 'proteini ↑'], ['Lipemija', 'N', 'N', 'N', 'Na ↓ (indirektna ISE), Hb ↑']] })],
  ['l_imun', 1, null, LV('tree', 'Šema: monoklonski protein', { root: { t: 'M-protein na elektroforezi', d: 'Imunofiksacija (tip), slobodni laki lanci (odnos κ/λ), KKS, Ca, kreatinin, snimak kostiju.', c: 'i', k: [
    { e: 'CRAB ili SLiM znaci', t: 'Multipli mijelom', d: 'Ca ↑, bubreg, anemija, kosti; plazma ćelije ≥ 60 %, κ/λ ≥ 100, > 1 lezija na MR.', c: 'h' },
    { e: 'M < 30 g/L, plazma ćelije < 10 %, bez CRAB', t: 'MGUS', d: 'Rizik progresije ~1 %/god; kontrola prema riziku.', c: 'n' },
    { e: 'M ≥ 30 ili plazma ćelije 10–60 %, bez CRAB', t: 'Tinjajući mijelom', c: 'w' },
    { e: 'IgM M-protein', t: 'Valdenstrem / limfom', d: 'Hiperviskoznost, neuropatija.', c: 'w' },
    { e: 'proteinurija, srce, jezik', t: 'AL amiloidoza', d: 'Laki lanci, NT-proBNP, troponin, biopsija masnog tkiva.', c: 'h' },
  ] } })],
  ['l_tum', 3, null, LV('chart', 'Pad markera posle operacije zavisi od poluživota (šematski)', { title: 'Posle radikalne operacije tumora testisa', x: 'dani posle operacije', xmax: 35, ticks: [0, 3, 7, 14, 21, 28, 35],
    series: [
      { n: 'β-hCG (t½ 1–2 dana)', p: [[0, 1], [2, 0.5], [4, 0.25], [7, 0.08], [14, 0.01], [35, 0]] },
      { n: 'AFP (t½ 5–7 dana)', p: [[0, 1], [6, 0.5], [12, 0.25], [18, 0.13], [24, 0.06], [35, 0.02]] },
      { n: 'AFP – ostatak bolesti', p: [[0, 1], [6, 0.6], [12, 0.45], [18, 0.45], [24, 0.5], [35, 0.6]] },
    ] })],
  ['l_gi', 0, null, LVR('pankreas', 'chart', 'Enzimi i CRP posle početka pankreatitisa')],
  ['l_tox', 0, null, LV('chart', 'Stabilno stanje posle ~5 poluživota (šematski)', { title: 'Koncentracija leka uz redovno doziranje', x: 'poluživoti od početka terapije', xmax: 6, ticks: [0, 1, 2, 3, 4, 5, 6],
    series: [
      { n: 'Bez udarne doze', p: [[0, 0], [1, 0.5], [2, 0.75], [3, 0.875], [4, 0.94], [5, 0.97], [6, 0.98]] },
      { n: 'Sa udarnom dozom', p: [[0, 0.9], [0.5, 0.95], [6, 0.98]] },
    ] })],
  ['l_hmal', 3, null, LV('tree', 'Šema: eritrocitoza', { root: { t: 'Hb/Hct ↑ (ponovljeno)', d: 'Isključiti dehidraciju (relativna eritrocitoza).', c: 'i', k: [
    { e: 'EPO nizak', t: 'Policitemija vera?', d: 'JAK2 V617F (~95 %), exon 12. Splenomegalija, svrab posle kupanja, Tr/Le ↑.', c: 'h' },
    { e: 'EPO normalan / visok', t: 'Sekundarna', c: 'w', k: [
      { e: 'SpO₂ ↓, pušač, apneja, KOPB', t: 'Hipoksijom izazvana', d: 'Karboksihemoglobin kod pušača.', c: 'w' },
      { e: 'testosteron, SGLT2 inhibitori', t: 'Lekovima izazvana', c: 'w' },
      { e: 'bez objašnjenja', t: 'Tumor (bubreg, jetra) ili posle transplantacije bubrega', d: 'Ultrazvuk/CT abdomena.', c: 'h' },
    ] },
  ] } })],
  // ---------------------------------------------------------------- NOVE LEKCIJE (krugovi 4–6)
  ['l_hashi', 0, null, LVR('hipotir', 'chart', 'Prirodni tok Hašimota – dodirni grafikon')],
  ['l_hashi', 1, null, LVR('hipotir', 'tree', 'Šema: povišen TSH – šta dalje')],
  ['l_graves', 0, null, LVR('grejvs', 'tree', 'Šema: tireotoksikoza – odakle hormon')],
  ['l_graves', 1, null, LVR('grejvs', 'chart', 'Zašto se doza tiamazola vodi po fT4, a ne po TSH')],
  ['l_stittrud', 0, null, LV('chart', 'hCG i TSH kroz trudnoću (šematski)', { title: 'hCG stimuliše štitastu – TSH pada u 1. trimestru', x: 'nedelje trudnoće', xmax: 40, ticks: [0, 6, 10, 14, 20, 28, 40],
    bands: [{ from: 8, to: 13, label: 'vrh hCG' }],
    series: [
      { n: 'hCG', p: [[0, 0], [5, 0.25], [8, 0.8], [10, 1], [14, 0.5], [20, 0.25], [40, 0.22]] },
      { n: 'TSH', p: [[0, 0.5], [6, 0.42], [10, 0.25], [14, 0.38], [20, 0.45], [40, 0.5]] },
      { n: 'Potreba za T4', p: [[0, 0.4], [6, 0.55], [12, 0.62], [20, 0.62], [40, 0.6]] },
    ] })],
  ['l_ir', 1, null, LVR('insrez', 'chart', 'Od insulinske rezistencije do dijabetesa – šta se kada menja')],
  ['l_pcos', 0, null, LVR('pcos', 'axis', 'Šema: začarani krug PCOS-a')],
  ['l_pcos', 1, null, LVR('pcos', 'tree', 'Šema: neredovni ciklusi i hirzutizam – redosled obrade')],
  ['l_dmtip', 0, null, LVR('tipdm', 'tree', 'Šema: koji je tip dijabetesa')],
  ['l_dmtip', 1, null, LVR('tipdm', 'chart', 'C-peptid kroz godine po tipovima')],
  ['l_gdm', 0, null, LV('chart', 'Insulinska rezistencija tokom trudnoće (šematski)', { title: 'Placentni hormoni i potreba za insulinom', x: 'nedelje trudnoće', xmax: 40, ticks: [0, 8, 16, 24, 28, 32, 40],
    bands: [{ from: 24, to: 28, label: 'OGTT' }],
    series: [
      { n: 'Placentni laktogen', p: [[0, 0], [10, 0.1], [20, 0.4], [30, 0.8], [38, 1], [40, 1]] },
      { n: 'Insulinska rezistencija', p: [[0, 0.3], [12, 0.25], [20, 0.45], [28, 0.7], [36, 0.85], [40, 0.85]] },
      { n: 'Potrebno lučenje insulina', p: [[0, 0.3], [12, 0.3], [20, 0.5], [28, 0.75], [36, 0.9], [40, 0.9]] },
    ] })],
  ['l_gdm', 1, null, LVR('ogttsch', 'chart', 'OGTT – kako izgledaju krive')],
  ['l_adins', 1, null, LVR('adins', 'tree', 'Šema: od jutarnjeg kortizola do dijagnoze')],
  ['l_kusing', 1, null, LVR('adins', 'chart', 'Gubitak noćnog pada kortizola – osnova pljuvačnog testa')],
  ['l_kusing', 3, null, LV('tree', 'Šema: odakle kortizol', { root: { t: 'Kušingov sindrom potvrđen', d: 'Izmeriti ACTH (ohlađena EDTA epruveta).', c: 'h', k: [
    { e: 'ACTH < 2 pmol/L', t: 'Nadbubrežni (ACTH-nezavisan)', d: 'CT nadbubrega: adenom, karcinom (DHEA-S ↑), bilateralna hiperplazija.', c: 'h' },
    { e: 'ACTH normalan ili blago ↑', t: 'Verovatno hipofiza', d: 'MR; tumor > 10 mm + tipični testovi → Kušingova bolest; inače BIPSS.', c: 'w' },
    { e: 'ACTH vrlo visok, K ↓↓, brz tok', t: 'Ektopični ACTH', d: 'CT grudnog koša i abdomena, Ga-68 DOTATATE PET.', c: 'h' },
  ] } })],
  ['l_aldo', 2, null, LVR('praldo', 'tree', 'Šema: od skrininga do operacije')],
  ['l_incid', 0, null, LV('tree', 'Šema: incidentalom nadbubrega', { root: { t: 'Slučajno otkriven tumor nadbubrega', c: 'i', k: [
    { e: 'svima', t: '1 mg deksametazonski test', d: '< 50 nmol/L normalno; 50–138 moguća MACS; > 138 autonomna sekrecija.', c: 'w' },
    { e: '> 10 HU ili simptomi', t: 'Metanefrini', d: 'Pre svake operacije ili biopsije.', c: 'h' },
    { e: 'hipertenzija / hipokalijemija', t: 'Aldosteron/renin', c: 'w' },
    { e: '> 4 cm, heterogen, brz rast, virilizacija', t: 'Sumnja na karcinom', d: 'DHEA-S, steroidni profil u urinu, multidisciplinarni tim.', c: 'h' },
    { e: '< 10 HU, homogen, < 4 cm, hormonski neaktivan', t: 'Benigni adenom', d: 'Dalje praćenje uglavnom nije potrebno.', c: 'n' },
  ] } })],
];

function lesVisApply(list) {
  const by = {};
  for (const [id, ci, pos, blk] of list) { if (!blk || !LES_CH[id] || !LES_CH[id][ci]) continue; (by[id + '|' + ci] = by[id + '|' + ci] || []).push([pos, blk]); }
  for (const k of Object.keys(by)) {
    const [id, ci] = k.split('|'), p = LES_CH[id][+ci].p, list = by[k];
    list.filter((x) => x[0] != null).sort((a, b) => b[0] - a[0]).forEach(([pos, blk]) => p.splice(Math.min(pos, p.length), 0, blk));
    list.filter((x) => x[0] == null).forEach(([, blk]) => p.push(blk));
  }
}
lesVisApply(LES_VIS);
(function lesVisSch() {
  // nove šeme u listi „Šeme” na kraju lekcija
  const addS = { l_stit: ['hipotir', 'grejvs'], l_hashi: ['hipotir'], l_graves: ['grejvs'], l_ins: ['insrez'], l_ir: ['insrez'], l_andro: ['pcos'], l_pcos: ['pcos'], l_dmtip: ['tipdm'], l_glu: ['ogttsch', 'tipdm'], l_gdm: ['ogttsch'], l_trud: ['ogttsch'], l_nadb: ['adins', 'praldo'], l_adins: ['adins'], l_aldo: ['praldo'], l_steroid: ['adins'] };
  for (const [id, ss] of Object.entries(addS)) if (LES_BY[id]) { LES_BY[id].s = LES_BY[id].s || []; for (const s of ss) if (!LES_BY[id].s.includes(s)) LES_BY[id].s.push(s); }
})();

// analize u čvorovima stabla u lekciji – otvori objašnjenje analize
document.addEventListener('click', (e) => {
  const b = e.target.closest('.lk-vis [data-sch="ana"]'); if (!b) return;
  const aa = typeof LAB_BY !== 'undefined' && LAB_BY[b.dataset.id]; if (!aa) return;
  openSheet(`<div class="lab-sh sch-sh"><h3>${esc(aa.name)} <span class="lab-ab">${esc(aa.ab)}</span></h3><p class="meta" style="margin:-4px 0 8px">Ref. ${esc(aa.ref)}</p>${labAnaHtml(aa)}<div class="foot"><button class="btn" data-lkx="close">Zatvori</button></div></div>`, (sh) => {
    sh.addEventListener('click', (ev) => { if (ev.target.closest('[data-lkx="close"]')) closeSheet(); });
  });
});
