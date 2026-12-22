/* Dopune 2: štitasta žlezda i nadbubreg – dublje tumačenje, interferencije, vežbaonica, steroidogeneza */
'use strict';
const LT = (rows) => `<table class="mini"><tr><th>Analiza</th><th>Rezultat</th><th>Ref.</th></tr>${rows.map(([n, v, r, f]) => `<tr><td>${n}</td><td><b>${v}</b>${f === 'h' ? ' ↑' : f === 'l' ? ' ↓' : ''}</td><td>${r}</td></tr>`).join('')}</table>`;

/* ---------- Mapa TSH × fT4 ---------- */
const MX = (x, y, cls, t1, t2, t3) => `<rect x="${x}" y="${y}" width="94" height="76" rx="9" class="${cls}"/><text x="${x + 47}" y="${y + 26}" text-anchor="middle" class="sm b">${t1}</text><text x="${x + 47}" y="${y + 42}" text-anchor="middle" class="sm">${t2 || ''}</text><text x="${x + 47}" y="${y + 57}" text-anchor="middle" class="sm">${t3 || ''}</text>`;
const SVG_TMX = `<svg viewBox="0 0 330 300" role="img" aria-label="Mapa TSH i fT4">
<text x="190" y="14" text-anchor="middle" class="b">fT4 →</text>
<text x="78" y="32" text-anchor="middle" class="sm b">nizak</text><text x="174" y="32" text-anchor="middle" class="sm b">normalan</text><text x="270" y="32" text-anchor="middle" class="sm b">visok</text>
<text x="14" y="82" text-anchor="middle" class="sm b" transform="rotate(-90 14 82)">TSH visok</text><text x="14" y="160" text-anchor="middle" class="sm b" transform="rotate(-90 14 160)">normalan</text><text x="14" y="240" text-anchor="middle" class="sm b" transform="rotate(-90 14 240)">TSH nizak</text>
${MX(31, 40, 'bxB', 'primarna', 'hipotireoza', '(Hašimoto)')}${MX(127, 40, 'bxW', 'subklinička', 'hipotireoza', '(ili oporavak)')}${MX(223, 40, 'bxB', 'retko: TSH-om,', 'rezistencija;', 'češće: test')}
${MX(31, 120, 'bxW', 'centralna?', 'teška bolest,', 'lekovi')}${MX(127, 120, 'bxA', 'eutireoza', '', '')}${MX(223, 120, 'bxW', 'tableta pre', 'vađenja, lekovi,', 'test')}
${MX(31, 200, 'bxB', 'centralna,', 'teška bolest,', 'oporavak')}${MX(127, 200, 'bxW', 'subklinička', 'hipertireoza', '(izmeri fT3)')}${MX(223, 200, 'bxB', 'tireotoksikoza', '(Grejvs, čvor,', 'tireoiditis)')}
<text x="170" y="294" text-anchor="middle" class="sm">Van dijagonale: hipofiza, lekovi, bolest, test</text></svg>`;

dop('l_stfiz', [
  { k: 't', h: 'Mapa: kada se TSH i fT4 ne slažu', b: [
    'U zdravoj osovini TSH i fT4 se kreću <b>suprotno</b>: kada fT4 pada, TSH raste, i obrnuto. Zato su očekivane kombinacije na dijagonali (primarna hipotireoza gore levo, tireotoksikoza dole desno). Svaki nalaz koji „ne prati pravilo” traži objašnjenje pre nego što se leči.',
    ['<b>Oba niska</b> → hipofiza ne šalje dovoljno TSH (centralna hipotireoza: tumor, operacija, zračenje, hipofizitis, Šihanov sindrom), teška akutna bolest, visoke doze kortikosteroida ili dopamina, oporavak posle tireotoksikoze (TSH ostaje zakočen nedeljama).', '<b>Oba visoka</b> → retko: TSH-om (tumor hipofize koji luči TSH), rezistencija na tireoidne hormone; mnogo češće <b>interferencija</b> u testu ili neredovno uzimanje terapije (pacijent popije više tableta pred kontrolu).', '<b>TSH normalan, fT4 visok</b> → tableta levotiroksina popijena pre vađenja krvi, amjodaron (koči pretvaranje T4 u T3), heparin (in vitro oslobađa masne kiseline koje istiskuju T4 sa proteina), antitela na T4.'],
    'Kod centralne hipotireoze <b>TSH se ne koristi za praćenje terapije</b> – doza se podešava prema fT4 (cilj gornja polovina referentnog opsega).'],
    v: SVG_TMX,
    key: 'Dijagonala = osovina radi. Van dijagonale → hipofiza, lekovi, teška bolest ili interferencija.' },
  { k: 't', h: 'Laboratorijske interferencije: kad nalaz „laže”', b: [
    'Imunohemijski testovi za TSH i fT4 koriste antitela i obeleživače. Neke supstance u uzorku mogu prevariti test, a rezultat izgleda sasvim uverljivo:',
    ['<b>Biotin</b> (vitamin B7, u preparatima za kosu i nokte, često 5–10 mg; kod nekih bolesti i do 300 mg) – kod metoda sa streptavidinom daje <b>lažno nizak TSH i lažno visok fT4 i fT3</b>, a kod TRAb lažno pozitivan nalaz → izgleda kao Grejvs! Rešenje: prekinuti biotin 2–7 dana (zavisi od doze) i ponoviti.', '<b>Heterofilna antitela</b> (antitela na mišje proteine – kontakt sa životinjama, monoklonska terapija) premošćavaju antitela reagensa → najčešće <b>lažno visok TSH</b>. Rešenje: drugi analizator, serijsko razblaženje (nelinearan pad), blokirajuće epruvete.', '<b>Makro-TSH</b> – TSH vezan za IgG, biološki neaktivan, sporo se uklanja → visok TSH uz normalan fT4 i bez simptoma. Rešenje: precipitacija PEG-om.', '<b>Antitela na T4/T3</b> i abnormalni albumin (familijarna disalbuminemijska hipertiroksinemija) → lažno visok fT4 kod nekih metoda.'],
    'Tragovi: nalaz se ne uklapa u kliniku, nalazi su „van dijagonale”, terapija ne menja TSH kako bi trebalo, dva analizatora daju vrlo različite rezultate.'],
    key: 'Nalaz koji se ne uklapa u kliniku → pitaj za biotin, ponovi na drugom analizatoru, razblaženje, PEG. Ne leči broj.' },
  { k: 'q', h: 'Lažni Grejvs', q: 'Žena 45 godina bez simptoma: TSH 0,02 mIU/L, fT4 38 pmol/L, fT3 9,8 pmol/L, TRAb pozitivan. Puls 68, nema strume ni promena očiju. Pije preparat za kosu „sa visokom dozom biotina”. Šta je ispravno?',
    o: ['Prekinuti biotin nekoliko dana i ponoviti sve analize pre bilo kakve terapije', 'Odmah uvesti metimazol – svi nalazi govore za Grejvsa', 'Scintigrafija i radiojod', 'Dodati beta-blokator i ponoviti za 6 meseci'],
    e: 'Biotin kod streptavidin-biotin metoda pravi tačno ovaj obrazac: TSH lažno nizak, fT4/fT3 lažno visoki, TRAb lažno pozitivan. Odsustvo simptoma, normalan puls i nedostatak strume su znak da nalaz ne odgovara pacijentu.' },
  { k: 't', h: 'Bolest koja nije štitasta (sindrom niskog T3)', b: [
    'Kod teške akutne bolesti (sepsa, infarkt, operacija, gladovanje, opekotine) telo „štedi energiju”: aktivnost dejodinaze D1 pada, a D3 (koja T4 pretvara u neaktivni reverzni T3) raste.',
    ['Prvo pada <b>fT3</b>, a rT3 raste („sindrom niskog T3”).', 'U težim stanjima pada i <b>fT4</b>, a TSH je normalan ili nizak (citokini, kortizol, dopamin koče hipofizu).', 'U oporavku <b>TSH prolazno raste</b> (i do 10–20 mIU/L) pre nego što se sve normalizuje – to nije nova hipotireoza.'],
    'Zato se štitasta kod hospitalizovanih pacijenata ne ispituje rutinski, osim kada postoji jasna sumnja; nalaz se ponavlja 4–6 nedelja posle oporavka. Lečenje tiroksinom ne poboljšava ishod.'],
    key: 'Nizak fT3 (i fT4) uz normalan/nizak TSH kod teško bolesnog = prilagođavanje, ne bolest štitaste. Proveri ponovo posle oporavka.' },
  { k: 'case', h: 'Slučaj: TSH visok, a pacijentkinja kaže da redovno pije lek', b: 'Žena 52 godine, Hašimoto, levotiroksin 125 µg. TSH stalno između 8 i 15 iako se doza povećava. Oseća se dobro. Pije lek uz kafu i doručak; uzima i preparat kalcijuma i pantoprazol.',
    lab: [['TSH', '11,4', 'mIU/L', '0,27–4,2', 'h'], ['fT4', '14,8', 'pmol/L', '12–22', ''], ['tTG-IgA', 'negativna', '', '', '']],
    qs: [
      { q: 'Najverovatniji razlog?', o: ['Smanjena apsorpcija levotiroksina (hrana, kafa, kalcijum, IPP)', 'TSH-om', 'Rezistencija na tireoidne hormone', 'Pogrešna dijagnoza Hašimota'], e: 'Levotiroksin se upija u kiseloj sredini želuca i tankom crevu; kafa, hrana, kalcijum, gvožđe i IPP smanjuju apsorpciju i do 30–40 %. Ostali uzroci: celijakija, atrofični gastritis, H. pylori, neredovno uzimanje.' },
      { q: 'Koji je pravi savet?', o: ['Lek natašte, sa vodom, 30–60 min pre doručka (ili uveče ≥ 3 h posle obroka), kalcijum i gvožđe najmanje 4 h kasnije; kontrola TSH za 6–8 nedelja', 'Povećati dozu na 200 µg', 'Preći na T3', 'Kontrola TSH za 1 nedelju'], e: 'TSH se menja sporo (poluživot T4 je 7 dana, a hipofizi treba vremena da se prilagodi) – stabilno stanje se procenjuje posle 6–8 nedelja.' },
    ] },
], 'Trudnoća menja pravila');

