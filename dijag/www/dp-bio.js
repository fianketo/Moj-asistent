/* Biohemija – zakoni koji objašnjavaju svaki analit i dopune svih lekcija */
'use strict';

const SVG_ULIZ = `<svg viewBox="0 0 330 178" role="img" aria-label="Koncentracija je ravnoteža ulaza i izlaza">
${MK('mUz')}
<rect x="8" y="34" width="92" height="62" rx="10" class="bxA"/><text x="54" y="56" text-anchor="middle" class="sm b">ULAZ</text><text x="54" y="72" text-anchor="middle" class="sm">stvaranje,</text><text x="54" y="86" text-anchor="middle" class="sm">oslobađanje</text>
<rect x="119" y="26" width="92" height="78" rx="12" class="bxW"/><text x="165" y="52" text-anchor="middle" class="sm b">KRV</text><text x="165" y="70" text-anchor="middle" class="sm">koncentracija</text><text x="165" y="86" text-anchor="middle" class="sm">(+ raspodela)</text>
<rect x="230" y="34" width="92" height="62" rx="10" class="bxB"/><text x="276" y="56" text-anchor="middle" class="sm b">IZLAZ</text><text x="276" y="72" text-anchor="middle" class="sm">bubreg, jetra,</text><text x="276" y="86" text-anchor="middle" class="sm">tkiva, razgradnja</text>
<path d="M100 65H115" class="ln" marker-end="url(#mUz)"/><path d="M211 65H226" class="ln" marker-end="url(#mUz)"/>
<text x="165" y="128" text-anchor="middle" class="sm b">visok nalaz = previše ulazi ILI premalo izlazi</text>
<text x="165" y="146" text-anchor="middle" class="sm">kreatinin: mišić ÷ GFR · bilirubin: hemoliza ÷ jetra</text>
<text x="165" y="162" text-anchor="middle" class="sm">amilaza: pankreas ÷ bubreg (makroamilaza) · K: ćelije ÷ bubreg</text></svg>`;

