/* Vizuelne šeme za učenje: stabla odlučivanja, tabele, vremenske krive, elektroforeza, osovine, kaskada.
 * Blok: { type: 'tree' | 'table' | 'chart' | 'epf' | 'axis' | 'cascade' | 'note', ... }
 * Čvor stabla: { e: uslov (grana), t: naslov, d: opis, c: boja ('h' ↑, 'l' ↓, 'n' normalno, 'w' oprez, 'i' info), labs: [analize], k: [deca] }
 * Krive su ŠEMATSKE (relativni nivo 0–1, tipičan tok) – nisu izmereni podaci jednog pacijenta. */
'use strict';
const SCH = [
  // ================================================================ HEMATOLOGIJA
  { id: 'anemija', name: 'Anemija – pristup prema MCV i retikulocitima', area: 'Hematologija', icon: '🩸',
    rel: ['hb', 'mcv', 'ret', 'ferit', 'b12', 'fol', 'ldh', 'hapt', 'hbelfo', 'tsat'], pat: ['ida', 'acd', 'thal', 'mega', 'hemol', 'aplast'],
    blocks: [
      { type: 'tree', root: { t: 'Anemija (Hb ↓)', d: 'Prvo MCV, zatim retikulociti i feritin. Uvek pogledati i leukocite i trombocite (pancitopenija → srž).', c: 'i', labs: ['hb', 'mcv', 'ret'], k: [
        { e: 'MCV < 80 fL', t: 'Mikrocitna', c: 'l', labs: ['ferit', 'crp'], k: [
          { e: 'feritin ↓ (< 30 µg/L)', t: 'Sideropenijska anemija', d: 'RDW ↑, TSAT ↓, TIBC ↑. Kod muškaraca i žena u menopauzi tražiti krvarenje iz GIT-a.', c: 'l', labs: ['tsat', 'tibc', 'fobt', 'ttg'] },
          { e: 'feritin N/↑ + CRP ↑', t: 'Anemija hronične bolesti', d: 'Hepcidin blokira gvožđe; TSAT ↓, TIBC ↓/N, sTfR N. Feritin < 100 uz zapaljenje → i deficit gvožđa (mešovita).', c: 'w', labs: ['tsat', 'stfr'] },
          { e: 'feritin N, Er ↑/N, MCV/Er < 13', t: 'Talasemija minor', d: 'Mentzerov indeks < 13; elektroforeza Hb – HbA2 > 3,5 % (β-talasemija).', c: 'i', labs: ['hbelfo', 'er'] },
          { e: 'retko', t: 'Sideroblastna anemija', d: 'Olovo, alkohol, deficit B6, MDS – razmaz (bazofilno punktiranje), olovo u krvi, srž (prstenasti sideroblasti).', c: 'i', labs: ['pb'] },
        ] },
        { e: 'MCV 80–100 fL', t: 'Normocitna → retikulociti', c: 'n', labs: ['ret'], k: [
          { e: 'retikulociti ↑', t: 'Hemoliza ili akutno krvarenje', d: 'Hemoliza: LDH ↑, indirektni bilirubin ↑, haptoglobin ↓, direktni Kumbsov test, razmaz (sferociti, šistociti).', c: 'h', labs: ['ldh', 'ibil', 'hapt'] },
          { e: 'retikulociti ↓/N', t: 'Hipoproliferativna', d: 'HBB (eGFR ↓, nizak EPO), anemija hronične bolesti, rana sideropenija, hipotireoza, infiltracija/aplazija srži (pancitopenija → biopsija srži).', c: 'l', labs: ['krea', 'egfr', 'ferit', 'tsh', 'epo'] },
        ] },
        { e: 'MCV > 100 fL', t: 'Makrocitna', c: 'h', k: [
          { e: 'megaloblastna (često MCV > 110)', t: 'Deficit B12 ili folata', d: 'Hipersegmentovani neutrofili, LDH ↑, ponekad pancitopenija. Granični B12 → MMA/homocistein. Lekovi: metotreksat, hidroksiurea.', c: 'h', labs: ['b12', 'fol', 'mma', 'hcy', 'ifat'] },
          { e: 'nemegaloblastna', t: 'Alkohol, jetra, hipotireoza, MDS', d: 'Alkohol (GGT ↑), bolest jetre, hipotireoza, retikulocitoza, MDS (citopenije, displazija), trudnoća.', c: 'w', labs: ['ggt', 'alt', 'tsh', 'ret'] },
        ] },
      ] } },
      { type: 'note', t: 'Mentzerov indeks = MCV (fL) ÷ Er (×10¹²/L). < 13 – talasemija verovatnija; > 13 – sideropenija verovatnija (orijentaciono, ne zamenjuje feritin i elektroforezu Hb).' },
    ],
    src: ['Cascio MJ, DeLoughery TG. Anemia: evaluation and diagnostic tests. Med Clin North Am. 2017;101:263–84.', 'Snook J, et al. BSG guidelines for the management of iron deficiency anaemia in adults. Gut. 2021;70:2030–51.', 'Devalia V, et al. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol. 2014;166:496–513.'] },
  { id: 'gvozdje', name: 'Status gvožđa – tabela razlikovanja', area: 'Hematologija', icon: '🧲',
    rel: ['fe', 'ferit', 'tsat', 'tibc', 'trf', 'stfr', 'crp'], pat: ['ida', 'acd', 'thal', 'hemohr'],
    blocks: [
      { type: 'table', cols: ['Stanje', 'Fe', 'Feritin', 'TSAT', 'TIBC / Trf', 'sTfR'], rows: [
        ['Sideropenija', '↓', '↓', '↓', '↑', '↑'],
        ['Anemija hronične bolesti', '↓', 'N/↑', '↓', '↓/N', 'N'],
        ['Mešovita (ACD + deficit Fe)', '↓', 'N/↓ (< 100)', '↓', 'N', '↑'],
        ['Talasemija minor', 'N', 'N', 'N', 'N', 'N/↑'],
        ['Hemohromatoza', '↑', '↑', '↑ (> 45 %)', '↓', 'N'],
      ] },
      { type: 'note', t: 'Feritin je reaktant akutne faze – uvek ga tumačiti uz CRP. sTfR i odnos sTfR/log feritin (> 2) pomažu da se otkrije deficit gvožđa uz zapaljenje. Serumsko gvožđe ima dnevne varijacije i samo za sebe nije pouzdano.' },
    ],
    src: ['WHO guideline on use of ferritin concentrations to assess iron status in individuals and populations. Geneva: WHO; 2020.', 'Camaschella C. Iron-deficiency anemia. N Engl J Med. 2015;372:1832–43.', 'Weiss G, Ganz T, Goodnough LT. Anemia of inflammation. Blood. 2019;133:40–50.'] },
  { id: 'leuko', name: 'Leukocitarna formula – šta znači ↑ i ↓', area: 'Hematologija', icon: '🦠',
    rel: ['le', 'neu', 'ly', 'mo', 'eo', 'ba'], pat: ['bact', 'viral', 'allerg', 'sepsa'],
    blocks: [
      { type: 'table', cols: ['Ćelije', '↑ Najčešći uzroci', '↓ Najčešći uzroci'], rows: [
        ['Neutrofili', 'bakterijske infekcije, zapaljenje, nekroza (MI), glukokortikoidi, stres, pušenje, MPN (KML)', 'virusi, lekovi (metamizol, tireostatici, klozapin), B12/folat, hipersplenizam, infiltracija srži; < 0,5 + temperatura = HITNO'],
        ['Limfociti', 'virusne infekcije (EBV, CMV), pertusis, HLL (> 5 × 10⁹/L, klonalni B)', 'glukokortikoidi, HIV, sepsa, virusne (rano), autoimunske, limfom, hemoterapija'],
        ['Monociti', 'hronične infekcije (TBC, endokarditis), oporavak srži, HMML, autoimunske', 'aplazija, leukemija vlasastih ćelija, glukokortikoidi'],
        ['Eozinofili', 'alergije, astma, helminti, lekovi (DRESS), Adisonova bolest, EGPA, Hodžkinov limfom', 'glukokortikoidi (Kušing), akutni stres/infekcija'],
        ['Bazofili', 'KML i druge MPN, hipotireoza, alergije', 'bez kliničkog značaja'],
      ] },
      { type: 'note', t: 'Tumačiti APSOLUTNE brojeve (×10⁹/L), ne procente. Levo skretanje (nesegmentovani, mladi oblici) – bakterijska infekcija ili oporavak srži; blasti – hitno hematolog.' },
    ],
    src: ['Riley LK, Rupert J. Evaluation of patients with leukocytosis. Am Fam Physician. 2015;92:1004–11.', 'Gibson C, Berliner N. How we evaluate and treat neutropenia in adults. Blood. 2014;124:1251–8.'] },
  // ================================================================ HEMOSTAZA
  { id: 'kaskada', name: 'Koagulaciona kaskada (PT, aPTT, TT)', area: 'Hemostaza', icon: '🧬',
    rel: ['inr', 'aptt', 'tt', 'fib', 'f7', 'f8', 'f9', 'f5', 'f10', 'f11', 'f12', 'f13'], pat: ['coagliv', 'dic', 'vte'],
    blocks: [
      { type: 'cascade' },
      { type: 'note', t: 'Laboratorijski model: PT/INR meri spoljašnji (VII) i zajednički put; aPTT unutrašnji (XII, XI, IX, VIII) i zajednički put; TT samo pretvaranje fibrinogena u fibrin (heparin, dabigatran, disfibrinogenemija). In vivo koagulacija počinje tkivnim faktorom, a trombin pojačava sopstveno stvaranje preko XI, VIII i V (ćelijski model). Faktor XIII ne utiče ni na jedan test.' },
    ],
    src: ['Hoffman M, Monroe DM. A cell-based model of hemostasis. Thromb Haemost. 2001;85:958–65.', 'Tietz Textbook of Laboratory Medicine, 7th ed. Elsevier; 2022 – poglavlje Hemostaza.'] },
  { id: 'ptaptt', name: 'Produžen PT ili aPTT – šta dalje', area: 'Hemostaza', icon: '⏱️',
    rel: ['inr', 'aptt', 'fib', 'la', 'f8', 'f9', 'f11', 'f12', 'vwfa', 'ddim', 'tr'], pat: ['coagliv', 'dic', 'aps'],
    blocks: [
      { type: 'table', cols: ['PT', 'aPTT', 'Najčešći uzroci'], rows: [
        ['N', 'N', 'blaga von Vilebrandova bolest, deficit F XIII, poremećaji trombocita, vaskularni uzroci'],
        ['↑', 'N', 'deficit F VII, rani deficit vitamina K / varfarin, rana bolest jetre'],
        ['N', '↑', 'deficit F VIII (hemofilija A), IX (B), XI, XII*, von Vilebrand (teži), heparin, lupus antikoagulans*'],
        ['↑', '↑', 'deficit X, V, II ili fibrinogena; DIC; teška bolest jetre; teški deficit vit. K; antikoagulansi (rivaroksaban, apiksaban, dabigatran) u visokoj koncentraciji'],
      ] },
      { type: 'tree', root: { t: 'Produžen aPTT ili PT (ponoviti, isključiti grešku uzorka i antikoagulanse)', c: 'i', k: [
        { e: 'test mešanja 1 : 1 sa normalnom plazmom', t: 'Ispravi se', d: 'DEFICIT FAKTORA → odrediti pojedinačne faktore (VIII, IX, XI, XII za aPTT; VII za PT).', c: 'n', labs: ['f8', 'f9', 'f11', 'f12', 'f7'] },
        { e: 'test mešanja 1 : 1 sa normalnom plazmom', t: 'Ne ispravi se', d: 'INHIBITOR: lupus antikoagulans (tromboza, ne krvarenje!), stečeni inhibitor F VIII (krvarenje – hitno), heparin (TT ↑).', c: 'h', labs: ['la', 'tt', 'antixa'] },
      ] } },
      { type: 'note', t: '* Deficit F XII i lupus antikoagulans produžavaju aPTT, ali NE izazivaju krvarenje. Pre interpretacije uvek: pravilan odnos krvi i citrata (puna epruveta), hematokrit > 55 % menja odnos, uzorak bez ugrušaka, terapija pacijenta.' },
    ],
    src: ['Kitchen S, et al. Recommendations for laboratory testing of hemostasis (ISTH SSC). J Thromb Haemost. 2021.', 'Kamal AH, Tefferi A, Pruthi RK. How to interpret and pursue an abnormal prothrombin time, activated partial thromboplastin time, and bleeding time in adults. Mayo Clin Proc. 2007;82:864–73.', 'Devreese KMJ, et al. Guidance from the SSC of the ISTH for lupus anticoagulant detection: 2020 update. J Thromb Haemost. 2020;18:2828–39.'] },
  // ================================================================ JETRA
  { id: 'hepatogram', name: 'Povišene jetrene probe – hepatocelularni ili holestatski obrazac', area: 'Jetra', icon: '🫀',
    rel: ['alt', 'ast', 'alp', 'ggt', 'bil', 'dbil', 'alb', 'inr'], pat: ['hepatit', 'holest', 'alko', 'nafld', 'pbc', 'aih', 'wilson'],
    blocks: [
      { type: 'tree', root: { t: 'Povišene jetrene probe', d: 'R = (ALT ÷ GGN ALT) ÷ (ALP ÷ GGN ALP). Uvek proceniti i funkciju: bilirubin, albumin, INR.', c: 'i', labs: ['alt', 'alp', 'bil', 'alb', 'inr'], k: [
        { e: 'R > 5', t: 'Hepatocelularni obrazac (ALT ↑↑)', c: 'h', labs: ['havm', 'hbsag', 'hbcm', 'hcv', 'hev', 'ana', 'asma', 'igg', 'cerul', 'ferit', 'tsat'], d: 'Virusni hepatitisi, lekovi i toksini, autoimunski, MASLD, hemohromatoza, Vilson (< 40 god.), celijakija, hipotireoza, mišić (CK!).', k: [
          { e: 'ALT/AST > 1000 U/L', t: 'Akutno teško oštećenje', d: 'Virusi (A, B, E), paracetamol i drugi toksini, ishemijski hepatitis („šok jetra” – brz pad), autoimunski, rani kamen u holedohu, Bud-Kjari. Proveriti INR – akutna insuficijencija jetre.', c: 'h', labs: ['inr', 'bil', 'ldh'] },
          { e: 'AST/ALT > 2', t: 'Sumnja na alkohol', d: 'Uz GGT ↑ i MCV ↑. AST/ALT > 1 bez alkohola – uznapredovala fibroza/ciroza, mišićno poreklo.', c: 'w', labs: ['ggt', 'mcv', 'ck'] },
        ] },
        { e: 'R 2–5', t: 'Mešoviti obrazac', d: 'Lekovi (DILI), infiltrativne bolesti, virusni hepatitis sa holestazom.', c: 'w' },
        { e: 'R < 2', t: 'Holestatski obrazac (ALP ↑↑)', c: 'l', labs: ['ggt'], d: 'Prvo GGT: ako je GGT normalan, ALP verovatno potiče iz kostiju (rast, Paget, metastaze, osteomalacija) ili trudnoće.', k: [
          { e: 'UZ: prošireni žučni putevi', t: 'Ekstrahepatična opstrukcija', d: 'Kamen u holedohu, tumor glave pankreasa (bezbolna žutica!), striktura, holangiokarcinom → MRCP / endoskopski UZ / ERCP.', c: 'h', labs: ['ca199', 'lip'] },
          { e: 'UZ: neprošireni žučni putevi', t: 'Intrahepatična holestaza', d: 'PBC (AMA), PSC (MRCP), lekovi, infiltracija (sarkoidoza, metastaze, limfom), holestaza u trudnoći (žučne kiseline), sepsa.', c: 'w', labs: ['ama', 'bileac', 'igm'] },
        ] },
      ] } },
    ],
    src: ['Kwo PY, Cohen SM, Lim JK. ACG clinical guideline: evaluation of abnormal liver chemistries. Am J Gastroenterol. 2017;112:18–35.', 'Newsome PN, et al. Guidelines on the management of abnormal liver blood tests. Gut. 2018;67:6–19.'] },
  { id: 'zutica', name: 'Žutica – prehepatična, hepatična, posthepatična', area: 'Jetra', icon: '🟡',
    rel: ['bil', 'dbil', 'ibil', 'ubil', 'alt', 'alp', 'ggt', 'ldh', 'hapt', 'ret'], pat: ['hemol', 'hepatit', 'holest'],
    blocks: [
      { type: 'table', cols: ['Nalaz', 'Prehepatična (hemoliza)', 'Hepatična', 'Posthepatična (opstrukcija)'], rows: [
        ['Indirektni bilirubin', '↑', '↑', 'N/↑'],
        ['Direktni bilirubin', 'N', '↑', '↑↑'],
        ['Bilirubin u urinu', '−', '+', '+'],
        ['Urobilinogen u urinu', '↑', '↑/N', '↓ (odsutan)'],
        ['Boja stolice', 'tamnija', 'normalna/svetlija', 'svetla (aholična)'],
        ['ALT / AST', 'N', '↑↑', 'N/↑'],
        ['ALP / GGT', 'N', 'N/↑', '↑↑'],
        ['Dodatno', 'LDH ↑, haptoglobin ↓, retikulociti ↑', 'INR ↑ i albumin ↓ kod teškog oštećenja', 'svrab, UZ – prošireni žučni putevi'],
      ] },
      { type: 'note', t: 'Žilberov sindrom: samo blago povišen indirektni bilirubin (raste pri gladovanju, bolesti, stresu), sve ostale probe normalne, bez hemolize – benigno stanje (UGT1A1). Bilirubin u urinu pojavljuje se samo kada je povišen KONJUGOVANI (direktni) bilirubin jer je rastvorljiv u vodi.' },
    ],
    src: ['Fargo MV, Grogan SP, Saguil A. Evaluation of jaundice in adults. Am Fam Physician. 2017;95:164–8.', 'Kwo PY, Cohen SM, Lim JK. ACG clinical guideline: evaluation of abnormal liver chemistries. Am J Gastroenterol. 2017;112:18–35.'] },
  // ================================================================ SEROLOGIJA
  { id: 'hbvser', name: 'Hepatitis B – tumačenje serologije', area: 'Serologija', icon: '🧫',
    rel: ['hbsag', 'hbc', 'hbcm', 'hbs', 'hbeag', 'hbe'], pat: ['hbvac', 'hbvchr', 'hbvimm', 'hbvpast'],
    blocks: [
      { type: 'chart', title: 'Akutni hepatitis B sa oporavkom (šematski)', x: 'nedelje od izlaganja', xmax: 32, ticks: [0, 4, 8, 12, 16, 20, 24, 28, 32],
        bands: [{ from: 21, to: 25, label: 'prozor' }],
        series: [
          { n: 'HBsAg', p: [[0, 0], [4, 0.05], [6, 0.45], [10, 0.95], [14, 0.8], [18, 0.35], [21, 0.04], [23, 0]] },
          { n: 'HBeAg', p: [[0, 0], [5, 0], [7, 0.45], [10, 0.6], [13, 0.35], [16, 0], [32, 0]] },
          { n: 'anti-HBc IgM', p: [[0, 0], [8, 0], [10, 0.5], [14, 0.85], [20, 0.65], [28, 0.25], [32, 0.12]] },
          { n: 'anti-HBc ukupna', p: [[0, 0], [9, 0], [12, 0.45], [16, 0.8], [24, 0.95], [32, 0.95]] },
          { n: 'anti-HBe', p: [[0, 0], [14, 0], [18, 0.4], [24, 0.6], [32, 0.6]] },
          { n: 'anti-HBs', p: [[0, 0], [23, 0], [26, 0.35], [32, 0.75]] },
        ] },
      { type: 'table', cols: ['HBsAg', 'anti-HBc', 'anti-HBc IgM', 'anti-HBs', 'Tumačenje'], rows: [
        ['−', '−', '−', '−', 'nije bilo kontakta – osetljiv, vakcinisati'],
        ['−', '−', '−', '+', 'imunitet posle vakcinacije'],
        ['−', '+', '−', '+', 'preležana infekcija (imunitet); rizik reaktivacije pri imunosupresiji'],
        ['+', '+', '+', '−', 'akutna infekcija'],
        ['+', '+', '−', '−', 'hronična infekcija (HBsAg > 6 meseci)'],
        ['−', '+', '+', '−', 'prozorski period akutne infekcije'],
        ['−', '+', '−', '−', 'izolovan anti-HBc: davna infekcija, okultna HBV, lažno +, ili prozor → HBV DNK'],
      ] },
      { type: 'note', t: 'Prozorski period: HBsAg je nestao, a anti-HBs se još nije pojavio – jedini marker je anti-HBc (IgM). HBeAg i HBV DNK odražavaju replikaciju (infektivnost).' },
    ],
    src: ['EASL 2017 Clinical Practice Guidelines on the management of hepatitis B virus infection. J Hepatol. 2017;67:370–98.', 'Schillie S, et al. Prevention of hepatitis B virus infection in the United States: ACIP recommendations. MMWR Recomm Rep. 2018;67(1):1–31.'] },
  { id: 'ebvser', name: 'EBV – vremenski tok antitela', area: 'Serologija', icon: '🧫',
    rel: ['ebvm', 'ebvg', 'ebna', 'monosp'], pat: ['ebvak'],
    blocks: [
      { type: 'chart', title: 'Primarna EBV infekcija (šematski)', x: 'nedelje od početka simptoma', xmax: 26, ticks: [0, 2, 4, 8, 12, 16, 20, 26],
        series: [
          { n: 'VCA IgM', p: [[0, 0.6], [2, 1], [4, 0.8], [8, 0.3], [12, 0.06], [16, 0]] },
          { n: 'VCA IgG', p: [[0, 0.5], [3, 0.95], [8, 0.9], [26, 0.75]] },
          { n: 'EBNA-1 IgG', p: [[0, 0], [6, 0], [10, 0.2], [16, 0.5], [26, 0.7]] },
          { n: 'heterofilna (Monospot)', p: [[0, 0.3], [2, 0.75], [6, 0.55], [12, 0.2], [20, 0]] },
        ] },
      { type: 'table', cols: ['VCA IgM', 'VCA IgG', 'EBNA-1 IgG', 'Tumačenje'], rows: [
        ['−', '−', '−', 'nije bilo infekcije (osetljiv)'],
        ['+', '+/−', '−', 'akutna primarna infekcija'],
        ['−', '+', '−', 'rana preležana ili kasna akutna (EBNA kasni) – aviditet IgG'],
        ['−', '+', '+', 'preležana infekcija'],
        ['+', '+', '+', 'reaktivacija ili kasna faza akutne – klinika, aviditet'],
      ] },
    ],
    src: ['De Paschale M, Clerici P. Serological diagnosis of Epstein-Barr virus infection: problems and solutions. World J Virol. 2012;1:31–43.', 'Womack J, Jimenez M. Common questions about infectious mononucleosis. Am Fam Physician. 2015;91:372–6.'] },
  // ================================================================ SRCE I ZAPALJENJE
  { id: 'kardio', name: 'Srčani markeri – kinetika posle infarkta', area: 'Srce', icon: '❤️',
    rel: ['trop', 'ckmb', 'myo', 'ck'], pat: ['mi'],
    blocks: [
      { type: 'chart', title: 'Relativni nivo posle početka bola (šematski, nelinearna osa)', x: 'sati od početka bola', xmax: 240, xs: 'sqrt', ticks: [0, 3, 6, 12, 24, 48, 96, 168, 240],
        series: [
          { n: 'mioglobin', p: [[0, 0], [2, 0.4], [8, 1], [16, 0.4], [24, 0.05], [30, 0]] },
          { n: 'CK-MB', p: [[0, 0], [4, 0.15], [12, 0.7], [24, 1], [48, 0.25], [72, 0], [240, 0]] },
          { n: 'troponin (hs)', p: [[0, 0], [1, 0.15], [3, 0.4], [12, 0.8], [30, 1], [72, 0.7], [144, 0.35], [240, 0.1]] },
        ] },
      { type: 'note', t: 'ESC 0/1 h algoritam: hs-troponin na prijemu i posle 1 h (ili 0/2 h) – granice zavise od eseja. Troponin ostaje povišen 7–14 dana (kasna dijagnoza, ali ne razlikuje novi reinfarkt – tada CK-MB ili dinamika troponina > 20 %). Povišen troponin ≠ infarkt: miokarditis, PE, sepsa, HBB, tahiaritmije, srčana insuficijencija.' },
    ],
    src: ['Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J. 2023;44:3720–826.', 'Thygesen K, et al. Fourth universal definition of myocardial infarction (2018). Eur Heart J. 2019;40:237–69.'] },
  { id: 'upala', name: 'Markeri zapaljenja – PCT, CRP, SE u vremenu', area: 'Zapaljenje', icon: '🔥',
    rel: ['pct', 'crp', 'se', 'il6', 'fib', 'ferit'], pat: ['bact', 'sepsa', 'viral'],
    blocks: [
      { type: 'chart', title: 'Posle jednog zapaljenskog nadražaja (šematski, nelinearna osa)', x: 'sati', xmax: 504, xs: 'sqrt', ticks: [0, 6, 24, 48, 96, 168, 336, 504],
        series: [
          { n: 'IL-6', p: [[0, 0], [1, 0.5], [3, 1], [8, 0.5], [24, 0.1], [48, 0]] },
          { n: 'PCT', p: [[0, 0], [4, 0.3], [12, 0.9], [20, 1], [48, 0.5], [96, 0.12], [168, 0], [504, 0]] },
          { n: 'CRP', p: [[0, 0], [8, 0.15], [24, 0.7], [48, 1], [96, 0.5], [168, 0.12], [240, 0], [504, 0]] },
          { n: 'SE', p: [[0, 0], [24, 0.1], [72, 0.5], [168, 1], [336, 0.6], [504, 0.3]] },
        ] },
      { type: 'note', t: 'IL-6 najraniji (sati), PCT raste za 3–6 h i pada za ~24 h (dobar za praćenje i prekid antibiotika), CRP raste za 6–8 h, vrh 36–50 h, poluživot ~19 h; SE se menja sporo (dani–nedelje). PCT je specifičniji za bakterijsku infekciju; virusi (interferon-γ) koče njegovo stvaranje.' },
    ],
    src: ['Schuetz P, et al. Procalcitonin to initiate or discontinue antibiotics in acute respiratory tract infections. Cochrane Database Syst Rev. 2017;10:CD007498.', 'Pepys MB, Hirschfield GM. C-reactive protein: a critical update. J Clin Invest. 2003;111:1805–12.'] },
  // ================================================================ ENDOKRINOLOGIJA
  { id: 'stitna', name: 'Osovina hipotalamus–hipofiza–štitasta žlezda', area: 'Endokrinologija', icon: '🦋',
    rel: ['tsh', 'ft4', 'ft3', 'atpo', 'trab'], pat: ['hypot', 'subhyp', 'hyper', 'graves'],
    blocks: [
      { type: 'axis', levels: [['Hipotalamus', 'TRH'], ['Hipofiza', 'TSH'], ['Štitasta žlezda', 'T4, T3'], ['Tkiva', 'T4 → T3 (dejodinaze)']], fb: 'T4/T3 koče TRH i TSH' },
      { type: 'table', cols: ['Stanje', 'TSH', 'FT4', 'FT3'], rows: [
        ['Primarna hipotireoza', '↑', '↓', '↓/N'],
        ['Subklinička hipotireoza', '↑', 'N', 'N'],
        ['Primarna hipertireoza', '↓', '↑', '↑'],
        ['Subklinička hipertireoza', '↓', 'N', 'N'],
        ['T3-toksikoza', '↓', 'N', '↑'],
        ['Centralna (sekundarna) hipotireoza', '↓/N', '↓', '↓/N'],
        ['TSH-om / rezistencija na T3', 'N/↑', '↑', '↑'],
        ['Teška netiroidna bolest', 'N/↓', 'N/↓', '↓'],
      ] },
      { type: 'note', t: 'TSH je najosetljiviji test kod očuvane hipofize (log-linearna veza: mala promena FT4 → velika promena TSH). Kod bolesti hipofize, na početku lečenja hipertireoze i kod teško bolesnih TSH je nepouzdan – meriti FT4. Biotin (> 5 mg/dan) lažno menja imunoeseje – pauza ≥ 2 dana.' },
    ],
    src: ['Jonklaas J, et al. Guidelines for the treatment of hypothyroidism (ATA). Thyroid. 2014;24:1670–751.', 'Ross DS, et al. 2016 ATA guidelines for diagnosis and management of hyperthyroidism. Thyroid. 2016;26:1343–421.', 'Koulouri O, et al. Pitfalls in the measurement and interpretation of thyroid function tests. Best Pract Res Clin Endocrinol Metab. 2013;27:745–62.'] },
  { id: 'nadbubreg', name: 'Osovina hipotalamus–hipofiza–nadbubreg', area: 'Endokrinologija', icon: '⚡',
    rel: ['kort', 'acth', 'na', 'k', 'renin', 'aldo'], pat: ['cushing', 'addison', 'secai', 'pa'],
    blocks: [
      { type: 'axis', levels: [['Hipotalamus', 'CRH'], ['Hipofiza', 'ACTH'], ['Kora nadbubrega', 'kortizol'], ['Tkiva', 'metabolizam, stres']], fb: 'kortizol koči CRH i ACTH' },
      { type: 'table', cols: ['Stanje', 'ACTH', 'Kortizol', 'Napomena'], rows: [
        ['Kušingova bolest (hipofiza)', '↑/N', '↑', 'supresija visokom dozom deksametazona'],
        ['Ektopični ACTH', '↑↑', '↑↑', 'hipokalijemija, brz tok'],
        ['Adrenalni Kušing (adenom)', '↓', '↑', 'CT nadbubrega'],
        ['Egzogeni glukokortikoidi', '↓', '↓', 'prednizolon može unakrsno reagovati u eseju'],
        ['Primarna insuficijencija (Adison)', '↑', '↓', 'Na ↓, K ↑, renin ↑, pigmentacija'],
        ['Sekundarna insuficijencija', '↓/N', '↓', 'K normalan, bez pigmentacije'],
      ] },
      { type: 'note', t: 'Kortizol ima izražen dnevni ritam: najviši ujutru (6–8 h), najniži oko ponoći – zato se insuficijencija procenjuje jutarnjim, a Kušing noćnim kortizolom (pljuvačka) i supresijom deksametazonom.' },
    ],
    src: ['Nieman LK, et al. The diagnosis of Cushing’s syndrome: Endocrine Society guideline. J Clin Endocrinol Metab. 2008;93:1526–40.', 'Bornstein SR, et al. Diagnosis and treatment of primary adrenal insufficiency: Endocrine Society guideline. J Clin Endocrinol Metab. 2016;101:364–89.'] },
  { id: 'gonade', name: 'Osovina hipotalamus–hipofiza–gonade', area: 'Endokrinologija', icon: '⚧',
    rel: ['lh', 'fsh', 'testo', 'e2', 'prl', 'amh', 'inhb', 'shbg'], pat: ['hypog1', 'hypog2', 'meno', 'pcos', 'hprl'],
    blocks: [
      { type: 'axis', levels: [['Hipotalamus', 'GnRH (pulsno)'], ['Hipofiza', 'LH, FSH'], ['Gonade', 'testosteron / estradiol, inhibin B'], ['Tkiva', 'polne karakteristike, kost, plodnost']], fb: 'polni hormoni i inhibin koče GnRH, LH i FSH' },
      { type: 'table', cols: ['Stanje', 'LH / FSH', 'Polni hormon', 'Napomena'], rows: [
        ['Primarni hipogonadizam (muškarac)', '↑', 'testosteron ↓', 'Klinefelter, orhitis'],
        ['Sekundarni hipogonadizam', '↓/N', 'testosteron ↓', 'gojaznost, opioidi, prolaktin, hipofiza'],
        ['Menopauza / POI', 'FSH ↑↑', 'estradiol ↓', 'AMH ↓'],
        ['PCOS', 'LH ↑ (LH/FSH > 2)', 'testosteron ↑', 'SHBG ↓, AMH ↑'],
        ['Hiperprolaktinemija', '↓', '↓', 'prolaktin koči GnRH'],
        ['Anabolički steroidi', '↓↓', 'testosteron ↑ (egzogen)', 'testisi mali, posle prekida hipogonadizam'],
      ] },
    ],
    src: ['Bhasin S, et al. Testosterone therapy in men with hypogonadism: Endocrine Society guideline. J Clin Endocrinol Metab. 2018;103:1715–44.', 'Teede HJ, et al. 2023 International Evidence-based Guideline for PCOS. J Clin Endocrinol Metab. 2023;108:2447–69.'] },
  { id: 'hiperca', name: 'Hiperkalcemija – algoritam prema PTH', area: 'Endokrinologija', icon: '🦴',
    rel: ['ca', 'caion', 'pth', 'vitd', 'p', 'uca', 'alp', 'elfo'], pat: ['hpt', 'hcamal', 'myelo'],
    blocks: [
      { type: 'tree', root: { t: 'Hiperkalcemija (korigovani ili jonizovani Ca ↑, potvrđeno)', d: 'Korigovani Ca = Ca + 0,02 × (40 − albumin g/L).', c: 'h', labs: ['ca', 'caion', 'alb', 'pth'], k: [
        { e: 'PTH ↑ ili neadekvatno N', t: 'PTH-zavisna', c: 'h', labs: ['uca', 'ucr', 'vitd'], k: [
          { e: 'klirens Ca/Cr > 0,02', t: 'Primarni hiperparatireoidizam', d: 'Adenom (85 %) → UZ, scintigrafija/PET-holin; tercijarni kod HBB; litijum.', c: 'h' },
          { e: 'klirens Ca/Cr < 0,01', t: 'Familijarna hipokalciurijska hiperkalcemija', d: 'Mutacija CaSR – benigno, NE operisati; testirati srodnike.', c: 'n' },
        ] },
        { e: 'PTH ↓ (suprimiran)', t: 'PTH-nezavisna', c: 'l', k: [
          { e: 'PTHrP ↑', t: 'Humoralna hiperkalcemija maligniteta', d: 'Skvamozni karcinomi, bubreg, dojka – obično teška i brzo nastala.', c: 'h' },
          { e: '1,25(OH)₂D ↑', t: 'Granulomske bolesti, limfom', d: 'Sarkoidoza (ACE), TBC, limfom – ekstrarenalna 1α-hidroksilaza.', c: 'w', labs: ['ace'] },
          { e: '25(OH)D ↑↑', t: 'Intoksikacija vitaminom D', c: 'w', labs: ['vitd'] },
          { e: 'M-komponenta / ALP ↑', t: 'Mijelom, koštane metastaze', d: 'Elektroforeza i imunofiksacija, slobodni laki lanci; scintigrafija/PET.', c: 'h', labs: ['elfo', 'ife', 'alp'] },
          { e: 'ostalo', t: 'Ostali uzroci', d: 'Hipertireoza, vitamin A, tiazidi, imobilizacija, mlečno-alkalni sindrom, adrenalna insuficijencija.', c: 'i', labs: ['tsh'] },
        ] },
      ] } },
    ],
    src: ['Walker MD, Shane E. Hypercalcemia: a review. JAMA. 2022;328:1624–36.', 'Bilezikian JP, et al. Primary hyperparathyroidism: Fifth International Workshop guidelines. J Bone Miner Res. 2022;37:2293–314.'] },
  // ================================================================ ELEKTROLITI, BUBREZI, ACIDO-BAZNI
  { id: 'hipona', name: 'Hiponatremija – dijagnostički algoritam', area: 'Elektroliti', icon: '🧂',
    rel: ['na', 'osm', 'uosm', 'una', 'glu', 'tsh', 'kort'], pat: ['hypona'],
    blocks: [
      { type: 'tree', root: { t: 'Na < 135 mmol/L', d: 'Prvo isključiti hitnost (teški simptomi → hipertoni rastvor).', c: 'l', labs: ['na', 'osm'], k: [
        { e: 'osmolalnost seruma > 295', t: 'Hipertonična', d: 'Hiperglikemija (Na pada ~ 1,6–2,4 mmol/L na svakih 5,5 mmol/L glukoze), manitol, kontrast.', c: 'h', labs: ['glu'] },
        { e: 'osmolalnost 275–295', t: 'Pseudohiponatremija', d: 'Teška hipertrigliceridemija ili paraproteini (indirektna ISE) – meriti direktnom ISE.', c: 'n', labs: ['tg', 'prot'] },
        { e: 'osmolalnost < 275', t: 'Hipotonična → osmolalnost urina', c: 'l', labs: ['uosm'], k: [
          { e: 'Uosm ≤ 100 mOsm/kg', t: 'Višak vode', d: 'Primarna polidipsija, mali unos solutа („tea and toast”, pivo).', c: 'n' },
          { e: 'Uosm > 100 → Na u urinu', t: 'ADH aktivan', c: 'w', labs: ['una'], k: [
            { e: 'UNa ≤ 30 mmol/L', t: 'Nizak efektivni volumen', d: 'Hipovolemija (proliv, povraćanje), srčana insuficijencija, ciroza, nefrotski sindrom.', c: 'l' },
            { e: 'UNa > 30 mmol/L', t: 'Bubrežni gubitak ili SIADH', d: 'Diuretici (tiazidi!), HBB, primarna adrenalna insuficijencija, SIADH (euvolemija – isključiti hipotireozu i manjak kortizola), cerebralni gubitak soli.', c: 'h', labs: ['tsh', 'kort', 'uric'] },
          ] },
        ] },
      ] } },
      { type: 'note', t: 'Brzina korekcije: ne više od 10 mmol/L u prvih 24 h (8 kod rizičnih – alkoholičari, pothranjeni, hipokalijemija) zbog osmotske demijelinizacije.' },
    ],
    src: ['Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE/ESICM/ERBP). Eur J Endocrinol. 2014;170:G1–47.', 'Adrogué HJ, Tucker BM, Madias NE. Diagnosis and management of hyponatremia: a review. JAMA. 2022;328:280–91.'] },
  { id: 'acidobaza', name: 'Acido-bazni poremećaji – korak po korak', area: 'Elektroliti', icon: '⚖️',
    rel: ['hco3', 'na', 'cl', 'k', 'lakt', 'alb', 'osm', 'glu', 'krea', 'ucl'], pat: ['macid', 'malk'],
    blocks: [
      { type: 'tree', root: { t: 'Gasne analize: pH, pCO₂, HCO₃⁻', d: 'pH 7,35–7,45 · pCO₂ 4,7–6,0 kPa (35–45 mmHg) · HCO₃⁻ 22–29 mmol/L', c: 'i', labs: ['hco3'], k: [
        { e: 'pH < 7,35 – acidemija', t: 'Acidoza', c: 'l', k: [
          { e: 'HCO₃⁻ ↓', t: 'Metabolička acidoza → anjonski procep', d: 'AG = Na − (Cl + HCO₃), normalno 8–12; korigovati +2,5 na svakih 10 g/L albumina ispod 40. Kompenzacija (Vinter): pCO₂ (mmHg) = 1,5 × HCO₃ + 8 ± 2.', c: 'l', labs: ['na', 'cl', 'alb'], k: [
            { e: 'AG ↑', t: 'Višak kiselina', d: 'Laktat, ketoni (DKA, alkohol, gladovanje), uremija, toksini (metanol, etilen-glikol – osmolarni procep > 10; salicilati), 5-oksoprolin (paracetamol).', c: 'h', labs: ['lakt', 'uket', 'krea', 'osm'] },
            { e: 'AG normalan', t: 'Gubitak HCO₃⁻ (hiperhloremija)', d: 'Proliv, RTA, velike količine fiziološkog rastvora, acetazolamid. Urinski AG (Na + K − Cl): negativan → GIT; pozitivan → RTA.', c: 'w', labs: ['k', 'una', 'uk', 'ucl'] },
          ] },
          { e: 'pCO₂ ↑', t: 'Respiratorna acidoza', d: 'Hipoventilacija: HOBP, opioidi/sedativi, neuromišićne bolesti, gojaznost. Kompenzacija HCO₃ ↑ 1 (akutno) / 3,5 (hronično) mmol/L na 10 mmHg.', c: 'w' },
        ] },
        { e: 'pH > 7,45 – alkalemija', t: 'Alkaloza', c: 'h', k: [
          { e: 'HCO₃⁻ ↑', t: 'Metabolička alkaloza → hloridi u urinu', c: 'h', labs: ['ucl', 'k'], k: [
            { e: 'Cl u urinu < 20', t: 'Osetljiva na hloride', d: 'Povraćanje, nazogastrična sukcija, posle diuretika – nadoknaditi NaCl i KCl.', c: 'n' },
            { e: 'Cl u urinu > 20', t: 'Rezistentna na hloride', d: 'Hiperaldosteronizam (aldosteron/renin), Kušing, Barter/Gitelman, aktuelni diuretici, teška hipokalijemija.', c: 'w', labs: ['aldo', 'renin'] },
          ] },
          { e: 'pCO₂ ↓', t: 'Respiratorna alkaloza', d: 'Hiperventilacija: anksioznost, bol, plućna embolija, rana sepsa, trudnoća, ciroza, salicilati.', c: 'w' },
        ] },
        { e: 'pH normalan, pCO₂ i HCO₃⁻ abnormalni', t: 'Mešoviti poremećaj', d: 'Npr. sepsa + povraćanje; Δ-odnos (ΔAG/ΔHCO₃) otkriva udruženu metaboličku alkalozu (> 2) ili acidozu sa normalnim AG (< 1).', c: 'i' },
      ] } },
    ],
    src: ['Berend K, de Vries APJ, Gans ROB. Physiological approach to assessment of acid–base disturbances. N Engl J Med. 2014;371:1434–45.', 'Kraut JA, Madias NE. Metabolic acidosis: pathophysiology, diagnosis and management. Nat Rev Nephrol. 2010;6:274–85.'] },
  { id: 'aki', name: 'Akutno oštećenje bubrega – prerenalno, renalno, postrenalno', area: 'Bubrezi', icon: '🫘',
    rel: ['urea', 'krea', 'una', 'uosm', 'usg', 'prtu', 'hemu'], pat: ['aki', 'prerenal'],
    blocks: [
      { type: 'table', cols: ['Nalaz', 'Prerenalno', 'Renalno (ATN)', 'Postrenalno'], rows: [
        ['Urea : kreatinin', '↑ (BUN/Cr > 20, mg/dL)', 'N (10–15)', 'N/↑'],
        ['FENa', '< 1 %', '> 2 %', 'promenljivo'],
        ['Na u urinu (mmol/L)', '< 20', '> 40', 'promenljivo'],
        ['Osmolalnost urina', '> 500', '< 350', '< 400'],
        ['Specifična težina urina', '> 1,020', '≈ 1,010', 'promenljivo'],
        ['Sediment', 'hijalini cilindri', 'granularni („muddy brown”) cilindri, tubulske ćelije', 'normalan ± hematurija'],
        ['Odgovor na tečnost', 'brz oporavak', 'nema', '–'],
        ['Ultrazvuk', 'N', 'N', 'hidronefroza, rezidualni urin'],
      ] },
      { type: 'note', t: 'FENa = (UNa × SKrea) ÷ (SNa × UKrea) × 100. Posle diuretika FENa nije pouzdana – koristiti FEUrea (< 35 % → prerenalno). Ovi indeksi su orijentacioni; prerenalno stanje može preći u ATN. KDIGO stadijumi: kreatinin ≥ 1,5× bazalnog ili ↑ ≥ 26,5 µmol/L za 48 h, ili diureza < 0,5 mL/kg/h > 6 h.' },
    ],
    src: ['KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2:1–138.', 'Perazella MA, Coca SG. Traditional urinary biomarkers in the assessment of hospital-acquired AKI. Clin J Am Soc Nephrol. 2012;7:167–74.'] },
  // ================================================================ PROTEINI
  { id: 'elfo', name: 'Elektroforeza proteina seruma – obrasci', area: 'Proteini', icon: '📈',
    rel: ['elfo', 'ife', 'alb', 'prot', 'a1at', 'igg', 'iga', 'igm'], pat: ['myelo', 'nefrot', 'a1atd', 'cvid', 'acd'],
    blocks: [
      { type: 'epf', pats: [
        { n: 'Normalan', h: [1, 0.12, 0.25, 0.22, 0.3] },
        { n: 'Akutna faza', h: [0.8, 0.25, 0.45, 0.22, 0.3], d: 'α1 i α2 ↑ (CRP, haptoglobin, α1-antitripsin)' },
        { n: 'Hronično zapaljenje', h: [0.75, 0.13, 0.3, 0.22, 0.6], d: 'poliklonski γ ↑ (širok)' },
        { n: 'Ciroza', h: [0.55, 0.1, 0.18, 0.32, 0.55], bridge: true, d: 'albumin ↓, β–γ premošćavanje (IgA)' },
        { n: 'Nefrotski sindrom', h: [0.4, 0.15, 0.75, 0.28, 0.15], d: 'albumin ↓↓, α2 ↑↑ (α2-makroglobulin), γ ↓' },
        { n: 'Monoklonski pik', h: [0.9, 0.12, 0.25, 0.22, 0.18], m: [0.78, 0.9], d: 'uzak „M-pik” → imunofiksacija' },
        { n: 'Hipogamaglobulinemija', h: [1, 0.12, 0.25, 0.22, 0.05], d: 'γ ↓ – CVID, laki lanci, HLL, gubitak' },
        { n: 'Deficit α1-antitripsina', h: [1, 0.02, 0.25, 0.22, 0.3], d: 'α1 frakcija skoro odsutna' },
      ] },
      { type: 'note', t: 'Frakcije s leva na desno (od anode): albumin, α1 (α1-antitripsin), α2 (α2-makroglobulin, haptoglobin), β (transferin, C3), γ (imunoglobulini). Svaki M-pik potvrditi imunofiksacijom i odrediti slobodne lake lance – deo M-proteina (laki lanci, IgA u β zoni) može se ne videti.' },
    ],
    src: ['O’Connell TX, Horita TJ, Kasravi B. Understanding and interpreting serum protein electrophoresis. Am Fam Physician. 2005;71:105–12.', 'Rajkumar SV, et al. IMWG updated criteria for the diagnosis of multiple myeloma. Lancet Oncol. 2014;15:e538–48.'] },
];
