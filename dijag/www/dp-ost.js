/* Urin, kvalitet, serologija i autoimunost – zakoni oblasti i dopune svih lekcija (i patofiziologije i tumorskih markera) */
'use strict';

/* ================= URIN: ŠEST ZAKONA ================= */
addLesson({
  id: 'l_urzak', m: 'urin', ic: '🗝️', min: 24,
  t: 'Urin kao jedan sistem: šest zakona',
  d: 'Urin je odgovor bubrega na stanje krvi; filter, tubul ili donji trakt; koncentracija menja svaki nalaz; pH odlučuje šta se taloži i šta preživi; urin je živ uzorak; svaki nesklad trake i mikroskopa je informacija',
  uvod: 'Analiza urina deluje kao spisak polja trake i slika iz mikroskopa. A zapravo je to <b>jedan izveštaj bubrega</b>: šta je filtrirao, šta je vratio, koliko je vode zadržao i šta se desilo u mokraćnim putevima i u epruveti. Šest zakona ti omogućavaju da svako polje i svaki element sedimenta smestiš na pravo mesto.',
  pre: [],
  cilj: ['nalaz urina tumačiš prema stanju krvi, a ne samo prema referentnom opsegu', 'svaki nalaz smestiš u glomerul, tubul ili donji trakt', 'uzmeš u obzir koncentraciju, pH i starost uzorka', 'nesklad trake i sedimenta pretvoriš u dijagnostički trag'],
  rel: ['l_urtr', 'l_ursed', 'l_urery', 'l_urcil', 'l_urkris', 'l_urprot', 'l_pfbub', 'l_biozak'],
  steps: [
    { k: 't', h: 'Zakon 1: urin je odgovor na stanje krvi', b: [
      ['Bubreg nema „normalan urin” – ima <b>primeren odgovor</b>. Zato se urin tumači u paru sa krvlju, kao hormon sa regulatorom:', ['hipovolemija → bubreg <b>čuva so</b>: Na u urinu &lt; 20 mmol/L, FeNa &lt; 1 %, urin koncentrovan; visok Na u urinu tada znači da bubreg <b>ne može</b> (ATN, diuretik, manjak aldosterona);', 'hiponatremija → bubreg treba da izbaci vodu (osmolalnost urina &lt; 100); koncentrovan urin = ADH deluje neprimereno;', 'hipernatremija → urin treba da bude maksimalno koncentrovan; razblažen = diabetes insipidus;', 'hipokalijemija → K u urinu treba da je &lt; 20–30 mmol/L; više = bubrežni gubitak;', '<b>glukoza u urinu</b> = glukoza u krvi iznad praga (~10 mmol/L) <b>ili</b> snižen prag (SGLT2 inhibitori, trudnoća, oštećen proksimalni tubul).'], 'Isti broj (npr. Na u urinu 40 mmol/L) može biti normalan, ispravan ili patološki – zavisno od toga šta krv „traži”.'] ],
      key: 'Urin se ne poredi sa referencom, nego sa onim što bi zdrav bubreg uradio u tom stanju krvi.' },
    { k: 't', h: 'Zakon 2: filter, tubul ili donji trakt', b: [
      '<table class="mini"><tr><th>Mesto</th><th>Trag u urinu</th></tr><tr><td><b>Glomerul</b> (filter)</td><td>albuminurija (ACR), dismorfni eritrociti i akantociti, <b>eritrocitni cilindri</b>, lipidurija (ovalna masna tela, malteški krst) kod nefrotskog</td></tr><tr><td><b>Tubul</b> (fabrika za povraćaj)</td><td>mali proteini (β2-mikroglobulin, laki lanci), glukozurija uz normalnu glikemiju, fosfaturija, aminoacidurija, nemogućnost koncentrovanja ili zakišeljavanja; tubulske ćelije i smeđi granulirani cilindri (ATN); leukocitni cilindri i eozinofili (AIN)</td></tr><tr><td><b>Donji trakt</b> (bešika, prostata, uretra)</td><td>izomorfni eritrociti, ugrušci, leukociti i bakterije bez cilindara, prelazni epitel</td></tr></table>',
      ['<b>Cilindar je potpis bubrega</b>: nastaje samo u tubulu (uromodulin), pa sve što je u njemu zarobljeno (eritrociti, leukociti, ćelije) potiče iz bubrega. Leukociturija sa leukocitnim cilindrima = pijelonefritis ili AIN, bez cilindara = najčešće bešika.', 'Za GFR urin ne govori direktno – njega meri krv (kreatinin, cistatin C). Urin govori <b>gde</b> je oštećenje i <b>kakvo</b> je.'] ],
      key: 'Glomerul: albumin, dismorfni Er, Er cilindri. Tubul: mali proteini, glukoza, fosfat, tubulske ćelije, granulirani cilindri. Donji trakt: izomorfni Er, leukociti bez cilindara. Cilindar = bubreg.' },
    { k: 'q', h: 'Primeni zakone 1 i 2', q: 'Glukoza u krvi 5,2 mmol/L, glukoza na traci 2+, fosfat u krvi nizak, β2-mikroglobulin u urinu visok, pacijent ne uzima SGLT2 inhibitore. Gde je kvar?', o: ['Proksimalni tubul (Fankonijev obrazac) – ne vraća glukozu, fosfat, male proteine', 'Glomerul', 'Dijabetes', 'Donji mokraćni put'], e: 'Glukozurija bez hiperglikemije + fosfaturija + tubulski proteini = tubul. Uzroci: lekovi (tenofovir, ifosfamid), laki lanci (mijelom), Vilson, nasledni.' },
    { k: 't', h: 'Zakoni 3 i 4: koncentracija i pH', b: [
      ['<b>Koncentracija</b> menja sve: razblažen urin (specifična težina ~1,005) može „sakriti” proteine, ćelije i cilindre i dati lažno negativnu traku; u hipotoničnom urinu eritrociti i leukociti bubre i <b>pucaju</b> (senke, traka + a sediment −). Koncentrovan urin preuveličava nalaz. Zato se proteinurija izražava <b>odnosom prema kreatininu</b> (ACR, PCR) – kreatinin „poništava” razblaženje (zakon odnosa iz biohemije).', '<b>pH</b> odlučuje šta <b>preživi</b> i šta se <b>taloži</b>:', ['alkalan urin (pH &gt; 7): cilindri se rastvaraju, ćelije se raspadaju; talože se fosfati, struvit, Ca-fosfat; uzroci – ureaza (Proteus), star uzorak, vegetarijanska ishrana, distalna RTA uz acidozu u krvi;', 'kiseo urin (pH &lt; 6): urati, mokraćna kiselina, Ca-oksalat, cistin; uzroci – meso, acidoza, gojaznost i insulinska rezistencija (malo amonijaka → kamenci mokraćne kiseline).'], '<b>Paradoks za pamćenje</b>: acidoza u krvi + alkalan urin = bubreg <b>ne može da zakiseli</b> (distalna RTA).'] ],
      key: 'Razblažen urin krije patologiju i lizira ćelije – zato ACR/PCR. Alkalan urin rastvara cilindre i taloži fosfate; kiseo taloži urate i cistin. Acidoza + alkalan urin = distalna RTA.' },
    { k: 't', h: 'Zakoni 5 i 6: urin je živ, a nesklad je trag', b: [
      ['<b>Urin je živ uzorak</b>: posle ~2 h na sobnoj temperaturi bakterije se množe, troše glukozu, pretvaraju ureu u amonijak (pH raste), cilindri i ćelije se raspadaju, aceton isparava, bilirubin se razgrađuje na svetlu, urobilinogen oksiduje. Star uzorak „izmišlja” infekciju i „briše” bubrežne nalaze.', '<b>Traka meri hemiju, mikroskop meri čestice</b> – svaki nesklad ima objašnjenje:', ['krv + na traci, eritrocita nema → liza (razblažen, alkalan, star), <b>hemoglobin</b> (intravaskularna hemoliza – plazma ružičasta) ili <b>mioglobin</b> (rabdomioliza – plazma bistra, CK ↑↑);', 'eritrociti u sedimentu, traka − → askorbinska kiselina (redukuje reakciju), vrlo koncentrovan urin;', 'leukocitna esteraza +, leukocita nema → raspadnuti leukociti (star, razblažen urin); leukociti bez esteraze → limfociti (ne sadrže esterazu);', 'nitrit − ne isključuje infekciju: enterokok, stafilokoke i pseudomonas ne pretvaraju nitrat; urin kratko u bešici (&lt; 4 h); razblažen urin;', 'proteini na traci −, a PCR visok → <b>laki lanci</b> ili tubulski proteini (traka vidi pretežno albumin).'] ] ],
      key: 'Star urin: alkalan, bez glukoze i ketona, bez cilindara, sa bakterijama. Nesklad trake i sedimenta: liza, Hb/mioglobin, vitamin C, limfociti, nitrit-negativne bakterije, laki lanci.' },
    { k: 'tf', h: 'Proveri zakone', items: [
      ['Leukocitni cilindri dokazuju da upala potiče iz bubrega.', true, 'Cilindar nastaje u tubulu.'],
      ['Glukozurija uvek znači hiperglikemiju.', false, 'SGLT2 inhibitori, trudnoća, oštećen tubul.'],
      ['U alkalnom urinu cilindri se bolje čuvaju.', false, 'Rastvaraju se.'],
      ['Mioglobinurija daje pozitivnu „krv” na traci bez eritrocita u sedimentu.', true, 'Traka meri hem.'],
      ['Negativan nitrit isključuje urinarnu infekciju.', false, 'Mnoge bakterije ne redukuju nitrat; kratko zadržavanje.'],
    ] },
    { k: 'log', h: 'Svih šest zakona u jednom nalazu', q: 'Muškarac 34 godine, posle maratona, tamna mokraća. Traka: krv 3+, proteini 1+, pH 5,5, specifična težina 1,030. Sediment: 0–2 Er/HPF, smeđi granulirani cilindri, tubulske ćelije. Kreatinin 210 µmol/L (osnovni 90). Kako razmišljaš?',
      s: ['<b>Zakon 6</b>: krv 3+ bez eritrocita → hem pigment. Plazma bistra (bez hemolize) i CK u krvi → <b>mioglobin</b> (rabdomioliza).', '<b>Zakon 2</b>: smeđi granulirani („muddy brown”) cilindri + tubulske ćelije = <b>tubul</b> → akutna tubulska nekroza (mioglobin je toksičan za tubul, naročito u kiselom i koncentrovanom urinu).', '<b>Zakon 3 i 4</b>: koncentrovan, kiseo urin pogoduje taloženju mioglobina u tubulima – zato je lečenje obilna tečnost (razblažiti, povećati protok).', '<b>Zakon 1</b>: posle nadoknade tečnosti, Na u urinu i FeNa pokazuju da li tubul radi (ATN – FeNa &gt; 2 %; prerenalno – &lt; 1 %; mioglobinurija može rano dati nizak FeNa).', '<b>Zakon 5</b>: uzorak pregledati odmah – cilindri i tubulske ćelije se brzo raspadaju.'],
      z: 'Traka kaže „hem”, sediment kaže „tubul”, krv kaže „mišić i GFR” – tri izvora zajedno daju rabdomiolizu sa ATN.' },
    { k: 'veza', h: 'Gde se zakoni primenjuju', b: 'Zakon 1: natrijum, AKI, proteinurija. Zakon 2: hematurija, cilindri, ćelije. Zakon 3–4: traka i kristali. Zakon 5–6: priprema i traka.', to: ['l_urtr', 'l_ursed', 'l_ursprep', 'l_urery', 'l_urcel', 'l_urcil', 'l_urkris', 'l_urprot', 'l_pfbub', 'l_na', 'l_bub', 'l_biozak'] },
    { k: 'sum', pts: ['Zakon 1: urin je primeren ili neprimeren odgovor na stanje krvi.', 'Zakon 2: glomerul (albumin, dismorfni Er, Er cilindri) – tubul (mali proteini, glukoza, fosfat, granulirani cilindri) – donji trakt.', 'Zakon 3: koncentracija – razblažen urin krije i lizira; zato ACR/PCR.', 'Zakon 4: pH – alkalan rastvara cilindre i taloži fosfate; kiseo taloži urate i cistin.', 'Zakon 5–6: urin je živ (2 h); svaki nesklad trake i sedimenta ima objašnjenje.'] },
  ],
  test: [
    { q: 'Hipotenzivan pacijent, Na u urinu 62 mmol/L, FeNa 3 %, smeđi cilindri:', o: ['Akutna tubulska nekroza – tubul ne čuva so', 'Prerenalno', 'Postrenalno', 'Normalan nalaz'], e: 'Zakon 1 i 2.' },
    { q: 'Sistemska acidoza, pH urina 7,2, normalan anjonski procep:', o: ['Distalna RTA – bubreg ne može da zakiseli', 'Proliv', 'Laktatna acidoza', 'Star uzorak'], e: 'Zakon 4 + biohemija.' },
  ],
});

