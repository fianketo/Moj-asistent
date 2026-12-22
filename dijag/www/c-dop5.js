/* Dopune 5: elektroliti, acidobazni status, kalcijum/magnezijum/fosfat + vežbaonica */
'use strict';

/* ---------- Natrijum ---------- */
dop('l_na', [
  { k: 't', h: 'Volumen + Na u urinu: tabela uzroka', b: [
    'Kada je hiponatremija hipotona, uzroci se razvrstavaju po <b>volumenu</b> (klinički pregled) i <b>natrijumu u urinu</b> (da li bubreg štedi so):',
    '<table class="mini"><tr><th>Volumen</th><th>Na u urinu &lt; 30</th><th>Na u urinu &gt; 30</th></tr><tr><td><b>smanjen</b></td><td>povraćanje, proliv, znojenje, opekotine</td><td>diuretici (tiazid!), manjak aldosterona (Adison), cerebralni gubitak soli</td></tr><tr><td><b>normalan</b></td><td>mali unos soli i proteina („pivo i čaj sa dvopekom”), psihogena polidipsija</td><td>SIADH, hipotireoza (teška), manjak kortizola</td></tr><tr><td><b>povećan</b> (edemi)</td><td>srčana insuficijencija, ciroza, nefrotski sindrom</td><td>bubrežna insuficijencija</td></tr></table>',
    ['Kod „pivopija” i starijih na čaju i dvopeku bubreg ne može da izluči vodu jer nema dovoljno osmola (soli i uree) – svaka osmola „nosi” vodu. Osmolalnost urina je vrlo niska (< 100 mOsm/kg).', 'Tiazidi ne remete sposobnost koncentrovanja (deluju u distalnom tubulu), ali gubitak Na i K uz pojačan ADH daje hiponatremiju – naročito kod starijih žena malog rasta, u prvim nedeljama terapije.', 'Kod SIADH su tipični <b>niski urea i urat</b> u serumu (razblaženje i pojačano izlučivanje) – koristan znak kada je volumen teško proceniti.'] ],
    key: 'Na u urinu < 30 = bubreg štedi (gubitak van bubrega ili efektivno „prazni” sudovi). > 30 = bubreg gubi ili ADH/SIADH.' },
  { k: 't', h: 'Uzroci SIADH koje laboratorija treba da „podseti”', b: [
    ['<b>Pluća</b>: pneumonija, karcinom malih ćelija pluća (ektopični ADH – može biti prvi znak tumora!).', '<b>Mozak</b>: krvarenje, trauma, meningitis, tumori.', '<b>Lekovi</b>: SSRI, karbamazepin/okskarbazepin, ciklofosfamid, vinkristin, opioidi, ekstazi (MDMA – uz to i veliko pijenje vode).', '<b>Bol, mučnina, posle operacije</b> – jaki fiziološki stimulusi ADH.', '<b>Maraton i dugi napor</b>: pijenje više nego što se gubi znojenjem uz ADH zbog napora.'],
    'Pre dijagnoze SIADH obavezno je isključiti hipotireozu i manjak kortizola – oba daju istu sliku, a lečenje je potpuno drugačije.'] },
]);