addLesson({
  id: 'l_biozak', m: 'bio', ic: '🗝️', min: 28,
  t: 'Biohemija kao jedan sistem: sedam zakona',
  d: 'Ulaz i izlaz (svaka koncentracija je ravnoteža), adresa analita (gde stanuje određuje šta znači njegov porast), elektroneutralnost i osmolalnost (anjonski i osmolalni procep, voda prati osmole), odnosi umesto apsolutnih brojeva, nosač i slobodna frakcija, vreme i kinetika markera, akutna faza koja menja sve – i zakon nula: metoda i preanalitika',
  uvod: 'U biohemiji ima stotine analiza, ali iza svake stoji <b>nekoliko istih pitanja</b>: odakle analit dolazi i kuda odlazi, gde u ćeliji stanuje, za šta je vezan, koliko dugo živi u krvi i šta mu radi upala. Kada ta pitanja postanu refleks, i analiza koju nikad nisi učio postaje razumljiva. Ova lekcija je okvir za sve biohemijske lekcije.',
  pre: [],
  cilj: ['svaki porast ili pad objasniš kao poremećaj ulaza ili izlaza', 'po „adresi” analita zaključiš koje tkivo i koji deo ćelije je oštećen', 'koristiš elektroneutralnost i osmolalnost kao proveru nalaza', 'tumačiš odnose (AST/ALT, urea/kreatinin, FeNa, ACR) i zašto su bolji od apsolutnih brojeva', 'prepoznaš uticaj nosača, vremena i akutne faze'],
  rel: ['l_enz', 'l_bili', 'l_bub', 'l_na', 'l_abs', 'l_ca', 'l_elfo', 'l_metode'],
  steps: [
    { k: 't', h: 'Zakon 1: koncentracija = ulaz naspram izlaza', b: [
      ['Analit u krvi je kao voda u kadi: nivo zavisi od <b>slavine</b> (stvaranje, oslobađanje iz ćelija, unos) i <b>odvoda</b> (bubreg, jetra, preuzimanje u tkiva, razgradnja). Visok nalaz uvek znači: <b>previše ulazi ili premalo izlazi</b> – a često oboje.'],
      '<table class="mini"><tr><th>Analit</th><th>Ulaz → izlaz</th><th>Zamka</th></tr><tr><td>Kreatinin</td><td>mišićna masa, meso → GFR (+ ~10–15 % tubulska sekrecija)</td><td>trimetoprim i cimetidin koče sekreciju → kreatinin raste bez pada GFR</td></tr><tr><td>Urea</td><td>proteini, krv u crevu, katabolizam → GFR, reapsorpcija kod dehidratacije</td><td>urea/kreatinin raste kod GI krvarenja i dehidratacije</td></tr><tr><td>Bilirubin</td><td>razgradnja Hb → konjugacija u jetri, žuč</td><td>zdrava jetra ima veliku rezervu – sama hemoliza retko daje &gt; ~70–85 µmol/L</td></tr><tr><td>Enzimi</td><td>oštećenje ćelije, indukcija → klirens (jetra, RES)</td><td>makroenzimi se sporo uklanjaju</td></tr><tr><td>Amilaza</td><td>pankreas, pljuvačka → bubreg</td><td>makroamilaza, bubrežna slabost</td></tr><tr><td>Kalijum</td><td>unos, izlazak iz ćelija → bubreg, ulazak u ćelije</td><td>hemoliza, trombocitoza (iz epruvete)</td></tr><tr><td>Laktat</td><td>anaerobni metabolizam → jetra (glukoneogeneza)</td><td>insuficijencija jetre i metformin smanjuju izlaz</td></tr></table>',
      ['Isti zakon objašnjava i <b>niske</b> vrednosti: nizak kreatinin (mala mišićna masa, trudnoća – veći GFR), niska urea (ciroza – jetra ne pravi ureu, malo proteina), nizak holesterol (jetra ne sintetiše, hipertireoza ubrzava izlaz), nizak albumin (ne pravi se – jetra, pothranjenost; gubi se – bubreg, crevo; razblažen – akutna faza i tečnost).'] ],
      v: SVG_ULIZ,
      key: 'Svaki nalaz: previše ulazi ili premalo izlazi? Kreatinin = mišić ÷ GFR, bilirubin = hemoliza ÷ jetra, amilaza = pankreas ÷ bubreg.' },
    { k: 'q', h: 'Primeni zakon 1', q: 'Muškarac 78 godina, 52 kg, posle moždanog udara nepokretan 6 meseci. Kreatinin 58 µmol/L, eGFR > 90. Tumačenje?', o: ['eGFR precenjuje funkciju – mala mišićna masa smanjuje ulaz kreatinina; meriti cistatin C', 'Bubreg je odličan', 'Kreatinin je lažno nizak zbog hemolize', 'Treba ponoviti natašte'], e: 'Nizak ulaz → nizak kreatinin bez obzira na GFR. Cistatin C ne zavisi od mišića.' },
    { k: 't', h: 'Zakon 2: adresa analita', b: [
      ['Gde analit „stanuje” određuje šta njegov porast znači – <b>koje tkivo</b> i <b>koliko duboko</b> je oštećenje:', ['<b>tkivo</b>: troponin – samo miokard; CK – mišić (MM), miokard (MB); ALT – pretežno jetra; AST – jetra, mišić, srce, eritrociti; lipaza – pankreas; amilaza – pankreas i pljuvačka; ALP – jetra, kost, posteljica, crevo; GGT – jetra i žučni putevi, ne kost; LD – svuda (eritrociti, tumori);', '<b>deo ćelije</b>: citosol izlazi pri blagom oštećenju (ALT, deo AST, LD); <b>mitohondrije</b> pri dubokom (mitohondrijski AST – alkohol, ishemija); <b>membrana žučnih kanalića</b> pri holestazi (ALP, GGT – tu je potrebna indukcija, pa raste sporije);', '<b>unutra ili spolja</b>: analiti kojih ima mnogo više u ćeliji nego u plazmi (<b>K, fosfat, Mg, LD, AST, urat</b>) rastu pri svakom raspadu ćelija – hemoliza (i u epruveti), rabdomioliza, sindrom lize tumora; zato hemoliza menja baš te analize.'], 'Iz adrese sledi i <b>specifičnost</b>: analit sa jednom adresom (troponin, lipaza) je specifičan; analit sa mnogo adresa (LD, AST) je osetljiv, ali „brbljiv” – njegov porast se tumači kroz partnera (AST + CK = mišić; AST + ALT = jetra; LD + haptoglobin = hemoliza).'] ],
      key: 'Jedna adresa = specifičnost (troponin, lipaza). Mnogo adresa = traži partnera (AST uz CK ili ALT, LD uz haptoglobin). Unutarćelijski analiti (K, P, Mg, LD, AST, urat) rastu pri svakom raspadu ćelija.' },
    { k: 'q', h: 'Primeni zakon 2', q: 'AST 210 U/L, ALT 72 U/L, CK 9800 U/L, GGT normalan, bilirubin normalan. Izvor AST?', o: ['Skeletni mišić', 'Jetra – alkoholni hepatitis', 'Srce – infarkt', 'Hemoliza in vitro'], e: 'Partner CK otkriva adresu. Mišić sadrži AST (i nešto ALT – sporiji pad ALT može zbuniti).' },
    { k: 't', h: 'Zakon 3: elektroneutralnost i osmolalnost', b: [
      ['<b>Plazma je električno neutralna</b>: zbir katjona = zbir anjona. Meriš samo deo (Na, K, Cl, HCO₃⁻); ostatak je <b>anjonski procep</b> (AP = Na − Cl − HCO₃⁻, ~8–12 mmol/L, većinom albumin). Kad se doda kiselina sa „nemerenim” anjonom (laktat, ketoni, uremijski anjoni, toksini), AP raste. Kad se izgubi bikarbonat, Cl ga zameni – AP normalan.', '<b>Nizak AP</b> je takođe informacija: nizak albumin (AP pada ~2,5 mmol/L na svakih 10 g/L), <b>IgG paraprotein</b> (katjonski – mijelom), litijum, bromid (lažno visok Cl), teška hiperkalcemija/hipermagnezemija, ili greška merenja.', '<b>Osmolalnost</b>: voda se kreće ka većoj koncentraciji <b>efektivnih</b> osmola (onih koji ne prolaze membranu): Na, glukoza, manitol. <b>Urea</b> i etanol prolaze membrane – povećavaju izmerenu osmolalnost, ali ne pomeraju vodu. Izračunata osmolalnost ≈ 2 Na + glukoza + urea; <b>osmolalni procep</b> (merena − izračunata) &gt; ~10 znači nemereni osmol (metanol, etilen-glikol, etanol, manitol).', 'Posledica: hiperglikemija izvlači vodu iz ćelija i <b>razblažuje Na</b> (prava, translokaciona hiponatremija), a visoka urea ne.'] ],
      key: 'Katjoni = anjoni: AP ↑ = dodat nemereni anjon; AP ↓ = nizak albumin, IgG paraprotein, litijum, bromid. Voda prati efektivne osmole (Na, glukoza), ne ureu.' },
    { k: 't', h: 'Zakon 4 i 5: odnosi i nosači', b: [
      ['<b>Odnos je jači od broja</b>: deljenjem dva povezana analita poništavaju se razblaženje, veličina tela i individualne razlike, a ostaje <b>mehanizam</b>.'],
      '<table class="mini"><tr><th>Odnos</th><th>Šta „poništava”</th><th>Šta otkriva</th></tr><tr><td>Albumin/kreatinin u urinu (ACR)</td><td>razblaženje urina</td><td>oštećenje glomerula</td></tr><tr><td>FeNa</td><td>GFR i koncentrovanje</td><td>da li tubul čuva so (prerenalno) ili ne (ATN)</td></tr><tr><td>Urea/kreatinin</td><td>GFR</td><td>dehidrataciju, GI krvarenje, katabolizam</td></tr><tr><td>R-faktor (ALT/ALP u × GGR)</td><td>visinu porasta</td><td>hepatocelularno ili holestatski</td></tr><tr><td>AST/ALT</td><td>stepen oštećenja</td><td>alkohol, cirozu, mišić</td></tr><tr><td>TG/HDL, apoB</td><td>„holesterol u čestici”</td><td>broj aterogenih čestica, insulinsku rezistenciju</td></tr><tr><td>Globulini = ukupni proteini − albumin</td><td>—</td><td>visok „globulinski procep” → upala ili paraprotein</td></tr></table>',
      ['<b>Nosač</b>: mnogi analiti putuju vezani, a biološki deluje <b>slobodna</b> frakcija. Ca – albumin (koriguj ili meri jonizovani; <b>alkaloza</b> povećava vezivanje → jonizovani Ca pada, tetanija kod hiperventilacije); bilirubin – albumin (nekonjugovani; lekovi ga istiskuju kod novorođenčadi); gvožđe – transferin; <b>bakar – ceruloplazmin</b> (~90 %); T4 – TBG; lekovi – albumin (fenitoin kod hipoalbuminemije: ukupni „nizak”, slobodni dovoljan).'] ],
      key: 'Odnos poništava razblaženje i veličinu, ostavlja mehanizam (ACR, FeNa, urea/kreatinin, R, AST/ALT). Ukupno prati nosač, efekat prati slobodno (Ca, Cu, fenitoin, T4).' },
    { k: 'tf', h: 'Proveri zakone 1–5', items: [
      ['Visoka urea povlači vodu iz ćelija i snižava natrijum.', false, 'Urea prolazi membrane – nije efektivni osmol.'],
      ['Nizak anjonski procep može biti trag IgG mijeloma.', true, 'Katjonski paraprotein.'],
      ['Ukupni bakar u serumu je kod Vilsonove bolesti obično nizak.', true, 'Malo ceruloplazmina (nosača); slobodni bakar je visok.'],
      ['Hiperventilacija povećava jonizovani kalcijum.', false, 'Alkaloza ga smanjuje.'],
      ['ACR je pouzdaniji od koncentracije albumina u jednom uzorku urina.', true, 'Poništava razblaženje.'],
    ] },
    { k: 't', h: 'Zakon 6 i 7: vreme i akutna faza', b: [
      ['<b>Svaki marker ima svoj sat</b>: kada se pojavi, kada je vrh, koliko traje. Brz marker (AST ~17 h, amilaza, CK, mioglobin) govori „sada”; spor (ALT ~2 dana, lipaza, troponin – dani, LD1, GGT) „tada”. Kreatinin <b>kasni</b> 24–48 h za padom GFR (treba vremena da se nakupi). CRP raste za 6–8 h, vrh ~48 h, poluživot ~19 h – brzo pada kad upala prestane; feritin i fibrinogen sporo.', '<b>Akutna faza menja sve</b> (IL-6 → jetra menja proizvodnju):'],
      '<table class="mini"><tr><th>Raste</th><th>Pada („negativni reaktanti”)</th></tr><tr><td>CRP, SAA, fibrinogen, <b>feritin</b>, haptoglobin, <b>ceruloplazmin</b>, <b>α1-antitripsin</b>, komplement, hepcidin, trombociti, PCT (bakterije)</td><td>albumin, transferin, prealbumin, HDL i apoA1, gvožđe, cink, RBP, ukupni kortizol (CBG), T3</td></tr></table>',
      ['<b>Posledice</b>: upala <b>maskira manjak</b> (feritin „normalan” kod manjka gvožđa, ceruloplazmin normalan kod Vilsona, A1AT normalan kod MZ heterozigota) i <b>imitira manjak</b> (nizak albumin bez pothranjenosti, nizak HDL, nizak Fe bez manjka). Zato se ovi analiti tumače <b>uz CRP</b>, a lipidi i nutritivni markeri ne procenjuju u akutnoj bolesti.', '<b>Zakon nula</b>: nalaz koji krši ove zakone (nemoguć AP, MCHC, osmolalnost; nagla promena) – prvo metoda i uzorak (hemoliza, EDTA, infuzija, interferencije).'] ],
      key: 'Brzi markeri govore „sada”, spori „tada”; kreatinin kasni. Upala diže feritin, ceruloplazmin, A1AT, a spušta albumin, transferin, HDL, Fe – tumači ih uz CRP.' },
    { k: 'log', h: 'Ciroza kroz zakone, bez pamćenja', q: 'Pacijent sa cirozom: albumin 24 g/L, INR 1,9, holesterol 2,6 mmol/L, urea 2,1 mmol/L, bilirubin 64 µmol/L, amonijak 92 µmol/L, Na 128 mmol/L, ukupni Ca 1,98 mmol/L, ALT 28 U/L. Objasni svaki broj iz jednog pravila.',
      s: ['Jetra je istovremeno <b>fabrika</b> (ulaz za proteine) i <b>odvod</b> (izlaz za otpad) – zakon 1.', 'Fabrika ne radi → nizak <b>albumin</b>, faktori koagulacije (<b>INR ↑</b>, ne popravlja se vitaminom K), <b>holesterol</b>, <b>urea</b> (ciklus uree), holinesteraza.', 'Odvod ne radi → visok <b>bilirubin</b> (konjugacija/izlučivanje), <b>amonijak</b> (ne pretvara se u ureu – zato urea nizak, a amonijak visok: isti kvar!), laktat, estrogen.', '<b>ALT normalan</b>: malo preostalih hepatocita i nema aktivnog oštećenja – enzimi mere oštećenje, ne funkciju (zakon 2).', '<b>Na ↓</b>: vazodilatacija splanhnikusa → „prazni sudovi” → ADH zadržava vodu (zakon 3: Na je pitanje vode). <b>Ukupni Ca nizak</b> zbog albumina – korigovani je ~2,3 (zakon 5).'],
      z: 'Kad jetra posmatraš kao fabriku i odvod, ceo nalaz ciroze se izvodi: šta jetra pravi – pada; šta jetra uklanja – raste; enzimi mogu biti normalni.' },
    { k: 'case', h: 'Slučaj: anjonski procep 2', b: 'Muškarac 67 godina, umor i bol u leđima. Rutinski elektroliti „u redu”, ali laborant primećuje neobičan proračun.',
      lab: [['Na', '136', 'mmol/L', '136–145', ''], ['Cl', '110', 'mmol/L', '98–107', 'h'], ['HCO₃⁻', '24', 'mmol/L', '22–29', ''], ['Anjonski procep', '2', 'mmol/L', '8–12', 'l'], ['Albumin', '31', 'g/L', '35–52', 'l'], ['Ukupni proteini', '104', 'g/L', '64–83', 'h'], ['Ca (korigovan)', '2,74', 'mmol/L', '2,15–2,55', 'h']],
      qs: [
        { q: 'Šta objašnjava nizak AP?', o: ['Katjonski IgG paraprotein (uz albumin samo delimično) – sumnja na mijelom', 'Laktatna acidoza', 'Proliv', 'Dijabetesna ketoacidoza'], e: 'Albumin 31 snižava AP samo za ~2 mmol/L; ostatak „nedostaje” jer pozitivno naelektrisan IgG zauzima mesto katjona – uz visok globulinski procep i hiperkalcemiju.' },
        { q: 'Koji je sledeći test?', o: ['Elektroforeza proteina seruma, imunofiksacija i slobodni laki lanci', 'Laktat', 'Ketoni', 'Gasne analize'], e: 'Tri zakona (elektroneutralnost, odnos – globulinski procep, ulaz – kalcijum iz kosti) vode istom zaključku.' },
      ] },
    { k: 'veza', h: 'Gde se zakoni primenjuju', b: 'Ulaz/izlaz: bubreg, bilirubin, pankreas. Adresa: enzimi, srčani markeri. Elektroneutralnost i osmoli: natrijum, acido-bazni status. Nosači: kalcijum, Vilson. Akutna faza: gvožđe, A1AT, elektroforeza. Zakon nula: metode i HIL.', to: ['l_bub', 'l_bili', 'l_pank', 'l_enz', 'l_enzim2', 'l_srce', 'l_na', 'l_abs', 'l_ca', 'l_vils', 'l_a1at', 'l_elfo', 'l_metode', 'l_hil'] },
    { k: 'sum', pts: ['Zakon 1: previše ulazi ili premalo izlazi (kreatinin, bilirubin, amilaza, K, laktat).', 'Zakon 2: adresa – tkivo i dubina oštećenja; „brbljive” analite čitaj uz partnera.', 'Zakon 3: katjoni = anjoni (AP gore i dole); voda prati efektivne osmole.', 'Zakon 4–5: odnosi otkrivaju mehanizam; ukupno prati nosač, efekat prati slobodno.', 'Zakon 6–7: svaki marker ima sat; akutna faza maskira i imitira – tumači uz CRP. Zakon 0: nemoguć nalaz – proveri uzorak i metodu.'] },
  ],
  test: [
    { q: 'Pacijent na trimetoprimu: kreatinin porastao 15 %, cistatin C nepromenjen:', o: ['Blokirana tubulska sekrecija kreatinina – GFR verovatno isti', 'Akutno oštećenje bubrega', 'Rabdomioliza', 'Laboratorijska greška'], e: 'Zakon 1: smanjen izlaz bez promene GFR.' },
    { q: 'Feritin 85 µg/L, CRP 120 mg/L, MCV 74 fL:', o: ['Manjak gvožđa nije isključen – upala diže feritin', 'Zalihe gvožđa su dobre', 'Hemohromatoza', 'Talasemija sigurno'], e: 'Zakon 7: akutna faza maskira manjak.' },
    { q: 'Metanol se sumnja, a izmerena osmolalnost je 330, izračunata 296:', o: ['Osmolalni procep 34 – nemereni osmol (toksični alkohol, etanol)', 'Normalno', 'Hiperglikemija', 'Pseudohiponatremija'], e: 'Zakon 3.' },
  ],
});

