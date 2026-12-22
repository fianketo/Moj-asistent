/* Dopune 3: insulinska rezistencija, ciklus/PCOS/amenoreja, prolaktin, nova lekcija hipofiza */
'use strict';

/* ---------- Insulinska rezistencija ---------- */
const F_OGI = LINE({ xmax: 120, ymax: 160, ymin: 0, xt: [0, 30, 60, 90, 120], yt: [40, 80, 120, 160], xl: 'min posle 75 g glukoze', yl: 'insulin mU/L', al: 'Insulin tokom OGTT',
  s: [{ p: [[0, 6], [30, 55], [60, 45], [90, 30], [120, 20]], c: 'a', l: 'normalno', lx: 100, ly: 2, dots: true },
    { p: [[0, 22], [30, 95], [60, 140], [90, 130], [120, 110]], c: 'b', l: 'IR – kompenzacija', lx: 117, ly: 140, dots: true },
    { p: [[0, 18], [30, 30], [60, 48], [90, 55], [120, 52]], c: 'd', l: 'β-ćelije posustaju', lx: 117, ly: 68, dots: true }] });
dop('l_ir', [
  { k: 't', h: 'OGTT sa insulinom: tri priče iste glukoze', b: [
    'Kada se uz glukozu meri i insulin, vidi se <b>koliko rada</b> β-ćelije ulažu da bi glukoza ostala normalna:',
    ['<b>Normalno</b>: brz vrh insulina u 30. minutu (prva faza lučenja), zatim pad do 120. minuta.', '<b>IR sa kompenzacijom</b>: insulin natašte već povišen, vrh kasni (60–90 min) i višestruko je viši; glukoza je još normalna ili blago povišena. Kasni vrh može dati i <b>reaktivnu hipoglikemiju</b> 3–4 h posle obroka (glad, drhtanje).', '<b>β-ćelije posustaju</b>: izgubljena prva faza (nema ranog vrha), insulin nizak u odnosu na glukozu – tada glukoza raste i javlja se predijabetes ili dijabetes tip 2.'],
    'Kriva insulina nema standardizovane granice (metode se razlikuju), pa se tumači kao <b>oblik</b>, ne kao jedan broj. Dijagnozu dijabetesa uvek postavlja glukoza (ili HbA1c), ne insulin.'],
    v: F_OGI,
    key: 'Visok i kasni vrh insulina = rezistencija sa kompenzacijom. Nizak i spor insulin uz rast glukoze = β-ćelije gube bitku.' },
  { k: 't', h: 'Metabolički sindrom i odnos TG/HDL', b: [
    'Metabolički sindrom je skup posledica IR. Dijagnoza (usaglašeni kriterijumi) – najmanje 3 od 5:',
    ['obim struka iznad granice za populaciju (za Evropu ≥ 94 cm muškarci, ≥ 80 cm žene);', 'trigliceridi ≥ 1,7 mmol/L (ili terapija);', 'HDL < 1,0 mmol/L muškarci, < 1,3 žene (ili terapija);', 'pritisak ≥ 130/85 (ili terapija);', 'glukoza natašte ≥ 5,6 mmol/L (ili terapija).'],
    '<b>Odnos TG/HDL</b> (oba u mmol/L) je jednostavan pokazatelj IR: vrednosti iznad oko 1,3–1,5 upućuju na rezistenciju i na mnogo <b>malih, gustih LDL čestica</b> – zato kod ovih osoba LDL holesterol potcenjuje rizik, pa pomažu ne-HDL holesterol i apolipoprotein B.',
    'Isti mehanizam vodi u <b>masnu jetru (MASLD)</b> – zato kod svakog sa metaboličkim sindromom ide FIB-4.'],
    key: 'IR → TG ↑, HDL ↓, male guste LDL čestice. LDL tada „izgleda bolje” nego što jeste – gledaj ne-HDL i apoB.' },
  { k: 'tf', h: 'Proveri', items: [
    ['Normalna glukoza na OGTT-u isključuje insulinsku rezistenciju.', false, 'Godinama β-ćelije kompenzuju povećanim lučenjem – glukoza je normalna, insulin visok.'],
    ['Kod IR LDL holesterol može biti normalan, a broj LDL čestica visok.', true, 'Čestice su male i siromašne holesterolom; apoB meri broj čestica.'],
    ['Visok insulin natašte uz nisku glukozu i simptome hipoglikemije uvek znači IR.', false, 'Hipoglikemija uz neprimereno visok insulin (i C-peptid) traži isključivanje insulinoma ili unosa lekova (sulfonilureje); egzogeni insulin daje visok insulin uz nizak C-peptid.'],
  ] },
]);