dop('l_tirtox', [
  { k: 't', h: 'Amjodaron: lek sa 37 % joda', b: [
    'Jedna tableta amjodarona od 200 mg sadrži oko 75 mg joda – stotinama puta više od dnevne potrebe; lek se zadržava u masnom tkivu mesecima. Na štitastu deluje na više načina: koči dejodinazu (fT4 blago raste, fT3 pada, TSH prolazno raste u prvim mesecima – to je očekivano), može izazvati hipotireozu (Wolff–Chaikoff, posebno uz Hašimoto) ili tireotoksikozu:',
    '<table class="mini"><tr><th></th><th>Tip 1</th><th>Tip 2</th></tr><tr><td>Mehanizam</td><td>višak joda → pojačana sinteza u bolesnoj žlezdi (čvorovi, latentni Grejvs)</td><td>destruktivni tireoiditis – hormon „curi” (toksično dejstvo leka)</td></tr><tr><td>Žlezda</td><td>često nodozna ili difuzna struma</td><td>obično normalna</td></tr><tr><td>Protok (dopler)</td><td>pojačan</td><td>smanjen</td></tr><tr><td>Lečenje</td><td>tireostatici (± perhlorat)</td><td>kortikosteroidi</td></tr></table>',
    'Pre uvođenja amjodarona: TSH, fT4, anti-TPO; zatim kontrola na 3–6 meseci i još godinu dana posle prekida.'] },
  { k: 't', h: 'Čvorovi: kalcitonin i tireoglobulin', b: [
    ['Kod čvora prvo se meri <b>TSH</b>: nizak TSH → scintigrafija (toplo/„vruće” jedro skoro nikad nije maligno); normalan ili visok → ultrazvuk i, po potrebi, citološka punkcija.', '<b>Kalcitonin</b> luče C-ćelije; jako povišen (npr. > 100 ng/L) upućuje na <b>medularni karcinom</b>. Blago povišenje daju bubrežna insuficijencija, IPP, pušenje, Hašimoto, muški pol. Kod medularnog karcinoma traži se i RET mutacija (MEN2) i feohromocitom pre operacije.', '<b>Tireoglobulin</b> nije test za otkrivanje karcinoma (raste kod svakog uvećanja žlezde i tireoiditisa). Njegova vrednost je <b>posle totalne tireoidektomije i radiojoda</b>: tada treba da bude skoro nemerljiv, a porast znači povratak bolesti.', 'Kod praćenja tireoglobulina uvek se meri i <b>anti-Tg</b>: antitela kod 20–25 % pacijenata daju lažno nizak tireoglobulin (ali njihov porast je i sam znak bolesti).'] ],
    key: 'Tireoglobulin = tumorski marker samo posle uklanjanja žlezde, uvek uz anti-Tg. Kalcitonin = medularni karcinom.' },
], 'Lečenje i laboratorija koja čuva život');