/* ---------- Kalijum ---------- */
const SVG_KSH = `<svg viewBox="0 0 360 230" role="img" aria-label="Pomeranje kalijuma između ćelije i krvi">${MK('mks')}
<rect x="133" y="30" width="94" height="160" rx="20" class="bxA"/><text x="180" y="58" text-anchor="middle" class="b">Ćelija</text><text x="180" y="76" text-anchor="middle" class="sm">K ~140</text><text x="180" y="112" text-anchor="middle" class="sm b">Na/K-</text><text x="180" y="127" text-anchor="middle" class="sm b">ATPaza</text><text x="180" y="143" text-anchor="middle" class="sm">pumpa K</text><text x="180" y="157" text-anchor="middle" class="sm">unutra</text>
<text x="6" y="20" class="b">Krv: K ~4 mmol/L</text>
<text x="6" y="50" class="sm b">Uvlače K u ćeliju</text><text x="6" y="66" class="sm">insulin</text><text x="6" y="81" class="sm">β2-agonisti</text><text x="6" y="96" class="sm">alkaloza</text><text x="6" y="111" class="sm">(aldosteron: bubreg)</text>
<path d="M10 130H129" class="lnA" marker-end="url(#mks)"/>
<text x="236" y="50" class="sm b">Izbacuju K</text><text x="236" y="66" class="sm">mineralna acidoza</text><text x="236" y="81" class="sm">manjak insulina</text><text x="236" y="96" class="sm">hiperosmolalnost</text><text x="236" y="111" class="sm">raspad ćelija</text><text x="236" y="126" class="sm">digoksin, β-blok.</text><text x="236" y="141" class="sm">jak napor</text>
<path d="M231 160H352" class="lnB" marker-end="url(#mks)"/>
<text x="180" y="218" text-anchor="middle" class="sm">Pomak od samo 2 % ćelijskog K duplira K u krvi</text></svg>`;
dop('l_kal', [
  { k: 't', h: 'Zašto mali pomak pravi veliku razliku', b: [
    'U krvi je samo oko 60 mmol kalijuma, a u ćelijama oko 3500 mmol. Posle obroka bogatog kalijumom (npr. 40 mmol) K u krvi bi skočio opasno – da insulin odmah ne „uvuče” kalijum u ćelije. Bubreg ga zatim sporo izbacuje (sati).',
    ['Zato hiperkalemija ima dva odvojena pitanja: <b>da li se K pomera iz ćelija</b> (acidoza, manjak insulina u DKA, raspad tkiva, lekovi) i <b>da li ga bubreg izbacuje</b> (GFR, aldosteron, lekovi koji ga koče: ACE inhibitori, sartani, spironolakton, trimetoprim, NSAIL, heparin).', 'Kod DKA je K u krvi često visok, iako je <b>ukupan K u telu smanjen</b> (gubi se urinom). Čim insulin počne da deluje, K pada naglo – zato se kalijum nadoknađuje već kada padne ispod ~5,0–5,3, a insulin ne počinje ako je K < 3,3.', 'Organska acidoza (laktat, ketoni) pomera K manje od mineralne (HCl) jer organski anjon ulazi u ćeliju zajedno sa H⁺.'] ],
    v: SVG_KSH },
  { k: 't', h: 'Lečenje hiperkalemije prati fiziologiju', b: [
    ['<b>1. Zaštiti srce</b> – kalcijum (glukonat ili hlorid) IV: ne snižava K, ali stabilizuje membranu srčanih ćelija za nekoliko minuta. Indikacija: promene na EKG-u (visoki šiljati T, širok QRS) ili K > 6,5.', '<b>2. Pomeri K u ćelije</b> – insulin sa glukozom (K pada 0,6–1,0 mmol/L za 30–60 min; pratiti glukozu zbog hipoglikemije), salbutamol inhalacijom; bikarbonat samo kod metaboličke acidoze.', '<b>3. Izbaci K iz tela</b> – diuretici petlje (ako bubreg radi), vezivači kalijuma u crevu, dijaliza.'],
    'Laboratorija posle terapije: kontrolni K za 1–2 h (efekat pomeranja je prolazan – K se vraća za 4–6 h), glukoza na sat posle insulina.'],
    key: 'Kalcijum štiti srce, insulin i salbutamol kupuju vreme, samo izbacivanje stvarno smanjuje K u telu.' },
  { k: 'q', h: 'Gde se gubi kalijum?', q: 'Žena 35 godina, K 2,6 mmol/L, pritisak normalan, metabolička alkaloza. K/kreatinin u urinu nizak (1,0 mmol/mmol), hlorid u urinu nizak. Najverovatnije:',
    o: ['Skriveno povraćanje (bulimija) – bubreg štedi K, gubitak je van bubrega', 'Diuretici', 'Bartterov/Gitelmanov sindrom', 'Primarni hiperaldosteronizam'], e: 'K/kreatinin u urinu < ~1,5 mmol/mmol znači da bubreg čuva K – gubitak je kroz GIT (ili je bio ranije). Nizak hlorid u urinu potvrđuje gubitak HCl povraćanjem. Diuretici i Bartter/Gitelman daju visok K i Cl u urinu; hiperaldosteronizam – hipertenziju.' },
]);

