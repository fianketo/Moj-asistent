/* Biohemija: lipidi i srčani markeri */
'use strict';
const SVG_TROP = `<svg viewBox="0 0 320 200" role="img" aria-label="Kinetika troponina kod infarkta i kod hroničnog oštećenja">
<path d="M44 14V164H306" class="ln"/>
<text x="10" y="96" transform="rotate(-90 14 96)" class="sm">troponin</text><text x="200" y="190" class="sm">sati od bola →</text>
<path d="M44 132H306" class="ln" style="stroke-dasharray:4 4"/><text x="304" y="126" text-anchor="end" class="sm">99. percentil</text>
<path d="M48 150C70 148 80 140 96 100C110 60 130 30 160 26C200 24 240 50 306 90" class="lnA"/>
<path d="M48 112C120 110 200 112 306 110" class="lnB"/>
<text x="168" y="44" class="sm" style="fill:var(--accent)">akutni infarkt: porast i pad</text>
<text x="150" y="104" class="sm" style="fill:var(--bad)">hronično (HBB): stabilno povišen</text>
<text x="52" y="178" class="sm">0 h</text><text x="96" y="178" class="sm">1–3 h</text><text x="150" y="178" class="sm">12–24 h</text><text x="270" y="178" class="sm">dani</text></svg>`;