/* ---------- Vežbaonica štitaste ---------- */
const TQ = (h, rows, q, o, e) => ({ k: 'q', h, q: LT(rows) + q, o, e });
addLesson({
  id: 'l_stitvez', m: 'endo', ic: '🧩', min: 22,
  t: 'Vežbaonica: obrasci štitaste žlezde',
  d: '16 nalaza iz prakse – prepoznaj obrazac, uzrok i sledeći korak (interferencije, centralna, trudnoća, lekovi)',
  uvod: 'Svaki zadatak je stvaran tip nalaza. Pre nego što pogledaš odgovore, smesti nalaz na <b>mapu TSH × fT4</b>: da li je na dijagonali (osovina radi) ili van nje (hipofiza, lekovi, bolest, interferencija)? Zatim poveži sa kliničkim podatkom.',
  pre: ['l_stfiz', 'l_hipot', 'l_tirtox'],
  cilj: ['brzo smestiš nalaz na mapu', 'prepoznaš interferencije i lažne obrasce', 'izabereš sledeći test i vreme kontrole'],
  rel: ['l_stfiz', 'l_hipot', 'l_tirtox'],
  steps: [
    { k: 't', h: 'Mapa za vežbu', b: ['Drži ovu mapu u glavi dok rešavaš.'], v: SVG_TMX },
    TQ('Nalaz 1', [['TSH', '28,5', '0,27–4,2', 'h'], ['fT4', '6,1', '12–22', 'l'], ['anti-TPO', '640', '< 34', 'h']], 'Žena 48 godina, umor, zimogrožljivost, dobila 5 kg. Tumačenje?', ['Manifestna primarna hipotireoza – Hašimoto', 'Subklinička hipotireoza', 'Centralna hipotireoza', 'Interferencija'], 'TSH visok, fT4 nizak (dijagonala) + antitela. Uvodi se levotiroksin; kontrola TSH za 6–8 nedelja.'),
    TQ('Nalaz 2', [['TSH', '0,9', '0,27–4,2', ''], ['fT4', '7,4', '12–22', 'l'], ['Kortizol 8 h', '92', '170–540', 'l'], ['Prolaktin', '38', '< 25', 'h']], 'Muškarac 58 godina, gubitak libida, umor, glavobolja; pre 2 godine otkriven makroadenom. Tumačenje?', ['Centralna hipotireoza uz verovatnu sekundarnu adrenalnu insuficijenciju – prvo hidrokortizon, pa levotiroksin', 'Eutireoza', 'Primarna hipotireoza – odmah levotiroksin', 'Bolest koja nije štitasta'], '„Normalan” TSH uz nizak fT4 nije normalan – hipofiza ne odgovara. Ako postoji i manjak kortizola, levotiroksin se daje tek posle hidrokortizona: tiroksin ubrzava razgradnju kortizola i može izazvati adrenalnu krizu. Blago povišen prolaktin – efekat peteljke.'),
    TQ('Nalaz 3', [['TSH', '0,01', '0,27–4,2', 'l'], ['fT4', '46', '12–22', 'h'], ['fT3', '18', '3,1–6,8', 'h'], ['TRAb', '12,4', '< 1,75', 'h']], 'Žena 29 godina, drhtanje, gubitak težine, izbuljene oči. Tumačenje?', ['Grejvsova bolest', 'Tireoiditis', 'Hormon spolja', 'Biotin'], 'Tireotoksikoza + pozitivan TRAb + oftalmopatija.'),
    TQ('Nalaz 4', [['TSH', '0,02', '0,27–4,2', 'l'], ['fT4', '31', '12–22', 'h'], ['TRAb', 'negativan', '', ''], ['SE', '88', '< 20', 'h'], ['CRP', '42', '< 5', 'h']], 'Žena 41 godina, posle prehlade jak bol u prednjem delu vrata koji se širi u uho, temperatura. Tumačenje?', ['Subakutni (De Quervain) tireoiditis', 'Grejvs', 'Toksični čvor', 'Postpartalni tireoiditis'], 'Bolna žlezda, visoka SE/CRP, TRAb negativan; preuzimanje joda bi bilo nisko. Leči se NSAIL/kortikosteroidima i beta-blokatorom – tireostatici ne pomažu jer nema pojačane sinteze.'),
    TQ('Nalaz 5', [['TSH', '0,15', '0,27–4,2', 'l'], ['fT4', '18,5', '12–22', ''], ['fT3', '9,6', '3,1–6,8', 'h']], 'Muškarac 66 godina, palpitacije i atrijalna fibrilacija, palpira se čvor. Tumačenje?', ['T3-tireotoksikoza – verovatno toksični čvor; scintigrafija', 'Subklinička hipertireoza bez značaja', 'Interferencija', 'Bolest koja nije štitasta'], 'Normalan fT4 uz suprimiran TSH ne znači blagu bolest – fT3 je jasno visok. Toksični čvorovi često prvo pojačaju T3.'),
    TQ('Nalaz 6', [['TSH', '9,8', '0,27–4,2', 'h'], ['fT4', '27', '12–22', 'h'], ['fT3', '7,4', '3,1–6,8', 'h']], 'Žena 38 godina bez ikakvih simptoma; nalaz se ponovio dva puta. Pije „vitamine za kosu”. Šta prvo?', ['Proveriti interferenciju: prekid biotina/drugi analizator/razblaženje, pa tek onda razmišljati o TSH-omu ili rezistenciji', 'MR hipofize odmah', 'Metimazol', 'Levotiroksin'], 'Oba visoka = van dijagonale. Retke bolesti (TSH-om, rezistencija) dolaze tek kad se isključe interferencije (heterofilna antitela, makro-TSH, anti-T4, biotin).'),
    TQ('Nalaz 7', [['TSH', '0,4', '0,27–4,2', ''], ['fT4', '9,2', '12–22', 'l'], ['fT3', '1,8', '3,1–6,8', 'l']], 'Pacijent 5. dan u intenzivnoj nezi zbog sepse. Tumačenje?', ['Bolest koja nije štitasta (sindrom niskog T3) – ne lečiti, ponoviti posle oporavka', 'Centralna hipotireoza – levotiroksin', 'Primarna hipotireoza', 'Hormon spolja'], 'Dejodinaza menja put T4 ka reverznom T3; citokini i lekovi (dopamin, kortikosteroidi) koče TSH. Tiroksin ne poboljšava ishod.'),
    TQ('Nalaz 8', [['TSH', '12,6', '0,27–4,2', 'h'], ['fT4', '15,1', '12–22', '']], 'Isti pacijent iz intenzivne nege, 3 nedelje posle otpusta, oseća se dobro. Tumačenje?', ['Prolazni porast TSH u oporavku – ponoviti za 4–6 nedelja', 'Nova Hašimoto hipotireoza – odmah levotiroksin', 'TSH-om', 'Interferencija'], 'U fazi oporavka hipofiza „nadoknađuje” i TSH prolazno raste. Ako ostane visok posle 6 nedelja – tek tada ispitivati primarnu hipotireozu.'),
    TQ('Nalaz 9', [['TSH', '0,05', '0,27–4,2', 'l'], ['fT4', '20,5', '12–22', ''], ['hCG', 'visok', '', '']], 'Trudnica u 10. nedelji, mučnina, bez strume, TRAb negativan. Tumačenje?', ['Gestacijska (hCG) tranzitorna tireotoksikoza – fiziološki, praćenje', 'Grejvs – metimazol', 'Toksični čvor', 'Interferencija'], 'hCG liči na TSH i stimuliše receptor; vrh je oko 10. nedelje. Tireostatici nisu potrebni; povlači se posle 14.–18. nedelje.'),
    TQ('Nalaz 10', [['TSH', '3,9', '0,27–4,2', ''], ['fT4', '13,8', '12–22', ''], ['anti-TPO', '310', '< 34', 'h']], 'Žena 32 godine, planira trudnoću. Šta je ispravno?', ['TSH je viši od cilja pred trudnoću uz pozitivna antitela – razmotriti levotiroksin (cilj TSH < 2,5) i kontrolisati rano u trudnoći', 'Ništa – sve je u referentnom opsegu', 'Metimazol', 'Ponoviti za 2 godine'], 'U trudnoći potreba za hormonom raste za 25–50 %, a žlezda sa Hašimotom to ne može da prati. Pozitivna antitela povećavaju rizik.'),
    TQ('Nalaz 11', [['TSH', '0,03', '0,27–4,2', 'l'], ['fT4', '24', '12–22', 'h'], ['Tireoglobulin', '< 0,5', '1,4–78', 'l']], 'Žena 30 godina, „pije tablete za mršavljenje sa interneta”, nema strume. Tumačenje?', ['Tireotoksikoza od hormona spolja (factitia)', 'Tireoiditis', 'Grejvs', 'Struma ovarii'], 'Spoljni T4 gasi sopstvenu žlezdu – tireoglobulin je nizak. Kod tireoiditisa tireoglobulin bi bio visok (curenje iz folikula).'),
    TQ('Nalaz 12', [['TSH', '5,4', '0,27–4,2', 'h'], ['fT4', '23,5', '12–22', 'h'], ['fT3', '3,2', '3,1–6,8', '']], 'Muškarac 70 godina, 4 meseca na amjodaronu, oseća se dobro. Tumačenje?', ['Očekivan efekat amjodarona (kočenje dejodinaze) – pratiti', 'Tireotoksikoza tip 1', 'TSH-om', 'Hipotireoza – levotiroksin'], 'U prvim mesecima amjodaron blago podiže fT4 i TSH, a snižava fT3. Problem je samo ako se razvije jasna hipotireoza (TSH raste, fT4 pada) ili tireotoksikoza (TSH suprimiran, fT3 raste).'),
    TQ('Nalaz 13', [['TSH', '0,08', '0,27–4,2', 'l'], ['fT4', '28', '12–22', 'h']], 'Žena 31 godina, 3 meseca posle porođaja, umereno drhtanje, bez bola u vratu, TRAb negativan, anti-TPO visok. Tumačenje?', ['Postpartalni tireoiditis – prva (tireotoksična) faza', 'Grejvs', 'Subakutni tireoiditis', 'Hormon spolja'], 'Bezbolan, bez TRAb, kod žene sa anti-TPO. Očekuje se hipotireozna faza za nekoliko meseci; deo žena ostaje trajno hipotireozno.'),
    TQ('Nalaz 14', [['TSH', '0,1', '0,27–4,2', 'l'], ['fT4', '21,8', '12–22', '']], 'Žena 74 godine, levotiroksin 150 µg posle operacije benigne strume pre 10 godina. Bez tegoba. Šta je ispravno?', ['Smanjiti dozu – jatrogena subklinička hipertireoza povećava rizik atrijalne fibrilacije i osteoporoze', 'Ostaviti – fT4 je normalan', 'Povećati dozu', 'Uraditi TRAb'], 'Kod starijih je cilj TSH u referentnom opsegu (pa i gornja polovina). Izuzetak su pacijenti posle karcinoma kod kojih se TSH namerno drži nisko.'),
    TQ('Nalaz 15', [['TSH', '7,8', '0,27–4,2', 'h'], ['TSH na drugom analizatoru', '1,9', '0,27–4,2', ''], ['fT4', '16', '12–22', '']], 'Muškarac 45 godina, veterinar, bez simptoma. Tumačenje?', ['Interferencija (verovatno heterofilna antitela) – stvarna funkcija je normalna', 'Subklinička hipotireoza', 'Makroprolaktinemija', 'Bolest koja nije štitasta'], 'Velika razlika između metoda je tipičan znak interferencije. Kontakt sa životinjama povećava verovatnoću heterofilnih antitela.'),
    TQ('Nalaz 16', [['TSH', '2,1', '0,27–4,2', ''], ['fT4', '15', '12–22', ''], ['Kalcitonin', '420', '< 10', 'h']], 'Čvor 2 cm u desnom režnju, porodična anamneza „karcinoma štitaste i visokog pritiska”. Šta je sledeće?', ['Medularni karcinom – RET genetika i isključiti feohromocitom (metanefrini) pre operacije', 'Ponoviti kalcitonin za godinu', 'Radiojod', 'Levotiroksin za smanjenje čvora'], 'MEN2: medularni karcinom + feohromocitom (+ hiperparatireoidizam). Feohromocitom se mora isključiti pre operacije zbog rizika hipertenzivne krize u anesteziji.'),
    { k: 'sum', pts: ['Dijagonala TSH × fT4 = osovina radi; van dijagonale traži razlog.', 'Oba visoka ili nalaz bez simptoma → prvo interferencija (biotin, heterofilna, makro-TSH).', 'Centralna hipotireoza: prati fT4, ne TSH; prvo isključi manjak kortizola.', 'Teško bolesni: nizak fT3/fT4 je prilagođavanje; u oporavku TSH prolazno raste.', 'Tireoglobulin razlikuje tireoiditis (visok) od hormona spolja (nizak).', 'Trudnoća: hCG snižava TSH u prvom trimestru; cilj TSH < 2,5 pred trudnoću uz anti-TPO.'] },
  ],
  test: [
    { q: LT([['TSH', '0,6', '0,27–4,2', ''], ['fT4', '8,1', '12–22', 'l']]) + 'Ambulantni pacijent, nije bolestan. Tumačenje:', o: ['Moguća centralna hipotireoza – ispitati hipofizu', 'Eutireoza', 'Primarna hipotireoza', 'Hormon spolja'], e: 'Nizak fT4 uz „normalan” TSH znači da hipofiza ne odgovara na pad hormona.' },
    { q: LT([['TSH', '< 0,01', '0,27–4,2', 'l'], ['fT4', '35', '12–22', 'h'], ['TRAb', 'pozitivan', '', 'h']]) + 'Pacijent uzima 10 mg biotina dnevno, bez simptoma. Najbolji korak:', o: ['Prekinuti biotin i ponoviti', 'Metimazol', 'Radiojod', 'Operacija'], e: 'Biotin daje lažno nizak TSH, lažno visok fT4 i lažno pozitivan TRAb kod streptavidin metoda.' },
    { q: 'Kod centralne hipotireoze doza levotiroksina se podešava prema:', o: ['fT4', 'TSH', 'anti-TPO', 'Tireoglobulinu'], e: 'TSH je kod bolesti hipofize nepouzdan.' },
    { q: 'Posle totalne tireoidektomije zbog papilarnog karcinoma, tireoglobulin je nemerljiv, a anti-Tg raste. To znači:', o: ['Moguć povratak bolesti – antitela mogu sakriti tireoglobulin', 'Izlečenje', 'Laboratorijska greška', 'Hipotireozu'], e: 'Anti-Tg daje lažno nizak tireoglobulin; porast antitela je i sam marker aktivnosti.' },
    { q: 'Tireotoksikoza sa niskim tireoglobulinom:', o: ['Hormon spolja', 'Subakutni tireoiditis', 'Grejvs', 'Toksični čvor'], e: 'Spolja uneti hormon gasi žlezdu.' },
    { q: 'TSH 11, fT4 normalan, 3 nedelje posle teške pneumonije:', o: ['Ponoviti za 4–6 nedelja', 'Odmah levotiroksin', 'MR hipofize', 'TRAb'], e: 'Prolazni porast TSH u oporavku.' },
  ],
});