/* ---------- Acidobazni status ---------- */
dop('l_abs', [
  { k: 't', h: 'Delta-delta: da li se krije još jedan poremećaj', b: [
    'Kada kiselina sa „nemerenim” anjonom (laktat, ketoni) uđe u krv, svaki H⁺ potroši jedan HCO₃⁻, a anjon ostaje – zato porast AP otprilike odgovara padu HCO₃⁻. Poređenje ta dva broja otkriva skrivene poremećaje:',
    '<b>Δ odnos = (AP − 12) / (24 − HCO₃⁻)</b>',
    ['<b>&lt; 1</b> – HCO₃⁻ je pao više nego što objašnjava AP → postoji i <b>acidoza sa normalnim AP</b> (proliv, renalna tubulska acidoza, velika količina fiziološkog rastvora).', '<b>1–2</b> – čista acidoza sa povišenim AP (kod laktata ~1,6, kod ketoacidoze ~1, jer se ketoni gube urinom).', '<b>&gt; 2</b> – HCO₃⁻ je viši nego što bi trebalo → postoji i <b>metabolička alkaloza</b> (povraćanje, diuretici) ili hronična respiratorna acidoza sa kompenzacijom.'],
    'Primer: AP 26, HCO₃⁻ 20 → Δ = 14/4 = 3,5 → uz acidozu sa visokim AP postoji i metabolička alkaloza (npr. DKA uz dugo povraćanje).'],
    key: 'Δ < 1 → dodatna hiperhloremijska acidoza. Δ > 2 → dodatna metabolička alkaloza.' },
  { k: 'q', h: 'Izračunaj Δ', q: 'Na 138, Cl 108, HCO₃⁻ 8 mmol/L, albumin normalan, pacijent sa šokom i prolivom. Šta pokazuje delta-delta?',
    o: ['AP 22, Δ = 10/16 ≈ 0,6 → laktatna acidoza + acidoza sa normalnim AP (gubitak HCO₃⁻ prolivom)', 'Čista laktatna acidoza', 'Laktatna acidoza + metabolička alkaloza', 'Respiratorna acidoza'], e: '138 − (108 + 8) = 22; (22 − 12) / (24 − 8) = 10/16 ≈ 0,6. Pad HCO₃⁻ je veći od porasta AP – deo bikarbonata je izgubljen prolivom.' },
  { k: 't', h: 'Laktat: tip A i tip B', b: [
    ['<b>Tip A – manjak kiseonika u tkivu</b>: šok (septički, kardiogeni, hemoragijski), teška hipoksemija, ishemija creva (laktat visok uz bol „van proporcije” sa nalazom), trovanje CO i cijanidom.', '<b>Tip B – kiseonika ima, ali metabolizam ne radi</b>: metformin (naročito uz oštećenje bubrega), insuficijencija jetre (jetra uklanja laktat), maligniteti (Warburgov efekat), nedostatak tiamina (B1 – alkoholičari), salbutamol i adrenalin (u infuziji), propofol, toksični alkoholi, konvulzije.', '<b>D-laktat</b> – posle resekcije tankog creva (bakterije u debelom crevu prave D-laktat): acidoza sa visokim AP i poremećajem svesti, a rutinski laktat (meri L-oblik) je normalan!'],
    'Laktat > 2 mmol/L kod sepse je loš prognostički znak; > 4 uz hipotenziju je septički šok. Pad laktata (klirens) tokom lečenja je dobar znak. Preanalitika: venski uzorak bez dugog stezanja, odmah analiza ili na led.'],
    key: 'Visok laktat bez šoka → metformin, jetra, tiamin, lekovi, tumor. Acidoza sa visokim AP i normalnim laktatom posle resekcije creva → D-laktat.' },
]);

