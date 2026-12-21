/* Lekcija 1: logika endokrinih osa – temelj za sve ostale lekcije */
'use strict';
const SVG_OSA = `<svg viewBox="0 0 320 320" role="img" aria-label="Hormonska osa sa negativnom povratnom spregom">
<defs><marker id="ma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker>
<marker id="mb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--bad)"/></marker></defs>
<rect x="40" y="8" width="170" height="44" rx="12" class="bxA"/><text x="125" y="27" text-anchor="middle" class="b">Hipotalamus</text><text x="125" y="43" text-anchor="middle" class="sm">TRH · CRH · GnRH</text>
<rect x="40" y="88" width="170" height="44" rx="12" class="bxA"/><text x="125" y="107" text-anchor="middle" class="b">Hipofiza</text><text x="125" y="123" text-anchor="middle" class="sm">TSH · ACTH · LH/FSH</text>
<rect x="40" y="168" width="170" height="44" rx="12" class="bx"/><text x="125" y="187" text-anchor="middle" class="b">Periferna žlezda</text><text x="125" y="203" text-anchor="middle" class="sm">štitasta · nadbubreg · gonade</text>
<rect x="40" y="246" width="170" height="44" rx="12" class="bxW"/><text x="125" y="265" text-anchor="middle" class="b">Hormon u krvi</text><text x="125" y="281" text-anchor="middle" class="sm">T4/T3 · kortizol · polni</text>
<path d="M125 52V86M125 132V166M125 212V244" class="lnA" marker-end="url(#ma)"/>
<path d="M210 268H268V110H214" class="lnB" marker-end="url(#mb)"/><path d="M268 110V30H214" class="lnB" marker-end="url(#mb)"/>
<text x="276" y="170" class="tB">−</text><text x="276" y="72" class="tB">−</text>
<text x="316" y="312" text-anchor="end" class="sm" style="fill:var(--bad)">- - - negativna povratna sprega</text>
<text x="132" y="74" class="sm">+</text><text x="132" y="154" class="sm">+</text></svg>`;

const SVG_2X2 = `<svg viewBox="0 0 320 250" role="img" aria-label="Četiri kombinacije tropnog i perifernog hormona">
<text x="170" y="16" text-anchor="middle" class="b">Periferni hormon</text>
<text x="118" y="36" text-anchor="middle" class="sm">NIZAK</text><text x="244" y="36" text-anchor="middle" class="sm">VISOK</text>
<text x="14" y="140" transform="rotate(-90 14 140)" text-anchor="middle" class="b">Tropni hormon (hipofiza)</text>
<text x="40" y="90" text-anchor="middle" class="sm">VISOK</text><text x="40" y="190" text-anchor="middle" class="sm">NIZAK</text>
<rect x="58" y="44" width="120" height="94" rx="10" class="bxB"/><text x="118" y="74" text-anchor="middle" class="b">PRIMARNI</text><text x="118" y="90" text-anchor="middle" class="b">manjak</text><text x="118" y="110" text-anchor="middle" class="sm">žlezda ne radi,</text><text x="118" y="124" text-anchor="middle" class="sm">hipofiza „viče”</text>
<rect x="184" y="44" width="120" height="94" rx="10" class="bxW"/><text x="244" y="74" text-anchor="middle" class="b">CENTRALNI</text><text x="244" y="90" text-anchor="middle" class="b">višak</text><text x="244" y="110" text-anchor="middle" class="sm">tumor hipofize ili</text><text x="244" y="124" text-anchor="middle" class="sm">rezistencija na hormon</text>
<rect x="58" y="144" width="120" height="94" rx="10" class="bxW"/><text x="118" y="174" text-anchor="middle" class="b">CENTRALNI</text><text x="118" y="190" text-anchor="middle" class="b">manjak</text><text x="118" y="210" text-anchor="middle" class="sm">hipofiza ćuti,</text><text x="118" y="224" text-anchor="middle" class="sm">žlezda nema signal</text>
<rect x="184" y="144" width="120" height="94" rx="10" class="bxB"/><text x="244" y="174" text-anchor="middle" class="b">PRIMARNI</text><text x="244" y="190" text-anchor="middle" class="b">višak</text><text x="244" y="210" text-anchor="middle" class="sm">žlezda autonomna,</text><text x="244" y="224" text-anchor="middle" class="sm">hipofiza utišana</text></svg>`;

