/* Hematologija – zakoni koji povezuju krvnu sliku, razmaz, anemije, neoplazme i koagulaciju, i dopune svih lekcija */
'use strict';

const F_ODG = LINE({ xmax: 42, ymax: 115, ymin: 0, xt: [0, 7, 14, 21, 28, 42], yt: [25, 50, 75, 100], xl: 'dani od početka terapije gvožđem ili B12', yl: '% maksimuma', al: 'Zakon vremena: retikulociti prvi, hemoglobin kasnije',
  s: [{ p: [[0, 5], [3, 30], [7, 95], [10, 100], [14, 60], [21, 28], [28, 16], [42, 10]], c: 'a', dots: true, l: 'retikulociti', lx: 12, ly: 100, la: 'start' },
      { p: [[0, 0], [7, 8], [14, 28], [21, 48], [28, 64], [42, 88]], c: 'b', dots: true, l: 'Hb (deo manjka)', lx: 42, ly: 100 }] });

addLesson({
  id: 'l_hemzak', m: 'hem', ic: '🗝️', min: 28,
  t: 'Hematologija kao jedan sistem: sedam zakona',
  d: 'Proizvodnja ili gubitak (retikulociti, IPF, levo skretanje), srž kao jedna fabrika (jedna loza ili sve), veličina ćelije kao trag mehanizma, vreme i životni vek ćelija, reakcija ili klon, ravnoteža hemostaze (test u epruveti ≠ krvarenje), i aparat koji vidi fiziku, a ne biologiju – kada broj nije ćelija',
  uvod: 'Krvna slika, razmaz, anemije, leukemije i koagulacija izgledaju kao pet različitih predmeta. Ali svaka ćelija u krvi ima <b>isti život</b>: nastaje u srži, sazreva, kruži određeno vreme i nestaje. Svaki poremećaj je kvar u jednom od tih koraka – i svaki laboratorijski nalaz odgovara na pitanje <b>gde je kvar</b>. Ova lekcija daje sedam pitanja koja postavljaš uz svaki hematološki nalaz.',
  pre: [],
  cilj: ['za svaku citopeniju odrediš da li je problem u proizvodnji ili gubitku', 'iz broja zahvaćenih loza zaključiš da li je problem u srži', 'MCV koristiš kao trag mehanizma, ne samo kao broj', 'znaš kada očekivati odgovor na terapiju i koliko dugo ćelije žive', 'razlikuješ reakciju od klona po istim pravilima za sve loze', 'tumačiš koagulacione testove kao merenje u epruveti, a krvarenje kao kliniku'],
  rel: ['l_kks', 'l_anem', 'l_fe', 'l_hemol', 'l_plt', 'l_wbc', 'l_mpn', 'l_koag', 'l_kksgr'],
  steps: [
    { k: 't', h: 'Zakon 1: proizvodnja ili gubitak – svaka loza ima svoj „retikulocit”', b: [
      ['Broj ćelija u krvi je, kao i svaki analit, ravnoteža <b>ulaza</b> (srž) i <b>izlaza</b> (starenje, razaranje, potrošnja, gubitak, zarobljavanje u slezini, razblaženje). Svaka citopenija postavlja isto prvo pitanje: <b>srž ne pravi</b> ili <b>periferija troši</b>?', 'Odgovor daje marker <b>mlade ćelije</b> – svaka loza ima svoj:'],
      '<table class="mini"><tr><th>Loza</th><th>Marker proizvodnje</th><th>Visok = srž radi</th><th>Nizak = srž ne može</th></tr><tr><td>Eritrociti</td><td>retikulociti (apsolutni, RPI), RET-He</td><td>krvarenje, hemoliza, oporavak</td><td>manjak gvožđa/B12/folata, aplazija, infiltracija, bubreg (EPO)</td></tr><tr><td>Trombociti</td><td>IPF (nezreli trombociti), MPV</td><td>ITP, potrošnja (DIK, TTP), krvarenje</td><td>aplazija, leukemija, hemioterapija, B12</td></tr><tr><td>Neutrofili</td><td>nezreli granulociti, levo skretanje</td><td>infekcija, oporavak srži</td><td>aplazija, lekovi, infiltracija</td></tr></table>',
      ['<b>Pazi na vreme</b>: srži treba 3–5 dana da odgovori. Akutno krvarenje od pre nekoliko sati daje normalne retikulocite – i normalan Hb (gubi se puna krv, razblaženje dolazi tek sa nadoknadom tečnosti).', '<b>Pazi na uslov</b>: srž može odgovoriti samo ako ima <b>sirovinu</b> (gvožđe, B12, folat) i <b>signal</b> (EPO – bubreg; trombopoetin – jetra; G-CSF). Hemoliza uz manjak folata ili parvovirus B19 daje „nedovoljno” retikulocita i naglo pogoršanje (aplastična kriza).'] ],
      key: 'Prvo pitanje svake citopenije: srž ne pravi ili periferija troši? Retikulociti (Er), IPF (Tr), levo skretanje (Ne) daju odgovor – ako je prošlo 3–5 dana.' },
    { k: 'q', h: 'Primeni zakon 1', q: 'PLT 18 × 10⁹/L, IPF 19 % (visok), MPV visok, ostala krvna slika i razmaz normalni, pacijent dobro. Gde je problem?', o: ['Periferna potrošnja/razaranje (najčešće ITP) – srž šalje mlade trombocite', 'Srž ne stvara trombocite', 'Lažni nalaz – nakupine', 'Manjak B12'], e: 'Visok IPF = srž radi punom snagom. Kod aplazije ili infiltracije IPF bi bio nizak.' },
    { k: 't', h: 'Zakon 2: srž je jedna fabrika', b: [
      ['Sve loze potiču od iste matične ćelije i dele iste sirovine. Zato <b>broj zahvaćenih loza</b> sužava uzroke:', ['<b>jedna loza</b> – najčešće periferni uzrok ili specifičan nedostatak: krvarenje, hemoliza, ITP, lek koji ciljano obara neutrofile, manjak gvožđa (gvožđe je potrebno samo eritropoezi);', '<b>dve ili tri loze (pancitopenija)</b> – srž ili nešto što pogađa sve ćelije: <b>manjak B12/folata</b> (DNK u svim lozama), aplazija, infiltracija (leukemija, limfom, metastaze, fibroza – uz leukoeritroblastnu sliku), MDS, lekovi i hemioterapija, alkohol, virusi (HIV, parvovirus kod imunodeficijentnih), <b>hipersplenizam</b> (periferno zarobljavanje sve tri loze, srž je puna);', '<b>jedna loza visoka, druge niske</b> – klon koji „istiskuje” ostale (leukemija), ili reakcija na stres (neutrofilija uz limfopeniju kod kortizola).'], '<b>Leukoeritroblastna slika</b> (eritroblasti + nezreli granulociti u krvi + suzaste ćelije) znači da je srž <b>mehanički poremećena</b> (infiltracija, fibroza) ili pod ekstremnim stresom (sepsa, teška hemoliza) – ćelije izlaze pre vremena.'] ],
      key: 'Jedna loza → periferija ili specifičan manjak. Sve loze → srž, B12/folat ili slezina. Eritroblasti + mladi granulociti + suzaste ćelije → infiltracija/fibroza srži.' },
    { k: 't', h: 'Zakon 3: veličina ćelije je trag mehanizma', b: [
      ['Eritroblast se deli dok ne napuni dovoljno hemoglobina. Iz toga sledi logika MCV-a – ne pamti spisak, izvedi ga:', ['<b>Mikrocit</b> = hemoglobin se puni sporo, ćelija se dodatno deli i ostaje mala: fali <b>gvožđe</b> (manjak, ili zaključano – upala), <b>globin</b> (talasemija), <b>hem</b> (sideroblastna – olovo, B6, alkohol, nasledna);', '<b>Makrocit megaloblastni</b> = DNK se sintetiše sporo (B12, folat, lekovi – metotreksat, hidroksiurea, antiretrovirusni), jedro kasni za citoplazmom, ćelija preskače deobe – i to u <b>svim lozama</b> (hipersegmentirani neutrofili, pancitopenija);', '<b>Makrocit nemegaloblastni</b> = višak membrane (jetra, alkohol, hipotireoza), mlade ćelije (<b>retikulociti</b> su veći – hemoliza, krvarenje), displazija (MDS);', '<b>Normocit</b> = proizvodnja je samo premala (bubreg, upala u početku, aplazija) ili je gubitak brz (akutno krvarenje, hemoliza pre retikulocitoze).'], '<b>RDW</b> dopunjuje MCV: rano u manjku gvožđa nove ćelije su manje od starih → RDW raste pre MCV-a; nosilac talasemije pravi <b>ravnomerno</b> male ćelije → RDW normalan.', '<b>MCHC</b> govori o „gustini” ćelije: visok samo kad ćelija izgubi membranu ili vodu (sferocit, dehidrirani eritrocit – HbC, kserocitoza) – ili kod artefakta.'] ],
      key: 'Mikrocit = fali gvožđe, globin ili hem. Megaloblastni makrocit = spora DNK (sve loze). Nemegaloblastni = membrana, retikulociti, displazija. RDW rano raste kod manjka gvožđa.' },
    { k: 'tf', h: 'Proveri zakone 1–3', items: [
      ['Manjak B12 može dati pancitopeniju.', true, 'DNK je potrebna svim lozama.'],
      ['Manjak gvožđa obično obara i neutrofile.', false, 'Gvožđe je pretežno potrebno eritropoezi; trombociti su često čak povišeni.'],
      ['Retikulocitoza može podići MCV.', true, 'Retikulociti su veći od zrelih eritrocita.'],
      ['Krvarenje od pre 2 sata daje visoke retikulocite.', false, 'Srži treba 3–5 dana.'],
      ['Hipersplenizam daje pancitopeniju uz praznu srž.', false, 'Srž je puna – ćelije su zarobljene u slezini.'],
    ] },
    { k: 't', h: 'Zakon 4: vreme – svaka ćelija ima svoj vek', b: [
      '<table class="mini"><tr><th>Ćelija</th><th>Vek u krvi</th><th>Šta iz toga sledi</th></tr><tr><td>Neutrofil</td><td>~6–10 h (u tkivu 1–2 dana)</td><td>neutropenija posle hemioterapije nastaje za ~7–10 dana; oporavak se vidi brzo</td></tr><tr><td>Trombocit</td><td>~7–10 dana</td><td>aspirin deluje dok se trombociti ne zamene (~7–10 dana); HIT pada 5.–10. dana heparina</td></tr><tr><td>Retikulocit</td><td>~1 dan u krvi (pod stresom duže)</td><td>broj retikulocita odražava rad srži u poslednjih dana</td></tr><tr><td>Eritrocit</td><td>~120 dana</td><td>HbA1c, MCV i RDW se menjaju sporo; hemoliza ili transfuzija menjaju HbA1c</td></tr><tr><td>Faktor VII</td><td>~4–6 h</td><td>PT se prvi produžava kod varfarina, manjka vitamina K i oštećenja jetre</td></tr><tr><td>Fibrinogen, FII, FX</td><td>dani</td><td>puni efekat varfarina tek posle 5 dana (FII)</td></tr></table>',
      ['<b>Odgovor na terapiju</b> poštuje isti zakon: posle gvožđa ili B12 <b>retikulociti</b> rastu za 3–5 dana i najviši su za 7–10 dana; <b>Hb</b> raste ~10 g/L za 2 nedelje, a normalizuje se za 6–8 nedelja; MCV se ispravlja tek kad se zameni stara populacija (zato dva vrha na histogramu). Izostanak retikulocitnog odgovora za 10 dana = pogrešna dijagnoza, neuzimanje, gubitak ili malapsorpcija.', '<b>Zamka kod B12</b>: kod teške megaloblastne anemije nagla nova proizvodnja troši kalijum – prvih dana terapije pratiti K.'] ],
      v: F_ODG,
      key: 'Neutrofil sati, trombocit ~10 dana, eritrocit 120 dana, FVII nekoliko sati. Posle terapije: retikulociti 7–10. dan, Hb za nedelje – nema retikulocita za 10 dana = traži razlog.' },
    { k: 'q', h: 'Primeni zakon 4', q: 'Žena sa manjkom gvožđa uzima tablete 3 nedelje. Hb 96 → 98 g/L, retikulociti nisu porasli, feritin 6 µg/L. Šta dalje?', o: ['Proveriti uzimanje i apsorpciju (celijakija, H. pylori, IPP, uzimanje uz čaj/kafu) i stalni gubitak (menstruacije, GI) – razmotriti intravensko gvožđe', 'Nastaviti i čekati 6 meseci', 'Povećati dozu na 3 puta dnevno odmah bez pitanja', 'Uraditi elektroforezu hemoglobina'], e: 'Odgovor bi do sada morao biti vidljiv (retikulociti 7–10. dan, Hb ~10 g/L za 2 nedelje). Feritin i dalje 6 – gvožđe ne stiže u srž.' },
    { k: 't', h: 'Zakon 5: reakcija ili klon – ista pravila za sve loze', b: [
      ['Kada je ćelija u višku, pitanje je uvek isto: <b>reaguje li telo na nešto</b> (infekcija, upala, krvarenje, hipoksija, stres) ili je nastao <b>klon</b> koji raste sam?'],
      '<table class="mini"><tr><th>Višak</th><th>Reakcija</th><th>Klon</th></tr><tr><td>Neutrofili</td><td>leukemoidna reakcija (infekcija, kortikosteroidi)</td><td>HML (BCR::ABL1), bazofilija, mijelocitni pik</td></tr><tr><td>Limfociti</td><td>virusi – polimorfni, prolazni</td><td>HLL – monomorfni, jedan laki lanac, trajno</td></tr><tr><td>Trombociti</td><td>manjak gvožđa, upala, posle splenektomije</td><td>ET (JAK2, CALR, MPL)</td></tr><tr><td>Eritrociti</td><td>hipoksija, pušenje, testosteron, tumor (EPO ↑)</td><td>PV (JAK2, <b>EPO nizak</b>)</td></tr><tr><td>Monociti</td><td>hronične infekcije, oporavak srži</td><td>HMML (trajno, displazija)</td></tr><tr><td>Imunoglobulini</td><td>poliklonski – široko ↑ γ</td><td>monoklonski pik (MGUS, mijelom)</td></tr></table>',
      ['Zajedničke osobine reakcije: <b>postoji uzrok</b>, slika je <b>raznolika</b> (poliklonska, sve faze sazrevanja uredne), <b>prolazi</b> kad uzrok prestane, a regulator je visok (EPO kod sekundarne eritrocitoze, CRP i feritin kod reaktivne trombocitoze). Zajedničke osobine klona: <b>trajnost</b>, <b>jednoličnost</b> (jedan laki lanac, jedna mutacija), <b>displazija</b> ili nezrelost, <b>splenomegalija</b>, regulator potisnut (zakon autonomije iz endokrinologije – EPO nizak kod PV).'] ],
      key: 'Reakcija: uzrok, raznolikost, prolaznost, regulator visok. Klon: trajnost, jednoličnost (jedan laki lanac, mutacija), displazija, slezina, regulator potisnut.' },
    { k: 't', h: 'Zakon 6: hemostaza je ravnoteža, a test je epruveta', b: [
      ['Krv stalno balansira između <b>zgrušavanja</b> (trombociti, vWF, faktori), <b>prirodnih antikoagulanasa</b> (antitrombin, protein C i S) i <b>fibrinolize</b>. PT i aPTT mere samo jedan deo – <b>faktore u plazmi bez ćelija</b>, u epruveti sa veštačkim aktivatorom. Zato:', ['produžen aPTT <b>ne znači</b> krvarenje: manjak <b>FXII</b> (ne krvari), <b>lupus antikoagulans</b> (sklonost <b>trombozi</b>!), heparin iz katetera;', 'normalni PT i aPTT <b>ne isključuju</b> krvarenje: von Willebrand (blag), poremećaji trombocita, manjak <b>FXIII</b>, hiperfibrinoliza, vaskularni uzroci;', 'kod ciroze su produženi PT/INR, ali je ravnoteža često <b>pomerena ka trombozi</b> (pada i protein C) – INR ne meri rizik krvarenja kod ciroze.'], '<b>Obrazac krvarenja</b> lokalizuje kvar bolje od testa:', ['<b>sluzokože, petehije, obilne menstruacije, odmah posle posekotine</b> → primarna hemostaza (trombociti, vWF);', '<b>duboko – zglobovi, mišići, hematomi; posle traume, često odloženo i ponavljano</b> → faktori koagulacije (hemofilija – aPTT produžen);', '<b>odloženo krvarenje uz normalne PT i aPTT</b> (hemostaza uspostavljena, pa krvarenje posle 1–2 dana) → nestabilan ugrušak: FXIII, hiperfibrinoliza.'] ] ],
      key: 'Test meri plazmu u epruveti; klinika meri ravnotežu. FXII i LA produžuju aPTT bez krvarenja. Sluzokože = trombociti/vWF; zglobovi = faktori; odloženo uz normalne PT/aPTT = FXIII/fibrinoliza.' },
    { k: 't', h: 'Zakon 7: aparat vidi fiziku, ne biologiju', b: [
      ['Brojač ne „zna” šta je ćelija – meri <b>zapreminu</b> (impedanca), <b>rasipanje svetlosti</b> (veličina, granule, jedro) i <b>fluorescenciju</b> (RNK/DNK). Sve što ima sličnu fiziku biva pogrešno svrstano:', ['nakupine trombocita = „leukocit” ili nevidljivi trombociti; džinovski trombociti = „eritrocit”;', 'NRBC i nelizirani eritrociti = „limfociti”; krioglobulini = „trombociti” ili „leukociti”;', 'nakupine eritrocita (hladni aglutinini) = jedan „veliki eritrocit” → Er ↓, MCV ↑, MCHC nemoguće visok;', 'mutna plazma (lipemija) = „hemoglobin” → Hb, MCH, MCHC lažno visoki.'], 'Zato postoje <b>nemogući brojevi</b> koji otkrivaju artefakt (MCHC &gt; 370 g/L, Hb × 3 daleko od Hct) i <b>zastavice</b>. Pravilo: kada broj ne liči na pacijenta – razmaz, zagrevanje, druga epruveta (citrat), ponovljeni uzorak.'] ],
      key: 'Brojač meri veličinu, rasipanje i fluorescenciju – ne identitet. Nemoguć broj ili zastavica → razmaz, zagrevanje, citrat, novi uzorak.' },
    { k: 'log', h: 'Svih sedam zakona u jednom nalazu', q: 'Muškarac 70 godina, umor. Hb 82 g/L, MCV 112 fL, RDW 19 %, WBC 2,9 × 10⁹/L, neutrofili 1,1, PLT 88 × 10⁹/L, retikulociti 0,6 %, LDH 1400 U/L, bilirubin indirektni 31 µmol/L. Kako razmišljaš?',
      s: ['<b>Zakon 7</b>: da li je nalaz stvaran? MCHC normalan, nema zastavica, sve tri loze niske – nalaz je verovatno pravi.', '<b>Zakon 2</b>: tri loze → srž ili nešto što pogađa sve ćelije (B12/folat, MDS, infiltracija, lekovi, alkohol, slezina).', '<b>Zakon 1</b>: retikulociti niski → srž ne pravi efikasno; ali LDH i bilirubin visoki → ćelije umiru <b>u samoj srži</b> (neefikasna eritropoeza).', '<b>Zakon 3</b>: MCV 112 + pancitopenija + LDH ↑↑ = obrazac <b>megaloblastne anemije</b> → B12, folat, MMA/homocistein, razmaz (hipersegmentacija, makroovalociti).', '<b>Zakon 5</b>: ako B12 i folat budu normalni – misli na klon (MDS: displazija, citogenetika).', '<b>Zakon 4</b>: posle B12 retikulociti moraju porasti za 7–10 dana (prati i K); izostanak = preispitati dijagnozu.'],
      z: 'Sedam pitanja istim redom: stvarno? koliko loza? proizvodnja ili gubitak? šta kaže veličina? reakcija ili klon? kada očekujem promenu? – i za koagulaciju: test ili klinika?' },
    { k: 'case', h: 'Slučaj: dve eritrocitoze', b: 'Dva muškarca, 55 godina, Hct 0,56. A: pušač, hrče, gojazan, saturacija noću pada. B: svrab posle tuširanja, splenomegalija, PLT 610 × 10⁹/L, WBC 13 × 10⁹/L.',
      lab: [['A: EPO', '22', 'IU/L', '4–25', ''], ['A: JAK2 V617F', 'negativan', '', '', ''], ['B: EPO', '1,5', 'IU/L', '4–25', 'l'], ['B: JAK2 V617F', 'pozitivan', '', '', 'h']],
      qs: [
        { q: 'Pacijent A?', o: ['Sekundarna eritrocitoza (hipoksija – apneja, pušenje): regulator EPO normalan/visok', 'Policitemija vera', 'Lažni nalaz', 'HML'], e: 'Zakon 5: reakcija – postoji uzrok, samo jedna loza, EPO nije potisnut.' },
        { q: 'Pacijent B?', o: ['Policitemija vera: klon (JAK2), više loza, slezina, EPO potisnut', 'Sekundarna eritrocitoza', 'Dehidratacija', 'Talasemija'], e: 'Zakon 5 + zakon 2: klon matične ćelije diže sve loze; EPO je nizak jer bubreg „vidi” višak eritrocita.' },
      ] },
    { k: 'veza', h: 'Gde se svaki zakon primenjuje', b: 'Zakon 1–3: anemije, gvožđe, hemoliza, trombociti. Zakon 4: terapija i koagulacija. Zakon 5: leukociti, HLL, MPN, MDS, elektroforeza. Zakon 6: koagulacija i greške. Zakon 7: krvna slika, histogrami, skatergrami, lažni nalazi.', to: ['l_kks', 'l_anem', 'l_fe', 'l_hemol', 'l_plt', 'l_wbc', 'l_hll', 'l_mpn', 'l_mds', 'l_koag', 'l_koaggr', 'l_kksgr', 'l_hist', 'l_scat', 'l_elfo', 'l_biozak', 'l_endozak'] },
    { k: 'sum', pts: ['Zakon 1: proizvodnja ili gubitak – retikulociti, IPF, levo skretanje (posle 3–5 dana).', 'Zakon 2: jedna loza = periferija/specifičan manjak; sve loze = srž, B12/folat ili slezina.', 'Zakon 3: MCV je trag mehanizma (gvožđe/globin/hem – DNK – membrana/retikulociti); RDW rano.', 'Zakon 4: vek ćelija i faktora određuje kada se nalaz menja; retikulociti 7–10. dan terapije.', 'Zakon 5: reakcija (uzrok, raznolikost, prolazi) ili klon (trajan, jednoličan, regulator potisnut).', 'Zakon 6–7: test u epruveti nije krvarenje; aparat meri fiziku – nemoguć broj = artefakt.'] },
  ],
  test: [
    { q: 'Neutropenija posle hemioterapije se očekuje oko:', o: ['7–14. dana', 'prvog dana', 'posle 3 meseca', 'nikad'], e: 'Zakon 4: neutrofili kratko žive, ali srži treba vreme da se isprazni zaliha.' },
    { q: 'Hct 0,58, EPO visok, JAK2 negativan, pacijent na testosteronu:', o: ['Sekundarna eritrocitoza zbog testosterona', 'Policitemija vera', 'Laboratorijska greška', 'Talasemija'], e: 'Zakon 5: uzrok + regulator nije potisnut.' },
    { q: 'aPTT 78 s, pacijent nikad nije krvario ni posle operacija, test mešanja se koriguje:', o: ['Manjak FXII (ili prekalikreina) – ne daje krvarenje', 'Hemofilija A sigurno', 'Lupus antikoagulans', 'Varfarin'], e: 'Zakon 6: test u epruveti ≠ klinika.' },
  ],
});

