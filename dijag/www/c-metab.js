/* Lekcije 8–10: insulinska rezistencija, PCOS, prolaktin */
'use strict';
const SVG_IR = `<svg viewBox="0 0 320 200" role="img" aria-label="Tok insulinske rezistencije: insulin i glukoza kroz godine">
<path d="M40 14V168H308" class="ln"/>
<text x="150" y="190" class="sm">godine →</text>
<path d="M44 140C90 136 120 110 160 70C190 44 220 38 250 52C275 66 290 100 306 128" class="lnA"/>
<path d="M44 150C110 150 180 148 220 140C250 132 280 100 306 54" class="lnB"/>
<text x="140" y="56" class="sm" style="fill:var(--accent)">insulin natašte</text><text x="230" y="98" class="sm" style="fill:var(--bad)">glukoza</text>
<path d="M226 20V168" class="ln" style="stroke-dasharray:3 4"/><text x="230" y="30" class="sm">β-ćelije</text><text x="230" y="44" class="sm">se iscrpljuju</text>
<text x="60" y="30" class="sm">godinama: glukoza „normalna”,</text><text x="60" y="44" class="sm">a insulin sve viši</text></svg>`;

const SVG_PCOS = `<svg viewBox="0 0 320 240" role="img" aria-label="Začarani krug PCOS-a">
<defs><marker id="mp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>
<rect x="10" y="10" width="130" height="50" rx="12" class="bxA"/><text x="75" y="31" text-anchor="middle" class="b">LH ↑</text><text x="75" y="48" text-anchor="middle" class="sm">brži GnRH puls</text>
<rect x="180" y="10" width="130" height="50" rx="12" class="bxW"/><text x="245" y="31" text-anchor="middle" class="b">Insulin ↑</text><text x="245" y="48" text-anchor="middle" class="sm">insulinska rezistencija</text>
<rect x="85" y="96" width="150" height="50" rx="12" class="bxB"/><text x="160" y="117" text-anchor="middle" class="b">Androgeni jajnika ↑</text><text x="160" y="134" text-anchor="middle" class="sm">teka ćelije</text>
<rect x="10" y="180" width="140" height="50" rx="12" class="bx"/><text x="80" y="201" text-anchor="middle" class="b">Folikuli staju</text><text x="80" y="218" text-anchor="middle" class="sm">nema ovulacije</text>
<rect x="170" y="180" width="140" height="50" rx="12" class="bx"/><text x="240" y="201" text-anchor="middle" class="b">SHBG ↓</text><text x="240" y="218" text-anchor="middle" class="sm">više slobodnog T</text>
<path d="M75 60L130 94M245 60L190 94" class="lnA" marker-end="url(#mp)"/><path d="M130 146L90 178M190 146L230 178" class="lnB" marker-end="url(#mp)"/>
<path d="M282 60V176" class="ln" marker-end="url(#mp)"/><text x="278" y="118" text-anchor="end" class="sm">insulin</text><text x="278" y="131" text-anchor="end" class="sm">koči</text>
<path d="M40 178V64" class="ln" marker-end="url(#mp)"/><text x="46" y="128" class="sm">bez</text><text x="46" y="141" class="sm">progesterona</text></svg>`;