/* ================= DOPUNE BIOHEMIJSKIH LEKCIJA ================= */
DOP('l_enz', [
  { k: 'q', h: 'Zašto normalan ALT kod ciroze', q: 'Zašto pacijent sa uznapredovalom cirozom može imati potpuno normalan ALT?', o: ['Enzimi mere aktivno oštećenje, a u cirozi je malo hepatocita i malo aktivnog oštećenja', 'Ciroza snižava ALT metodom', 'ALT se ne stvara u jetri', 'Laboratorijska greška'], e: 'Zakon 2: enzim „curi” iz ćelija koje se oštećuju. Funkciju pokazuju albumin, INR, bilirubin i trombociti.' },
  { k: 'q', h: 'Zašto AST pada pre ALT', q: 'Posle akutnog oštećenja jetre AST pada brže od ALT. Zašto?', o: ['AST ima kraći poluživot u krvi (~17 h) od ALT (~47 h)', 'AST se stvara samo u mišiću', 'ALT se ne uklanja', 'AST se razgrađuje u epruveti'], e: 'Zakon 6: svaki marker ima svoj sat. Odnos AST/ALT se zato menja tokom bolesti.' },
]);

DOP('l_enzim2', [
  { k: 'log', h: 'ALP 450: kost ili jetra u pet pitanja', q: 'Žena 62 godine, ALP 450 U/L, ostale „jetrene” analize nisu tražene. Kako za pet koraka odrediš izvor?',
    s: ['<b>GGT</b> (ili 5′-nukleotidaza): visok → jetra (žučni putevi imaju i ALP i GGT); normalan → izvan jetre (zakon 2 – adresa).', 'Ako je jetra: bilirubin, ALT, ultrazvuk – holestaza, infiltracija (metastaze), lekovi.', 'Ako nije jetra: <b>kost</b> – Ca, fosfat, PTH, 25(OH)D, bol u kostima, Pedžetova bolest, metastaze, prelom; potvrda koštanom ALP.', 'Fiziološki izvori: rast kod dece i adolescenata, III trimestar (posteljica), <b>uzorak posle masnog obroka</b> kod krvne grupe O i B (crevna).', 'Kod žene u menopauzi sa normalnim GGT, Ca i PTH: Pedžetova bolest (scintigrafija) ili osteomalacija; kod poznatog karcinoma – metastaze u kosti.'],
    z: 'GGT je „ključ adrese” za ALP: prati ga samo kad je izvor jetra.' },
  { k: 'q', h: 'Zašto CK raste kasnije', q: 'Zašto je CK posle napornog treninga najviša tek 1–3 dana kasnije?', o: ['Oštećenje mišićnih vlakana i izlazak enzima nastavljaju se danima, a poluživot CK je ~1,5 dan', 'CK se stvara u jetri posle napora', 'Laboratorija meri sporo', 'CK raste samo noću'], e: 'Zakon 6: kinetika. Za 3–5 dana bez napora CK treba jasno da pada.' },
]);