/* ================= DOPUNE HEMATOLOŠKIH LEKCIJA ================= */
DOP('l_kks', [
  { k: 'log', h: 'Retikulocitni indeks korak po korak', q: 'Hb 78 g/L, Hct 0,24, RBC 2,6 × 10¹²/L, retikulociti 4 %. Da li srž odgovara dovoljno?',
    s: ['Procenat zavarava jer je eritrocita malo: <b>apsolutni broj</b> = 2,6 × 10¹² × 0,04 = <b>104 × 10⁹/L</b> (normalno ~25–100) – tek blago iznad normale.', '<b>Korekcija za Hct</b>: 4 % × 0,24/0,45 = <b>2,1 %</b>.', '<b>Korekcija za sazrevanje</b>: pri niskom Hct retikulociti ranije izlaze i duže žive u krvi (~2 dana pri Hct 0,25) → RPI = 2,1/2 ≈ <b>1,1</b>.', 'RPI &lt; 2 kod ovako teške anemije = <b>neadekvatan odgovor</b> – srž ne može (manjak gvožđa/B12, bubreg, upala, infiltracija), čak i ako su procenti „visoki”.', 'Kod hemolize ili krvarenja sa zdravom srži RPI bi bio &gt; 2–3.'],
    z: 'Procenat retikulocita uvek pretvori u apsolutni broj ili RPI – inače teška anemija izgleda kao „dobar odgovor”.' },
  { k: 'q', h: 'Zašto RDW raste prvi', q: 'Zašto u ranom manjku gvožđa RDW raste pre nego što MCV padne?', o: ['Nove ćelije su manje od starih – mešavina dve veličine povećava rasipanje, a prosek se još malo menja', 'RDW meri gvožđe', 'MCV se meri sporije', 'Stari eritrociti se uvećavaju'], e: 'Zakon 3 i 4: stara populacija živi 120 dana – prosek kasni, rasipanje ne.' },
]);

