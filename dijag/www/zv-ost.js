/* Patofiziologija, urin, kvalitet, tumorski markeri, serologija, autoimunost – od čega još zavisi */
'use strict';

ZAV('l_pfmeh', [
  ['Uvek pitaj: da li je hormon primeren vrednosti koju reguliše?', 'nosača, doba dana i lekova – isti hormon u ponoć i ujutru, ili uz pilulu, ima drugačiji „primeren” broj', 'l_endozak'],
  ['Kompenzacija ispravlja, ali nikad potpuno.', '~zato pH uvek pokazuje smer primarnog poremećaja', 'l_abs'],
]);
ZAV('l_pfbub', [
  ['brz oporavak na tečnost', 'srca i jetre – kod srčane insuficijencije i ciroze (hepatorenalni sindrom) „prerenalni” obrazac postoji uz višak tečnosti', 'l_bili'],
  ['Na diureticima – FEurea < 35 % prerenalno.', '~FENa je niska i kod kontrastne nefropatije, rabdomiolize i rane opstrukcije – nije uvek „žedan bubreg”'],
  ['Rabdomioliza: krv + na traci bez eritrocita.', '~proveri i CK, K i fosfat – mišić oslobađa sve, a Ca u početku pada', 'l_enzim2'],
  ['Ciroza: urea niska – precenjuje se funkcija bubrega.', '~i kreatinin je nizak zbog male mišićne mase', 'l_bub'],
]);
ZAV('l_pfna', [
  ['K ↓ + HTA + alkaloza → renin (nizak = Kon).', 'ishrane i lekova – sladić daje isti obrazac uz nizak renin i nizak aldosteron, a diuretici uz visok renin', 'l_aldo'],
  ['Pre SIADH – TSH i kortizol.', '~i lekovi (tiazidi, SSRI, karbamazepin, ciklofosfamid); bol i mučnina sami dižu ADH', 'l_na'],
]);
ZAV('l_pfkis', [
  ['Osmolalni procep > 10 → alkohol.', 'formule i drugih čestica – izračunata osmolalnost zavisi od formule, a procep raste i uz manitol, ketone i laktat u šoku', 'l_na'],
  ['lažan laktat', '~glikolat iz etilen-glikola neki analizatori čitaju kao laktat – razlika gasni/biohemijski analizator je trag', 'l_metode'],
  ['RTA tip 4 jedina ima visok K.', '~tip 4 je najčešće posledica dijabetesne nefropatije i lekova (ACE inhibitori, spironolakton, trimetoprim, heparin)', 'l_aldo'],
]);
ZAV('l_pfkrv', [
  ['Zglobovi i mišići, odloženo → faktori.', '~odloženo krvarenje uz normalne PT i aPTT → FXIII ili fibrinoliza', 'l_koag'],
  ['akutna faza lažno normalizuje', '~kao i trudnoća, estrogen i stres; krvna grupa O ima niži polazni vWF', 'l_koag'],
  ['Hb kasni za krvarenjem.', '~prvih sati gube se i ćelije i plazma podjednako; Hb pada tek kada tečnost razblaži krv'],
]);
ZAV('l_urtr', [
  ['Analiza u 2 h ili frižider.', '~frižider čuva ćelije, ali taloži amorfne urate, fosfate i kristale', 'l_urkris'],
  ['Razblažen urin krije patologiju.', 'metode – traku lažno podižu proteini, a snižava alkalan urin; glukoza i kontrast podižu samo refraktometar'],
  ['pH > 8 = star uzorak (ili ureaza).', '~i ishrana (povrće, citrati) i lekovi (acetazolamid, bikarbonat)'],
  ['nizak prag (SGLT2, trudnoća, tubul)', '~traku lažno snižavaju vitamin C i ketoni, a uzorak koji stoji gubi glukozu (bakterije)'],
  ['DKA i alkoholna ketoacidoza: meri BHB u krvi.', '~kod alkoholne ketoacidoze odnos BHB : acetoacetat je još veći, pa traka može biti skoro negativna', 'l_dkah'],
  ['Hem bez eritrocita = hemoglobin ili mioglobin', '~razlikuje ih plazma: hemoglobin je boji crveno i obara haptoglobin, mioglobin ne – a CK je visok', 'l_hemol'],
  ['Laki lanci i mikroalbuminurija su joj nevidljivi.', 'pH i koncentracije – jako alkalan i koncentrovan urin daje lažno pozitivan protein, razblažen lažno negativan', 'l_urprot'],
  ['Odsutan urobilinogen + bilirubin u urinu = potpuna opstrukcija.', '~urobilinogen pada i uz antibiotike (nema crevnih bakterija), a raste kod hemolize', 'l_bili'],
]);
ZAV('l_ursed', [
  ['Izomorfni Er + ugrušci = urološki izvor.', '~i menstruacija, napor i kateter – proveri ih pre zaključka'],
]);
ZAV('l_ursprep', [
  ['400 g kod r = 13,2 cm ≈ 1650 o/min.', 'radijusa rotora – za drugu centrifugu obrtaji se računaju ponovo'],
  ['ručna potvrda', '~analizator lako zameni kvasnice za eritrocite, a kristale za ćelije'],
]);
ZAV('l_urery', [
  ['Traka −, sediment +: vitamin C, pogrešna identifikacija.', '~vitamin C koči i polja za glukozu, bilirubin i nitrite – jedna supstanca, više lažno negativnih polja', 'l_urtr'],
  ['eumorfno + rizik → urolog', '~rizik raste sa godinama, pušenjem i izloženošću (boje, ciklofosfamid)'],
]);
ZAV('l_urcel', [
  ['Traka ne vidi limfocite', '~traka meri esterazu granulocita – zato je negativna kod limfocitne piurije (TBC, odbacivanje transplantata)'],
  ['Decoy ćelije → BK kod transplantiranih.', '~potvrda je BK virus PCR u plazmi'],
]);
ZAV('l_urcil', [
  ['rastvara se u alkalnom urinu', '~i u razblaženom urinu i uzorku koji stoji – zato cilindri nestaju iz starog uzorka', 'l_urtr'],
]);
ZAV('l_urkris', [
  ['Kiseo: urati, mokraćna kiselina, Ca-oksalat', '~mokraćna kiselina u urinu skače kod lize tumora i gihta; kristali urata kod novorođenčadi su normalni', 'l_akut'],
  ['struvit (Proteus)', '~struvit traži bakterijsku ureazu – Proteus, Klebsiella'],
]);
ZAV('l_urprot', [
  ['UACR za rani glomerulski gubitak', 'napora, groznice, menstruacije i stajanja – prolazno dižu albumin u urinu; zato 2 od 3 uzorka', 'l_bub'],
  ['veliki rastu (α2-makroglobulin, lipoproteini, fibrinogen)', '~zato nefrotski sindrom daje trombozu (gubitak antitrombina) i visok LDL', 'l_elfo'],
  ['Urin se ne poredi sa referencom, nego sa onim što bi zdrav bubreg uradio u toj situaciji.', '~zato urin Na čitamo uz volumen i diuretike, a urin K uz serumski K', 'l_pfna'],
  ['+ Ca i PTH u krvi', 'ishrane – 24-h urin se skuplja uz uobičajenu ishranu, ne posle dijete', 'l_ca'],
]);
ZAV('l_imuno', [
  ['Ista smetnja daje suprotan smer.', '~tako biotin snižava TSH (sendvič), a diže fT4 (kompetitivni)', 'l_biot'],
  ['Razblaženje otkriva hook (rezultat raste).', '~klinički najčešće kod prolaktina, hCG-a, tumorskih markera i feritina', 'l_prl'],
  ['Tumorski markeri i Tg pratiti na istoj metodi.', '~razlika između metoda može biti veća od stvarne promene (RCV)', 'l_ref'],
]);
ZAV('l_hetero', [
  ['Rizik: životinje, mišja antitela, autoimune bolesti, RF.', '~i vakcinacije, transfuzije i terapija monoklonskim antitelima'],
  ['Anti-Tg lažno snižava Tg.', '~zato se Tg uvek tumači uz anti-Tg', 'l_atir'],
  ['Paraproteini – lažni fosfat, bilirubin, Na.', '~sumnja raste kada su globulini visoki, a sedimentacija ubrzana', 'l_elfo'],
]);
ZAV('l_biot', [
  ['Troponin lažno nizak!', 'proizvođača – neki testovi troponina osetljivi su već na umerene doze biotina', 'l_srce'],
  ['Ikodekstrin/maltoza → lažno visoka glukoza na glukometru.', 'enzima trake – GDH-PQQ reaguje na maltozu, glukoza-oksidaza ne'],
  ['Delta-provera hvata zamenu uzorka.', '~ali samo ako pacijent ima prethodni rezultat', 'l_kvalzak'],
]);
ZAV('l_pre', [
  ['ako je jutro ili veče', '~najviše se menjaju kortizol, gvožđe, TSH, kalijum, trigliceridi i leukociti', 'l_kort'],
  ['Ponoviti, ne lečiti.', '~EDTA dospe i pogrešnim redosledom i presipanjem krvi iz jedne epruvete u drugu', 'l_biot'],
  ['K raste na hladnom', 'godišnjeg doba – na toplom ćelije vraćaju K (lažno nizak), pa zimi i leti isti transport daje suprotne greške', 'l_kal'],
]);
ZAV('l_hil', [
  ['troponin i insulin mogu biti ↓', '~insulin razgrađuje enzim oslobođen iz eritrocita', 'l_hglobr'],
  ['Izmeri direktnim ISE.', '~isti obrazac daju i paraproteini (mijelom)', 'l_elfo'],
  ['PEG razotkriva.', '~isti test kao kod makroprolaktina', 'l_prl'],
]);
ZAV('l_qc', [
  ['Sistematska = pomak (bias).', '~pomak najčešće dolazi posle nove serije reagensa, kalibracije ili održavanja'],
  ['Spoljna (z-skor) = tačnost u odnosu na druge.', 'grupe poređenja – ista metoda (peer grupa) ili referentna vrednost'],
]);
ZAV('l_ref', [
  ['(5 % zdravih)', '~sa 20 analiza zdrava osoba ima ~64 % verovatnoće da bar jedna bude van opsega'],
  ['Za neke analite važe granice odlučivanja, ne referentni opseg.', '~npr. lipidi, glukoza, HbA1c, troponin i vitamin D', 'l_dm'],
]);
ZAV('l_tmosn', [
  ['Benigna stanja – marker često visok.', 'jetre i bubrega – mnogi markeri se razgrađuju u jetri ili izlučuju bubregom, pa rastu kod ciroze, holestaze i bubrežne slabosti', 'l_bub'],
  ['Visok marker bez bolesti → heterofilna antitela (druga metoda, urin).', '~urin pomaže samo za male molekule koje prolaze filter (hCG), ne za CEA ili CA-125', 'l_hetero'],
]);
ZAV('l_psa', [
  ['BHP, upala, manipulacija, karcinom.', '~i ejakulacija, vožnja bicikla i kateter; posle prostatitisa PSA se smiruje za 6–8 nedelja'],
  ['Finasterid prepolovi PSA – pomnoži sa 2.', '~isto važi za dutasterid, posle ~6 meseci terapije'],
  ['Hormonska terapija: meri i testosteron.', '~kastracioni nivo je < 1,7 nmol/L', 'l_hipog'],
]);
ZAV('l_tmgerm', [
  ['regeneracija jetre, trudnoća', 'uzrasta – odojčad imaju fiziološki visok AFP prvih meseci'],
  ['hipofizni (menopauza)', '~hipofizni hCG pada posle 2–3 nedelje estrogensko-progestinske terapije – to je test', 'l_aov'],
  ['AFP ↑ = neseminomska komponenta.', '~zato AFP ↑ kod „seminoma” menja dijagnozu i lečenje'],
]);
ZAV('l_tmca', [
  ['Pušači, jetra, upala – benigno do ~10.', '~i hipotireoza i bubrežna slabost', 'l_hipot'],
  ['Ascites, endometrioza, menstruacija ga podižu.', '~i trudnoća, ciroza i srčana insuficijencija – svaka iritacija seroze', 'l_trud'],
]);
ZAV('l_serosn', [
  ['IgM pozitivan ≠ sveža infekcija.', '~IgM može trajati mesecima (toksoplazma, CMV) ili se javiti pri reaktivaciji', 'l_torch'],
  ['Visok aviditet isključuje svežu infekciju', 'metode – granice i siva zona važe za konkretan test; rezultati različitih proizvođača se ne porede', 'l_imuno'],
  ['misli na EBV, RF, autoimunost', '~RF je IgM koji vezuje IgG – otuda lažno pozitivni IgM testovi', 'l_raf'],
]);
ZAV('l_torch', [
  ['IgG+ pre trudnoće = mali rizik.', '~ali ne nulti – reinfekcija drugim sojem ili reaktivacija'],
  ['parvovirus B19 aplastična kriza', '~isto u svakoj hroničnoj hemolizi', 'l_membr'],
  ['Samo RPR+ → misli na APS i trudnoću.', '~i na autoimune bolesti i starost', 'l_aps'],
]);
ZAV('l_hp', [
  ['Serologija = ikada.', '~ostaje pozitivna mesecima do godinama posle eradikacije'],
  ['IPP stop 2 nedelje', '~i bizmut; H2 blokatori i antacidi smeju'],
  ['ITP kod odraslih → misli na H. pylori.', '~eradikacija kod dela pacijenata podiže trombocite', 'l_plt'],
]);
ZAV('l_ebv', [
  ['= misli na EBV.', '~isti obrazac daju CMV, toksoplazma, akutni HIV i reakcije na lekove', 'l_hiv'],
  ['Akutna: VCA IgM+, VCA IgG+, EBNA−.', '~imunosupresija može sprečiti pojavu EBNA, pa „akutan” obrazac traje'],
  ['HLH (feritin ↑↑)', '~feritin > 10 000 µg/L uz citopenije i visoke trigliceride – misli na HLH', 'l_fe'],
]);
ZAV('l_bor', [
  ['IgM samo u prvih 6 nedelja', '~i od antibiotika – rana terapija može sprečiti nastanak IgG'],
]);
ZAV('l_hbv', [
  ['Anti-HBc = prava infekcija (nikad od vakcine).', '~ali kratko i od transfuzije ili IVIG (pasivna antitela)'],
  ['presudni su HBV DNK i ALT', '~„normalan” ALT kod HBV tumači se strožim granicama nego u opštoj populaciji', 'l_enz'],
  ['I preležana infekcija se može reaktivirati.', 'leka – rizik je najveći uz rituksimab i transplantaciju'],
]);
ZAV('l_hav', [
  ['Pozitivan anti-HCV uvek dopuniti RNK.', '~kod imunosuprimiranih i dijaliziranih anti-HCV može izostati – tada odmah RNK'],
  ['Pre terapije proveri HBV.', '~lečenje HCV-a može reaktivirati HBV', 'l_hbv'],
]);
ZAV('l_hiv', [
  ['Test 4. generacije negativan posle 45 dana isključuje HIV.', '~osim kod osobe na PrEP-u ili PEP-u – lekovi odlažu pojavu antitela'],
  ['Nemerljivo = neprenosivo.', '~uz RNK nemerljivu najmanje 6 meseci i redovnu terapiju'],
  ['Dolutegravir/kobicistat: kreatinin ↑ bez pada GFR.', '~zato se kod njih prati trend ili cistatin C', 'l_bub'],
]);
ZAV('l_sif', [
  ['Značajna promena = 4 puta (2 razblaženja).', '~titar se poredi samo na istom testu (RPR i VDRL nisu zamenljivi)'],
  ['prozona', '~isti princip kao hook efekat', 'l_imuno'],
]);
ZAV('l_ana', [
  ['ANA 1:80 ima ~1 od 5 zdravih.', 'godina, pola i lekova – češći je kod starijih i žena, a dižu ga hidralazin, prokainamid, anti-TNF i infekcije'],
  ['Ro/SSA u trudnoći → srčani blok ploda.', '~rizik je ~1–2 %, veći ako je prethodno dete imalo blok'],
  ['SE ↑ a CRP normalan', '~visok CRP kod lupusa → misli na infekciju ili serozitis'],
]);
ZAV('l_aps', [
  ['ponoviti posle 12 nedelja', '~infekcije i lekovi daju prolazna antitela'],
  ['DOAK → lažno pozitivan LA.', '~kao i heparin i varfarin – test se planira uz terapiju', 'l_koaggr'],
]);
ZAV('l_raf', [
  ['RF nije (starost, Sjögren, HCV, endokarditis)', '~kod HCV-a RF je deo krioglobulinemije', 'l_hav'],
  ['RF lažno podiže imunotestove i IgM serologiju.', '~isti mehanizam kao heterofilna antitela', 'l_hetero'],
]);
ZAV('l_anca', [
  ['Brzo rastući kreatinin + nefritički sediment = hitno.', '~nefritički sediment = eritrocitni cilindri i akantociti', 'l_ursed'],
  ['Lažni ANCA: lekovi (PTU, hidralazin, levamizol)', '~PTU iz lečenja hipertireoze', 'l_tirtox'],
]);
ZAV('l_orgaut', [
  ['tTG-IgA + ukupni IgA, na glutenu.', '~manjak IgA (~2 % celijakičara) daje lažno negativan tTG-IgA – tada IgG test'],
  ['gvožđe ↓ pa B12 ↓', '~manje kiseline znači i lošiju apsorpciju levotiroksina', 'l_lt4'],
]);
ZAV('l_adm', [
  ['IAA (deca; samo pre insulina)', '~posle ~2 nedelje insulina organizam stvara antitela na terapijski insulin'],
  ['Antitela + C-peptid razvrstavaju dijabetes.', 'glukoze i bubrega – C-peptid se tumači uz istovremenu glukozu, a bubrežna slabost ga diže', 'l_hglobr'],
]);
ZAV('l_aadr', [
  ['ACTH na led; renin ne na led.', '~hladnoća aktivira prorenin (krioaktivacija) i lažno diže renin'],
]);
ZAV('l_ahip', [
  ['DI se može „otkriti” posle hidrokortizona.', '~kortizol je potreban za izlučivanje vode; bez njega je DI maskiran'],
]);
ZAV('l_apth', [
  ['biotin lažno snižava PTH', '~kod sendvič testa – pauza pre vađenja', 'l_biot'],
]);
ZAV('l_aov', [
  ['Štitasta je najčešća udružena bolest.', '~zato anti-TPO i TSH kod svake žene sa POI', 'l_atir'],
]);