/* ---------- Ciklus, PCOS, amenoreja ---------- */
const F_CIK = LINE({ xmax: 28, ymax: 100, ymin: 0, xt: [1, 7, 14, 21, 28], yt: [25, 50, 75, 100], xl: 'dan ciklusa', yl: 'relativni nivo', al: 'Hormoni menstrualnog ciklusa',
  s: [{ p: [[1, 22], [4, 25], [8, 18], [12, 22], [13, 60], [14, 95], [15, 40], [17, 15], [21, 12], [25, 12], [28, 18]], c: 'd', l: 'LH', lx: 15.3, ly: 82, la: 'start' },
    { p: [[1, 30], [4, 32], [8, 22], [12, 18], [14, 38], [15, 25], [18, 12], [24, 10], [28, 26]], c: 'c', l: 'FSH', lx: 1.3, ly: 40, la: 'start' },
    { p: [[1, 10], [6, 15], [10, 35], [13, 70], [14, 55], [16, 30], [21, 48], [25, 30], [28, 10]], c: 'a', l: 'estradiol', lx: 7, ly: 62 },
    { p: [[1, 3], [12, 4], [14, 8], [17, 30], [21, 70], [24, 50], [28, 5]], c: 'b', l: 'progesteron', lx: 27.6, ly: 80 }], vx: [[14, 'ovulacija']] });