DOP('l_hist', [
  { k: 'q', h: 'Zašto dva vrha posle terapije', q: 'Tri nedelje posle intravenskog gvožđa histogram eritrocita ima dva vrha. Zašto?', o: ['Nova normocitna populacija (desno) uz staru mikrocitnu – stare ćelije nestaju tek za ~120 dana', 'Hladni aglutinini', 'Transfuzija je obavezna', 'Laboratorijska greška'], e: 'Zakon 4. Isto posle B12 (nova manja populacija levo od makrocita) i posle transfuzije.' },
  { k: 'q', h: 'Zašto se krive dodiruju', q: 'Zašto šistociti podižu desni kraj krive trombocita?', o: ['Fragmenti eritrocita imaju zapreminu sličnu velikim trombocitima – impedanca ih broji kao trombocite', 'Šistociti su trombociti', 'Trombociti se lepe za šistocite', 'Nema veze'], e: 'Zakon 7: aparat vidi zapreminu, ne identitet – optički PLT ili razmaz.' },
]);

DOP('l_scat', [
  { k: 'q', h: 'Zašto blasti stoje visoko', q: 'Zašto su blasti na skatergramu „visoko” na osi fluorescencije?', o: ['Imaju mnogo RNK (aktivna sinteza), malo granula – boja za nukleinske kiseline jače svetli', 'Veći su od svih ćelija', 'Imaju mnogo granula', 'Aparat ih posebno označava bojom'], e: 'Zakon 7: položaj oblaka = fizika ćelije. Isti razlog za reaktivne limfocite (visoko, ali u limfocitnoj zoni) i nezrele granulocite.' },
  { k: 'q', h: 'Zašto eozinofili desno', q: 'Zašto se eozinofili odvajaju desno od neutrofila (bočno rasipanje)?', o: ['Krupne kristalne granule jače rasipaju svetlost', 'Imaju više RNK', 'Manji su', 'Ne odvajaju se'], e: 'Struktura granula je fizički potpis loze.' },
]);

