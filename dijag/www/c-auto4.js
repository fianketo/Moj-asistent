/* Autoimuna dijagnostika 4: paratireoidea i jajnici */
'use strict';

/* ================= PARATIREOIDEA ================= */
const sig = (mid, lo, hi, a, b) => { const p = []; for (let x = a; x <= b + 1e-9; x += 0.05) p.push([+x.toFixed(2), +(lo + (hi - lo) / (1 + Math.exp((x - mid) / 0.06))).toFixed(2)]); return p; };
const F_CASR = LINE({ xmin: 0.9, xmax: 1.6, ymax: 11, ymin: 0, xt: [0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6], yt: [2, 4, 6, 8, 10], xl: 'jonizovani Ca (mmol/L)', yl: 'PTH (pmol/L)', al: 'Kalcijumski senzor (CaSR) i pomeranje zadate tačke',
  s: [{ p: sig(1.2, 1, 10, 0.9, 1.6), c: 'a', l: 'normalno', lx: 1.31, ly: 1.9, la: 'start' },
    { p: sig(1.05, 0.6, 9, 0.9, 1.6), c: 'b', l: 'aktivirajuća', lx: 0.92, ly: 1.0, la: 'start' },
    { p: sig(1.38, 1, 10, 0.9, 1.6), c: 'd', l: 'blokirajuća', lx: 1.42, ly: 8.5, la: 'start' }] });
