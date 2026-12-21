/* Biohemija: natrijum, kalijum, acido-bazni status, kalcijum */
'use strict';
const SVG_HYPONA = `<svg viewBox="0 0 320 300" role="img" aria-label="Algoritam hiponatremije">
<defs><marker id="mna" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>
<rect x="85" y="6" width="150" height="34" rx="10" class="bxA"/><text x="160" y="28" text-anchor="middle" class="b">Osmolalnost seruma</text>
<rect x="4" y="62" width="96" height="44" rx="10" class="bx"/><text x="52" y="80" text-anchor="middle" class="sm">visoka: glukoza,</text><text x="52" y="94" text-anchor="middle" class="sm">manitol</text>
<rect x="112" y="62" width="96" height="44" rx="10" class="bx"/><text x="160" y="80" text-anchor="middle" class="sm">normalna: pseudo</text><text x="160" y="94" text-anchor="middle" class="sm">(lipidi, proteini)</text>
<rect x="220" y="62" width="96" height="44" rx="10" class="bxW"/><text x="268" y="80" text-anchor="middle" class="b">niska</text><text x="268" y="96" text-anchor="middle" class="sm">prava hipotona</text>
<rect x="170" y="130" width="146" height="34" rx="10" class="bxA"/><text x="243" y="152" text-anchor="middle" class="b">Osmolalnost urina</text>
<rect x="60" y="130" width="100" height="44" rx="10" class="bx"/><text x="110" y="148" text-anchor="middle" class="sm">&lt; 100: ADH ugašen</text><text x="110" y="162" text-anchor="middle" class="sm">polidipsija, „čaj i keks”</text>
<rect x="170" y="188" width="146" height="34" rx="10" class="bxA"/><text x="243" y="210" text-anchor="middle" class="b">&gt; 100 → Na u urinu</text>
<rect x="4" y="244" width="150" height="50" rx="10" class="bx"/><text x="79" y="263" text-anchor="middle" class="sm">&lt; 30: mali efektivni volumen</text><text x="79" y="278" text-anchor="middle" class="sm">dehidratacija, srce, ciroza</text>
<rect x="166" y="244" width="150" height="50" rx="10" class="bx"/><text x="241" y="263" text-anchor="middle" class="sm">&gt; 30: SIADH, diuretici,</text><text x="241" y="278" text-anchor="middle" class="sm">kortizol ↓, hipotireoza</text>
<path d="M120 40L60 60" class="ln" marker-end="url(#mna)"/><path d="M160 40V60" class="ln" marker-end="url(#mna)"/><path d="M200 40L262 60" class="ln" marker-end="url(#mna)"/><path d="M268 106V128" class="ln" marker-end="url(#mna)"/><path d="M170 147H162" class="ln" marker-end="url(#mna)"/><path d="M243 164V186" class="ln" marker-end="url(#mna)"/><path d="M210 222L120 242" class="ln" marker-end="url(#mna)"/><path d="M260 222V242" class="ln" marker-end="url(#mna)"/></svg>`;

const SVG_AB = `<svg viewBox="0 0 320 180" role="img" aria-label="Pluća i bubreg u acido-baznoj ravnoteži">
<rect x="10" y="20" width="130" height="64" rx="14" class="bxA"/><text x="75" y="44" text-anchor="middle" class="b">Pluća</text><text x="75" y="62" text-anchor="middle" class="sm">pCO₂ (kiselina)</text><text x="75" y="76" text-anchor="middle" class="sm">menja se za minute</text>
<rect x="180" y="20" width="130" height="64" rx="14" class="bxW"/><text x="245" y="44" text-anchor="middle" class="b">Bubreg</text><text x="245" y="62" text-anchor="middle" class="sm">HCO₃⁻ (baza)</text><text x="245" y="76" text-anchor="middle" class="sm">menja se za dane</text>
<rect x="60" y="110" width="200" height="56" rx="14" class="bx"/><text x="160" y="134" text-anchor="middle" class="b">pH zavisi od odnosa</text><text x="160" y="154" text-anchor="middle" class="sm">HCO₃⁻ / pCO₂ (ne od apsolutnih vrednosti)</text>
<path d="M75 84L120 108M245 84L200 108" class="lnA"/></svg>`;

