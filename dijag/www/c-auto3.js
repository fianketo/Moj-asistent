/* Autoimuna dijagnostika 3: nadbubreg i hipofiza */
'use strict';

/* ================= NADBUBREG ================= */
const F_ADST = LINE({ xmax: 10, ymax: 112, ymin: 0, xt: [], yt: [], xl: 'godine autoimunog procesa →', yl: 'relativno', al: 'Stadijumi autoimunog Adisona', vx: [[1, 'st.0'], [3, 'st.1'], [5, 'st.2'], [7, 'st.3'], [9, 'st.4']],
  s: [{ p: [[0, 0], [0.8, 70], [10, 75]], c: 'a', l: 'anti-21-OH', lx: 0.9, ly: 82, la: 'start' },
    { p: [[0, 30], [2, 30], [3, 55], [5, 75], [7, 90], [10, 100]], c: 'd', l: 'renin', lx: 9.8, ly: 106 },
    { p: [[0, 30], [4, 30], [5, 42], [7, 60], [8, 85], [10, 100]], c: 'b', l: 'ACTH', lx: 6.2, ly: 70, la: 'end' },
    { p: [[0, 60], [6, 60], [7, 50], [8, 32], [9, 18], [10, 10]], c: 'c', l: 'kortizol', lx: 9.8, ly: 22 }] });
