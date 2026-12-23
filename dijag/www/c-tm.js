/* Modul: Tumorski markeri – principi, PSA, AFP/hCG/LDH, CEA, CA-125, CA 15-3, CA 19-9, vežbaonica */
'use strict';
MODS.push({ id: 'tm', t: 'Tumorski markeri', ic: '🎗️', d: 'Kada marker pomaže, a kada zbunjuje: osetljivost i PPV, poluživot i kinetika, hook efekat; PSA, AFP, hCG, LDH, CEA, CA-125/HE4, CA 15-3, CA 19-9' });

const gau = (m, s, h, a, b) => { const p = []; for (let x = a; x <= b + 1e-9; x += (b - a) / 40) p.push([+x.toFixed(2), +(h * Math.exp(-((x - m) ** 2) / (2 * s * s))).toFixed(2)]); return p; };
const F_OVL = LINE({ xmin: 0, xmax: 20, ymax: 11, ymin: 0, xt: [0, 4, 8, 12, 16, 20], yt: [], xl: 'vrednost markera', yl: 'broj osoba', al: 'Preklapanje zdravih/benignih i bolesnih', vx: [[6, 'granica']],
  s: [{ p: gau(3.5, 1.8, 10, 0, 12), c: 'a', l: 'zdravi i benigna stanja', lx: 6.6, ly: 7.2, la: 'start' }, { p: gau(9, 3.4, 3.2, 0, 20), c: 'b', l: 'karcinom', lx: 12.5, ly: 3.4, la: 'start' }] });
const F_TMHL = LINE({ xmax: 28, ymax: 110, ymin: 0, xt: [0, 7, 14, 21, 28], yt: [25, 50, 75, 100], xl: 'dani posle operacije', yl: '% početne vrednosti', al: 'Pad markera posle potpunog uklanjanja tumora',
  s: [{ p: [[0, 100], [1.5, 50], [3, 25], [4.5, 12.5], [6, 6], [9, 1], [14, 0]], c: 'b', l: 'hCG (t½ 1–2 d)', lx: 2.5, ly: 55, la: 'start' },
    { p: [[0, 100], [6, 50], [12, 25], [18, 12.5], [24, 6], [28, 4]], c: 'a', l: 'AFP (t½ 5–7 d)', lx: 12.5, ly: 40, la: 'start' },
    { p: [[0, 100], [6, 85], [12, 72], [18, 70], [24, 70], [28, 70]], c: 'd', l: 'ostatak tumora', lx: 27.5, ly: 82, dots: false }] });