addLesson({
  id: 'l_na', m: 'bio', ic: '💧', min: 20,
  t: 'Natrijum i voda: hiponatremija i hipernatremija',
  d: 'Natrijum govori o vodi – algoritam u tri koraka, SIADH, pseudohiponatremija, brzina korekcije',
  uvod: 'Najčešća zabluda: „nizak natrijum znači da fali soli”. Natrijum u serumu je <b>koncentracija</b> – odnos soli i vode. Kod velike većine hiponatremija problem je <b>višak vode</b>, a ne manjak soli. Kad to razumeš, algoritam od tri koraka postaje logičan.',
  pre: ['l_bub'],
  cilj: ['objasniš zašto je natrijum pokazatelj vode, a volumen pokazatelj soli', 'izračunaš osmolalnost i prepoznaš hipertonu i pseudohiponatremiju', 'provedeš hipotonu hiponatremiju kroz osmolalnost urina i Na u urinu', 'nabrojiš kriterijume i uzroke SIADH', 'objasniš zašto se hronična hiponatremija koriguje polako'],
  rel: ['l_kal', 'l_adins'],
  steps: [
    { k: 't', h: 'Natrijum je pitanje vode', b: [
      'Telo kontroliše dve stvari odvojeno:',
      ['<b>Ukupnu količinu natrijuma</b> → od nje zavisi <b>volumen</b> vanćelijske tečnosti (otoci, pritisak, dehidratacija). Reguliše je renin–aldosteron.', '<b>Koncentraciju natrijuma (osmolalnost)</b> → reguliše je <b>ADH i žeđ</b>, dodavanjem ili oduzimanjem vode.'],
      'Zato pacijent sa srčanom insuficijencijom može imati <b>previše soli</b> (otoci) i istovremeno <b>nizak natrijum</b> – jer ima još više viška vode.'],
      key: 'Koncentracija Na⁺ = voda (ADH). Volumen = so (aldosteron). Hiponatremija gotovo uvek znači da ADH zadržava vodu.' },
    { k: 'q', q: 'Šta najčešće znači hiponatremija?',
      o: ['Relativni višak vode u odnosu na natrijum', 'Nedovoljan unos soli hranom', 'Laboratorijsku grešku', 'Višak aldosterona'],
      e: 'Bubreg zdrave osobe može da izbaci i preko 10 L vode dnevno. Hiponatremija nastaje kada ADH (ili ekstremno nizak unos rastvoraka) to onemogući – voda ostaje i razblažuje natrijum.' },
    { k: 't', h: 'Korak 1: da li je hiponatremija stvarno hipotona?', b: [
      'Izmeri ili izračunaj <b>osmolalnost seruma</b>: <b>2 × Na + glukoza + urea</b> (sve u mmol/L); normalno ~275–295 mOsm/kg.',
      ['<b>Visoka osmolalnost</b> – hiperglikemija (ili manitol): glukoza „izvuče” vodu iz ćelija i razblaži Na. Za svakih ~5,6 mmol/L glukoze iznad normale Na pada ~1,6–2,4 mmol/L. Ovo nije pravi manjak natrijuma.', '<b>Normalna osmolalnost</b> – <b>pseudohiponatremija</b>: jako visoki trigliceridi ili proteini (mijelom) zauzimaju deo zapremine plazme, a <b>indirektne</b> jon-selektivne elektrode (razblaživanje uzorka) zato pokažu lažno nizak Na. Direktna elektroda (gasni analizator) daje tačnu vrednost.', '<b>Niska osmolalnost</b> – <b>prava, hipotona</b> hiponatremija → idi na korak 2.'] ],
      v: SVG_HYPONA },
    { k: 'q', h: 'Korekcija za glukozu', q: 'Dijabetičar u ketoacidozi: Na 126 mmol/L, glukoza 40 mmol/L. Koliki je približno „pravi” (korigovani) natrijum? (2,4 mmol/L na svakih 5,6 mmol/L glukoze iznad 5,6)',
      o: ['≈ 141 mmol/L', '≈ 126 mmol/L', '≈ 110 mmol/L', '≈ 160 mmol/L'],
      e: '(40 − 5,6) / 5,6 ≈ 6,1; 6,1 × 2,4 ≈ 14,7; 126 + 14,7 ≈ <b>141</b>. Kako se glukoza bude spuštala insulinom, voda se vraća u ćelije i Na će rasti – to je očekivano, ne komplikacija.' },
    { k: 't', h: 'Korak 2 i 3: urin otkriva uzrok', b: [
      '<b>Osmolalnost urina</b> pokazuje da li ADH radi:',
      ['<b>< 100 mOsm/kg</b> – ADH je ugašen, bubreg izbacuje maksimalno razblaženu mokraću, ali unos vode je veći od kapaciteta: primarna polidipsija, ili vrlo mali unos rastvoraka („čaj i keks” dijeta, „potomanija piva”).', '<b>> 100 mOsm/kg</b> – ADH je aktivan → korak 3.'],
      '<b>Natrijum u urinu</b> pokazuje šta bubreg „misli” o volumenu:',
      ['<b>< 30 mmol/L</b> – bubreg štedi so jer „oseća” mali efektivni volumen: dehidratacija/gubici (povraćanje, proliv), srčana insuficijencija, ciroza, nefrotski sindrom. ADH je ovde aktiviran zbog volumena (opravdano).', '<b>> 30 mmol/L</b> – bubreg gubi so ili nema razloga da je štedi: <b>SIADH</b>, <b>diuretici</b> (posebno tiazidi), adrenalna insuficijencija (manjak kortizola i/ili aldosterona), teška hipotireoza, bubrežni gubitak soli.'] ],
      key: 'Serum osmolalnost → urin osmolalnost → urin Na. Tri broja razvrstavaju gotovo svaku hiponatremiju.' },
    { k: 'log', h: 'Kako postaviti dijagnozu SIADH', q: 'Žena 74 godine, posle pneumonije, Na 124 mmol/L. Klinički euvolemična (nema otoka ni dehidratacije). Šta je potrebno da bi se reklo „SIADH”?',
      s: ['Hipotona hiponatremija: osmolalnost seruma < 275 mOsm/kg.',
        'Neprimereno koncentrovan urin: osmolalnost urina > 100 mOsm/kg (ADH radi iako je krv razblažena).',
        'Na u urinu > 30 mmol/L uz normalan unos soli.',
        'Klinička <b>euvolemija</b> – bez dehidratacije, otoka, srčane insuficijencije, ciroze.',
        '<b>Isključiti</b>: diuretike (posebno tiazide), <b>manjak kortizola</b> (jutarnji kortizol!) i <b>hipotireozu</b> (TSH). Bez ovoga dijagnoza nije postavljena.',
        'Uzroci SIADH: plućne bolesti (pneumonija, tumori – sitnoćelijski karcinom), CNS (krvarenje, trauma, infekcija), lekovi (SSRI, karbamazepin/okskarbazepin, ciklofosfamid, „ekstazi”), bol, mučnina, stanje posle operacije.'],
      z: 'SIADH je dijagnoza isključenja: hipotona + koncentrovan urin + Na u urinu > 30 + euvolemija + normalni kortizol i TSH + bez diuretika.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Tiazidni diuretici češće izazivaju hiponatremiju od diuretika Henleove petlje (furosemida).', true, 'Tiazidi deluju u distalnom tubulu i ne remete sposobnost koncentrovanja urina, pa ADH i dalje zadržava vodu. Furosemid ometa gradijent u srži bubrega i smanjuje koncentrovanje. Tiazidska hiponatremija je česta kod starijih žena malih telesnih masa.'],
      ['Kod SIADH je urat u serumu često nizak.', true, 'Blago proširenje volumena povećava izlučivanje urata. Nizak urat (< ~240 µmol/L) uz hiponatremiju je koristan trag za SIADH.'],
      ['Ako je hiponatremija nastala za više od 48 h, bezbedno je ispraviti je za 20 mmol/L u jednom danu.', false, 'Mozak se prilagodio izbacivanjem osmolita; prebrza korekcija skuplja ćelije mozga → osmotski demijelinizacioni sindrom. Granica: ne više od ~8–10 mmol/L za 24 h (kod rizičnih ~8).'],
    ] },
    { k: 't', h: 'Brzina je ključna', b: [
      ['<b>Akutna (< 48 h) i/ili teški simptomi</b> (konvulzije, poremećaj svesti): mozak je otečen → hitno <b>3 % NaCl u bolusu</b> da se Na podigne za 4–6 mmol/L.', '<b>Hronična</b> (ili nepoznatog trajanja) bez teških simptoma: polako; ograničenje tečnosti kod SIADH, nadoknada tečnosti kod hipovolemije, prekid uzročnog leka.', 'Laboratorija: kontrola Na na <b>2–4 h</b> u početku lečenja. Kod hipovolemične hiponatremije, kad se volumen vrati, ADH se naglo gasi → obilna razblažena diureza → Na može naglo da skoči – zato su česte kontrole najvažnije.'],
      'Najrizičniji za osmotsku demijelinizaciju: alkoholičari, pothranjeni, osobe sa hipokalemijom, sa bolestima jetre, i kod Na < 120 mmol/L.'] },
    { k: 't', h: 'Hipernatremija: manjak vode', b: [
      'Hipernatremija skoro uvek znači <b>manjak vode</b>. Kod zdrave osobe žeđ je jaka zaštita – zato se hipernatremija javlja kod onih koji <b>ne mogu da piju</b> ili <b>ne osećaju žeđ</b>: stari, nepokretni, sa demencijom, odojčad, pacijenti u JIL.',
      ['<b>Gubitak vode</b>: znojenje, temperatura, proliv, osmotska diureza (hiperglikemija).', '<b>Diabetes insipidus</b>: nedostatak ADH (centralni) ili neosetljivost bubrega na ADH (nefrogeni – litijum, hiperkalcemija, hipokalemija). Velika količina <b>razblaženog</b> urina uprkos visokoj osmolalnosti seruma.', 'Retko: višak soli (infuzije bikarbonata ili hipertonog rastvora).'] ],
      key: 'Visok Na + koncentrovan urin = gubitak vode van bubrega ili nema pristupa vodi. Visok Na + razblažen urin (osmolalnost < 300) = diabetes insipidus.' },
    { k: 'case', h: 'Slučaj: baka na tiazidu', b: 'Žena 82 godine, 45 kg, pre tri nedelje uveden hidrohlorotiazid zbog pritiska. Konfuzna je, nesigurno hoda, pala je. Pije mnogo čaja.',
      lab: [['Na⁺', '118', 'mmol/L', '136–145', 'l'], ['K⁺', '3,1', 'mmol/L', '3,5–5,1', 'l'], ['Osmolalnost seruma', '248', 'mOsm/kg', '275–295', 'l'], ['Osmolalnost urina', '410', 'mOsm/kg', '', ''], ['Na u urinu', '58', 'mmol/L', '', ''], ['Glukoza', '5,4', 'mmol/L', '3,9–6,1', '']],
      qs: [
        { q: 'Tip hiponatremije?', o: ['Hipotona, sa aktivnim ADH i visokim Na u urinu – uzrok verovatno tiazid', 'Pseudohiponatremija', 'Hipertona zbog glukoze', 'Primarna polidipsija'], e: 'Osmolalnost seruma niska, urin koncentrovan, Na u urinu visok – uz tiazid i hipokalemiju to je klasična tiazidska hiponatremija.' },
        { q: 'Na je 118 i nastao je tokom nekoliko nedelja. Koliko najviše sme da poraste za prva 24 h?', o: ['Oko 8 mmol/L', 'Oko 25 mmol/L', 'Do normale odmah', 'Ne sme da se menja'], e: 'Hronična, a pacijentkinja ima i hipokalemiju i malu telesnu masu – visok rizik od osmotske demijelinizacije.' },
        { q: 'Šta treba imati na umu pri nadoknadi kalijuma?', o: ['Kalijum podiže i natrijum (ulazi u ćelije u zamenu za Na) – računa se u brzini korekcije', 'Kalijum snižava natrijum', 'Kalijum nema veze sa natrijumom', 'Kalijum se ne sme davati'], e: 'Nadoknađeni K⁺ ulazi u ćelije, a Na⁺ izlazi; Na u serumu raste. Zato se i to uzima u obzir.' },
      ] },
    { k: 'case', h: 'Slučaj: mlečni serum', b: 'Muškarac 48 godina sa bolom u stomaku. Laboratorija javlja izrazito lipemičan serum. Pacijent je svestan, bez neuroloških simptoma.',
      lab: [['Na⁺ (indirektni ISE, aparat za biohemiju)', '127', 'mmol/L', '136–145', 'l'], ['Na⁺ (direktni ISE, gasni analizator)', '139', 'mmol/L', '136–145', ''], ['Osmolalnost seruma (izmerena)', '290', 'mOsm/kg', '275–295', ''], ['Trigliceridi', '42', 'mmol/L', '< 1,7', 'h'], ['Lipaza', '980', 'U/L', '< 60', 'h']],
      qs: [
        { q: 'Kako objasniti razliku dva natrijuma?', o: ['Pseudohiponatremija: lipidi zauzimaju zapreminu plazme, a indirektna metoda razblažuje uzorak', 'Greška gasnog analizatora', 'Prava hiponatremija', 'Hipernatremija'], e: 'Izmerena osmolalnost je normalna; direktna elektroda meri aktivnost Na u vodenoj fazi i nije pod uticajem lipida.' },
        { q: 'Šta je pravi problem ovog pacijenta?', o: ['Akutni pankreatitis izazvan teškom hipertrigliceridemijom', 'SIADH', 'Adrenalna insuficijencija', 'Dehidratacija'], e: 'TG > 10 mmol/L su rizik za pankreatitis. Davanje hipertonog rastvora zbog „hiponatremije” bilo bi opasno.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Manjak kortizola i hipotireoza su uzroci hiponatremije koje je lako propustiti. Kalijum, koji se uvek čita uz natrijum, obrađuje se u sledećoj lekciji.', to: ['l_kal', 'l_adins', 'l_bub'] },
    { k: 'sum', pts: ['Koncentracija Na = voda (ADH, žeđ); ukupni Na = volumen (aldosteron).', 'Korak 1: osmolalnost seruma (2Na + glukoza + urea) – isključi hipertonu (glukoza) i pseudo (lipidi, proteini; indirektni ISE).', 'Korak 2: osmolalnost urina < 100 = ADH ugašen (polidipsija, „čaj i keks”).', 'Korak 3: Na u urinu < 30 = mali efektivni volumen; > 30 = SIADH, diuretici, kortizol ↓, hipotireoza.', 'SIADH = dijagnoza isključenja (kortizol, TSH, diuretici); urat često nizak.', 'Hronična: ≤ 8–10 mmol/L/24 h; akutna sa teškim simptomima: 3 % NaCl bolus; kontrole na 2–4 h.', 'Hipernatremija = manjak vode; razblažen urin → diabetes insipidus.'] },
  ],
  test: [
    { q: 'Hiponatremija kod srčane insuficijencije sa otocima znači:', o: ['Višak vode veći od viška soli', 'Manjak soli', 'Pseudohiponatremiju', 'SIADH uvek'], e: 'Ukupni Na je povišen, ali voda još više.' },
    { q: 'Izračunata osmolalnost: Na 130, glukoza 5, urea 5:', o: ['270 mOsm/kg', '140 mOsm/kg', '300 mOsm/kg', '260 mOsm/kg'], e: '2 × 130 + 5 + 5 = 270.' },
    { q: 'Pseudohiponatremija se javlja kod:', o: ['Teške hipertrigliceridemije uz indirektni ISE', 'Hiperglikemije', 'SIADH', 'Dehidratacije'], e: 'Efekat isključenja zapremine.' },
    { q: 'Osmolalnost urina 60 mOsm/kg uz hiponatremiju znači:', o: ['ADH je ugašen – višak unosa vode ili mali unos rastvoraka', 'SIADH', 'Adrenalna insuficijencija', 'Diuretici'], e: 'Maksimalno razblažen urin.' },
    { q: 'Pre dijagnoze SIADH obavezno se isključuju:', o: ['Manjak kortizola, hipotireoza i diuretici', 'Hiperkalcemija i anemija', 'Infekcija urinarnog trakta', 'Ništa'], e: 'Dijagnoza isključenja.' },
    { q: 'Prebrza korekcija hronične hiponatremije rizikuje:', o: ['Osmotski demijelinizacioni sindrom', 'Edem mozga', 'Hiperkalemiju', 'Hipoglikemiju'], e: 'Ćelije mozga se skupljaju.' },
    { q: 'Hipernatremija i obilan razblažen urin:', o: ['Diabetes insipidus', 'Dehidratacija od znojenja', 'SIADH', 'Hiperaldosteronizam'], e: 'Bubreg ne koncentruje.' },
    { q: 'Na u urinu 10 mmol/L kod hiponatremije uz povraćanje:', o: ['Hipovolemija – bubreg štedi so', 'SIADH', 'Tiazidi', 'Adrenalna insuficijencija'], e: 'Mali efektivni volumen.' },
  ],
});