DOP('l_bili', [
  { k: 'q', h: 'Zašto hemoliza ima „plafon”', q: 'Zašto sama hemoliza retko podiže ukupni bilirubin iznad ~70–85 µmol/L ako je jetra zdrava?', o: ['Zdrava jetra ima veliku rezervu konjugacije i izlučivanja – izlaz prati ulaz', 'Hemoliza ne stvara bilirubin', 'Bilirubin se gubi urinom', 'Metoda ne meri više'], e: 'Zakon 1. Mnogo viši nekonjugovani bilirubin → traži i bolest jetre ili Gilberta uz hemolizu.' },
  { k: 'q', h: 'Zašto nestaje urobilinogen', q: 'Kod potpune opstrukcije holedohusa urobilinogen u urinu nestaje, a stolica je akolična. Zašto?', o: ['Bilirubin ne stiže u crevo – bakterije nemaju od čega da stvore urobilinogen i sterkobilin', 'Bubreg ne propušta urobilinogen', 'Jetra ga razgrađuje', 'Traka je lažno negativna'], e: 'Put bilirubina kao lanac: prekid na jednom mestu menja sve posle njega.' },
]);

DOP('l_hemoh', [
  { k: 'log', h: 'Visok feritin: četiri pitanja', q: 'Muškarac 52 godine, feritin 1150 µg/L. Pre nego što posumnjaš na hemohromatozu, šta pitaš?',
    s: ['<b>Saturacija transferina</b> (natašte, ponoviti): &lt; 45 % → višak gvožđa u plazmi nema; feritin je pretežno „signal” (zakon 1 – ulaz u plazmu nije pojačan).', '<b>Upala</b> (CRP), infekcija, malignitet, Stilova bolest, HLH – feritin je reaktant akutne faze (zakon 7).', '<b>Oštećenje ćelija</b>: ALT/AST (masna jetra, alkohol, hepatitis – feritin curi iz hepatocita), CK (mišić), hemoliza, transfuzije.', '<b>Metabolički sindrom</b> (MASLD) i alkohol su najčešći uzroci kod muškaraca.', 'Saturacija &gt; 45 % → HFE (C282Y); feritin &gt; 1000 + enzimi → procena fibroze.'],
    z: 'Feritin pita „ima li signala ili oštećenja”; saturacija pita „ima li viška u plazmi”. Bez visoke saturacije – nema hemohromatoze.' },
  { k: 'q', h: 'Zašto saturacija prva', q: 'Zašto saturacija transferina raste pre feritina kod HFE hemohromatoze?', o: ['Nizak hepcidin pušta gvožđe u plazmu bez kontrole – transport se napuni pre nego što se organi opterete', 'Feritin se ne stvara', 'Transferin se gubi urinom', 'Laboratorija meri saturaciju bolje'], e: 'Zakon 1: ulaz u plazmu je nekontrolisan; skladištenje (feritin) dolazi kasnije.' },
]);