/* ---------- Kortizol: ritam i zamke ---------- */
const F_KRIT = LINE({ xmax: 24, ymax: 700, ymin: 0, xt: [0, 4, 8, 12, 16, 20, 24], yt: [100, 300, 500, 700], xl: 'sat', yl: 'kortizol nmol/L', al: 'Dnevni ritam kortizola',
  s: [{ p: [[0, 60], [2, 120], [4, 260], [6, 480], [8, 560], [10, 420], [12, 320], [14, 260], [16, 210], [18, 150], [20, 100], [22, 60], [24, 50]], c: 'a', l: 'normalno', lx: 13, ly: 175, la: 'start' },
    { p: [[0, 430], [2, 440], [4, 470], [6, 520], [8, 560], [10, 530], [12, 500], [14, 480], [16, 470], [18, 450], [20, 440], [22, 430], [24, 430]], c: 'b', l: 'Kušing – nema noćnog pada', lx: 21.5, ly: 540 }], vx: [[22, '23 h']] });
const F_DST = LINE({ xmax: 2, ymax: 600, ymin: 0, xt: [0, 1, 2], yt: [50, 200, 400, 600], thr: [[50, 'granica 50 nmol/L']], xl: '23 h: 1 mg deksametazona → 8 h ujutru', yl: 'kortizol nmol/L', al: 'Deksametazonski test',
  s: [{ p: [[0, 480], [1, 140], [2, 30]], c: 'a', l: 'normalna supresija', lx: 1.05, ly: 210, la: 'start', dots: true }, { p: [[0, 520], [1, 450], [2, 390]], c: 'b', l: 'Kušing (ili zamka!)', lx: 1.05, ly: 530, la: 'start', dots: true }] });