dop('l_pcos', [
  { k: 't', h: 'Ciklus na grafikonu: kada se šta meri', b: [
    ['<b>FSH, LH, estradiol</b> – rana folikularna faza, <b>2.–5. dan</b> ciklusa. Tada se procenjuje „bazalno” stanje (rezerva jajnika, odnos LH/FSH). Estradiol > ~250–300 pmol/L tog dana može veštački sniziti FSH i sakriti smanjenu rezervu.', '<b>Progesteron</b> – sredina lutealne faze, oko <b>7 dana pre očekivane menstruacije</b> (kod ciklusa od 28 dana to je 21. dan; kod ciklusa od 35 dana – 28. dan!). Vrednost iznad ~16–30 nmol/L (zavisi od laboratorije) potvrđuje da je ovulacija bila.', '<b>Prolaktin, TSH, testosteron, 17-OHP</b> – ujutru; 17-OHP i testosteron u folikularnoj fazi.', 'Kod amenoreje „dan ciklusa” ne postoji – uzorak bilo kog dana, uz isključenu trudnoću (hCG).'],
    'LH skok traje 24–48 h i pokreće ovulaciju; jedan nasumičan visok LH može biti upravo skok, a ne PCOS – zato je odnos LH/FSH samo pomoćni podatak, a ne kriterijum.'],
    v: F_CIK,
    key: 'Dan 2–5: FSH, LH, E2. Sedam dana pre menstruacije: progesteron (ovulacija). Amenoreja: prvo hCG.' },
  { k: 't', h: 'Amenoreja: četiri pitanja, četiri analize', b: [
    'Kada izostane menstruacija (≥ 3 meseca kod ranije redovnih ciklusa), prvi krug analiza je uvek isti: <b>hCG, prolaktin, TSH, FSH (± estradiol)</b>. Zatim se razvrstava:',
    '<table class="mini"><tr><th>Obrazac</th><th>Mesto kvara</th><th>Primeri</th></tr><tr><td>FSH ↑↑, E2 ↓</td><td>jajnik (primarna insuficijencija)</td><td>POI pre 40. godine, menopauza, hemioterapija, Tarnerov sindrom</td></tr><tr><td>FSH ↓/N, E2 ↓</td><td>hipotalamus/hipofiza</td><td>malo hrane, mnogo treninga, stres (funkcionalna hipotalamička amenoreja), tumor, Šihan</td></tr><tr><td>FSH N, E2 N, androgeni ↑</td><td>PCOS (ili KAH, tumor)</td><td>neredovni ciklusi, hirzutizam</td></tr><tr><td>prolaktin ↑</td><td>dopaminska kočnica popustila</td><td>lekovi, prolaktinom, hipotireoza</td></tr></table>',
    '<b>Prerana insuficijencija jajnika (POI)</b>: FSH > 25 IU/L u dva merenja u razmaku od 4+ nedelja kod žene mlađe od 40 godina uz poremećen ciklus. Uzroci: autoimuni (uz Adisonovu bolest, Hašimoto), genetski (premutacija FMR1, Tarner), jatrogeni. AMH je veoma nizak.',
    '<b>Funkcionalna hipotalamička amenoreja</b> je najvažnija diferencijalna dijagnoza PCOS-a kod mladih žena: kod nje je LH nizak, estradiol nizak, AMH može biti visok (pa jajnici izgledaju „policistično”!), a androgeni su normalni. Leči se energijom (hrana, manje treninga), ne lekovima za PCOS.'],
    key: 'FSH visok = jajnik. FSH nizak/normalan uz nizak E2 = mozak. Androgeni visoki = PCOS/KAH. Uvek prvo hCG.' },
  { k: 'q', h: 'Razvrstaj', q: 'Žena 36 godina, 8 meseci bez menstruacije, valunzi. hCG negativan, FSH 68 IU/L (ponovljeno posle 6 nedelja 74), estradiol 40 pmol/L, prolaktin i TSH normalni, anti-TPO pozitivan.',
    o: ['Prerana insuficijencija jajnika – ispitati i autoimunitet (kortizol/antitela na 21-hidroksilazu) i FMR1', 'PCOS', 'Funkcionalna hipotalamička amenoreja', 'Normalna perimenopauza – ništa ne raditi'],
    e: 'FSH > 25 u dva merenja pre 40. godine = POI. Autoimuni POI ide uz druge autoimune endokrinopatije (Hašimoto, Adison) – kod njih se proverava i nadbubreg. Potrebna je i hormonska nadoknada zbog kostiju i srca.' },
  { k: 't', h: 'Perimenopauza: zašto jedan FSH ne odlučuje', b: [
    ['U godinama pre menopauze ciklusi su nepravilni, a FSH i estradiol <b>jako osciluju</b> iz meseca u mesec – jedan normalan FSH ne isključuje perimenopauzu, a jedan visok ne potvrđuje menopauzu.', 'Kod žena starijih od 45 godina sa tipičnim simptomima (valunzi, nepravilan ciklus) dijagnoza je <b>klinička</b> – hormoni nisu potrebni.', 'Hormoni pomažu kod mlađih od 45, kod nejasne slike ili kada je materica uklonjena (nema ciklusa kao pokazatelja).', 'Hormonska kontracepcija koči FSH – tada je merenje bez vrednosti.', 'Menopauza: FSH trajno visok (> 30–40), estradiol nizak, AMH nemerljiv; posle menopauze rastu LDL i rizik osteoporoze.'] ] },
]);

