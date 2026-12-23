/* Autoimuna dijagnostika 2: štitasta žlezda, dijabetes, poliglandularni sindromi, imunoterapija */
'use strict';

/* ================= ŠTITASTA ================= */
const SVG_TRAB = `<svg viewBox="0 0 330 230" role="img" aria-label="Tri vrste antitela na TSH-receptor">${MK('mtr')}
<rect x="4" y="150" width="322" height="30" rx="8" class="bx"/><text x="165" y="170" text-anchor="middle" class="sm b">tireocit – TSH-receptor na membrani</text>
${[[56, 'stimulišuće (TSI)', 'kao TSH: cAMP ↑', '→ Grejvs, hipertireoza', 'bxB'], [165, 'blokirajuće (TBAb)', 'zauzmu receptor,', '→ hipotireoza', 'bxA'], [274, 'neutralna', 'vežu se, bez efekta', '→ bez značaja', 'bx']].map(([x, a, b, c, k]) => `<rect x="${x - 50}" y="6" width="100" height="74" rx="10" class="${k}"/><text x="${x}" y="25" text-anchor="middle" class="sm b">${a}</text><text x="${x}" y="42" text-anchor="middle" class="sm">${b}</text><text x="${x}" y="58" text-anchor="middle" class="sm">${c.split(',')[0]}</text><path d="M${x} 80V146" class="ln" marker-end="url(#mtr)"/><path d="M${x - 10} 140h20" class="lnA"/>`).join('')}
<text x="165" y="200" text-anchor="middle" class="sm">Rutinski TRAb test (TBII, kompetitivni) meri sva tri zajedno –</text><text x="165" y="216" text-anchor="middle" class="sm">ne kaže da li antitelo stimuliše ili blokira; to radi bioesej (TSI).</text></svg>`;
const F_PPT = LINE({ xmax: 12, ymax: 10, ymin: 0, xt: [0, 2, 4, 6, 8, 10, 12], yt: [], xl: 'meseci posle porođaja', yl: 'TSH (relativno)', al: 'Postpartalni tireoiditis', band: [2, 6, 'normalan TSH'],
  s: [{ p: [[0, 4], [1, 2.5], [2, 0.6], [3, 0.4], [4, 2], [5, 6], [6, 8.5], [7, 8], [9, 5], [12, 3.8]], c: 'b', dots: true }], vx: [[2.5, 'hiper'], [6.5, 'hipo']] });
