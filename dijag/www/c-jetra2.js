/* Nasledne metaboličke bolesti jetre: hemohromatoza, Vilsonova bolest, manjak alfa-1 antitripsina */
'use strict';

/* ================= HEMOHROMATOZA ================= */
const SVG_HFE = `<svg viewBox="0 0 330 236" role="img" aria-label="Hepcidin i feroportin">${MK('mhp')}
<text x="82" y="14" text-anchor="middle" class="sm b">ZDRAVO</text><text x="248" y="14" text-anchor="middle" class="sm b">HEMOHROMATOZA (HFE)</text>
${[[82, 'hepcidin ↑', 'feroportin zatvoren', 'apsorpcija ~1–2 mg/dan', 'bx', 'bx', '(signal: „gvožđa ima dosta”)'], [248, 'hepcidin ↓', 'feroportin otvoren', 'apsorpcija ~3–4 mg/dan', 'bxB', 'bxB', '(HFE signal ne stiže)']].map(([x, h, f, a, c1, c2, sg]) => `<rect x="${x - 76}" y="22" width="152" height="34" rx="8" class="${c1}"/><text x="${x}" y="36" text-anchor="middle" class="sm b">jetra: ${h}</text><text x="${x}" y="50" text-anchor="middle" class="sm">${sg}</text>
<path d="M${x} 56V74" class="ln" marker-end="url(#mhp)"/>
<rect x="${x - 76}" y="76" width="152" height="34" rx="8" class="${c2}"/><text x="${x}" y="90" text-anchor="middle" class="sm b">crevo: ${f}</text><text x="${x}" y="104" text-anchor="middle" class="sm">${a}</text>
<path d="M${x} 110V128" class="ln" marker-end="url(#mhp)"/>`).join('')}
<rect x="6" y="130" width="152" height="42" rx="8" class="bxW"/><text x="82" y="147" text-anchor="middle" class="sm">saturacija transferina</text><text x="82" y="163" text-anchor="middle" class="sm b">20–45 %</text>
<rect x="172" y="130" width="152" height="42" rx="8" class="bxW"/><text x="248" y="147" text-anchor="middle" class="sm">saturacija &gt; 45 % → NTBI</text><text x="248" y="163" text-anchor="middle" class="sm b">slobodno Fe u tkiva</text>
<text x="248" y="190" text-anchor="middle" class="sm">jetra • pankreas • srce</text><text x="248" y="206" text-anchor="middle" class="sm">hipofiza • zglobovi • koža</text>
<text x="82" y="190" text-anchor="middle" class="sm">telo nema put da izbaci</text><text x="82" y="206" text-anchor="middle" class="sm">gvožđe – kontrola je</text><text x="82" y="222" text-anchor="middle" class="sm">samo na ulazu</text></svg>`;
const F_VEN = LINE({ xmax: 52, ymax: 2200, ymin: 0, xt: [0, 13, 26, 39, 52], yt: [0, 500, 1000, 1500, 2000], xl: 'nedelje venesekcija (500 mL nedeljno)', yl: 'feritin µg/L', al: 'Pražnjenje zaliha gvožđa (cilj feritin 50–100)', band: [50, 100, ''],
  s: [{ p: [[0, 2000], [4, 1880], [8, 1720], [13, 1500], [18, 1260], [22, 1050], [26, 860], [30, 660], [34, 470], [38, 300], [42, 170], [46, 95], [50, 70], [52, 65]], c: 'a', dots: true, l: 'feritin', lx: 30, ly: 900, la: 'start' }] });