/* ---------- Prolaktin ---------- */
dop('l_prl', [
  { k: 't', h: 'Šta govori visina prolaktina', b: [
    '<table class="mini"><tr><th>Prolaktin (orijentaciono)</th><th>Najčešće</th></tr><tr><td>do ~2× gornje granice</td><td>stres pri vađenju, san, fizički napor, pregled dojke, makroprolaktin, hipotireoza, PCOS – ponoviti pravilno uzet uzorak</td></tr><tr><td>~2–5×</td><td>lekovi (antipsihotici, metoklopramid), mikroprolaktinom, efekat peteljke, bubrežna insuficijencija</td></tr><tr><td>&gt; ~5–10× (&gt; 200 µg/L)</td><td>prolaktinom (verovatno makroadenom ako je vrlo visok); izuzetak: risperidon može dati i više</td></tr><tr><td>&gt; 500 µg/L</td><td>praktično uvek makroprolaktinom</td></tr></table>',
    ['Veličina tumora i nivo prolaktina obično idu zajedno. <b>Veliki tumor sa malo povišenim prolaktinom</b> je ili nefunkcionalni adenom sa efektom peteljke (kabergolin ga neće smanjiti!), ili hook efekat – zato se kod makroadenoma uvek traži merenje iz razblaženog uzorka.', 'Pravilno uzorkovanje kod blagog porasta: ujutru, 2–3 h posle buđenja, posle 15–20 minuta mirovanja sa kanilom (uzima se drugi uzorak) – eliminiše „stres od igle”.'] ],
    key: 'Mali porast → ponovi pravilno i traži makroprolaktin, lekove, hipotireozu. Veliki tumor + mali prolaktin → peteljka ili hook.' },
  { k: 't', h: 'Lečenje i laboratorijsko praćenje', b: [
    ['<b>Agonisti dopamina</b> (kabergolin, bromokriptin) vraćaju kočnicu: prolaktin pada za nekoliko nedelja, ciklus i plodnost se vraćaju, makroadenom se smanjuje (čak i kada pritiska vidne živce, lek je prvi izbor).', 'Prati se <b>prolaktin</b> (cilj normalan) i, kod makroadenoma, MR i vidno polje. Kod velikih doza kabergolina (Parkinsonova bolest) mogu se oštetiti srčani zalisci – kod doza za prolaktinom retko.', '<b>Trudnoća</b>: kod mikroprolaktinoma lek se obično prekida kada se trudnoća potvrdi; prolaktin se u trudnoći <b>ne meri</b> (fiziološki raste 10 puta i ne govori ništa o tumoru) – prati se klinički (glavobolja, vid).', 'Kod antipsihotika: ako je lek neophodan, ne prekida se naglo – sa psihijatrom se razmatra prelazak na lek koji manje podiže prolaktin (npr. aripiprazol) ili se nadoknađuju polni hormoni zbog kostiju.', 'Kod muškaraca prolaktinom se otkriva kasno (gubitak libida, impotencija se pripisuju godinama) – zato su tumori češće makroadenomi. Uz nizak testosteron uvek izmeriti i prolaktin.'] ] },
  { k: 'case', h: 'Slučaj: muškarac sa niskim testosteronom', b: 'Muškarac 46 godina, smanjen libido i erektilna disfunkcija 2 godine, poslednjih meseci glavobolje i „sužava mu se vidno polje sa strane”.',
    lab: [['Testosteron', '4,2', 'nmol/L', '8,6–29', 'l'], ['LH', '1,1', 'IU/L', '1,7–8,6', 'l'], ['Prolaktin', '2850', 'µg/L', '4–15', 'h'], ['fT4', '10,8', 'pmol/L', '12–22', 'l'], ['TSH', '1,2', 'mIU/L', '0,27–4,2', ''], ['Kortizol 8 h', '310', 'nmol/L', '170–540', '']],
    qs: [
      { q: 'Tumačenje?', o: ['Makroprolaktinom sa sekundarnim hipogonadizmom i centralnom hipotireozom; pritisak na hijazmu', 'Primarni hipogonadizam (testisi)', 'Stres pri vađenju', 'Makroprolaktinemija'], e: 'Nizak testosteron uz nizak LH = centralni uzrok. Prolaktin > 500 µg/L = makroprolaktinom. Ispad sa strane vidnog polja (bitemporalna hemianopsija) – tumor pritiska optičku hijazmu. fT4 nizak uz normalan TSH = centralna hipotireoza.' },
      { q: 'Prvo lečenje?', o: ['Kabergolin (uz nadoknadu tiroksina i proveru kortizola) – često smanji tumor i oslobodi vid bez operacije', 'Hitna operacija kod svih', 'Samo testosteron', 'Zračenje'], e: 'Prolaktinomi su jedini adenomi hipofize kod kojih je lek prvi izbor i kod velikih tumora. Testosteron bez lečenja uzroka ne rešava tumor.' },
    ] },
]);