DOP('l_kksgr', [
  { k: 'log', h: 'Hladni aglutinini: dokaži artefakt u četiri koraka', q: 'Žena 72 godine: RBC 1,9 × 10¹²/L, Hb 112 g/L, MCV 128 fL, MCHC 452 g/L, zastavica. Pacijentkinja je bez simptoma anemije. Kako postupaš?',
    s: ['<b>Nemoguć broj</b>: MCHC 452 g/L ne postoji u živoj ćeliji → artefakt (zakon 7). Hb (meren posle lize) je verovatno tačan; RBC i MCV nisu.', '<b>Mehanizam</b>: na sobnoj temperaturi IgM antitela slepljuju eritrocite – aparat broji nakupinu kao jedan veliki eritrocit → RBC ↓, MCV ↑, Hct ↓ → izračunati MCHC ↑↑.', '<b>Dokaz</b>: uzorak zagrejati na 37 °C (15–30 min) i odmah izmeriti → RBC i MCV se vraćaju, MCHC postaje normalan. Razmaz: nakupine.', '<b>Klinika</b>: hladni aglutinini mogu biti posle infekcije (mikoplazma, EBV) ili bolest hladnih aglutinina (klonska B-ćelijska) – DAT (C3d), hemoliza, krvna slika ponoviti iz zagrejanog uzorka.'],
    z: 'Nemoguć MCHC → misli na fiziku (nakupine, lipemija), dokaži zagrevanjem ili zamenom plazme, pa tek onda tumači.' },
]);