addLesson({
  id: 'l_lip', m: 'bio', ic: '🫧', min: 20,
  t: 'Lipidi i kardiovaskularni rizik',
  d: 'Lipoproteini, LDL (Friedewald), non-HDL, Lp(a), sekundarne dislipidemije i familijarna hiperholesterolemija',
  uvod: 'Lipidni profil je jedna od najčešćih analiza, ali i jedna od najčešće pogrešno tumačenih. Cilj nije „da sve bude u referenci” – nego da se proceni koliko <b>aterogenih čestica</b> kruži u krvi i koliki je rizik baš te osobe.',
  pre: ['l_ir'],
  cilj: ['objasniš ulogu hilomikrona, VLDL, LDL i HDL', 'izračunaš LDL po Friedewaldu i znaš kada ne važi', 'razumeš zašto je non-HDL holesterol koristan i zašto ne mora natašte', 'znaš kada meriti Lp(a) i kada misliti na familijarnu hiperholesterolemiju', 'pre lečenja isključiš sekundarne uzroke'],
  rel: ['l_ir', 'l_srce'],
  steps: [
    { k: 't', h: 'Kamioni za masti', b: [
      'Masti nisu rastvorljive u krvi, pa putuju u „kamionima” – <b>lipoproteinima</b>: spolja proteini (apolipoproteini) i fosfolipidi, unutra trigliceridi i holesterol.',
      ['<b>Hilomikroni</b> – nose trigliceride iz hrane (iz creva); posle obroka zamuće serum.', '<b>VLDL</b> – nose trigliceride koje pravi jetra; kako ih predaju tkivima, postaju IDL pa <b>LDL</b>.', '<b>LDL</b> – nosi holesterol tkivima; male čestice prolaze u zid krvnog suda i zaglave se → <b>ateroskleroza</b>.', '<b>HDL</b> – vraća višak holesterola iz tkiva u jetru (reverzni transport).'],
      'Svaka aterogena čestica (VLDL, IDL, LDL, Lp(a)) ima tačno jedan <b>apoB</b>. Zato apoB meri <b>broj</b> aterogenih čestica.'],
      key: 'Ateroskleroza zavisi od broja aterogenih čestica (apoB) i vremena izloženosti – ne od samog „holesterola”.' },
    { k: 't', h: 'Kako se dobija LDL', b: [
      'Većina laboratorija LDL <b>izračunava</b> Friedewaldovom formulom (u mmol/L):',
      '<b>LDL = ukupni holesterol − HDL − trigliceridi / 2,2</b>',
      'Formula pretpostavlja stalan odnos triglicerida i holesterola u VLDL. Ne važi:',
      ['kada su <b>TG > 4,5 mmol/L</b>;', 'netačna je (<b>potcenjuje</b> LDL) kada je LDL nizak, a TG povišeni – baš kod pacijenata na terapiji kod kojih tražimo vrlo niske ciljeve;', 'kod disbetalipoproteinemije i hilomikronemije.'],
      'Tada se koristi direktno merenje LDL-a ili novije formule (Martin–Hopkins, Sampson), ili <b>non-HDL</b> holesterol.'] },
    { k: 'q', h: 'Izračunaj LDL', q: 'Ukupni holesterol 6,2; HDL 1,2; trigliceridi 2,2 mmol/L. LDL po Friedewaldu?',
      o: ['4,0 mmol/L', '5,0 mmol/L', '2,8 mmol/L', '3,0 mmol/L'],
      e: '6,2 − 1,2 − (2,2 / 2,2 = 1,0) = <b>4,0</b>.' },
    { k: 't', h: 'Non-HDL: jednostavno i moćno', b: [
      '<b>Non-HDL holesterol = ukupni holesterol − HDL</b>',
      'Obuhvata holesterol u svim aterogenim česticama (LDL, VLDL, IDL, Lp(a)). Prednosti:',
      ['ne zavisi od triglicerida i formule;', 'tačan je i <b>bez gladovanja</b>;', 'kod visokih TG, dijabetesa i gojaznosti bolje prati rizik od LDL-a.'],
      'Ciljna vrednost non-HDL je otprilike <b>LDL cilj + 0,8 mmol/L</b>.',
      '<b>Natašte ili ne?</b> Za većinu ljudi lipidni profil ne mora natašte: posle uobičajenog obroka TG porastu za ~0,3 mmol/L, a ukupni holesterol, HDL i non-HDL se praktično ne menjaju. Natašte se ponavlja kada su TG ne-natašte > 4,5 mmol/L.'],
      key: 'Non-HDL = sve što je aterogeno. Kod visokih triglicerida gledaj non-HDL (ili apoB), a ne samo LDL.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod osobe sa TG 6,0 mmol/L Friedewaldov LDL je pouzdan.', false, 'Formula ne važi iznad 4,5 mmol/L TG; koristi se direktni LDL, non-HDL ili apoB.'],
      ['Visok HDL uvek štiti od infarkta.', false, 'Veoma visok HDL (npr. > 2,5 mmol/L) ne daje dodatnu zaštitu, a neke genetske varijante i lekovi koji dižu HDL nisu smanjili rizik. HDL je marker, ne cilj lečenja.'],
      ['Lp(a) se uglavnom meri jednom u životu jer je genetski određen.', true, 'Nivo Lp(a) je ~90 % genetski i malo se menja ishranom ili vežbanjem. Povišen (npr. > ~125 nmol/L ili > 50 mg/dL) znači veći rizik od infarkta i aortne stenoze.'],
    ] },
    { k: 't', h: 'Sekundarne dislipidemije: prvo isključi', b: [
      'Pre nego što se dislipidemija proglasi primarnom (i leči doživotno), traže se uzroci koji se mogu ukloniti:',
      ['<b>Hipotireoza</b> – LDL ↑ (manje LDL-receptora).', '<b>Nefrotski sindrom</b> – LDL ↑↑ (jetra pravi lipoproteine dok nadoknađuje izgubljene proteine).', '<b>Holestaza</b> – vrlo visok holesterol (lipoprotein X), npr. kod primarnog bilijarnog holangitisa.', '<b>Dijabetes, IR, gojaznost</b> – TG ↑, HDL ↓, sitan gust LDL.', '<b>Alkohol</b> – TG ↑ (i HDL ↑).', '<b>Lekovi</b> – kortikosteroidi, retinoidi (izotretinoin), antipsihotici, oralni estrogen (TG ↑), tiazidi, beta-blokatori, inhibitori proteaze, imunosupresivi.', '<b>Trudnoća</b> – fiziološki porast TG i holesterola.', '<b>Anoreksija</b> – paradoksalno visok holesterol.'],
      'Minimalni set: <b>TSH, glukoza/HbA1c, ALT/GGT/ALP, kreatinin, protein ili albumin u urinu</b>.'] },
    { k: 'q', q: 'Žena 48 godina, do sada LDL 3,2, sada LDL 6,8 mmol/L. Umorna, dobila 4 kg, zima joj je. Koja analiza je prva?',
      o: ['TSH', 'Lp(a)', 'Genetski test na FH', 'apoA1'],
      e: 'Nagla promena kod odrasle osobe sa simptomima hipotireoze → TSH. Lečenje hipotireoze često normalizuje LDL bez statina.' },
    { k: 't', h: 'Familijarna hiperholesterolemija (FH)', b: [
      'Genetski poremećaj LDL-receptora (ili apoB, PCSK9) – LDL je <b>od rođenja</b> visok, pa je i ateroskleroza ranija. Heterozigotni oblik ima oko 1 od 250–300 osoba – jedna je od najčešćih genetskih bolesti, a većina obolelih ne zna za nju.',
      ['LDL kod odraslih obično <b>> 4,9–5 mmol/L</b> (kod dece > 3,5–4).', '<b>Ksantomi tetiva</b> (Ahilova tetiva, tetive šake), arcus corneae pre 45. godine.', '<b>Rani infarkt</b> u porodici (muškarci < 55, žene < 60 godina).', 'Dijagnoza po skoru (npr. Dutch Lipid Clinic Network) i genetski test.'],
      'Kada se nađe jedan pacijent, testiraju se srodnici prvog stepena („kaskadni skrining”) – uključujući decu.'],
      key: 'Vrlo visok LDL kod mlade osobe + rani infarkt u porodici = misli na FH i testiraj porodicu.' },
    { k: 'log', h: 'Ciljni LDL zavisi od rizika', q: 'Dva pacijenta imaju isti LDL 3,0 mmol/L. Jedan je zdrav muškarac od 35 godina, drugi je imao infarkt pre godinu dana. Da li je LDL „dobar” kod oba?',
      s: ['Referentni opseg laboratorije opisuje populaciju, ali ne govori koliki je rizik pojedinca.',
        'Evropske preporuke (ESC/EAS) određuju cilj prema ukupnom riziku:',
        '<b>Vrlo visok rizik</b> (preležan infarkt/moždani udar, dijabetes sa oštećenjem organa, teška HBB): LDL <b>< 1,4 mmol/L</b> i smanjenje ≥ 50 %.',
        '<b>Visok rizik</b>: < 1,8; <b>umeren</b>: < 2,6; <b>nizak</b>: < 3,0 mmol/L.',
        'Zato je LDL 3,0 prihvatljiv kod mladog zdravog muškarca (uz ostale faktore), a za pacijenta posle infarkta je više nego dvostruko iznad cilja.'],
      z: 'Lipidi se tumače prema riziku osobe, a ne samo prema referentnom opsegu.' },
    { k: 't', h: 'Hipertrigliceridemija i lipemija', b: [
      ['TG <b>> 10 mmol/L</b> nose rizik od <b>akutnog pankreatitisa</b> (hilomikroni oštećuju kapilare pankreasa).', 'Lipemičan uzorak ometa mnoge analize: rasipanje svetlosti u fotometriji, pseudohiponatremija (indirektni ISE), lažne vrednosti bilirubina, hemoglobina, ALT-a; kod pankreatitisa sa lipemijom <b>amilaza može biti lažno normalna</b>.', 'Laboratorija prijavljuje lipemijski indeks i po potrebi ultracentrifugira uzorak.'] ] },
    { k: 'case', h: 'Slučaj: mladić sa kvržicama na tetivama', b: 'Muškarac 38 godina, zdrav, nepušač. Na Ahilovim tetivama ima zadebljanja. Otac je imao infarkt sa 45 godina.',
      lab: [['Ukupni holesterol', '8,6', 'mmol/L', '< 5,2', 'h'], ['HDL', '1,3', 'mmol/L', '> 1,0', ''], ['Trigliceridi', '1,1', 'mmol/L', '< 1,7', ''], ['LDL (izračunat)', '6,8', 'mmol/L', '< 3,0', 'h'], ['TSH', '1,8', 'mIU/L', '0,27–4,2', ''], ['ALT', '25', 'U/L', '< 50', '']],
      qs: [
        { q: 'Najverovatnija dijagnoza?', o: ['Familijarna hiperholesterolemija', 'Sekundarna dislipidemija zbog hipotireoze', 'Hipertrigliceridemija', 'Normalan nalaz za godine'], e: 'LDL > 5, ksantomi tetiva, rani infarkt kod oca, normalni TSH i jetra.' },
        { q: 'Šta je važno uraditi pored lečenja pacijenta?', o: ['Testirati srodnike prvog stepena, uključujući decu', 'Ništa – bolest nije nasledna', 'Meriti LDL samo jednom u 10 godina', 'Odložiti lečenje do 50. godine'], e: 'Kaskadni skrining otkriva obolele pre prvog infarkta.' },
        { q: 'Da li je ovde Friedewaldov LDL pouzdan?', o: ['Da – TG su niski', 'Ne – TG su > 4,5', 'Ne – HDL je normalan', 'Nikad nije pouzdan'], e: 'Uz TG 1,1 formula je tačna.' },
      ] },
    { k: 'case', h: 'Slučaj: mlečni serum i bol u stomaku', b: 'Muškarac 44 godine, gojazan, nekontrolisan dijabetes, piće vikendom. Jak bol u gornjem delu stomaka koji se širi u leđa.',
      lab: [['Trigliceridi', '24', 'mmol/L', '< 1,7', 'h'], ['Lipaza', '1450', 'U/L', '< 60', 'h'], ['Amilaza', '95', 'U/L', '< 100', ''], ['Glukoza', '18', 'mmol/L', '3,9–6,1', 'h'], ['HbA1c', '10,2', '%', '< 5,7', 'h']],
      qs: [
        { q: 'Dijagnoza i uzrok?', o: ['Akutni pankreatitis izazvan teškom hipertrigliceridemijom', 'Infarkt', 'Kamen u žučnoj kesi bez pankreatitisa', 'Ulkus'], e: 'Lipaza > 3× gornje granice + tipičan bol; TG > 10.' },
        { q: 'Zašto je amilaza normalna?', o: ['Lipemija ometa merenje amilaze (lažno normalna)', 'Isključuje pankreatitis', 'Amilaza raste tek posle 2 nedelje', 'Zbog dijabetesa'], e: 'Zato je lipaza bolji test, posebno kod hipertrigliceridemije.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Insulinska rezistencija je glavni pokretač „aterogene dislipidemije”, a krajnja posledica ateroskleroze je oštećenje miokarda – sledeća lekcija.', to: ['l_ir', 'l_srce'] },
    { k: 'sum', pts: ['Hilomikroni (hrana) i VLDL (jetra) nose TG; LDL nosi holesterol u zid krvnog suda; HDL vraća holesterol u jetru.', 'Friedewald: LDL = UH − HDL − TG/2,2; ne važi za TG > 4,5 i netačan je kod niskog LDL + visokih TG.', 'Non-HDL = UH − HDL: sve aterogene čestice, ne mora natašte.', 'Lp(a) jednom u životu; genetski.', 'Sekundarni uzroci: hipotireoza, nefrotski sindrom, holestaza, dijabetes, alkohol, lekovi.', 'FH: LDL > 5, ksantomi, rani infarkt u porodici → kaskadni skrining.', 'Cilj LDL zavisi od rizika (vrlo visok < 1,4 mmol/L).', 'TG > 10 → rizik pankreatitisa; lipemija ometa analize (amilaza lažno normalna).'] },
  ],
  test: [
    { q: 'Koja čestica nosi trigliceride iz hrane?', o: ['Hilomikroni', 'LDL', 'HDL', 'Lp(a)'], e: 'Iz creva.' },
    { q: 'UH 5,8, HDL 1,0, TG 3,3. LDL po Friedewaldu:', o: ['3,3', '4,8', '2,5', '1,5'], e: '5,8 − 1,0 − 1,5 = 3,3.' },
    { q: 'Friedewaldova formula ne važi kada su trigliceridi:', o: ['> 4,5 mmol/L', '< 1,7 mmol/L', '1,7–2,0 mmol/L', 'uvek važi'], e: 'Odnos TG/holesterol u VLDL se menja.' },
    { q: 'Non-HDL holesterol:', o: ['= ukupni − HDL; tačan i bez gladovanja', 'zahteva 12 h gladovanja', 'je isto što i LDL', 'ne uključuje VLDL'], e: 'Sve aterogene čestice.' },
    { q: 'Nagli porast LDL kod odrasle osobe – prva analiza:', o: ['TSH', 'Genetski test', 'Lp(a)', 'apoB'], e: 'Hipotireoza.' },
    { q: 'Lp(a):', o: ['Pretežno genetski određen; meri se bar jednom', 'Snižava se dijetom', 'Meri se svaka 3 meseca', 'Nema veze sa rizikom'], e: 'Nezavisan faktor rizika.' },
    { q: 'Cilj LDL kod pacijenta posle infarkta (ESC):', o: ['< 1,4 mmol/L', '< 3,0 mmol/L', '< 2,6 mmol/L', '< 5,0 mmol/L'], e: 'Vrlo visok rizik.' },
    { q: 'Kod pankreatitisa uz teški lipemični serum bolji je test:', o: ['Lipaza', 'Amilaza', 'ALT', 'LDH'], e: 'Amilaza može biti lažno normalna.' },
  ],
});

