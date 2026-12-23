/* Endokrinologija 2: Euthyrox (levotiroksin), trudnoća, kost i vitamin D, muški hipogonadizam */
'use strict';

/* ================= 1. EUTHYROX ================= */
const F_LT4D = LINE({ xmax: 24, ymax: 25, ymin: 10, xt: [0, 4, 8, 12, 16, 20, 24], yt: [12, 16, 20, 24], xl: 'sati posle tablete (uzeta u 0 h)', yl: 'fT4 pmol/L', al: 'fT4 posle jutarnje doze', band: [12, 22, 'ref. opseg'],
  s: [{ p: [[0, 17], [1, 18.5], [2, 20.2], [3, 21], [4, 20.6], [6, 19.6], [8, 18.9], [12, 18.1], [16, 17.6], [20, 17.3], [24, 17.1]], c: 'b', dots: true, l: 'vrh 2–4 h: +15–20 %', lx: 4.5, ly: 22.4, la: 'start' }], vx: [[0.15, '']] });
const F_LT4W = LINE({ xmax: 10, ymax: 11, ymin: 0, xt: [0, 2, 4, 6, 8, 10], yt: [2, 4, 6, 8, 10], xl: 'nedelje posle povećanja doze', yl: 'relativno', al: 'Novo stabilno stanje posle promene doze',
  s: [{ p: [[0, 3], [1, 5.2], [2, 6.6], [3, 7.4], [4, 7.8], [5, 8], [6, 8.1], [8, 8.2], [10, 8.2]], c: 'a', l: 'fT4', lx: 9.8, ly: 9.3, dots: true },
    { p: [[0, 8.5], [1, 7.6], [2, 6.4], [3, 5.2], [4, 4.2], [5, 3.5], [6, 3], [8, 2.6], [10, 2.5]], c: 'b', l: 'TSH (kasni)', lx: 9.8, ly: 3.2, dots: true }], vx: [[6, 'kontrola']] });
const SVG_LT4 = `<svg viewBox="0 0 330 250" role="img" aria-label="Put levotiroksina kroz telo">${MK('mlt')}
<rect x="6" y="8" width="96" height="52" rx="10" class="bxW"/><text x="54" y="28" text-anchor="middle" class="b">Tableta T4</text><text x="54" y="44" text-anchor="middle" class="sm">natašte, sa vodom</text>
<rect x="117" y="8" width="96" height="52" rx="10" class="bx"/><text x="165" y="28" text-anchor="middle" class="b">Želudac</text><text x="165" y="44" text-anchor="middle" class="sm">kiselina rastvara</text>
<rect x="228" y="8" width="96" height="52" rx="10" class="bx"/><text x="276" y="28" text-anchor="middle" class="b">Tanko crevo</text><text x="276" y="44" text-anchor="middle" class="sm">upije se 60–80 %</text>
<path d="M102 34H115" class="lnA" marker-end="url(#mlt)"/><path d="M213 34H226" class="lnA" marker-end="url(#mlt)"/>
<rect x="190" y="84" width="134" height="56" rx="10" class="bxA"/><text x="257" y="104" text-anchor="middle" class="b">Krv: T4</text><text x="257" y="120" text-anchor="middle" class="sm">99,97 % vezano (TBG…)</text><text x="257" y="134" text-anchor="middle" class="sm">t½ ~7 dana</text>
<path d="M276 60V82" class="lnA" marker-end="url(#mlt)"/>
<rect x="6" y="84" width="160" height="56" rx="10" class="bxA"/><text x="86" y="104" text-anchor="middle" class="b">Tkiva: dejodinaze</text><text x="86" y="120" text-anchor="middle" class="sm">D1, D2: T4 → T3 (aktivan)</text><text x="86" y="134" text-anchor="middle" class="sm">D3: T4 → rT3 (neaktivan)</text>
<path d="M188 112H168" class="lnA" marker-end="url(#mlt)"/>
<rect x="6" y="164" width="150" height="80" rx="10" class="bx"/><text x="81" y="184" text-anchor="middle" class="b">Hipofiza</text><text x="81" y="200" text-anchor="middle" class="sm">D2 pretvara T4 u T3</text><text x="81" y="215" text-anchor="middle" class="sm">→ TSH pada</text><text x="81" y="232" text-anchor="middle" class="sm">(oseća baš T4!)</text>
<rect x="174" y="164" width="150" height="80" rx="10" class="bx"/><text x="249" y="184" text-anchor="middle" class="b">Ćelije tela</text><text x="249" y="200" text-anchor="middle" class="sm">T3 → receptor u jedru</text><text x="249" y="215" text-anchor="middle" class="sm">→ metabolizam, srce,</text><text x="249" y="230" text-anchor="middle" class="sm">jetra (LDL-R), mišić</text>
<path d="M60 140V162" class="lnA" marker-end="url(#mlt)"/><path d="M130 140L220 162" class="lnA" marker-end="url(#mlt)"/></svg>`;

