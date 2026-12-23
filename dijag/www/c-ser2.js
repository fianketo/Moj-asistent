/* Infektivna serologija 2: virusni hepatitisi (A, B, C, D, E) i HIV */
'use strict';

/* ================= HEPATITIS B ================= */
const F_HBV = LINE({ xmax: 36, ymax: 118, ymin: 0, xt: [0, 4, 8, 12, 16, 20, 24, 28, 32, 36], yt: [], xl: 'nedelje od infekcije', yl: 'nivo', al: 'Akutni hepatitis B koji prolazi',
  s: [{ p: [[3, 0], [5, 40], [8, 90], [12, 95], [16, 50], [19, 10], [21, 0]], c: 'b', l: 'HBsAg', lx: 8, ly: 100, la: 'start' },
    { p: [[5, 0], [7, 30], [10, 50], [13, 25], [15, 0]], c: 'd', l: 'HBeAg', lx: 3.4, ly: 52, la: 'start' },
    { p: [[7, 0], [9, 55], [13, 70], [20, 45], [26, 15], [30, 0]], c: 'c', l: 'anti-HBc IgM', lx: 15.5, ly: 74, la: 'start' },
    { p: [[24, 0], [26, 25], [30, 60], [36, 75]], c: 'a', l: 'anti-HBs', lx: 35.5, ly: 82 }], vx: [[22.5, 'prozor']] });