DOP('l_vils', [
  { k: 'q', h: 'Paradoks bakra', q: 'Zašto je ukupni bakar u serumu kod Vilsonove bolesti obično nizak, iako u telu ima previše bakra?', o: ['~90 % bakra u serumu je vezano za ceruloplazmin, kog ima malo; slobodni (nevezani) bakar je visok', 'Bakar se gubi stolicom', 'Metoda meri samo slobodni', 'Bakar se nagomilava u krvi'], e: 'Zakon 5 – nosač. Slobodni bakar je toksičan i pojavljuje se u urinu.' },
  { k: 'q', h: 'Zašto normalan ceruloplazmin', q: 'Zašto normalan ceruloplazmin ne isključuje Vilsonovu bolest?', o: ['Ceruloplazmin je reaktant akutne faze i raste sa estrogenom (trudnoća, pilula)', 'Ceruloplazmin nema veze sa bakrom', 'Uvek je normalan kod Vilsona', 'Metoda je nepouzdana'], e: 'Zakon 7: akutna faza maskira manjak.' },
]);

DOP('l_a1at', [
  { k: 'q', h: 'Zašto Z razara jetru', q: 'Zašto PiZZ oštećuje i jetru i pluća, a „null” mutacije (nema proteina) samo pluća?', o: ['Z protein se savija pogrešno i gomila u hepatocitima (toksičan); null ne stvara protein – jetra je pošteđena, pluća nisu zaštićena', 'Null mutacije su blaže', 'Jetra ne pravi A1AT', 'Pluća prave A1AT'], e: 'Dva mehanizma iz zakona 1 i 2: manjak u krvi (pluća) + zarobljen protein na adresi stvaranja (jetra).' },
  { k: 'q', h: 'Zašto uz CRP', q: 'A1AT 1,1 g/L (normalan) kod pacijenta sa pneumonijom i CRP 180. Da li je isključen manjak?', o: ['Ne – A1AT raste u akutnoj fazi; ponoviti van upale ili uraditi fenotip/genotip', 'Da', 'Da, ako je odnos A1AT/CRP veći od 1', 'Pacijent ima višak A1AT'], e: 'Zakon 7.' },
]);