/* ---------- Kalcijum, magnezijum, fosfat ---------- */
const SVG_PTHCA = `<svg viewBox="0 0 330 266" role="img" aria-label="Mapa PTH i kalcijuma">
<rect x="50" y="20" width="270" height="200" class="plot"/>
<rect x="140" y="80" width="90" height="70" class="bxA"/><text x="185" y="118" text-anchor="middle" class="sm b">normalno</text>
<rect x="230" y="20" width="90" height="60" class="bxB"/><text x="275" y="42" text-anchor="middle" class="sm b">primarni HPT</text><text x="275" y="57" text-anchor="middle" class="sm">(FHH, litijum)</text>
<rect x="230" y="150" width="90" height="70" class="bxW"/><text x="275" y="176" text-anchor="middle" class="sm b">PTH-nezavisna</text><text x="275" y="191" text-anchor="middle" class="sm">tumor, vit. D,</text><text x="275" y="206" text-anchor="middle" class="sm">mijelom</text>
<rect x="50" y="20" width="90" height="60" class="bxW"/><text x="95" y="38" text-anchor="middle" class="sm b">sekundarni HPT</text><text x="95" y="53" text-anchor="middle" class="sm">manjak vit. D,</text><text x="95" y="68" text-anchor="middle" class="sm">bubreg, malapsorp.</text>
<rect x="50" y="150" width="90" height="70" class="bxB"/><text x="95" y="176" text-anchor="middle" class="sm b">hipopara-</text><text x="95" y="191" text-anchor="middle" class="sm b">tireoidizam</text><text x="95" y="206" text-anchor="middle" class="sm">(ili manjak Mg)</text>
<rect x="230" y="80" width="90" height="70" class="bx"/><text x="275" y="110" text-anchor="middle" class="sm">PTH „normalan”</text><text x="275" y="125" text-anchor="middle" class="sm">uz visok Ca</text><text x="275" y="140" text-anchor="middle" class="sm b">= HPT</text>
<text x="185" y="258" text-anchor="middle" class="b">kalcijum (korigovani/jonizovani) →</text>
<text x="22" y="120" text-anchor="middle" class="b" transform="rotate(-90 22 120)">PTH →</text>
<text x="95" y="236" text-anchor="middle" class="sm">nizak</text><text x="275" y="236" text-anchor="middle" class="sm">visok</text><text x="44" y="34" text-anchor="end" class="sm">visok</text><text x="44" y="218" text-anchor="end" class="sm">nizak</text></svg>`;
dop('l_ca', [
  { k: 't', h: 'Mapa PTH × kalcijum', b: [
    'PTH se uvek tumači <b>zajedno sa kalcijumom iz istog uzorka</b>. Zdrava paratireoidna žlezda prati kalcijum: kad je Ca visok, PTH treba da bude nizak.',
    ['Visok Ca + visok ili <b>„normalan”</b> PTH = PTH je neprimeren → primarni hiperparatireoidizam (ili FHH, litijum).', 'Visok Ca + suprimiran PTH = uzrok je van paratireoidnih žlezda → PTHrP (karcinomi), mijelom, višak vitamina D (suplementi, granulomi – sarkoidoza), imobilizacija, hipertireoza.', 'Nizak Ca + visok PTH = žlezde rade, ali Ca ne može da se održi → manjak vitamina D, HBB, malapsorpcija (sekundarni HPT).', 'Nizak Ca + nizak/„normalan” PTH → hipoparatireoidizam (posle operacije vrata, autoimuno) ili <b>manjak magnezijuma</b>.'],
    '<b>Normokalcemijski primarni HPT</b>: PTH stalno visok uz normalan Ca – dijagnoza tek kada se isključe svi uzroci sekundarnog (vitamin D > 75 nmol/L, normalan eGFR, bez tiazida i litijuma).'],
    v: SVG_PTHCA,
    key: 'PTH bez kalcijuma nema značenje. „Normalan” PTH uz visok Ca nije normalan.' },
  { k: 't', h: 'Magnezijum: skriveni dirigent', b: [
    'Samo ~1 % magnezijuma je u serumu, pa normalan Mg u serumu <b>ne isključuje</b> manjak u telu. Ipak, i umereno nizak Mg ima velike posledice:',
    ['<b>Hipokalcemija</b>: manjak Mg koči lučenje PTH i odgovor kosti na PTH – Ca se ne popravlja dok se ne nadoknadi Mg.', '<b>Hipokalemija</b>: Mg normalno „zatvara” kanale za kalijum u bubregu; bez njega K curi urinom i nadoknada K ne uspeva.', '<b>Aritmije</b>: produžen QT, torsade de pointes (Mg IV je lek).'],
    'Uzroci: <b>inhibitori protonske pumpe</b> (dugotrajno – smanjena apsorpcija u crevu), diuretici, alkohol, proliv, cisplatin, kalcineurinski inhibitori, nekontrolisan dijabetes, refeeding. Hemoliza lažno povisuje Mg (eritrociti ga imaju više).'],
    key: 'Hipokalcemija ili hipokalemija otporna na nadoknadu → izmeri Mg; čest krivac su IPP.' },
  { k: 't', h: 'Fosfat i sindrom ponovnog hranjenja', b: [
    'Fosfat je neophodan za ATP i 2,3-BPG (otpuštanje kiseonika iz hemoglobina). Kod pothranjenih (anoreksija, alkoholizam, dugo gladovanje, dugotrajna bolest) zalihe su prazne, ali je fosfat u serumu često normalan.',
    ['Kada počne ishrana (naročito ugljenim hidratima), <b>insulin</b> uvlači fosfat, kalijum i magnezijum u ćelije, a troši se tiamin → nagli pad <b>fosfata</b> (< 0,3 mmol/L je opasno), K i Mg u prvih 2–4 dana.', 'Posledice: slabost mišića i disanja, srčana insuficijencija, aritmije, hemoliza, konfuzija (uz manjak tiamina – Vernikeova encefalopatija).', 'Prevencija: tiamin pre početka ishrane, spor početak, svakodnevno P, K, Mg prvih dana.'],
    'Drugi uzroci niskog fosfata: hiperparatireoidizam, manjak vitamina D, alkalemija (respiratorna – hiperventilacija), IV gvožđe (ferikarboksimaltoza), Fanconijev sindrom. Lažno: manitol; lažno visok: hemoliza, stari uzorak, paraprotein.'],
    key: 'Pothranjen pacijent + početak ishrane → prati P, K, Mg i daj tiamin.' },
]);

