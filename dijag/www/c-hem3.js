/* Hematologija 3: anemije, gvožđe, hemoliza, koagulacija */
'use strict';
const SVG_HEPC = `<svg viewBox="0 0 320 220" role="img" aria-label="Hepcidin reguliše gvožđe">
<defs><marker id="mhp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>
<rect x="110" y="8" width="100" height="44" rx="12" class="bxA"/><text x="160" y="27" text-anchor="middle" class="b">Jetra</text><text x="160" y="43" text-anchor="middle" class="sm">hepcidin</text>
<rect x="8" y="90" width="120" height="50" rx="12" class="bx"/><text x="68" y="110" text-anchor="middle" class="b">Crevo</text><text x="68" y="127" text-anchor="middle" class="sm">apsorpcija gvožđa</text>
<rect x="192" y="90" width="120" height="50" rx="12" class="bx"/><text x="252" y="110" text-anchor="middle" class="b">Makrofagi</text><text x="252" y="127" text-anchor="middle" class="sm">reciklaža gvožđa</text>
<rect x="85" y="166" width="150" height="46" rx="12" class="bxW"/><text x="160" y="186" text-anchor="middle" class="b">Gvožđe u plazmi</text><text x="160" y="202" text-anchor="middle" class="sm">→ srž (eritropoeza)</text>
<path d="M130 52L80 88" class="lnB" marker-end="url(#mhp)"/><path d="M190 52L240 88" class="lnB" marker-end="url(#mhp)"/><text x="64" y="70" class="tB">blokira</text><text x="232" y="70" class="tB">blokira</text>
<path d="M90 140L130 164" class="lnA" marker-end="url(#mhp)"/><path d="M230 140L190 164" class="lnA" marker-end="url(#mhp)"/></svg>`;

