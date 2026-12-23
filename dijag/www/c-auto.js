/* Sifilis (serologija) + modul Autoimuna dijagnostika */
'use strict';
MODS.push({ id: 'auto', t: 'Autoimuna dijagnostika', ic: '🧷', d: 'ANA (obrasci na HEp-2 ćelijama), ENA, anti-dsDNA, komplement, antifosfolipidna antitela; reumatoidni faktor i anti-CCP; ANCA i anti-GBM; celijakija, autoimuni hepatitis, PBC, autoimuni gastritis – kada antitelo znači bolest, a kada ne' });

/* ================= SIFILIS ================= */
const F_SIF = LINE({ xmax: 104, ymax: 118, ymin: 0, xt: [0, 12, 26, 52, 78, 104], yt: [], xl: 'nedelje od infekcije (čankir ~3., osip ~10. ned.)', yl: 'nivo', al: 'Sifilis: RPR i treponemski testovi', vx: [[60, 'terapija']],
  s: [{ p: [[0, 0], [3, 5], [5, 40], [10, 95], [16, 100], [30, 80], [52, 70], [60, 68], [66, 35], [72, 14], [80, 6], [104, 4]], c: 'b', dots: false, l: 'RPR (aktivnost)', lx: 22, ly: 42, la: 'start' },
    { p: [[0, 0], [2, 10], [4, 50], [8, 90], [16, 100], [52, 100], [104, 97]], c: 'a', l: 'treponemski (doživotno)', lx: 102, ly: 76 }] });