/* ---------- Vežbaonica: elektroliti i gasne analize ---------- */
const EQ = (h, rows, q, o, e) => ({ k: 'q', h, q: LT(rows) + q, o, e });
addLesson({
  id: 'l_elvez', m: 'bio', ic: '🧩', min: 25,
  t: 'Vežbaonica: elektroliti i gasne analize',
  d: '14 nalaza iz prakse – natrijum, kalijum, kalcijum, magnezijum i acidobazni status: od preanalitike do mešovitih poremećaja',
  uvod: 'Svaki nalaz rešavaj istim redom: <b>1)</b> da li je uzorak verodostojan (hemoliza, EDTA, infuzija, stajanje)? <b>2)</b> koji je osnovni poremećaj? <b>3)</b> kakav je mehanizam i šta je sledeći test? Posle svakog odgovora pročitaj objašnjenje – tu je suština.',
  pre: ['l_na', 'l_kal', 'l_abs', 'l_ca'],
  cilj: ['prepoznaš preanalitičke zamke', 'razvrstaš hipo- i hipernatremiju', 'nađeš mesto gubitka kalijuma', 'rešiš mešovite acidobazne poremećaje uz AP i delta-delta'],
  rel: ['l_na', 'l_kal', 'l_abs', 'l_ca', 'l_bub'],
  steps: [
    EQ('Nalaz 1', [['Na', '139', '136–145', ''], ['K', '8,9', '3,5–5,1', 'h'], ['Ca', '0,4', '2,15–2,55', 'l'], ['ALP', '8', '40–130', 'l'], ['Mg', '0,2', '0,7–1,0', 'l']], 'Pacijent bez tegoba, EKG uredan. Tumačenje?', ['Kontaminacija K-EDTA – ponoviti pravilno uzet uzorak', 'Teška hiperkalemija – hitno lečenje', 'Hipoparatireoidizam', 'Hemoliza'], 'EDTA vezuje Ca i Mg (i Zn – kofaktor ALP), a donosi kalijum. Uzrok: redosled epruveta ili presipanje iz ljubičaste epruvete.'),
    EQ('Nalaz 2', [['Na', '121', '136–145', 'l'], ['Glukoza', '42', '3,9–6,1', 'h'], ['Osmolalnost (merena)', '305', '275–295', 'h']], 'Tumačenje hiponatremije?', ['Hipertona (translokaciona) hiponatremija – voda prelazi iz ćelija zbog glukoze', 'SIADH', 'Pseudohiponatremija', 'Hipotona hiponatremija'], 'Korigovani Na ≈ 121 + 0,4 × (42 − 5,5) ≈ 136. Leči se hiperglikemija; Na raste kako glukoza pada.'),
    EQ('Nalaz 3', [['Na', '124', '136–145', 'l'], ['Osm. seruma', '258', '275–295', 'l'], ['Osm. urina', '480', '', ''], ['Na u urinu', '62', '', ''], ['Urat', '140', '200–420', 'l'], ['TSH, kortizol', 'normalni', '', '']], 'Pacijent sa karcinomom pluća, euvolemičan. Tumačenje?', ['SIADH', 'Gubitak soli zbog diuretika', 'Psihogena polidipsija', 'Ciroza'], 'Hipotona, urin neprimereno koncentrovan, Na u urinu visok, euvolemija, nizak urat, isključeni hipotireoza i manjak kortizola – SIADH (ektopični ADH).'),
    EQ('Nalaz 4', [['Na', '118', '136–145', 'l'], ['Osm. urina', '65', '', 'l'], ['Na u urinu', '< 20', '', '']], 'Muškarac popije 5–6 L piva dnevno i skoro ništa ne jede. Tumačenje?', ['Mali unos osmola („beer potomania”) – bubreg nema čime da izluči vodu', 'SIADH', 'Adisonova bolest', 'Diabetes insipidus'], 'Urin je maksimalno razblažen (ADH ugašen), ali bez soli i proteina bubreg može da izluči samo malo vode. Opasnost: kad počne da jede, izluči mnogo vode i Na raste prebrzo – rizik osmotske demijelinizacije.'),
    EQ('Nalaz 5', [['Na', '158', '136–145', 'h'], ['Osm. urina', '780', '', 'h'], ['Urea', '18', '2,5–7,5', 'h']], 'Starica iz doma, nepokretna, febrilna nekoliko dana. Tumačenje?', ['Gubitak vode bez dovoljnog unosa – bubreg pravilno koncentruje', 'Centralni diabetes insipidus', 'Nefrogeni DI', 'Višak soli od infuzije'], 'Koncentrovan urin = ADH radi; problem je nedostatak pristupa vodi i gubitak (temperatura). Ispravlja se polako (≤ 10–12 mmol/L dnevno kod hronične).'),
    EQ('Nalaz 6', [['K', '6,8', '3,5–5,1', 'h'], ['PLT', '1250', '150–400', 'h'], ['K u plazmi (heparin)', '4,3', '3,5–5,1', '']], 'Pacijent sa esencijalnom trombocitemijom. Tumačenje?', ['Pseudohiperkalemija – trombociti oslobađaju K tokom zgrušavanja u serumu', 'Prava hiperkalemija', 'Hemoliza', 'K-EDTA'], 'U serumu se K oslobađa iz trombocita (i leukocita kod leukemije). Plazma (heparin, bez zgrušavanja) daje pravu vrednost.'),
    EQ('Nalaz 7', [['K', '2,4', '3,5–5,1', 'l'], ['pH', '7,52', '7,35–7,45', 'h'], ['HCO₃⁻', '34', '22–26', 'h'], ['K u urinu', 'visok', '', 'h'], ['Cl u urinu', 'visok', '', 'h'], ['Pritisak', '150/95', '', 'h'], ['Renin', 'suprimiran', '', 'l']], 'Tumačenje?', ['Višak mineralokortikoida – izmeriti aldosteron (primarni hiperaldosteronizam)', 'Povraćanje', 'Diuretici', 'Gitelmanov sindrom'], 'Hipertenzija + hipokalemija + alkaloza + gubitak K bubregom + nizak renin. Ako je aldosteron nizak – Liddle, sladić, Kušing, KAH (11β).'),
    EQ('Nalaz 8', [['pH', '7,18', '7,35–7,45', 'l'], ['pCO₂', '3,1 kPa (23 mmHg)', '4,7–6,0', 'l'], ['HCO₃⁻', '8', '22–26', 'l'], ['Na', '140', '', ''], ['Cl', '104', '', ''], ['Laktat', '1,4', '< 2', ''], ['β-hidroksibutirat', '0,3', '< 0,6', ''], ['Kreatinin', '88', '', ''], ['Osmolalni procep', '32', '< 10', 'h']], 'Muškarac nađen konfuzan, alkoholičar. Tumačenje?', ['Acidoza sa visokim AP i velikim osmolalnim procepom – toksični alkohol (metanol/etilen-glikol); hitno', 'Laktatna acidoza', 'Alkoholna ketoacidoza', 'Uremija'], 'AP = 140 − 112 = 28. Ni laktat, ni ketoni, ni kreatinin ne objašnjavaju AP; osmolalni procep 32. Kompenzacija: očekivani pCO₂ = 1,5 × 8 + 8 = 20 ± 2 mmHg → 23 je blizu (prihvatljivo). Antidot fomepizol/etanol, dijaliza.'),
    EQ('Nalaz 9', [['pH', '7,40', '7,35–7,45', ''], ['pCO₂', '5,3 kPa (40 mmHg)', '4,7–6,0', ''], ['HCO₃⁻', '24', '22–26', ''], ['Na', '140', '', ''], ['Cl', '94', '', ''], ['Laktat', '6,5', '< 2', 'h']], 'Pacijent sa sepsom i višednevnim povraćanjem. Tumačenje?', ['Laktatna acidoza + metabolička alkaloza koje se „poništavaju” – pH normalan', 'Normalan nalaz', 'Respiratorna alkaloza', 'Laboratorijska greška'], 'AP = 140 − 118 = 22 (povišen) uz normalan HCO₃⁻ → Δ = 10/0 → izrazito > 2. Normalan pH ne znači normalno stanje – AP otkriva skrivenu acidozu.'),
    EQ('Nalaz 10', [['pH', '7,30', '7,35–7,45', 'l'], ['pCO₂', '8,7 kPa (65 mmHg)', '4,7–6,0', 'h'], ['HCO₃⁻', '31', '22–26', 'h']], 'Pušač sa HOBP, već nedelju dana pogoršanje kašlja. Tumačenje?', ['Respiratorna acidoza – akutno pogoršanje hronične (HCO₃⁻ delimično kompenzovan)', 'Metabolička alkaloza', 'Akutna respiratorna acidoza bez kompenzacije', 'Mešovita metabolička acidoza'], 'Za akutnu: HCO₃⁻ raste ~1 na svakih 10 mmHg pCO₂ (očekivano ~26,5); za hroničnu ~3,5–4 na 10 (očekivano ~33). 31 je između – hronično stanje sa akutnim pogoršanjem.'),
    EQ('Nalaz 11', [['Ca (ukupni)', '1,92', '2,15–2,55', 'l'], ['Albumin', '24', '35–52', 'l'], ['Jonizovani Ca', '1,18', '1,15–1,30', '']], 'Pacijent sa cirozom, bez simptoma. Tumačenje?', ['Lažna hipokalcemija zbog niskog albumina – jonizovani Ca je normalan', 'Hipoparatireoidizam', 'Manjak vitamina D', 'Manjak Mg'], 'Korigovani Ca ≈ 1,92 + 0,02 × (40 − 24) = 2,24 – normalan. Jonizovani je zlatni standard kada je albumin jako izmenjen.'),
    EQ('Nalaz 12', [['Ca', '2,05', '2,15–2,55', 'l'], ['K', '3,0', '3,5–5,1', 'l'], ['Mg', '0,38', '0,7–1,0', 'l'], ['PTH', '1,8', '1,6–6,9 pmol/L', '']], 'Pacijent 6 godina na pantoprazolu, grčevi u mišićima. Tumačenje?', ['Hipomagnezijemija od IPP → nizak PTH i gubitak K; prvo nadoknaditi Mg', 'Hipoparatireoidizam – kalcijum i vitamin D doživotno', 'Manjak vitamina D', 'Hiperaldosteronizam'], 'PTH „normalan” uz nizak Ca je neprimeren – manjak Mg koči lučenje. Posle nadoknade Mg normalizuju se i Ca i K; razmotriti prekid IPP.'),
    EQ('Nalaz 13', [['Ca', '3,05', '2,15–2,55', 'h'], ['PTH', '0,4', '1,6–6,9 pmol/L', 'l'], ['Fosfat', '1,3', '0,8–1,5', ''], ['Kreatinin', '140', '60–110', 'h'], ['Hb', '96', '130–170', 'l'], ['Ukupni proteini', '96', '64–83', 'h']], 'Muškarac 70 godina, bol u leđima. Tumačenje?', ['PTH-nezavisna hiperkalcemija – sumnja na mijelom (elektroforeza, laki lanci)', 'Primarni hiperparatireoidizam', 'FHH', 'Sekundarni HPT'], 'Suprimiran PTH, anemija, oštećenje bubrega, bolovi u kostima i povišeni proteini (paraprotein) – CRAB kriterijumi.'),
    EQ('Nalaz 14', [['Fosfat', '0,22', '0,8–1,5', 'l'], ['K', '2,9', '3,5–5,1', 'l'], ['Mg', '0,5', '0,7–1,0', 'l']], 'Devojka sa anoreksijom, 3. dan od početka nazogastrične ishrane, slabost i otežano disanje. Tumačenje?', ['Sindrom ponovnog hranjenja – usporiti ishranu, nadoknaditi P, K, Mg i tiamin', 'Hiperparatireoidizam', 'Laboratorijska greška', 'Gubitak bubregom nepoznatog uzroka'], 'Insulin uvlači P, K i Mg u ćelije kada stignu ugljeni hidrati. Fosfat < 0,3 može izazvati slabost disajnih mišića i srčanu insuficijenciju.'),
    { k: 'sum', pts: ['Prvo uzorak: EDTA (K ↑, Ca ↓, ALP ↓, Mg ↓), hemoliza, trombocitoza, infuzija, stajanje.', 'Hiponatremija: osmolalnost seruma → osmolalnost urina → Na u urinu + volumen.', 'Hipokalemija: K u urinu (bubreg ili van njega) + pritisak/renin + Cl u urinu.', 'ABS: pH → ko je kriv → kompenzacija → AP (korigovan za albumin) → delta-delta → osmolalni procep.', 'Ca: korigovani/jonizovani → PTH iz istog uzorka → Mg.', 'Refeeding: P, K, Mg padaju posle početka ishrane.'] },
  ],
  test: [
    { q: 'K 7,5, Ca 0,6, ALP 10 kod osobe bez tegoba:', o: ['K-EDTA kontaminacija', 'Prava hiperkalemija', 'Hipoparatireoidizam', 'Hemoliza'], e: 'Tipičan potpis EDTA.' },
    { q: 'Δ odnos 0,5 uz acidozu sa visokim AP znači:', o: ['Postoji i acidoza sa normalnim AP', 'Postoji metabolička alkaloza', 'Čista laktatna acidoza', 'Respiratornu alkalozu'], e: 'HCO₃⁻ je pao više nego što AP objašnjava.' },
    { q: 'Hipokalemija, nizak K u urinu, nizak Cl u urinu, alkaloza:', o: ['Povraćanje', 'Diuretici', 'Hiperaldosteronizam', 'Bartter'], e: 'Bubreg štedi K i Cl – gubitak je kroz GIT.' },
    { q: 'Hiponatremija, osmolalnost urina 60 mOsm/kg:', o: ['Previše vode ili premalo osmola – ADH je ugašen', 'SIADH', 'Hipovolemija', 'Adisonova bolest'], e: 'Kod SIADH urin je neprimereno koncentrovan (> 100).' },
    { q: 'Visok Ca i „normalan” PTH:', o: ['Primarni hiperparatireoidizam (ili FHH)', 'Normalan nalaz', 'Malignitet', 'Manjak vitamina D'], e: 'PTH je trebalo da bude suprimiran.' },
    { q: 'Prvi korak kod hiperkalemije sa širokim QRS:', o: ['Kalcijum IV', 'Furosemid', 'Vezivač kalijuma', 'Ponoviti analizu za 24 h'], e: 'Kalcijum stabilizuje membranu srčanih ćelija za minute.' },
    { q: 'Visok laktat bez šoka kod dijabetičara sa HBB:', o: ['Metformin (tip B)', 'Ishemija creva', 'Normalan nalaz', 'Ketoacidoza'], e: 'Metformin koči glukoneogenezu iz laktata; nakuplja se kod pada GFR.' },
  ],
});
(function () { const i = LES.findIndex((l) => l.id === 'l_elvez'), l = LES.splice(i, 1)[0]; LES.splice(LES.findIndex((x) => x.id === 'l_ca') + 1, 0, l); })();