addLesson({
  id: 'l_hemoh', m: 'bio', ic: '🧲', min: 24,
  t: 'Hemohromatoza: kada crevo ne zna da stane',
  d: 'Hepcidin i feroportin, HFE genotipovi i penetrantnost, ne-HFE oblici, saturacija transferina pre feritina, zašto visok feritin najčešće nije hemohromatoza (metabolički višak gvožđa, upala, alkohol), MR i elastografija, sekundarno opterećenje (transfuzije, talasemija), posledice (ciroza, dijabetes, hipogonadizam), venesekcije i praćenje',
  uvod: 'Telo <b>nema način da aktivno izbaci gvožđe</b> – gubi samo ~1–2 mg dnevno kroz ljuštenje ćelija i krvarenje. Zato se celokupna kontrola vrši na ulazu, u crevu, preko hormona <b>hepcidina</b>. Kod hemohromatoze taj signal je preslab: crevo godinama upija malo više nego što treba, a višak se taloži u jetri, pankreasu, srcu i hipofizi. Bolest se može otkriti decenijama pre oštećenja – rutinskim nalazom saturacije transferina.',
  pre: ['l_fe', 'l_enz'],
  cilj: ['objasniš ulogu hepcidina i HFE', 'postaviš dijagnozu redosledom saturacija → feritin → genotip', 'razlikuješ hemohromatozu od drugih uzroka visokog feritina', 'prepoznaš posledice u drugim organima', 'pratiš lečenje venesekcijama'],
  rel: ['l_fe', 'l_enz', 'l_dm', 'l_hipog', 'l_vils', 'l_a1at', 'l_jgenvez'],
  steps: [
    { k: 't', h: 'Mehanizam: hepcidin i feroportin', b: [
      ['<b>Feroportin</b> je jedini „izlaz” gvožđa iz ćelija – iz enterocita u krv i iz makrofaga (koji recikliraju stare eritrocite) u krv.', '<b>Hepcidin</b> (iz jetre) vezuje feroportin i razgrađuje ga → gvožđe ostaje zarobljeno u crevu (i odlazi sa ljuštenjem) i u makrofagima. Jetra luči hepcidin kada su zalihe i saturacija visoke i kod upale (IL-6) – zato kod upale serumsko gvožđe pada.', 'Protein <b>HFE</b> (zajedno sa TfR2 i hemojuvelinom) je „senzor” koji javlja jetri da je transferin zasićen. Kod mutacije HFE jetra misli da gvožđa nema dovoljno → <b>hepcidin je neprimereno nizak</b> → feroportin stalno otvoren.', 'Kada je transferin prezasićen (> ~60–75 %), u plazmi se pojavljuje <b>gvožđe koje nije vezano za transferin (NTBI)</b> – njega lako preuzimaju jetra, srce, pankreas i endokrine ćelije; slobodno gvožđe katalizuje stvaranje slobodnih radikala (Fentonova reakcija) → fibroza i propadanje ćelija.'],
      'Obrnuto, kod anemije hronične bolesti hepcidin je visok (upala) – gvožđe je zarobljeno, saturacija niska, feritin visok. Kod neefikasne eritropoeze (talasemija) koštana srž luči <b>eritroferon</b> koji koči hepcidin → apsorpcija raste i bez transfuzija.'],
      v: SVG_HFE,
      key: 'Nizak hepcidin = otvoren feroportin = previše gvožđa iz creva. Nema izlaza – gomila se u organima.' },
    { k: 't', h: 'Genetika: ko je zaista bolestan', b: [
      '<table class="mini"><tr><th>Genotip / tip</th><th>Učestalost i ispoljavanje</th></tr><tr><td><b>HFE C282Y / C282Y</b> (tip 1)</td><td>~1 : 200–300 kod osoba severnoevropskog porekla (ređe na jugu Evrope); biohemijski znaci kod većine muškaraca, ali bolest organa kod ~25–30 % muškaraca i ~1–10 % žena (menstruacije i trudnoće „troše” gvožđe – žene obole 10–20 godina kasnije)</td></tr><tr><td>C282Y / H63D</td><td>obično blago opterećenje; bolest uglavnom uz alkohol, MASLD, HCV</td></tr><tr><td>H63D / H63D, heterozigoti</td><td>bez kliničkog opterećenja – tražiti drugi uzrok</td></tr><tr><td><b>Juvenilna</b> (tip 2: hemojuvelin, hepcidin)</td><td>retka, teška, pre 30. godine: srčana insuficijencija, hipogonadizam</td></tr><tr><td>TfR2 (tip 3)</td><td>retka, slična tipu 1</td></tr><tr><td><b>Feroportinska bolest</b> (tip 4, autozomno dominantna)</td><td>4A (gubitak funkcije): <b>feritin visok, saturacija normalna ili niska</b>, gvožđe u makrofagima, slabo podnosi venesekcije (anemija); 4B (feroportin otporan na hepcidin): kao tip 1</td></tr></table>',
      'Penetrantnost raste uz <b>alkohol</b> (pojačava apsorpciju, sam oštećuje jetru), <b>gojaznost i MASLD</b>, <b>HCV</b>; smanjuju je davanje krvi, menstruacije, vegetarijanska ishrana.'],
      key: 'Bolest = C282Y homozigot (+ alkohol/MASLD). H63D i heterozigoti sami ne objašnjavaju veliki višak gvožđa.' },
    { k: 't', h: 'Dijagnoza: redosled je važan', b: [
      ['<b>1. Saturacija transferina</b> = Fe / (transferin × 25,1) × 100 (ili Fe/TIBC). <b>Natašte, ujutru</b>; ako je > 45 % – ponoviti. Najraniji znak: raste godinama pre feritina. Zamke: gvožđe oralno ili i.v. (sačekati 24 h–nedeljama), hemoliza uzorka, akutno oštećenje jetre (oslobađanje gvožđa), neefikasna eritropoeza.', '<b>2. Feritin</b> – meri zalihe: > 300 µg/L (muškarci) / > 200 (žene) uz visoku saturaciju = opterećenje. <b>Feritin > 1000 µg/L</b> = visok rizik ciroze (~20–45 %) → procena fibroze.', '<b>3. HFE genotip</b> (C282Y, H63D) kada su oba povišena.', '<b>4. Procena tkiva</b>: C282Y homozigot sa feritinom < 1000 i normalnim ALT/AST – nije potrebna biopsija. Inače: <b>elastografija</b> (FibroScan), FIB-4, a <b>MR (T2*/R2)</b> meri koncentraciju gvožđa u jetri (normalno < ~36 µmol/g) i srcu bez biopsije. Biopsija – kada je dijagnoza nejasna.', 'Ne-HFE oblike potvrđuje genetski panel u specijalizovanom centru, posle MR dokaza opterećenja.'],
      'Saturacija transferina je u većini protokola <b>prvi test</b> – jeftin, i nalazi bolest pre oštećenja. Kod srodnika prvog reda bolesnika: saturacija, feritin i HFE (rizik brata/sestre da bude homozigot je 25 %).'],
      key: 'Saturacija > 45 % (natašte, ponovljeno) → feritin → HFE → feritin > 1000 ili enzimi ↑ → fibroza (elastografija, MR).' },
    { k: 't', h: 'Visok feritin ≠ hemohromatoza', b: [
      'Feritin je i <b>protein akutne faze</b> i ćelijski protein koji izlazi iz oštećenih ćelija. Kod ~90 % ljudi sa visokim feritinom <b>uzrok nije hemohromatoza</b>. Ključ je saturacija:',
      '<table class="mini"><tr><th>Stanje</th><th>Feritin</th><th>Saturacija</th><th>Tragovi</th></tr><tr><td><b>Metabolički višak gvožđa</b> (MASLD, metabolički sindrom)</td><td>↑ (300–1000)</td><td>normalna</td><td>gojaznost, trigliceridi, glukoza ↑; blago opterećenje na MR</td></tr><tr><td>Alkohol</td><td>↑</td><td>normalna ili ↑</td><td>GGT ↑, MCV ↑, AST &gt; ALT; pada za nedelje apstinencije</td></tr><tr><td>Upala, infekcija, malignitet</td><td>↑</td><td>↓</td><td>CRP ↑</td></tr><tr><td>Akutni hepatitis, nekroza</td><td>↑↑</td><td>↑</td><td>ALT u hiljadama</td></tr><tr><td>Hemofagocitna limfohistiocitoza, Stilova bolest</td><td>↑↑↑ (&gt; 10 000)</td><td></td><td>temperatura, citopenije, trigliceridi ↑, fibrinogen ↓</td></tr><tr><td>Bubrežna insuficijencija na dijalizi</td><td>↑</td><td>varira</td><td>i.v. gvožđe</td></tr><tr><td>Sindrom hiperferitinemije i katarakte</td><td>↑ (doživotno)</td><td>normalna</td><td>porodična katarakta, nema opterećenja</td></tr><tr><td><b>Hemohromatoza HFE</b></td><td>↑</td><td><b>↑ (&gt; 45 %)</b></td><td>C282Y homozigot</td></tr></table>'],
      key: 'Visok feritin + normalna saturacija → najčešće MASLD, alkohol, upala – ne venesekcije bez dokaza opterećenja.' },
    { k: 't', h: 'Posledice u organima i sekundarno opterećenje', b: [
      ['<b>Jetra</b>: blago ALT ↑ → fibroza → ciroza; <b>hepatocelularni karcinom</b> (rizik ostaje i posle lečenja ako je ciroza nastala → ultrazvuk ± AFP na 6 meseci).', '<b>Pankreas</b>: dijabetes („bronzani dijabetes”). Zamka: tokom venesekcija <b>HbA1c je lažno nizak</b> (mlađi eritrociti) – pratiti glukozu, fruktozamin ili CGM.', '<b>Hipofiza</b>: hipogonadotropni hipogonadizam – nizak testosteron uz <b>nizak LH</b>.', '<b>Srce</b>: kardiomiopatija, aritmije (MR T2* srca).', '<b>Zglobovi</b>: artropatija 2. i 3. metakarpofalangealnog zgloba, hondrokalcinoza – često ne prolazi lečenjem.', '<b>Koža</b>: bronzana boja (melanin + gvožđe). Infekcije bakterijama koje „vole” gvožđe (Vibrio vulnificus, Yersinia).', 'Povezana je i <b>porfirija kutanea tarda</b> (plikovi na koži izloženoj suncu) – kod nje proveriti HFE, HCV, alkohol.'],
      '<b>Sekundarno (stečeno) opterećenje</b>: svaka jedinica transfuzije unosi ~200–250 mg gvožđa → posle ~20 jedinica opterećenje (talasemija major, MDS, srpasta anemija, aplastična anemija). Talasemija intermedija i MDS sa prstenastim sideroblastima – opterećenje i bez transfuzija (eritroferon → nizak hepcidin). Lečenje: <b>kelatori</b> (deferoksamin, deferasiroks, deferipron) jer venesekcije nisu moguće kod anemije; prate se feritin, MR T2*, kreatinin i ALT (deferasiroks), neutrofili (deferipron – agranulocitoza).'],
      key: 'Jetra, pankreas (HbA1c lažno nizak pri venesekcijama!), hipofiza (LH ↓), srce, zglobovi. Transfuzije: ~200–250 mg Fe po jedinici → kelatori.' },
    { k: 't', h: 'Lečenje i praćenje venesekcijama', b: [
      ['<b>Venesekcija</b> 450–500 mL uklanja ~200–250 mg gvožđa. Faza pražnjenja: jednom nedeljno (ako se podnosi). Opterećenje od 5–20 g zahteva mesece do 2 godine (grafik).', 'Pre svake: <b>Hb</b> (ne niže od ~120 g/L, ili ne pad > 20 % od početnog). <b>Feritin</b> na 4–12 nedelja; kada se približi cilju – češće.', '<b>Cilj</b>: feritin <b>50–100 µg/L</b> (bez sideropenijske anemije). Saturacija ne mora da se normalizuje u fazi pražnjenja.', '<b>Održavanje</b>: 3–6 venesekcija godišnje (individualno), feritin 50–100; mnogi centri ih koriste i kao dobrovoljno davanje krvi.', 'Prestanak alkohola, izbegavanje suplemenata gvožđa i vitamina C, sirovih morskih plodova; čaj uz obrok smanjuje apsorpciju; nije potrebna stroga dijeta.', 'Ako se feritin naglo „ne spušta” – alkohol, MASLD, upala održavaju feritin; proveriti saturaciju i MCV (pad MCV znači da su zalihe iscrpljene).'] ],
      v: F_VEN,
      key: 'Venesekcija ≈ 200–250 mg Fe. Hb pre svake, feritin svakih 4–12 nedelja, cilj 50–100 µg/L.' },
    { k: 'case', h: 'Slučaj: umoran muškarac sa „masnom jetrom”', b: 'Muškarac 49 godina, umor, bol u zglobovima šaka, smanjen libido. Godinama ALT oko 70 – „masna jetra”. Ne pije alkohol, BMI 24.',
      lab: [['ALT', '78', 'U/L', '< 45', 'h'], ['Gvožđe', '38', 'µmol/L', '10–30', 'h'], ['Saturacija transferina (natašte, ponovljeno)', '86', '%', '20–45', 'h'], ['Feritin', '1680', 'µg/L', '30–400', 'h'], ['CRP', '2', 'mg/L', '< 5', ''], ['Glukoza natašte', '7,4', 'mmol/L', '', 'h'], ['Testosteron / LH', '6,8 / 1,2', 'nmol/L / IU/L', '', 'l'], ['HFE', 'C282Y / C282Y', '', '', 'h']],
      qs: [
        { q: 'Dijagnoza i sledeći korak?', o: ['HFE hemohromatoza sa feritinom > 1000 → procena fibroze (elastografija/biopsija), MR gvožđa, zatim venesekcije', 'MASLD – samo dijeta', 'Anemija hronične bolesti', 'Samo testosteron'], e: 'Saturacija 86 % + feritin 1680 + homozigot. Feritin > 1000 i ALT ↑ → isključiti cirozu (tada skrining HCC).' },
        { q: 'Zašto je i LH nizak?', o: ['Gvožđe u hipofizi – hipogonadotropni hipogonadizam', 'Primarno oštećenje testisa', 'Normalno za godine', 'Greška'], e: 'Kod primarnog oštećenja LH bi bio visok. Dijabetes – pankreas; zglobovi – artropatija.' },
        { q: 'Kako pratiti dijabetes tokom venesekcija?', o: ['Glukozom/fruktozaminom/CGM – HbA1c je lažno nizak zbog mlađih eritrocita', 'Samo HbA1c', 'Ne treba pratiti', 'C-peptidom'], e: 'Venesekcije podmlađuju populaciju eritrocita.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod hemohromatoze hepcidin je visok.', false, 'Neprimereno nizak.'],
      ['Saturacija transferina raste pre feritina.', true, 'Najraniji znak.'],
      ['Feritin 900 µg/L uz saturaciju 30 % kod gojaznog pacijenta najčešće je metabolički višak gvožđa.', true, 'Ne hemohromatoza.'],
      ['H63D homozigotnost sama objašnjava teško opterećenje gvožđem.', false, 'Tražiti drugi uzrok.'],
      ['Cilj venesekcija je feritin 50–100 µg/L.', true, 'Pa održavanje.'],
      ['Jedna jedinica transfuzije unosi oko 200–250 mg gvožđa.', true, 'Zato opterećenje posle ~20 jedinica.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Gvožđe i hepcidin; jetrini enzimi; dijabetes; hipogonadizam; Vilsonova bolest; alfa-1 antitripsin; vežbaonica.', to: ['l_fe', 'l_enz', 'l_dm', 'l_hipog', 'l_vils', 'l_a1at', 'l_jgenvez'] },
    { k: 'sum', pts: ['Hepcidin zatvara feroportin; HFE mutacija → nizak hepcidin → apsorpcija ↑; nema izlaza za gvožđe.', 'Bolest: C282Y homozigot (+ alkohol, MASLD); ne-HFE retko; feroportinska bolest: feritin ↑, saturacija normalna.', 'Saturacija > 45 % natašte → feritin → HFE; feritin > 1000 → fibroza (elastografija, MR).', 'Visok feritin sa normalnom saturacijom – MASLD, alkohol, upala.', 'Organi: jetra (HCC), pankreas, hipofiza (LH ↓), srce, zglobovi.', 'Venesekcije: Hb pre svake, cilj feritin 50–100; HbA1c lažno nizak.', 'Transfuzije: kelatori.'] },
  ],
  test: [
    { q: 'Prvi laboratorijski znak hemohromatoze:', o: ['Saturacija transferina > 45 %', 'Feritin > 1000', 'ALT ↑', 'Glukoza ↑'], e: 'Najranije.' },
    { q: 'Feritin 750, saturacija 28 %, BMI 33, trigliceridi 3,4:', o: ['Metabolički višak gvožđa (MASLD) – ne odmah venesekcije', 'HFE hemohromatoza', 'Talasemija', 'Sideropenija'], e: 'Saturacija normalna.' },
    { q: 'C282Y homozigot, feritin 420, ALT normalan:', o: ['Venesekcije bez biopsije', 'Obavezna biopsija', 'Ništa', 'Kelator'], e: 'Feritin < 1000, enzimi normalni.' },
    { q: 'Talasemija major, 60 transfuzija, feritin 3500:', o: ['Transfuziono opterećenje – kelatori, MR T2* srca i jetre', 'Venesekcije', 'HFE test pa ništa', 'Normalno'], e: 'Anemija ne dozvoljava venesekcije.' },
  ],
});

/* ================= VILSONOVA BOLEST ================= */
const SVG_CU = `<svg viewBox="0 0 330 258" role="img" aria-label="Put bakra kroz jetru">${MK('mcu')}
<rect x="6" y="6" width="96" height="34" rx="8" class="bx"/><text x="54" y="21" text-anchor="middle" class="sm b">hrana</text><text x="54" y="34" text-anchor="middle" class="sm">1–2 mg Cu/dan</text>
<path d="M102 23H124" class="ln" marker-end="url(#mcu)"/>
<rect x="126" y="6" width="198" height="114" rx="10" class="bxB"/><text x="225" y="22" text-anchor="middle" class="sm b">HEPATOCIT</text>
<text x="225" y="40" text-anchor="middle" class="sm"><tspan class="b">ATP7B</tspan> radi dve stvari:</text>
<text x="225" y="58" text-anchor="middle" class="sm">① ugrađuje Cu u ceruloplazmin</text>
<text x="225" y="74" text-anchor="middle" class="sm">② izbacuje višak Cu u žuč</text>
<text x="225" y="96" text-anchor="middle" class="sm b">Vilson: ATP7B ne radi →</text><text x="225" y="111" text-anchor="middle" class="sm b">Cu se gomila u jetri</text>
<path d="M170 120V146" class="ln" marker-end="url(#mcu)"/><path d="M280 120V146" class="lnA" marker-end="url(#mcu)"/>
<rect x="110" y="148" width="120" height="64" rx="8" class="bxW"/><text x="170" y="164" text-anchor="middle" class="sm">apo-ceruloplazmin</text><text x="170" y="178" text-anchor="middle" class="sm">brzo se razgrađuje</text><text x="170" y="192" text-anchor="middle" class="sm b">ceruloplazmin ↓</text>
<rect x="236" y="148" width="90" height="64" rx="8" class="bxA"/><text x="281" y="164" text-anchor="middle" class="sm">propadanje</text><text x="281" y="178" text-anchor="middle" class="sm">hepatocita →</text><text x="281" y="192" text-anchor="middle" class="sm b">slobodan Cu ↑</text><text x="281" y="206" text-anchor="middle" class="sm b">urin: Cu ↑</text>
<rect x="6" y="148" width="98" height="64" rx="8" class="bx"/><text x="55" y="164" text-anchor="middle" class="sm">žuč: Cu</text><text x="55" y="178" text-anchor="middle" class="sm">ne izlazi</text><text x="55" y="192" text-anchor="middle" class="sm b">(jedini put</text><text x="55" y="206" text-anchor="middle" class="sm b">izlaska!)</text>
<text x="165" y="232" text-anchor="middle" class="sm">slobodan Cu → mozak, rožnjača (Kajzer-Flajšer),</text><text x="165" y="248" text-anchor="middle" class="sm">eritrociti (hemoliza), tubuli bubrega (Fankoni)</text></svg>`;
addLesson({
  id: 'l_vils', m: 'bio', ic: '🟤', min: 24,
  t: 'Vilsonova bolest: bakar koji ne izlazi iz jetre',
  d: 'ATP7B i put bakra, ceruloplazmin (i kada je lažno normalan ili lažno nizak), ukupni i slobodni bakar, bakar u 24-h urinu, Kajzer-Flajšerov prsten, bakar u jetri, genetika i Lajpciški skor, akutna Vilsonova insuficijencija jetre (ALP/bilirubin, AST/ALT, hemoliza), praćenje kelatora i cinka, manjak bakra',
  uvod: 'Vilsonova bolest je retka (~1 : 30 000), ali je <b>izlečiva ako se otkrije</b> – a bez lečenja je smrtonosna. Javlja se kod mladih (najčešće 5–35 godina) kao nejasna bolest jetre, drhtanje, promena ponašanja ili hemolitička anemija. Ključni testovi su jednostavni, ali svaki ima zamke – zato se dijagnoza postavlja <b>kombinacijom</b> nalaza.',
  pre: ['l_enz', 'l_bili', 'l_hemol'],
  cilj: ['objasniš put bakra i zašto je ceruloplazmin nizak', 'tumačiš ukupni i slobodni bakar u serumu i bakar u urinu', 'znaš zamke ceruloplazmina', 'prepoznaš akutnu Vilsonovu insuficijenciju jetre', 'pratiš lečenje'],
  rel: ['l_enz', 'l_bili', 'l_hemol', 'l_elfo', 'l_hemoh', 'l_a1at', 'l_jgenvez'],
  steps: [
    { k: 't', h: 'Mehanizam: dve uloge ATP7B', b: [
      ['Bakar iz hrane (1–2 mg/dan; puno u iznutricama, školjkama, orašastim plodovima, čokoladi) stiže u jetru. Protein <b>ATP7B</b> u hepatocitu (1) ugrađuje bakar u <b>ceruloplazmin</b>, koji ga nosi u krvi (~90 % serumskog bakra), i (2) <b>izbacuje višak bakra u žuč</b> – jedini put eliminacije.', 'Mutacije ATP7B (autozomno recesivno; nosilac je ~1 od 90 ljudi; poznato > 700 mutacija; u Evropi najčešća H1069Q) → bakar ostaje u jetri → oksidativno oštećenje, steatoza, hepatitis, ciroza.', 'Ceruloplazmin bez bakra (apo-ceruloplazmin) je nestabilan i brzo se razgrađuje → <b>ceruloplazmin u serumu je nizak</b>.', 'Kada se jetra „prepuni” ili hepatociti propadaju, bakar izlazi u krv kao <b>slobodan (ne-ceruloplazminski) bakar</b> → taloži se u mozgu (bazalne ganglije – tremor, distonija, dizartrija, psihijatrijski simptomi), rožnjači (Kajzer-Flajšerov prsten), oštećuje eritrocite (Kumbs-negativna hemoliza) i tubule (Fankonijev sindrom, kamenci) → i izlazi urinom.'] ],
      v: SVG_CU,
      key: 'ATP7B ne radi → Cu ne ide u žuč ni u ceruloplazmin → ceruloplazmin ↓, Cu u jetri ↑, slobodan Cu ↑, Cu u urinu ↑.' },
    { k: 't', h: 'Ceruloplazmin: koristan, ali sa zamkama', b: [
      ['Normalno ~0,2–0,5 g/L. <b>< 0,1 g/L</b> – snažno govori za Vilsona; 0,1–0,2 – sugestivno, traži dodatne testove.', '<b>Lažno normalan kod Vilsona</b> (do ~1/3 sa jetrenom formom!): ceruloplazmin je <b>protein akutne faze</b> – raste kod upale, aktivnog hepatitisa, trudnoće, estrogena i kontraceptiva. Imunohemijske metode (nefelometrija) mere i apo-ceruloplazmin pa precenjuju vrednost; enzimska (oksidazna) aktivnost je tačnija.', '<b>Nizak bez Vilsona</b>: heterozigoti (~20 % nosilaca, blago snižen), gubitak proteina (nefrotski sindrom, enteropatija sa gubitkom proteina), pothranjenost, teška insuficijencija jetre bilo kog uzroka, <b>manjak bakra</b> (barijatrijska operacija, prekomeran unos <b>cinka</b> – suplementi, lepak za proteze), Menkesova bolest, aceruloplazminemija (anemija, dijabetes, gvožđe u mozgu – neurološki).'] ],
      key: 'Ceruloplazmin < 0,1 g/L snažno sugeriše; normalan ne isključuje (akutna faza, estrogen); nizak i kod nefrotskog sindroma, manjka bakra, teške bolesti jetre.' },
    { k: 't', h: 'Bakar u serumu i urinu', b: [
      ['<b>Ukupni bakar u serumu</b> je kod Vilsona obično <b>nizak</b> (jer je nizak ceruloplazmin, koji nosi većinu bakra) – paradoks koji zbunjuje. Kod akutne insuficijencije jetre može biti visok.', '<b>Slobodni (ne-ceruloplazminski) bakar</b> = ukupni Cu − bakar vezan za ceruloplazmin. Procena: vezani Cu (µmol/L) ≈ ceruloplazmin (g/L) × ~47. Normalno < ~1,6 µmol/L (< 10–15 µg/dL); kod Vilsona često > 4 µmol/L (> 25 µg/dL). Računica je nepouzdana kada je ceruloplazmin meren imunohemijski (može izaći negativna!); novije metode direktno mere „izmenljivi bakar” (REC – relativni izmenljivi bakar > ~15–18 % sugeriše Vilsona).', '<b>Bakar u 24-h urinu</b>: > 1,6 µmol/24 h (> 100 µg) – tipično za simptomatsku bolest; > 0,64 µmol/24 h (> 40 µg) – sugestivno, posebno kod dece i braće/sestara bez simptoma. Zamke: kontaminacija (posuda mora biti bez metala, oprana kiselinom), nepotpuno sakupljanje (proveri kreatinin u urinu), povišen i kod holestaze, autoimunog hepatitisa i akutne insuficijencije jetre drugog uzroka, nefrotskog sindroma.', '<b>Bakar u jetri</b> (biopsija, suva težina): > 4 µmol/g (> 250 µg/g) – potvrda; < 0,8 µmol/g praktično isključuje. Raspodela je neravnomerna (u cirozi – lažno niže).'],
      '<b>Kajzer-Flajšerov prsten</b> (prorezna lampa): ~95 % sa neurološkom formom, ~40–50 % sa jetrenom, retko kod dece. Nalazi se i kod duge holestaze (PBC).<br><b>Genetika</b>: dve patogene varijante ATP7B potvrđuju dijagnozu; obavezno za braću i sestre (rizik 25 %). Lajpciški skor kombinuje KF prsten, neurologiju, hemolizu, ceruloplazmin, bakar u jetri i urinu i genetiku (≥ 4 = dijagnoza).'],
      key: 'Ukupni Cu nizak, slobodni Cu ↑, urin Cu > 1,6 µmol/24 h (> 0,64 sugestivno), jetra Cu > 4 µmol/g, KF prsten, ATP7B.' },
    { k: 't', h: 'Akutna Vilsonova insuficijencija jetre', b: [
      ['Najčešće mlade žene, ponekad prva manifestacija bolesti. Masivno propadanje hepatocita oslobađa bakar → <b>Kumbs-negativna hemolitička anemija</b> + insuficijencija jetre (INR ↑, encefalopatija).', 'Tipičan potpis (pamti se jer ga drugi uzroci akutne insuficijencije nemaju):', '<b>ALP vrlo nizak</b> (često < 40 U/L) – bakar ili cink koči enzim; odnos <b>ALP (U/L) / ukupni bilirubin (mg/dL) < 4</b>; u SI jedinicama ALP / bilirubin (µmol/L) < ~0,23.', '<b>AST / ALT > 2,2</b> (oštećenje mitohondrija), a transaminaze su <b>umerene</b> (obično < 2000) – nesrazmerno blage za težinu bolesti.', '<b>Bilirubin vrlo visok</b> (hemoliza + jetra), dominantno nekonjugovani u početku.', '<b>Mokraćna kiselina i fosfat niski</b> (Fankonijev sindrom tubula), ponekad akutno oštećenje bubrega.', 'Kombinacija niskog ALP/bilirubin odnosa i AST/ALT > 2,2 ima visoku tačnost za Vilsona među uzrocima akutne insuficijencije.'],
      'Lečenje: hitna transplantacija jetre (Novi Kingsov Vilsonov indeks: bilirubin, INR, AST, leukociti, albumin); plazmafereza/albuminska dijaliza kao most.'],
      key: 'Akutni Vilson: Kumbs-negativna hemoliza, ALP vrlo nizak (ALP/bilirubin < 4 u mg/dL), AST/ALT > 2,2, transaminaze umerene, mokraćna kiselina ↓.' },
    { k: 't', h: 'Lečenje i laboratorijsko praćenje', b: [
      '<table class="mini"><tr><th>Lek</th><th>Mehanizam</th><th>Praćenje</th></tr><tr><td><b>Penicilamin, trientin</b> (kelatori)</td><td>vezuju bakar i izbacuju ga urinom</td><td>Cu u 24-h urinu: na početku vrlo visok (&gt; 16 µmol/dan), u održavanju ~3–8 µmol/dan; slobodni Cu normalizuje se; penicilamin: KKS i urin (proteinurija, leukopenija, trombocitopenija, nefrotski sindrom, lupus-sličan sindrom)</td></tr><tr><td><b>Cink</b></td><td>indukuje metalotionein u crevu – bakar se zarobi i izgubi ljuštenjem ćelija</td><td>Cu u 24-h urinu <b>&lt; 1,6 µmol/dan</b> (manje bakra ulazi); cink u urinu potvrđuje uzimanje; amilaza/lipaza blago ↑</td></tr></table>',
      ['<b>Prekomerno lečenje → manjak bakra</b>: anemija, <b>neutropenija</b>, mijelopatija (liči na manjak B12!), vrlo nizak ceruloplazmin, Cu u urinu (na cinku) < 0,5 µmol/dan → smanjiti dozu.', 'Neurološki simptomi se mogu prolazno pogoršati na početku kelacije.', '<b>Nepridržavanje</b> terapije je glavni uzrok pogoršanja: porast slobodnog bakra i bakra u urinu (na cinku), porast ALT.', 'Lečenje je doživotno; trudnoća – nastaviti (smanjene doze kelatora).', 'Jetreni enzimi, INR, albumin, KKS, urin – na 3–6 meseci, zatim godišnje.'] ],
      key: 'Kelatori: urin Cu visok (to je cilj). Cink: urin Cu < 1,6. Previše lečenja: neutropenija, anemija, mijelopatija.' },
    { k: 'case', h: 'Slučaj: devojka sa drhtanjem', b: 'Devojka 17 godina, pola godine slabiji uspeh u školi, razdražljivost, drhtanje ruku pri pisanju. Na sistematskom pregledu ALT povišen, „verovatno virus”.',
      lab: [['ALT / AST', '118 / 96', 'U/L', '< 35', 'h'], ['ALP', '62', 'U/L', '35–105', ''], ['Trombociti', '118', '×10⁹/L', '150–450', 'l'], ['Ceruloplazmin', '0,07', 'g/L', '0,2–0,5', 'l'], ['Bakar u serumu', '6,8', 'µmol/L', '11–24', 'l'], ['Bakar u 24-h urinu', '3,4', 'µmol/24 h', '< 0,6', 'h'], ['Hepatitisi, autoimuna antitela', 'negativni', '', '', ''], ['Prorezna lampa', 'Kajzer-Flajšerov prsten', '', '', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Vilsonova bolest sa jetrenom i neuropsihijatrijskom formom', 'Virusni hepatitis', 'Autoimuni hepatitis', 'Manjak bakra'], e: 'Nizak ceruloplazmin, visok Cu u urinu, KF prsten, neurologija; nizak ukupni Cu je očekivan. Trombocitopenija – portna hipertenzija (verovatna ciroza).' },
        { q: 'Šta još uraditi?', o: ['Genetika ATP7B, procena fibroze, testirati braću i sestre; započeti kelator ili cink', 'Ništa – sačekati', 'Samo dijeta bez bakra', 'Venesekcije'], e: 'Braća i sestre imaju 25 % rizik.' },
        { q: 'Zašto je ukupni bakar u serumu nizak ako se bakar gomila u telu?', o: ['Većinu serumskog bakra nosi ceruloplazmin, koji je nizak; slobodni bakar je povišen', 'Bakar se ne gomila', 'Greška metode', 'Zbog drhtanja'], e: 'Slobodni Cu ≈ 6,8 − 0,07 × 47 ≈ 3,5 µmol/L (povišen).' },
      ] },
    { k: 'case', h: 'Slučaj: hemoliza i žutica', b: 'Žena 22 godine, nagla žutica, umor, tamna mokraća. Hb pada iz dana u dan.',
      lab: [['Hb', '78', 'g/L', '120–160', 'l'], ['Retikulociti', '7,2', '%', '', 'h'], ['Direktni Kumbsov test', 'negativan', '', '', ''], ['Bilirubin ukupni', '420', 'µmol/L', '< 21', 'h'], ['ALP', '22', 'U/L', '35–105', 'l'], ['AST / ALT', '220 / 70', 'U/L', '', 'h'], ['INR', '2,6', '', '', 'h'], ['Mokraćna kiselina', '95', 'µmol/L', '150–350', 'l']],
      qs: [
        { q: 'Najverovatnije?', o: ['Akutna Vilsonova insuficijencija jetre – hitan transplantacioni centar', 'Autoimuna hemolitička anemija', 'Akutni hepatitis A', 'Žilber'], e: 'ALP/bilirubin = 22/420 ≈ 0,05 (< 0,23), AST/ALT ≈ 3,1, Kumbs negativna hemoliza, niska mokraćna kiselina (Fankoni).' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Normalan ceruloplazmin isključuje Vilsonovu bolest.', false, 'Akutna faza, estrogen – do 1/3 jetrene forme.'],
      ['Ukupni bakar u serumu je kod Vilsonove bolesti obično nizak.', true, 'Nizak ceruloplazmin.'],
      ['Kod akutne Vilsonove insuficijencije ALP je obično vrlo visok.', false, 'Vrlo nizak.'],
      ['Na terapiji cinkom bakar u 24-h urinu treba da bude nizak.', true, 'Manje bakra ulazi.'],
      ['Prekomeran unos cinka može izazvati manjak bakra i neutropeniju.', true, 'I nizak ceruloplazmin.'],
      ['Braću i sestre bolesnika treba testirati.', true, 'Rizik 25 %.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Jetrini enzimi; bilirubin; hemoliza; elektroforeza; hemohromatoza; alfa-1 antitripsin; vežbaonica.', to: ['l_enz', 'l_bili', 'l_hemol', 'l_hemoh', 'l_a1at', 'l_jgenvez'] },
    { k: 'sum', pts: ['ATP7B: Cu u ceruloplazmin i u žuč; mutacija → Cu u jetri, mozgu, rožnjači, eritrocitima, bubregu.', 'Ceruloplazmin < 0,1 g/L snažno sugeriše; lažno normalan (akutna faza, estrogen), lažno nizak (nefrotski, manjak Cu, cink).', 'Ukupni Cu nizak, slobodni ↑; urin Cu > 1,6 µmol/24 h; jetra > 4 µmol/g; KF prsten; ATP7B.', 'Akutni Vilson: Kumbs-negativna hemoliza, ALP/bilirubin < 4 (mg/dL), AST/ALT > 2,2, mokraćna kiselina ↓.', 'Kelatori: urin Cu visok; cink: < 1,6; prekomerno – neutropenija, anemija, mijelopatija.'] },
  ],
  test: [
    { q: 'Najčešći dijagnostički trojac za Vilsona:', o: ['Nizak ceruloplazmin, visok Cu u 24-h urinu, KF prsten', 'Visok ceruloplazmin, nizak Cu u urinu', 'Visoka saturacija transferina', 'Prazna α1 frakcija'], e: 'Uz genetiku ATP7B.' },
    { q: 'Ceruloplazmin 0,14 g/L kod žene sa nefrotskim sindromom, urin Cu normalan, bez KF prstena:', o: ['Verovatno gubitak proteina – nije Vilson', 'Vilson sigurno', 'Menkes', 'Hemohromatoza'], e: 'Ceruloplazmin se gubi urinom.' },
    { q: 'Pacijent na cinku, Cu u urinu 4,5 µmol/24 h, ALT raste:', o: ['Verovatno ne uzima lek redovno', 'Prekomerno lečenje', 'Normalno', 'Manjak bakra'], e: 'Na cinku urin Cu treba da bude nizak.' },
    { q: 'Penicilamin, Cu u urinu 0,3 µmol/dan, neutrofili 0,9, ceruloplazmin nemerljiv:', o: ['Prekomerno lečenje – manjak bakra', 'Dobra kontrola', 'Relaps', 'Nepridržavanje'], e: 'Smanjiti dozu.' },
  ],
});

/* ================= ALFA-1 ANTITRIPSIN ================= */
const SVG_A1AT = `<svg viewBox="0 0 330 222" role="img" aria-label="Dva mehanizma oštećenja kod manjka alfa-1 antitripsina">${MK('ma1')}
<rect x="70" y="4" width="190" height="40" rx="8" class="bxB"/><text x="165" y="20" text-anchor="middle" class="sm b">hepatocit stvara A1AT</text><text x="165" y="36" text-anchor="middle" class="sm">Z mutacija → pogrešno savijen</text>
<path d="M130 44L80 70" class="ln" marker-end="url(#ma1)"/><path d="M200 44L250 70" class="ln" marker-end="url(#ma1)"/>
<rect x="6" y="72" width="150" height="70" rx="8" class="bxA"/><text x="81" y="90" text-anchor="middle" class="sm b">JETRA: ostaje u ćeliji</text><text x="81" y="106" text-anchor="middle" class="sm">polimeri u ER-u</text><text x="81" y="121" text-anchor="middle" class="sm">(PAS+ globule) →</text><text x="81" y="136" text-anchor="middle" class="sm b">hepatitis, ciroza, HCC</text>
<rect x="174" y="72" width="150" height="70" rx="8" class="bxA"/><text x="249" y="90" text-anchor="middle" class="sm b">PLUĆA: ne stiže</text><text x="249" y="106" text-anchor="middle" class="sm">u krvi ~10–15 % normale</text><text x="249" y="121" text-anchor="middle" class="sm">elastaza neutrofila →</text><text x="249" y="136" text-anchor="middle" class="sm b">emfizem (pušenje!)</text>
<text x="81" y="164" text-anchor="middle" class="sm">„višak toksičnog proteina”</text><text x="249" y="164" text-anchor="middle" class="sm">„manjak zaštite”</text>
<text x="165" y="190" text-anchor="middle" class="sm">Null alel (nema proteina): samo pluća, jetra zdrava.</text><text x="165" y="208" text-anchor="middle" class="sm">Nova jetra (transplantacija) ispravlja oba.</text></svg>`;
addLesson({
  id: 'l_a1at', m: 'bio', ic: '🫁', min: 20,
  t: 'Manjak alfa-1 antitripsina: jetra i pluća',
  d: 'Šta A1AT radi, alel Z i S, dva mehanizma (zarobljen protein u jetri, manjak zaštite u plućima), genotipovi i koncentracije, elektroforeza (prazna α1), akutna faza koja maskira manjak, fenotipizacija i genotipizacija, novorođenačka holestaza, ko treba da se testira, lečenje',
  uvod: 'Alfa-1 antitripsin (A1AT) je glavni protein α1 frakcije u elektroforezi – inhibitor proteaza koji štiti pluća od elastaze iz neutrofila. Manjak je jedna od <b>najčešćih nasleđenih bolesti</b> (ZZ ~1 : 2000–5000 u Evropi), a <b>većina obolelih nikada nije dijagnostikovana</b> – „astma” ili „HOBP” kod mladih, ili nejasna ciroza. Jedan jeftin test (koncentracija A1AT) može ih otkriti.',
  pre: ['l_elfo', 'l_enz'],
  cilj: ['objasniš dva mehanizma oštećenja', 'povežeš genotip sa koncentracijom', 'pravilno tumačiš A1AT uz CRP', 'znaš koga testirati', 'prepoznaš A1AT na elektroforezi'],
  rel: ['l_elfo', 'l_elfovez', 'l_enz', 'l_bili', 'l_anca', 'l_hemoh', 'l_vils', 'l_jgenvez'],
  steps: [
    { k: 't', h: 'Funkcija i dva mehanizma bolesti', b: [
      ['A1AT (gen <b>SERPINA1</b>, „Pi” – protease inhibitor) stvara jetra; difunduje u pluća, gde neutrališe <b>neutrofilnu elastazu</b>. Bez njega elastaza razgrađuje elastin alveola → <b>panlobularni emfizem</b>, najizraženiji u donjim režnjevima, kod pušača već u 30–40-im godinama. Dim cigarete oksiduje A1AT i privlači neutrofile – pušač sa ZZ gubi ~10–20 godina života.', 'Alel <b>Z</b> (Glu342Lys) daje protein koji se pogrešno savija i lepi u lance (<b>polimere</b>) u endoplazmatskom retikulumu hepatocita – ~85 % ostaje zarobljeno. Posledica je dvostruka: <b>jetra</b> se oštećuje nagomilanim proteinom (PAS-pozitivne, dijastaza-otporne globule u biopsiji), a <b>pluća</b> ostaju bez zaštite.', 'Alel <b>S</b>: blago smanjen nivo, malo polimera – sam (SS, MS) bez značaja; SZ – umeren rizik za pluća kod pušača.', '<b>Null</b> aleli (nema proteina): najteži plućni oblik, jetra pošteđena (nema šta da se nagomila).'] ],
      v: SVG_A1AT,
      key: 'Z: protein zarobljen u jetri (ciroza) + manjak u krvi (emfizem). Pušenje drastično ubrzava plućnu bolest.' },
    { k: 't', h: 'Genotip i koncentracija', b: [
      '<table class="mini"><tr><th>Genotip</th><th>A1AT u serumu (orijentaciono, nefelometrija)</th><th>Rizik</th></tr><tr><td>MM (normalno)</td><td>1,0–2,0 g/L (100 %)</td><td>—</td></tr><tr><td>MS</td><td>~80 %</td><td>bez</td></tr><tr><td>SS</td><td>~60 %</td><td>bez ili minimalan</td></tr><tr><td><b>MZ</b> (~2–4 % Evropljana)</td><td>~60 % (0,6–1,0 g/L)</td><td>pluća – pušači blago; jetra – <b>modifikator</b> (uz alkohol, MASLD brže ka cirozi)</td></tr><tr><td>SZ</td><td>~40 % (0,5–0,9)</td><td>emfizem kod pušača</td></tr><tr><td><b>ZZ</b></td><td><b>10–15 %</b> (0,2–0,45)</td><td>emfizem; bolest jetre (fibroza kod ~20–35 % odraslih)</td></tr><tr><td>Null/Null</td><td>nemerljiv</td><td>teški emfizem</td></tr></table>',
      'Zaštitni prag za pluća: ~<b>11 µmol/L</b> (~0,5–0,57 g/L, zavisno od metode). Ispod njega – „teški manjak”.'],
      key: 'ZZ ~10–15 % normale; MZ ~60 %; zaštitni prag ~11 µmol/L (~0,5 g/L).' },
    { k: 't', h: 'Laboratorijska dijagnoza i zamke', b: [
      ['<b>Elektroforeza proteina</b>: α1 frakcija je skoro prazna (A1AT čini ~90 % α1). Svaka niska α1 traka (posebno uz normalan albumin) treba da pokrene merenje A1AT. Kod MZ promena je suptilna – elektroforeza nije dovoljna kao skrining.', '<b>Koncentracija A1AT</b> (nefelometrija/turbidimetrija) – prvi test. A1AT je <b>protein akutne faze</b> – kod upale, infekcije, trudnoće, estrogena raste 2–4 puta → MZ i SZ (pa i ZZ blago) mogu izgledati normalno. <b>Uvek uz CRP</b>; ako je CRP visok – ponoviti posle oporavka ili odmah uraditi genotip.', '<b>Fenotipizacija</b> (izoelektrično fokusiranje – razdvaja varijante M, S, Z i retke) ili <b>genotipizacija</b> (ciljano S i Z; uzorak krvi ili suva kap krvi/bris obraza). Ako je koncentracija niska, a S i Z nisu nađeni – sekvenciranje SERPINA1 (retke varijante: Mmalton, null).', 'Snižen A1AT bez manjka: nefrotski sindrom, enteropatija sa gubitkom proteina, teška insuficijencija jetre, novorođenče (fiziološki niže).', '<b>Biopsija jetre</b>: PAS-pozitivne globule otporne na dijastazu – dokaz Z proteina u jetri (i kod MZ).'] ],
      key: 'Prazna α1 → A1AT; A1AT uvek uz CRP (akutna faza maskira); potvrda fenotipom/genotipom.' },
    { k: 't', h: 'Jetra: od novorođenčeta do odraslih', b: [
      ['<b>Novorođenčad ZZ</b>: ~10 % ima <b>produženu holestatsku (konjugovanu) žuticu</b> – neonatalni hepatitis; mora se razlikovati od <b>bilijarne atrezije</b> (hitna operacija!). Kod svake konjugovane žutice novorođenčeta: A1AT i fenotip. Većina se oporavi, ali deo razvije cirozu u detinjstvu; manjak A1AT je česta genetska indikacija za transplantaciju jetre kod dece.', '<b>Odrasli</b>: blago povišene transaminaze i GGT, fibroza i ciroza (često bez simptoma do kasno), <b>hepatocelularni karcinom</b> (i bez ciroze – češće kod muškaraca). Elastografija, FIB-4, ultrazvuk.', 'Kod nejasne ciroze, „kriptogene” ciroze i kod MASLD/alkoholne bolesti koja napreduje brže od očekivanog – izmeriti A1AT.', 'Ostale manifestacije: <b>panikulitis</b> (bolni čvorovi potkožnog masnog tkiva), povezanost sa <b>PR3-ANCA vaskulitisom</b> (granulomatoza sa poliangiitisom) – kod oba izmeriti A1AT.'] ],
      key: 'Novorođenče sa konjugovanom žuticom → A1AT (i isključiti bilijarnu atreziju). Kriptogena ciroza, panikulitis, PR3-ANCA → A1AT.' },
    { k: 't', h: 'Koga testirati i lečenje', b: [
      ['Preporuka SZO i plućnih društava: <b>jednom svakoga sa HOBP</b> (bez obzira na godine i pušenje), emfizem pre 45 godina ili bez pušenja ili bazalno, astma sa fiksnom opstrukcijom, bronhiektazije bez uzroka, nejasna bolest jetre, novorođenačka holestaza, panikulitis, PR3-ANCA vaskulitis, i <b>srodnike</b> obolelih.', '<b>Lečenje</b>: prestanak pušenja (najvažnije!), vakcine, izbegavanje profesionalne prašine; <b>augmentaciona terapija</b> (i.v. pročišćeni A1AT nedeljno) kod teškog manjka sa emfizemom – usporava gubitak plućnog tkiva (ne pomaže jetri – problem je zarobljen protein, ne manjak); praćenje A1AT „najniže” vrednosti pre doze. Jetra: alkohol i gojaznost izbegavati; transplantacija ispravlja i nivo u krvi. U ispitivanjima su lekovi koji utišavaju stvaranje Z proteina u jetri (RNK interferencija).'] ],
      key: 'Svaka HOBP – jednom A1AT. Augmentacija pomaže plućima, ne jetri. Pušenje – prestati.' },
    { k: 'case', h: 'Slučaj: „astma” sa 38 godina', b: 'Muškarac 38 godina, pušač 20 godina, otežano disanje 3 godine, leči se kao astma bez efekta. CT: emfizem donjih režnjeva. Blago povišen ALT.',
      lab: [['Elektroforeza: α1 frakcija', '1,1', '%', '2–5', 'l'], ['A1AT', '0,28', 'g/L', '1,0–2,0', 'l'], ['CRP', '3', 'mg/L', '< 5', ''], ['ALT / GGT', '58 / 74', 'U/L', '', 'h'], ['Fenotip', 'PiZZ', '', '', 'h']],
      qs: [
        { q: 'Tumačenje?', o: ['Teški manjak alfa-1 antitripsina (ZZ) – emfizem i zahvaćenost jetre', 'Astma', 'Obična HOBP pušača', 'Laboratorijska greška'], e: 'A1AT ~15 % normale uz normalan CRP; emfizem bazalno u mladosti.' },
        { q: 'Šta dalje?', o: ['Prestanak pušenja, procena jetre (elastografija), razmotriti augmentaciju, testirati srodnike', 'Samo inhalatori', 'Venesekcije', 'Penicilamin'], e: 'Deca i braća/sestre – fenotip/genotip.' },
      ] },
    { k: 'case', h: 'Slučaj: novorođenče sa žuticom', b: 'Dečak 4 nedelje, žutica od 2. nedelje, svetla stolica, taman urin, dobro napreduje.',
      lab: [['Bilirubin ukupni / konjugovani', '168 / 112', 'µmol/L', '', 'h'], ['GGT', '410', 'U/L', '', 'h'], ['ALT', '96', 'U/L', '', 'h'], ['A1AT', '0,32', 'g/L', '', 'l'], ['Fenotip', 'PiZZ', '', '', 'h']],
      qs: [
        { q: 'Tumačenje?', o: ['Neonatalna holestaza zbog manjka A1AT – i dalje isključiti bilijarnu atreziju (ultrazvuk, scintigrafija, hepatolog)', 'Fiziološka žutica', 'Žutica od majčinog mleka', 'Žilber'], e: 'Konjugovana žutica posle 2 nedelje uvek zahteva hitnu obradu; A1AT je čest uzrok, ali atrezija se mora isključiti jer je hitna.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod ZZ genotipa oštećenje jetre nastaje zbog nagomilanog proteina u hepatocitima.', true, 'Polimeri u ER.'],
      ['Augmentaciona terapija leči bolest jetre.', false, 'Samo pluća.'],
      ['Kod akutne infekcije MZ osoba može imati normalan A1AT.', true, 'Akutna faza.'],
      ['Null alel izaziva cirozu.', false, 'Nema proteina koji bi se nagomilao.'],
      ['Svaki pacijent sa HOBP treba jednom da izmeri A1AT.', true, 'SZO preporuka.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Elektroforeza; jetrini enzimi; bilirubin; ANCA; hemohromatoza; Vilsonova bolest; vežbaonica.', to: ['l_elfo', 'l_elfovez', 'l_enz', 'l_bili', 'l_anca', 'l_hemoh', 'l_vils', 'l_jgenvez'] },
    { k: 'sum', pts: ['A1AT štiti pluća od elastaze; stvara ga jetra.', 'Z: protein zarobljen u jetri (ciroza, HCC) + manjak u krvi (emfizem); null: samo pluća.', 'ZZ ~10–15 %, SZ ~40 %, MZ ~60 % normale; prag ~11 µmol/L.', 'Prazna α1 traka → A1AT uz CRP → fenotip/genotip.', 'Testirati: svaka HOBP, mladi emfizem, nejasna jetra, neonatalna holestaza, panikulitis, PR3-ANCA, srodnici.', 'Prestanak pušenja; augmentacija za pluća; transplantacija za jetru.'] },
  ],
  test: [
    { q: 'Prazna α1 traka na elektroforezi:', o: ['Izmeriti A1AT (uz CRP)', 'Izmeriti ceruloplazmin', 'Imunofiksacija', 'Ništa'], e: 'A1AT čini većinu α1.' },
    { q: 'A1AT 1,1 g/L, CRP 120 mg/L, sumnja na manjak:', o: ['Nepouzdano – ponoviti posle oporavka ili uraditi genotip', 'Manjak isključen', 'ZZ', 'MZ sigurno'], e: 'Akutna faza.' },
    { q: 'Genotip koji daje bolest jetre:', o: ['ZZ', 'Null/Null', 'MS', 'SS'], e: 'Polimeri Z.' },
  ],
});

/* ================= VEŽBAONICA ================= */
addLesson({
  id: 'l_jgenvez', m: 'bio', ic: '🧩', min: 14,
  t: 'Vežbaonica: nasledne bolesti jetre (gvožđe, bakar, A1AT)',
  d: '10 nalaza – saturacija i feritin, metabolički višak gvožđa, transfuziono opterećenje, ceruloplazmin i bakar, akutni Vilson, manjak bakra, A1AT i akutna faza',
  uvod: 'Pre svakog odgovora: <b>gvožđe</b> – kolika je saturacija? <b>bakar</b> – da li je ceruloplazmin mogao biti podignut upalom/estrogenom ili snižen gubitkom proteina? <b>A1AT</b> – kakav je CRP?',
  pre: ['l_hemoh', 'l_vils', 'l_a1at'],
  cilj: ['primeniš znanje o naslednim metaboličkim bolestima jetre'],
  rel: ['l_hemoh', 'l_vils', 'l_a1at', 'l_fe', 'l_elfo'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Saturacija transferina', '68 % (natašte, 2×)', '20–45', 'h'], ['Feritin', '290', '', ''], ['ALT', 'normalan', '', ''], ['Muškarac', '29 god.', '', '']]) + 'Sledeći korak?', o: ['HFE genotip – rani stadijum (saturacija raste pre feritina)', 'Ništa, feritin je normalan', 'Biopsija jetre', 'Gvožđe oralno'], e: 'Rani znak.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['Feritin', '1120', '', 'h'], ['Saturacija', '24 %', '', ''], ['GGT', '210', '', 'h'], ['MCV', '102', '', 'h'], ['AST/ALT', '2,1', '', 'h']]) + 'Tumačenje?', o: ['Alkoholna bolest jetre – feritin pada posle apstinencije', 'Hemohromatoza', 'Vilson', 'Talasemija'], e: 'Normalna saturacija, alkoholni obrazac.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['Feritin', '1450', '', 'h'], ['Saturacija', '35 %', '', ''], ['HFE', 'negativno', '', ''], ['Majka', 'isti nalaz, anemija posle venesekcija', '', '']]) + 'Tumačenje?', o: ['Feroportinska bolest tip 4A – gvožđe u makrofagima, slabo podnosi venesekcije', 'HFE hemohromatoza', 'MASLD', 'Upala'], e: 'Visok feritin, normalna saturacija, dominantno nasleđivanje.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['HbA1c', '5,4 % (pre lečenja 7,2 %)', '', ''], ['Glukoza natašte', '8,9', '', 'h'], ['Terapija', 'nedeljne venesekcije 3 meseca', '', '']]) + 'Tumačenje?', o: ['HbA1c lažno nizak zbog mlađih eritrocita – pratiti glukozu/CGM', 'Dijabetes izlečen', 'Hipoglikemije', 'Greška glukoze'], e: 'Venesekcije podmlađuju eritrocite.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['Ceruloplazmin', '0,32 g/L', '0,2–0,5', ''], ['Bakar u 24-h urinu', '2,8 µmol', '< 0,6', 'h'], ['KF prsten', 'prisutan', '', 'h'], ['Žena', '24 god., kontraceptivi, ALT ↑', '', '']]) + 'Tumačenje?', o: ['Vilson verovatan – ceruloplazmin lažno normalan zbog estrogena; genetika ATP7B', 'Vilson isključen', 'Holestaza', 'Manjak bakra'], e: 'Estrogen podiže ceruloplazmin.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['Ceruloplazmin', '0,06 g/L', '', 'l'], ['Bakar serum', '2,1', '', 'l'], ['Neutrofili', '0,8', '', 'l'], ['Anemija, nesiguran hod', '', '', 'h'], ['Anamneza', 'barijatrijska operacija; cink suplementi', '', '']]) + 'Tumačenje?', o: ['Manjak bakra (cink, malapsorpcija) – mijelopatija i citopenije', 'Vilson', 'Manjak B12 sigurno', 'MDS'], e: 'Liči na Vilsona po ceruloplazminu, ali urin Cu nizak, klinika manjka.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['ALP', '18 U/L', '', 'l'], ['Bilirubin', '380 µmol/L', '', 'h'], ['AST / ALT', '310 / 110', '', 'h'], ['Hb', '82, Kumbs −', '', 'l']]) + 'Tumačenje?', o: ['Akutna Vilsonova insuficijencija jetre', 'Paracetamol', 'Hepatitis A', 'Autoimuna hemoliza'], e: 'ALP/bilirubin ≈ 0,05; AST/ALT 2,8.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['A1AT', '0,95 g/L', '1,0–2,0', 'l'], ['CRP', '2', '', ''], ['Pacijent', 'MASLD koja brzo napreduje, alkohol umereno', '', '']]) + 'Tumačenje?', o: ['Moguć MZ – genotip; Z alel kao modifikator bolesti jetre', 'Normalno', 'ZZ', 'Vilson'], e: 'Blago snižen uz normalan CRP.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['A1AT', '1,4 g/L', '', ''], ['CRP', '95', '', 'h'], ['Pacijent', 'emfizem sa 41 god., brat ZZ', '', '']]) + 'Postupak?', o: ['Genotip/fenotip – A1AT podignut upalom', 'Isključen manjak', 'Augmentacija odmah', 'Ništa'], e: 'Akutna faza maskira.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['Feritin', '4200', '', 'h'], ['Transfuzije', '45 jedinica (MDS)', '', ''], ['Hb', '84', '', 'l'], ['MR T2* srca', 'snižen', '', 'l']]) + 'Lečenje?', o: ['Kelacija (deferasiroks/deferoksamin) – praćenje kreatinina i ALT', 'Venesekcije', 'HFE test', 'Ništa'], e: 'Transfuziono opterećenje.' },
    { k: 'sum', pts: ['Gvožđe: saturacija prva; visok feritin + normalna saturacija = MASLD, alkohol, upala, feroportin 4A.', 'HbA1c lažno nizak pri venesekcijama; transfuzije – kelatori.', 'Bakar: ceruloplazmin lažno normalan (estrogen, upala) i lažno nizak (nefrotski, manjak Cu); urin Cu, KF, genetika.', 'Akutni Vilson: nizak ALP, AST/ALT > 2,2, Kumbs-negativna hemoliza.', 'A1AT: uvek uz CRP; Z alel modifikuje bolest jetre.'] },
  ],
  test: [
    { q: 'Visok feritin, normalna saturacija, gojaznost:', o: ['Metabolički višak gvožđa', 'HFE', 'Vilson', 'A1AT'], e: 'Saturacija je ključ.' },
    { q: 'Ceruloplazmin normalan kod žene na kontraceptivima:', o: ['Ne isključuje Vilsona', 'Isključuje Vilsona', 'Znači manjak bakra', 'Znači hemohromatozu'], e: 'Estrogen podiže ceruloplazmin.' },
  ],
});

(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id); const j = LES.findIndex((l) => l.id === after); if (i < 0 || j < 0) return; const [x] = LES.splice(i, 1); LES.splice(LES.findIndex((l) => l.id === after) + 1, 0, x); };
  mv('l_hemoh', 'l_bili'); mv('l_vils', 'l_hemoh'); mv('l_a1at', 'l_vils'); mv('l_jgenvez', 'l_a1at');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_fe', ['l_hemoh']); add('l_enz', ['l_hemoh', 'l_vils', 'l_a1at']); add('l_bili', ['l_vils', 'l_a1at']); add('l_elfo', ['l_a1at']); add('l_hemol', ['l_vils']); add('l_pfmeh', ['l_hemoh']);
})();