addLesson({
  id: 'l_hbv', m: 'ser', ic: '🟡', min: 26,
  t: 'Hepatitis B: čitanje markera',
  d: 'HBsAg, anti-HBs, anti-HBc (IgM i ukupna), HBeAg, anti-HBe, HBV DNK; akutni, preležani, vakcinisani, hronični; serološki prozor, izolovano anti-HBc, faze hronične infekcije, reaktivacija pri imunosupresiji, trudnoća, hepatitis D',
  uvod: 'Hepatitis B ima najviše markera od svih infekcija – i baš zato ga je moguće veoma precizno „datirati”. Virus nije direktno toksičan za jetru: <b>oštećenje pravi imunski sistem</b> koji napada inficirane hepatocite. Zato isti virus kod jedne osobe izaziva burni akutni hepatitis, a kod druge decenijama tihu hroničnu infekciju. Svaki marker je deo virusa ili antitelo na taj deo – kada se to razume, tabela se ne pamti, nego se izvodi.',
  pre: ['l_serosn', 'l_enz'],
  cilj: ['objasniš šta svaki HBV marker predstavlja', 'razlikuješ akutnu, preležanu, hroničnu infekciju i stanje posle vakcinacije', 'prepoznaš serološki prozor i izolovano anti-HBc', 'znaš faze hronične infekcije i ulogu HBV DNK', 'pravilno postupaš pre imunosupresivne terapije i u trudnoći'],
  rel: ['l_serosn', 'l_hav', 'l_enz', 'l_bili', 'l_hepvez', 'l_hiv'],
  steps: [
    { k: 't', h: 'Delovi virusa i antitela na njih', b: [
      ['<b>HBsAg</b> (površinski antigen, omotač) – virus je prisutan. Pojavljuje se 1–10 nedelja posle infekcije, i pre simptoma. Ako traje <b>duže od 6 meseci = hronična infekcija</b>. Inficirane ćelije prave i ogroman višak „praznih” čestica omotača – zato je HBsAg lako meriti.', '<b>Anti-HBs</b> – zaštitno antitelo: znak oporavka ili vakcinacije. ≥ 10 IU/L se smatra zaštitnim.', '<b>Anti-HBc</b> (protiv jezgra) – nastaje <b>samo posle prave infekcije</b> (vakcina sadrži samo HBsAg!). <b>Anti-HBc IgM</b> = akutna infekcija (ili jaka egzacerbacija hronične); <b>ukupna anti-HBc</b> ostaje doživotno.', '<b>HBeAg</b> – znak intenzivnog umnožavanja virusa i visoke zaraznosti; <b>anti-HBe</b> – obično smanjena replikacija.', '<b>HBV DNK</b> (IU/mL) – količina virusa; ključna za odluku o lečenju i praćenje.'],
      'Logika: <b>s</b> = surface = „virus je tu”; <b>anti-s</b> = zaštita; <b>c</b> = core = „bio je pravi kontakt”; <b>e</b> = „virus se aktivno umnožava”.'],
      key: 'HBsAg = virus prisutan. Anti-HBs = zaštita. Anti-HBc = prava infekcija (nikad od vakcine).' },
    { k: 't', h: 'Akutni hepatitis B kroz vreme', b: [
      ['Inkubacija 1–6 meseci. HBsAg i HBeAg se pojavljuju pre simptoma, ALT raste (često > 1000 U/L), zatim žutica.', 'Kod odraslih ~95 % izleči infekciju: HBsAg nestaje za 4–6 meseci, pojavljuje se anti-HBs.', '<b>Serološki prozor</b>: kratak period kada HBsAg više nije merljiv, a anti-HBs se još ne vidi – jedini marker je <b>anti-HBc (IgM)</b>. Zato se kod sumnje na akutni hepatitis meri i anti-HBc IgM, ne samo HBsAg.', 'Kod novorođenčadi zaražene pri porođaju ~90 % infekcija postaje hronična, kod male dece 20–50 %, kod odraslih < 5 % – imunski sistem novorođenčeta „toleriše” virus.'] ],
      v: F_HBV,
      key: 'Prozor: HBsAg − i anti-HBs −, samo anti-HBc IgM +. Hronično = HBsAg > 6 meseci.' },
    { k: 't', h: 'Tabela tumačenja', b: [
      '<table class="mini"><tr><th>HBsAg</th><th>anti-HBc</th><th>anti-HBc IgM</th><th>anti-HBs</th><th>Tumačenje</th></tr><tr><td>−</td><td>−</td><td>−</td><td>−</td><td>osetljiv – <b>vakcinisati</b></td></tr><tr><td>−</td><td>−</td><td>−</td><td>+</td><td><b>vakcinisan</b></td></tr><tr><td>−</td><td>+</td><td>−</td><td>+</td><td><b>preležao</b>, imun</td></tr><tr><td>+</td><td>+</td><td>+</td><td>−</td><td><b>akutna</b> infekcija</td></tr><tr><td>+</td><td>+</td><td>−</td><td>−</td><td><b>hronična</b> infekcija</td></tr><tr><td>−</td><td>+</td><td>+</td><td>−</td><td>serološki <b>prozor</b> (oporavak)</td></tr><tr><td>−</td><td>+</td><td>−</td><td>−</td><td><b>izolovano anti-HBc</b> – vidi dalje</td></tr></table>',
      '<b>Izolovano anti-HBc</b> ima četiri objašnjenja: (1) davno preležana infekcija sa nestalim anti-HBs (najčešće), (2) <b>okultna HBV infekcija</b> (HBsAg nemerljiv, ali DNK prisutna – u jetri, ponekad i u krvi), (3) prozor, (4) lažno pozitivan anti-HBc. Rešava se merenjem HBV DNK, anti-HBc IgM i odgovorom na jednu dozu vakcine.'] },
    { k: 't', h: 'Hronična infekcija: faze', b: [
      'Hronični HBV nije jedno stanje – menja se kroz decenije. Faze se određuju prema <b>HBeAg, HBV DNK i ALT</b> (i nalazu jetre):',
      '<table class="mini"><tr><th>Faza</th><th>HBeAg</th><th>HBV DNK</th><th>ALT</th></tr><tr><td>HBeAg+ infekcija („imunska tolerancija”)</td><td>+</td><td>vrlo visoka (&gt; 10⁷)</td><td>normalan</td></tr><tr><td>HBeAg+ hepatitis</td><td>+</td><td>visoka</td><td>↑</td></tr><tr><td>HBeAg− infekcija („neaktivni nosilac”)</td><td>−</td><td>&lt; 2000 IU/mL</td><td>normalan</td></tr><tr><td>HBeAg− hepatitis</td><td>−</td><td>&gt; 2000, promenljiva</td><td>↑ (talasasto)</td></tr></table>',
      ['<b>HBeAg-negativni hepatitis</b>: virus sa mutacijom (precore) više ne pravi HBeAg, ali se umnožava i oštećuje jetru – zato negativan HBeAg <b>ne znači</b> da je bolest mirna; meri se DNK.', 'Neaktivni nosilac se prati (ALT i DNK na 6–12 meseci) jer se može reaktivirati.', 'Svim HBsAg pozitivnim: nadzor <b>hepatocelularnog karcinoma</b> (UZ ± AFP) kod ciroze, starijih i porodične anamneze – HBV može izazvati HCC i bez ciroze.', 'Kvantitativni HBsAg pomaže da se razlikuje neaktivni nosilac (< 1000 IU/mL).', 'Retko spontano ili posle terapije HBsAg nestaje (funkcionalno izlečenje).'] ],
      key: 'HBeAg− ne znači mirno – presudni su HBV DNK i ALT.' },
    { k: 't', h: 'Reaktivacija pri imunosupresiji', b: [
      'Virus ostaje doživotno u jedru hepatocita (cccDNK) – <b>i kod osoba koje su „preležale” infekciju</b> (HBsAg−, anti-HBc+). Kada se imunski nadzor ukloni, virus se ponovo razmnožava; kada se imunitet vrati – nastaje težak, ponekad fatalan hepatitis.',
      ['<b>Najveći rizik</b>: rituksimab i druga anti-CD20 terapija, transplantacija koštane srži, visoke doze kortikosteroida, hemoterapija limfoma, anti-TNF i drugi biološki lekovi, inhibitori JAK, neki lekovi za HCV (pri koinfekciji).', '<b>Pre svake ovakve terapije</b>: HBsAg, anti-HBc (ukupna) i anti-HBs.', 'HBsAg+ → profilaksa antivirusnim lekom (entekavir, tenofovir). HBsAg−/anti-HBc+ → profilaksa ili praćenje HBV DNK i ALT, zavisno od rizika (kod rituksimaba – profilaksa).', 'Znak reaktivacije: porast HBV DNK, zatim ALT, ponovna pojava HBsAg (<b>„reverzna serokonverzija”</b>).'] ],
      key: 'Pre rituksimaba i hemoterapije: HBsAg + anti-HBc + anti-HBs. I preležana infekcija se može reaktivirati.' },
    { k: 't', h: 'Trudnoća, vakcina i hepatitis D', b: [
      ['<b>Trudnoća</b>: HBsAg se testira kod svake trudnice. Novorođenče HBsAg+ majke dobija <b>imunoglobulin (HBIG) i vakcinu u prvih 12 h</b> – sprečava ~95 % prenosa. Ako je HBV DNK majke visoka (> 200 000 IU/mL), od ~28. nedelje daje se tenofovir. Posle vakcinacije dete se testira (HBsAg i anti-HBs) sa 9–12 meseci.', '<b>Odgovor na vakcinu</b>: anti-HBs ≥ 10 IU/L 1–2 meseca posle poslednje doze – proverava se kod zdravstvenih radnika, dijaliznih bolesnika, imunosuprimiranih. Kod ~5–10 % nema odgovora (gojaznost, pušenje, starost, HBB) → ponovna serija; ako i dalje nema – proveriti da nije HBsAg nosilac.', 'Anti-HBs kod vakcinisanih vremenom pada ispod 10, ali imunska memorija obično ostaje – zdravim osobama se ne daje rutinski „buster”.', '<b>Hepatitis D (delta)</b>: nepotpun virus koji koristi HBsAg kao omotač – postoji <b>samo uz HBV</b>. Svakom HBsAg+ jednom testirati <b>anti-HDV</b> (i HDV RNK ako je pozitivno). Koinfekcija/superinfekcija ubrzava cirozu. Pacijent sa poznatim HBV i iznenadnim pogoršanjem uz nisku HBV DNK – misliti na HDV.'] ] },
    { k: 'case', h: 'Slučaj: limfom i „stari” hepatitis', b: 'Muškarac 64 godine, difuzni B-krupnoćelijski limfom. Pre 4 meseca započeta terapija R-CHOP (rituksimab). Skrining na HBV nije urađen. Sada umor, mučnina.',
      lab: [['ALT', '1240', 'U/L', '< 45', 'h'], ['Bilirubin', '78', 'µmol/L', '< 21', 'h'], ['INR', '1,7', '', '0,8–1,2', 'h'], ['HBsAg', 'pozitivan', '', '', 'h'], ['anti-HBc ukupna', 'pozitivna', '', '', 'h'], ['anti-HBc IgM', 'slabo pozitivna', '', '', 'h'], ['HBV DNK', '4,6 × 10⁸', 'IU/mL', '', 'h'], ['Iz sačuvanog uzorka pre terapije: HBsAg / anti-HBc / anti-HBs', '− / + / +', '', '', '']],
      qs: [
        { q: 'Šta se dogodilo?', o: ['Reaktivacija preležane HBV infekcije zbog rituksimaba (reverzna serokonverzija)', 'Akutna nova infekcija hepatitisom B', 'Toksično oštećenje hemoterapijom', 'Hepatitis D'], e: 'Pre terapije: HBsAg−, anti-HBc+ (preležao). Rituksimab je uklonio B-ćelije i kontrolu virusa; HBsAg se ponovo pojavio, DNK ogromna. Anti-HBc IgM može slabo porasti i u reaktivaciji.' },
        { q: 'Kako se ovo sprečava?', o: ['Skrining HBsAg i anti-HBc pre terapije; kod anti-HBc+ – profilaksa entekavirom/tenofovirom tokom i 12–18 meseci posle rituksimaba', 'Vakcinacija tokom hemoterapije', 'Merenje samo ALT jednom mesečno', 'Ne može se sprečiti'], e: 'INR 1,7 i bilirubin ukazuju na težak hepatitis – potrebna hitna antivirusna terapija.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Vakcinisana osoba ima pozitivnu anti-HBc.', false, 'Vakcina sadrži samo HBsAg; anti-HBc nastaje samo posle infekcije.'],
      ['HBsAg pozitivan duže od 6 meseci znači hroničnu infekciju.', true, 'Definicija.'],
      ['Negativan HBeAg kod hroničnog HBV znači da virus ne oštećuje jetru.', false, 'HBeAg-negativni hepatitis (precore mutanti) – meri se DNK i ALT.'],
      ['Osoba HBsAg−, anti-HBc+, anti-HBs+ može dobiti reaktivaciju na rituksimabu.', true, 'Virus ostaje u hepatocitima doživotno.'],
      ['Hepatitis D se može javiti bez hepatitisa B.', false, 'HDV koristi HBsAg kao omotač.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi serologije; hepatitisi A, C, E; jetreni enzimi i ciroza; HIV (koinfekcija); vežbaonica.', to: ['l_serosn', 'l_hav', 'l_enz', 'l_bili', 'l_hiv', 'l_hepvez'] },
    { k: 'sum', pts: ['HBsAg = virus; anti-HBs = zaštita (≥ 10); anti-HBc = prava infekcija (IgM = akutno); HBeAg = replikacija; DNK = količina.', 'Akutna: HBsAg+, anti-HBc IgM+; prozor: samo anti-HBc IgM; hronična: HBsAg > 6 meseci.', 'Vakcinisan: samo anti-HBs; preležao: anti-HBc + anti-HBs.', 'Izolovano anti-HBc: stara infekcija, okultna, prozor, lažno → DNK.', 'Faze: HBeAg, DNK, ALT; HBeAg− hepatitis postoji.', 'Pre imunosupresije: HBsAg, anti-HBc, anti-HBs – reaktivacija i kod preležanih.', 'Trudnoća: HBIG + vakcina u 12 h; tenofovir kod visoke DNK. HDV samo uz HBsAg.'] },
  ],
  test: [
    { q: 'HBsAg−, anti-HBc−, anti-HBs 240 IU/L:', o: ['Vakcinisan', 'Preležao', 'Akutna infekcija', 'Hronični nosilac'], e: 'Samo anti-HBs.' },
    { q: 'HBsAg+, anti-HBc IgM+, ALT 2100:', o: ['Akutni hepatitis B', 'Hronični neaktivni nosilac', 'Vakcinisan', 'Preležao'], e: 'IgM protiv jezgra.' },
    { q: 'HBsAg−, anti-HBs−, anti-HBc IgM+, ALT pada:', o: ['Serološki prozor – oporavak od akutnog HBV', 'Osetljiv', 'Hronični HBV', 'Lažno pozitivan'], e: 'Između nestanka HBsAg i pojave anti-HBs.' },
    { q: 'HBsAg+ 2 godine, HBeAg−, anti-HBe+, HBV DNK 800 IU/mL, ALT normalan:', o: ['HBeAg-negativna infekcija (neaktivni nosilac) – praćenje', 'HBeAg-negativni hepatitis – odmah terapija', 'Akutni HBV', 'Izlečen'], e: 'Niska DNK i normalan ALT.' },
    { q: 'Pre rituksimaba obavezno:', o: ['HBsAg, anti-HBc i anti-HBs', 'Samo ALT', 'Samo HBeAg', 'Samo anti-HBs'], e: 'Rizik reaktivacije.' },
    { q: 'Hepatitis D se testira kod:', o: ['Svih HBsAg pozitivnih', 'Svih trudnica', 'Vakcinisanih', 'Osoba sa anti-HCV'], e: 'HDV postoji samo uz HBV.' },
  ],
});

/* ================= HEPATITIS A, C, E ================= */
const F_HCV = LINE({ xmax: 24, ymax: 125, ymin: 0, xt: [0, 2, 4, 8, 12, 16, 20, 24], yt: [], xl: 'nedelje od infekcije', yl: 'nivo', al: 'Hepatitis C: RNK i antitela',
  s: [{ p: [[0, 0], [1, 40], [2, 85], [4, 95], [8, 90], [12, 82], [16, 80], [20, 82], [24, 80]], c: 'b', l: 'HCV RNK (hronično ~70 %)', lx: 10, ly: 100, la: 'start' },
    { p: [[0, 0], [6, 0], [8, 20], [10, 50], [12, 70], [16, 85], [24, 90]], c: 'a', l: 'anti-HCV', lx: 14, ly: 58, la: 'start' },
    { p: [[0, 30], [4, 30], [6, 70], [8, 100], [12, 60], [16, 45], [24, 40]], c: 'd', l: 'ALT', lx: 19, ly: 22, la: 'start' }], vx: [[7, 'prozor']] });
addLesson({
  id: 'l_hav', m: 'ser', ic: '🟢', min: 22,
  t: 'Hepatitisi A, C i E',
  d: 'HAV: anti-HAV IgM i IgG; HCV: anti-HCV, HCV RNK, prozor, preležan vs hroničan, izlečenje (SVR), novorođenče; HEV: svinjetina, imunosupresija, trudnoća; razlikovanje akutnih hepatitisa',
  uvod: 'Hepatitisi A i E se prenose <b>hranom i vodom</b> i obično prolaze sami (osim kod posebnih grupa). Hepatitis C se prenosi <b>krvlju</b>, u ~70 % postaje hroničan i decenijama tiho vodi u cirozu – ali se danas <b>izleči tabletama za 8–12 nedelja</b> kod > 95 % pacijenata. Zato je otkrivanje HCV jedan od najkorisnijih laboratorijskih zadataka.',
  pre: ['l_serosn', 'l_hbv'],
  cilj: ['dijagnostikuješ akutni hepatitis A i E', 'primeniš dvostepeni pristup za HCV (antitela → RNK)', 'razlikuješ preležanu od aktivne HCV infekcije', 'tumačiš nalaze posle terapije i kod novorođenčeta', 'složiš panel za akutni hepatitis nepoznatog uzroka'],
  rel: ['l_hbv', 'l_serosn', 'l_enz', 'l_hepvez', 'l_hiv'],
  steps: [
    { k: 't', h: 'Hepatitis A', b: [
      ['Prenos fekalno-oralno (hrana, voda, kontakt, putovanja). Inkubacija 2–6 nedelja. Kod dece često bez simptoma, kod odraslih žutica, <b>ALT često > 1000</b>.', '<b>Anti-HAV IgM</b> = akutni hepatitis A (pozitivan već pri pojavi simptoma, traje 3–6 meseci).', '<b>Anti-HAV IgG (ili ukupna)</b> = preležao ili vakcinisan, doživotna zaštita.', 'Nikad ne postaje hroničan. Retko fulminantan (stariji, osobe sa hroničnom bolešću jetre – zato se njima preporučuje vakcina).', 'Mogući relapsi i produžena holestaza (nedeljama visok bilirubin i ALP).'] ],
      key: 'Anti-HAV IgM = akutni A. IgG = zaštićen. Nikad hroničan.' },
    { k: 't', h: 'Hepatitis C: dva koraka', b: [
      ['<b>Korak 1: anti-HCV</b> (skrining). Pozitivan znači da je osoba <b>ikada</b> bila inficirana – ne razlikuje aktivnu od preležane ili izlečene infekcije. Antitela ostaju i posle izlečenja.', '<b>Korak 2: HCV RNK</b> (ili HCV core antigen) – <b>da li je virus sada prisutan</b>. Pozitivna = aktivna infekcija (lečiti!); negativna = preležana/izlečena (~30 % spontano izleči) ili lažno pozitivan anti-HCV.', 'Mnoge laboratorije rade RNK automatski iz istog uzorka („refleksno testiranje”) – pacijent ne mora ponovo da dolazi.', '<b>Prozor</b>: anti-HCV se pojavljuje tek posle <b>8–12 nedelja</b> (kod imunosuprimiranih i dijaliznih kasnije ili nikad), a RNK već posle 1–2 nedelje. Kod sumnje na skoru izloženost (ubod iglom, akutni hepatitis) → <b>RNK</b>.'],
      'Kome testirati: svim odraslima bar jednom (prema novijim preporukama), osobama koje su koristile drogu injekciono, primaocima krvi pre ~1992, dijaliznim bolesnicima, HIV pozitivnim, kod nejasno povišenog ALT, trudnicama (u mnogim zemljama).'],
      v: F_HCV,
      key: 'Anti-HCV = ikada. HCV RNK = sada. Pozitivan anti-HCV uvek dopuniti RNK.' },
    { k: 't', h: 'Lečenje i laboratorija', b: [
      ['Pre terapije: HCV RNK (kvantitativno), procena fibroze (elastografija, indeksi iz krvi: <b>APRI</b> = AST/gornja granica ÷ trombociti × 100; <b>FIB-4</b> = godine × AST / (trombociti × √ALT)), HBsAg i anti-HBc (HBV se može reaktivirati tokom HCV terapije!), HIV, test na trudnoću, interakcije lekova.', '<b>Izlečenje = SVR12</b>: HCV RNK nemerljiva <b>12 nedelja posle završetka</b> terapije. To je trajno izlečenje.', 'Posle izlečenja <b>anti-HCV ostaje pozitivan</b> – ponovna infekcija (npr. nastavak rizičnog ponašanja) dokazuje se samo <b>RNK</b>.', 'Kod ciroze nadzor HCC (UZ na 6 meseci) se nastavlja i posle izlečenja.', 'Vanjetrene manifestacije HCV: <b>krioglobulinemija</b> (nizak C4, RF pozitivan, vaskulitis, glomerulonefritis), B-ćelijski limfom, insulinska rezistencija, porfirija cutanea tarda.'] ],
      key: 'SVR12 = izlečen. Anti-HCV ostaje; reinfekcija se dokazuje RNK. Pre terapije proveri HBV.' },
    { k: 't', h: 'HCV kod novorođenčeta i lažni nalazi', b: [
      ['Prenos sa majke na dete ~5 % (više uz HIV koinfekciju). Dojenje je dozvoljeno.', 'Majčin <b>anti-HCV</b> prolazi placentu i može se meriti kod deteta do <b>18 meseci</b> – ne dokazuje infekciju deteta. Dete se testira <b>HCV RNK posle 2. meseca</b> (ili anti-HCV posle 18 meseci).', '<b>Lažno pozitivan anti-HCV</b> (RNK negativna, nizak signal testa): autoimune bolesti, trudnoća, hipergamaglobulinemija. Nizak indeks (blizu granice) uz negativnu RNK govori za lažni nalaz; drugi test na antitela može pomoći.', '<b>Lažno negativan anti-HCV</b>: prozor, imunosupresija, dijaliza, hipogamaglobulinemija → RNK.'] ] },
    { k: 't', h: 'Hepatitis E', b: [
      ['Kod nas se prenosi uglavnom <b>nedovoljno termički obrađenom svinjetinom</b> i divljači (genotip 3). Često bez simptoma; može dati akutni hepatitis kod starijih muškaraca – lako se pogrešno protumači kao oštećenje lekovima.', '<b>Anti-HEV IgM</b> (+ IgG) = akutna infekcija; potvrda <b>HEV RNK</b> u krvi ili stolici (testovi IgM nisu savršeni).', '<b>Imunosuprimirani</b> (transplantacija, hemoterapija): HEV može postati <b>hroničan</b> (RNK > 3 meseca), a antitela mogu izostati → RNK.', '<b>Trudnice</b> (genotip 1 – Azija, Afrika): teški, fulminantni tok.', 'Može izazvati i neurološke komplikacije (Guillain-Barré) i bubrežne.'] ] },
    { k: 't', h: 'Akutni hepatitis nepoznatog uzroka: panel', b: [
      '<table class="mini"><tr><th>Analiza</th><th>Traži</th></tr><tr><td>anti-HAV IgM</td><td>hepatitis A</td></tr><tr><td>HBsAg, anti-HBc IgM</td><td>hepatitis B (i prozor)</td></tr><tr><td>anti-HCV + HCV RNK</td><td>hepatitis C (RNK zbog prozora)</td></tr><tr><td>anti-HEV IgM (± RNK)</td><td>hepatitis E</td></tr><tr><td>EBV, CMV</td><td>mononukleozni sindrom</td></tr><tr><td>paracetamol u krvi, anamneza lekova i suplemenata</td><td>toksično oštećenje</td></tr><tr><td>ANA, anti-SMA, IgG</td><td>autoimuni hepatitis</td></tr><tr><td>ceruloplazmin (mladi)</td><td>Vilsonova bolest</td></tr><tr><td>UZ, dopler</td><td>Budd-Chiari, ishemija, opstrukcija</td></tr></table>',
      'Visina ALT pomaže: > 1000 U/L – virusni, toksični (paracetamol – često > 3000), ishemijski („šok jetra”, brzo pada), retko kamen u prvim satima; < 500 – alkohol, masna jetra, holestaza, hronični hepatitisi.'],
      key: 'Akutni hepatitis: HAV IgM, HBsAg + anti-HBc IgM, anti-HCV + RNK, HEV IgM, lekovi, autoimuni.' },
    { k: 'case', h: 'Slučaj: pozitivan anti-HCV na sistematskom', b: 'Muškarac 52 godine, nalaz za posao. U mladosti kratko koristio drogu. Bez tegoba.',
      lab: [['anti-HCV', 'pozitivan (indeks 14,2)', '', '< 1,0', 'h'], ['HCV RNK', '2,4 × 10⁶', 'IU/mL', 'nemerljiva', 'h'], ['ALT', '68', 'U/L', '< 45', 'h'], ['AST', '74', 'U/L', '< 35', 'h'], ['Trombociti', '132', '× 10⁹/L', '150–400', 'l'], ['HBsAg / anti-HBc / anti-HBs', '− / + / −', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Hronični hepatitis C (aktivan) – terapija je indikovana; FIB-4 ≈ 3,5 sugeriše uznapredovalu fibrozu', 'Preležan hepatitis C', 'Lažno pozitivan anti-HCV', 'Akutni hepatitis C'], e: 'Visok signal antitela i merljiva RNK. FIB-4 = 52 × 74 / (132 × √68) ≈ 3,5 (> 3,25 = verovatna uznapredovala fibroza) – elastografija.' },
        { q: 'Zašto je važan anti-HBc pozitivan nalaz?', o: ['Preležan HBV se može reaktivirati tokom HCV terapije – pratiti ALT/HBV DNK', 'Znači aktivni hepatitis B', 'Nema značaja', 'Kontraindikacija za HCV terapiju'], e: 'Kada lek ukloni HCV, HBV može ponovo početi da se umnožava.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Pozitivan anti-HCV znači da pacijent ima aktivnu infekciju.', false, 'Treba HCV RNK; ~30 % je spontano izlečeno.'],
      ['Posle uspešne terapije anti-HCV postaje negativan.', false, 'Antitela ostaju; izlečenje se dokazuje nemerljivom RNK (SVR12).'],
      ['Hepatitis A može postati hroničan.', false, 'Nikada.'],
      ['Kod transplantiranih bolesnika HEV može biti hroničan sa negativnim antitelima.', true, 'Zato se meri HEV RNK.'],
      ['Anti-HCV kod deteta od 10 meseci HCV-pozitivne majke dokazuje infekciju deteta.', false, 'Majčina antitela; dete se testira RNK.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Hepatitis B; principi serologije; jetreni enzimi; HIV koinfekcija; vežbaonica.', to: ['l_hbv', 'l_serosn', 'l_enz', 'l_hiv', 'l_hepvez'] },
    { k: 'sum', pts: ['HAV: IgM = akutno, IgG = zaštita, nikad hroničan.', 'HCV: anti-HCV (ikada) → HCV RNK (sada); prozor 8–12 nedelja – RNK.', 'Izlečenje = SVR12; anti-HCV ostaje; reinfekcija = RNK; pre terapije HBsAg/anti-HBc.', 'Novorođenče: anti-HCV majčin do 18 meseci → RNK posle 2. meseca.', 'HEV: svinjetina, stariji muškarci, hroničan kod imunosuprimiranih (RNK).', 'Panel akutnog hepatitisa: A, B (+ IgM core), C (+ RNK), E, EBV/CMV, lekovi, autoimuni, Vilson.'] },
  ],
  test: [
    { q: 'anti-HCV pozitivan, HCV RNK negativna (dva puta):', o: ['Preležana/izlečena infekcija ili lažno pozitivan anti-HCV', 'Hronični hepatitis C', 'Akutni hepatitis C', 'Reinfekcija'], e: 'Nema virusa.' },
    { q: 'Ubod iglom pre 3 nedelje od HCV+ pacijenta, kako dokazati infekciju?', o: ['HCV RNK', 'anti-HCV', 'ALT', 'anti-HCV IgM'], e: 'Antitela još nisu nastala.' },
    { q: 'Anti-HAV IgM pozitivan:', o: ['Akutni hepatitis A', 'Vakcinisan', 'Hronični A', 'Preležan davno'], e: 'IgM.' },
    { q: 'SVR12 znači:', o: ['HCV RNK nemerljiva 12 nedelja posle terapije – izlečenje', 'anti-HCV negativan', 'ALT normalan 12 meseci', '12 nedelja terapije'], e: 'Trajni virusološki odgovor.' },
    { q: 'Stariji muškarac, ALT 1800, jede domaće kobasice, sve ostale serologije negativne:', o: ['Testirati anti-HEV IgM / HEV RNK', 'Sigurno lekovi', 'Hepatitis A', 'Nije potrebno ništa'], e: 'HEV genotip 3.' },
  ],
});

/* ================= HIV ================= */
const F_HIV = LINE({ xmax: 60, ymax: 112, ymin: 0, xt: [0, 10, 20, 30, 45, 60], yt: [], xl: 'dani od izloženosti', yl: 'nivo', al: 'Rana HIV infekcija i testovi',
  s: [{ p: [[0, 0], [8, 0], [12, 30], [18, 80], [24, 100], [30, 85], [40, 55], [50, 45], [60, 42]], c: 'b', l: 'HIV RNK', lx: 24.5, ly: 104, la: 'start' },
    { p: [[0, 0], [13, 0], [16, 35], [20, 60], [26, 40], [32, 10], [38, 0]], c: 'd', l: 'p24 antigen', lx: 1, ly: 66, la: 'start' },
    { p: [[0, 0], [20, 0], [24, 25], [30, 60], [40, 85], [60, 95]], c: 'a', l: 'antitela', lx: 44, ly: 76, la: 'start' }], vx: [[10, 'RNK'], [18, '4. gen.'], [45, '']] });
addLesson({
  id: 'l_hiv', m: 'ser', ic: '🔴', min: 24,
  t: 'HIV: testiranje i praćenje',
  d: 'Testovi 4. generacije (antigen p24 + antitela), prozor, potvrda i razlikovanje HIV-1/HIV-2, akutna infekcija, lažno pozitivni i negativni nalazi, novorođenče, CD4 i virusno opterećenje, U=U, efekti antiretrovirusnih lekova na nalaze',
  uvod: 'HIV napada <b>CD4+ T-limfocite</b> – dirigente imunskog sistema. Bez lečenja, za ~8–10 godina njihov broj padne toliko da nastaju oportunističke infekcije i tumori (AIDS). Sa današnjom terapijom osoba sa HIV-om živi normalan životni vek, a kada je virus nemerljiv – <b>ne prenosi ga seksualnim putem</b>. Laboratorija je tu presudna: rano otkrivanje, potvrda, praćenje terapije i prepoznavanje efekata lekova. HIV rezultat je <b>poverljiv podatak</b> – saopštava ga lekar, lično.',
  pre: ['l_serosn'],
  cilj: ['objasniš šta mere testovi 4. generacije i koliki je prozor', 'primeniš algoritam potvrde pozitivnog skrininga', 'prepoznaš akutnu HIV infekciju', 'tumačiš CD4 i virusno opterećenje', 'znaš kako antiretrovirusni lekovi menjaju kreatinin, bilirubin i druge nalaze'],
  rel: ['l_serosn', 'l_hbv', 'l_hav', 'l_ebv', 'l_hepvez'],
  steps: [
    { k: 't', h: 'Šta se pojavljuje i kada', b: [
      ['<b>HIV RNK</b> (PCR) – merljiva već ~<b>10 dana</b> posle izloženosti.', '<b>p24 antigen</b> (protein kapsida) – ~<b>15–20 dana</b>, prolazno (nestaje kada nastanu antitela koja ga vežu).', '<b>Antitela</b> – ~<b>3–4 nedelje</b>, doživotno.', '<b>Testovi 4. generacije</b> (kombinovani: antigen p24 + antitela na HIV-1 i HIV-2) otkrivaju infekciju ~<b>18–20 dana</b> posle izloženosti. <b>Negativan test 6 nedelja (45 dana) posle izloženosti</b> praktično isključuje infekciju.', 'Brzi testovi i samotestovi uglavnom mere samo antitela – prozor do <b>90 dana</b>.'],
      'Akutna infekcija (2–4 nedelje posle izloženosti) često liči na mononukleozu ili grip: temperatura, angina, osip, limfadenopatija, ulceracije usta, ponekad meningitis. Tada je virusa u krvi najviše (velika zaraznost), a antitela još nema – test 4. generacije je obično pozitivan (p24), ali potvrdni test antitela može biti negativan ili nejasan → <b>HIV RNK</b>.'],
      v: F_HIV,
      key: 'RNK ~10 d, p24 ~15–20 d, antitela ~3–4 ned. Test 4. generacije negativan posle 45 dana isključuje HIV.' },
    { k: 't', h: 'Od skrininga do dijagnoze', b: [
      ['<b>1. Skrining</b>: kombinovani test 4. generacije (vrlo osetljiv). Negativan → nema HIV (ako je prošlo > 6 nedelja od rizika).', '<b>2. Reaktivan skrining</b> → <b>potvrdni test</b>: imunoblot ili test razlikovanja HIV-1/HIV-2 antitela. Pozitivan → HIV infekcija; razlikuje se tip (HIV-2 – zapadna Afrika – sporiji tok, drugačija terapija).', '<b>3. Skrining reaktivan, potvrda negativna ili nejasna</b> → <b>HIV RNK</b>: pozitivna = akutna infekcija (antitela još nisu „sazrela”); negativna = lažno pozitivan skrining.', '<b>Uvek novi uzorak</b> za potvrdu identiteta pre saopštavanja dijagnoze.'],
      '<b>Lažno pozitivni</b> skrining (kod niske prevalencije većina reaktivnih nalaza kod osoba bez rizika je lažna!): trudnoća, autoimune bolesti, nedavne vakcinacije, hemodijaliza, transfuzije, maligniteti, heterofilna antitela. <b>Lažno negativni</b>: prozor, retko teška hipogamaglobulinemija, osobe na profilaksi (PrEP) kod kojih antitela kasne.'],
      key: 'Reaktivan skrining nije dijagnoza: potvrdni test + RNK kod neslaganja + novi uzorak.' },
    { k: 't', h: 'Novorođenče HIV-pozitivne majke', b: [
      ['Majčina IgG antitela prolaze placentu i mogu se meriti kod deteta <b>do 18 meseci</b> (i duže) – <b>antitela ne dokazuju infekciju deteta</b>.', 'Dijagnoza kod deteta: <b>HIV RNK/DNK (PCR)</b> pri rođenju, sa 6 nedelja i sa 3–4 meseca (zavisno od protokola); dva negativna PCR posle 1 i 4 meseca praktično isključuju infekciju (kod nedojenog deteta).', 'Uz terapiju majke (nemerljiv virus) i profilaksu deteta prenos je < 1 %.'] ] },
    { k: 't', h: 'Praćenje: CD4 i virusno opterećenje', b: [
      ['<b>CD4+ limfociti</b> (protočna citometrija, apsolutni broj × 10⁶/L ili ćelija/µL): normalno ~500–1500. <b>&lt; 200 = AIDS</b> (rizik Pneumocystis pneumonije → profilaksa); &lt; 100 – toksoplazma, kriptokok; &lt; 50 – CMV, MAC. CD4 % je stabilniji od apsolutnog broja (koji zavisi od ukupnih leukocita i limfocita – pada npr. u akutnoj bolesti, posle splenektomije raste).', '<b>Virusno opterećenje</b> (HIV RNK, kopija/mL): cilj terapije je <b>nemerljivo (&lt; 50)</b> za 3–6 meseci. Prolazni „blipovi” do ~200 nisu neuspeh; ponovljeno > 200 – virusološki neuspeh → test rezistencije, provera uzimanja lekova i interakcija.', '<b>U=U</b> (nemerljivo = neprenosivo): stabilno nemerljiv virus znači da nema seksualnog prenosa.', 'Pri dijagnozi: test rezistencije, <b>HLA-B*57:01</b> (pre abakavira – reakcija preosetljivosti), HBV (HBsAg, anti-HBc, anti-HBs), HCV, sifilis, toksoplazma IgG, CMV IgG, tuberkulozni test, lipidi, glukoza, kreatinin, urin.'] ],
      key: 'CD4 < 200 = AIDS. Cilj terapije: RNK < 50. Nemerljivo = neprenosivo.' },
    { k: 't', h: 'HIV i drugi laboratorijski nalazi', b: [
      ['Nelečen HIV: <b>limfopenija</b>, anemija hronične bolesti, <b>trombocitopenija</b> (imunska – ponekad prvi znak!), poliklonska <b>hipergamaglobulinemija</b> (visoki ukupni proteini, široka gama zona; veći jaz između ukupnih proteina i albumina), visok β2-mikroglobulin, lažno pozitivni autoimuni i serološki testovi.', '<b>Lekovi menjaju nalaze</b>:'],
      '<table class="mini"><tr><th>Lek</th><th>Nalaz</th><th>Značenje</th></tr><tr><td>dolutegravir, biktegravir, rilpivirin, kobicistat</td><td>kreatinin ↑ 10–15 µmol/L u prvim nedeljama</td><td>koče tubularnu sekreciju kreatinina (OCT2/MATE1) – <b>GFR se ne menja</b>; stabilan porast nije oštećenje</td></tr><tr><td>tenofovir dizoproksil (TDF)</td><td>fosfat ↓, glukozurija uz normalnu glukozu, proteinurija</td><td>tubulopatija (Fanconi), pad GFR; gubitak kosti</td></tr><tr><td>atazanavir</td><td>indirektni bilirubin ↑ (žutica)</td><td>koči UGT1A1 kao kod Žilberovog sindroma – bezopasno</td></tr><tr><td>abakavir</td><td>–</td><td>HLA-B*57:01 pre uvođenja</td></tr><tr><td>efavirenz</td><td>GGT ↑, lipidi ↑, lažno pozitivan test na kanabinoide/benzodiazepine</td><td>enzimska indukcija</td></tr><tr><td>zidovudin (stariji)</td><td>MCV ↑ (makrocitoza), anemija</td><td>koči sintezu DNK</td></tr><tr><td>inhibitori proteaze (pojačani)</td><td>trigliceridi, LDL ↑</td><td>metabolički efekti</td></tr></table>'],
      key: 'Dolutegravir/kobicistat: kreatinin ↑ bez pada GFR. TDF: fosfat ↓, glukozurija. Atazanavir: indirektni bilirubin ↑.' },
    { k: 'case', h: 'Slučaj: kreatinin posle promene terapije', b: 'Muškarac 41 godina, HIV, stabilan, virus nemerljiv. Pre 6 nedelja prebačen na kombinaciju sa dolutegravirom. Nefrolog konsultovan zbog „pada bubrežne funkcije”.',
      lab: [['Kreatinin pre', '84', 'µmol/L', '62–106', ''], ['Kreatinin sada', '98', 'µmol/L', '62–106', ''], ['eGFR (kreatinin) pre / sada', '98 / 82', 'mL/min/1,73m²', '> 90', ''], ['Cistatin C pre / sada', '0,86 / 0,85', 'mg/L', '< 1,0', ''], ['UACR', '0,8', 'mg/mmol', '< 3', ''], ['Fosfat', '1,1', 'mmol/L', '0,8–1,5', ''], ['HIV RNK', '< 20', 'kopija/mL', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Očekivan porast kreatinina zbog blokade tubularne sekrecije – GFR nepromenjen (cistatin C isti)', 'Akutna bubrežna insuficijencija – prekinuti terapiju', 'Tubulopatija od tenofovira', 'Rabdomioliza'], e: 'Porast od ~15 µmol/L u prvim nedeljama, zatim plato. Cistatin C ne zavisi od tubularne sekrecije kreatinina i potvrđuje očuvan GFR.' },
        { q: 'Kada bi bila potrebna dalja procena?', o: ['Ako kreatinin nastavi da raste posle prvih 1–3 meseca, ili se pojave proteinurija, glukozurija, nizak fosfat', 'Nikada', 'Odmah, svaki porast', 'Samo ako HIV RNK poraste'], e: 'Progresivni porast ili znaci tubulopatije (posebno uz tenofovir) traže nefrološku procenu.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Negativan test 4. generacije 10 dana posle rizika isključuje HIV.', false, 'Prozor; isključuje tek ~45 dana posle rizika.'],
      ['Reaktivan skrining kod trudnice bez rizika može biti lažno pozitivan.', true, 'Zato potvrdni test i RNK.'],
      ['Pozitivna HIV antitela kod deteta od 8 meseci dokazuju infekciju.', false, 'Majčina antitela; dete se testira PCR-om.'],
      ['Dolutegravir povećava kreatinin bez stvarnog pada GFR.', true, 'Koči tubularnu sekreciju kreatinina.'],
      ['CD4 ispod 200/µL definiše AIDS.', true, 'Uz profilaksu Pneumocystis.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi serologije; hepatitisi (koinfekcija, isti putevi prenosa); EBV (mononukleozni sindrom); vežbaonica.', to: ['l_serosn', 'l_hbv', 'l_hav', 'l_ebv', 'l_hepvez'] },
    { k: 'sum', pts: ['RNK ~10 d, p24 ~15–20 d, antitela ~3–4 ned; 4. generacija negativna posle 45 dana isključuje.', 'Reaktivan skrining → potvrdni test (HIV-1/2) → RNK kod neslaganja; novi uzorak.', 'Akutna infekcija: mononukleozni sindrom, p24/RNK +, antitela još slaba.', 'Novorođenče: majčina antitela do 18 meseci → PCR.', 'CD4 < 200 = AIDS; cilj RNK < 50; U=U.', 'Lekovi: dolutegravir/kobicistat kreatinin ↑ (GFR isti), TDF fosfat ↓ i glukozurija, atazanavir bilirubin ↑, abakavir – HLA-B*57:01.'] },
  ],
  test: [
    { q: 'Test 4. generacije meri:', o: ['p24 antigen i HIV-1/2 antitela', 'Samo antitela', 'Samo RNK', 'CD4'], e: 'Kombinovani test.' },
    { q: 'Skrining reaktivan, potvrdni test negativan, simptomi mononukleoze, rizik pre 3 nedelje:', o: ['Uraditi HIV RNK – moguća akutna infekcija', 'Lažno pozitivan – završeno', 'Ponoviti za 1 godinu', 'CD4'], e: 'Antitela još nisu sazrela.' },
    { q: 'Cilj antiretrovirusne terapije:', o: ['HIV RNK < 50 kopija/mL', 'Negativna antitela', 'CD4 > 2000', 'p24 pozitivan'], e: 'Nemerljiv virus.' },
    { q: 'Atazanavir i žutica sa indirektnim bilirubinom 60, ALT normalan:', o: ['Očekivan, bezopasan efekat leka (UGT1A1)', 'Hepatitis', 'Hemoliza', 'Holestaza'], e: 'Kao Žilber.' },
    { q: 'Pre abakavira obavezno:', o: ['HLA-B*57:01', 'G6PD', 'TPMT', 'Kariotip'], e: 'Reakcija preosetljivosti.' },
  ],
});

/* ================= VEŽBAONICA ================= */
addLesson({
  id: 'l_hepvez', m: 'ser', ic: '🧩', min: 18,
  t: 'Vežbaonica: hepatitisi i HIV',
  d: '12 nalaza – kombinacije HBV markera, HCV antitela i RNK, HAV/HEV, HIV skrining i potvrda, efekti lekova',
  uvod: 'Za HBV: <b>HBsAg</b> (virus?), <b>anti-HBc</b> (prava infekcija?), <b>anti-HBc IgM</b> (akutno?), <b>anti-HBs</b> (zaštita?). Za HCV: <b>antitela</b> (ikada?) → <b>RNK</b> (sada?). Za HIV: koliko je prošlo od rizika, skrining → potvrda → RNK.',
  pre: ['l_hbv', 'l_hav', 'l_hiv'],
  cilj: ['brzo tumačiš markere hepatitisa', 'pravilno vodiš HIV algoritam'],
  rel: ['l_hbv', 'l_hav', 'l_hiv', 'l_servez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['HBsAg', '−', '', ''], ['anti-HBc', '+', '', 'h'], ['anti-HBs', '+ (85 IU/L)', '', '']]) + 'Tumačenje?', o: ['Preležan hepatitis B, imun (rizik reaktivacije pri imunosupresiji)', 'Vakcinisan', 'Hronični HBV', 'Akutni HBV'], e: 'anti-HBc + anti-HBs.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['HBsAg', '−', '', ''], ['anti-HBc', '−', '', ''], ['anti-HBs', '4 IU/L', '≥ 10', 'l'], ['Anamneza', 'medicinska sestra, vakcinisana pre 15 godina', '', '']]) + 'Tumačenje?', o: ['Anti-HBs opao; jedna buster doza pa provera anti-HBs za 1–2 meseca', 'Hronični HBV', 'Preležala', 'Ne treba ništa ni kod izloženosti'], e: 'Ako posle bustera anti-HBs poraste – memorija postoji.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['HBsAg', '+', '', 'h'], ['anti-HBc IgM', '−', '', ''], ['HBeAg / anti-HBe', '− / +', '', ''], ['HBV DNK', '86 000 IU/mL', '', 'h'], ['ALT', '96 (i pre 6 meseci 110)', '< 45', 'h']]) + 'Tumačenje?', o: ['HBeAg-negativni hronični hepatitis B – kandidat za terapiju', 'Neaktivni nosilac', 'Akutni HBV', 'Izlečen'], e: 'DNK > 2000 i ALT povišen uprkos negativnom HBeAg.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['HBsAg', '−', '', ''], ['anti-HBc', '+', '', 'h'], ['anti-HBc IgM', '−', '', ''], ['anti-HBs', '−', '', ''], ['HBV DNK', 'nemerljiva', '', '']]) + 'Pacijentkinja pred terapiju rituksimabom. Tumačenje i postupak?', o: ['Izolovano anti-HBc (verovatno davno preležano) – antivirusna profilaksa uz rituksimab', 'Ništa – HBsAg je negativan', 'Vakcinisana', 'Akutni HBV'], e: 'Anti-CD20 terapija nosi visok rizik reaktivacije.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['HBsAg', '+', '', 'h'], ['HBV DNK', '120 IU/mL', '', ''], ['ALT', '310 (do sada normalan)', '< 45', 'h'], ['anti-HDV', '+', '', 'h']]) + 'Šta objašnjava pogoršanje?', o: ['Hepatitis D (superinfekcija) – HDV RNK', 'Reaktivacija HBV', 'Akutni HBV', 'Masna jetra'], e: 'Niska HBV DNK uz aktivan hepatitis i anti-HDV.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['anti-HCV', 'pozitivan (indeks 1,3)', '< 1,0', 'h'], ['HCV RNK', 'nemerljiva', '', ''], ['Anamneza', 'trudnoća, bez rizika', '', '']]) + 'Tumačenje?', o: ['Verovatno lažno pozitivan anti-HCV (nizak signal) ili preležana infekcija – nema aktivnog HCV', 'Hronični HCV', 'Akutni HCV', 'Lečiti posle porođaja'], e: 'RNK negativna; nizak indeks govori za nespecifičnu reakciju.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['anti-HCV', '+', '', 'h'], ['HCV RNK (2 god. posle izlečenja)', '3,2 × 10⁵ IU/mL', '', 'h'], ['SVR12', 'bio postignut', '', '']]) + 'Tumačenje?', o: ['Reinfekcija HCV – ponovo lečiti, savetovanje o smanjenju rizika', 'Relaps nemoguć – greška', 'Preležana infekcija', 'Lažno pozitivno'], e: 'Posle SVR12 nova RNK = nova infekcija.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['anti-HAV IgM', '+', '', 'h'], ['anti-HAV IgG', '+', '', 'h'], ['ALT', '2400', '< 45', 'h'], ['Anamneza', 'povratak sa putovanja pre 4 nedelje', '', '']]) + 'Tumačenje?', o: ['Akutni hepatitis A', 'Vakcinisan', 'Stari hepatitis A', 'Hronični A'], e: 'IgM; IgG se javlja rano.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['HIV 4. gen. skrining', 'reaktivan', '', 'h'], ['Potvrdni test (HIV-1/2 antitela)', 'pozitivan HIV-1', '', 'h'], ['Novi uzorak', 'reaktivan', '', 'h']]) + 'Tumačenje?', o: ['HIV-1 infekcija potvrđena – lično saopštavanje, CD4, RNK, rezistencija, upućivanje', 'Lažno pozitivno', 'Akutna infekcija bez antitela', 'HIV-2'], e: 'Potvrđeno na dva uzorka.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['HIV 4. gen. skrining', 'reaktivan (nizak signal)', '', 'h'], ['Potvrdni test', 'negativan', '', ''], ['HIV RNK', 'nemerljiva', '', ''], ['Anamneza', 'bez rizika, autoimuna bolest', '', '']]) + 'Tumačenje?', o: ['Lažno pozitivan skrining – nema HIV infekcije', 'Akutna HIV infekcija', 'HIV-2', 'Elitni kontrolor'], e: 'Potvrda i RNK negativni.' },
    { k: 'q', h: 'Nalaz 11', q: LT([['HIV 4. gen. test', 'negativan', '', ''], ['Vreme od rizičnog kontakta', '12 dana', '', '']]) + 'Šta reći?', o: ['Test ne isključuje infekciju – ponoviti posle 6 nedelja; razmotriti PEP ako je < 72 h (ovde kasno)', 'HIV isključen', 'Ponoviti za 1 godinu', 'Uraditi CD4'], e: 'Prozor.' },
    { k: 'q', h: 'Nalaz 12', q: LT([['Kreatinin', '135 (pre 2 godine 88)', '62–106', 'h'], ['Fosfat', '0,6', '0,8–1,5', 'l'], ['Glukoza u urinu', 'pozitivna', '', 'h'], ['Glukoza u krvi', '5,1', '', ''], ['Terapija', 'tenofovir dizoproksil, 6 godina', '', '']]) + 'Tumačenje?', o: ['Tubulopatija (Fanconi) od tenofovir-dizoproksila – promena terapije', 'Dijabetes', 'Efekat dolutegravira bez značaja', 'Normalno starenje'], e: 'Glukozurija uz normalnu glukozu i nizak fosfat = proksimalni tubul.' },
    { k: 'sum', pts: ['HBV: s = virus, anti-s = zaštita, c = infekcija, c-IgM = akutno; izolovano anti-HBc pre rituksimaba → profilaksa.', 'HBeAg− + DNK > 2000 + ALT ↑ = hepatitis.', 'HDV kod HBsAg+ sa pogoršanjem i niskom DNK.', 'HCV: antitela + RNK; posle SVR reinfekcija = RNK.', 'HIV: prozor 45 dana; potvrda; lažno pozitivni kod niskog rizika.', 'Lekovi: TDF tubulopatija, dolutegravir lažni pad GFR.'] },
  ],
  test: [
    { q: 'Samo anti-HBs pozitivan:', o: ['Vakcinisan', 'Preležao', 'Nosilac', 'Prozor'], e: 'Bez anti-HBc.' },
    { q: 'anti-HCV+, RNK+:', o: ['Aktivna HCV infekcija', 'Preležana', 'Lažno pozitivno', 'Vakcinisan'], e: 'Virus prisutan.' },
    { q: 'HIV test 4. generacije negativan 60 dana posle rizika:', o: ['HIV praktično isključen', 'Ponoviti za 2 dana', 'Ne govori ništa', 'Uraditi CD4'], e: 'Posle 45 dana.' },
  ],
});

(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id), l = LES.splice(i, 1)[0]; LES.splice(LES.findIndex((x) => x.id === after) + 1, 0, l); };
  mv('l_hbv', 'l_bor'); mv('l_hav', 'l_hbv'); mv('l_hiv', 'l_hav'); mv('l_servez', 'l_hiv'); mv('l_hepvez', 'l_servez');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_serosn', ['l_hbv', 'l_hav', 'l_hiv']); add('l_enz', ['l_hbv', 'l_hav']); add('l_bili', ['l_hbv']); add('l_ebv', ['l_hiv']);
})();