addLesson({
  id: 'l_kal', m: 'bio', ic: '⚡', min: 18,
  t: 'Kalijum: lažni i pravi poremećaji',
  d: 'Zašto je K u ćelijama, šta ga pomera, pseudohiperkalemija (hemoliza, EDTA, trombociti) i uzroci',
  uvod: 'Kalijum je elektrolit sa najmanje prostora za grešku – i u organizmu i u epruveti. Pre nego što se pacijent leči od „hiperkalemije”, laboratorijski stručnjak mora da odgovori na jedno pitanje: <b>da li je taj kalijum zaista u krvi pacijenta ili je izašao iz ćelija u epruveti?</b>',
  pre: ['l_bub'],
  cilj: ['objasniš raspodelu kalijuma i šta ga pomera u ćelije i iz njih', 'prepoznaš pseudohiperkalemiju i njen uzrok (hemoliza, EDTA, trombocitoza, uzorkovanje)', 'navedeš lekove i stanja koja izazivaju pravu hiperkalemiju', 'razvrstaš hipokalemiju na gubitak preko bubrega ili creva', 'objasniš vezu sa magnezijumom i acido-baznim statusom'],
  rel: ['l_abs', 'l_aldo'],
  steps: [
    { k: 't', h: '98 % kalijuma je u ćelijama', b: [
      'U ćelijama je ~140 mmol/L kalijuma, a u serumu samo ~4. Ovaj ogroman gradijent održava pumpa <b>Na⁺/K⁺-ATPaza</b> i on određuje električni potencijal mišića i srca. Zato:',
      ['Mala preraspodela iz ćelija u krv (ili obrnuto) jako menja serum K – bez promene ukupne količine.', 'Već nekoliko oštećenih ćelija u epruveti (hemoliza) primetno podiže izmereni K.'],
      '<b>U ćelije uvlače</b>: insulin, beta-adrenergička stimulacija (adrenalin, salbutamol), alkaloza. <b>Iz ćelija izbacuju</b>: manjak insulina, hiperosmolalnost (hiperglikemija), metabolička (mineralna) acidoza, raspad ćelija, beta-blokatori.',
      'Dugoročno, ravnotežu drži <b>bubreg</b>: aldosteron i protok kroz distalni tubul određuju koliko K izlazi urinom.'],
      key: 'Serum K = preraspodela (minuti) + bubreg (sati/dani). Lečenje hiperkalemije koristi upravo to: insulin i salbutamol je „sakriju” u ćelije, a izbacivanje kroz bubreg/creva/dijalizu je uklanja.' },
    { k: 'q', q: 'Pacijent u dijabetesnoj ketoacidozi ima K 5,2 mmol/L. Šta se dešava sa kalijumom posle uvođenja insulina?',
      o: ['Pada, često ispod normale – ukupni K u telu je zapravo smanjen', 'Raste još više', 'Ostaje isti', 'Insulin ne utiče na kalijum'],
      e: 'Manjak insulina i hiperosmolalnost izbacuju K iz ćelija, a osmotska diureza ga gubi urinom. Serum K je „normalan” ili visok, ali telo ima manjak. Insulin ga vraća u ćelije → hipokalemija. Zato se K prati na 1–2 h i nadoknađuje.' },
    { k: 't', h: 'Pseudohiperkalemija: kalijum iz epruvete', b: [
      ['<b>Hemoliza</b> – ćelije pucaju pri uzorkovanju (tanka igla, snažna aspiracija, mućkanje, pneumatska pošta). Aparat prijavljuje indeks hemolize; LDH i AST takođe rastu.', '<b>Pumpanje šakom i dugo stezanje poveske</b> – mišićna aktivnost oslobađa K lokalno; porast i do 1–2 mmol/L.', '<b>Kašnjenje i hlađenje</b> uzorka pune krvi – hladna pumpa Na/K-ATPaza ne radi i K izlazi iz eritrocita (zimi, uzorci sa terena).', '<b>Kontaminacija K-EDTA</b> – pogrešan redosled epruveta ili presipanje: K ↑↑, a <b>kalcijum ↓↓</b> (EDTA vezuje Ca), ALP ↓ (Zn i Mg vezani), Mg ↓.', '<b>Trombocitoza</b> (> ~500–1000 ×10⁹/L) – trombociti oslobađaju K pri zgrušavanju: <b>serum K > plazma K</b>.', '<b>Teška leukocitoza</b> (npr. HLL) – krhki leukociti pucaju, posebno u pneumatskoj pošti (tada može biti i plazma K lažno visok).'] ],
      key: 'Visok K bez razloga i bez EKG promena → proveri hemolizu, Ca (EDTA), trombocite i leukocite, i način uzorkovanja. Ponovi uzorak pravilno.' },
    { k: 'log', h: 'K 7,8 kod pacijenta koji se dobro oseća', q: 'Ambulantni pacijent, dobrog opšteg stanja: K 7,8 mmol/L, Ca 0,6 mmol/L, ALP 12 U/L (pre godinu dana 70), nema hemolize. EKG uredan. Šta se desilo?',
      s: ['Kalijum ovog nivoa bi kod pravog pacijenta gotovo sigurno dao EKG promene, a Ca od 0,6 bi izazvao grčeve i konvulzije. Klinika ne odgovara.',
        'Kombinacija <b>K ↑↑ + Ca ↓↓ + ALP ↓</b> je potpis <b>K-EDTA</b>: EDTA (antikoagulans iz ljubičaste epruvete) sadrži kalijum i vezuje dvovalentne katjone (Ca, Mg, Zn – a Zn i Mg su potrebni ALP-u).',
        'Uzrok je obično pogrešan redosled punjenja epruveta (EDTA pre biohemijske) ili presipanje iz jedne u drugu.',
        'Rezultat se ne izdaje; traži se novi uzorak uz pravilan redosled.'],
      z: 'Nespojivo visok K i nespojivo nizak Ca u istom uzorku = EDTA kontaminacija, dok se ne dokaže suprotno.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod pacijenta sa 1200 × 10⁹/L trombocita, kalijum u heparinskoj plazmi je bolji pokazatelj stvarnog stanja od kalijuma u serumu.', true, 'Pri zgrušavanju trombociti oslobađaju K. U plazmi nema zgrušavanja. Razlika serum–plazma > ~0,4 mmol/L potvrđuje pseudohiperkalemiju.'],
      ['Uzorak pune krvi ostavljen u frižideru preko noći može imati lažno nizak kalijum.', false, 'Hlađenje zaustavlja pumpu, pa K izlazi iz ćelija – lažno VISOK. (Lažno nizak K može nastati kod tople sredine i velikog broja leukocita koji uvlače K.)'],
    ] },
    { k: 't', h: 'Prava hiperkalemija', b: [
      ['<b>Bubreg</b> – AKI, uznapredovala HBB (posebno uz unos K ili lekove).', '<b>Lekovi</b> – ACE inhibitori i sartani (manje aldosterona), spironolakton/eplerenon (blokada receptora), amilorid i <b>trimetoprim</b> (blokada Na kanala u tubulu), NSAIL, heparin (koči aldosteron), kalcineurinski inhibitori (takrolimus), beta-blokatori, digoksin (trovanje).', '<b>Manjak aldosterona</b> – Adisonova bolest, hiporeninemijski hipoaldosteronizam (dijabetičari).', '<b>Raspad ćelija</b> – rabdomioliza, sindrom lize tumora, teška hemoliza in vivo, opekotine.', '<b>Preraspodela</b> – manjak insulina, mineralna acidoza.'],
      'Opasnost: srce. EKG: šiljati T talasi → produžen PR, širok QRS → sinusni talas → fibrilacija/asistolija. K > 6,5 mmol/L ili EKG promene = hitno.'] },
    { k: 'q', q: 'Pacijent sa HBB (eGFR 35) uzima ramipril i spironolakton zbog srčane insuficijencije, a dobio je i trimetoprim-sulfametoksazol. K 6,4 mmol/L, bez hemolize. Šta je najverovatnije?',
      o: ['Prava hiperkalemija – kombinacija lekova koji smanjuju izlučivanje K uz smanjenu GFR', 'Pseudohiperkalemija', 'Adisonova bolest', 'Rabdomioliza'],
      e: 'Tri leka napadaju istu tačku (aldosteron – receptor – Na kanal u distalnom tubulu) kod bubrega koji već slabije radi. Hitno EKG i lečenje; lekovi se koriguju.' },
    { k: 't', h: 'Hipokalemija: gde se gubi?', b: [
      ['<b>Preraspodela</b>: insulin, salbutamol, alkaloza, hipertireoza (periodična paraliza), oporavak megaloblastne anemije (nove ćelije uvlače K).', '<b>Gubitak kroz creva</b>: proliv, laksativi, fistule.', '<b>Gubitak kroz bubreg</b>: diuretici (tiazidi, furosemid), višak mineralokortikoida (primarni hiperaldosteronizam, Kušing), povraćanje (!), hipomagnezemija, neki antibiotici (amfotericin), tubulske bolesti.'],
      'Da li se gubi kroz bubreg? Izmeri <b>K u urinu</b>: odnos K/kreatinin u slučajnom urinu > ~1,5 mmol/mmol (ili > 20 mmol/dan) uz hipokalemiju → bubreg neprimereno gubi K.',
      'Zanimljivost: kod <b>povraćanja</b> K se najviše gubi urinom, a ne povraćenim sadržajem: gubitak HCl → alkaloza → bikarbonat u urinu „vuče” K; hipovolemija → aldosteron ↑.'] },
    { k: 'q', q: 'Hipokalemija se ne popravlja uprkos nadoknadi kalijuma. Koji elektrolit treba proveriti?',
      o: ['Magnezijum', 'Natrijum', 'Hlorid', 'Fosfat'],
      e: 'Manjak magnezijuma otvara bubrežne kanale za kalijum (ROMK) – K curi urinom dok se Mg ne nadoknadi. Uz to, hipomagnezemija koči lučenje PTH i daje hipokalcemiju. Diuretici, IPP, alkohol, proliv su česti uzroci.' },
    { k: 'case', h: 'Slučaj: povraćanje nedelju dana', b: 'Žena 35 godina, nedelju dana povraća. Slaba, grčevi u nogama.',
      lab: [['K⁺', '2,9', 'mmol/L', '3,5–5,1', 'l'], ['Na⁺', '134', 'mmol/L', '136–145', 'l'], ['Cl⁻', '84', 'mmol/L', '98–107', 'l'], ['HCO₃⁻', '36', 'mmol/L', '22–29', 'h'], ['Cl u urinu', '< 10', 'mmol/L', '', 'l'], ['K u urinu', '35', 'mmol/L', '', '']],
      qs: [
        { q: 'Kakav je acido-bazni poremećaj?', o: ['Metabolička alkaloza (gubitak HCl)', 'Metabolička acidoza', 'Respiratorna acidoza', 'Nema poremećaja'], e: 'Visok bikarbonat i nizak hlorid.' },
        { q: 'Zašto je hlorid u urinu nizak?', o: ['Hipovolemija – bubreg štedi NaCl; to je alkaloza „osetljiva na hlorid”', 'SIADH', 'Hiperaldosteronizam', 'Greška'], e: 'Leči se fiziološkim rastvorom (NaCl) i kalijumom. Kod hiperaldosteronizma ili diuretika Cl u urinu je visok.' },
        { q: 'Kuda se uglavnom gubi kalijum?', o: ['Urinom (alkaloza + aldosteron)', 'Povraćanjem – sadržaj želuca je bogat kalijumom', 'Znojenjem', 'Stolicom'], e: 'Želudačni sok ima malo K (~10 mmol/L); gubitak je pretežno bubrežni.' },
      ] },
    { k: 'case', h: 'Slučaj: hiperkalemija i trombocitoza', b: 'Muškarac 61 godina sa esencijalnom trombocitemijom, bez simptoma. Rutinski nalaz.',
      lab: [['Trombociti', '1100', '× 10⁹/L', '150–400', 'h'], ['K⁺ (serum)', '6,3', 'mmol/L', '3,5–5,1', 'h'], ['K⁺ (heparinska plazma)', '4,4', 'mmol/L', '3,5–5,1', ''], ['Kreatinin', '82', 'µmol/L', '64–104', ''], ['Indeks hemolize', 'negativan', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Pseudohiperkalemija zbog trombocitoze – stvarni K je normalan', 'Prava hiperkalemija – hitno lečenje', 'EDTA kontaminacija', 'Hemoliza'], e: 'Razlika serum–plazma 1,9 mmol/L; plazma je ispravna.' },
        { q: 'Šta preporučiti za buduća merenja?', o: ['Meriti K u heparinskoj plazmi (ili punoj krvi na gasnom analizatoru)', 'Davati pacijentu smole za vezivanje kalijuma', 'Meriti samo u urinu', 'Ne meriti K'], e: 'Izbegava se nepotrebno lečenje.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Kalijum i acido-bazni status se stalno prepliću (alkaloza ↔ hipokalemija, acidoza ↔ hiperkalemija), a aldosteron je glavni bubrežni regulator.', to: ['l_abs', 'l_aldo'] },
    { k: 'sum', pts: ['98 % K je u ćelijama; insulin, beta-agonisti i alkaloza ga uvlače, manjak insulina, acidoza i raspad ćelija izbacuju.', 'Pseudohiperkalemija: hemoliza, pumpanje šakom, hladnoća/kašnjenje, EDTA (K ↑↑, Ca ↓↓, ALP ↓), trombocitoza (serum > plazma), leukocitoza.', 'Prava hiperkalemija: bubreg, lekovi (ACEi/ARB, spironolakton, trimetoprim, NSAIL, heparin), manjak aldosterona, raspad ćelija.', 'K > 6,5 ili EKG promene = hitno.', 'Hipokalemija: preraspodela, creva, bubreg (K/kreatinin u urinu > ~1,5).', 'Povraćanje gubi K pretežno urinom; alkaloza sa niskim Cl u urinu.', 'Tvrdokorna hipokalemija → proveri magnezijum.'] },
  ],
  test: [
    { q: 'K 7,2, Ca 0,5 mmol/L, pacijent bez simptoma:', o: ['EDTA kontaminacija', 'Akutna bubrežna insuficijencija', 'Hipoparatireoidizam', 'Rabdomioliza'], e: 'Potpis K-EDTA.' },
    { q: 'Kod trombocitoze K je pouzdaniji u:', o: ['Heparinskoj plazmi', 'Serumu', 'Urinu', 'EDTA plazmi'], e: 'Nema zgrušavanja.' },
    { q: 'Koji lek NE izaziva hiperkalemiju?', o: ['Hidrohlorotiazid', 'Spironolakton', 'Trimetoprim', 'Ramipril'], e: 'Tiazidi snižavaju K.' },
    { q: 'Insulin u lečenju hiperkalemije:', o: ['Prebacuje K u ćelije (privremeno)', 'Izbacuje K urinom', 'Vezuje K u crevu', 'Stabilizuje membranu srca'], e: 'Preraspodela; daje se uz glukozu.' },
    { q: 'Hipokalemija kod povraćanja se pretežno gubi:', o: ['Urinom', 'Povraćanim sadržajem', 'Stolicom', 'Znojem'], e: 'Alkaloza i aldosteron.' },
    { q: 'Hipokalemija otporna na nadoknadu – proveri:', o: ['Magnezijum', 'Natrijum', 'Glukozu', 'Albumin'], e: 'Mg čuva K u bubregu.' },
    { q: 'Hladnjak za uzorak pune krvi pre centrifugiranja:', o: ['Lažno povećava K', 'Lažno smanjuje K', 'Nema uticaja', 'Povećava Ca'], e: 'Pumpa ne radi.' },
    { q: 'Prvi znak hiperkalemije na EKG-u je obično:', o: ['Visok, šiljat T talas', 'U talas', 'Produžen QT', 'ST depresija'], e: 'Ubrzana repolarizacija.' },
  ],
});

addLesson({
  id: 'l_abs', m: 'bio', ic: '⚗️', min: 22,
  t: 'Acido-bazni status bez straha',
  d: 'pH, pCO₂ i HCO₃⁻ u četiri koraka, očekivana kompenzacija, anjonski i osmolalni procep',
  uvod: 'Gasne analize izgledaju kao šuma brojeva, ali postoji uvek isti redosled od četiri pitanja. Ako ga primenjuješ svaki put, nijedan nalaz ti neće biti nerešiv – uključujući i one sa dva poremećaja istovremeno.',
  pre: ['l_bub', 'l_kal'],
  cilj: ['objasniš ulogu pluća (pCO₂) i bubrega (HCO₃⁻)', 'odrediš primarni poremećaj iz pH, pCO₂ i HCO₃⁻', 'proveriš očekivanu kompenzaciju (Wintersova formula i pravila)', 'izračunaš anjonski procep (i korigovan za albumin) i nabrojiš uzroke', 'koristiš osmolalni procep i hlorid u urinu'],
  rel: ['l_kal', 'l_bub'],
  steps: [
    { k: 't', h: 'Dva igrača: pluća i bubreg', b: [
      'pH krvi zavisi od <b>odnosa</b> baze (HCO₃⁻) i kiseline (CO₂), ne od njihovih apsolutnih vrednosti (Henderson–Hasselbalchova jednačina).',
      ['<b>Pluća</b> regulišu pCO₂ disanjem – za <b>minute</b>.', '<b>Bubreg</b> reguliše HCO₃⁻ (zadržava ga ili izbacuje i luči kiseline) – za <b>dane</b>.'],
      'Kada jedan „igrač” napravi problem, drugi pokušava da vrati odnos – to je <b>kompenzacija</b>. Kompenzacija nikad ne vrati pH potpuno u normalu i nikad ne „preteruje”.'],
      v: SVG_AB,
      tip: 'Normalne vrednosti (arterijska krv): pH 7,35–7,45; pCO₂ 4,7–6,0 kPa (35–45 mmHg); HCO₃⁻ 22–26 mmol/L. 1 kPa = 7,5 mmHg.' },
    { k: 't', h: 'Četiri pitanja, uvek istim redom', b: [
      ['<b>1. pH</b> – acidemija (< 7,35) ili alkalemija (> 7,45)?', '<b>2. Ko je kriv?</b> – koji parametar se pomerio u smeru koji objašnjava pH? Acidemija + HCO₃⁻ ↓ = metabolička acidoza; acidemija + pCO₂ ↑ = respiratorna acidoza. Alkalemija + HCO₃⁻ ↑ = metabolička alkaloza; alkalemija + pCO₂ ↓ = respiratorna alkaloza.', '<b>3. Da li je kompenzacija očekivana?</b> – ako nije, postoji <b>drugi</b> poremećaj.', '<b>4. Kod metaboličke acidoze – anjonski procep</b> (i dalje: delta, osmolalni procep).'],
      'Kada su pCO₂ i HCO₃⁻ pomereni u <b>suprotnim smerovima</b> (jedan gore, drugi dole), to nikad nije kompenzacija – to su sigurno dva poremećaja.'],
      key: 'Kompenzacija ide u ISTOM smeru (HCO₃⁻ pada → pCO₂ pada). Suprotni smerovi = mešoviti poremećaj.' },
    { k: 't', h: 'Očekivana kompenzacija – pravila', b: [
      '<table class="mini"><tr><th>Primarni poremećaj</th><th>Očekivano (pCO₂ u mmHg)</th></tr><tr><td>Metabolička acidoza</td><td><b>pCO₂ = 1,5 × HCO₃⁻ + 8 (± 2)</b> – Wintersova formula</td></tr><tr><td>Metabolička alkaloza</td><td>pCO₂ raste ~0,7 mmHg na svaki 1 mmol/L porasta HCO₃⁻</td></tr><tr><td>Respiratorna acidoza</td><td>akutna: HCO₃⁻ +1 na svakih 10 mmHg pCO₂; hronična: +3,5–4</td></tr><tr><td>Respiratorna alkaloza</td><td>akutna: HCO₃⁻ −2 na svakih 10 mmHg; hronična: −4 do −5</td></tr></table>',
      'Ako je pCO₂ <b>viši</b> od očekivanog kod metaboličke acidoze – pacijent ne diše dovoljno (dodatna respiratorna acidoza: zamor, sedativi). Ako je <b>niži</b> – postoji i respiratorna alkaloza (sepsa, salicilati).'] },
    { k: 'q', h: 'Proveri kompenzaciju', q: 'pH 7,25; HCO₃⁻ 12 mmol/L; pCO₂ 26 mmHg (3,5 kPa). Kako to tumačiš?',
      o: ['Metabolička acidoza sa očekivanom respiratornom kompenzacijom', 'Metabolička acidoza + respiratorna acidoza', 'Respiratorna alkaloza', 'Metabolička alkaloza'],
      e: 'Winters: 1,5 × 12 + 8 = 26 (± 2) → izmereno 26 = <b>tačno očekivano</b>. Jedan poremećaj, dobro kompenzovan. Sledeći korak: anjonski procep.' },
    { k: 't', h: 'Anjonski procep (AP)', b: [
      'U krvi je zbir pozitivnih i negativnih naelektrisanja jednak. Merimo samo glavne: <b>AP = Na⁺ − (Cl⁻ + HCO₃⁻)</b>, normalno ~8–12 mmol/L (zavisi od metode). Taj „procep” čine nemereni anjoni – najviše <b>albumin</b>.',
      ['<b>Visok AP</b> → u krv je ušla kiselina čiji anjon nije hlorid: <b>laktat</b>, <b>ketoni</b> (dijabetes, gladovanje, alkohol), <b>uremija</b> (HBB), toksini – <b>metanol</b> (formijat), <b>etilen glikol</b> (glikolat, oksalat), <b>salicilati</b>, paracetamol (piroglutamat).', '<b>Normalan AP (hiperhloremijska)</b> → gubi se bikarbonat, a bubreg ga zamenjuje hloridom: <b>proliv</b>, ileostoma, renalna tubulska acidoza, velike količine fiziološkog rastvora, inhibitori karboanhidraze.'],
      '<b>Korekcija za albumin</b>: AP raste ~2,5 mmol/L za svakih 10 g/L za koliko je albumin ispod 40. Kod teško bolesnih sa niskim albuminom „normalan” AP može da sakrije laktatnu acidozu!'],
      key: 'Visok AP = dodata kiselina (laktat, ketoni, uremija, toksini). Normalan AP = izgubljen bikarbonat (proliv, RTA, fiziološki rastvor).' },
    { k: 'q', h: 'Korekcija za albumin', q: 'Pacijent u sepsi: Na 138, Cl 106, HCO₃⁻ 20, albumin 20 g/L. AP i korigovani AP?',
      o: ['AP 12, korigovani ≈ 17 – povišen (verovatno laktat)', 'AP 12 – normalan, nema problema', 'AP 32', 'AP 2'],
      e: '138 − (106 + 20) = 12. Albumin je 20 g/L ispod 40 → +2 × 2,5 = +5 → <b>≈ 17</b>. Skrivena acidoza sa visokim AP – izmeriti laktat.' },
    { k: 'log', h: 'Osmolalni procep: trag za toksične alkohole', q: 'Metabolička acidoza sa visokim AP, a laktat, ketoni i kreatinin ne objašnjavaju porast. Pacijent je pronađen konfuzan u garaži. Kako razmišljaš?',
      s: ['Ostali uzroci visokog AP: toksini. Metanol i etilen glikol su male molekule koje podižu <b>osmolalnost</b>, a ne mere se rutinski.',
        'Izračunata osmolalnost = 2 × Na + glukoza + urea (+ etanol ako je pio, u mmol/L).',
        '<b>Osmolalni procep</b> = izmerena (osmometar, metoda tačke mržnjenja) − izračunata. Normalno < ~10.',
        'Procep > 10–20 uz acidozu sa visokim AP → sumnja na metanol ili etilen glikol (antifriz). Kristali kalcijum-oksalata u urinu podržavaju etilen glikol.',
        'Ovo je hitno: antidot (fomepizol ili etanol) i dijaliza ne čekaju potvrdu specifičnim testom.'],
      z: 'Visok AP + visok osmolalni procep = toksični alkohol dok se ne dokaže suprotno. Rani u trovanju je procep visok, a AP još normalan; kasno obrnuto.' },
    { k: 't', h: 'Metabolička alkaloza: hlorid u urinu', b: [
      'Da bi alkaloza trajala, bubreg mora da „zadržava” bikarbonat – najčešće zbog hipovolemije, manjka hlorida i kalijuma ili viška mineralokortikoida.',
      ['<b>Cl u urinu < 20 mmol/L</b> → „osetljiva na hlorid”: povraćanje, nazogastrična sonda, ranija upotreba diuretika. Leči se NaCl i KCl.', '<b>Cl u urinu > 20 mmol/L</b> → aktuelni diuretici, višak mineralokortikoida (primarni hiperaldosteronizam, Kušing – uz hipertenziju), teška hipokalemija, Barter/Gitelman.'] ] },
    { k: 'tf', h: 'Preanalitika gasnih analiza', items: [
      ['Mehur vazduha u špricu lažno snižava pCO₂ i povišava pO₂.', true, 'Vazduh ima skoro nulti CO₂ i pO₂ ~20 kPa; gasovi se izjednačavaju.'],
      ['Ako uzorak stoji na sobnoj temperaturi 1 h, laktat raste i pH pada.', true, 'Ćelije nastavljaju glikolizu: troše glukozu i prave laktat; leukociti troše O₂. Analiza u roku od ~15–30 min ili na ledu (za laktat).'],
      ['Venska krv je potpuno neupotrebljiva za procenu acido-baznog statusa.', false, 'Venski pH je samo ~0,03 niži, a HCO₃⁻ ~1–2 mmol/L viši od arterijskog – koristan za skrining metaboličkih poremećaja (npr. DKA). pCO₂ i pO₂ se, međutim, ne mogu porediti.'],
    ] },
    { k: 'case', h: 'Slučaj: dijabetesna ketoacidoza', b: 'Mladić 19 godina, dijabetes tip 1, tri dana povraća, brzo i duboko diše (Kussmaul), dah na aceton.',
      lab: [['pH', '7,08', '', '7,35–7,45', 'l'], ['pCO₂', '22 mmHg (2,9 kPa)', '', '35–45 mmHg', 'l'], ['HCO₃⁻', '8', 'mmol/L', '22–26', 'l'], ['Na⁺', '132', 'mmol/L', '136–145', 'l'], ['Cl⁻', '96', 'mmol/L', '98–107', 'l'], ['Glukoza', '28', 'mmol/L', '3,9–6,1', 'h'], ['K⁺', '5,6', 'mmol/L', '3,5–5,1', 'h'], ['β-hidroksibutirat', '6,2', 'mmol/L', '< 0,6', 'h']],
      qs: [
        { q: 'Primarni poremećaj i kompenzacija?', o: ['Metabolička acidoza, očekivano kompenzovana (Winters 20 ± 2 → 22)', 'Respiratorna acidoza', 'Metabolička acidoza + respiratorna acidoza', 'Respiratorna alkaloza'], e: '1,5 × 8 + 8 = 20 ± 2 → 18–22. Izmereno 22 → u granici.' },
        { q: 'Anjonski procep?', o: ['28 – visok (ketokiseline)', '12 – normalan', '40', '4'], e: '132 − (96 + 8) = 28.' },
        { q: 'Kalijum 5,6 – šta očekuješ tokom lečenja insulinom?', o: ['Pad K – potrebna nadoknada i česte kontrole', 'Dalji rast', 'Bez promene', 'Isključivo hiperkalemiju'], e: 'Ukupni K je smanjen; insulin ga vraća u ćelije.' },
      ] },
    { k: 'case', h: 'Slučaj: hronični pušač', b: 'Muškarac 70 godina sa teškom hroničnom opstruktivnom bolešću pluća, u stabilnoj fazi, na redovnoj kontroli.',
      lab: [['pH', '7,36', '', '7,35–7,45', ''], ['pCO₂', '60 mmHg (8,0 kPa)', '', '35–45 mmHg', 'h'], ['HCO₃⁻', '33', 'mmol/L', '22–26', 'h'], ['pO₂', '58 mmHg (7,7 kPa)', '', '80–100 mmHg', 'l']],
      qs: [
        { q: 'Tumačenje?', o: ['Hronična respiratorna acidoza sa metaboličkom (bubrežnom) kompenzacijom', 'Metabolička alkaloza', 'Akutna respiratorna acidoza', 'Normalan nalaz'], e: 'pCO₂ ↑ 20 mmHg; hronična kompenzacija: +3,5–4 × 2 = +7–8 → očekivani HCO₃⁻ ≈ 31–32; izmereno 33 → odgovara. pH skoro normalan.' },
        { q: 'Ako isti pacijent dobije akutnu infekciju i pCO₂ skoči na 80 mmHg, a HCO₃⁻ ostane 34, pH će:', o: ['Pasti – akutna respiratorna acidoza na hroničnu', 'Ostati isti', 'Porasti', 'Ne može se reći'], e: 'Bubreg ne stiže da kompenzuje za sate; pH pada (npr. ~7,25).' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Acidoza i alkaloza menjaju kalijum i jonizovani kalcijum, a bubreg je glavni dugoročni regulator.', to: ['l_kal', 'l_ca', 'l_bub'] },
    { k: 'sum', pts: ['pH zavisi od odnosa HCO₃⁻ (bubreg, dani) i pCO₂ (pluća, minuti).', 'Redosled: pH → primarni poremećaj → očekivana kompenzacija → anjonski procep.', 'Winters: pCO₂ = 1,5 × HCO₃⁻ + 8 ± 2 (mmHg).', 'pCO₂ i HCO₃⁻ u suprotnim smerovima = mešoviti poremećaj.', 'AP = Na − (Cl + HCO₃⁻); +2,5 na svakih 10 g/L albumina ispod 40.', 'Visok AP: laktat, ketoni, uremija, toksini; normalan AP: proliv, RTA, fiziološki rastvor.', 'Osmolalni procep > 10 uz visok AP → metanol/etilen glikol.', 'Alkaloza: Cl u urinu < 20 = povraćanje/hipovolemija; > 20 = diuretici, mineralokortikoidi.'] },
  ],
  test: [
    { q: 'pH 7,50, pCO₂ 30 mmHg, HCO₃⁻ 23. Primarni poremećaj:', o: ['Respiratorna alkaloza', 'Metabolička alkaloza', 'Metabolička acidoza', 'Respiratorna acidoza'], e: 'Alkalemija + nizak pCO₂.' },
    { q: 'HCO₃⁻ 14 mmol/L. Očekivani pCO₂ po Wintersu:', o: ['29 ± 2 mmHg', '40 mmHg', '14 mmHg', '50 mmHg'], e: '1,5 × 14 + 8 = 29.' },
    { q: 'Na 140, Cl 115, HCO₃⁻ 15. AP i tip acidoze:', o: ['10 – normalan AP (hiperhloremijska), npr. proliv', '30 – visok AP', '10 – visok AP', '25 – laktat'], e: '140 − 130 = 10.' },
    { q: 'Koji uzrok daje acidozu sa visokim AP?', o: ['Laktatna acidoza', 'Proliv', 'Renalna tubulska acidoza', 'Fiziološki rastvor u velikim količinama'], e: 'Dodata kiselina.' },
    { q: 'pCO₂ i HCO₃⁻ se pomeraju u suprotnim smerovima. To znači:', o: ['Mešoviti (dvostruki) poremećaj', 'Potpunu kompenzaciju', 'Grešku aparata uvek', 'Normalan nalaz'], e: 'Kompenzacija ide u istom smeru.' },
    { q: 'Osmolalni procep 28 i visok AP:', o: ['Sumnja na metanol ili etilen glikol', 'Dijabetesna ketoacidoza uvek', 'Proliv', 'Respiratorna acidoza'], e: 'Toksični alkoholi.' },
    { q: 'Mehur vazduha u uzorku za gasne analize:', o: ['Snižava pCO₂, povišava pO₂', 'Povišava pCO₂', 'Nema uticaja', 'Snižava pO₂'], e: 'Izjednačavanje sa vazduhom.' },
    { q: 'Metabolička alkaloza sa Cl u urinu 5 mmol/L:', o: ['Povraćanje / hipovolemija – osetljiva na hlorid', 'Primarni hiperaldosteronizam', 'Aktuelni diuretik', 'Barterov sindrom'], e: 'Bubreg štedi NaCl.' },
  ],
});

addLesson({
  id: 'l_ca', m: 'bio', ic: '🦴', min: 20,
  t: 'Kalcijum, fosfat, PTH i vitamin D',
  d: 'Korigovani i jonizovani kalcijum, regulacija, hiperkalcemija (PTH ili malignitet) i hipokalcemija',
  uvod: 'Kalcijum je kao natrijum: broj u nalazu treba „prevesti” pre tumačenja – jer je skoro polovina vezana za albumin. Posle toga, ključno pitanje kod svakog poremećaja glasi: <b>šta radi PTH?</b> To je ista logika ose iz endokrinologije.',
  pre: ['l_osa', 'l_bub'],
  cilj: ['razlikuješ ukupni, korigovani i jonizovani kalcijum', 'objasniš kako PTH, vitamin D i FGF23 regulišu Ca i fosfat', 'razvrstaš hiperkalcemiju na PTH-zavisnu i PTH-nezavisnu', 'razvrstaš hipokalcemiju po PTH i fosfatu', 'znaš koji oblik vitamina D se meri i zašto'],
  rel: ['l_bub', 'l_bili'],
  steps: [
    { k: 't', h: 'Tri lica kalcijuma', b: [
      'Od ukupnog kalcijuma u serumu (~2,2–2,6 mmol/L):',
      ['~<b>45 % je jonizovano</b> (slobodno) – jedini biološki aktivan deo; reguliše ga PTH.', '~40 % je vezano za <b>albumin</b>.', '~15 % je u kompleksima (citrat, fosfat, bikarbonat).'],
      'Kada je albumin nizak, ukupni Ca pada, a jonizovani može biti potpuno normalan. Gruba korekcija:',
      '<b>Korigovani Ca = izmereni Ca + 0,02 × (40 − albumin u g/L)</b>',
      'Formula nije savršena (kod teško bolesnih, HBB, ekstremnih vrednosti); tada je najbolje meriti <b>jonizovani kalcijum</b> direktno (gasni analizator, ref. ~1,15–1,30 mmol/L).',
      '<b>pH menja vezivanje</b>: kod acidoze H⁺ istiskuje Ca sa albumina → jonizovani raste; kod alkaloze (hiperventilacija) albumin vezuje više Ca → jonizovani pada → trnci, grčevi, iako je ukupni Ca normalan.'],
      key: 'Ukupni Ca prati albumin; biologija prati jonizovani Ca. Pre zaključka – koriguj ili izmeri jonizovani.' },
    { k: 'q', h: 'Koriguj', q: 'Pacijent sa cirozom: ukupni Ca 1,98 mmol/L (ref. 2,2–2,6), albumin 25 g/L. Korigovani Ca?',
      o: ['2,28 mmol/L – normalan', '1,98 – hipokalcemija', '1,68', '2,98 – hiperkalcemija'],
      e: '40 − 25 = 15; 15 × 0,02 = 0,30; 1,98 + 0,30 = <b>2,28</b>. Nizak ukupni kalcijum je posledica niskog albumina, ne poremećaja metabolizma kalcijuma.' },
    { k: 't', h: 'Ko reguliše kalcijum i fosfat', b: [
      ['<b>PTH</b> (paratireoidne žlezde; „senzor” je receptor za kalcijum CaSR): kada jonizovani Ca padne, PTH raste i (1) oslobađa Ca iz kosti, (2) povećava reapsorpciju Ca u bubregu, (3) <b>izbacuje fosfat</b> urinom, (4) aktivira <b>1α-hidroksilazu</b> u bubregu → više aktivnog vitamina D.', '<b>Vitamin D</b>: koža/hrana → jetra pravi <b>25(OH)D</b> (rezerva) → bubreg pravi <b>1,25(OH)₂D – kalcitriol</b> (aktivni hormon) → creva apsorbuju Ca i fosfat.', '<b>FGF23</b> (iz kosti): izbacuje fosfat i koči kalcitriol – raste rano kod HBB.'],
      'Logika ose: Ca je „periferni hormon”, PTH je „tropni”. Ako je Ca visok, a PTH nije suprimiran – problem je u paratireoidnim žlezdama.'],
      key: 'PTH: Ca ↑, fosfat ↓. Vitamin D: Ca ↑, fosfat ↑. Zato fosfat pomaže da se razlikuju.' },
    { k: 't', h: 'Hiperkalcemija: prvo PTH', b: [
      'Preko 90 % hiperkalcemija su <b>primarni hiperparatireoidizam</b> (ambulantno) ili <b>malignitet</b> (bolnički).',
      ['<b>PTH visok ili „neprimereno normalan”</b> (normalan PTH uz visok Ca nije normalan – trebalo bi da bude suprimiran) → <b>PTH-zavisna</b>: primarni hiperparatireoidizam (adenom), tercijarni (kod HBB), litijum, <b>familijarna hipokalciurična hiperkalcemija (FHH)</b>.', '<b>PTH suprimiran</b> → <b>PTH-nezavisna</b>: malignitet (<b>PTHrP</b> iz tumora – pluća, dojka, bubreg; koštane metastaze; <b>mijelom</b>), višak vitamina D (suplementi, granulomi – sarkoidoza, tuberkuloza – koji sami prave kalcitriol), tiazidi, hipertireoza, imobilizacija, višak vitamina A, milk-alkali sindrom.'] ],
      key: 'Visok Ca + nesuprimiran PTH = paratireoidne žlezde. Visok Ca + suprimiran PTH = traži tumor, vitamin D, lekove.' },
    { k: 'log', h: 'Primarni hiperparatireoidizam ili FHH?', q: 'Žena 58 godina: Ca 2,78 mmol/L (korigovani), fosfat 0,72 mmol/L (nizak), PTH 9,8 pmol/L (ref. 1,6–6,9). Kako dalje?',
      s: ['Ca visok, PTH visok – PTH-zavisna hiperkalcemija. Nizak fosfat se slaže (PTH izbacuje fosfat).',
        'Najčešći uzrok: <b>adenom paratireoidne žlezde</b>. Ali pre dijagnoze isključujem <b>FHH</b> – genetsku promenu receptora za Ca, gde je „termostat” podešen više. FHH je bezopasna i <b>ne operiše se</b>.',
        'Ključni test: <b>odnos klirensa Ca i kreatinina</b> u 24-h urinu: (Ca u urinu × kreatinin u serumu) / (Ca u serumu × kreatinin u urinu). Vrednost <b>< 0,01</b> govori u prilog FHH, <b>> 0,02</b> u prilog primarnog hiperparatireoidizma.',
        'Proveriti i <b>25(OH)D</b>: manjak vitamina D podiže PTH i može zbuniti nalaz; i eGFR.',
        'Ako je primarni hiperparatireoidizam: proceniti posledice (kamenje u bubregu, gustina kostiju, eGFR) radi odluke o operaciji.'],
      z: 'PTH-zavisna hiperkalcemija sa niskim Ca u urinu → misli na FHH pre nego što pacijent ode na operaciju.' },
    { k: 'q', q: 'Muškarac 66 godina, pušač, gubi na težini. Ca 3,4 mmol/L, PTH 0,4 pmol/L (suprimiran), fosfat 1,0. Sledeći korak?',
      o: ['Tražiti malignitet: PTHrP, elektroforeza proteina/slobodni laki lanci (mijelom), snimanje', 'Operacija paratireoidnih žlezda', 'FHH – ne raditi ništa', 'Dodati vitamin D'],
      e: 'Visok Ca uz potpuno suprimiran PTH – izvor nije paratireoidna žlezda. Kod pušača sa gubitkom težine: PTHrP (pločasti karcinom pluća), metastaze, mijelom.' },
    { k: 't', h: 'Hipokalcemija: opet PTH (i fosfat)', b: [
      'Prvo potvrdi (korigovani/jonizovani Ca) i proveri <b>magnezijum</b> (manjak Mg koči lučenje i dejstvo PTH).',
      ['<b>PTH nizak</b> → hipoparatireoidizam: najčešće posle operacije štitaste žlezde (oštećenje/uklanjanje paratireoidnih žlezda), autoimuni, hipomagnezemija. Fosfat je <b>visok</b> (nema PTH da ga izbaci).', '<b>PTH visok</b> (sekundarni hiperparatireoidizam – žlezde rade, ali ne uspevaju): <b>manjak vitamina D</b> (fosfat nizak – PTH ga izbacuje), <b>HBB</b> (fosfat visok – bubreg ga ne izbacuje), pseudohipoparatireoidizam (rezistencija na PTH), akutni pankreatitis, „gladne kosti” posle operacije, transfuzije sa citratom.'],
      'Simptomi: trnci oko usana i prstiju, grčevi, karpopedalni spazam, Trousseau i Chvostek znak, produžen QT, konvulzije.'],
      key: 'Hipokalcemija + nizak PTH + visok fosfat = hipoparatireoidizam. Hipokalcemija + visok PTH + nizak fosfat = manjak vitamina D.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Pacijentkinja dan posle totalne tireoidektomije ima trnce oko usana – treba odmah proveriti kalcijum.', true, 'Postoperativni hipoparatireoidizam je najčešća komplikacija; obično prolazan, ali može biti i trajan.'],
      ['Kod hiperventilacije zbog panike ukupni kalcijum je obično nizak.', false, 'Ukupni Ca je normalan; pada jonizovani zbog alkaloze (više vezivanja za albumin).'],
      ['Uzorak iz EDTA epruvete nije pogodan za merenje kalcijuma.', true, 'EDTA helira kalcijum – lažno vrlo nizak.'],
    ] },
    { k: 't', h: 'Vitamin D: šta meriti', b: [
      ['<b>Meri se 25(OH)D</b> – dug poluživot (~2–3 nedelje), odražava zalihe iz kože i hrane.', '<b>1,25(OH)₂D se NE koristi</b> za procenu statusa: ima poluživot od nekoliko sati, a kod manjka vitamina D često je <b>normalan ili čak visok</b> (PTH pojačava 1α-hidroksilazu). Meri se samo u posebnim situacijama: sumnja na granulomske bolesti (sarkoidoza), retke nasledne bolesti, HBB.', 'Orijentacione granice za 25(OH)D: <b>< 30 nmol/L</b> – manjak (rizik osteomalacije/rahitisa); <b>30–50</b> – nedovoljno; <b>> 50 nmol/L</b> – dovoljno za većinu ljudi (neke preporuke ciljaju > 75). <b>> 250</b> – rizik toksičnosti.', 'Pretvaranje: nmol/L ÷ 2,5 = ng/mL.'] ] },
    { k: 'q', q: 'Zašto je kod teškog manjka vitamina D kalcitriol (1,25(OH)₂D) često normalan?',
      o: ['Visok PTH pojačava pretvaranje preostalog 25(OH)D u kalcitriol', 'Zbog laboratorijske greške', 'Jer kalcitriol ne zavisi od vitamina D', 'Jer se pravi u koži'],
      e: 'Sekundarni hiperparatireoidizam „ceđenjem” sirovine održava aktivni hormon – dok zalihe ne nestanu skroz. Zato 1,25(OH)₂D ne pokazuje zalihe.' },
    { k: 'case', h: 'Slučaj: kamen i osteoporoza', b: 'Žena 61 godina, dva puta imala kamen u bubregu, nedavno dijagnostikovana osteoporoza. Žali se na umor i „maglu u glavi”, mnogo pije vode.',
      lab: [['Ca (korigovani)', '2,85', 'mmol/L', '2,2–2,6', 'h'], ['Fosfat', '0,70', 'mmol/L', '0,8–1,5', 'l'], ['PTH', '12,4', 'pmol/L', '1,6–6,9', 'h'], ['25(OH)D', '52', 'nmol/L', '> 50', ''], ['Ca/kreatinin klirens odnos', '0,028', '', '', ''], ['eGFR', '78', 'mL/min/1,73m²', '> 90', 'l']],
      qs: [
        { q: 'Dijagnoza?', o: ['Primarni hiperparatireoidizam', 'FHH', 'Hiperkalcemija maligniteta', 'Intoksikacija vitaminom D'], e: 'Ca ↑, PTH ↑, fosfat ↓, odnos klirensa > 0,02, vitamin D normalan.' },
        { q: 'Zašto mnogo pije vode?', o: ['Hiperkalcemija smanjuje sposobnost bubrega da koncentruje urin (nefrogeni DI)', 'Dijabetes', 'Hipokalemija', 'Visok PTH direktno izaziva žeđ'], e: 'Ca preko CaSR u bubregu koči dejstvo ADH.' },
        { q: 'Da li je indikovana operacija?', o: ['Da – postoje komplikacije (kamenje, osteoporoza)', 'Ne – Ca je ispod 3,0', 'Ne – nikad se ne operiše', 'Tek ako se Ca udvostruči'], e: 'Kamenje i osteoporoza su indikacije bez obzira na visinu Ca.' },
      ] },
    { k: 'case', h: 'Slučaj: bolovi u kostima i slabost', b: 'Žena 45 godina, nosi pokrivenu odeću, retko izlazi na sunce. Bole je kosti, teško ustaje iz čučnja.',
      lab: [['Ca (korigovani)', '2,12', 'mmol/L', '2,2–2,6', 'l'], ['Fosfat', '0,72', 'mmol/L', '0,8–1,5', 'l'], ['ALP', '210', 'U/L', '35–105', 'h'], ['GGT', '20', 'U/L', '< 40', ''], ['PTH', '16,0', 'pmol/L', '1,6–6,9', 'h'], ['25(OH)D', '15', 'nmol/L', '> 50', 'l']],
      qs: [
        { q: 'Tumačenje?', o: ['Teški manjak vitamina D sa sekundarnim hiperparatireoidizmom i osteomalacijom', 'Primarni hiperparatireoidizam', 'Hipoparatireoidizam', 'Bolest jetre'], e: 'Ca ↓, fosfat ↓, PTH ↑, ALP ↑ (GGT normalan → koštani izvor), 25(OH)D vrlo nizak.' },
        { q: 'Zašto je ALP povišen?', o: ['Osteoblasti pokušavaju da grade kost koja ne može da se mineralizuje', 'Holestaza', 'Trudnoća', 'Metastaze'], e: 'Koštani ALP raste kod osteomalacije; pada tek nakon nekoliko meseci lečenja.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Kalcijum spaja bubreg (kalcitriol, fosfat u HBB), jetru (25-hidroksilacija, malapsorpcija kod holestaze) i acido-bazni status (jonizovani Ca).', to: ['l_bub', 'l_abs', 'l_bili'] },
    { k: 'sum', pts: ['45 % Ca je jonizovano; korigovani Ca = Ca + 0,02 × (40 − albumin); kod nejasnoća – jonizovani.', 'Acidoza ↑ jonizovani Ca, alkaloza ↓.', 'PTH: Ca ↑, fosfat ↓, kalcitriol ↑; vitamin D: Ca ↑ i fosfat ↑.', 'Hiperkalcemija: PTH visok/normalan → primarni HPT (isključi FHH: odnos klirensa < 0,01); PTH suprimiran → malignitet (PTHrP, mijelom), vitamin D, lekovi.', 'Hipokalcemija: PTH nizak + fosfat visok → hipoparatireoidizam; PTH visok + fosfat nizak → manjak vitamina D; PTH visok + fosfat visok → HBB. Uvek proveri Mg.', 'Status vitamina D = 25(OH)D; 1,25(OH)₂D samo u posebnim slučajevima.'] },
  ],
  test: [
    { q: 'Ca 2,00 mmol/L, albumin 30 g/L. Korigovani Ca:', o: ['2,20', '2,00', '1,80', '2,60'], e: '+0,02 × 10 = 0,20.' },
    { q: 'Visok Ca i normalan PTH (u referenci):', o: ['Neprimereno – PTH-zavisna hiperkalcemija', 'Normalan nalaz', 'Malignitet', 'Manjak vitamina D'], e: 'PTH bi trebalo da bude suprimiran.' },
    { q: 'Najčešći uzrok hiperkalcemije kod hospitalizovanih:', o: ['Malignitet', 'Primarni hiperparatireoidizam', 'FHH', 'Tiazidi'], e: 'PTHrP, metastaze, mijelom.' },
    { q: 'FHH se od primarnog HPT razlikuje:', o: ['Niskim odnosom klirensa Ca/kreatinin (< 0,01)', 'Visokim fosfatom', 'Suprimiranim PTH', 'Visokim 1,25(OH)₂D'], e: 'Malo Ca u urinu.' },
    { q: 'Status vitamina D se procenjuje merenjem:', o: ['25(OH)D', '1,25(OH)₂D', 'PTH', 'Kalcitonina'], e: 'Rezerva.' },
    { q: 'Hipokalcemija, visok fosfat, nizak PTH, posle operacije štitaste:', o: ['Hipoparatireoidizam', 'Manjak vitamina D', 'HBB', 'Pankreatitis'], e: 'Oštećene paratireoidne žlezde.' },
    { q: 'Hiperventilacija dovodi do:', o: ['Pada jonizovanog Ca (alkaloza)', 'Rasta ukupnog Ca', 'Hiperkalemije', 'Rasta jonizovanog Ca'], e: 'Više vezivanja za albumin.' },
    { q: 'Hipokalcemija ne odgovara na nadoknadu Ca – proveriti:', o: ['Magnezijum', 'Natrijum', 'Kalijum', 'Glukozu'], e: 'Mg potreban za PTH.' },
  ],
});