dop('l_kort', [
  { k: 't', h: 'Ritam kortizola na grafikonu', b: [
    'Kortizol ima izražen dnevni ritam: vrh je 30–45 minuta posle buđenja, a najniža vrednost oko ponoći. Kod Kušingovog sindroma <b>prvo nestaje noćni pad</b> – zato je kasnovečernji kortizol u pljuvački (23 h) jedan od najosetljivijih testova.',
    ['Jutarnja vrednost kod Kušinga često je normalna – zato jutarnji kortizol nije test za Kušing.', 'Rad u noćnoj smeni, nesanica, jak stres i akutna bolest takođe ravnaju ritam (lažno pozitivno).', 'Pljuvačka: ne prati zube i ne jedi 30 minuta pre uzorka; krvarenje desni (krv ima mnogo više kortizola) i kreme sa hidrokortizonom na rukama daju lažno visok nalaz.'] ],
    v: F_KRIT,
    key: 'Kušing = izgubljen ritam (visok kortizol u ponoć), ne nužno visok jutarnji kortizol.' },
  { k: 't', h: 'Deksametazonski test: tri zamke', b: [
    '1 mg deksametazona u 23 h normalno „ugasi” ACTH i jutarnji kortizol pada ispod 50 nmol/L. Ako ne padne – ili je kortizol autonoman, ili je test prevaren:',
    ['<b>Lekovi koji ubrzavaju razgradnju deksametazona</b> (enzimski induktori CYP3A4): karbamazepin, fenitoin, fenobarbital, rifampicin, gospina trava → deksametazona u krvi ima premalo, kortizol se ne suprimira (lažno pozitivno). Rešenje: izmeriti i <b>deksametazon</b> u jutarnjem uzorku.', '<b>Estrogen</b> (kontraceptivi, HRT, trudnoća) povećava CBG – protein koji nosi kortizol – pa je <b>ukupni</b> kortizol visok iako je slobodni normalan. Estrogen se prekida 6 nedelja pre testa ili se koristi pljuvačka.', '<b>Pacijent zaboravi tabletu</b>, ili je popije ujutru.'],
    'Suprotno, nizak CBG/albumin (ciroza, nefrotski sindrom, teška bolest) daje lažno nizak ukupni kortizol.'],
    v: F_DST,
    key: 'Nema supresije → proveri lekove, estrogen i deksametazon u krvi pre nego što zaključiš „Kušing”.' },
  { k: 't', h: 'ACTH: zahtevan uzorak', b: [
    ['Uzima se u <b>EDTA epruveti</b>, ujutru, <b>na ledu</b> i centrifugira na hladnom što pre (u roku ~1–2 h) – proteaze u krvi brzo razgrađuju ACTH i daju lažno nizak nalaz.', 'Ritam: ACTH se tumači zajedno sa kortizolom iz istog uzorka.', 'Kod Kušinga: ACTH nizak (< ~2 pmol/L) → izvor je nadbubreg; normalan ili visok → hipofiza ili ektopični izvor.', 'Kod adrenalne insuficijencije: visok ACTH uz nizak kortizol → primarna; nizak ili „normalan” → sekundarna.'] ] },
], 'Tri skrining testa – i šta svaki pita');

/* ---------- Adrenalna insuficijencija: Synacthen ---------- */
const F_SYN = LINE({ xmax: 60, ymax: 800, ymin: 0, xt: [0, 30, 60], yt: [100, 300, 500, 700], thr: [[450, 'prag ~420–500 (zavisi od metode)']], xl: 'min posle 250 µg Synacthena', yl: 'kortizol nmol/L', al: 'Synacthen test',
  s: [{ p: [[0, 380], [30, 640], [60, 720]], c: 'a', l: 'normalno', lx: 60, ly: 720, dots: true }, { p: [[0, 160], [30, 290], [60, 350]], c: 'd', l: 'sekundarna (delimično)', lx: 60, ly: 185, dots: true }, { p: [[0, 70], [30, 85], [60, 90]], c: 'b', l: 'primarna', lx: 60, ly: 112, dots: true }] });