DOP('l_anem', [
  { k: 'q', h: 'Zašto LDH u megaloblastnoj', q: 'Zašto megaloblastna anemija ima LDH i bilirubin visoke kao u hemolizi, a retikulociti su niski?', o: ['Eritroblasti umiru u samoj srži (neefikasna eritropoeza) – raspad ćelija bez izlaska u krv', 'Postoji i autoimuna hemoliza', 'B12 diže LDH', 'Laboratorijski artefakt'], e: 'Zakon 1: retikulociti razdvajaju „umiru u srži” (nizak) od „umiru u krvi” (visok).' },
  { k: 'q', h: 'Anemija hronične bolesti', q: 'Zašto anemija hronične bolesti postaje mikrocitna tek kad traje dugo?', o: ['Hepcidin zaključava gvožđe postepeno – rano je normocitna, kasnije srž ostaje bez gvožđa', 'Upala razgrađuje hemoglobin', 'Uvek je makrocitna', 'Bubreg gubi gvožđe'], e: 'Zakon 3 i 4.' },
]);

DOP('l_fe', [
  { k: 'q', h: 'Zašto nizak feritin ne laže', q: 'Zašto feritin < 30 µg/L dokazuje manjak gvožđa i kod pacijenta sa upalom?', o: ['Upala feritin samo podiže – ako je i pored toga nizak, zalihe su zaista prazne', 'Upala snižava feritin', 'Feritin nema veze sa zalihama', 'Treba ga uvek ponoviti 3 puta'], e: 'Zakon akutne faze radi samo u jednom smeru: visoki feritin može da sakrije manjak, nizak ne može da ga izmisli.' },
  { k: 'q', h: 'Zašto gvožđe svaki drugi dan', q: 'Zašto se oralno gvožđe sve češće daje svaki drugi dan, a ne više puta dnevno?', o: ['Doza gvožđa podiže hepcidin ~24 h i smanjuje apsorpciju sledeće doze', 'Gvožđe je toksično svaki dan', 'Jeftinije je', 'Ne apsorbuje se ujutru'], e: 'Hepcidin kao čuvar kapije (zakon 1 – ulaz). Manje nuspojava, slična ili bolja ukupna apsorpcija.' },
]);