/* ================= KVALITET: ŠEST ZAKONA ================= */
addLesson({
  id: 'l_kvalzak', m: 'kval', ic: '🗝️', min: 22,
  t: 'Kvalitet rezultata kao jedan sistem: šest zakona',
  d: 'Rezultat = biologija + preanalitika + analitička greška; većina grešaka je pre aparata; plauzibilnost (nemogući brojevi i kombinacije); delta i RCV; smer greške otkriva mehanizam; kontrola meri metodu, a ne uzorak',
  uvod: 'Kada pogledaš broj na nalazu, vidiš zbir: <b>pravu vrednost</b> pacijenta, njegovu <b>dnevnu varijaciju</b>, sve što se desilo <b>pre aparata</b> i <b>grešku metode</b>. Laboratorijski stručnjak se razlikuje od aparata po tome što zna da te delove razdvoji. Šest zakona ti daju redosled razmišljanja kada broj „ne liči na pacijenta”.',
  pre: [],
  cilj: ['razdvojiš biološku, preanalitičku i analitičku komponentu rezultata', 'prepoznaš nemoguće brojeve i nemoguće kombinacije', 'koristiš RCV i delta proveru', 'iz smera greške zaključiš mehanizam', 'znaš šta interna kontrola može, a šta ne može da otkrije'],
  rel: ['l_pre', 'l_hil', 'l_qc', 'l_ref', 'l_imuno', 'l_hetero', 'l_biot', 'l_kksgr', 'l_koaggr'],
  steps: [
    { k: 't', h: 'Zakon 1 i 2: od čega je sastavljen broj – i gde se najčešće kvari', b: [
      ['<b>Rezultat = prava vrednost + biološka varijacija + preanalitika + analitička greška</b> (sistematska – pomak, i slučajna – rasipanje).', '<b>Biološka varijacija</b>: isti zdrav čovek ima različite vrednosti iz dana u dan (CVi) – mala za Na i Ca, velika za trigliceride, CRP, gvožđe, kortizol. Plus ritam (kortizol, gvožđe, TSH), položaj tela, obrok, napor.', '<b>Preanalitika</b> je izvor većine laboratorijskih grešaka (u literaturi oko 60–70 %): pogrešan pacijent, pogrešna epruveta ili redosled, kontaminacija (EDTA, infuzija), hemoliza, nedovoljno punjenje, predugo stajanje, temperatura, vreme vađenja (lekovi, TDM).', '<b>Analitika</b> je danas najmanji deo greške – ali kada se pokvari, pogađa sve pacijente u seriji.', '<b>Postanalitika</b>: prepis, jedinice, pogrešan referentni opseg, kasno javljena kritična vrednost.'] ],
      key: 'Broj = biologija + preanalitika + analitika. Najčešće greši preanalitika; analitička greška je ređa, ali pogađa celu seriju.' },
    { k: 't', h: 'Zakon 3: plauzibilnost – nemogući brojevi i nemoguće kombinacije', b: [
      '<table class="mini"><tr><th>Nalaz</th><th>Zašto je nemoguć (ili sumnjiv)</th><th>Najčešći uzrok</th></tr><tr><td>K 7,8, pacijent dobro, EKG uredan</td><td>život bi bio ugrožen</td><td>hemoliza, EDTA, trombocitoza, pesnica</td></tr><tr><td>K ↑ + Ca ↓↓ + ALP ↓</td><td>tri analita „pogođena” istovremeno</td><td>EDTA kontaminacija</td></tr><tr><td>Glukoza 40 mmol/L + Na i K niski</td><td>razblaženje</td><td>uzorak iz ruke sa infuzijom</td></tr><tr><td>MCHC &gt; 370 g/L</td><td>ćelija ne može biti toliko „puna”</td><td>hladni aglutinini, lipemija</td></tr><tr><td>Anjonski procep &lt; 3</td><td>elektroneutralnost</td><td>greška Cl/Na, paraprotein, bromid</td></tr><tr><td>Na 118 bez simptoma, mlečan serum</td><td>osmolalnost normalna</td><td>pseudohiponatremija (indirektni ISE)</td></tr><tr><td>TSH ↓ + fT4 ↑ + TRAb ↑, bez simptoma</td><td>klinika ne odgovara</td><td>biotin</td></tr></table>',
      ['Pravilo: pre nego što poveruješ broju, pitaj <b>da li je fiziološki moguć</b> i <b>da li odgovara pacijentu</b>. Kombinacija analita koji se istovremeno pomere „u čudnom pravcu” skoro uvek ima jedan zajednički uzrok u epruveti.'] ],
      key: 'Nemoguć broj ili nemoguća kombinacija → epruveta, ne pacijent: hemoliza, EDTA, infuzija, aglutinini, lipemija, biotin.' },
    { k: 't', h: 'Zakon 4: delta i RCV – da li je promena stvarna', b: [
      ['Dve vrednosti iste osobe uvek se razlikuju. Promena je stvarna tek kada je veća od <b>RCV</b> (referentne promene): RCV ≈ 2,77 × √(CVa² + CVi²) (za 95 % sigurnosti, dvosmerno).', 'Primer: kreatinin – CVa ~3 %, CVi ~4,5 % → RCV ≈ 2,77 × 5,4 ≈ <b>15 %</b>. Porast sa 80 na 90 µmol/L (12 %) je šum; sa 80 na 100 (25 %) je stvarna promena.', '<b>Delta provera</b> radi obrnuto: promena koja je <b>prevelika</b> za vreme koje je prošlo i za kliničku situaciju (MCV promenjen za 10 fL za jedan dan, krvna grupa „promenjena”, HbA1c pao za 3 % za nedelju) – misli na <b>zamenu uzorka</b> ili grešku.', 'Analiti sa niskim <b>indeksom individualnosti</b> (svako ima uzak lični opseg u širokom populacionom – kreatinin, TSH, Hb) prate se kroz promenu kod iste osobe; populacioni opseg tu „kasni”.'] ],
      key: 'Promena manja od RCV je šum (kreatinin ~15 %). Promena prevelika za vreme i kliniku = zamena uzorka ili greška.' },
    { k: 'q', h: 'Primeni zakon 4', q: 'Kreatinin iste osobe: 72 µmol/L prošle godine, sada 86 µmol/L (19 % više), oba u referentnom opsegu. RCV ~15 %. Tumačenje?', o: ['Promena je verovatno stvarna – vredi proveriti uzrok (lekovi, dehidratacija, albuminurija) i ponoviti', 'Oba su normalna – ništa', 'Laboratorijska greška sigurno', 'Treba odmah nefrolog'], e: 'Zakon 4 + indeks individualnosti: lični opseg je uži od populacionog.' },
    { k: 't', h: 'Zakoni 5 i 6: smer greške i granice kontrole', b: [
      ['<b>Smer greške otkriva mehanizam</b> – zato je korisno znati kako metoda radi:', ['<b>sendvič</b> imunotest: biotin i hook → lažno <b>nisko</b>; heterofilna antitela → najčešće lažno <b>visoko</b>;', '<b>kompetitivni</b> imunotest: biotin → lažno <b>visoko</b> (isti uzrok, suprotan smer);', '<b>Trinder</b> (peroksidaza): NAC, metamizol, bilirubin → lažno <b>nisko</b> (kreatinin enzimski, holesterol, TG, urat);', '<b>indirektni ISE</b>: lipemija, paraproteini → Na lažno nizak;', '<b>impedanca</b>: nakupine → manji broj, veća „ćelija”.'], '<b>Interna kontrola meri metodu, a ne uzorak</b>: kontrola „u granicama” znači da aparat i reagens rade – ne znači da je <b>uzorak</b> pacijenta dobar. Hemoliza, EDTA, biotin, heterofilna antitela i zamena uzorka <b>nikad</b> se ne vide na kontroli – njih otkrivaju indeksi (HIL), plauzibilnost, delta i razgovor sa odeljenjem.', 'Obrnuto, kada kontrola „padne”, sumnjivi su <b>svi</b> rezultati od poslednje dobre kontrole – oni se ponavljaju posle otklanjanja greške.'] ],
      key: 'Smer greške = mehanizam (sendvič ↓ / kompetitivni ↑ kod biotina). Kontrola pokriva metodu, ne uzorak; pad kontrole → ponoviti pacijente od poslednje dobre.' },
    { k: 'log', h: 'Sumnjiv rezultat: redosled u šest koraka', q: 'Na odeljenje je poslat K 6,9 mmol/L kod pacijenta bez bolesti bubrega, a lekar zove jer „ne veruje”. Kako postupaš?',
      s: ['<b>Plauzibilnost</b> (zakon 3): klinika, EKG, lekovi (ACE inhibitori, spironolakton, trimetoprim), bubreg.', '<b>Preanalitika</b> (zakon 2): HIL indeks (hemoliza?), Ca i ALP (EDTA?), vreme i temperatura transporta, pesnica, broj trombocita i leukocita.', '<b>Delta</b> (zakon 4): prethodne vrednosti; nagla promena bez razloga.', '<b>Analitika</b> (zakon 6): kontrole tog dana, drugi pacijenti u seriji (da li su svi viši?).', '<b>Potvrda</b>: novi uzorak pravilno izvađen; kod trombocitoze/leukocitoze – K u heparinskoj plazmi ili gasni analizator (zakon 5 – mehanizam).', '<b>Komunikacija</b>: kritičnu vrednost javiti odmah, uz napomenu o sumnji i preporuci za ponavljanje – bezbednost pacijenta je ispred „čistoće” nalaza.'],
      z: 'Plauzibilnost → preanalitika → delta → analitika → potvrda → komunikacija. Isti redosled važi za svaki analit.' },
    { k: 'veza', h: 'Gde se zakoni primenjuju', b: 'Preanalitika i HIL, kontrola kvaliteta, referentni opsezi i RCV, interferencije imunotestova, lažni nalazi u hematologiji i koagulaciji.', to: ['l_pre', 'l_hil', 'l_qc', 'l_ref', 'l_imuno', 'l_hetero', 'l_biot', 'l_kksgr', 'l_koaggr', 'l_metode'] },
    { k: 'sum', pts: ['Zakon 1: rezultat = biologija + preanalitika + analitika (+ postanalitika).', 'Zakon 2: preanalitika je najčešći izvor greške.', 'Zakon 3: nemoguć broj ili kombinacija → traži zajednički uzrok u epruveti.', 'Zakon 4: promena manja od RCV je šum; prevelika – zamena uzorka.', 'Zakon 5–6: smer greške otkriva mehanizam; kontrola meri metodu, ne uzorak.'] },
  ],
  test: [
    { q: 'Kontrola je u granicama, a K kod jednog pacijenta 7,4 uz hemolizu 3+:', o: ['Uzorak je problem – kontrola ne vidi hemolizu; novi uzorak', 'Rezultat je pouzdan jer je kontrola dobra', 'Treba rekalibrisati', 'Javiti kao tačan bez napomene'], e: 'Zakon 6.' },
    { q: 'Biotin u visokoj dozi: TSH (sendvič) i fT4 (kompetitivni) će biti:', o: ['TSH lažno nizak, fT4 lažno visok', 'Oba lažno visoka', 'Oba lažno niska', 'Bez promene'], e: 'Zakon 5 – isti uzrok, suprotan smer.' },
  ],
});