addLesson({
  id: 'l_lt4', m: 'endo', ic: '💊', min: 26,
  t: 'Euthyrox (levotiroksin): mehanizam i laboratorija',
  d: 'Šta je levotiroksin i kako postaje T3, apsorpcija i interakcije, zašto se TSH kontroliše posle 6 nedelja, fT4 posle tablete, trudnoća, centralna hipotireoza, preterana doza, uticaj na lipide, CK, Na, prolaktin i kost',
  uvod: '<b>Euthyrox</b> (i drugi preparati levotiroksina: Letrox, Tirosint…) sadrži <b>levotiroksin-natrijum</b> – sintetski T4, molekulski identičan hormonu koji pravi štitasta žlezda. To je jedan od najčešće propisivanih lekova uopšte, a laboratorija je jedini način da se doza pravilno podesi. Ova lekcija objašnjava put tablete od želuca do jedra ćelije i zašto svaki korak ostavlja trag u nalazima.',
  pre: ['l_stfiz', 'l_hipot'],
  cilj: ['objasniš kako levotiroksin postaje aktivan hormon (dejodinaze)', 'znaš kada vaditi krv i zašto se TSH kontroliše posle 6–8 nedelja', 'nabrojiš sve što menja apsorpciju i potrebu za dozom', 'tumačiš TSH i fT4 kod pacijenta na Euthyroxu, uključujući trudnoću i centralnu hipotireozu', 'prepoznaš znake predoziranja i poddoziranja u drugim analizama'],
  rel: ['l_hipot', 'l_stfiz', 'l_stitvez', 'l_trud', 'l_lip'],
  steps: [
    { k: 't', h: 'Šta je u tableti i šta se sa njom dešava', b: [
      'Euthyrox tablete sadrže <b>levotiroksin</b> u jačinama od 25 do 200 µg (najčešće 25, 50, 75, 88, 100, 112, 125, 137, 150, 175, 200). „Levo” znači da je to prirodni, biološki aktivni oblik molekula.',
      ['<b>Apsorpcija</b>: tableta se rastvara u kiseloj sredini želuca, a T4 se upija u tankom crevu (jejunum, ileum) – oko <b>60–80 %</b> doze, i to samo natašte. Sa hranom i kafom upije se znatno manje.', '<b>U krvi</b>: T4 je skoro sav vezan za proteine (TBG, transtiretin, albumin); slobodno je samo ~0,03 % – to je <b>fT4</b> koji merimo. Poluživot T4 je oko <b>7 dana</b> – zato se lek pije jednom dnevno i propuštena tableta ne pravi veliku razliku.', '<b>Aktivacija</b>: T4 je zapravo <b>prohormon</b>. U tkivima enzimi <b>dejodinaze</b> skidaju jedan atom joda: D1 i D2 prave aktivni <b>T3</b>, a D3 neaktivni reverzni T3. Kod zdrave osobe štitasta direktno luči i ~20 % T3; kod osobe bez štitaste sav T3 nastaje iz tablete.', '<b>Dejstvo</b>: T3 ulazi u jedro i vezuje se za receptore koji uključuju gene – metabolizam, rad srca, LDL-receptore u jetri, razgradnju mišićnih proteina, stvaranje toplote. Zato se efekat leka vidi tek posle nekoliko dana do nedelja.'],
      'Hipofiza ima sopstvenu dejodinazu D2 i „oseća” T4 iz krvi direktno. Zato je TSH tako osetljiv pokazatelj doze levotiroksina.'],
      v: SVG_LT4,
      key: 'Euthyrox = T4 (prohormon) → dejodinaze u tkivima → T3 (aktivni). Poluživot 7 dana → spore promene.' },
    { k: 't', h: 'Kako se pije – i zašto baš tako', b: [
      ['<b>Ujutru natašte</b>, sa čašom vode, <b>30–60 minuta pre doručka</b> i kafe. Alternativa: uveče, najmanje 3–4 h posle poslednjeg obroka (podjednako efikasno ako je redovno).', 'Svakog dana <b>na isti način</b> – za TSH je važnija doslednost nego savršenstvo: ako pacijent uvek pije lek uz kafu, doza se može podesiti prema tome; problem je kada se navike menjaju.', '<b>Razmak od najmanje 4 h</b> od kalcijuma, gvožđa, magnezijuma, antacida, sevelamera, holestiramina, orlistata, preparata soje.', 'Propuštena doza se može uzeti kasnije istog dana ili sledećeg dana dupla – zbog dugog poluživota.'],
      '<b>Promena preparata</b> (drugi proizvođač, nova formulacija, generički lek) može promeniti apsorbovanu količinu za nekoliko procenata – kod pacijenata kojima je TSH „na ivici” ili kod trudnica proverava se TSH 6–8 nedelja posle promene.'] },
    { k: 't', h: 'Kada vaditi krv – i šta meriti', b: [
      ['<b>TSH</b> je glavni test kod primarne hipotireoze (Hašimoto, posle operacije, posle radiojoda). Cilj kod većine odraslih je TSH u referentnom opsegu (često 0,5–2,5 ili do ~4); kod starijih može i gornja polovina.', '<b>fT4</b> posle jutarnje tablete <b>raste 15–20 %</b> sa vrhom za 2–4 h. Ako je pacijent popio lek pre vađenja krvi, fT4 može biti „visok” uz normalan TSH. Zato se krv vadi <b>pre jutarnje doze</b> (ili se tableta uvek uzme posle vađenja tog dana).', 'Kod pacijenata na levotiroksinu fT4 je često u <b>gornjoj polovini</b> opsega, a fT3 u donjoj – pri normalnom TSH. To je očekivano: nema T3 koji bi lučila žlezda, pa telo nadoknađuje sa malo više T4. Nije znak predoziranja.', '<b>Antitela (anti-TPO)</b> se ne prate tokom lečenja – levotiroksin ne leči autoimunitet, samo nadoknađuje hormon.'] ],
      v: F_LT4D,
      key: 'Krv pre tablete. Na Euthyroxu: TSH normalan, fT4 gornja polovina, fT3 donja – očekivano.' },
    { k: 't', h: 'Zašto kontrola posle 6–8 nedelja', b: [
      'Lek sa poluživotom od 7 dana dostiže novo stabilno stanje posle ~5 poluživota, tj. <b>~5–6 nedelja</b>. A TSH kasni još više – hipofiza se postepeno prilagođava novom nivou T4 (tireotropne ćelije posle duge stimulacije ili supresije sporo menjaju lučenje).',
      ['Kontrola TSH ranije od 6 nedelja pokazuje „prelazno stanje” i vodi u stalno menjanje doze („ping-pong”).', 'Doza se menja u koracima od <b>12,5–25 µg</b>; svaka promena → nova kontrola za 6–8 nedelja.', 'Posle lečenja hipertireoze (radiojod, operacija, tireostatici) TSH može ostati suprimiran mesecima iako se razvija hipotireoza – tada se doza vodi prema <b>fT4</b>.', 'Kada je doza stabilna, TSH jednom godišnje (ili kod promene težine, lekova, trudnoće, simptoma).'] ],
      v: F_LT4W,
      key: 'Promena doze → kontrola za 6–8 nedelja. Ranija kontrola zavarava.' },
    { k: 't', h: 'Doza: od čega zavisi', b: [
      ['<b>Puna nadoknada</b> (nema svoje žlezde): oko <b>1,6 µg/kg</b> telesne mase dnevno (bolje prema bezmasnoj masi). Kod Hašimota sa ostatkom funkcije – manje.', '<b>Stariji i srčani bolesnici</b>: početak 12,5–25 µg i postepeno povećanje – brzo vraćanje metabolizma povećava potrebu srca za kiseonikom (angina, aritmije).', '<b>Raste potreba</b>: trudnoća (+25–50 %), estrogen (kontraceptivi, HRT – više TBG vezuje hormon), porast telesne mase, malapsorpcija (celijakija, atrofični gastritis, H. pylori, barijatrijska operacija), lekovi koji ubrzavaju razgradnju (karbamazepin, fenitoin, fenobarbital, rifampicin), inhibitori tirozin-kinaza, nefrotski sindrom (gubitak vezanog T4 urinom).', '<b>Pada potreba</b>: starenje, gubitak težine, prestanak estrogena, androgeni, oporavak autoimunog tireoiditisa (retko).'],
      'Kod pacijenta koji „ne može da se reguliše” redosled provere: kako i kada pije lek → kafa/hrana/kalcijum/gvožđe/IPP → novi lekovi → celijakija (tTG-IgA) i atrofični gastritis (B12, gastrin, antitela na parijetalne ćelije) → tek onda veća doza. Ako i dalje ne ide – <b>test apsorpcije levotiroksina</b> (nadgledano uzimanje velike doze i merenje fT4) razlikuje pravu malapsorpciju od neredovnog uzimanja.'],
      key: 'Visok TSH na Euthyroxu: prvo način uzimanja, interakcije, trudnoća/estrogen, celijakija – pa tek onda veća doza.' },
    { k: 'case', h: 'Slučaj: „Pijem Euthyrox, a TSH stalno skače”', b: 'Žena 46 godina, Hašimoto, Euthyrox 100 µg. TSH u poslednjih godinu dana: 0,3 – 6,8 – 1,2 – 8,4. Doza je menjana 4 puta. Kontrole rađene 3–4 nedelje posle svake promene. Pre 4 meseca počela da pije kalcijum + vitamin D uveče i pantoprazol ujutru.',
      lab: [['TSH', '8,4', 'mIU/L', '0,27–4,2', 'h'], ['fT4', '13,1', 'pmol/L', '12–22', ''], ['tTG-IgA', 'negativna', '', '', ''], ['Feritin', '18', 'µg/L', '15–150', '']],
      qs: [
        { q: 'Glavni razlog nestabilnog TSH?', o: ['Prerane kontrole (pre novog stabilnog stanja) i nove interakcije (pantoprazol smanjuje kiselost, kalcijum vezuje T4)', 'Progresija Hašimota', 'Laboratorijska greška', 'Lek je neispravan'], e: 'Kontrola posle 3–4 nedelje meri prelazno stanje. IPP smanjuje rastvaranje tablete; kalcijum uveče je u redu samo ako je razmak od tablete ≥ 4 h – ali ako ona lek pije uveče, kalcijum ga direktno vezuje.' },
        { q: 'Šta je pravilno?', o: ['Utvrditi stalan način uzimanja (natašte, odvojeno od kalcijuma i gvožđa), razmotriti potrebu za IPP, kontrolisati TSH za 6–8 nedelja', 'Odmah povećati dozu na 150 µg i kontrolisati za 2 nedelje', 'Preći na T3', 'Prekinuti lek'], e: 'Kod obaveznog IPP-a ponekad pomaže tečni ili gel oblik levotiroksina (ne zavisi od kiselosti).' },
      ] },
    { k: 't', h: 'Trudnoća: Euthyrox odmah povećati', b: [
      'U prvom trimestru potreba za T4 raste za <b>25–50 %</b>: estrogen povećava TBG (više hormona se vezuje), placenta razgrađuje T4 (D3), volumen krvi raste, a fetus do ~12. nedelje zavisi samo od majčinog T4 (razvoj mozga!). Zdrava žlezda to nadoknadi sama – žlezda sa Hašimotom ili bez žlezde ne može.',
      ['Čim se trudnoća potvrdi: povećati dozu za ~25–30 % – praktično <b>2 dodatne dnevne doze nedeljno</b> (npr. 9 tableta nedeljno umesto 7).', 'TSH na svake <b>4 nedelje</b> do 20. nedelje, zatim bar jednom oko 30. nedelje. Cilj: TSH u donjoj polovini trimestarskog opsega (< 2,5 mIU/L).', 'Posle porođaja – vratiti dozu na onu pre trudnoće i kontrolisati TSH za 6 nedelja.', 'U trudnoći se fT4 imunotestovima meri nepouzdano (promene proteina) – pouzdaniji su TSH i trimestarski opsezi laboratorije.'] ],
      key: 'Euthyrox + pozitivan test na trudnoću → odmah +2 tablete nedeljno, TSH na 4 nedelje.' },
    { k: 'q', h: 'Centralna hipotireoza', q: 'Muškarac posle operacije tumora hipofize, Euthyrox 100 µg, hidrokortizon. TSH 0,05 mIU/L, fT4 11,2 pmol/L (12–22). Šta uraditi?', o: ['Povećati dozu – kod centralne hipotireoze TSH je nepouzdan, doza se vodi prema fT4 (cilj gornja polovina opsega)', 'Smanjiti dozu jer je TSH suprimiran', 'Ništa ne menjati', 'Uraditi TRAb'], e: 'Hipofiza ne može da pravi TSH, pa je on nizak bez obzira na dozu. fT4 ispod opsega znači poddoziranost.' },
    { k: 't', h: 'Euthyrox i druge analize', b: [
      'Kada se hipotireoza leči, menjaju se mnoge analize van štitaste – i obrnuto, neke od njih otkriju poddoziranost ili predoziranost:',
      '<table class="mini"><tr><th>Analiza</th><th>Nelečena hipotireoza</th><th>Posle Euthyroxa</th><th>Previše Euthyroxa</th></tr><tr><td>LDL holesterol</td><td>↑ (manje LDL-receptora)</td><td>pada 10–30 %</td><td>nizak</td></tr><tr><td>CK</td><td>↑ (miopatija)</td><td>normalizuje se</td><td>N</td></tr><tr><td>Na</td><td>↓ (manje izlučivanje vode)</td><td>normalizuje se</td><td>N</td></tr><tr><td>Prolaktin</td><td>↑ (TRH stimuliše laktotrope)</td><td>normalizuje se</td><td>N</td></tr><tr><td>Kreatinin</td><td>blago ↑ (manji GFR)</td><td>pada</td><td>niži</td></tr><tr><td>SHBG</td><td>↓</td><td>raste</td><td>↑</td></tr><tr><td>ALP (koštana), CTX</td><td>N</td><td>N</td><td>↑ (pojačana razgradnja kosti)</td></tr><tr><td>Anemija</td><td>normocitna/makrocitna</td><td>popravlja se za mesece</td><td>–</td></tr><tr><td>Glukoza/HbA1c</td><td>–</td><td>kod dijabetičara potreba za insulinom može porasti</td><td>↑</td></tr></table>',
      '<b>Predoziranost</b> (TSH trajno < 0,1): povećan rizik <b>atrijalne fibrilacije</b> (naročito kod starijih) i <b>osteoporoze</b> (posebno kod žena posle menopauze). Izuzetak su pacijenti posle karcinoma štitaste kod kojih se TSH namerno drži nisko u prvim godinama (supresivna terapija) – cilj određuje onkološki rizik.'],
      key: 'Euthyrox normalizuje LDL, CK, Na, prolaktin. Previše: AF i gubitak kosti. Kod karcinoma nizak TSH može biti cilj.' },
    { k: 'log', h: 'Pacijent je popio tabletu pre vađenja krvi', q: 'Žena 60 godina, Euthyrox 75 µg godinama, oseća se dobro. Nalaz: TSH 1,8 mIU/L, fT4 24,5 pmol/L (12–22). Lekar razmišlja o smanjenju doze. Kako razmišljati?',
      s: ['TSH je normalan i stabilan – on odražava prosečan nivo T4 tokom prethodnih nedelja.',
        'fT4 je blago iznad opsega – a fT4 raste 15–20 % 2–4 h posle tablete.',
        'Pitanje: kada je popila lek? Odgovor: u 7 h, krv je vađena u 9 h. To objašnjava nalaz.',
        'Uz to, na levotiroksinu je fT4 normalno nešto viši pri istom TSH (nema T3 iz žlezde).',
        'Zaključak: doza je dobra; sledeći put krv pre tablete. Smanjenje doze bi dovelo do hipotireoze.'],
      z: 'Kod pacijenta na Euthyroxu doza se vodi prema TSH (osim centralne hipotireoze i specifičnih stanja); izolovano visok fT4 uz normalan TSH – pitaj kada je popio tabletu.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Euthyrox sadrži T3 koji odmah deluje na ćelije.', false, 'Sadrži T4 (prohormon) koji se u tkivima pretvara u T3.'],
      ['Kod pacijenta na stabilnoj dozi kontrola TSH dve nedelje posle promene doze je dovoljna.', false, 'Novo stabilno stanje se postiže za 5–6 nedelja; TSH kasni još više.'],
      ['Kod centralne hipotireoze doza levotiroksina se podešava prema fT4.', true, 'TSH ne odražava dozu jer hipofiza ne funkcioniše.'],
      ['Kod žene na Euthyroxu koja zatrudni doza obično treba da poraste.', true, 'TBG raste, placenta razgrađuje T4, fetus zavisi od majčinog T4.'],
      ['Uzimanje kalcijuma uz Euthyrox nema uticaja na nalaz.', false, 'Kalcijum vezuje T4 u crevu – razmak od najmanje 4 h.'],
      ['Visok LDL kod novootkrivene hipotireoze često se popravi lečenjem Euthyroxom.', true, 'T3 povećava broj LDL-receptora u jetri.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Hipotireoza i Hašimoto; fiziologija i interferencije; vežbaonica štitaste; trudnoća; lipidi i LDL-receptor.', to: ['l_hipot', 'l_stfiz', 'l_stitvez', 'l_trud', 'l_lip', 'l_hipof'] },
    { k: 'sum', pts: ['Euthyrox = levotiroksin (T4); dejodinaze ga u tkivima pretvaraju u aktivni T3.', 'Apsorpcija 60–80 % natašte; hrana, kafa, Ca, Fe, IPP, soja smanjuju.', 'Poluživot 7 dana → kontrola TSH 6–8 nedelja posle promene doze; koraci 12,5–25 µg.', 'Krv pre tablete: fT4 raste 15–20 % 2–4 h posle doze.', 'Na terapiji: TSH normalan, fT4 gornja polovina, fT3 donja – očekivano.', 'Centralna hipotireoza: vodi se fT4; prvo hidrokortizon.', 'Trudnoća: odmah +25–30 % (2 tablete nedeljno više), TSH na 4 nedelje.', 'Previše: AF, osteoporoza; kod karcinoma nizak TSH može biti cilj.'] },
  ],
  test: [
    { q: 'Šta Euthyrox sadrži?', o: ['Levotiroksin (T4)', 'Liotironin (T3)', 'Jod', 'TSH'], e: 'Sintetski T4.' },
    { q: 'Posle promene doze TSH se kontroliše za:', o: ['6–8 nedelja', '3–5 dana', '2 nedelje', '6 meseci'], e: '~5 poluživota T4 + kašnjenje hipofize.' },
    { q: 'fT4 22,8, TSH 1,5; pacijent je popio tabletu 2 h pre vađenja:', o: ['Očekivano – ponoviti pre doze; dozu ne menjati', 'Smanjiti dozu', 'Povećati dozu', 'Tireotoksikoza'], e: 'Vrh fT4 2–4 h posle doze.' },
    { q: 'Žena na 100 µg Euthyroxa pozitivan test na trudnoću:', o: ['Povećati dozu ~25–30 % i TSH za 4 nedelje', 'Prekinuti lek', 'Ništa ne menjati do 2. trimestra', 'Smanjiti dozu'], e: 'Potreba raste već od prvih nedelja.' },
    { q: 'Koji lek NE smanjuje apsorpciju levotiroksina?', o: ['Paracetamol', 'Kalcijum-karbonat', 'Gvožđe-sulfat', 'Pantoprazol'], e: 'Ca i Fe vezuju T4; IPP smanjuje rastvaranje tablete.' },
    { q: 'Dugotrajno suprimiran TSH na levotiroksinu kod starije žene povećava rizik:', o: ['Atrijalne fibrilacije i osteoporoze', 'Hipoglikemije', 'Hiperkalemije', 'Anemije'], e: 'Višak tireoidnih hormona ubrzava srce i razgradnju kosti.' },
    { q: 'Karbamazepin kod pacijenta na Euthyroxu:', o: ['Može povećati potrebu za dozom (ubrzava razgradnju T4)', 'Smanjuje potrebu', 'Nema uticaja', 'Izaziva hipertireozu'], e: 'Enzimski induktor.' },
    { q: 'Kod centralne hipotireoze na Euthyroxu cilj je:', o: ['fT4 u gornjoj polovini opsega', 'TSH 1–2', 'TSH < 0,1', 'fT3 iznad opsega'], e: 'TSH ne odražava dozu.' },
  ],
});