DOP('l_hemol', [
  { k: 'q', h: 'Haptoglobin i upala', q: 'Hemoliza je verovatna (LDH ↑, retikulociti ↑, bilirubin ↑), a haptoglobin normalan, CRP 140. Zašto?', o: ['Haptoglobin je reaktant akutne faze – upala ga podiže i maskira potrošnju', 'Hemoliza je isključena', 'Haptoglobin raste u hemolizi', 'Laboratorijska greška'], e: 'Zakon akutne faze iz biohemije u hematologiji. Obrnuto: nizak haptoglobin bez hemolize – ciroza, urođeni manjak.' },
  { k: 'q', h: 'Zašto DAT pozitivan', q: 'Šta pozitivan DAT (direktni Kumbsov test) dokazuje?', o: ['Na eritrocitima pacijenta su vezana antitela (IgG) ili komplement (C3d) – imuni mehanizam', 'Hemoliza sigurno postoji', 'Pacijent je dobio pogrešnu krv', 'Manjak G6PD'], e: 'DAT dokazuje vezivanje, ne razaranje: može biti pozitivan bez hemolize (lekovi, IVIG), a negativan kod ne-imunih hemoliza.' },
]);

DOP('l_tal', [
  { k: 'q', h: 'Zašto gvožđe menja HbA2', q: 'Zašto se kod mikrocitoze prvo popravlja manjak gvožđa, pa tek onda tumači HbA2?', o: ['Manjak gvožđa snižava HbA2 i može sakriti β-nosioca (HbA2 „normalan”)', 'Gvožđe povećava HbF', 'Talasemija ne postoji uz manjak gvožđa', 'HbA2 se ne menja'], e: 'Zakon 0 + zakon 3: dva uzroka mikrocitoze mogu postojati istovremeno.' },
  { k: 'q', h: 'Zašto je RBC visok', q: 'Zašto nosilac talasemije ima visok broj eritrocita uz mikrocitozu?', o: ['Srž pravi normalan broj ćelija (ili više), ali svaka ima manje hemoglobina – Mentzerov indeks < 13', 'Talasemija stimuliše EPO jako', 'RBC je artefakt', 'Gvožđa ima previše'], e: 'Kod manjka gvožđa srž nema sirovinu i pravi i manje ćelija – RBC je nizak.' },
]);

