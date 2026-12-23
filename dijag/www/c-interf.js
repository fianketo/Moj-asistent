/* Preanalitika i kvalitet: interferencije – kako rade imunotestovi, hook efekat i unakrsna reaktivnost, heterofilna antitela, autoantitela i makrokompleksi, biotin, lekovi i kontaminacija uzorka u hemiji, vežbaonica */
'use strict';

const SVG_IMUNO = `<svg viewBox="0 0 330 236" role="img" aria-label="Sendvič i kompetitivni imunotest">
<text x="82" y="16" text-anchor="middle" class="sm b">SENDVIČ</text>
<text x="248" y="16" text-anchor="middle" class="sm b">KOMPETITIVNI</text>
<rect x="12" y="150" width="140" height="10" rx="3" class="bx"/><text x="82" y="176" text-anchor="middle" class="sm">čvrsta faza (streptavidin)</text>
<path d="M50 150V128M50 128L42 116M50 128L58 116M114 150V128M114 128L106 116M114 128L122 116" class="ln"/>
<circle cx="50" cy="106" r="9" class="bxW"/><circle cx="114" cy="106" r="9" class="bxW"/>
<path d="M50 97V80M50 80L42 68M50 80L58 68M114 97V80M114 80L106 68M114 80L122 68" class="ln"/>
<circle cx="50" cy="60" r="5" class="bxA"/><circle cx="114" cy="60" r="5" class="bxA"/>
<text x="82" y="40" text-anchor="middle" class="sm">obeleženo antitelo (signal)</text>
<text x="82" y="196" text-anchor="middle" class="sm b">više analita = VIŠE signala</text>
<text x="82" y="212" text-anchor="middle" class="sm">TSH, troponin, PTH, hCG</text>
<rect x="178" y="150" width="140" height="10" rx="3" class="bx"/>
<path d="M210 150V128M210 128L202 116M210 128L218 116M286 150V128M286 128L278 116M286 128L294 116" class="ln"/>
<circle cx="210" cy="108" r="8" class="bxW"/><text x="210" y="112" text-anchor="middle" class="sm">A</text>
<circle cx="286" cy="108" r="8" class="bxA"/><text x="286" y="112" text-anchor="middle" class="sm">A*</text>
<text x="248" y="58" text-anchor="middle" class="sm">analit (A) i obeleženi analit (A*)</text><text x="248" y="72" text-anchor="middle" class="sm">se takmiče za isto mesto</text>
<text x="248" y="196" text-anchor="middle" class="sm b">više analita = MANJE signala</text>
<text x="248" y="212" text-anchor="middle" class="sm">fT4, kortizol, lekovi</text>
<path d="M165 30V224" class="lGrid"/></svg>`;

const F_HOOK = LINE({ xmax: 100, ymax: 110, ymin: 0, xt: [], yt: [], xl: 'stvarna koncentracija analita →', yl: 'izmereni signal', al: 'Hook (prozona) efekat',
  vx: [[38, 'zasićenje'], [72, 'hook']],
  s: [{ p: [[0, 0], [10, 30], [20, 58], [30, 82], [38, 96], [46, 100], [56, 96], [66, 84], [76, 66], [86, 48], [96, 34]], c: 'a', l: 'jedan korak', lx: 78, ly: 58, la: 'start' },
      { p: [[0, 0], [10, 30], [20, 58], [30, 82], [38, 96], [50, 100], [70, 100], [96, 100]], c: 'b', d: true, l: 'dva koraka', lx: 96, ly: 88 }] });