/* ---------- Nova lekcija: hipofiza ---------- */
const SVG_HIPOF = `<svg viewBox="0 0 330 270" role="img" aria-label="Hormoni hipofize">${MK('mhp')}
<rect x="45" y="4" width="240" height="34" rx="10" class="bxW"/><text x="165" y="20" text-anchor="middle" class="b">Hipotalamus</text><text x="165" y="33" text-anchor="middle" class="sm">TRH, CRH, GnRH, GHRH, dopamin ⊣</text>
<rect x="6" y="64" width="200" height="34" rx="10" class="bxA"/><text x="106" y="86" text-anchor="middle" class="b">Prednji režanj (adenohipofiza)</text>
<rect x="216" y="64" width="108" height="34" rx="10" class="bxB"/><text x="270" y="80" text-anchor="middle" class="b">Zadnji režanj</text><text x="270" y="93" text-anchor="middle" class="sm">ADH, oksitocin</text>
<path d="M140 38L110 62" class="ln" marker-end="url(#mhp)"/><path d="M200 38L260 62" class="ln" marker-end="url(#mhp)"/>
<rect x="6" y="124" width="62" height="56" rx="8" class="bx"/><text x="37" y="144" text-anchor="middle" class="b">TSH</text><text x="37" y="160" text-anchor="middle" class="sm">štitasta</text><text x="37" y="173" text-anchor="middle" class="sm">→ fT4</text>
<rect x="72" y="124" width="62" height="56" rx="8" class="bx"/><text x="103" y="144" text-anchor="middle" class="b">ACTH</text><text x="103" y="160" text-anchor="middle" class="sm">nadbubreg</text><text x="103" y="173" text-anchor="middle" class="sm">→ kortizol</text>
<rect x="138" y="124" width="62" height="56" rx="8" class="bx"/><text x="169" y="144" text-anchor="middle" class="b">LH/FSH</text><text x="169" y="160" text-anchor="middle" class="sm">gonade</text><text x="169" y="173" text-anchor="middle" class="sm">→ T, E2</text>
<rect x="204" y="124" width="58" height="56" rx="8" class="bx"/><text x="233" y="144" text-anchor="middle" class="b">GH</text><text x="233" y="160" text-anchor="middle" class="sm">jetra</text><text x="233" y="173" text-anchor="middle" class="sm">→ IGF-1</text>
<rect x="266" y="124" width="58" height="56" rx="8" class="bx"/><text x="295" y="144" text-anchor="middle" class="b">PRL</text><text x="295" y="160" text-anchor="middle" class="sm">dojka</text><text x="295" y="173" text-anchor="middle" class="sm">(kočnica)</text>
<path d="M60 98V122M106 98V122M160 98V122M200 98L230 122M206 92L290 122" class="ln"/>
<rect x="6" y="200" width="318" height="64" rx="10" class="bxW"/><text x="165" y="218" text-anchor="middle" class="sm b">Kod oštećenja hipofize hormoni obično nestaju ovim redom:</text><text x="165" y="236" text-anchor="middle" class="b">GH → LH/FSH → TSH → ACTH</text><text x="165" y="254" text-anchor="middle" class="sm">prolaktin obično raste (popusti dopaminska kočnica)</text></svg>`;
const F_DI = LINE({ xmax: 8, ymax: 1000, ymin: 0, xt: [0, 2, 4, 6, 8], yt: [200, 400, 600, 800, 1000], xl: 'sati bez tečnosti → dezmopresin u 8. h', yl: 'osmolalnost urina mOsm/kg', al: 'Test žeđanja',
  s: [{ p: [[0, 450], [2, 600], [4, 750], [6, 850], [8, 880]], c: 'a', l: 'normalno / polidipsija', lx: 0.2, ly: 880, la: 'start' },
    { p: [[0, 110], [2, 120], [4, 130], [6, 130], [8, 140]], c: 'b', l: 'DI – bez koncentrovanja', lx: 7.9, ly: 200 }], thr: [[600, '> 600: ADH radi']] });