/* ================= ANTITELA (SEROLOGIJA I AUTOIMUNOST): SEDAM ZAKONA ================= */
addLesson({
  id: 'l_antzak', m: 'ser', ic: '🗝️', min: 26,
  t: 'Antitela kao jedan sistem: sedam zakona (serologija i autoimunost)',
  d: 'Vreme (IgM, IgG, aviditet, prozor; antitela prethode autoimunoj bolesti), antitelo nije bolest, pretest verovatnoća, direktan dokaz ili trag, patogeno ili marker antitelo, titar i praćenje, unakrsno i lažno pozitivno',
  uvod: 'Infektivna serologija i autoimuni testovi mere isto – <b>antitela</b>. Jednom protiv mikroba, drugi put protiv sopstvenog tkiva. Zato ih vode isti zakoni: kada se antitelo pojavljuje, šta njegovo prisustvo zaista znači, koliko verovati pozitivnom nalazu i kada antitelo samo izaziva bolest. Ova lekcija povezuje obe oblasti.',
  pre: [],
  cilj: ['odrediš „kada” je infekcija bila iz obrasca IgM, IgG i aviditeta', 'razlikuješ „ikada” od „sada” testove', 'proceniš značenje pozitivnog nalaza prema verovatnoći pre testa', 'razlikuješ patogena antitela od markera', 'znaš koja se antitela prate kvantitativno, a koja jednom mere'],
  rel: ['l_serosn', 'l_hbv', 'l_hiv', 'l_sif', 'l_ana', 'l_atir', 'l_adm', 'l_aadr'],
  steps: [
    { k: 't', h: 'Zakon 1: vreme – antitela imaju svoj redosled', b: [
      ['Posle susreta sa antigenom redosled je uvek isti: <b>antigen/nukleinska kiselina</b> (dani) → <b>IgM</b> (1–2 nedelje) → <b>IgG</b> niskog aviditeta → IgG visokog aviditeta (meseci) → IgG ostaje godinama, IgM nestaje (ali ponekad traje mesecima).', 'Iz toga slede pravila:', ['<b>prozor</b>: rano posle infekcije antitela još nema – negativna serologija ne isključuje svežu infekciju (HIV, sifilis, hepatitis B – zato antigen/RNK i kombinovani testovi);', '<b>dva uzorka</b> u razmaku 2–3 nedelje: serokonverzija (− → +) ili porast titra ≥ 4 puta dokazuje svežu infekciju;', '<b>aviditet</b> datira infekciju: visok aviditet isključuje infekciju u poslednjih ~3–4 meseca (ključno u trudnoći);', '<b>autoantitela prethode bolesti</b> godinama (anti-CCP pre artritisa, GAD/IA-2 pre dijabetesa, anti-TPO pre hipotireoze, anti-21-hidroksilaza pre Adisona) – pozitivan nalaz bez bolesti je <b>rizik</b>, ne dijagnoza.'] ] ],
      key: 'Antigen/RNK → IgM → IgG nizak aviditet → visok aviditet. Prozor = negativno rano. Dva uzorka (serokonverzija, ×4). Autoantitela prethode bolesti godinama.' },
    { k: 't', h: 'Zakon 2 i 3: antitelo nije bolest – i pozitivno zavisi od verovatnoće', b: [
      ['<b>Antitelo pokazuje susret, ne bolest</b>. Pozitivan IgG može značiti: preležanu infekciju (ikada), vakcinu (anti-HBs, ali <b>nikad anti-HBc</b>), <b>pasivna antitela</b> (transfuzija, IVIG, majčin IgG kod deteta do ~18 meseci), autoimunost bez bolesti (ANA kod ~5–20 % zdravih, anti-TPO kod ~10 % žena).', '<b>Pretest verovatnoća</b> (Bajesov zakon) odlučuje šta znači pozitivno. Test sa 98 % specifičnosti u populaciji gde bolest ima 0,5 % ljudi daje više lažno pozitivnih nego pravih: na 10 000 testiranih ~50 bolesnih (≈ 49 pozitivnih) i ~199 lažno pozitivnih → pozitivan nalaz je pravi u samo ~20 %.', 'Zato: testirati kad postoji klinička sumnja (Lajmska bolest, ANA, celijakija), potvrđivati drugim principom (imunoblot, potvrdni test, RNK), i nikad lečiti „pozitivan test” bez klinike.'] ],
      key: 'Antitelo = susret (ikada, vakcina, pasivno, autoimunost bez bolesti). Pri niskoj pretest verovatnoći većina pozitivnih je lažna – testiraj kad sumnjaš, potvrdi drugim principom.' },
    { k: 'q', h: 'Primeni zakon 3', q: 'ANA 1:160, homogeni obrazac, kod žene od 30 godina koja je testirana „sistematski”, bez simptoma, sa normalnom krvnom slikom, urinom i C3/C4. Šta to znači?', o: ['Najverovatnije nalaz bez bolesti – ANA se ne leči; dalje samo ako se pojave simptomi', 'Sigurno lupus', 'Treba odmah kortikosteroidi', 'Ponoviti ANA svakog meseca'], e: 'Niska pretest verovatnoća + nespecifičan test. ANA negativan bi lupus gotovo isključio; pozitivan ga ne dokazuje.' },
    { k: 't', h: 'Zakon 4 i 5: direktan dokaz ili trag – i antitelo koje samo izaziva bolest', b: [
      ['<b>„Sada” testovi</b> dokazuju sam uzročnik: antigen (HBsAg, p24, antigen H. pylori u stolici, izdisajni test), RNK/DNK (HCV RNK, HIV RNK, HBV DNK). <b>„Ikada” testovi</b> su trag: anti-HCV, anti-HBc IgG, treponemski testovi, serologija H. pylori – ostaju pozitivni i posle izlečenja. Zato se <b>izlečenje i aktivnost</b> prate „sada” testovima ili kvantitativnim markerima (RPR titar), a ne „ikada” testovima.', '<b>Patogena antitela</b> sama izazivaju bolest – i njihova koncentracija prati bolest i terapiju: TRAb (Grejvs; prolaze posteljicu → neonatalna tireotoksikoza), anti-GBM (Gudpasčer), anti-AChR (mijastenija), anti-CaSR, antifosfolipidna (tromboze), anti-PLA2R (membranozna nefropatija). <b>Marker antitela</b> samo prate autoimuni proces (ANA, anti-TPO, AMA, GAD) – lečimo posledicu (manjak hormona, upalu), ne broj.'] ],
      key: '„Sada” (antigen, RNK/DNK) prati aktivnost i izlečenje; „ikada” (IgG, anti-HCV, TPHA) ostaje. Patogena antitela (TRAb, anti-GBM, AChR, aPL, PLA2R) prate bolest; markeri (ANA, anti-TPO, GAD) samo signaliziraju.' },
    { k: 't', h: 'Zakoni 6 i 7: titar i lažno pozitivno', b: [
      ['<b>Kvantitet ima smisla samo kada prati bolest</b>: RPR titar (pad ≥ 4 puta = uspeh terapije), anti-dsDNA i C3/C4 (aktivnost lupusa), TRAb (aktivnost Grejvsa i rizik za plod), anti-PLA2R (remisija), anti-Tg (umesto Tg kod karcinoma). Ne ponavljaju se: ANA, anti-TPO, anti-CCP, RF za praćenje – titar ne prati aktivnost.', 'Promena je značajna tek kada pređe <b>dva razblaženja</b> (4 puta) – manje je unutar greške metode (isti zakon RCV kao u kvalitetu).', '<b>Unakrsno i lažno pozitivno</b>:', ['<b>poliklonska aktivacija B-ćelija</b> (EBV, CMV, HIV, autoimunost) → lažno pozitivni IgM na druge mikrobe;', '<b>reumatoidni faktor</b> (IgM protiv IgG) → lažno pozitivan IgM u ELISA testovima;', '<b>antifosfolipidna antitela</b> → lažno pozitivan RPR (netreponemski) uz negativan treponemski;', '<b>prozona</b> (previše antitela) → lažno negativan nerazblažen test (sekundarni sifilis);', '<b>IVIG, transfuzija</b> → pasivna antitela (anti-HBc, druge serologije) nekoliko meseci.'] ] ],
      key: 'Prati se samo kvantitet koji prati bolest (RPR, dsDNA, TRAb, PLA2R). Značajno = 4 puta. Lažno: poliklonska aktivacija, RF, aPL (RPR), prozona, IVIG.' },
    { k: 'tf', h: 'Proveri zakone', items: [
      ['Anti-HBc može biti pozitivan posle vakcinacije protiv hepatitisa B.', false, 'Vakcina sadrži samo HBsAg → samo anti-HBs.'],
      ['Visok aviditet IgG protiv toksoplazme u 10. nedelji trudnoće isključuje infekciju posle začeća.', true, 'Infekcija je starija od ~4 meseca.'],
      ['Anti-TPO treba ponavljati da bi se pratila bolest.', false, 'Marker – meri se jednom.'],
      ['TRAb majke može izazvati hipertireozu novorođenčeta.', true, 'Patogeno IgG antitelo prolazi posteljicu.'],
      ['Pozitivan HIV test antitela kod deteta od 6 meseci dokazuje infekciju.', false, 'Majčin IgG – dokaz RNK/DNK.'],
    ] },
    { k: 'case', h: 'Slučaj: IgM na sve', b: 'Devojka 19 godina, febrilnost, angina, uvećani limfni čvorovi. Lekar je tražio „sve serologije”.',
      lab: [['CMV IgM', 'pozitivan (slabo)', '', '', 'h'], ['Toksoplazma IgM', 'pozitivan (slabo)', '', '', 'h'], ['EBV VCA IgM', 'pozitivan (jako)', '', '', 'h'], ['EBV VCA IgG', 'pozitivan', '', '', 'h'], ['EBNA IgG', 'negativan', '', '', ''], ['Limfociti', '6,8', '× 10⁹/L', '1,0–4,0', 'h'], ['ALT', '146', 'U/L', '< 35', 'h']],
      qs: [
        { q: 'Koja je infekcija u pitanju?', o: ['Akutna EBV mononukleoza; ostali IgM su verovatno lažno pozitivni (poliklonska aktivacija)', 'Tri istovremene infekcije', 'Toksoplazmoza', 'CMV'], e: 'Zakon 7: jak specifičan obrazac (VCA IgM+, IgG+, EBNA−) + klinika; slabi IgM na druge mikrobe su unakrsni.' },
        { q: 'Kako potvrditi da CMV nije uzrok?', o: ['Aviditet CMV IgG i/ili ponoviti za 2–3 nedelje; IgM obično nestaje', 'Lečiti ganciklovirom', 'Ništa – CMV je potvrđen', 'Biopsija jetre'], e: 'Zakon 1: drugi uzorak i aviditet datiraju infekciju.' },
      ] },
    { k: 'veza', h: 'Gde se zakoni primenjuju', b: 'Infektivna serologija (TORCH, EBV, hepatitisi, HIV, sifilis, Borrelia) i autoimunost (ANA, APS, RF/CCP, ANCA, štitasta, dijabetes, nadbubreg, paratireoidea, jajnici).', to: ['l_serosn', 'l_torch', 'l_ebv', 'l_bor', 'l_hbv', 'l_hav', 'l_hiv', 'l_sif', 'l_ana', 'l_aps', 'l_raf', 'l_anca', 'l_orgaut', 'l_atir', 'l_adm', 'l_aadr', 'l_poliaut', 'l_endozak'] },
    { k: 'sum', pts: ['Zakon 1: vreme – antigen/RNK → IgM → IgG → aviditet; prozor; dva uzorka; autoantitela prethode bolesti.', 'Zakon 2: antitelo = susret (ikada, vakcina, pasivno, autoimunost bez bolesti).', 'Zakon 3: pozitivno znači onoliko koliko je bolest verovatna pre testa.', 'Zakon 4: „sada” testovi za aktivnost i izlečenje, „ikada” za istoriju.', 'Zakon 5–7: patogena antitela prate bolest; kvantitet samo kad prati bolest (4×); lažno: poliklonska aktivacija, RF, aPL, prozona, IVIG.'] },
  ],
  test: [
    { q: 'Anti-HCV pozitivan, HCV RNK negativan (dva puta):', o: ['Preležana (ili izlečena) infekcija ili lažno pozitivan skrining – nije aktivna', 'Aktivni hepatitis C', 'Akutni hepatitis C sigurno', 'Treba lečiti'], e: 'Zakon 4: „ikada” vs „sada”.' },
    { q: 'Koje antitelo je patogeno?', o: ['Anti-GBM', 'ANA', 'Anti-TPO', 'AMA'], e: 'Zakon 5.' },
  ],
});