addLesson({
  id: 'l_atir', m: 'auto', ic: '🦋', min: 24,
  t: 'Autoantitela štitaste žlezde: anti-TPO, anti-Tg, TRAb',
  d: 'Mehanizam Hašimota i Grejvsa, šta meri koji test, stimulišuća i blokirajuća TRAb, kada meriti i kada ne ponavljati, trudnoća i neonatalni Grejvs, postpartalni tireoiditis, amjodaron, imunoterapija, anti-Tg i praćenje karcinoma, interferencije',
  uvod: 'Autoimune bolesti štitaste su <b>najčešće autoimune bolesti uopšte</b> – anti-TPO ima ~10–15 % žena. Ali antitelo nije bolest: mnoge žene sa anti-TPO imaju sasvim normalnu funkciju štitaste do kraja života. Ova lekcija objašnjava šta svako antitelo radi u telu, šta tačno meri test i kada rezultat menja odluku – a kada samo stvara brigu.',
  pre: ['l_stfiz', 'l_hipot', 'l_tirtox'],
  cilj: ['objasniš ulogu TPO i tireoglobulina i zašto nastaju antitela', 'razlikuješ stimulišuća, blokirajuća i neutralna TRAb', 'znaš kada meriti anti-TPO, anti-Tg i TRAb (i kada ih ne ponavljati)', 'primeniš antitela u trudnoći i postpartalnom periodu', 'tumačiš anti-Tg u praćenju karcinoma štitaste'],
  rel: ['l_hipot', 'l_tirtox', 'l_stitvez', 'l_lt4', 'l_trud', 'l_adm', 'l_poliaut'],
  steps: [
    { k: 't', h: 'Tri antigena, tri antitela', b: [
      ['<b>TPO (tireoperoksidaza)</b> – enzim na površini tireocita koji ugrađuje jod u tireoglobulin. <b>Anti-TPO</b> su markeri autoimunog procesa; deluju i kroz aktivaciju komplementa i citotoksičnost, ali je glavni uzročnik oštećenja ćelijski imunitet (T-limfociti).', '<b>Tireoglobulin (Tg)</b> – veliki protein u koloidu, „skladište” hormona. <b>Anti-Tg</b> su manje specifična od anti-TPO; samostalno se retko koriste za dijagnozu, ali su presudna u praćenju karcinoma.', '<b>TSH-receptor</b> – <b>TRAb</b> (antitela na TSH-receptor) su jedina antitela štitaste koja <b>direktno izazivaju bolest</b>: stimulišuća oponašaju TSH i teraju žlezdu da raste i luči hormone (Grejvs).'],
      '<table class="mini"><tr><th>Antitelo</th><th>Hašimoto</th><th>Grejvs</th><th>Zdravi</th></tr><tr><td>anti-TPO</td><td>~90–95 %</td><td>~70–80 %</td><td>~10–15 % žena, ~3–5 % muškaraca (više sa godinama)</td></tr><tr><td>anti-Tg</td><td>~60–80 %</td><td>~30–50 %</td><td>~5–10 %</td></tr><tr><td>TRAb</td><td>retko (blokirajuća)</td><td>~95–98 %</td><td>&lt; 1 %</td></tr></table>'],
      key: 'Anti-TPO = marker autoimunosti (Hašimoto). TRAb = uzrok Grejvsa. Anti-Tg = praćenje karcinoma.' },
    { k: 't', h: 'Anti-TPO: kada pomaže', b: [
      ['<b>Subklinička hipotireoza</b> (TSH 4–10, fT4 normalan): pozitivan anti-TPO povećava godišnji rizik prelaska u manifestnu hipotireozu sa ~2 % na <b>~4–5 %</b> – utiče na odluku o praćenju ili lečenju.', '<b>Žena koja planira trudnoću</b> ili je trudna sa TSH > 2,5: anti-TPO pozitivne imaju veći rizik da TSH poraste u trudnoći (i blago veći rizik pobačaja); tada je prag za levotiroksin niži.', '<b>Pre amjodarona, litijuma, interferona-α i imunoterapije</b> (checkpoint inhibitori): anti-TPO pozitivni češće razviju tireoiditis.', 'Uz <b>druge autoimune bolesti</b> (DM tip 1, celijakija, Adison) i kod Daunovog i Tarnerovog sindroma.', 'Nejasna struma, heterogena struktura na ultrazvuku.'],
      '<b>Kada NE</b>: anti-TPO se <b>ne ponavlja</b> radi praćenja – titar ne prati funkciju ni efekat levotiroksina, a terapija se vodi prema TSH. Ne meri se kod eutireoidnih osoba bez razloga (pozitivan nalaz samo zabrine). Visina titra ne određuje dozu Euthyroxa.'],
      key: 'Anti-TPO jednom; ne ponavljati. Važan kod subkliničke hipotireoze, trudnoće, amjodarona, imunoterapije.' },
    { k: 't', h: 'TRAb: stimulišuća, blokirajuća, neutralna', b: [
      ['<b>Kompetitivni test (TBII)</b> – rutinski, automatizovan: meri koliko antitela pacijenta istiskuje obeleženi TSH (ili monoklonsko antitelo M22) sa receptora. Ne razlikuje funkciju antitela. Osetljivost za Grejvs ~97 %, specifičnost ~99 %.', '<b>Bioesej (TSI)</b> – ćelije sa TSH-receptorom: meri porast cAMP (stimulišuća) ili kočenje TSH efekta (blokirajuća). Specijalizovan, kod neobičnih situacija.', '<b>Blokirajuća TRAb</b> izazivaju <b>hipotireozu bez strume</b> (atrofični tireoiditis); kod nekih osoba se odnos stimulišućih i blokirajućih menja tokom vremena – Grejvs prelazi u hipotireozu ili obrnuto.'],
      'Upotreba TRAb: <b>razlikovanje uzroka tireotoksikoze</b> (Grejvs vs tireoiditis vs toksični nodus) – često umesto scintigrafije; <b>prognoza</b> pre prekida tireostatika (visok TRAb na kraju terapije = visok rizik relapsa; ~50 % relapsa ukupno); <b>trudnoća</b>; <b>oftalmopatija</b> (TRAb koreliraju sa težinom; eutireoidna oftalmopatija).'],
      v: SVG_TRAB,
      key: 'Rutinski TRAb (TBII) = „ima ih”; bioesej = „šta rade”. Visok TRAb pri kraju terapije → relaps.' },
    { k: 't', h: 'Trudnoća i novorođenče', b: [
      ['<b>TRAb (IgG) prolaze placentu</b> i deluju na štitastu ploda posle ~20. nedelje. Meri se rano u trudnoći kod svake žene sa Grejvsom – <b>i kod lečene ranije radiojodom ili operacijom</b> (žlezde više nema ili je na Euthyroxu, ali antitela postoje i stimulišu štitastu deteta!). Ako je povišen – ponovo u <b>18.–22. nedelji</b>, a kod visokog i u 30.–34.', 'TRAb > ~3 puta iznad gornje granice → rizik <b>fetalne/neonatalne hipertireoze</b> (tahikardija ploda, struma, zastoj rasta) – praćenje ultrazvukom, a novorođenče se kontroliše (TSH, fT4) u prvim danima i do 2 nedelje (majčini tireostatici koji su prešli placentu „maskiraju” bolest prvih dana).', 'Neonatalna hipertireoza je prolazna – traje dok majčina antitela ne nestanu (~3–4 meseca).', '<b>Blokirajuća TRAb</b> majke mogu izazvati prolaznu kongenitalnu hipotireozu (otkriva se neonatalnim skriningom).', '<b>Anti-TPO u trudnoći</b>: prelaze placentu, ali ne oštećuju štitastu ploda – njihov značaj je za majku (veća potreba za T4, postpartalni tireoiditis).'] ],
      key: 'Grejvs ikada (i lečen) + trudnoća → TRAb rano i u 18.–22. nedelji. Visok → praćenje ploda i novorođenčeta.' },
    { k: 't', h: 'Postpartalni tireoiditis', b: [
      ['Javlja se kod ~5–10 % žena u prvoj godini posle porođaja (i posle pobačaja); kod <b>anti-TPO pozitivnih ~30–50 %</b>. Posle trudnoće (imunska supresija) imunski sistem se „vraća” i napada žlezdu.', 'Klasičan tok: <b>tireotoksična faza</b> (1–4 meseca posle porođaja; razaranje žlezde oslobađa gotov hormon) → <b>hipotireozna faza</b> (4–8 meseci) → oporavak; ali kod ~20–30 % ostaje trajna hipotireoza (više uz visok anti-TPO).', 'Tireotoksičnu fazu treba razlikovati od postpartalnog Grejvsa: <b>TRAb negativan</b>, nema očnih znakova, preuzimanje joda nisko (scintigrafija se kod dojilja izbegava ili se dojenje privremeno prekida). Leči se beta-blokatorom, ne tireostaticima.', 'Kod anti-TPO pozitivnih žena: TSH 6–12 nedelja i 6 meseci posle porođaja (i kod simptoma – umor, depresija se lako pripisuju „majčinstvu”).'] ],
      v: F_PPT,
      key: 'Postpartalni tireoiditis: hiper → hipo → oporavak; TRAb negativan; anti-TPO+ žene u većem riziku.' },
    { k: 't', h: 'Lekovi koji izazivaju autoimuni tireoiditis', b: [
      ['<b>Inhibitori kontrolnih tačaka imunskog odgovora</b> (pembrolizumab, nivolumab, ipilimumab): tireoiditis kod ~10–20 % – obično <b>bezbolni tireoiditis</b> (kratka tireotoksikoza za 4–8 nedelja, zatim hipotireoza), anti-TPO često postaju pozitivni; TRAb negativan. TSH i fT4 pre svakog ciklusa (ili na 6 nedelja). Retko Grejvs.', '<b>Alemtuzumab</b> (multipla skleroza): Grejvs kod ~30–40 % (TRAb!) mesecima do godina posle terapije.', '<b>Interferon-α</b>, <b>litijum</b>, <b>amjodaron</b> (tip 2 – destruktivni tireoiditis; tip 1 – višak joda u bolesnoj žlezdi), <b>inhibitori tirozin-kinaza</b> (sunitinib – hipotireoza).', 'Kod svih: anti-TPO pre početka pomaže proceni rizika.'] ] },
    { k: 't', h: 'Anti-Tg i praćenje karcinoma', b: [
      ['Posle totalne tireoidektomije (i radiojoda) zbog diferentovanog karcinoma, <b>tireoglobulin (Tg)</b> je tumorski marker: treba da bude nemerljiv; porast = ostatak ili recidiv.', '<b>Anti-Tg</b> (prisutna kod ~20–25 % pacijenata sa karcinomom) ometaju imunometrijske testove za Tg → <b>lažno nizak ili nemerljiv Tg</b> – recidiv se propušta. Zato se <b>uz svaki Tg obavezno meri anti-Tg</b>, istom metodom.', 'Ako su anti-Tg prisutna: <b>trend anti-Tg</b> postaje surogat-marker. Posle potpunog uklanjanja tkiva padaju (za 1–4 godine); <b>porast anti-Tg</b> (> 50 %) sugeriše recidiv. Alternativa: Tg merenje masenom spektrometrijom (nije ometana antitelima).', 'Anti-Tg ne treba porediti između različitih metoda – razlike su velike.'] ],
      key: 'Uz svaki tireoglobulin – anti-Tg. Anti-Tg+ → Tg nepouzdan, prati se trend anti-Tg.' },
    { k: 'case', h: 'Slučaj: trudnica posle radiojoda', b: 'Žena 33 godine, pre 4 godine radiojod zbog Grejvsove bolesti, od tada Euthyrox 125 µg, TSH redovno normalan. Sada 12. nedelja trudnoće. Doza već povećana.',
      lab: [['TSH', '1,6', 'mIU/L', '< 2,5 (1. trim.)', ''], ['fT4', '17', 'pmol/L', '12–22', ''], ['TRAb', '18,5', 'IU/L', '< 1,75', 'h'], ['anti-TPO', '420', 'IU/mL', '< 34', 'h']],
      qs: [
        { q: 'Zašto je ovaj TRAb važan iako je majka „bez štitaste” i na Euthyroxu?', o: ['TRAb prelaze placentu i mogu izazvati hipertireozu ploda (> 3× gornje granice) – potrebno praćenje ploda i novorođenčeta', 'Nema značaja jer majka nema žlezdu', 'Znači relaps Grejvsa kod majke', 'Znači da je doza Euthyroxa prevelika'], e: 'Majčina funkcija je regulisana levotiroksinom, ali stimulišuća antitela deluju na zdravu štitastu ploda. Ponoviti TRAb u 18.–22. nedelji; UZ srca i štitaste ploda; TSH/fT4 novorođenčeta.' },
        { q: 'Šta je sa anti-TPO?', o: ['Ne utiče na odluku ovde – ne treba ga ponavljati', 'Treba ga pratiti svaki mesec', 'Znači da plod ima Hašimoto', 'Znači preeklampsiju'], e: 'Anti-TPO ne oštećuje plod.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Visok titar anti-TPO zahteva veću dozu Euthyroxa.', false, 'Doza se vodi prema TSH.'],
      ['Rutinski TRAb test razlikuje stimulišuća od blokirajućih antitela.', false, 'Kompetitivni test (TBII) meri sva; razlikuje ih bioesej.'],
      ['Žena sa Grejvsom lečenim radiojodom treba da meri TRAb u trudnoći.', true, 'Antitela mogu perzistirati i stimulisati štitastu ploda.'],
      ['Uz tireoglobulin kod praćenja karcinoma treba meriti anti-Tg.', true, 'Anti-Tg daju lažno nizak Tg.'],
      ['Postpartalni tireoiditis u tireotoksičnoj fazi ima visok TRAb.', false, 'TRAb je negativan – to ga razlikuje od Grejvsa.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Hipotireoza i Euthyrox; tireotoksikoza; trudnoća; vežbaonica štitaste; dijabetes i poliglandularni sindromi.', to: ['l_hipot', 'l_lt4', 'l_tirtox', 'l_trud', 'l_stitvez', 'l_adm', 'l_poliaut'] },
    { k: 'sum', pts: ['Anti-TPO: marker autoimunosti (10–15 % žena); jednom, ne ponavljati; važan kod subkliničke hipotireoze, trudnoće, lekova.', 'TRAb: uzrok Grejvsa; TBII meri sve, bioesej razlikuje stimulišuća i blokirajuća.', 'TRAb: uzrok tireotoksikoze, prognoza relapsa, trudnoća (i lečeni Grejvs!), oftalmopatija.', 'Postpartalni tireoiditis: hiper → hipo, TRAb−, anti-TPO+ rizik.', 'Checkpoint inhibitori i alemtuzumab izazivaju tireoiditis/Grejvs.', 'Karcinom: Tg uvek uz anti-Tg; anti-Tg+ → trend anti-Tg.'] },
  ],
  test: [
    { q: 'Antitelo koje direktno izaziva hipertireozu:', o: ['Stimulišuće TRAb', 'anti-TPO', 'anti-Tg', 'ANA'], e: 'Oponaša TSH.' },
    { q: 'Hipotireoza bez strume, TRAb pozitivan, anti-TPO negativan:', o: ['Blokirajuća TRAb (atrofični tireoiditis)', 'Grejvs', 'Lažno pozitivan', 'Karcinom'], e: 'Blokiraju receptor.' },
    { q: 'Tireotoksikoza 2 meseca posle porođaja, TRAb negativan, bez oftalmopatije:', o: ['Postpartalni tireoiditis – beta-blokator, kontrola TSH', 'Grejvs – metimazol', 'Toksični adenom', 'Lažan nalaz'], e: 'Destruktivni tireoiditis.' },
    { q: 'Posle tireoidektomije zbog karcinoma Tg nemerljiv, anti-Tg rastu:', o: ['Sumnja na recidiv – anti-Tg ometaju Tg', 'Izlečenje', 'Laboratorijska greška', 'Hipotireoza'], e: 'Trend anti-Tg kao surogat.' },
    { q: 'Anti-TPO kod pacijentkinje na stabilnoj dozi Euthyroxa:', o: ['Ne treba ponavljati', 'Svaka 3 meseca', 'Svake godine obavezno', 'Pre svake promene doze'], e: 'Ne prati funkciju.' },
  ],
});

/* ================= DIJABETES ================= */
const F_T1D = LINE({ xmax: 10, ymax: 110, ymin: 0, xt: [], yt: [], xl: 'vreme (meseci do godina)', yl: 'masa beta-ćelija', al: 'Stadijumi tip 1 dijabetesa', thr: [[40, 'disglikemija'], [20, 'simptomi']], vx: [[2, 'stadijum 1'], [6, 'st. 2'], [8, 'st. 3']],
  s: [{ p: [[0, 100], [1, 100], [2, 92], [3, 80], [4, 66], [5, 52], [6, 40], [7, 28], [8, 18], [9, 10], [10, 6]], c: 'b', dots: false, l: 'beta-ćelije', lx: 4.2, ly: 50, la: 'end' },
    { p: [[0, 0], [0.8, 0], [1.2, 60], [2, 75], [10, 70]], c: 'a', l: '≥ 2 antitela', lx: 6.2, ly: 78, la: 'start' }] });
addLesson({
  id: 'l_adm', m: 'auto', ic: '🍬', min: 22,
  t: 'Autoantitela kod dijabetesa: GAD, IA-2, ZnT8, IAA',
  d: 'Autoimuni napad na beta-ćelije, četiri antitela i šta znače, stadijumi tip 1 dijabetesa pre simptoma, broj antitela i rizik, LADA, C-peptid, kada antitela ne pomažu (insulinska terapija – IAA), MODY, dijabetes od imunoterapije, GAD van dijabetesa',
  uvod: 'Tip 1 dijabetes ne počinje kada se pojave žeđ i mokrenje – počinje <b>godinama ranije</b>, kada imunski sistem počne da napada beta-ćelije pankreasa. U krvi se tada već nalaze <b>autoantitela</b>. Dok simptomi nastanu, ostalo je samo ~10–20 % beta-ćelija. Antitela danas služe i za dijagnozu (tip 1 ili tip 2? LADA?) i za otkrivanje bolesti pre simptoma.',
  pre: ['l_dm'],
  cilj: ['objasniš šta su GAD, IA-2, ZnT8 i insulinska antitela', 'tumačiš broj antitela i stadijume tip 1 dijabetesa', 'razlikuješ tip 1, tip 2, LADA i MODY uz C-peptid', 'znaš kada je IAA nepouzdan', 'prepoznaš dijabetes izazvan imunoterapijom'],
  rel: ['l_dm', 'l_dkah', 'l_atir', 'l_poliaut', 'l_dmvez'],
  steps: [
    { k: 't', h: 'Četiri antitela', b: [
      ['<b>GADA</b> (glutamat-dekarboksilaza 65) – enzim u beta-ćelijama i neuronima. Najčešće antitelo kod odraslih, dugo ostaje pozitivno (godinama); glavni marker <b>LADA</b>.', '<b>IA-2A</b> (tirozin-fosfataza IA-2) – češće kod dece, pojavljuje se bliže kliničkom početku, povezano sa bržim tokom.', '<b>ZnT8A</b> (transporter cinka 8 u sekretornim granulama insulina) – pozitivan kod dela onih koji su GAD i IA-2 negativni; povećava osetljivost panela.', '<b>IAA</b> (antitela na insulin) – često prvo antitelo kod male dece. <b>Važi samo pre ili do ~1–2 nedelje od početka insulinske terapije</b> – posle toga svako lečeno insulinom pravi antitela na egzogeni insulin.', '(ICA – antitela na ostrvca, IIF – stara metoda, danas se retko koristi.)'],
      'Kod novootkrivenog tip 1 dijabetesa ~90–95 % ima bar jedno antitelo. Antitela mogu nestati godinama posle dijagnoze (posebno IA-2 i ZnT8) – negativan nalaz kod dugogodišnjeg dijabetesa ne isključuje tip 1.'],
      key: 'GAD (odrasli, LADA), IA-2 i ZnT8 (bliže početku), IAA (deca; samo pre insulina).' },
    { k: 't', h: 'Stadijumi pre simptoma', b: [
      ['<b>Stadijum 1</b>: ≥ 2 antitela, normalna glukoza. Rizik razvoja kliničkog dijabetesa ~<b>44 % za 5 godina</b>, i praktično doživotno ~100 %.', '<b>Stadijum 2</b>: ≥ 2 antitela + <b>disglikemija</b> (poremećena glukoza natašte, OGTT ili HbA1c 5,7–6,4 %) bez simptoma. Rizik ~75 % za 5 godina.', '<b>Stadijum 3</b>: klinički dijabetes (simptomi, kriterijumi).', 'Samo <b>jedno</b> antitelo – mnogo manji rizik (~15 % za 10 godina), često prolazno.'],
      'Značaj otkrivanja: deca praćena u stadijumu 1–2 dolaze u stadijum 3 <b>bez dijabetesne ketoacidoze</b> (inače se ~30–40 % dece otkrije tek u DKA). Lek teplizumab (anti-CD3) može odložiti stadijum 3 za ~2–3 godine. Skrining se radi kod srodnika prvog reda bolesnika (rizik ~5 % naspram 0,3 % u populaciji), a u nekim zemljama i opšte populacije dece.'],
      v: F_T1D,
      key: '≥ 2 antitela = tip 1 dijabetes je već počeo (stadijum 1). Praćenje sprečava DKA.' },
    { k: 't', h: 'Tip 1, tip 2, LADA ili MODY?', b: [
      '<table class="mini"><tr><th></th><th>Antitela</th><th>C-peptid</th><th>Tipično</th></tr><tr><td><b>Tip 1</b></td><td>+ (1–4)</td><td>nizak/nemerljiv (posle „medenog meseca”)</td><td>mlađi, mršavi, ketoza</td></tr><tr><td><b>LADA</b></td><td>GAD + (često samo GAD, visok titar = brži tok)</td><td>u početku očuvan, pada za mesece-godine</td><td>odrasli > 30 god., isprva na tabletama, „tip 2 koji ne reaguje”</td></tr><tr><td><b>Tip 2</b></td><td>−</td><td>normalan/visok (insulinska rezistencija)</td><td>gojaznost, metabolički sindrom</td></tr><tr><td><b>MODY</b></td><td>−</td><td>očuvan</td><td>dijabetes pre 25–35 god. u više generacija, negativna antitela, bez gojaznosti → genetski test</td></tr></table>',
      ['<b>C-peptid</b> se izlučuje u jednakoj količini kao insulin, ali ga egzogeni insulin ne sadrži – meri sopstvenu sekreciju i kod pacijenta na insulinu. Tumači se uz istovremenu glukozu (> 8 mmol/L); nizak kod hiperglikemije = nedostatak insulina. Kod tip 1 meri se tek ~3–5 godina posle dijagnoze (u prvim godinama još postoji ostatak sekrecije). Bubrežna insuficijencija ga podiže.', 'LADA se ne leči sulfonilurejama (ubrzavaju gubitak beta-ćelija); kada C-peptid padne – insulin.', 'Kod dece sa dijabetesom i negativnim antitelima uvek misliti na MODY (GCK – blaga stabilna hiperglikemija, ne leči se; HNF1A – osetljiv na sulfonilureju).'] ],
      key: 'Antitela + C-peptid razvrstavaju dijabetes. GAD+ odrasli na tabletama = LADA.' },
    { k: 't', h: 'Dijabetes od imunoterapije i GAD van dijabetesa', b: [
      ['<b>Inhibitori kontrolnih tačaka</b> (anti-PD-1/PD-L1): retko (~1 %), ali dramatično – nagli tip 1 dijabetes, često <b>u DKA</b>, sa <b>vrlo niskim C-peptidom</b>, HbA1c relativno niskim (bolest nastala za nekoliko nedelja!), antitela pozitivna kod ~50 % (najčešće GAD). Može uz hipofizitis i tireoiditis. Zato se kod ove terapije prati glukoza.', '<b>Fulminantni tip 1 dijabetes</b> (opisan u Aziji): ketoacidoza za nekoliko dana, HbA1c skoro normalan, amilaza/lipaza povišene, antitela negativna.', '<b>Vrlo visok titar GAD</b> javlja se i kod neuroloških autoimunih bolesti (sindrom ukočenog čoveka, autoimuna ataksija, epilepsija) – titar je obično 10–100 puta viši nego kod dijabetesa.', 'Kod tip 1 dijabetesa jednom godišnje (ili ređe): TSH (± anti-TPO), tTG-IgA (celijakija), po indikaciji B12 i antitela na parijetalne ćelije, kortizol/21-hidroksilaza kod sumnje na Adisona – poliautoimunost.'] ],
      key: 'Imunoterapija → nagli DKA, nizak C-peptid, nizak HbA1c. Kod DM1 proveravaj štitastu i celijakiju.' },
    { k: 'case', h: 'Slučaj: „tip 2” koji ne reaguje', b: 'Muškarac 41 godina, BMI 24, pre 14 meseci dijagnoza „tip 2 dijabetesa”, na metforminu i gliklazidu. HbA1c raste uprkos terapiji, gubi na težini.',
      lab: [['HbA1c', '9,8', '%', '< 6,5', 'h'], ['Glukoza natašte', '13,2', 'mmol/L', '', 'h'], ['C-peptid natašte (uz glukozu 13)', '0,18', 'nmol/L', '0,3–1,3', 'l'], ['GADA', '> 250', 'IU/mL', '< 10', 'h'], ['IA-2A', 'negativna', '', '', ''], ['Ketoni u urinu', '+', '', '', 'h'], ['TSH', '5,9', 'mIU/L', '0,27–4,2', 'h'], ['anti-TPO', '310', 'IU/mL', '< 34', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['LADA (autoimuni dijabetes odraslih) sa značajnim padom sekrecije insulina', 'Tip 2 sa lošim pridržavanjem', 'MODY', 'Pankreatogeni dijabetes'], e: 'Mlađi, nije gojazan, visok GAD, nizak C-peptid uz hiperglikemiju, ketoza. Potreban insulin; gliklazid prekinuti.' },
        { q: 'Šta još znači nalaz TSH i anti-TPO?', o: ['Udružena autoimunost (Hašimoto, subklinička hipotireoza) – praćenje TSH, eventualno Euthyrox; proveriti i celijakiju', 'Laboratorijska greška', 'Hipertireoza', 'Posledica gliklazida'], e: 'Autoimuni dijabetes se često udružuje sa bolestima štitaste.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Antitela na insulin (IAA) su pouzdana i posle godinu dana insulinske terapije.', false, 'Insulin iz injekcija izaziva stvaranje antitela.'],
      ['Dve pozitivne vrste antitela kod deteta sa normalnom glukozom znače stadijum 1 tip 1 dijabetesa.', true, 'Proces je već počeo.'],
      ['C-peptid se može meriti kod pacijenta koji prima insulin.', true, 'Egzogeni insulin ne sadrži C-peptid.'],
      ['Negativna antitela kod deteta sa dijabetesom i dijabetesom kod roditelja i bake mogu ukazivati na MODY.', true, 'Genetski test.'],
      ['Dijabetes izazvan imunoterapijom obično ima visok HbA1c.', false, 'Nastaje brzo – HbA1c je često relativno nizak u odnosu na glukozu.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Dijabetes i kriterijumi; DKA; antitela štitaste; poliglandularni sindromi; vežbaonica dijabetesa.', to: ['l_dm', 'l_dkah', 'l_atir', 'l_poliaut', 'l_dmvez'] },
    { k: 'sum', pts: ['GAD, IA-2, ZnT8, IAA; ~90–95 % novog DM1 ima bar jedno.', 'IAA samo pre insulina (≤ 1–2 nedelje).', 'Stadijum 1: ≥ 2 antitela + normoglikemija; stadijum 2: + disglikemija; stadijum 3: klinički.', 'C-peptid uz glukozu: sopstveni insulin; LADA: GAD+, C-peptid pada.', 'MODY: antitela −, porodica, C-peptid očuvan.', 'Imunoterapija: nagli DKA, nizak C-peptid; GAD vrlo visok i kod neuroloških bolesti.', 'DM1: proveravati TSH, celijakiju, B12, Adisona.'] },
  ],
  test: [
    { q: 'Najčešće antitelo kod LADA:', o: ['GADA', 'IAA', 'Anti-TPO', 'ANA'], e: 'GAD.' },
    { q: 'Dete, GAD+ i IA-2A+, glukoza i HbA1c normalni:', o: ['Stadijum 1 tip 1 dijabetesa – praćenje', 'Nema rizika', 'Stadijum 3', 'MODY'], e: '≥ 2 antitela.' },
    { q: 'IAA posle 3 godine insulinske terapije:', o: ['Nema dijagnostičku vrednost', 'Potvrđuje tip 1', 'Isključuje tip 1', 'Znači LADA'], e: 'Antitela na egzogeni insulin.' },
    { q: 'Pacijent na nivolumabu, DKA, HbA1c 7,0 %, C-peptid nemerljiv:', o: ['Dijabetes izazvan imunoterapijom', 'Tip 2', 'MODY', 'Lažna hiperglikemija'], e: 'Brz razvoj – HbA1c još nije visok.' },
  ],
});

/* ================= POLIAUTOIMUNOST ================= */
addLesson({
  id: 'l_poliaut', m: 'auto', ic: '🔗', min: 16,
  t: 'Poliglandularni autoimuni sindromi i endokrina imunoterapija',
  d: 'APS tip 1 i tip 2, Adisonova bolest (antitela na 21-hidroksilazu), kombinacije sa štitastom, DM1, celijakijom i gastritisom, endokrini neželjeni efekti inhibitora kontrolnih tačaka (hipofizitis, tireoiditis, dijabetes, adrenalitis) i kako ih pratiti laboratorijski',
  uvod: 'Autoimune endokrine bolesti retko dolaze same. Osoba sa Adisonovom bolešću ima veliki rizik od Hašimota i dijabetesa tip 1; osoba sa tip 1 dijabetesom – od celijakije i Hašimota. U onkologiji, lekovi koji „puštaju” imunski sistem na tumor izazivaju upravo ove bolesti. Laboratorija tu radi kao sistem ranog upozorenja.',
  pre: ['l_atir', 'l_adm', 'l_adins'],
  cilj: ['prepoznaš kombinacije poliglandularnih sindroma', 'dokažeš autoimuni Adison', 'pratiš endokrine efekte imunoterapije'],
  rel: ['l_atir', 'l_adm', 'l_adins', 'l_hipof', 'l_orgaut', 'l_autvez'],
  steps: [
    { k: 't', h: 'Dva sindroma', b: [
      '<table class="mini"><tr><th></th><th>APS tip 1 (APECED)</th><th>APS tip 2</th></tr><tr><td>Uzrok</td><td>mutacija gena AIRE (autozomno recesivno) – timus ne uklanja autoreaktivne T-ćelije</td><td>poligenski (HLA-DR3/DR4)</td></tr><tr><td>Početak</td><td>detinjstvo</td><td>odrasli, žene 20–40</td></tr><tr><td>Bolesti</td><td>hronična kandidijaza, hipoparatireoidizam, Adison (trijada); i hipogonadizam, perniciozna anemija, hepatitis</td><td><b>Adison + Hašimoto/Grejvs ± DM1</b>; i celijakija, vitiligo, perniciozna anemija, prevremena insuficijencija jajnika</td></tr><tr><td>Antitela</td><td>na interferon-ω i -α (dijagnostička!), NALP5 (paratireoidea)</td><td>21-hidroksilaza, TPO, GAD…</td></tr></table>',
      'Pravilo: kod svake autoimune endokrine bolesti razmisli o ostalim – i kod svakog neobjašnjenog simptoma (umor, gubitak težine, hipoglikemije kod dijabetičara na stabilnoj dozi insulina → Adison!) proveri sledeću žlezdu.'] },
    { k: 't', h: 'Autoimuni Adison', b: [
      ['U razvijenim zemljama ~80–90 % primarne adrenalne insuficijencije je autoimuno. Dijagnoza: <b>nizak jutarnji kortizol</b> + <b>visok ACTH</b> (ili nedovoljan odgovor na Synacthen), <b>visok renin</b> (manjak aldosterona – nadbubreg je ceo zahvaćen), hiponatremija, hiperkalemija.', 'Uzrok: <b>antitela na 21-hidroksilazu</b> (21-OH) – pozitivna kod ~85–90 % autoimunog Adisona. Negativna antitela kod odraslog muškarca → isključiti adrenoleukodistrofiju (vrlo dugolančane masne kiseline), tuberkulozu, krvarenje, metastaze (CT).', 'Antitela na 21-OH kod osobe sa normalnom funkcijom (npr. otkrivena kod pacijenta sa DM1) – rizik razvoja Adisona; prvo raste renin, pa ACTH, pa pada kortizol – godišnje praćenje.', 'Kod dijabetičara: neobjašnjene hipoglikemije i smanjena potreba za insulinom; kod hipotireoze: uvođenje levotiroksina pre kortizola može izazvati adrenalnu krizu (T4 ubrzava razgradnju kortizola).'] ],
      key: 'Adison: kortizol ↓, ACTH ↑, renin ↑, anti-21-OH. Pre levotiroksina proveri nadbubreg kod sumnje.' },
    { k: 't', h: 'Imunoterapija tumora: endokrini neželjeni efekti', b: [
      '<table class="mini"><tr><th>Efekat</th><th>Lek (tipično)</th><th>Laboratorija</th></tr><tr><td><b>Tireoiditis</b> (najčešći)</td><td>anti-PD-1/PD-L1</td><td>prolazno fT4 ↑ / TSH ↓, zatim TSH ↑; anti-TPO često +, TRAb −</td></tr><tr><td><b>Hipofizitis</b></td><td>anti-CTLA-4 (ipilimumab)</td><td>nizak ACTH i kortizol (sekundarna adrenalna insuficijencija – opasno!), nizak TSH i fT4, nizak LH/FSH i testosteron; Na ↓; dijabetes insipidus redak</td></tr><tr><td><b>Dijabetes</b></td><td>anti-PD-1</td><td>nagla hiperglikemija/DKA, C-peptid ↓</td></tr><tr><td><b>Primarni adrenalitis</b></td><td>retko</td><td>kortizol ↓, ACTH ↑, renin ↑</td></tr><tr><td>Hipoparatireoidizam</td><td>vrlo retko</td><td>Ca ↓, PTH ↓</td></tr></table>',
      ['Praćenje: TSH i fT4, glukoza, elektroliti pre svakog ciklusa; jutarnji kortizol (i ACTH) periodično i kod simptoma (umor, glavobolja, mučnina, hipotenzija).', 'Zamka: kod hipofizitisa je i TSH nizak uz nizak fT4 – izgleda kao „eutireoidni bolesnik” ili tireoiditis u oporavku; fT4 je ključan. Kod nedostatka i kortizola i T4 – <b>prvo kortizol</b>, pa levotiroksin.', 'Ovi endokrini efekti su često <b>trajni</b> (hormonska nadoknada doživotno), ali se imunoterapija uglavnom ne prekida.'] ],
      key: 'Ipilimumab → hipofizitis (ACTH ↓, TSH ↓ + fT4 ↓). Anti-PD-1 → tireoiditis, DM. Prvo kortizol, pa T4.' },
    { k: 'case', h: 'Slučaj: dijabetičarka sa hipoglikemijama', b: 'Žena 29 godina, tip 1 dijabetes 10 godina, Hašimoto (Euthyrox). Poslednja 2 meseca česte hipoglikemije, smanjila insulin za 30 %, umor, želja za slanim, tamnija koža.',
      lab: [['Na', '129', 'mmol/L', '136–145', 'l'], ['K', '5,6', 'mmol/L', '3,5–5,1', 'h'], ['Kortizol 8 h', '74', 'nmol/L', '> 300', 'l'], ['ACTH', '480', 'ng/L', '< 46', 'h'], ['Renin', 'vrlo visok', '', '', 'h'], ['Anti-21-hidroksilaza', 'pozitivna', '', '', 'h'], ['HbA1c', '6,1', '%', '', '']],
      qs: [
        { q: 'Dijagnoza?', o: ['Autoimuna primarna adrenalna insuficijencija – APS tip 2 (DM1 + Hašimoto + Adison)', 'Previše insulina', 'Hipotireoza', 'Hipofizitis'], e: 'Kortizol nizak, ACTH visok (hiperpigmentacija), renin visok, Na ↓ K ↑, antitela na 21-OH. Manjak kortizola smanjuje glukoneogenezu i povećava osetljivost na insulin.' },
        { q: 'Lečenje i kontrola?', o: ['Hidrokortizon + fludrokortizon, edukacija o „pravilu bolesnog dana”; proveriti celijakiju i B12', 'Samo smanjiti insulin', 'Povećati Euthyrox', 'Samo so'], e: 'Fludrokortizon se titrira prema reninu i K.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod hipofizitisa od ipilimumaba TSH je visok.', false, 'TSH je nizak ili neprimereno normalan uz nizak fT4 – centralna hipotireoza.'],
      ['Kod istovremenog manjka kortizola i T4 prvo se daje hidrokortizon.', true, 'Levotiroksin bez kortizola može izazvati adrenalnu krizu.'],
      ['Antitela na interferon-ω su marker APS tip 1.', true, 'Gotovo kod svih pacijenata sa AIRE mutacijom.'],
      ['Hipoglikemije kod dijabetičara na stabilnoj dozi insulina mogu biti znak Adisonove bolesti.', true, 'Manjak kortizola.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Antitela štitaste i dijabetesa; nadbubreg; hipofiza; celijakija i gastritis; vežbaonica.', to: ['l_atir', 'l_adm', 'l_adins', 'l_hipof', 'l_orgaut', 'l_autvez'] },
    { k: 'sum', pts: ['APS-1: kandidijaza + hipoparatireoidizam + Adison; antitela na IFN-ω.', 'APS-2: Adison + autoimuna štitasta ± DM1 (+ celijakija, vitiligo, B12).', 'Autoimuni Adison: kortizol ↓, ACTH ↑, renin ↑, anti-21-OH.', 'Imunoterapija: tireoiditis (anti-PD-1), hipofizitis (anti-CTLA-4), DM, adrenalitis – pratiti TSH/fT4, glukozu, kortizol.', 'Prvo kortizol, pa levotiroksin.'] },
  ],
  test: [
    { q: 'Marker autoimunog Adisona:', o: ['Antitela na 21-hidroksilazu', 'Anti-TPO', 'GADA', 'ANA'], e: '21-OH.' },
    { q: 'Ipilimumab, umor, Na 128, TSH 0,3, fT4 8, kortizol 40:', o: ['Hipofizitis – hitno hidrokortizon', 'Tireoiditis', 'Primarni Adison', 'SIADH bez endokrinog uzroka'], e: 'Centralni manjak.' },
    { q: 'APS tip 2 najčešće kombinuje:', o: ['Adison i autoimunu bolest štitaste (± DM1)', 'Kandidijazu i hipoparatireoidizam', 'Celijakiju i PBC', 'Lupus i APS'], e: 'Schmidt sindrom.' },
  ],
});

/* ================= VEŽBAONICA ================= */
addLesson({
  id: 'l_endautvez', m: 'auto', ic: '🧩', min: 14,
  t: 'Vežbaonica: endokrina autoimunost',
  d: '10 nalaza – anti-TPO, TRAb, anti-Tg, postpartalni tireoiditis, antitela kod dijabetesa, C-peptid, Adison, imunoterapija',
  uvod: 'Za svaki nalaz: <b>da li antitelo izaziva bolest ili je samo marker?</b> <b>Da li je pravo vreme za merenje?</b> (IAA pre insulina, TRAb u trudnoći, anti-Tg uz Tg) <b>Koja je sledeća žlezda koju treba proveriti?</b>',
  pre: ['l_atir', 'l_adm', 'l_poliaut'],
  cilj: ['primeniš znanje o endokrinim autoantitelima'],
  rel: ['l_atir', 'l_adm', 'l_poliaut', 'l_stitvez', 'l_dmvez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['TSH', '6,4', '0,27–4,2', 'h'], ['fT4', '14', '12–22', ''], ['anti-TPO', '680', '< 34', 'h'], ['Žena', '30 god., planira trudnoću', '', '']]) + 'Postupak?', o: ['Subklinička hipotireoza sa anti-TPO + planiranje trudnoće → levotiroksin (cilj TSH < 2,5), kontrola u trudnoći', 'Ništa, ponoviti za 2 godine', 'Ponavljati anti-TPO svaka 3 meseca', 'Tireostatik'], e: 'Rizik da TSH dodatno poraste u trudnoći.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['TSH', '< 0,01', '', 'l'], ['fT4', '38', '12–22', 'h'], ['TRAb', '12,4', '< 1,75', 'h'], ['Oči', 'egzoftalmus', '', 'h']]) + 'Tumačenje?', o: ['Grejvsova bolest', 'Tireoiditis', 'Toksični adenom', 'Lažno pozitivan TRAb'], e: 'TRAb + oftalmopatija.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['TRAb na kraju 18 meseci metimazola', '9,8', '< 1,75', 'h'], ['TSH / fT4', 'normalni', '', '']]) + 'Šta očekivati posle prekida leka?', o: ['Visok rizik relapsa – razmotriti nastavak terapije ili definitivno lečenje', 'Trajna remisija', 'Hipotireozu', 'Ništa'], e: 'Visok TRAb pri prekidu = loša prognoza.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['TSH (3 meseca posle porođaja)', '0,05', '', 'l'], ['fT4', '26', '12–22', 'h'], ['TRAb', 'negativan', '', ''], ['anti-TPO', '520', '< 34', 'h']]) + 'Tumačenje?', o: ['Postpartalni tireoiditis, tireotoksična faza – beta-blokator, TSH za 4–8 nedelja', 'Postpartalni Grejvs – metimazol', 'Hipofizitis', 'Normalno'], e: 'TRAb negativan; očekuje se hipotireozna faza.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['Tireoglobulin (posle tireoidektomije + radiojoda)', '< 0,1', '', ''], ['anti-Tg', '45 → 180 (za godinu)', '< 115', 'h']]) + 'Tumačenje?', o: ['Moguć recidiv – anti-Tg ometaju Tg; ultrazvuk vrata, dalja dijagnostika', 'Izlečenje (Tg nemerljiv)', 'Hipotireoza', 'Greška – ignorisati'], e: 'Rastući anti-Tg je surogat-marker.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['GADA', '85', '< 10', 'h'], ['IA-2A', '+', '', 'h'], ['ZnT8A', '+', '', 'h'], ['Glukoza / HbA1c', 'normalni', '', ''], ['Dete', '7 god., brat ima DM1', '', '']]) + 'Tumačenje?', o: ['Stadijum 1 tip 1 dijabetesa – praćenje (OGTT/HbA1c), edukacija o simptomima, razmotriti teplizumab u stadijumu 2', 'Nema rizika dok je glukoza normalna', 'Odmah insulin', 'MODY'], e: '≥ 2 antitela.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['C-peptid (uz glukozu 11)', '1,9 nmol/L', '0,3–1,3', 'h'], ['GADA, IA-2A, ZnT8A', 'negativni', '', ''], ['BMI', '34', '', 'h']]) + 'Tumačenje?', o: ['Tip 2 dijabetes sa insulinskom rezistencijom', 'Tip 1', 'LADA', 'Insulinom'], e: 'Visok C-peptid, negativna antitela.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['Antitela', 'negativna (GAD, IA-2, ZnT8)', '', ''], ['C-peptid', 'očuvan', '', ''], ['Glukoza natašte', '6,6 godinama stabilno', '', 'h'], ['HbA1c', '6,3 %', '', 'h'], ['Porodica', 'majka i deda „blagi dijabetes”', '', '']]) + 'Tumačenje?', o: ['Sumnja na MODY (GCK) – genetski test; obično bez terapije', 'Tip 1', 'LADA', 'Tip 2 – odmah insulin'], e: 'Blaga stabilna hiperglikemija u generacijama.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['Terapija', 'pembrolizumab, 4. ciklus', '', ''], ['TSH', '0,02', '', 'l'], ['fT4', '31', '12–22', 'h'], ['TRAb', 'negativan', '', ''], ['Za 6 nedelja: TSH / fT4', '24 / 7', '', 'h']]) + 'Tumačenje?', o: ['Bezbolni tireoiditis od imunoterapije: tireotoksična pa hipotireozna faza → levotiroksin, imunoterapija se nastavlja', 'Grejvs', 'Hipofizitis', 'Laboratorijska greška'], e: 'Tipičan tok.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['Terapija', 'ipilimumab + nivolumab', '', ''], ['TSH', '0,4', '0,27–4,2', ''], ['fT4', '7', '12–22', 'l'], ['Kortizol 8 h', '45', '> 300', 'l'], ['ACTH', '6', '< 46', 'l'], ['Na', '127', '', 'l']]) + 'Tumačenje i prvi korak?', o: ['Hipofizitis (centralna adrenalna insuficijencija i hipotireoza) – prvo hidrokortizon, pa levotiroksin', 'Tireoiditis – samo levotiroksin', 'Primarni Adison', 'SIADH'], e: 'TSH „normalan” uz nizak fT4 = centralno. Kortizol pre T4.' },
    { k: 'sum', pts: ['Anti-TPO: marker, jednom; TRAb: uzrok, prognoza, trudnoća.', 'Postpartalni tireoiditis: TRAb−; anti-Tg uz svaki Tg.', 'DM: ≥ 2 antitela = stadijum 1; C-peptid razvrstava; MODY kod negativnih u porodici.', 'Imunoterapija: tireoiditis, hipofizitis (prvo kortizol!), DM.'] },
  ],
  test: [
    { q: 'Koje antitelo direktno izaziva bolest?', o: ['TRAb', 'anti-TPO', 'anti-Tg', 'GADA'], e: 'Stimuliše receptor.' },
    { q: 'IAA je pouzdan:', o: ['Pre ili u prvim danima insulinske terapije', 'Posle 5 godina insulina', 'Samo kod odraslih', 'Nikad'], e: 'Egzogeni insulin.' },
    { q: 'Nizak fT4, nizak/normalan TSH, nizak kortizol na imunoterapiji:', o: ['Hipofizitis', 'Hašimoto', 'Grejvs', 'Normalan nalaz'], e: 'Centralno.' },
  ],
});

(function () {
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_hipot', ['l_atir']); add('l_tirtox', ['l_atir']); add('l_dm', ['l_adm']); add('l_adins', ['l_poliaut']); add('l_orgaut', ['l_poliaut']); add('l_lt4', ['l_atir']); add('l_trud', ['l_atir']);
})();