const SVG_LOGLIN = `<svg viewBox="0 0 320 210" role="img" aria-label="Log-linearni odnos fT4 i TSH">
<path d="M48 18V176H306" class="ln"/>
<text x="10" y="100" transform="rotate(-90 14 100)" class="sm">TSH (log skala)</text><text x="200" y="200" class="sm">fT4 (linearno)</text>
<text x="44" y="30" text-anchor="end" class="sm">100</text><text x="44" y="70" text-anchor="end" class="sm">10</text><text x="44" y="110" text-anchor="end" class="sm">1</text><text x="44" y="150" text-anchor="end" class="sm">0,1</text>
<rect x="138" y="20" width="70" height="156" style="fill:var(--ok-soft)"/><text x="173" y="190" text-anchor="middle" class="sm">ref. fT4</text>
<path d="M60 26L300 170" class="lnA"/>
<circle cx="150" cy="80" r="4" style="fill:var(--accent)"/><circle cx="196" cy="108" r="4" style="fill:var(--accent)"/>
<text x="210" y="60" class="sm">mali pomak fT4</text><text x="210" y="74" class="sm">unutar normale…</text><text x="210" y="134" class="sm">…= višestruka</text><text x="210" y="148" class="sm">promena TSH</text></svg>`;

addLesson({
  id: 'l_osa', m: 'endo', ic: '🧭', min: 18,
  t: 'Logika endokrinih osa',
  d: 'Povratna sprega, primarno ili centralno, dinamički testovi – ključ za čitanje svih hormona',
  uvod: 'Ovo je „gramatika” endokrinologije. Ko razume osu, ne mora da pamti stotine kombinacija nalaza – može da ih izvede. Sve naredne lekcije (štitasta, nadbubreg, PCOS) koriste ovaj isti način razmišljanja.',
  cilj: ['nacrtaš osu hipotalamus–hipofiza–žlezda i objasniš povratnu spregu', 'iz para „tropni + periferni hormon” zaključiš da li je problem primaran ili centralan', 'objasniš zašto je TSH osetljiviji od fT4', 'izabereš stimulacioni ili supresioni test po logici', 'prepoznaš kada nalaz nije biologija nego analitička zamka'],
  rel: ['l_stfiz', 'l_kort'],
  steps: [
    { k: 't', h: 'Tri sprata jedne zgrade', b: [
      'Većina hormona ne nastaje „sama od sebe”. Postoji lanac komande od tri sprata:',
      ['<b>Hipotalamus</b> (u mozgu) – oslobađa „releasing” hormone: TRH, CRH, GnRH.', '<b>Hipofiza</b> – na taj signal luči <b>tropne</b> hormone: TSH, ACTH, LH i FSH. „Tropni” znači da im je posao da teraju drugu žlezdu.', '<b>Periferna žlezda</b> – štitasta, kora nadbubrega, jajnici/testisi – proizvodi hormon koji zaista deluje na tkiva: T4/T3, kortizol, estradiol/testosteron.'],
      'Hormon iz periferije se vraća krvlju do hipofize i hipotalamusa i <b>koči</b> ih. To je <b>negativna povratna sprega</b>.'],
      v: SVG_OSA,
      key: 'Periferni hormon koči sopstvenu komandu. Kada ga je malo – kočnica popušta i tropni hormon raste; kada ga je mnogo – tropni hormon pada.' },
    { k: 't', h: 'Termostat u stanu', b: [
      'Zamisli termostat. Hipofiza je termostat, žlezda je radijator, hormon je temperatura u sobi.',
      ['Soba je hladna (malo hormona) → termostat pojačava signal (TSH/ACTH raste).', 'Soba je pretopla (mnogo hormona) → termostat gasi signal (TSH/ACTH pada skoro na nulu).'],
      'Najvažnija posledica: <b>termostat je osetljiviji od sobe</b>. Pre nego što ti osetiš da je hladno, termostat je već pojačao grejanje. Isto tako TSH reaguje pre nego što fT4 izađe iz referentnog opsega.'],
      tip: 'Kad god vidiš dva hormona iste ose, pitaj se: „Da li se termostat ponaša logično u odnosu na temperaturu?” Ako da – problem je u radijatoru (žlezdi). Ako ne – problem je u termostatu (hipofizi).' },
    { k: 'q', h: 'Proveri logiku', q: 'Štitasta žlezda je oštećena i proizvodi premalo T4. Šta očekuješ za TSH?',
      o: ['TSH raste, jer je kočnica (T4) oslabila', 'TSH pada, jer žlezda ne radi', 'TSH ostaje isti, jer hipofiza je zdrava', 'TSH se ne može predvideti'],
      e: 'Hipofiza je zdrava i „vidi” malo T4 → povratna sprega popušta → TSH raste. Ovo je slika <b>primarne hipotireoze</b>: tropni i periferni hormon idu u <b>suprotnim smerovima</b>.' },
    { k: 't', h: 'Pravilo smera: suprotno ili isto', b: [
      'Iz prethodnog pitanja sledi jedno od najkorisnijih pravila u celoj laboratoriji:',
      ['<b>Suprotni smerovi</b> (TSH ↑ i fT4 ↓, ili TSH ↓ i fT4 ↑) → povratna sprega radi ispravno → problem je u <b>perifernoj žlezdi</b> = <b>primarni</b> poremećaj.', '<b>Isti smer</b> (oba niska ili oba visoka) → povratna sprega „ne sluša” → problem je u <b>hipofizi/hipotalamusu</b> = <b>sekundarni (centralni)</b> poremećaj, ili retko – rezistencija tkiva na hormon.'],
      'Primarni poremećaji su daleko češći. Zato je u praksi skoro uvek prvo pitanje: „Da li je tropni hormon reagovao kako treba?”'],
      key: 'Suprotni smer = primarno (žlezda). Isti smer = centralno (hipofiza).' },
    { k: 'q', h: 'Primeni pravilo', q: 'Pacijentkinja posle porođaja sa velikim krvarenjem: fT4 nizak, TSH nizak-normalan. Gde je problem?',
      o: ['U hipofizi – centralna hipotireoza', 'U štitastoj žlezdi – primarna hipotireoza', 'Nema problema, TSH je u referentnom opsegu', 'Hipertireoza u početku'],
      e: 'fT4 je nizak, a TSH nije porastao – termostat ne reaguje. To je <b>centralna</b> hipotireoza. Krvarenje na porođaju može da izazove infarkt hipofize (Šihanov sindrom). Zapamti: <b>„normalan” TSH uz nizak fT4 nije normalan nalaz</b> – kod zdrave hipofize TSH bi bio visok.' },
    { k: 't', h: 'Mapa četiri polja', b: [
      'Sve kombinacije mogu da stanu u tabelu 2 × 2. Ova slika važi za štitastu (TSH/fT4), nadbubreg (ACTH/kortizol) i gonade (LH-FSH/estradiol-testosteron).'],
      v: SVG_2X2,
      tip: 'Primeri: TSH ↑ fT4 ↓ = Hašimoto. TSH ↓ fT4 ↑ = Grejvs. ACTH ↑ kortizol ↓ = Adisonova bolest. ACTH ↓ kortizol ↑ = tumor nadbubrega. FSH ↑ estradiol ↓ = menopauza (primarna insuficijencija jajnika).' },
    { k: 'tf', h: 'Utvrdi mapu', items: [
      ['FSH visok i estradiol nizak kod žene od 52 godine znači da je problem u hipofizi.', false, 'Suprotni smerovi → primarni problem u jajnicima. To je fiziološka menopauza: jajnici ne odgovaraju, hipofiza pojačava FSH.'],
      ['ACTH nizak i kortizol visok upućuje na izvor kortizola izvan hipofize (npr. adenom nadbubrega).', true, 'Nadbubreg proizvodi kortizol samostalno, a hipofiza je utišana povratnom spregom → ACTH-nezavisni Kušing.'],
      ['Kada su i TSH i fT4 visoki, treba prvo isključiti analitičku grešku, pa tek onda misliti na TSH-om tumor ili rezistenciju.', true, 'Ova kombinacija je retka u biologiji, a česta kod interferencija (biotin, heterofilna antitela, lekovi kao amjodaron, nepravilan unos levotiroksina).'],
    ] },
    { k: 't', h: 'Zašto je TSH osetljiviji od fT4', b: [
      'Odnos fT4 i TSH nije linearan nego <b>log-linearan</b>: kada se fT4 promeni dvostruko, TSH se promeni oko <b>sto puta</b> u suprotnom smeru.',
      'Svaka osoba ima i svoju „ličnu” zadatu vrednost fT4 (set-point), koja je uža od populacionog referentnog opsega. Zato fT4 može da padne sa 18 na 13 pmol/L – i dalje „u referenci” – a TSH već skoči na 8 mIU/L.'],
      v: SVG_LOGLIN,
      key: 'TSH je pojačavač: mala promena fT4 → velika promena TSH. Zato je TSH najbolji prvi (skrining) test za štitastu – pod uslovom da je hipofiza zdrava.' },
    { k: 'q', h: 'Subklinički poremećaj', q: 'TSH 7,8 mIU/L (ref. 0,27–4,2), fT4 14 pmol/L (ref. 12–22). Kako se ovo zove?',
      o: ['Subklinička hipotireoza', 'Centralna hipotireoza', 'Manifestna hipotireoza', 'Normalan nalaz'],
      e: '„Subklinički” znači: periferni hormon je još u referentnom opsegu, ali je tropni hormon već van njega. To je upravo posledica log-linearnog odnosa – hipofiza je „primetila” pad fT4 pre laboratorijskog referentnog opsega. Manifestna bi bila tek kad i fT4 padne ispod 12.' },
    { k: 't', h: 'Hormoni imaju ritam: vreme uzorkovanja je deo nalaza', b: [
      'Mnogi hormoni se ne luče ravnomerno:',
      ['<b>Kortizol i ACTH</b> – najviši oko 6–8 h ujutru, najniži oko ponoći. Isti broj znači različito u 8 h i u 22 h.', '<b>TSH</b> – blago viši noću i rano ujutru; razlike su male, ali postoje.', '<b>LH</b> – luči se u pulsevima na 60–90 min; <b>prolaktin</b> raste od stresa, sna, pregleda dojki.', '<b>Testosteron kod muškaraca</b> – najviši ujutru, zato se vadi do 10 h.', '<b>Polni hormoni kod žena</b> zavise od dana ciklusa: FSH/LH/estradiol 2.–5. dan, progesteron oko 21. dana (7 dana pre menstruacije).'],
      'Nalaz bez vremena uzorkovanja (i dana ciklusa) je polovina informacije.'] },
    { k: 'q', q: 'Zašto se bazalni kortizol za procenu manjka vadi ujutru (8 h), a ne popodne?',
      o: ['Jer je ujutru fiziološki najviši – nizak jutarnji kortizol je zato najubedljiviji znak manjka', 'Jer je pacijent tada natašte, a hrana ometa metodu', 'Jer je ujutru najniži pa se lakše vidi višak', 'Zbog organizacije rada laboratorije'],
      e: 'Kada tražiš <b>manjak</b>, gledaš hormon u trenutku kada bi trebalo da bude najviši. Ako ni tada nije visok – sumnja je jaka. Kada tražiš <b>višak</b> kortizola (Kušing), logika je obrnuta: gleda se kasno uveče/noću, kada bi trebalo da bude najniži.' },
    { k: 't', h: 'Dinamički testovi: gurni i gledaj', b: [
      'Kada bazalni nalaz nije jasan, sistem se namerno „gurne” i posmatra kako reaguje. Logika je uvek ista:',
      ['<b>Sumnjaš na MANJAK → STIMULIŠI.</b> Daš tropni hormon ili podsticaj i gledaš da li žlezda može da odgovori. Primer: ACTH (Synacthen) test – zdrav nadbubreg posle 30–60 min podiže kortizol iznad granice.', '<b>Sumnjaš na VIŠAK → SUPRIMIRAJ.</b> Daš nešto što normalno gasi lučenje i gledaš da li se ugasilo. Primer: deksametazon uveče – kod zdravih jutarnji kortizol padne; kod Kušinga ne padne, jer je lučenje autonomno.'],
      'Autonomija (lučenje koje ne sluša povratnu spregu) je srž svakog tumorskog viška hormona.'],
      key: 'Manjak se dokazuje stimulacijom (ne može da poraste), višak supresijom (ne može da se ugasi).' },
    { k: 'q', q: 'Sumnja se na primarni hiperaldosteronizam. Koji tip potvrdnog testa ima smisla po ovoj logici?',
      o: ['Supresioni – opterećenje solju/fiziološkim rastvorom, pa se gleda da li aldosteron padne', 'Stimulacioni – daje se ACTH da se vidi da li aldosteron raste', 'Nijedan, dovoljan je jedan aldosteron', 'Test opterećenja glukozom'],
      e: 'Višak se dokazuje supresijom. Opterećenje natrijumom/volumenom normalno gasi renin-angiotenzin-aldosteron sistem. Ako aldosteron <b>ostane visok</b> uprkos volumenu – lučenje je autonomno.' },
    { k: 't', h: 'Vezani i slobodni hormon', b: [
      'Hormoni štitaste žlezde, kortizol i polni hormoni u krvi su većinom vezani za proteine nosače:',
      ['T4 → <b>TBG</b> (tiroksin-vezujući globulin); slobodno je samo oko 0,03 %.', 'Kortizol → <b>CBG</b> (transkortin); slobodno je oko 5–10 %.', 'Testosteron i estradiol → <b>SHBG</b>; slobodnog testosterona je 1–3 %.'],
      'Na tkivo deluje <b>samo slobodni deo</b>, i samo njega „vidi” hipofiza. Kada se promeni količina nosača, menja se ukupni hormon – a slobodni i tropni ostaju normalni.',
      'Estrogen (trudnoća, oralni kontraceptivi) povećava TBG, CBG i SHBG. Insulinska rezistencija i gojaznost smanjuju SHBG.'],
      key: 'Ukupni hormon prati nosač, slobodni hormon prati biologiju. Zato se meri fT4 a ne ukupni T4, i zato se kod žena sa PCOS računa slobodni testosteron (FAI).' },
    { k: 'q', q: 'Žena koja uzima oralne kontraceptive ima ukupni kortizol ujutru 820 nmol/L (gornja granica ~540), bez ikakvih simptoma. Najverovatnije objašnjenje?',
      o: ['Estrogen je povećao CBG, pa je porastao ukupni (vezani) kortizol', 'Kušingov sindrom', 'Adrenalna insuficijencija', 'Greška u identifikaciji uzorka'],
      e: 'Estrogen podiže CBG; više nosača → više vezanog kortizola → visok <b>ukupni</b> kortizol, a slobodni je normalan. Isto važi za trudnoću. Zato se kod žena na kontraceptivima testovi za Kušinga tumače oprezno (pa se često bira kortizol u pljuvački ili 24-h urinu).' },
    { k: 'log', h: 'Kad nalaz „nema smisla”', q: 'TSH 0,05 mIU/L, fT4 38 pmol/L, ali pacijent se oseća potpuno dobro, puls 68, nema tremor, nema gušavost. Kako razmišljaš?',
      s: ['Nalaz kaže teška tireotoksikoza, a klinika kaže eutireoza. Kada se laboratorija i pacijent ne slažu, prvo sumnjam u <b>analitiku</b>, ne u pacijenta.',
        'Pitam za suplemente: <b>biotin</b> (vitamin B7, „za kosu i nokte”) u visokim dozama ometa imunoeseje sa streptavidin-biotin sistemom. U kompetitivnim testovima (fT4, fT3) daje lažno <b>visok</b>, a u „sendvič” testovima (TSH) lažno <b>nizak</b> rezultat – tačno ovaj obrazac.',
        'Ako uzima biotin: pauza najmanje 2–3 dana (kod visokih doza i duže), pa ponoviti analize.',
        'Ako ne uzima: misli na <b>heterofilna antitela</b> ili antitela na T4; proveri na drugoj metodi/aparatu ili uz razblaženje.'],
      z: 'Laboratorija meri molekule, ne bolest. Kad nalaz i klinika ne idu zajedno – proveri lekove, suplemente, vreme uzorkovanja i metodu pre nego što postaviš dijagnozu.' },
    { k: 'case', h: 'Slučaj: „TSH je normalan, znači štitasta je dobro?”', b: 'Muškarac, 58 godina, pre 2 godine operisan adenom hipofize. Umoran je, hladno mu je, usporen. Lekar opšte prakse je uradio samo TSH i rekao da je „sve u redu”. Endokrinolog traži i fT4.',
      lab: [['TSH', '1,6', 'mIU/L', '0,27–4,2', ''], ['fT4', '8,1', 'pmol/L', '12–22', 'l'], ['Kortizol 8 h', '96', 'nmol/L', '133–537', 'l']],
      qs: [
        { q: 'Kako tumačiš par TSH/fT4?', o: ['Centralna hipotireoza: fT4 nizak, a TSH neprimereno nije porastao', 'Primarna hipotireoza', 'Eutireoza – TSH je normalan', 'Subklinička hipertireoza'], e: 'TSH „u referenci” je ovde patološki nizak <b>za ovako nizak fT4</b>. Posle operacije hipofize TSH nije pouzdan skrining – prati se fT4.' },
        { q: 'Šta znači nizak jutarnji kortizol kod ovog pacijenta?', o: ['Verovatno i centralni manjak ACTH – hipofiza ne podstiče ni nadbubreg', 'Kušingov sindrom', 'Normalno za njegove godine', 'Posledica hipotireoze, nije važno'], e: 'Ista oštećena hipofiza može da ne luči ni TSH ni ACTH (hipopituitarizam). Tumorska masa i operacija pogađaju više osa odjednom.' },
        { q: 'Šta se nadoknađuje PRVO ako postoje i hipotireoza i manjak kortizola?', o: ['Prvo kortizol (hidrokortizon), pa tek onda levotiroksin', 'Prvo levotiroksin, jer je fT4 niži', 'Oba istog dana u punoj dozi', 'Nijedan pre magnetne rezonance'], e: 'Levotiroksin ubrzava metabolizam i razgradnju kortizola. Ako se da sam, kod neprepoznatog manjka kortizola može da izazove <b>adrenalnu krizu</b>. Zato: prvo kortizol, pa tiroksin.' },
      ] },
    { k: 'veza', h: 'Gde dalje koristiš ovu logiku', b: 'Ista pravila (smer, ritam, stimulacija/supresija, nosači) primenjuješ u svakoj sledećoj lekciji. Kada naiđeš na nov hormon, postavi tri pitanja: <b>ko ga kontroliše, šta ga koči i za šta je vezan u krvi</b>.', to: ['l_stfiz', 'l_kort', 'l_pcos'] },
    { k: 'sum', pts: ['Osa: hipotalamus → hipofiza (tropni hormon) → žlezda (efektorni hormon) → negativna povratna sprega nazad.', 'Suprotni smerovi tropnog i perifernog hormona = primarni (žlezda); isti smer = centralni (hipofiza) ili rezistencija.', 'TSH je log-linearni pojačavač fT4 → najbolji skrining, ali NE posle bolesti hipofize.', 'Vreme uzorkovanja je deo rezultata (kortizol ujutru za manjak, noću za višak; dan ciklusa za polne hormone).', 'Manjak → stimulacioni test; višak → supresioni test; autonomija = ne sluša povratnu spregu.', 'Ukupni hormon prati nosač (estrogen ↑ TBG/CBG/SHBG), slobodni prati biologiju.', 'Nalaz koji se ne slaže sa klinikom → biotin, heterofilna antitela, lekovi, vreme, metoda.'] },
  ],
  test: [
    { q: 'ACTH visok, kortizol nizak. Gde je primarni problem?', o: ['U kori nadbubrega (Adisonova bolest)', 'U hipofizi', 'U hipotalamusu', 'Nema problema'], e: 'Suprotni smerovi = primarni poremećaj žlezde. Hipofiza je zdrava i pojačava ACTH.' },
    { q: 'LH i FSH niski, estradiol nizak, žena od 24 godine bez menstruacije, intenzivno trenira i ima nizak BMI. Tip poremećaja?', o: ['Centralni (hipotalamusna amenoreja)', 'Primarna insuficijencija jajnika', 'PCOS', 'Trudnoća'], e: 'Isti smer (sve nisko) = centralni. Energetski deficit i stres koče GnRH u hipotalamusu.' },
    { q: 'Koja tvrdnja o TSH je tačna?', o: ['Dvostruka promena fT4 menja TSH oko sto puta', 'TSH i fT4 su u linearnom odnosu', 'TSH je pouzdan i kod bolesti hipofize', 'TSH se ne menja dok fT4 ne izađe iz reference'], e: 'Log-linearni odnos je razlog zašto TSH ranije otkriva poremećaj – ali samo uz zdravu hipofizu.' },
    { q: 'Sumnja na manjak hormona rasta. Koji tip testa je logičan?', o: ['Stimulacioni', 'Supresioni', 'Samo bazalni nivo u bilo koje doba', 'Test opterećenja solju'], e: 'Manjak → stimulacija (npr. insulinska hipoglikemija, glukagon, makimorelin).' },
    { q: 'Zašto je kod trudnice ukupni T4 viši nego pre trudnoće?', o: ['Estrogen povećava TBG', 'Trudnoća izaziva hipertireozu', 'Bubreg slabije izlučuje T4', 'Placenta proizvodi T4'], e: 'Više TBG → više vezanog T4. Slobodni (fT4) se održava povratnom spregom; zato se meri fT4 uz trimestarske reference.' },
    { q: 'Biotin u visokoj dozi u sendvič imunoeseju (npr. TSH) najčešće daje:', o: ['Lažno nizak rezultat', 'Lažno visok rezultat', 'Nema uticaja', 'Hemolizu uzorka'], e: 'U sendvič metodi biotin blokira vezivanje kompleksa za streptavidinsku podlogu → manji signal → lažno nizak. U kompetitivnoj (fT4) obrnuto – lažno visok.' },
    { q: 'Kada tražiš VIŠAK kortizola, logično je meriti ga:', o: ['Kasno uveče/noću, kad bi fiziološki trebalo da bude najniži', 'U 8 h ujutru, kad je najviši', 'Posle obroka', 'Vreme nije bitno'], e: 'Gubitak dnevnog ritma (visok noćni kortizol) je jedan od najranijih znakova Kušinga.' },
    { q: 'Šta znači „autonomno lučenje”?', o: ['Žlezda luči hormon bez obzira na povratnu spregu, pa se ne može suprimirati', 'Žlezda luči samo noću', 'Hormon je vezan za protein', 'Hipofiza luči više tropnog hormona'], e: 'Autonomija je osnova tumorskog viška hormona i razlog zašto supresioni testovi „padaju”.' },
  ],
});