dop('l_adins', [
  { k: 't', h: 'Synacthen test na grafikonu', b: [
    'Sintetski ACTH (250 µg) pokazuje da li kora nadbubrega može da odgovori. Kortizol se meri pre, posle 30 i/ili 60 minuta; normalan odgovor je vrh iznad praga (klasično ~500–550 nmol/L, za novije specifičnije metode ~420–450 – važi prag laboratorije).',
    ['<b>Primarna</b>: kora je uništena – nema odgovora ni na visoku dozu ACTH.', '<b>Sekundarna</b>: kora je „uspavana” zbog dugog manjka ACTH (atrofija) – odgovor je slab; ali u prvih 2–4 nedelje posle nastanka (npr. posle operacije hipofize) kora još reaguje, pa test može biti <b>lažno normalan</b>.', 'Kod pacijenata koji primaju kortikosteroide test se radi pošto se lek pauzira (hidrokortizon najmanje 24 h; prednizolon ometa i metodu, jer ga neki testovi mere kao kortizol; deksametazon ne ometa metodu).'] ],
    v: F_SYN },
  { k: 't', h: 'Jutarnji kortizol: šta pojedine vrednosti znače', b: [
    '<table class="mini"><tr><th>Kortizol 8–9 h</th><th>Tumačenje (orijentaciono)</th></tr><tr><td>&lt; 100 nmol/L</td><td>adrenalna insuficijencija vrlo verovatna (uz klinički sumnju – lečiti)</td></tr><tr><td>100–350</td><td>neodređeno – potreban Synacthen test</td></tr><tr><td>&gt; ~350–450</td><td>adrenalna insuficijencija malo verovatna</td></tr></table>',
    'Pragovi zavise od metode – novi imunotestovi daju niže vrednosti od starijih. U akutnoj bolesti „normalan” kortizol može biti nedovoljan: kod pacijenta u šoku očekuje se jako visok kortizol.',
    'Laboratorijski trag primarne insuficijencije pre krize: <b>visok renin</b> (manjak aldosterona) i <b>visok ACTH</b> – mogu prethoditi padu kortizola mesecima. Autoimuni uzrok potvrđuju antitela na 21-hidroksilazu.'] },
], 'Kako se dokazuje');

/* ---------- Aldosteron: potvrda ---------- */
dop('l_aldo', [
  { k: 't', h: 'Posle pozitivnog skrininga: potvrda i strana', b: [
    ['<b>Priprema za ARR</b>: korigovati kalijum (hipokalemija snižava aldosteron → lažno negativno), normalan unos soli, uzorak ujutru posle 2 h uspravnog položaja, 5–15 minuta sedenja; zabeležiti lekove.', '<b>Jedinice</b>: renin se meri kao aktivnost (PRA, ng/mL/h) ili kao koncentracija (DRC, mIU/L) – granice odnosa se razlikuju i ne smeju se mešati.', '<b>Potvrda</b> (ako aldosteron nije ubedljivo visok uz potpuno suprimiran renin i spontanu hipokalemiju): test opterećenja solju (infuzija 2 L fiziološkog rastvora) ili kaptoprilski test – kod primarnog hiperaldosteronizma aldosteron se ne suprimira.', '<b>Lateralizacija</b>: CT nadbubrega nije dovoljan (mali adenomi se ne vide, „incidentalomi” su česti). <b>Kateterizacija nadbubrežnih vena</b> (AVS) poredi aldosteron/kortizol sa obe strane – jednostrani adenom se operiše, obostrana hiperplazija leči spironolaktonom/eplerenonom.'] ],
    key: 'ARR je skrining, ne dijagnoza: pripremi pacijenta, potvrdi supresijom, nađi stranu pre operacije.' },
], 'Od skrininga do lečenja');