addLesson({
  id: 'l_srce', m: 'bio', ic: '❤️', min: 18,
  t: 'Srčani markeri: troponin i natriuretski peptidi',
  d: 'Oštećenje miokarda ili infarkt, značaj promene (delta), ne-ishemijski uzroci, CK i rabdomioliza, NT-proBNP',
  uvod: 'Visokoosetljivi troponin je promenio urgentnu medicinu: otkriva i najmanja oštećenja srčanog mišića. Ali baš zato je povišen kod mnogih stanja koja nisu infarkt. Ključ tumačenja nije jedan broj, već <b>dinamika</b> – da li troponin raste ili pada.',
  pre: ['l_lip'],
  cilj: ['objasniš šta je troponin i šta znači 99. percentil', 'razlikuješ akutno od hroničnog oštećenja miokarda po promeni (delta)', 'nabrojiš ne-ishemijske uzroke povišenog troponina', 'tumačiš CK u rabdomiolizi', 'koristiš NT-proBNP za isključivanje srčane insuficijencije i znaš šta ga menja'],
  rel: ['l_lip', 'l_bub'],
  steps: [
    { k: 't', h: 'Troponin: strukturni protein srca', b: [
      'Troponin I i T su delovi kontraktilnog aparata kardiomiocita, sa izoformama specifičnim za srce. Normalno ih u krvi ima vrlo malo; kad se srčane ćelije oštete – izlaze u krv.',
      ['<b>99. percentil</b> zdrave populacije je granica „povišenog” troponina; svaka metoda ima svoju granicu (i često posebne za muškarce i žene). Rezultati različitih metoda (TnI vs TnT, različiti proizvođači) se <b>ne mogu direktno porediti</b>.', 'Visokoosetljive (hs) metode mere troponin i kod većine zdravih osoba, u ng/L.', 'Troponin raste ~1–3 h posle početka oštećenja, vrh je za ~12–24 h, a ostaje povišen 7–14 dana.'],
      'Povišen troponin = <b>oštećenje miokarda</b>. Infarkt je samo jedan od uzroka.'],
      v: SVG_TROP,
      key: 'Troponin > 99. percentila = oštećenje miokarda. Akutno = postoji porast i/ili pad. Infarkt = akutno oštećenje + klinički dokaz ishemije (bol, EKG, snimanje).' },
    { k: 't', h: 'Delta: brzi algoritmi', b: [
      'Kod bola u grudima troponin se meri na prijemu (0 h) i ponovo posle 1 ili 2 h (prema validiranom algoritmu za tu metodu, npr. ESC 0/1 h ili 0/2 h):',
      ['<b>Isključenje</b>: vrlo nizak troponin na 0 h (ako bol traje > 3 h) ili nizak na 0 h bez značajnog porasta za 1–2 h.', '<b>Potvrda</b>: visok troponin na 0 h ili jasan porast (delta) za 1–2 h.', '<b>Zona posmatranja</b>: između – ponoviti za 3 h, ehokardiografija, klinička procena.'],
      'Pragovi su <b>specifični za metodu</b> – algoritam za jedan aparat ne važi za drugi.'],
      tip: 'Kada se bol desio pre manje od sat vremena, prvi troponin može biti normalan i kod infarkta – zato je ponovljeno merenje obavezno.' },
    { k: 'q', h: 'Akutno ili hronično?', q: 'Pacijent na hemodijalizi, bez bola u grudima: hs-troponin T 48 ng/L na 0 h i 50 ng/L posle 3 h (99. percentil 14). Tumačenje?',
      o: ['Hronično oštećenje miokarda – stabilno povišen, bez značajne promene', 'Akutni infarkt', 'Laboratorijska greška', 'Normalan nalaz'],
      e: 'Kod HBB troponin je često hronično povišen (manji klirens, hipertrofija leve komore, subklinička oštećenja). Bez dinamike i bez simptoma to nije akutni događaj. Takav nalaz ipak znači lošiju prognozu.' },
    { k: 't', h: 'Ne-ishemijski uzroci povišenog troponina', b: [
      ['<b>Srčani</b>: srčana insuficijencija, miokarditis, tahiaritmije, Takotsubo, kontuzija srca, kardiotoksični lekovi, ablacija/kardioverzija.', '<b>Sistemski</b>: sepsa, plućna embolija (opterećenje desne komore), moždani udar i subarahnoidno krvarenje, teška anemija, hipotenzija/šok, hipoksija.', '<b>Bubrežna insuficijencija</b> (hronično).', '<b>Ekstremni napor</b> (maraton) – prolazno.', '<b>Analitički</b>: heterofilna antitela, makrotroponin (troponin vezan za imunoglobuline), hemoliza kod nekih metoda; troponin T kod nekih <b>hroničnih bolesti skeletnih mišića</b> (miopatije) može biti povišen bez srčanog oštećenja – troponin I nije.'] ],
      key: 'Troponin ne kaže „infarkt”. On kaže „srce je oštećeno – pitaj zašto”.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Troponin I i troponin T različitih proizvođača imaju iste granice i mogu se direktno porediti.', false, 'Svaka metoda ima svoj 99. percentil i svoje algoritme. Pacijent se prati istom metodom.'],
      ['Kod pacijenta sa miopatijom i povišenim hs-TnT, a normalnim EKG-om i bez bola, korisno je izmeriti hs-TnI.', true, 'TnT u ovim stanjima može poticati od skeletnih mišića; TnI je specifičniji za srce.'],
      ['Troponin ostaje povišen nekoliko dana posle infarkta, pa nije pogodan za otkrivanje ponovnog infarkta za 24 h.', false, 'Ponovni infarkt se prepoznaje po novom porastu ≥ 20 % u odnosu na prethodnu vrednost (uz kliniku). CK-MB je ranije služio za to, danas uglavnom nije potreban.'],
    ] },
    { k: 't', h: 'CK: mišić u celini', b: [
      '<b>Kreatin-kinaza (CK)</b> je u skeletnim mišićima, srcu i mozgu. Za dijagnozu infarkta je zamenjena troponinom, ali je glavni marker <b>oštećenja skeletnih mišića</b>.',
      ['<b>Rabdomioliza</b>: CK obično > 5× gornje granice, često desetine hiljada U/L. Uzroci: napor (posebno neuvežbanih, na vrućini), pad sa dugim ležanjem, kompresija, trauma, statini (posebno uz interakcije), alkohol, kokain, konvulzije, hipokalemija, hipofosfatemija, hipotireoza.', 'Opasnost je <b>akutno oštećenje bubrega</b> (mioglobin) – rizik raste kod CK > ~5.000–15.000 U/L i dehidratacije. Prate se kreatinin, K⁺ (raste – raspad ćelija), fosfat (raste), kalcijum (pada rano, može da poraste u oporavku).', '<b>Test trakom</b>: „krv” pozitivna, a u sedimentu <b>nema eritrocita</b> → mioglobin (ili hemoglobin).'] ] },
    { k: 'q', q: 'Pacijent pronađen posle 18 h ležanja na podu: CK 42.000 U/L, kreatinin 210 µmol/L, K 6,1 mmol/L, urin trakom „krv +++”, u sedimentu 0–1 eritrocit. Šta je najvažnije?',
      o: ['Rabdomioliza sa AKI i hiperkalemijom – agresivna nadoknada tečnosti i praćenje K', 'Infarkt miokarda', 'Infekcija urinarnog trakta', 'Laboratorijska greška'],
      e: 'Mioglobin daje pozitivnu traku za krv bez eritrocita. Raspad mišića oslobađa K i fosfat, a mioglobin oštećuje tubule.' },
    { k: 't', h: 'NT-proBNP i BNP: rastegnuto srce', b: [
      'Kada su zidovi komora rastegnuti (povećan pritisak/volumen), kardiomiociti luče proBNP, koji se cepa na aktivni <b>BNP</b> i neaktivni <b>NT-proBNP</b>. Glavna vrednost je u <b>isključivanju</b> srčane insuficijencije kod pacijenta sa nedostatkom vazduha:',
      ['<b>Neakutno</b> (ambulantno): NT-proBNP <b>< 125 pg/mL</b> (BNP < 35) – srčana insuficijencija malo verovatna.', '<b>Akutno</b> (urgentno): NT-proBNP <b>< 300 pg/mL</b> (BNP < 100) – akutna srčana insuficijencija malo verovatna.', 'Za potvrdu u akutnoj situaciji koriste se pragovi po godinama (npr. > 450 kod < 50 god., > 900 kod 50–75, > 1800 kod > 75 god.).'],
      'Šta podiže: <b>starost, HBB, atrijalna fibrilacija</b>, plućna embolija, plućna hipertenzija, sepsa. Šta snižava: <b>gojaznost</b> (lažno nizak!). <b>Sakubitril</b> (lek za srčanu insuficijenciju) koči razgradnju BNP-a → BNP raste, a NT-proBNP ne – zato se kod tih pacijenata prati NT-proBNP.'],
      key: 'Nizak NT-proBNP dobro isključuje srčanu insuficijenciju – osim kod gojaznih. Visok NT-proBNP zahteva tumačenje u kontekstu godina, bubrega i ritma.' },
    { k: 'q', q: 'Gojazna žena (BMI 42) sa nedostatkom vazduha i otocima ima NT-proBNP 180 pg/mL. Da li to pouzdano isključuje srčanu insuficijenciju?',
      o: ['Ne – gojaznost snižava NT-proBNP; potrebna je ehokardiografija', 'Da – vrednost je niska', 'Da – ispod 300 uvek isključuje', 'Ne – jer je NT-proBNP kod žena uvek visok'],
      e: 'Masno tkivo ima receptore koji uklanjaju natriuretske peptide, a i lučenje je manje. Kod gojaznih „normalan” nalaz ne isključuje bolest sa istom sigurnošću.' },
    { k: 'log', h: 'Bol u grudima, dva scenarija', q: 'Dva pacijenta sa bolom u grudima koji traje 4 h. Metoda: hs-cTnT, 99. percentil 14 ng/L. A: 0 h = 18, 1 h = 19 ng/L. B: 0 h = 18, 1 h = 45 ng/L.',
      s: ['Obojica imaju troponin iznad 99. percentila na prijemu – ali to samo kaže da postoji oštećenje miokarda.',
        '<b>Pacijent A</b>: promena za 1 h je 1 ng/L – ispod praga značajne delte. Ovo više liči na <b>hronično</b> povišen troponin (starost, HBB, hipertrofija) nego na akutni događaj. Prema algoritmu je u zoni posmatranja: ponoviti za 3 h, uz kliničku procenu i EKG.',
        '<b>Pacijent B</b>: porast za 27 ng/L za 1 h – jasna dinamika → <b>akutno oštećenje</b>. Uz bol u grudima i/ili ishemijske EKG promene → akutni infarkt miokarda (ako drugi uzrok nije očigledan).',
        'Isti prvi broj, potpuno različit zaključak – zbog delte.'],
      z: 'U urgentnoj dijagnostici infarkta najvažniji je troponin „u pokretu”, ne jedan broj.' },
    { k: 'case', h: 'Slučaj: maratonac', b: 'Muškarac 42 godine, zdrav, javio se posle maratona zbog umora i blage mučnine. Nema bol u grudima, EKG uredan.',
      lab: [['hs-cTnT', '38', 'ng/L', '< 14', 'h'], ['CK', '2.800', 'U/L', '< 190', 'h'], ['AST', '110', 'U/L', '< 50', 'h'], ['Kreatinin', '125', 'µmol/L', '64–104', 'h'], ['NT-proBNP', '310', 'pg/mL', '< 125', 'h']],
      qs: [
        { q: 'Najverovatnije objašnjenje?', o: ['Prolazni porasti posle ekstremnog napora (srce, mišić, blaga dehidratacija)', 'Akutni infarkt', 'Miokarditis – sigurno', 'Akutna srčana insuficijencija'], e: 'Kod maratonaca su prolazni porasti troponina, NT-proBNP i CK česti; bez simptoma i EKG promena. Kontrola za 24–48 h treba da pokaže pad.' },
        { q: 'Šta bi promenilo procenu?', o: ['Bol u grudima, EKG promene ili troponin koji nastavlja da raste', 'CK 2.800', 'AST 110', 'Ništa'], e: 'Dinamika i klinika razlikuju bezazleni porast od akutnog srčanog događaja.' },
      ] },
    { k: 'case', h: 'Slučaj: nedostatak vazduha kod starije žene', b: 'Žena 82 godine, nedeljama sve teže diše, ne može da leži ravno, otoci potkolenica. Ima atrijalnu fibrilaciju.',
      lab: [['NT-proBNP', '4.800', 'pg/mL', '', 'h'], ['hs-cTnT', '24 → 25', 'ng/L', '< 14', 'h'], ['eGFR', '48', 'mL/min/1,73m²', '> 60', 'l'], ['Na⁺', '132', 'mmol/L', '136–145', 'l']],
      qs: [
        { q: 'Tumačenje NT-proBNP?', o: ['Visoko iznad praga za uzrast (> 1800) – akutna srčana insuficijencija verovatna', 'Objašnjava se samo godinama', 'Objašnjava se samo AF', 'Isključuje srčanu insuficijenciju'], e: 'Godine, AF i HBB podižu NT-proBNP, ali ne do ovog nivoa; uz kliniku – srčana insuficijencija (potvrda ehokardiografijom).' },
        { q: 'Troponin 24 → 25 ng/L:', o: ['Stabilno povišen – hronično oštećenje uz srčanu insuficijenciju/HBB, ne akutni infarkt', 'Akutni infarkt', 'Laboratorijska greška', 'Normalan'], e: 'Bez dinamike.' },
        { q: 'Hiponatremija ovde je najverovatnije:', o: ['Hipervolemična – višak vode uz mali efektivni volumen (ADH ↑)', 'SIADH', 'Pseudohiponatremija', 'Manjak soli u ishrani'], e: 'Veza sa lekcijom o natrijumu: srčana insuficijencija aktivira ADH.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Bubreg (klirens, hronično povišen troponin i NT-proBNP), natrijum (hipervolemija) i lipidi (uzrok ateroskleroze) prepliću se u svakom srčanom bolesniku.', to: ['l_bub', 'l_na', 'l_lip'] },
    { k: 'sum', pts: ['Troponin > 99. percentila = oštećenje miokarda; granice i algoritmi su specifični za metodu.', 'Akutno oštećenje = porast/pad (delta); infarkt = akutno oštećenje + ishemija.', 'Algoritmi 0/1 h ili 0/2 h; rani prvi uzorak može biti normalan.', 'Ne-ishemijski uzroci: srčana insuficijencija, miokarditis, sepsa, PE, HBB, napor, analitičke smetnje; TnT kod miopatija.', 'CK – rabdomioliza: rizik AKI, K ↑, fosfat ↑, Ca ↓; traka „krv +” bez eritrocita.', 'NT-proBNP isključuje SI: < 125 ambulantno, < 300 akutno; ↑ starost, HBB, AF; ↓ gojaznost; sakubitril menja BNP, ne NT-proBNP.'] },
  ],
  test: [
    { q: 'Povišen troponin sam po sebi znači:', o: ['Oštećenje miokarda (ne nužno infarkt)', 'Uvek infarkt', 'Srčanu insuficijenciju', 'Grešku'], e: 'Uzrok treba tražiti.' },
    { q: 'Ključ razlikovanja akutnog od hroničnog oštećenja:', o: ['Promena troponina u vremenu (delta)', 'Visina CK', 'NT-proBNP', 'Pol pacijenta'], e: 'Dinamika.' },
    { q: 'Troponin može biti hronično povišen kod:', o: ['Hronične bolesti bubrega', 'Zdravih mladih osoba uvek', 'Hipotireoze uvek', 'Anemije uvek'], e: 'Smanjen klirens, hipertrofija.' },
    { q: 'Traka za krv pozitivna, u sedimentu nema eritrocita, CK 30.000:', o: ['Mioglobinurija – rabdomioliza', 'Hematurija', 'Infekcija', 'Greška'], e: 'Mioglobin.' },
    { q: 'NT-proBNP < 125 pg/mL kod ambulantnog pacijenta:', o: ['Srčana insuficijencija malo verovatna', 'Potvrđuje srčanu insuficijenciju', 'Znači infarkt', 'Nema značaja'], e: 'Negativna prediktivna vrednost.' },
    { q: 'Šta lažno snižava NT-proBNP?', o: ['Gojaznost', 'Starost', 'HBB', 'Atrijalna fibrilacija'], e: 'Masno tkivo.' },
    { q: 'Pacijent na sakubitril/valsartanu – koji marker pratiti?', o: ['NT-proBNP', 'BNP', 'CK-MB', 'Mioglobin'], e: 'Sakubitril podiže BNP.' },
    { q: 'Kod rabdomiolize kalijum:', o: ['Raste (raspad ćelija)', 'Pada', 'Ne menja se', 'Pada pa nestaje'], e: 'Intracelularni K izlazi.' },
  ],
});
