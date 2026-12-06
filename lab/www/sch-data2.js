/* Dodatne vizuelne šeme (2. deo) – isti format kao sch-data.js. Krive su ŠEMATSKE (relativni nivo 0–1, tipičan tok). */
'use strict';
const SRC_H = 'Loscalzo J, Fauci AS, Kasper DL, et al. Harrison\'s Principles of Internal Medicine. 21st ed. McGraw Hill; 2022.';
const SRC_T = 'Rifai N, et al. Tietz Textbook of Laboratory Medicine. 7th ed. Elsevier; 2022.';
SCH.push(
  // ================================================================ ELEKTROLITI
  { id: 'hiperk', name: 'Hiperkalijemija – pristup', area: 'Elektroliti', icon: '🍌',
    rel: ['k', 'krea', 'egfr', 'renin', 'aldo', 'kort', 'ck', 'hco3', 'glu'], pat: ['hyperk', 'aki', 'addison', 'rhabdo', 'macid'],
    blocks: [
      { type: 'tree', root: { t: 'Hiperkalijemija (K > 5,0 mmol/L)', d: 'Prvo isključiti lažnu (pseudo) hiperkalijemiju, zatim EKG – K > 6,0 ili promene na EKG-u su hitno stanje.', c: 'h', labs: ['k', 'krea', 'egfr'], k: [
        { e: 'hemoliza uzorka, Le/Tr ↑↑, stezanje pesnice, kasno centrifugiranje', t: 'Pseudohiperkalijemija', d: 'Ponoviti vađenje bez dugog poveza, iz plazme (heparin) – K u plazmi normalan.', c: 'w', labs: ['le', 'tr', 'ldh'] },
        { e: 'izlazak K iz ćelija', t: 'Preraspodela', d: 'Acidoza, nedostatak insulina/hiperglikemija, β-blokatori, digoksin, rabdomioliza, sindrom lize tumora, hemoliza in vivo.', c: 'h', labs: ['hco3', 'glu', 'ck', 'uric', 'p', 'dig'] },
        { e: 'smanjeno izlučivanje, eGFR ↓', t: 'Bubrežna insuficijencija', d: 'Akutna ili hronična (obično eGFR < 30) – često uz lekove koji zadržavaju K.', c: 'h', labs: ['krea', 'egfr', 'urea'] },
        { e: 'smanjeno izlučivanje, eGFR očuvan', t: 'Lekovi ili hipoaldosteronizam', d: 'ACE-inhibitori, ARB, spironolakton, NSAIL, trimetoprim, heparin, takrolimus.', c: 'w', labs: ['renin', 'aldo', 'kort', 'na'], k: [
          { e: 'renin ↓, aldosteron ↓', t: 'Hiporeninemijski hipoaldosteronizam (RTA tip 4)', d: 'Dijabetička nefropatija, NSAIL, kalcineurinski inhibitori.', c: 'i' },
          { e: 'renin ↑, aldosteron ↓, kortizol ↓', t: 'Primarna adrenalna insuficijencija', d: 'Na ↓, hipotenzija, hiperpigmentacija; ACTH ↑.', c: 'l', labs: ['acth'] },
          { e: 'renin ↑, aldosteron ↑', t: 'Rezistencija na aldosteron', d: 'Spironolakton, amilorid, trimetoprim; pseudohipoaldosteronizam.', c: 'i' },
        ] },
      ] } },
      { type: 'note', t: 'EKG redosled: šiljat T → produžen PR, nestanak P → širok QRS → sinusni talas / VF. Visina K ne korelira pouzdano sa EKG-om – i „blaga“ hiperkalijemija uz promene na EKG-u je hitna.' },
    ],
    src: ['Palmer BF, Clegg DJ. Diagnosis and treatment of hyperkalemia. Cleve Clin J Med. 2017;84:934–42.', 'Rose BD, Post TW. Clinical Physiology of Acid-Base and Electrolyte Disorders. 5th ed. McGraw-Hill; 2001.'] },
  { id: 'hipok', name: 'Hipokalijemija – pristup', area: 'Elektroliti', icon: '🔋',
    rel: ['k', 'mg', 'uk', 'hco3', 'renin', 'aldo', 'ucl'], pat: ['hypok', 'pa', 'malk', 'macid', 'cushing'],
    blocks: [
      { type: 'tree', root: { t: 'Hipokalijemija (K < 3,5 mmol/L)', d: 'Uvek proveriti i Mg (hipomagnezijemija održava gubitak K). K u urinu razdvaja bubrežni od vanbubrežnog gubitka.', c: 'l', labs: ['k', 'mg', 'uk'], k: [
        { e: 'ulazak K u ćelije', t: 'Preraspodela', d: 'Insulin, β2-agonisti (salbutamol), alkaloza, tireotoksična periodična paraliza, refeeding sindrom.', c: 'i' },
        { e: 'K u urinu nizak (< 20 mmol/dan)', t: 'Vanbubrežni gubitak ili slab unos', c: 'l', labs: ['uk', 'hco3'], k: [
          { e: 'HCO₃⁻ ↓', t: 'Proliv, laksativi, fistula', d: 'Gubitak bikarbonata stolicom → metabolička acidoza sa normalnim anjonskim zjapom.', c: 'l' },
          { e: 'HCO₃⁻ N/↑', t: 'Slab unos, ranije povraćanje ili diuretik', d: 'Kada gubitak prestane, bubreg štedi K.', c: 'i' },
        ] },
        { e: 'K u urinu visok (> 20 mmol/dan)', t: 'Bubrežni gubitak → krvni pritisak i acido-bazni status', c: 'h', labs: ['renin', 'aldo', 'hco3'], k: [
          { e: 'hipertenzija, renin ↓, aldosteron ↑', t: 'Primarni aldosteronizam', d: 'Odnos aldosteron/renin ↑ → potvrdni test.', c: 'h', labs: ['aldo', 'renin'] },
          { e: 'hipertenzija, renin ↑, aldosteron ↑', t: 'Renovaskularna hipertenzija, reninom, diuretik', c: 'w' },
          { e: 'hipertenzija, renin ↓, aldosteron ↓', t: 'Kušing, sladić, Liddle, kongenitalna hiperplazija nadbubrega', d: 'Mineralokortikoidni efekat mimo aldosterona.', c: 'w', labs: ['kort'] },
          { e: 'normalan pritisak + alkaloza, Cl u urinu < 20', t: 'Povraćanje / nazogastrična sonda', c: 'i', labs: ['ucl'] },
          { e: 'normalan pritisak + alkaloza, Cl u urinu > 20', t: 'Diuretici, Barter / Gitelman', d: 'Gitelman: hipomagnezijemija i hipokalciurija.', c: 'i', labs: ['mg', 'uca'] },
          { e: 'normalan pritisak + acidoza', t: 'Renalna tubulska acidoza (tip 1, 2), DKA', c: 'i', labs: ['uph', 'glu'] },
        ] },
      ] } },
    ],
    src: ['Rose BD, Post TW. Clinical Physiology of Acid-Base and Electrolyte Disorders. 5th ed. McGraw-Hill; 2001.', SRC_H] },
  { id: 'kalcij', name: 'Kalcijum, fosfat, PTH i vitamin D – obrasci', area: 'Elektroliti', icon: '🧱',
    rel: ['ca', 'caion', 'p', 'pth', 'vitd', 'alp', 'alb', 'mg', 'uca'], pat: ['hpt', 'hcamal', 'hypopth', 'shpt', 'osteom'],
    blocks: [
      { type: 'table', cols: ['Stanje', 'Ca', 'P', 'PTH', '25-OH D', 'ALP'], rows: [
        ['Primarni hiperparatireoidizam', '↑', '↓/N', '↑/N', 'N/↓', 'N/↑'],
        ['Hiperkalcemija maligniteta (PTHrP)', '↑', '↓/N', '↓', 'N', 'N/↑'],
        ['Intoksikacija vitaminom D', '↑', '↑', '↓', '↑', 'N'],
        ['Familijarna hipokalciurijska hiperkalcemija', '↑', 'N', 'N/↑', 'N', 'N'],
        ['Hipoparatireoidizam', '↓', '↑', '↓', 'N', 'N'],
        ['Pseudohipoparatireoidizam', '↓', '↑', '↑', 'N', 'N'],
        ['Deficit vitamina D / osteomalacija', '↓/N', '↓', '↑', '↓', '↑'],
        ['Sekundarni HPT kod hronične bolesti bubrega', '↓/N', '↑', '↑', '↓/N', '↑'],
      ] },
      { type: 'note', t: 'Ca korigovati na albumin (korig. Ca = Ca + 0,02 × (40 − albumin g/L)) ili meriti jonizovani Ca. „Normalan“ PTH uz visok Ca je neprimeren – to je hiperparatireoidizam. FHH razlikuje nizak odnos klirensa Ca/kreatinin u urinu (< 0,01). Teška hipomagnezijemija koči lučenje PTH.' },
    ],
    src: ['Bilezikian JP, et al. Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. J Bone Miner Res. 2022;37:2293–314.', SRC_T] },
  // ================================================================ METABOLIZAM
  { id: 'dmdg', name: 'Šećerna bolest – kriterijumi i tip', area: 'Metabolizam', icon: '🍬',
    rel: ['glu', 'hba1c', 'ogtt', 'cpep', 'gad', 'ia2', 'znt8', 'fruk', 'ins', 'homa'], pat: ['dm', 'predm'],
    blocks: [
      { type: 'table', cols: ['Test', 'Normalno', 'Predijabetes', 'Dijabetes'], rows: [
        ['Glukoza našte (mmol/L)', '< 5,6', '5,6–6,9 (ADA) · 6,1–6,9 (SZO)', '≥ 7,0'],
        ['OGTT posle 2 h (mmol/L)', '< 7,8', '7,8–11,0', '≥ 11,1'],
        ['HbA1c (%)', '< 5,7', '5,7–6,4', '≥ 6,5'],
        ['HbA1c (mmol/mol)', '< 39', '39–47', '≥ 48'],
        ['Slučajna glukoza (mmol/L)', '–', '–', '≥ 11,1 + simptomi'],
      ] },
      { type: 'tree', root: { t: 'Dijabetes potvrđen → koji tip?', c: 'i', labs: ['cpep', 'gad'], k: [
        { e: 'mlađi, mršav, ketoza, brz početak', t: 'Tip 1 / LADA', d: 'Antitela GAD, IA-2, ZnT8 pozitivna; C-peptid nizak.', c: 'h', labs: ['gad', 'ia2', 'znt8', 'cpep'] },
        { e: 'gojaznost, metabolički sindrom', t: 'Tip 2', d: 'C-peptid N/↑, insulinska rezistencija (HOMA-IR ↑), TG ↑, HDL ↓.', c: 'w', labs: ['cpep', 'homa', 'tg', 'hdl'] },
        { e: 'porodično (3 generacije), mlad, bez antitela', t: 'MODY', d: 'Genetsko testiranje (GCK, HNF1A, HNF4A).', c: 'i' },
        { e: 'bolest pankreasa, lekovi, endokrinopatije', t: 'Sekundarni dijabetes', d: 'Pankreatitis, hemohromatoza, kortikosteroidi, Kušing, akromegalija.', c: 'i', labs: ['elast', 'ferit'] },
      ] } },
      { type: 'note', t: 'Bez jasne hiperglikemije dijagnozu potvrditi ponovljenim testom. HbA1c je nepouzdan kod anemije, hemoglobinopatija, HBB, trudnoće i posle transfuzije – tada glukoza ili fruktozamin.' },
    ],
    src: ['American Diabetes Association Professional Practice Committee. 2. Diagnosis and classification of diabetes: Standards of Care in Diabetes—2025. Diabetes Care. 2025;48(Suppl 1):S27–49.'] },
  { id: 'lipidi', name: 'Lipidi – obrasci i ciljni LDL', area: 'Metabolizam', icon: '🫒',
    rel: ['chol', 'ldl', 'hdl', 'tg', 'lpa', 'apob', 'tsh'], pat: ['dislip', 'nefrot', 'hypot'],
    blocks: [
      { type: 'table', cols: ['Kardiovaskularni rizik', 'Primer', 'Cilj LDL (mmol/L)'], rows: [
        ['Vrlo visok', 'aterosklerotska bolest, DM sa oštećenjem organa, teška HBB', '< 1,4 i pad ≥ 50 %'],
        ['Visok', 'familijarna hiperholesterolemija, DM > 10 god bez oštećenja organa, umerena HBB', '< 1,8 i pad ≥ 50 %'],
        ['Umeren', 'mlađi dijabetičari kratkog trajanja bolesti', '< 2,6'],
        ['Nizak', 'bez faktora rizika', '< 3,0'],
      ] },
      { type: 'table', cols: ['Obrazac', 'Hol', 'LDL', 'TG', 'HDL', 'Misliti na'], rows: [
        ['Izolovana hiperholesterolemija', '↑', '↑', 'N', 'N', 'FH (LDL > 4,9), hipotireoza, nefrotski sindrom, holestaza'],
        ['Hipertrigliceridemija', 'N/↑', 'N', '↑', '↓', 'gojaznost, DM, alkohol, lekovi; TG > 10 → rizik pankreatitisa'],
        ['Mešovita dislipidemija', '↑', '↑', '↑', '↓', 'metabolički sindrom, familijarna kombinovana'],
        ['Visok Lp(a)', 'N', 'N/↑', 'N', 'N', 'nasledni rizik – izmeriti jednom u životu'],
      ] },
      { type: 'note', t: 'Friedewaldov LDL nije pouzdan kada je TG > 4,5 mmol/L – tada direktni LDL ili non-HDL holesterol (cilj = cilj LDL + 0,8). Apo B je bolji pokazatelj kod gojaznih i dijabetičara.' },
    ],
    src: ['Mach F, et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J. 2020;41:111–88.'] },
  // ================================================================ HEMATOLOGIJA
  { id: 'trombo', name: 'Trombocitopenija – pristup', area: 'Hematologija', icon: '🩹',
    rel: ['tr', 'ddim', 'fib', 'inr', 'aptt', 'ldh', 'hapt'], pat: ['itp', 'dic', 'aplast', 'hemol'],
    blocks: [
      { type: 'tree', root: { t: 'Trombociti < 150 ×10⁹/L', d: 'Prvo isključiti pseudotrombocitopeniju (agregati u EDTA) – ponoviti u citratu i pogledati razmaz.', c: 'l', labs: ['tr'], k: [
        { e: 'agregati u razmazu', t: 'Pseudotrombocitopenija (EDTA)', d: 'Laboratorijski artefakt – nema rizika krvarenja.', c: 'n' },
        { e: 'izolovana, inače zdrav', t: 'Imunska trombocitopenija (ITP)', d: 'Dijagnoza isključenja: HIV, HCV, H. pylori, lekovi, SLE.', c: 'l', labs: ['hiv', 'hcv', 'hpag', 'ana'] },
        { e: '+ PT/aPTT produženi, D-dimer ↑, fibrinogen ↓', t: 'DIK', d: 'Sepsa, trauma, akušerske komplikacije, malignitet.', c: 'h', labs: ['inr', 'aptt', 'ddim', 'fib'] },
        { e: '+ šistociti, LDH ↑, haptoglobin ↓, PT/aPTT N', t: 'Trombotska mikroangiopatija (TTP / HUS)', d: 'Hitno: aktivnost ADAMTS13 (< 10 % → TTP); kreatinin ↑ → HUS.', c: 'h', labs: ['ldh', 'hapt', 'krea', 'ret'] },
        { e: 'pad > 50 % 5–10 dana posle heparina', t: 'Heparinom indukovana trombocitopenija', d: '4T skor, antitela na PF4/heparin; obustaviti sav heparin – rizik TROMBOZE.', c: 'w' },
        { e: '+ splenomegalija, bolest jetre', t: 'Hipersplenizam / ciroza', d: 'Obično 50–100 ×10⁹/L, uz nizak trombopoetin.', c: 'w', labs: ['alb', 'inr', 'bil'] },
        { e: '+ anemija i/ili leukopenija', t: 'Bolest kostne srži', d: 'B12/folat, aplazija, leukemija, MDS, infiltracija → razmaz, punkcija srži.', c: 'l', labs: ['b12', 'fol', 'ret'] },
        { e: 'trudnoća', t: 'Gestacijska trombocitopenija, preeklampsija / HELLP', d: 'HELLP: hemoliza, ↑ jetrini enzimi, ↓ trombociti.', c: 'i', labs: ['ast', 'alt', 'ldh'] },
      ] } },
      { type: 'note', t: 'Rizik krvarenja: > 50 ×10⁹/L – većina zahvata bezbedna; 20–50 – krvarenje pri povredi; < 10–20 – moguća spontana krvarenja.' },
    ],
    src: ['Provan D, et al. Updated international consensus report on the investigation and management of primary immune thrombocytopenia. Blood Adv. 2019;3:3780–817.', SRC_H] },
  { id: 'poly', name: 'Eritrocitoza (visok hemoglobin) – pristup', area: 'Hematologija', icon: '🔴',
    rel: ['hb', 'hct', 'epo', 'le', 'tr', 'testo'], pat: ['poly'],
    blocks: [
      { type: 'tree', root: { t: 'Hb/Hct ↑ (M Hb > 165, Ž > 160 g/L)', d: 'Ponoviti i proceniti hidrataciju; pitati za pušenje, apneu u snu, testosteron.', c: 'h', labs: ['hb', 'hct'], k: [
        { e: 'dehidracija, diuretici', t: 'Relativna eritrocitoza (hemokoncentracija)', d: 'Masa eritrocita normalna – smanjena zapremina plazme.', c: 'n', labs: ['alb', 'urea'] },
        { e: 'EPO ↓, JAK2 mutacija +', t: 'Policitemija vera', d: 'Često i Le ↑, Tr ↑, splenomegalija, svrab posle kupanja, tromboze.', c: 'h', labs: ['epo', 'le', 'tr'] },
        { e: 'EPO N/↑', t: 'Sekundarna eritrocitoza', c: 'w', labs: ['epo'], k: [
          { e: 'hipoksija', t: 'HOBP, apnea u snu, visina, srčani šant, pušenje (CO)', c: 'i' },
          { e: 'bez hipoksije', t: 'Tumori koji luče EPO, testosteron / anabolici, transplantacija bubrega', d: 'Bubreg, jetra, hemangioblastom, miom materice.', c: 'i', labs: ['testo'] },
        ] },
      ] } },
    ],
    src: ['Khoury JD, et al. The 5th edition of the World Health Organization Classification of Haematolymphoid Tumours: Myeloid and Histiocytic/Dendritic Neoplasms. Leukemia. 2022;36:1703–19.', SRC_H] },
  { id: 'b12', name: 'Deficit vitamina B12 i folata', area: 'Hematologija', icon: '💊',
    rel: ['b12', 'fol', 'mma', 'hcy', 'mcv', 'ifat', 'apca', 'gastrin', 'ldh'], pat: ['mega', 'malnut', 'cel'],
    blocks: [
      { type: 'tree', root: { t: 'Sumnja na deficit B12 (makrocitoza, neuropatija, glositis)', c: 'i', labs: ['b12', 'mcv'], k: [
        { e: 'B12 < 150 pmol/L', t: 'Deficit potvrđen', c: 'l' },
        { e: 'B12 150–300 pmol/L (granično)', t: 'Metilmalonska kiselina i homocistein', c: 'w', labs: ['mma', 'hcy'], k: [
          { e: 'MMA ↑, Hcy ↑', t: 'Deficit B12', c: 'l' },
          { e: 'MMA N, Hcy ↑', t: 'Deficit folata (ili B6, HBB, hipotireoza)', c: 'w', labs: ['fol'] },
          { e: 'oba N', t: 'Deficit malo verovatan', c: 'n' },
        ] },
        { e: 'traženje uzroka', t: 'Pernicijozna anemija ili malapsorpcija', d: 'Antitela na intrinzik faktor (specifična) i parijetalne ćelije (osetljiva). Metformin, IPP, veganska ishrana, resekcija ileuma, celijakija.', c: 'i', labs: ['ifat', 'apca', 'gastrin', 'ttg'] },
      ] } },
      { type: 'note', t: 'Kod megaloblastne anemije LDH i indirektni bilirubin mogu biti jako ↑ (neefikasna eritropoeza), a retikulociti ↓. Ne davati folnu kiselinu pre B12 – može pogoršati neurološko oštećenje.' },
    ],
    src: ['Devalia V, et al. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol. 2014;166:496–513.', 'Green R, et al. Vitamin B12 deficiency. Nat Rev Dis Primers. 2017;3:17040.'] },
  { id: 'hemoliza', name: 'Hemolitička anemija – pristup', area: 'Hematologija', icon: '💥',
    rel: ['ldh', 'ibil', 'hapt', 'ret', 'g6pd', 'hbelfo', 'eflt', 'hemos'], pat: ['hemol', 'dic'],
    blocks: [
      { type: 'tree', root: { t: 'Hemoliza: LDH ↑, indirektni bilirubin ↑, haptoglobin ↓, retikulociti ↑', d: 'Ključni naredni korak: direktni Kumbsov test (DAT) i razmaz periferne krvi.', c: 'h', labs: ['ldh', 'ibil', 'hapt', 'ret'], k: [
        { e: 'DAT pozitivan', t: 'Imunska hemoliza', c: 'h', k: [
          { e: 'IgG, toplotna', t: 'Topla autoimunska hemolitička anemija', d: 'Idiopatska, HLL, limfomi, SLE, lekovi.', c: 'i' },
          { e: 'C3, hladna', t: 'Bolest hladnih aglutinina', d: 'Mikoplazma, EBV, limfoproliferativne bolesti.', c: 'i', labs: ['mpnm', 'ebvm'] },
          { e: 'posle transfuzije', t: 'Hemolitička transfuzijska reakcija', c: 'w' },
        ] },
        { e: 'DAT −, šistociti', t: 'Mikroangiopatska hemoliza', d: 'TTP, HUS, DIK, maligna hipertenzija, veštački zalistak.', c: 'h', labs: ['tr', 'krea', 'ddim'] },
        { e: 'DAT −, sferociti', t: 'Nasledna sferocitoza', d: 'MCHC ↑, porodična anamneza, osmotska rezistencija / EMA test.', c: 'w', labs: ['eflt'] },
        { e: 'DAT −, „ugrizene“ ćelije, posle leka ili boba', t: 'Deficit G6PD', d: 'Meriti G6PD van akutne epizode (mladi eritrociti imaju više enzima → lažno N).', c: 'w', labs: ['g6pd'] },
        { e: 'DAT −, srpaste ćelije / mikrocitoza', t: 'Hemoglobinopatije', c: 'i', labs: ['hbelfo', 'sickle'] },
        { e: 'hemoglobinurija (intravaskularna)', t: 'PNH, malarija, mehanička hemoliza, toksini', d: 'PNH: protočna citometrija (CD55/CD59), tromboze, pancitopenija.', c: 'i', labs: ['hemos', 'hemu'] },
      ] } },
    ],
    src: ['Barcellini W, Fattizzo B. Clinical applications of hemolytic markers in the differential diagnosis and management of hemolytic anemia. Dis Markers. 2015;2015:635670.', SRC_H] },
  { id: 'feritin', name: 'Visok feritin – preopterećenje gvožđem?', area: 'Hematologija', icon: '⚙️',
    rel: ['ferit', 'tsat', 'fe', 'crp', 'alt', 'ggt'], pat: ['hemohr', 'nafld', 'alko', 'acd'],
    blocks: [
      { type: 'tree', root: { t: 'Feritin ↑', d: 'Feritin je i reaktant akutne faze – prvi korak je saturacija transferina (TSAT).', c: 'h', labs: ['ferit', 'tsat'], k: [
        { e: 'TSAT < 45 %', t: 'Feritin ↑ bez preopterećenja gvožđem', d: 'Zapaljenje, infekcija, masna jetra / metabolički sindrom, alkohol, oštećenje jetre, malignitet. Feritin > 10 000 → Stilova bolest, HLH.', c: 'w', labs: ['crp', 'alt', 'ggt'] },
        { e: 'TSAT ≥ 45 %', t: 'Moguće preopterećenje → HFE genotip', c: 'h', k: [
          { e: 'C282Y homozigot', t: 'Hereditarna hemohromatoza', d: 'Feritin > 1000 µg/L ili ↑ enzimi → procena fibroze; flebotomije do feritina 50–100 µg/L.', c: 'h' },
          { e: 'HFE negativan', t: 'Sekundarno ili retki geni', d: 'Transfuzije, neefikasna eritropoeza (talasemija), bolest jetre → MR jetre (kvantifikacija gvožđa).', c: 'i' },
        ] },
      ] } },
    ],
    src: ['European Association for the Study of the Liver. EASL Clinical Practice Guidelines on haemochromatosis. J Hepatol. 2022;77:479–502.'] },
  // ================================================================ HEMOSTAZA
  { id: 'ddimer', name: 'Sumnja na trombozu / plućnu emboliju – D-dimer', area: 'Hemostaza', icon: '🫁',
    rel: ['ddim'], pat: ['vte', 'dic'],
    blocks: [
      { type: 'tree', root: { t: 'Klinička verovatnoća (Wells ili Ženevski skor)', c: 'i', k: [
        { e: 'niska ili srednja', t: 'D-dimer', c: 'i', labs: ['ddim'], k: [
          { e: 'negativan (< 500 µg/L FEU; posle 50 god: godine × 10)', t: 'Tromboza isključena', d: 'Bez snimanja i bez antikoagulacije.', c: 'n' },
          { e: 'pozitivan', t: 'Snimanje', d: 'CT angiografija pluća ili kompresivni ultrazvuk vena nogu.', c: 'w' },
        ] },
        { e: 'visoka', t: 'Odmah snimanje – bez D-dimera', d: 'Negativan D-dimer ne može da isključi trombozu kod visoke verovatnoće; antikoagulaciju započeti dok se čeka snimak (ako nema kontraindikacija).', c: 'h' },
      ] } },
      { type: 'note', t: 'D-dimer je osetljiv, ali nespecifičan: povišen u trudnoći, posle operacije i traume, kod infekcije, maligniteta, DIK-a i kod starijih. Kod vrlo niske verovatnoće PE prvo PERC pravila.' },
    ],
    src: ['Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J. 2020;41:543–603.', 'Righini M, et al. Age-adjusted D-dimer cutoff levels to rule out pulmonary embolism: the ADJUST-PE study. JAMA. 2014;311:1117–24.'] },
  { id: 'trombof', name: 'Trombofilija – kada i šta testirati', area: 'Hemostaza', icon: '🧷',
    rel: ['apcr', 'f5', 'protc', 'prots', 'at3', 'la', 'acl', 'b2gp'], pat: ['vte', 'aps'],
    blocks: [
      { type: 'table', cols: ['Test', 'Kada je pouzdan', 'Ometa'], rows: [
        ['F V Leiden / APC rezistencija', 'uvek (genetski test)', '–'],
        ['Protrombin G20210A', 'uvek (genetski test)', '–'],
        ['Antitrombin', 'van akutne tromboze', 'heparin ↓, akutna tromboza ↓'],
        ['Protein C, protein S', '≥ 6 nedelja posle tromboze, bez varfarina', 'varfarin ↓↓; trudnoća i estrogeni ↓ PS; bolest jetre'],
        ['Lupus antikoagulans', 'bez antikoagulansa', 'heparin, DOAK, varfarin → lažno +'],
        ['aCL, anti-β2GP I', 'bilo kada', 'potvrda posle ≥ 12 nedelja'],
      ] },
      { type: 'note', t: 'Testiranje retko menja lečenje – ima smisla kod mlađih sa neprovociranom trombozom, tromboze na neobičnim mestima (splanhnične, cerebralne) i jake porodične anamneze. APS = klinički kriterijum + antitela pozitivna 2× u razmaku ≥ 12 nedelja.' },
    ],
    src: ['Middeldorp S, et al. American Society of Hematology 2023 guidelines for management of venous thromboembolism: thrombophilia testing. Blood Adv. 2023;7:7101–38.', 'Pengo V, et al. Update of the guidelines for lupus anticoagulant detection. J Thromb Haemost. 2009;7:1737–40.'] },
  // ================================================================ SRCE / MIŠIĆI
  { id: 'bnp', name: 'NT-proBNP / BNP – srčana insuficijencija', area: 'Srce', icon: '💓',
    rel: ['bnp', 'bnp2', 'krea', 'egfr', 'trop'], pat: ['hf'],
    blocks: [
      { type: 'table', cols: ['Situacija', 'Isključuje SI', 'SI verovatna'], rows: [
        ['Akutna dispneja, < 50 god (NT-proBNP)', '< 300 pg/mL', '> 450'],
        ['Akutna dispneja, 50–75 god (NT-proBNP)', '< 300', '> 900'],
        ['Akutna dispneja, > 75 god (NT-proBNP)', '< 300', '> 1800'],
        ['Hronični simptomi (NT-proBNP)', '< 125', '≥ 125 → ehokardiografija'],
        ['BNP – akutno', '< 100 pg/mL', '> 400'],
        ['BNP – hronično', '< 35', '≥ 35 → ehokardiografija'],
      ] },
      { type: 'note', t: 'Viši bez srčane insuficijencije: starost, bubrežna insuficijencija, atrijalna fibrilacija, plućna embolija, sepsa, plućna hipertenzija. Niži: gojaznost (prag sniziti ~50 %), „flash“ plućni edem. Sakubitril povećava BNP, ali ne NT-proBNP.' },
    ],
    src: ['McDonagh TA, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2021;42:3599–726.', 'Januzzi JL, et al. NT-proBNP testing for diagnosis and short-term prognosis in acute destabilized heart failure: an international pooled analysis of 1256 patients. Eur Heart J. 2006;27:330–7.'] },
  { id: 'rabdo', name: 'Rabdomioliza – markeri u vremenu', area: 'Srce', icon: '💪',
    rel: ['ck', 'myo', 'krea', 'k', 'ca', 'p', 'uric'], pat: ['rhabdo', 'aki', 'hyperk'],
    blocks: [
      { type: 'chart', title: 'Posle akutnog oštećenja mišića (šematski, nelinearna osa)', x: 'dani od povrede', xmax: 10, xs: 'sqrt', ticks: [0, 1, 2, 3, 5, 7, 10],
        series: [
          { n: 'Mioglobin', p: [[0, 0.04], [0.1, 0.6], [0.3, 1], [0.7, 0.6], [1.2, 0.2], [2, 0.05], [10, 0.03]] },
          { n: 'CK', p: [[0, 0.04], [0.2, 0.3], [0.6, 0.7], [1.5, 1], [2.5, 0.95], [4, 0.5], [6, 0.2], [8, 0.08], [10, 0.05]] },
          { n: 'Kreatinin (ako nastane AKI)', p: [[0, 0.15], [1, 0.2], [2, 0.4], [3.5, 0.7], [5, 0.75], [7, 0.6], [10, 0.4]] },
        ] },
      { type: 'note', t: 'CK > 5× gornje granice (obično > 5000 U/L) uz tamnu mokraću. Rizik akutnog oštećenja bubrega raste sa CK > 15 000–20 000 U/L. Traka urina + na krv bez eritrocita u sedimentu = mioglobin. Pratiti K, Ca (rano ↓, u oporavku ↑), fosfat i mokraćnu kiselinu.' },
    ],
    src: ['Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361:62–72.'] },
  // ================================================================ GASTROENTEROLOGIJA
  { id: 'pankreas', name: 'Akutni pankreatitis – enzimi i uzrok', area: 'Gastroenterologija', icon: '🫄',
    rel: ['amil', 'lip', 'crp', 'alt', 'tg', 'ca', 'urea', 'hct'], pat: ['pankr', 'alko', 'holest'],
    blocks: [
      { type: 'chart', title: 'Enzimi i CRP posle početka bola (šematski, nelinearna osa)', x: 'dani od početka bola', xmax: 14, xs: 'sqrt', ticks: [0, 1, 2, 4, 7, 10, 14],
        series: [
          { n: 'Amilaza', p: [[0, 0.06], [0.25, 0.5], [1, 1], [2, 0.6], [3, 0.25], [4, 0.08], [6, 0.06], [14, 0.06]] },
          { n: 'Lipaza', p: [[0, 0.06], [0.2, 0.45], [1, 0.95], [2, 0.85], [4, 0.55], [7, 0.3], [10, 0.12], [14, 0.06]] },
          { n: 'CRP', p: [[0, 0.05], [0.5, 0.1], [1, 0.4], [2.5, 0.9], [4, 0.7], [7, 0.35], [14, 0.08]] },
        ] },
      { type: 'tree', root: { t: 'Pankreatitis potvrđen → uzrok', c: 'i', k: [
        { e: 'ALT > 150 U/L u prvih 48 h, holestaza', t: 'Žučni kamen (najčešće)', d: 'Ultrazvuk abdomena; kod holangitisa ERCP.', c: 'h', labs: ['alt', 'bil', 'alp', 'ggt'] },
        { e: 'anamneza, MCV ↑, GGT ↑', t: 'Alkohol', c: 'w', labs: ['ggt', 'mcv'] },
        { e: 'TG > 11,3 mmol/L', t: 'Hipertrigliceridemija', d: 'Serum mlečan; amilaza može biti lažno normalna.', c: 'w', labs: ['tg'] },
        { e: 'Ca ↑', t: 'Hiperkalcemija', c: 'i', labs: ['ca', 'pth'] },
        { e: 'ostalo', t: 'Lekovi, posle ERCP, tumor, autoimunski (IgG4), genetski', c: 'i', labs: ['iggsub'] },
      ] } },
      { type: 'note', t: 'Dijagnoza = 2 od 3: tipičan bol, lipaza/amilaza > 3× gornje granice, nalaz na snimku (Atlanta 2012). Lipaza je specifičnija i duže povišena (kasno javljanje). Visina enzima NE govori o težini – za težinu: CRP > 150 mg/L posle 48 h, urea ↑, hematokrit ↑, SIRS.' },
    ],
    src: ['Banks PA, et al. Classification of acute pancreatitis—2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62:102–11.', 'Tenner S, et al. American College of Gastroenterology guidelines: management of acute pancreatitis. Am J Gastroenterol. 2024;119:419–37.'] },
  { id: 'celijak', name: 'Celijakija – serološki algoritam', area: 'Gastroenterologija', icon: '🌾',
    rel: ['ttg', 'iga', 'ema', 'dgp'], pat: ['cel', 'igad', 'malnut'],
    blocks: [
      { type: 'tree', root: { t: 'Sumnja na celijakiju (na ishrani SA glutenom!)', d: 'Prvi korak: tTG-IgA + ukupni IgA.', c: 'i', labs: ['ttg', 'iga'], k: [
        { e: 'ukupni IgA N, tTG-IgA negativan', t: 'Celijakija malo verovatna', d: 'Kod jake sumnje ili rizičnih grupa: HLA-DQ2/DQ8 (negativan praktično isključuje).', c: 'n' },
        { e: 'tTG-IgA pozitivan', t: 'Potvrda', c: 'h', k: [
          { e: 'tTG-IgA ≥ 10× gornje granice + EMA +', t: 'Dijagnoza moguća bez biopsije (deca, ESPGHAN; odrasli po proceni)', c: 'h', labs: ['ema'] },
          { e: 'tTG-IgA < 10×', t: 'Gastroskopija sa 4–6 biopsija duodenuma', d: 'Marsh: intraepitelni limfociti → hiperplazija kripti → atrofija resica.', c: 'w' },
        ] },
        { e: 'ukupni IgA nizak (deficit IgA)', t: 'Testovi u klasi IgG', d: 'DGP-IgG ili tTG-IgG.', c: 'w', labs: ['dgp', 'iga'] },
      ] } },
      { type: 'note', t: 'Ishrana bez glutena pre testiranja daje lažno negativne nalaze – potreban je gluten ≥ 6 nedelja. Selektivni deficit IgA je 10–15× češći kod celijakije.' },
    ],
    src: ['Husby S, et al. European Society Paediatric Gastroenterology, Hepatology and Nutrition guidelines for diagnosing coeliac disease 2020. J Pediatr Gastroenterol Nutr. 2020;70:141–56.', 'Al-Toma A, et al. European Society for the Study of Coeliac Disease (ESsCD) guideline for coeliac disease and other gluten-related disorders. United European Gastroenterol J. 2019;7:583–613.'] },
  { id: 'hpylori', name: 'Helicobacter pylori – izbor testa', area: 'Gastroenterologija', icon: '🦠',
    rel: ['hpag', 'hpg', 'hpa'], pat: ['hpyl'],
    blocks: [
      { type: 'table', cols: ['Test', 'Pogodan za', 'Ometa / pažnja'], rows: [
        ['Izdisajni test (¹³C-urea)', 'dijagnoza i kontrola eradikacije', 'IPP 2 nedelje, antibiotici i bizmut 4 nedelje pre testa'],
        ['Antigen u stolici', 'dijagnoza i kontrola eradikacije', 'isto kao izdisajni test'],
        ['Serologija (IgG)', 'prvi test kod onih koji ne mogu da prekinu IPP', 'ostaje + mesecima posle izlečenja – NE za kontrolu'],
        ['Biopsija (ureaza test, histologija, kultura)', 'pri gastroskopiji; kultura → osetljivost na antibiotike', 'IPP, krvarenje'],
      ] },
      { type: 'note', t: 'Kontrola eradikacije ≥ 4 nedelje posle završene terapije – izdisajnim testom ili antigenom u stolici.' },
    ],
    src: ['Malfertheiner P, et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut. 2022;71:1724–62.'] },
  // ================================================================ BUBREZI
  { id: 'urin', name: 'Pregled urina – obrasci', area: 'Bubrezi', icon: '🧪',
    rel: ['uph', 'usg', 'uglu', 'uket', 'ubil', 'unit', 'leuu', 'hemu', 'prtu'], pat: ['uti', 'nefrot', 'rhabdo', 'aki', 'dm'],
    blocks: [
      { type: 'table', cols: ['Nalaz', 'Misliti na'], rows: [
        ['Nitriti + leukociti + bakterije', 'infekcija mokraćnih puteva (gram-negativne) → urinokultura'],
        ['Leukociti bez nitrita', 'IMP (enterokok, stafilokok); sterilna piurija: TBC, hlamidija, intersticijski nefritis'],
        ['Dismorfni eritrociti + eritrocitni cilindri + proteinurija', 'glomerulonefritis (nefritički sindrom)'],
        ['Eumorfni eritrociti, bez proteina', 'kamen, tumor urotela, infekcija, trauma – posle 40 god urološka obrada'],
        ['Traka + na krv, u sedimentu nema eritrocita', 'mioglobinurija (rabdomioliza) ili hemoglobinurija'],
        ['Proteini +++, masni cilindri', 'nefrotski sindrom'],
        ['Glukoza + uz normalnu glikemiju', 'SGLT2 inhibitori, bubrežna glikozurija, Fankoni'],
        ['Ketoni +', 'gladovanje, dijabetesna ili alkoholna ketoacidoza'],
        ['Bilirubin +', 'holestaza / hepatocelularna žutica (direktni bilirubin)'],
        ['Urobilinogen ↑, bilirubin −', 'hemoliza'],
        ['Zrnasti „prljavo-smeđi“ cilindri', 'akutna tubulska nekroza'],
        ['Leukocitni cilindri', 'pijelonefritis, intersticijski nefritis'],
      ] },
      { type: 'note', t: 'Prvi jutarnji urin, srednji mlaz, pregled u roku od 2 h. Specifična težina < 1,005 – razblažen (diabetes insipidus, polidipsija); > 1,030 – dehidracija, kontrast, glukoza.' },
    ],
    src: ['European Confederation of Laboratory Medicine. European urinalysis guidelines. Scand J Clin Lab Invest Suppl. 2000;231:1–86.'] },
  { id: 'proteinur', name: 'Proteinurija – pristup', area: 'Bubrezi', icon: '🫧',
    rel: ['ualb', 'prtu', 'uprot24', 'alb', 'chol', 'c3', 'c4'], pat: ['nefrot', 'aki', 'myelo', 'sle', 'dm'],
    blocks: [
      { type: 'tree', root: { t: 'Proteinurija (traka +)', d: 'Kvantifikovati: odnos albumin/kreatinin (ACR) ili protein/kreatinin u jutarnjem urinu.', c: 'i', labs: ['ualb', 'prtu'], k: [
        { e: 'prolazna', t: 'Funkcionalna', d: 'Groznica, napor; ortostatska kod mladih – nema je u prvom jutarnjem urinu.', c: 'n' },
        { e: 'ACR 3–30 mg/mmol', t: 'Umereno povećana albuminurija (A2)', d: 'Rani znak dijabetičke i hipertenzivne bolesti bubrega; kardiovaskularni rizik.', c: 'w', labs: ['ualb', 'hba1c'] },
        { e: '> 3,5 g/dan + albumin < 30 g/L + edemi', t: 'Nefrotski sindrom', d: 'Odrasli: membranska nefropatija (anti-PLA2R), FSGS, dijabetes, amiloidoza; deca: bolest minimalnih promena.', c: 'h', labs: ['alb', 'chol', 'uprot24'] },
        { e: '+ hematurija, eritrocitni cilindri, HTA, kreatinin ↑', t: 'Nefritički sindrom', d: 'IgA nefropatija, postinfektivni GN, lupus, ANCA vaskulitis, anti-GBM.', c: 'h', labs: ['c3', 'c4', 'aso', 'ana', 'pr3', 'mpo', 'agbm'] },
        { e: 'traka −, a protein/kreatinin ↑', t: 'Laki lanci (Bens-Džons)', d: 'Traka otkriva samo albumin – kod sumnje na mijelom imunofiksacija urina.', c: 'w', labs: ['ubj', 'ifeu'] },
      ] } },
      { type: 'table', cols: ['Kategorija (KDIGO)', 'ACR mg/mmol', 'ACR mg/g'], rows: [
        ['A1 – normalno do blago povećano', '< 3', '< 30'],
        ['A2 – umereno povećano', '3–30', '30–300'],
        ['A3 – jako povećano', '> 30', '> 300'],
      ] },
    ],
    src: ['KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117–314.'] },
  // ================================================================ PROTEINI
  { id: 'mijelom', name: 'Monoklonska gamapatija – MGUS i mijelom', area: 'Proteini', icon: '🧬',
    rel: ['elfo', 'ife', 'ifeu', 'ubj', 'b2m', 'ca', 'krea', 'hb', 'igg', 'iga', 'igm'], pat: ['myelo'],
    blocks: [
      { type: 'tree', root: { t: 'Sumnja na mijelom', d: 'CRAB: hiperkalcemija, bubrežna insuficijencija, anemija, osteolize (bol u kostima). M-protein tražiti sa TRI testa.', c: 'w', labs: ['ca', 'krea', 'hb'], k: [
        { e: '1. elektroforeza proteina seruma', t: 'M-pik (obično γ, ponekad β zona)', c: 'i', labs: ['elfo'] },
        { e: '2. imunofiksacija seruma i urina', t: 'Tip: IgG, IgA, IgM (→ Valdenstrem), laki lanci κ ili λ', c: 'i', labs: ['ife', 'ifeu', 'ubj'] },
        { e: '3. slobodni laki lanci u serumu', t: 'Odnos κ/λ (N 0,26–1,65)', d: 'Otkriva mijelom lakih lanaca koji elektroforeza promaši.', c: 'i' },
      ] } },
      { type: 'table', cols: ['', 'MGUS', 'Tinjajući mijelom', 'Multipli mijelom'], rows: [
        ['M-protein u serumu', '< 30 g/L', '≥ 30 g/L', 'obično prisutan'],
        ['Klonske plazma ćelije u srži', '< 10 %', '10–59 %', '≥ 10 %'],
        ['Oštećenje organa (CRAB)', 'nema', 'nema', 'ima (ili ≥ 60 % plazma ćelija, κ/λ ≥ 100, > 1 lezija na MR)'],
        ['Postupak', 'kontrola 1× godišnje', 'kontrola na 3–6 meseci', 'lečenje'],
      ] },
    ],
    src: ['Rajkumar SV, et al. International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol. 2014;15:e538–48.'] },
  // ================================================================ IMUNOLOGIJA
  { id: 'anaena', name: 'ANA → specifična antitela', area: 'Imunologija', icon: '🛡️',
    rel: ['ana', 'ena', 'dsdna', 'sm', 'rnp', 'ssa', 'ssb', 'scl70', 'cenp', 'jo1', 'ama', 'c3', 'c4'], pat: ['sle', 'ssjo', 'dssc', 'lssc', 'antisyn', 'pbc'],
    blocks: [
      { type: 'tree', root: { t: 'ANA (IIF na HEp-2 ćelijama)', d: 'ANA nije dijagnoza: nizak titar (1:80) ima i do 15–20 % zdravih. Značajan je titar ≥ 1:160 uz kliničku sliku; obrazac fluorescencije usmerava dalje.', c: 'i', labs: ['ana'], k: [
        { e: 'homogeni obrazac', t: 'dsDNA, nukleozomi, histoni', d: 'SLE (dsDNA prati aktivnost i nefritis, uz C3/C4 ↓); histoni → lekovima indukovan lupus.', c: 'h', labs: ['dsdna', 'c3', 'c4'] },
        { e: 'zrnasti (speckled) obrazac', t: 'ENA panel', c: 'w', labs: ['ena'], k: [
          { e: 'Sm', t: 'SLE (visoko specifičan)', c: 'h', labs: ['sm'] },
          { e: 'U1-RNP', t: 'Mešovita bolest vezivnog tkiva', c: 'i', labs: ['rnp'] },
          { e: 'Ro/SSA, La/SSB', t: 'Šegrenov sindrom, SLE', d: 'U trudnoći rizik neonatalnog lupusa i kongenitalnog srčanog bloka.', c: 'w', labs: ['ssa', 'ssb'] },
          { e: 'Scl-70', t: 'Difuzna sistemska skleroza', d: 'Rizik intersticijske bolesti pluća.', c: 'w', labs: ['scl70'] },
          { e: 'Jo-1', t: 'Antisintetazni sindrom', d: 'Miozitis, intersticijska bolest pluća, „mehaničarske ruke“.', c: 'i', labs: ['jo1'] },
        ] },
        { e: 'centromerni obrazac', t: 'Ograničena kožna sistemska skleroza (CREST)', d: 'Rizik plućne arterijske hipertenzije.', c: 'i', labs: ['cenp'] },
        { e: 'nukleolarni obrazac', t: 'Sistemska skleroza (Th/To, PM-Scl, RNK polimeraza III)', c: 'i' },
        { e: 'citoplazmatski obrazac', t: 'AMA (PBC), Jo-1, ribozomalni P', c: 'i', labs: ['ama'] },
      ] } },
      { type: 'note', t: 'Negativan ANA praktično isključuje SLE (osetljivost > 95 %), ali NE i Šegrenov sindrom ili miozitis – kod jake sumnje tražiti Ro/SSA i panel za miozitis direktno.' },
    ],
    src: ['Aringer M, et al. 2019 European League Against Rheumatism/American College of Rheumatology classification criteria for systemic lupus erythematosus. Arthritis Rheumatol. 2019;71:1400–12.', 'Damoiseaux J, et al. Clinical relevance of HEp-2 indirect immunofluorescent patterns: the International Consensus on ANA patterns (ICAP) perspective. Ann Rheum Dis. 2019;78:879–89.'] },
  { id: 'anca', name: 'ANCA i anti-GBM – plućno-bubrežni sindrom', area: 'Imunologija', icon: '🩻',
    rel: ['pr3', 'mpo', 'agbm', 'krea', 'hemu', 'eo'], pat: ['gpa', 'mpa', 'gbm'],
    blocks: [
      { type: 'table', cols: ['Antitelo', 'Bolest', 'Tipično'], rows: [
        ['PR3-ANCA (c-ANCA)', 'granulomatoza sa poliangiitisom (GPA)', 'sinusi, nos, noduli u plućima, glomerulonefritis'],
        ['MPO-ANCA (p-ANCA)', 'mikroskopski poliangiitis (MPA)', 'brzoprogresivni GN, plućna hemoragija'],
        ['MPO-ANCA + eozinofilija', 'eozinofilna GPA (Čerg-Štraus)', 'astma, eozinofilija, neuropatija'],
        ['anti-GBM', 'anti-GBM bolest (Gudpasčer)', 'GN + plućna hemoragija – hitno (plazmafereza)'],
        ['ANCA + anti-GBM', 'dvostruko pozitivni (~5–10 %)', 'ponašaju se kao oba – agresivno lečenje'],
      ] },
      { type: 'note', t: 'Hitno: hematurija sa eritrocitnim cilindrima + kreatinin u porastu + iskašljavanje krvi. ANCA se traži imunoeseom (PR3, MPO), ne samo IIF. Lažno + p-ANCA: IBD, autoimunski hepatitis, lekovi (propiltiouracil, hidralazin), levamizol u kokainu.' },
    ],
    src: ['Bossuyt X, et al. Position paper: Revised 2017 international consensus on testing of ANCAs in granulomatosis with polyangiitis and microscopic polyangiitis. Nat Rev Rheumatol. 2017;13:683–92.'] },
  // ================================================================ SEROLOGIJA
  { id: 'imodg', name: 'IgM i IgG – primarni i sekundarni imunski odgovor', area: 'Serologija', icon: '🛡️',
    rel: ['avid', 'toxom', 'toxog', 'cmvm', 'cmvg', 'rubm', 'rubg'], pat: ['toxoak', 'cmvak', 'ebvak'],
    blocks: [
      { type: 'chart', title: 'Prvi kontakt (dan 0) i ponovni kontakt (dan 30) – šematski', x: 'dani', xmax: 60, ticks: [0, 10, 20, 30, 40, 50, 60],
        bands: [{ from: 28.5, to: 31.5, label: '2. kontakt' }],
        series: [
          { n: 'IgM', p: [[0, 0], [4, 0], [8, 0.4], [11, 0.5], [16, 0.3], [24, 0.05], [30, 0.02], [33, 0.15], [36, 0.2], [42, 0.05], [50, 0], [60, 0]] },
          { n: 'IgG', p: [[0, 0], [8, 0], [13, 0.3], [18, 0.4], [25, 0.3], [30, 0.25], [33, 0.6], [37, 0.95], [45, 1], [60, 0.9]] },
        ] },
      { type: 'table', cols: ['IgM', 'IgG', 'Aviditet IgG', 'Tumačenje'], rows: [
        ['+', '−', '–', 'vrlo rana infekcija ili lažno + IgM → ponoviti za 2–3 nedelje'],
        ['+', '+', 'nizak', 'sveža infekcija (poslednjih ~3–4 meseca)'],
        ['+', '+', 'visok', 'davna infekcija sa zaostalim IgM (često kod toksoplazme i CMV)'],
        ['−', '+', 'visok', 'preležana infekcija / imunitet'],
        ['−', '−', '–', 'nema imuniteta (osetljiv) – ili prerano za antitela'],
      ] },
      { type: 'note', t: 'Najjači dokaz sveže infekcije je serokonverzija (− → +) ili ≥ 4× porast titra IgG u paru seruma u razmaku 2–3 nedelje. IgM može biti lažno + (EBV, reumatoidni faktor, unakrsne reakcije). Sekundarni odgovor je brži, jači i pretežno IgG – na tome počiva vakcinacija.' },
    ],
    src: ['Murray PR, Rosenthal KS, Pfaller MA. Medical Microbiology. 9th ed. Elsevier; 2020.', SRC_T] },
  { id: 'hivser', name: 'HIV – markeri posle infekcije', area: 'Serologija', icon: '🎗️',
    rel: ['hiv', 'cd4'], pat: ['hivp'],
    blocks: [
      { type: 'chart', title: 'Rana HIV infekcija (šematski)', x: 'nedelje od infekcije', xmax: 12, ticks: [0, 2, 4, 6, 8, 10, 12],
        bands: [{ from: 0, to: 1.5, label: 'eklipsa' }],
        series: [
          { n: 'HIV RNK', p: [[0, 0], [1.4, 0], [2, 0.5], [3, 1], [4, 0.95], [6, 0.6], [9, 0.45], [12, 0.42]] },
          { n: 'p24 antigen', p: [[0, 0], [2, 0], [2.5, 0.4], [3.2, 0.65], [4.5, 0.3], [6, 0.03], [12, 0]] },
          { n: 'Antitela', p: [[0, 0], [3, 0], [4, 0.3], [6, 0.75], [8, 0.95], [12, 1]] },
        ] },
      { type: 'note', t: 'Test 4. generacije (p24 antigen + antitela) postaje pozitivan oko 2.–6. nedelje (medijana ~18 dana). Negativan nalaz posle rizičnog kontakta ponoviti 6 nedelja nakon izlaganja. Pozitivan skrining se uvek potvrđuje (test koji razlikuje HIV-1/HIV-2, HIV RNK).' },
    ],
    src: ['Branson BM, et al. Laboratory testing for the diagnosis of HIV infection: updated recommendations. Centers for Disease Control and Prevention; 2014.', 'Fiebig EW, et al. Dynamics of HIV viremia and antibody seroconversion in plasma donors: implications for diagnosis and staging of primary HIV infection. AIDS. 2003;17:1871–9.'] },
  { id: 'havser', name: 'Hepatitis A – tok markera', area: 'Serologija', icon: '🧫',
    rel: ['havm', 'havt', 'alt'], pat: ['hepatit'],
    blocks: [
      { type: 'chart', title: 'Akutni hepatitis A (šematski)', x: 'nedelje od izlaganja', xmax: 24, ticks: [0, 4, 8, 12, 16, 20, 24],
        bands: [{ from: 4, to: 7, label: 'simptomi' }],
        series: [
          { n: 'Virus u stolici', p: [[0, 0], [1.5, 0], [3, 0.6], [4.5, 0.8], [6, 0.15], [7, 0], [24, 0]] },
          { n: 'ALT', p: [[0, 0.05], [3.5, 0.1], [5, 0.9], [6, 1], [8, 0.4], [10, 0.08], [24, 0.05]] },
          { n: 'HAV IgM', p: [[0, 0], [3.5, 0], [4.5, 0.6], [6, 0.9], [10, 0.7], [16, 0.3], [22, 0.04], [24, 0]] },
          { n: 'anti-HAV IgG', p: [[0, 0], [4.5, 0], [6, 0.3], [10, 0.75], [16, 0.95], [24, 1]] },
        ] },
      { type: 'note', t: 'HAV IgM + = akutni hepatitis A (traje ~3–6 meseci). Ukupna anti-HAV antitela bez IgM = preležana infekcija ili vakcina – doživotni imunitet. Bolesnik je najzarazniji 1–2 nedelje PRE žutice.' },
    ],
    src: ['Lemon SM, et al. Type A viral hepatitis: a summary and update on the molecular virology, epidemiology, pathogenesis and prevention. J Hepatol. 2018;68:167–84.'] },
  { id: 'hcvser', name: 'Hepatitis C – dijagnostički algoritam', area: 'Serologija', icon: '🧫',
    rel: ['hcv', 'alt', 'ast', 'tr'], pat: ['hcvp'],
    blocks: [
      { type: 'tree', root: { t: 'anti-HCV', c: 'i', labs: ['hcv'], k: [
        { e: 'negativan', t: 'Nema infekcije', d: 'Izuzeci: rana infekcija (< 8–12 nedelja), teška imunosupresija, dijaliza → HCV RNK.', c: 'n' },
        { e: 'pozitivan', t: 'HCV RNK (PCR)', c: 'w', k: [
          { e: 'RNK +', t: 'Aktivna (viremijska) infekcija', d: 'Procena fibroze (FIB-4, elastografija) i lečenje direktnim antivirusnim lekovima – izlečenje > 95 %.', c: 'h', labs: ['alt', 'ast', 'tr'] },
          { e: 'RNK −', t: 'Preležana / izlečena infekcija ili lažno + anti-HCV', d: 'Anti-HCV ostaje pozitivan doživotno, ali NE štiti – moguća je ponovna infekcija.', c: 'i' },
        ] },
      ] } },
      { type: 'note', t: 'FIB-4 = (godine × AST) / (trombociti × √ALT). < 1,3 – uznapredovala fibroza malo verovatna; > 2,67 – verovatna (elastografija).' },
    ],
    src: ['European Association for the Study of the Liver. EASL recommendations on treatment of hepatitis C: final update of the series. J Hepatol. 2020;73:1170–218.'] },
  { id: 'sifilis', name: 'Sifilis – tumačenje serologije', area: 'Serologija', icon: '🧫',
    rel: ['rtcp'], pat: ['syph'],
    blocks: [
      { type: 'table', cols: ['Netreponemski (VDRL/RPR)', 'Treponemski (TPHA/EIA)', 'Tumačenje'], rows: [
        ['+', '+', 'aktivni ili nedavno lečen sifilis – titar VDRL/RPR prati lečenje'],
        ['−', '+', 'davno lečen; ili vrlo rani primarni / kasni latentni → drugi treponemski test'],
        ['+', '−', 'lažno pozitivan VDRL (trudnoća, SLE, APS, infekcije, starost)'],
        ['−', '−', 'nema infekcije – ili vrlo rana (ponoviti za 2–4 nedelje)'],
      ] },
      { type: 'note', t: 'Treponemski test ostaje pozitivan doživotno. Uspeh lečenja = pad titra VDRL/RPR ≥ 4× za 6–12 meseci.' },
    ],
    src: ['Janier M, et al. 2020 European guideline on the management of syphilis. J Eur Acad Dermatol Venereol. 2021;35:574–88.'] },
  // ================================================================ ENDOKRINOLOGIJA
  { id: 'ciklus', name: 'Menstrualni ciklus – hormoni', area: 'Endokrinologija', icon: '🌙',
    rel: ['fsh', 'lh', 'e2', 'prog', 'amh', 'prl', 'testo', 'shbg', 'ohp17'], pat: ['pcos', 'meno', 'hprl', 'ncah'],
    blocks: [
      { type: 'chart', title: 'Ciklus od 28 dana (šematski)', x: 'dan ciklusa', xmax: 28, ticks: [0, 7, 14, 21, 28],
        bands: [{ from: 13, to: 15, label: 'ovulacija' }],
        series: [
          { n: 'FSH', p: [[0, 0.35], [4, 0.35], [9, 0.2], [12, 0.2], [14, 0.45], [16, 0.2], [22, 0.12], [26, 0.2], [28, 0.35]] },
          { n: 'LH', p: [[0, 0.15], [11, 0.15], [13, 0.5], [14, 1], [15, 0.4], [17, 0.15], [28, 0.12]] },
          { n: 'Estradiol', p: [[0, 0.1], [5, 0.12], [9, 0.35], [12, 0.85], [13, 0.9], [15, 0.35], [18, 0.4], [21, 0.55], [25, 0.35], [28, 0.1]] },
          { n: 'Progesteron', p: [[0, 0.05], [13, 0.05], [15, 0.15], [18, 0.6], [21, 1], [24, 0.7], [28, 0.06]] },
        ] },
      { type: 'table', cols: ['Hormon', 'Kada meriti', 'Zašto'], rows: [
        ['FSH, LH, estradiol', '2.–5. dan ciklusa', 'ovarijalna rezerva, PCOS (LH/FSH), menopauza (FSH > 25–30 IU/L)'],
        ['Progesteron', '7 dana pre očekivane menstruacije (21. dan kod 28 dana)', 'potvrda ovulacije'],
        ['AMH, prolaktin, TSH', 'bilo koji dan', 'rezerva jajnika, uzroci amenoreje i neplodnosti'],
        ['Testosteron, SHBG, 17-OH progesteron', 'rana folikulinska faza, ujutru', 'hiperandrogenizam (PCOS, neklasični CAH)'],
      ] },
    ],
    src: ['Taylor HS, Pal L, Seli E. Speroff\'s Clinical Gynecologic Endocrinology and Infertility. 9th ed. Wolters Kluwer; 2019.'] },
  { id: 'kortritam', name: 'Dnevni ritam kortizola', area: 'Endokrinologija', icon: '🕗',
    rel: ['kort', 'acth', 'melat'], pat: ['addison', 'cushing', 'secai'],
    blocks: [
      { type: 'chart', title: 'Tokom 24 sata (šematski)', x: 'sati (od ponoći)', xmax: 24, ticks: [0, 4, 8, 12, 16, 20, 24],
        series: [
          { n: 'Kortizol', p: [[0, 0.1], [2, 0.12], [4, 0.35], [6, 0.8], [8, 1], [10, 0.75], [14, 0.5], [18, 0.3], [22, 0.15], [24, 0.1]] },
          { n: 'ACTH', p: [[0, 0.12], [2, 0.2], [4, 0.55], [6, 0.9], [8, 0.75], [10, 0.5], [14, 0.35], [18, 0.22], [22, 0.12], [24, 0.12]] },
          { n: 'Melatonin', p: [[0, 0.75], [2, 0.95], [4, 0.8], [6, 0.4], [8, 0.08], [12, 0.04], [18, 0.04], [20, 0.15], [22, 0.45], [24, 0.75]] },
        ] },
      { type: 'note', t: 'Za Adisonovu bolest kortizol meriti oko 8 h: < 100 nmol/L sugeriše insuficijenciju, > 400–500 nmol/L je praktično isključuje (zavisi od metode). Za Kušing je ključan GUBITAK noćnog pada – kortizol u ponoćnoj pljuvački. Rad u smenama i put kroz vremenske zone remete ritam.' },
    ],
    src: ['Bornstein SR, et al. Diagnosis and treatment of primary adrenal insufficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2016;101:364–89.', SRC_T] },
  { id: 'kusing', name: 'Kušingov sindrom – dijagnostički put', area: 'Endokrinologija', icon: '🌕',
    rel: ['kort', 'acth', 'k', 'glu'], pat: ['cushing'],
    blocks: [
      { type: 'tree', root: { t: 'Sumnja na Kušingov sindrom', d: 'Prvo isključiti egzogene kortikosteroide (tablete, injekcije, inhalatori, kreme).', c: 'i', k: [
        { e: '1. skrining (≥ 2 različita testa)', t: 'Kortizol u ponoćnoj pljuvački · 1 mg deksametazonski test · slobodni kortizol u 24 h urinu', d: '1 mg test: jutarnji kortizol > 50 nmol/L = nema supresije (pozitivno).', c: 'i', labs: ['kort'] },
        { e: '2. hiperkortizolizam potvrđen → ACTH', t: 'Gde je izvor?', c: 'w', labs: ['acth'], k: [
          { e: 'ACTH ↓ (< 10 ng/L)', t: 'Nadbubrežni (adenom, karcinom)', d: 'CT nadbubrežnih žlezda.', c: 'l' },
          { e: 'ACTH N/↑', t: 'ACTH-zavisni', c: 'h', k: [
            { e: 'MR: adenom hipofize > 10 mm', t: 'Kušingova bolest (hipofiza) – ~70 %', c: 'h' },
            { e: 'ACTH vrlo visok, teška hipokalijemija', t: 'Ektopični ACTH (sitnoćelijski karcinom, karcinoid)', d: 'Uzorkovanje iz donjih petroznih sinusa razdvaja hipofizni od ektopičnog izvora.', c: 'w', labs: ['k'] },
          ] },
        ] },
      ] } },
    ],
    src: ['Nieman LK, et al. The diagnosis of Cushing\'s syndrome: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2008;93:1526–40.', 'Fleseriu M, et al. Consensus on diagnosis and management of Cushing\'s disease: a guideline update. Lancet Diabetes Endocrinol. 2021;9:847–75.'] },
  { id: 'prolaktin', name: 'Hiperprolaktinemija – pristup', area: 'Endokrinologija', icon: '🍼',
    rel: ['prl', 'mprl', 'tsh', 'bhcg', 'krea'], pat: ['hprl'],
    blocks: [
      { type: 'tree', root: { t: 'Prolaktin ↑', d: 'Potvrditi ponovljenim merenjem – stres i venepunkcija blago povećavaju PRL.', c: 'h', labs: ['prl'], k: [
        { e: 'prvo isključiti', t: 'Trudnoća, lekovi, hipotireoza, HBB', d: 'Antipsihotici (risperidon), metoklopramid, domperidon, antidepresivi, estrogeni; TSH ↑ (TRH stimuliše PRL).', c: 'w', labs: ['bhcg', 'tsh', 'krea'] },
        { e: 'bez simptoma, umeren PRL', t: 'Makroprolaktin', d: 'Kompleks PRL-IgG, biološki neaktivan – PEG precipitacija.', c: 'i', labs: ['mprl'] },
        { e: 'PRL > 250 µg/L', t: 'Prolaktinom (makroadenom)', d: 'MR hipofize. Veliki tumor a umeren PRL → razblažiti uzorak („hook“ efekat).', c: 'h' },
        { e: 'PRL 25–100 µg/L + masa na MR', t: 'Pritisak na dršku hipofize ili mikroprolaktinom', d: 'Neaktivni adenom smanjuje dopaminsku kočnicu; proveriti ostale osovine hipofize.', c: 'w', labs: ['igf1', 'kort', 'ft4', 'lh'] },
      ] } },
    ],
    src: ['Melmed S, et al. Diagnosis and treatment of hyperprolactinemia: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96:273–88.'] },
  // ================================================================ TRUDNOĆA
  { id: 'trudnoca', name: 'Trudnoća – hormoni i rani β-hCG', area: 'Trudnoća', icon: '🤰',
    rel: ['bhcg', 'prog', 'hpl', 'e3', 'pappa', 'fbhcg', 'upreg'], pat: [],
    blocks: [
      { type: 'chart', title: 'Tokom trudnoće (šematski, relativni nivoi)', x: 'nedelje gestacije', xmax: 40, ticks: [0, 8, 16, 24, 32, 40],
        series: [
          { n: 'β-hCG', p: [[0, 0], [3, 0], [5, 0.25], [8, 0.85], [10, 1], [13, 0.6], [16, 0.3], [20, 0.2], [32, 0.18], [40, 0.2]] },
          { n: 'Progesteron', p: [[0, 0.08], [4, 0.15], [10, 0.2], [20, 0.45], [30, 0.7], [40, 1]] },
          { n: 'hPL', p: [[0, 0], [5, 0], [10, 0.15], [20, 0.45], [30, 0.8], [36, 0.95], [40, 0.95]] },
          { n: 'Estriol', p: [[0, 0], [8, 0.02], [16, 0.1], [24, 0.25], [32, 0.55], [40, 1]] },
        ] },
      { type: 'table', cols: ['Situacija', 'β-hCG'], rows: [
        ['Normalna rana trudnoća', 'raste ≥ 35–50 % za 48 h (obično se udvostruči)'],
        ['Gestacijska vreća vidljiva vaginalnim UZ', 'obično pri β-hCG > 1500–3500 IU/L'],
        ['Vanmaterična trudnoća', 'spor porast ili plato; prazna materica iznad tog praga'],
        ['Spontani pobačaj', 'pad > 20–35 % za 48 h'],
        ['Mola, blizanci', 'neočekivano visok β-hCG'],
      ] },
      { type: 'note', t: 'Skrining u prvom trimestru (11–14 nedelja): PAPP-A + slobodni β-hCG + nuhalna translucencija. Jedno merenje β-hCG malo govori – važna je dinamika za 48 h.' },
    ],
    src: ['American College of Obstetricians and Gynecologists. ACOG Practice Bulletin No. 193: Tubal ectopic pregnancy. Obstet Gynecol. 2018;131:e91–103.', 'Barnhart KT. Ectopic pregnancy. N Engl J Med. 2009;361:379–87.'] },
  // ================================================================ TELESNE TEČNOSTI
  { id: 'likvor', name: 'Likvor – meningitis i krvarenje', area: 'Telesne tečnosti', icon: '🧠',
    rel: ['glu', 'lakt'], pat: ['bact', 'viral'],
    blocks: [
      { type: 'table', cols: ['', 'Ćelije /µL', 'Dominiraju', 'Proteini g/L', 'Glukoza likvor/serum', 'Dodatno'], rows: [
        ['Normalno', '< 5', 'limfociti', '0,15–0,45', '> 0,6', 'bistar'],
        ['Bakterijski meningitis', '> 1000', 'neutrofili', '> 1', '< 0,4', 'laktat > 3,5 mmol/L, Gram, kultura'],
        ['Virusni meningitis', '10–500', 'limfociti', 'N–1', 'N', 'PCR (enterovirusi, HSV)'],
        ['TBC / gljivični', '50–500', 'limfociti', '1–5', '< 0,4', 'ADA, PCR, kriptokokni antigen'],
        ['Subarahnoidno krvarenje', 'eritrociti ↑↑', '–', '↑', 'N', 'ksantohromija (> 12 h)'],
        ['Gijen-Bare sindrom', '< 10', '–', '↑', 'N', 'albumino-citološka disocijacija'],
      ] },
      { type: 'note', t: 'Glukozu u serumu izvaditi istovremeno sa lumbalnom punkcijom. Prethodni antibiotik smanjuje šansu za pozitivnu kulturu, ali ne menja brzo ćelije i proteine.' },
    ],
    src: ['van de Beek D, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect. 2016;22 Suppl 3:S37–62.', 'Seehusen DA, Reeves MM, Fomin DA. Cerebrospinal fluid analysis. Am Fam Physician. 2003;68:1103–8.'] },
  { id: 'izliv', name: 'Pleuralni izliv i ascites – transudat ili eksudat', area: 'Telesne tečnosti', icon: '💧',
    rel: ['prot', 'ldh', 'alb', 'glu', 'amil', 'bnp'], pat: ['hf', 'nefrot', 'alko'],
    blocks: [
      { type: 'tree', root: { t: 'Pleuralni izliv – proteini i LDH u izlivu i u serumu', c: 'i', labs: ['prot', 'ldh'], k: [
        { e: 'bilo koji Lightov kriterijum: P izliv/serum > 0,5 · LDH izliv/serum > 0,6 · LDH izliva > 2/3 gornje granice', t: 'Eksudat', d: 'Parapneumonski / empijem (pH < 7,2, glukoza < 3,3), malignitet, TBC (ADA > 40), plućna embolija, reumatoidni (vrlo niska glukoza), pankreatitis (amilaza ↑).', c: 'h', labs: ['glu', 'amil'] },
        { e: 'nijedan kriterijum', t: 'Transudat', d: 'Srčana insuficijencija, ciroza, nefrotski sindrom. Diuretici mogu dati „lažni eksudat“ – gradijent albumina serum–izliv > 12 g/L ili NT-proBNP podržavaju srčani uzrok.', c: 'n', labs: ['bnp', 'alb'] },
      ] } },
      { type: 'table', cols: ['Ascites: SAAG (albumin serum − ascites)', 'Uzrok'], rows: [
        ['≥ 11 g/L', 'portna hipertenzija: ciroza, srčana insuficijencija, Bad-Kjari'],
        ['< 11 g/L', 'peritonealna karcinomatoza, TBC, pankreatitis, nefrotski sindrom'],
        ['neutrofili > 250 /µL', 'spontani bakterijski peritonitis – odmah antibiotik'],
      ] },
    ],
    src: ['Light RW, et al. Pleural effusions: the diagnostic separation of transudates and exudates. Ann Intern Med. 1972;77:507–13.', 'Runyon BA, et al. The serum-ascites albumin gradient is superior to the exudate-transudate concept in the differential diagnosis of ascites. Ann Intern Med. 1992;117:215–20.'] },
  // ================================================================ ONKOLOGIJA
  { id: 'tumark', name: 'Tumorski markeri – čemu služe i kada lažu', area: 'Onkologija', icon: '🎗️',
    rel: ['psa', 'cea', 'ca199', 'ca125', 'afp', 'bhcg', 'ca153', 'calc', 'cga', 'hiaa', 'nse', 'cyfra', 'he4', 'roma'], pat: ['psahi', 'hcc', 'ovca', 'nets', 'mtc'],
    blocks: [
      { type: 'table', cols: ['Marker', 'Glavna primena', 'Lažno ↑ (benigno)'], rows: [
        ['PSA', 'prostata – praćenje; skrining samo uz razgovor', 'BPH, prostatitis, posle ejakulacije, vožnje bicikla, katetera'],
        ['CEA', 'kolorektalni karcinom – praćenje', 'pušenje, ciroza, IBD, pankreatitis'],
        ['CA 19-9', 'pankreas, žučni putevi – praćenje', 'holestaza (!), pankreatitis; negativan kod Lewis-negativnih'],
        ['CA 125', 'jajnik (uz HE4 → ROMA)', 'menstruacija, endometrioza, trudnoća, izliv ili ascites bilo kog uzroka'],
        ['AFP', 'hepatocelularni karcinom, germinativni tumori', 'hronični hepatitis, ciroza, trudnoća'],
        ['β-hCG', 'germinativni tumori, trofoblastna bolest', 'trudnoća, heterofilna antitela'],
        ['CA 15-3', 'dojka – praćenje metastatske bolesti', 'bolest jetre'],
        ['Kalcitonin', 'medularni karcinom štitaste žlezde', 'HBB, inhibitori protonske pumpe'],
        ['CgA, 5-HIAA', 'neuroendokrini tumori', 'IPP (!), HBB, atrofični gastritis; hrana bogata serotoninom (5-HIAA)'],
        ['NSE', 'sitnoćelijski karcinom pluća', 'hemoliza uzorka'],
        ['CYFRA 21-1', 'nesitnoćelijski karcinom pluća', 'HBB, bolest jetre'],
      ] },
      { type: 'note', t: 'Tumorski markeri nisu testovi za otkrivanje raka kod zdravih (izuzeci: PSA uz informisanu odluku, AFP uz ultrazvuk kod ciroze). Služe za praćenje lečenja i otkrivanje recidiva – uvek istom metodom u istoj laboratoriji.' },
    ],
    src: ['Sturgeon CM, et al. National Academy of Clinical Biochemistry laboratory medicine practice guidelines for use of tumor markers in clinical practice. Clin Chem. 2008;54:e11–79.'] },
);