addLesson({
  id: 'l_anem', m: 'hem', ic: '🧭', min: 20,
  t: 'Pristup anemiji: MCV i retikulociti',
  d: 'Mikrocitne, normocitne i makrocitne anemije; regenerativne i aregenerativne; B12 i folat',
  uvod: 'Anemija nije dijagnoza već znak. Dva broja iz krvne slike – <b>MCV</b> (kakve ćelije srž pravi) i <b>retikulociti</b> (koliko ih pravi) – sužavaju uzroke na nekoliko mogućnosti. Sve ostale analize se biraju tek posle toga.',
  pre: ['l_kks', 'l_hist'],
  cilj: ['razvrstaš anemiju po MCV i retikulocitima', 'nabrojiš uzroke mikrocitnih, normocitnih i makrocitnih anemija', 'razlikuješ megaloblastnu od nemegaloblastne makrocitoze', 'tumačiš B12, folat, holotranskobalamin i metilmalonsku kiselinu', 'prepoznaš kada je potreban razmaz ili hematolog'],
  rel: ['l_fe', 'l_hemol'],
  steps: [
    { k: 't', h: 'Dva pitanja za svaku anemiju', b: [
      ['<b>Kakve ćelije?</b> → MCV: mikrocitna (< 80 fL), normocitna (80–100), makrocitna (> 100).', '<b>Koliko ćelija srž pravi?</b> → retikulociti: niski (aregenerativna – problem u proizvodnji) ili visoki (regenerativna – gubitak ili razgradnja).'],
      'Pre toga proveri da li je anemija <b>izolovana</b> ili su pogođene i druge loze (leukociti, trombociti) – bicitopenija ili pancitopenija upućuju na srž (B12, infiltracija, aplazija, MDS) ili slezinu.'],
      key: 'MCV govori „kako”, retikulociti „koliko”. Pancitopenija → misli na srž ili B12.' },
    { k: 't', h: 'Mikrocitne anemije: problem sa hemoglobinom', b: [
      'Mikrocitoza znači da se hemoglobin ne pravi dovoljno – ćelija se deli „još jednom” dok čeka hemoglobin, pa ostaje mala. Hemoglobin čine <b>hem</b> (gvožđe + protoporfirin) i <b>globin</b>:',
      ['<b>Manjak gvožđa</b> – najčešći uzrok (feritin ↓).', '<b>Anemija hronične bolesti</b> – gvožđe postoji, ali je „zaključano” (hepcidin); obično normocitna, nekad blago mikrocitna.', '<b>Talasemije</b> – manjak globinskih lanaca (visok RBC, uzak histogram).', '<b>Sideroblastna anemija</b> – poremećaj sinteze hema (olovo, alkohol, MDS, manjak B6).'],
      'Mnemotehnika: „<b>GTHS</b>” – Gvožđe, Talasemija, Hronična bolest, Sideroblastna.'] },
    { k: 'q', q: 'Mikrocitna anemija, feritin 6 µg/L. Šta je sledeće najvažnije pitanje kod muškarca od 60 godina?',
      o: ['Odakle gubi krv – posebno iz digestivnog trakta (endoskopija)', 'Da li ima talasemiju', 'Koliki je B12', 'Ništa – samo dati gvožđe'],
      e: 'Kod muškaraca i žena posle menopauze manjak gvožđa je krvarenje iz GIT-a dok se ne dokaže suprotno (uključujući karcinom). Celijakija je drugi čest uzrok (malapsorpcija).' },
    { k: 't', h: 'Normocitne anemije', b: [
      ['<b>Retikulociti visoki</b>: akutno krvarenje (posle 3–5 dana), hemoliza.', '<b>Retikulociti niski</b>: anemija hronične bolesti/upale, bubrežna insuficijencija (manjak eritropoetina), endokrini uzroci (hipotireoza, manjak kortizola, hipogonadizam), rani manjak gvožđa, infiltracija srži, aplazija, MDS.'],
      'Normocitna anemija sa niskim retikulocitima kod starije osobe bez jasnog uzroka (bubreg, upala) – razmaz, proteinska elektroforeza (mijelom), konsultacija hematologa.'] },
    { k: 't', h: 'Makrocitoza: megaloblastna i nemegaloblastna', b: [
      ['<b>Megaloblastna</b> – poremećena sinteza DNK: <b>manjak B12 ili folata</b>, lekovi (metotreksat, hidroksiurea, azatioprin). Jedro „kasni” za citoplazmom → velike ćelije, <b>hipersegmentirani neutrofili</b>, često pancitopenija, LDH i indirektni bilirubin ↑ (neefikasna eritropoeza – ćelije umiru u srži), MCV često > 110–115.', '<b>Nemegaloblastna</b> – alkohol, bolest jetre, hipotireoza, retikulocitoza (hemoliza), MDS, trudnoća; MCV obično 100–110, RDW često normalan.'] ],
      key: 'MCV > 115 + hipersegmentacija + LDH ↑ = megaloblastna. Blaga makrocitoza sa normalnim RDW = alkohol, jetra, štitasta, lekovi.' },
    { k: 't', h: 'B12 i folat: tumačenje', b: [
      ['<b>B12 u serumu</b> je nesavršen test: većina B12 je vezana za haptokorin (neaktivan oblik). Granična zona (npr. ~150–300 pmol/L) zahteva dodatne testove.', '<b>Holotranskobalamin</b> („aktivni B12”) – oblik koji ćelije preuzimaju; raniji pokazatelj manjka.', '<b>Metilmalonska kiselina (MMA)</b> i <b>homocistein</b> – rastu kada B12 ne radi na nivou ćelije. MMA je specifična za B12 (raste i kod bubrežne insuficijencije); homocistein raste i kod manjka folata.', '<b>Folat</b> u serumu odražava skorašnji unos; folat u eritrocitima – zalihe.'],
      'Uzroci manjka B12: <b>autoimuni gastritis/perniciozna anemija</b> (antitela na intrinzik faktor – specifična, na parijetalne ćelije – osetljiva), metformin, IPP, operacije želuca/creva, strogo vegansko ishranjivanje, bolesti terminalnog ileuma.'],
      tip: 'Folat nikada sam ne treba davati kod nerazjašnjenog manjka B12 – popravlja krvnu sliku, ali ne štiti nervni sistem (subakutna kombinovana degeneracija kičmene moždine).' },
    { k: 'q', q: 'B12 u serumu 180 pmol/L (granično), pacijent ima trnjenje u stopalima i uzima metformin 8 godina. Koji test pomaže?',
      o: ['Metilmalonska kiselina (ili holotranskobalamin)', 'Feritin', 'Haptoglobin', 'TSH'],
      e: 'Visoka MMA potvrđuje funkcionalni manjak B12 na nivou ćelije. Metformin smanjuje apsorpciju B12.' },
    { k: 'log', h: 'Pancitopenija sa velikim ćelijama', q: 'Žena 66 godina: Hb 74, MCV 124, WBC 2,8, PLT 92, LDH 1850 U/L, bilirubin indirektni 38, haptoglobin nizak. Leukemija?',
      s: ['Pancitopenija može da znači bolest srži – ali MCV 124 je veoma visok, a LDH jako povišen.',
        'Megaloblastna eritropoeza je <b>neefikasna</b>: mnogo prekursora umire u srži → LDH ↑↑, indirektni bilirubin ↑, haptoglobin ↓ – liči na hemolizu („intramedularna hemoliza”).',
        'Manjak B12/folata pogađa sve ćelije koje se brzo dele → i leukociti i trombociti padaju.',
        'Proveravam razmaz (makroovalociti, hipersegmentirani neutrofili), B12, folat, MMA, antitela na intrinzik faktor.',
        'Ako je B12 nizak – posle nadoknade retikulociti rastu za 3–5 dana (IRF ranije), a krvna slika se normalizuje za 6–8 nedelja.'],
      z: 'Pancitopenija + MCV > 115 + vrlo visok LDH = misli na megaloblastnu anemiju pre nego na leukemiju.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod megaloblastne anemije retikulociti su obično visoki.', false, 'Srž ne može efikasno da proizvede zrele ćelije – retikulociti su niski (aregenerativna), iako je srž hipercelularna.'],
      ['Posle nadoknade B12 može nastati hipokalemija.', true, 'Nagla proizvodnja novih ćelija troši kalijum; kod teške anemije se K prati.'],
      ['Normalan MCV isključuje manjak B12.', false, 'Istovremen manjak gvožđa ili talasemijsko nosilaštvo može „neutralisati” makrocitozu; histogram i RDW pomažu.'],
    ] },
    { k: 'case', h: 'Slučaj: umorna starija žena', b: 'Žena 74 godine, umorna, bleda, trni u stopalima, nesigurno hoda. Ima Hašimoto i vitiligo.',
      lab: [['Hb', '81', 'g/L', '120–155', 'l'], ['MCV', '118', 'fL', '80–98', 'h'], ['Retikulociti', '28', '× 10⁹/L', '25–100', ''], ['LDH', '1420', 'U/L', '< 250', 'h'], ['B12', '92', 'pmol/L', '> 150', 'l'], ['Antitela na intrinzik faktor', 'pozitivna', '', '', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Perniciozna anemija (autoimuni manjak B12)', 'Manjak folata', 'Hemolitička anemija', 'MDS'], e: 'Autoimuni gastritis uništava parijetalne ćelije; nema intrinzik faktora → nema apsorpcije B12. Česta je uz druge autoimune bolesti (Hašimoto, vitiligo).' },
        { q: 'Kako se nadoknađuje B12?', o: ['Injekcijama (ili visokim oralnim dozama) – doživotno', 'Malom oralnom dozom kao vitamin iz hrane', 'Samo folnom kiselinom', 'Transfuzijom'], e: 'Bez intrinzik faktora apsorbuje se samo ~1 % pasivnom difuzijom; zato injekcije ili vrlo visoke oralne doze.' },
        { q: 'Šta se očekuje prvo posle terapije?', o: ['Porast retikulocita za 3–7 dana', 'Normalizacija Hb za 2 dana', 'Pad MCV za 24 h', 'Rast LDH'], e: 'Retikulocitna kriza – znak da je dijagnoza tačna.' },
      ] },
    { k: 'veza', h: 'Dalje', b: 'Najčešća anemija na svetu je manjak gvožđa – sledeća lekcija. Regenerativne anemije vode ka hemolizi.', to: ['l_fe', 'l_hemol'] },
    { k: 'sum', pts: ['MCV (kakve ćelije) + retikulociti (koliko) + druge loze (srž?).', 'Mikrocitne: gvožđe, talasemija, hronična bolest, sideroblastna.', 'Normocitne: visoki retikulociti – krvarenje, hemoliza; niski – upala, bubreg, endokrini uzroci, srž.', 'Makrocitne: megaloblastne (B12, folat, lekovi; MCV > 115, hipersegmentacija, LDH ↑↑) vs nemegaloblastne (alkohol, jetra, hipotireoza, MDS, retikulocitoza).', 'B12: granična vrednost → MMA ili holotranskobalamin; folat ne davati sam.'] },
  ],
  test: [
    { q: 'Najčešći uzrok mikrocitne anemije:', o: ['Manjak gvožđa', 'Talasemija', 'Manjak B12', 'Hemoliza'], e: '' },
    { q: 'Normocitna anemija sa visokim retikulocitima:', o: ['Hemoliza ili krvarenje', 'Bubrežna insuficijencija', 'Aplazija', 'Hipotireoza'], e: 'Regenerativna.' },
    { q: 'Hipersegmentirani neutrofili upućuju na:', o: ['Megaloblastnu anemiju', 'Manjak gvožđa', 'Sepsu', 'HLL'], e: 'Poremećena sinteza DNK.' },
    { q: 'Specifičan funkcionalni marker manjka B12:', o: ['Metilmalonska kiselina', 'Homocistein', 'Feritin', 'LDH'], e: 'Homocistein raste i kod manjka folata.' },
    { q: 'Zašto je LDH vrlo visok kod megaloblastne anemije?', o: ['Neefikasna eritropoeza – prekursori umiru u srži', 'Zbog oštećenja jetre', 'Zbog infarkta', 'Zbog greške'], e: 'Intramedularna hemoliza.' },
    { q: 'Blaga makrocitoza (MCV 103) sa normalnim RDW i bez anemije najčešće je od:', o: ['Alkohola, bolesti jetre, hipotireoze ili lekova', 'Teškog manjka B12', 'Talasemije', 'Manjka gvožđa'], e: '' },
    { q: 'Kod manjka B12 sa neurološkim simptomima ne sme se davati sama:', o: ['Folna kiselina', 'B12', 'Gvožđe', 'Kalijum'], e: 'Maskira anemiju, ne štiti nerve.' },
    { q: 'Mentzerov indeks (MCV/RBC) < 13 govori u prilog:', o: ['Talasemijskog nosilaštva', 'Manjka gvožđa', 'Megaloblastne anemije', 'Hemolize'], e: 'Mnogo malih ćelija.' },
  ],
});

