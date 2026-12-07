/* Klinički slučajevi za učenje – izmišljeni pacijenti sa tipičnim nalazima.
 * steps[].o: PRVI odgovor je tačan (redosled se meša pri prikazu). Vrednosti su orijentacione (SI jedinice, odrasli). */
'use strict';
const CASES = [
  // ================================================================ HEMATOLOGIJA
  { id: 'c_ida', area: 'Hematologija', pt: 'Žena, 34 godine', st: 'Umor i malaksalost mesecima, obilne i produžene menstruacije, lomljivi nokti, ponekad žudi za ledom.',
    labs: [['Hemoglobin', '96 g/L', 'l'], ['MCV', '71 fL', 'l'], ['RDW', '17,8 %', 'h'], ['Eritrociti', '4,1 ×10¹²/L', ''], ['Trombociti', '445 ×10⁹/L', 'h'], ['Feritin', '6 µg/L', 'l'], ['CRP', '2 mg/L', '']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Sideropenijska anemija (gubitak menstruacijom)', 'Talasemija minor', 'Anemija hronične bolesti', 'Deficit vitamina B12'], why: 'Mikrocitoza + visok RDW + feritin < 30 µg/L = manjak gvožđa. Mentzer 71/4,1 ≈ 17 (> 13) govori protiv talasemije. Blaga trombocitoza je česta reakcija na manjak gvožđa; žudnja za ledom (pagofagija) je tipičan simptom.' },
      { q: 'Šta je sledeći korak?', o: ['Ginekološka obrada + oralno gvožđe, kontrola Hb i retikulocita za 2–4 nedelje', 'Elektroforeza hemoglobina', 'Punkcija kostne srži', 'Vitamin B12 intramuskularno'], why: 'Treba lečiti i manjak i uzrok. Uspeh terapije se vidi po porastu retikulocita za 7–10 dana i porastu Hb za 10–20 g/L za 2–4 nedelje. Gvožđe se daje još ~3 meseca da se popune zalihe.' },
    ], dx: 'Sideropenijska anemija zbog menoragije.', pearl: 'Kod muškarca ili žene u menopauzi sa sideropenijom uvek tražiti krvarenje iz digestivnog trakta (gastroskopija, kolonoskopija) i celijakiju.', sch: ['anemija', 'gvozdje', 'feterap'] },
  { id: 'c_thal', area: 'Hematologija', pt: 'Muškarac, 26 godina', st: 'Nalaz sa sistematskog pregleda, bez tegoba. Otac „celog života ima slabu krv”, a lečenje gvožđem mu nikad nije pomoglo.',
    labs: [['Hemoglobin', '124 g/L', 'l'], ['MCV', '64 fL', 'l'], ['Eritrociti', '6,1 ×10¹²/L', 'h'], ['RDW', '13,9 %', ''], ['Feritin', '88 µg/L', '']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Talasemija minor (nosilaštvo)', 'Sideropenijska anemija', 'Anemija hronične bolesti', 'Sideroblastna anemija'], why: 'Vrlo mali MCV uz VELIKI broj eritrocita: Mentzer 64/6,1 ≈ 10,5 (< 13). Feritin i RDW su normalni, a porodična anamneza se uklapa.' },
      { q: 'Kojim testom se potvrđuje?', o: ['Elektroforeza hemoglobina (HbA2 > 3,5 %)', 'Probna terapija gvožđem', 'Kolonoskopija', 'Ponoviti krvnu sliku za godinu dana'], why: 'Povišen HbA2 potvrđuje β-talasemiju minor. Gvožđe se NE daje bez dokazanog manjka (rizik preopterećenja). Bitno je genetsko savetovanje i testiranje partnera pre trudnoće.' },
    ], dx: 'β-talasemija minor.', pearl: 'Kombinacija manjka gvožđa i talasemije može sniziti HbA2 – elektroforezu ponoviti posle nadoknade gvožđa.', sch: ['anemija'] },
  { id: 'c_b12', area: 'Hematologija', pt: 'Žena, 62 godine', st: 'Trnjenje stopala, nesiguran hod u mraku, bledilo, peckanje jezika. Ima hipotireozu (Hašimoto).',
    labs: [['Hemoglobin', '88 g/L', 'l'], ['MCV', '118 fL', 'h'], ['Leukociti', '3,4 ×10⁹/L', 'l'], ['Trombociti', '128 ×10⁹/L', 'l'], ['Retikulociti', '0,4 %', 'l'], ['LDH', '980 U/L', 'h'], ['Indirektni bilirubin', '28 µmol/L', 'h'], ['Vitamin B12', '72 pmol/L', 'l']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Megaloblastna anemija zbog manjka B12', 'Hemolitička anemija', 'Mijelodisplastični sindrom', 'Anemija zbog hipotireoze'], why: 'Makrocitoza + pancitopenija + vrlo visok LDH i indirektni bilirubin (neefikasna eritropoeza – ćelije propadaju u srži) + NISKI retikulociti + neurološki simptomi + nizak B12.' },
      { q: 'Kako tražiti uzrok?', o: ['Antitela na intrinzik faktor i parijetalne ćelije', 'Direktni Kumbsov test', 'Punkcija kostne srži odmah', 'Feritin i transferin'], why: 'Pernicijozna anemija je autoimunska i često ide uz druge autoimunske bolesti (Hašimoto). Antitela na intrinzik faktor su specifična, a na parijetalne ćelije osetljiva.' },
      { q: 'Kako lečiti?', o: ['B12 parenteralno, uz praćenje K i retikulocita prvih dana', 'Samo folna kiselina', 'Transfuzija svima', 'Oralno gvožđe'], why: 'Retikulociti skaču za 5–7 dana, a kalijum može naglo da padne (ulazi u nove ćelije). Folna kiselina sama može da popravi krvnu sliku, ali da pogorša neurološko oštećenje.' },
    ], dx: 'Pernicijozna anemija (autoimunski gastritis) sa megaloblastnom anemijom i neuropatijom.', pearl: 'Visok LDH i bilirubin ne znače uvek hemolizu u perifernoj krvi – kod megaloblastne anemije ćelije propadaju još u srži.', sch: ['b12', 'anemija', 'pancito'] },
  { id: 'c_aiha', area: 'Hematologija', pt: 'Žena, 38 godina', st: 'Ima sistemski lupus. Poslednjih 10 dana žute beonjače, tamna mokraća, gubi dah na stepenicama.',
    labs: [['Hemoglobin', '78 g/L', 'l'], ['MCV', '104 fL', 'h'], ['Retikulociti', '9 %', 'h'], ['LDH', '620 U/L', 'h'], ['Indirektni bilirubin', '52 µmol/L', 'h'], ['Haptoglobin', '< 0,1 g/L', 'l'], ['Direktni Kumbsov test', 'IgG pozitivan', 'h']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Autoimunska hemolitička anemija (topla, IgG)', 'Deficit G6PD', 'Nasledna sferocitoza', 'Megaloblastna anemija'], why: 'Svi znaci hemolize (LDH ↑, indirektni bilirubin ↑, haptoglobin ↓, retikulociti ↑) + pozitivan DAT sa IgG = topla AIHA, ovde sekundarna uz SLE.' },
      { q: 'Zašto je MCV povišen?', o: ['Retikulociti su veći od zrelih eritrocita', 'Manjak B12', 'Alkohol', 'Hipotireoza'], why: 'Jaka retikulocitoza „podiže” prosečnu zapreminu eritrocita. Kod hemolize treba dati i folnu kiselinu jer se potrošnja povećava.' },
    ], dx: 'Topla autoimunska hemolitička anemija uz SLE.', sch: ['hemoliza'] },
  { id: 'c_ttp', area: 'Hematologija', pt: 'Muškarac, 41 godina', st: 'Jaka glavobolja i povremena zbunjenost od juče, sitne tačkaste krvarine po nogama, blaga temperatura.',
    labs: [['Hemoglobin', '82 g/L', 'l'], ['Trombociti', '18 ×10⁹/L', 'l'], ['LDH', '1450 U/L', 'h'], ['Haptoglobin', 'nemerljiv', 'l'], ['Šistociti u razmazu', '4 %', 'h'], ['PT / aPTT', 'normalni', ''], ['Fibrinogen', '3,1 g/L', ''], ['Kreatinin', '140 µmol/L', 'h']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Trombotska trombocitopenijska purpura (TTP)', 'Diseminovana intravaskularna koagulacija', 'Imunska trombocitopenija', 'Heparinom indukovana trombocitopenija'], why: 'Mikroangiopatska hemolitička anemija (šistociti, LDH ↑, haptoglobin ↓) + teška trombocitopenija + neurološki simptomi, a koagulacija je NORMALNA – to razlikuje TTP od DIK-a.' },
      { q: 'Šta je hitno?', o: ['Uzeti uzorak za ADAMTS13 i odmah plazmafereza, bez čekanja rezultata', 'Transfuzija trombocita', 'Heparin', 'Kortikosteroidi kod kuće i kontrola za nedelju dana'], why: 'Bez lečenja smrtnost je ~90 %. Transfuzija trombocita može pogoršati trombozu. ADAMTS13 < 10 % potvrđuje dijagnozu, ali se lečenje ne odlaže.' },
    ], dx: 'Stečena (imunska) TTP.', sch: ['trombo', 'hemoliza'] },
  { id: 'c_dic', area: 'Hemostaza', pt: 'Žena, 67 godina', st: 'Urosepsa, hipotenzija uprkos tečnostima. Krvari sa mesta uboda igle i iz desni.',
    labs: [['Trombociti', '42 ×10⁹/L', 'l'], ['PT/INR', '2,1', 'h'], ['aPTT', '58 s', 'h'], ['Fibrinogen', '0,9 g/L', 'l'], ['D-dimer', '> 20 000 µg/L', 'h'], ['Laktat', '5,2 mmol/L', 'h']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Diseminovana intravaskularna koagulacija (DIK)', 'TTP', 'Manjak vitamina K', 'Bolest jetre'], why: 'Potrošnja faktora i trombocita: produženi PT i aPTT, nizak fibrinogen, vrlo visok D-dimer i trombocitopenija – u sklopu sepse.' },
      { q: 'Osnovno lečenje?', o: ['Lečiti uzrok (antibiotik, kontrola izvora); kod krvarenja plazma, fibrinogen, trombociti', 'Plazmafereza', 'Samo vitamin K', 'Antifibrinolitik svima'], why: 'DIK je posledica, ne bolest za sebe. Nadoknada se daje kod krvarenja ili pred zahvat; kod tromboza dominira heparin u profilaktičkoj dozi.' },
    ], dx: 'DIK u sklopu septičkog šoka.', sch: ['kaskada', 'ptaptt', 'sepsa', 'trombo'] },
  { id: 'c_vwd', area: 'Hemostaza', pt: 'Žena, 19 godina', st: 'Od prve menstruacije obilna krvarenja, česta krvarenja iz nosa, dugo krvarenje posle vađenja zuba. Majka ima slične tegobe.',
    labs: [['Trombociti', '245 ×10⁹/L', ''], ['PT/INR', '1,0', ''], ['aPTT', '39 s', 'h'], ['Fibrinogen', '3,0 g/L', ''], ['vWF antigen', '28 %', 'l'], ['vWF aktivnost', '25 %', 'l'], ['F VIII', '38 %', 'l']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Fon Vilebrandova bolest tip 1', 'Hemofilija A', 'Imunska trombocitopenija', 'Lupus antikoagulans'], why: 'Mukokutana krvarenja (nos, desni, menstruacija) su tipična za vWF/trombocite. vWF je sniženo i količinski i funkcionalno (odnos ~1 → tip 1); F VIII je nizak jer ga vWF štiti, pa je aPTT blago produžen.' },
      { q: 'Šta može lažno da normalizuje vWF?', o: ['Stres, trudnoća, estrogeni (kontraceptivi), zapaljenje', 'Gladovanje', 'Hemoliza uzorka', 'Vitamin K'], why: 'vWF je reaktant akutne faze – normalan nalaz uz jaku kliničku sumnju treba ponoviti. Krvna grupa O ima prirodno ~25 % niži vWF.' },
    ], dx: 'Fon Vilebrandova bolest tip 1.', sch: ['krvarenje', 'kaskada'] },
  // ================================================================ JETRA
  { id: 'c_hbv', area: 'Jetra', pt: 'Muškarac, 31 godina', st: 'Žutilo, mučnina, tamna mokraća i svetla stolica nedelju dana. Pre 2 meseca nezaštićen seksualni odnos.',
    labs: [['ALT', '2350 U/L', 'h'], ['AST', '1800 U/L', 'h'], ['Bilirubin', '112 µmol/L', 'h'], ['ALP', '180 U/L', 'h'], ['INR', '1,2', ''], ['HBsAg', 'pozitivan', 'h'], ['anti-HBc IgM', 'pozitivan', 'h'], ['anti-HBs', 'negativan', ''], ['HAV IgM / anti-HCV', 'negativni', '']],
    steps: [
      { q: 'Tumačenje serologije?', o: ['Akutni hepatitis B', 'Hronični hepatitis B', 'Preležani hepatitis B', 'Imunitet posle vakcine'], why: 'HBsAg + i anti-HBc IgM + = akutna infekcija. Hepatocelularni obrazac: ALT u hiljadama.' },
      { q: 'Koji nalaz najbolje pokazuje težinu (akutna insuficijencija jetre)?', o: ['INR (i bilirubin) – sintetska funkcija', 'Visina ALT', 'ALP', 'GGT'], why: 'Visina transaminaza ne govori o prognozi. Porast INR-a i pojava encefalopatije znače akutnu insuficijenciju jetre. HBsAg posle 6 meseci razlikuje izlečenje od hronične infekcije.' },
    ], dx: 'Akutni hepatitis B.', pearl: 'Prozorski period: HBsAg je nestao, anti-HBs se još nije pojavio – jedini marker je anti-HBc IgM.', sch: ['hbvser', 'hepatogram', 'zutica'] },
  { id: 'c_obstr', area: 'Jetra', pt: 'Žena, 66 godina', st: 'Bezbolna žutica 3 nedelje, svrab, svetla stolica, gubitak 7 kg. Nedavno otkriven dijabetes.',
    labs: [['Bilirubin', '210 µmol/L', 'h'], ['Direktni bilirubin', '170 µmol/L', 'h'], ['ALP', '690 U/L', 'h'], ['GGT', '820 U/L', 'h'], ['ALT', '160 U/L', 'h'], ['CA 19-9', '1250 U/mL', 'h']],
    steps: [
      { q: 'Kakva je žutica?', o: ['Opstruktivna (posthepatična) – sumnja na tumor glave pankreasa', 'Hepatocelularna (virusni hepatitis)', 'Prehepatična (hemoliza)', 'Žilberov sindrom'], why: 'Pretežno direktni bilirubin + ALP i GGT višestruko ↑ uz umereno ↑ ALT = holestaza. Bezbolna žutica + gubitak težine + novi dijabetes kod starije osobe – misliti na karcinom pankreasa.' },
      { q: 'Prvi snimak?', o: ['Ultrazvuk abdomena (prošireni žučni putevi), zatim CT pankreasa', 'Biopsija jetre', 'Samo praćenje CA 19-9', 'Scintigrafija kostiju'], why: 'Ultrazvuk razlikuje ekstrahepatičnu opstrukciju (prošireni putevi) od intrahepatične holestaze. CA 19-9 raste i kod same holestaze – nije dijagnoza.' },
    ], dx: 'Opstruktivna žutica – karcinom glave pankreasa.', sch: ['zutica', 'hepatogram', 'tumark'] },
  { id: 'c_gilbert', area: 'Jetra', pt: 'Muškarac, 22 godine', st: 'Posle gripa i nekoliko dana slabog jela primetio blago žute beonjače. Inače zdrav.',
    labs: [['Bilirubin', '38 µmol/L', 'h'], ['Direktni bilirubin', '4 µmol/L', ''], ['ALT / AST', '22 / 20 U/L', ''], ['ALP', '70 U/L', ''], ['Hemoglobin', '152 g/L', ''], ['Retikulociti', '1 %', ''], ['LDH', '180 U/L', '']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Žilberov sindrom', 'Hemolitička anemija', 'Akutni hepatitis', 'Holestaza'], why: 'Izolovano povišen INDIREKTNI bilirubin, bez hemolize (Hb, retikulociti, LDH normalni) i sa normalnim enzimima. Raste pri gladovanju, bolesti i naporu.' },
      { q: 'Šta dalje?', o: ['Ništa posebno – benigno stanje; objasniti pacijentu', 'ERCP', 'Biopsija jetre', 'Kortikosteroidi'], why: 'Žilber (smanjena aktivnost UGT1A1) je bezazlen i čest (~5 %). Važan je samo za metabolizam nekih lekova (irinotekan).' },
    ], dx: 'Žilberov sindrom.', sch: ['zutica'] },
  { id: 'c_hemohr', area: 'Jetra', pt: 'Muškarac, 52 godine', st: 'Umor, bolovi u zglobovima šaka (2. i 3. prst), nedavno otkriven dijabetes, koža „preplanula” i zimi.',
    labs: [['Feritin', '1850 µg/L', 'h'], ['Saturacija transferina', '82 %', 'h'], ['ALT', '68 U/L', 'h'], ['CRP', '3 mg/L', ''], ['Glukoza', '8,4 mmol/L', 'h']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Hereditarna hemohromatoza', 'Anemija hronične bolesti', 'Masna jetra', 'Alkoholna bolest jetre'], why: 'Feritin ↑ UZ visoku saturaciju transferina (> 45 %) = preopterećenje gvožđem. Zglobovi, dijabetes („bronzani dijabetes”) i jetra se uklapaju. Kod zapaljenja feritin raste, ali TSAT je nizak.' },
      { q: 'Potvrda i lečenje?', o: ['HFE genotip (C282Y); flebotomije do feritina 50–100 µg/L', 'Punkcija srži; tablete gvožđa', 'Samo dijeta', 'Kortikosteroidi'], why: 'Feritin > 1000 µg/L i povišeni enzimi zahtevaju i procenu fibroze (elastografija). Testirati i braću i sestre.' },
    ], dx: 'HFE hemohromatoza (C282Y homozigot).', sch: ['feritin', 'metjetra'] },
  // ================================================================ METABOLIZAM / ENDOKRINOLOGIJA
  { id: 'c_dka', area: 'Metabolizam', pt: 'Muškarac, 19 godina', st: 'Nedelju dana mnogo pije i mokri, izgubio 6 kg, danas povraća i duboko, ubrzano diše. Dah miriše na voće.',
    labs: [['Glukoza', '31 mmol/L', 'h'], ['pH', '7,08', 'l'], ['HCO₃⁻', '7 mmol/L', 'l'], ['Na', '131 mmol/L', 'l'], ['Cl', '96 mmol/L', ''], ['K', '5,6 mmol/L', 'h'], ['β-hidroksibutirat', '6,2 mmol/L', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Dijabetesna ketoacidoza (prvi put otkriven tip 1)', 'Hiperglikemijsko hiperosmolarno stanje', 'Laktatna acidoza', 'Alkoholna ketoacidoza'], why: 'Hiperglikemija + ketoni + metabolička acidoza. Kusmaulovo disanje je respiratorna kompenzacija.' },
      { q: 'Koliki je anjonski zjap?', o: ['28 mmol/L – povišen', '12 mmol/L – normalan', '8 mmol/L – nizak', '40 mmol/L'], why: 'AZ = Na − (Cl + HCO₃⁻) = 131 − (96 + 7) = 28. Višak kiselina – ketonskih tela.' },
      { q: 'K je 5,6 – šta se dešava posle insulina?', o: ['K pada – ukupne zalihe su niske; nadoknada K kada padne ispod ~5,0–5,5', 'K dalje raste', 'K se ne menja', 'Treba dati kalcijum-glukonat'], why: 'Acidoza i nedostatak insulina izbacuju K iz ćelija – u krvi je visok, a u telu ga nedostaje. Insulin ga vraća u ćelije → opasna hipokalijemija. Ako je K < 3,5, insulin se odlaže dok se K ne nadoknadi.' },
    ], dx: 'Dijabetesna ketoacidoza – novootkriveni dijabetes tip 1.', sch: ['dka', 'acidobaza', 'dmdg'] },
  { id: 'c_hipogl', area: 'Metabolizam', pt: 'Žena, 35 godina', st: 'Mesecima ujutru i pri gladovanju znojenje, drhtanje, zbunjenost; popravi se posle slatkiša. Ne boluje od dijabetesa.',
    labs: [['Glukoza (u napadu)', '2,1 mmol/L', 'l'], ['Insulin', '18 mU/L', 'h'], ['C-peptid', '1,1 nmol/L', 'h'], ['β-hidroksibutirat', 'nizak', 'l'], ['Sulfonilureja u krvi', 'negativna', '']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Insulinom', 'Unošenje insulina spolja', 'Uzimanje sulfonilureje', 'Adrenalna insuficijencija'], why: 'Hipoglikemija uz NEPRIMERENO visok insulin i visok C-peptid (sopstveno lučenje) i negativan test na sulfonilureju. Kod ubrizganog insulina C-peptid je nizak.' },
    ], dx: 'Insulinom (tumor β-ćelija pankreasa).', pearl: 'Uzorke uzeti U TRENUTKU hipoglikemije – posle obroka sve je normalno.', sch: ['hipogl'] },
  { id: 'c_hypot', area: 'Endokrinologija', pt: 'Žena, 44 godine', st: 'Umor, gojenje, zatvor, suva koža, opadanje kose, stalno joj je hladno. Majka se leči od štitaste žlezde.',
    labs: [['TSH', '38 mIU/L', 'h'], ['FT4', '6 pmol/L', 'l'], ['aTPO', '820 IU/mL', 'h'], ['Holesterol', '7,1 mmol/L', 'h'], ['CK', '310 U/L', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Primarna hipotireoza – Hašimotov tireoiditis', 'Centralna hipotireoza', 'Subklinička hipotireoza', 'Teška netiroidna bolest'], why: 'Visok TSH + nizak FT4 = primarna (manifestna) hipotireoza; visoka aTPO antitela – Hašimoto. Hipotireoza diže holesterol i CK.' },
      { q: 'Kada kontrolisati TSH posle početka levotiroksina?', o: ['Za 6–8 nedelja', 'Za 3 dana', 'Za godinu dana', 'Ne treba kontrola'], why: 'TSH se stabilizuje sporo (poluživot T4 ~7 dana, a osovini treba vremena). Levotiroksin se pije našte, 30–60 min pre doručka, odvojeno od gvožđa i kalcijuma.' },
    ], dx: 'Hašimotov tireoiditis sa manifestnom hipotireozom.', sch: ['stitna', 'lipidi'] },
  { id: 'c_graves', area: 'Endokrinologija', pt: 'Žena, 31 godina', st: 'Lupanje srca, gubitak 5 kg uz dobar apetit, drhtanje ruku, nervoza, „izbuljene” oči, ne podnosi vrućinu.',
    labs: [['TSH', '< 0,01 mIU/L', 'l'], ['FT4', '48 pmol/L', 'h'], ['FT3', '18 pmol/L', 'h'], ['TRAb', '12 IU/L', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Grejvsova bolest', 'Subakutni tireoiditis', 'Toksični čvor', 'Uzimanje tiroksina'], why: 'Tireotoksikoza + pozitivna antitela na TSH receptor (TRAb) + oftalmopatija = Grejvs.' },
      { q: 'Na šta upozoriti pri lečenju tiamazolom?', o: ['Agranulocitoza – kod temperature ili gušobolje odmah krvna slika', 'Hiperkalijemija', 'Povišen holesterol', 'Krvarenje'], why: 'Retka (~0,3 %), ali opasna neželjena reakcija, najčešće u prva 3 meseca. Lek se odmah prekida ako su neutrofili < 1,0.' },
    ], dx: 'Grejvsova bolest.', sch: ['stitna', 'tireoid', 'neutrop'] },
  { id: 'c_dekerven', area: 'Endokrinologija', pt: 'Žena, 40 godina', st: 'Dve nedelje posle prehlade jak bol u prednjem delu vrata koji se širi ka uhu, temperatura, lupanje srca.',
    labs: [['TSH', '0,02 mIU/L', 'l'], ['FT4', '32 pmol/L', 'h'], ['SE', '78 mm/h', 'h'], ['CRP', '45 mg/L', 'h'], ['TRAb', 'negativna', ''], ['Scintigrafija', 'nema preuzimanja', 'l']],
    steps: [
      { q: 'Dijagnoza?', o: ['Subakutni (de Kervenov) tireoiditis', 'Grejvsova bolest', 'Toksični čvor', 'Hašimotov tireoiditis'], why: 'Bolna štitasta žlezda posle virusne infekcije, visoka SE/CRP, tireotoksikoza sa NISKIM preuzimanjem na scintigrafiji (hormon „curi” iz oštećenih folikula, ne stvara se novi).' },
      { q: 'Lečenje?', o: ['NSAIL ili kortikosteroidi + β-blokator; NE tireostatici', 'Tiamazol', 'Radioaktivni jod', 'Operacija'], why: 'Tireostatici koče stvaranje hormona, a ovde se hormon ne stvara – oslobađa se. Posle faze tireotoksikoze često sledi prolazna hipotireoza.' },
    ], dx: 'Subakutni granulomatozni tireoiditis.', sch: ['tireoid', 'stitna'] },
  { id: 'c_addison', area: 'Endokrinologija', pt: 'Žena, 36 godina', st: 'Mesecima umor, gubitak težine, mučnina, žudi za slanim, koža tamnija (i desni), vrtoglavica pri ustajanju.',
    labs: [['Na', '126 mmol/L', 'l'], ['K', '5,9 mmol/L', 'h'], ['Glukoza', '3,4 mmol/L', 'l'], ['Eozinofili', '0,9 ×10⁹/L', 'h'], ['Kortizol u 8 h', '62 nmol/L', 'l'], ['ACTH', '480 ng/L', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Primarna adrenalna insuficijencija (Adisonova bolest)', 'Sekundarna adrenalna insuficijencija', 'SIADH', 'Hipotireoza'], why: 'Nizak kortizol + VISOK ACTH = problem u nadbubregu. Hiperkalijemija i žudnja za solju = nedostaje i aldosteron (kod sekundarne, aldosteron je očuvan i K je normalan). ACTH (POMC) daje hiperpigmentaciju.' },
      { q: 'Pacijentkinja je u šoku (adrenalna kriza). Šta prvo?', o: ['Hidrokortizon i.v. + fiziološki rastvor odmah, bez čekanja testova', 'Prvo ACTH (Synacthen) test', 'Fludrokortizon tablete', 'Kalijum i.v.'], why: 'Adrenalna kriza je životno ugrožavajuća. Uzorak za kortizol i ACTH uzeti pre terapije, ali lečenje ne odlagati. Visoke doze hidrokortizona imaju i mineralokortikoidni efekat.' },
    ], dx: 'Autoimunska Adisonova bolest.', sch: ['nadbubreg', 'kortritam', 'hiperk', 'hipona'] },
  { id: 'c_cushing', area: 'Endokrinologija', pt: 'Žena, 41 godina', st: 'Gojenje oko stomaka i lica, ljubičaste strije, modrice na mali udarac, slabost butina, novi dijabetes i hipertenzija. Ne koristi kortikosteroide.',
    labs: [['K', '3,2 mmol/L', 'l'], ['Glukoza', '8,9 mmol/L', 'h'], ['Kortizol posle 1 mg deksametazona', '410 nmol/L', 'h'], ['Kortizol u ponoćnoj pljuvački', 'povišen', 'h'], ['ACTH', '2 ng/L', 'l']],
    steps: [
      { q: 'Gde je izvor?', o: ['Nadbubreg (ACTH-nezavisan Kušing – adenom)', 'Hipofiza (Kušingova bolest)', 'Ektopični ACTH', 'Egzogeni kortikosteroidi'], why: 'Hiperkortizolizam je potvrđen sa 2 testa. ACTH je potisnut – kortizol se luči autonomno iz nadbubrega i koči hipofizu.' },
      { q: 'Sledeći korak?', o: ['CT nadbubrega', 'MR hipofize', 'CT grudnog koša', 'Ultrazvuk štitaste žlezde'], why: 'Kod niskog ACTH traži se tumor nadbubrega. MR hipofize ima smisla tek kod ACTH-zavisnog oblika.' },
    ], dx: 'Kušingov sindrom – adenom nadbubrega.', sch: ['kusing', 'kortritam'] },
  { id: 'c_pa', area: 'Endokrinologija', pt: 'Muškarac, 48 godina', st: 'Hipertenzija koja ne pada uprkos 3 leka, grčevi u mišićima, mnogo mokri noću.',
    labs: [['K', '3,0 mmol/L', 'l'], ['Na', '144 mmol/L', ''], ['HCO₃⁻', '31 mmol/L', 'h'], ['Renin', 'nizak', 'l'], ['Aldosteron', 'visok', 'h'], ['Odnos aldosteron/renin', 'visok', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Primarni aldosteronizam', 'Renovaskularna hipertenzija', 'Kušingov sindrom', 'Liddle sindrom'], why: 'Visok aldosteron uz POTISNUT renin = autonomno lučenje. Hipokalijemija i metabolička alkaloza su posledica. Najčešći je izlečiv uzrok sekundarne hipertenzije.' },
      { q: 'Koji lek najviše ometa test i mora se prekinuti 4–6 nedelja ranije?', o: ['Spironolakton (i eplerenon)', 'Amlodipin', 'Doksazosin', 'Verapamil'], why: 'Antagonisti mineralokortikoida podižu renin i daju lažno negativan nalaz. Verapamil, doksazosin i hidralazin malo utiču na test i mogu se koristiti dok traje ispitivanje.' },
    ], dx: 'Primarni aldosteronizam (Konov sindrom).', sch: ['raas', 'hipok'] },
  { id: 'c_hpt', area: 'Endokrinologija', pt: 'Žena, 59 godina', st: 'Drugi kamen u bubregu, osteoporoza na denzitometriji, umor, zatvor.',
    labs: [['Kalcijum', '2,85 mmol/L', 'h'], ['Fosfat', '0,70 mmol/L', 'l'], ['PTH', '14,2 pmol/L', 'h'], ['25-OH vitamin D', '52 nmol/L', ''], ['Kreatinin', '75 µmol/L', ''], ['Ca u 24 h urinu', 'povišen', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Primarni hiperparatireoidizam', 'Hiperkalcemija maligniteta', 'Intoksikacija vitaminom D', 'Familijarna hipokalciurijska hiperkalcemija'], why: 'Visok Ca uz visok (ili neprimereno normalan) PTH = PHPT. Kod maligniteta i viška vitamina D PTH je potisnut. FHH ima NIZAK Ca u urinu.' },
      { q: 'Kako se pre operacije traži adenom?', o: ['Ultrazvuk vrata + scintigrafija (sestamibi), po potrebi 4D CT ili PET', 'Biopsija štitaste žlezde', 'MR hipofize', 'Kolonoskopija'], why: 'Lokalizacija služi planiranju operacije – dijagnoza je već postavljena laboratorijski. Kamen i osteoporoza su indikacije za operaciju.' },
    ], dx: 'Primarni hiperparatireoidizam (adenom paraštitaste žlezde).', sch: ['kalcij', 'hiperca', 'kamen'] },
  { id: 'c_siadh', area: 'Elektroliti', pt: 'Žena, 72 godine', st: 'Dve nedelje posle početka citaloprama postaje zbunjena i pospana. Nema otoka, nije dehidrirana.',
    labs: [['Na', '121 mmol/L', 'l'], ['Osmolalnost seruma', '252 mOsm/kg', 'l'], ['Osmolalnost urina', '480 mOsm/kg', 'h'], ['Na u urinu', '52 mmol/L', 'h'], ['TSH', '2,1 mIU/L', ''], ['Kortizol u 8 h', '420 nmol/L', '']],
    steps: [
      { q: 'Dijagnoza?', o: ['SIADH (izazvan SSRI antidepresivom)', 'Hipovolemijska hiponatremija', 'Psihogena polidipsija', 'Hipotireoza'], why: 'Hipotona hiponatremija + neprimereno koncentrovan urin (> 100) + Na u urinu > 30 + euvolemija + normalni štitna žlezda i kortizol = SIADH. Kod polidipsije je urin razblažen (< 100).' },
      { q: 'Koliko brzo sme da se koriguje hronična hiponatremija?', o: ['Ne više od ~8–10 mmol/L za 24 h', 'Do normale za 6 h', '20 mmol/L za 24 h', 'Nije bitno'], why: 'Prebrza korekcija izaziva osmotski demijelinizacioni sindrom (oštećenje ponsa) – nepovratno. Teški simptomi (grčevi, koma) leče se malim bolusima 3 % NaCl.' },
    ], dx: 'SIADH izazvan citalopramom.', sch: ['hipona'] },
  { id: 'c_ndi', area: 'Elektroliti', pt: 'Žena, 54 godine', st: 'Godinama se leči litijumom zbog bipolarnog poremećaja. Mokri preko 5 litara dnevno, stalno je žedna.',
    labs: [['Na', '149 mmol/L', 'h'], ['Osmolalnost urina', '160 mOsm/kg', 'l'], ['Kalcijum', '2,4 mmol/L', ''], ['Glukoza', '5,1 mmol/L', ''], ['Posle dezmopresina', 'urin se ne koncentruje', '']],
    steps: [
      { q: 'Dijagnoza?', o: ['Nefrogeni dijabetes insipidus (litijum)', 'Centralni dijabetes insipidus', 'Osmotska diureza', 'Psihogena polidipsija'], why: 'Razblažen urin uz visok Na i bez odgovora na dezmopresin = bubreg ne reaguje na ADH. Kod psihogene polidipsije Na je nizak ili nizak-normalan.' },
    ], dx: 'Nefrogeni dijabetes insipidus izazvan litijumom.', sch: ['hipern'] },
  // ================================================================ BUBREZI
  { id: 'c_prerenal', area: 'Bubrezi', pt: 'Muškarac, 78 godina', st: 'Proliv 4 dana, slabo pije. Uzima ACE inhibitor i diuretik zbog pritiska, i ibuprofen zbog bolova u kolenu.',
    labs: [['Kreatinin', '245 µmol/L (ranije 90)', 'h'], ['Urea', '28 mmol/L', 'h'], ['Na', '147 mmol/L', 'h'], ['K', '5,4 mmol/L', 'h'], ['Na u urinu', '12 mmol/L', 'l'], ['FENa', '0,4 %', 'l']],
    steps: [
      { q: 'Tip akutnog oštećenja bubrega?', o: ['Prerenalno (smanjena perfuzija)', 'Akutna tubulska nekroza', 'Postrenalno (opstrukcija)', 'Glomerulonefritis'], why: 'Bubreg čuva natrijum (Na u urinu < 20, FENa < 1 %), urea raste brže od kreatinina. Dehidracija + „trostruki udar” (ACE-i + diuretik + NSAIL).' },
      { q: 'Šta uraditi sa lekovima?', o: ['Privremeno obustaviti ACE-i, diuretik i ibuprofen; nadoknaditi tečnost', 'Povećati diuretik', 'Odmah dijaliza', 'Ništa ne menjati'], why: 'Pravilo „sick day”: kod proliva/povraćanja privremeno pauzirati lekove koji smanjuju perfuziju bubrega (ACE-i/ARB, diuretici, NSAIL, metformin, SGLT2 inhibitori).' },
    ], dx: 'Prerenalna akutna insuficijencija bubrega.', sch: ['aki', 'hbb'] },
  { id: 'c_nefrot', area: 'Bubrezi', pt: 'Žena, 45 godina', st: 'Mesec dana otoci nogu i očnih kapaka ujutru, penušava mokraća, dobila 6 kg.',
    labs: [['Albumin', '21 g/L', 'l'], ['Proteini u 24 h urinu', '7,8 g', 'h'], ['Holesterol', '9,4 mmol/L', 'h'], ['Kreatinin', '80 µmol/L', ''], ['Eritrociti u urinu', '0–2', ''], ['anti-PLA2R', 'pozitivna', 'h']],
    steps: [
      { q: 'Sindrom?', o: ['Nefrotski sindrom', 'Nefritički sindrom', 'Srčana insuficijencija', 'Ciroza jetre'], why: 'Proteinurija > 3,5 g/dan + hipoalbuminemija + edemi + hiperlipidemija. Bez hematurije i sa normalnim kreatininom – nije nefritički.' },
      { q: 'Uzrok?', o: ['Membranska nefropatija (anti-PLA2R)', 'IgA nefropatija', 'Bolest minimalnih promena', 'ANCA vaskulitis'], why: 'Anti-PLA2R antitela su prisutna kod ~70 % primarne membranske nefropatije, najčešćeg uzroka nefrotskog sindroma kod odraslih belaca. Visok titar može da potvrdi dijagnozu i bez biopsije.' },
      { q: 'Na koju komplikaciju treba misliti?', o: ['Venska tromboza (gubitak antitrombina urinom)', 'Krvarenje', 'Hiperkalcemija', 'Policitemija'], why: 'Nefrotski sindrom je protrombotsko stanje – naročito kod membranske nefropatije i albumina < 20–25 g/L (tromboza bubrežne vene, DVT, PE). Česte su i infekcije (gubitak IgG).' },
    ], dx: 'Primarna membranska nefropatija sa nefrotskim sindromom.', sch: ['proteinur', 'urin'] },
  { id: 'c_rhabdo', area: 'Bubrezi', pt: 'Muškarac, 24 godine', st: 'Posle prvog jakog treninga (mnogo čučnjeva) jaki bolovi i otok butina, mokraća boje koka-kole.',
    labs: [['CK', '85 000 U/L', 'h'], ['Mioglobin', 'jako povišen', 'h'], ['Kreatinin', '160 µmol/L', 'h'], ['K', '5,8 mmol/L', 'h'], ['Kalcijum', '1,95 mmol/L', 'l'], ['Urin traka – krv', '+++', 'h'], ['Eritrociti u sedimentu', '0–1', '']],
    steps: [
      { q: 'Dijagnoza?', o: ['Rabdomioliza sa akutnim oštećenjem bubrega', 'Hemolitička anemija', 'Glomerulonefritis', 'Akutni infarkt miokarda'], why: 'CK > 5× gornje granice + mioglobinurija: traka je + na krv (reaguje na mioglobin), a eritrocita u sedimentu nema.' },
      { q: 'Lečenje?', o: ['Agresivna i.v. hidracija (cilj diureza ~200–300 mL/h) i praćenje K', 'Furosemid odmah', 'Kalcijum za hipokalcemiju svima', 'Samo mirovanje kod kuće'], why: 'Tečnost razblažuje mioglobin i štiti tubule. Hipokalcemiju lečiti samo ako je simptomatska ili uz hiperkalijemiju – kalcijum se taloži u mišiću, a u oporavku nastaje hiperkalcemija.' },
    ], dx: 'Rabdomioliza izazvana naporom.', sch: ['rabdo', 'hiperk', 'urin'] },
  // ================================================================ SRCE / PLUĆA
  { id: 'c_mi', area: 'Srce', pt: 'Muškarac, 58 godina', st: 'Pritiskajući bol iza grudne kosti 2 sata, širi se u levu ruku, znojenje. Pušač, dijabetičar. EKG: ST-depresija u V4–V6.',
    labs: [['hs-troponin T – prijem', '85 ng/L', 'h'], ['hs-troponin T – posle 1 h', '160 ng/L', 'h'], ['Kreatinin', '92 µmol/L', ''], ['Hemoglobin', '148 g/L', '']],
    steps: [
      { q: 'Dijagnoza?', o: ['Infarkt miokarda bez ST-elevacije (NSTEMI)', 'Plućna embolija', 'Miokarditis', 'Stabilna angina'], why: 'Troponin iznad 99. percentila SA DINAMIKOM (porast u 1 h) + ishemijski bol + ST-depresija = akutni infarkt tip 1.' },
      { q: 'Drugi pacijent: HBB stadijum 4, bez bola, troponin stabilno 25 ng/L u dva merenja. Tumačenje?', o: ['Hronično oštećenje miokarda (nije akutni infarkt)', 'Akutni infarkt', 'Greška laboratorije', 'Plućna embolija'], why: 'Za akutno oštećenje je potrebna dinamika (porast/pad). Stabilno blago povišen troponin je čest kod HBB i srčane insuficijencije – nosi lošiju prognozu, ali nije akutni koronarni sindrom.' },
    ], dx: 'NSTEMI.', sch: ['kardio', 'bnp'] },
  { id: 'c_pe', area: 'Srce', pt: 'Žena, 34 godine', st: 'Dan posle leta od 12 sati: nedostatak vazduha, probadanje u grudima pri udisaju, puls 112. Pije oralne kontraceptive. Leva potkolenica otečena.',
    labs: [['D-dimer', '2400 µg/L', 'h'], ['hs-troponin', '30 ng/L', 'h'], ['NT-proBNP', '900 pg/mL', 'h'], ['pO₂', '8,1 kPa', 'l']],
    steps: [
      { q: 'Wells: znaci DVT (3) + PE najverovatnija (3) + puls > 100 (1,5) = 7,5. Šta dalje?', o: ['Odmah CT angiografija pluća (D-dimer nije ni bio potreban)', 'Samo D-dimer i otpust', 'Ehokardiografija kao jedini test', 'Holter EKG'], why: 'Kod visoke kliničke verovatnoće (> 4) ide se direktno na snimanje – negativan D-dimer tu ne bi isključio PE. D-dimer služi za ISKLJUČIVANJE kod niske verovatnoće.' },
      { q: 'Šta znače povišeni troponin i NT-proBNP?', o: ['Opterećenje desne komore – veći rizik (srednje visok rizik)', 'Istovremeni infarkt miokarda', 'Greška merenja', 'Ništa ne znače kod PE'], why: 'Kod PE troponin i BNP pokazuju oštećenje i opterećenje desne komore i služe za procenu rizika – takve pacijente pažljivije pratiti.' },
    ], dx: 'Plućna embolija sa dubokom venskom trombozom.', sch: ['ddimer', 'bnp', 'trombof'] },
  // ================================================================ INFEKCIJE / ZAPALJENJE
  { id: 'c_mening', area: 'Infekcije', pt: 'Muškarac, 20 godina', st: 'Za nekoliko sati jaka glavobolja, povraćanje, ukočen vrat, temperatura 39,5 °C i sitne tačkaste krvarine koje ne blede na pritisak.',
    labs: [['Leukociti u krvi', '22 ×10⁹/L', 'h'], ['Likvor – ćelije', '2400/µL (90 % neutrofili)', 'h'], ['Likvor – proteini', '2,1 g/L', 'h'], ['Glukoza likvor/serum', '0,2', 'l'], ['Laktat u likvoru', '6 mmol/L', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Bakterijski meningitis (meningokok)', 'Virusni meningitis', 'Tuberkulozni meningitis', 'Subarahnoidno krvarenje'], why: 'Neutrofilna pleocitoza > 1000, visoki proteini, niska glukoza i visok laktat = bakterijski. Petehijalni osip – meningokok.' },
      { q: 'Šta je najvažnije?', o: ['Antibiotik odmah (u roku od 1 h), uz deksametazon – ne čekati CT ni punkciju ako ih odlažu', 'Čekati rezultat kulture', 'Samo aciklovir', 'Antibiotik posle CT-a sutra'], why: 'Svaki sat odlaganja povećava smrtnost. Hemokulture uzeti pre antibiotika ako to ne odlaže lečenje. Bliskim kontaktima – profilaksa.' },
    ], dx: 'Meningokokni meningitis sa meningokokcemijom.', sch: ['likvor', 'sepsa'] },
  { id: 'c_ebv', area: 'Infekcije', pt: 'Muškarac, 18 godina', st: 'Nedelju dana jaka gušobolja sa naslagama, temperatura, uvećani limfni čvorovi na vratu, veliki umor. Doktor je dao amoksicilin – dobio osip po celom telu.',
    labs: [['Leukociti', '13 ×10⁹/L', 'h'], ['Limfociti', '8,5 ×10⁹/L (atipični)', 'h'], ['ALT', '180 U/L', 'h'], ['EBV VCA IgM', 'pozitivan', 'h'], ['EBV VCA IgG', 'pozitivan', 'h'], ['EBNA IgG', 'negativan', '']],
    steps: [
      { q: 'Dijagnoza?', o: ['Akutna infektivna mononukleoza (EBV)', 'Streptokokna angina', 'Akutna CMV infekcija', 'Akutna HIV infekcija'], why: 'VCA IgM + i EBNA − = sveža EBV infekcija (EBNA antitela se javljaju tek posle 1–3 meseca). Limfocitoza sa atipičnim limfocitima i blago povišeni enzimi su tipični. Osip posle amoksicilina je karakterističan.' },
      { q: 'Najvažniji savet?', o: ['Bez kontaktnih sportova i dizanja tereta 3–4 nedelje (rizik rupture slezine)', 'Antibiotik još 10 dana', 'Kortikosteroidi svima', 'Izolacija 6 meseci'], why: 'Slezina je uvećana i kod kliničkog nalaza bez opipljive splenomegalije; ruptura je retka, ali opasna. Lečenje je simptomatsko.' },
    ], dx: 'Infektivna mononukleoza.', sch: ['ebvser', 'leuko', 'imodg'] },
  { id: 'c_pankr', area: 'Gastroenterologija', pt: 'Muškarac, 45 godina', st: 'Posle vikenda sa mnogo alkohola jak bol u gornjem delu stomaka koji se širi u leđa, povraćanje.',
    labs: [['Lipaza', '1850 U/L', 'h'], ['Amilaza', '980 U/L', 'h'], ['CRP posle 48 h', '210 mg/L', 'h'], ['ALT', '45 U/L', ''], ['Trigliceridi', '2,1 mmol/L', 'h'], ['Kalcijum', '2,2 mmol/L', '']],
    steps: [
      { q: 'Dijagnoza i uzrok?', o: ['Akutni pankreatitis – alkoholni', 'Akutni pankreatitis – žučni', 'Pankreatitis zbog hipertrigliceridemije', 'Perforacija ulkusa'], why: 'Tipičan bol + lipaza > 3× gornje granice. ALT nije > 150 (žučni manje verovatan), TG nisu > 11,3, Ca normalan, a anamneza alkohola je jasna. Ultrazvuk ipak uraditi zbog kamena.' },
      { q: 'Šta govori CRP 210 mg/L posle 48 h?', o: ['Verovatno težak oblik – pažljivo praćenje (moguća nekroza)', 'Blag oblik', 'Dijagnoza je pogrešna', 'Bakterijska infekcija – antibiotik odmah'], why: 'CRP > 150 mg/L posle 48 h ukazuje na težak tok. Visina lipaze NE govori o težini. Antibiotici se ne daju profilaktički.' },
    ], dx: 'Akutni alkoholni pankreatitis.', sch: ['pankreas'] },
  { id: 'c_cel', area: 'Gastroenterologija', pt: 'Žena, 28 godina', st: 'Nadutost, česte mekane stolice, umor, ranice u ustima. Manjak gvožđa ne prolazi uprkos tabletama.',
    labs: [['Hemoglobin', '105 g/L', 'l'], ['Feritin', '5 µg/L', 'l'], ['Folat', '4 nmol/L', 'l'], ['tTG-IgA', '180 U/mL (18× gornje granice)', 'h'], ['Ukupni IgA', 'normalan', ''], ['EMA', 'pozitivna', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Celijakija', 'Sindrom iritabilnog creva', 'Kronova bolest', 'Helicobacter pylori'], why: 'Malapsorpcija gvožđa i folata + vrlo visok tTG-IgA + EMA +. Sideropenija koja ne reaguje na oralno gvožđe je čest razlog da se celijakija otkrije.' },
      { q: 'Šta pacijent NE SME da radi pre testiranja?', o: ['Da izbaci gluten (nalazi postaju lažno negativni)', 'Da uzima vitamine', 'Da jede meso', 'Da vežba'], why: 'Antitela i promene na sluzokoži nestaju na dijeti bez glutena. Kod odraslih se dijagnoza obično potvrđuje biopsijom duodenuma.' },
    ], dx: 'Celijakija.', sch: ['celijak', 'feterap', 'proliv'] },
  // ================================================================ IMUNOLOGIJA / PROTEINI / OSTALO
  { id: 'c_myeloma', area: 'Proteini', pt: 'Muškarac, 68 godina', st: 'Bol u leđima mesecima, umor, dve upale pluća ove godine.',
    labs: [['Hemoglobin', '92 g/L', 'l'], ['Kalcijum', '2,9 mmol/L', 'h'], ['Kreatinin', '180 µmol/L', 'h'], ['Ukupni proteini', '98 g/L', 'h'], ['Albumin', '32 g/L', 'l'], ['SE', '110 mm/h', 'h'], ['Elektroforeza', 'uzak M-pik u γ zoni', 'h']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Multipli mijelom', 'MGUS', 'Metastaze karcinoma prostate', 'Primarni hiperparatireoidizam'], why: 'CRAB (Ca ↑, bubreg, anemija, kosti) + M-protein + velika razlika ukupni proteini − albumin + ponavljane infekcije (manjak normalnih antitela). MGUS nema oštećenje organa.' },
      { q: 'Dalja obrada?', o: ['Imunofiksacija seruma i urina, slobodni laki lanci, punkcija srži, snimanje kostiju (CT celog tela)', 'Samo PSA', 'Scintigrafija štitaste žlezde', 'Ponoviti za godinu dana'], why: 'Imunofiksacija određuje tip M-proteina, laki lanci otkrivaju mijelom lakih lanaca, srž broji klonske plazma ćelije (≥ 10 %). Klasična scintigrafija kostiju ne vidi osteolize mijeloma.' },
    ], dx: 'Multipli mijelom IgG kapa.', sch: ['mijelom', 'elfo', 'hiperca'] },
  { id: 'c_sle', area: 'Imunologija', pt: 'Žena, 26 godina', st: 'Bolovi i otok zglobova šaka, crvenilo preko obraza i nosa posle sunca, ranice u ustima, otok nogu.',
    labs: [['ANA', '1:1280, homogeni', 'h'], ['anti-dsDNA', 'visoka', 'h'], ['C3 / C4', 'sniženi', 'l'], ['Leukociti', '3,1 ×10⁹/L', 'l'], ['Trombociti', '110 ×10⁹/L', 'l'], ['Proteinurija', '1,8 g/dan', 'h'], ['Sediment', 'dismorfni eritrociti', 'h']],
    steps: [
      { q: 'Dijagnoza?', o: ['Sistemski eritemski lupus sa lupusnim nefritisom', 'Reumatoidni artritis', 'Šegrenov sindrom', 'Sistemska skleroza'], why: 'Visok ANA homogenog obrasca + anti-dsDNA + nizak komplement + citopenije + zahvaćen bubreg (proteinurija, dismorfni eritrociti).' },
      { q: 'Šta najbolje prati aktivnost bolesti?', o: ['anti-dsDNA i C3/C4 (uz urin)', 'Titar ANA', 'RF', 'Samo SE'], why: 'Titar ANA se ne prati – ostaje pozitivan. Porast anti-dsDNA i pad komplementa najavljuju pogoršanje, naročito nefritis. CRP je kod SLE često normalan – povišen CRP češće znači infekciju.' },
    ], dx: 'SLE sa lupusnim nefritisom (indikovana biopsija bubrega).', sch: ['anaena', 'kompl', 'proteinur'] },
  { id: 'c_ectopic', area: 'Trudnoća', pt: 'Žena, 29 godina', st: 'Menstruacija kasni 6 nedelja, bol u donjem delu stomaka levo, oskudno tamno krvarenje.',
    labs: [['β-hCG', '2800 IU/L', 'h'], ['β-hCG 48 h ranije', '2400 IU/L', ''], ['Vaginalni ultrazvuk', 'materica prazna', ''], ['Hemoglobin', '128 g/L', '']],
    steps: [
      { q: 'Najverovatnija dijagnoza?', o: ['Vanmaterična (ektopična) trudnoća', 'Normalna rana trudnoća', 'Spontani pobačaj u toku', 'Mola hidatidoza'], why: 'β-hCG raste samo ~17 % za 48 h (normalno ≥ 35–50 %), a iznad diskriminacione zone (~1500–3500 IU/L) materica je prazna. Kod pobačaja β-hCG pada.' },
    ], dx: 'Ektopična (tubarna) trudnoća.', pearl: 'Kod bola u stomaku i krvarenja u ranoj trudnoći uvek isključiti vanmateričnu trudnoću – ruptura je hitno stanje.', sch: ['trudnoca'] },
  // ================================================================ URIN
  { id: 'c_eg', area: 'Urin', pt: 'Muškarac, 45 godina', st: 'Doveden zbunjen, povraća, ubrzano diše. Prijatelj kaže da je „popio nešto iz garaže”. Ne oseća se na alkohol.',
    labs: [['pH', '7,12', 'l'], ['HCO₃⁻', '6 mmol/L', 'l'], ['Na / Cl', '140 / 104 mmol/L', ''], ['Glukoza', '5,5 mmol/L', ''], ['Urea', '6 mmol/L', ''], ['Osmolalnost (izmerena)', '330 mOsm/kg', 'h'], ['Etanol', '0', ''], ['Kreatinin', '190 µmol/L', 'h'], ['Sediment', 'mnoštvo kristala Ca-oksalat monohidrata', 'h']],
    steps: [
      { q: 'Koliki je osmolalni zjap?', o: ['≈ 38 mOsm/kg – povišen', '≈ 5 mOsm/kg – normalan', '≈ 100 mOsm/kg', 'Ne može se izračunati'], why: 'Izračunata osmolalnost = 2 × Na + glukoza + urea = 280 + 5,5 + 6 ≈ 292. Zjap = 330 − 292 ≈ 38 (normalno < 10) – u krvi je osmotski aktivna supstanca koja se ne meri rutinski. Anjonski zjap je 140 − (104 + 6) = 30.' },
      { q: 'Najverovatnija dijagnoza?', o: ['Trovanje etilen-glikolom (antifriz)', 'Trovanje metanolom', 'Dijabetesna ketoacidoza', 'Laktatna acidoza posle napada'], why: 'Acidoza sa visokim anjonskim i osmolalnim zjapom + akutno oštećenje bubrega + kristali kalcijum-oksalat MONOHIDRATA (oksalat je krajnji metabolit etilen-glikola). Metanol oštećuje vid, a ne bubreg, i ne daje kristale.' },
      { q: 'Lečenje?', o: ['Fomepizol (ili etanol) + hemodijaliza', 'Samo nadoknada bikarbonata', 'Insulin i tečnost', 'Nalokson'], why: 'Fomepizol koči alkohol-dehidrogenazu i sprečava stvaranje toksičnih metabolita (glikolat, oksalat); hemodijaliza uklanja i otrov i metabolite. Daju se i tiamin i piridoksin.' },
    ], dx: 'Trovanje etilen-glikolom sa akutnim oštećenjem bubrega.', pearl: 'Osmolalni zjap je najveći RANO (dok je otrov još nemetabolisan), a anjonski zjap i kristali kasnije – normalan osmolalni zjap ne isključuje kasno trovanje.', sch: ['ukrist', 'acidobaza', 'aki'] },
  { id: 'c_iga', area: 'Urin', pt: 'Muškarac, 22 godine', st: 'Dva dana posle upale grla mokraća je boje koka-kole. Bez bolova. Isto mu se desilo i prošle zime.',
    labs: [['Traka – krv', '+++', 'h'], ['Sediment – eritrociti', '60/vidnom polju, 85 % dismorfnih', 'h'], ['Eritrocitni cilindri', 'prisutni', 'h'], ['Odnos protein/kreatinin', '90 mg/mmol', 'h'], ['Kreatinin', '98 µmol/L', ''], ['C3 / C4', 'normalni', ''], ['IgA u serumu', '4,6 g/L', 'h']],
    steps: [
      { q: 'Odakle potiče krv?', o: ['Iz glomerula', 'Iz mokraćne bešike', 'Iz kamena u ureteru', 'Nije krv – mioglobin'], why: 'Dismorfni eritrociti (> 80 %), eritrocitni cilindri i proteinurija dokazuju glomerulsko krvarenje. Cilindri nastaju samo u tubulima, pa krv ne može poticati iz bešike.' },
      { q: 'Najverovatnija dijagnoza?', o: ['IgA nefropatija', 'Postinfektivni (poststreptokokni) glomerulonefritis', 'Lupus nefritis', 'Alportov sindrom'], why: 'Makroskopska hematurija 1–3 dana POSLE infekcije (sinfaringitisna), ponavljane epizode, normalan komplement, često povišen IgA. Kod poststreptokoknog GN hematurija dolazi 2–3 nedelje kasnije, a C3 je nizak.' },
    ], dx: 'IgA nefropatija (Bergerova bolest) – potvrda biopsijom bubrega.', pearl: 'Prognozu određuju proteinurija, pritisak i eGFR – pratiti ih redovno; ACE inhibitor ili ARB kod proteinurije.', sch: ['used', 'ucil', 'uhemat'] },
];