/* ================= DOPUNE: PATOFIZIOLOGIJA ================= */
DOP('l_pfmeh', [
  { k: 'q', h: 'Lanac: laktat i metformin', q: 'Pacijent na metforminu razvije akutno oštećenje bubrega i laktat 9 mmol/L. Koji korak lanca je pokvaren?', o: ['Izlaz – metformin se nakuplja (izlučuje ga bubreg) i koči glukoneogenezu u jetri, pa se laktat ne uklanja', 'Ulaz – mišići prave više laktata', 'Laboratorijska greška', 'Laktat se gubi urinom'], e: 'Alat 1: previše = više nastaje ili manje izlazi. Ovde je presudno smanjeno uklanjanje.' },
]);
DOP('l_pfbub', [
  { k: 'q', h: 'Zašto tri leka zajedno', q: 'Zašto kombinacija ACE inhibitora, nesteroidnog antiinflamatornog leka i diuretika („trostruki udar”) izaziva akutno oštećenje bubrega?', o: ['NSAIL sužava aferentnu arteriolu (manje prostaglandina), ACE inhibitor širi eferentnu (manje angiotenzina II), diuretik smanjuje volumen – filtracioni pritisak pada', 'Svi lekovi su direktno toksični za tubul', 'Izazivaju kamence', 'Blokiraju ureter'], e: 'Mehanizam „ulaza i izlaza” iz glomerula: GFR zavisi od pritiska na oba kraja kapilara.' },
]);
DOP('l_pfna', [
  { k: 'q', h: 'Zašto manjak kortizola obara Na', q: 'Zašto centralni manjak kortizola (bez manjka aldosterona) daje euvolemičnu hiponatremiju?', o: ['Kortizol normalno koči CRH i ADH – bez kortizola ADH raste i zadržava vodu', 'Kortizol izbacuje natrijum', 'Manjak kortizola uvek daje hiperkalijemiju', 'Nema veze sa natrijumom'], e: 'Zato je pre dijagnoze SIADH obavezno proveriti kortizol (i TSH) – veza sa endokrinim zakonom 8.' },
]);
DOP('l_pfkis', [
  { k: 'log', h: 'Anjonski procep urina korak po korak', q: 'Acidoza sa normalnim AP (HCO₃⁻ 14). Urin: Na 30, K 25, Cl 85 mmol/L. Creva ili bubreg?',
    s: ['Bubreg izbacuje kiselinu kao <b>amonijum (NH₄⁺)</b>, koji se ne meri – ali ga prati hlorid (NH₄Cl).', 'UAP = Na + K − Cl = 30 + 25 − 85 = <b>−30 mmol/L</b>.', 'Negativan UAP znači mnogo „nevidljivog” katjona (NH₄⁺) → bubreg <b>pravilno</b> izbacuje kiselinu → gubitak HCO₃⁻ je van bubrega: <b>proliv</b>.', 'Pozitivan UAP uz acidozu = bubreg ne izbacuje NH₄⁺ → <b>RTA</b> (distalna tip 1, tip 4).', 'Zamka: ketoni i drugi nemereni anjoni u urinu čine UAP nepouzdanim – tada osmolalni procep urina.'],
    z: 'Elektroneutralnost važi i za urin: negativan UAP = amonijum se izbacuje = creva; pozitivan = bubreg (RTA).' },
]);
DOP('l_pfkrv', [
  { k: 'q', h: 'Zašto uremija krvari', q: 'Pacijent sa teškom bubrežnom slabošću krvari iz desni, a broj trombocita, PT i aPTT su normalni. Mehanizam?', o: ['Uremijski toksini oštećuju funkciju trombocita i njihovo vezivanje za vWF; pomažu dijaliza, dezmopresin i korekcija anemije', 'Manjak faktora VIII', 'Manjak vitamina K', 'Lupus antikoagulans'], e: 'Tip krvarenja (sluzokože) govori „primarna hemostaza” i kada su brojevi normalni – funkcija, ne broj.' },
]);