addLesson({
  id: 'l_fe', m: 'hem', ic: '🧲', min: 20,
  t: 'Gvožđe: feritin, saturacija, hepcidin',
  d: 'Manjak gvožđa, anemija hronične bolesti i njihova kombinacija; preopterećenje gvožđem',
  uvod: 'Gvožđe je najčešće pogrešno tumačena oblast u laboratoriji: „gvožđe u serumu” se menja iz sata u sat, feritin raste od upale, a transferin od estrogena. Ključ je razumeti <b>hepcidin</b> – hormon koji odlučuje da li gvožđe ulazi u krv.',
  pre: ['l_anem'],
  cilj: ['objasniš ulogu hepcidina', 'tumačiš feritin, gvožđe, transferin/TIBC i saturaciju', 'razlikuješ manjak gvožđa, anemiju hronične bolesti i njihovu kombinaciju', 'koristiš sTfR, RET-He i CRP u teškim slučajevima', 'prepoznaš preopterećenje gvožđem (hemohromatoza)'],
  rel: ['l_anem', 'l_hemol'],
  steps: [
    { k: 't', h: 'Hepcidin: čuvar kapije', b: [
      'Telo nema način da aktivno izbaci gvožđe – zato strogo kontroliše <b>ulazak</b>. Jetra luči <b>hepcidin</b>, koji blokira feroportin (jedini „izlaz” gvožđa iz ćelija) u crevu i makrofagima.',
      ['<b>Mnogo gvožđa ili upala (IL-6)</b> → hepcidin ↑ → gvožđe ostaje zaključano u makrofagima i ne apsorbuje se → nisko gvožđe u plazmi, a feritin visok.', '<b>Manjak gvožđa, hipoksija, pojačana eritropoeza</b> → hepcidin ↓ → više apsorpcije i oslobađanja.'] ],
      v: SVG_HEPC,
      key: 'Upala → hepcidin → gvožđe zaključano. Zato kod upale imamo nisko serumsko gvožđe uprkos punim zalihama.' },
    { k: 't', h: 'Četiri analize – četiri pitanja', b: [
      '<table class="mini"><tr><th>Analiza</th><th>Odgovara na</th><th>Zamke</th></tr><tr><td><b>Feritin</b></td><td>zalihe</td><td>protein akutne faze: raste kod upale, bolesti jetre, malignoma, alkohola</td></tr><tr><td><b>Gvožđe (Fe)</b></td><td>trenutna količina u plazmi</td><td>dnevne varijacije, obrok, upala ↓; sam je skoro beskoristan</td></tr><tr><td><b>Transferin / TIBC</b></td><td>„glad” za gvožđem</td><td>raste kod manjka gvožđa, trudnoće, kontraceptiva; pada kod upale, pothranjenosti, nefrotskog sindroma</td></tr><tr><td><b>Saturacija transferina</b> (Fe / TIBC × 100)</td><td>koliko gvožđa stiže u srž</td><td>&lt; 20 % = nedovoljno za eritropoezu</td></tr></table>'],
      key: 'Nizak feritin (< ~30 µg/L) = manjak gvožđa, praktično bez izuzetka. Normalan ili visok feritin ne isključuje manjak ako postoji upala.' },
    { k: 'q', q: 'Feritin 12 µg/L, Hb 134 g/L (normalan), žena 28 godina, umorna. Šta je ispravno?',
      o: ['Manjak gvožđa bez anemije – zalihe su ispražnjene; lečiti i tražiti uzrok', 'Normalan nalaz jer je Hb normalan', 'Potrebna je biopsija srži', 'Ponoviti za godinu dana'],
      e: 'Manjak gvožđa ima faze: prvo nestanu zalihe (feritin ↓), zatim pada saturacija, pa tek onda Hb. Umor, opadanje kose, sindrom nemirnih nogu mogu postojati i bez anemije.' },
    { k: 't', h: 'Manjak gvožđa ili anemija hronične bolesti?', b: [
      '<table class="mini"><tr><th></th><th>Manjak gvožđa</th><th>Hronična bolest</th><th>Oba</th></tr><tr><td>Feritin</td><td>↓ (&lt; 30)</td><td>normalan/↑</td><td>normalan ili 30–100</td></tr><tr><td>Transferin/TIBC</td><td>↑</td><td>↓/normalan</td><td>normalan</td></tr><tr><td>Saturacija</td><td>↓↓</td><td>↓</td><td>↓↓</td></tr><tr><td>sTfR</td><td>↑</td><td>normalan</td><td>↑</td></tr><tr><td>MCV</td><td>↓</td><td>normalan/blago ↓</td><td>↓</td></tr></table>',
      'Kod upale (CRP ↑) se za manjak gvožđa koristi viši prag feritina – obično <b>< 100 µg/L</b> uz saturaciju < 20 %. <b>sTfR</b> (solubilni transferinski receptor) raste kada eritropoeza „gladuje”, a ne zavisi od upale; indeks sTfR/log feritin pomaže kod kombinacija.'],
      tip: 'Kod hronične bolesti bubrega, srčane insuficijencije i zapaljenskih bolesti creva gvožđe se često daje i pri feritinu do 100 (ili do 300 uz saturaciju < 20 %).' },
    { k: 'q', q: 'Pacijent sa reumatoidnim artritisom: Hb 98, MCV 78, CRP 45, feritin 70 µg/L, saturacija 9 %, sTfR povišen. Tumačenje?',
      o: ['Kombinacija anemije hronične bolesti i manjka gvožđa', 'Samo anemija hronične bolesti', 'Talasemija', 'Gvožđe je u redu jer je feritin > 30'],
      e: 'Feritin 70 uz upalu nije dokaz punih zaliha; mikrocitoza, vrlo niska saturacija i visok sTfR govore za stvaran manjak. Uzrok može biti i krvarenje od NSAIL.' },
    { k: 'log', h: 'Zašto je serumsko gvožđe samo po sebi beskorisno', q: 'Pacijentu je izmereno samo serumsko gvožđe: 7 µmol/L (nisko). Lekar pita da li da propiše gvožđe.',
      s: ['Serumsko gvožđe pada kod <b>svake upale</b> (hepcidin), menja se tokom dana (ujutru više) i posle obroka ili suplementa.',
        'Nisko gvožđe zato može da znači i manjak i upalu i samo „lošije vreme uzorkovanja”.',
        'Potrebni su: <b>feritin</b> (zalihe), <b>transferin/TIBC i saturacija</b> (dostupnost), <b>CRP</b> (upala) i krvna slika (MCV, RDW, RET-He).',
        'Uzorak ujutru, natašte, najmanje 24 h bez preparata gvožđa.'],
      z: 'Nikada ne tumači serumsko gvožđe bez feritina, saturacije i CRP-a.' },
    { k: 't', h: 'Preopterećenje gvožđem', b: [
      '<b>Nasledna hemohromatoza</b> (najčešće HFE C282Y homozigoti): hepcidin je neprimereno nizak → creva apsorbuju previše gvožđa tokom celog života → oštećenje jetre (ciroza), pankreasa (dijabetes), srca, zglobova, kože (bronzana boja), hipogonadizam.',
      ['Prvi i najosetljiviji znak: <b>saturacija transferina > 45 %</b> (natašte, ponovljeno).', 'Zatim <b>feritin</b> raste (> 200 kod žena, > 300 kod muškaraca); > 1000 µg/L znači visok rizik ciroze.', 'Potvrda: genetski test HFE; lečenje: venesekcije.'],
      'Visok feritin sa <b>normalnom</b> saturacijom najčešće nije hemohromatoza: metabolički sindrom/MASLD, alkohol, upala, malignom, oštećenje jetre.'],
      key: 'Visok feritin + visoka saturacija = preopterećenje gvožđem. Visok feritin + normalna saturacija = upala, MASLD, alkohol.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Oralni kontraceptivi mogu povećati transferin/TIBC.', true, 'Estrogen povećava sintezu transferina u jetri – isto kao trudnoća.'],
      ['Feritin 450 µg/L kod gojaznog muškarca sa visokim ALT i trigliceridima, uz saturaciju 28 %, najverovatnije znači hemohromatozu.', false, 'Saturacija je normalna. To je tipično za MASLD/metabolički sindrom („dismetabolički” visok feritin) ili alkohol.'],
      ['RET-He pada već nekoliko dana posle prestanka dostupnosti gvožđa.', true, 'Retikulociti žive 1–2 dana u krvi; zato je RET-He rani pokazatelj.'],
    ] },
    { k: 'case', h: 'Slučaj: obilne menstruacije', b: 'Žena 41 godina, obilne menstruacije, umor, lomljivi nokti, žudi za ledom (pagofagija).',
      lab: [['Hb', '86', 'g/L', '120–155', 'l'], ['MCV', '66', 'fL', '80–98', 'l'], ['RDW', '19,5', '%', '11,5–14,5', 'h'], ['PLT', '520', '× 10⁹/L', '150–400', 'h'], ['Feritin', '4', 'µg/L', '15–150', 'l'], ['Saturacija', '4', '%', '20–45', 'l'], ['TIBC', '88', 'µmol/L', '45–72', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Sideropenijska anemija', 'Anemija hronične bolesti', 'Talasemija', 'Kombinacija sa B12'], e: 'Feritin ↓↓, saturacija ↓↓, TIBC ↑, mikrocitoza i RDW ↑.' },
        { q: 'Zašto su trombociti povišeni?', o: ['Reaktivna trombocitoza kod manjka gvožđa', 'Esencijalna trombocitemija', 'Greška', 'Zbog hemolize'], e: 'Česta i benigna; normalizuje se posle nadoknade gvožđa.' },
        { q: 'Kako se proverava odgovor na oralno gvožđe?', o: ['Retikulociti (vrh za 7–10 dana) i Hb posle 2–4 nedelje (očekuje se porast ≥ 10–20 g/L)', 'Samo feritin posle 2 dana', 'Serumsko gvožđe sutradan', 'MCV posle 2 dana'], e: 'Zalihe (feritin) se pune mesecima – terapija traje i ~3 meseca posle normalizacije Hb.' },
      ] },
    { k: 'veza', h: 'Dalje', b: 'Regenerativne anemije sa visokim retikulocitima i LDH vode u hemolizu.', to: ['l_hemol', 'l_anem'] },
    { k: 'sum', pts: ['Hepcidin blokira feroportin: upala ↑ hepcidin → gvožđe zaključano.', 'Feritin = zalihe (ali raste od upale); < 30 = manjak.', 'Saturacija < 20 % = nedovoljno gvožđa za srž; > 45 % = sumnja na preopterećenje.', 'Uz upalu: manjak gvožđa ako feritin < 100 i saturacija < 20 %; sTfR i RET-He pomažu.', 'Serumsko gvožđe se nikad ne tumači samo.', 'Visok feritin + normalna saturacija = MASLD, alkohol, upala.'] },
  ],
  test: [
    { q: 'Hepcidin raste kod:', o: ['Upale', 'Manjka gvožđa', 'Hipoksije', 'Pojačane eritropoeze'], e: 'IL-6.' },
    { q: 'Feritin 8 µg/L znači:', o: ['Ispražnjene zalihe gvožđa', 'Upalu', 'Hemohromatozu', 'Normalan nalaz'], e: '' },
    { q: 'Najosetljiviji rani znak hemohromatoze:', o: ['Saturacija transferina > 45 %', 'Nizak feritin', 'Anemija', 'Visok TIBC'], e: '' },
    { q: 'Anemija hronične bolesti tipično ima:', o: ['Feritin normalan/visok, nisku saturaciju, nizak/normalan TIBC', 'Feritin nizak, visok TIBC', 'Visoku saturaciju', 'Visok sTfR uvek'], e: '' },
    { q: 'Kod upale, manjak gvožđa je verovatan kada je feritin:', o: ['< 100 µg/L uz saturaciju < 20 %', '> 500 µg/L', 'Bilo koja vrednost', '< 300 uz saturaciju 50 %'], e: '' },
    { q: 'sTfR je koristan jer:', o: ['Raste kod manjka gvožđa, a ne zavisi od upale', 'Meri zalihe u jetri', 'Pada kod manjka gvožđa', 'Isto što i feritin'], e: '' },
    { q: 'Transferin/TIBC raste kod:', o: ['Manjka gvožđa i uzimanja estrogena', 'Upale', 'Nefrotskog sindroma', 'Pothranjenosti'], e: '' },
    { q: 'Serumsko gvožđe 6 µmol/L bez drugih analiza:', o: ['Ne može se tumačiti – potrebni feritin, saturacija, CRP', 'Dokaz manjka gvožđa', 'Dokaz upale', 'Normalno'], e: '' },
  ],
});

