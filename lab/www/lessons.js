/* Lekcije – kratko, strukturisano gradivo za laboratorijsku dijagnostiku, sa proverom znanja (pitanja iz MCQ).
 * Sadržaj je statičan i pisan ručno; b = blokovi: [naslov, pasus ili niz stavki]. */
'use strict';
const LES_CH = {}; // poglavlja: les1–4.js
const LESSONS = [
  { id: 'l_kks', t: 'Krvna slika – kako je čitati', a: 'Hematologija', min: 6, s: ['leuko', 'neutrop', 'pancito'], q: ['h7', 'h8', 'h12', 'h13'],
    uvod: 'Krvna slika nije spisak brojeva, već tri loze (eritrociti, leukociti, trombociti) koje se čitaju zajedno. Prvo pitanje uvek glasi: da li je pogođena jedna loza ili više njih?',
    b: [
      ['Redosled čitanja', ['<b>1. Hemoglobin</b> – ima li anemije ili eritrocitoze?', '<b>2. MCV i RDW</b> – kakvi su eritrociti (mali, normalni, veliki; jednaki ili raznoliki)?', '<b>3. Leukociti – APSOLUTNI brojevi</b> po vrstama, ne procenti.', '<b>4. Trombociti</b> – broj, a kod odstupanja i razmaz (agregati?).', '<b>5. Razmaz</b> kada aparat prijavi alarm ili nalaz ne odgovara klinici.']],
      ['Zašto apsolutni brojevi', 'Limfociti 60 % uz leukocite 3,0 znače 1,8 ×10⁹/L – normalno. Prava limfocitoza ili neutropenija se vidi samo iz apsolutnog broja (leukociti × procenat).'],
      ['Jedna ili više loza', ['<b>Jedna loza</b> – obično periferni uzrok: krvarenje, manjak gvožđa, infekcija, imunska trombocitopenija.', '<b>Dve ili tri loze (citopenije)</b> – misli na koštanu srž (aplazija, infiltracija, mijelodisplazija, B12), slezinu (hipersplenizam) ili sistemsku bolest (sepsa, DIK, HIV).', '<b>Mnogo ćelija u više loza</b> – mijeloproliferativna neoplazma.']],
      ['Leukocitoza – reaktivna ili maligna?', ['Reaktivna: neutrofilija sa „skretanjem ulevo” (štapići), toksične granulacije, Döhleova telašca, visok CRP.', 'Hronična mijeloidna leukemija: ceo spektar mladih granulocita, BAZOFILIJA, splenomegalija → BCR-ABL1.', 'Blasti u krvi su uvek hitni.']],
    ],
    zap: ['Uvek apsolutni brojevi leukocita.', 'Citopenija u dve ili tri loze → razmisli o koštanoj srži.', 'Bazofilija uz leukocitozu nije infekcija – misli na HML.'],
    zam: ['Pseudotrombocitopenija (agregati u EDTA) – proveriti razmaz i citratnu epruvetu.', 'Normalna vrednost za odrasle nije normalna za dete (limfociti dominiraju do 4–6 godina).', 'Benigna etnička neutropenija – nije bolest.'] },
  { id: 'l_anem', t: 'Anemije – pristup prema MCV i retikulocitima', a: 'Hematologija', min: 7, s: ['anemija', 'b12', 'hemoliza'], q: ['h2', 'h14', 'h11', 'h6'],
    uvod: 'Anemija je znak, a ne dijagnoza. Dva broja vode do uzroka: MCV (kakvi su eritrociti) i retikulociti (da li srž odgovara).',
    b: [
      ['Korak 1 – retikulociti', ['<b>Visoki</b> (indeks > 2 %): srž radi – eritrociti se gube (krvarenje) ili razaraju (hemoliza).', '<b>Niski</b>: srž ne proizvodi dovoljno – manjak gradiva (gvožđe, B12, folat), bolest srži, bubreg (EPO), upala.']],
      ['Korak 2 – MCV', ['<b>Mikrocitna (< 80 fL)</b>: manjak gvožđa, talasemija, anemija hronične bolesti (kasno), sideroblastna.', '<b>Normocitna</b>: akutno krvarenje, hemoliza, bubrežna slabost, upala, rani manjak gvožđa, bolest srži.', '<b>Makrocitna (> 100 fL)</b>: B12/folat (megaloblastna), alkohol, jetra, hipotireoza, lekovi (metotreksat, hidroksiurea), MDS, retikulocitoza.']],
      ['Megaloblastna anemija', 'Visok MCV, niski retikulociti, ali visok LDH i indirektni bilirubin – ćelije umiru još u srži (neefikasna eritropoeza). U razmazu hipersegmentisani neutrofili i makroovalociti. Kod graničnog B12 meri se metilmalonska kiselina.'],
      ['Mikrocitoza – gvožđe ili talasemija?', 'Manjak gvožđa: nizak feritin, visok RDW, malo eritrocita. Talasemija: normalan feritin, MNOGO malih eritrocita (Mentzer MCV/Er < 13), normalan RDW; potvrda HbA₂ (β) ili genetika (α).'],
    ],
    zap: ['Retikulociti odvajaju „gubitak” od „proizvodnje”.', 'Visok LDH ne znači uvek hemolizu – i megaloblastna anemija ga podiže.', 'Kod muškarca i žene u menopauzi manjak gvožđa = traži krvarenje iz digestivnog trakta.'],
    zam: ['Mešovita anemija (gvožđe + B12) može imati NORMALAN MCV, ali visok RDW.', 'Transfuzija pre uzimanja uzoraka briše tragove (B12, feritin, elektroforeza).', 'Folna kiselina „popravi” krvnu sliku kod manjka B12, ali neurološko oštećenje napreduje.'] },
  { id: 'l_fe', t: 'Gvožđe – feritin, saturacija i upala', a: 'Hematologija', min: 5, s: ['gvozdje', 'feritin', 'feterap'], q: ['h1', 'h10', 'h15'],
    uvod: 'Feritin je najbolji pojedinačni test za zalihe gvožđa, ali je i reaktant akutne faze. Zato se uvek čita uz CRP i saturaciju transferina.',
    b: [
      ['Šta koji test meri', ['<b>Feritin</b> – zalihe (nizak = sigurno manjak; visok = zalihe ILI upala, jetra, alkohol).', '<b>Serumsko gvožđe</b> – menja se tokom dana i posle obroka; samo za sebe malo vredi.', '<b>Transferin / TIBC</b> – raste kod manjka gvožđa, pada kod upale.', '<b>Saturacija transferina (TSAT)</b> – koliko gvožđa je dostupno za eritropoezu; < 20 % = malo, > 45 % = sumnja na preopterećenje.']],
      ['Tri obrasca', ['<b>Manjak gvožđa</b>: feritin < 30, TSAT < 20 %, TIBC visok.', '<b>Anemija hronične bolesti</b>: feritin normalan ili visok, TSAT nizak, TIBC nizak (hepcidin „zaključava” gvožđe).', '<b>Preopterećenje (hemohromatoza)</b>: feritin visok I TSAT > 45 % → HFE.']],
      ['Upala + manjak gvožđa', 'Kod upale feritin < 100 µg/L već sugeriše manjak, posebno uz TSAT < 20 %. Pomaže solubilni transferinski receptor (raste samo kod pravog manjka).'],
    ],
    zap: ['Nizak feritin je uvek manjak gvožđa.', 'Visok feritin sa NORMALNOM saturacijom najčešće nije hemohromatoza (upala, masna jetra, alkohol).', 'Uspeh terapije: retikulociti rastu za 7–10 dana, Hb za 10–20 g/L za 2–4 nedelje.'],
    zam: ['Serumsko gvožđe uzeto posle tablete gvožđa je lažno visoko.', 'Feritin u trudnoći fiziološki pada – granica je < 30.'] },
  { id: 'l_hemol', t: 'Hemoliza – kako je dokazati i naći uzrok', a: 'Hematologija', min: 6, s: ['hemoliza', 'razer'], q: ['h3', 'h4', 'b6'],
    uvod: 'Hemoliza je prerano razaranje eritrocita. Prvo se dokazuje da hemoliza postoji, a zatim se traži mehanizam.',
    b: [
      ['Dokaz hemolize', ['LDH ↑ (izlazi iz eritrocita)', 'Haptoglobin ↓ (vezuje slobodan hemoglobin i uklanja se)', 'Indirektni bilirubin ↑', 'Retikulociti ↑ (srž nadoknađuje)']],
      ['Gde se razaraju', ['<b>Intravaskularno</b> (u krvnim sudovima): haptoglobin nemerljiv, hemoglobinurija, hemosiderin u urinu, ružičasta plazma – transfuzijska reakcija, PNH, G6PD, mikroangiopatija.', '<b>Ekstravaskularno</b> (slezina, jetra): žutica, splenomegalija – sferocitoza, topla AIHA.']],
      ['Ključni testovi za uzrok', ['<b>Direktni Coombs (DAT)</b>: pozitivan = imunska hemoliza (IgG – topla AIHA, C3 – hladni aglutinini, lekovi, transfuzija).', '<b>Razmaz</b>: šistociti (TTP, HUS, DIK, zalisci), sferociti (AIHA, nasledna sferocitoza), „ugrizene” ćelije (G6PD), paraziti (malarija).', 'Po potrebi: G6PD (posle 2–3 meseca), EMA test za sferocitozu, flow citometrija za PNH.']],
    ],
    zap: ['Šistociti + trombocitopenija = hitno (TTP/HUS) dok se ne dokaže suprotno.', 'Haptoglobin je reaktant akutne faze – kod upale može biti „normalan” i pored hemolize.'],
    zam: ['Hemoliza IN VITRO (loše vađenje) podiže K i LDH, ali NE snižava haptoglobin i ne daje retikulocitozu.', 'G6PD odmah posle krize može biti lažno normalan.'] },
  { id: 'l_koag', t: 'Koagulacija – PT, aPTT i test mešanja', a: 'Hemostaza', min: 7, s: ['kaskada', 'ptaptt', 'krvarenje'], q: ['k1', 'k2', 'k3', 'k6', 'k8'],
    uvod: 'PT i aPTT su laboratorijski putevi, ne opis zgrušavanja u telu. Ipak, odlično pokazuju koji faktori nedostaju ili šta ih koči.',
    b: [
      ['Šta meri koji test', ['<b>PT (INR)</b> – spoljašnji put: faktor VII (+ zajednički X, V, II, fibrinogen). Varfarin, vitamin K, jetra.', '<b>aPTT</b> – unutrašnji put: XII, XI, IX, VIII (+ zajednički). Heparin, hemofilije, lupusni antikoagulans.', '<b>Trombinsko vreme</b> – fibrinogen i inhibitori trombina (heparin, dabigatran).', '<b>Fibrinogen, D-dimer, trombociti</b> – za DIK.']],
      ['Test mešanja', 'Plazma pacijenta se pomeša 1:1 sa normalnom. Ako se produženo vreme KORIGUJE – nedostaje faktor. Ako se NE koriguje – postoji inhibitor (lupusni antikoagulans, antitela na faktor VIII, heparin).'],
      ['Tipični obrasci', ['PT ↑, aPTT N: manjak vitamina K (rano), varfarin, rana bolest jetre, manjak VII.', 'PT N, aPTT ↑: hemofilija A/B, fon Vilebrand, heparin, lupusni antikoagulans, manjak XII (ne krvari!).', 'Oba ↑: DIK, teška bolest jetre, predoziranje varfarinom, manjak X, V, II ili fibrinogena.', 'Oba N, a krvari: trombociti (broj/funkcija), fon Vilebrand, manjak XIII, krhki krvni sudovi.']],
    ],
    zap: ['Produžen aPTT bez krvarenja – često manjak XII ili lupusni antikoagulans.', 'TTP ima normalne PT i aPTT; DIK ih produžava.'],
    zam: ['Nedovoljno napunjena citratna epruveta lažno produžava vremena.', 'Visok hematokrit (> 0,55) daje premalo plazme za citrat → lažno produženje.', 'Uzorak iz katetera sa heparinom.'] },
  { id: 'l_tromb', t: 'Tromboza – D-dimer, trombofilija i antikoagulansi', a: 'Hemostaza', min: 6, s: ['ddimer', 'trombof', 'antikoag'], q: ['k4', 'k5', 'k7', 'h5'],
    uvod: 'Kod sumnje na trombozu laboratorija najviše pomaže da je ISKLJUČI. Pozitivan nalaz retko sam postavlja dijagnozu.',
    b: [
      ['D-dimer', ['Visoka osetljivost, niska specifičnost.', 'Koristi se SAMO uz nisku ili umerenu kliničku verovatnoću (Wells, Geneva): negativan → tromboza isključena.', 'Raste sa godinama (granica posle 50: godine × 10 µg/L), u trudnoći, kod upale, karcinoma, posle operacije.']],
      ['Heparinom izazvana trombocitopenija (HIT)', 'Pad trombocita > 50 % 5–10. dana heparina, sa trombozom. Prekinuti SVAKI heparin, dati argatroban ili fondaparinuks; ne davati trombocite. Potvrda: anti-PF4/heparin i funkcionalni test.'],
      ['Testiranje trombofilije', 'Ne u akutnoj trombozi i ne tokom antikoagulacije (lažno niski proteini C, S, antitrombin). Genetski testovi (faktor V Leiden, protrombin G20210A) mogu bilo kad. Rezultat retko menja lečenje.'],
    ],
    zap: ['Negativan D-dimer + niska verovatnoća = nema snimanja.', 'Kod HIT-a i niskomolekularni heparin je zabranjen.'],
    zam: ['DOAK lekovi lažno pozitivni za lupusni antikoagulans.', 'Varfarin snižava proteine C i S.'] },
  { id: 'l_jetra', t: 'Jetrene probe – obrasci oštećenja', a: 'Jetra', min: 7, s: ['hepatogram', 'zutica', 'ciroza'], q: ['j1', 'j2', 'j3', 'j4', 'j8'],
    uvod: '„Jetrene probe” su tri različite stvari: oštećenje ćelija (ALT, AST), zastoj žuči (ALP, GGT, bilirubin) i funkcija jetre (INR, albumin, bilirubin).',
    b: [
      ['Obrazac', ['<b>Hepatocelularni</b>: ALT i AST dominiraju (R odnos > 5).', '<b>Holestatski</b>: ALP i GGT dominiraju (R < 2) → ultrazvuk: proširena žučna stabla (opstrukcija) ili ne (PBC, PSC, lekovi, infiltracija).', '<b>Mešoviti</b>: R 2–5. R = (ALT/gornja granica) / (ALP/gornja granica).']],
      ['Visina transaminaza', ['> 1000 U/L: virusni hepatitis, lekovi (paracetamol), ishemija („šok jetra”), akutna opstrukcija kamenom (kratko).', '< 300 i AST/ALT > 2: alkohol.', 'Blago povišene, ALT > AST: masna jetra, hronični hepatitis B/C, celijakija, hemohromatoza, Vilson.']],
      ['Odakle je ALP', 'ALP sa povišenim GGT = jetra. ALP sa normalnim GGT = kost (rast kod dece, Paget, metastaze), posteljica u trudnoći.'],
      ['Funkcija', 'INR se menja za sate (faktori sa kratkim poluživotom) – najbolji pokazatelj u akutnom oštećenju. Albumin pada sporo (poluživot ~20 dana).'],
    ],
    zap: ['Izolovan indirektni bilirubin sa normalnim enzimima i krvnom slikom = Žilber.', 'ALT > 150 u ranom pankreatitisu sugeriše kamen.'],
    zam: ['Posle napora AST i CK rastu iz mišića – AST nije specifičan za jetru.', 'Makro-AST: visok AST bez bolesti.'] },
  { id: 'l_sero', t: 'Serologija – IgM, IgG, aviditet i hepatitis B', a: 'Serologija', min: 7, s: ['imodg', 'hbvser', 'ebvser', 'hivser'], q: ['j5', 'j6', 'z4', 'z5', 'z6', 'z7'],
    uvod: 'Serologija priča priču u vremenu: kada se pojavljuje koje antitelo i koliko dugo traje. Jedan nalaz je „slika” – tumači se prema fazi bolesti.',
    b: [
      ['Opšta pravila', ['<b>IgM</b> – rani odgovor; može trajati mesecima i biti lažno pozitivan (unakrsno, reumatoidni faktor).', '<b>IgG</b> – kasniji, traje godinama; znak preležane infekcije ili imuniteta.', '<b>Aviditet IgG</b> – nizak = sveža infekcija (poslednjih ~3–4 meseca); visok isključuje skorašnju infekciju.', '<b>Serokonverzija</b> (negativan → pozitivan) ili 4× porast titra u parnim uzorcima dokazuje akutnu infekciju.']],
      ['Hepatitis B', ['<b>HBsAg</b> – virus je prisutan (akutno ili hronično > 6 meseci).', '<b>anti-HBs</b> – imunitet (vakcina ili preležana).', '<b>anti-HBc</b> – SAMO posle prirodne infekcije (IgM = akutna).', '<b>HBeAg / HBV DNK</b> – replikacija i infektivnost.', 'Primer: samo anti-HBs = vakcinisan; anti-HBc + anti-HBs = preležano; samo anti-HBc IgM = „prozor”.']],
      ['„Prozor” infekcije', 'Period posle zaražavanja kada test još nije pozitivan. HIV test 4. generacije sigurno isključuje infekciju tek posle ~6 nedelja.'],
    ],
    zap: ['anti-HBc razlikuje preležanu infekciju od vakcine.', 'Kod EBV-a: EBNA antitela nastaju kasno – njihovo odsustvo uz VCA IgM = akutno.'],
    zam: ['Posle transfuzije i i.v. imunoglobulina antitela mogu biti pasivno preneta.', 'Imunosuprimirani možda ne stvaraju antitela – tada PCR.'] },
  { id: 'l_bub', t: 'Bubrežna funkcija – kreatinin, eGFR i AKI', a: 'Bubrezi', min: 7, s: ['aki', 'hbb', 'proteinur'], q: ['b1', 'b2', 'b3', 'b4', 'x5'],
    uvod: 'Kreatinin je pokazatelj GFR-a, ali zavisi od mišića, ishrane i lekova. Bubreg se procenjuje kroz eGFR, albuminuriju i dinamiku.',
    b: [
      ['eGFR i albuminurija', 'Hronična bolest bubrega (KDIGO) se klasifikuje po eGFR (G1–G5) i odnosu albumin/kreatinin u urinu (A1 < 3, A2 3–30, A3 > 30 mg/mmol). Albuminurija je rani znak oštećenja (dijabetes, hipertenzija) i jak prediktor rizika.'],
      ['Kada kreatinin vara', ['Mnogo mišića, kreatin, kuvano meso → kreatinin ↑ (GFR precenjen kao loš).', 'Starost, amputacija, pothranjenost → kreatinin ↓ (GFR precenjen kao dobar).', 'Trimetoprim, cimetidin → koče sekreciju (kreatinin ↑, GFR isti).', 'Tada pomaže cistatin C.']],
      ['Akutno oštećenje bubrega', ['<b>Prerenalno</b>: hipovolemija, srčana slabost – FeNa < 1 %, koncentrovan urin, uredan sediment, odnos urea/kreatinin visok.', '<b>Renalno</b> (ATN, nefritis): FeNa > 2 %, smeđi zrnasti cilindri (ATN), eritrocitni cilindri (glomerulonefritis), leukocitni (intersticijski nefritis).', '<b>Postrenalno</b>: opstrukcija – ultrazvuk (hidronefroza).']],
      ['Proteinurija', 'Nefrotski: > 3,5 g/dan, hipoalbuminemija, edemi, hiperlipidemija. Nefritični: hematurija sa eritrocitnim cilindrima, hipertenzija, pad GFR.'],
    ],
    zap: ['Na diureticima koristi FeUrea (< 35 % = prerenalno) umesto FeNa.', 'Kreatinin kasni za padom GFR-a 24–48 h.'],
    zam: ['„Normalan” kreatinin kod starije mršave žene može značiti GFR 40.', 'U trudnoći je kreatinin normalno nizak – 80 µmol/L je povišen.'] },
  { id: 'l_urin', t: 'Pregled urina – traka i sediment', a: 'Urin', min: 7, s: ['utraka', 'used', 'uhemat', 'ucil'], q: ['b5', 'b6', 'b8', 'b12', 'b11'],
    uvod: 'Traka je hemijski skrining, sediment je mikroskopska potvrda. Vrednost dobijaju tek zajedno i uz kliničku sliku.',
    b: [
      ['Traka – šta stvarno meri', ['<b>Krv</b> – hem (eritrociti, hemoglobin, mioglobin) → uvek pogledati sediment.', '<b>Proteini</b> – uglavnom albumin; ne vidi lake lance (za to sulfosalicilna kiselina, imunofiksacija).', '<b>Nitriti</b> – samo bakterije koje redukuju nitrate i posle ~4 h u bešici.', '<b>Leukocitna esteraza</b> – leukociti (i raspadnuti).', '<b>Glukoza, ketoni, bilirubin, urobilinogen, pH, specifična težina</b>.']],
      ['Sediment – šta otkriva poreklo', ['Dismorfni eritrociti, akantociti, eritrocitni cilindri → glomerul.', 'Eumorfni eritrociti → donji urinarni trakt (kamen, tumor, infekcija).', 'Leukocitni cilindri → pijelonefritis ili intersticijski nefritis.', 'Smeđi zrnasti cilindri → akutna tubulska nekroza.', 'Masna tela, „malteški krst” → nefrotski sindrom.']],
      ['Kristali', 'Najčešće bez značaja (zavise od pH i temperature). Patološki: cistin (šestougaoni), mnogo Ca-oksalata uz bubrežnu slabost (etilen-glikol), lekovi, tirozin/leucin (teška bolest jetre).'],
    ],
    zap: ['Traka + na krv, a sediment bez eritrocita → hemoglobin ili mioglobin.', 'Vitamin C daje lažno negativne nalaze za krv, glukozu, nitrite i bilirubin.'],
    zam: ['Razblažen urin (niska specifična težina) „sakriva” proteine i ćelije.', 'Urin koji stoji > 2 h: bakterije se množe, ćelije i cilindri se raspadaju, pH raste.'] },
  { id: 'l_na', t: 'Natrijum i voda – hiponatremija bez straha', a: 'Elektroliti', min: 7, s: ['hipona', 'hipern', 'usgk'], q: ['e1', 'e2', 'e11'],
    uvod: 'Natrijum u serumu govori o VODI, ne o količini soli u telu. Hiponatremija znači relativni višak vode.',
    b: [
      ['Algoritam hiponatremije', ['<b>1. Osmolalnost seruma</b>: normalna = pseudohiponatremija (lipidi, paraproteini); visoka = translokacija (glukoza, manitol); NISKA = prava hipotona hiponatremija.', '<b>2. Osmolalnost urina</b>: < 100 = bubreg izlučuje vodu (polidipsija, „čaj i tost”, pivo); > 100 = ADH deluje.', '<b>3. Na u urinu i volumen</b>: < 30 = hipovolemija, srčana slabost, ciroza; > 30 = SIADH, diuretici, adrenalna insuficijencija, hipotireoza, gubitak soli bubregom.']],
      ['SIADH', 'Euvolemija, hipotona hiponatremija, urin neadekvatno koncentrovan, Na u urinu > 30, normalni TSH i kortizol. Uzroci: pluća, mozak, lekovi (SSRI, karbamazepin, tiazidi), bol, mučnina, posle operacije.'],
      ['Brzina korekcije', 'Hronična hiponatremija: ne više od 8–10 mmol/L u 24 h (osmotska demijelinizacija). Teški simptomi (konvulzije, koma): hipertoni NaCl do porasta od 4–6 mmol/L.'],
      ['Hipernatremija', 'Manjak vode: nema pristupa vodi (stari, bebe), gubitak (proliv, znojenje), diabetes insipidus (urin razblažen uprkos visokom Na).'],
    ],
    zap: ['Uvek prvo osmolalnost seruma.', 'Korigovani Na kod hiperglikemije: + 0,3 × (glukoza − 5,5).'],
    zam: ['Pseudohiponatremija kod lipemije – Na meren direktnom ISE (gasni aparat) je normalan.', 'Infuzija iz iste ruke.'] },
  { id: 'l_k', t: 'Kalijum, kalcijum i magnezijum', a: 'Elektroliti', min: 6, s: ['hiperk', 'hipok', 'hiperca', 'kalcij'], q: ['e3', 'e4', 'e5', 'e9', 'e10', 'x1'],
    uvod: 'Ovi elektroliti utiču na srce i mišiće. Kod svakog odstupanja prvo pitanje je: da li je nalaz stvaran?',
    b: [
      ['Hiperkalijemija', ['Isključi lažnu: hemoliza, pesnica, EDTA, leukocitoza/trombocitoza, star uzorak.', 'Pravi uzroci: bubrežna slabost, lekovi (ACEi, sartani, spironolakton, trimetoprim, heparin), acidoza, rabdomioliza, Adison.', 'Lečenje: kalcijum (srce) → insulin + glukoza, salbutamol (u ćelije) → uklanjanje (diuretik, vezivači, dijaliza).']],
      ['Hipokalijemija', 'Gubitak: povraćanje, proliv, diuretici; preraspodela: insulin, β-agonisti, alkaloza. Hipertenzija + hipokalijemija → aldosteron/renin. Rezistentna hipokalijemija → nadoknadi magnezijum.'],
      ['Kalcijum', ['Ukupni Ca zavisi od albumina – korekcija + 0,02 × (40 − albumin) ili meri jonizovani.', 'Hiperkalcemija + visok/normalan PTH = primarni hiperparatireoidizam.', 'Hiperkalcemija + nizak PTH = malignitet (PTHrP, metastaze, mijelom), vitamin D, granulomi.']],
    ],
    zap: ['Visok K + nizak Ca kod zdrave osobe = EDTA kontaminacija.', 'Hipomagnezijemija održava hipokalijemiju i hipokalcemiju.'],
    zam: ['Acidoza podiže jonizovani Ca i K, alkaloza ih spušta.', 'Tiazidi podižu Ca – „hiperkalcemija” kod starijih na diureticima.'] },
  { id: 'l_ab', t: 'Acido-bazni status korak po korak', a: 'Elektroliti', min: 8, s: ['acidobaza', 'osmgap', 'dka'], q: ['e6', 'e7', 'e8', 'e12', 't5'],
    uvod: 'Svaka gasna analiza se čita istim redom. Tako se ne propusti ni mešoviti poremećaj (detaljan tumač: Tumačenje → Gasne).',
    b: [
      ['Šest koraka', ['<b>1.</b> pH: acidemija (< 7,35) ili alkalemija (> 7,45)?', '<b>2.</b> Primarni poremećaj: pCO₂ (respiratorni) ili HCO₃⁻ (metabolički) – koji objašnjava pH?', '<b>3.</b> Kompenzacija: Winter (1,5 × HCO₃⁻ + 8 ± 2) za metaboličku acidozu; 0,7 × HCO₃⁻ + 21 za alkalozu; kod respiratornih akutno/hronično.', '<b>4.</b> Anjonski procep: Na − (Cl + HCO₃⁻), norma 8–12, korekcija za albumin (+2,5 na svakih 10 g/L ispod 40).', '<b>5.</b> Delta odnos kod povišenog AG – skriven drugi poremećaj?', '<b>6.</b> Osmolalni procep kod nejasne HAGMA – toksični alkoholi.']],
      ['Uzroci', ['HAGMA: ketoacidoza, laktat, uremija, toksini (metanol, etilen-glikol, salicilati).', 'NAGMA: proliv, RTA, fiziološki rastvor, acetazolamid.', 'Metabolička alkaloza: povraćanje, diuretici, hiperaldosteronizam.', 'Respiratorna acidoza: hipoventilacija (opioidi, HOBP, neuromišićne).', 'Respiratorna alkaloza: hipoksemija, sepsa, plućna embolija, anksioznost, trudnoća, salicilati.']],
    ],
    zap: ['Normalan pH ne isključuje poremećaj – uvek izračunaj AG.', 'Kompenzacija retko vraća pH do potpune normale.'],
    zam: ['Nizak albumin „sakriva” povišen AG.', 'Venska krv: pCO₂ je viši, pH niži – ne mešati sa arterijskim granicama.'] },
  { id: 'l_stit', t: 'Štitasta žlezda – TSH, fT4 i zamke', a: 'Endokrinologija', min: 6, s: ['stitna', 'tireoid'], q: ['n1', 'n2', 'n3', 'n4', 'x2'],
    uvod: 'TSH je najosetljiviji test za primarne bolesti štitaste žlezde – ali samo ako hipofiza radi normalno.',
    b: [
      ['Tumačenje parova', ['TSH ↑, fT4 ↓ – primarna hipotireoza (Hashimoto: anti-TPO).', 'TSH ↑, fT4 N – subklinička hipotireoza (ponoviti za 6–12 nedelja).', 'TSH ↓, fT4 ↑ – hipertireoza (Grejvs: TRAb; čvorovi; tireoiditis).', 'TSH ↓, fT4 N, fT3 ↑ – T3 tireotoksikoza.', 'TSH N/↓, fT4 ↓ – centralna hipotireoza ILI bolesna eutireoza.', 'TSH ↑, fT4 ↑ – TSH-om, rezistencija na hormon ILI interferencija.']],
      ['Tireotoksikoza – odakle hormon', 'Visok unos joda na scintigrafiji = žlezda proizvodi (Grejvs, toksični čvor). Nizak unos = curenje hormona (tireoiditis) ili tablete (tada nizak tireoglobulin).'],
      ['Praćenje terapije', 'Levotiroksin: TSH 6 nedelja posle promene doze; krv pre jutarnje tablete. U trudnoći potreba raste ~30 %.'],
    ],
    zap: ['Nizak fT4 bez visokog TSH = misli na hipofizu.', 'Kod niskog TSH meri i fT3.'],
    zam: ['Biotin imitira Grejvsovu bolest.', 'Amiodaron i kontrast sa jodom menjaju funkciju žlezde.', 'Teška bolest snižava T3, kasnije i TSH (bolesna eutireoza) – ne lečiti.'] },
  { id: 'l_nadb', t: 'Nadbubreg i hipofiza – Kušing, Adison, aldosteron', a: 'Endokrinologija', min: 8, s: ['nadbubreg', 'kusing', 'raas', 'incid', 'prolaktin'], q: ['n5', 'n6', 'n7', 'n12', 'n14', 'n8'],
    uvod: 'Hormoni nadbubrega se ne mere „jednim nalazom” – menjaju se tokom dana i pod stresom. Zato se koriste dinamički testovi: supresija kod viška, stimulacija kod manjka.',
    b: [
      ['Manjak kortizola (adrenalna insuficijencija)', ['Jutarnji kortizol < 100 nmol/L je jako sugestivan; > 400 isključuje.', 'Između: ACTH (Synacthen) test.', 'Primarna (Adison): ACTH visok, hiperpigmentacija, hiperkalijemija (manjak aldosterona).', 'Sekundarna (hipofiza, prekid kortikosteroida): ACTH nizak, bez hiperkalijemije.']],
      ['Višak kortizola (Kušing)', ['Skrining (2 od 3): ponoćni kortizol u pljuvački, slobodni kortizol u 24-h urinu, noćni test supresije 1 mg deksametazona.', 'Zatim ACTH: nizak = nadbubreg; normalan/visok = hipofiza (najčešće) ili ektopični izvor.']],
      ['Aldosteron', 'Hipertenzija + hipokalijemija ili rezistentna hipertenzija → odnos aldosteron/renin (posle korekcije K i uz pažnju na lekove). Potvrda testom supresije, lokalizacija CT-om i uzorkovanjem iz nadbubrežnih vena.'],
      ['Incidentalom', 'Svaki slučajno nađen tumor nadbubrega: metanefrini, test supresije 1 mg deksametazona, kod hipertenzije aldosteron/renin.'],
    ],
    zap: ['Adrenalna kriza se leči odmah (hidrokortizon), test se uzima pre doze ako je moguće.', 'Pre operacije tumora nadbubrega uvek isključiti feohromocitom.'],
    zam: ['Oralni kontraceptivi lažno povećavaju ukupni kortizol.', 'Spironolakton i ACEi menjaju odnos aldosteron/renin.', 'Antipsihotici podižu prolaktin.'] },
  { id: 'l_glu', t: 'Glukoza, HbA1c i dijabetes', a: 'Metabolizam', min: 6, s: ['dmdg', 'dka', 'hipogl', 'obrok'], q: ['n9', 'n10', 'n11', 'm2', 'm3'],
    uvod: 'Dijagnoza dijabetesa počiva na tri testa (glukoza natašte, OGTT, HbA1c), a svaki ima svoje zamke.',
    b: [
      ['Kriterijumi', ['Glukoza natašte ≥ 7,0 mmol/L', 'OGTT posle 2 h ≥ 11,1', 'HbA1c ≥ 6,5 % (48 mmol/mol)', 'Slučajna glukoza ≥ 11,1 uz simptome', 'Bez simptoma – potvrditi ponovljenim testom.']],
      ['Kada HbA1c vara', 'HbA1c zavisi od života eritrocita: hemoliza, krvarenje, transfuzije, trudnoća → lažno nizak; manjak gvožđa, splenektomija → lažno visok; varijante hemoglobina ometaju neke metode. Tada glukoza ili fruktozamin.'],
      ['Akutna stanja', ['DKA: glukoza > 11, pH < 7,3, ketoni ↑ – na SGLT2 inhibitorima i sa „normalnom” glukozom.', 'HHS: glukoza > 33, osmolalnost > 320, bez značajne acidoze.', 'Hipoglikemija kod nedijabetičara: insulin, C-peptid, proinsulin, β-hidroksibutirat i sulfonilurea u trenutku hipoglikemije.']],
    ],
    zap: ['C-peptid razlikuje endogeni od ubrizganog insulina.', 'Gestacijski dijabetes: natašte ≥ 5,1, 1 h ≥ 10,0, 2 h ≥ 8,5.'],
    zam: ['Glukoza u uzorku koji stoji pada 5–7 % na sat.', 'Infuzija glukoze iz iste ruke.'] },
  { id: 'l_srce', t: 'Srčani markeri i lipidi', a: 'Srce', min: 6, s: ['kardio', 'bnp', 'lipidi'], q: ['s1', 's2', 's3', 's4', 's5', 's6'],
    uvod: 'Troponin je marker oštećenja miokarda, a ne sinonim za infarkt. Infarkt je troponin koji raste ili pada, uz ishemiju.',
    b: [
      ['Troponin', ['hs-troponin: algoritmi 0/1 h ili 0/2 h – odlučuje DINAMIKA.', 'Hronično povišen (stabilan): HBB, srčana insuficijencija, hipertrofija.', 'Akutno povišen bez infarkta: miokarditis, plućna embolija, sepsa, tahiaritmija, napor (maraton).']],
      ['Natriuretski peptidi', 'NT-proBNP isključuje srčanu insuficijenciju kod akutne dispneje (< 300 pg/mL). Viši je kod starijih, bubrežne slabosti i AF, niži kod gojaznih.'],
      ['Lipidi', ['LDL je glavni cilj lečenja; Friedewald nije pouzdan kod TG > 4,5 – meriti direktno ili koristiti non-HDL.', 'LDL > 4,9 kod odraslog (posebno uz ksantome i rani infarkt u porodici) → familijarna hiperholesterolemija, testirati srodnike.', 'Pre lečenja isključiti sekundarne uzroke: hipotireoza, nefrotski sindrom, holestaza, lekovi.']],
    ],
    zap: ['Jedan negativan troponin rano posle bola ne isključuje infarkt.', 'Lp(a) se meri bar jednom u životu.'],
    zam: ['Biotin i heterofilna antitela menjaju troponin.', 'Sakubitril podiže BNP, ali ne NT-proBNP.'] },
  { id: 'l_upal', t: 'Zapaljenje i infekcija – CRP, PCT, SE', a: 'Zapaljenje', min: 6, s: ['upala', 'pctodl', 'sepsa'], q: ['z1', 'z2', 'z3', 'z11', 'z12'],
    uvod: 'Markeri zapaljenja govore koliko je zapaljenje, ali retko odakle potiče. Najkorisniji su u vremenu (porast, pad).',
    b: [
      ['Kinetika', ['<b>PCT</b> raste za 3–6 h, vrhunac za 12–24 h; specifičniji za bakterijsku infekciju.', '<b>CRP</b> raste za 6–8 h, vrhunac 48 h; pada sa poluživotom ~19 h kada lečenje deluje.', '<b>SE</b> raste sporo i ostaje visoka nedeljama; zavisi od fibrinogena, imunoglobulina i anemije.']],
      ['Upotreba PCT-a', 'Pomaže u odluci o početku antibiotika kod infekcija donjih disajnih puteva i o prekidu terapije (pad > 80 % ili < 0,5 ng/mL). Lažno visok posle operacije, traume, opekotina, kod medularnog karcinoma štitaste žlezde.'],
      ['Sepsa', 'Sepsa = disfunkcija organa zbog infekcije (SOFA ≥ 2). Laktat > 2 uz potrebu za vazopresorima = septički šok. Hemokulture PRE antibiotika.'],
    ],
    zap: ['SE vrlo visoka uz normalan CRP → paraproteini, SLE, anemija.', 'Virusne infekcije (interferon) koče PCT.'],
    zam: ['Imunosupresija (kortikosteroidi, tocilizumab) snižava CRP i kod teške infekcije.', 'SE je u trudnoći neupotrebljiva.'] },
  { id: 'l_prea', t: 'Lažni nalazi – preanalitika i interferencije', a: 'Preanalitika', min: 6, s: ['preanal', 'lekint'], q: ['x1', 'x3', 'x4', 'x7', 'x8', 'x6'],
    uvod: 'Najveći broj laboratorijskih grešaka nastaje pre nego što uzorak stigne u aparat. Dobar dijagnostičar prvo pita: može li ovaj nalaz biti stvaran?',
    b: [
      ['Kada posumnjati', ['Nalaz ne odgovara kliničkoj slici.', 'Fiziološki nemoguća kombinacija (MCHC > 370, K 8 kod zdravog, Ca 0,9 bez simptoma).', 'Nagla promena u odnosu na prethodni nalaz bez razloga.', 'Više „razblaženih” vrednosti odjednom (infuzija).']],
      ['Najčešći uzroci', ['Hemoliza, stezanje poveske, pesnica.', 'Pogrešan redosled epruveta (EDTA → K ↑, Ca ↓).', 'Odloženo odvajanje seruma (glukoza ↓, K ↑).', 'Lipemija, ikterus, paraproteini.', 'Biotin, heterofilna antitela, makro-oblici, „hook” efekat.', 'Hladni aglutinini, EDTA agregati trombocita.']],
      ['Šta uraditi', 'Ponoviti pravilno uzet uzorak, proveriti drugom metodom ili uzorkom (plazma umesto seruma, citrat umesto EDTA), razblaženje, PEG precipitacija – i razgovarati sa laboratorijom.'],
    ],
    zap: ['Leči se pacijent, ne broj – ali opasan broj se ne ignoriše: ponovi ODMAH.', 'Uvek pitaj za suplemente (biotin) i lekove.'],
    zam: ['Ponavljanje iz iste epruvete ne otkriva preanalitičku grešku.'] },
  { id: 'l_imun', t: 'Proteini i autoimunost – elektroforeza, ANA, ANCA', a: 'Imunologija', min: 7, s: ['elfo', 'mijelom', 'anaena', 'anca'], q: ['p1', 'p2', 'z8', 'z9', 'z10'],
    uvod: 'Ovi testovi imaju veliku vrednost kada je klinička sumnja dobra, a puno lažno pozitivnih nalaza kada se rade „usput”.',
    b: [
      ['Elektroforeza proteina', ['Monoklonski pik (uzak, u γ ili β) → imunofiksacija i slobodni laki lanci.', 'Poliklonski γ ↑ (širok) → hronična upala, ciroza, autoimunske bolesti, HIV.', 'α1 i α2 ↑ → akutna faza; α2 ↑ i albumin ↓↓ → nefrotski sindrom.', 'Nizak γ → imunodeficijencija, laki lanci (mijelom lakih lanaca!).']],
      ['MGUS ili mijelom', 'MGUS: M-protein < 30 g/L, plazma ćelije < 10 %, bez CRAB (hiperkalcemija, bubreg, anemija, kosti). Mijelom: ≥ 10 % plazma ćelija + CRAB ili SLiM.'],
      ['ANA i specifična antitela', ['ANA je skrining – nizak titar ima i do 15 % zdravih.', 'Specifična: anti-dsDNA (SLE, nefritis), anti-Sm (SLE), anti-SSA/SSB (Šegren), anti-Scl-70 i anti-centromera (sistemska skleroza), anti-Jo-1 (miozitis), anti-histon (lekom izazvan lupus).', 'ANCA: PR3 (c-ANCA) → GPA; MPO (p-ANCA) → mikroskopski poliangiitis; anti-GBM → Gudpasčer.']],
    ],
    zap: ['Nizak C3 i C4 uz anti-dsDNA prate aktivnost lupusa.', 'Plućno-bubrežni sindrom = hitno ANCA i anti-GBM.'],
    zam: ['Traka urina ne vidi lake lance.', 'Hipogamaglobulinemija na elektroforezi može biti mijelom lakih lanaca.'] },
];
const LES_BY = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
function LKS() { const L = LX(); if (!L.lk) L.lk = { cur: null, list: false, done: {}, q: null }; return L.lk; }
const lkToday = () => { const K = LKS(), nd = LESSONS.find((l) => !K.done[l.id]); return nd || LESSONS[(typeof trToday === 'function' ? trToday() : 0) % LESSONS.length]; };
const lkQs = (l) => l.q.map((id) => (typeof SQ_BY === 'function' ? SQ_BY()['q:' + id] : null)).filter(Boolean);
function lkCardHtml() {
  const K = LKS(), l = lkToday(), n = Object.keys(K.done).filter((id) => LES_BY[id]).length;
  return `<button class="bk-row lk-card" data-x="lkopen" data-id="${l.id}"><span><b>📖 Lekcija dana: ${esc(l.t)}</b><small>${esc(l.a)} · ~${lkMin(l)} min · ${LES_CH[l.id] ? LES_CH[l.id].length + ' poglavlja · ' : ''}${l.q.length} pitanja na kraju${K.done[l.id] ? ' · ✅ pročitano' : ''}</small></span><em>›</em></button>
    <button class="lk-all" data-x="lklist">Sve lekcije (${n}/${LESSONS.length} završeno) ›</button>`;
}
function lkRecent(id) { const K = LKS(); K.rec = [id, ...(K.rec || []).filter((x) => x !== id)].slice(0, 5); }
const lkNorm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj');
// biblioteka svih lekcija – uvek dostupna (kartica „Lekcije”)
function lkLibTab() {
  const K = LKS(); if (K.cur && LES_BY[K.cur]) return lkViewHtml(LES_BY[K.cur]);
  const areas = [...new Set(LESSONS.map((l) => l.a))], fa = areas.includes(K.fa) ? K.fa : 'sve', fs = K.fs || 'sve';
  const nd = Object.keys(K.done).filter((id) => LES_BY[id]).length;
  const row = (l) => { const d = K.done[l.id], nc = LES_CH[l.id] ? LES_CH[l.id].length : 0; return `<button class="bk-row lk-lr" data-x="lkopen" data-id="${l.id}" data-s="${esc(lkNorm(l.t + ' ' + l.a + ' ' + (l.uvod || '').replace(/<[^>]+>/g, '')))}"><span><b>${d ? '✅ ' : ''}${esc(l.t)}</b><small>~${lkMin(l)} min${nc ? ` · ${nc} poglavlja` : ''} · ${l.q.length} pitanja${d && d.n ? ` · provera ${d.ok}/${d.n}` : ''}</small></span><em>›</em></button>`; };
  let h = `<div class="lab-head"><div><b>📚 Sve lekcije</b><small>${nd}/${LESSONS.length} pročitano · otvori bilo koju i ponovi kad hoćeš</small></div></div>`;
  h += `<input id="lkSrch" class="lk-srch" type="search" placeholder="🔎 Traži lekciju (npr. štitasta, kalijum)" autocomplete="off">`;
  h += `<div class="chips lk-chips">${['sve', ...areas].map((a) => `<button class="chip ${fa === a ? 'on' : ''}" data-x="lkfa" data-v="${esc(a)}">${a === 'sve' ? 'Sve oblasti' : esc(a)}</button>`).join('')}</div>`;
  h += `<div class="chips lk-chips">${[['sve', 'Sve'], ['nove', 'Nepročitane'], ['proc', 'Pročitane']].map(([k, t]) => `<button class="chip ${fs === k ? 'on' : ''}" data-x="lkfs" data-v="${k}">${t}</button>`).join('')}</div>`;
  const rec = (K.rec || []).filter((id) => LES_BY[id]);
  if (rec.length && fa === 'sve' && fs === 'sve') h += `<div class="lab-sec lk-grp">🕘 Nedavno otvorene</div>` + rec.map((id) => row(LES_BY[id])).join('');
  const ok = (l) => (fa === 'sve' || l.a === fa) && (fs === 'sve' || (fs === 'proc' ? !!K.done[l.id] : !K.done[l.id]));
  const sh = areas.filter((a) => fa === 'sve' || a === fa).map((a) => { const ls = LESSONS.filter((l) => l.a === a && ok(l)); return ls.length ? `<div class="lab-sec lk-grp">${esc(a)} <small>(${ls.length})</small></div>` + ls.map(row).join('') : ''; }).join('');
  h += `<div id="lkLib">${sh || '<p class="meta">Nema lekcija za ovaj filter.</p>'}</div><p class="meta lk-none" id="lkNone" hidden>Nijedna lekcija ne odgovara pretrazi.</p>`;
  return h;
}
document.addEventListener('input', (e) => {
  if (e.target.id !== 'lkSrch') return;
  const q = lkNorm(e.target.value.trim()), box = $('#lkLib'); if (!box) return; let n = 0;
  box.querySelectorAll('.lk-lr').forEach((r) => { const v = !q || q.split(/\s+/).every((w) => r.dataset.s.includes(w)); r.hidden = !v; if (v) n++; });
  box.querySelectorAll('.lk-grp').forEach((g) => { let el = g.nextElementSibling, any = false; while (el && !el.classList.contains('lk-grp')) { if (!el.hidden) any = true; el = el.nextElementSibling; } g.hidden = !any; });
  $('#lkNone').hidden = n > 0;
});
function lkListHtml() {
  const K = LKS(), areas = [...new Set(LESSONS.map((l) => l.a))];
  return `<div class="lab-head"><div><b>📖 Lekcije</b><small>${Object.keys(K.done).length}/${LESSONS.length} završeno · redom ili po izboru</small></div><button class="btn small" data-x="lkclose">✕</button></div>` +
    areas.map((a) => `<div class="lab-sec">${esc(a)}</div>` + LESSONS.filter((l) => l.a === a).map((l) => { const d = K.done[l.id]; return `<button class="bk-row" data-x="lkopen" data-id="${l.id}"><span><b>${d ? '✅ ' : ''}${esc(l.t)}</b><small>~${lkMin(l)} min · ${l.q.length} pitanja${d && d.n ? ` · provera ${d.ok}/${d.n}` : ''}</small></span><em>›</em></button>`; }).join('')).join('');
}
const lkWords = (l) => JSON.stringify(LES_CH[l.id] || l.b).replace(/<[^>]+>/g, ' ').split(/\s+/).length;
const lkMin = (l) => (LES_CH[l.id] ? Math.max(5, Math.round(lkWords(l) / 120)) : l.min);
// vizuelni blok u lekciji – koristi crtače šema (stablo, osovina, kriva, skala, tabela)
let LK_VIS = [];
function lkVis(b) {
  const f = { tree: () => `<div class="tr">${schNode(b.root)}</div>`, axis: () => schAxis(b), chart: () => { LK_VIS.push(b); return schChart(b, LK_VIS.length - 1); }, scale: () => schScale(b), table: () => schTable(b), cascade: () => schCascade(), svg: () => `<div class="lk-svg">${b.svg}</div>${b.cap ? `<div class="lk-cap">${b.cap}</div>` : ''}` }[b.type];
  return f ? `<div class="lk-vis">${b.h ? `<div class="lk-flow-h">🗺️ ${b.h}</div>` : ''}${f()}</div>` : '';
}
// podebljaj „naslov:” na početku stavke ako stavka nema bold
const lkB = (s) => { if (typeof s !== 'string' || s.includes('<b>')) return s; const m = s.match(/^([^:<]{3,55}):\s/); return m ? `<b>${m[1]}</b>:${s.slice(m[1].length + 1)}` : s; };
function lkBlock(x) {
  if (typeof x === 'string') return `<p>${x}</p>`;
  if (Array.isArray(x)) return `<ul>${x.map((y) => `<li>${lkB(y)}</li>`).join('')}</ul>`;
  if (x.v) return lkVis(x.v);
  if (x.qa) return `<div class="lk-qa"><div class="lk-flow-h">🤔 Pitaj se – zašto?</div>${x.qa.map(([q, o]) => `<details><summary>${q}</summary><div>${o}</div></details>`).join('')}</div>`;
  if (x.h4) return `<h4 class="lk-h4">${x.h4}</h4>`;
  if (x.uk) return `<div class="lk-uk"><div class="lk-flow-h">📌 Ukratko</div><ul>${x.uk.map((y) => `<li>${lkB(y)}</li>`).join('')}</ul></div>`;
  if (x.def) return `<div class="lk-def"><div class="lk-flow-h">📘 Pojmovi</div>${x.def.map(([t, d]) => `<div class="lk-dt"><b>${t}</b><span>${d}</span></div>`).join('')}</div>`;
  if (x.step) { const f = x.step; return `<div class="lk-step">${f.t ? `<div class="lk-flow-h">🧭 ${f.t}</div>` : ''}<ol>${f.s.map((y) => `<li>${y}</li>`).join('')}</ol>${f.z ? `<div class="lk-fz">${f.z}</div>` : ''}</div>`; }
  if (x.warn) return `<div class="lk-warn"><b>⚠️ Zamka:</b> ${x.warn}</div>`;
  if (x.tip) return `<div class="lk-tip">💡 ${x.tip}</div>`;
  if (x.key) return `<div class="lk-key"><span>🔑</span><div>${x.key}</div></div>`;
  if (x.flow) { const f = x.flow; return `<div class="lk-flow">${f.t ? `<div class="lk-flow-h">⚙️ ${f.t}</div>` : ''}${f.s.map((y, i) => `${i ? '<div class="lk-fa">↓</div>' : ''}<div class="lk-fs">${y}</div>`).join('')}${f.z ? `<div class="lk-fz">${f.z}</div>` : ''}</div>`; }
  if (x.cmp) { const c = x.cmp; return `<div class="lk-cmp">${c.t ? `<div class="lk-flow-h">📊 ${c.t}</div>` : ''}<div class="lk-cmp-w"><table style="min-width:${c.h.length >= 4 ? c.h.length * 118 : 0}px"><thead><tr>${c.h.map((y) => `<th>${y}</th>`).join('')}</tr></thead><tbody>${c.r.map((r) => `<tr>${r.map((y, i) => (i ? `<td>${y}</td>` : `<th>${y}</th>`)).join('')}</tr>`).join('')}</tbody></table></div></div>`; }
  if (x.ex) { const e = x.ex; return `<div class="lk-ex"><div class="lk-ex-h">🧪 Primer iz prakse</div><div class="lk-ex-n">${e.n.map((y) => `<div>${y}</div>`).join('')}</div><div class="lk-ex-l">Razmišljanje</div><ol>${e.r.map((y) => `<li>${y}</li>`).join('')}</ol><div class="lk-ex-z">➜ ${e.z}</div></div>`; }
  return '';
}
function lkViewHtml(l) {
  const K = LKS(), qs = lkQs(l), Q = K.q && K.q.id === l.id ? K.q : null, CH = LES_CH[l.id];
  LK_VIS = [];
  let h = `<div class="lk-top"><button class="btn small" data-x="lkclose">‹ Nazad</button><small>${esc(l.a)} · ~${lkMin(l)} min</small></div><h2 class="lk-h">${esc(l.t)}</h2>`;
  if (CH) {
    const n = CH.length, pg = Math.min(K.pg || 0, n);
    h += `<div class="lk-toc">${CH.map((c, i) => `<button class="lk-ti ${i === pg ? 'on' : ''} ${i < pg ? 'past' : ''}" data-x="lkpg" data-i="${i}"><b>${i + 1}</b>${esc(c.t)}</button>`).join('')}<button class="lk-ti ${pg === n ? 'on' : ''}" data-x="lkpg" data-i="${n}"><b>✓</b>Rezime i provera</button></div>`;
    if (pg < n) {
      if (pg === 0) { h += `<p class="lk-uvod">${l.uvod}</p>`; if (l.cilj) h += `<div class="lk-goal"><div class="lk-flow-h">🎯 Posle ove lekcije znaćeš</div><ul>${l.cilj.map((y) => `<li>${y}</li>`).join('')}</ul></div>`; if (CH.some((c) => c.d)) h += `<div class="lk-plan"><div class="lk-flow-h">🧭 Plan lekcije</div>${CH.map((c, i) => `<button class="lk-pl" data-x="lkpg" data-i="${i}"><b>${i + 1}</b><span>${esc(c.t)}${c.d ? `<small>${esc(c.d)}</small>` : ''}</span></button>`).join('')}</div>`; }
      h += `<div class="lk-sec lk-ch" id="lkCh"><div class="lk-chn">Poglavlje ${pg + 1} od ${n}</div><h3>${CH[pg].t}</h3>${CH[pg].p.map(lkBlock).join('')}</div>`;
      h += `<div class="ex-nav lk-nav">${pg > 0 ? `<button class="btn" data-x="lkpg" data-i="${pg - 1}">‹ Prethodno</button>` : '<span></span>'}<button class="btn primary" data-x="lkpg" data-i="${pg + 1}">${pg < n - 1 ? 'Dalje ›' : 'Rezime ›'}</button></div>`;
      return h;
    }
  } else {
    h += `<p class="lk-uvod">${l.uvod}</p>`;
    h += l.b.map(([t, c]) => `<div class="lk-sec"><h3>${t}</h3>${Array.isArray(c) ? `<ul>${c.map((x) => `<li>${x}</li>`).join('')}</ul>` : `<p>${c}</p>`}</div>`).join('');
  }
  h += `<div class="lk-box ok"><b>💡 Zapamti</b><ul>${l.zap.map((x) => `<li>${lkB(x)}</li>`).join('')}</ul></div>`;
  h += `<div class="lk-box warn"><b>⚠️ Zamke</b><ul>${l.zam.map((x) => `<li>${lkB(x)}</li>`).join('')}</ul></div>`;
  const sc = (l.s || []).map((id) => SCH_BY[id]).filter(Boolean); if (sc.length) h += schLinks(sc);
  // provera znanja
  h += `<div class="lab-sec">✍️ Proveri znanje (${qs.length} pitanja)</div>`;
  if (!Q) h += `<button class="btn primary lk-go" data-x="lkq" data-id="${l.id}">Počni proveru</button>`;
  else if (Q.i < Q.items.length) {
    const it = Q.items[Q.i], q = SQ_BY()[it.key], done = it.ans != null;
    h += `<div class="qz-card" id="lkQ"><div class="tr-tag">Pitanje ${Q.i + 1}/${Q.items.length}</div>${sqQuestionHtml(q)}<div class="qz-opts">${it.opts.map((o, i) => { const cls = !done ? '' : o === it.right ? 'right' : i === it.ans ? 'wrong' : 'dim'; return `<button class="qz-o ${cls}" data-x="lkans" data-i="${i}" ${done ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div></div>`;
    if (done) h += `<div class="qz-res ${it.opts[it.ans] === it.right ? 'ok' : 'bad'}"><b>${it.opts[it.ans] === it.right ? '✅ Tačno!' : '❌ Netačno'}</b> ${it.opts[it.ans] === it.right ? '' : `Tačno je: <b>${esc(it.right)}</b>`}</div>${sqExplain(q)}<button class="btn primary qz-next" data-x="lknext">${Q.i < Q.items.length - 1 ? 'Sledeće ›' : 'Završi ›'}</button>`;
  } else {
    const ok = Q.items.filter((x) => x.opts[x.ans] === x.right).length;
    h += `<div class="qz-card"><div class="kc-score ${ok / Q.items.length >= 0.7 ? 'ok' : 'bad'}">${ok}/${Q.items.length} tačno</div><p class="meta">${ok === Q.items.length ? 'Odlično – lekcija je savladana.' : 'Pogrešna pitanja su dodata u dnevni trening, da se vrate dok ih ne savladaš.'}</p>
      <div class="ex-nav"><button class="btn" data-x="lkq" data-id="${l.id}">↻ Ponovo</button><button class="btn primary" data-x="lknextl">Sledeća lekcija ›</button></div></div>`;
  }
  return h;
}
function lkTab() { const K = LKS(); if (K.cur && LES_BY[K.cur]) return lkViewHtml(LES_BY[K.cur]); if (K.list) return lkListHtml(); return null; }
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-x]'); if (!b || b.closest('#sheet')) return;
  const x = b.dataset.x; if (!x.startsWith('lk')) return;
  const K = LKS(), L = LX();
  if (x === 'lkopen') { K.cur = b.dataset.id; K.q = null; K.pg = 0; if (L.um !== 'lek') L.um = 'dan'; lkRecent(K.cur); }
  else if (x === 'lkfa') { K.fa = b.dataset.v; save(false); render(); return; }
  else if (x === 'lkfs') { K.fs = b.dataset.v; save(false); render(); return; }
  else if (x === 'lklist') { K.list = false; K.cur = null; L.um = 'lek'; }
  else if (x === 'lkclose') { if (K.cur) K.cur = null; else K.list = false; }
  else if (x === 'lkq') { const l = LES_BY[b.dataset.id]; K.q = { id: l.id, i: 0, items: lkQs(l).map((q) => { const mk = sqMake(q); return { key: q.key, right: mk.right, opts: mk.opts, ans: null }; }) }; save(false); render(); const t = $('#lkQ'); if (t) t.scrollIntoView({ block: 'start' }); return; }
  else if (x === 'lkans') {
    const it = K.q.items[K.q.i]; if (it.ans != null) return; it.ans = +b.dataset.i; const ok = it.opts[it.ans] === it.right; haptic(ok ? 10 : [30, 40, 30]);
    if (typeof TR === 'function') { const T = TR(), t = T.day.d, sq = SQ_BY()[it.key], r = T.sr[it.key] || (T.sr[it.key] = { b: 0, d: t, ok: 0, n: 0, a: sq.sc.area }); r.n++; if (ok) { r.ok++; r.b = Math.min(r.b + 1, TR_INT.length); r.d = t + TR_INT[r.b - 1]; } else { r.b = 0; r.d = t; } }
    save(false); render(); const r = $('.qz-res'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
  }
  else if (x === 'lknext') { K.q.i++; if (K.q.i >= K.q.items.length) { const ok = K.q.items.filter((y) => y.opts[y.ans] === y.right).length; K.done[K.q.id] = { d: Date.now(), ok, n: K.q.items.length }; } save(false); render(); const t = $('#lkQ') || $('.kc-score'); if (t) t.scrollIntoView({ block: 'center' }); return; }
  else if (x === 'lknextl') { const i = LESSONS.findIndex((l) => l.id === K.cur), nx = LESSONS.slice(i + 1).find((l) => !K.done[l.id]) || LESSONS[(i + 1) % LESSONS.length]; K.cur = nx.id; K.q = null; K.pg = 0; }
  else if (x === 'lkpg') { K.pg = +b.dataset.i; }
  else return;
  save(false); render(); const on = $('.lk-ti.on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 16; window.scrollTo(0, 0);
});

/* Veza analiza → lekcije o mehanizmu (dugme u priručniku analize). */
const LES_AN = {
  l_hashi: 'tsh ft4 atpo tgat', l_graves: 'trab ft3 t3 ft4', l_stittrud: 'tsh ft4 trab', l_cvor: 'tgb tgat calc', l_ir: 'homa tyg ins tg hdl', l_pcos: 'fai amh ohp17 testo shbg',
  l_dmtip: 'cpep gad ia2 iaa znt8', l_gdm: 'ogtt glu hba1c fruk', l_adins: 'synk kort acth', l_kusing: 'skort ufc dst1 kort', l_aldo: 'arr aldo renin', l_incid: 'dst1 metn nmetn dheas',
  l_trc: 'tr', l_leuk: 'le neu ly mo eo', l_transf: 'dat iat', l_hemokr: 'ferit tsat fe', l_tubul: 'k na cl hco3 uk una ucl umg', l_amon: 'amon', l_laktat: 'lakt',
  l_urat: 'uric uua', l_ishr: 'alb prealb p mg', l_andro: 'testo ftesto shbg dheas lh fsh andro', l_kost: 'alp balp ctx p1np vitd ostc', l_kateh: 'metn nmetn kat24 vma hiaa cga gastrin katp',
  l_vodaend: 'na osm uosm adh',
  l_eritro: 'hb er hct ret epo methb mcv', l_b12: 'b12 fol mma hcy ifat apca mcv', l_talas: 'hbelfo er mcv sickle', l_hemost: 'tr vwfa vwfag ddim fib f13 f12 at3 protc prots aptt',
  l_ca: 'ca caion p mg pth vitd calc uca balp', l_lipo: 'chol ldl hdl tg apob apoa1 lpa', l_enz: 'ast alt ck ldh amil lip ckmb myo aldol ggt alp trop', l_bilm: 'bil dbil ibil ubil',
  l_osov: 'tsh ft4 kort acth lh fsh prl testo shbg', l_ins: 'glu ins cpep homa hba1c ogtt uket fruk', l_steroid: 'kort acth aldo renin ohp17 dheas andro testo', l_tirmeh: 'tsh ft4 ft3 t3 t4 rt3 atpo tgb tgat trab',
  l_kks: 'hb er hct mcv mch rdw le neu ly mo eo tr', l_anem: 'hb mcv ret', l_fe: 'fe tibc tsat ferit trf stfr uibc', l_hemol: 'ldh hapt ret bil', l_koag: 'inr aptt tt f5 f7 f8 f9 f10 f11 la',
  l_tromb: 'ddim at3 protc prots apcr la acl b2gp', l_jetra: 'ast alt ggt alp bil dbil alb', l_bub: 'krea urea egfr cysc', l_na: 'na osm uosm', l_k: 'k ca mg', l_ab: 'hco3 lakt cl',
  l_glu: 'glu hba1c ogtt', l_stit: 'tsh ft4 ft3 atpo trab', l_nadb: 'kort acth aldo renin metn nmetn', l_srce: 'trop bnp chol ldl ck', l_upal: 'crp pct se fib',
  l_hipof: 'prl gh igf1 adh mprl', l_plod: 'fsh lh e2 prog amh bhcg', l_tum: 'cea ca199 ca125 psa afp ca153',
};
let LES_AN_BY = null;
function lesForAn(id) {
  if (!LES_AN_BY) { LES_AN_BY = {}; for (const [l, ids] of Object.entries(LES_AN)) if (LES_BY[l]) for (const a of ids.split(' ')) (LES_AN_BY[a] = LES_AN_BY[a] || []).push(l); }
  return (LES_AN_BY[id] || []).slice(0, 3).map((l) => LES_BY[l]);
}
function lesAnHtml(id) {
  const ls = lesForAn(id); if (!ls.length) return '';
  return `<div class="lab-pf"><b>📖 Nauči mehanizam</b>${ls.map((l) => `<button class="lab-link lk-go-an" data-x="lkgo" data-id="${l.id}">${esc(l.t)} ›</button>`).join('')}</div>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-x="lkgo"]'); if (!b) return;
  const K = LKS(), L = LX();
  if (typeof closeSheet === 'function') closeSheet();
  K.cur = b.dataset.id; K.q = null; K.pg = 0; K.list = false; L.um = 'lek'; L.sub = 'uci'; lkRecent(K.cur); save(false); render(); window.scrollTo(0, 0);
});

// dodatna poglavlja „Patofiziologija u dubinu” – ubacuju se pre poglavlja sa primerima (ako postoji)
function lesDeepAdd(map) {
  for (const [id, chs] of Object.entries(map)) {
    const CH = LES_CH[id]; if (!CH) continue;
    let i = CH.length; if (/primer/i.test(CH[CH.length - 1].t)) i = CH.length - 1;
    CH.splice(i, 0, ...(Array.isArray(chs) ? chs : [chs]));
  }
}