/* ================= DOPUNE: URIN ================= */
DOP('l_urtr', [
  { k: 'q', h: 'Zašto nitrit ćuti', q: 'Žena sa tipičnim simptomima cistitisa: leukocitna esteraza +, nitrit −. Zašto nitrit može biti negativan?', o: ['Enterokok i stafilokoke ne pretvaraju nitrat; urin kratko u bešici (< 4 h); razblažen urin; malo nitrata u ishrani', 'Nitrit − isključuje infekciju', 'Leukocitna esteraza je lažna', 'Traka je istekla sigurno'], e: 'Zakon 6 (urin): svaki nesklad ima objašnjenje. Kod simptoma – urinokultura.' },
]);
DOP('l_ursed', [
  { k: 'q', h: 'Zašto Er cilindar dokazuje glomerul', q: 'Zašto eritrocitni cilindar dokazuje da krv potiče iz bubrega (najčešće glomerula)?', o: ['Cilindar nastaje u tubulu – eritrociti su morali ući u tubul iznad, kroz oštećen glomerul', 'Eritrociti se lepe u bešici', 'Cilindar nastaje u ureteru', 'To je artefakt'], e: 'Zakon 2: cilindar je „otisak” mesta nastanka.' },
]);
DOP('l_ursprep', [
  { k: 'q', h: 'Zašto standardizacija', q: 'Zašto se sediment priprema uvek istom zapreminom, silom i vremenom centrifugiranja?', o: ['Da bi broj elemenata po vidnom polju bio uporediv – jača sila oštećuje cilindre i ćelije, slabija ih ne istaloži', 'Zbog brzine rada', 'Zakon to ne zahteva', 'Da bi se uništile bakterije'], e: 'Zakon kvaliteta: bez standardne pripreme „normalne vrednosti” ne važe.' },
]);
DOP('l_urery', [
  { k: 'q', h: 'Zašto dismorfija', q: 'Zašto eritrociti iz glomerula postaju dismorfni?', o: ['Provlače se kroz oštećenu bazalnu membranu, pa prolaze kroz tubule sa promenama osmolalnosti i pH – membrana se oštećuje', 'Bakterije ih oštećuju u bešici', 'Nastaju u uzorku od hladnoće', 'Dolaze iz prostate'], e: 'Mehanički i osmotski stres na dugom putu kroz nefron; eritrociti iz bešike taj put ne prolaze.' },
]);
DOP('l_urcel', [
  { k: 'q', h: 'Sterilna piurija', q: 'Leukociturija 25/HPF, urinokultura sterilna, pacijent nedelju dana na inhibitoru protonske pumpe, kreatinin raste. Misli na:', o: ['Akutni intersticijski nefritis (lek) – leukocitni cilindri, eozinofili', 'Cistitis', 'Kontaminacija', 'Prerenalno'], e: 'Zakon 2: upala bubrežnog intersticijuma bez bakterija.' },
]);
DOP('l_urcil', [
  { k: 'q', h: 'Zašto hijalini posle napora', q: 'Zašto se hijalini cilindri vide kod zdravih posle napora, dehidratacije ili diuretika?', o: ['Koncentrovan, kiseo urin i spor protok pogoduju geliranju uromodulina', 'Oštećen glomerul', 'Infekcija', 'Bubrežni tumor'], e: 'Zakon 3 i 4: koncentracija i pH, ne bolest.' },
]);
DOP('l_urkris', [
  { k: 'q', h: 'Zašto struvit', q: 'Zašto infekcija Proteusom stvara struvitne (Mg-NH₄-fosfat) kamence?', o: ['Ureaza razlaže ureu u amonijak → alkalan urin i višak NH₄⁺ → taloži se struvit', 'Proteus luči fosfat', 'Kiseo urin', 'Manjak citrata'], e: 'Zakon 4: pH odlučuje šta se taloži.' },
]);
DOP('l_urprot', [
  { k: 'q', h: 'Zašto tromboza i holesterol', q: 'Zašto nefrotski sindrom povećava holesterol i rizik tromboze (posebno bubrežne vene)?', o: ['Jetra pojačano pravi lipoproteine zbog pada onkotskog pritiska; urinom se gube mali antikoagulantni proteini (antitrombin), a veliki prokoagulantni rastu', 'Bubreg pravi holesterol', 'Gube se trombociti', 'Lekovi'], e: 'Zakon „mali izlaze, veliki ostaju” iz biohemije (elektroforeza) primenjen na koagulaciju.' },
]);