DOP('l_srp', [
  { k: 'q', h: 'Zašto kriza', q: 'Zašto dehidratacija, infekcija, hladnoća i hipoksija izazivaju vazookluzivnu krizu kod HbSS?', o: ['Svi povećavaju deoksi-HbS i koncentraciju Hb u ćeliji – polimerizacija je brža', 'Snižavaju HbF', 'Razgrađuju trombocite', 'Povećavaju HbA'], e: 'Polimerizacija zavisi od kiseonika, koncentracije HbS (dehidratacija), pH i vremena prolaska kroz kapilare.' },
]);

DOP('l_membr', [
  { k: 'q', h: 'Zašto G6PD normalan u krizi', q: 'Zašto aktivnost G6PD može biti normalna odmah posle hemolitičke krize?', o: ['Najstariji eritrociti (najmanje enzima) su razoreni; mladi retikulociti imaju više G6PD', 'G6PD raste u krizi', 'Krv je hemolizovana', 'Test je pogrešan'], e: 'Zakon 4 – starost ćelija. Ponoviti posle 2–3 meseca ili meriti uz odnos prema retikulocitima.' },
  { k: 'q', h: 'Zašto MCHC kod sferocita', q: 'Zašto je MCHC visok kod nasledne sferocitoze?', o: ['Ćelija gubi membranu i vodu više nego hemoglobin – gušća je', 'Sferociti imaju više hemoglobina', 'Uvek artefakt', 'MCHC je nizak'], e: 'Zakon 3: jedini pravi razlozi za visok MCHC su gubitak membrane ili vode.' },
]);

DOP('l_koag', [
  { k: 'log', h: 'Obrazac krvarenja pre testova', q: 'Tri pacijenta: A – krvarenje iz desni i obilne menstruacije od mladosti; B – mladić sa spontanim otokom kolena; C – krvarenje 2 dana posle vađenja zuba koje je prvo stalo. Šta očekuješ u laboratoriji?',
    s: ['<b>A</b> – sluzokože, odmah → primarna hemostaza: trombociti (broj, funkcija – PFA, agregacija) i <b>von Willebrand</b> (antigen, aktivnost, FVIII). PT/aPTT mogu biti normalni.', '<b>B</b> – duboko, zglob → faktori: aPTT produžen, korigovan u mešanju → FVIII ili FIX (hemofilija A/B).', '<b>C</b> – odloženo, posle početnog ugruška → nestabilan ugrušak: <b>FXIII</b> (PT i aPTT normalni!), hiperfibrinoliza, ponekad blaga hemofilija.', 'Zaključak: klinički obrazac bira testove; normalni PT/aPTT ne isključuju poremećaj (zakon 6).'],
    z: 'Sluzokože = trombociti/vWF; zglobovi i mišići = faktori (aPTT); odloženo uz normalne PT i aPTT = FXIII/fibrinoliza.' },
  { k: 'q', h: 'Zašto FXII ne krvari', q: 'Zašto težak manjak FXII jako produžava aPTT, a pacijent ne krvari?', o: ['FXII je potreban za kontaktnu aktivaciju u epruveti; in vivo koagulaciju pokreće tkivni faktor', 'FXII nadoknađuje FVIII', 'Pacijent ima i trombofiliju', 'aPTT je artefakt'], e: 'Zakon 6: test u epruveti ≠ hemostaza u telu.' },
]);

DOP('l_koaggr', [
  { k: 'q', h: 'Zašto anti-Xa odmah', q: 'Zašto se uzorak za anti-Xa (praćenje heparina) mora brzo centrifugirati?', o: ['Trombociti u uzorku oslobađaju PF4 koji neutrališe heparin – anti-Xa lažno nizak', 'Heparin isparava', 'Faktor Xa se razgrađuje', 'Hemoliza nastaje odmah'], e: 'Zakon 7 – i uzorak „živi” posle vađenja.' },
]);

DOP('l_plt', [
  { k: 'log', h: 'Trombocitopenija kroz tri zakona', q: 'PLT 42 × 10⁹/L kod pacijenta na intenzivnoj nezi. Kako za tri koraka sužavaš uzrok?',
    s: ['<b>Zakon 7 – stvarno?</b> Histogram, zastavica, razmaz (nakupine), citratna epruveta.', '<b>Zakon 2 – koliko loza?</b> Samo trombociti → potrošnja ili lek; sve loze → srž, sepsa sa supresijom, B12, slezina.', '<b>Zakon 1 – proizvodnja ili potrošnja?</b> IPF visok → potrošnja (DIK – PT ↑, fibrinogen ↓, D-dimer ↑; TTP – šistociti, LDH, ADAMTS13; HIT – heparin 5–10 dana, 4T skor; krvarenje, transfuzije – razblaženje). IPF nizak → srž (sepsa, lekovi – linezolid, valproat).', '<b>Zakon 4 – vreme</b>: pad tokom 5.–10. dana heparina = HIT dok se ne dokaže suprotno.'],
    z: 'Stvarno → koliko loza → proizvodnja ili potrošnja → kada je počelo. Četiri pitanja pokrivaju gotovo svaku trombocitopeniju.' },
]);