DOP('l_bub', [
  { k: 'log', h: 'Kreatinin 140: da li je bubreg zaista lošiji?', q: 'Muškarac 35 godina, bodibilder, kreatinin 140 µmol/L (pre godinu 128), eGFR 58, urin uredan. Kako razmišljaš pre dijagnoze HBB?',
    s: ['<b>Ulaz</b>: velika mišićna masa, kreatin u suplementima i mnogo mesa povećavaju stvaranje kreatinina (zakon 1).', '<b>Izlaz bez GFR</b>: lekovi koji koče tubulsku sekreciju (trimetoprim, cimetidin, dolutegravir, kobicistat).', '<b>Metoda</b>: Jaffe i ketoni, cefalosporini (zakon 0).', '<b>Nezavisan marker</b>: cistatin C (ne zavisi od mišića) i eGFR po kreatininu i cistatinu C.', 'Ako je urin bez albumina i krvi, a cistatin C normalan – nema HBB; kontrola uz pauzu suplemenata.'],
    z: 'Pre nego što kreatinin proglasiš bubrežnom bolešću – pitaj ulaz (mišić, meso, kreatin), sekreciju (lekovi) i metodu; cistatin C je arbitar.' },
  { k: 'q', h: 'Zašto urea raste više', q: 'Zašto kod dehidratacije urea raste srazmerno više od kreatinina?', o: ['Pri sporom protoku tubul vraća više uree (reapsorpcija), a kreatinin se ne vraća', 'Dehidratacija povećava stvaranje kreatinina', 'Urea se stvara u bubregu', 'Kreatinin se gubi znojem'], e: 'Zakon 4 – odnos urea/kreatinin otkriva mehanizam.' },
]);