/* ================= DOPUNE: KVALITET I INTERFERENCIJE ================= */
DOP('l_pre', [
  { k: 'q', h: 'Zašto položaj tela', q: 'Zašto su albumin, kalcijum i holesterol ~5–10 % viši kod pacijenta koji je stajao nego kod onog koji je ležao?', o: ['U stojećem položaju voda prelazi u tkivo, a krupni proteini i ono što je za njih vezano ostaju – koncentracija raste', 'Stajanje povećava sintezu proteina', 'Laboratorijska greška', 'Hemoliza'], e: 'Zakon 1 i 2 (kvalitet): biologija i preanalitika su deo broja.' },
]);
DOP('l_hil', [
  { k: 'q', h: 'Zašto ikterus snižava', q: 'Zašto visok bilirubin lažno snižava rezultate metoda sa peroksidazom (Trinder: holesterol, trigliceridi, enzimski kreatinin, urat)?', o: ['Bilirubin troši vodonik-peroksid i sprečava stvaranje obojenog produkta', 'Bilirubin vezuje holesterol', 'Žuta boja povećava apsorbancu', 'Bilirubin razgrađuje enzime'], e: 'Zakon 5 (kvalitet): smer greške otkriva mehanizam – isto kao NAC i metamizol.' },
]);
DOP('l_qc', [
  { k: 'log', h: 'Kontrola je „pala”: šta radiš', q: 'Jutarnja kontrola glukoze krši pravilo 1-3s. Kako postupaš korak po korak?',
    s: ['<b>Ne izdaješ</b> rezultate pacijenata iz te serije i ne ponavljaš kontrolu „dok ne prođe” (to sakriva grešku).', 'Odredi tip greške: rasipanje (slučajna – mehurić, igla, lampa, pipetiranje) ili pomak (sistematska – reagens, kalibracija, lot kontrole).', 'Proveri: novi lot reagensa/kontrole, rok, čuvanje, kalibraciju, održavanje, temperaturu.', 'Otkloni uzrok, rekalibriši ako treba, pa izmeri kontrole na oba nivoa.', 'Ponovi uzorke pacijenata od <b>poslednje dobre kontrole</b>; ako se rezultati značajno razlikuju (iznad dozvoljene greške) – ispravi izdate nalaze i obavesti lekare.', 'Zapiši događaj (uzrok, mere) – deo sistema kvaliteta.'],
    z: 'Pad kontrole = sumnja na sve od poslednje dobre kontrole. Uzrok, ispravka, ponovna kontrola, ponavljanje pacijenata, zapis.' },
]);
DOP('l_ref', [
  { k: 'q', h: 'Zašto se kritična javlja odmah', q: 'K je 6,8 mmol/L, a laborant sumnja na hemolizu koja nije vidljiva. Šta je ispravno?', o: ['Javiti kritičnu vrednost odmah uz napomenu o sumnji i zatražiti novi uzorak', 'Ne javljati dok se ne dobije novi uzorak', 'Izmeniti rezultat', 'Izdati bez napomene'], e: 'Bezbednost pacijenta: zakašnjela prava kritična vrednost je opasnija od javljene lažne.' },
]);
DOP('l_imuno', [
  { k: 'q', h: 'Zašto razblaženje otkriva', q: 'Uzorak razblažen 1:2 i 1:4 daje 70 % i 45 % očekivane vrednosti (nelinearno). Šta to znači?', o: ['Verovatna interferencija (heterofilna antitela, makrokompleks, matriks) – pravi analit se razblažuje proporcionalno', 'Analit je stabilan', 'Hook efekat sigurno', 'Normalan nalaz'], e: 'Kod hooka je obrnuto: razblaženje povećava preračunatu vrednost.' },
]);
DOP('l_hetero', [
  { k: 'q', h: 'Zašto pre svega sendvič', q: 'Zašto heterofilna antitela najčešće daju lažno visok rezultat u sendvič testu?', o: ['Premoste antitelo za hvatanje i obeleženo antitelo bez analita – signal nastaje „ni iz čega”', 'Razgrađuju analit', 'Vezuju biotin', 'Povećavaju sintezu hormona'], e: 'Zakon 5 (kvalitet): mehanizam određuje smer. U kompetitivnim testovima efekat je ređi i nepredvidiv.' },
]);
DOP('l_biot', [
  { k: 'q', h: 'Koliko dugo pauza', q: 'Pacijent uzima visoke doze biotina (npr. 5–10 mg i više dnevno). Kada vaditi krv za imunotestove?', o: ['Posle pauze od najmanje 2–3 dana (za vrlo visoke doze i duže); za male doze obično je dovoljno više od 8 h', 'Odmah, nema uticaja', 'Posle 1 sata', 'Biotin ne utiče na TSH'], e: 'Biotin se izlučuje bubregom – kod bubrežne slabosti potrebno je još duže.' },
]);

