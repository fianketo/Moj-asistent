/* Endokrinologija – od čega još zavisi (povezivanje tvrdnji sa drugim faktorima i lekcijama) */
'use strict';

ZAV('l_osa', [
  ['kada ga je mnogo – tropni hormon pada', 'zdrave hipofize i hipotalamusa – posle tumora, operacije, zračenja ili dugotrajnih glukokortikoida tropni hormon ne mora da reaguje', 'l_hipof'],
  ['Isti smer = centralno (hipofiza).', '~ili, kada su oba visoka, rezistencija tkiva ili lažan nalaz', 'l_endozak'],
  ['pod uslovom da je hipofiza zdrava', 'trenutka – u prvim mesecima lečenja hipertireoze i kod teške bolesti TSH kasni ili je potisnut', 'l_tirtox'],
  ['Ukupni hormon prati nosač', 'estrogena (trudnoća i pilula dižu TBG, CBG i SHBG), jetre i teške bolesti (nosači padaju)', 'l_trud'],
  ['višak supresijom (ne može da se ugasi)', 'lekova koji ubrzavaju razgradnju deksametazona (karbamazepin, fenitoin, rifampicin) i estrogena (CBG ↑)', 'l_kort'],
]);
ZAV('l_hipof', [
  ['Prolaktin je jedini koji raste kad peteljka popusti.', 'lekova i štitaste – antipsihotici i metoklopramid prekidaju dopaminsku kočnicu, a hipotireoza diže TRH', 'l_prl'],
  ['Prvo kortizol, pa tiroksin.', '~isto pravilo važi i kod Hašimota sa skrivenim Adisonom – tiroksin ubrzava razgradnju kortizola', 'l_hipot'],
  ['GH pulsira → meri IGF-1 (za uzrast)', 'ishrane, jetre i estrogena – gladovanje, ciroza, loše regulisan dijabetes i oralni estrogen snižavaju IGF-1; pubertet i trudnoća ga dižu'],
  ['Kopeptin razdvaja brzo.', '~kopeptin raste i kod stresa, mučnine i bubrežne slabosti – tumači ga uz Na i osmolalnost', 'l_na'],
]);
ZAV('l_stfiz', [
  ['Jod + tireoglobulin + TPO = hormon.', 'unosa joda – višak (kontrast, amjodaron) privremeno koči sintezu, a manjak tera žlezdu u rast (struma)'],
  ['Kada vidiš neobjašnjen visok LDL, CK ili hiponatremiju – proveri TSH.', '~isti nalaz daju i statini (CK), nefrotski sindrom (LDL) i manjak kortizola (Na) – TSH nije jedini kandidat', 'l_biozak'],
  ['kod niskog TSH i normalnog fT4 dodaj fT3', 'lekova i bolesti – glukokortikoidi, dopamin i teška bolest snižavaju TSH bez hipertireoze'],
  ['Prvi trimestar: nizak TSH je često fiziološki (hCG).', 'broja plodova i povraćanja – blizanci, mola i hyperemesis daju više hCG i niži TSH', 'l_trud'],
  ['pitaj za biotin', 'doze i vremena poslednjeg uzimanja – visoke doze traže pauzu od 2–3 dana', 'l_biot'],
  ['= prilagođavanje, ne bolest štitaste', 'lekova u intenzivnoj nezi – dopamin i glukokortikoidi dodatno snižavaju TSH; u oporavku TSH prolazno raste i iznad normale'],
]);
ZAV('l_hipot', [
  ['Lečimo manjak hormona (TSH/fT4), ne antitela.', '~ali anti-TPO pozitivne žene koje planiraju trudnoću prate se češće', 'l_atir'],
  ['Jedan povišen TSH nije dijagnoza.', 'doba dana i oporavka – TSH je viši noću i rano ujutru, a posle teške bolesti prolazno raste'],
  ['Centralna: dozu vodi fT4.', 'vremena vađenja u odnosu na tabletu – posle tablete fT4 je do ~20 % viši', 'l_lt4'],
]);
ZAV('l_lt4', [
  ['Poluživot 7 dana → spore promene.', 'stanja štitaste – poluživot T4 je kraći kod hipertireoze (~3–4 dana), a duži kod hipotireoze (~9–10 dana)'],
  ['prvo način uzimanja, interakcije, trudnoća/estrogen, celijakija', 'i drugih lekova i creva – gvožđe, kalcijum, IPP i sevelamer (razmak ~4 h), atrofični gastritis i H. pylori smanjuju apsorpciju', 'l_orgaut'],
  ['Previše: AF i gubitak kosti.', 'godina – kod starijih se cilja viši TSH, a preterana doza kod njih češće izaziva atrijalnu fibrilaciju'],
]);
ZAV('l_tirtox', [
  ['TRAb pozitivan + tireotoksikoza = Grejvs.', 'metode – TRAb može biti negativan u blagom ili ranom Grejvsu, a biotin daje lažno visok TRAb', 'l_biot'],
  ['Tireoiditis = curenje → manjak → oporavak.', 'uzroka – posle porođaja, uz amjodaron, imunoterapiju i litijum obrazac je isti', 'l_poliaut'],
  ['Pacijent na tireostaticima + temperatura + grlobolja = KKS istog dana.', '~agranulocitoza je najčešća u prva 3 meseca lečenja i pri većim dozama'],
  ['Kalcitonin = medularni karcinom.', 'pola, pušenja, bubrega i lekova – kalcitonin je viši kod muškaraca, pušača, bubrežne slabosti i uz inhibitore protonske pumpe'],
]);
ZAV('l_trud', [
  ['Estrogen → TBG ↑ → ukupni T4 ↑.', 'trajanja trudnoće – TBG raste do ~20. nedelje i ostaje visok do porođaja'],
  ['Trudnoća: Hb, albumin, kreatinin', 'trimestra – GFR raste od prvih nedelja, a Hb je najniži u drugom trimestru (razblaženje)', 'l_bub'],
  ['PLT ↓ + transaminaze ↑ + LDH ↑/haptoglobin ↓ = HELLP.', '~HELLP može postojati i bez visokog pritiska i proteinurije (~15 %)', 'l_hemol'],
]);
ZAV('l_kort', [
  ['Kortizol = glukoza ↑, proteini ↓, upala ↓, pritisak ↑.', '~isti obrazac daju i spoljašnji glukokortikoidi (tablete, inhalacije, injekcije u zglob) – najčešći Kušing je jatrogeni'],
  ['aldosteron ostaje očuvan', '~ali Na može pasti i kod centralnog manjka – bez kortizola ADH raste i zadržava vodu', 'l_pfna'],
  ['Jedan jutarnji kortizol NIJE test za Kušing.', 'nosača i lekova – estrogen (CBG ↑) diže ukupni kortizol, a prednizolon unakrsno reaguje u imunotestu', 'l_aadr'],
  ['nizak → nadbubreg; normalan/visok → hipofiza ili ektopični izvor', 'preanalitike – ACTH se brzo razgrađuje (EDTA na ledu), pa lažno nizak ACTH može zavesti ka nadbubregu', 'l_aadr'],
]);
ZAV('l_adins', [
  ['Centralna: nema kortizola, aldosteron radi.', '~zato centralni manjak može dati hiponatremiju (ADH ↑), ali ne i hiperkalijemiju', 'l_pfna'],
  ['Na ↓ + K ↑ + hipotenzija + tamna koža = misli na Adisona.', 'lekova i bubrega – spironolakton, ACE inhibitori i bubrežna slabost takođe daju Na ↓ i K ↑', 'l_kal'],
  ['Sumnja na adrenalnu krizu', '~posebno kod osobe koja je naglo prekinula dugotrajne glukokortikoide – osovina se budi mesecima', 'l_endozak'],
]);
ZAV('l_aldo', [
  ['Skrining je odnos aldosteron/renin (ARR).', 'kalijuma, soli i doba dana – hipokalijemija snižava aldosteron (lažno negativan ARR); uzorak ujutru, posle ~2 h u uspravnom položaju, uz normalan K', 'l_kal'],
  ['pitaj za beta-blokatore', '~i za NSAIL, kontraceptive (estrogen snižava direktno meren renin → lažno pozitivan ARR) i bubrežnu funkciju'],
  ['čak i između napada', 'načina vađenja i lekova – uzorak posle ~30 min ležanja; triciklični antidepresivi, SNRI, fenoksibenzamin i stres lažno podižu normetanefrin'],
]);
ZAV('l_steroid', [
  ['višak se preliva u put koji je otvoren (najčešće androgeni)', '~kod manjka 11β-hidroksilaze gomila se i DOC (mineralokortikoid), a kod manjka 17α-hidroksilaze sve ide ka mineralokortikoidima – hipertenzija umesto gubitka soli', 'l_aldo'],
  ['17-OHP ↑ + androgeni ↑', 'uzrasta i trenutka – kod novorođenčeta i nedonoščeta 17-OHP je fiziološki viši prvih dana, a kod žena raste u lutealnoj fazi'],
]);
ZAV('l_kost', [
  ['Meri se 25(OH)D.', 'sezone, kože i telesne mase – niži zimi, kod tamnije kože i kod gojaznih; trudnoća i estrogen dižu ukupni 25(OH)D preko nosača (DBP)'],
  ['Osteoporoza: rutinske analize normalne.', '~ali sekundarni uzroci (hipertireoza, Kušing, hiperparatireoidizam, celijakija, hipogonadizam, mijelom) traže ciljane analize', 'l_ca'],
  ['CTX = razgradnja (natašte, ujutru!)', 'obroka i bubrega – CTX pada posle jela i raste kod bubrežne slabosti'],
  ['Nizak ALP – misli na hipofosfataziju.', '~i na EDTA kontaminaciju, manjak cinka i magnezijuma, hipotireozu i bisfosfonate', 'l_enzim2'],
]);
ZAV('l_ir', [
  ['Šećer je poslednji koji se pokvari.', 'rezerve β-ćelija – genetika, godine i masna jetra određuju koliko dugo traje kompenzacija'],
  ['urat ↑, SHBG ↓', 'štitaste i jetre – i hipotireoza snižava SHBG, a hipertireoza, estrogen i ciroza ga dižu', 'l_hipog'],
  ['HOMA-IR koristi za trend kod iste osobe i na istoj metodi', 'metode za insulin – različiti imunotestovi daju različite vrednosti, pa granice nisu prenosive', 'l_imuno'],
]);
ZAV('l_pcos', [
  ['2 od 3 (anovulacija, hiperandrogenizam, morfologija/AMH)', 'uzrasta – kod adolescentkinja (do ~8 godina posle prve menstruacije) ultrazvuk i AMH se ne koriste'],
  ['testosteron (+SHBG)', 'metode – kod žena imunotestovi za testosteron precenjuju niske vrednosti; LC-MS/MS je pouzdaniji', 'l_imuno'],
  ['FSH visok = jajnik.', 'vremena – u perimenopauzi FSH varira, pa se prolazno visok FSH ponavlja posle ~4 nedelje', 'l_aov'],
]);
ZAV('l_prl', [
  ['Sve što prekida dopamin – podiže ga.', '~prolazno ga dižu i stres venepunkcije, san, pregled dojki i fizički napor'],
  ['Veliki tumor + umereno povišen prolaktin = traži razblaženje.', 'metode – hook efekat se javlja kod jednostepenih sendvič testova', 'l_imuno'],
]);
ZAV('l_hipog', [
  ['Testosteron: ujutru, natašte, dva puta, ne tokom bolesti.', 'godina i težine – ritam slabi sa godinama; gojaznost i apneja u snu snižavaju testosteron, a mršavljenje ga vraća'],
  ['Uvek ukupni T + SHBG', 'jetre, štitaste i lekova – SHBG raste kod ciroze, hipertireoze i uz antiepileptike, a pada kod gojaznosti, insulinske rezistencije i hipotireoze', 'l_ir'],
  ['Hct (< 0,54), PSA', 'načina primene – injekcije daju vrhove i padove i jače dižu Hct, gelovi deluju ravnomernije', 'l_mpn'],
]);
ZAV('l_dm', [
  ['Bez simptoma – potvrditi.', '~ponovljenim merenjem; kada se HbA1c i glukoza ne slažu, veruj analizi bez zamke (anemija, hemoglobinopatija, bubreg)'],
  ['odvojiti plazmu u roku od 30 minuta', 'ćelija i temperature – leukocitoza, trombocitoza i toplota ubrzavaju glikolizu u epruveti', 'l_pre'],
  ['hemoglobinsku varijantu', 'metode – HPLC i imunotestovi različito reaguju na HbS, HbC, HbE i visok HbF', 'l_srp'],
]);
ZAV('l_dkah', [
  ['Prati β-hidroksibutirat u krvi, ne ketone u urinu.', '~traka meri acetoacetat: u DKA dominira BHB, a u oporavku BHB prelazi u acetoacetat, pa traka prividno „pogoršava” nalaz', 'l_urtr'],
  ['Normalan K u DKA = veliki manjak u telu.', 'insulina i pH – insulin i korekcija acidoze vraćaju K u ćelije', 'l_kal'],
  ['izmeriti ketone u krvi bez obzira na glukozu', '~rizik je veći uz gladovanje, operaciju, alkohol i trudnoću'],
  ['Visok insulin + nizak C-peptid = insulin je ubrizgan.', 'bubrega – bubrežna slabost usporava uklanjanje C-peptida, pa je on viši nego što lučenje opravdava', 'l_hglobr'],
]);
ZAV('l_hglmeh', [
  ['glukoza < 3,0 u trenutku simptoma', 'uzorka – glukometar je nepouzdan u niskom opsegu, a epruveta bez fluorida „pojede” glukozu'],
  ['glukagon + adrenalin (3,8)', 'prethodnih hipoglikemija – ponovljene hipoglikemije pomeraju pragove naniže, pa simptomi kasne'],
  ['leukocitoza je ubrzava', '~kao i eritrocitoza i trombocitoza – više ćelija u epruveti troši više glukoze', 'l_pre'],
  ['pad eGFR → više hipoglikemija', '~bubreg razgrađuje insulin, izlučuje sulfoniluree i sam stvara deo glukoze', 'l_bub'],
]);
ZAV('l_hglobr', [
  ['Pri glukozi < 3,0: insulin ≥ 18 pmol/L', 'metode – analozi insulina i antitela na insulin menjaju rezultat; granice važe za konkretan test', 'l_imuno'],
  ['MEN1', '~kod sumnje na MEN1 proveriti i Ca/PTH i prolaktin', 'l_ca'],
]);
