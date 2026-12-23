/* Biohemija: kako analizator meri (fotometrija, krajnja tačka i kinetika, ISE direktna i indirektna, Jaffe i enzimski kreatinin, turbidimetrija i nefelometrija), enzimi i izoenzimi dublje (ALP, GGT, ALT/AST i P5P, CK, LD, holinesteraza), vežbaonica */
'use strict';

const SVG_ISE = `<svg viewBox="0 0 330 200" role="img" aria-label="Efekat isključenja elektrolita kod indirektnog ISE">
<text x="82" y="16" text-anchor="middle" class="sm b">normalna plazma</text><text x="248" y="16" text-anchor="middle" class="sm b">lipemija / paraprotein</text>
<rect x="32" y="26" width="100" height="120" rx="6" class="bx"/><rect x="32" y="26" width="100" height="112" rx="6" class="bxA"/><rect x="32" y="138" width="100" height="8" class="bxW"/>
<text x="82" y="84" text-anchor="middle" class="sm b">voda 93 %</text><text x="82" y="100" text-anchor="middle" class="sm">Na 151 u vodi</text><text x="140" y="146" class="sm">7 %</text>
<rect x="198" y="26" width="100" height="120" rx="6" class="bx"/><rect x="198" y="26" width="100" height="90" rx="6" class="bxA"/><rect x="198" y="116" width="100" height="30" class="bxW"/>
<text x="248" y="70" text-anchor="middle" class="sm b">voda 75 %</text><text x="248" y="86" text-anchor="middle" class="sm">Na 151 u vodi</text><text x="248" y="135" text-anchor="middle" class="sm">lipidi 25 %</text>
<text x="82" y="166" text-anchor="middle" class="sm">indirektni ISE: 140</text><text x="82" y="182" text-anchor="middle" class="sm">direktni ISE: 140</text>
<text x="248" y="166" text-anchor="middle" class="sm b">indirektni ISE: 113 ✗</text><text x="248" y="182" text-anchor="middle" class="sm">direktni ISE: 140 ✓</text></svg>`;

const F_KINM = LINE({ xmax: 10, ymax: 1.6, ymin: 0, xt: [0, 2, 4, 6, 8, 10], yt: [0.4, 0.8, 1.2, 1.6], xl: 'vreme (min)', yl: 'apsorbancija', al: 'Krajnja tačka i kinetičko merenje',
  vx: [[2, 'linearni deo'], [7, '']],
  s: [{ p: [[0, 0.1], [1, 0.42], [2, 0.74], [3, 0.98], [4, 1.14], [5, 1.24], [6, 1.29], [7, 1.31], [10, 1.32]], c: 'a', l: 'krajnja tačka', lx: 9.8, ly: 1.4 },
      { p: [[0, 1.5], [1, 1.38], [2, 1.26], [3, 1.14], [4, 1.02], [5, 0.9], [6, 0.78], [7, 0.66]], c: 'b', l: 'kinetika (NADH ↓)', lx: 7, ly: 0.48 }] });