/* ---------- Nova lekcija: steroidogeneza ---------- */
const SVG_STER = `<svg viewBox="0 0 330 300" role="img" aria-label="Steroidogeneza">${MK('mst')}
<rect x="105" y="4" width="120" height="28" rx="8" class="bx"/><text x="165" y="23" text-anchor="middle" class="b">Holesterol</text>
<rect x="105" y="50" width="120" height="28" rx="8" class="bx"/><text x="165" y="69" text-anchor="middle" class="sm b">Pregnenolon</text>
<rect x="4" y="100" width="100" height="28" rx="8" class="bx"/><text x="54" y="119" text-anchor="middle" class="sm b">Progesteron</text>
<rect x="115" y="100" width="100" height="28" rx="8" class="bx"/><text x="165" y="119" text-anchor="middle" class="sm b">17-OH-pregn.</text>
<rect x="226" y="100" width="100" height="28" rx="8" class="bx"/><text x="276" y="119" text-anchor="middle" class="sm b">DHEA</text>
<rect x="115" y="150" width="100" height="28" rx="8" class="bxW"/><text x="165" y="169" text-anchor="middle" class="sm b">17-OH-progest.</text>
<rect x="226" y="150" width="100" height="28" rx="8" class="bx"/><text x="276" y="169" text-anchor="middle" class="sm b">Androstendion</text>
<rect x="4" y="200" width="100" height="28" rx="8" class="bx"/><text x="54" y="219" text-anchor="middle" class="sm b">11-deoksikortikost.</text>
<rect x="115" y="200" width="100" height="28" rx="8" class="bx"/><text x="165" y="219" text-anchor="middle" class="sm b">11-deoksikortizol</text>
<rect x="226" y="200" width="100" height="28" rx="8" class="bxB"/><text x="276" y="219" text-anchor="middle" class="sm b">Testosteron</text>
<rect x="4" y="252" width="100" height="40" rx="8" class="bxA"/><text x="54" y="270" text-anchor="middle" class="b">Aldosteron</text><text x="54" y="284" text-anchor="middle" class="sm">(zona glomeruloza)</text>
<rect x="115" y="252" width="100" height="40" rx="8" class="bxA"/><text x="165" y="270" text-anchor="middle" class="b">Kortizol</text><text x="165" y="284" text-anchor="middle" class="sm">(zona fascikulata)</text>
<path d="M165 32V48" class="ln" marker-end="url(#mst)"/><path d="M140 78L70 98" class="ln" marker-end="url(#mst)"/><path d="M165 78V98" class="ln" marker-end="url(#mst)"/><path d="M215 114H224" class="ln" marker-end="url(#mst)"/>
<path d="M104 114H113" class="ln" marker-end="url(#mst)"/><path d="M165 128V148" class="ln" marker-end="url(#mst)"/><path d="M215 164H224" class="lnB" marker-end="url(#mst)"/><path d="M276 128V148" class="ln" marker-end="url(#mst)"/><path d="M276 178V198" class="ln" marker-end="url(#mst)"/>
<path d="M54 128V198" class="ln" marker-end="url(#mst)"/><path d="M165 178V198" class="lnA" marker-end="url(#mst)"/><path d="M54 228V250" class="ln" marker-end="url(#mst)"/><path d="M165 228V250" class="ln" marker-end="url(#mst)"/>
<text x="58" y="160" class="tB">21</text><text x="170" y="192" class="tB">21-hidroksilaza</text><text x="170" y="244" class="tA">11β</text><text x="58" y="244" class="tA">11β</text>
<text x="224" y="272" class="sm">blok 21 → 17-OHP ↑,</text><text x="224" y="286" class="sm">kortizol ↓, androgeni ↑</text></svg>`;
addLesson({
  id: 'l_steroid', m: 'endo', ic: '🧪', min: 20,
  t: 'Steroidogeneza i kongenitalna adrenalna hiperplazija',
  d: 'Kako kora nadbubrega pravi kortizol, aldosteron i androgene; blok 21-hidroksilaze; 17-OH-progesteron; neklasični oblik kod žena sa hirzutizmom',
  uvod: 'Svi hormoni kore nadbubrega nastaju iz holesterola, nizom enzima na „pokretnoj traci”. Kada jedan enzim ne radi, hormon posle bloka nedostaje, a sve pre bloka se gomila i preliva u druge puteve. Ako to razumeš, iz nalaza možeš „izračunati” koji enzim nedostaje.',
  pre: ['l_kort', 'l_adins'],
  cilj: ['nacrtaš osnovni put od holesterola do kortizola, aldosterona i androgena', 'objasniš zašto blok 21-hidroksilaze daje višak androgena', 'tumačiš 17-OH-progesteron i ACTH test', 'prepoznaš neklasični oblik koji liči na PCOS'],
  rel: ['l_pcos', 'l_kort', 'l_adins', 'l_aldo'],
  steps: [
    { k: 't', h: 'Pokretna traka u kori nadbubrega', b: [
      'Holesterol ulazi u mitohondrije (protein StAR) i pretvara se u pregnenolon. Dalje se put grana u tri pravca, zavisno od enzima koje zona kore ima:',
      ['<b>Zona glomeruloza</b> (spolja): nema 17-hidroksilazu → pravi <b>aldosteron</b> (enzim aldosteron-sintaza); reguliše je renin–angiotenzin i kalijum.', '<b>Zona fascikulata</b>: ima 17-hidroksilazu, 21-hidroksilazu i 11β-hidroksilazu → <b>kortizol</b>; reguliše je ACTH.', '<b>Zona retikularis</b>: put ka <b>DHEA</b> i androstendionu (slabi androgeni koji se u tkivima pretvaraju u testosteron).'],
      'ACTH ne „vidi” aldosteron ni androgene – vidi samo kortizol. To je ključ: ako kortizol nedostaje, ACTH raste i tera celu traku još jače.'],
      v: SVG_STER,
      key: 'Blok na traci: ispred bloka gomilanje, iza bloka manjak, a višak se preliva u put koji je otvoren (najčešće androgeni).' },
    { k: 't', h: 'Manjak 21-hidroksilaze (95 % slučajeva KAH)', b: [
      ['21-hidroksilaza je potrebna i za kortizol i za aldosteron. Bez nje <b>17-OH-progesteron</b> (supstrat ispred bloka) se gomila, kortizol pada, ACTH raste i gura sve više supstrata – koji odlazi u jedini otvoren put: <b>androgene</b>.', '<b>Klasični oblik sa gubitkom soli</b>: novorođenče u prvih 1–3 nedelje – povraćanje, dehidratacija, <b>hiponatremija i hiperkalemija</b> (nema aldosterona), hipoglikemija; devojčice imaju virilizovane genitalije. Zato se radi neonatalni skrining (17-OHP iz suve kapi krvi).', '<b>Prosti virilizujući oblik</b>: dovoljno aldosterona, ali višak androgena – rani rast pa niska konačna visina, rani pubertet.', '<b>Neklasični (kasni) oblik</b>: blag manjak enzima; kod žena hirzutizam, akne, neredovni ciklusi, neplodnost – <b>klinički liči na PCOS</b>. Čest je kod nekih populacija (do 1 : 100–1000).'] ],
      key: '17-OHP ↑ + androgeni ↑ (+ kod klasičnog: Na ↓, K ↑) = manjak 21-hidroksilaze.' },
    { k: 'q', q: 'Novorođenče muškog pola, 12. dan: povraćanje, gubitak težine, Na 124 mmol/L, K 7,2 mmol/L, glukoza 2,6 mmol/L. Na šta misliš prvo?',
      o: ['Klasični KAH sa gubitkom soli (manjak 21-hidroksilaze) – hitno 17-OHP, kortizol, renin i lečenje', 'Pilorična stenoza', 'Hemoliza uzorka', 'Sepsa – samo antibiotici'], e: 'Kod dečaka genitalije izgledaju normalno pa se bolest otkriva tek krizom (ili skriningom). Hiponatremija + hiperkalemija + hipoglikemija = manjak aldosterona i kortizola. Pilorična stenoza daje hipohloremijsku alkalozu i hipokalemiju.' },
    { k: 't', h: '17-OH-progesteron: kako se pravilno meri', b: [
      ['Uzorak <b>ujutru (7–9 h)</b>, kod žena u <b>folikularnoj fazi</b> ciklusa (dani 3–8) – u lutealnoj fazi i trudnoći žuto telo pravi 17-OHP pa je lažno visok.', 'Bazalni 17-OHP < ~6 nmol/L (≈ 2 ng/mL) praktično isključuje neklasični oblik; > ~30 nmol/L (≈ 10 ng/mL) ga potvrđuje; između – <b>ACTH (Synacthen) test</b>: vrednost posle 60 min > ~30 nmol/L govori za neklasični KAH.', 'Imunotestovi za 17-OHP mogu biti lažno visoki kod novorođenčadi (unakrsna reaktivnost sa drugim steroidima, posebno kod prevremeno rođenih); potvrda tečnom hromatografijom sa masenom spektrometrijom (LC-MS/MS).', 'Konačna potvrda: genetska analiza CYP21A2 (važno i za genetsko savetovanje).'] ],
      key: 'Žena sa hiperandrogenizmom: 17-OHP ujutru u folikularnoj fazi, pre nego što se postavi dijagnoza PCOS.' },
    { k: 't', h: 'Ređi blokovi: izračunaj sam', b: [
      '<table class="mini"><tr><th>Enzim</th><th>Gomila se</th><th>Klinika</th></tr><tr><td><b>11β-hidroksilaza</b></td><td>11-deoksikortizol, <b>11-deoksikortikosteron</b> (slab mineralokortikoid)</td><td>virilizacija + <b>hipertenzija i hipokalemija</b>, renin nizak</td></tr><tr><td><b>17α-hidroksilaza</b></td><td>progesteron, kortikosteron, DOC</td><td>nema kortizola ni polnih hormona → izostanak puberteta + hipertenzija, hipokalemija</td></tr><tr><td><b>3β-HSD</b></td><td>DHEA, pregnenolon</td><td>gubitak soli, nejasne genitalije kod oba pola</td></tr></table>',
      'Logika je uvek ista: šta je ispred bloka raste, šta je iza pada, a ACTH (jer nema kortizola) sve pojačava.'] },
    { k: 'log', h: 'PCOS ili neklasični KAH?', q: 'Žena 24 godine: hirzutizam od puberteta, neredovni ciklusi, policistični izgled jajnika. Testosteron 2,9 nmol/L, DHEA-S blago povišen. Kako da ne propustiš KAH?',
      s: ['PCOS je dijagnoza isključivanja: pre nje treba isključiti druge uzroke hiperandrogenizma – KAH, hiperprolaktinemiju, poremećaj štitaste, Kušing, tumore koji luče androgene.',
        'Klinički se ne razlikuju: oba daju hirzutizam, akne, neredovne cikluse, pa i policistične jajnike.',
        'Merim <b>17-OHP ujutru u folikularnoj fazi</b> (ili, ako je amenoreja, bilo kog dana uz isključenu trudnoću i progesteron).',
        'Nalaz 17-OHP 14 nmol/L (siva zona) → <b>Synacthen test</b>: posle 60 min 48 nmol/L → neklasični KAH.',
        'Značaj: drugačije genetsko savetovanje (partner nosilac → rizik klasičnog oblika kod deteta), ponekad drugačija terapija (glukokortikoid kod neplodnosti).'],
      z: 'Svaka žena sa hiperandrogenizmom zaslužuje jedan pravilno uzet 17-OHP pre dijagnoze PCOS.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod manjka 21-hidroksilaze ACTH je visok.', true, 'Nema dovoljno kortizola da zakoči hipofizu.'],
      ['Manjak 11β-hidroksilaze tipično daje hipotenziju.', false, 'Gomila se 11-deoksikortikosteron koji deluje kao mineralokortikoid → hipertenzija i hipokalemija.'],
      ['17-OHP meren u lutealnoj fazi može biti lažno visok.', true, 'Žuto telo ga proizvodi.'],
      ['Kod klasičnog KAH sa gubitkom soli renin je visok.', true, 'Manjak aldosterona → gubitak natrijuma i volumena → bubreg pojačava renin.'],
    ] },
    { k: 'case', h: 'Slučaj: hipertenzija i hipokalemija kod mladića', b: 'Mladić 17 godina, hipertenzija 160/100, rano počeo pubertet, nizak rast u odnosu na roditelje.',
      lab: [['K', '3,0', 'mmol/L', '3,5–5,1', 'l'], ['Renin', 'suprimiran', '', '', 'l'], ['Aldosteron', '40', 'pmol/L', '100–800', 'l'], ['11-deoksikortizol', 'visok', '', '', 'h'], ['Androstendion', 'visok', '', '', 'h'], ['Kortizol', 'nizak-normalan', '', '', '']],
      qs: [
        { q: 'Koji enzim nedostaje?', o: ['11β-hidroksilaza', '21-hidroksilaza', '17α-hidroksilaza', 'Aldosteron-sintaza'], e: 'Ispred bloka se gomilaju 11-deoksikortizol i 11-deoksikortikosteron (mineralokortikoid → hipertenzija, hipokalemija, renin i aldosteron suprimirani); višak ide u androgene (rani pubertet, prerano zatvaranje rasta).' },
        { q: 'Zašto je aldosteron nizak iako postoji hipertenzija?', o: ['DOC preuzima ulogu mineralokortikoida, volumen raste i renin se gasi – a aldosteron zavisi od renina', 'Zbog greške', 'Zbog hiperkalemije', 'Jer nedostaje holesterol'], e: 'Isti obrazac (nizak renin i nizak aldosteron uz hipertenziju) daju i Liddle sindrom, sladić (glicirizin) i višak kortizola.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Neklasični KAH je najvažnija diferencijalna dijagnoza PCOS-a; kortizol i aldosteron su tema susednih lekcija.', to: ['l_pcos', 'l_kort', 'l_aldo', 'l_adins'] },
    { k: 'sum', pts: ['Holesterol → pregnenolon → tri puta: aldosteron (glomeruloza), kortizol (fascikulata), androgeni (retikularis).', 'ACTH „vidi” samo kortizol: kad kortizola nema, ACTH raste i tera traku.', 'Manjak 21-hidroksilaze: 17-OHP ↑, kortizol ↓, androgeni ↑; klasični oblik sa gubitkom soli (Na ↓, K ↑) kod novorođenčadi.', 'Neklasični oblik liči na PCOS: 17-OHP ujutru, folikularna faza; siva zona → Synacthen test.', '11β-hidroksilaza: virilizacija + hipertenzija/hipokalemija; 17α: bez puberteta + hipertenzija.'] },
  ],
  test: [
    { q: 'Supstrat koji se gomila kod manjka 21-hidroksilaze:', o: ['17-OH-progesteron', 'Kortizol', 'Aldosteron', 'Testosteron'], e: 'Supstrat ispred bloka.' },
    { q: 'Zašto kod manjka 21-hidroksilaze rastu androgeni?', o: ['ACTH je visok i tera supstrat u jedini otvoreni put', 'Jajnici su uvećani', 'Zbog insulinske rezistencije', 'Androgeni nastaju iz kortizola'], e: 'Put ka androgenima ne zahteva 21-hidroksilazu.' },
    { q: 'Klasični KAH sa gubitkom soli kod novorođenčeta:', o: ['Na ↓, K ↑, glukoza ↓', 'Na ↑, K ↓', 'Hiperglikemija', 'Metabolička alkaloza i hipokalemija'], e: 'Manjak aldosterona i kortizola.' },
    { q: '17-OHP kod žene meri se:', o: ['Ujutru u folikularnoj fazi', 'Uveče u lutealnoj fazi', 'Bilo kada', 'Samo u trudnoći'], e: 'Žuto telo luči 17-OHP; ritam je kao kod kortizola.' },
    { q: 'Hipertenzija + hipokalemija + virilizacija:', o: ['Manjak 11β-hidroksilaze', 'Manjak 21-hidroksilaze', 'Adisonova bolest', 'PCOS'], e: 'Gomila se 11-deoksikortikosteron.' },
    { q: 'Siva zona bazalnog 17-OHP rešava se:', o: ['ACTH (Synacthen) testom', 'Deksametazonskim testom', 'OGTT-om', 'Ponavljanjem za godinu'], e: 'Stimulisani 17-OHP razdvaja nosioce, neklasični oblik i zdrave.' },
    { q: 'Neklasični KAH najviše liči na:', o: ['PCOS', 'Hipotireozu', 'Kušingov sindrom', 'Prolaktinom'], e: 'Hirzutizam, akne, neredovni ciklusi.' },
  ],
});

/* raspored: nove lekcije posle srodnih */
(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id), l = LES.splice(i, 1)[0]; LES.splice(LES.findIndex((x) => x.id === after) + 1, 0, l); };
  mv('l_stitvez', 'l_tirtox'); mv('l_steroid', 'l_aldo');
})();