DOP('l_na', [
  { k: 'q', h: 'Zašto glukoza, a ne urea', q: 'Glukoza 45 mmol/L snižava Na, a urea 45 mmol/L ne. Zašto?', o: ['Glukoza je efektivni osmol i izvlači vodu iz ćelija; urea slobodno prolazi membrane', 'Urea vezuje natrijum', 'Glukoza se meri kao Na', 'Urea snižava Na još više'], e: 'Zakon 3. Uz hiperglikemiju korigovani Na raste ~2,4 mmol/L na svakih 5,6 mmol/L glukoze iznad normale.' },
  { k: 'q', h: 'Zašto fiziološki rastvor pogoršava SIADH', q: 'SIADH, osmolalnost urina 600 mOsm/kg. Zašto 1 L 0,9 % NaCl (308 mOsm) može dodatno sniziti Na?', o: ['Bubreg izbaci so u manjem volumenu koncentrovanog urina i zadrži deo vode', 'NaCl razgrađuje natrijum', 'Fiziološki rastvor ima malo Na', 'Uvek povećava Na'], e: '308 mOsm se izluči u ~0,5 L urina od 600 mOsm/kg – ostaje ~0,5 L slobodne vode. Kod SIADH-a ograničenje vode ili hipertoni rastvor.' },
]);

DOP('l_kal', [
  { k: 'q', h: 'Zašto prvo Mg', q: 'Hipokalijemija ne reaguje na nadoknadu K, Mg 0,4 mmol/L. Zašto?', o: ['Manjak Mg otvara ROMK kanale u bubregu – kalijum se stalno gubi dok se ne nadoknadi Mg', 'Mg i K se mere zajedno', 'Mg blokira apsorpciju K iz creva', 'Nema veze'], e: 'Zakon 1 – izlaz ne prestaje dok se ne popravi uzrok gubitka.' },
  { k: 'q', h: 'Zašto acidoza diže K', q: 'Zašto mineralna (hiperhloremijska) acidoza više podiže kalijum od laktatne ili ketoacidoze?', o: ['H⁺ ulazi u ćelije u zamenu za K⁺ kad anjon (Cl⁻) ne može da prati; organski anjoni ulaze zajedno sa H⁺', 'Laktat vezuje kalijum', 'Ketoni izbacuju K iz epruvete', 'Nema razlike'], e: 'Zakon 2 i 3: preraspodela između „unutra i spolja” uz elektroneutralnost. U DKA je hiperkalijemija pretežno posledica manjka insulina.' },
]);

DOP('l_abs', [
  { k: 'q', h: 'Zašto povraćanje daje alkalozu', q: 'Zašto se metabolička alkaloza posle povraćanja održava i kada povraćanje prestane – i zašto je Cl u urinu nizak?', o: ['Manjak volumena i hlorida tera bubreg da čuva Na i vraća HCO₃⁻; nadoknada NaCl je lečenje', 'Pluća zadržavaju bikarbonat', 'Bubreg pravi kiselinu', 'Želudac luči bikarbonat'], e: 'Zakon 3: bez dovoljno Cl⁻ bubreg ne može da izbaci HCO₃⁻ uz Na⁺. Cl u urinu < 20 mmol/L = reaguje na hlorid.' },
  { k: 'q', h: 'Zašto kompenzacija nije potpuna', q: 'pH 7,32, HCO₃⁻ 15, pCO₂ 3,9 kPa. Da li je kompenzacija normalna?', o: ['Da – očekivani pCO₂ = (1,5 × 15 + 8) × 0,133 ≈ 4,1 ± 0,3 kPa; kompenzacija nikad ne vraća pH potpuno', 'Ne – pH bi morao biti 7,40', 'Ne – pCO₂ bi morao rasti', 'Postoji respiratorna alkaloza'], e: 'Kompenzacija ide u istom smeru i ne „prebacuje” pH.' },
]);

DOP('l_ca', [
  { k: 'q', h: 'Zašto hiperventilacija daje trnce', q: 'Zašto hiperventilacija može izazvati trnce i spazam šaka iako je ukupni kalcijum normalan?', o: ['Respiratorna alkaloza povećava vezivanje Ca za albumin – jonizovani Ca pada', 'Kalcijum izlazi urinom', 'Hiperventilacija snižava albumin', 'PTH prestaje da se luči'], e: 'Zakon 5 – nosač. Isti mehanizam kod masivne transfuzije (citrat vezuje Ca).' },
  { k: 'q', h: 'Zašto hiperkalcemija daje poliuriju', q: 'Zašto pacijent sa hiperkalcemijom mnogo mokri i dehidrira?', o: ['Ca aktivira CaSR u bubregu – smanjuje odgovor na ADH (nefrogeni DI) i reapsorpciju soli', 'Kalcijum povećava unos vode', 'Kalcijum je diuretik u epruveti', 'PTH izaziva poliuriju'], e: 'Dehidracija dalje diže Ca – začarani krug; prvi korak lečenja je tečnost.' },
]);

DOP('l_lip', [
  { k: 'q', h: 'Zašto TG ruše HDL', q: 'Zašto visoki trigliceridi gotovo uvek idu uz nizak HDL?', o: ['CETP razmenjuje TG iz VLDL za estre holesterola iz HDL – TG-bogat HDL se brže razgrađuje', 'HDL se pretvara u TG', 'Laboratorija meri HDL lošije', 'Nema veze'], e: 'Zakon 4 – odnos TG/HDL je marker insulinske rezistencije.' },
  { k: 'q', h: 'Kada ne meriti lipide', q: 'Zašto lipidni profil izmeren 5 dana posle teške pneumonije može da zavara?', o: ['Akutna faza snižava LDL i HDL – vrednosti se vraćaju za 4–8 nedelja', 'Antibiotici dižu LDL', 'Lipidi se ne menjaju u bolesti', 'Treba meriti samo natašte'], e: 'Zakon 7. Kod akutnog infarkta uzorak u prvih 24 h je još upotrebljiv.' },
]);