/* ================= 1. PRINCIPI ================= */
addLesson({
  id: 'l_tmosn', m: 'tm', ic: '🎯', min: 20,
  t: 'Tumorski markeri: kada pomažu, kada zbunjuju',
  d: 'Šta je tumorski marker, zašto (skoro) nijedan nije za skrining, osetljivost, specifičnost i PPV, poluživot i kinetika, isti test u istoj laboratoriji, hook efekat, heterofilna antitela, lažni porasti',
  uvod: 'Tumorski marker je supstanca koju tumor proizvodi (ili koju telo proizvodi kao odgovor na tumor) i koja se može izmeriti u krvi. Većinu ih prave i <b>zdrave ćelije</b> – samo u manjoj količini – a raste i kod brojnih <b>benignih</b> bolesti. Zato je pravilo: <b>marker ne postavlja dijagnozu karcinoma</b>. Njegova prava vrednost je praćenje već dijagnostikovane bolesti – i tu je izuzetno koristan.',
  pre: [],
  cilj: ['objasniš zašto markeri nisu za skrining zdravih', 'znaš četiri dobre primene markera', 'tumačiš pad markera posle lečenja prema poluživotu', 'prepoznaš analitičke zamke: hook efekat, heterofilna antitela, promena metode'],
  rel: ['l_psa', 'l_tmgerm', 'l_tmca', 'l_ref', 'l_qc'],
  steps: [
    { k: 't', h: 'Zašto marker nije test za karcinom', b: [
      ['Vrednosti kod zdravih, benignih bolesti i ranog karcinoma se <b>preklapaju</b>. Rani tumor je mali i pravi malo markera – baš onda kada bi otkrivanje bilo najkorisnije, marker je najčešće normalan (niska <b>osetljivost</b>).', 'Benigna stanja podižu markere (niska <b>specifičnost</b>): upala, ciroza, bubrežna insuficijencija, menstruacija, endometrioza, pušenje, holestaza, trudnoća.', 'Kod retke bolesti u opštoj populaciji i test sa specifičnošću 95 % daje <b>mnogo više lažno pozitivnih</b> nego pravih: <b>pozitivna prediktivna vrednost (PPV)</b> je niska. Svaki lažni pozitivan nalaz znači strah, snimanja, biopsije.'],
      'Primer: CA-125 kod žene bez simptoma – na 10 000 žena posle menopauze ~4 imaju karcinom jajnika; povišen CA-125 imaće ~1–2 od njih (rani stadijum!) i ~200 zdravih. PPV < 1 %.'],
      v: F_OVL,
      key: 'Rani karcinom – marker često normalan. Benigna stanja – marker često visok. Zato nije za skrining.' },
    { k: 't', h: 'Gde marker zaista pomaže', b: [
      ['<b>1. Praćenje odgovora na terapiju</b> – pad markera prati smanjenje tumora (ako je marker bio povišen pre lečenja!).', '<b>2. Otkrivanje recidiva</b> posle lečenja – porast markera često prethodi vidljivom recidivu za mesece (CEA kod kolorektalnog, PSA posle prostatektomije, CA-125 kod jajnika, hCG kod trofoblastnih tumora).', '<b>3. Prognoza i stadijum</b> – kod tumora testisa (AFP, hCG, LDH ulaze u stadijum), hCG kod trofoblastne bolesti.', '<b>4. Pomoć u dijagnozi kod simptomatskih</b> – uz snimanje: CA-125 kod tumora u maloj karlici (indeks RMI/ROMA), AFP kod čvora u cirotičnoj jetri, PSA kod simptoma prostate.'],
      'Jedini markeri sa prihvaćenim (ograničenim) ulogama u ranom otkrivanju: <b>PSA</b> (uz razgovor o koristi i šteti, kod muškaraca 50–70 god.) i <b>AFP + ultrazvuk</b> kod ciroze (nadzor hepatocelularnog karcinoma). U visokorizičnim grupama ponekad CA-125 + UZ (BRCA) i kalcitonin (MEN2).'],
      key: 'Marker = praćenje poznate bolesti (odgovor, recidiv, prognoza). Pre lečenja izmeri „početnu vrednost”.' },
    { k: 't', h: 'Kinetika: poluživot govori da li je sve uklonjeno', b: [
      'Posle potpunog uklanjanja tumora marker pada prema svom <b>poluživotu</b>: svakih t½ prepolovi se. Za ~5 poluživota stiže do normale.',
      '<table class="mini"><tr><th>Marker</th><th>t½ (orijentaciono)</th></tr><tr><td>hCG</td><td>1–2 dana (24–36 h)</td></tr><tr><td>PSA</td><td>2–3 dana</td></tr><tr><td>CEA</td><td>3–8 dana</td></tr><tr><td>AFP</td><td>5–7 dana</td></tr><tr><td>CA-125</td><td>~5 dana (do 2 nedelje)</td></tr><tr><td>CA 19-9</td><td>4–8 dana</td></tr></table>',
      ['<b>Sporiji pad od očekivanog</b> ili zaustavljanje (plato) iznad normale → ostatak tumora ili metastaze.', 'Posle radikalne prostatektomije PSA treba da postane <b>nemerljiv</b> (< 0,1 µg/L) za 4–6 nedelja – PSA nema drugog izvora.', '<b>Tumorska liza (flare)</b>: u prvim nedeljama hemoterapije marker može prolazno <b>porasti</b> jer ćelije koje propadaju izbacuju sadržaj – ne treba prerano zaključiti da terapija ne deluje.'] ],
      v: F_TMHL,
      key: 'Pad brzinom poluživota = sve uklonjeno. Plato iznad normale = ostatak. Rani prolazni porast na hemoterapiji = flare.' },
    { k: 't', h: 'Isti test, ista laboratorija', b: [
      ['Markeri su <b>glikoproteini sa mnogo oblika</b> (izoformi); antitela različitih proizvođača prepoznaju različite delove. Rezultat CA-125, CA 15-3, CA 19-9, PSA, hCG <b>ne može se direktno porediti</b> između metoda – razlike mogu biti 20–50 %.', 'Laboratorija na nalazu navodi metodu; kod promene metode pacijentu se meri paralelno („nova polazna vrednost”).', 'Značajna promena se procenjuje prema <b>RCV</b> (lekcija o tumačenju broja): za CEA i CA-125 tipično > 25–35 % između dva merenja; za trend su potrebne bar 2–3 vrednosti.'] ] },
    { k: 't', h: 'Analitičke zamke', b: [
      ['<b>Hook efekat</b> („efekat kuke”, prozona): kod „sendvič” imunotesta, ogromna količina antigena istovremeno zasiti i antitelo za hvatanje i obeleženo antitelo – sendvič se ne formira i rezultat je <b>lažno nizak</b>. Tipično kod hCG (molarna trudnoća, horiokarcinom), PSA kod metastatskog karcinoma, prolaktina (makroadenom), CA-125, feritina. Rešenje: <b>razblaženje</b> uzorka – ako je razblažen uzorak „viši”, bio je hook.', '<b>Heterofilna antitela i HAMA</b> (posle terapije mišjim antitelima, kontakt sa životinjama) premošćuju antitela testa → <b>lažno visok</b> marker koji se ne menja razblaženjem linearno; ne slaže se sa drugim metodama. Kod hCG: lažno pozitivan hCG u serumu, a <b>negativan u urinu</b> (heterofilna antitela ne prolaze u urin) – „fantomski hCG” zbog kojeg su žene nepotrebno lečene hemoterapijom.', '<b>Biotin</b> u visokim dozama – lažno niski ili visoki rezultati u zavisnosti od formata testa.', '<b>Kontaminacija</b>: CEA i CA 19-9 iz pljuvačke ili znoja kod rukovanja uzorkom; PSA posle masaže prostate, biopsije, cistoskopije, katetera.'],
      'Pravilo: marker koji se ne uklapa u kliniku → razblaženje, druga metoda, test u urinu (hCG), PEG.'],
      key: 'Ogroman tumor + „umereno” visok ili normalan marker → hook (razblaži). Visok marker bez bolesti → heterofilna antitela (druga metoda, urin).' },
    { k: 'tf', h: 'Proveri', items: [
      ['Normalan CEA isključuje karcinom debelog creva.', false, 'Kod ranih stadijuma CEA je povišen samo kod ~30 %.'],
      ['Posle radikalne prostatektomije PSA treba da bude praktično nemerljiv.', true, 'Nema više tkiva prostate koje bi ga proizvodilo.'],
      ['Ako je marker pre operacije bio normalan, njegovo praćenje posle operacije je korisno.', false, 'Tumor koji ne luči marker neće ga lučiti ni u recidivu (uz retke izuzetke).'],
      ['Lažno pozitivan hCG u serumu zbog heterofilnih antitela biće negativan u urinu.', true, 'Antitela su prevelika da bi prošla kroz glomerul.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'PSA; markeri germinativnih tumora (AFP, hCG, LDH); CEA, CA-125, CA 15-3, CA 19-9; RCV i kontrola kvaliteta.', to: ['l_psa', 'l_tmgerm', 'l_tmca', 'l_ref', 'l_pank'] },
    { k: 'sum', pts: ['Preklapanje zdravih i bolesnih → niska osetljivost za rani karcinom i niska PPV u opštoj populaciji.', 'Upotreba: odgovor na terapiju, recidiv, prognoza, pomoć uz snimanje kod simptomatskih.', 'Poluživot: hCG 1–2 d, PSA 2–3 d, AFP 5–7 d; plato = ostatak; flare na početku hemoterapije.', 'Ista metoda, ista laboratorija; promena > RCV.', 'Hook → razblaženje; heterofilna antitela → druga metoda, urin; biotin; kontaminacija.'] },
  ],
  test: [
    { q: 'Glavna primena većine tumorskih markera:', o: ['Praćenje poznate bolesti (odgovor, recidiv)', 'Skrining zdravih', 'Postavljanje dijagnoze bez biopsije', 'Određivanje krvne grupe'], e: 'Niska osetljivost i specifičnost u ranoj fazi.' },
    { q: 'hCG posle orhiektomije pada sa 8000 na 4000 za 1,5 dan, zatim stalno:', o: ['Očekivano – t½ hCG 1–2 dana', 'Ostatak tumora', 'Hook efekat', 'Greška'], e: 'Odgovara poluživotu; prati se do normale.' },
    { q: 'Veliki tumor, hCG „samo” 300 IU/L; posle razblaženja 1:1000 – 280 000:', o: ['Hook efekat', 'Heterofilna antitela', 'Biotin', 'Normalno'], e: 'Višak antigena prekida sendvič.' },
    { q: 'Visok hCG u serumu kod žene bez trudnoće i bez tumora, urin negativan:', o: ['Heterofilna antitela (fantomski hCG)', 'Rana trudnoća', 'Horiokarcinom', 'Hook'], e: 'Antitela ne prolaze u urin.' },
    { q: 'Zašto se rezultat CA-125 iz dve laboratorije ne poredi direktno?', o: ['Različita antitela prepoznaju različite oblike antigena', 'CA-125 je nestabilan', 'Zbog dnevnog ritma', 'Zbog hemolize'], e: 'Heterogeni glikoproteini.' },
  ],
});

/* ================= 2. PSA ================= */
addLesson({
  id: 'l_psa', m: 'tm', ic: '🔵', min: 20,
  t: 'PSA: prostata, a ne samo karcinom',
  d: 'Šta je PSA i zašto raste, uzroci porasta, slobodni/ukupni PSA, gustina PSA, brzina, 5-ARI lekovi (finasterid), uzorkovanje, praćenje posle prostatektomije i zračenja, biohemijski recidiv',
  uvod: 'PSA (prostata-specifični antigen) je enzim (serinska proteaza) koji prostata luči u spermu da bi je razredila. U krv dospeva samo mala količina – više kada je prostata veća, upaljena ili kada je njena arhitektura narušena tumorom. PSA je <b>specifičan za prostatu, ali ne za karcinom</b>.',
  pre: ['l_tmosn'],
  cilj: ['nabrojiš uzroke porasta PSA', 'tumačiš slobodni PSA i gustinu PSA', 'koriguješ PSA kod terapije finasteridom', 'pratiš PSA posle lečenja i prepoznaš biohemijski recidiv'],
  rel: ['l_tmosn', 'l_hipog', 'l_tmvez'],
  steps: [
    { k: 't', h: 'Zašto PSA raste', b: [
      ['<b>Benigna hiperplazija prostate (BHP)</b> – najčešće: ~0,1–0,2 µg/L po gramu tkiva; velika prostata (80 g) može imati PSA 8–10 bez karcinoma.', '<b>Prostatitis</b> i infekcija mokraćnih puteva – PSA može skočiti na 20–50; posle lečenja pada za 6–8 nedelja.', '<b>Manipulacije</b>: biopsija (čekati 6 nedelja), cistoskopija, kateter, retencija urina; ejakulacija (48 h), intenzivna vožnja bicikla – prolazno.', '<b>Karcinom prostate</b> – tumorske ćelije narušavaju bazalnu membranu pa PSA lakše „curi” u krv; po gramu tkiva ~10 puta više PSA u krvi nego BHP.', '<b>Starenje</b> – PSA raste sa godinama i volumenom prostate.'],
      '<b>Snižavaju PSA</b>: inhibitori 5α-reduktaze (finasterid, dutasterid) – <b>za ~50 % posle 6–12 meseci</b>; antiandrogena terapija; gojaznost (razblaženje u većem volumenu krvi); statini blago.'],
      key: 'PSA prati volumen i oštećenje prostate: BHP, upala, manipulacija, karcinom. Finasterid prepolovi PSA – pomnoži sa 2.' },
    { k: 't', h: 'Kako izoštriti PSA', b: [
      ['<b>Ponoviti</b> povišen PSA posle 6–8 nedelja, bez ejakulacije, vožnje bicikla, i posle lečenja eventualne infekcije – do 25–30 % blago povišenih se normalizuje.', '<b>Slobodni/ukupni PSA</b> (u sivoj zoni 4–10 µg/L): u karcinomu je veći deo PSA vezan za alfa-1-antihimotripsin, pa je <b>slobodni udeo manji</b>. f/t PSA < 10 % → veća verovatnoća karcinoma; > 25 % → BHP verovatnija. Uzorak se mora brzo obraditi (slobodni PSA je nestabilan na sobnoj temperaturi).', '<b>Gustina PSA</b> = PSA / volumen prostate (ultrazvuk ili MR); > 0,15–0,2 µg/L/mL sumnjivo – razlikuje karcinom od velike benigne prostate.', '<b>Brzina porasta</b> > 0,75 µg/L godišnje – ograničena vrednost zbog biološke varijacije (RCV PSA ~20–30 %).', 'Danas je sledeći korak posle potvrđenog porasta najčešće <b>multiparametrijska MR prostate</b> (pre biopsije).'] ] },
    { k: 'q', h: 'Finasterid', q: 'Muškarac 64 godine, 2 godine pije finasterid zbog BHP. PSA 3,1 µg/L (granica 4). Pre terapije PSA je bio 3,4. Tumačenje?', o: ['Korigovani PSA je ~6,2 – a to je porast u odnosu na 3,4 pre terapije; potrebna urološka procena', 'Normalno – PSA je ispod 4', 'Finasterid povećava PSA', 'PSA se kod finasterida ne može tumačiti'], e: 'Na finasteridu PSA bi trebalo da padne na ~1,7. Vrednost koja ne pada ili raste na 5-ARI je sumnjiva – lek „maskira” karcinom ako se ne koriguje.' },
    { k: 't', h: 'PSA posle lečenja', b: [
      ['<b>Posle radikalne prostatektomije</b>: PSA treba da bude nemerljiv (< 0,1 µg/L, kod ultraosetljivih testova < 0,01–0,03) za 4–6 nedelja. <b>Biohemijski recidiv</b>: PSA ≥ 0,2 µg/L, potvrđen ponovljenim merenjem. Ako PSA nikad ne postane nemerljiv – ostatak bolesti ili metastaze.', '<b>Posle zračenja</b>: PSA pada sporo (nadir za 1,5–3 godine), a prostata ostaje – PSA ne mora biti nemerljiv. Recidiv: porast <b>za 2 µg/L iznad nadira</b> (Phoenix definicija). Prolazni „PSA bounce” 1–2 godine posle zračenja (posebno brahiterapije) nije recidiv.', '<b>Antiandrogena terapija</b>: PSA pada (androgeni regulišu gen za PSA) – i to nezavisno od broja ćelija; porast uz kastracijski nivo testosterona (< 1,7 nmol/L) = kastraciono-rezistentna bolest. Zato se tada meri i testosteron.', 'Vreme udvostručenja PSA (PSA-DT) – kraće od 3–6 meseci govori o agresivnijoj bolesti.'] ],
      key: 'Prostatektomija: nemerljiv; recidiv ≥ 0,2. Zračenje: recidiv = nadir + 2. Hormonska terapija: meri i testosteron.' },
    { k: 'case', h: 'Slučaj: PSA 18 posle groznice', b: 'Muškarac 58 godina, 3 dana temperatura 39 °C, peckanje, bol u perineumu. Rektalni pregled: prostata bolna, topla.',
      lab: [['PSA', '18,4', 'µg/L', '< 4', 'h'], ['CRP', '146', 'mg/L', '< 5', 'h'], ['Leukociti', '15,8', '× 10⁹/L', '4–10', 'h'], ['Urin – nitriti', 'pozitivni', '', '', 'h'], ['PSA pre 2 godine', '1,4', 'µg/L', '', '']],
      qs: [
        { q: 'Kako tumačiti PSA?', o: ['Akutni prostatitis podiže PSA; ponoviti 6–8 nedelja posle izlečenja pre bilo kakve odluke o biopsiji', 'Karcinom – hitna biopsija', 'Hook efekat', 'Normalan PSA za uzrast'], e: 'Upala razara barijeru između žlezde i krvi. Rektalni pregled kod akutnog prostatitisa je bolan, a masaža se izbegava (bakteriemija).' },
        { q: 'Posle 8 nedelja PSA je 1,6. Šta to znači?', o: ['Porast je bio posledica upale; nastaviti uobičajeno praćenje', 'Karcinom se povukao', 'Lažno nizak zbog lekova', 'Ponoviti za 1 nedelju'], e: 'Vraćanje na polaznu vrednost potvrđuje benigni uzrok.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Velika benigna prostata može imati PSA iznad 4 µg/L.', true, 'PSA prati volumen žlezde.'],
      ['Nizak udeo slobodnog PSA govori u korist benigne hiperplazije.', false, 'Nizak slobodni udeo (< 10 %) govori u korist karcinoma.'],
      ['Posle zračenja prostate PSA mora pasti na nemerljiv nivo.', false, 'Žlezda ostaje; recidiv je porast za 2 µg/L iznad nadira.'],
      ['Posle biopsije prostate PSA treba ponoviti tek posle nekoliko nedelja.', true, 'Oštećenje tkiva prolazno podiže PSA.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi markera; testosteron i praćenje terapije; vežbaonica.', to: ['l_tmosn', 'l_hipog', 'l_tmvez'] },
    { k: 'sum', pts: ['PSA je specifičan za prostatu, ne za karcinom.', 'Raste: BHP, prostatitis, manipulacije, ejakulacija, karcinom, starost; pada: finasterid (×2), antiandrogeni.', 'Ponoviti; f/t PSA < 10 % sumnjivo; gustina PSA > 0,15; MR pre biopsije.', 'Prostatektomija: nemerljiv, recidiv ≥ 0,2; zračenje: nadir + 2; hormonska terapija: + testosteron.'] },
  ],
  test: [
    { q: 'Na finasteridu 12 meseci PSA je:', o: ['Oko 50 % niži – pomnožiti sa 2', 'Nepromenjen', 'Dvostruko viši', 'Nemerljiv'], e: '5α-reduktaza inhibitori smanjuju volumen i aktivnost prostate.' },
    { q: 'f/t PSA 8 % uz ukupni PSA 6:', o: ['Veća verovatnoća karcinoma', 'Gotovo sigurno BHP', 'Prostatitis', 'Lažno nizak'], e: 'Karcinom – više vezanog PSA.' },
    { q: 'Godinu dana posle prostatektomije PSA 0,35 i potvrđen:', o: ['Biohemijski recidiv', 'Normalno', 'Hook', 'Ostatak benignog tkiva – bez značaja'], e: '≥ 0,2 potvrđeno.' },
    { q: 'Kada ponoviti PSA posle biopsije prostate?', o: ['Posle ~6 nedelja', 'Sutradan', 'Posle 48 h', 'Nije potrebno'], e: 'Oštećenje tkiva.' },
  ],
});

/* ================= 3. AFP, hCG, LDH ================= */
addLesson({
  id: 'l_tmgerm', m: 'tm', ic: '🧬', min: 20,
  t: 'AFP, hCG i LDH: testis, jetra, trofoblast',
  d: 'AFP – fetalni protein (jetra, žumančana kesa), hCG – trofoblast, LDH; tumori germinativnih ćelija (seminom/neseminom), hepatocelularni karcinom, gestacijska trofoblastna bolest, ostali uzroci porasta',
  uvod: 'AFP i hCG su posebni među markerima: kod odraslih ih zdravo tkivo (van trudnoće) skoro ne pravi, pa su <b>znatno specifičniji</b> od CEA ili CA-125. Kod tumora testisa ulaze čak i u određivanje stadijuma i izbor terapije. Ali i oni imaju benigne izvore koje treba znati.',
  pre: ['l_tmosn'],
  cilj: ['objasniš poreklo AFP i hCG', 'tumačiš markere kod tumora testisa (seminom vs neseminom)', 'znaš ulogu AFP kod ciroze i HCC', 'prepoznaš gestacijsku trofoblastnu bolest i lažne porast hCG'],
  rel: ['l_tmosn', 'l_bili', 'l_trud', 'l_tmvez'],
  steps: [
    { k: 't', h: 'AFP: albumin fetusa', b: [
      'Alfa-fetoprotein je „fetalni albumin” – stvaraju ga žumančana kesa i jetra fetusa. Posle rođenja nivo pada i do ~1. godine dostiže nivo odraslih (< ~10 µg/L). Kod odraslih ga ponovo prave:',
      ['<b>Hepatocelularni karcinom (HCC)</b> – povišen kod ~60–70 %; > 400 µg/L uz čvor u cirotičnoj jetri je vrlo sugestivan. Nadzor ciroze: ultrazvuk ± AFP na 6 meseci. AFP-L3 frakcija (vezuje lektin) specifičnija.', '<b>Tumori germinativnih ćelija</b> sa komponentom žumančane kese (neseminomi) – testis, jajnik, medijastinum.', '<b>Benigno</b>: regeneracija jetre – akutni i hronični hepatitis, ciroza (obično < 100–200), oporavak posle paracetamola; trudnoća (fetalni AFP – meri se i u skriningu defekta neuralne cevi); nasledna perzistencija AFP; ataksija-teleangiektazija, tirozinemija.'],
      'Kod hepatitisa AFP prati ALT (regeneracija); kod HCC raste nezavisno i stalno.'],
      key: 'AFP: HCC, žumančana kesa (neseminom), regeneracija jetre, trudnoća. Čist seminom NE pravi AFP.' },
    { k: 't', h: 'hCG: hormon trofoblasta', b: [
      'hCG se sastoji od <b>alfa</b> (iste kao kod LH, FSH, TSH) i <b>beta</b> podjedinice; testovi „ukupni β-hCG” mere celu molekulu i slobodnu beta-podjedinicu – važno za tumore jer neki luče samo slobodnu beta.',
      ['<b>Trudnoća</b> – uvek prvo isključiti (i vanmateričnu).', '<b>Gestacijska trofoblastna bolest</b>: mola hidatiforma (vrlo visok hCG, veći uterus, hiperemeza, ponekad hipertireoza – hCG stimuliše TSH-receptor!), invazivna mola, horiokarcinom. Posle evakuacije mole hCG se prati nedeljno do normale, pa mesečno; plato ili porast = perzistentna bolest.', '<b>Tumori germinativnih ćelija</b> – horiokarcinom (vrlo visok), embrionalni karcinom; <b>seminom</b> može imati blago povišen hCG (sincicijotrofoblastne ćelije) – do nekoliko stotina IU/L.', '<b>Hipofizni hCG</b> – posle menopauze i kod hipogonadizma hipofiza pravi male količine hCG (do ~5–14 IU/L) zajedno sa LH/FSH; prolazi na estrogen. Nije tumor.', '<b>Ostali tumori</b> (pluća, želudac, pankreas, mokraćna bešika) – slobodna beta, retko.', '<b>Lažno pozitivan</b> (heterofilna antitela) – urin negativan, razblaženje nelinearno.'],
      '<b>Hook efekat</b> kod molarne trudnoće i horiokarcinoma: „umeren” hCG kod ogromne bolesti → razblažiti.'],
      key: 'hCG: trudnoća → mola/horiokarcinom → germinativni tumor → hipofizni (menopauza) → heterofilna antitela (urin!).' },
    { k: 't', h: 'Tumori testisa: tri markera', b: [
      '<table class="mini"><tr><th></th><th>AFP</th><th>hCG</th><th>LDH</th></tr><tr><td><b>Seminom</b> (čist)</td><td><b>normalan</b></td><td>N ili blago ↑</td><td>↑ (masa tumora)</td></tr><tr><td><b>Neseminom</b> (embrionalni, žumančana kesa, horiokarcinom, teratom)</td><td>↑ (žumančana kesa)</td><td>↑ (horiokarcinom, embrionalni)</td><td>↑</td></tr></table>',
      ['<b>Povišen AFP kod tumora koji je patohistološki „čist seminom”</b> znači da postoji neseminomska komponenta – leči se kao neseminom (drugačija terapija!).', 'Markeri se mere <b>pre orhiektomije</b>, posle nje (pad prema poluživotu) i pre hemoterapije – vrednosti posle orhiektomije određuju <b>S-kategoriju</b> stadijuma (S0–S3) i prognostičku grupu.', '<b>LDH</b> je nespecifičan (hemoliza!, jetra, mišić) – pokazuje veličinu tumorske mase.', 'Praćenje posle lečenja: markeri + CT; porast markera je često prvi znak recidiva. Lažni porasti: hipogonadizam (hipofizni hCG – supresija testosteronom potvrđuje), hepatitis ili lekovi (AFP), marihuana (hCG – opisano).'] ],
      key: 'Čist seminom ne pravi AFP. AFP ↑ = neseminomska komponenta. Markeri posle orhiektomije → stadijum.' },
    { k: 'case', h: 'Slučaj: otok testisa kod mladića', b: 'Muškarac 27 godina, bezbolno uvećanje levog testisa. Ultrazvuk: solidna masa. Patohistologija posle orhiektomije: „seminom”.',
      lab: [['AFP pre orhiektomije', '420', 'µg/L', '< 10', 'h'], ['hCG pre', '1200', 'IU/L', '< 2', 'h'], ['LDH pre', '410', 'U/L', '< 250', 'h'], ['AFP 3 nedelje posle', '58', 'µg/L', '< 10', 'h'], ['hCG 3 nedelje posle', '1,5', 'IU/L', '< 2', '']],
      qs: [
        { q: 'Kako uskladiti patohistologiju i markere?', o: ['Povišen AFP znači neseminomsku komponentu (žumančana kesa) – tretira se kao neseminom', 'Sve odgovara čistom seminomu', 'AFP je lažno pozitivan', 'Hook efekat'], e: 'Čist seminom ne proizvodi AFP. Patolog možda nije uzorkovao deo tumora sa elementima žumančane kese.' },
        { q: 'Da li AFP pada očekivanom brzinom?', o: ['Ne – za 21 dan (3–4 poluživota) trebalo bi oko 40–50 µg/L ili manje; 58 je na granici, a ako se zaustavi – ostatak bolesti', 'Da, savršeno', 'Prebrzo', 'AFP se ne prati'], e: '420 → 210 (6 d) → 105 (12 d) → 52 (18 d) → ~40 (21 d). Vrednost blizu očekivane; ključna je sledeća kontrola – plato znači metastaze (retroperitoneum).' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['AFP 80 µg/L kod akutnog hepatitisa je dokaz hepatocelularnog karcinoma.', false, 'Regeneracija jetre podiže AFP; pada sa oporavkom.'],
      ['Kod žene od 58 godina hCG 7 IU/L može biti hipofiznog porekla.', true, 'Posle menopauze; potvrda supresijom estrogenom.'],
      ['Mola hidatiforma može izazvati hipertireozu.', true, 'Ogromne količine hCG stimulišu TSH-receptor.'],
      ['Čist seminom tipično ima visok AFP.', false, 'AFP je normalan; povišen znači neseminomsku komponentu.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi; jetra i ciroza; trudnoća; vežbaonica.', to: ['l_tmosn', 'l_bili', 'l_trud', 'l_tmvez'] },
    { k: 'sum', pts: ['AFP: HCC, žumančana kesa, regeneracija jetre, trudnoća; čist seminom – normalan.', 'hCG: trudnoća, mola/horiokarcinom, germinativni tumori, hipofizni (menopauza), heterofilna antitela; hook.', 'Testis: AFP/hCG/LDH pre i posle orhiektomije → stadijum; pad po poluživotu.', 'Mola → hCG ↑↑, hipertireoza, praćenje do normale.'] },
  ],
  test: [
    { q: 'Visok AFP i tumor testisa:', o: ['Neseminomska komponenta', 'Čist seminom', 'Leydigov tumor', 'Benigno'], e: 'Žumančana kesa pravi AFP.' },
    { q: 'Posle evakuacije mole hCG tri nedelje stoji na ~800 IU/L:', o: ['Perzistentna trofoblastna bolest', 'Normalan oporavak', 'Hook efekat', 'Nova trudnoća – sigurno'], e: 'Plato = ostatak trofoblasta.' },
    { q: 'Ciroza, novi čvor 3 cm, AFP 1600 µg/L:', o: ['Vrlo sugestivno za HCC', 'Regeneracija', 'Normalno za cirozu', 'Germinativni tumor'], e: '> 400 uz čvor u cirozi.' },
    { q: 'hCG 3 IU/L u serumu kod žene od 60 godina, bez simptoma:', o: ['Verovatno hipofizni hCG', 'Horiokarcinom', 'Trudnoća', 'Mola'], e: 'Niske vrednosti posle menopauze.' },
  ],
});

/* ================= 4. CEA, CA-125, CA 15-3, CA 19-9 ================= */
addLesson({
  id: 'l_tmca', m: 'tm', ic: '🧪', min: 20,
  t: 'CEA, CA-125, CA 15-3, CA 19-9',
  d: 'Glikoproteinski markeri karcinoma: kolorektalni (CEA), jajnik (CA-125, HE4, ROMA, RMI), dojka (CA 15-3), pankreas i žučni putevi (CA 19-9, Lewis negativni); benigni uzroci porasta i pravilno praćenje',
  uvod: 'Ovi markeri su delovi sluzi i površinskih glikoproteina epitela – prave ih i zdrave ćelije creva, peritoneuma, dojke i žučnih puteva. Zato su uvek povišeni i kod benignih bolesti tih organa. Njihova snaga je <b>trend kod pacijenta sa poznatim karcinomom</b>.',
  pre: ['l_tmosn'],
  cilj: ['nabrojiš benigne uzroke porasta svakog markera', 'koristiš CA-125, HE4, ROMA i RMI kod tumora u maloj karlici', 'pravilno pratiš CEA posle operacije kolorektalnog karcinoma', 'objasniš zašto CA 19-9 ne postoji kod Lewis-negativnih osoba'],
  rel: ['l_tmosn', 'l_pank', 'l_bili', 'l_tmvez'],
  steps: [
    { k: 't', h: 'CEA: kolorektalni karcinom', b: [
      ['<b>Upotreba</b>: polazna vrednost pre operacije (visok CEA = lošija prognoza), praćenje posle operacije stadijuma II–III (na 3–6 meseci prve 2–3 godine, uz CT), praćenje metastatske bolesti na terapiji.', 'Normalizacija posle operacije za ~4–6 nedelja; trajni porast (potvrđen, > 30 % ili iznad granice) traži snimanje – recidiv u jetri je čest i ponekad operabilan.', '<b>Benigno povišen</b> (obično < 10 µg/L): <b>pušači</b> (do 5–10), upalne bolesti creva, pankreatitis, ciroza i hepatitis, holestaza (CEA se izlučuje žučju), hipotireoza, HBB, HOBP.', 'Povišen i kod drugih adenokarcinoma: želudac, pankreas, pluća, dojka, medularni karcinom štitaste.'] ],
      key: 'CEA: praćenje kolorektalnog karcinoma posle operacije. Pušači, jetra, upala – benigno do ~10.' },
    { k: 't', h: 'CA-125, HE4 i karlica', b: [
      'CA-125 je glikoprotein sa površine <b>mezotela</b> (peritoneum, pleura, perikard) i epitela Milerovih kanala (endometrijum, jajovod). Zato raste kod svega što draži serozne opne:',
      ['<b>Benigno</b>: menstruacija, trudnoća, <b>endometrioza</b> (i > 100), mioma, upala male karlice, ciroza sa ascitesom (vrlo visok!), srčana insuficijencija, pleuralni izliv, peritonitis, pankreatitis, nedavna operacija.', '<b>Karcinom jajnika</b>: povišen kod ~80 % uznapredovalog seroznog karcinoma, ali samo kod ~50 % u stadijumu I. Mucinozni tumori ga često nemaju (CEA, CA 19-9).', '<b>HE4</b> – manje raste kod endometrioze i benignih cisti; raste sa godinama i kod HBB.', '<b>ROMA</b> (kombinacija CA-125, HE4 i menopauzalnog statusa) i <b>RMI</b> (CA-125 × ultrazvučni nalaz × menopauza) – procena verovatnoće maligniteta tumora u maloj karlici → upućivanje u centar.', 'Praćenje: pad tokom hemoterapije prognostički; porast (udvostručenje od nadira) često prethodi recidivu.'] ],
      key: 'CA-125 = mezotel. Ascites, endometrioza, menstruacija ga podižu. Koristi se uz ultrazvuk (RMI/ROMA), ne sam.' },
    { k: 't', h: 'CA 15-3 i CA 19-9', b: [
      ['<b>CA 15-3</b> (MUC1): koristan za praćenje <b>metastatskog</b> karcinoma dojke; kod ranog karcinoma i za skrining beskoristan (povišen samo kod ~10–20 % u stadijumu I–II). Benigno: bolesti jetre, benigne bolesti dojke, B12/folatna anemija.', '<b>CA 19-9</b> je sijalizovani <b>Lewis a</b> antigen krvne grupe. <b>~5–10 % ljudi je Lewis-negativno</b> (genotip Le a−b−) i ne može da ga pravi – kod njih je CA 19-9 nemerljiv čak i kod uznapredovalog karcinoma pankreasa.', 'CA 19-9 raste kod <b>holestaze</b> svakog uzroka (kamen, holangitis – i > 1000 U/mL!), pankreatitisa, ciroze, dijabetesa, ciste pluća. Zato se kod žutice meri ponovo <b>posle drenaže žuči</b>.', 'Uloga: prognoza i praćenje karcinoma pankreasa i holangiokarcinoma; preoperativni CA 19-9 > 500 posle drenaže sugeriše uznapredovalu bolest.'] ],
      key: 'CA 19-9: holestaza ga podiže – ponovi posle drenaže; Lewis-negativni ga nemaju nikad.' },
    { k: 'case', h: 'Slučaj: CA-125 kod ciroze', b: 'Muškarac 61 godina, alkoholna ciroza, ascites. Lekar je „za svaki slučaj” poslao tumorske markere.',
      lab: [['CA-125', '640', 'U/mL', '< 35', 'h'], ['CEA', '6,2', 'µg/L', '< 5', 'h'], ['AFP', '9', 'µg/L', '< 10', ''], ['CA 19-9', '58', 'U/mL', '< 37', 'h'], ['Albumin', '26', 'g/L', '35–52', 'l'], ['Bilirubin', '48', 'µmol/L', '< 21', 'h']],
      qs: [
        { q: 'Tumačenje CA-125?', o: ['Ascites (draženje peritonealnog mezotela) – očekivano kod ciroze, nije znak karcinoma', 'Karcinom jajnika', 'Mezoteliom – hitno', 'Greška'], e: 'CA-125 kod ascitesa bilo kog uzroka može biti u stotinama. Kod muškarca nema jajnika – a isti marker zbunjuje i kod žena sa ascitesom.' },
        { q: 'Šta je jedini razuman marker za ovog pacijenta?', o: ['AFP uz ultrazvuk na 6 meseci – nadzor hepatocelularnog karcinoma', 'CA-125 svaki mesec', 'CEA i CA 19-9 svakih 3 meseca', 'Nijedan'], e: 'Cirotična jetra je jedina situacija gde je nadzor markerom (uz UZ) preporučen. Ostali markeri su ovde blago povišeni zbog jetre i pušenja/holestaze.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Pušač može imati CEA 7 µg/L bez karcinoma.', true, 'Pušenje podiže CEA.'],
      ['Normalan CA 19-9 kod velikog tumora pankreasa isključuje karcinom.', false, 'Lewis-negativne osobe ga ne prave; i rani tumori ga nemaju.'],
      ['CA-125 je pouzdan test za skrining karcinoma jajnika kod žena bez simptoma.', false, 'Niska PPV; koristi se samo uz ultrazvuk i kliniku.'],
      ['Kod holestaze CA 19-9 treba ponoviti posle drenaže žuči.', true, 'Holestaza sama po sebi drastično podiže CA 19-9.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi; pankreas i CA 19-9; jetra i holestaza; vežbaonica.', to: ['l_tmosn', 'l_pank', 'l_bili', 'l_tmvez'] },
    { k: 'sum', pts: ['CEA: praćenje kolorektalnog karcinoma; benigno: pušenje, jetra, upala, holestaza.', 'CA-125: mezotel – ascites, endometrioza, menstruacija; uz UZ (RMI/ROMA) i HE4.', 'CA 15-3: samo metastatski karcinom dojke.', 'CA 19-9: holestaza ga podiže (ponovi posle drenaže); Lewis-negativni ga nemaju.'] },
  ],
  test: [
    { q: 'CA-125 je najviši kod:', o: ['Ascitesa i karcinoma jajnika', 'Pušenja', 'Hepatitisa B', 'Gojaznosti'], e: 'Draženje mezotela.' },
    { q: 'CA 19-9 2400 U/mL kod opstruktivne žutice zbog kamena:', o: ['Moguće benigno – ponoviti posle drenaže', 'Sigurno karcinom pankreasa', 'Lewis-negativan', 'Hook'], e: 'Holestaza.' },
    { q: 'Indikacija za CEA:', o: ['Praćenje posle operacije kolorektalnog karcinoma', 'Skrining pušača', 'Dijagnoza IBD', 'Skrining posle 50. godine'], e: 'Recidiv i odgovor.' },
    { q: 'ROMA indeks koristi:', o: ['CA-125, HE4 i menopauzalni status', 'CEA i CA 19-9', 'AFP i hCG', 'PSA i f/t PSA'], e: 'Procena tumora karlice.' },
  ],
});

/* ================= 5. VEŽBAONICA ================= */
addLesson({
  id: 'l_tmvez', m: 'tm', ic: '🧩', min: 16,
  t: 'Vežbaonica: tumorski markeri u praksi',
  d: '10 nalaza – pomaže li marker ili zbunjuje: benigni uzroci, kinetika, hook, heterofilna antitela, lekovi',
  uvod: 'Za svaki nalaz pitaj: <b>1)</b> da li pacijent ima dokazan karcinom ili je ovo „za svaki slučaj”? <b>2)</b> koji benigni uzrok može podići baš ovaj marker? <b>3)</b> da li je u pitanju trend (ista metoda) ili jedna vrednost? <b>4)</b> da li se broj uklapa u veličinu bolesti (hook, heterofilna antitela)?',
  pre: ['l_tmosn', 'l_psa', 'l_tmgerm', 'l_tmca'],
  cilj: ['primeniš principe na konkretne nalaze', 'razlikuješ benigne i maligne obrasce', 'prepoznaš analitičke zamke'],
  rel: ['l_tmosn', 'l_psa', 'l_tmgerm', 'l_tmca'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['CEA', '8,4', '< 5', 'h'], ['Pušač', '30 cigareta/dan', '', ''], ['Kolonoskopija', 'uredna', '', '']]) + 'Muškarac 55 godina, bez simptoma, marker urađen u sistematskom pregledu. Tumačenje?', o: ['Najverovatnije pušenje; marker nije trebalo raditi kao skrining – savet o prestanku pušenja', 'CT celog tela hitno', 'Kolonoskopija svaka 3 meseca', 'PET-CT'], e: 'Kod pušača CEA do ~10 je čest. Lanac nepotrebnih pretraga je glavna šteta markera kod zdravih.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['CA-125', '94', '< 35', 'h'], ['Žena', '32 god., 2. dan ciklusa', '', ''], ['Dismenoreja', 'jaka, godinama', '', '']]) + 'Tumačenje?', o: ['Menstruacija i verovatna endometrioza – ponoviti van menstruacije, ginekološki UZ', 'Karcinom jajnika', 'Mezoteliom', 'Normalno, ne treba ništa'], e: 'CA-125 raste tokom menstruacije; endometrioza je čest uzrok.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['PSA pre prostatektomije', '9,2', '', ''], ['PSA 6 ned. posle', '< 0,01', '', ''], ['PSA 2 god. posle', '0,08', '', ''], ['PSA 2,5 god. posle', '0,24', '', 'h']]) + 'Tumačenje?', o: ['Biohemijski recidiv – potvrditi i uputiti onkologu/urologu', 'Normalno', 'Greška metode', 'Ostatak benignog tkiva – ignorisati'], e: 'Porast iz nemerljivog na ≥ 0,2 i potvrđen.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['hCG serum', '46', '< 5', 'h'], ['hCG urin', 'negativan', '', ''], ['UZ male karlice', 'bez trudnoće i tumora', '', ''], ['hCG razblaženje 1:4', '20', '', '']]) + 'Žena 34 godine. Tumačenje?', o: ['Heterofilna antitela – lažno pozitivan serumski hCG; ne lečiti', 'Rana vanmaterična trudnoća', 'Horiokarcinom', 'Hipofizni hCG'], e: 'Negativan urin i nelinearno razblaženje (očekivano 11,5).' },
    { k: 'q', h: 'Nalaz 5', q: LT([['AFP', '110', '< 10', 'h'], ['ALT', '1450', '< 45', 'h'], ['Klinika', 'akutni hepatitis, žutica', '', ''], ['AFP posle 2 meseca', '?', '', '']]) + 'Tumačenje AFP?', o: ['Regeneracija jetre kod akutnog hepatitisa – ponoviti posle oporavka', 'Hepatocelularni karcinom', 'Germinativni tumor', 'Trudnoća'], e: 'AFP prati regeneraciju; pada sa ALT.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['CA 19-9', '1850', '< 37', 'h'], ['Bilirubin', '186', '< 21', 'h'], ['GGT', '640', '< 55', 'h'], ['UZ', 'kamen u holedohusu', '', '']]) + 'Šta dalje?', o: ['Ukloniti kamen (ERCP) i ponoviti CA 19-9 posle normalizacije bilirubina', 'Dijagnoza karcinoma pankreasa', 'Hemoterapija', 'Lewis test'], e: 'Holestaza sama podiže CA 19-9 na hiljade; posle drenaže pada ako nema tumora.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['PSA', '2,2', '< 4', ''], ['Terapija', 'dutasterid 3 godine', '', ''], ['PSA pre terapije', '2,6', '', '']]) + 'Tumačenje?', o: ['Korigovani PSA ~4,4 – porast u odnosu na polaznu vrednost; urološka procena', 'Normalan PSA', 'Lek ne deluje na PSA', 'Prostatitis'], e: 'Na 5-ARI PSA treba da padne na pola (~1,3). Vrednost 2,2 je sumnjiva.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['hCG', '2400', '', 'h'], ['Razblaženje 1:1000', '680 000', '', 'h'], ['Klinika', 'materica veća od nedelje trudnoće, krvarenje', '', '']]) + 'Tumačenje?', o: ['Hook efekat kod molarne trudnoće – pravi hCG je ogroman', 'Normalna rana trudnoća', 'Heterofilna antitela', 'Pobačaj'], e: 'Razblaženje otkriva pravu vrednost. Mola: hiperemeza, ponekad hipertireoza.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['CEA pre operacije', '22', '', 'h'], ['CEA 6 ned. posle resekcije', '3,1', '', ''], ['CEA 9 mes. posle', '4,6', '', ''], ['CEA 12 mes. posle', '9,8', '', 'h']]) + 'Kolorektalni karcinom stadijuma III. Tumačenje?', o: ['Progresivan porast – verovatan recidiv; CT (jetra, pluća)', 'Pušenje', 'Normalna varijacija', 'Kontaminacija pljuvačkom'], e: 'Udvostručenje za 3 meseca, iznad granice, uz poznatu bolest. Rano otkrivene metastaze u jetri mogu biti operabilne.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['CA 19-9', '< 2', '< 37', ''], ['CT', 'tumor glave pankreasa 4 cm', '', ''], ['Bilirubin', '120', '< 21', 'h']]) + 'Zašto je CA 19-9 nemerljiv?', o: ['Pacijent je verovatno Lewis-negativan i ne može da pravi CA 19-9', 'Tumor je benigan', 'Hook efekat', 'Biotin'], e: 'Kod 5–10 % populacije CA 19-9 je uvek nemerljiv; kod njih se ne koristi za praćenje (CEA može pomoći). Napomena: hook je retko moguć – razblaženje bi ga otkrilo.' },
    { k: 'sum', pts: ['Bez dokazanog karcinoma marker najčešće zbunjuje (pušenje, menstruacija, jetra, holestaza, upala).', 'Kod poznatog karcinoma trend iste metode otkriva recidiv.', 'Kinetika po poluživotu; plato = ostatak.', 'Hook → razblaženje; heterofilna antitela → urin, razblaženje, druga metoda.', 'Lekovi: 5-ARI ×2 za PSA; Lewis-negativni bez CA 19-9.'] },
  ],
  test: [
    { q: 'Najveća šteta skrininga tumorskim markerima kod zdravih:', o: ['Lažno pozitivni nalazi i nepotrebne pretrage', 'Previsoka cena reagensa', 'Bol pri vađenju', 'Nema štete'], e: 'Niska PPV.' },
    { q: 'CA-125 kod muškarca sa ascitesom zbog srčane insuficijencije:', o: ['Može biti visok – mezotel', 'Uvek normalan', 'Znak karcinoma prostate', 'Hook'], e: 'Draženje seroza.' },
    { q: 'Seminom sa AFP 300:', o: ['Neseminomska komponenta', 'Tipično za seminom', 'Laboratorijska greška', 'Hepatitis – sigurno'], e: 'Tretira se kao neseminom.' },
  ],
});

(function () {
  const v = LES.find((l) => l.id === 'l_pank'); if (v) { const s = v.steps.find((x) => x.k === 'veza'); if (s && !s.to.includes('l_tmca')) s.to.push('l_tmca'); }
})();