addLesson({
  id: 'l_aadr', m: 'auto', ic: '🧡', min: 24,
  t: 'Autoimuni nadbubreg: od antitela do Adisonove krize',
  d: 'Antitela na 21-hidroksilazu (i 17α-hidroksilazu, SCC), stadijumi autoimunog adrenalitisa (renin pa ACTH pa kortizol), Synacthen test, diferencijalna dijagnoza primarne adrenalne insuficijencije (TB, adrenoleukodistrofija, krvarenje, lekovi, KAH), preanalitika ACTH i renina, praćenje terapije, adrenalna kriza',
  uvod: 'Autoimuni adrenalitis razara koru nadbubrega <b>polako, godinama</b>. Antitela se pojavljuju prva, a zatim, redom, gubi se sposobnost stvaranja aldosterona, pa rezerva kortizola, pa bazalni kortizol. Simptomi (umor, gubitak težine, mučnina, želja za soli, tamnija koža) su nespecifični – mnogi pacijenti se dijagnostikuju tek u <b>adrenalnoj krizi</b>. Laboratorija može otkriti bolest godinama ranije – ako se zna redosled.',
  pre: ['l_adins', 'l_poliaut'],
  cilj: ['objasniš šta pokazuju antitela na 21-hidroksilazu', 'prepoznaš stadijume autoimunog adrenalitisa', 'izvedeš dijagnostiku primarne adrenalne insuficijencije i nađeš uzrok', 'pravilno uzorkuješ ACTH, renin i kortizol', 'pratiš terapiju hidrokortizonom i fludrokortizonom'],
  rel: ['l_adins', 'l_kort', 'l_aldo', 'l_steroid', 'l_poliaut', 'l_ahip', 'l_adhvez'],
  steps: [
    { k: 't', h: 'Antitela na enzime kore nadbubrega', b: [
      ['<b>Anti-21-hidroksilaza (21-OH Ab)</b> – glavni marker; pozitivna kod <b>~85–90 %</b> bolesnika sa autoimunim Adisonom u prvim godinama (titar vremenom može pasti). Kod zdravih < 0,5 %. Mere se radioimunološki ili ELISA metodom.', '<b>Antitela na 17α-hidroksilazu i P450scc (SCC)</b> – enzime zajedničke nadbubregu i polnim žlezdama; prisutna češće u APS tip 1 i kod žena sa Adisonom koje razviju <b>prevremenu insuficijenciju jajnika</b> (POI). Žena sa Adisonom i SCC antitelima ima veliki rizik POI → planiranje porodice ranije.', 'Antitela na koru nadbubrega (ACA, imunofluorescencija) – stariji test, odgovara uglavnom 21-OH.', 'Antitela same ne oštećuju ćelije – razaranje vrše T-limfociti; antitela su <b>marker</b> procesa (kao anti-TPO kod Hašimota).'],
      'Ko se testira: svaki novootkriveni primarni Adison (uzrok!), i osobe sa visokim rizikom – DM1, autoimuna štitasta sa neobjašnjenim simptomima, POI, hipoparatireoidizam, perniciozna anemija, vitiligo, porodica bolesnika.'],
      key: 'Anti-21-OH = autoimuni Adison (~85–90 %). SCC/17-OH → i rizik prevremene insuficijencije jajnika.' },
    { k: 't', h: 'Stadijumi: šta se prvo gubi', b: [
      'Kod osoba sa pozitivnim antitelima, a bez simptoma, bolest napreduje predvidljivim redom (prema praćenim kohortama):',
      ['<b>Stadijum 0</b>: samo antitela; sve funkcije normalne.', '<b>Stadijum 1</b>: <b>renin ↑</b> (aldosteron normalan ili nizak) – zona glomeruloza je prva zahvaćena; jednostavan znak – visok renin uz normalan K i Na.', '<b>Stadijum 2</b>: nedovoljan porast kortizola u <b>Synacthen testu</b> (smanjena rezerva).', '<b>Stadijum 3</b>: <b>ACTH ↑</b>, bazalni kortizol još normalan (hipofiza „gura” koru).', '<b>Stadijum 4</b>: <b>nizak bazalni kortizol</b> – manifestna bolest, simptomi, hiponatremija, hiperkalemija, hiperpigmentacija.'],
      'Rizik progresije je veći kod mladih, muškaraca, visokog titra antitela i drugih autoimunih bolesti (do ~30–40 % za nekoliko godina). Praćenje: renin, ACTH, jutarnji kortizol jednom godišnje; Synacthen po potrebi; edukacija o simptomima krize.'],
      v: F_ADST,
      key: 'Antitela → renin ↑ → slab Synacthen → ACTH ↑ → kortizol ↓. Visok renin je prvi znak.' },
    { k: 't', h: 'Dijagnoza manifestne insuficijencije', b: [
      ['<b>Jutarnji kortizol</b> (7–9 h): < ~100 nmol/L uz simptome – vrlo verovatno; > ~400–450 – praktično isključuje (granice zavise od metode – novi specifični imunotestovi i masena spektrometrija daju niže vrednosti od starijih testova!).', '<b>ACTH</b> istovremeno: visok (često > 2× gornje granice) = primarna; nizak/normalan = sekundarna (hipofiza).', '<b>Synacthen test</b> (250 µg ACTH): kortizol posle 30–60 min < ~420–500 nmol/L (zavisno od metode) = insuficijencija.', '<b>Renin ↑ i aldosteron ↓</b> – primarna (ceo korteks); u sekundarnoj je osovina renin-aldosteron očuvana (zato kod hipofizne insuficijencije nema hiperkalemije).', 'Ostalo: Na ↓ (~70–80 %), K ↑ (~40 %), blaga hiperkalcemija, eozinofilija/limfocitoza, normocitna anemija, hipoglikemija (posebno deca), TSH blago ↑ (kortizol koči TSH – normalizuje se posle nadoknade; ne žuriti sa levotiroksinom).', '<b>DHEA-S</b> nizak – nadbubrežni androgeni (kod žena gubitak dlaka u pazuhu, libido).'],
      '<b>Sumnja na krizu</b> (hipotenzija, povraćanje, Na ↓, K ↑, konfuzija): uzeti krv za kortizol i ACTH i <b>odmah dati hidrokortizon</b> – ne čekati rezultate.'],
      key: 'Primarna: kortizol ↓, ACTH ↑, renin ↑, aldosteron ↓. Kriza: krv pa hidrokortizon odmah.' },
    { k: 't', h: 'Preanalitika ACTH, kortizola i renina', b: [
      ['<b>ACTH</b>: peptid koji brzo razgrađuju proteaze – <b>EDTA epruveta na ledu</b>, centrifugiranje u hlađenoj centrifugi u roku od ~1–2 h, plazma zamrznuta. Ujutru (dnevni ritam). Lažno nizak ako uzorak stoji.', '<b>Kortizol</b>: ujutru; <b>estrogen</b> (kontraceptivi, trudnoća) povećava CBG → ukupni kortizol <b>lažno visok</b> (do 2×) i može sakriti insuficijenciju – idealno pauza 6 nedelja ili tumačenje uz oprez. <b>Prednizolon unakrsno reaguje</b> sa imunotestovima za kortizol; deksametazon ne reaguje, ali suprimira osovinu. Hidrokortizon (to jeste kortizol!) mora se izostaviti 18–24 h pre testa.', 'Nizak albumin/CBG (ciroza, nefrotski sindrom, kritično bolesni) → ukupni kortizol lažno nizak.', '<b>Renin</b>: sobna temperatura (ne na led – hladnoća aktivira prorenin u renin!), posle 15 min sedenja; diuretici, ACE inhibitori i ARB ga podižu.'] ],
      key: 'ACTH na led; renin ne na led. Estrogen lažno podiže kortizol; prednizolon unakrsno reaguje.' },
    { k: 't', h: 'Kada antitela nema: drugi uzroci', b: [
      '<table class="mini"><tr><th>Uzrok</th><th>Tragovi</th></tr><tr><td><b>Tuberkuloza</b>, gljivične infekcije</td><td>uvećani/kalcifikovani nadbubrezi na CT-u; endemsko područje</td></tr><tr><td><b>Adrenoleukodistrofija</b> (X-vezana)</td><td>dečak ili mlad muškarac, antitela negativna, neurološki simptomi (mogu kasniti) → <b>vrlo dugolančane masne kiseline (VLCFA)</b></td></tr><tr><td><b>Krvarenje u nadbubrege</b></td><td>antikoagulantna terapija, antifosfolipidni sindrom, heparinom izazvana trombocitopenija, sepsa; bol u leđima, nagli pad Hb</td></tr><tr><td><b>Metastaze</b> (pluća, dojka), limfom</td><td>obostrane mase; potrebno &gt; 90 % razaranja</td></tr><tr><td><b>Lekovi</b></td><td>ketokonazol, metirapon, mitotan, etomidat (blok sinteze); rifampicin, fenitoin (brža razgradnja – kriza kod već bolesnih); inhibitori kontrolnih tačaka (adrenalitis)</td></tr><tr><td><b>Kongenitalna adrenalna hiperplazija</b></td><td>deca, 17-OH-progesteron ↑↑ (lekcija o steroidogenezi)</td></tr></table>',
      'Kod muškarca sa primarnim Adisonom i negativnim antitelima – <b>uvek VLCFA</b>, čak i bez neuroloških simptoma.'],
      key: 'Antitela negativna: TB (CT), adrenoleukodistrofija (VLCFA), krvarenje (antikoagulansi, APS), metastaze, lekovi.' },
    { k: 't', h: 'Praćenje terapije', b: [
      ['<b>Hidrokortizon</b> 15–25 mg/dan u 2–3 doze (najveća ujutru) – doza se vodi <b>klinički</b> (energija, težina, pritisak, znaci predoziranja: dobijanje na težini, glukoza ↑, osteoporoza). ACTH se <b>ne koristi</b> za doziranje (kod primarne je visok i na dobroj dozi). Dnevne krivulje kortizola samo u posebnim slučajevima.', '<b>Fludrokortizon</b> 50–200 µg – vodi se prema <b>reninu</b> (cilj gornja polovina normale ili blago iznad), K, Na, krvnom pritisku (stojeći i ležeći). Visok renin + so + umor ujutru = premalo; hipertenzija, otoci, nizak K = previše.', '<b>Pravila bolesnog dana</b>: temperatura/bolest → doza 2–3×; povraćanje → injekcija hidrokortizona; operacija → parenteralna doza. Pacijent nosi karticu.', 'Interakcije: rifampicin, karbamazepin, fenitoin ubrzavaju razgradnju (veća doza); levotiroksin ubrzava metabolizam kortizola – pri uvođenju Euthyroxa proveriti dozu hidrokortizona.', 'Jednom godišnje: TSH, B12, glukoza/HbA1c, tTG-IgA – poliautoimunost.'] ],
      key: 'Hidrokortizon – klinički; fludrokortizon – prema reninu i K. ACTH ne služi za doziranje.' },
    { k: 'case', h: 'Slučaj: visok renin kod žene sa Hašimotom', b: 'Žena 34 godine, Hašimoto (Euthyrox) i vitiligo. Endokrinolog je zbog umora uradio antitela na 21-hidroksilazu: pozitivna. Pritisak 105/70, oseća se dobro.',
      lab: [['Na / K', '138 / 4,6', 'mmol/L', '', ''], ['Kortizol 8 h', '390', 'nmol/L', '> 300', ''], ['ACTH', '38', 'ng/L', '< 46', ''], ['Renin (aktivna koncentracija)', '86', 'mIU/L', '5–40', 'h'], ['Aldosteron', '120', 'pmol/L', '100–800', ''], ['Synacthen 30 min', '520', 'nmol/L', '> 450', ''], ['Anti-21-OH', 'visok titar', '', '', 'h']],
      qs: [
        { q: 'U kom stadijumu je bolest?', o: ['Stadijum 1 – zona glomeruloza je zahvaćena (renin ↑), kortizol i ACTH još normalni', 'Manifestni Adison', 'Stadijum 0', 'Nije autoimuna bolest'], e: 'Visok renin uz nizak-normalan aldosteron je prvi funkcionalni znak.' },
        { q: 'Postupak?', o: ['Edukacija o simptomima krize, praćenje ACTH, kortizola, renina i Synacthena na 6–12 meseci; eventualno fludrokortizon kod simptoma; proveriti i SCC antitela (rizik POI)', 'Odmah puna doza hidrokortizona', 'Ništa – sve je normalno', 'Prekinuti Euthyrox'], e: 'Progresija je verovatna; rano otkrivanje sprečava krizu.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Prvi funkcionalni znak autoimunog adrenalitisa je obično porast renina.', true, 'Zona glomeruloza strada prva.'],
      ['Doza hidrokortizona se podešava prema ACTH.', false, 'Klinički; ACTH je kod primarne insuficijencije visok i na dobroj dozi.'],
      ['Kontraceptivi mogu lažno povećati ukupni kortizol.', true, 'Estrogen povećava CBG.'],
      ['Uzorak za renin treba staviti na led.', false, 'Hladnoća aktivira prorenin – sobna temperatura.'],
      ['Mlad muškarac sa Adisonom i negativnim antitelima treba da uradi VLCFA.', true, 'Adrenoleukodistrofija.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Adrenalna insuficijencija i Synacthen; kortizol; aldosteron i renin; steroidogeneza; poliglandularni sindromi; hipofiza; vežbaonica.', to: ['l_adins', 'l_kort', 'l_aldo', 'l_steroid', 'l_poliaut', 'l_ahip', 'l_adhvez'] },
    { k: 'sum', pts: ['Anti-21-OH (~85–90 % autoimunog Adisona); SCC/17-OH → rizik POI.', 'Stadijumi: antitela → renin ↑ → slab Synacthen → ACTH ↑ → kortizol ↓.', 'Primarna: kortizol ↓, ACTH ↑, renin ↑, aldosteron ↓, Na ↓, K ↑; kriza – odmah hidrokortizon.', 'Preanalitika: ACTH na led, renin ne; estrogen ↑ kortizol; prednizolon unakrsno; hidrokortizon izostaviti 24 h.', 'Bez antitela: TB, VLCFA, krvarenje, metastaze, lekovi.', 'Terapija: hidrokortizon klinički, fludrokortizon prema reninu i K.'] },
  ],
  test: [
    { q: 'Marker autoimunog Adisona:', o: ['Antitela na 21-hidroksilazu', 'Anti-TPO', 'ANCA', 'GAD'], e: 'Enzim kore nadbubrega.' },
    { q: 'Anti-21-OH pozitivna, renin visok, kortizol i ACTH normalni:', o: ['Rani (subklinički) stadijum – praćenje', 'Manifestni Adison', 'Primarni aldosteronizam', 'Normalan nalaz'], e: 'Stadijum 1.' },
    { q: 'Uzorak za ACTH:', o: ['EDTA na ledu, brzo centrifugiranje', 'Serum na sobnoj temperaturi', 'Citrat', 'Bilo kako'], e: 'Proteaze.' },
    { q: 'Doza fludrokortizona se podešava prema:', o: ['Reninu, K i krvnom pritisku', 'ACTH', 'Kortizolu', 'TSH'], e: 'Mineralokortikoidna nadoknada.' },
    { q: 'Žena na kontraceptivima, kortizol 8 h 520 nmol/L, sumnja na Adisona:', o: ['Kortizol može biti lažno visok zbog CBG – tumačiti oprezno, Synacthen/ACTH, po mogućstvu posle pauze', 'Adison isključen', 'Kušing', 'Normalan nalaz'], e: 'Estrogen podiže CBG.' },
  ],
});

/* ================= HIPOFIZA ================= */
const SVG_HIPRED = `<svg viewBox="0 0 330 200" role="img" aria-label="Redosled gubitka hormona hipofize">
<text x="80" y="16" text-anchor="middle" class="b">Adenom (pritisak)</text><text x="250" y="16" text-anchor="middle" class="b">Hipofizitis (autoimuno)</text>
${[['GH', 1], ['LH/FSH', 2], ['TSH', 3], ['ACTH', 4]].map(([h, i]) => `<rect x="20" y="${12 + i * 34}" width="${150 - i * 20}" height="24" rx="6" class="bxW"/><text x="28" y="${28 + i * 34}" class="sm b">${i}. ${h}</text>`).join('')}
${[['ACTH', 1], ['TSH', 2], ['LH/FSH', 3], ['GH, PRL', 4]].map(([h, i]) => `<rect x="190" y="${12 + i * 34}" width="${150 - i * 20}" height="24" rx="6" class="bxB"/><text x="198" y="${28 + i * 34}" class="sm b">${i}. ${h}</text>`).join('')}
<text x="80" y="192" text-anchor="middle" class="sm">ACTH poslednji</text><text x="250" y="192" text-anchor="middle" class="sm">ACTH i TSH rano (opasno!)</text></svg>`;
addLesson({
  id: 'l_ahip', m: 'auto', ic: '🧠', min: 22,
  t: 'Autoimuna hipofiza: hipofizitis i izolovani manjkovi',
  d: 'Limfocitni hipofizitis (trudnoća i posle porođaja), IgG4-hipofizitis (serumski IgG4), hipofizitis od imunoterapije, anti-PIT-1 hipofizitis, izolovani manjak ACTH, antitela na hipofizu i njihova ograničenja, centralni dijabetes insipidus, laboratorijska procena svih osovina i redosled nadoknade',
  uvod: 'Hipofiza može biti meta imunskog sistema kao i štitasta ili nadbubreg. Za razliku od njih, ovde <b>nema pouzdanog antitela</b> koje bi postavilo dijagnozu – zaključuje se iz <b>obrasca hormonskih manjkova</b>, okolnosti (trudnoća, lekovi, druge bolesti), magnetne rezonance i pratećih analiza (IgG4). Najvažnija laboratorijska poruka: kod hipofizitisa se <b>ACTH gubi rano</b> – a to može ubiti.',
  pre: ['l_hipof', 'l_adins'],
  cilj: ['prepoznaš obrazac hormonskih manjkova kod hipofizitisa', 'razlikuješ limfocitni, IgG4, imunoterapijski i anti-PIT-1 hipofizitis', 'znaš ograničenja antitela na hipofizu', 'proceniš sve osovine i pravilno redosledom nadoknadiš hormone', 'prepoznaš centralni dijabetes insipidus'],
  rel: ['l_hipof', 'l_adins', 'l_poliaut', 'l_aadr', 'l_prl', 'l_adhvez'],
  steps: [
    { k: 't', h: 'Zašto obrazac govori o uzroku', b: [
      ['Kod <b>makroadenoma</b> (pritisak na zdrave ćelije i peteljku) hormoni se gube tipičnim redom: <b>GH → LH/FSH → TSH → ACTH</b>; prolaktin je blago povišen (pritisak na peteljku prekida dopaminsku kočnicu).', 'Kod <b>hipofizitisa</b> imunski napad je često usmeren na kortikotrope i tireotrope: <b>ACTH i TSH se gube rano</b>, a često i <b>vazopresin</b> (dijabetes insipidus) ako je zahvaćena zadnja hipofiza/peteljka. Prolaktin može biti visok (peteljka) ili nizak (razaranje laktotropa).', 'Izolovan manjak ACTH kod odrasle osobe (ostale osovine normalne) je najčešće <b>autoimunog</b> porekla – posebno uz druge autoimune bolesti ili imunoterapiju.'],
      'Zato: nova sekundarna adrenalna insuficijencija ili centralni dijabetes insipidus bez velikog tumora → misli na hipofizitis.'],
      v: SVG_HIPRED,
      key: 'Adenom: GH prvi, ACTH poslednji. Hipofizitis: ACTH i TSH rano, često DI.' },
    { k: 't', h: 'Vrste hipofizitisa', b: [
      '<table class="mini"><tr><th>Tip</th><th>Ko</th><th>Laboratorija i tragovi</th></tr><tr><td><b>Limfocitni</b></td><td>žene u kasnoj trudnoći ili prvih meseci posle porođaja</td><td>glavobolja, manjak ACTH (nesrazmeran), TSH; prolaktin često ↑; uvećana hipofiza na MR; razlikovati od Šihanovog sindroma (krvarenje pri porođaju, nemogućnost dojenja)</td></tr><tr><td><b>IgG4-hipofizitis</b></td><td>stariji muškarci</td><td><b>serumski IgG4 ↑</b> (&gt; 1,35 g/L, ali nije ni osetljiv ni specifičan), često DI; druge IgG4 lokalizacije: pankreas (autoimuni pankreatitis), žučni putevi, pljuvačne žlezde, retroperitoneum; odličan odgovor na kortikosteroide</td></tr><tr><td><b>Imunoterapijski</b></td><td>anti-CTLA-4 (ipilimumab) &gt; anti-PD-1</td><td>2–4 meseca od početka; ACTH (često trajno), TSH, LH/FSH; DI redak; MR blago uvećana</td></tr><tr><td><b>Anti-PIT-1</b></td><td>odrasli, često uz timom ili drugi tumor (paraneoplastično)</td><td>gubitak GH, PRL i TSH (ćelije zavisne od transkripcionog faktora PIT-1); antitela na PIT-1</td></tr><tr><td><b>Sekundarni</b></td><td>sarkoidoza, granulomatoza sa poliangiitisom, histiocitoza Langerhansovih ćelija, tuberkuloza</td><td>često DI; ACE i Ca (sarkoidoza), PR3-ANCA (GPA)</td></tr></table>',
      '<b>Antitela na hipofizu</b> (APA, imunofluorescencija) postoje, ali su neosetljiva i nespecifična (pozitivna i kod drugih autoimunih bolesti, i kod adenoma) – ne koriste se za postavljanje dijagnoze. Specifična su samo u retkim situacijama (anti-PIT-1, anti-rabfilin-3A kod limfocitnog infundibuloneurohipofizitisa sa DI).'],
      key: 'Postpartalno → limfocitni; stariji muškarac + IgG4 → IgG4; ipilimumab → ACTH; antitela na hipofizu nisu dijagnostička.' },
    { k: 't', h: 'Procena svih osovina', b: [
      '<table class="mini"><tr><th>Osovina</th><th>Testovi</th><th>Zamke</th></tr><tr><td>ACTH–kortizol</td><td>jutarnji kortizol + ACTH; Synacthen (posle ~4–6 nedelja od početka), ITT ili glukagonski test</td><td>u <b>prvim nedeljama</b> centralnog manjka Synacthen može biti normalan (kora još nije atrofirala) – oslanjati se na bazalni kortizol i kliniku</td></tr><tr><td>TSH–T4</td><td><b>fT4</b> (ne samo TSH!)</td><td>TSH nizak, normalan ili blago povišen (biološki neaktivan) uz nizak fT4</td></tr><tr><td>LH/FSH–polne</td><td>testosteron ujutru / estradiol + menstrualni ciklus; LH, FSH</td><td>kod žene u menopauzi nizak FSH = znak manjka</td></tr><tr><td>GH–IGF-1</td><td>IGF-1; stimulacioni testovi</td><td>IGF-1 nizak i kod pothranjenosti, bolesti jetre, hipotireoze</td></tr><tr><td>Prolaktin</td><td>PRL</td><td>visok – peteljka; nizak – razaranje</td></tr><tr><td>Vazopresin</td><td>diureza, osmolalnost plazme i urina, Na, <b>kopeptin</b></td><td>DI se može otkriti tek <b>posle</b> uvođenja hidrokortizona (kortizol je potreban za izlučivanje slobodne vode)</td></tr></table>',
      '<b>Redosled nadoknade</b>: <b>prvo hidrokortizon</b>, zatim (posle nekoliko dana) levotiroksin – T4 ubrzava razgradnju kortizola i povećava potrebu, pa bez kortizola može izazvati krizu. Kod centralne hipotireoze doza levotiroksina se vodi prema fT4 (gornja polovina), ne prema TSH. Hiponatremija kod manjka kortizola je <b>razblaživačka</b> (višak ADH) – ne gubi se so; popravlja se hidrokortizonom (pažljivo – brza korekcija Na!).'],
      key: 'Kod hipofize uvek fT4, ne samo TSH. Prvo kortizol, pa T4. DI se može „otkriti” posle hidrokortizona.' },
    { k: 't', h: 'Centralni dijabetes insipidus', b: [
      ['Zahvatanje zadnje hipofize ili peteljke (infundibuloneurohipofizitis, IgG4, sarkoidoza, histiocitoza, metastaze) → manjak vazopresina → velika diureza (> 3 L/dan), razblažen urin.', 'Laboratorija: <b>osmolalnost urina niska</b> (< 300 mOsm/kg) uz <b>osmolalnost plazme i Na visoko-normalne ili visoke</b>; <b>kopeptin</b> (stabilni deo prekursora vazopresina) nizak.', 'Razlikovanje od primarne polidipsije (pije mnogo, Na nisko-normalan) i nefrogenog DI (kopeptin visok; litijum, hiperkalcemija, hipokalemija): test žeđi ili test stimulacije kopeptina (hipertoni rastvor ili arginin).', 'Kod hipofizitisa sa manjkom kortizola DI može biti „maskiran” (bez kortizola bubreg ne izlučuje slobodnu vodu dobro) – postaje vidljiv posle uvođenja hidrokortizona.'] ],
      key: 'Centralni DI: razblažen urin + visok Na/osmolalnost + nizak kopeptin.' },
    { k: 'case', h: 'Slučaj: glavobolja posle porođaja', b: 'Žena 31 godina, 6 nedelja posle porođaja (bez krvarenja), jaka glavobolja, umor, mučnina, mleko izostaje. Pritisak 95/60.',
      lab: [['Na', '128', 'mmol/L', '136–145', 'l'], ['K', '4,2', 'mmol/L', '3,5–5,1', ''], ['Kortizol 8 h', '52', 'nmol/L', '> 300', 'l'], ['ACTH', '8', 'ng/L', '< 46', 'l'], ['TSH', '1,1', 'mIU/L', '0,27–4,2', ''], ['fT4', '9,2', 'pmol/L', '12–22', 'l'], ['Prolaktin', '68', 'µg/L', '< 25', 'h'], ['Glukoza', '3,6', 'mmol/L', '', 'l'], ['MR', 'uvećana, homogeno pojačana hipofiza, zadebljala peteljka', '', '', '']],
      qs: [
        { q: 'Dijagnoza?', o: ['Limfocitni (autoimuni) hipofizitis posle porođaja – centralni manjak ACTH i TSH', 'Šihanov sindrom', 'Primarni Adison', 'Postpartalni tireoiditis'], e: 'Bez krvarenja pri porođaju (Šihan isključen), uvećana hipofiza, nizak kortizol uz nizak ACTH (sekundarno), nizak fT4 uz „normalan” TSH (centralno), K normalan (aldosteron očuvan), prolaktin blago ↑ (peteljka).' },
        { q: 'Prvi korak u lečenju?', o: ['Hidrokortizon odmah, pa levotiroksin posle nekoliko dana; pratiti diurezu i Na (moguć DI)', 'Prvo levotiroksin', 'Infuzija fiziološkog bez hormona', 'Bromokriptin'], e: 'Hiponatremija je razblaživačka (manjak kortizola) i popravlja se hidrokortizonom – paziti na brzinu korekcije.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod hipofizitisa se ACTH obično gubi poslednji.', false, 'Kod hipofizitisa rano; poslednji je kod adenoma.'],
      ['Antitela na hipofizu su pouzdan test za dijagnozu hipofizitisa.', false, 'Neosetljiva i nespecifična.'],
      ['U prvim nedeljama centralne adrenalne insuficijencije Synacthen test može biti normalan.', true, 'Kora još nije atrofirala.'],
      ['Dijabetes insipidus može postati očigledan tek posle uvođenja hidrokortizona.', true, 'Kortizol je potreban za izlučivanje slobodne vode.'],
      ['Kod sekundarne adrenalne insuficijencije tipična je hiperkalemija.', false, 'Aldosteron je očuvan (renin-angiotenzin) – K je normalan.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Hipofiza i hipopituitarizam; adrenalna insuficijencija; autoimuni nadbubreg; poliglandularni sindromi i imunoterapija; prolaktin; vežbaonica.', to: ['l_hipof', 'l_adins', 'l_aadr', 'l_poliaut', 'l_prl', 'l_adhvez'] },
    { k: 'sum', pts: ['Obrazac: adenom GH→LH/FSH→TSH→ACTH; hipofizitis ACTH i TSH rano, često DI.', 'Limfocitni (peripartalno), IgG4 (stariji muškarci, IgG4 ↑), imunoterapija (ipilimumab), anti-PIT-1 (GH, PRL, TSH), sekundarni (sarkoidoza, GPA, histiocitoza).', 'Antitela na hipofizu nisu dijagnostička.', 'Osovine: kortizol + ACTH, fT4 (ne samo TSH), polni hormoni, IGF-1, PRL, kopeptin.', 'Prvo hidrokortizon, pa levotiroksin; Na ↓ je razblaživački; DI se može otkriti posle kortizola.'] },
  ],
  test: [
    { q: 'Rani gubitak ACTH i DI bez velikog tumora:', o: ['Hipofizitis', 'Makroadenom', 'Prolaktinom', 'Primarni Adison'], e: 'Autoimuni obrazac.' },
    { q: 'Stariji muškarac, DI, autoimuni pankreatitis u anamnezi:', o: ['IgG4-hipofizitis – serumski IgG4', 'Limfocitni hipofizitis', 'Šihan', 'Kušing'], e: 'IgG4-bolest.' },
    { q: 'Kod sumnje na centralnu hipotireozu meri se:', o: ['fT4', 'Samo TSH', 'Anti-TPO', 'TRAb'], e: 'TSH nepouzdan.' },
    { q: 'Gubitak GH, PRL i TSH uz timom:', o: ['Anti-PIT-1 hipofizitis', 'IgG4', 'Limfocitni', 'Adenom'], e: 'PIT-1 zavisne ćelije.' },
  ],
});

/* ================= VEŽBAONICA ================= */
addLesson({
  id: 'l_adhvez', m: 'auto', ic: '🧩', min: 14,
  t: 'Vežbaonica: nadbubreg i hipofiza',
  d: '10 nalaza – stadijumi autoimunog Adisona, primarna vs sekundarna insuficijencija, preanalitika, uzrok bez antitela, hipofizitis, DI, redosled nadoknade',
  uvod: 'Za svaki nalaz: <b>1)</b> kortizol nizak? <b>2)</b> ACTH visok (nadbubreg) ili nizak (hipofiza)? <b>3)</b> renin i K – da li je zahvaćen ceo korteks? <b>4)</b> ostale osovine – fT4, polni hormoni, prolaktin, diureza? <b>5)</b> uzrok – antitela, IgG4, lekovi, trudnoća, VLCFA?',
  pre: ['l_aadr', 'l_ahip'],
  cilj: ['primeniš znanje o autoimunom nadbubregu i hipofizi'],
  rel: ['l_aadr', 'l_ahip', 'l_adins', 'l_hipof', 'l_endautvez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Kortizol 8 h', '48', '> 300', 'l'], ['ACTH', '620', '< 46', 'h'], ['Renin', 'visok', '', 'h'], ['K', '5,9', '3,5–5,1', 'h'], ['Anti-21-OH', '+', '', 'h']]) + 'Tumačenje?', o: ['Autoimuna primarna adrenalna insuficijencija (Adison)', 'Sekundarna insuficijencija', 'Kušing', 'KAH'], e: 'Primarni obrazac + antitela.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['Kortizol 8 h', '60', '> 300', 'l'], ['ACTH', '5', '< 46', 'l'], ['K', '4,3', '', ''], ['Terapija', 'ipilimumab, 3 meseca', '', '']]) + 'Tumačenje?', o: ['Sekundarna adrenalna insuficijencija – hipofizitis od imunoterapije', 'Primarni Adison', 'Laboratorijska greška', 'Normalno'], e: 'Nizak ACTH, K normalan.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['Anti-21-OH', 'pozitivna', '', 'h'], ['Renin', 'normalan', '', ''], ['Kortizol, ACTH, Synacthen', 'normalni', '', ''], ['Pacijent', 'DM1, 22 god.', '', '']]) + 'Tumačenje?', o: ['Stadijum 0 – samo antitela; godišnje praćenje renina, ACTH, kortizola', 'Adison – hidrokortizon', 'Lažno pozitivno – ignorisati', 'Hipofizitis'], e: 'Rizik progresije postoji.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['ACTH', '12 (uzorak 4 h na sobnoj temperaturi)', '', ''], ['Kortizol', '85', '> 300', 'l'], ['K', '5,7', '', 'h'], ['Renin', 'visok', '', 'h']]) + 'Tumačenje ACTH?', o: ['ACTH lažno nizak (razgradnja) – obrazac je primarni (K i renin ↑); ponoviti pravilno uzet ACTH', 'Sekundarna insuficijencija', 'Hipofizitis', 'Normalan ACTH'], e: 'ACTH na led, brzo centrifugiranje.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['Primarni Adison', 'potvrđen', '', ''], ['Anti-21-OH', 'negativna', '', ''], ['Pacijent', 'muškarac 19 god., slabiji uspeh u školi', '', ''], ['CT nadbubrega', 'mali nadbubrezi', '', '']]) + 'Sledeći test?', o: ['Vrlo dugolančane masne kiseline (adrenoleukodistrofija)', 'Anti-TPO', 'Prolaktin', 'Ništa'], e: 'X-vezana ALD.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['Na', '131', '', 'l'], ['K', '5,4', '', 'h'], ['Renin', '160 (cilj 5–40)', '', 'h'], ['Terapija', 'hidrokortizon 20 mg, fludrokortizon 50 µg', '', ''], ['Simptomi', 'vrtoglavica pri ustajanju, želja za soli', '', '']]) + 'Šta promeniti?', o: ['Povećati fludrokortizon (premala mineralokortikoidna doza)', 'Povećati hidrokortizon na 60 mg', 'Smanjiti fludrokortizon', 'Ništa'], e: 'Renin visok, K ↑, posturalna hipotenzija.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['fT4', '8,1', '12–22', 'l'], ['TSH', '1,3', '0,27–4,2', ''], ['Kortizol 8 h', '90', '> 300', 'l'], ['ACTH', 'nizak', '', 'l'], ['MR', 'uvećana hipofiza', '', '']]) + 'Kojim redom nadoknaditi hormone?', o: ['Prvo hidrokortizon, pa levotiroksin (doza prema fT4)', 'Prvo levotiroksin', 'Samo levotiroksin – TSH je normalan', 'Samo hidrokortizon zauvek'], e: 'T4 bez kortizola može izazvati krizu.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['Diureza', '6 L/dan', '', 'h'], ['Osmolalnost urina', '110 mOsm/kg', '', 'l'], ['Na', '147', '136–145', 'h'], ['Kopeptin', 'nizak', '', 'l'], ['Uvedeno', 'hidrokortizon pre 3 dana zbog hipofizitisa', '', '']]) + 'Tumačenje?', o: ['Centralni dijabetes insipidus „otkriven” posle nadoknade kortizola', 'Primarna polidipsija', 'Nefrogeni DI', 'Hiperglikemija'], e: 'Kortizol omogućava izlučivanje slobodne vode.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['IgG4', '4,8 g/L', '< 1,35', 'h'], ['Diureza', '5 L/dan, kopeptin nizak', '', 'h'], ['Lipaza', 'blago ↑, „kobasičast” pankreas na CT', '', 'h'], ['Pacijent', 'muškarac 67 god.', '', '']]) + 'Tumačenje?', o: ['IgG4-bolest sa hipofizitisom (DI) i autoimunim pankreatitisom – kortikosteroidi', 'Karcinom pankreasa sa metastazom', 'Limfocitni hipofizitis', 'Šihan'], e: 'Sistemska IgG4-bolest.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['Kortizol 8 h', '610', '> 300', ''], ['Pacijentkinja', 'na kombinovanoj kontracepciji, umorna, Na 132, ACTH 140', '', 'h'], ['Anti-21-OH', '+', '', 'h']]) + 'Tumačenje?', o: ['Kortizol lažno „normalan” zbog estrogena (CBG ↑); ACTH visok i antitela govore za rani Adison – Synacthen, renin, eventualno posle pauze kontracepcije', 'Adison isključen', 'Kušing', 'Hipofizitis'], e: 'Estrogen podiže ukupni kortizol.' },
    { k: 'sum', pts: ['Primarna: kortizol ↓, ACTH ↑, renin ↑, K ↑; sekundarna: ACTH ↓, K normalan.', 'Stadijumi Adisona: antitela → renin → Synacthen → ACTH → kortizol.', 'ACTH na led; estrogen lažno podiže kortizol.', 'Bez antitela kod mladog muškarca: VLCFA.', 'Hipofizitis: ACTH i TSH rano; fT4; prvo kortizol; DI posle kortizola; IgG4 kod starijih muškaraca.'] },
  ],
  test: [
    { q: 'Kortizol nizak, ACTH nizak, K normalan:', o: ['Sekundarna (hipofizna) insuficijencija', 'Primarna', 'KAH', 'Kušing'], e: 'Aldosteron očuvan.' },
    { q: 'Prvi znak autoimunog adrenalitisa:', o: ['Porast renina', 'Pad kortizola', 'Hiperkalemija', 'Hipoglikemija'], e: 'Glomeruloza prva.' },
    { q: 'Kod hipofizitisa sa manjkom ACTH i TSH prvo se daje:', o: ['Hidrokortizon', 'Levotiroksin', 'Testosteron', 'Dezmopresin'], e: 'Sprečava krizu.' },
  ],
});

(function () {
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_adins', ['l_aadr', 'l_ahip']); add('l_hipof', ['l_ahip']); add('l_poliaut', ['l_aadr', 'l_ahip']); add('l_endautvez', ['l_adhvez']);
})();