DOP('l_wbc', [
  { k: 'q', h: 'Zašto kortizol menja leukocite', q: 'Zašto glukokortikoidi daju neutrofiliju, limfopeniju i eozinopeniju?', o: ['Neutrofili se odlepe od zida krvnih sudova (demarginacija) i sporije izlaze u tkivo; limfociti i eozinofili se preusmere u tkiva i umiru', 'Kortizol stimuliše srž da pravi limfocite', 'Kortizol razgrađuje neutrofile', 'Nema efekta'], e: 'Zakon 5: reakcija bez bolesti. Eozinofilija uz stres → misli na manjak kortizola (Adison) – veza sa endokrinologijom.' },
  { k: 'q', h: 'Leukemoidna ili HML', q: 'WBC 48 × 10⁹/L, pacijent sa pneumonijom, toksične granulacije, nema bazofilije, nema splenomegalije, CRP 240. Šta je verovatnije?', o: ['Leukemoidna reakcija – uzrok postoji, prolaziće sa lečenjem', 'HML – odmah koštana srž', 'Akutna leukemija', 'Artefakt'], e: 'Zakon 5. Ako ne prolazi, ili postoje bazofilija i mijelocitni pik – BCR::ABL1.' },
]);

DOP('l_razmaz', [
  { k: 'q', h: 'Zašto ciljaste ćelije', q: 'Zašto se ciljaste ćelije vide i kod bolesti jetre i kod talasemije?', o: ['U oba slučaja je membrana prevelika u odnosu na sadržaj – višak holesterola u membrani (jetra) ili manjak hemoglobina (talasemija, HbC)', 'Obe bolesti daju hemolizu', 'To je artefakt sušenja', 'Nema zajedničkog razloga'], e: 'Zakon 3: oblik = odnos membrane i sadržaja.' },
  { k: 'q', h: 'Zašto suzaste ćelije', q: 'Zašto su suzaste ćelije (dakriociti) trag mijelofibroze?', o: ['Eritrociti se deformišu dok se probijaju kroz fibroznu srž i slezinu (ekstramedularna hematopoeza)', 'To su mladi retikulociti', 'Nastaju od hladnih aglutinina', 'Znak manjka B12'], e: 'Zakon 2: leukoeritroblastna slika + suzaste ćelije = mehanički poremećena srž.' },
]);

DOP('l_akut', [
  { k: 'q', h: 'Zašto APL krvari', q: 'Zašto akutna promijelocitna leukemija daje tešku koagulopatiju (fibrinogen ↓↓)?', o: ['Granule promijelocita oslobađaju prokoagulantne materije i aktivatore fibrinolize (aneksin II) – DIK i hiperfibrinoliza', 'Leukemija razgrađuje trombocite', 'Manjak vitamina K', 'Heparin iz katetera'], e: 'Zato je APL hitno stanje: ATRA odmah, nadoknada fibrinogena i trombocita.' },
]);

DOP('l_hll', [
  { k: 'q', h: 'Zašto senke', q: 'Zašto se na razmazu HLL vide „senke” (razmrljane ćelije)?', o: ['Klonski limfociti su krhki – pucaju pri razmazivanju; dodatak albumina pre razmazivanja smanjuje broj senki i omogućava tačan diferencijal', 'To su mrtve ćelije iz srži', 'Artefakt boje', 'To su trombociti'], e: 'Morfologija kao fizički trag klona (zakon 5 – jednoličnost i osobine klona).' },
]);

DOP('l_mpn', [
  { k: 'q', h: 'Zašto je EPO nizak', q: 'Zašto je kod policitemije vere EPO nizak, a kod sekundarne eritrocitoze normalan ili visok?', o: ['JAK2 klon raste bez EPO signala; bubreg „vidi” višak kiseonika i gasi EPO. Kod hipoksije bubreg pojačava EPO', 'PV razgrađuje EPO', 'EPO se ne stvara kod muškaraca', 'Laboratorijska greška'], e: 'Zakon autonomije (endokrinologija) u hematologiji: klon ne sluša regulator – regulator je potisnut.' },
  { k: 'q', h: 'Zašto kalijum kod trombocitoze', q: 'Pacijent sa ET (PLT 1200 × 10⁹/L) ima K 6,4 u serumu bez EKG promena. Šta uraditi?', o: ['Izmeriti K u plazmi (heparin) – trombociti oslobađaju K pri zgrušavanju (pseudohiperkalijemija)', 'Hitno lečiti hiperkalijemiju', 'Hemodijaliza', 'Ponoviti sutra iz seruma'], e: 'Zakon 7 i biohemijski zakon „adrese”: K je unutarćelijski.' },
]);

DOP('l_mds', [
  { k: 'q', h: 'MDS ili reakcija', q: 'Starija osoba, MCV 104, blaga citopenija. Šta najpre mora biti isključeno pre MDS-a?', o: ['B12, folat, bakar, alkohol, lekovi, hipotireoza, jetra, HIV – reverzibilni uzroci displazije', 'Ništa – odmah biopsija', 'Samo gvožđe', 'Hemoglobinopatija'], e: 'Zakon 5: displazija može biti reakcija (manjak, toksin). Klon se dokazuje trajnošću i genetikom.' },
]);

(function () {
  const i = LES.findIndex((l) => l.id === 'l_hemzak'), j = LES.findIndex((l) => l.id === 'l_kks'); if (i > -1 && j > -1 && i > j) { const [x] = LES.splice(i, 1); LES.splice(j, 0, x); }
  ['l_kks', 'l_anem', 'l_fe', 'l_hemol', 'l_plt', 'l_wbc', 'l_mpn', 'l_koag', 'l_kksgr', 'l_biozak', 'l_endozak'].forEach((id) => DVZ(id, ['l_hemzak']));
})();