DOP('l_srce', [
  { k: 'q', h: 'Zašto NT-proBNP i bubreg', q: 'Zašto je NT-proBNP kod bubrežne slabosti visok i bez srčane insuficijencije?', o: ['Uklanja se pretežno bubregom – smanjen izlaz diže koncentraciju (i srce je češće opterećeno)', 'Bubreg luči NT-proBNP', 'Metoda reaguje sa kreatininom', 'Nema veze'], e: 'Zakon 1. Kod HBB se koriste više granice i prati trend.' },
  { k: 'q', h: 'Zašto troponin dugo traje', q: 'Zašto troponin ostaje povišen i do 10–14 dana posle infarkta, a CK-MB samo 2–3 dana?', o: ['Troponin se postepeno oslobađa iz razgrađenog kontraktilnog aparata; CK-MB je citosolni i brzo se ispere', 'Troponin se ne uklanja', 'CK-MB se meri lošije', 'Troponin se stvara u jetri'], e: 'Zakon 2 i 6: adresa u ćeliji određuje kinetiku. Za reinfarkt se gleda novi porast troponina (> 20 %).' },
]);

DOP('l_elfo', [
  { k: 'q', h: 'Zašto α2 raste kod nefrotskog', q: 'Zašto je kod nefrotskog sindroma α2 frakcija visoka iako se proteini gube urinom?', o: ['α2-makroglobulin je ogroman i ne prolazi glomerul, a jetra pojačano sintetiše proteine', 'α2 se stvara u bubregu', 'Albumin prelazi u α2', 'Laboratorijski artefakt'], e: 'Zakon 1: mali proteini izlaze (albumin), veliki ostaju i nakupljaju se.' },
  { k: 'q', h: 'Zašto β–γ most', q: 'Zašto ciroza daje „most” između β i γ frakcije?', o: ['Poliklonski porast IgA (migrira između β i γ) zbog antigena iz creva koje jetra ne filtrira', 'Monoklonski pik', 'Manjak transferina', 'Hemoliza'], e: 'Jetra kao filter portne krvi – kad ne radi, imuni sistem reaguje.' },
]);

DOP('l_pank', [
  { k: 'q', h: 'Zašto amilaza normalna', q: 'Pankreatitis sa trigliceridima 38 mmol/L, a amilaza normalna. Zašto?', o: ['Lipemija ometa merenje i u serumu postoji inhibitor – lipaza i CT su pouzdaniji', 'Pankreatitis isključen', 'Amilaza se gubi urinom', 'Trigliceridi snižavaju lipazu'], e: 'Zakon 0 – metoda. Kod hipertrigliceridemije uvek meriti lipazu (posle razblaženja/ultracentrifuge).' },
  { k: 'q', h: 'Zašto lipaza duže', q: 'Pacijent dolazi 5. dan od početka bola. Koji enzim je korisniji i zašto?', o: ['Lipaza – ostaje povišena duže (8–14 dana), amilaza se normalizuje za 3–5 dana', 'Amilaza', 'Svejedno', 'Nijedan'], e: 'Zakon 6 – sat markera.' },
]);

DOP('l_elvez', [
  { k: 'q', h: 'Nalaz 15', q: LT([['Na', '140 mmol/L', '', ''], ['Cl', '106 mmol/L', '', ''], ['HCO₃⁻', '10 mmol/L', '', 'l'], ['AP', '24', '', 'h'], ['Laktat, BHB, kreatinin', 'normalni', '', ''], ['Merena / izračunata osmolalnost', '342 / 298 mOsm/kg', '', 'h']]) + 'Tumačenje?', o: ['Acidoza sa visokim AP i osmolalnim procepom 44 – toksični alkohol (metanol, etilen-glikol)', 'Laktatna acidoza', 'Proliv', 'Uremija'], e: 'Zakon 3 – i anjonski i osmolalni procep su „računi” koji otkrivaju nemerene čestice.' },
  { k: 'q', h: 'Nalaz 16', q: LT([['Glukoza', '38 mmol/L', '', 'h'], ['Na (izmeren)', '128 mmol/L', '', 'l'], ['Urea', '12 mmol/L', '', 'h']]) + 'Korigovani Na i značenje?', o: ['~141 mmol/L – stvarni manjak vode biće očigledan kad glukoza padne', '128 – teška hiponatremija', '150', 'Ne može se izračunati'], e: '128 + 2,4 × (38 − 5,6)/5,6 ≈ 142. Zakon 3.' },
]);

(function () {
  DMV('l_biozak', 'l_enz'); const i = LES.findIndex((l) => l.id === 'l_biozak'), j = LES.findIndex((l) => l.id === 'l_enz'); if (i > j) { const [x] = LES.splice(i, 1); LES.splice(j, 0, x); }
  DVZ('l_enz', ['l_biozak']); DVZ('l_bub', ['l_biozak']); DVZ('l_na', ['l_biozak']); DVZ('l_abs', ['l_biozak']); DVZ('l_ca', ['l_biozak']); DVZ('l_bili', ['l_biozak']); DVZ('l_endozak', ['l_biozak']);
})();