/* ================= 1. KAKO ANALIZATOR MERI ================= */
addLesson({
  id: 'l_metode', m: 'bio', ic: '⚗️', min: 26,
  t: 'Kako analizator meri: fotometrija, ISE, enzimske metode i imunoturbidimetrija',
  d: 'Lamber-Berov zakon, krajnja tačka i kinetičko merenje, NADH na 340 nm, blank uzorka i bihromatsko čitanje, enzimi kao reagensi (glukoza-oksidaza, heksokinaza, Trinder), merenje aktivnosti enzima (IFCC, 37 °C, U/L i µkat/L), ISE – indirektni i direktni, efekat isključenja elektrolita i pseudohiponatremija, Jaffe i enzimski kreatinin, IDMS sledljivost, turbidimetrija i nefelometrija (proteini, CRP, laki lanci, prozona), elektroforeza i masena spektrometrija ukratko',
  uvod: 'Iza svakog broja na nalazu je <b>fizički signal</b>: promena boje, struja na elektrodi, zamućenje, svetlost. Kada se zna šta aparat zapravo meri, mnoge „misterije” postaju logične: zašto lipemija menja natrijum na jednom aparatu, a na gasnom analizatoru ne; zašto ketoni podižu kreatinin; zašto se ista CK aktivnost na 30 °C i 37 °C ne poklapa. Ova lekcija je mapa metoda koje se koriste u biohemijskoj laboratoriji.',
  pre: ['l_pre', 'l_hil'],
  cilj: ['objasniš Lamber-Berov zakon i razliku krajnje tačke i kinetike', 'razumeš kako se meri aktivnost enzima', 'razlikuješ direktni i indirektni ISE i prepoznaš pseudohiponatremiju', 'uporediš Jaffe i enzimski kreatinin', 'objasniš turbidimetriju, nefelometriju i prozonu'],
  rel: ['l_hil', 'l_na', 'l_bub', 'l_elfo', 'l_imuno', 'l_biot', 'l_metvez'],
  steps: [
    { k: 't', h: 'Fotometrija: boja kao broj', b: [
      ['<b>Lamber-Berov zakon</b>: apsorbancija A = ε · c · l (ε – molarni koeficijent apsorpcije, c – koncentracija, l – put svetlosti, obično 1 cm). Apsorbancija je srazmerna koncentraciji <b>samo u linearnom opsegu</b> – iznad njega aparat automatski razblažuje uzorak („rerun”).', '<b>Krajnja tačka</b>: reakcija se pusti do kraja, meri se konačna boja (npr. albumin sa bromkrezol-zelenim, ukupni proteini biuretom, holesterol). Osetljivija na boju uzorka – koristi se <b>blank uzorka</b> (uzorak + reagens bez ključne komponente).', '<b>Kinetičko merenje</b>: meri se <b>brzina promene</b> apsorbancije (ΔA/min) u linearnom delu reakcije – za enzimske aktivnosti (ALT, AST, CK, LD, ALP, GGT, amilaza) i za neke supstrate (kreatinin po Jaffeu, urea). Boja uzorka koja se ne menja tokom merenja manje smeta.', '<b>NADH/NADPH</b> apsorbuje na <b>340 nm</b>, a NAD⁺ ne – mnoge metode prate nastanak ili nestanak NADH (ALT, AST, LD, CK, glukoza-heksokinaza, urea, amonijak, bikarbonat). Ako je aktivnost enzima ogromna, NADH se potroši pre merenja → „<b>supstrat potrošen</b>” zastavica → razblaženje (inače lažno nizak rezultat).', '<b>Bihromatsko čitanje</b> (glavna + referentna talasna dužina) smanjuje uticaj zamućenja i boje.', 'Enzimi kao reagensi: <b>glukoza-oksidaza</b> (O₂ / peroksid), <b>heksokinaza</b> (referentna za glukozu), <b>Trinder</b> reakcija – peroksidaza + H₂O₂ + hromogen (holesterol, trigliceridi, mokraćna kiselina, enzimski kreatinin) – osetljiva na reduktore (vitamin C, NAC, metamizol).'] ],
      v: F_KINM,
      key: 'A = ε·c·l u linearnom opsegu. Krajnja tačka – konačna boja; kinetika – ΔA/min (enzimi). NADH na 340 nm; potrošen supstrat → razblaži.' },
    { k: 't', h: 'Aktivnost enzima: zavisi od uslova', b: [
      ['Enzim se ne meri kao masa, već kao <b>aktivnost</b>: koliko supstrata pretvori u jedinici vremena pod tačno određenim uslovima. <b>1 U</b> = 1 µmol/min; SI jedinica <b>katal</b> (mol/s): 1 U/L = <b>0,0167 µkat/L</b> (60 U/L ≈ 1 µkat/L).', 'Aktivnost zavisi od <b>temperature</b> (danas 37 °C), pH, supstrata, aktivatora i kofaktora. Zato su <b>IFCC referentne metode</b> standardizovale uslove – rezultati laboratorija koje ih koriste su uporedivi; stare metode (25 ili 30 °C, drugi puferi) daju druge brojeve i druge referentne opsege.', '<b>Kofaktor P5P</b> (piridoksal-5′-fosfat) za ALT i AST: IFCC metoda ga dodaje u reagens. Metode bez P5P daju <b>lažno nizak ALT/AST</b> kod pacijenata sa manjkom vitamina B6 (dijaliza, alkoholizam, pothranjenost, teški bolesnici) – ALT „normalan” uprkos oštećenju jetre.', '<b>CK</b> se aktivira N-acetilcisteinom (u reagensu – reaktivira SH grupe); adenilat-kinaza iz eritrocita smeta (hemoliza) – inhibitori u reagensu.', '<b>Masa enzima</b> (imunotest) meri se kada je potrebna specifičnost: CK-MB masa, koštana ALP, PSA, tripsinogen.'] ],
      key: '1 U/L = 0,0167 µkat/L. Aktivnost zavisi od uslova – IFCC, 37 °C. Bez P5P ALT/AST lažno nizak kod manjka B6.' },
    { k: 't', h: 'ISE: direktni i indirektni', b: [
      ['<b>Jon-selektivna elektroda</b> meri <b>aktivnost</b> jona (napon srazmeran logaritmu aktivnosti – Nernstova jednačina) u <b>vodenoj fazi</b> uzorka. Na⁺, K⁺, Cl⁻, Ca²⁺ (jonizovani), Li⁺, pH, pCO₂.', '<b>Indirektni ISE</b> (veliki biohemijski analizatori): uzorak se <b>razblaži</b> pre merenja; rezultat se preračunava na celu zapreminu plazme pod pretpostavkom da je <b>voda ~93 %</b> plazme. <b>Direktni ISE</b> (gasni analizatori, POCT, neki biohemijski): meri u nerazblaženom uzorku – rezultat je nezavisan od udela vode.', '<b>Efekat isključenja elektrolita</b>: kada lipidi ili proteini zauzmu veći deo zapremine (teška hipertrigliceridemija, holestaza sa lipoproteinom X, mijelom, IVIG), voda je manje od 93 %, pa indirektni ISE daje <b>lažno nizak Na</b> (i Cl, K) – <b>pseudohiponatremija</b> sa <b>normalnom osmolalnošću</b>. Direktni ISE i osmometar su ispravni. Obrnuto, kod vrlo <b>niskih proteina</b> (teški bolesnici, hipoalbuminemija) indirektni ISE može dati lažno visok Na.', 'Klinički značaj: lečenje „hiponatremije” koja ne postoji je opasno – kod lipemičnog seruma, poznatog mijeloma ili neslaganja sa osmolalnošću meriti Na na <b>gasnom analizatoru</b>. Razlika Na (direktni – indirektni) > ~4 mmol/L ukazuje na problem.', 'Za razliku od pseudohiponatremije, <b>hiperglikemija</b> daje <b>pravu (translokacionu) hiponatremiju</b> – voda izlazi iz ćelija; korekcija ~1,6–2,4 mmol/L Na na svakih 5,6 mmol/L glukoze iznad normale.'] ],
      v: SVG_ISE,
      key: 'Indirektni ISE razblažuje i pretpostavlja 93 % vode → lipemija/paraprotein = lažno nizak Na. Direktni ISE (gasni analizator) i osmolalnost su ispravni.' },
    { k: 't', h: 'Kreatinin: Jaffe ili enzimski', b: [
      ['<b>Jaffe</b> (1886): kreatinin + pikrat u alkalnoj sredini → narandžasti kompleks; kinetičko merenje (20–60 s) smanjuje uticaj sporih i brzih „pseudokreatinina”. <b>Nespecifičan</b>: <b>acetoacetat</b> (DKA), <b>cefalosporini</b> (cefoksitin, cefalotin), glukoza, piruvat, proteini daju lažno visoko; <b>bilirubin</b> lažno nisko. Mnoge Jaffe metode su „kompenzovane” (oduzimaju ~18–26 µmol/L zbog proteina) – kod dece i niskog kreatinina to unosi grešku.', '<b>Enzimski</b> (kreatininaza → kreatinaza → sarkozin-oksidaza → H₂O₂ → Trinder): specifičniji, bolji kod niskih vrednosti (deca, trudnice), manje smetnji od ketona i bilirubina, ali osetljiv na reduktore (<b>NAC, metamizol</b> – lažno nisko); <b>dobutamin</b> i dopamin opisani; skuplji.', '<b>IDMS sledljivost</b> (izotopska dilucija – masena spektrometrija, referentna metoda): sve metode treba da budu kalibrisane prema IDMS – samo tada važe <b>CKD-EPI</b> i druge eGFR jednačine.', 'Bez obzira na metodu, kreatinin zavisi od <b>mišićne mase</b> i unosa mesa, a neki lekovi blokiraju tubulsku sekreciju (trimetoprim, cimetidin, dolutegravir, kobicistat) → kreatinin raste bez pada GFR. Tada pomaže <b>cistatin C</b>.', 'Urea: ureaza → amonijak (NADH metoda ili elektroda); kontaminacija amonijakom smeta.'] ],
      key: 'Jaffe: ketoni i cefalosporini ↑, bilirubin ↓. Enzimski: specifičniji, ali NAC/metamizol ↓. IDMS kalibracija za eGFR.' },
    { k: 't', h: 'Turbidimetrija, nefelometrija i ostalo', b: [
      ['<b>Imunoturbidimetrija</b> meri <b>smanjenje propuštene svetlosti</b>, a <b>nefelometrija</b> <b>rasutu svetlost</b> pod uglom, kada antitela i antigen stvore komplekse (često uz lateks čestice): specifični proteini – CRP, IgG/IgA/IgM, C3/C4, haptoglobin, transferin, apo A1/B, Lp(a), ceruloplazmin, α1-antitripsin, slobodni laki lanci, cistatin C, albumin u urinu, HbA1c (neke metode).', '<b>Prozona (hook)</b> i kod ovih metoda: ogroman višak antigena (laki lanci kod mijeloma, CRP kod teške sepse, IgG) → kompleksi se ne formiraju → <b>lažno nizak</b>; aparati imaju proveru viška antigena, ali kod sumnje – razblažiti.', '<b>Lipemija</b> smeta svim optičkim metodama (rasipanje) – ultracentrifugiranje ili razblaženje; <b>Lp(a)</b> je metodski zavistan (izoforme različite veličine) – rezultat u nmol/L, ne u mg/dL kad god je moguće.', '<b>Elektroforeza</b> (kapilarna, gel) – razdvajanje po naelektrisanju (proteini, hemoglobini, izoenzimi); <b>HPLC</b> – hemoglobini, HbA1c, vitamini; <b>LC-MS/MS</b> – steroidi, vitamin D, lekovi, metaboliti, tireoglobulin kod anti-Tg; najveća specifičnost, bez antitela.', '<b>Osmometrija</b> (sniženje tačke mržnjenja) – merena osmolalnost; poređenje sa izračunatom daje osmolalni procep.'] ],
      key: 'Turbidimetrija (propuštena) i nefelometrija (rasuta svetlost) za specifične proteine; prozona → lažno nisko; LC-MS/MS bez antitela.' },
    { k: 'case', h: 'Slučaj: natrijum 118 kod pacijenta koji je dobro', b: 'Muškarac 46 godina, mlečno-beo serum, pankreatitis u anamnezi. Bez neuroloških simptoma.',
      lab: [['Na (indirektni ISE)', '118', 'mmol/L', '136–145', 'l'], ['Na (gasni analizator, direktni ISE)', '138', 'mmol/L', '', ''], ['Osmolalnost (merena)', '291', 'mOsm/kg', '275–295', ''], ['Trigliceridi', '62', 'mmol/L', '< 1,7', 'h'], ['Glukoza', '7,2', 'mmol/L', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Pseudohiponatremija – efekat isključenja elektrolita (indirektni ISE)', 'Hipertonična hiponatremija', 'SIADH', 'Hipotonična hiponatremija'], e: 'Direktni ISE i osmolalnost normalni. Hitno: trigliceridi > 11 – rizik pankreatitisa.' },
      ] },
    { k: 'case', h: 'Slučaj: kreatinin u ketoacidozi', b: 'Žena 22 godine, DKA. Kreatinin (Jaffe) 248 µmol/L; dan kasnije, posle rehidracije i nestanka ketona, 74 µmol/L.',
      lab: [['β-hidroksibutirat (prijem)', '7,9', 'mmol/L', '', 'h'], ['Kreatinin Jaffe (prijem)', '248', 'µmol/L', '45–90', 'h'], ['Kreatinin enzimski (isti uzorak)', '132', 'µmol/L', '', 'h'], ['Kreatinin (sutra)', '74', 'µmol/L', '', '']],
      qs: [
        { q: 'Objašnjenje?', o: ['Acetoacetat lažno podiže Jaffe kreatinin, uz deo prave prerenalne insuficijencije', 'Akutna tubulska nekroza', 'Rabdomioliza', 'Laboratorijska zamena uzorka'], e: 'Razlika metoda na istom uzorku; enzimski pokazuje stvarni (prerenalni) porast.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Indirektni ISE daje lažno nizak natrijum kod teške hipertrigliceridemije.', true, 'Efekat isključenja elektrolita.'],
      ['Aktivnost enzima ne zavisi od temperature merenja.', false, 'Standardizovano na 37 °C.'],
      ['60 U/L ≈ 1 µkat/L.', true, '1 U/L = 0,0167 µkat/L.'],
      ['Acetoacetat lažno snižava Jaffe kreatinin.', false, 'Povišava.'],
      ['Nefelometrija meri rasutu svetlost.', true, 'Turbidimetrija propuštenu.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'HIL; natrijum; bubreg; elektroforeza; imunotestovi; biotin i lekovi; vežbaonica.', to: ['l_hil', 'l_na', 'l_bub', 'l_elfo', 'l_imuno', 'l_biot', 'l_metvez'] },
    { k: 'sum', pts: ['A = ε·c·l; krajnja tačka i kinetika; NADH 340 nm; potrošen supstrat → razblaženje.', 'Aktivnost enzima: IFCC, 37 °C, P5P; 1 U/L = 0,0167 µkat/L.', 'Indirektni ISE + lipemija/paraprotein = pseudohiponatremija; direktni ISE je ispravan.', 'Jaffe: ketoni, cefalosporini ↑, bilirubin ↓; enzimski: NAC ↓; IDMS.', 'Turbidimetrija/nefelometrija – specifični proteini, prozona; LC-MS/MS bez antitela.'] },
  ],
  test: [
    { q: 'ALT 18 U/L kod alkoholičara sa ascitesom i AST 30, metoda bez P5P:', o: ['Moguće lažno nizak zbog manjka vitamina B6', 'Isključuje bolest jetre', 'Hemoliza', 'Makro-ALT'], e: 'IFCC metoda sa P5P.' },
    { q: 'Mijelom sa IgG 85 g/L, Na 124 (indirektni ISE), osmolalnost 290:', o: ['Pseudohiponatremija – meriti na gasnom analizatoru', 'SIADH', 'Hipotireoza', 'Diuretici'], e: 'Paraprotein zauzima zapreminu.' },
    { q: 'Za merenje aktivnosti CK aparat koristi:', o: ['Kinetičko merenje (ΔA/min)', 'Krajnju tačku', 'ISE', 'Nefelometriju'], e: 'Enzimska aktivnost.' },
  ],
});

/* ================= 2. ENZIMI I IZOENZIMI ================= */
addLesson({
  id: 'l_enzim2', m: 'bio', ic: '🧪', min: 24,
  t: 'Enzimi i izoenzimi dublje: ALP, GGT, ALT/AST, CK, LD i holinesteraza',
  d: 'Zašto enzimi izlaze u krv i koliko se zadržavaju, ALP – jetrena, koštana, placentarna, crevna (krvna grupa O i B, posle obroka), prolazna hiperfosfatazemija dece, hipofosfatazija; GGT – indukcija i alkohol; ALT/AST – citosolni i mitohondrijski AST, De Ritis; CK – CK-MM/MB/BB, makro-CK, aktivnost i masa; LD – izoenzimi i hemoliza; holinesteraza – sintetska funkcija jetre, organofosfati, sukcinilholin i dibukainski broj',
  uvod: 'Enzim u serumu je „poruka” iz ćelije: govori <b>koje tkivo</b> je oštećeno (raspodela po tkivima), <b>koliko</b> (količina) i <b>kada</b> (poluvreme u krvi). Izoenzimi – različiti oblici istog enzima iz različitih tkiva – daju dodatnu preciznost. Neki enzimi, naprotiv, rastu ne zbog oštećenja nego zbog <b>pojačane sinteze</b> (ALP, GGT), a neki padaju jer ih jetra ne stvara (holinesteraza).',
  pre: ['l_enz', 'l_metode'],
  cilj: ['objasniš mehanizme porasta enzima (oštećenje, indukcija, smanjeno uklanjanje)', 'odrediš poreklo povišene ALP', 'tumačiš ALT/AST i mitohondrijski AST', 'koristiš CK, CK-MB i LD i prepoznaš makro-CK', 'protumačiš holinesterazu i dibukainski broj'],
  rel: ['l_enz', 'l_bili', 'l_kost', 'l_srce', 'l_hetero', 'l_metode', 'l_metvez'],
  steps: [
    { k: 't', h: 'Zašto enzim raste i koliko ostaje', b: [
      ['Tri mehanizma: <b>oštećenje ćelije</b> (citosolni enzimi izlaze odmah – ALT, AST, LD, CK), <b>pojačana sinteza</b> (indukcija: ALP kod holestaze, GGT kod alkohola i lekova), <b>smanjeno uklanjanje</b> (makroenzimi, insuficijencija jetre za neke izoforme, prolazna hiperfosfatazemija dece).', '<b>Poluvreme u krvi</b> (orijentaciono): AST ~17 h, ALT ~47 h (zato ALT kasnije pada), CK ~15 h, LD1 ~4–5 dana (dugo ostaje), ALP ~3–7 dana, GGT ~7–10 dana (traje posle prestanka pijenja), holinesteraza ~10 dana.', 'Lokalizacija u ćeliji: ALT – samo citosol; <b>AST – citosol (~20 %) i mitohondrije (~80 %)</b>. Kada AST višestruko nadmaši ALT, oštećenje je dublje (mitohondrije): alkoholna bolest jetre (uz manjak P5P koji više snižava ALT), ciroza, ishemijski hepatitis rano, ili AST iz mišića/eritrocita.', 'Odnos AST/ALT (De Ritis): < 1 kod virusnog i masnog oštećenja; > 2 kod alkoholne bolesti; > 1 i kod ciroze bilo kog uzroka; vrlo visok AST uz CK ↑ – mišić.'] ],
      key: 'Oštećenje, indukcija, smanjeno uklanjanje. ALT dugo, AST kratko; LD1 i GGT danima. AST pretežno mitohondrijski.' },
    { k: 't', h: 'ALP: četiri izvora', b: [
      '<table class="mini"><tr><th>Izoenzim</th><th>Kada raste</th><th>Kako potvrditi</th></tr><tr><td><b>Jetrena</b></td><td>holestaza (intra/ekstrahepatična), infiltracija (metastaze, granulomi, amiloid), lekovi</td><td><b>GGT ↑</b> (i 5′-nukleotidaza), bilirubin</td></tr><tr><td><b>Koštana</b></td><td>rast (deca, adolescenti – i 3–5× iznad odraslih), Pedžetova bolest, osteomalacija/rahitis, hiperparatireoidizam, metastaze u kosti (osteoblastne – prostata), zarastanje preloma</td><td>GGT normalan; <b>koštana ALP</b> (imunotest) ↑, P1NP; Ca, PTH, vitamin D</td></tr><tr><td><b>Placentarna</b></td><td>III trimestar (do 2–3× gornje granice) – ALP nije marker holestaze u trudnoći; neki tumori (Regan izoenzim – germinativni, ovarijum)</td><td>termostabilna (ne inaktivira se na 56 °C)</td></tr><tr><td><b>Crevna</b></td><td>posle masnog obroka kod osoba krvne grupe <b>O i B (sekretori)</b>; ciroza; benigna porodična hiperfosfatazemija</td><td>uzorak natašte; elektroforeza</td></tr></table>',
      ['<b>Prolazna hiperfosfatazemija dece</b> (obično < 5 godina): ALP i do 10–30 puta iznad gornje granice, bez bolesti kostiju ili jetre, nestaje za 2–4 meseca – ne raditi invazivnu obradu.', '<b>Niska ALP</b>: <b>hipofosfatazija</b> (mutacija TNSALP – loša mineralizacija, prevremeni gubitak zuba, prelomi; visok vitamin B6/PLP i fosfoetanolamin – <b>ne davati bisfosfonate</b>), manjak cinka i magnezijuma, hipotireoza, teška anemija, Vilsonova bolest sa akutnom insuficijencijom jetre (ALP nizak, bilirubin visok), posle masivne transfuzije, <b>EDTA kontaminacija</b> (lažno).'] ],
      key: 'ALP + GGT ↑ = jetra; ALP ↑ + GGT normalan = kost (deca!), trudnoća, crevna (O/B posle jela). Niska ALP – hipofosfatazija, Vilson, Zn/Mg, EDTA.' },
    { k: 't', h: 'GGT i holinesteraza', b: [
      ['<b>GGT</b> (γ-glutamil-transferaza) – na membranama ćelija žučnih puteva, bubrega, pankreasa; u kosti je <b>nema</b> → služi da potvrdi jetreno poreklo ALP. Osetljiv, ali nespecifičan: <b>indukcija</b> alkoholom i lekovima (fenitoin, karbamazepin, fenobarbital, valproat), masna jetra, gojaznost, dijabetes, pušenje, srčana insuficijencija; nezavisni marker kardiovaskularnog rizika. Kod hroničnog pijenja ~2× i pada za 2–6 nedelja apstinencije (poluvreme ~2–3 nedelje kod indukcije). Za alkohol specifičniji: <b>CDT</b> (transferin sa manjkom ugljenih hidrata) i <b>PEth</b> (fosfatidiletanol).', '<b>Holinesteraza (pseudoholinesteraza, butirilholinesteraza)</b> – sintetiše je jetra:', ['<b>pad</b> = smanjena sinteza (ciroza, akutna insuficijencija jetre – prati se kao albumin, ali reaguje brže), pothranjenost, teška upala, trudnoća (blago);', '<b>trovanje organofosfatima i karbamatima</b> (insekticidi, nervni bojni otrovi): enzim se inhibira → aktivnost ↓↓ (eritrocitna acetilholinesteraza je specifičniji pokazatelj); praćenje oporavka;', '<b>osetljivost na sukcinilholin</b> (mišićni relaksans): nasledno <b>atipični enzim</b> ga sporo razgrađuje → <b>produžena apneja</b> posle anestezije. Test: aktivnost + <b>dibukainski broj</b> (% inhibicije dibukainom): normalan enzim ~<b>80 %</b>, heterozigot ~<b>60 %</b> (40–70), homozigot atipičan ~<b>20 %</b>. Ukupna aktivnost može biti normalna – zato je potreban dibukainski broj; testirati i rođake.'] ] ],
      key: 'GGT – jetra, ne kost; indukcija alkohol/lekovi. Holinesteraza ↓ – sinteza jetre, organofosfati. Dibukainski broj 80 / 60 / 20 – sukcinilholin.' },
    { k: 't', h: 'CK, CK-MB i LD', b: [
      ['<b>CK</b> – dimeri M i B: <b>CK-MM</b> (skeletni mišić ~98 %), <b>CK-MB</b> (miokard ~20–30 % CK, mišić 1–3 %), <b>CK-BB</b> (mozak, creva, prostata – retko u krvi). Mitohondrijska CK (makro-CK tip 2).', 'Ukupni CK zavisi od mišićne mase, rase (viši kod osoba afričkog porekla), napora (posle maratona i 10–20×), i.m. injekcija, padova, statina, hipotireoze; <b>rabdomioliza</b> > 5× (često > 5000 U/L) – rizik bubrega zbog mioglobina.', '<b>CK-MB</b>: danas zamenjen troponinom za infarkt. Metode: <b>aktivnost</b> (imunoinhibicija M podjedinice – meri sve što nije M, pa i CK-BB i makro-CK → lažno visoko; CK-MB > ~25–30 % ukupne CK je sumnjiv) i <b>masa</b> (imunotest – specifičnija). Indeks CK-MB/CK < 3 % uz visok CK govori za mišić.', '<b>LD</b> – tetrameri H i M, pet izoenzima: <b>LD1–LD2</b> (srce, eritrociti, bubreg), <b>LD3</b> (pluća, limfno tkivo, trombociti), <b>LD4–LD5</b> (jetra, skeletni mišić). Vrlo nespecifičan, ali koristan: <b>hemoliza</b> (in vivo – uz haptoglobin; in vitro – lažno visok), tumorska masa i promet ćelija (limfomi, germinativni tumori, leukemije, sindrom lize), <b>megaloblastna anemija</b> (LD ↑↑ – neefikasna eritropoeza), PCP pneumonija, mikroangiopatije (TTP – LD ↑↑). Uzorak hemolizovan → LD se ne izdaje.'] ],
      key: 'CK-MM mišić, CK-MB miokard (aktivnost vara – makro-CK, CK-BB). LD: hemoliza, tumori, megaloblastna, TTP.' },
    { k: 'case', h: 'Slučaj: ALP kod dečaka od 3 godine', b: 'Dečak, rutinske analize pred operaciju krajnika. Zdrav, raste normalno.',
      lab: [['ALP', '2840', 'U/L', '< 300 (uzrast)', 'h'], ['GGT', '11', 'U/L', '< 20', ''], ['ALT / bilirubin', 'normalni', '', '', ''], ['Ca / fosfat / PTH / vitamin D', 'normalni', '', '', ''], ['Posle 3 meseca', 'ALP 260 U/L', '', '', '']],
      qs: [
        { q: 'Dijagnoza?', o: ['Prolazna benigna hiperfosfatazemija dece', 'Rahitis', 'Bolest jetre', 'Tumor kosti'], e: 'Izolovana, bez kliničkih i biohemijskih znakova bolesti, spontano nestaje.' },
      ] },
    { k: 'case', h: 'Slučaj: pacijent se ne budi posle anestezije', b: 'Muškarac 29 godina, kratka operacija, dobio sukcinilholin; spontano disanje se vratilo tek posle 3 h.',
      lab: [['Holinesteraza (aktivnost)', '2100', 'U/L', '5300–12900', 'l'], ['Dibukainski broj', '21', '%', '~80', 'l'], ['Funkcija jetre', 'normalna', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Homozigotna atipična holinesteraza – izbegavati sukcinilholin i mivakurijum, testirati rođake', 'Ciroza', 'Trovanje organofosfatima', 'Heterozigot – bez značaja'], e: 'Dibukainski broj ~20 = homozigot.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['GGT je povišen kod koštanog porekla ALP.', false, 'GGT nema u kosti.'],
      ['Crevna ALP može porasti posle masnog obroka kod krvne grupe O i B.', true, 'Uzorak natašte.'],
      ['AST je pretežno mitohondrijski enzim.', true, '~80 %.'],
      ['CK-MB aktivnost veća od polovine ukupnog CK je tipična za infarkt.', false, 'Sumnja na makro-CK ili CK-BB.'],
      ['Dibukainski broj oko 20 % znači homozigotnu atipičnu holinesterazu.', true, 'Osetljivost na sukcinilholin.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Jetreni enzimi; bilirubin; kost; srčani markeri; makrokompleksi; metode; vežbaonica.', to: ['l_enz', 'l_bili', 'l_kost', 'l_srce', 'l_hetero', 'l_metode', 'l_metvez'] },
    { k: 'sum', pts: ['Enzimi rastu zbog oštećenja, indukcije ili sporog uklanjanja; poluvremena određuju dinamiku.', 'ALP: jetra (GGT ↑), kost, posteljica, creva (O/B, posle jela); prolazna dečja; niska – hipofosfatazija.', 'GGT – indukcija; holinesteraza – sinteza jetre, organofosfati, dibukainski broj.', 'AST mitohondrijski; De Ritis.', 'CK-MM/MB/BB; CK-MB aktivnost vara; LD – hemoliza, tumori, megaloblastna, TTP.'] },
  ],
  test: [
    { q: 'ALP 380, GGT 18, Ca nizak, vitamin D 15 nmol/L, PTH visok:', o: ['Osteomalacija (koštana ALP)', 'Holestaza', 'Crevna ALP', 'Trudnoća'], e: 'GGT normalan, profil manjka vitamina D.' },
    { q: 'Poljoprivrednik, mioza, bradikardija, hipersekrecija; holinesteraza 400 U/L:', o: ['Trovanje organofosfatima', 'Ciroza', 'Atipična holinesteraza', 'Hipotireoza'], e: 'Inhibicija enzima.' },
  ],
});

/* ================= 3. VEŽBAONICA ================= */
addLesson({
  id: 'l_metvez', m: 'bio', ic: '🧩', min: 15,
  t: 'Vežbaonica: metode i enzimi',
  d: '10 nalaza – pseudohiponatremija, potrošen supstrat, prozona, Jaffe i enzimski kreatinin, P5P, poreklo ALP, makro-CK, holinesteraza, LD',
  uvod: 'Za svaki nalaz: <b>1)</b> kojom metodom je meren; <b>2)</b> šta metoda „ne vidi” ili šta joj smeta; <b>3)</b> šta bi rešilo nedoumicu.',
  pre: ['l_metode', 'l_enzim2'],
  cilj: ['povežeš metodu merenja sa greškom i tumačenjem'],
  rel: ['l_metode', 'l_enzim2', 'l_intvez', 'l_elvez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Na (indirektni ISE)', '126 mmol/L', '', 'l'], ['Na (gasni analizator)', '139 mmol/L', '', ''], ['Ukupni proteini', '118 g/L', '64–83', 'h']]) + 'Tumačenje?', o: ['Pseudohiponatremija zbog paraproteina', 'SIADH', 'Hiperglikemija', 'Greška gasnog analizatora'], e: 'Elektrolitno isključenje.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['AST', '42 U/L (zastavica: supstrat potrošen)', '', ''], ['Pacijent', 'teška rabdomioliza, CK 85 000', '', 'h']]) + 'Šta uraditi?', o: ['Razblažiti uzorak i ponoviti – rezultat je lažno nizak', 'Izdati 42', 'Hemoliza', 'Biotin'], e: 'NADH potrošen pre merenja.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['Mijelom', '', '', ''], ['Slobodni laki lanci kapa (nerazblaženo)', '48 mg/L', '', 'h'], ['Kapa posle razblaženja 1 : 100', '6200 mg/L', '', 'h']]) + 'Fenomen?', o: ['Prozona (višak antigena) u nefelometriji', 'Biotin', 'Heterofilna antitela', 'Makrokompleks'], e: 'Razblaženje.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['Pacijent na cefoksitinu', '', '', ''], ['Kreatinin Jaffe', '186 µmol/L', '', 'h'], ['Kreatinin enzimski', '88 µmol/L', '', ''], ['Urea, diureza', 'normalni', '', '']]) + 'Tumačenje?', o: ['Lažno visok Jaffe zbog cefalosporina', 'Akutna bubrežna insuficijencija', 'Greška enzimske metode', 'Rabdomioliza'], e: 'Nespecifičnost Jaffe reakcije.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['ALP', '420 U/L', '', 'h'], ['GGT', '386 U/L', '', 'h'], ['Bilirubin', '28 µmol/L', '', 'h']]) + 'Poreklo ALP?', o: ['Jetra (holestaza)', 'Kost', 'Posteljica', 'Crevna'], e: 'GGT prati ALP.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['ALP', '210 U/L (ponavljano 160 natašte)', '', 'h'], ['GGT', '16 U/L', '', ''], ['Krvna grupa', '0', '', ''], ['Uzorak', 'posle masnog doručka', '', '']]) + 'Tumačenje?', o: ['Crevna ALP posle obroka – ponoviti natašte', 'Pedžetova bolest', 'Holestaza', 'Metastaze'], e: 'Krvna grupa O, sekretor.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['ALP', '28 U/L', '40–130', 'l'], ['Ponavljani prelomi', 'da', '', ''], ['Vitamin B6 (PLP)', 'visok', '', 'h'], ['Planiran bisfosfonat', '', '', '']]) + 'Šta je važno?', o: ['Hipofosfatazija – bisfosfonati kontraindikovani', 'Osteoporoza – bisfosfonat', 'Hiperparatireoidizam', 'EDTA'], e: 'Niska ALP uz prelome.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['CK', '380 U/L', '', 'h'], ['CK-MB aktivnost', '210 U/L', '', 'h'], ['CK-MB masa', '3 µg/L', '< 5', ''], ['Troponin', 'normalan', '', '']]) + 'Tumačenje?', o: ['Makro-CK (ili CK-BB) – lažna CK-MB aktivnost', 'Infarkt', 'Rabdomioliza', 'Miokarditis'], e: 'CK-MB > 50 % ukupnog CK.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['Holinesteraza', '1900 U/L', '5300–12900', 'l'], ['Albumin', '24 g/L', '35–52', 'l'], ['INR', '1,9', '', 'h'], ['Dibukainski broj', '79 %', '', '']]) + 'Tumačenje?', o: ['Smanjena sinteza u jetri (ciroza)', 'Atipični enzim', 'Organofosfati', 'Normalno'], e: 'Normalan dibukainski broj, niska sinteza.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['LD', '3400 U/L', '< 250', 'h'], ['MCV', '118 fL', '', 'h'], ['Bilirubin (indir.)', '38 µmol/L', '', 'h'], ['Haptoglobin', 'nizak', '', 'l'], ['Retikulociti', 'niski', '', 'l']]) + 'Uzrok?', o: ['Megaloblastna anemija – neefikasna eritropoeza (B12/folat)', 'Infarkt', 'Hepatitis', 'Hemoliza in vitro'], e: 'LD ↑↑ uz makrocitozu i niske retikulocite.' },
    { k: 'sum', pts: ['Indirektni ISE + paraprotein/lipemija = pseudohiponatremija.', 'Potrošen supstrat i prozona → lažno nisko → razblaži.', 'Jaffe: cefalosporini i ketoni ↑; enzimski: NAC ↓.', 'ALP: GGT razlikuje jetru; crevna posle jela; niska – hipofosfatazija.', 'CK-MB aktivnost vara; holinesteraza i dibukainski broj; LD ↑↑ kod megaloblastne.'] },
  ],
  test: [
    { q: 'Najbolji način da se proveri pseudohiponatremija:', o: ['Na direktnim ISE (gasni analizator) i merena osmolalnost', 'Ponoviti indirektni ISE', 'Meriti Na u urinu', 'Razblažiti uzorak'], e: 'Nezavisno od vode.' },
    { q: 'Enzim koji potvrđuje jetreno poreklo povišene ALP:', o: ['GGT', 'CK', 'LD', 'Amilaza'], e: 'Nema ga u kosti.' },
  ],
});

(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id); if (i < 0 || LES.findIndex((l) => l.id === after) < 0) return; const [x] = LES.splice(i, 1); LES.splice(LES.findIndex((l) => l.id === after) + 1, 0, x); };
  mv('l_enzim2', 'l_enz'); mv('l_metode', 'l_pank'); mv('l_metvez', 'l_metode');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_enz', ['l_enzim2']); add('l_na', ['l_metode']); add('l_bub', ['l_metode']); add('l_kost', ['l_enzim2']); add('l_srce', ['l_enzim2']); add('l_hil', ['l_metode']); add('l_elfo', ['l_metode']);
})();