addLesson({
  id: 'l_hipof', m: 'endo', ic: '🧠', min: 20,
  t: 'Hipofiza: ispad hormona, hormon rasta i ADH',
  d: 'Hipopituitarizam i redosled ispadanja, Šihanov sindrom, IGF-1 i akromegalija, nedostatak GH, diabetes insipidus i test žeđanja, kopeptin',
  uvod: 'Hipofiza je mala žlezda koja upravlja štitastom, nadbubregom, gonadama, rastom, dojenjem i vodom. Kada je oštećena – tumorom, operacijom, krvarenjem, zračenjem – nalazi su prevarljivi: periferni hormoni padnu, a tropni hormoni ostanu „normalni”. Ova lekcija uči kako da to prepoznaš i koje analize slede.',
  pre: ['l_osa'],
  cilj: ['nabrojiš hormone prednjeg i zadnjeg režnja i njihove mete', 'prepoznaš hipopituitarizam i znaš redosled nadoknade', 'tumačiš IGF-1 i OGTT supresiju GH', 'razlikuješ diabetes insipidus od psihogene polidipsije'],
  rel: ['l_osa', 'l_prl', 'l_adins', 'l_hipot'],
  steps: [
    { k: 't', h: 'Šest hormona, šest osovina', b: [
      'Prednji režanj prima naloge iz hipotalamusa kroz mali krvotok peteljke (portni sistem); zadnji režanj je zapravo nastavak nervnih ćelija hipotalamusa – tu se samo čuvaju ADH i oksitocin.',
      ['Svi hormoni prednjeg režnja dobijaju <b>pozitivan</b> nalog iz hipotalamusa – osim prolaktina, koji je pod <b>dopaminskom kočnicom</b>.', 'Zato prekid peteljke (tumor, trauma) smanjuje sve hormone, a prolaktin <b>blago povišava</b> (efekat peteljke).', 'Kod oštećenja ćelije nestaju po pravilnom redosledu: najosetljivije su ćelije za GH, zatim LH/FSH, TSH, a najotpornije ACTH ćelije.'] ],
      v: SVG_HIPOF,
      key: 'Nizak periferni hormon + „normalan” tropni hormon = hipofiza. Prolaktin je jedini koji raste kad peteljka popusti.' },
    { k: 't', h: 'Hipopituitarizam: kako izgleda u laboratoriji', b: [
      ['<b>Kortizol</b> nizak ujutru uz nizak ili normalan ACTH; <b>natrijum</b> može biti nizak (kortizol je potreban za izlučivanje vode), ali kalijum je normalan – aldosteron ne zavisi od ACTH.', '<b>fT4</b> nizak uz nizak ili normalan TSH (TSH može biti čak blago povišen, ali je biološki slab).', '<b>Testosteron/estradiol</b> nizak uz nizak ili normalan LH/FSH; kod žene posle menopauze „normalan” FSH je zapravo nizak!', '<b>IGF-1</b> nizak (ali normalan IGF-1 ne isključuje manjak GH).', 'Hipoglikemija, anemija (normocitna – manjak T4, testosterona), blaga hiponatremija.'],
      '<b>Redosled nadoknade je pravilo života</b>: prvo <b>hidrokortizon</b>, tek posle nekoliko dana tiroksin. Tiroksin ubrzava metabolizam i razgradnju kortizola – kod nelečenog manjka kortizola može izazvati adrenalnu krizu.'],
      key: 'Prvo kortizol, pa tiroksin. Kod centralne hipotireoze prati se fT4, ne TSH.' },
    { k: 'case', h: 'Slučaj: posle porođaja ne doji i ne dobija menstruaciju', b: 'Žena 32 godine, pre 8 meseci porođaj sa obilnim krvarenjem i transfuzijama. Posle porođaja nije imala mleka. Menstruacija se nije vratila. Umorna, zimogrožljiva, hladna koža, vrtoglavica pri ustajanju.',
      lab: [['Na', '129', 'mmol/L', '136–145', 'l'], ['K', '4,3', 'mmol/L', '3,5–5,1', ''], ['Glukoza', '3,4', 'mmol/L', '3,9–6,1', 'l'], ['fT4', '7,9', 'pmol/L', '12–22', 'l'], ['TSH', '1,4', 'mIU/L', '0,27–4,2', ''], ['Kortizol 8 h', '48', 'nmol/L', '170–540', 'l'], ['Prolaktin', '2', 'µg/L', '4–23', 'l'], ['FSH', '1,0', 'IU/L', '3–10', 'l']],
      qs: [
        { q: 'Dijagnoza?', o: ['Šihanov sindrom – nekroza hipofize posle krvarenja na porođaju', 'Hašimoto', 'Adisonova bolest', 'Postpartalni tireoiditis'], e: 'Hipofiza u trudnoći raste i postaje osetljiva na pad pritiska; obilno krvarenje dovodi do infarkta. Prvi znak je izostanak dojenja (nema prolaktina) i menstruacije. Kalijum normalan – aldosteron je očuvan (to razlikuje od Adisonove bolesti).' },
        { q: 'Prvi lek?', o: ['Hidrokortizon, pa posle nekoliko dana levotiroksin', 'Levotiroksin odmah', 'Estrogen', 'Kabergolin'], e: 'Tiroksin pre kortizola može izazvati krizu.' },
      ] },
    { k: 't', h: 'Hormon rasta i IGF-1', b: [
      'GH se luči u <b>pulsevima</b> (najviše u dubokom snu), pa jedna vrednost GH ne znači skoro ništa. Zato se meri <b>IGF-1</b> – faktor koji jetra pravi pod uticajem GH i koji je stabilan tokom dana; to je ogledalo prosečnog GH.',
      ['IGF-1 se tumači prema <b>uzrastu i polu</b> (najviši u pubertetu, pada sa godinama) – „normalan opseg za odrasle” je nedovoljan.', 'IGF-1 je <b>nizak</b> i bez bolesti hipofize kod: gladovanja i pothranjenosti, bolesti jetre, nekontrolisanog dijabetesa, hipotireoze, oralnog estrogena (deluje na jetru).', 'IGF-1 je <b>visok</b> u pubertetu, trudnoći i kod akromegalije.'],
      '<b>Akromegalija</b> (adenom koji luči GH): uvećanje šaka i stopala, grublje crte lica, razmak zuba, znojenje, apneja u snu, dijabetes, hipertenzija. Dijagnoza: visok IGF-1 za uzrast, potvrda <b>OGTT-om</b> – glukoza normalno suprimira GH ispod ~1 µg/L (osetljivije metode ~0,4); kod akromegalije GH se ne suprimira ili paradoksalno raste.',
      '<b>Manjak GH</b> kod odraslih: umor, više visceralne masti, manje mišića, osteopenija, nepovoljni lipidi. Potvrda <b>stimulacionim testom</b> (glukagon, makimorelin, insulinska hipoglikemija) – osim kada su ispali svi ostali hormoni i IGF-1 je nizak, tada je manjak GH skoro siguran.'],
      key: 'GH pulsira → meri IGF-1 (za uzrast). Višak potvrdi supresijom na OGTT, manjak stimulacijom.' },
    { k: 'q', q: 'Muškarac 52 godine, znojenje, glavobolje, prsten više ne može da skine, sve veći broj cipela. IGF-1 2,8 × gornje granice za uzrast. Šta potvrđuje dijagnozu?',
      o: ['GH tokom OGTT-a – izostanak supresije ispod praga', 'Jedno nasumično merenje GH', 'Ponoviti IGF-1 za 2 godine', 'Kortizol u ponoć'], e: 'Nasumičan GH može biti visok i kod zdravih (puls, stres, san). Izostanak supresije glukozom je potvrda; zatim MR hipofize. Posle lečenja se prate IGF-1 i GH.' },
    { k: 't', h: 'ADH i diabetes insipidus', b: [
      'ADH (vazopresin) iz zadnjeg režnja ugrađuje kanale za vodu (akvaporin-2) u sabirne kanaliće bubrega – urin postaje koncentrovan, voda se čuva. Luči se kada osmolalnost plazme poraste iznad ~285 mOsm/kg (i kod velikog pada volumena).',
      ['<b>Centralni diabetes insipidus</b> (sada: manjak arginin-vazopresina): nema ADH – operacija ili trauma hipofize, tumori (kraniofaringeom), infiltracije, autoimuno.', '<b>Nefrogeni</b> (rezistencija na AVP): bubreg ne odgovara – litijum, hiperkalcemija, hipokalemija, nasledni oblici.', '<b>Primarna (psihogena) polidipsija</b>: osoba pije previše, ADH je pravilno ugašen. Tada je natrijum nisko-normalan, a kod DI visoko-normalan ili visok.'],
      'Svi imaju veliku količinu razblaženog urina (> 3 L/dan, osmolalnost < 300 mOsm/kg). Razlikuju se testom:',
      ['<b>Test žeđanja</b>: bez tečnosti pod nadzorom; ako urin dostigne > 600–700 mOsm/kg – ADH radi (polidipsija). Ako ostaje razblažen, a natrijum raste → DI; zatim <b>dezmopresin</b>: porast osmolalnosti urina > 50 % = centralni, mali ili nikakav porast = nefrogeni.', '<b>Kopeptin</b> (deo istog prekursora kao ADH, stabilan, lako se meri): bazalni > 21 pmol/L = nefrogeni DI; posle stimulacije hipertoničnim rastvorom ili argininom nizak kopeptin = centralni DI. Danas sve više zamenjuje dugi test žeđanja.'] ],
      v: F_DI,
      key: 'Mnogo razblaženog urina: Na visok → DI (centralni ili nefrogeni), Na nizak-normalan → verovatnije polidipsija. Kopeptin razdvaja brzo.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod centralne adrenalne insuficijencije kalijum je tipično visok.', false, 'Aldosteron zavisi od renina i kalijuma, ne od ACTH – kalijum je normalan. Hiperkalemija je znak primarne (Adisonove) bolesti.'],
      ['Nizak IGF-1 kod pacijenta sa cirozom dokazuje manjak GH.', false, 'Jetra pravi IGF-1 – kod ciroze je nizak bez obzira na GH.'],
      ['Litijum može izazvati nefrogeni diabetes insipidus.', true, 'Litijum ulazi u ćelije sabirnih kanalića i smanjuje ugradnju akvaporina-2.'],
      ['Posle operacije hipofize poliurija može biti prolazna.', true, 'Moguć je trofazni odgovor: DI, zatim prolazni SIADH (curenje ADH iz oštećenih nervnih završetaka), pa trajni DI.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Osovine i pravilo smera su osnova; prolaktin, kortizol i štitasta su susedne lekcije. Natrijum i voda su detaljnije u elektrolitima.', to: ['l_osa', 'l_prl', 'l_adins', 'l_hipot'] },
    { k: 'sum', pts: ['Prednji režanj: TSH, ACTH, LH/FSH, GH, prolaktin; zadnji: ADH, oksitocin.', 'Nizak periferni hormon uz „normalan” tropni = hipofiza; prolaktin pri prekidu peteljke raste.', 'Redosled ispadanja: GH → LH/FSH → TSH → ACTH; nadoknada: prvo hidrokortizon, pa tiroksin.', 'Centralna adrenalna insuficijencija: Na može biti nizak, K normalan.', 'GH pulsira → IGF-1 za uzrast; akromegalija: izostanak supresije GH na OGTT.', 'DI: mnogo razblaženog urina; test žeđanja + dezmopresin ili kopeptin razdvajaju centralni, nefrogeni i polidipsiju.'] },
  ],
  test: [
    { q: 'Koji hormon prednjeg režnja raste kada se prekine peteljka hipofize?', o: ['Prolaktin', 'TSH', 'ACTH', 'GH'], e: 'Jedini je pod dopaminskom kočnicom.' },
    { q: 'Kod sumnje na akromegaliju prvo se meri:', o: ['IGF-1', 'Nasumični GH', 'Prolaktin', 'Kortizol'], e: 'IGF-1 odražava prosečno lučenje GH.' },
    { q: 'Pacijent sa hipopituitarizmom: koji lek se daje prvi?', o: ['Hidrokortizon', 'Levotiroksin', 'Testosteron', 'Hormon rasta'], e: 'Tiroksin bez kortizola može izazvati krizu.' },
    { q: 'Visok bazalni kopeptin kod pacijenta sa poliurijom upućuje na:', o: ['Nefrogeni DI', 'Centralni DI', 'Psihogenu polidipsiju', 'SIADH'], e: 'Telo luči mnogo ADH, ali bubreg ne odgovara.' },
    { q: 'Posle dezmopresina osmolalnost urina raste za 80 %:', o: ['Centralni DI', 'Nefrogeni DI', 'Normalan nalaz', 'Polidipsija'], e: 'Bubreg odgovara na spoljni ADH – nedostajao je sopstveni.' },
    { q: 'Žena posle menopauze sa tumorom hipofize ima FSH 4 IU/L. To je:', o: ['Neprimereno nisko – znak oštećenja hipofize', 'Normalno', 'Znak menopauze', 'Znak PCOS-a'], e: 'Posle menopauze FSH treba da bude visok.' },
    { q: 'Hiponatremija uz normalan kalijum, nizak kortizol i nizak ACTH:', o: ['Sekundarna adrenalna insuficijencija', 'Adisonova bolest', 'Primarni hiperaldosteronizam', 'Diabetes insipidus'], e: 'Aldosteron je očuvan.' },
  ],
});
(function () { const i = LES.findIndex((l) => l.id === 'l_hipof'), l = LES.splice(i, 1)[0]; LES.splice(LES.findIndex((x) => x.id === 'l_osa') + 1, 0, l); })();