addLesson({
  id: 'l_ir', m: 'endo', ic: '🍬', min: 20,
  t: 'Insulinska rezistencija',
  d: 'Šta se stvarno dešava, zašto je glukoza dugo normalna i kako je čitaju trigliceridi, HDL, jetra i HOMA',
  uvod: 'Insulinska rezistencija je verovatno najčešća „tema” sa kojom pacijenti dolaze u laboratoriju. Ključ razumevanja: dok je glukoza normalna, telo često već godinama plaća visoku cenu – <b>sve višim insulinom</b>. Ta cena se vidi u lipidima, jetri, ciklusu i pritisku.',
  pre: ['l_osa'],
  cilj: ['objasniš šta je insulinska rezistencija i kako je β-ćelije kompenzuju', 'izvedeš zašto IR daje visoke trigliceride, nizak HDL, mastnu jetru i nizak SHBG', 'izračunaš i kritički tumačiš HOMA-IR', 'razlikuješ IR, predijabetes i dijabetes po kriterijumima', 'izabereš razuman set analiza'],
  rel: ['l_pcos', 'l_kort'],
  steps: [
    { k: 't', h: 'Ključ koji teško otključava', b: [
      'Insulin je „ključ” kojim mišić i masno tkivo uvlače glukozu, a jetra prestaje da je proizvodi. Kod <b>insulinske rezistencije (IR)</b> brava je „zarđala”: ista količina insulina daje slabiji efekat.',
      'Šta pokreće rđu? Najvažnije je <b>višak visceralnog (trbušnog) i ektopičnog masnog tkiva</b> – masti u jetri i mišićima. Masne kiseline i upalni signali iz prepunjenog masnog tkiva ometaju signal insulina unutar ćelije. Doprinose i genetika, fizička neaktivnost, loš san, neki lekovi (kortikosteroidi) i hormoni (kortizol, hormon rasta).'],
      key: 'IR nije bolest „šećera” nego bolest prepunjenog masnog tkiva i slabog signala insulina. Šećer je poslednji koji se pokvari.' },
    { k: 't', h: 'Zašto je glukoza godinama normalna', b: [
      'Pankreas reaguje kao hipofiza na nizak hormon u prvoj lekciji – <b>pojačava signal</b>. β-ćelije luče sve više insulina i tako drže glukozu normalnom. To je <b>kompenzovana IR</b>: glukoza normalna, insulin visok.',
      'Godinama kasnije β-ćelije se zamaraju (genetska sklonost, toksičnost glukoze i masti). Insulin više ne može da „prati” potrebe → glukoza počinje da raste: prvo posle obroka, zatim natašte → predijabetes → dijabetes tip 2.'],
      v: SVG_IR,
      tip: 'Ovo je ista logika kao subklinička hipotireoza: „termostat” (insulin) se menja mnogo pre „temperature” (glukoze).' },
    { k: 'q', h: 'Proveri logiku', q: 'Zašto normalna glukoza natašte ne isključuje insulinsku rezistenciju?',
      o: ['β-ćelije pojačanim lučenjem insulina još uspevaju da drže glukozu u normali', 'Jer se glukoza meri pogrešno', 'Jer IR podiže samo HbA1c', 'Jer IR snižava glukozu'],
      e: 'Kompenzacija. Zato se IR otkriva kroz „posledice visokog insulina” i kroz insulin, a ne kroz samu glukozu.' },
    { k: 't', h: 'Selektivna rezistencija: zašto trigliceridi rastu', b: [
      'Zanimljiv paradoks: neki putevi insulina postanu otporni, a neki ostanu osetljivi – pa visok insulin i dalje „gura” ono što još radi.',
      ['U masnom tkivu insulin više ne koči dobro razgradnju masti → više <b>slobodnih masnih kiselina</b> odlazi u jetru.', 'U jetri, put koji stvara mast (lipogeneza) ostaje osetljiv na visok insulin → jetra pravi još masti → <b>mastna jetra</b> (MASLD) i više <b>VLDL čestica → trigliceridi ↑</b>.', 'Mnogo VLDL-a razmenjuje trigliceride sa HDL-om i LDL-om (enzim CETP) → HDL postaje bogat trigliceridima i brže se razgrađuje → <b>HDL ↓</b>; LDL postaje sitan i gust (aterogen).', 'Jetra na visok insulin smanjuje stvaranje <b>SHBG</b> → više slobodnog testosterona (veza sa PCOS-om).', 'Bubreg zadržava natrijum i manje izlučuje <b>mokraćnu kiselinu</b> → pritisak ↑, urat ↑.'] ],
      key: 'Potpis IR u rutinskim analizama: trigliceridi ↑, HDL ↓, ALT/GGT blago ↑ (mastna jetra), urat ↑, SHBG ↓.' },
    { k: 'tf', h: 'Prepoznaj potpis', items: [
      ['Odnos trigliceridi/HDL (u mmol/L) veći od oko 1,5–2 kod belaca je jednostavan posredni pokazatelj IR.', true, 'Upravo zbog mehanizma VLDL/CETP. Prag zavisi od populacije, ali je odnos koristan i jeftin.'],
      ['Blago povišen ALT kod gojazne osobe sa visokim trigliceridima najčešće je posledica mastne jetre povezane sa metaboličkom disfunkcijom.', true, 'MASLD je najčešća hronična bolest jetre; ALT je obično veći od AST. Ipak, treba isključiti alkohol, virusne hepatitise, lekove.'],
      ['Nizak SHBG kod muškarca smanjuje ukupni testosteron i može da liči na hipogonadizam.', true, 'Ukupni T pada sa SHBG-om, a slobodni može biti normalan. Kod gojaznih muškaraca vredi izračunati slobodni testosteron.'],
    ] },
    { k: 't', h: 'HOMA-IR: korisno, ali sa zvezdicom', b: [
      '<b>HOMA-IR = glukoza natašte (mmol/L) × insulin natašte (mU/L) / 22,5</b>',
      'Formula procenjuje IR iz jednog para vrednosti natašte. Kod mnogih laboratorija vrednosti iznad ~2,5 (neki koriste 2,0–2,9) smatraju se povišenim. Ali važne napomene:',
      ['Metode za <b>insulin nisu standardizovane</b> – isti uzorak na dva aparata može dati značajno različit insulin, pa i HOMA.', 'Granica zavisi od populacije, godina, BMI i pola; ne postoji univerzalna.', 'Uzorak mora biti zaista <b>natašte (8–12 h)</b>; hemoliza razgrađuje insulin (lažno nizak).', 'HOMA gubi smisao kada su β-ćelije već iscrpljene (dijabetes na insulinu ili sa niskim insulinom).', 'HOMA nije dijagnoza bolesti, već procena – odluku vodi ukupna slika (obim struka, pritisak, lipidi, glukoza, HbA1c, jetra).'] ],
      key: 'HOMA-IR koristi za trend kod iste osobe i na istoj metodi; ne leči se broj, nego čovek.' },
    { k: 'q', h: 'Izračunaj', q: 'Glukoza natašte 5,4 mmol/L, insulin natašte 18 mU/L. Koliki je HOMA-IR?',
      o: ['≈ 4,3', '≈ 0,4', '≈ 97', '≈ 1,2'],
      e: '5,4 × 18 = 97,2; 97,2 / 22,5 ≈ <b>4,3</b>. Uz normalnu glukozu, visok insulin i HOMA ukazuju na kompenzovanu IR.' },
    { k: 't', h: 'IR, predijabetes, dijabetes – gde su granice', b: [
      '<table class="mini"><tr><th></th><th>Glukoza natašte</th><th>OGTT 2 h</th><th>HbA1c</th></tr><tr><td>Normalno</td><td>&lt; 5,6 (SZO: &lt; 6,1)</td><td>&lt; 7,8</td><td>&lt; 5,7 %</td></tr><tr><td><b>Predijabetes</b></td><td>5,6–6,9 (SZO: 6,1–6,9) – IFG</td><td>7,8–11,0 – IGT</td><td>5,7–6,4 %</td></tr><tr><td><b>Dijabetes</b></td><td>≥ 7,0</td><td>≥ 11,1</td><td>≥ 6,5 %</td></tr></table>',
      'Vrednosti su u mmol/L. Dijagnoza dijabetesa zahteva potvrdu (drugi test ili ponovljeni), osim kod jasne hiperglikemije sa simptomima (slučajna glukoza ≥ 11,1).',
      '<b>Insulinska rezistencija nema zvaničan dijagnostički prag</b> kao dijabetes – ona je mehanizam, a ne posebna dijagnoza. U praksi se procenjuje kroz kliničku sliku (obim struka, akantoza), lipide, jetru i insulin/HOMA.'],
      tip: 'HbA1c može da vara: anemija, hemoliza, hemoglobinopatije, nedavna transfuzija, trudnoća, bubrežna insuficijencija. Kad HbA1c i glukoza „ne pričaju istu priču”, misli na crvena krvna zrnca.' },
    { k: 'log', h: 'Koje analize i zašto', q: 'Žena 38 godina, BMI 31, obim struka 98 cm, umorna posle obroka, tamne zadebljale promene na vratu. Šta bi zatražio i zašto?',
      s: ['Tamne baršunaste promene na vratu/pazuhu (<b>akantoza nigrikans</b>) su kožni znak visokog insulina – insulin preko IGF-1 receptora stimuliše keratinocite.',
        'Osnovno: <b>glukoza natašte i HbA1c</b> – da li je već prisutan predijabetes ili dijabetes.',
        '<b>Lipidogram</b> (trigliceridi, HDL, LDL) – potpis IR i kardiovaskularni rizik.',
        '<b>ALT, AST, GGT</b> – mastna jetra; <b>urat</b>, <b>kreatinin/eGFR</b> i albumin/kreatinin u urinu ako ima hipertenziju.',
        '<b>Insulin natašte (HOMA)</b> ili <b>OGTT sa glukozom (i insulinom)</b> – kod normalne glukoze natašte OGTT otkriva poremećenu toleranciju (IGT) koja bi inače promakla.',
        '<b>TSH</b> – hipotireoza pogoršava lipide i umor; kod neredovnih ciklusa i hirzutizma misli na PCOS.'],
      z: 'IR se procenjuje „mozaikom”: glukoza + HbA1c + lipidi + jetra + (insulin/OGTT) + klinika. Jedna analiza nije dovoljna.' },
    { k: 'q', q: 'Zašto se kod pacijenta sa normalnom glukozom natašte, ali jakom sumnjom na IR, radi OGTT?',
      o: ['Prva faza kvara je porast glukoze posle opterećenja (IGT), dok je natašte još normalna', 'Jer OGTT meri insulin direktno u jetri', 'Jer HbA1c nije dostupan', 'OGTT nema smisla kod normalne glukoze'],
      e: 'Posle opterećenja se vidi koliko β-ćelije mogu da odgovore. Kod mnogih se poremećena tolerancija vidi pre poremećene glukoze natašte.' },
    { k: 't', h: 'Šta zaista leči IR', b: [
      ['<b>Smanjenje visceralne masti</b> – već 5–10 % telesne mase vidljivo snižava trigliceride, ALT i insulin.', '<b>Fizička aktivnost</b> – mišić u radu uvlači glukozu i <b>bez insulina</b> (GLUT4 putem kontrakcije); efekat traje i do 48 h posle treninga.', '<b>San i stres</b> – kratak san i hronično visok kortizol pogoršavaju IR.', '<b>Lekovi</b> – metformin (smanjuje stvaranje glukoze u jetri), GLP-1 agonisti (mršavljenje, insulin zavisan od glukoze), pioglitazon – po indikaciji lekara.'],
      'Laboratorijski uspeh se vidi kao pad triglicerida, ALT-a, insulina i HbA1c, i porast HDL-a i SHBG-a.'] },
    { k: 'case', h: 'Slučaj: „šećer mi je dobar”', b: 'Muškarac 45 godina, kancelarijski posao, BMI 30, obim struka 108 cm, pritisak 145/92. Kaže da mu je „šećer uvek dobar”. Otac je dijabetičar.',
      lab: [['Glukoza natašte', '5,8', 'mmol/L', '3,9–6,1', ''], ['HbA1c', '5,9', '%', '< 5,7', 'h'], ['Insulin natašte', '24', 'mU/L', '2,6–24,9', ''], ['Trigliceridi', '2,9', 'mmol/L', '< 1,7', 'h'], ['HDL', '0,85', 'mmol/L', '> 1,0', 'l'], ['ALT', '62', 'U/L', '< 50', 'h'], ['GGT', '78', 'U/L', '< 55', 'h'], ['Urat', '470', 'µmol/L', '202–416', 'h']],
      qs: [
        { q: 'Koliki je HOMA-IR i šta znači?', o: ['≈ 6,2 – izražena insulinska rezistencija', '≈ 1,0 – normalno', '≈ 0,6 – nizak insulin', 'Ne može se izračunati'], e: '5,8 × 24 / 22,5 ≈ 6,2. Insulin je formalno „u referenci”, ali uz glukozu 5,8 to je mnogo insulina za tu glukozu.' },
        { q: 'Kako tumačiš glukozu 5,8 i HbA1c 5,9 %?', o: ['Predijabetes (po ADA kriterijumima)', 'Dijabetes', 'Normalno', 'Hipoglikemija'], e: 'Glukoza 5,6–6,9 i HbA1c 5,7–6,4 % su u zoni predijabetesa; „dobar šećer” je zapravo početak kvara.' },
        { q: 'Šta objedinjuje trigliceride, HDL, ALT/GGT i urat?', o: ['Insulinska rezistencija sa mastnom jetrom (metabolički sindrom)', 'Alkoholna bolest jetre – jedini mogući uzrok', 'Hipotireoza', 'Hemoliza'], e: 'Struk, pritisak, TG, HDL i glukoza – ispunjava kriterijume metaboličkog sindroma. Alkohol uvek treba pitati, jer i on podiže TG, GGT i urat.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Visok insulin snižava SHBG i pojačava stvaranje androgena u jajnicima – to je motor PCOS-a. Kortizol (Kušing) i hipotireoza mogu da imitiraju ili pogoršaju IR.', to: ['l_pcos', 'l_kort', 'l_hipot'] },
    { k: 'sum', pts: ['IR = slab signal insulina, najčešće zbog visceralne i ektopične masti.', 'β-ćelije kompenzuju visokim insulinom → glukoza godinama normalna; kasnije IGT → IFG → dijabetes.', 'Potpis: TG ↑, HDL ↓, ALT/GGT ↑ (MASLD), urat ↑, SHBG ↓, akantoza.', 'HOMA-IR = glukoza × insulin / 22,5; metode insulina nisu standardizovane – koristi za trend.', 'Predijabetes: glukoza 5,6(6,1)–6,9; OGTT 2 h 7,8–11,0; HbA1c 5,7–6,4 %.', 'OGTT otkriva rani kvar kad je glukoza natašte normalna.', 'Lečenje: mršavljenje, aktivnost (GLUT4 bez insulina), san; lekovi po indikaciji.'] },
  ],
  test: [
    { q: 'Kod kompenzovane IR očekuješ:', o: ['Normalnu glukozu i visok insulin', 'Visoku glukozu i nizak insulin', 'Nizak insulin i nisku glukozu', 'Normalan insulin i visoku glukozu'], e: 'β-ćelije kompenzuju.' },
    { q: 'Zašto IR podiže trigliceride?', o: ['Više masnih kiselina u jetru i pojačana lipogeneza → više VLDL', 'Jer insulin razgrađuje HDL', 'Zbog hipotireoze', 'Zbog smanjenog unosa masti'], e: 'Selektivna rezistencija.' },
    { q: 'HOMA-IR za glukozu 5,0 i insulin 9:', o: ['2,0', '45', '0,5', '4,5'], e: '5 × 9 / 22,5 = 2,0.' },
    { q: 'Najveće ograničenje HOMA-IR:', o: ['Nestandardizovane metode za insulin i različite granice', 'Ne može se izračunati natašte', 'Zahteva OGTT', 'Zavisi od TSH'], e: 'Rezultat zavisi od metode.' },
    { q: 'HbA1c 6,1 % odgovara:', o: ['Predijabetesu', 'Dijabetesu', 'Normalnom nalazu', 'Hipoglikemiji'], e: '5,7–6,4 %.' },
    { q: 'Akantoza nigrikans je znak:', o: ['Visokog insulina', 'Niskog kortizola', 'Hipertireoze', 'Manjka gvožđa'], e: 'Insulin preko IGF-1 receptora stimuliše kožu.' },
    { q: 'Zašto fizička aktivnost brzo poboljšava preuzimanje glukoze?', o: ['Mišićna kontrakcija premešta GLUT4 na membranu nezavisno od insulina', 'Jer povećava kortizol', 'Jer smanjuje SHBG', 'Jer povećava glukagon'], e: 'Put nezavisan od insulina.' },
    { q: 'HbA1c može lažno da bude nizak kod:', o: ['Hemolize i skraćenog života eritrocita', 'Nedostatka gvožđa (uvek nizak)', 'Hipotireoze', 'Visokih triglicerida'], e: 'Mlađa populacija eritrocita kraće je izložena glukozi.' },
  ],
});

addLesson({
  id: 'l_pcos', m: 'endo', ic: '🌸', min: 22,
  t: 'Sindrom policističnih jajnika (PCOS)',
  d: 'Začarani krug LH–insulin–androgeni, Roterdamski kriterijumi i šta treba isključiti',
  uvod: 'PCOS je najčešći hormonski poremećaj žena u reproduktivnom dobu (oko 8–13 %). Ime je zbunjujuće: „ciste” nisu prave ciste i nisu neophodne za dijagnozu. U srži je začarani krug u kome se insulin, LH i androgeni međusobno pojačavaju. Dijagnoza se postavlja tek kad se isključe bolesti koje liče na PCOS.',
  pre: ['l_ir', 'l_osa'],
  cilj: ['objasniš začarani krug LH – insulin – androgeni – folikuli', 'primeniš Roterdamske kriterijume', 'znaš koje bolesti treba isključiti i kojim analizama', 'pravilno tumačiš testosteron, SHBG, FAI, DHEA-S, 17-OHP i AMH', 'navedeš dugoročne rizike i šta se prati'],
  rel: ['l_ir', 'l_prl'],
  steps: [
    { k: 't', h: 'Kako izgleda normalan ciklus', b: [
      'U normalnom ciklusu: FSH podstiče rast folikula; <b>teka ćelije</b> (pod uticajem LH) prave androgene, a <b>granuloza ćelije</b> ih enzimom aromatazom (pod uticajem FSH) pretvaraju u estradiol. Jedan folikul postane dominantan, nagli porast LH (vrh) izazove ovulaciju, a žuto telo pravi progesteron.',
      'Progesteron posle ovulacije usporava GnRH puls u hipotalamusu – to je važna „kočnica” LH-a.'],
      key: 'Androgeni u jajniku su normalno samo sirovina za estradiol. Problem nastaje kada ih je previše za kapacitet aromataze.' },
    { k: 't', h: 'Začarani krug PCOS-a', b: [
      ['<b>LH ↑</b> – GnRH pulsira brže (deo uzroka je i nedostatak progesteronske kočnice jer nema ovulacije) → hipofiza luči više LH nego FSH → teka ćelije prave više androgena.', '<b>Insulin ↑</b> – kod većine žena sa PCOS (i kod mnogih mršavih) postoji IR. Insulin <b>pojačava</b> efekat LH na teka ćelije i <b>smanjuje SHBG</b> u jetri.', '<b>Androgeni ↑</b> – višak lokalnih androgena „zamrzava” rast folikula u ranoj fazi → mnogo malih folikula (izgled „policističnog” jajnika), nema dominantnog → <b>nema ovulacije</b>.', 'Nema ovulacije → nema progesterona → GnRH ostaje brz → LH ostaje visok. <b>Krug se zatvara.</b>'] ],
      v: SVG_PCOS,
      key: 'PCOS nije bolest jajnika nego sistema: hipotalamus (LH), metabolizam (insulin) i jajnik (androgeni) se međusobno podstiču.' },
    { k: 'q', q: 'Zašto metformin i mršavljenje kod mnogih žena sa PCOS-om vraćaju ovulaciju?',
      o: ['Smanjuju insulin → manje androgena i više SHBG → folikuli mogu da sazru', 'Direktno povećavaju FSH u hipofizi', 'Uništavaju ciste', 'Povećavaju testosteron'],
      e: 'Prekidanjem „insulinske” karike krug slabi. Već gubitak 5–10 % težine kod gojaznih žena često vraća ovulatorne cikluse.' },
    { k: 't', h: 'Roterdamski kriterijumi: 2 od 3', b: [
      ['<b>1. Oligo- ili anovulacija</b> – ciklusi duži od 35 dana, manje od 8 ciklusa godišnje, ili izostanak menstruacije.', '<b>2. Hiperandrogenizam</b> – klinički (hirzutizam, akne, androgena alopecija) ili biohemijski (povišen slobodni/ukupni testosteron, FAI, androstendion).', '<b>3. Policistična morfologija jajnika</b> na ultrazvuku (≥ 20 folikula po jajniku uz savremene aparate) – ili, prema novijim preporukama, <b>povišen AMH</b> kod odraslih.'],
      'I najvažnije: <b>dijagnoza je dijagnoza isključenja</b>. Kriterijumi važe tek kada su isključene druge bolesti sa sličnom slikom.',
      'Kod adolescentkinja (manje od 8 godina od prve menstruacije) potrebni su i poremećaj ciklusa i hiperandrogenizam; ultrazvuk i AMH se ne koriste jer su multifolikularni jajnici normalni u tom uzrastu.'],
      key: 'PCOS = 2 od 3 (anovulacija, hiperandrogenizam, morfologija/AMH) + isključene druge bolesti.' },
    { k: 'tf', h: 'Mitovi o PCOS-u', items: [
      ['Za dijagnozu PCOS-a neophodne su ciste na ultrazvuku.', false, 'Dovoljna su druga dva kriterijuma (anovulacija + hiperandrogenizam). Uz to, „ciste” su zapravo mali folikuli zaustavljeni u razvoju.'],
      ['Odnos LH/FSH > 2 je dijagnostički kriterijum za PCOS.', false, 'Povišen odnos je čest, ali nije ni dovoljno osetljiv ni specifičan i nije deo kriterijuma. Pomaže u razumevanju mehanizma, ne u dijagnozi.'],
      ['PCOS postoji i kod mršavih žena.', true, 'Oko trećine žena sa PCOS-om ima normalnu telesnu masu; i kod njih je IR često prisutna, ali blaža.'],
    ] },
    { k: 't', h: 'Šta mora da se isključi – i čime', b: [
      '<table class="mini"><tr><th>Bolest</th><th>Zašto liči</th><th>Analiza</th></tr><tr><td><b>Trudnoća</b></td><td>izostanak menstruacije</td><td>β-hCG</td></tr><tr><td><b>Poremećaji štitaste</b></td><td>neredovni ciklusi</td><td>TSH</td></tr><tr><td><b>Hiperprolaktinemija</b></td><td>anovulacija</td><td>prolaktin</td></tr><tr><td><b>Neklasična kongenitalna adrenalna hiperplazija</b> (manjak 21-hidroksilaze)</td><td>androgeni nadbubrega, hirzutizam</td><td><b>17-OH-progesteron</b> ujutru, u folikularnoj fazi</td></tr><tr><td><b>Tumor koji luči androgene</b> (jajnik/nadbubreg)</td><td>brza virilizacija</td><td>vrlo visok testosteron (npr. > ~5 nmol/L) ili DHEA-S</td></tr><tr><td><b>Kušingov sindrom</b></td><td>IR, hirzutizam, nepravilni ciklusi</td><td>kod kliničke sumnje: deksametazonski test</td></tr><tr><td><b>Hipotalamusna amenoreja</b></td><td>izostanak menstruacije</td><td>LH, FSH, estradiol nisko; anamneza (ishrana, trening, stres)</td></tr><tr><td><b>Prevremena insuficijencija jajnika</b></td><td>izostanak menstruacije</td><td>FSH visok (> 25 IU/L, ponovljeno)</td></tr></table>'],
      key: 'Minimalni set: β-hCG, TSH, prolaktin, 17-OH-progesteron, testosteron (+SHBG), a FSH/LH/estradiol kod amenoreje.' },
    { k: 'q', h: 'Crvena zastava', q: 'Žena 28 godina: za 6 meseci joj se produbio glas, pojavio jak hirzutizam i ćelavost na temenu, klitoris je uvećan. Testosteron 7,8 nmol/L. Šta je prioritet?',
      o: ['Isključiti tumor koji luči androgene (snimanje jajnika i nadbubrega, DHEA-S)', 'PCOS – uvesti kontraceptive', 'Ponoviti testosteron za godinu dana', 'Ultrazvuk štitaste'],
      e: 'PCOS daje <b>blag do umeren</b> porast androgena koji se razvija sporo, od puberteta. Brza progresija, virilizacija (dubok glas, klitoromegalija, mišićna masa) i testosteron iznad ~5 nmol/L su crvene zastave za tumor.' },
    { k: 't', h: 'Kako pravilno meriti androgene', b: [
      ['<b>Vreme</b>: ujutru, u ranoj folikularnoj fazi (2.–5. dan ciklusa) ili bilo kada kod amenoreje (uz negativan β-hCG).', '<b>Kontraceptivi</b>: povećavaju SHBG i suprimiraju jajnike → androgeni lažno niski. Pre testiranja se obično prekidaju najmanje ~3 meseca (uz drugu zaštitu).', '<b>Metoda</b>: imunoeseji za testosteron su nepouzdani u niskom opsegu kod žena; najtačnija je tečna hromatografija sa masenom spektrometrijom (LC-MS/MS).', '<b>Slobodni testosteron / FAI</b>: FAI = ukupni testosteron (nmol/L) / SHBG (nmol/L) × 100. Pošto IR snižava SHBG, žena može imati normalan ukupni testosteron, a povišen slobodni.', '<b>DHEA-S</b> – gotovo isključivo iz nadbubrega; jako visok upućuje na nadbubrežni izvor.', '<b>17-OH-progesteron</b> – ujutru u folikularnoj fazi; ako je granično povišen, ACTH stimulacioni test.'] ],
      tip: 'Primer: testosteron 2,0 nmol/L (gornja granica), SHBG 20 nmol/L → FAI = 10 (jasno povišen, uobičajena granica ~5). Sa SHBG 80 isti testosteron daje FAI 2,5. Ista količina hormona – sasvim drugačija biološka priča.' },
    { k: 'q', h: 'Izračunaj FAI', q: 'Testosteron 1,8 nmol/L, SHBG 24 nmol/L. Koliki je FAI i kako ga tumačiš?',
      o: ['7,5 – povišen slobodni androgen', '0,75 – nizak', '43 – kritično visok', 'Ne računa se kod žena'],
      e: '1,8 / 24 × 100 = <b>7,5</b>. Ukupni testosteron je možda u referenci, ali nizak SHBG (tipično zbog IR) daje više slobodnog hormona.' },
    { k: 'log', h: 'AMH kod PCOS-a', q: 'Zašto je AMH kod PCOS-a često visok i šta to znači?',
      s: ['AMH (anti-Milerov hormon) luče granuloza ćelije <b>malih, rastućih folikula</b>.',
        'Kod PCOS-a mnogo folikula zaglavi upravo u toj fazi → mnogo malih folikula → visok AMH.',
        'AMH ujedno <b>koči aromatazu i odgovor na FSH</b> → doprinosi zastoju sazrevanja folikula – još jedna karika začaranog kruga.',
        'Zato noviji kriterijumi (2023) dopuštaju AMH umesto ultrazvuka kod odraslih – ali granice zavise od metode i godina, i AMH nikada sam ne postavlja dijagnozu.'],
      z: 'Visok AMH = mnogo malih folikula. Kod PCOS-a to je i znak i deo mehanizma; kod žena u 40-im nizak AMH znači smanjenu rezervu jajnika.' },
    { k: 't', h: 'Dugoročni rizici: zašto PCOS nije samo „problem ciklusa”', b: [
      ['<b>Metabolički</b> – IR, predijabetes i dijabetes tip 2 (rizik nekoliko puta veći), dislipidemija, mastna jetra, gestacijski dijabetes. Preporuka: procena glukoznog statusa pri dijagnozi i periodično (OGTT kod rizičnih), lipidogram.', '<b>Endometrijum</b> – bez ovulacije nema progesterona koji „čisti” endometrijum; estrogen deluje bez kočnice → hiperplazija i veći rizik od karcinoma endometrijuma. Zato se savetuje najmanje 4 krvarenja godišnje (spontano ili uz progestagen).', '<b>Plodnost</b> – anovulacija je izlečiva; većina žena sa PCOS-om uz pomoć zatrudni.', '<b>Psihički</b> – češća anksioznost, depresija, poremećaji ishrane.', '<b>Apneja u snu</b>, kardiovaskularni rizik.'] ],
      key: 'Dijagnoza PCOS-a = početak praćenja: glukoza/OGTT, HbA1c, lipidi, ALT, pritisak, težina, endometrijum.' },
    { k: 'case', h: 'Slučaj: akne i neredovni ciklusi', b: 'Žena 24 godine, ciklusi na 45–90 dana od puberteta, akne, pojačana dlakavost brade i oko pupka (sporo, godinama). BMI 29. Ne uzima kontraceptive. Analize vađene 3. dana ciklusa.',
      lab: [['β-hCG', 'negativan', '', '', ''], ['TSH', '2,0', 'mIU/L', '0,27–4,2', ''], ['Prolaktin', '17', 'µg/L', '4,8–23,3', ''], ['17-OH-progesteron', '3,1', 'nmol/L', '< 6', ''], ['Testosteron', '2,3', 'nmol/L', '0,29–1,67', 'h'], ['SHBG', '21', 'nmol/L', '18–144', ''], ['LH', '14', 'IU/L', '2,4–12,6', 'h'], ['FSH', '5,5', 'IU/L', '3,5–12,5', ''], ['AMH', '9,8', 'ng/mL', '1,0–7,0', 'h']],
      qs: [
        { q: 'Da li su ispunjeni kriterijumi za PCOS?', o: ['Da – oligoovulacija + hiperandrogenizam (klinički i biohemijski), a druge bolesti su isključene', 'Ne – nema ultrazvuka', 'Ne – LH/FSH nije > 3', 'Ne – testosteron nije > 5'], e: 'Dva kriterijuma su dovoljna; AMH je dodatna potvrda. TSH, prolaktin, 17-OHP i β-hCG su u redu.' },
        { q: 'Koliki je FAI?', o: ['≈ 11', '≈ 1,1', '≈ 48', '≈ 0,9'], e: '2,3 / 21 × 100 ≈ 11 → izrazito povišen slobodni testosteron.' },
        { q: 'Koja je sledeća važna analiza kad je dijagnoza postavljena?', o: ['Procena metabolizma: OGTT (ili glukoza natašte + HbA1c) i lipidogram', 'Kalcitonin', 'Tumor markeri', 'Ništa – PCOS je samo kozmetički problem'], e: 'Uz BMI 29 rizik od IR i predijabetesa je visok.' },
      ] },
    { k: 'case', h: 'Slučaj: amenoreja kod sportistkinje', b: 'Devojka 20 godina, trči maraton, BMI 18,2, nema menstruaciju 8 meseci. Ultrazvuk je opisao „policistične jajnike”. Nema akni ni hirzutizma.',
      lab: [['β-hCG', 'negativan', '', '', ''], ['LH', '1,1', 'IU/L', '2,4–12,6', 'l'], ['FSH', '2,8', 'IU/L', '3,5–12,5', 'l'], ['Estradiol', '55', 'pmol/L', '', 'l'], ['Testosteron', '0,6', 'nmol/L', '0,29–1,67', ''], ['Prolaktin', '9', 'µg/L', '4,8–23,3', ''], ['TSH', '1,4', 'mIU/L', '0,27–4,2', '']],
      qs: [
        { q: 'Da li je ovo PCOS?', o: ['Ne – verovatno funkcionalna hipotalamusna amenoreja (niski LH, FSH i estradiol)', 'Da – ultrazvuk je dovoljan', 'Da – zbog amenoreje', 'Prevremena insuficijencija jajnika'], e: 'Isti smer (sve nisko) = centralni problem. Energetski deficit i stres koče GnRH. Multifolikularni izgled jajnika je čest kod mladih i nije dovoljan. Dva kriterijuma ne mogu da se ispune bez hiperandrogenizma.' },
        { q: 'Koji dugoročni rizik je ovde posebno važan?', o: ['Gubitak koštane mase zbog niskog estrogena', 'Karcinom endometrijuma zbog viška estrogena', 'Dijabetes tip 2', 'Hirzutizam'], e: 'Suprotno od PCOS-a: ovde je estrogen nizak → osteopenija i prelomi od zamora. Lečenje: energetski balans (ishrana), smanjenje opterećenja.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'PCOS je raskršće: insulinska rezistencija (metabolizam), logika osa (LH/FSH, centralno ili periferno) i diferencijalna dijagnoza preko prolaktina, štitaste i nadbubrega.', to: ['l_ir', 'l_prl', 'l_osa'] },
    { k: 'sum', pts: ['Mehanizam: brz GnRH → LH ↑; IR → insulin ↑ (pojačava LH, snižava SHBG) → androgeni ↑ → zastoj folikula → nema ovulacije/progesterona → krug se zatvara.', 'Roterdam: 2 od 3 (oligo/anovulacija, hiperandrogenizam, morfologija ili AMH) + isključenje drugih bolesti.', 'Isključiti: trudnoću, TSH, prolaktin, 17-OHP (NCAH), tumor (T > ~5 nmol/L, brza virilizacija), Kušing, hipotalamusnu amenoreju, POI.', 'Androgeni: ujutru, 2.–5. dan, bez kontraceptiva ~3 meseca; FAI = T/SHBG × 100.', 'LH/FSH odnos nije kriterijum; AMH visok zbog mnogo malih folikula.', 'Rizici: predijabetes/dijabetes, dislipidemija, MASLD, hiperplazija endometrijuma, depresija.'] },
  ],
  test: [
    { q: 'Za dijagnozu PCOS-a po Roterdamskim kriterijumima potrebno je:', o: ['2 od 3 kriterijuma uz isključenje drugih bolesti', 'Sva 3 kriterijuma', 'Samo ultrazvuk', 'LH/FSH > 2'], e: 'Dijagnoza isključenja.' },
    { q: 'Insulin pogoršava hiperandrogenizam jer:', o: ['Pojačava delovanje LH na teka ćelije i snižava SHBG', 'Povećava aromatazu', 'Smanjuje LH', 'Povećava progesteron'], e: 'Dva mehanizma.' },
    { q: 'Neklasična kongenitalna adrenalna hiperplazija se isključuje merenjem:', o: ['17-OH-progesterona ujutru u folikularnoj fazi', 'Kortizola uveče', 'Aldosterona', 'Prolaktina'], e: 'Manjak 21-hidroksilaze.' },
    { q: 'Brza virilizacija i testosteron 8 nmol/L upućuju na:', o: ['Tumor koji luči androgene', 'Tipičan PCOS', 'Hipotireozu', 'Trudnoću'], e: 'Crvena zastava.' },
    { q: 'FAI za testosteron 1,5 nmol/L i SHBG 50 nmol/L:', o: ['3', '33', '0,3', '75'], e: '1,5/50 × 100 = 3.' },
    { q: 'Zašto PCOS povećava rizik od hiperplazije endometrijuma?', o: ['Bez ovulacije nema progesterona koji balansira estrogen', 'Zbog visokog testosterona', 'Zbog niskog estrogena', 'Zbog visokog FSH'], e: 'Estrogen bez kočnice.' },
    { q: 'Hormonske kontraceptive pre merenja androgena treba:', o: ['Prekinuti najmanje oko 3 meseca', 'Uzeti dan pre analize', 'Nije bitno', 'Prekinuti 1 dan'], e: 'Povećavaju SHBG i suprimiraju jajnike.' },
    { q: 'Niski LH, FSH i estradiol kod mršave sportistkinje bez menstruacije:', o: ['Funkcionalna hipotalamusna amenoreja', 'PCOS', 'Prevremena insuficijencija jajnika', 'Hiperandrogenizam'], e: 'Centralni problem.' },
  ],
});

addLesson({
  id: 'l_prl', m: 'endo', ic: '🍼', min: 16,
  t: 'Prolaktin i hipofiza',
  d: 'Jedini hormon pod stalnom kočnicom, uzroci hiperprolaktinemije, makroprolaktin i hook efekat',
  uvod: 'Prolaktin je poseban: dok druge hipofizne hormone hipotalamus pokreće, prolaktin <b>stalno koči</b> – dopaminom. Zato ga povećava sve što prekine tu kočnicu: lekovi, pritisak na peteljku hipofize, hipotireoza. Povišen prolaktin je čest nalaz, ali samo manji deo su prolaktinomi.',
  pre: ['l_osa'],
  cilj: ['objasniš dopaminsku kočnicu i šta je „efekat peteljke”', 'navedeš fiziološke i lekovima izazvane uzroke hiperprolaktinemije', 'objasniš zašto prolaktin izaziva poremećaj ciklusa i libida', 'prepoznaš makroprolaktin i hook efekat kao laboratorijske zamke', 'sastaviš razuman redosled analiza'],
  rel: ['l_pcos', 'l_osa'],
  steps: [
    { k: 't', h: 'Hormon pod stalnom kočnicom', b: [
      'Laktotropne ćelije hipofize su po prirodi aktivne – luče prolaktin same od sebe. Hipotalamus ih drži pod kontrolom <b>dopaminom</b> koji stiže kroz <b>peteljku hipofize</b>.',
      ['Prekid dopamina (lekovi koji blokiraju dopaminske receptore, pritisak na peteljku) → prolaktin raste.', 'TRH (kod hipotireoze) dodatno stimuliše prolaktin.', 'Estrogen (trudnoća) uvećava laktotropne ćelije → u trudnoći prolaktin raste i do 10 puta.'],
      'Ovo je obrnuto od svih ostalih osa: kod oštećenja peteljke ili hipotalamusa ostali hipofizni hormoni <b>padaju</b>, a prolaktin <b>raste</b>.'],
      key: 'Prolaktin je jedini hipofizni hormon kojim dominira kočnica. Sve što prekida dopamin – podiže ga.' },
    { k: 't', h: 'Zašto visok prolaktin gasi ciklus', b: [
      'Prolaktin koči pulsiranje <b>GnRH</b> u hipotalamusu (preko kispeptinskih neurona). Posledica: LH i FSH padaju → nema ovulacije → <b>oligo/amenoreja, neplodnost</b>; kod muškaraca nizak testosteron → <b>pad libida, erektilna disfunkcija</b>.',
      'Ovo je fiziološki smisao: dojilja privremeno ne ovulira. Pored toga, prolaktin direktno deluje na dojku → <b>galaktoreja</b>.',
      'Dugotrajno nizak estrogen/testosteron → gubitak koštane mase.'],
      tip: 'Kod žene sa izostankom menstruacije prolaktin je jedna od prve tri analize, uz β-hCG i TSH.' },
    { k: 'q', q: 'Pacijent sa šizofrenijom na risperidonu ima prolaktin 95 µg/L i galaktoreju. Najverovatniji uzrok?',
      o: ['Lek blokira dopaminske receptore na laktotropnim ćelijama', 'Prolaktinom – jedini mogući uzrok', 'Hipertireoza', 'Laboratorijska greška'],
      e: 'Antipsihotici (posebno risperidon, haloperidol), metoklopramid i domperidon blokiraju dopaminske D2 receptore. Leko-izazvana hiperprolaktinemija je jedan od najčešćih uzroka. Pre snimanja hipofize – proveri lekove.' },
    { k: 't', h: 'Uzroci: od najčešćih ka ređim', b: [
      ['<b>Fiziološki</b>: trudnoća, dojenje, stres (uključujući stres od uboda igle!), san, intenzivan napor, stimulacija bradavica, obrok bogat proteinima.', '<b>Lekovi</b>: antipsihotici, metoklopramid, domperidon, neki antidepresivi, verapamil, opijati, estrogen.', '<b>Hipotireoza</b> (TRH), <b>bubrežna insuficijencija</b> (smanjen klirens), ciroza.', '<b>Makroprolaktinemija</b> – laboratorijski „lažno” visok prolaktin.', '<b>Prolaktinom</b> – mikro (< 10 mm) ili makro (≥ 10 mm).', '<b>Efekat peteljke</b> – drugi tumor (nefunkcionalni makroadenom, kraniofaringeom) pritiska peteljku → dopamin ne stiže → prolaktin umereno raste.'],
      'Gruba orijentacija: prolaktin > ~200 µg/L (> ~4000 mIU/L) jako upućuje na makroprolaktinom; blagi porast (< 2–3 puta iznad granice) ima mnogo mogućih uzroka.'],
      key: 'Pre MR-a: ponovi uzorak bez stresa, isključi trudnoću, lekove, hipotireozu, bubreg i makroprolaktin.' },
    { k: 'tf', h: 'Uzorkovanje', items: [
      ['Blago povišen prolaktin kod nervozne pacijentkinje, uzorkovan posle teškog uboda, treba ponoviti posle odmora od 15–20 minuta (ili kroz kanilu).', true, 'Venepunkcijski stres može da podigne prolaktin. Ponovljeno vađenje mirno, ujutru 2–3 h posle buđenja, često daje normalnu vrednost.'],
      ['1 µg/L prolaktina odgovara približno 21 mIU/L.', true, 'Faktor konverzije zavisi od standarda (najčešće ~21,2). Važno kod upoređivanja nalaza iz različitih laboratorija.'],
    ] },
    { k: 'log', h: 'Makroprolaktin', q: 'Žena 33 godine, ima redovne cikluse, nema galaktoreju. Prolaktin 68 µg/L (ref. do 23). Već je urađen MR – uredan. Kako razmišljaš?',
      s: ['Nalaz nije u skladu sa klinikom: visok prolaktin, a ciklusi su redovni i nema galaktoreje.',
        'U krvi postoji i <b>makroprolaktin</b> – prolaktin vezan za IgG antitelo. Veliki je, ne prolazi kroz zid kapilara, biološki je <b>neaktivan</b> i sporo se uklanja → nakuplja se.',
        'Imunoeseji ga mere kao prolaktin → „hiperprolaktinemija” bez simptoma.',
        'Test: <b>taloženje polietilenglikolom (PEG)</b>. Ako posle PEG ostane mali procenat (npr. < 40–50 %) prolaktina, dominira makroprolaktin; računa se i „monomerni” prolaktin posle PEG sa svojom referencom.',
        'Ako je monomerni prolaktin normalan → nema potrebe za lečenjem ni MR-om.'],
      z: 'Visok prolaktin bez simptoma → prvo makroprolaktin (PEG). Time se izbegavaju nepotrebni MR i lekovi.' },
    { k: 't', h: 'Hook efekat: kad je prolaktin „lažno skroman”', b: [
      'Kod vrlo velikih prolaktinoma prolaktin može biti hiljade µg/L. U jednostepenim „sendvič” imunoesejima toliki višak antigena zasiti <b>oba</b> antitela odvojeno – sendvič se ne formira → signal je <b>lažno nizak</b> (npr. 80 µg/L umesto 8000).',
      'Posledica: veliki prolaktinom (koji se leči lekovima!) može biti pogrešno protumačen kao nefunkcionalni adenom sa efektom peteljke (koji se operiše).',
      'Rešenje: kod svakog <b>velikog adenoma hipofize</b> sa samo umereno povišenim prolaktinom – izmeriti prolaktin u <b>razblaženom uzorku</b> (npr. 1:100).'],
      key: 'Veliki tumor + umereno povišen prolaktin = traži razblaženje. Laboratorija tada menja terapiju (lek umesto operacije).' },
    { k: 'q', q: 'Makroadenom hipofize 3,5 cm, prolaktin 110 µg/L. Posle razblaženja 1:100 prolaktin je 9200 µg/L. Šta je bilo u pitanju?',
      o: ['Hook efekat – u stvari je to gigantski prolaktinom', 'Makroprolaktinemija', 'Efekat peteljke', 'Greška pri razblaženju'],
      e: 'Neproporcionalno nizak prvi rezultat je posledica viška antigena. Prava vrednost potvrđuje prolaktinom, koji se leči dopaminskim agonistima (kabergolin) – tumor se često značajno smanji bez operacije.' },
    { k: 'q', h: 'Efekat peteljke', q: 'Nefunkcionalni makroadenom 2 cm, prolaktin 45 µg/L (razblaženje potvrđuje 45). Zašto je prolaktin blago povišen?',
      o: ['Tumor pritiska peteljku i prekida dopaminsku kočnicu', 'Tumor luči prolaktin', 'Makroprolaktin', 'Hook efekat'],
      e: 'Kod prolaktinoma prolaktin je obično srazmeran veličini (makroprolaktinomi uglavnom > 200 µg/L). Blag porast uz veliki tumor (posle isključenja hook efekta) = efekat peteljke. Kod ovakvih pacijenata treba proceniti i ostale ose (TSH/fT4, kortizol, LH/FSH) – mogu biti oštećene.' },
    { k: 'case', h: 'Slučaj: galaktoreja i amenoreja', b: 'Žena 27 godina, nema menstruaciju 5 meseci, iz dojki curi mleko pri pritisku. Ne uzima lekove. Povremeno ima glavobolje.',
      lab: [['β-hCG', 'negativan', '', '', ''], ['Prolaktin', '185', 'µg/L', '4,8–23,3', 'h'], ['Prolaktin posle PEG', '170', 'µg/L', '', 'h'], ['TSH', '1,9', 'mIU/L', '0,27–4,2', ''], ['LH', '1,8', 'IU/L', '2,4–12,6', 'l'], ['FSH', '3,0', 'IU/L', '3,5–12,5', 'l'], ['Estradiol', '70', 'pmol/L', '', 'l'], ['Kreatinin', '64', 'µmol/L', '45–84', '']],
      qs: [
        { q: 'Šta su isključile ove analize?', o: ['Trudnoću, hipotireozu, bubrežnu insuficijenciju i makroprolaktinemiju', 'Samo trudnoću', 'Prolaktinom', 'Ništa'], e: 'β-hCG negativan, TSH i kreatinin normalni, posle PEG ostaje većina prolaktina (monomerni prolaktin je visok).' },
        { q: 'Zašto su LH, FSH i estradiol niski?', o: ['Prolaktin koči GnRH → centralni hipogonadizam', 'Prevremena insuficijencija jajnika', 'PCOS', 'Hipertireoza'], e: 'Isti smer = centralni problem; uzrok je prolaktin.' },
        { q: 'Sledeći korak?', o: ['MR hipofize; lečenje je obično kabergolinom', 'Odmah operacija', 'Samo kontraceptivi', 'Ponoviti za godinu dana'], e: 'Verovatni prolaktinom. Dopaminski agonisti normalizuju prolaktin, vraćaju cikluse i smanjuju tumor kod većine pacijentkinja.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Prolaktin je obavezan deo diferencijalne dijagnoze kod PCOS-a i amenoreje, a TRH ga povezuje sa štitastom žlezdom.', to: ['l_pcos', 'l_hipot', 'l_osa'] },
    { k: 'sum', pts: ['Prolaktin je pod stalnom dopaminskom kočnicom; prekid kočnice ga podiže.', 'Prolaktin koči GnRH → amenoreja, neplodnost, nizak libido; galaktoreja.', 'Uzroci: fiziološki (trudnoća, stres), lekovi (antipsihotici, metoklopramid), hipotireoza, bubreg, makroprolaktin, prolaktinom, efekat peteljke.', 'Makroprolaktin: IgG-vezan, neaktivan; PEG taloženje.', 'Hook efekat: veliki tumor + umeren prolaktin → razblaženje.', 'Makroprolaktinom obično > 200 µg/L; lečenje kabergolinom.'] },
  ],
  test: [
    { q: 'Glavni fiziološki inhibitor prolaktina je:', o: ['Dopamin', 'TRH', 'Estrogen', 'Kortizol'], e: 'Stalna kočnica.' },
    { q: 'Metoklopramid povećava prolaktin jer:', o: ['Blokira D2 dopaminske receptore', 'Stimuliše TRH', 'Povećava estrogen', 'Oštećuje bubreg'], e: 'Antagonist dopamina.' },
    { q: 'Visok prolaktin bez simptoma najpre upućuje na proveru:', o: ['Makroprolaktina (PEG)', 'MR hipofize', 'Kortizola', 'Hook efekta'], e: 'Biološki neaktivan oblik.' },
    { q: 'Hook efekat daje:', o: ['Lažno nizak prolaktin kod veoma visokih koncentracija', 'Lažno visok prolaktin', 'Makroprolaktin', 'Hemolizu'], e: 'Višak antigena.' },
    { q: 'Kod oštećenja peteljke hipofize prolaktin obično:', o: ['Raste', 'Pada', 'Ne menja se', 'Pada na nulu'], e: 'Prestaje dopaminska kočnica.' },
    { q: 'Zašto se kod hiperprolaktinemije meri TSH?', o: ['Primarna hipotireoza (TRH) podiže prolaktin', 'TSH i prolaktin luči isti tumor uvek', 'TSH snižava prolaktin', 'Nije potrebno'], e: 'Izlečiv uzrok.' },
    { q: 'Prolaktin od 300 µg/L uz tumor od 1,5 cm najverovatnije znači:', o: ['Makroprolaktinom', 'Efekat peteljke', 'Stres', 'Makroprolaktinemiju'], e: 'Visok prolaktin srazmeran veličini.' },
    { q: 'Zašto hiperprolaktinemija izaziva amenoreju?', o: ['Koči pulsiranje GnRH → LH i FSH padaju', 'Direktno uništava folikule', 'Povećava FSH', 'Povećava testosteron'], e: 'Centralni hipogonadizam.' },
  ],
});
