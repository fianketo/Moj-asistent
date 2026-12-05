/* Dijagnostički kriterijumi i literatura za obrasce iz lab-data.js.
 * crit = formalni kriterijumi / granične vrednosti iz smernica; src = izvori (smernice, pregledni radovi).
 * Pregled sadržaja: decembar 2026. Granice proveriti u važećoj verziji smernica i opsegu laboratorije. */
'use strict';
const LAB_REF_DATE = 'decembar 2026';
const LAB_REF = {
  ida: {
    crit: [
      'Anemija (SZO): Hb < 130 g/L kod muškaraca, < 120 g/L kod žena (van trudnoće), < 110 g/L u trudnoći.',
      'Feritin < 15 µg/L potvrđuje deficit gvožđa kod odraslih (SZO 2020); prag < 30 µg/L povećava osetljivost, a AGA 2020 za anemične preporučuje < 45 µg/L.',
      'Uz infekciju ili zapaljenje deficit nije isključen do feritina od 70 µg/L (SZO), odnosno 100 µg/L uz TSAT < 20 %.',
      'Mikrocitoza (MCV < 80 fL) i hipohromija su kasni znaci – feritin pada prvi.',
    ],
    src: [
      'WHO. Guideline on haemoglobin cutoffs to define anaemia in individuals and populations. Geneva: WHO; 2024.',
      'WHO. Guideline on use of ferritin concentrations to assess iron status in individuals and populations. Geneva: WHO; 2020.',
      'Camaschella C. Iron-deficiency anemia. N Engl J Med. 2015;372:1832–43.',
      'Ko CW, et al. AGA Clinical Practice Guidelines on the gastrointestinal evaluation of iron deficiency anemia. Gastroenterology. 2020;159:1085–94.',
    ],
  },
  acd: {
    crit: [
      'Feritin > 100 µg/L uz TSAT < 20 % – anemija zapaljenja.',
      'Feritin 30–100 µg/L uz zapaljenje – moguća kombinacija sa deficitom gvožđa; indeks sTfR/log feritin > 2 govori u prilog deficitu.',
      'Najčešće normocitna i normohromna, blaga do umerena; Hb retko < 80 g/L.',
    ],
    src: [
      'Weiss G, Ganz T, Goodnough LT. Anemia of inflammation. Blood. 2019;133:40–50.',
      'Weiss G, Goodnough LT. Anemia of chronic disease. N Engl J Med. 2005;352:1011–23.',
    ],
  },
  thal: {
    crit: [
      'Mentzerov indeks (MCV/Er) < 13 sugeriše talasemijsko nosilaštvo, > 13 deficit gvožđa – orijentacioni skrining, nije dijagnoza.',
      'β-talasemija minor: HbA2 > 3,5 % (HPLC ili elektroforeza).',
      'Deficit gvožđa može lažno sniziti HbA2 – ponoviti posle nadoknade gvožđa.',
      'α-talasemija: normalan HbA2 – potvrda molekularnom (DNK) analizom.',
    ],
    src: [
      'Taher AT, Musallam KM, Cappellini MD. β-Thalassemias. N Engl J Med. 2021;384:727–43.',
      'Mentzer WC. Differentiation of iron deficiency from thalassaemia trait. Lancet. 1973;1:882.',
      'Ryan K, et al. Significant haemoglobinopathies: guidelines for screening and diagnosis (BSH). Br J Haematol. 2010;149:35–49.',
    ],
  },
  mega: {
    crit: [
      'Makrocitoza: MCV > 100 fL; vrednosti > 115 fL snažno upućuju na deficit B12/folata.',
      'B12 < 148 pmol/L (< 200 pg/mL) – deficit verovatan; granične vrednosti → metilmalonska kiselina i homocistein.',
      'Folat u serumu < 7 nmol/L (< 3 µg/L) – deficit.',
      'Razmaz: hipersegmentisani neutrofili (≥ 5 % sa 5 režnjeva ili bilo koji sa 6), makroovalociti.',
    ],
    src: [
      'Devalia V, Hamilton MS, Molloy AM. Guidelines for the diagnosis and treatment of cobalamin and folate disorders (BSH). Br J Haematol. 2014;166:496–513.',
      'Stabler SP. Vitamin B12 deficiency. N Engl J Med. 2013;368:149–60.',
      'Green R, et al. Vitamin B12 deficiency. Nat Rev Dis Primers. 2017;3:17040.',
    ],
  },
  hemol: {
    crit: [
      'Laboratorijski znaci hemolize: ↑ LDH, ↑ indirektni bilirubin, ↓ (nemerljiv) haptoglobin, ↑ retikulociti.',
      'Direktni antiglobulinski (Kumbsov) test razlikuje imunsku od neimunske hemolize.',
      'Šistociti > 1 % u razmazu (ICSH) – mikroangiopatska hemoliza (TTP, HUS, DIK, mehanička).',
    ],
    src: [
      'Phillips J, Henderson AC. Hemolytic anemia: evaluation and differential diagnosis. Am Fam Physician. 2018;98:354–61.',
      'Hill QA, et al. The diagnosis and management of primary autoimmune haemolytic anaemia (BSH). Br J Haematol. 2017;176:395–411.',
      'Zini G, et al. ICSH recommendations for identification, diagnostic value, and quantitation of schistocytes. Int J Lab Hematol. 2012;34:107–16.',
    ],
  },
  aplast: {
    crit: [
      'Aplastična anemija (BSH): najmanje 2 od 3 – Hb < 100 g/L, Tr < 50 ×10⁹/L, Neu < 1,5 ×10⁹/L, uz hipocelularnu srž bez infiltracije.',
      'Teška (Camitta): celularnost srži < 25 % i 2 od 3 – Neu < 0,5, Tr < 20, retikulociti < 20 ×10⁹/L; vrlo teška: Neu < 0,2 ×10⁹/L.',
      'Febrilna neutropenija (ESMO): Neu < 0,5 ×10⁹/L i temperatura > 38,3 °C ili ≥ 38,0 °C duže od 1 h – hitno stanje.',
    ],
    src: [
      'Killick SB, et al. Guidelines for the diagnosis and management of adult aplastic anaemia (BSH). Br J Haematol. 2016;172:187–207.',
      'Young NS. Aplastic anemia. N Engl J Med. 2018;379:1643–56.',
      'Klastersky J, et al. Management of febrile neutropaenia: ESMO Clinical Practice Guidelines. Ann Oncol. 2016;27(Suppl 5):v111–8.',
    ],
  },
  poly: {
    crit: [
      'Policitemija vera (SZO 2022 / ICC 2022), glavni kriterijum: Hb > 165 g/L (M) / > 160 g/L (Ž) ili Hct > 49 % / > 48 %.',
      'Mutacija JAK2 V617F ili JAK2 egzon 12 (> 95 % obolelih); biopsija srži – panmijeloza.',
      'Minorni kriterijum: subnormalan eritropoetin u serumu.',
      'Sekundarna eritrocitoza: normalan ili povišen EPO, hipoksija (SpO₂ < 92 %), pušenje, apneja u snu, tumori koji luče EPO, testosteron.',
    ],
    src: [
      'Khoury JD, et al. The 5th edition of the WHO Classification of Haematolymphoid Tumours: myeloid and histiocytic/dendritic neoplasms. Leukemia. 2022;36:1703–19.',
      'Arber DA, et al. International Consensus Classification of Myeloid Neoplasms and Acute Leukemias. Blood. 2022;140:1200–28.',
      'McMullin MF, et al. A guideline for the diagnosis and management of polycythaemia vera (BSH). Br J Haematol. 2019;184:176–91.',
    ],
  },
  itp: {
    crit: [
      'Primarna ITP: izolovana trombocitopenija < 100 ×10⁹/L uz isključene druge uzroke (dijagnoza isključenja).',
      'Faze: novootkrivena (< 3 meseca), perzistentna (3–12 meseci), hronična (> 12 meseci).',
      'Pseudotrombocitopenija (agregacija u EDTA): ponoviti u citratu i pregledati razmaz.',
      'HIT: pad Tr > 50 % 5–10 dana od početka heparina – 4T skor, anti-PF4 antitela.',
    ],
    src: [
      'Provan D, et al. Updated international consensus report on the investigation and management of primary immune thrombocytopenia. Blood Adv. 2019;3:3780–817.',
      'Rodeghiero F, et al. Standardization of terminology, definitions and outcome criteria in ITP. Blood. 2009;113:2386–93.',
      'Cuker A, et al. American Society of Hematology 2018 guidelines for heparin-induced thrombocytopenia. Blood Adv. 2018;2:3360–92.',
    ],
  },
  bact: {
    crit: [
      'Leukocitoza (> 10–11 ×10⁹/L) sa neutrofilijom i skretanjem ulevo (štapićasti oblici).',
      'Prokalcitonin (infekcije disajnih puteva): < 0,25 µg/L – bakterijska infekcija malo verovatna; ≥ 0,25 – verovatna; > 0,5 – vrlo verovatna.',
      'CRP raste 4–6 h od početka, udvostručuje se na ~8 h, vrh za 36–50 h; poluživot ~19 h.',
      'Nijedan biomarker ne zamenjuje kliničku procenu i pronalaženje fokusa.',
    ],
    src: [
      'Schuetz P, et al. Procalcitonin to initiate or discontinue antibiotics in acute respiratory tract infections. Cochrane Database Syst Rev. 2017;10:CD007498.',
      'Pepys MB, Hirschfield GM. C-reactive protein: a critical update. J Clin Invest. 2003;111:1805–12.',
      'Riley LK, Rupert J. Evaluation of patients with leukocytosis. Am Fam Physician. 2015;92:1004–11.',
    ],
  },
  viral: {
    crit: [
      'Apsolutna limfocitoza kod odraslih: > 4,0 ×10⁹/L.',
      'Infektivna mononukleoza (Hoaglandovi kriterijumi): limfociti ≥ 50 % i ≥ 10 % atipičnih limfocita, uz groznicu, faringitis, limfadenopatiju i pozitivnu serologiju.',
      'Prokalcitonin obično < 0,25 µg/L; CRP je najčešće niži nego kod bakterijske infekcije, ali se vrednosti preklapaju.',
      'Leukopenija, neutropenija i trombocitopenija su česte (EBV, CMV, dengi, COVID-19).',
    ],
    src: [
      'Womack J, Jimenez M. Common questions about infectious mononucleosis. Am Fam Physician. 2015;91:372–6.',
      'Schuetz P, et al. Procalcitonin to initiate or discontinue antibiotics in acute respiratory tract infections. Cochrane Database Syst Rev. 2017;10:CD007498.',
    ],
  },
  sepsa: {
    crit: [
      'Sepsa-3: životno ugrožavajuća disfunkcija organa zbog neregulisanog odgovora domaćina na infekciju – akutni porast SOFA skora ≥ 2.',
      'Septični šok: vazopresori potrebni za MAP ≥ 65 mmHg i laktat > 2 mmol/L uprkos adekvatnoj nadoknadi tečnosti.',
      'SSC 2021: qSOFA se ne preporučuje kao jedini skrining (prednost NEWS/MEWS ili SIRS); antibiotik u prvom satu kod mogućeg šoka.',
      'Hipoperfuzija (laktat ≥ 4 mmol/L ili hipotenzija): 30 mL/kg kristaloida u prva 3 h.',
    ],
    src: [
      'Singer M, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315:801–10.',
      'Evans L, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47:1181–247.',
    ],
  },
  allerg: {
    crit: [
      'Eozinofilija > 0,5 ×10⁹/L: blaga 0,5–1,5; umerena 1,5–5; teška > 5 ×10⁹/L.',
      'Hipereozinofilija: > 1,5 ×10⁹/L u dva merenja u razmaku od ≥ 1 meseca (ili tkivna eozinofilija).',
      'Najčešći uzroci u razvijenim zemljama: atopija i lekovi; globalno: helminti.',
    ],
    src: [
      'Valent P, et al. Contemporary consensus proposal on criteria and classification of eosinophilic disorders and related syndromes. J Allergy Clin Immunol. 2012;130:607–12.',
      'Shomali W, Gotlib J. World Health Organization-defined eosinophilic disorders: 2022 update. Am J Hematol. 2022;97:129–48.',
    ],
  },
  hepatit: {
    crit: [
      'R odnos = (ALT/GGN) ÷ (ALP/GGN): ≥ 5 hepatocelularni, 2–5 mešoviti, ≤ 2 holestatski obrazac.',
      'ALT > 1000 U/L: akutni virusni, toksični (paracetamol) ili ishemijski hepatitis.',
      'Hyjev zakon (lekovi): ALT > 3× GGN i bilirubin > 2× GGN bez holestaze – visok rizik teškog ishoda (≥ 10 % smrtnost).',
      'ACG: „zdrav” ALT je 29–33 U/L kod muškaraca i 19–25 U/L kod žena – niže od mnogih laboratorijskih granica.',
    ],
    src: [
      'Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: evaluation of abnormal liver chemistries. Am J Gastroenterol. 2017;112:18–35.',
      'EASL Clinical Practice Guidelines: drug-induced liver injury. J Hepatol. 2019;70:1222–61.',
    ],
  },
  alko: {
    crit: [
      'AST/ALT > 1,5–2 uz AST retko > 300–400 U/L; GGT, MCV i CDT su markeri hroničnog unosa (pojedinačno niske specifičnosti).',
      'Alkoholni hepatitis (NIAAA): žutica unutar 8 nedelja od teškog pijenja, bilirubin > 50 µmol/L (3 mg/dL), AST > 50 U/L, AST/ALT > 1,5, AST i ALT < 400 U/L.',
      'Težina: Madrejev diskriminantni indeks ≥ 32 ili MELD > 20 – težak oblik.',
    ],
    src: [
      'Crabb DW, et al. Diagnosis and treatment of alcohol-associated liver diseases: 2019 practice guidance from the AASLD. Hepatology. 2020;71:306–33.',
      'EASL Clinical Practice Guidelines: management of alcohol-related liver disease. J Hepatol. 2018;69:154–81.',
      'Crabb DW, et al. Standard definitions and common data elements for clinical trials in patients with alcoholic hepatitis (NIAAA). Gastroenterology. 2016;150:785–90.',
    ],
  },
  holest: {
    crit: [
      'Holestatski obrazac: R odnos ≤ 2; povišen GGT potvrđuje hepatobilijarno poreklo ALP.',
      'PBC (EASL): ALP > 1,5× GGN i AMA > 1:40 – dijagnoza bez biopsije.',
      'Proširen holedoh na ultrazvuku (> 6 mm; više posle holecistektomije) – ekstrahepatična opstrukcija.',
      'Šarkoov trijas (groznica, bol, žutica) – akutni holangitis (Tokijske smernice).',
    ],
    src: [
      'EASL Clinical Practice Guidelines: the diagnosis and management of patients with primary biliary cholangitis. J Hepatol. 2017;67:145–72.',
      'EASL Clinical Practice Guidelines: management of cholestatic liver diseases. J Hepatol. 2009;51:237–67.',
      'Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: evaluation of abnormal liver chemistries. Am J Gastroenterol. 2017;112:18–35.',
    ],
  },
  nafld: {
    crit: [
      'MASLD: steatoza jetre (slikovno ili histološki) + ≥ 1 kardiometabolički kriterijum (ITM/obim struka, glikemija ili DM2, TA ≥ 130/85, TG ≥ 1,7 mmol/L, HDL < 1,0 M / < 1,3 Ž) bez drugog uzroka.',
      'FIB-4 = godine × AST ÷ (Tr × √ALT): < 1,3 nizak rizik uznapredovale fibroze; ≥ 2,67 visok – elastografija.',
      'ALT je često normalan – normalan ALT ne isključuje MASLD ni fibrozu.',
    ],
    src: [
      'Rinella ME, et al. A multisociety Delphi consensus statement on new fatty liver disease nomenclature. Hepatology. 2023;78:1966–86.',
      'EASL–EASD–EASO Clinical Practice Guidelines on the management of MASLD. J Hepatol. 2024;81:492–542.',
    ],
  },
  hemohr: {
    crit: [
      'TSAT > 45 % (našte) uz feritin > 200 µg/L (Ž) / > 300 µg/L (M) – indikacija za HFE genotipizaciju.',
      'Homozigotnost C282Y potvrđuje HFE hemohromatozu (penetrantnost je nepotpuna).',
      'Feritin > 1000 µg/L – povišen rizik ciroze; proceniti fibrozu.',
      'Hiperferitinemija je najčešće sekundarna (zapaljenje, alkohol, MASLD, oštećenje ćelija) – TSAT je tada obično normalna.',
    ],
    src: [
      'EASL Clinical Practice Guidelines on haemochromatosis. J Hepatol. 2022;77:479–502.',
      'Kowdley KV, et al. ACG Clinical Guideline: hereditary hemochromatosis. Am J Gastroenterol. 2019;114:1202–18.',
    ],
  },
  pankr: {
    crit: [
      'Revidirana Atlanta klasifikacija – 2 od 3: tipičan bol u epigastrijumu, lipaza (ili amilaza) > 3× GGN, karakterističan nalaz na CT/MR/UZ.',
      'Visina enzima ne korelira sa težinom bolesti.',
      'Težina: blag (bez insuficijencije organa), umereno težak (prolazna insuficijencija < 48 h ili lokalne komplikacije), težak (perzistentna > 48 h).',
      'Etiologija: kamen, alkohol, TG > 11,3 mmol/L (1000 mg/dL), hiperkalcemija, lekovi, posle ERCP.',
    ],
    src: [
      'Banks PA, et al. Classification of acute pancreatitis – 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62:102–11.',
      'Tenner S, et al. American College of Gastroenterology Guidelines: management of acute pancreatitis. Am J Gastroenterol. 2024;119:419–37.',
    ],
  },
  dm: {
    crit: [
      'ADA: glukoza našte ≥ 7,0 mmol/L ILI HbA1c ≥ 6,5 % (48 mmol/mol) ILI glukoza 2 h u OGTT ≥ 11,1 mmol/L ILI slučajna glukoza ≥ 11,1 mmol/L uz klasične simptome.',
      'Bez nedvosmislene hiperglikemije potrebna su dva patološka rezultata (isti uzorak ili dva uzorka).',
      'HbA1c je nepouzdan kod anemija, hemoglobinopatija, trudnoće, HBB i posle transfuzije.',
    ],
    src: [
      'American Diabetes Association Professional Practice Committee. 2. Diagnosis and classification of diabetes: Standards of Care in Diabetes – 2025. Diabetes Care. 2025;48(Suppl 1).',
      'WHO. Use of glycated haemoglobin (HbA1c) in the diagnosis of diabetes mellitus. Geneva: WHO; 2011.',
    ],
  },
  predm: {
    crit: [
      'Poremećena glikemija našte: 5,6–6,9 mmol/L (ADA) / 6,1–6,9 mmol/L (SZO).',
      'HbA1c 5,7–6,4 % (39–47 mmol/mol) (ADA); poremećena tolerancija glukoze: OGTT 2 h 7,8–11,0 mmol/L.',
      'Metabolički sindrom (harmonizovani kriterijumi) – ≥ 3 od 5: povećan obim struka, TG ≥ 1,7, HDL < 1,0 (M) / < 1,3 (Ž) mmol/L, TA ≥ 130/85, glukoza ≥ 5,6 mmol/L.',
      'DPP studija: promena načina života smanjila je incidenciju dijabetesa za 58 %.',
    ],
    src: [
      'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes – 2025. Diabetes Care. 2025;48(Suppl 1).',
      'Alberti KG, et al. Harmonizing the metabolic syndrome. Circulation. 2009;120:1640–5.',
      'Knowler WC, et al. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med. 2002;346:393–403.',
    ],
  },
  dislip: {
    crit: [
      'ESC/EAS ciljni LDL prema ukupnom riziku: vrlo visok < 1,4 mmol/L (i ≥ 50 % sniženja), visok < 1,8, umeren < 2,6, nizak < 3,0 mmol/L.',
      'LDL ≥ 4,9 mmol/L ili ukupni holesterol ≥ 8 mmol/L – visok rizik sam po sebi; sumnja na porodičnu hiperholesterolemiju (Dutch Lipid Clinic Network skor).',
      'Lp(a) izmeriti bar jednom u životu; rizik proceniti SCORE2 / SCORE2-OP.',
    ],
    src: [
      'Mach F, et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J. 2020;41:111–88.',
      'Mach F, et al. 2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J. 2025.',
    ],
  },
  aki: {
    crit: [
      'AKI (KDIGO): porast kreatinina ≥ 26,5 µmol/L za 48 h ILI ≥ 1,5× bazalne vrednosti u 7 dana ILI diureza < 0,5 mL/kg/h tokom 6 h.',
      'Stadijumi AKI: 1 (1,5–1,9×), 2 (2,0–2,9×), 3 (≥ 3×, kreatinin ≥ 354 µmol/L ili dijaliza).',
      'HBB (KDIGO): eGFR < 60 mL/min/1,73 m² i/ili markeri oštećenja (ACR ≥ 3 mg/mmol) duže od 3 meseca; kategorije G1–G5 i A1–A3.',
      'Kreatinin kasni 24–48 h za stvarnim padom GFR.',
    ],
    src: [
      'KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2:1–138.',
      'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117–314.',
    ],
  },
  prerenal: {
    crit: [
      'Odnos urea/kreatinin (mmol/mmol) > 80–100, što odgovara BUN/kreatinin (mg/dL) > 20.',
      'FENa < 1 %; kod terapije diureticima FEUrea < 35 %.',
      'Natrijum u urinu < 20 mmol/L, osmolalnost urina > 500 mOsm/kg.',
      'Hipernatremija (> 145 mmol/L) znači deficit slobodne vode.',
    ],
    src: [
      'Kellum JA, et al. Acute kidney injury. Nat Rev Dis Primers. 2021;7:52.',
      'Carvounis CP, Nisar S, Guro-Razuman S. Significance of the fractional excretion of urea in the differential diagnosis of acute renal failure. Kidney Int. 2002;62:2223–9.',
    ],
  },
  nefrot: {
    crit: [
      'Proteinurija nefrotskog ranga: > 3,5 g/24 h ili odnos protein/kreatinin > 350 mg/mmol.',
      'Hipoalbuminemija < 30 g/L, uz edeme i hiperlipidemiju.',
      'Albumin < 20–25 g/L – visok rizik tromboembolije; razmotriti profilaksu (KDIGO).',
    ],
    src: [
      'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021;100(4S):S1–276.',
    ],
  },
  uti: {
    crit: [
      'Akutni nekomplikovani cistitis kod žena: dijagnoza uglavnom klinička (dizurija, učestalo mokrenje, bez vaginalnog sekreta).',
      'Signifikantna bakteriurija (EAU): ≥ 10³ CFU/mL kod cistitisa, ≥ 10⁴ kod pijelonefritisa, ≥ 10⁵ kod asimptomatske bakteriurije.',
      'Asimptomatska bakteriurija se ne leči, osim u trudnoći i pre uroloških intervencija sa oštećenjem sluznice.',
      'Pozitivni nitriti – enterobakterije; negativni ne isključuju infekciju.',
    ],
    src: [
      'EAU Guidelines on Urological Infections. Arnhem: European Association of Urology; 2024.',
      'Nicolle LE, et al. Clinical practice guideline for the management of asymptomatic bacteriuria: 2019 update by the IDSA. Clin Infect Dis. 2019;68:e83–110.',
    ],
  },
  hypot: {
    crit: [
      'Primarna hipotireoza: TSH iznad referentnog opsega uz nizak FT4.',
      'Anti-TPO pozitivna kod ~90 % autoimunske (Hašimotove) hipotireoze.',
      'Centralna hipotireoza: nizak FT4 uz nizak ili neadekvatno normalan TSH – TSH tada nije pouzdan za praćenje.',
      'Kontrola TSH 6–8 nedelja posle uvođenja ili promene doze levotiroksina.',
    ],
    src: [
      'Chaker L, et al. Hypothyroidism. Lancet. 2017;390:1550–62.',
      'Jonklaas J, et al. Guidelines for the treatment of hypothyroidism (ATA). Thyroid. 2014;24:1670–751.',
      'Persani L, et al. 2018 European Thyroid Association guidelines on the diagnosis and management of central hypothyroidism. Eur Thyroid J. 2018;7:225–37.',
    ],
  },
  subhyp: {
    crit: [
      'TSH povišen uz FT4 u referentnom opsegu, potvrđeno ponovljenim merenjem za 2–3 meseca.',
      'Blaga (TSH < 10 mU/L) i teža (TSH ≥ 10 mU/L) forma.',
      'ETA 2013: lečenje kod TSH ≥ 10 mU/L; kod TSH < 10 uz simptome razmotriti probnu terapiju kod mlađih od 65–70 godina.',
      'Gornja granica TSH fiziološki raste sa godinama (kod > 70–80 godina ~6–7 mU/L).',
    ],
    src: [
      'Pearce SH, et al. 2013 ETA Guideline: management of subclinical hypothyroidism. Eur Thyroid J. 2013;2:215–28.',
      'Biondi B, Cappola AR, Cooper DS. Subclinical hypothyroidism: a review. JAMA. 2019;322:153–60.',
    ],
  },
  hyper: {
    crit: [
      'Očigledna hipertireoza: suprimiran TSH uz povišen FT4 i/ili FT3; T3-toksikoza – izolovano povišen FT3.',
      'Subklinička: nizak TSH uz normalne FT4 i FT3 – stepen 1 (TSH 0,1–0,39) i stepen 2 (< 0,1 mU/L).',
      'Pozitivna TRAb – Grejvsova bolest (visoka osetljivost i specifičnost savremenih testova).',
    ],
    src: [
      'Ross DS, et al. 2016 ATA guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid. 2016;26:1343–421.',
      'Kahaly GJ, et al. 2018 European Thyroid Association guideline for the management of Graves’ hyperthyroidism. Eur Thyroid J. 2018;7:167–86.',
    ],
  },
  hpt: {
    crit: [
      'Hiperkalcemija (korigovana na albumin ili jonizovani Ca) uz povišen ili neadekvatno normalan PTH.',
      'Korigovani Ca (mmol/L) = Ca + 0,02 × (40 − albumin u g/L).',
      'Isključiti porodičnu hipokalciurijsku hiperkalcemiju: odnos klirensa Ca/kreatinin < 0,01.',
      'Indikacije za operaciju (5. međunarodna radionica 2022): Ca > 0,25 mmol/L iznad GGN, T-skor ≤ −2,5 ili vertebralna fraktura, eGFR < 60, kalciurija > 6,25 (Ž) / > 7,5 (M) mmol/24 h, nefrolitijaza, starost < 50 godina.',
    ],
    src: [
      'Bilezikian JP, et al. Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. J Bone Miner Res. 2022;37:2293–314.',
      'Walker MD, Shane E. Hypercalcemia: a review. JAMA. 2022;328:1624–36.',
    ],
  },
  hcamal: {
    crit: [
      'Hiperkalcemija uz suprimiran PTH – PTH-nezavisan mehanizam.',
      'Mehanizmi: PTHrP (humoralna, ~80 %), osteolitičke metastaze/mijelom (~20 %), retko kalcitriol (limfomi).',
      'Težina: blaga < 3,0, umerena 3,0–3,5, teška > 3,5 mmol/L.',
      'Drugi PTH-nezavisni uzroci: vitamin D, granulomatozne bolesti (sarkoidoza), imobilizacija, milk-alkali sindrom.',
    ],
    src: [
      'Stewart AF. Hypercalcemia associated with cancer. N Engl J Med. 2005;352:373–9.',
      'Guise TA, Wysolmerski JJ. Cancer-associated hypercalcemia. N Engl J Med. 2022;386:1443–51.',
      'Walker MD, Shane E. Hypercalcemia: a review. JAMA. 2022;328:1624–36.',
    ],
  },
  hypona: {
    crit: [
      'Blaga 130–135, umerena 125–129, duboka < 125 mmol/L.',
      'Algoritam: osmolalnost seruma (< 275 mOsm/kg = hipotonična) → osmolalnost urina (≤ 100 → polidipsija ili mali unos soli) → Na u urinu (≤ 30 mmol/L → nizak efektivni volumen; > 30 → diuretici, bubreg, SIADH, adrenalna insuficijencija).',
      'Teški simptomi: 150 mL 3 % NaCl i.v. za 20 min, ponavljati do porasta Na za 5 mmol/L.',
      'Korekcija: najviše 10 mmol/L u prva 24 h i 8 mmol/L u svakih sledećih 24 h (osmotska demijelinizacija).',
    ],
    src: [
      'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170:G1–47.',
      'Adrogué HJ, Tucker BM, Madias NE. Diagnosis and management of hyponatremia: a review. JAMA. 2022;328:280–91.',
    ],
  },
  hyperk: {
    crit: [
      'ERC: blaga 5,5–5,9, umerena 6,0–6,4, teška ≥ 6,5 mmol/L.',
      'EKG promene (šiljati T, proširen QRS, sinusni talas, bradikardija) zahtevaju hitno lečenje bez obzira na vrednost.',
      'Pseudohiperkalijemija: hemoliza uzorka, izražena trombocitoza ili leukocitoza, stezanje šake – proveriti u plazmi ili na gasnom analizatoru.',
    ],
    src: [
      'Lott C, et al. European Resuscitation Council Guidelines 2021: cardiac arrest in special circumstances. Resuscitation. 2021;161:152–219.',
      'Clase CM, et al. Potassium homeostasis and management of dyskalemia in kidney diseases: KDIGO Controversies Conference. Kidney Int. 2020;97:42–61.',
    ],
  },
  hypok: {
    crit: [
      'Blaga 3,0–3,4, umerena 2,5–2,9, teška < 2,5 mmol/L.',
      'Odnos K/kreatinin u urinu < 1,5 mmol/mmol – ekstrarenalni gubitak; veći – renalni gubitak.',
      'Hipomagnezijemija onemogućava korekciju – nadoknaditi i magnezijum.',
      'Hipertenzija + hipokalijemija – odnos aldosteron/renin (primarni aldosteronizam).',
    ],
    src: [
      'Kardalas E, et al. Hypokalemia: a clinical update. Endocr Connect. 2018;7:R135–46.',
      'Funder JW, et al. The management of primary aldosteronism: Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2016;101:1889–916.',
      'Clase CM, et al. Potassium homeostasis and management of dyskalemia in kidney diseases. Kidney Int. 2020;97:42–61.',
    ],
  },
  mi: {
    crit: [
      'Oštećenje miokarda: hs-troponin > 99. percentila gornje referentne granice.',
      'Akutni infarkt (4. univerzalna definicija): porast i/ili pad troponina + ≥ 1 od: simptomi ishemije, nove ishemijske EKG promene, patološki Q, slikovni dokaz novog gubitka vijabilnog miokarda, intrakoronarni tromb.',
      'ESC 0 h/1 h algoritam – granične vrednosti su specifične za svaki hs-troponinski test.',
      'Hronično povišen troponin bez dinamike: HBB, srčana insuficijencija, strukturna bolest srca.',
    ],
    src: [
      'Thygesen K, et al. Fourth Universal Definition of Myocardial Infarction (2018). Eur Heart J. 2019;40:237–69.',
      'Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J. 2023;44:3720–826.',
    ],
  },
  hf: {
    crit: [
      'Neakutna SI malo verovatna: NT-proBNP < 125 pg/mL (BNP < 35 pg/mL).',
      'Akutna SI malo verovatna: NT-proBNP < 300 pg/mL (BNP < 100 pg/mL).',
      'Akutna SI verovatna (starosne granice): NT-proBNP > 450 (< 50 god.), > 900 (50–75 god.), > 1800 pg/mL (> 75 god.).',
      'Viši kod HBB, fibrilacije atrija i starijih; niži kod gojaznih; sakubitril/valsartan povećava BNP, ali ne i NT-proBNP.',
    ],
    src: [
      'McDonagh TA, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2021;42:3599–726.',
      'Mueller C, et al. Heart Failure Association of the ESC practical guidance on the use of natriuretic peptide concentrations. Eur J Heart Fail. 2019;21:715–31.',
    ],
  },
  rhabdo: {
    crit: [
      'CK > 5× GGN (najčešće > 1000 U/L); raste 2–12 h od oštećenja, vrh za 1–3 dana.',
      'Urin: traka pozitivna na krv bez eritrocita u sedimentu – mioglobinurija.',
      'McMahonov skor (godine, pol, kreatinin, Ca, CK, fosfat, bikarbonat) ≥ 6 – visok rizik dijalize ili smrti.',
    ],
    src: [
      'Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361:62–72.',
      'McMahon GM, et al. A risk prediction score for kidney failure or mortality in rhabdomyolysis. JAMA Intern Med. 2013;173:1821–8.',
    ],
  },
  vte: {
    crit: [
      'D-dimer služi samo za isključivanje kod niske ili umerene kliničke verovatnoće (Wells, revidirani Ženevski skor); visoka verovatnoća – odmah slikovna dijagnostika.',
      'Starosno prilagođena granica posle 50 godina: godine × 10 µg/L FEU (ADJUST-PE).',
      'YEARS: bez YEARS kriterijuma granica 1000 µg/L, sa ≥ 1 kriterijumom 500 µg/L.',
      'Povišen D-dimer je nespecifičan (starost, trudnoća, infekcija, malignitet, operacija).',
    ],
    src: [
      'Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J. 2020;41:543–603.',
      'Righini M, et al. Age-adjusted D-dimer cutoff levels to rule out pulmonary embolism: the ADJUST-PE study. JAMA. 2014;311:1117–24.',
      'van der Hulle T, et al. Simplified diagnostic management of suspected pulmonary embolism (the YEARS study). Lancet. 2017;390:289–97.',
    ],
  },
  dic: {
    crit: [
      'ISTH skor (samo uz osnovnu bolest koja izaziva DIK): Tr > 100 = 0, 50–100 = 1, < 50 = 2; D-dimer bez porasta = 0, umeren = 2, izražen = 3; produženje PT < 3 s = 0, 3–6 s = 1, > 6 s = 2; fibrinogen > 1 g/L = 0, < 1 g/L = 1.',
      'Zbir ≥ 5 – otvoreni DIK (ponavljati svakog dana); < 5 – sugestivno, ponoviti za 1–2 dana.',
      'SIC skor (koagulopatija izazvana sepsom) za ranije prepoznavanje kod sepse.',
    ],
    src: [
      'Taylor FB Jr, et al. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86:1327–30.',
      'Iba T, et al. Diagnosis and management of sepsis-induced coagulopathy and disseminated intravascular coagulation. J Thromb Haemost. 2019;17:1989–94.',
      'Levi M, Scully M. How I treat disseminated intravascular coagulation. Blood. 2018;131:845–54.',
    ],
  },
  coagliv: {
    crit: [
      'Izolovano produžen PT/INR uz normalan aPTT – faktor VII: antagonisti vitamina K, rani deficit vitamina K, bolest jetre, urođeni deficit FVII.',
      'Produženi i PT i aPTT – zajednički put (II, V, X, fibrinogen): teška bolest jetre, DIK, predoziranje VKA, direktni oralni antikoagulansi.',
      'Korekcija INR za 12–24 h posle vitamina K i.v. – deficit vitamina K; bez korekcije – poremećena sinteza (jetra).',
      'Kod ciroze INR ne odražava rizik krvarenja (rebalansirana hemostaza).',
    ],
    src: [
      'O’Leary JG, et al. AGA Clinical Practice Update: coagulation in cirrhosis. Gastroenterology. 2019;157:34–43.',
      'Kamal AH, Tefferi A, Pruthi RK. How to interpret and pursue an abnormal prothrombin time, activated partial thromboplastin time, and bleeding time in adults. Mayo Clin Proc. 2007;82:864–73.',
    ],
  },
  gout: {
    crit: [
      'Hiperurikemija: iznad granice zasićenja ~400 µmol/L (6,8 mg/dL), kada se stvaraju kristali mononatrijum-urata.',
      'Zlatni standard: kristali MSU u sinovijalnoj tečnosti (polarizaciona mikroskopija).',
      'ACR/EULAR 2015 klasifikacija: ulazni kriterijum ≥ 1 epizoda otoka/bola perifernog zgloba ili burze; ≥ 8 bodova = giht.',
      'Cilj terapije: < 360 µmol/L (< 6 mg/dL), a kod tofusa < 300 µmol/L (< 5 mg/dL). Tokom napada MK može biti normalna.',
    ],
    src: [
      'Neogi T, et al. 2015 Gout classification criteria: an ACR/EULAR collaborative initiative. Ann Rheum Dis. 2015;74:1789–98.',
      'Richette P, et al. 2016 updated EULAR evidence-based recommendations for the management of gout. Ann Rheum Dis. 2017;76:29–42.',
      'FitzGerald JD, et al. 2020 American College of Rheumatology guideline for the management of gout. Arthritis Care Res. 2020;72:744–60.',
    ],
  },
  malnut: {
    crit: [
      'GLIM: ≥ 1 fenotipski kriterijum (nenamerni gubitak telesne mase > 5 % za 6 meseci, nizak ITM, smanjena mišićna masa) + ≥ 1 etiološki (smanjen unos ili apsorpcija, zapaljenje/bolest).',
      'Albumin i prealbumin NISU markeri nutritivnog statusa – odražavaju zapaljenje (ASPEN).',
      'Skrining: NRS-2002 (bolnica), MUST, MNA (stariji).',
      'Refeeding sindrom: pad P, K i Mg posle početka ishrane – kod rizičnih početi postepeno.',
    ],
    src: [
      'Cederholm T, et al. GLIM criteria for the diagnosis of malnutrition. Clin Nutr. 2019;38:1–9.',
      'Evans DC, et al. The use of visceral proteins as nutrition markers: an ASPEN position paper. Nutr Clin Pract. 2021;36:22–8.',
      'Rubio-Tapia A, et al. ACG Clinical Guidelines: diagnosis and management of celiac disease. Am J Gastroenterol. 2023;118:59–76.',
    ],
  },
  myelo: {
    crit: [
      'IMWG: klonske plazma ćelije u srži ≥ 10 % (ili plazmocitom) + ≥ 1 događaj koji definiše mijelom.',
      'CRAB: Ca > 2,75 mmol/L (ili > 0,25 iznad GGN); kreatinin > 177 µmol/L ili klirens < 40 mL/min; Hb < 100 g/L (ili > 20 g/L ispod donje granice); osteolitičke lezije.',
      'SLiM biomarkeri: plazma ćelije ≥ 60 %, odnos slobodnih lakih lanaca ≥ 100, > 1 fokalna lezija na MR.',
      'Razlika ukupni proteini − albumin > 40 g/L („globulinski procep”) – indikacija za elektroforezu proteina.',
    ],
    src: [
      'Rajkumar SV, et al. International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol. 2014;15:e538–48.',
      'Dimopoulos MA, et al. Multiple myeloma: EHA-ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2021;32:309–22.',
    ],
  },
};
// opšti izvori za referentne opsege i pristup tumačenju
const LAB_GEN_SRC = [
  'Rifai N, Chiu RWK, Young I, Burnham CD, Wittwer CT, eds. Tietz Textbook of Laboratory Medicine. 7th ed. St. Louis: Elsevier; 2022.',
  'Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: evaluation of abnormal liver chemistries. Am J Gastroenterol. 2017;112:18–35.',
  'CLSI EP28-A3c. Defining, establishing, and verifying reference intervals in the clinical laboratory. Wayne, PA: CLSI; 2010.',
];