/* ================= 1. IMUNOTESTOVI ================= */
addLesson({
  id: 'l_imuno', m: 'kval', ic: '🧲', min: 24,
  t: 'Imunotestovi: kako rade i u kom smeru greše',
  d: 'Sendvič (imunometrijski) i kompetitivni format, streptavidin-biotin, hemiluminiscencija i elektrohemiluminiscencija, kalibracija i razlike između proizvođača (harmonizacija), hook (prozona) efekat – hCG, prolaktin, tireoglobulin, feritin, tumorski markeri, unakrsna reaktivnost (kortizol i prednizolon, digoksin i DLIS, estradiol i fulvestrant, testosteron kod žena), slobodni hormoni i vezujući proteini, kada je bolja masena spektrometrija, kako se proverava sumnjiv rezultat',
  uvod: 'Imunotest „ne vidi” molekul – vidi <b>da li se antitelo vezalo</b>. Sve što pomaže ili smeta tom vezivanju menja rezultat: drugo antitelo u krvi pacijenta, biotin, molekul sličnog oblika, previše analita. Da bi se greška prepoznala, mora se znati <b>kako je test napravljen</b>, jer ista smetnja jedan test diže, a drugi spušta.',
  pre: ['l_pre', 'l_hil'],
  cilj: ['razlikuješ sendvič i kompetitivni format i predvidiš smer greške', 'prepoznaš hook efekat i znaš kada razblažiti', 'prepoznaš unakrsnu reaktivnost', 'objasniš zašto se rezultati različitih aparata ne mogu porediti', 'primeniš postupak provere sumnjivog rezultata'],
  rel: ['l_hil', 'l_hetero', 'l_biot', 'l_tmosn', 'l_prl', 'l_stfiz', 'l_intvez'],
  steps: [
    { k: 't', h: 'Dva formata, dva smera', b: [
      ['<b>Sendvič (imunometrijski)</b> – za <b>velike</b> molekule sa najmanje dva mesta vezivanja (epitopa): jedno antitelo „hvata” analit za čvrstu fazu, drugo, obeleženo, se vezuje za drugi epitop. <b>Signal raste sa koncentracijom</b>. Primeri: TSH, troponin, PTH, hCG, LH/FSH, prolaktin, feritin, PSA, insulin, tumorski markeri.', '<b>Kompetitivni</b> – za <b>male</b> molekule (jedan epitop): analit iz uzorka i obeleženi analit takmiče se za ograničen broj antitela. <b>Signal opada sa koncentracijom</b>. Primeri: fT4, fT3, kortizol, testosteron, estradiol, progesteron, vitamin D, vitamin B12, folat, lekovi (digoksin, ciklosporin, takrolimus).', '<b>Pravilo smera</b>: smetnja koja „lažno spaja” antitela (heterofilna antitela) u sendviču daje <b>lažno visok</b> rezultat; smetnja koja <b>prekida vezivanje za čvrstu fazu</b> (biotin u streptavidin sistemu) u sendviču daje <b>lažno nizak</b>, a u kompetitivnom <b>lažno visok</b> rezultat.', 'Detekcija: hemiluminiscencija (akridinijum, enzim + supstrat), elektrohemiluminiscencija (rutenijum), fluorescencija; čvrsta faza – magnetne mikročestice, često obložene <b>streptavidinom</b> koji hvata biotinilovano antitelo.'] ],
      v: SVG_IMUNO,
      key: 'Sendvič: više analita → više signala. Kompetitivni: više analita → manje signala. Ista smetnja daje suprotan smer.' },
    { k: 't', h: 'Hook efekat: previše je premalo', b: [
      ['U <b>jednostepenom sendvič</b> testu uzorak i oba antitela se mešaju odjednom. Kada je analita <b>ogromno</b>, on zasiti i antitelo za hvatanje i obeleženo antitelo <b>odvojeno</b> – sendviči se ne formiraju, a višak obeleženog se ispere → <b>rezultat je lažno nizak ili „normalan”</b>.', '<b>Kada se javlja</b>: hCG kod <b>gestacijske trofoblastne bolesti</b> (mola, horiokarcinom – stotine hiljada do miliona IU/L), <b>prolaktin kod makroprolaktinoma</b> (umereno povišen PRL kod ogromnog tumora → pogrešna dijagnoza „nefunkcionalni adenom”), tireoglobulin kod metastatskog karcinoma, feritin (HLH, Stilova bolest), PSA, CA-125, AFP, β2-mikroglobulin, laki lanci (nefelometrija), sifilis (RPR – prozona), i serološki aglutinacioni testovi.', '<b>Rešenje</b>: ponoviti sa <b>razblaženjem</b> (1 : 10, 1 : 100): ako rezultat posle razblaženja i množenja <b>naraste</b>, postojao je hook. Dvostepeni testovi (sa pranjem između) su otporniji. Mnogi aparati imaju automatsku proveru kinetike signala.', 'Klinički trag: rezultat ne odgovara slici (ogroman tumor hipofize, prolaktin samo 80 µg/L; trudnoća sa vrlo velikom matericom i „umerenim” hCG) → tražiti razblaženje.'] ],
      v: F_HOOK,
      key: 'Ogromna koncentracija u jednostepenom sendviču → lažno nisko. Razblaženje otkriva hook (rezultat raste).' },
    { k: 't', h: 'Unakrsna reaktivnost i kalibracija', b: [
      ['Antitelo prepoznaje <b>oblik</b>, ne hemijsku formulu – slični molekuli se mogu vezati. Najvažnije u kompetitivnim testovima malih molekula:', ['<b>kortizol</b>: prednizolon, metilprednizolon, 11-deoksikortizol (manjak 11β-hidroksilaze, posle metirapona), 21-deoksikortizol – lažno visok kortizol; deksametazon ne reaguje (zato se koristi u testu supresije);', '<b>testosteron kod žena i dece</b>: imunotestovi na niskim koncentracijama precenjuju (DHEA-S, drugi steroidi) – preporučena <b>LC-MS/MS</b>;', '<b>estradiol</b>: fulvestrant (lek za karcinom dojke) daje lažno visok E2; egzemestan;', '<b>digoksin</b>: endogene digoksinu slične supstance (DLIS – novorođenčad, trudnoća, bubrežna i jetrena insuficijencija), spironolakton, kanrenoat; Fab fragmenti antitela posle trovanja (ukupni digoksin besmislen);', '<b>imunosupresivi</b>: metaboliti ciklosporina i takrolimusa – imunotest daje više od LC-MS/MS;', '<b>skrining droga u urinu</b>: amfetamini (pseudoefedrin, labetalol, bupropion), opijati (mak!), benzodiazepini (sertralin – lažno pozitivno; neki benzodiazepini nisu prepoznati – lažno negativno) – pozitivan skrining je samo pretpostavka, potvrda masenom spektrometrijom.'], '<b>Kalibracija i harmonizacija</b>: proizvođači koriste različita antitela i kalibratore → isti uzorak daje različit rezultat (PTH, troponin, tireoglobulin, CA 19-9, AMH, vitamin D, kortizol). Posledice: referentni opseg važi samo za tu metodu, a <b>pacijenta pratiti na istoj metodi</b> (posebno tumorske markere i Tg). Pri promeni metode – paralelna merenja i nova bazna vrednost.', '<b>Slobodni hormoni</b> (fT4, fT3) se mere „indirektno” i osetljivi su na promene vezujućih proteina (trudnoća, nasledni poremećaji TBG/albumina – familijarna disalbuminemijska hipertiroksinemija), heparin (in vitro oslobađa masne kiseline → lažno visok fT4) i teške bolesti.'] ],
      key: 'Kortizol + prednizolon, testosteron kod žena, E2 + fulvestrant, digoksin + DLIS – unakrsno. Tumorski markeri i Tg pratiti na istoj metodi.' },
    { k: 't', h: 'Kako proveriti sumnjiv rezultat', b: [
      ['<b>Kada posumnjati</b>: rezultat ne odgovara klinici ili drugim analizama (TSH i fT4 „u istom smeru” bez objašnjenja, visok troponin bez dinamike, hCG kod muškarca bez tumora), nagla promena posle promene metode, rezultat koji se ne menja uprkos terapiji.', '<b>Koraci</b> (laboratorijski algoritam):', ['ponoviti na <b>drugoj platformi</b> (drugi proizvođač – druga antitela);', '<b>serijsko razblaženje</b> – linearnost: pravi analit se razblažuje proporcionalno, interferencija obično ne (heterofilna antitela, makrokompleksi);', '<b>blokirajuće epruvete/reagensi</b> (neimuna mišja IgG, heterofilni blokatori) – pad rezultata potvrđuje heterofilna antitela;', '<b>PEG precipitacija</b> – makrokompleksi (makroprolaktin, makro-TSH, makroenzimi);', 'pitati za <b>biotin</b>, lekove i transfuzije/imunoglobuline; ponoviti posle pauze;', 'kod hCG: meriti i u <b>urinu</b> (heterofilna antitela su IgG i ne prolaze u urin – urin negativan → serumski hCG je lažan);', 'metoda bez antitela: <b>LC-MS/MS</b> (steroidi, tireoglobulin kod anti-Tg, vitamin D, lekovi).'], 'Laboratorija treba da <b>komentariše</b> rezultat i komunicira sa lekarom – izdati broj za koji se zna da je sumnjiv je greška u postanalitičkoj fazi.'] ],
      key: 'Druga platforma, razblaženje, blokatori, PEG, biotin, urin (hCG), LC-MS/MS.' },
    { k: 'case', h: 'Slučaj: ogroman tumor, mali prolaktin', b: 'Muškarac 42 godine, glavobolja i ispad vidnog polja. MR: tumor hipofize 4,5 cm sa širenjem u kavernozni sinus.',
      lab: [['Prolaktin (nerazblažen)', '78', 'µg/L', '4–15', 'h'], ['Prolaktin (razblaženje 1 : 100)', '9600', 'µg/L', '', 'h'], ['Testosteron', '3,1', 'nmol/L', '8–30', 'l']],
      qs: [
        { q: 'Tumačenje?', o: ['Hook efekat – makroprolaktinom, lečenje agonistima dopamina', 'Nefunkcionalni adenom sa efektom drške', 'Makroprolaktin', 'Laboratorijska greška razblaženja'], e: 'Prolaktin < 200 µg/L uz tumor > 3 cm je sumnjiv – uvek razblažiti. Efekat drške retko daje > 100–150 µg/L.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['U sendvič testu više analita daje više signala.', true, 'Direktna srazmera.'],
      ['Hook efekat daje lažno visok rezultat.', false, 'Lažno nizak.'],
      ['Prednizolon može lažno povisiti kortizol u imunotestu.', true, 'Unakrsna reaktivnost.'],
      ['Tumorski marker se može pratiti naizmenično na dva različita aparata.', false, 'Ista metoda.'],
      ['Pravi analit se pri razblaženju ponaša linearno.', true, 'Interferencije obično ne.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Interferencije HIL; heterofilna antitela; biotin; tumorski markeri; prolaktin; štitasta; vežbaonica.', to: ['l_hil', 'l_hetero', 'l_biot', 'l_tmosn', 'l_prl', 'l_stfiz', 'l_intvez'] },
    { k: 'sum', pts: ['Sendvič za velike, kompetitivni za male molekule; smer greške zavisi od formata.', 'Hook: ogromna koncentracija → lažno nisko; razblaženje.', 'Unakrsna reaktivnost: kortizol/prednizolon, testosteron, E2/fulvestrant, digoksin/DLIS, droge.', 'Različiti proizvođači – različiti rezultati; praćenje na istoj metodi.', 'Provera: druga platforma, razblaženje, blokatori, PEG, biotin, urin, LC-MS/MS.'] },
  ],
  test: [
    { q: 'Trudnica sa sumnjom na molu, hCG „samo” 2800 IU/L:', o: ['Ponoviti uz razblaženje – moguć hook', 'Isključuje molu', 'Heterofilna antitela', 'Biotin'], e: 'Kod mole hCG je ogroman.' },
    { q: 'Testosteron kod žene sa hirzutizmom najpouzdanije se meri:', o: ['LC-MS/MS', 'Bilo kojim imunotestom', 'Iz urina', 'Elektroforezom'], e: 'Imunotestovi su netačni na niskim koncentracijama.' },
    { q: 'Format testa za fT4:', o: ['Kompetitivni', 'Sendvič', 'Turbidimetrija', 'Jaffe'], e: 'Mali molekul.' },
  ],
});

/* ================= 2. ANTITELA I MAKROKOMPLEKSI ================= */
addLesson({
  id: 'l_hetero', m: 'kval', ic: '🧷', min: 22,
  t: 'Heterofilna antitela, autoantitela i makrokompleksi',
  d: 'Heterofilna antitela i HAMA (kontakt sa životinjama, mišja monoklonska antitela, vakcine, autoimune bolesti), reumatoidni faktor, primeri (lažni hCG i „fantomski” karcinom, lažno visok troponin, TSH, kalcitonin, PSA), autoantitela na analit (anti-Tg i tireoglobulin, antitela na T4/T3, antitela na insulin), makrokompleksi – makroprolaktin, makro-TSH, makro-AST, makro-CK tip 1 i 2, makroamilaza, makrolipaza, makro-troponin, PEG precipitacija i gel-filtracija, paraproteini u hemijskim metodama',
  uvod: 'U krvi nekih ljudi postoje antitela koja <b>ne prepoznaju analit</b>, nego <b>reagens</b> – životinjska antitela od kojih je test napravljen. Druga antitela vezuju sam analit i prave velike komplekse koji se sporo uklanjaju. U oba slučaja broj je stvaran u epruveti, ali <b>lažan u telu</b>. Posledice mogu biti teške: hemoterapija za „karcinom” koji ne postoji, koronarografija zbog „troponina”.',
  pre: ['l_imuno'],
  cilj: ['objasniš kako heterofilna antitela daju lažne rezultate', 'prepoznaš situacije sa visokim rizikom', 'razlikuješ heterofilna antitela, autoantitela na analit i makrokomplekse', 'izabereš test potvrde (blokatori, razblaženje, PEG, urin)'],
  rel: ['l_imuno', 'l_hil', 'l_prl', 'l_tmgerm', 'l_srce', 'l_atir', 'l_intvez'],
  steps: [
    { k: 't', h: 'Heterofilna antitela i HAMA', b: [
      ['<b>Heterofilna antitela</b> – slaba, polispecifična antitela (često IgM) koja reaguju sa imunoglobulinima raznih vrsta; <b>HAMA</b> (humana antimišja antitela) – jaka, specifična, nastaju posle izlaganja mišjim proteinima.', 'Ko ih ima (do nekoliko % populacije, retko u klinički važnom titru): ljudi u kontaktu sa <b>životinjama</b> (veterinari, farmeri, kućni ljubimci), posle lečenja ili dijagnostike <b>mišjim monoklonskim antitelima</b>, posle vakcina i transfuzija, kod <b>autoimunih bolesti</b>, EBV infekcije, IgA deficijencije; <b>reumatoidni faktor</b> (anti-Fc IgM) deluje slično.', 'Mehanizam u sendviču: antitelo pacijenta <b>premosti</b> antitelo za hvatanje i obeleženo antitelo bez analita → <b>lažno visok</b>; ređe blokira vezivanje → lažno nizak. U kompetitivnim testovima smer je nepredvidiv.', '<b>Klasični primeri</b>: lažno pozitivan <b>hCG</b> (žena sa „perzistentnom trofoblastnom bolešću” lečena hemoterapijom, histerektomijom – urinski hCG negativan!), lažno visok <b>troponin</b> bez dinamike, <b>TSH</b> visok uz normalan fT4 bez kliničke hipotireoze, <b>kalcitonin</b> (lažna sumnja na medularni karcinom), PSA, CA-125, CEA, testosteron, IgM u serologiji.', 'Proizvođači dodaju blokatore u reagense i koriste fragmente antitela, ali nijedan test nije potpuno zaštićen.'] ],
      key: 'Antitela pacijenta premoste reagens → lažno visok sendvič. Rizik: životinje, mišja antitela, autoimune bolesti, RF.' },
    { k: 't', h: 'Kako se dokazuje', b: [
      '<table class="mini"><tr><th>Test</th><th>Heterofilna antitela</th><th>Makrokompleks</th><th>Pravi analit</th></tr><tr><td>Druga platforma</td><td>često drugačiji rezultat</td><td>često sličan</td><td>sličan</td></tr><tr><td>Serijsko razblaženje</td><td><b>nelinearno</b></td><td>linearno ili ne</td><td>linearno</td></tr><tr><td>Blokirajuće epruvete</td><td><b>pad</b> &gt; 20–30 %</td><td>bez promene</td><td>bez promene</td></tr><tr><td>PEG precipitacija</td><td>delimičan pad (taloži i IgG/IgM)</td><td><b>oporavak &lt; 40 %</b></td><td>oporavak &gt; 60 %</td></tr><tr><td>Urin (hCG)</td><td><b>negativan</b> (IgG ne prolazi)</td><td>—</td><td>pozitivan (osim vrlo niskih)</td></tr></table>',
      ['PEG (polietilen-glikol) taloži imunoglobuline zajedno sa onim što je na njih vezano; meri se „oporavak” u supernatantu. Granice zavise od analita i laboratorije – za prolaktin, oporavak < 40 % = pretežno makroprolaktin.', '<b>Gel-filtraciona hromatografija</b> je zlatni standard za razdvajanje po veličini (monomer, „big”, „big-big”).', 'Rezultat se mora vratiti u kliničku sliku: pozitivan test na interferenciju ne isključuje da je bolest ipak prisutna.'] ],
      key: 'Blokatori → heterofilna; PEG oporavak < 40 % → makrokompleks; urinski hCG negativan → serumski lažan.' },
    { k: 't', h: 'Makrokompleksi i autoantitela na analit', b: [
      ['<b>Makroprolaktin</b> („big-big” PRL, kompleks PRL–IgG, > 150 kDa): biološki slabo aktivan (ne prolazi u tkiva), sporo se uklanja → <b>hiperprolaktinemija bez simptoma</b>. Kod ~10–25 % povišenih PRL. Zato se kod povišenog PRL bez tipične klinike radi <b>PEG</b> i izdaje „monomerni” PRL – izbegava se MR i lečenje.', '<b>Makro-TSH</b>: visok TSH uz normalan fT4, bez simptoma, ne pada na levotiroksin – PEG oporavak nizak. Važno kod novorođenčadi i trudnica (izbegava se nepotrebna terapija).', '<b>Makroenzimi</b>: <b>makro-AST</b> (izolovano povišen AST godinama, ALT normalan, deca i odrasli), <b>makro-CK tip 1</b> (CK–IgG; stariji, autoimune bolesti; lažno visok CK-MB aktivnosti!) i <b>tip 2</b> (mitohondrijski CK oligomer – teški bolesnici, malignomi, loša prognoza), <b>makroamilaza</b> (amilaza ↑ u serumu, <b>nizak klirens amilaze u urinu</b>, lipaza normalna), makrolipaza, makro-LD, makro-ALP.', '<b>Makro-troponin</b> (troponin–IgG): hronično povišen, bez porasta i pada – lažna sumnja na infarkt; različiti rezultati na različitim platformama.', '<b>Autoantitela na sam analit</b>: <b>anti-Tg</b> (~20–25 % pacijenata sa karcinomom štitaste) <b>lažno snižavaju</b> tireoglobulin u imunometrijskim testovima → posle tireoidektomije „nemerljiv Tg” ne isključuje recidiv; zato se uvek meri i anti-Tg (trend anti-Tg je i sam marker), ili Tg LC-MS/MS. <b>Antitela na T4/T3</b> lažno menjaju fT4/fT3 (obično lažno visoki). <b>Antitela na insulin</b> – visok izmeren insulin (videti hipoglikemije).', '<b>Paraproteini</b> (mijelom, Valdenstrem) smetaju i hemiji: talože se pri razblaženju u reagensu → lažni rezultati za bilirubin, fosfat (lažna hiperfosfatemija), HDL, kreatinin, glukozu; pseudohiponatremija (indirektni ISE).'] ],
      key: 'Makroprolaktin, makro-TSH, makro-AST/CK/amilaza/troponin – PEG. Anti-Tg lažno snižava Tg. Paraproteini – lažni fosfat, bilirubin, Na.' },
    { k: 'case', h: 'Slučaj: hCG bez trudnoće', b: 'Žena 31 godina, posle spontanog pobačaja serumski hCG mesecima 80–120 IU/L, ne pada. Ultrazvuk i CT bez nalaza. Planirana hemoterapija zbog „trofoblastne bolesti”. Drži dva psa i ima autoimuni tireoiditis.',
      lab: [['hCG serum (metoda A)', '96', 'IU/L', '< 5', 'h'], ['hCG serum (metoda B)', '< 2', 'IU/L', '< 5', ''], ['hCG urin', 'negativan', '', '', ''], ['hCG posle blokirajuće epruvete', '6', 'IU/L', '', ''], ['Razblaženje 1 : 4', '58 (očekivano 24)', '', '', 'h']],
      qs: [
        { q: 'Tumačenje?', o: ['Lažno pozitivan hCG zbog heterofilnih antitela – ne lečiti', 'Hronični trofoblastni tumor', 'Makro-hCG', 'Hipofizni hCG'], e: 'Neslaganje metoda, negativan urin, pad posle blokatora, nelinearno razblaženje.' },
        { q: 'Šta je još moglo dati niski stalni hCG kod žene?', o: ['Hipofizni hCG u perimenopauzi (pada na estrogensko-progestinsku terapiju)', 'Biotin', 'Hook', 'Hemoliza'], e: 'Kod žena posle ~45 godina i ponekad mlađih posle ovarijektomije.' },
      ] },
    { k: 'case', h: 'Slučaj: amilaza bez pankreatitisa', b: 'Muškarac 56 godina, celijakija; na sistematskom pregledu amilaza povišena, bez bolova. Ultrazvuk pankreasa uredan.',
      lab: [['Amilaza (serum)', '420', 'U/L', '< 100', 'h'], ['Lipaza', '38', 'U/L', '< 60', ''], ['Amilaza u urinu (klirens amilaze/kreatinina)', '0,6', '%', '1–4', 'l'], ['PEG oporavak amilaze', '22', '%', '> 60', 'l']],
      qs: [
        { q: 'Dijagnoza?', o: ['Makroamilazemija – bez kliničkog značaja', 'Hronični pankreatitis', 'Tumor pankreasa', 'Bubrežna insuficijencija'], e: 'Veliki kompleks ne prolazi glomerul → nizak klirens; lipaza normalna. Udružena sa celijakijom i autoimunim bolestima.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Heterofilna antitela u sendvič testu najčešće daju lažno visok rezultat.', true, 'Premošćavanje.'],
      ['Negativan urinski hCG uz pozitivan serumski govori za heterofilna antitela.', true, 'IgG ne prolazi u urin.'],
      ['Makroprolaktin uvek treba lečiti kabergolinom.', false, 'Biološki slabo aktivan.'],
      ['Anti-Tg antitela mogu lažno sniziti tireoglobulin.', true, 'Imunometrijski test.'],
      ['Makroamilazemija daje visok klirens amilaze u urinu.', false, 'Nizak.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Imunotestovi; HIL; prolaktin; AFP/hCG; srčani markeri; antitela štitaste; vežbaonica.', to: ['l_imuno', 'l_hil', 'l_prl', 'l_tmgerm', 'l_srce', 'l_atir', 'l_intvez'] },
    { k: 'sum', pts: ['Heterofilna antitela/HAMA/RF premošćuju reagens → lažno visoki hCG, troponin, TSH, kalcitonin.', 'Potvrda: druga platforma, razblaženje, blokatori, urin (hCG).', 'Makrokompleksi: makroprolaktin, makro-TSH, makroenzimi, makro-troponin → PEG, gel-filtracija.', 'Anti-Tg lažno snižava Tg – uvek meriti i anti-Tg.', 'Paraproteini remete hemijske metode (fosfat, bilirubin, Na).'] },
  ],
  test: [
    { q: 'Prolaktin 68 µg/L bez simptoma, PEG oporavak 25 %:', o: ['Makroprolaktinemija – ne treba MR ni lečenje', 'Prolaktinom', 'Hook', 'Biotin'], e: 'Monomerni PRL normalan.' },
    { q: 'Izolovano povišen AST godinama kod zdravog deteta, ALT normalan, PEG oporavak AST nizak:', o: ['Makro-AST', 'Hepatitis', 'Miopatija', 'Hemoliza'], e: 'Benigno.' },
    { q: 'Najbrža provera lažno pozitivnog serumskog hCG:', o: ['hCG u urinu', 'TSH', 'Feritin', 'Elektroforeza'], e: 'Heterofilna antitela ne ulaze u urin.' },
  ],
});

/* ================= 3. BIOTIN, LEKOVI I KONTAMINACIJA ================= */
addLesson({
  id: 'l_biot', m: 'kval', ic: '💊', min: 22,
  t: 'Biotin, lekovi i kontaminacija uzorka',
  d: 'Biotin u streptavidin-biotin testovima (doze, poluvreme, obrasci: lažni Grejvs, lažno nizak troponin, PTH, hCG, NT-proBNP, B12), koliko čekati; lekovi koji ometaju hemijske metode – N-acetilcistein i metamizol (Trinder reakcija), askorbinska kiselina, hidroksokobalamin, kontrastna sredstva, ikodekstrin i maltoza kod glukometara, IVIG i pseudohiponatremija, ketoni i cefoksitin u Jaffe metodi; kontaminacija – infuzija, EDTA (K ↑, Ca ↓), redosled epruveta, citrat, heparin',
  uvod: 'Neke greške ne potiču od bolesti, nego od onoga <b>što je pacijent uzeo ili šta je ušlo u epruvetu</b>. Biotin iz preparata za kosu može da napravi nalaz koji izgleda kao Grejvsova bolest; N-acetilcistein u infuziji kod trovanja paracetamolom lažno snižava upravo analize koje se tada prate; kap EDTA iz pogrešne epruvete daje kalijum 8 mmol/L kod pacijenta koji je dobro. Te greške imaju prepoznatljive <b>obrasce</b>.',
  pre: ['l_imuno', 'l_pre'],
  cilj: ['objasniš mehanizam biotinske interferencije i predvidiš smer', 'prepoznaš obrasce lažnih nalaza i znaš koliko čekati', 'nabrojiš lekove koji ometaju hemijske metode', 'prepoznaš kontaminaciju infuzijom i EDTA'],
  rel: ['l_imuno', 'l_hetero', 'l_pre', 'l_kal', 'l_tirtox', 'l_srce', 'l_intvez'],
  steps: [
    { k: 't', h: 'Biotin: mehanizam i obrasci', b: [
      ['Mnogi imunotestovi vezuju antitelo za čvrstu fazu preko para <b>biotin–streptavidin</b> (jedna od najjačih nekovalentnih veza). Slobodni biotin iz krvi pacijenta <b>zauzme streptavidin</b> → reagens se ne veže.', 'Smer: <b>sendvič → lažno nizak</b>, <b>kompetitivni → lažno visok</b>.', '<b>Doze</b>: preporučeni unos ~30 µg/dan (multivitamini – bez problema); preparati „za kosu, kožu i nokte” <b>5–10 mg</b> (100–300 puta više); lečenje progresivne multiple skleroze i metaboličkih bolesti <b>100–300 mg</b>. Koncentracije u krvi posle 10 mg: ~50–150 ng/mL, posle 300 mg stotine do > 1000 ng/mL. Pragovi osetljivosti testova se razlikuju (od ~10 do > 1000 ng/mL) – podaci proizvođača.', '<b>Obrasci</b>:', ['<b>„lažna hipertireoza / Grejvs”</b>: TSH ↓ (sendvič), fT4 i fT3 ↑ (kompetitivni), <b>TRAb ↑</b> (kompetitivni test) – bez simptoma; opisani pacijenti koji su dobili tireostatike ili radiojod;', '<b>troponin lažno nizak</b> – propušten infarkt (najopasnije); NT-proBNP lažno nizak;', 'PTH lažno nizak (lažni hipoparatireoidizam), hCG lažno nizak (propuštena trudnoća), feritin, LH/FSH, PSA nisko;', 'vitamin B12, folat, vitamin D, kortizol, testosteron, estradiol – lažno visoki (kompetitivni).'], '<b>Koliko čekati</b>: poluvreme biotina je ~2 h, ali kod velikih doza i bubrežne slabosti duže. Orijentaciono: posle 5–10 mg <b>bar 8 h, sigurnije 24–48 h</b>; posle 100–300 mg <b>72 h ili više</b>. Kod hitnih testova (troponin) – koristiti test bez streptavidina ili metode sa uklanjanjem biotina (streptavidinske čestice za „čišćenje” uzorka).', 'Laboratorija: pitati za biotin kod neslaganja, uputstva za pacijente pre vađenja, napomena na nalazu.'] ],
      key: 'Biotin: sendvič ↓, kompetitivni ↑. TSH ↓ + fT4 ↑ + TRAb ↑ bez simptoma = misli na biotin. Troponin lažno nizak! Pauza 8 h – 72 h+.' },
    { k: 't', h: 'Lekovi koji ometaju hemijske metode', b: [
      '<table class="mini"><tr><th>Supstanca</th><th>Metoda / analit</th><th>Efekat</th></tr><tr><td><b>N-acetilcistein</b> (trovanje paracetamolom), <b>metamizol</b>, kalcijum-dobezilat, etamsilat</td><td><b>Trinder reakcija</b> (peroksidaza + H₂O₂): enzimski kreatinin, mokraćna kiselina, holesterol, trigliceridi, HDL/LDL, laktat, glukoza (oksidaza)</td><td>lažno <b>nisko</b> (troše H₂O₂); kod NAC – pratiti pre doze ili koristiti drugu metodu</td></tr><tr><td><b>Askorbinska kiselina</b> (visoke i.v. doze)</td><td>Trinder, glukometri (neki), test traka urina (krv, glukoza, nitriti, leukociti)</td><td>lažno nisko u laboratoriji; <b>lažno visoko</b> na nekim glukometrima</td></tr><tr><td><b>Hidroksokobalamin</b> (antidot za cijanid) – intenzivno crven</td><td>spektrofotometrija: bilirubin, kreatinin, AST, ALT, Mg, CO-oksimetrija, detektori hemolize</td><td>lažno visoko/nisko; zastavice hemolize; hemodijaliza alarm „curenje krvi”</td></tr><tr><td><b>Ikodekstrin</b> (peritonealna dijaliza), maltoza (neki IVIG), ksiloza, galaktoza</td><td>glukometri sa GDH-PQQ enzimom</td><td><b>lažno visoka glukoza</b> → insulin → prava teška hipoglikemija</td></tr><tr><td><b>IVIG</b>, paraproteini, teška hiperlipidemija</td><td>indirektni ISE (Na)</td><td>pseudohiponatremija</td></tr><tr><td><b>Acetoacetat</b> (DKA), <b>cefoksitin</b>, cefalotin, bilirubin, glukoza</td><td><b>Jaffe</b> kreatinin</td><td>ketoni i cefalosporini lažno visoko; bilirubin lažno nisko</td></tr><tr><td>Gadolinijumski kontrasti (neki)</td><td>kalcijum (kolorimetrija, arsenazo/o-krezolftalein)</td><td>lažna hipokalcemija</td></tr><tr><td>Lipidne emulzije, propofol</td><td>lipemija – sve fotometrijske metode</td><td>videti HIL</td></tr><tr><td>Heparin (in vitro)</td><td>fT4 (lipoliza → slobodne masne kiseline)</td><td>lažno visok fT4</td></tr></table>',
      ['Princip: kada pacijent dobija neobičan lek i nalaz „ne odgovara”, proveriti tabele interferencija proizvođača i literaturu; za mnoge postoji alternativna metoda (npr. Jaffe umesto enzimskog kreatinina kod NAC, ili obrnuto kod DKA).'] ],
      key: 'NAC i metamizol → Trinder lažno nisko (kreatinin, urati, lipidi). Ikodekstrin/maltoza → lažno visoka glukoza na glukometru. Ketoni i cefoksitin → Jaffe kreatinin lažno visok.' },
    { k: 't', h: 'Kontaminacija uzorka', b: [
      ['<b>Infuzija</b> (vađenje iz ruke sa infuzijom ili iz katetera bez ispiranja):', ['fiziološki rastvor: Na i Cl ↑, sve ostalo razblaženo (Ca, proteini, Hb niski);', '<b>glukoza 5 %</b>: glukoza ogromna (> 30 mmol/L) uz <b>nizak Na i K</b> i razblažene ostale analite;', 'kalijum-hlorid: izolovana teška hiperkalijemija; parenteralna ishrana: glukoza, trigliceridi, K, fosfat ↑;', 'heparin iz katetera: aPTT neizmerljiv, anti-Xa visok.'], 'Trag: <b>„nemoguća” kombinacija</b> i nagla promena prema prethodnom nalazu (delta-provera); kreatinin i proteini neočekivano niski. Rešenje: novi uzorak iz druge ruke.', '<b>EDTA kontaminacija</b> (K₂/K₃-EDTA iz epruvete za krvnu sliku – pogrešan redosled, presipanje, ista igla): <b>K ↑↑</b> (često 7–10+), <b>Ca ↓↓</b> (EDTA vezuje kalcijum; i Mg ↓), <b>ALP ↓</b> (enzim zahteva Zn i Mg) – pacijent je dobro, EKG normalan. Potvrda: merenje EDTA u serumu ili ponovljen uzorak. Česta i opasna greška (nepotrebno lečenje hiperkalijemije).', '<b>Redosled epruveta</b> (smanjuje prenos aditiva): hemokultura → citrat (koagulacija) → serum (sa/bez gela) → heparin → <b>EDTA</b> → fluorid/oksalat.', '<b>Citrat</b>: nedovoljno napunjena epruveta (< 90 %) → višak citrata → <b>lažno produženi PT/aPTT</b>; visok hematokrit (> 0,55) → manje plazme, relativno previše citrata – koriguje se zapremina citrata.', '<b>Zamena uzorka</b> („wrong blood in tube”) – najopasnija preanalitička greška: dve identifikacije pacijenta, obeležavanje uz pacijenta, delta-provera (npr. MCV se ne menja naglo!), kod krvne grupe – drugi uzorak.'] ],
      key: 'Glukoza ↑↑ + Na, K ↓ = infuzija glukoze. K ↑↑ + Ca ↓↓ + ALP ↓ = EDTA. Nedovoljan citrat → lažno dug PT/aPTT. Delta-provera hvata zamenu uzorka.' },
    { k: 'case', h: 'Slučaj: „Grejvs” bez simptoma', b: 'Žena 34 godine, sistematski pregled, bez tegoba, puls 72. Pre 3 meseca počela da uzima preparat za kosu i nokte.',
      lab: [['TSH', '0,02', 'mIU/L', '0,4–4,0', 'l'], ['fT4', '42', 'pmol/L', '12–22', 'h'], ['fT3', '13,8', 'pmol/L', '3,1–6,8', 'h'], ['TRAb', '6,2', 'IU/L', '< 1,75', 'h'], ['Posle 3 dana pauze: TSH / fT4 / TRAb', '1,9 / 15 / < 0,8', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Biotinska interferencija u streptavidin testovima', 'Grejvsova bolest', 'Hašimotova bolest', 'Rezistencija na tireoidne hormone'], e: 'Svaki test pogrešio u svom smeru (sendvič TSH ↓, kompetitivni fT4, fT3, TRAb ↑); normalno posle pauze.' },
      ] },
    { k: 'case', h: 'Slučaj: kalijum 9,1 kod pacijenta koji priča', b: 'Žena 78 godina, ambulantna kontrola, dobro se oseća. EKG normalan.',
      lab: [['K', '9,1', 'mmol/L', '3,5–5,1', 'h'], ['Ca', '0,9', 'mmol/L', '2,15–2,55', 'l'], ['ALP', '18', 'U/L', '40–130', 'l'], ['Mg', '0,4', 'mmol/L', '0,7–1,0', 'l'], ['Hemoliza', 'nema', '', '', '']],
      qs: [
        { q: 'Uzrok?', o: ['EDTA kontaminacija seruma – novi uzorak, pravilan redosled epruveta', 'Akutna bubrežna insuficijencija', 'Hipoparatireoidizam', 'Rabdomioliza'], e: 'K ↑↑, Ca ↓↓, Mg ↓, ALP ↓ bez hemolize i sa normalnim EKG.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Biotin lažno snižava rezultate sendvič testova.', true, 'Blokira streptavidin.'],
      ['Biotin može lažno sniziti troponin.', true, 'Propušten infarkt.'],
      ['N-acetilcistein lažno povišava kreatinin meren enzimskom metodom.', false, 'Snižava (Trinder).'],
      ['Ikodekstrin može dati lažno visoku glukozu na nekim glukometrima.', true, 'GDH-PQQ.'],
      ['EDTA kontaminacija daje visok kalcijum.', false, 'Nizak – EDTA ga vezuje.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Imunotestovi; antitela i makrokompleksi; preanalitika; kalijum; tireotoksikoza; srčani markeri; vežbaonica.', to: ['l_imuno', 'l_hetero', 'l_pre', 'l_kal', 'l_tirtox', 'l_srce', 'l_intvez'] },
    { k: 'sum', pts: ['Biotin: sendvič ↓ (TSH, troponin, PTH, hCG), kompetitivni ↑ (fT4, fT3, TRAb, B12); pauza 8–72 h prema dozi.', 'NAC, metamizol → Trinder lažno nisko; ketoni, cefoksitin → Jaffe lažno visoko.', 'Ikodekstrin/maltoza → glukometar lažno visok; hidroksokobalamin – boja.', 'Infuzija: obrazac razblaženja ili glukoza ↑↑ uz Na/K ↓.', 'EDTA: K ↑↑, Ca ↓↓, Mg ↓, ALP ↓; redosled epruveta; citrat.'] },
  ],
  test: [
    { q: 'Pacijent na 300 mg biotina (multipla skleroza), sumnja na infarkt:', o: ['Troponin metodom bez streptavidina ili posle uklanjanja biotina', 'Troponin bilo kojom metodom', 'Čekati 2 h', 'CK-MB je dovoljan'], e: 'Lažno nizak troponin.' },
    { q: 'Glukoza 38 mmol/L, Na 128, K 3,1, ukupni proteini 48, pacijent na infuziji:', o: ['Kontaminacija infuzijom glukoze – novi uzorak iz druge ruke', 'Hiperosmolarno stanje', 'DKA', 'SIADH'], e: 'Razblaženje + glukoza.' },
    { q: 'Trovanje paracetamolom na NAC, mokraćna kiselina i kreatinin neočekivano niski:', o: ['Interferencija NAC u Trinder reakciji', 'Oporavak bubrega', 'Hemoliza', 'Biotin'], e: 'Drugi uzorak pre doze ili Jaffe.' },
  ],
});

/* ================= 4. VEŽBAONICA ================= */
addLesson({
  id: 'l_intvez', m: 'kval', ic: '🧩', min: 18,
  t: 'Vežbaonica: interferencije i lažni nalazi',
  d: '12 nalaza – hook, biotin, heterofilna antitela, makroprolaktin, makro-TSH, makro-CK, anti-Tg, unakrsna reaktivnost, EDTA, infuzija, NAC, glukometar i ikodekstrin',
  uvod: 'Za svaki nalaz: <b>1)</b> da li se brojevi slažu sa klinikom i međusobno; <b>2)</b> koji format testa i koja metoda; <b>3)</b> koji jedan postupak razrešava sumnju.',
  pre: ['l_imuno', 'l_hetero', 'l_biot'],
  cilj: ['prepoznaš obrazac interferencije i izabereš proveru'],
  rel: ['l_imuno', 'l_hetero', 'l_biot', 'l_hil', 'l_qcvez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Tumor hipofize', '5 cm', '', ''], ['Prolaktin', '64 µg/L', '4–23', 'h'], ['Razblaženje 1 : 100', '8400 µg/L', '', 'h']]) + 'Tumačenje?', o: ['Hook efekat – makroprolaktinom', 'Efekat drške', 'Makroprolaktin', 'Biotin'], e: 'Razblaženje otkrilo pravu vrednost.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['TSH', '0,01 mIU/L', '0,4–4', 'l'], ['fT4', '38 pmol/L', '12–22', 'h'], ['TRAb', 'pozitivan', '', 'h'], ['Klinika', 'bez simptoma, puls 68', '', ''], ['Suplement', '10 mg „hair & nails”', '', '']]) + 'Prvi korak?', o: ['Pauza biotina 2–3 dana i ponoviti', 'Tireostatik', 'Radiojod', 'Scintigrafija'], e: 'Biotin.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['Troponin I', '86 ng/L, isti 6 meseci', '< 26', 'h'], ['Druga platforma (troponin T)', '9 ng/L', '< 14', ''], ['PEG oporavak', '18 %', '', 'l'], ['Koronarografija', 'uredna', '', '']]) + 'Tumačenje?', o: ['Makro-troponin', 'Hronični infarkt', 'Biotin', 'Hook'], e: 'Stalno povišen, platformski zavisan, nizak PEG oporavak.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['TSH', '14,8 mIU/L', '0,4–4', 'h'], ['fT4', '16 pmol/L', '12–22', ''], ['Na levotiroksinu 100 µg', 'TSH i dalje 13', '', 'h'], ['PEG oporavak TSH', '12 %', '', 'l']]) + 'Tumačenje?', o: ['Makro-TSH – lečenje nije potrebno', 'Neadherenca', 'Malapsorpcija', 'Tumor hipofize'], e: 'Kompleks TSH–IgG.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['Posle tireoidektomije zbog karcinoma', '', '', ''], ['Tireoglobulin', '< 0,1 µg/L', '', ''], ['Anti-Tg', '340 IU/mL, raste', '< 115', 'h']]) + 'Tumačenje?', o: ['Tg nepouzdan zbog anti-Tg; rast anti-Tg može značiti recidiv', 'Izlečenje sigurno', 'Hook', 'Biotin'], e: 'Lažno nizak Tg.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['Kortizol (imunotest)', '980 nmol/L', '', 'h'], ['Terapija', 'prednizolon 20 mg', '', ''], ['ACTH', '< 1,5 ng/L', '', 'l']]) + 'Tumačenje?', o: ['Unakrsna reaktivnost prednizolona; osovina je potisnuta', 'Kušingov sindrom', 'Adisonova bolest', 'Stres'], e: 'Nizak ACTH.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['K', '8,4 mmol/L', '', 'h'], ['Ca', '1,1 mmol/L', '', 'l'], ['ALP', '22 U/L', '', 'l'], ['EKG', 'normalan', '', '']]) + 'Uzrok?', o: ['EDTA kontaminacija', 'Hiperkalijemija – hitno lečenje', 'Hipoparatireoidizam', 'Hemoliza'], e: 'Klasičan obrazac.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['Na', '152 mmol/L', '', 'h'], ['Cl', '128 mmol/L', '', 'h'], ['Ca', '1,72 mmol/L', '', 'l'], ['Ukupni proteini', '41 g/L (juče 68)', '', 'l'], ['Hb', '84 g/L (juče 118)', '', 'l']]) + 'Uzrok?', o: ['Kontaminacija fiziološkim rastvorom iz infuzije', 'Dehidracija', 'Krvarenje', 'Nefrotski sindrom'], e: 'Razblaženje + Na, Cl ↑.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['Peritonealna dijaliza sa ikodekstrinom', '', '', ''], ['Glukometar', '14,2 mmol/L', '', 'h'], ['Laboratorija (plazma)', '3,1 mmol/L', '', 'l']]) + 'Zaključak?', o: ['Glukometar lažno visok (maltoza od ikodekstrina) – ne davati insulin', 'Laboratorijska greška', 'Hiperglikemija', 'Hemoliza'], e: 'GDH-PQQ glukometar.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['Trovanje paracetamolom, NAC infuzija', '', '', ''], ['Kreatinin (enzimski)', '24 µmol/L', '45–90', 'l'], ['Kreatinin (Jaffe)', '82 µmol/L', '', '']]) + 'Zaključak?', o: ['NAC lažno snižava enzimski (Trinder) kreatinin', 'Jaffe je pogrešan', 'Pothranjenost', 'Hemoliza'], e: 'Trinder.' },
    { k: 'q', h: 'Nalaz 11', q: LT([['hCG serum', '42 IU/L, stalno 4 meseca', '', 'h'], ['hCG urin', 'negativan', '', ''], ['Blokirajuća epruveta', '< 2 IU/L', '', '']]) + 'Tumačenje?', o: ['Heterofilna antitela – lažno pozitivan hCG', 'Trofoblastna bolest', 'Trudnoća', 'Hook'], e: 'Urin i blokatori.' },
    { k: 'q', h: 'Nalaz 12', q: LT([['CK', '640 U/L', '< 170', 'h'], ['CK-MB (aktivnost)', '310 U/L (veće od polovine CK!)', '', 'h'], ['Troponin', 'normalan', '', ''], ['Pacijent', '74 godine, bez tegoba', '', '']]) + 'Na šta posumnjati?', o: ['Makro-CK (CK-MB aktivnost lažno visoka)', 'Infarkt', 'Rabdomioliza', 'Hipotireoza'], e: 'CK-MB > 25–30 % ukupnog CK je sumnjiv – elektroforeza/PEG; CK-MB masa.' },
    { k: 'sum', pts: ['Rezultat koji ne odgovara klinici traži proveru, ne lečenje.', 'Hook – razblaženje; biotin – pauza; heterofilna – blokatori, urin, druga platforma.', 'Makrokompleksi – PEG; anti-Tg – Tg nepouzdan.', 'Unakrsna reaktivnost – lek i metoda (LC-MS/MS).', 'EDTA, infuzija, NAC, glukometri – prepoznatljivi obrasci.'] },
  ],
  test: [
    { q: 'Isti uzorak: na platformi A visok, na B normalan, razblaženje nelinearno:', o: ['Heterofilna antitela', 'Hook', 'Pravi analit', 'Hemoliza'], e: 'Interferencija zavisna od reagensa.' },
    { q: 'Koji postupak najbolje otkriva makroprolaktin?', o: ['PEG precipitacija', 'Razblaženje', 'Biotinska pauza', 'Merenje u urinu'], e: 'Oporavak < 40 %.' },
  ],
});

(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id); if (i < 0 || LES.findIndex((l) => l.id === after) < 0) return; const [x] = LES.splice(i, 1); LES.splice(LES.findIndex((l) => l.id === after) + 1, 0, x); };
  mv('l_imuno', 'l_hil'); mv('l_hetero', 'l_imuno'); mv('l_biot', 'l_hetero'); mv('l_intvez', 'l_qcvez');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_hil', ['l_imuno', 'l_hetero', 'l_biot']); add('l_pre', ['l_biot']); add('l_prl', ['l_imuno', 'l_hetero']); add('l_tmosn', ['l_imuno']); add('l_srce', ['l_hetero', 'l_biot']); add('l_qcvez', ['l_intvez']); add('l_tirtox', ['l_biot']);
})();