/* ================= 2. TRUDNOĆA ================= */
const F_PREG = LINE({ xmax: 40, ymax: 112, ymin: 0, xt: [0, 10, 20, 30, 40], yt: [25, 50, 75, 100], xl: 'nedelja trudnoće', yl: 'relativni nivo', al: 'hCG, TSH i TBG u trudnoći',
  s: [{ p: [[0, 0], [5, 30], [8, 85], [10, 100], [12, 80], [16, 35], [20, 25], [30, 22], [40, 25]], c: 'b', l: 'hCG', lx: 10.6, ly: 100, la: 'start' },
    { p: [[0, 50], [6, 44], [10, 30], [13, 36], [16, 44], [24, 50], [40, 52]], c: 'a', l: 'TSH', lx: 13.5, ly: 22, la: 'start' },
    { p: [[0, 40], [6, 52], [12, 66], [20, 74], [30, 76], [40, 76]], c: 'd', l: 'TBG', lx: 39.5, ly: 82 }] });
addLesson({
  id: 'l_trud', m: 'endo', ic: '🤰', min: 22,
  t: 'Trudnoća: laboratorija po drugim pravilima',
  d: 'hCG i TSH, TBG i fT4, trimestarski opsezi, Hašimoto i Grejvs u trudnoći, gestacijski dijabetes ukratko, fiziološke promene (Hb, ALP, fibrinogen, D-dimer, kreatinin), preeklampsija i HELLP',
  uvod: 'Trudnoća menja skoro svaku analizu: volumen krvi raste za ~40–50 %, jetra pravi više proteina (estrogen), bubreg filtrira ~50 % više, placenta luči svoje hormone i enzime. Nalaz koji je kod žene van trudnoće bolestan, u trudnoći može biti sasvim normalan – i obrnuto. Ova lekcija sabira najvažnija „pravila trudnoće”.',
  pre: ['l_stfiz', 'l_lt4'],
  cilj: ['objasniš kako hCG i estrogen menjaju TSH, TBG i fT4', 'pravilno vodiš Euthyrox i hipertireozu u trudnoći', 'prepoznaš fiziološke promene krvne slike i biohemije', 'prepoznaš laboratorijski obrazac preeklampsije i HELLP sindroma'],
  rel: ['l_lt4', 'l_hipot', 'l_tirtox', 'l_dm', 'l_plt', 'l_koag'],
  steps: [
    { k: 't', h: 'hCG, TSH i TBG kroz trudnoću', b: [
      ['<b>hCG</b> ima istu alfa podjedinicu kao TSH, a beta podjedinica je slična – zato blago stimuliše TSH-receptor. Na vrhuncu hCG (8.–12. nedelja) fT4 blago raste, a <b>TSH pada</b> – kod ~15 % zdravih trudnica ispod opšteg referentnog opsega. To je fiziologija, ne bolest (videti gestacijsku tranzitornu tireotoksikozu).', '<b>Estrogen</b> povećava <b>TBG</b> (sporije se razgrađuje) – ukupni T4 i T3 rastu ~1,5 puta. Zato se ukupni T4 ne koristi bez korekcije.', '<b>fT4</b> imunotestovi u drugoj polovini trudnoće daju niže vrednosti (promene albumina i TBG ometaju metodu) – koriste se <b>trimestarski referentni opsezi</b> laboratorije ili ukupni T4 × 1,5.', 'Placenta sadrži D3 dejodinazu koja razgrađuje T4 – još jedan razlog većih potreba.'],
      'Gornja granica TSH u prvom trimestru se obično uzima ~<b>4,0 mIU/L</b> (ili 0,5 manje od granice van trudnoće) ako laboratorija nema svoj opseg; za žene na Euthyroxu cilj je < 2,5.'],
      v: F_PREG,
      key: 'Prvi trimestar: hCG ↑ → TSH ↓. Estrogen → TBG ↑ → ukupni T4 ↑. fT4 kasnije nepouzdan – trimestarski opsezi.' },
    { k: 't', h: 'Hipertireoza u trudnoći', b: [
      ['<b>Gestacijska tranzitorna tireotoksikoza</b> (hCG): nizak TSH, blago visok fT4, bez strume i oftalmopatije, TRAb negativan, često uz jako povraćanje; prolazi do 14.–18. nedelje – bez tireostatika.', '<b>Grejvs</b>: TRAb pozitivan, struma, oftalmopatija, bolest postoji od ranije. Leči se tireostaticima: u prvom trimestru <b>propiltiouracil</b> (metimazol može izazvati malformacije), kasnije metimazol; cilj je fT4 na gornjoj granici normale (najmanja doza).', '<b>TRAb</b> prolazi kroz placentu i može stimulisati štitastu fetusa (fetalna/neonatalna hipertireoza) – meri se rano u trudnoći i u 18.–22. nedelji kod svih žena sa Grejvsom, i aktuelnim i <b>lečenim ranije</b> (posle radiojoda ili operacije antitela mogu i dalje postojati!).'] ] },
    { k: 't', h: 'Fiziološke promene u drugim analizama', b: [
      '<table class="mini"><tr><th>Analiza</th><th>U trudnoći</th><th>Zašto</th></tr><tr><td>Hb</td><td>↓ (donja granica ~110 g/L u 1. i 3., ~105 u 2. trimestru)</td><td>plazma raste više od eritrocita (razblaženje)</td></tr><tr><td>Leukociti</td><td>↑ (do 15, u porođaju i više)</td><td>neutrofilija (estrogen, kortizol)</td></tr><tr><td>Trombociti</td><td>blago ↓ (gestacijska trombocitopenija, obično &gt; 100)</td><td>razblaženje, potrošnja</td></tr><tr><td>Fibrinogen, FVIII, vWF</td><td>↑↑</td><td>priprema za porođaj (hiperkoagulabilnost)</td></tr><tr><td>D-dimer</td><td>↑ (raste svaki trimestar)</td><td>– standardna granica ne isključuje trombozu</td></tr><tr><td>Kreatinin, urea</td><td>↓ (kreatinin &gt; ~80 µmol/L je sumnjiv!)</td><td>GFR raste ~50 %</td></tr><tr><td>ALP</td><td>↑ 2–4× u 3. trimestru</td><td>placentni izoenzim (GGT ostaje normalan)</td></tr><tr><td>Albumin</td><td>↓</td><td>razblaženje</td></tr><tr><td>Holesterol, trigliceridi</td><td>↑ (TG i 2–3×)</td><td>estrogen, priprema energije</td></tr><tr><td>Feritin</td><td>pada</td><td>gvožđe ide fetusu; &lt; 30 µg/L = manjak</td></tr><tr><td>Glukoza natašte</td><td>blago ↓</td><td>fetus troši glukozu</td></tr><tr><td>HbA1c</td><td>↓</td><td>mlađi eritrociti</td></tr><tr><td>Prolaktin</td><td>↑ do 10×</td><td>estrogen stimuliše laktotrope</td></tr><tr><td>pCO₂</td><td>↓ (~4 kPa)</td><td>progesteron stimuliše disanje</td></tr></table>',
      'Gestacijski dijabetes (OGTT 75 g, granice 5,1 / 10,0 / 8,5 mmol/L) obrađen je u lekciji o dijabetesu.'],
      key: 'Trudnoća: Hb, albumin, kreatinin ↓; fibrinogen, D-dimer, ALP, lipidi, prolaktin ↑. Kreatinin „normalan za ne-trudnicu” može biti patološki.' },
    { k: 't', h: 'Preeklampsija i HELLP', b: [
      'Preeklampsija nastaje kada placenta loše uraste i luči faktore koji oštećuju endotel majke (sFlt-1 hvata PlGF – faktor rasta krvnih sudova). Posle 20. nedelje: hipertenzija + proteinurija ili oštećenje organa.',
      ['<b>Proteinurija</b>: UPCR ≥ 30 mg/mmol (≈ 0,3 g/dan).', '<b>Trombociti &lt; 100</b>, <b>kreatinin &gt; 90</b>, <b>ALT/AST 2× iznad normale</b>, urat ↑ (rani znak), hemoliza.', '<b>Odnos sFlt-1/PlGF</b>: ≤ 38 praktično isključuje preeklampsiju u narednoj nedelji; visok odnos predviđa razvoj bolesti.'],
      '<b>HELLP</b> (Hemolysis, Elevated Liver enzymes, Low Platelets) – teški oblik: mikroangiopatska hemoliza (šistociti, LDH ↑, haptoglobin ↓, indirektni bilirubin ↑), AST/ALT ↑, trombociti &lt; 100. Može se javiti i bez visokog pritiska i do nekoliko dana posle porođaja. Lečenje je porođaj.',
      'Diferencijalno: <b>akutna masna jetra trudnoće</b> (hipoglikemija, visok amonijak, produžen PT, nizak fibrinogen, AKI – jetra ne radi), TTP (vrlo nizak ADAMTS13), HUS.'],
      key: 'Posle 20. nedelje: PLT ↓ + transaminaze ↑ + LDH ↑/haptoglobin ↓ = HELLP. Hipoglikemija + koagulopatija = akutna masna jetra.' },
    { k: 'case', h: 'Slučaj: bol pod rebrima u 34. nedelji', b: 'Trudnica 31 godina, 34. nedelja, bol ispod desnog rebarnog luka, mučnina. Pritisak 150/95.',
      lab: [['Trombociti', '68', '× 10⁹/L', '150–400', 'l'], ['AST', '240', 'U/L', '< 35', 'h'], ['ALT', '210', 'U/L', '< 35', 'h'], ['LDH', '820', 'U/L', '< 250', 'h'], ['Haptoglobin', '< 0,1', 'g/L', '0,3–2', 'l'], ['Bilirubin', '34', 'µmol/L', '< 21', 'h'], ['UPCR', '85', 'mg/mmol', '< 30', 'h'], ['Glukoza', '4,8', 'mmol/L', '', ''], ['Fibrinogen', '4,2', 'g/L', '', '']],
      qs: [
        { q: 'Dijagnoza?', o: ['HELLP sindrom', 'Akutna masna jetra trudnoće', 'Virusni hepatitis', 'Gestacijska trombocitopenija'], e: 'Hemoliza (LDH ↑, haptoglobin nemerljiv), povišeni enzimi jetre, trombociti < 100, uz hipertenziju i proteinuriju.' },
        { q: 'Šta je razlikuje od akutne masne jetre trudnoće?', o: ['Normalna glukoza i fibrinogen – sintetska funkcija jetre je očuvana', 'Visina AST', 'Proteinurija', 'Bol u stomaku'], e: 'Kod akutne masne jetre dominira otkazivanje jetre: hipoglikemija, nizak fibrinogen, produžen PT, visok amonijak.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['TSH 0,15 mIU/L u 9. nedelji uz negativan TRAb i bez simptoma zahteva tireostatike.', false, 'Fiziološki efekat hCG.'],
      ['ALP 280 U/L u 36. nedelji uz normalan GGT može biti normalan nalaz.', true, 'Placentni izoenzim.'],
      ['Kreatinin 95 µmol/L u trudnoći je normalan.', false, 'GFR raste ~50 %, kreatinin je normalno niži (~35–70); > 80–90 je sumnjiv.'],
      ['Žena koja je pre 5 godina lečena radiojodom zbog Grejvsa treba da izmeri TRAb u trudnoći.', true, 'Antitela mogu perzistirati i stimulisati štitastu fetusa.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Euthyrox; hipotireoza i tireotoksikoza; gestacijski dijabetes; trombociti i koagulacija.', to: ['l_lt4', 'l_hipot', 'l_tirtox', 'l_dm', 'l_plt', 'l_koag'] },
    { k: 'sum', pts: ['hCG ↑ → TSH ↓ u 1. trimestru; estrogen → TBG ↑ → ukupni T4 ↑; fT4 – trimestarski opsezi.', 'Euthyrox: +25–30 % odmah, TSH < 2,5, kontrola na 4 nedelje.', 'Grejvs: TRAb rano i u 18.–22. nedelji; PTU u 1. trimestru.', 'Fiziološki: Hb, albumin, kreatinin ↓; fibrinogen, D-dimer, ALP, lipidi, prolaktin ↑.', 'Preeklampsija: proteinurija, PLT ↓, kreatinin ↑, ALT ↑; sFlt-1/PlGF.', 'HELLP: hemoliza + enzimi + PLT; akutna masna jetra: hipoglikemija + koagulopatija.'] },
  ],
  test: [
    { q: 'Zašto TSH pada u prvom trimestru?', o: ['hCG stimuliše TSH-receptor', 'Estrogen koči hipofizu', 'Zbog manjka joda', 'Zbog TBG'], e: 'Strukturna sličnost hCG i TSH.' },
    { q: 'Ukupni T4 u trudnoći raste jer:', o: ['Estrogen povećava TBG', 'Štitasta je hiperaktivna', 'Pada albumin', 'Placenta pravi T4'], e: 'Više vezujućeg proteina.' },
    { q: 'D-dimer u trećem trimestru:', o: ['Fiziološki povišen – standardna granica ne isključuje trombozu', 'Uvek normalan', 'Uvek znači emboliju', 'Snižen'], e: 'Raste kroz trudnoću.' },
    { q: 'Trombociti 70, LDH 900, AST 300 u 35. nedelji:', o: ['HELLP', 'Gestacijska trombocitopenija', 'Normalno', 'Manjak folata'], e: 'Hemoliza, enzimi, trombociti.' },
    { q: 'Hipoglikemija, produžen PT, nizak fibrinogen u 36. nedelji:', o: ['Akutna masna jetra trudnoće', 'HELLP', 'Preeklampsija bez komplikacija', 'Gestacijski dijabetes'], e: 'Otkazivanje sintetske funkcije jetre.' },
  ],
});

/* ================= 3. KOST I VITAMIN D ================= */
const SVG_VITD = `<svg viewBox="0 0 330 250" role="img" aria-label="Vitamin D, PTH i FGF23">${MK('mvd')}
<rect x="6" y="8" width="96" height="46" rx="10" class="bxW"/><text x="54" y="27" text-anchor="middle" class="b">Koža (UVB)</text><text x="54" y="43" text-anchor="middle" class="sm">+ hrana</text>
<rect x="117" y="8" width="96" height="46" rx="10" class="bx"/><text x="165" y="27" text-anchor="middle" class="b">Jetra</text><text x="165" y="43" text-anchor="middle" class="sm">→ 25(OH)D</text>
<rect x="228" y="8" width="96" height="46" rx="10" class="bxA"/><text x="276" y="27" text-anchor="middle" class="b">Bubreg</text><text x="276" y="43" text-anchor="middle" class="sm">→ 1,25(OH)₂D</text>
<path d="M102 31H115" class="lnA" marker-end="url(#mvd)"/><path d="M213 31H226" class="lnA" marker-end="url(#mvd)"/>
<rect x="117" y="80" width="96" height="46" rx="10" class="bxB"/><text x="165" y="99" text-anchor="middle" class="b">PTH</text><text x="165" y="115" text-anchor="middle" class="sm">pojačava 1α</text>
<rect x="228" y="80" width="96" height="46" rx="10" class="bxB"/><text x="276" y="99" text-anchor="middle" class="b">FGF23 (kost)</text><text x="276" y="115" text-anchor="middle" class="sm">koči 1α, izbacuje P</text>
<path d="M213 98L240 56" class="lnB" marker-end="url(#mvd)"/><path d="M276 80V56" class="lnB" marker-end="url(#mvd)"/>
<rect x="6" y="160" width="100" height="80" rx="10" class="bx"/><text x="56" y="180" text-anchor="middle" class="b">Crevo</text><text x="56" y="196" text-anchor="middle" class="sm">upija Ca i P</text><text x="56" y="212" text-anchor="middle" class="sm">(bez vit. D samo</text><text x="56" y="226" text-anchor="middle" class="sm">10–15 % Ca)</text>
<rect x="115" y="160" width="100" height="80" rx="10" class="bx"/><text x="165" y="180" text-anchor="middle" class="b">Kost</text><text x="165" y="196" text-anchor="middle" class="sm">mineralizacija</text><text x="165" y="212" text-anchor="middle" class="sm">osteoblast (ALP, P1NP)</text><text x="165" y="226" text-anchor="middle" class="sm">osteoklast (CTX)</text>
<rect x="224" y="160" width="100" height="80" rx="10" class="bx"/><text x="274" y="180" text-anchor="middle" class="b">Bubreg</text><text x="274" y="196" text-anchor="middle" class="sm">vraća Ca (PTH)</text><text x="274" y="212" text-anchor="middle" class="sm">izbacuje P</text><text x="274" y="226" text-anchor="middle" class="sm">(PTH, FGF23)</text>
<path d="M240 54V68H56V158" class="lnA" fill="none" marker-end="url(#mvd)"/></svg>`;
addLesson({
  id: 'l_kost', m: 'endo', ic: '🦴', min: 22,
  t: 'Kost i vitamin D: osteomalacija, osteoporoza, markeri koštanog prometa',
  d: 'Put vitamina D, PTH i FGF23; osteomalacija i rahitis; osteoporoza i sekundarni uzroci; CTX i P1NP; Pedžetova bolest; hipofosfatazija; trovanje vitaminom D',
  uvod: 'Kost se stalno razgrađuje (osteoklasti) i gradi (osteoblasti) – oko 10 % skeleta se obnovi svake godine. Laboratorija ne meri gustinu kosti (za to je denzitometrija), ali otkriva <b>zašto</b> je kost slaba: manjak vitamina D, hiperparatireoidizam, bolesti creva i bubrega, lekovi – i pokazuje da li terapija deluje.',
  pre: ['l_ca'],
  cilj: ['objasniš sintezu vitamina D i regulaciju preko PTH i FGF23', 'razlikuješ osteomalaciju od osteoporoze u laboratoriji', 'znaš koje analize traže sekundarne uzroke osteoporoze', 'pravilno uzimaš i tumačiš CTX i P1NP', 'prepoznaš Pedžetovu bolest, hipofosfataziju i trovanje vitaminom D'],
  rel: ['l_ca', 'l_elvez', 'l_lt4', 'l_hipog'],
  steps: [
    { k: 't', h: 'Vitamin D: od kože do creva', b: [
      ['Koža pod UVB zračenjem pravi vitamin D3; jetra ga pretvara u <b>25(OH)D</b> – oblik koji se meri (zalihe, poluživot 2–3 nedelje).', 'Bubreg (enzim 1α-hidroksilaza) pravi aktivni <b>1,25(OH)₂D</b> (kalcitriol) – pod kontrolom <b>PTH</b> (pojačava) i <b>FGF23</b> (koči). Kalcitriol pojačava upijanje kalcijuma i fosfata u crevu.', '<b>FGF23</b> luče osteociti kada ima previše fosfata: izbacuje fosfat urinom i koči kalcitriol. Visok je kod HBB (rano), tumora koji luče FGF23 (onkogena osteomalacija), posle nekih IV preparata gvožđa (ferikarboksimaltoza → hipofosfatemija).'],
      '<table class="mini"><tr><th>25(OH)D (nmol/L)</th><th>Tumačenje (orijentaciono)</th></tr><tr><td>&lt; 25–30</td><td>manjak – rizik osteomalacije/rahitisa</td></tr><tr><td>30–50</td><td>nedovoljno za neke osobe</td></tr><tr><td>50–125</td><td>dovoljno</td></tr><tr><td>&gt; 250–375</td><td>rizik toksičnosti (hiperkalcemija)</td></tr></table>'],
      v: SVG_VITD,
      key: 'Meri se 25(OH)D. PTH pojačava, FGF23 koči aktivaciju vitamina D.' },
    { k: 't', h: 'Osteomalacija: kost koja se ne mineralizuje', b: [
      'Kod osteomalacije (kod dece – rahitis) matriks kosti se stvara, ali se ne „zacementira” mineralom – zbog manjka vitamina D ili fosfata. Kost je meka, boli, lomi se (pseudofrakture).',
      ['<b>Manjak vitamina D</b>: 25(OH)D ↓↓, Ca nizak ili normalan, <b>fosfat ↓</b>, <b>PTH ↑</b> (sekundarni HPT), <b>ALP ↑</b> (osteoblasti rade, ali uzalud), kalcijum u urinu nizak.', '<b>Hipofosfatemijska osteomalacija</b> (FGF23 ↑ – tumor, nasledna, IV gvožđe): fosfat ↓↓, izbacivanje fosfata urinom visoko, 1,25(OH)₂D neprimereno nizak, Ca i PTH obično normalni.', '<b>Osteoporoza</b>, za razliku od toga, ima <b>normalne</b> Ca, P, ALP i PTH – kost je normalna, samo je ima premalo.'] ],
      key: 'Osteomalacija: ALP ↑, P ↓, PTH ↑, 25(OH)D ↓. Osteoporoza: rutinske analize normalne.' },
    { k: 't', h: 'Osteoporoza: šta laboratorija traži', b: [
      'Kod svake osteoporoze, a naročito kod muškaraca, mladih žena, preloma uz malu gustinu i kada terapija ne deluje, traže se <b>sekundarni uzroci</b>:',
      '<table class="mini"><tr><th>Analiza</th><th>Traži</th></tr><tr><td>Ca, P, ALP, albumin, kreatinin</td><td>HPT, osteomalacija, HBB</td></tr><tr><td>PTH, 25(OH)D</td><td>primarni/sekundarni HPT, manjak vitamina D</td></tr><tr><td>TSH</td><td>hipertireoza, prevelika doza Euthyroxa</td></tr><tr><td>KKS, SE, elektroforeza proteina, slobodni laki lanci</td><td>mijelom (osteolize!)</td></tr><tr><td>tTG-IgA</td><td>celijakija (malapsorpcija Ca i vitamina D)</td></tr><tr><td>testosteron (muškarci), estradiol/FSH</td><td>hipogonadizam</td></tr><tr><td>kalcijum u 24-h urinu</td><td>hiperkalciurija</td></tr><tr><td>kortizol (deksametazonski test)</td><td>Kušing</td></tr><tr><td>feritin, saturacija</td><td>hemohromatoza</td></tr></table>',
      'Lekovi koji gube kost: kortikosteroidi (najčešći!), inhibitori aromataze, androgena deprivacija, antiepileptici, IPP, heparin, preterana doza levotiroksina.'] },
    { k: 't', h: 'Markeri koštanog prometa: CTX i P1NP', b: [
      ['<b>CTX</b> (C-terminalni telopeptid kolagena tip I) – oslobađa se pri <b>razgradnji</b> kosti (osteoklasti).', '<b>P1NP</b> (N-terminalni propeptid prokolagena tip I) – oslobađa se pri <b>stvaranju</b> kosti (osteoblasti). Koštana ALP je takođe marker stvaranja.'],
      '<b>Preanalitika CTX je presudna</b>: ima izražen dnevni ritam (najviši ujutru) i <b>obrok ga snižava za 20–40 %</b>. Uzorak: ujutru, <b>natašte</b>, uvek u isto vreme. P1NP je stabilniji.',
      ['Primena: praćenje terapije. Posle 3–6 meseci <b>bisfosfonata</b> ili denosumaba CTX treba da padne > 30–50 % (iznad RCV) – ako ne padne: nepridržavanje, loše uzimanje (bisfosfonati se upijaju samo natašte, sa vodom!), sekundarni uzrok. Kod <b>anaboličke</b> terapije (teriparatid) P1NP raste.', 'Markeri <b>ne postavljaju dijagnozu</b> osteoporoze; visoki su i posle preloma (zarastanje, mesecima), kod HBB (CTX se izlučuje bubregom), u pubertetu.'] ],
      key: 'CTX = razgradnja (natašte, ujutru!), P1NP = izgradnja. Služe za praćenje terapije, ne za dijagnozu.' },
    { k: 't', h: 'Kada je ALP sam glavni nalaz', b: [
      ['<b>Pedžetova bolest kosti</b>: lokalno haotično pregrađivanje kosti – <b>izolovano visok ALP</b> (koštani izoenzim; GGT normalan) kod starije osobe, Ca i P normalni; bol, deformiteti, gluvoća (lobanja). Scintigrafija potvrđuje.', '<b>Hipofosfatazija</b>: nasledni manjak enzima ALP – <b>nizak ALP</b> (često previđen jer „nizak nije problem”), visok piridoksal-5-fosfat (vitamin B6) i fosfoetanolamin; prelomi, gubitak zuba, bol. Važno: bisfosfonati su tada štetni.', '<b>Nizak ALP</b> još: hipotireoza, manjak cinka i magnezijuma, pothranjenost, Vilsonova bolest, EDTA kontaminacija, posle transfuzije/kardiohirurgije.', '<b>Visok ALP fiziološki</b>: deca i adolescenti (rast – i 3–4× iznad granice za odrasle), treći trimestar (placenta), zarastanje preloma, kod osoba krvnih grupa O i B posle masnog obroka (crevni izoenzim).'] ],
      key: 'Visok ALP + normalan GGT = kost (rast, Pedžet, prelom, osteomalacija, metastaze). Nizak ALP – misli na hipofosfataziju.' },
    { k: 'case', h: 'Slučaj: bolovi u kostima i slabost posle operacije želuca', b: 'Žena 54 godine, pre 8 godina barijatrijska operacija (bajpas). Bolovi u karlici i rebrima, slabost proksimalnih mišića, teško ustaje sa stolice.',
      lab: [['Ca', '2,08', 'mmol/L', '2,15–2,55', 'l'], ['Fosfat', '0,62', 'mmol/L', '0,8–1,5', 'l'], ['ALP', '410', 'U/L', '40–130', 'h'], ['GGT', '28', 'U/L', '< 40', ''], ['PTH', '24', 'pmol/L', '1,6–6,9', 'h'], ['25(OH)D', '12', 'nmol/L', '50–125', 'l'], ['Ca u 24-h urinu', '0,8', 'mmol/dan', '2,5–7,5', 'l']],
      qs: [
        { q: 'Dijagnoza?', o: ['Osteomalacija zbog teškog manjka vitamina D (malapsorpcija) sa sekundarnim hiperparatireoidizmom', 'Primarni hiperparatireoidizam', 'Osteoporoza', 'Pedžetova bolest'], e: 'Nizak Ca i P, visok ALP (koštani – GGT normalan) i PTH, vrlo nizak 25(OH)D, nizak Ca u urinu. Kod primarnog HPT Ca bi bio visok.' },
        { q: 'Šta se očekuje posle nadoknade vitamina D i kalcijuma?', o: ['ALP prvo može još porasti (pojačana mineralizacija), pa pada za mesece; PTH se normalizuje', 'ALP odmah pada na normalu', 'PTH raste', 'Fosfat pada'], e: '„Gladna kost” uzima Ca i P; ALP se normalizuje tek za 3–6 meseci. Prati se i Ca u urinu da ne bi došlo do hiperkalciurije.' },
      ] },
    { k: 't', h: 'Trovanje vitaminom D i drugi uzroci visokog kalcitriola', b: [
      ['<b>Trovanje vitaminom D</b> (najčešće greška u dozi suplementa, velike „udarne” doze): 25(OH)D <b>> 375 nmol/L</b>, <b>hiperkalcemija</b> sa <b>suprimiranim PTH</b>, hiperkalciurija, AKI. Pošto se vitamin D skladišti u masti, hiperkalcemija može trajati nedeljama.', '<b>Granulomske bolesti</b> (sarkoidoza, tuberkuloza, limfomi): makrofagi imaju svoju 1α-hidroksilazu koju PTH ne kontroliše → <b>1,25(OH)₂D visok</b> uz normalan ili nizak 25(OH)D, hiperkalcemija, PTH suprimiran. Ovo je jedina česta situacija u kojoj ima smisla meriti 1,25(OH)₂D.'] ],
      key: 'Hiperkalcemija + nizak PTH: 25(OH)D vrlo visok → trovanje; 1,25(OH)₂D visok uz normalan 25(OH)D → granulomi.' },
    { k: 'tf', h: 'Proveri', items: [
      ['CTX se može vaditi posle doručka.', false, 'Obrok ga snižava 20–40 % – uvek natašte, ujutru.'],
      ['Osteoporoza tipično ima povišen ALP.', false, 'Rutinske analize su normalne; visok ALP traži drugi uzrok.'],
      ['Nizak ALP kod odrasle osobe sa prelomima treba da navede na hipofosfataziju.', true, 'Retka, ali važna dijagnoza – bisfosfonati su kontraindikovani.'],
      ['Za procenu statusa vitamina D meri se 1,25(OH)₂D.', false, 'Meri se 25(OH)D; kalcitriol je često normalan i kod teškog manjka.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Kalcijum i PTH; Euthyrox (preterana doza i kost); muški hipogonadizam; elektroliti.', to: ['l_ca', 'l_lt4', 'l_hipog', 'l_elvez'] },
    { k: 'sum', pts: ['25(OH)D = zalihe; PTH pojačava, FGF23 koči aktivaciju; FGF23 izbacuje fosfat.', 'Osteomalacija: ALP ↑, P ↓, PTH ↑, 25(OH)D ↓; osteoporoza: rutina normalna.', 'Sekundarni uzroci osteoporoze: PTH, vit. D, TSH, mijelom, celijakija, hipogonadizam, Kušing, kortikosteroidi.', 'CTX (razgradnja) natašte ujutru; P1NP (izgradnja); pad CTX > 30–50 % = terapija deluje.', 'Izolovan visok ALP + normalan GGT = kost (Pedžet, rast); nizak ALP – hipofosfatazija.', 'Trovanje vit. D: 25(OH)D > 375 + Ca ↑ + PTH ↓; granulomi: 1,25(OH)₂D ↑.'] },
  ],
  test: [
    { q: 'Marker razgradnje kosti:', o: ['CTX', 'P1NP', 'Koštana ALP', 'Osteokalcin u svim slučajevima'], e: 'C-telopeptid kolagena.' },
    { q: 'Osteomalacija zbog manjka vitamina D:', o: ['ALP ↑, P ↓, PTH ↑', 'ALP N, P N, PTH N', 'Ca ↑, PTH ↓', 'ALP ↓'], e: 'Sekundarni hiperparatireoidizam.' },
    { q: 'Izolovano visok ALP, GGT normalan, starija osoba, bol u butnoj kosti:', o: ['Pedžetova bolest kosti', 'Holestaza', 'Hipofosfatazija', 'Osteoporoza'], e: 'Koštani izoenzim.' },
    { q: 'Hiperkalcemija, PTH nizak, 1,25(OH)₂D visok, 25(OH)D normalan:', o: ['Granulomska bolest (sarkoidoza)', 'Trovanje vitaminom D', 'Primarni HPT', 'Hipoparatireoidizam'], e: 'Makrofagi aktiviraju vitamin D bez kontrole.' },
    { q: 'Posle 6 meseci alendronata CTX nije pao:', o: ['Proveriti način uzimanja (natašte, sa vodom) i sekundarne uzroke', 'Terapija odlično deluje', 'Povećati vitamin D na 50 000 dnevno', 'Ništa'], e: 'Bisfosfonati se upijaju < 1 % i samo natašte.' },
  ],
});

/* ================= 4. MUŠKI HIPOGONADIZAM ================= */
addLesson({
  id: 'l_hipog', m: 'endo', ic: '♂️', min: 18,
  t: 'Muški hipogonadizam: testosteron, SHBG, LH',
  d: 'Kako i kada meriti testosteron, slobodni testosteron i SHBG, primarni i sekundarni hipogonadizam, gojaznost, opioidi, anabolički steroidi, praćenje terapije (hematokrit, PSA)',
  uvod: 'Nizak testosteron je čest nalaz – ali često <b>lažno</b>: izmeren popodne, posle obroka, tokom bolesti, ili kod gojaznog muškarca sa niskim SHBG-om. Pre nego što se postavi dijagnoza, broj mora biti pravilno izmeren, ponovljen i protumačen zajedno sa LH i FSH.',
  pre: ['l_osa', 'l_hipof'],
  cilj: ['pravilno uzorkuješ i ponoviš testosteron', 'tumačiš SHBG i slobodni testosteron', 'razlikuješ primarni i sekundarni hipogonadizam', 'prepoznaš efekte anaboličkih steroida i opioida', 'pratiš terapiju testosteronom'],
  rel: ['l_hipof', 'l_prl', 'l_kost', 'l_ir'],
  steps: [
    { k: 't', h: 'Kako pravilno meriti testosteron', b: [
      ['<b>Ujutru (7–11 h), natašte</b> – testosteron ima dnevni ritam (kod mladih ujutru i do 30 % viši), a obrok sa glukozom ga prolazno snižava.', '<b>Dva merenja</b> u različitim danima – postoji velika varijacija iz dana u dan.', '<b>Ne tokom akutne bolesti</b>, posle operacije, tokom gladovanja ili intenzivnog treninga – sve to prolazno gasi osovinu.', 'Metoda: imunotestovi su netačni na niskim vrednostima (žene, deca, kastracija) – tu je bolja masena spektrometrija.'],
      'Orijentaciono: ukupni testosteron < ~8–9 nmol/L uz simptome (smanjen libido, slabe jutarnje erekcije, umor, gubitak mišića, anemija, osteoporoza) govori za hipogonadizam; 8–12 nmol/L je siva zona – tada pomaže slobodni testosteron.'],
      key: 'Testosteron: ujutru, natašte, dva puta, ne tokom bolesti.' },
    { k: 't', h: 'SHBG: zašto ukupni testosteron nekad laže', b: [
      'U krvi je ~98 % testosterona vezano: čvrsto za <b>SHBG</b> (globulin koji vezuje polne hormone) i slabo za albumin. Biološki dostupni su slobodni i albuminski deo.',
      '<table class="mini"><tr><th>SHBG nizak → ukupni T lažno nizak</th><th>SHBG visok → ukupni T lažno normalan</th></tr><tr><td>gojaznost, insulinska rezistencija, DM tip 2, hipotireoza, nefrotski sindrom, glukokortikoidi, androgeni</td><td>starenje, hipertireoza (i previše Euthyroxa), ciroza, HIV, antiepileptici, estrogen</td></tr></table>',
      'Kod gojaznog muškarca ukupni T 9 nmol/L može značiti <b>normalan slobodni testosteron</b> (nizak SHBG). Kod starijeg muškarca sa visokim SHBG ukupni T 14 može kriti <b>nizak slobodni</b>. Slobodni testosteron se računa (Vermeulenova formula iz ukupnog T, SHBG i albumina) – direktni „analogni” testovi za slobodni T su nepouzdani.'],
      key: 'Uvek ukupni T + SHBG (+ izračunati slobodni T) u sivoj zoni.' },
    { k: 't', h: 'Primarni ili sekundarni', b: [
      '<table class="mini"><tr><th></th><th>Primarni (testis)</th><th>Sekundarni (hipofiza/hipotalamus)</th></tr><tr><td>Testosteron</td><td>↓</td><td>↓</td></tr><tr><td>LH, FSH</td><td>↑↑</td><td>↓ ili „normalni”</td></tr><tr><td>Uzroci</td><td>Klinefelter (47,XXY – najčešći genetski), zaušci, hemoterapija, zračenje, trauma, kriptorhizam</td><td>gojaznost, DM tip 2, opioidi, anabolički steroidi, hiperprolaktinemija, tumor hipofize, hemohromatoza, teška bolest, gladovanje</td></tr><tr><td>Dalje</td><td>kariotip</td><td>prolaktin, feritin/saturacija, ostale osovine (kortizol, TSH/fT4), MR hipofize ako je T vrlo nizak (&lt; 5) ili ima drugih znakova</td></tr></table>',
      '<b>Funkcionalni</b> sekundarni hipogonadizam (gojaznost, DM, opioidi, bolest) je najčešći – leči se uzrok: gubitak težine od 10 % može podići testosteron za nekoliko nmol/L.'] },
    { k: 'case', h: 'Slučaj: mladić iz teretane', b: 'Muškarac 27 godina, vrlo mišićav, želi dete, godinu dana bez trudnoće partnerke. Akne na leđima, uvećane dojke.',
      lab: [['Testosteron', '48', 'nmol/L', '8,6–29', 'h'], ['LH', '< 0,2', 'IU/L', '1,7–8,6', 'l'], ['FSH', '< 0,3', 'IU/L', '1,5–12', 'l'], ['Hct', '0,54', '', '0,40–0,50', 'h'], ['HDL', '0,6', 'mmol/L', '> 1,0', 'l'], ['ALT', '88', 'U/L', '< 45', 'h'], ['Estradiol', '310', 'pmol/L', '< 150', 'h']],
      qs: [
        { q: 'Tumačenje?', o: ['Egzogeni androgeni (anabolički steroidi) – gase LH i FSH, a time i stvaranje spermatozoida', 'Primarni hipogonadizam', 'Tumor testisa koji luči testosteron', 'Normalan nalaz sportiste'], e: 'Visok testosteron uz potpuno ugašene LH/FSH znači spoljni izvor. Bez FSH i lokalnog testosterona u testisu spermatogeneza staje (neplodnost). Višak se aromatizuje u estradiol (ginekomastija). Hct ↑, HDL ↓↓, ALT ↑ – tipični efekti.' },
        { q: 'Šta se dešava posle prekida?', o: ['Mesecima nizak testosteron (osovina se sporo budi) – „post-ciklus” hipogonadizam; plodnost se obično vraća za 6–18 meseci', 'Odmah normalan testosteron', 'Trajna neplodnost uvek', 'Hipertireoza'], e: 'Testosteron se ne sme davati za lečenje neplodnosti – on dodatno gasi spermatogenezu.' },
      ] },
    { k: 't', h: 'Praćenje terapije testosteronom', b: [
      ['<b>Hematokrit</b>: testosteron stimuliše eritropoezu (i koči hepcidin) – Hct > 0,54 → smanjiti dozu ili pauzirati (rizik tromboza). Kontrola na 3–6 meseci, pa godišnje.', '<b>PSA</b> i pregled prostate pre početka (kod > 40–50 god.) i posle 3–12 meseci; porast PSA > 1,4 µg/L godišnje ili > 4 traži urologa.', '<b>Testosteron</b>: kod injekcija – na sredini intervala ili pred sledeću dozu; kod gelova – 2–4 h posle nanošenja (pazi na kontaminaciju kože na mestu vađenja!). Cilj: sredina referentnog opsega.', 'Lipidi, glukoza, krvni pritisak; gustina kosti kod osteoporoze.', 'Kontraindikacije: želja za decom (koristi se hCG/FSH umesto testosterona), karcinom prostate ili dojke, Hct > 0,50 pre početka, nelečena apneja u snu.'] ],
      key: 'Testosteron terapija: Hct (< 0,54), PSA, testosteron u pravom trenutku. Nikad za neplodnost.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Testosteron izmeren u 16 h posle ručka može biti lažno nizak.', true, 'Dnevni ritam i obrok ga snižavaju.'],
      ['Gojazan muškarac sa ukupnim T 9 nmol/L i niskim SHBG sigurno ima hipogonadizam.', false, 'Nizak SHBG snižava ukupni T; slobodni može biti normalan.'],
      ['Visok LH uz nizak testosteron znači problem u testisu.', true, 'Primarni hipogonadizam.'],
      ['Opioidi mogu izazvati sekundarni hipogonadizam.', true, 'Koče GnRH.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Hipofiza; prolaktin (makroprolaktinom kod muškaraca); kost; insulinska rezistencija i SHBG.', to: ['l_hipof', 'l_prl', 'l_kost', 'l_ir'] },
    { k: 'sum', pts: ['Testosteron: ujutru, natašte, 2 puta, ne u bolesti; siva zona 8–12 nmol/L.', 'SHBG: nizak (gojaznost, DM, hipotireoza) → ukupni T lažno nizak; visok (starost, hipertireoza) → lažno normalan.', 'LH/FSH ↑ = testis (Klinefelter); ↓/N = hipofiza/funkcionalno → prolaktin, feritin, druge osovine.', 'Anabolički steroidi: T ↑, LH/FSH ↓↓, Hct ↑, HDL ↓, neplodnost.', 'Terapija: Hct < 0,54, PSA, testosteron u pravom trenutku.'] },
  ],
  test: [
    { q: 'Najbolje vreme za testosteron:', o: ['Ujutru natašte', 'Uveče', 'Posle obroka', 'Bilo kada'], e: 'Dnevni ritam i efekat obroka.' },
    { q: 'Testosteron nizak, LH i FSH visoki, visok rast, male tvrde testise:', o: ['Klinefelterov sindrom', 'Prolaktinom', 'Gojaznost', 'Anabolički steroidi'], e: 'Primarni hipogonadizam – kariotip 47,XXY.' },
    { q: 'Hct 0,56 na terapiji testosteronom:', o: ['Smanjiti dozu ili pauzirati', 'Povećati dozu', 'Nastaviti bez promene', 'Dodati gvožđe'], e: 'Rizik tromboze.' },
    { q: 'SHBG je visok kod:', o: ['Hipertireoze i ciroze', 'Gojaznosti', 'DM tip 2', 'Hipotireoze'], e: 'Tireoidni hormoni i estrogen podižu SHBG.' },
  ],
});

/* raspored i veze */
(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id), l = LES.splice(i, 1)[0]; LES.splice(LES.findIndex((x) => x.id === after) + 1, 0, l); };
  mv('l_lt4', 'l_hipot'); mv('l_trud', 'l_stitvez'); mv('l_kost', 'l_steroid'); mv('l_hipog', 'l_prl');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); if (l.rel) to.forEach((t) => { if (!l.rel.includes(t)) l.rel.push(t); }); };
  add('l_hipot', ['l_lt4', 'l_trud']); add('l_stfiz', ['l_lt4']); add('l_ca', ['l_kost']); add('l_prl', ['l_hipog']);
})();