/* ================= DOPUNE: TUMORSKI MARKERI ================= */
DOP('l_tmosn', [
  { k: 'log', h: 'Zašto marker ne služi za skrining: račun', q: 'Marker ima senzitivnost 90 % i specifičnost 95 %. U populaciji bez simptoma karcinom ima 1 % ljudi. Koliko je pozitivan nalaz pouzdan?',
    s: ['Na 10 000 ljudi: bolesnih 100, zdravih 9900.', 'Pravo pozitivnih: 90 % × 100 = <b>90</b>.', 'Lažno pozitivnih: 5 % × 9900 = <b>495</b>.', 'Pozitivna prediktivna vrednost = 90 / (90 + 495) ≈ <b>15 %</b> – od 6 pozitivnih samo 1 ima karcinom.', 'U praćenju bolesnika posle operacije (velika verovatnoća recidiva) isti marker vredi mnogo više.'],
    z: 'Isti test je loš za skrining i dobar za praćenje – razlika je u verovatnoći pre testa (zakon 3 iz antitela važi za sve testove).' },
]);
DOP('l_psa', [
  { k: 'q', h: 'Zašto nemerljiv posle operacije', q: 'Zašto PSA posle radikalne prostatektomije treba da bude nemerljiv za ~6 nedelja?', o: ['Poluživot PSA je 2–3 dana; bez prostatskog tkiva posle ~10 poluživota ne ostaje ništa merljivo', 'PSA se stvara i u jetri', 'Ostaje zauvek', 'Pada tek posle godinu dana'], e: 'Zakon vremena. Merljiv i rastući PSA posle operacije = ostatak ili recidiv.' },
]);
DOP('l_tmgerm', [
  { k: 'q', h: 'Zašto hCG pada brže', q: 'Posle orhiektomije hCG je normalan za ~10 dana, a AFP tek za ~5 nedelja. Da li je to znak ostatka tumora?', o: ['Ne – poluživot hCG je ~1–1,5 dan, a AFP ~5–7 dana; ostatak se sumnja kad je pad sporiji od očekivanog', 'Da – AFP mora pasti zajedno sa hCG', 'Da – hitna hemioterapija', 'AFP se ne menja'], e: 'Očekivani pad se računa iz poluživota (zakon vremena iz endokrinologije).' },
]);
DOP('l_tmca', [
  { k: 'q', h: 'Zašto CEA kod jetre i pušača', q: 'Zašto su CEA i CA 19-9 često blago povišeni kod bolesti jetre i holestaze bez karcinoma?', o: ['Jetra i žuč ih uklanjaju – smanjen izlaz diže koncentraciju (pušenje i upala dodatno povećavaju stvaranje)', 'Jetra ih stvara samo kod karcinoma', 'Metoda reaguje sa bilirubinom', 'Nema objašnjenja'], e: 'Biohemijski zakon ulaza i izlaza važi i za tumorske markere.' },
]);

/* ================= DOPUNE: SEROLOGIJA ================= */
DOP('l_serosn', [
  { k: 'q', h: 'Zašto dva uzorka', q: 'Zašto je za dokaz sveže infekcije bolji drugi uzorak za 2–3 nedelje nego jedan visok IgG?', o: ['Serokonverzija ili porast titra ≥ 4 puta pokazuju da se odgovor odvija sada; jedan IgG kaže samo „ikada”', 'IgG nestaje za 2 nedelje', 'Prvi uzorak je uvek lažan', 'Zbog cene'], e: 'Zakon 1 (antitela): vreme se vidi samo kroz promenu.' },
]);
DOP('l_torch', [
  { k: 'q', h: 'Zašto IgG pre trudnoće štiti', q: 'Zašto pozitivan IgG na toksoplazmu pre trudnoće znači mali rizik za plod?', o: ['Prenos na plod nastaje gotovo samo pri primarnoj infekciji u trudnoći; postojeći imunitet štiti', 'IgG uništava parazite u plodu', 'Toksoplazma ne prolazi posteljicu nikad', 'IgG je lažan'], e: 'Kod CMV je slično, ali je moguća i reinfekcija/reaktivacija sa manjim rizikom.' },
]);
DOP('l_hp', [
  { k: 'q', h: 'Zašto ne serologija posle terapije', q: 'Zašto se uspeh eradikacije H. pylori ne proverava serologijom?', o: ['IgG ostaje mesecima do godina posle izlečenja – „ikada” test', 'Serologija je skupa', 'Bakterija se ne vidi serologijom', 'Antitela nestaju odmah'], e: 'Zakon 4 (antitela): za „sada” – izdisajni test ili antigen u stolici, ≥ 4 nedelje posle terapije.' },
]);
DOP('l_ebv', [
  { k: 'q', h: 'Zašto IgM na sve', q: 'Zašto akutna EBV infekcija često daje slabo pozitivne IgM na CMV, toksoplazmu i druge mikrobe?', o: ['EBV inficira B-ćelije i izaziva poliklonsku aktivaciju – stvaraju se razni IgM', 'Pacijent ima više infekcija', 'Laboratorijska greška uvek', 'Unakrsna reakcija sa vakcinama'], e: 'Zakon 7 (antitela).' },
]);
DOP('l_bor', [
  { k: 'q', h: 'Zašto ne kontrolna serologija', q: 'Pacijent je lečen od Lajmske bolesti i traži „kontrolu antitela”. Zašto to nema smisla?', o: ['IgG (i ponekad IgM) ostaje mesecima i godinama posle uspešnog lečenja – ne meri izlečenje', 'Antitela odmah nestaju', 'Treba ponavljati svake nedelje', 'Lečenje briše antitela'], e: 'Uspeh se procenjuje klinički (zakon 4 – „ikada” test).' },
]);
DOP('l_hbv', [
  { k: 'q', h: 'Izolovan anti-HBc', q: 'HBsAg −, anti-HBs −, anti-HBc +. Koja su moguća objašnjenja?', o: ['Preležana infekcija sa opalim anti-HBs, okultna HBV (DNK), lažno pozitivan anti-HBc ili pasivna antitela (IVIG, transfuzija)', 'Vakcinisan', 'Akutna infekcija sigurno', 'Nikad nije bio u kontaktu'], e: 'Pre imunosupresije – HBV DNK i/ili profilaksa; inače vakcinacija i provera odgovora.' },
]);
DOP('l_hav', [
  { k: 'q', h: 'Dete majke sa HCV', q: 'Dete od 6 meseci, majka anti-HCV+ i RNK+. Dete je anti-HCV pozitivno. Da li je inficirano?', o: ['Ne nužno – majčin IgG ostaje do ~18 meseci; dokaz je HCV RNK (od 2. meseca) ili anti-HCV posle 18. meseca', 'Da, sigurno', 'Ne, HCV se ne prenosi', 'Treba odmah lečiti'], e: 'Zakon 2 (antitela): pasivna antitela.' },
]);
DOP('l_hiv', [
  { k: 'q', h: 'Zašto ne antitela kod beba', q: 'Zašto se HIV infekcija deteta mlađeg od 18 meseci ne dokazuje testom na antitela?', o: ['Majčin IgG prolazi posteljicu i traje do ~18 meseci – dokaz je HIV RNK/DNK', 'Deca ne prave antitela', 'Test ne radi kod dece', 'Antitela se pojavljuju tek u 5. godini'], e: 'Zakon 2 i 4 (antitela).' },
]);
DOP('l_sif', [
  { k: 'q', h: 'Zašto rano negativno', q: 'Bezbolan čankir pre 5 dana, RPR i treponemski test negativni. Zaključak?', o: ['Prozor – antitela se još nisu pojavila; direktan dokaz (PCR iz lezije) ili ponoviti za 2–4 nedelje; kod jake sumnje lečiti', 'Sifilis je isključen', 'Lažno pozitivan čankir', 'Prozona'], e: 'Zakon 1 (antitela): rano posle infekcije serologija je negativna.' },
]);