addLesson({
  id: 'l_apth', m: 'auto', ic: '🦴', min: 22,
  t: 'Autoimuna paratireoidea i kalcijumski senzor',
  d: 'Autoimuni hipoparatireoidizam (APS tip 1, antitela na NALP5), antitela na kalcijumski senzor (CaSR) – aktivirajuća i blokirajuća, autoimuna hipokalciurična hiperkalcemija, diferencijalna dijagnoza hipoparatireoidizma (operacija, magnezijum, 22q11, CaSR mutacije, pseudohipoparatireoidizam), praćenje terapije',
  uvod: 'Paratireoidne žlezde „mere” kalcijum preko <b>kalcijumskog senzora (CaSR)</b> na svojoj membrani: kad je Ca nizak – luče PTH, kad je visok – prestaju. Autoimunost može da (1) <b>razori</b> paratireoidne ćelije, ili (2) stvori antitela koja <b>prevare senzor</b> – pa žlezda pogrešno „vidi” kalcijum kao previsok ili prenizak. Najčešći uzrok hipoparatireoidizma je ipak hirurški; autoimuni treba tražiti kada operacije nije bilo.',
  pre: ['l_ca', 'l_poliaut'],
  cilj: ['razlikuješ uzroke hipoparatireoidizma prema PTH, Mg i anamnezi', 'objasniš kako antitela na CaSR menjaju zadatu tačku', 'prepoznaš autoimunu hipokalciuričnu hiperkalcemiju', 'pratiš terapiju hipoparatireoidizma'],
  rel: ['l_ca', 'l_kost', 'l_poliaut', 'l_elvez', 'l_aov', 'l_ptovez'],
  steps: [
    { k: 't', h: 'Hipoparatireoidizam: obrazac', b: [
      ['<b>Ca nizak</b> (korigovani ili jonizovani), <b>fosfat visok</b> (bez PTH bubreg ne izbacuje fosfat), <b>PTH nizak ili neprimereno „normalan”</b> (kod niskog Ca PTH bi morao biti visok!).', 'Mg obavezno: <b>teški manjak Mg</b> (< 0,4 mmol/L – IPP, diuretici, alkohol, cisplatin) koči lučenje i dejstvo PTH – funkcionalni hipoparatireoidizam koji prolazi nadoknadom Mg. Višak Mg takođe koči PTH.', '<b>Kalcijum u urinu</b>: bez PTH bubreg gubi Ca – kod lečenja kalcijumom i vitaminom D lako nastaje hiperkalciurija.', '1,25(OH)₂D nizak (PTH ne stimuliše 1α-hidroksilazu).', 'Klinički: trnjenje oko usta i prstiju, grčevi, Hvostekov i Trousseauov znak, produžen QT, kalcifikacije bazalnih ganglija i katarakta kod dugotrajne bolesti.'],
      '<table class="mini"><tr><th>Uzrok</th><th>Tragovi</th></tr><tr><td><b>Posle operacije vrata</b> (najčešće, ~75 %)</td><td>tireoidektomija; prolazni (gladne kosti, edem) ili trajni &gt; 6–12 meseci</td></tr><tr><td><b>Autoimuni – APS tip 1</b></td><td>dete, hronična kandidijaza, kasnije Adison; antitela na <b>interferon-ω</b> i <b>NALP5</b> (paratireoidni antigen), gen AIRE</td></tr><tr><td><b>Antitela koja aktiviraju CaSR</b></td><td>izolovan ili uz druge autoimune bolesti; može biti reverzibilan</td></tr><tr><td><b>Genetski</b></td><td>22q11 delecija (DiGeorge: srce, timus, lice; može se otkriti tek u odraslom dobu), aktivirajuća mutacija CaSR (ADH1 – izražena hiperkalciurija)</td></tr><tr><td><b>Infiltracija</b></td><td>hemohromatoza, talasemija (gvožđe), Vilson, metastaze, radiojod retko</td></tr><tr><td><b>Pseudohipoparatireoidizam</b></td><td>Ca ↓, P ↑, ali <b>PTH visok</b> – rezistencija na PTH (GNAS); kratki četvrti metakarpus, okruglo lice</td></tr></table>'],
      key: 'Ca ↓ + P ↑ + PTH nizak/„normalan” = hipoparatireoidizam. Prvo Mg i anamneza operacije. PTH visok → pseudohipoparatireoidizam.' },
    { k: 't', h: 'Antitela na kalcijumski senzor', b: [
      'CaSR je receptor na paratireoidnim ćelijama (i u bubregu) koji kontroliše PTH. Odnos Ca i PTH je sigmoidna kriva; njen sredina je „zadata tačka”.',
      ['<b>Aktivirajuća antitela na CaSR</b>: senzor „misli” da je Ca visok i kada je nizak → PTH se ne luči → <b>hipokalcemija sa niskim PTH</b> bez razaranja žlezde. Kriva se pomera <b>ulevo</b>. Opisano izolovano i uz druge autoimune bolesti (APS-1, celijakija, Hašimoto); može spontano proći, jer žlezda nije oštećena. Antitela se dokazuju funkcionalnim testom (specijalizovane laboratorije).', '<b>Blokirajuća antitela na CaSR</b>: senzor „ne vidi” kalcijum → PTH ostaje normalan ili blago povišen i pri visokom Ca; u bubregu CaSR ne reaguje → kalcijum se zadržava → <b>autoimuna hipokalciurična hiperkalcemija</b>. Kriva se pomera <b>udesno</b>. Liči na <b>porodičnu hipokalciuričnu hiperkalcemiju (FHH)</b> (inaktivirajuća mutacija CaSR), ali nastaje u odraslom dobu, bez porodice, često uz druge autoimune bolesti; može odgovoriti na kortikosteroide.'],
      'Praktično: kod hiperkalcemije sa normalnim/blago visokim PTH uvek izračunati <b>odnos klirensa Ca i kreatinina</b> (CCCR = [Ca urin × kreatinin serum] / [Ca serum × kreatinin urin]); <b>&lt; 0,01</b> govori za FHH ili blokirajuća antitela (nema koristi od operacije!), &gt; 0,02 za primarni hiperparatireoidizam.'],
      v: F_CASR,
      key: 'Aktivirajuća anti-CaSR → hipokalcemija, nizak PTH. Blokirajuća → hiperkalcemija, „normalan” PTH, niska kalciurija (kao FHH).' },
    { k: 't', h: 'Preanalitika i zamke', b: [
      ['<b>PTH</b>: stabilniji u <b>EDTA plazmi</b> nego u serumu; brzo odvojiti. Različiti testovi (2. i 3. generacija) mere različite fragmente – kod HBB razlike su velike; pratiti istom metodom.', '<b>Biotin</b> u visokim dozama – lažno nizak PTH kod nekih sendvič-testova (može izgledati kao hipoparatireoidizam!).', '<b>Kalcijum</b>: korigovati prema albuminu ili meriti <b>jonizovani</b> (kritično bolesni, poremećaji pH – alkaloza snižava jonizovani Ca). EDTA kontaminacija – lažno niži Ca (i K ↑).', '<b>Hiperfosfatemija</b> lažna: hemoliza, paraproteini (neke metode), uzorak koji stoji.', 'Kod nove hipokalcemije posle tireoidektomije PTH 4–24 h posle operacije predviđa potrebu za terapijom (< ~1,5 pmol/L – visok rizik).'] ],
      key: 'PTH u EDTA plazmi, ista metoda; biotin lažno snižava PTH; meri jonizovani Ca kod sumnje.' },
    { k: 't', h: 'Praćenje terapije hipoparatireoidizma', b: [
      ['Cilj nije normalan, nego <b>nisko-normalan Ca</b> (korigovani ~2,0–2,25 mmol/L) bez simptoma – viši Ca bez PTH vodi u hiperkalciuriju, kamence i nefrokalcinozu.', 'Lekovi: kalcijum + <b>aktivni vitamin D</b> (kalcitriol, alfakalcidol – ne zavise od 1α-hidroksilaze kojoj treba PTH) + 25(OH)D nadoknada; kod nekih pacijenata zamenska terapija PTH.', 'Pratiti: <b>Ca, P, Mg, kreatinin</b> (na početku nedeljno, zatim na 3–6 meseci), <b>kalcijum u 24-h urinu</b> (cilj < 7,5 mmol/dan kod muškaraca, < 6,25 kod žena), <b>Ca × P proizvod</b> < ~4,4 mmol²/L² (rizik kalcifikacija), ultrazvuk bubrega.', 'Tiazidi smanjuju kalciuriju; hidrohlorotiazid se ne daje kod ADH1 bez nadzora.', 'Trudnoća menja potrebe (placenta pravi kalcitriol, PTHrP) – često Ca raste i doza se smanjuje; posle porođaja i tokom dojenja – česte kontrole.'] ],
      key: 'Hipoparatireoidizam: Ca nisko-normalan, urinarni Ca i Ca×P pod kontrolom, aktivni vitamin D.' },
    { k: 'case', h: 'Slučaj: grčevi bez operacije', b: 'Žena 36 godina, Hašimoto i celijakija. Nikada nije operisala vrat. Poslednjih meseci trnjenje prstiju i grčevi u šakama. Ne uzima IPP ni diuretike.',
      lab: [['Ca korigovani', '1,82', 'mmol/L', '2,15–2,55', 'l'], ['Jonizovani Ca', '0,94', 'mmol/L', '1,15–1,30', 'l'], ['Fosfat', '1,74', 'mmol/L', '0,8–1,5', 'h'], ['PTH', '1,2', 'pmol/L', '1,6–6,9', 'l'], ['Mg', '0,82', 'mmol/L', '0,7–1,0', ''], ['25(OH)D', '62', 'nmol/L', '50–125', ''], ['Kreatinin', '68', 'µmol/L', '', ''], ['Biotin', 'ne uzima', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Neoperativni hipoparatireoidizam kod osobe sa autoimunim bolestima – verovatno autoimuni (destruktivni ili aktivirajuća antitela na CaSR)', 'Manjak vitamina D', 'Pseudohipoparatireoidizam', 'Hipomagnezijemija'], e: 'Ca ↓, P ↑, PTH nizak, Mg i vitamin D normalni, nema operacije ni lekova. Dalje: antitela na CaSR i NALP5 (specijalizovano), isključiti 22q11 i ADH1 (Ca u urinu, porodica), proveriti nadbubreg (APS).' },
        { q: 'Zašto je važna celijakija u ovom slučaju?', o: ['Malapsorpcija kalcijuma i vitamina D može otežati lečenje – bezglutenska ishrana je deo terapije; ujedno ukazuje na poliautoimunost', 'Nema veze', 'Celijakija izaziva hiperparatireoidizam', 'Celijakija daje lažno nizak PTH'], e: 'Neregulisana celijakija povećava potrebu za kalcijumom i vitaminom D.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod hipokalcemije PTH u „normalnom” opsegu isključuje hipoparatireoidizam.', false, 'Uz nizak Ca PTH mora biti visok; „normalan” je neprimeren.'],
      ['Teški manjak magnezijuma može izazvati funkcionalni hipoparatireoidizam.', true, 'Mg je potreban za lučenje i dejstvo PTH.'],
      ['Blokirajuća antitela na CaSR daju hiperkalcemiju sa niskom kalciurijom.', true, 'Liči na FHH.'],
      ['Kod pseudohipoparatireoidizma PTH je nizak.', false, 'PTH je visok – rezistencija tkiva.'],
      ['Cilj terapije hipoparatireoidizma je Ca u gornjoj polovini opsega.', false, 'Nisko-normalan, zbog rizika hiperkalciurije.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Kalcijum, PTH i magnezijum; kost i vitamin D; poliglandularni sindromi; jajnici; vežbaonica.', to: ['l_ca', 'l_kost', 'l_poliaut', 'l_aov', 'l_ptovez'] },
    { k: 'sum', pts: ['Hipoparatireoidizam: Ca ↓, P ↑, PTH nizak/neprimereno normalan; prvo Mg i anamneza operacije.', 'Autoimuni: APS-1 (NALP5, IFN-ω), aktivirajuća anti-CaSR (reverzibilno).', 'Blokirajuća anti-CaSR: hiperkalcemija, PTH normalan, CCCR < 0,01 – kao FHH, bez operacije.', 'PTH u EDTA, ista metoda; biotin lažno snižava; jonizovani Ca.', 'Terapija: nisko-normalan Ca, urinarni Ca, Ca×P, aktivni vitamin D.'] },
  ],
  test: [
    { q: 'Ca 1,9, P 1,8, PTH 1,0, Mg 0,25, pacijent na IPP godinama:', o: ['Funkcionalni hipoparatireoidizam zbog manjka Mg – nadoknaditi Mg', 'Autoimuni hipoparatireoidizam', 'Pseudohipoparatireoidizam', 'Manjak vitamina D'], e: 'Mg koči PTH.' },
    { q: 'Ca 2,85, PTH 6,1, CCCR 0,004, bez porodične anamneze, uz Hašimoto:', o: ['Moguća autoimuna hipokalciurična hiperkalcemija (blokirajuća anti-CaSR) – ne operisati', 'Primarni hiperparatireoidizam – operacija', 'Trovanje vitaminom D', 'Sarkoidoza'], e: 'Niska kalciurija.' },
    { q: 'Ca nizak, P visok, PTH visok, kratki metakarpusi:', o: ['Pseudohipoparatireoidizam', 'Hipoparatireoidizam', 'Manjak vitamina D', 'HBB'], e: 'Rezistencija na PTH.' },
    { q: 'Antitela specifična za paratireoidnu autoimunost u APS-1:', o: ['NALP5', 'TPO', 'GAD', '21-hidroksilaza'], e: 'Paratireoidni antigen.' },
  ],
});

/* ================= JAJNICI ================= */
addLesson({
  id: 'l_aov', m: 'auto', ic: '🌸', min: 22,
  t: 'Prevremena insuficijencija jajnika i autoimuni ooforitis',
  d: 'Definicija POI (FSH, estradiol, AMH), uzroci (genetski – Tarner, FMR1; autoimuni; jatrogeni), antitela na steroidne ćelije (SCC, 17α-OH, 21-OH) i veza sa Adisonovom bolešću, zašto antitela na jajnik nisu pouzdana, skrining štitaste i nadbubrega, praćenje i hormonska nadoknada',
  uvod: 'Kada jajnici prestanu da rade pre 40. godine, to se zove <b>prevremena insuficijencija jajnika (POI)</b> – javlja se kod ~1–3 % žena. Uzrok se često ne nađe, ali se uvek traži: genetski (hromozomi, FMR1), jatrogeni (hemoterapija, zračenje, operacija) i <b>autoimuni</b>. Autoimuni oblik je važan jer najavljuje opasnu udruženu bolest – <b>Adisonovu</b>.',
  pre: ['l_pcos', 'l_aadr'],
  cilj: ['postaviš laboratorijsku dijagnozu POI', 'sprovedeš ispitivanje uzroka', 'objasniš značaj antitela na steroidne ćelije i 21-hidroksilazu', 'znaš zašto se „antitela na jajnik” ne koriste', 'pratiš ženu sa POI'],
  rel: ['l_pcos', 'l_prl', 'l_aadr', 'l_poliaut', 'l_atir', 'l_kost', 'l_ptovez'],
  steps: [
    { k: 't', h: 'Dijagnoza POI', b: [
      ['<b>Izostanak ili proređenje menstruacija ≥ 4 meseca</b> kod žene < 40 godina.', '<b>FSH povišen (> 25 IU/L)</b> u <b>dva merenja u razmaku ≥ 4 nedelje</b> – jedan nalaz nije dovoljan (FSH kod POI fluktuira; povremeno sazri folikul i čak je moguća trudnoća, ~5–10 %).', '<b>Estradiol nizak</b> (može povremeno biti normalan).', '<b>AMH nizak</b> (kod većine) – podrška dijagnozi, ali nije kriterijum.', 'Pre toga isključiti: trudnoću (hCG!), hiperprolaktinemiju, hipotireozu, funkcionalnu hipotalamusnu amenoreju (tada je FSH nizak), PCOS (FSH normalan, AMH visok).'],
      '<table class="mini"><tr><th></th><th>FSH</th><th>Estradiol</th><th>AMH</th></tr><tr><td>POI</td><td>↑↑</td><td>↓</td><td>↓</td></tr><tr><td>Hipotalamusna amenoreja</td><td>↓/N</td><td>↓</td><td>N</td></tr><tr><td>PCOS</td><td>N</td><td>N</td><td>↑</td></tr><tr><td>Hiperprolaktinemija</td><td>↓/N</td><td>↓</td><td>N</td></tr></table>'],
      key: 'POI: < 40 god., amenoreja ≥ 4 meseca, FSH > 25 dva puta (≥ 4 nedelje razmaka).' },
    { k: 't', h: 'Traženje uzroka', b: [
      ['<b>Kariotip</b> – Tarnerov sindrom i mozaicizmi (45,X/46,XX), delovi Y hromozoma (rizik tumora gonada!).', '<b>FMR1 premutacija</b> (55–200 CGG ponavljanja) – kod ~3–15 % POI; važno za porodicu (sindrom fragilnog X kod potomaka, tremor/ataksija kod muških srodnika).', '<b>Autoimunost</b> (vidi dalje): antitela na 21-hidroksilazu (i SCC), TSH i anti-TPO, glukoza/HbA1c, po indikaciji tTG-IgA i B12.', '<b>Jatrogeni</b>: alkilirajući citostatici (ciklofosfamid), zračenje karlice, operacije jajnika.', 'Ostalo: galaktozemija, infekcije (zaušci), genetski paneli kod porodične POI.'] ],
      key: 'POI: kariotip, FMR1, antitela na 21-OH, TSH/anti-TPO – kod svake.' },
    { k: 't', h: 'Autoimuni ooforitis: šta se zaista meri', b: [
      'Kod autoimunog ooforitisa udruženog sa adrenalnom autoimunošću, limfociti napadaju <b>teka ćelije</b> rastućih folikula – one koje stvaraju steroide (isti enzimi kao u nadbubregu: SCC, 17α-hidroksilaza). Folikuli u mirovanju su u početku pošteđeni.',
      ['<b>Antitela na steroidne ćelije (SCA)</b> – imunofluorescencija na tkivu nadbubrega/jajnika/testisa; ciljni antigeni su <b>P450scc i 17α-hidroksilaza</b>. Najspecifičniji marker autoimunog ooforitisa – ali pozitivna gotovo samo kada postoji i adrenalna autoimunost.', '<b>Antitela na 21-hidroksilazu</b> – najpraktičniji test (dostupan): kod POI pozitivna kod ~4–8 %; tada je rizik da žena dobije <b>Adisonovu bolest</b> veliki (~50 % u narednim godinama) → praćenje renina, ACTH, kortizola i edukacija o krizi.', '<b>„Antitela na jajnik” (AOA)</b> – komercijalni ELISA testovi protiv slabo definisanih antigena: <b>nepouzdani</b> (pozitivni kod zdravih, kod IVF postupaka, negativni kod potvrđenih slučajeva) – <b>ne preporučuju se</b>.', 'Kod autoimunog ooforitisa sa očuvanim granuloza ćelijama <b>inhibin B</b> i <b>AMH</b> u početku mogu biti relativno očuvani (granuloza radi, teka ne daje androgene za estradiol), a ultrazvuk pokazuje cistično uvećane jajnike sa folikulima – ponekad se pogrešno tumači.', 'Udruženost: <b>autoimuna bolest štitaste kod ~15–30 %</b> žena sa POI (najčešća!), dijabetes tip 1, vitiligo, miastenija, perniciozna anemija.'] ],
      key: 'Kod POI meri anti-21-OH (rizik Adisona). Antitela na jajnik (AOA) – ne. Štitasta je najčešća udružena bolest.' },
    { k: 't', h: 'Praćenje žene sa POI', b: [
      ['<b>Hormonska nadoknada</b> (estrogen + progestagen) do prosečnog doba menopauze (~51 godina) – štiti kost, srce, mozak; nije isto što i HRT u menopauzi (doza je fiziološka).', '<b>Kost</b>: denzitometrija pri dijagnozi; 25(OH)D, Ca.', '<b>Kardiovaskularni rizik</b>: lipidi, pritisak, glukoza.', '<b>Autoimunost</b>: TSH (± anti-TPO) jednom godišnje; ako je anti-21-OH pozitivna – renin, ACTH, kortizol godišnje; ako je bila negativna – ponoviti kod simptoma.', '<b>Plodnost</b>: spontana trudnoća moguća (~5–10 %) – ako žena ne želi trudnoću, i dalje je potrebna kontracepcija; donacija jajnih ćelija najuspešnija opcija.', 'Kod Adisonove bolesti i pozitivnih SCC antitela – razgovarati ranije o planiranju porodice i zamrzavanju jajnih ćelija.'] ],
      key: 'POI: nadoknada do ~51 god., kost, srce, TSH godišnje, nadbubreg ako je anti-21-OH+; moguća trudnoća.' },
    { k: 'case', h: 'Slučaj: amenoreja sa 29 godina', b: 'Žena 29 godina, 8 meseci bez menstruacije, valunzi, umor, malo smršala, želja za slanim. Test na trudnoću negativan.',
      lab: [['FSH (2 merenja, 6 nedelja razmaka)', '68 / 74', 'IU/L', '', 'h'], ['Estradiol', '< 40', 'pmol/L', '', 'l'], ['AMH', '0,4', 'pmol/L', '', 'l'], ['Prolaktin', '14', 'µg/L', '< 25', ''], ['TSH', '5,8', 'mIU/L', '0,27–4,2', 'h'], ['anti-TPO', '420', 'IU/mL', '< 34', 'h'], ['Anti-21-OH', 'pozitivna', '', '', 'h'], ['Na / K', '133 / 5,2', 'mmol/L', '', 'l'], ['Kortizol 8 h / ACTH', '210 / 180', 'nmol/L / ng/L', '', 'h'], ['Kariotip / FMR1', '46,XX / normalan', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Autoimuna POI u sklopu poliglandularnog sindroma: Hašimoto + rana Adisonova bolest (anti-21-OH, ACTH ↑, Na ↓, K ↑)', 'Menopauza – samo HRT', 'Hiperprolaktinemija', 'Tarnerov sindrom'], e: 'POI sa normalnim kariotipom i FMR1, pozitivna antitela na 21-OH i znaci adrenalne insuficijencije.' },
        { q: 'Redosled lečenja?', o: ['Prvo potvrditi i lečiti adrenalnu insuficijenciju (Synacthen, hidrokortizon), zatim levotiroksin, pa estrogenska nadoknada', 'Prvo levotiroksin', 'Prvo estrogen', 'Samo pratiti'], e: 'Levotiroksin pre kortizola može pogoršati adrenalnu insuficijenciju.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Jedan povišen FSH dovoljan je za dijagnozu POI.', false, 'Potrebna su dva merenja u razmaku ≥ 4 nedelje.'],
      ['Antitela na jajnik (AOA) su pouzdan test za autoimuni ooforitis.', false, 'Nepouzdana; koriste se antitela na 21-OH/SCC.'],
      ['Žena sa POI i pozitivnim antitelima na 21-hidroksilazu treba praćenje nadbubrega.', true, 'Visok rizik Adisonove bolesti.'],
      ['Kod POI trudnoća je nemoguća.', false, 'Spontano ~5–10 %.'],
      ['Kod POI uvek treba uraditi kariotip.', true, 'Tarner i mozaicizmi, Y materijal.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'PCOS i amenoreja; prolaktin; autoimuni nadbubreg; poliglandularni sindromi; štitasta; kost; vežbaonica.', to: ['l_pcos', 'l_prl', 'l_aadr', 'l_poliaut', 'l_atir', 'l_kost', 'l_ptovez'] },
    { k: 'sum', pts: ['POI: < 40 god., amenoreja ≥ 4 meseca, FSH > 25 dva puta, estradiol ↓, AMH ↓.', 'Isključiti trudnoću, prolaktin, štitastu, hipotalamus, PCOS.', 'Uzroci: kariotip, FMR1, autoimuni, jatrogeni.', 'Autoimuni: SCA/SCC/17-OH i anti-21-OH (rizik Adisona); AOA nepouzdana; štitasta kod 15–30 %.', 'Praćenje: nadoknada do ~51 god., kost, lipidi, TSH, nadbubreg; moguća trudnoća.'] },
  ],
  test: [
    { q: 'Najkorisniji autoimuni test kod POI:', o: ['Antitela na 21-hidroksilazu (± SCC)', 'Antitela na jajnik (ELISA)', 'ANA', 'ANCA'], e: 'Rizik Adisona.' },
    { q: 'FSH 80 i 72 (razmak 6 nedelja), 33 godine, amenoreja 6 meseci:', o: ['Prevremena insuficijencija jajnika', 'PCOS', 'Hipotalamusna amenoreja', 'Normalan ciklus'], e: 'Kriterijumi ispunjeni.' },
    { q: 'Najčešća udružena autoimuna bolest kod POI:', o: ['Autoimuna bolest štitaste', 'Adison', 'Celijakija', 'Miastenija'], e: '15–30 %.' },
    { q: 'Genetski test obavezan kod POI:', o: ['Kariotip i FMR1', 'HLA-B27', 'BRCA', 'JAK2'], e: 'Tarner, fragilni X premutacija.' },
  ],
});

/* ================= VEŽBAONICA ================= */
addLesson({
  id: 'l_ptovez', m: 'auto', ic: '🧩', min: 12,
  t: 'Vežbaonica: paratireoidea i jajnici',
  d: '8 nalaza – uzroci hipokalcemije, anti-CaSR, FHH, pseudohipoparatireoidizam, POI i njeni uzroci, autoimunost',
  uvod: 'Paratireoidea: <b>Ca, P, PTH, Mg, urinarni Ca</b> – i anamneza operacije. Jajnici: <b>FSH dva puta, estradiol, AMH</b> – pa kariotip, FMR1, anti-21-OH, TSH.',
  pre: ['l_apth', 'l_aov'],
  cilj: ['primeniš znanje o paratireoidnoj i ovarijalnoj autoimunosti'],
  rel: ['l_apth', 'l_aov', 'l_ca', 'l_adhvez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Ca', '1,78', '2,15–2,55', 'l'], ['P', '1,9', '0,8–1,5', 'h'], ['PTH', '< 0,5', '1,6–6,9', 'l'], ['Anamneza', 'totalna tireoidektomija pre 2 godine', '', '']]) + 'Tumačenje?', o: ['Trajni postoperativni hipoparatireoidizam', 'Autoimuni hipoparatireoidizam', 'Manjak vitamina D', 'Pseudohipoparatireoidizam'], e: 'Najčešći uzrok.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['Ca', '1,95', '', 'l'], ['PTH', '9,8', '1,6–6,9', 'h'], ['P', '0,6', '0,8–1,5', 'l'], ['25(OH)D', '14', '50–125', 'l']]) + 'Tumačenje?', o: ['Sekundarni hiperparatireoidizam zbog manjka vitamina D', 'Hipoparatireoidizam', 'Pseudohipoparatireoidizam', 'Anti-CaSR'], e: 'P je nizak, PTH visok.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['Ca', '2,74', '', 'h'], ['PTH', '5,8', '1,6–6,9', ''], ['CCCR', '0,006', '', 'l'], ['Majka i brat', 'isti nalaz godinama', '', '']]) + 'Tumačenje?', o: ['Porodična hipokalciurična hiperkalcemija (FHH) – bez operacije', 'Primarni hiperparatireoidizam', 'Blokirajuća anti-CaSR', 'Trovanje vitaminom D'], e: 'Porodica + niska kalciurija.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['Ca', '1,9', '', 'l'], ['PTH', '0,9', '', 'l'], ['Ca u 24-h urinu (bez terapije)', '8,4 mmol', '< 7,5', 'h'], ['Otac', 'ista hipokalcemija', '', '']]) + 'Tumačenje?', o: ['Autozomno dominantna hipokalcemija (aktivirajuća mutacija CaSR) – oprez sa kalcijumom (nefrokalcinoza)', 'Postoperativni', 'Manjak Mg', 'Pseudohipoparatireoidizam'], e: 'Hiperkalciurija uprkos hipokalcemiji.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['FSH', '9 i 7 (2 merenja)', '', ''], ['Estradiol', 'nizak', '', 'l'], ['AMH', 'normalan', '', ''], ['BMI', '17,5, maratonka', '', 'l']]) + 'Tumačenje?', o: ['Funkcionalna hipotalamusna amenoreja – ne POI', 'POI', 'PCOS', 'Tarner'], e: 'FSH nizak/normalan.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['FSH', '62 i 88', '', 'h'], ['Starost', '24 godine', '', ''], ['Kariotip', '45,X/46,XX', '', 'h']]) + 'Tumačenje?', o: ['POI zbog mozaičnog Tarnerovog sindroma – srce (aorta), bubrezi, štitasta, sluh', 'Autoimuna POI', 'FMR1', 'Hipotalamusna amenoreja'], e: 'Mozaicizam.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['POI', 'potvrđena', '', ''], ['Kariotip, FMR1', 'normalni', '', ''], ['Anti-21-OH', 'pozitivna', '', 'h'], ['Kortizol, ACTH, Na, K', 'normalni', '', ''], ['Renin', 'blago povišen', '', 'h']]) + 'Postupak?', o: ['Rani stadijum adrenalne autoimunosti – godišnje renin, ACTH, kortizol, Synacthen po potrebi; edukacija o krizi', 'Odmah hidrokortizon', 'Ništa', 'Antitela na jajnik'], e: 'Visok rizik Adisona.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['Antitela na jajnik (ELISA)', 'pozitivna', '', 'h'], ['FSH, AMH, ciklus', 'normalni', '', ''], ['Žena', '32 god., IVF priprema', '', '']]) + 'Tumačenje?', o: ['Nalaz bez kliničkog značaja – test nije pouzdan', 'Autoimuni ooforitis', 'POI', 'Hitno imunosupresija'], e: 'AOA se ne preporučuju.' },
    { k: 'sum', pts: ['Hipokalcemija: PTH nizak → hipoparatireoidizam (operacija, Mg, autoimuni, genetski); PTH visok → vitamin D ili pseudohipopara.', 'Hiperkalcemija + PTH N + niska kalciurija → FHH ili blokirajuća anti-CaSR.', 'POI: FSH ↑ dva puta; kariotip, FMR1, anti-21-OH, TSH; AOA ne.'] },
  ],
  test: [
    { q: 'Hipokalcemija sa visokim P i visokim PTH:', o: ['Pseudohipoparatireoidizam (ili HBB)', 'Hipoparatireoidizam', 'Manjak Mg', 'FHH'], e: 'Rezistencija na PTH.' },
    { q: 'POI se potvrđuje:', o: ['FSH > 25 dva puta u razmaku ≥ 4 nedelje', 'Jednim AMH', 'Antitelima na jajnik', 'Estradiolom'], e: 'Kriterijum.' },
  ],
});

(function () {
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_ca', ['l_apth']); add('l_pcos', ['l_aov']); add('l_aadr', ['l_aov']); add('l_poliaut', ['l_apth', 'l_aov']);
})();