addLesson({
  id: 'l_sif', m: 'ser', ic: '🔬', min: 22,
  t: 'Sifilis: treponemski i netreponemski testovi',
  d: 'Stadijumi bolesti, RPR/VDRL i TPHA/TPPA/CLIA/imunoblot, klasični i obrnuti algoritam, titar i četvorostruki pad, prozona u RPR, serofast stanje, reinfekcija, lažno pozitivni RPR, trudnoća i kongenitalni sifilis',
  uvod: 'Sifilis izaziva <i>Treponema pallidum</i>, bakterija koja se ne može gajiti na podlogama – zato se dijagnoza skoro uvek postavlja <b>serološki</b>. U Evropi, pa i kod nas, sifilis se poslednjih godina ponovo češće javlja. Serologija sifilisa je klasičan primer kombinovanja dva testa: jedan kaže <b>„da li je ikada bilo”</b>, drugi <b>„koliko je bolest sada aktivna”</b>.',
  pre: ['l_serosn'],
  cilj: ['razlikuješ treponemske i netreponemske testove', 'tumačiš sve kombinacije i obrnuti algoritam', 'pratiš titar RPR posle terapije i prepoznaš reinfekciju', 'prepoznaš prozonu i lažno pozitivni RPR', 'znaš zašto se testira svaka trudnica'],
  rel: ['l_serosn', 'l_torch', 'l_hiv', 'l_aps', 'l_servez'],
  steps: [
    { k: 't', h: 'Tok bolesti', b: [
      ['<b>Primarni</b> (3 nedelje posle kontakta, raspon 10–90 dana): bezbolan čankir (ranica) na mestu ulaska, uvećan regionalni limfni čvor; prolazi sam za 3–6 nedelja.', '<b>Sekundarni</b> (6–12 nedelja): osip i na dlanovima i tabanima, kondilomi, uvećani limfni čvorovi, „moljcima izgrižena” ćelavost, ponekad hepatitis (visok ALP!) ili glomerulonefritis. <b>Titar RPR je tada najviši</b>.', '<b>Latentni</b>: bez simptoma, samo serologija; rani latentni < 1 godine, kasni > 1 godine.', '<b>Tercijarni</b> (godinama kasnije): kardiovaskularni (aorta), gume, neurosifilis (može se javiti u bilo kom stadijumu – procena kod specijaliste).'],
      'Sifilis olakšava prenos HIV-a – zato se uz pozitivan sifilis uvek testira HIV (i obrnuto), kao i hepatitisi B i C.'],
      v: F_SIF },
    { k: 't', h: 'Dve vrste testova', b: [
      '<table class="mini"><tr><th></th><th>Treponemski</th><th>Netreponemski</th></tr><tr><td>Primeri</td><td>TPHA, TPPA, ELISA/CLIA, FTA-ABS, imunoblot</td><td>RPR, VDRL</td></tr><tr><td>Šta meri</td><td>antitela na proteine treponeme</td><td>antitela na kardiolipin (lipid oštećenih ćelija i treponeme)</td></tr><tr><td>Posle lečenja</td><td><b>ostaje pozitivan doživotno</b> (~85 %)</td><td><b>pada</b>, često postaje negativan</td></tr><tr><td>Rezultat</td><td>pozitivan/negativan (indeks)</td><td><b>titar</b> (1:1, 1:2, 1:4…)</td></tr><tr><td>Upotreba</td><td>dokaz da je bilo infekcije; skrining (automatizovan)</td><td>aktivnost bolesti, praćenje terapije, reinfekcija</td></tr><tr><td>Lažno pozitivan</td><td>retko (druge treponeme, Borrelia, autoimune)</td><td>trudnoća, autoimune bolesti, <b>antifosfolipidni sindrom</b>, starost, droge i.v., HIV, akutne infekcije</td></tr></table>',
      'Rani primarni sifilis: oba testa mogu biti negativni (prozor 2–4 nedelje); treponemski IgM i ELISA postaju pozitivni ranije od RPR-a.'],
      key: 'Treponemski = ikada (doživotno). RPR = sada (titar prati aktivnost i terapiju).' },
    { k: 't', h: 'Klasični i obrnuti algoritam', b: [
      ['<b>Klasični</b>: RPR (skrining) → ako je pozitivan, treponemski test (potvrda). Mana: propušta vrlo rani i kasni latentni sifilis (RPR negativan), i mnogo je lažno pozitivnih RPR.', '<b>Obrnuti</b> (danas najčešći, automatizovan): <b>treponemski ELISA/CLIA</b> → ako je pozitivan, <b>RPR sa titrom</b> → ako je RPR negativan, <b>drugi treponemski test</b> (TPPA) da se razreši.'],
      '<table class="mini"><tr><th>Treponemski (CLIA)</th><th>RPR</th><th>TPPA</th><th>Tumačenje</th></tr><tr><td>−</td><td></td><td></td><td>nema sifilisa (ili vrlo rano – ponoviti za 2–4 ned. ako je bilo rizika)</td></tr><tr><td>+</td><td>+</td><td></td><td>aktivan ili nedavno lečen sifilis</td></tr><tr><td>+</td><td>−</td><td>+</td><td>ranije lečen sifilis, kasni latentni neločen, ili vrlo rani – anamneza lečenja!</td></tr><tr><td>+</td><td>−</td><td>−</td><td>verovatno lažno pozitivan prvi treponemski test</td></tr></table>'],
      key: 'Obrnuti algoritam: CLIA+ RPR− → TPPA i anamneza: lečen ranije ili kasni latentni.' },
    { k: 't', h: 'Titar: pratiti razblaženja, ne „pozitivno”', b: [
      ['Titar 1:32 znači da je uzorak još pozitivan razblažen 32 puta. Promena za <b>jedno razblaženje</b> (1:16 ↔ 1:32) je u granicama greške; značajna je promena za <b>4 puta</b> (dva razblaženja, npr. 1:32 → 1:8).', '<b>Uspešna terapija</b> (penicilin): pad RPR ≥ 4 puta za <b>6–12 meseci</b> (rani sifilis), za kasni sporije; kontrole na 3, 6, 12 (i 24) meseca, <b>istim testom</b> (RPR i VDRL se ne porede).', '<b>Neuspeh ili reinfekcija</b>: porast titra ≥ 4 puta, ili izostanak pada.', '<b>Serofast</b>: titar padne, ali ostane nisko pozitivan (1:1–1:4) trajno, bez znakova bolesti – češće kod starijih, kasnog sifilisa i HIV-a; ne znači nužno neuspeh.', 'Jariš-Hercheimerova reakcija (groznica nekoliko sati posle prve doze penicilina) – očekivana, nije alergija.'] ],
      key: 'Značajna promena = 4 puta (2 razblaženja). Pad ≥ 4× za 6–12 meseci = uspeh.' },
    { k: 't', h: 'Zamke', b: [
      ['<b>Prozona u RPR</b> – isti princip kao hook efekat: u sekundarnom sifilisu (i trudnoći, HIV-u) ogromna količina antitela sprečava formiranje vidljive aglutinacije → nerazblažen uzorak izgleda <b>negativan</b>. Rešenje: testirati i razblažen uzorak.', '<b>Lažno pozitivan RPR</b> (treponemski negativan): kod mlade žene sa pobačajima ili trombozom → <b>antifosfolipidna antitela</b> (lupus antikoagulans, antikardiolipinska). Kod starijih, u trudnoći, autoimunim bolestima, akutnim infekcijama – obično nizak titar (≤ 1:8).', '<b>Lažno pozitivan treponemski test</b>: Lajmska bolest (Borrelia), druge treponeme (endemske), autoimunost – drugi treponemski test razrešava.', 'Kod <b>HIV-a</b> titrovi mogu biti neobično visoki ili, retko, nalazi kasne.'] ],
      key: 'Sekundarni sifilis + negativan nerazblažen RPR → prozona. Samo RPR+ → misli na APS.' },
    { k: 't', h: 'Trudnoća i novorođenče', b: [
      ['Treponema prolazi placentu u <b>svakom stadijumu trudnoće</b>; neločen sifilis majke vodi do mrtvorođenja, prevremenog porođaja ili kongenitalnog sifilisa (hepatosplenomegalija, osip, „njuškanje”, promene kostiju, kasnije zubi, gluvoća). Lečenje penicilinom bar 4 nedelje pre porođaja gotovo uvek sprečava prenos.', 'Testira se <b>svaka trudnica</b> na prvom pregledu; kod rizika ponovo u 28. nedelji i pri porođaju.', 'Novorođenče: majčina IgG antitela (treponemska i RPR) prolaze placentu. Infekciju deteta sugeriše <b>RPR deteta ≥ 4 puta viši od majčinog</b> (uzorci uzeti istovremeno, isti test), pozitivan treponemski <b>IgM</b>, ili klinički znaci. Kod neinficiranog deteta pasivni RPR nestaje za ~6 meseci, treponemska antitela za ~12–18 meseci.'] ] },
    { k: 'case', h: 'Slučaj: osip na dlanovima', b: 'Muškarac 29 godina, 2 nedelje osip po trupu, dlanovima i tabanima, ne svrbi. Uvećani limfni čvorovi. Pre 2 meseca imao bezbolnu ranicu koja je prošla sama.',
      lab: [['Treponemski CLIA', 'pozitivan (indeks 38)', '', '< 1,0', 'h'], ['RPR nerazblažen', 'slabo pozitivan / nejasan', '', '', ''], ['RPR razblaženja', 'pozitivan do 1:128', '', '', 'h'], ['ALP', '310', 'U/L', '40–130', 'h'], ['HIV 4. gen.', 'negativan', '', '', '']],
      qs: [
        { q: 'Dijagnoza i značaj nerazblaženog RPR-a?', o: ['Sekundarni sifilis; nerazblažen RPR je slabo pozitivan zbog prozone – razblaženja otkrivaju visok titar', 'Stari lečen sifilis', 'Lažno pozitivan RPR', 'Lajmska bolest'], e: 'Ogroman višak antitela kod sekundarnog sifilisa. ALP povišen zbog sifilitičnog hepatitisa.' },
        { q: 'Kako pratiti terapiju?', o: ['RPR istom metodom na 3, 6 i 12 meseci; očekuje se pad ≥ 4 puta (npr. ≤ 1:32 za 6–12 meseci); HIV ponoviti posle prozora', 'Treponemski test treba da postane negativan', 'Kontrola nije potrebna', 'RPR na 1 nedelju'], e: 'Treponemski test ostaje pozitivan doživotno.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Posle izlečenja sifilisa TPHA postaje negativan.', false, 'Ostaje pozitivan doživotno kod većine.'],
      ['Promena RPR sa 1:16 na 1:8 je značajan pad.', false, 'Jedno razblaženje je u granicama greške; potreban je pad 4 puta.'],
      ['RPR pozitivan, treponemski negativan kod žene sa pobačajima – misliti na antifosfolipidni sindrom.', true, 'Kardiolipinska antitela.'],
      ['Kod sekundarnog sifilisa nerazblažen RPR može biti lažno negativan.', true, 'Prozona.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi serologije; TORCH; HIV; antifosfolipidni sindrom (autoimuna dijagnostika); vežbaonica.', to: ['l_serosn', 'l_torch', 'l_hiv', 'l_aps', 'l_servez'] },
    { k: 'sum', pts: ['Treponemski (TPHA/TPPA/CLIA) = ikada, doživotno; RPR/VDRL = aktivnost, titar.', 'Obrnuti algoritam: CLIA → RPR → TPPA ako se ne slažu.', 'Značajna promena titra = 4 puta; uspeh = pad ≥ 4× za 6–12 meseci; isti test.', 'Prozona kod sekundarnog sifilisa → razblaženje.', 'Samo RPR+ → APS, trudnoća, autoimunost.', 'Svaka trudnica; novorođenče: RPR ≥ 4× od majčinog, IgM.', 'Uz sifilis uvek HIV, HBV, HCV.'] },
  ],
  test: [
    { q: 'Test koji prati odgovor na terapiju sifilisa:', o: ['RPR (titar)', 'TPPA', 'CLIA', 'Imunoblot'], e: 'Netreponemski.' },
    { q: 'CLIA+, RPR−, TPPA+, lečen pre 10 godina:', o: ['Ranije lečen sifilis – bez terapije', 'Aktivan sifilis', 'Lažno pozitivno', 'Reinfekcija'], e: 'Treponemska antitela doživotno.' },
    { q: 'RPR 1:8 → 1:64 godinu dana posle uspešnog lečenja:', o: ['Reinfekcija (ili neuspeh)', 'Serofast', 'Normalno', 'Prozona'], e: 'Porast 8 puta.' },
    { q: 'Prozona se rešava:', o: ['Razblaženjem uzorka', 'Zagrevanjem', 'Ponavljanjem sutra', 'PEG-om'], e: 'Kao hook efekat.' },
  ],
});

/* ================= ANA ================= */
const dots = (cx, cy, r, n, rr, cls, seed) => { let s = seed, o = ''; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; for (let i = 0; i < n; i++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r; o += `<circle cx="${(cx + d * Math.cos(a)).toFixed(1)}" cy="${(cy + d * Math.sin(a)).toFixed(1)}" r="${rr}" fill="#9ef59e"/>`; } return o; };
const CELL = (x, nuc, cyto, title, sub, mit) => `<g><rect x="${x}" y="4" width="62" height="150" rx="8" fill="#0b160d"/><circle cx="${x + 31}" cy="44" r="26" fill="${cyto || '#16301a'}"/><circle cx="${x + 31}" cy="44" r="18" fill="#1e3d22"/>${nuc(x + 31, 44)}${mit ? `<ellipse cx="${x + 31}" cy="104" rx="16" ry="9" fill="#16301a"/><rect x="${x + 19}" y="101" width="24" height="6" rx="3" fill="${mit}"/>` : `<ellipse cx="${x + 31}" cy="104" rx="16" ry="9" fill="#16301a"/>`}<text x="${x + 31}" y="138" text-anchor="middle" class="sm b" fill="#fff" style="fill:#fff">${title}</text><text x="${x + 31}" y="150" text-anchor="middle" class="sm" style="fill:#cfc">${sub}</text></g>`;
const SVG_ANA = `<svg viewBox="0 0 330 160" role="img" aria-label="Obrasci ANA na HEp-2 ćelijama">
${CELL(2, (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="18" fill="#7de07d"/>`, '', 'homogen', 'dsDNA', '#9ef59e')}
${CELL(67, (cx, cy) => dots(cx, cy, 16, 90, 1.3, '', 7), '', 'zrnast', 'Ro, Sm', '#1e3d22')}
${CELL(132, (cx, cy) => dots(cx, cy, 16, 40, 1.6, '', 3), '', 'centrom.', 'CENP-B', '#1e3d22').replace('</g>', `${dots(163, 104, 10, 14, 1.4, '', 5)}</g>`)}
${CELL(197, (cx, cy) => `<circle cx="${cx - 6}" cy="${cy - 4}" r="5" fill="#9ef59e"/><circle cx="${cx + 7}" cy="${cy + 5}" r="4" fill="#9ef59e"/><circle cx="${cx + 4}" cy="${cy - 9}" r="3" fill="#9ef59e"/>`, '', 'nukleol.', 'Scl-70', '#1e3d22')}
${CELL(262, (cx, cy) => dots(cx, cy, 17, 160, 0.9, '', 11), '', 'DFS70', 'zdravi', '#7de07d')}
<text x="165" y="158" text-anchor="middle" class="sm" style="fill:#888"> </text></svg>`;
const F_ANAT = LINE({ xmin: 0, xmax: 5, ymax: 35, ymin: 0, xt: [], yt: [5, 10, 15, 20, 25, 30], xl: 'titar ANA', yl: '% zdravih', al: 'Koliko zdravih ima pozitivan ANA',
  s: [{ p: [[0.5, 30], [1.5, 13], [2.5, 5], [3.5, 2.5], [4.5, 1]], c: 'a', dots: true, l: 'zdrave osobe (približno)', lx: 2.2, ly: 22, la: 'start' }].concat([[0.5, 30, '1:80'], [1.5, 13, '1:160'], [2.5, 5, '1:320'], [3.5, 2.5, '1:640'], [4.5, 1, '1:1280']].map(([x, y, t]) => ({ p: [[x, y]], c: 'a', l: t, lx: x > 4 ? x + 0.1 : x + 0.08, ly: x > 4 ? 3 : x > 3 ? 7 : y + 2, la: x > 4 ? 'end' : 'start' }))) });
addLesson({
  id: 'l_ana', m: 'auto', ic: '🟩', min: 26,
  t: 'ANA, ENA i anti-dsDNA: lupus i srodne bolesti',
  d: 'Indirektna imunofluorescencija na HEp-2 ćelijama, titar i obrasci (homogen, granularan, centromerni, nukleolarni, DFS70, citoplazmatski), ENA panel (Ro, La, Sm, RNP, Scl-70, Jo-1, CENP-B), anti-dsDNA, komplement C3/C4, lekovima izazvan lupus, neonatalni lupus',
  uvod: '<b>Antinuklearna antitela (ANA)</b> su antitela na delove sopstvenog jedra. Nalaze se kod skoro svih bolesnika sa lupusom – ali i kod <b>velikog broja zdravih ljudi</b>. ANA je zato odličan test za <b>isključivanje</b> sistemske autoimune bolesti (negativan ANA praktično isključuje lupus), a loš test za njeno <b>dokazivanje</b>. Ključ tumačenja: titar, obrazac, kliničko pitanje i ciljana specifična antitela.',
  pre: [],
  cilj: ['objasniš kako se radi i čita ANA na HEp-2 ćelijama', 'tumačiš titar i znaš koliko zdravih je ANA pozitivno', 'povežeš obrasce sa specifičnim antitelima i bolestima', 'koristiš ENA, anti-dsDNA i komplement', 'prepoznaš lekovima izazvan i neonatalni lupus'],
  rel: ['l_aps', 'l_raf', 'l_anca', 'l_autvez', 'l_elfo'],
  steps: [
    { k: 't', h: 'Kako se radi ANA', b: [
      ['Referentna metoda je <b>indirektna imunofluorescencija (IIF)</b> na <b>HEp-2 ćelijama</b> (ćelije karcinoma larinksa – velika jedra, mnogo antigena, ćelije u deobi). Serum pacijenta se razblaži (obično od 1:80 ili 1:160), nanese na ćelije, a vezana antitela se obeleže fluorescentnim antitelom protiv humanog IgG.', 'Čita se <b>titar</b> (najveće razblaženje koje još svetli) i <b>obrazac</b> svetljenja – i u jedrima ćelija u mirovanju i u <b>ćelijama u deobi</b> (metafazne hromozomske ploče).', 'Automatizovani ELISA/CLIA „ANA skrining” testovi sadrže samo određene antigene i mogu propustiti neka antitela – IIF ostaje zlatni standard.', 'Obrasci su standardizovani međunarodnom nomenklaturom (ICAP, oznake AC-1, AC-2…).'] ] },
    { k: 't', h: 'Titar i zdravi ljudi', b: [
      ['Pri razblaženju 1:80 ANA je pozitivan kod <b>~15–30 %</b> zdravih (više kod žena i starijih); pri 1:160 kod ~5–13 %; pri 1:320 kod ~3–5 %.', 'Pozitivan ANA se javlja i kod infekcija (EBV, HCV, HIV), maligniteta, autoimunih bolesti štitaste i jetre, kod rođaka bolesnika, i tokom terapije nekim lekovima.', 'Zato: <b>ANA se radi samo kod kliničke sumnje</b> (artritis, osip na suncu, Rejnoov fenomen, serozitis, citopenije, proteinurija…), a ne kod nespecifičnog umora ili bolova.', 'Negativan ANA (IIF) ima veliku negativnu prediktivnu vrednost za lupus (> 95 %); izuzetak su retki pacijenti sa izolovanim anti-Ro ili anti-Jo-1 (citoplazmatski obrazac!).', 'Titar ANA <b>ne prati aktivnost bolesti</b> i ne treba ga ponavljati kad je jednom pozitivan.'] ],
      v: F_ANAT,
      key: 'ANA 1:80 ima ~1 od 5 zdravih. Negativan ANA isključuje lupus; pozitivan ga ne dokazuje.' },
    { k: 't', h: 'Obrasci i šta znače', b: [
      '<table class="mini"><tr><th>Obrazac</th><th>Antitela</th><th>Povezanost</th></tr><tr><td><b>homogen</b> (difuzan, metafaza svetli)</td><td>dsDNA, nukleozomi, histoni</td><td>SLE, lekovima izazvan lupus</td></tr><tr><td><b>granularan</b> (sitno/krupno zrnast)</td><td>Ro/SSA, La/SSB, Sm, U1-RNP</td><td>Sjögren, SLE, MCTD</td></tr><tr><td><b>centromerni</b> (40–60 jasnih tačaka, i na hromozomima)</td><td>CENP-B</td><td>ograničena sistemska skleroza (CREST), PBC</td></tr><tr><td><b>nukleolarni</b></td><td>Scl-70 (topoizomeraza, + difuzni), PM-Scl, RNA-polimeraza III</td><td>sistemska skleroza</td></tr><tr><td><b>DFS70</b> (gusto sitno zrnast, metafaza svetli)</td><td>DFS70/LEDGF</td><td><b>često kod zdravih</b> – izolovan DFS70 govori protiv sistemske bolesti</td></tr><tr><td><b>citoplazmatski</b></td><td>Jo-1 i druge sintetaze, ribozomski P, AMA (mitohondrije)</td><td>miozitis, SLE, PBC</td></tr></table>'],
      v: SVG_ANA,
      key: 'Homogen → dsDNA (SLE). Centromerni → CREST. DFS70 sam → najčešće zdrav.' },
    { k: 't', h: 'Specifična antitela (ENA, dsDNA)', b: [
      ['<b>Anti-dsDNA</b>: visoko specifično za SLE (~95 %); <b>titar prati aktivnost</b>, posebno lupus nefritis. Metode: Crithidia luciliae IIF (specifična), Farr, ELISA/CLIA (osetljivije, manje specifične).', '<b>Anti-Sm</b>: vrlo specifično za SLE, ali prisutno samo kod ~10–30 %.', '<b>Anti-U1-RNP</b>: visok titar – mešovita bolest vezivnog tkiva (MCTD).', '<b>Anti-Ro/SSA i anti-La/SSB</b>: Sjögrenov sindrom, SLE (fotosenzitivnost), subakutni kožni lupus. <b>U trudnoći</b>: prelaze placentu → <b>neonatalni lupus</b> i <b>kongenitalni srčani blok</b> (~1–2 %) – praćenje srčanog ritma ploda od 16. do 26. nedelje.', '<b>Anti-Scl-70</b>: difuzna sistemska skleroza, plućna fibroza. <b>Anti-centromerna</b>: ograničena forma, plućna hipertenzija. <b>Anti-RNA-polimeraza III</b>: bubrežna kriza, malignitet.', '<b>Anti-Jo-1</b> (i druge sintetaze): miozitis + intersticijska bolest pluća + artritis („mehaničarske ruke”) – CK ↑.', '<b>Anti-histonska</b>: lekovima izazvan lupus.'],
      '<b>Komplement C3 i C4</b>: imunski kompleksi kod aktivnog SLE troše komplement → <b>nizak C3/C4</b> uz porast anti-dsDNA = aktivnost (naročito nefritis). Urođeni manjak C4 ili C2 predisponira lupus.'],
      key: 'dsDNA i C3/C4 prate aktivnost SLE. Ro/SSA u trudnoći → srčani blok ploda.' },
    { k: 't', h: 'Lupus u laboratoriji', b: [
      ['<b>Krvna slika</b>: leukopenija/limfopenija, autoimuna hemolitička anemija (DAT+), trombocitopenija.', '<b>SE visoka, CRP često normalan</b> (!) – CRP visok kod lupusa ukazuje na infekciju ili serozitis/artritis.', '<b>Urin</b>: proteinurija (UPCR > 50 mg/mmol), eritrocitni cilindri, dismorfni eritrociti – lupus nefritis.', 'Poliklonska hipergamaglobulinemija na elektroforezi.', '<b>Antifosfolipidna antitela</b> kod ~30–40 % – posebna lekcija.', '<b>Lekovima izazvan lupus</b> (hidralazin, prokainamid, izoniazid, minociklin, anti-TNF): ANA homogen, <b>anti-histonska +</b>, anti-dsDNA obično negativna (izuzetak anti-TNF), komplement normalan, bez nefritisa; prolazi posle prekida leka.'] ],
      key: 'Aktivni SLE: citopenije, SE ↑ a CRP normalan, C3/C4 ↓, dsDNA ↑, proteinurija.' },
    { k: 'case', h: 'Slučaj: osip i bolni zglobovi', b: 'Žena 26 godina, 2 meseca bol i otok malih zglobova šaka, osip na obrazima posle sunčanja, ranice u ustima. Pre nedelju dana otoci nogu.',
      lab: [['ANA (IIF HEp-2)', '1:1280, homogen', '', '< 1:80', 'h'], ['anti-dsDNA', '310', 'IU/mL', '< 10', 'h'], ['anti-Sm', 'pozitivan', '', '', 'h'], ['C3 / C4', '0,48 / 0,04', 'g/L', '0,9–1,8 / 0,1–0,4', 'l'], ['Leukociti / limfociti', '3,1 / 0,6', '× 10⁹/L', '', 'l'], ['SE / CRP', '68 / 4', 'mm/h / mg/L', '', ''], ['UPCR', '240', 'mg/mmol', '< 15', 'h'], ['Urin sediment', 'dismorfni eritrociti, eritrocitni cilindri', '', '', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Sistemski eritemski lupus sa lupus nefritisom', 'Reumatoidni artritis', 'Lekovima izazvan lupus', 'Sjögrenov sindrom'], e: 'Visok ANA homogen, anti-dsDNA i anti-Sm, nizak komplement, limfopenija, nefritički sediment i proteinurija – potrebna biopsija bubrega i hitna terapija.' },
        { q: 'Zašto je CRP normalan uprkos aktivnoj bolesti?', o: ['U SLE interferon tip I koči sintezu CRP u jetri; visok CRP kod lupusa traži infekciju ili serozitis', 'Laboratorijska greška', 'Bolest nije aktivna', 'Zbog bubrega'], e: 'Diskordanca SE (visoka) i CRP (normalan) je tipična za aktivni SLE.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Pozitivan ANA 1:80 kod umorne žene bez drugih znakova dokazuje autoimunu bolest.', false, '~15–30 % zdravih ima ANA 1:80.'],
      ['Titar ANA se koristi za praćenje aktivnosti lupusa.', false, 'Prate se anti-dsDNA, C3/C4, urin i klinika.'],
      ['Izolovan DFS70 obrazac govori protiv sistemske autoimune bolesti.', true, 'Čest kod zdravih.'],
      ['Anti-Ro/SSA u trudnoći mogu izazvati srčani blok ploda.', true, 'Prolaze placentu i oštećuju sprovodni sistem.'],
      ['Anti-histonska antitela su tipična za lekovima izazvan lupus.', true, 'Hidralazin, prokainamid, izoniazid.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Antifosfolipidni sindrom; reumatoidni artritis; vaskulitisi; elektroforeza proteina; vežbaonica.', to: ['l_aps', 'l_raf', 'l_anca', 'l_elfo', 'l_autvez'] },
    { k: 'sum', pts: ['ANA IIF na HEp-2: titar + obrazac; samo kod kliničke sumnje.', '1:80 kod ~15–30 % zdravih; negativan ANA isključuje SLE.', 'Homogen → dsDNA; granularan → Ro/La/Sm/RNP; centromerni → CREST; nukleolarni → skleroza; DFS70 → često zdravi; citoplazmatski → Jo-1, AMA.', 'dsDNA i C3/C4 prate aktivnost; Sm vrlo specifičan.', 'Ro/SSA u trudnoći → srčani blok ploda.', 'SLE: SE ↑, CRP N, citopenije, nefritis; lekovima izazvan: anti-histon.'] },
  ],
  test: [
    { q: 'Antitelo koje prati aktivnost lupus nefritisa:', o: ['anti-dsDNA (uz C3/C4)', 'ANA titar', 'anti-Ro', 'anti-centromerna'], e: 'Uz komplement.' },
    { q: 'Centromerni obrazac ANA:', o: ['Ograničena sistemska skleroza (CREST)', 'SLE', 'Miozitis', 'Zdravi'], e: 'CENP-B.' },
    { q: 'Najveća vrednost negativnog ANA:', o: ['Praktično isključuje SLE', 'Isključuje reumatoidni artritis', 'Isključuje sve autoimune bolesti', 'Nema vrednosti'], e: 'Visoka NPV.' },
    { q: 'Lupus izazvan hidralazinom:', o: ['Anti-histonska +, dsDNA −, komplement normalan', 'dsDNA visok, C3 nizak', 'Anti-Sm +', 'ANA negativan'], e: 'Prolazi posle prekida.' },
    { q: 'Aktivni SLE, CRP 120 mg/L:', o: ['Tražiti infekciju (ili serozitis)', 'Tipično za lupus', 'Laboratorijska greška', 'Lekovima izazvan lupus'], e: 'CRP je u SLE obično nizak.' },
  ],
});

/* ================= APS ================= */
addLesson({
  id: 'l_aps', m: 'auto', ic: '🩸', min: 18,
  t: 'Antifosfolipidni sindrom',
  d: 'Lupus antikoagulans (dRVVT, aPTT), antikardiolipinska i anti-β2-glikoprotein I antitela, potvrda posle 12 nedelja, trostruka pozitivnost, zamke testiranja na antikoagulantnoj terapiji, lažno pozitivan RPR',
  uvod: 'Antifosfolipidni sindrom (APS) je autoimuna bolest u kojoj antitela na fosfolipid-vezujuće proteine izazivaju <b>tromboze</b> (venske, arterijske) i <b>komplikacije trudnoće</b> (ponavljani rani pobačaji, kasni gubitak ploda, preeklampsija). Paradoks: u epruveti se ponaša kao „antikoagulans” (produžava aPTT), a u telu izaziva zgrušavanje.',
  pre: ['l_koag', 'l_ana'],
  cilj: ['objasniš paradoks lupus antikoagulansa', 'navedeš tri laboratorijska kriterijuma', 'znaš zašto se potvrđuje posle 12 nedelja', 'prepoznaš zamke testiranja na antikoagulansima'],
  rel: ['l_ana', 'l_koag', 'l_sif', 'l_autvez'],
  steps: [
    { k: 't', h: 'Tri testa', b: [
      ['<b>Lupus antikoagulans (LA)</b> – funkcionalni test: antitela vežu fosfolipide u reagensu i <b>produžavaju</b> fosfolipid-zavisna vremena koagulacije (aPTT, <b>dRVVT</b> – razblaženo vreme otrova Russell-ove zmije). Dokazuje se u koracima: (1) produženo vreme, (2) ne koriguje se mešanjem sa normalnom plazmom (inhibitor, a ne manjak faktora), (3) koriguje se dodatkom viška fosfolipida (potvrda da zavisi od fosfolipida). <b>LA je najjači prediktor tromboze</b>.', '<b>Antikardiolipinska antitela</b> (aCL IgG/IgM) – ELISA/CLIA; značajan srednji/visok titar (> 40 GPL/MPL ili > 99. percentil).', '<b>Anti-β2-glikoprotein I</b> (IgG/IgM) – specifičnija.'],
      'Dijagnoza: klinički događaj + bar jedan test pozitivan <b>dva puta u razmaku od najmanje 12 nedelja</b> (prolazna antitela su česta posle infekcija i lekova). <b>Trostruka pozitivnost</b> (LA + aCL + anti-β2GPI) nosi najveći rizik tromboze i ponovnih događaja.'],
      key: 'LA (dRVVT) + aCL + anti-β2GPI; ponoviti posle 12 nedelja. Trostruko pozitivan = najveći rizik.' },
    { k: 't', h: 'Zamke testiranja', b: [
      ['<b>Antikoagulansi ometaju LA</b>: heparin (većina reagenasa ga neutrališe do određene koncentracije), <b>direktni oralni antikoagulansi</b> (rivaroksaban, apiksaban, dabigatran) daju <b>lažno pozitivan</b> LA; varfarin produžava sva vremena. Testirati pre početka terapije ili uz vremensku pauzu/neutralizaciju DOAK-a; aCL i anti-β2GPI (imunotestovi) nisu pogođeni.', '<b>Akutna tromboza i upala</b>: visok FVIII i CRP mogu maskirati ili lažno dati LA – bolje testirati kasnije.', 'Kod APS-a se <b>ne preporučuju DOAK</b> (naročito kod trostruke pozitivnosti i arterijskih tromboza) – varfarin; kod APS-a INR može biti nepouzdan sa nekim reagensima (LA produžava PT).', 'APS antitela daju <b>lažno pozitivan RPR</b> (kardiolipin) – žena sa pobačajima i RPR+/treponemski− → testirati APS.', 'Izolovano produžen aPTT bez krvarenja i bez lekova → misliti na LA (ili manjak FXII) – ne na sklonost krvarenju.'] ],
      key: 'DOAK → lažno pozitivan LA. Izolovano dug aPTT bez krvarenja → LA. RPR+ / TPHA− → APS.' },
    { k: 'case', h: 'Slučaj: tromboza i dug aPTT', b: 'Žena 33 godine, duboka venska tromboza, ranije dva rana spontana pobačaja. Testirano pre uvođenja antikoagulantne terapije, ponovljeno posle 14 nedelja.',
      lab: [['aPTT', '52', 's', '25–36', 'h'], ['aPTT 1:1 sa normalnom plazmom', '48', 's', '', 'h'], ['dRVVT odnos (screen/confirm)', '1,7', '', '< 1,2', 'h'], ['aCL IgG', '86', 'GPL', '< 20', 'h'], ['anti-β2GPI IgG', '72', 'U/mL', '< 20', 'h'], ['RPR', '1:2', '', '', 'h'], ['TPPA', 'negativan', '', '', '']],
      qs: [
        { q: 'Dijagnoza?', o: ['Antifosfolipidni sindrom (trostruka pozitivnost, potvrđen posle 12 nedelja)', 'Manjak faktora VIII', 'Sifilis', 'Hemofilija'], e: 'Mešanje ne koriguje aPTT (inhibitor); dRVVT potvrda; visoka aCL i anti-β2GPI; RPR lažno pozitivan.' },
        { q: 'Antikoagulacija?', o: ['Varfarin (ne DOAK kod trostruke pozitivnosti); u trudnoći niskomolekularni heparin + aspirin', 'Rivaroksaban', 'Bez terapije', 'Samo aspirin'], e: 'DOAK su kod visokorizičnog APS-a povezani sa više arterijskih tromboza.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Lupus antikoagulans povećava rizik krvarenja.', false, 'Paradoks: produžava vreme u epruveti, a u telu izaziva tromboze.'],
      ['APS se potvrđuje ponovljenim testom posle najmanje 12 nedelja.', true, 'Prolazna antitela su česta.'],
      ['Rivaroksaban može dati lažno pozitivan lupus antikoagulans.', true, 'Koči FXa u testu.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'ANA i lupus; koagulacija; sifilis (lažni RPR); vežbaonica.', to: ['l_ana', 'l_koag', 'l_sif', 'l_autvez'] },
    { k: 'sum', pts: ['APS: tromboze + komplikacije trudnoće + antitela.', 'LA (dRVVT, mešanje ne koriguje, fosfolipid koriguje), aCL, anti-β2GPI.', 'Ponoviti posle ≥ 12 nedelja; trostruka pozitivnost = najveći rizik.', 'DOAK/heparin/varfarin ometaju LA; akutna faza takođe.', 'Lažno pozitivan RPR; izolovano dug aPTT bez krvarenja.'] },
  ],
  test: [
    { q: 'aPTT produžen, ne koriguje se mešanjem, koriguje se viškom fosfolipida:', o: ['Lupus antikoagulans', 'Manjak FVIII', 'Manjak FXII', 'Heparin – sigurno'], e: 'Fosfolipid-zavisni inhibitor.' },
    { q: 'Najjači laboratorijski prediktor tromboze kod APS-a:', o: ['Lupus antikoagulans (posebno uz trostruku pozitivnost)', 'aCL IgM nizak titar', 'ANA', 'D-dimer'], e: 'LA.' },
    { q: 'Kada potvrditi APS?', o: ['Posle ≥ 12 nedelja', 'Sutradan', 'Posle 1 nedelje', 'Nije potrebno'], e: 'Prolazna antitela.' },
  ],
});

/* ================= RF, anti-CCP ================= */
addLesson({
  id: 'l_raf', m: 'auto', ic: '✋', min: 16,
  t: 'Reumatoidni faktor i anti-CCP',
  d: 'Šta je RF i zašto je čest kod zdravih i u infekcijama, anti-CCP (ACPA) – specifičnost, prognoza, seronegativni artritis, SE i CRP, RF kao interferencija u imunotestovima, krioglobulinemija',
  uvod: 'Kod osobe sa otečenim zglobovima šaka laboratorija pomaže da se potvrdi <b>reumatoidni artritis (RA)</b> i proceni prognoza. Dva testa dominiraju: stari, nespecifični <b>reumatoidni faktor</b> i noviji, vrlo specifični <b>anti-CCP</b>. Ali: RA je pre svega <b>klinička dijagnoza</b> – ~20–30 % bolesnika je seronegativno.',
  pre: ['l_ana'],
  cilj: ['razlikuješ RF i anti-CCP po specifičnosti', 'nabrojiš uzroke pozitivnog RF bez RA', 'koristiš SE/CRP u proceni aktivnosti', 'prepoznaš RF kao uzrok lažnih rezultata'],
  rel: ['l_ana', 'l_anca', 'l_elfo', 'l_autvez'],
  steps: [
    { k: 't', h: 'RF i anti-CCP', b: [
      ['<b>Reumatoidni faktor (RF)</b> je antitelo (najčešće IgM) usmereno protiv Fc dela sopstvenog IgG. Osetljivost za RA ~70 %, ali <b>specifičnost samo ~80–85 %</b>: pozitivan kod ~5 % zdravih mlađih i do 10–25 % starijih od 65 godina, kod <b>Sjögrenovog sindroma</b> (~70–90 %), <b>krioglobulinemije (HCV!)</b>, SLE, infektivnog endokarditisa, tuberkuloze, hronične bolesti jetre i pluća, sarkoidoze.', '<b>Anti-CCP</b> (antitela na ciklične citrulinisane peptide, ACPA): osetljivost ~60–70 %, <b>specifičnost ~95–98 %</b>. Citrulinacija proteina u upaljenoj sinoviji (i plućima pušača) je ključni događaj u RA.', 'Oba mogu postojati <b>godinama pre</b> početka artritisa.', '<b>Visok titar i oba pozitivna</b> = erozivniji, teži tok – raniji početak agresivne terapije.'],
      'Kriterijumi klasifikacije (ACR/EULAR) boduju: broj zahvaćenih zglobova, serologiju (nisko/visoko pozitivan RF ili anti-CCP; visoko = > 3× gornje granice), SE/CRP i trajanje > 6 nedelja.'],
      key: 'Anti-CCP specifičan (~95 %), RF nije (starost, Sjögren, HCV, endokarditis). Oba visoka = teža bolest.' },
    { k: 't', h: 'Aktivnost i druge veze', b: [
      ['<b>SE i CRP</b> prate aktivnost RA i ulaze u skorove aktivnosti (DAS28); anemija hronične bolesti, trombocitoza kod aktivne bolesti.', 'RF i anti-CCP se <b>ne ponavljaju</b> za praćenje.', 'Praćenje terapije: <b>metotreksat</b> – KKS, ALT, kreatinin (izlučuje se bubregom) na 1–3 meseca; <b>leflunomid</b> – ALT; <b>biološki lekovi</b> – pre početka HBV (HBsAg, anti-HBc), HCV, HIV, test na tuberkulozu.', '<b>RF kao interferencija</b>: IgM RF premošćuje antitela u imunotestovima (slično heterofilnim antitelima) → lažno visoki hormoni, troponin, tumorski markeri; lažno pozitivni IgM serološki testovi (rubela, toksoplazma, CMV).', '<b>Krioglobulinemija</b>: RF aktivnost + nizak C4, vaskulitis, glomerulonefritis, najčešće uz HCV – uzorak se mora držati na 37 °C do odvajanja seruma.', '<b>Feltijev sindrom</b>: dugotrajni seropozitivni RA + splenomegalija + neutropenija.'] ],
      key: 'RF lažno podiže imunotestove i IgM serologiju. Pre bioloških lekova – HBV, HCV, HIV, TB.' },
    { k: 'case', h: 'Slučaj: pozitivan RF kod starijeg muškarca', b: 'Muškarac 74 godine, bolovi u kolenima i leđima pri hodu, jutarnja ukočenost 10 minuta, bez otoka zglobova šaka.',
      lab: [['RF', '28', 'IU/mL', '< 14', 'h'], ['anti-CCP', '< 7', 'U/mL', '< 17', ''], ['CRP', '3', 'mg/L', '< 5', ''], ['SE', '22', 'mm/h', '< 30 (za uzrast)', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Nisko pozitivan RF je čest u starosti; klinička slika odgovara osteoartrozi – nema dokaza za RA', 'Reumatoidni artritis', 'Sjögrenov sindrom', 'Treba odmah metotreksat'], e: 'Mehanički bol, kratka ukočenost, bez sinovitisa, anti-CCP i CRP negativni.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Pozitivan RF dokazuje reumatoidni artritis.', false, 'Čest kod starijih, Sjögrena, HCV, endokarditisa.'],
      ['Anti-CCP je specifičniji od RF za RA.', true, '~95–98 %.'],
      ['Negativni RF i anti-CCP isključuju RA.', false, '20–30 % je seronegativno.'],
      ['RF može lažno povećati rezultate imunotestova.', true, 'Premošćuje antitela u testu.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'ANA; vaskulitisi; elektroforeza; hepatitis C; vežbaonica.', to: ['l_ana', 'l_anca', 'l_elfo', 'l_hav', 'l_autvez'] },
    { k: 'sum', pts: ['RF: osetljiv, malo specifičan (starost, Sjögren, HCV/krioglobulini, endokarditis).', 'Anti-CCP: ~95–98 % specifičan, prognostički; može prethoditi bolesti.', 'RA je klinička dijagnoza; 20–30 % seronegativno.', 'Aktivnost: SE, CRP; serologija se ne ponavlja.', 'RF – interferencija u imunotestovima i IgM serologiji.'] },
  ],
  test: [
    { q: 'Najspecifičniji test za RA:', o: ['Anti-CCP', 'RF', 'ANA', 'CRP'], e: 'ACPA.' },
    { q: 'RF pozitivan, krioglobulini, nizak C4, purpura:', o: ['Krioglobulinemija – proveriti HCV', 'RA', 'SLE', 'Normalno'], e: 'HCV je najčešći uzrok.' },
    { q: 'Praćenje aktivnosti RA:', o: ['SE i CRP (klinički skor)', 'RF svakog meseca', 'Anti-CCP', 'ANA'], e: 'Serologija se ne ponavlja.' },
  ],
});

/* ================= ANCA, anti-GBM ================= */
addLesson({
  id: 'l_anca', m: 'auto', ic: '🫁', min: 18,
  t: 'ANCA i anti-GBM: vaskulitisi bubrega i pluća',
  d: 'c-ANCA/PR3 i p-ANCA/MPO, IIF i specifični imunotestovi, granulomatoza sa poliangiitisom, mikroskopski poliangiitis, eozinofilna GPA, anti-GBM bolest, pulmo-renalni sindrom, lažno pozitivni ANCA (lekovi, infekcije, IBD)',
  uvod: 'Kada pacijent ima <b>krvarenje iz pluća i brzo propadajuću funkciju bubrega</b> (pulmo-renalni sindrom), nekoliko antitela odlučuje o dijagnozi – i to hitno, jer terapija u prvim danima spasava bubreg. Laboratorija tada radi ANCA i anti-GBM „po hitnom postupku”.',
  pre: ['l_ana', 'l_urprot'],
  cilj: ['razlikuješ PR3 i MPO ANCA i pridružene bolesti', 'prepoznaš anti-GBM bolest', 'znaš kada je ANCA lažno pozitivan', 'pratiš nalaz urina kod vaskulitisa'],
  rel: ['l_ana', 'l_urprot', 'l_bub', 'l_autvez'],
  steps: [
    { k: 't', h: 'ANCA: dva obrasca, dva antigena', b: [
      ['ANCA (antitela na citoplazmu neutrofila) se traže <b>specifičnim imunotestovima</b> za <b>PR3</b> (proteinaza 3) i <b>MPO</b> (mijeloperoksidaza); IIF na neutrofilima je dopunski: <b>c-ANCA</b> (citoplazmatski, odgovara PR3) i <b>p-ANCA</b> (perinuklearni, odgovara MPO – artefakt fiksacije etanolom).', '<b>PR3-ANCA</b>: <b>granulomatoza sa poliangiitisom</b> (GPA, ranije Wegenerova) – sinusi, nos (sedlast nos), pluća (kaviteti), bubreg; više relapsa.', '<b>MPO-ANCA</b>: <b>mikroskopski poliangiitis</b> (bubreg, pluća – fibroza i krvarenje), <b>eozinofilna GPA</b> (astma, eozinofilija > 10 %, IgE ↑; ANCA+ samo kod ~40 %), izolovani pauci-imuni glomerulonefritis.', '<b>Bubreg</b>: brzo progresivni glomerulonefritis – kreatinin raste danima, nefritički sediment (dismorfni eritrociti, eritrocitni cilindri), proteinurija; biopsija: pauci-imuni nekrotizirajući GN.', 'Titar ANCA slabo prati aktivnost; porast može najaviti relaps, ali odluka se ne donosi samo na osnovu titra.'] ],
      key: 'PR3 (c-ANCA) → GPA; MPO (p-ANCA) → MPA, EGPA. Brzo rastući kreatinin + nefritički sediment = hitno.' },
    { k: 't', h: 'Anti-GBM i lažni ANCA', b: [
      ['<b>Anti-GBM bolest</b> (Goodpasture): antitela na kolagen IV bazalne membrane glomerula i alveola → brzo progresivni GN ± krvarenje iz pluća. Antitela se mere imunotestom (hitno); terapija: plazmafereza. Kod ~30 % istovremeno i ANCA (MPO) – „dvostruko pozitivni”, sa većim rizikom relapsa.', '<b>Lažno pozitivni / „drugi” ANCA</b>: atipični p-ANCA kod <b>ulceroznog kolitisa</b>, primarnog sklerozirajućeg holangitisa, autoimunog hepatitisa (antigeni nisu PR3/MPO); <b>lekovi</b> – propiltiouracil, hidralazin, minociklin, levamizol u kokainu (visoki MPO i PR3, kožna nekroza); <b>infekcije</b> – infektivni endokarditis (PR3-ANCA!), tuberkuloza; ANA pozitivan serum može dati lažni p-ANCA na IIF.', 'Zato pozitivan ANCA bez kliničke slike vaskulitisa ne postavlja dijagnozu; endokarditis se mora isključiti pre imunosupresije.'] ],
      key: 'Anti-GBM: hitno, plazmafereza. Lažni ANCA: lekovi (PTU, hidralazin, levamizol), endokarditis, IBD.' },
    { k: 'case', h: 'Slučaj: kašalj sa krvlju i otkazivanje bubrega', b: 'Muškarac 58 godina, 3 nedelje hronični sinusitis sa krvavim sekretom, sada iskašljavanje krvi. Kreatinin pre 2 nedelje 92.',
      lab: [['Kreatinin', '386', 'µmol/L', '62–106', 'h'], ['Urin', 'eritrociti 80/vidno polje, dismorfni, eritrocitni cilindri', '', '', 'h'], ['UPCR', '180', 'mg/mmol', '< 15', 'h'], ['PR3-ANCA', '146', 'IU/mL', '< 2', 'h'], ['MPO-ANCA', '< 0,2', 'IU/mL', '', ''], ['anti-GBM', 'negativna', '', '', ''], ['Hb', '96', 'g/L', '', 'l'], ['CRP', '92', 'mg/L', '', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Granulomatoza sa poliangiitisom (PR3-ANCA) sa brzo progresivnim glomerulonefritisom i alveolarnim krvarenjem', 'Anti-GBM bolest', 'SLE', 'Akutna tubulska nekroza'], e: 'Sinusi + pluća + bubreg + PR3-ANCA. Hitna imunosupresija (kortikosteroidi + rituksimab/ciklofosfamid) – pre rituksimaba HBV skrining.' },
        { q: 'Šta treba isključiti pre imunosupresije?', o: ['Infektivni endokarditis (hemokulture, ehokardiografija) – može dati PR3-ANCA i glomerulonefritis', 'Celijakiju', 'Hipotireozu', 'Ništa'], e: 'Imunosupresija kod endokarditisa bi bila katastrofalna.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['p-ANCA odgovara antitelima na MPO.', true, 'Uz izuzetak atipičnih p-ANCA (IBD, jetra).'],
      ['Infektivni endokarditis može dati pozitivan PR3-ANCA.', true, 'Mora se isključiti.'],
      ['Anti-GBM bolest se leči plazmaferezom.', true, 'Uklanjanje antitela.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'ANA; proteinurija i sediment; bubreg; vežbaonica.', to: ['l_ana', 'l_urprot', 'l_ursed', 'l_bub', 'l_autvez'] },
    { k: 'sum', pts: ['PR3/c-ANCA → GPA; MPO/p-ANCA → MPA, EGPA.', 'Brzo progresivni GN: kreatinin ↑ danima + nefritički sediment.', 'Anti-GBM: hitno, plazmafereza; 30 % i ANCA+.', 'Lažni ANCA: PTU, hidralazin, levamizol, endokarditis, IBD, ANA+.'] },
  ],
  test: [
    { q: 'PR3-ANCA, sinusi, pluća, bubreg:', o: ['Granulomatoza sa poliangiitisom', 'Mikroskopski poliangiitis', 'SLE', 'Sarkoidoza'], e: 'GPA.' },
    { q: 'Visoki MPO i PR3 ANCA, nekroza kože ušiju, korisnik kokaina:', o: ['Levamizolom izazvan vaskulitis', 'GPA', 'Anti-GBM', 'Lupus'], e: 'Primesa kokaina.' },
    { q: 'Atipični p-ANCA se viđa kod:', o: ['Ulceroznog kolitisa i PSC', 'GPA', 'Anti-GBM', 'Celijakije'], e: 'Antigeni nisu MPO/PR3.' },
  ],
});

/* ================= Organ-specifična ================= */
addLesson({
  id: 'l_orgaut', m: 'auto', ic: '🫀', min: 22,
  t: 'Celijakija, autoimuna jetra i želudac',
  d: 'Celijakija: tTG-IgA i ukupni IgA, EMA, DGP-IgG, unos glutena, deca bez biopsije, HLA-DQ2/DQ8; autoimuni hepatitis (ANA, SMA, LKM-1, IgG), PBC (AMA-M2), PSC; autoimuni gastritis (antitela na parijetalne ćelije i unutrašnji faktor, gastrin, B12); poliautoimunost',
  uvod: 'Organ-specifična autoimunost je često „tiha”: celijakija se krije iza sideropenije, autoimuni gastritis iza manjka B12, primarni bilijarni holangitis iza blago povišenog ALP-a. Ove bolesti se udružuju jedna sa drugom (i sa Hašimotom i dijabetesom tip 1) – kada nađeš jednu, traži ostale.',
  pre: ['l_ana'],
  cilj: ['pravilno testiraš celijakiju (IgA, gluten)', 'tumačiš antitela kod bolesti jetre', 'povežeš autoimuni gastritis sa B12 i gvožđem', 'prepoznaš poliautoimunost'],
  rel: ['l_fe', 'l_anem', 'l_enz', 'l_bili', 'l_hp', 'l_autvez'],
  steps: [
    { k: 't', h: 'Celijakija', b: [
      'Kod genetski predisponiranih (HLA-DQ2 ili DQ8 – ima ih ~30–40 % populacije, ali celijakiju ~1 %) gluten pokreće autoimunu reakciju protiv tkivne transglutaminaze; sluznica tankog creva gubi resice → malapsorpcija.',
      ['<b>tTG-IgA</b> (antitela na tkivnu transglutaminazu) – prvi test, osetljivost ~95 %. <b>Uvek uz ukupni IgA</b>: manjak IgA ima ~2–3 % bolesnika sa celijakijom (10–15 puta češće nego u populaciji) – tada je tTG-IgA lažno negativan → testovi u IgG klasi (DGP-IgG, tTG-IgG).', '<b>Pacijent mora jesti gluten</b> (bar nekoliko nedelja, ~3–10 g dnevno) pre testiranja – na bezglutenskoj ishrani antitela padaju.', '<b>EMA</b> (endomizijumska, IIF) – vrlo specifična; potvrda.', 'Odrasli: dijagnoza se potvrđuje <b>biopsijom duodenuma</b>. Deca: tTG-IgA <b>≥ 10× gornje granice</b> + pozitivna EMA iz drugog uzorka → dijagnoza <b>bez biopsije</b>.', '<b>HLA-DQ2/DQ8</b> – korisno samo kao negativan test: ako ih nema, celijakija je praktično isključena.', 'Praćenje: tTG-IgA pada na bezglutenskoj ishrani za 6–24 meseca – mera pridržavanja.'],
      '<b>Laboratorijski tragovi</b>: sideropenija koja ne reaguje na oralno gvožđe, manjak folata, nizak vitamin D i Ca, osteoporoza kod mladih, blago povišene transaminaze (celijačni hepatitis), hiposplenizam (Howell-Jolly tela), nemogućnost regulisanja doze levotiroksina.'],
      key: 'tTG-IgA + ukupni IgA, na glutenu. Deca: tTG ≥ 10× + EMA → bez biopsije.' },
    { k: 't', h: 'Autoimune bolesti jetre', b: [
      '<table class="mini"><tr><th>Bolest</th><th>Obrazac</th><th>Antitela</th><th>Drugo</th></tr><tr><td><b>Autoimuni hepatitis</b> (tip 1 – žene, svi uzrasti)</td><td>hepatocelularni (ALT ↑↑)</td><td>ANA, anti-glatkomišićna (SMA, anti-aktin), anti-SLA</td><td><b>IgG povišen</b> (ključno!); odličan odgovor na kortikosteroide</td></tr><tr><td>Autoimuni hepatitis tip 2 (deca)</td><td>hepatocelularni</td><td>anti-LKM-1, anti-LC1</td><td>teži tok</td></tr><tr><td><b>Primarni bilijarni holangitis</b> (PBC; žene 40–60)</td><td>holestatski (ALP, GGT ↑)</td><td><b>AMA-M2</b> (~95 %), ANA (sp100, gp210)</td><td>IgM ↑, svrab, holesterol ↑; ursodeoksiholna kiselina</td></tr><tr><td><b>Primarni sklerozirajući holangitis</b> (PSC; muškarci, ulcerozni kolitis)</td><td>holestatski</td><td>atipični p-ANCA (nespecifično)</td><td>dijagnoza MR holangiografijom; rizik holangiokarcinoma (CA 19-9)</td></tr></table>',
      'Kod nejasno povišenih transaminaza uvek pomisliti na autoimuni hepatitis – IgG i autoantitela; posebno kod mladih žena i kod akutnog hepatitisa nepoznatog uzroka. AMA pozitivna uz normalan ALP – prati se (rizik da se razvije PBC).'],
      key: 'AIH: ALT ↑ + IgG ↑ + ANA/SMA. PBC: ALP ↑ + AMA-M2. PSC: ALP ↑ + kolitis + MRCP.' },
    { k: 't', h: 'Autoimuni gastritis', b: [
      ['Antitela na <b>parijetalne ćelije</b> (protonska pumpa) uništavaju telo želuca → nema kiseline i unutrašnjeg faktora.', 'Posledice: <b>sideropenija</b> (gvožđe se ne upija bez kiseline – često prvi znak, godinama pre B12) → kasnije <b>manjak B12</b> (perniciozna anemija, makrocitoza, neurološki simptomi).', 'Laboratorija: <b>antitela na unutrašnji faktor</b> (specifična ~95 %, osetljivost ~50–70 %) i <b>na parijetalne ćelije</b> (osetljiva ~90 %, manje specifična – i kod Hašimota, starijih); <b>gastrin visok</b> (nema kiseline koja ga koči), <b>pepsinogen I nizak</b>, PGI/PGII nizak; hromogranin A ↑ (ne znači tumor).', 'Rizik: neuroendokrini tumori (karcinoidi) želuca i adenokarcinom – endoskopsko praćenje.', 'Zamka: visoke doze biotina i antitela na unutrašnji faktor mogu dati lažno normalan B12 kod nekih imunotestova – ako klinika ukazuje na manjak, meriti MMA/homocistein.'] ],
      key: 'Autoimuni gastritis: gvožđe ↓ pa B12 ↓, gastrin ↑, anti-IF i anti-parijetalna antitela.' },
    { k: 'case', h: 'Slučaj: sideropenija koja ne reaguje', b: 'Žena 31 godina, Hašimoto (Euthyrox), 2 godine pije gvožđe, feritin ne raste. Povremeno nadutost. Doza Euthyroxa stalno raste.',
      lab: [['Feritin', '6', 'µg/L', '15–150', 'l'], ['Hb / MCV', '108 / 74', 'g/L / fL', '', 'l'], ['Folat', '4,2', 'nmol/L', '> 7', 'l'], ['ALT', '58', 'U/L', '< 35', 'h'], ['tTG-IgA', '142', 'U/mL', '< 10', 'h'], ['Ukupni IgA', '2,1', 'g/L', '0,7–4', ''], ['EMA', 'pozitivna 1:160', '', '', 'h'], ['TSH', '6,8 (na 150 µg)', 'mIU/L', '', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Celijakija (malapsorpcija gvožđa, folata i levotiroksina; celijačni hepatitis)', 'Autoimuni gastritis', 'Krvarenje iz creva', 'Hipotireoza zbog neredovnog uzimanja'], e: 'tTG-IgA > 10× uz normalan ukupni IgA i pozitivnu EMA; kod odrasle potvrda biopsijom. Udružena autoimunost (Hašimoto).' },
        { q: 'Šta se očekuje na bezglutenskoj ishrani?', o: ['Oporavak sluznice: feritin raste na oralnom gvožđu, ALT se normalizuje, potrebna doza Euthyroxa se smanjuje; tTG-IgA pada za 6–24 meseca', 'Ništa se ne menja', 'Odmah normalan tTG', 'Hašimoto se izleči'], e: 'Kontrolisati TSH 6–8 nedelja posle uvođenja dijete – moguća predoziranost.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['tTG-IgA se uvek tumači uz ukupni IgA.', true, 'Manjak IgA daje lažno negativan nalaz.'],
      ['Testiranje na celijakiju je pouzdano i posle više meseci bez glutena.', false, 'Antitela padaju – gluten mora biti u ishrani.'],
      ['AMA-M2 je tipična za primarni bilijarni holangitis.', true, '~95 %.'],
      ['Kod autoimunog gastritisa gastrin je nizak.', false, 'Visok – nema kiseline koja koči njegovo lučenje.'],
      ['Odsustvo HLA-DQ2 i DQ8 praktično isključuje celijakiju.', true, 'Visoka negativna prediktivna vrednost.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Sideropenija i B12; jetreni enzimi i holestaza; H. pylori i atrofija; Euthyrox; vežbaonica.', to: ['l_fe', 'l_anem', 'l_enz', 'l_bili', 'l_hp', 'l_lt4', 'l_autvez'] },
    { k: 'sum', pts: ['Celijakija: tTG-IgA + ukupni IgA, na glutenu; IgA manjak → IgG testovi; deca ≥ 10× + EMA bez biopsije; HLA isključuje.', 'Tragovi celijakije: rezistentna sideropenija, folat ↓, ALT ↑, osteoporoza, levotiroksin.', 'AIH: ALT + IgG ↑ + ANA/SMA (LKM-1 kod dece); PBC: ALP + AMA-M2; PSC: ALP + kolitis.', 'Autoimuni gastritis: Fe ↓ → B12 ↓, gastrin ↑, PGI ↓, anti-IF i anti-PCA.', 'Poliautoimunost: Hašimoto, DM1, celijakija, gastritis, Adison – tražiti zajedno.'] },
  ],
  test: [
    { q: 'tTG-IgA negativan, ukupni IgA < 0,05 g/L, sumnja na celijakiju:', o: ['Testirati DGP-IgG/tTG-IgG', 'Celijakija isključena', 'Ponoviti tTG-IgA', 'HLA nije potreban'], e: 'Manjak IgA.' },
    { q: 'ALP 380, GGT 410, AMA-M2 pozitivna, žena 52 god.:', o: ['Primarni bilijarni holangitis', 'Autoimuni hepatitis', 'PSC', 'Celijakija'], e: 'Holestaza + AMA.' },
    { q: 'ALT 640, IgG 28 g/L, ANA i SMA pozitivni:', o: ['Autoimuni hepatitis', 'PBC', 'Virusni hepatitis A', 'Masna jetra'], e: 'IgG ↑ je ključan.' },
    { q: 'Gastrin 900, B12 nizak, anti-IF pozitivna:', o: ['Autoimuni gastritis (perniciozna anemija)', 'Gastrinom – sigurno', 'H. pylori', 'Celijakija'], e: 'Ahlorhidrija podiže gastrin.' },
  ],
});

/* ================= VEŽBAONICA ================= */
addLesson({
  id: 'l_autvez', m: 'auto', ic: '🧩', min: 18,
  t: 'Vežbaonica: autoimuni nalazi',
  d: '12 nalaza – ANA i obrasci, dsDNA i komplement, APS, RF/anti-CCP, ANCA, celijakija, jetra, gastritis, sifilis',
  uvod: 'Pitanja za svaki nalaz: <b>1)</b> da li postoji klinička slika koja opravdava test? <b>2)</b> da li je antitelo osetljivo (dobro za isključivanje) ili specifično (dobro za potvrdu)? <b>3)</b> koji lekovi, infekcije, starost ili drugi faktori daju isti nalaz? <b>4)</b> šta prati aktivnost, a šta se ne ponavlja?',
  pre: ['l_ana', 'l_aps', 'l_raf', 'l_anca', 'l_orgaut'],
  cilj: ['primeniš principe autoimune dijagnostike na konkretne nalaze'],
  rel: ['l_ana', 'l_aps', 'l_raf', 'l_anca', 'l_orgaut', 'l_sif'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['ANA', '1:160, DFS70 obrazac', '', 'h'], ['ENA', 'negativan', '', ''], ['anti-dsDNA', 'negativna', '', ''], ['Klinika', 'umor, bez znakova sistemske bolesti', '', '']]) + 'Tumačenje?', o: ['Najverovatnije bez sistemske autoimune bolesti – DFS70 je čest kod zdravih', 'SLE', 'Sistemska skleroza', 'Ponavljati ANA svaka 3 meseca'], e: 'Izolovan DFS70 govori protiv sistemske bolesti.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['ANA', '1:640, centromerni', '', 'h'], ['Klinika', 'Rejnoov fenomen, zadebljala koža prstiju', '', '']]) + 'Tumačenje?', o: ['Ograničena sistemska skleroza – praćenje plućne hipertenzije', 'SLE', 'Miozitis', 'Lekovima izazvan lupus'], e: 'Anti-centromerna.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['anti-dsDNA', '45 → 280 IU/mL', '', 'h'], ['C3', '1,1 → 0,52 g/L', '0,9–1,8', 'l'], ['UPCR', '12 → 160 mg/mmol', '< 15', 'h'], ['Dijagnoza', 'SLE poznat', '', '']]) + 'Tumačenje?', o: ['Relaps lupusa sa nefritisom – hitna nefrološka procena', 'Infekcija', 'Lekovima izazvan lupus', 'Bez značaja'], e: 'dsDNA ↑, C3 ↓, proteinurija.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['Lupus antikoagulans', 'pozitivan', '', 'h'], ['aCL / anti-β2GPI', 'negativni', '', ''], ['Terapija', 'apiksaban od pre 2 nedelje', '', '']]) + 'Tumačenje?', o: ['LA nepouzdan na DOAK-u (moguće lažno pozitivan) – ponoviti uz neutralizaciju ili posle terapije', 'APS potvrđen', 'Hemofilija', 'Isključen APS'], e: 'DOAK ometa koagulacione testove LA.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['RF', '180 IU/mL', '< 14', 'h'], ['anti-CCP', '> 300 U/mL', '< 17', 'h'], ['Klinika', 'simetričan artritis šaka 3 meseca', '', '']]) + 'Tumačenje?', o: ['Reumatoidni artritis, visoko seropozitivan – loša prognoza bez rane terapije', 'Osteoartroza', 'Sjögren', 'Lažno pozitivno'], e: 'Oba visoka.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['MPO-ANCA', '92 IU/mL', '< 3,5', 'h'], ['Terapija', 'propiltiouracil 4 godine', '', ''], ['Klinika', 'osip, artralgije, hematurija', '', 'h']]) + 'Tumačenje?', o: ['Lekom (PTU) izazvan ANCA vaskulitis – prekid leka', 'Primarni MPA bez veze sa lekom', 'GPA', 'Anti-GBM'], e: 'PTU, hidralazin, minociklin.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['tTG-IgA', '< 1', '< 10', ''], ['Ukupni IgA', '< 0,05 g/L', '0,7–4', 'l'], ['Klinika', 'sideropenija, dijareja', '', '']]) + 'Šta dalje?', o: ['Manjak IgA – DGP-IgG/tTG-IgG; tTG-IgA ovde ne znači ništa', 'Celijakija isključena', 'Gastroskopija nije potrebna', 'HLA odmah'], e: 'IgA manjak.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['tTG-IgA', '3', '< 10', ''], ['Ishrana', 'bez glutena 8 meseci „na svoju ruku”', '', ''], ['Klinika', 'nadutost', '', '']]) + 'Tumačenje?', o: ['Nalaz nepouzdan – bez glutena antitela padaju; HLA-DQ2/DQ8 može isključiti; inače gluten-izazov pa testiranje', 'Celijakija isključena', 'Celijakija potvrđena', 'Manjak IgA'], e: 'Bez glutena serologija nije validna.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['ALP', '410', '40–130', 'h'], ['GGT', '380', '< 40', 'h'], ['ALT', '62', '< 35', 'h'], ['AMA-M2', 'pozitivna', '', 'h'], ['IgM', '4,8 g/L', '0,4–2,3', 'h']]) + 'Tumačenje?', o: ['Primarni bilijarni holangitis', 'Autoimuni hepatitis', 'Alkoholna bolest jetre', 'Kamen u holedohusu'], e: 'Holestaza + AMA + IgM.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['Gastrin', '1250 pg/mL', '< 100', 'h'], ['Pepsinogen I', '8 µg/L', '> 30', 'l'], ['B12', '110 pmol/L', '> 150', 'l'], ['Antitela na unutrašnji faktor', 'pozitivna', '', 'h']]) + 'Tumačenje?', o: ['Autoimuni atrofični gastritis sa pernicioznom anemijom – B12 parenteralno, endoskopija', 'Gastrinom', 'H. pylori bez atrofije', 'IPP efekat'], e: 'Ahlorhidrija → gastrin ↑.' },
    { k: 'q', h: 'Nalaz 11', q: LT([['RPR', '1:4', '', 'h'], ['TPPA', 'negativan', '', ''], ['aCL IgG', '68 GPL', '< 20', 'h'], ['Anamneza', 'tri rana pobačaja', '', '']]) + 'Tumačenje?', o: ['Lažno pozitivan RPR zbog antifosfolipidnih antitela – ispitati APS', 'Sifilis', 'Lečen sifilis', 'Lajmska bolest'], e: 'Kardiolipin.' },
    { k: 'q', h: 'Nalaz 12', q: LT([['ANA', '1:640 homogen', '', 'h'], ['anti-histonska', 'pozitivna', '', 'h'], ['anti-dsDNA', 'negativna', '', ''], ['C3/C4', 'normalni', '', ''], ['Terapija', 'hidralazin 2 godine', '', '']]) + 'Tumačenje?', o: ['Lekovima izazvan lupus – prekid hidralazina', 'SLE sa nefritisom', 'Sjögren', 'Sklerodermija'], e: 'Anti-histon, normalan komplement, bez dsDNA.' },
    { k: 'sum', pts: ['ANA: osetljiv, nespecifičan; obrazac i titar vode do specifičnih antitela; DFS70 sam – često zdravi.', 'dsDNA + C3/C4 + urin = aktivnost SLE.', 'APS: tri testa, 12 nedelja, oprez sa antikoagulansima.', 'RF nespecifičan; anti-CCP specifičan.', 'ANCA: PR3/MPO; lekovi i endokarditis daju lažne.', 'Celijakija: IgA i gluten; jetra: IgG/AMA; gastritis: gastrin ↑, anti-IF.'] },
  ],
  test: [
    { q: 'Test koji najbolje isključuje SLE:', o: ['Negativan ANA (IIF)', 'Negativan RF', 'Normalan CRP', 'Negativan anti-Sm'], e: 'Visoka NPV.' },
    { q: 'Antitelo koje prati aktivnost SLE:', o: ['anti-dsDNA', 'ANA', 'anti-Ro', 'RF'], e: 'Uz C3/C4.' },
    { q: 'tTG-IgA se tumači uz:', o: ['Ukupni IgA i unos glutena', 'IgE', 'CRP', 'ANA'], e: 'Lažno negativan bez toga.' },
  ],
});

(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id), l = LES.splice(i, 1)[0]; LES.splice(LES.findIndex((x) => x.id === after) + 1, 0, l); };
  mv('l_sif', 'l_hiv');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_torch', ['l_sif']); add('l_hiv', ['l_sif']); add('l_koag', ['l_aps']); add('l_fe', ['l_orgaut']); add('l_anem', ['l_orgaut']); add('l_hp', ['l_orgaut']); add('l_urprot', ['l_anca']); add('l_elfo', ['l_ana']);
})();