/* ================= DOPUNE: AUTOIMUNOST ================= */
DOP('l_ana', [
  { k: 'q', h: 'Zašto se ANA ne prati', q: 'Zašto se kod lupusa za praćenje aktivnosti meri anti-dsDNA i C3/C4, a ne ponavlja ANA?', o: ['Titar ANA ne prati aktivnost; anti-dsDNA i potrošnja komplementa prate imunokomplekse i aktivnost (posebno bubreg)', 'ANA nestaje u remisiji', 'ANA je skuplja', 'Anti-dsDNA je uvek negativan'], e: 'Zakon 6 (antitela): kvantitet ima smisla samo kada prati bolest.' },
]);
DOP('l_aps', [
  { k: 'q', h: 'Zašto posle 12 nedelja', q: 'Zašto se antifosfolipidna antitela moraju potvrditi posle najmanje 12 nedelja?', o: ['Prolazna antitela se javljaju posle infekcija i uz lekove – samo trajna nose rizik tromboze', 'Antitela se tek tada pojavljuju', 'Zbog lekova', 'Nije potrebno'], e: 'Reakcija ili trajni proces – isti princip kao reakcija ili klon u hematologiji.' },
]);
DOP('l_raf', [
  { k: 'q', h: 'Zašto anti-CCP rano', q: 'Osoba sa bolovima u zglobovima bez otoka ima visok anti-CCP. Šta to znači?', o: ['Povećan rizik za razvoj reumatoidnog artritisa – antitela mogu prethoditi bolesti godinama; potrebno praćenje', 'Već ima RA sigurno', 'Nalaz je bez značaja', 'Lažno pozitivan uvek'], e: 'Zakon 1 (antitela): autoantitela prethode bolesti.' },
]);
DOP('l_anca', [
  { k: 'q', h: 'Zašto negativan ne isključuje', q: 'Zašto negativna ANCA ne isključuje vaskulitis malih krvnih sudova?', o: ['Deo bolesnika sa GPA/MPA (posebno ograničeni oblici) i oko polovine sa EGPA je ANCA-negativan – presudna je biopsija i klinika', 'ANCA je uvek pozitivna kod vaskulitisa', 'Negativan nalaz je uvek lažan', 'ANCA nema veze sa vaskulitisom'], e: 'Senzitivnost nije 100 % – klinika odlučuje.' },
]);
DOP('l_orgaut', [
  { k: 'q', h: 'Zašto ukupni IgA', q: 'Zašto se uz tTG-IgA uvek meri i ukupni IgA?', o: ['Selektivni manjak IgA (češći kod celijakije) daje lažno negativan tTG-IgA – tada tTG-IgG ili DGP-IgG', 'Ukupni IgA potvrđuje celijakiju', 'Zbog cene', 'IgA meri gluten'], e: 'Odsustvo antitela može biti odsustvo klase antitela – ne bolesti.' },
]);
DOP('l_atir', [
  { k: 'q', h: 'Zašto TRAb škodi plodu, a anti-TPO ne', q: 'Oba antitela su IgG i prolaze posteljicu. Zašto samo TRAb utiče na štitastu ploda?', o: ['TRAb je funkcionalno antitelo – stimuliše TSH receptor ploda; anti-TPO je marker i ne menja funkciju žlezde', 'Anti-TPO ne prolazi posteljicu', 'TRAb je IgM', 'Oba podjednako'], e: 'Zakon 5 (antitela): patogeno vs marker.' },
]);
DOP('l_adm', [
  { k: 'q', h: 'Zašto IAA samo pre insulina', q: 'Zašto se antitela na insulin (IAA) ne mere posle početka insulinske terapije?', o: ['Telo pravi antitela i na ubrizgani insulin – nalaz više ne razlikuje autoimunost od odgovora na lek', 'IAA nestaju odmah', 'Insulin ometa sve testove', 'IAA postoje samo kod tipa 2'], e: 'Zakon 2 (antitela): antitelo pokazuje susret – i lek je „susret”.' },
]);
DOP('l_poliaut', [
  { k: 'q', h: 'Pad potrebe za insulinom', q: 'Kod osobe sa tipom 1 dijabetesa potreba za insulinom naglo opada uz česte hipoglikemije. Koje autoimune bolesti treba tražiti?', o: ['Adisonova bolest (manjak kontraregulatornog kortizola) i celijakija (malapsorpcija); i hipotireoza', 'Grejvs', 'Hemohromatoza', 'Nijednu'], e: 'Zakon grupisanja autoimunosti (endokrinologija, zakon 7).' },
]);
DOP('l_aadr', [
  { k: 'q', h: 'Zašto renin prvi', q: 'Zašto kod autoimunog Adisona renin često raste pre nego što kortizol padne?', o: ['Zona glomeruloza (aldosteron) često se prva gubi – bubreg pojačava renin; kortizolska zona ima veliku rezervu (ACTH je pojačava)', 'Renin stvara nadbubreg', 'Kortizol raste na početku', 'Laboratorijska greška'], e: 'Rezerva i regulator: ACTH dugo održava kortizol, a gubitak aldosterona otkriva renin.' },
]);
DOP('l_ahip', [
  { k: 'q', h: 'Zašto hidrokortizon otkriva DI', q: 'Zašto se centralni diabetes insipidus ponekad pojavi tek posle uvođenja hidrokortizona?', o: ['Kortizol je potreban za izlučivanje slobodne vode; uz manjak kortizola poliurija je maskirana', 'Hidrokortizon oštećuje hipofizu', 'Hidrokortizon je diuretik', 'Slučajnost'], e: 'Dva manjka mogu sakriti jedan drugog – zato se osovine procenjuju zajedno i ponovo posle terapije.' },
]);
DOP('l_apth', [
  { k: 'q', h: 'Zašto ciljni Ca nisko-normalan', q: 'Zašto se kod hipoparatireoidizma kalcijum drži u nisko-normalnom opsegu, a ne „u sredini”?', o: ['Bez PTH bubreg ne vraća kalcijum – svaki porast Ca povećava kalciuriju i rizik kamenaca i nefrokalcinoze', 'Viši Ca je opasan za srce uvek', 'Zbog vitamina D', 'Nema razloga'], e: 'Zakon „čitaj u paru”: Ca u krvi uz Ca u urinu.' },
]);
DOP('l_aov', [
  { k: 'q', h: 'Zašto FSH visok', q: 'Zašto je kod prevremene insuficijencije jajnika FSH visok, a AMH nizak?', o: ['Folikula nema – nema estradiola i inhibina B koji koče FSH (suprotan smer = žlezda); AMH odražava broj folikula', 'Hipofiza je oštećena', 'FSH luči jajnik', 'AMH koči FSH'], e: 'Zakon smera iz endokrinologije.' },
]);

(function () {
  const first = (id, before) => { const i = LES.findIndex((l) => l.id === id), j = LES.findIndex((l) => l.id === before); if (i > -1 && j > -1 && i > j) { const [x] = LES.splice(i, 1); LES.splice(j, 0, x); } };
  first('l_urzak', 'l_urtr'); first('l_kvalzak', 'l_imuno'); first('l_antzak', 'l_serosn');
  ['l_urtr', 'l_ursed', 'l_urcil', 'l_urprot'].forEach((id) => DVZ(id, ['l_urzak']));
  ['l_pre', 'l_hil', 'l_qc', 'l_ref', 'l_imuno'].forEach((id) => DVZ(id, ['l_kvalzak']));
  ['l_serosn', 'l_hbv', 'l_sif', 'l_ana', 'l_atir', 'l_aadr'].forEach((id) => DVZ(id, ['l_antzak']));
  ['l_pfmeh', 'l_pfbub', 'l_pfna', 'l_pfkis', 'l_pfkrv'].forEach((id) => DVZ(id, ['l_endozak', 'l_biozak', 'l_hemzak']));
  DVZ('l_tmosn', ['l_antzak', 'l_kvalzak']);
})();