addLesson({
  id: 'l_hemol', m: 'hem', ic: '💥', min: 18,
  t: 'Hemoliza: dokaz i uzrok',
  d: 'LDH, haptoglobin, bilirubin, retikulociti; DAT; šistociti i mikroangiopatije; in vitro hemoliza',
  uvod: 'Hemoliza se dokazuje u dva koraka: prvo <b>da li se eritrociti razgrađuju</b> (markeri hemolize), pa <b>zašto</b> (imuni mehanizam, mehaničko oštećenje, defekt same ćelije). I uvek prvo pitanje u laboratoriji: da li je hemoliza u pacijentu ili u epruveti?',
  pre: ['l_anem'],
  cilj: ['nabrojiš i objasniš markere hemolize', 'razlikuješ in vivo hemolizu od hemolize uzorka', 'koristiš DAT za razlikovanje imune i neimune hemolize', 'prepoznaš mikroangiopatiju (šistociti + trombocitopenija) kao hitno stanje', 'povežeš morfologiju na razmazu sa uzrokom'],
  rel: ['l_bili', 'l_koag'],
  steps: [
    { k: 't', h: 'Markeri hemolize', b: [
      ['<b>LDH ↑</b> – iz razorenih eritrocita (nije specifičan).', '<b>Haptoglobin ↓</b> – vezuje slobodni hemoglobin i uklanja se; najosetljiviji marker intravaskularne hemolize. Zamke: raste u upali, nizak kod ciroze i urođeno.', '<b>Indirektni bilirubin ↑</b> – razgradnja hema.', '<b>Retikulociti ↑</b> – odgovor srži (ako srž može).', '<b>Slobodni Hb u plazmi, hemoglobinurija, hemosiderinurija</b> – kod intravaskularne hemolize.'] ],
      key: 'LDH ↑ + haptoglobin ↓ + indirektni bilirubin ↑ + retikulociti ↑ = hemoliza.' },
    { k: 'q', q: 'Laboratorija dobija uzorak sa izraženom hemolizom: K 6,4, LDH 820, AST 95. KKS istog pacijenta: Hb normalan, retikulociti normalni. Haptoglobin u novom, pravilno uzetom uzorku je normalan. Šta je bilo?',
      o: ['Hemoliza in vitro (pri uzorkovanju/transportu)', 'Teška intravaskularna hemoliza', 'Rabdomioliza', 'Infarkt'],
      e: 'Hemoliza u epruveti podiže K, LDH, AST, ali ne menja haptoglobin i retikulocite pacijenta. Kod prave hemolize haptoglobin je nizak.' },
    { k: 't', h: 'Zašto: tri grupe uzroka', b: [
      ['<b>Imune</b> (DAT pozitivan): autoimuna hemolitička anemija – „tople” (IgG, idiopatska, HLL, lupus, lekovi) i „hladne” (IgM, hladni aglutinini – limfoproliferacije, posle infekcija); posttransfuziona reakcija; hemolitička bolest novorođenčeta.', '<b>Mehaničke/mikroangiopatske</b> (DAT negativan, <b>šistociti</b>): TTP, HUS, DIK, maligna hipertenzija, HELLP, veštački zalisci.', '<b>Defekt eritrocita</b> (DAT negativan): membrana (nasledna sferocitoza), enzimi (G6PD, piruvat-kinaza), hemoglobin (srpasta ćelija, talasemije), PNH.'],
      '<b>DAT</b> (direktni antiglobulinski, Kumbsov test) dokazuje antitela ili komplement na eritrocitima pacijenta.'] },
    { k: 'log', h: 'Šistociti + trombocitopenija = hitno', q: 'Žena 38 godina: Hb 78, PLT 14, LDH 1600, haptoglobin < 0,1, retikulociti ↑, DAT negativan, na razmazu šistociti 4 %. Ima konfuziju. Kako razmišljaš?',
      s: ['Hemoliza je dokazana; DAT negativan → nije imuna.',
        'Šistociti (fragmenti) + teška trombocitopenija = <b>trombotična mikroangiopatija</b>: mikrotrombi u malim krvnim sudovima seku eritrocite i troše trombocite.',
        'PT/aPTT i fibrinogen su kod TTP <b>normalni</b> (za razliku od DIK-a).',
        'Uz neurološke simptome najverovatnija je <b>TTP</b> (manjak aktivnosti ADAMTS13). Uzorak za ADAMTS13 se uzima <b>pre</b> terapije, ali se lečenje (izmena plazme) ne odlaže.',
        'Transfuzija trombocita se izbegava (može pogoršati trombozu), osim kod životno ugrožavajućeg krvarenja.'],
      z: 'Šistociti + trombocitopenija + hemoliza = TTM. Normalna koagulacija → TTP/HUS; poremećena → DIK. Laboratorija hitno javlja nalaz.' },
    { k: 't', h: 'Razmaz otkriva uzrok', b: [
      '<table class="mini"><tr><th>Na razmazu</th><th>Misli na</th></tr><tr><td>Sferociti</td><td>nasledna sferocitoza, topla AIHA</td></tr><tr><td>Šistociti</td><td>TTP, HUS, DIK, zalisci</td></tr><tr><td>Aglutinacija</td><td>hladni aglutinini</td></tr><tr><td>„Ugrizne” ćelije, Hajncova telašca</td><td>G6PD (oksidativni stres: lekovi, bob)</td></tr><tr><td>Srpaste ćelije</td><td>bolest srpastih ćelija</td></tr><tr><td>Ciljaste ćelije, bazofilne punktacije</td><td>talasemije, bolest jetre / olovo</td></tr></table>'] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod tople autoimune hemolitičke anemije DAT je obično pozitivan na IgG.', true, ''],
      ['Kod nasledne sferocitoze MCHC može biti povišen.', true, 'Sferociti gube membranu uz očuvan Hb.'],
      ['Kod DIK-a su PT, aPTT i fibrinogen uvek normalni.', false, 'DIK troši faktore i fibrinogen: PT/aPTT produženi, fibrinogen nizak, D-dimer visok.'],
    ] },
    { k: 'case', h: 'Slučaj: žutica i tamna mokraća posle leka', b: 'Muškarac 26 godina, poreklom sa Mediterana, dva dana posle uzimanja leka (antimalarik/sulfonamid) postao je žut, mokraća tamna kao čaj.',
      lab: [['Hb', '84', 'g/L', '130–170', 'l'], ['Retikulociti', '210', '× 10⁹/L', '25–100', 'h'], ['LDH', '980', 'U/L', '< 250', 'h'], ['Haptoglobin', '< 0,1', 'g/L', '0,3–2,0', 'l'], ['DAT', 'negativan', '', '', ''], ['Razmaz', '„ugrizne” ćelije', '', '', '']],
      qs: [
        { q: 'Najverovatniji uzrok?', o: ['Manjak G6PD – oksidativna hemoliza izazvana lekom', 'Topla AIHA', 'TTP', 'Sferocitoza'], e: 'DAT negativan, akutna epizoda posle oksidativnog leka, „ugrizne” ćelije.' },
        { q: 'Kada je najbolje meriti aktivnost G6PD?', o: ['Posle oporavka (2–3 meseca) – u akutnoj fazi mladi eritrociti imaju više enzima pa test može biti lažno normalan', 'Odmah – rezultat je uvek pouzdan', 'Nikad', 'Samo kod žena'], e: 'Stari eritrociti sa najmanje G6PD su upravo razoreni.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Indirektni bilirubin i LDH vode u lekciju o bilirubinu; DIK i TTP u koagulaciju.', to: ['l_bili', 'l_koag'] },
    { k: 'sum', pts: ['Markeri: LDH ↑, haptoglobin ↓, indirektni bilirubin ↑, retikulociti ↑.', 'In vitro hemoliza: K, LDH, AST ↑, ali haptoglobin i retikulociti normalni.', 'DAT + = imuna; DAT − = mehanička ili defekt eritrocita.', 'Šistociti + trombocitopenija = TTM (hitno); koagulacija normalna kod TTP, poremećena kod DIK.', 'Razmaz: sferociti, šistociti, ugrizne ćelije, aglutinacija vode ka uzroku.', 'G6PD meriti posle oporavka.'] },
  ],
  test: [
    { q: 'Najosetljiviji marker intravaskularne hemolize:', o: ['Nizak haptoglobin', 'Visok ALT', 'Visok MCV', 'Nizak LDH'], e: '' },
    { q: 'DAT pozitivan znači:', o: ['Imunu hemolizu', 'Mehaničku hemolizu', 'Manjak G6PD', 'Sferocitozu'], e: '' },
    { q: 'Šistociti + PLT 15 + normalni PT/aPTT:', o: ['TTP/HUS – hitno', 'DIK', 'Topla AIHA', 'In vitro hemoliza'], e: '' },
    { q: 'In vitro hemoliza ne menja:', o: ['Haptoglobin pacijenta', 'Kalijum', 'LDH', 'AST'], e: '' },
    { q: '„Ugrizne” ćelije i Hajncova telašca:', o: ['Manjak G6PD', 'Sferocitoza', 'TTP', 'Talasemija'], e: '' },
    { q: 'Hladni aglutinini su najčešće antitela klase:', o: ['IgM', 'IgG', 'IgA', 'IgE'], e: '' },
  ],
});

addLesson({
  id: 'l_koag', m: 'hem', ic: '🧬', min: 20,
  t: 'Koagulacija: PT, aPTT, fibrinogen i D-dimer',
  d: 'Šta koji test meri, test mešanja, preanalitika citrata, antikoagulansi i DIK',
  uvod: 'Koagulacioni testovi su „veštačke” reakcije u epruveti. Kada znaš koje faktore svaki test meri, možeš iz kombinacije produženih testova da „izračunaš” gde je kvar – a test mešanja ti kaže da li faktor nedostaje ili ga nešto koči.',
  pre: ['l_kks'],
  cilj: ['objasniš koje faktore mere PT i aPTT', 'tumačiš kombinacije produženog PT i/ili aPTT', 'koristiš test mešanja (manjak vs inhibitor)', 'prepoznaš preanalitičke greške (nedovoljno punjenje, visok Hct, heparin iz katetera)', 'tumačiš D-dimer i prepoznaš DIK'],
  rel: ['l_hemol', 'l_bili'],
  steps: [
    { k: 't', h: 'Dva testa – dva puta', b: [
      ['<b>PT (protrombinsko vreme) / INR</b> – „spoljašnji” put: faktor <b>VII</b> + zajednički put (X, V, II, fibrinogen). Faktor VII ima najkraći poluživot (~6 h) → PT prvi reaguje na manjak vitamina K, varfarin i akutnu insuficijenciju jetre. INR standardizuje PT za praćenje varfarina.', '<b>aPTT</b> – „unutrašnji” put: faktori <b>XII, XI, IX, VIII</b> + zajednički put. Osetljiv na heparin, hemofilije (VIII, IX), lupus antikoagulans, manjak XII (bez krvarenja!).', '<b>Fibrinogen</b> – supstrat; protein akutne faze (raste u upali i trudnoći), pada kod DIK-a, teške bolesti jetre, masivnog krvarenja.'] ],
      key: 'Samo PT ↑ → VII (vitamin K, varfarin, rana jetra). Samo aPTT ↑ → VIII, IX, XI, XII, heparin, lupus antikoagulans. Oba ↑ → zajednički put, teška jetra, DIK, mnogo antikoagulansa.' },
    { k: 'q', q: 'Dečak sa krvarenjem u zglob kolena: PT normalan, aPTT 68 s (ref. 25–36), PLT normalni. Šta je najverovatnije?',
      o: ['Hemofilija (manjak VIII ili IX)', 'Manjak vitamina K', 'Manjak faktora VII', 'Trombocitopenija'], e: 'Izolovano produžen aPTT + krvarenje u zglobove kod muškog deteta = hemofilija A ili B (X-vezane).' },
    { k: 't', h: 'Test mešanja: manjak ili inhibitor?', b: [
      'Plazma pacijenta se pomeša 1:1 sa normalnom plazmom i ponovi se test:',
      ['<b>Korekcija</b> (vreme se normalizuje) → nedostajao je faktor; normalna plazma ga je dala (već 50 % aktivnosti je dovoljno).', '<b>Bez korekcije</b> → u plazmi postoji <b>inhibitor</b>: lupus antikoagulans, antitela na faktor (npr. stečena hemofilija – anti-VIII, često se pojačava posle inkubacije 1–2 h na 37 °C) ili heparin.'],
      'Lupus antikoagulans u epruveti produžava aPTT, a kod pacijenta izaziva <b>trombozu</b>, ne krvarenje.'] },
    { k: 'q', q: 'Žena sa dva spontana pobačaja i dubokom venskom trombozom: aPTT produžen, ne koriguje se mešanjem, nema heparina. Na šta misliš?',
      o: ['Lupus antikoagulans (antifosfolipidni sindrom)', 'Hemofilija A', 'Manjak vitamina K', 'Manjak faktora XII'], e: 'Inhibitor koji zavisi od fosfolipida u reagensu; klinički – tromboze i pobačaji. Potvrda: dRVVT i testovi sa visokim fosfolipidima, antitela (kardiolipin, β2-glikoprotein I), ponoviti za 12 nedelja.' },
    { k: 't', h: 'Preanalitika: greške pre aparata', b: [
      ['<b>Odnos krvi i citrata 9 : 1</b> – epruveta mora biti napunjena do oznake (≥ 90 %). Nedovoljno punjenje → višak citrata → lažno produženi PT/aPTT.', '<b>Hct > 0,55</b> (policitemija, novorođenčad) – manje plazme, pa relativno višak citrata → lažno produženo; zapremina citrata se koriguje.', '<b>Uzorak iz katetera sa heparinom</b> – lažno produžen aPTT (i trombinsko vreme).', '<b>Ugrušak u epruveti</b> (loše mešanje, teško vađenje) – faktori potrošeni → lažno produženo ili skraćeno.', '<b>Hemoliza, lipemija, ikterus</b> – smetnje kod optičkih metoda.', 'Analizirati u roku (PT do ~24 h, aPTT kod nefrakcionisanog heparina do ~1–4 h).'] ],
      key: 'Neočekivano produžen PT/aPTT → prvo proveri punjenje epruvete, Hct, ugrušak i heparin iz katetera.' },
    { k: 't', h: 'Antikoagulansi u laboratoriji', b: [
      ['<b>Varfarin</b> (antagonist vitamina K) – INR (cilj najčešće 2–3).', '<b>Nefrakcionisani heparin</b> – aPTT ili <b>anti-Xa</b>.', '<b>Niskomolekularni heparin</b> – ne produžava značajno aPTT; prati se (kad treba) <b>anti-Xa</b>, 3–4 h posle doze.', '<b>Direktni oralni antikoagulansi</b> (rivaroksaban, apiksaban – anti-Xa; dabigatran – antitrombin): rutinski testovi su nepouzdani za merenje efekta. Za nivo: specifični anti-Xa (kalibrisan za lek) ili razblaženo trombinsko vreme za dabigatran. Mogu ometati testove na trombofiliju i lupus antikoagulans.'] ] },
    { k: 't', h: 'D-dimer i DIK', b: [
      '<b>D-dimer</b> nastaje razgradnjom umreženog fibrina – znači da je negde nastao i razgrađuje se ugrušak. <b>Visoko osetljiv, nisko specifičan</b>: raste kod tromboze, ali i upale, trudnoće, malignoma, operacije, starosti. Najkorisniji je <b>negativan</b> rezultat kod male ili umerene kliničke verovatnoće – isključuje vensku trombozu/plućnu emboliju. Kod osoba > 50 godina koristi se prag prilagođen godinama (godine × 10 µg/L FEU).',
      '<b>DIK</b> – sistemska aktivacija koagulacije (sepsa, trauma, malignomi, akušerske komplikacije): troše se trombociti i faktori, a fibrinoliza je aktivna:',
      ['PLT ↓ (ili pad), PT ↑, fibrinogen ↓ (ili pad u odnosu na prethodni), D-dimer ↑↑, šistociti mogu postojati.', 'Skorovi (npr. ISTH) kombinuju ove parametre; dinamika je važnija od jedne vrednosti.'] ],
      key: 'Negativan D-dimer isključuje (kod male verovatnoće); pozitivan samo kaže „ima fibrina”. DIK = PLT ↓ + PT ↑ + fibrinogen ↓ + D-dimer ↑↑.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Manjak faktora XII produžava aPTT, ali ne izaziva krvarenje.', true, 'In vivo koagulacija počinje tkivnim faktorom (VII); XII je važan samo u epruveti.'],
      ['Niskomolekularni heparin se najbolje prati aPTT-om.', false, 'Anti-Xa.'],
      ['Visok D-dimer kod trudnice u trećem trimestru sam po sebi dokazuje trombozu.', false, 'D-dimer fiziološki raste u trudnoći.'],
    ] },
    { k: 'case', h: 'Slučaj: sepsa i krvarenje iz ubodnih mesta', b: 'Pacijentkinja u septičkom šoku krvari iz mesta uboda i katetera.',
      lab: [['PLT', '38', '× 10⁹/L', '150–400', 'l'], ['PT (INR)', '1,9', '', '0,8–1,2', 'h'], ['aPTT', '52', 's', '25–36', 'h'], ['Fibrinogen', '0,9', 'g/L', '2–4', 'l'], ['D-dimer', '> 20', 'mg/L FEU', '< 0,5', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Diseminovana intravaskularna koagulacija', 'TTP', 'Hemofilija', 'Predoziranje varfarinom'], e: 'Sve četiri komponente: trombociti, PT, fibrinogen, D-dimer.' },
        { q: 'Šta je ključ lečenja?', o: ['Lečenje uzroka (sepsa) uz nadoknadu (plazma, krioprecipitat/fibrinogen, trombociti) kod krvarenja', 'Samo vitamin K', 'Izmena plazme kao kod TTP', 'Ništa'], e: 'DIK je posledica – bez lečenja uzroka nema oporavka.' },
      ] },
    { k: 'case', h: 'Slučaj: neočekivano produžen PT', b: 'Ambulantni pacijent bez terapije i bez krvarenja: INR 1,6, aPTT 41 s. Laborant primećuje da je epruveta napunjena do pola, a Hct 0,44.',
      lab: [['INR', '1,6', '', '0,8–1,2', 'h'], ['aPTT', '41', 's', '25–36', 'h']],
      qs: [
        { q: 'Šta uraditi?', o: ['Odbaciti uzorak i uzeti novi, pravilno napunjen', 'Prijaviti poremećaj koagulacije', 'Dati vitamin K', 'Uraditi test mešanja'], e: 'Nedovoljno napunjena citratna epruveta – višak citrata vezuje kalcijum dodat u testu → lažno produženo.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Jetra pravi faktore koagulacije (INR kao marker funkcije jetre), a mikroangiopatije povezuju koagulaciju sa hemolizom.', to: ['l_bili', 'l_hemol'] },
    { k: 'sum', pts: ['PT/INR: VII + zajednički put (vitamin K, varfarin, jetra). aPTT: XII, XI, IX, VIII + zajednički (heparin, hemofilije, LA).', 'Test mešanja: korekcija = manjak; bez korekcije = inhibitor (LA, anti-VIII, heparin).', 'Preanalitika: punjenje 9:1, Hct > 0,55, heparin iz katetera, ugrušak.', 'Varfarin – INR; NFH – aPTT/anti-Xa; NMH – anti-Xa; DOAK – specifični testovi.', 'D-dimer: negativan isključuje (uz malu verovatnoću), pozitivan je nespecifičan; prag po godinama.', 'DIK: PLT ↓, PT ↑, fibrinogen ↓, D-dimer ↑↑.'] },
  ],
  test: [
    { q: 'Izolovano produžen PT najčešće znači:', o: ['Manjak vitamina K / varfarin / ranu bolest jetre', 'Hemofiliju A', 'Lupus antikoagulans', 'Manjak XII'], e: 'Faktor VII.' },
    { q: 'Test mešanja koriguje produžen aPTT:', o: ['Manjak faktora', 'Inhibitor', 'Heparin', 'Lupus antikoagulans'], e: '' },
    { q: 'Lupus antikoagulans klinički izaziva:', o: ['Trombozu', 'Krvarenje u zglobove', 'Hemolizu', 'Trombocitozu'], e: '' },
    { q: 'Nedovoljno napunjena citratna epruveta daje:', o: ['Lažno produžene PT/aPTT', 'Lažno skraćene', 'Nema uticaja', 'Lažno visok fibrinogen'], e: '' },
    { q: 'Niskomolekularni heparin se prati:', o: ['Anti-Xa', 'INR', 'aPTT', 'D-dimerom'], e: '' },
    { q: 'Negativan D-dimer kod male kliničke verovatnoće:', o: ['Isključuje vensku tromboemboliju', 'Dokazuje trombozu', 'Nema vrednost', 'Znači DIK'], e: '' },
    { q: 'DIK tipično ima:', o: ['PLT ↓, PT ↑, fibrinogen ↓, D-dimer ↑↑', 'PLT ↑, fibrinogen ↑', 'Normalan D-dimer', 'Samo aPTT ↑'], e: '' },
    { q: 'Manjak faktora XII:', o: ['Produžava aPTT bez sklonosti krvarenju', 'Izaziva teška krvarenja', 'Produžava PT', 'Izaziva trombocitopeniju'], e: '' },
  ],
});
