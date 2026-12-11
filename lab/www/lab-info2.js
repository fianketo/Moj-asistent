/* Detaljna tumačenja analiza (deo 2: bubrezi, elektroliti, gvožđe i vitamini, lipidi, štitna, srce i koagulacija). */
'use strict';
Object.assign(LAB_INFO, {
  urea: { s: 'Urea nastaje u jetri razgradnjom proteina i izlučuje se bubregom; deo se u tubulima vraća u krv, više kada je protok urina mali (dehidracija). Zato zavisi od unosa proteina, katabolizma, krvarenja u GIT-u i hidratacije – ne samo od bubrega.',
    k: 'Uz kreatinin u proceni bubrega i hidratacije; težina pankreatitisa; GIT krvarenje.',
    g: [[7.5, 15, 'Povišena', 'Dehidracija (odnos urea/kreatinin visok), krvarenje u gornjem GIT-u, visok unos proteina, kortikosteroidi, bubrežna slabost.'], [15, 30, 'Visoka', 'Bubrežna slabost ili teška prerenalna azotemija; kod GIT krvarenja – veliko krvarenje.'], [30, null, 'Vrlo visoka (uremija)', 'Teška bubrežna slabost – rizik uremijske encefalopatije, perikarditisa, krvarenja; razmotriti dijalizu.'], [null, 2.5, 'Snižena', 'Malo proteina u ishrani, teška bolest jetre, trudnoća, SIADH, prekomerna hidratacija.']],
    dl: '', dh: 'Kreatinin i eGFR; odnos urea (mmol/L)/kreatinin (µmol/L) × 1000 > ~100 – prerenalno ili GIT krvarenje.', p: '' },
  krea: { s: 'Kreatinin nastaje stalnom brzinom iz kreatina u mišićima i izlučuje se filtracijom. Odnos prema GFR je hiperboličan: polovina funkcije se izgubi pre nego što kreatinin izađe iz normale. Zavisi od mišićne mase.',
    k: 'Procena bubrežne funkcije (eGFR), doziranje lekova, pre kontrasta, praćenje AKI.',
    g: [[80, 150, 'Blago povišen', 'eGFR je obično 45–60. Kod mišićave osobe može biti normalno. Uporediti sa ranijim nalazom – porast ≥ 26,5 µmol/L za 48 h = AKI.'], [150, 300, 'Povišen', 'Umerena do teška bubrežna slabost (eGFR ~15–45). Proveriti K, HCO₃, Hb, Ca/P.'], [300, 500, 'Visok', 'Teška bubrežna slabost (eGFR < 15–20).'], [500, null, 'Vrlo visok', 'Završni stadijum ili teško AKI – hitno K, gasne analize, diureza; razmotriti dijalizu.'], [null, 62, 'Snižen', 'Mala mišićna masa (starost, pothranjenost, amputacija), trudnoća. eGFR tada precenjuje funkciju.']],
    dl: 'Kod male mišićne mase razmotriti cistatin C za tačan GFR.', dh: 'eGFR, ponoviti, urin (sediment, albumin/kreatinin), ultrazvuk bubrega; AKI – volumen, lekovi (NSAIL, ACEi, diuretici), FeNa.', p: 'Kreatin, obilan obrok mesa, trimetoprim, cimetidin podižu kreatinin bez promene GFR-a. Ketoni i cefoksitin ometaju Jaffe metodu.' },
  na: { s: 'Natrijum je glavni vanćelijski katjon; njegova koncentracija pokazuje odnos soli i VODE, ne količinu soli u telu. Određuje osmolalnost plazme i volumen ćelija mozga.',
    k: 'Poremećaj svesti, mučnina, slabost, diuretici, antidepresivi, bolesti srca, jetre i bubrega, infuzije.',
    g: [[null, 120, 'Teška hiponatremija', 'Rizik edema mozga (konvulzije, koma). Kod teških simptoma 3 % NaCl bolus. Korekcija ≤ 8–10 mmol/L/24 h zbog osmotske demijelinizacije.'], [120, 130, 'Umerena hiponatremija', 'Mučnina, glavobolja, padovi, poremećaj pažnje kod starijih. Osmolalnost seruma i urina, Na u urinu.'], [130, 135, 'Blaga hiponatremija', 'Često lekovi (tiazidi, SSRI), SIADH, srčana slabost, ciroza; i blaga povećava rizik pada i preloma.'], [145, 155, 'Hipernatremija', 'Manjak vode: nedovoljan unos (stari, nepokretni), gubitak (proliv, znoj, groznica), diabetes insipidus.'], [155, null, 'Teška hipernatremija', 'Zbunjenost, koma; korekcija ≤ 10 mmol/L/24 h (edem mozga ako je hronična).']],
    dl: 'Osmolalnost seruma (pseudohiponatremija? glukoza?), osmolalnost i Na u urinu, procena volumena, TSH, kortizol, lekovi.', dh: 'Unos vode, diureza, osmolalnost urina (DI: razblažen urin uprkos hipernatremiji), glukoza.', p: 'Lipemija i paraproteini daju pseudohiponatremiju (indirektna ISE) – direktna ISE na gasnom aparatu je tačna. Infuzija iz iste ruke.' },
  k: { s: 'Kalijum je glavni unutarćelijski katjon (98 % u ćelijama). Mala vanćelijska koncentracija određuje električnu stabilnost srca i mišića. Regulišu ga insulin, β-agonisti, acid-bazni status i aldosteron (bubreg).',
    k: 'Diuretici, ACE inhibitori/sartani/spironolakton, bubrežna slabost, aritmije, slabost, povraćanje i proliv, DKA.',
    g: [[null, 2.5, 'Teška hipokalijemija', 'Rizik aritmija i paralize. Nadoknada i.v. uz monitoring; proveriti Mg.'], [2.5, 3.0, 'Umerena hipokalijemija', 'Slabost, grčevi, zatvor, promene EKG-a (U talas). Uzroci: diuretici, povraćanje, proliv, hiperaldosteronizam.'], [3.0, 3.5, 'Blaga hipokalijemija', 'Najčešće diuretici; kod hipertenzije – aldosteron/renin.'], [5.1, 6.0, 'Blaga hiperkalijemija', 'Prvo isključiti lažnu (hemoliza, pesnica, EDTA, leukocitoza). Pravi uzroci: bubreg, lekovi (ACEi, sartani, spironolakton, trimetoprim), acidoza.'], [6.0, 6.5, 'Umerena hiperkalijemija', 'EKG; ukloniti uzročne lekove, vezivači kalijuma; insulin + glukoza ako ima promena EKG-a.'], [6.5, null, 'Teška hiperkalijemija', 'HITNO: EKG, kalcijum-glukonat i.v., insulin + glukoza, salbutamol; dijaliza kod bubrežne slabosti.']],
    dl: 'Mg, gasne analize, K u urinu (< 20 mmol/dan – gubitak preko creva), TA (+ hipertenzija → aldosteron/renin).', dh: 'Ponoviti pravilno uzet uzorak (bez poveske/pesnice, heparinska plazma), kreatinin, gasne analize, glukoza, lekovi, CK.', p: 'Lažna hiperkalijemija: hemoliza, stiskanje pesnice, EDTA (uz nizak Ca), star ili hlađen uzorak, leukociti > 100 ili trombociti > 1000.' },
  cl: { s: 'Hlorid – glavni vanćelijski anjon; prati natrijum, a menja se obrnuto od bikarbonata. Koristi se za anjonski procep.',
    k: 'Acido-bazni poremećaji, infuzije, povraćanje.',
    g: [[107, 115, 'Povišen', 'Hiperhloremijska acidoza (proliv, RTA, mnogo 0,9 % NaCl), dehidracija.'], [115, null, 'Visok', 'Velike infuzije fiziološkog rastvora, teška NAGMA; i lažno kod bromida.'], [null, 98, 'Snižen', 'Povraćanje (gubitak HCl – metabolička alkaloza), diuretici, hiponatremija, hronična respiratorna acidoza.']],
    dl: 'HCO₃⁻ i gasne analize; hlorid u urinu < 20 – alkaloza osetljiva na NaCl (povraćanje).', dh: 'Anjonski procep (Na − Cl − HCO₃), gasne analize.', p: '' },
  hco3: { s: 'Bikarbonat (ukupni CO₂) – glavni pufer krvi; metabolička komponenta acido-baznog statusa. Bubreg ga reguliše (dani).',
    k: 'Acido-bazni poremećaji, bubrežna slabost, DKA, povraćanje, sepsa.',
    g: [[null, 10, 'Teška metabolička acidoza', 'DKA, laktatna acidoza, trovanja, uremija. Gasne analize, anjonski procep, laktat, ketoni, osmolalni procep.'], [10, 18, 'Metabolička acidoza', 'Izračunati anjonski procep: povišen (ketoni, laktat, uremija, toksini) ili normalan (proliv, RTA, NaCl).'], [18, 22, 'Blago snižen', 'Blaga metabolička acidoza (HBB) ili kompenzacija respiratorne alkaloze.'], [28, 35, 'Povišen', 'Metabolička alkaloza (povraćanje, diuretici, hiperaldosteronizam) ili kompenzacija hronične respiratorne acidoze (HOBP).'], [35, null, 'Visok', 'Teška metabolička alkaloza – hipokalijemija, hipoventilacija.']],
    dl: 'Gasne analize (pH, pCO₂), AG sa korekcijom za albumin, laktat, ketoni, kreatinin.', dh: 'Gasne analize, K, Cl u urinu, lekovi.', p: 'Nedovoljno napunjena epruveta i otvoren uzorak gube CO₂ – lažno nizak bikarbonat.' },
  ca: { s: 'Ukupni kalcijum – 45 % vezano za albumin, 45 % slobodno (jonizovano, aktivno). Regulišu ga PTH, aktivni vitamin D i kalcitonin. Uvek korigovati za albumin: Ca + 0,02 × (40 − albumin).',
    k: 'Umor, žeđ, zatvor, kamen, zbunjenost (hiperkalcemija); trnjenje, grčevi (hipokalcemija); maligni tumori, bubrežna slabost, osteoporoza.',
    g: [[null, 1.75, 'Teška hipokalcemija', 'Tetanija, konvulzije, aritmije – kalcijum-glukonat i.v. Proveriti Mg.'], [1.75, 2.2, 'Hipokalcemija', 'Posle operacije štitaste/paraštitne, manjak vitamina D, hipomagnezijemija, HBB, pankreatitis, bisfosfonati/denosumab. Prvo korigovati za albumin.'], [2.6, 3.0, 'Blaga hiperkalcemija', 'Najčešće primarni hiperparatireoidizam (PTH visok/normalan). Tiazidi, litijum, vitamin D.'], [3.0, 3.5, 'Umerena hiperkalcemija', 'Žeđ, poliurija, zatvor, zbunjenost. PTH: nizak → malignitet, vitamin D, granulomi.'], [3.5, null, 'Teška hiperkalcemija', 'HITNO: rehidracija, zatim bisfosfonat; najčešće maligna (PTHrP, metastaze, mijelom).']],
    dl: 'Albumin (korekcija), jonizovani Ca, Mg, PTH, vitamin D, fosfat, kreatinin.', dh: 'PTH (ključni test), fosfat, vitamin D, kreatinin, elektroforeza proteina, PTHrP.', p: 'EDTA kontaminacija daje lažno vrlo nizak Ca (uz visok K). Dugo stezanje poveske podiže Ca.' },
  mg: { s: 'Magnezijum – kofaktor stotina enzima, potreban za Na/K pumpu i lučenje PTH. Samo 1 % je u plazmi, pa normalan nivo ne isključuje manjak u ćelijama.',
    k: 'Hipokalijemija i hipokalcemija koje se ne koriguju, aritmije, alkohol, diuretici, IPP, proliv.',
    g: [[null, 0.5, 'Teška hipomagnezijemija', 'Aritmije (torsades), konvulzije, tetanija; i.v. nadoknada.'], [0.5, 0.7, 'Hipomagnezijemija', 'Alkohol, proliv, diuretici, IPP, cisplatin, aminoglikozidi. Održava hipokalijemiju i hipokalcemiju.'], [1.0, 1.5, 'Povišen', 'Bubrežna slabost uz unos (antacidi, laksativi), nadoknada.'], [1.5, null, 'Visok', 'Terapija u preeklampsiji (MgSO₄ – ciljni nivo ~2–3,5) ili toksičnost: gubitak refleksa, hipotenzija, depresija disanja.']],
    dl: 'K i Ca; Mg u urinu (gubitak bubregom ili crevima?).', dh: 'Kreatinin, lekovi.', p: 'Hemoliza podiže Mg.' },
  p: { s: 'Neorganski fosfat – deo kostiju i ATP-a. Regulišu ga PTH i FGF23 (izlučivanje bubregom) i vitamin D (apsorpcija).',
    k: 'HBB, poremećaji kalcijuma, refeeding sindrom, alkoholizam, DKA lečenje.',
    g: [[null, 0.3, 'Teška hipofosfatemija', 'Slabost disajnih mišića, srčana slabost, hemoliza, rabdomioliza. Refeeding sindrom – oprezno hranjenje, i.v. fosfat.'], [0.3, 0.8, 'Hipofosfatemija', 'Primarni hiperparatireoidizam, manjak vitamina D, refeeding, alkoholizam, lečenje DKA, gvožđe karboksimaltoza i.v.'], [1.5, 2.0, 'Hiperfosfatemija', 'HBB (najčešće), hipoparatireoidizam, laksativi sa fosfatom.'], [2.0, null, 'Visoka hiperfosfatemija', 'Teška bubrežna slabost, sindrom lize tumora, rabdomioliza; taloženje Ca-fosfata.']],
    dl: 'Ca, PTH, vitamin D, Mg, kreatinin, ishrana.', dh: 'Kreatinin, Ca, PTH; lize ćelija (K, urati, LDH).', p: 'Hemoliza i odloženo odvajanje podižu fosfat; paraproteini daju lažno visok fosfat.' },

  fe: { s: 'Serumsko gvožđe – gvožđe u transportu (vezano za transferin). Jako se menja tokom dana, posle obroka i suplemenata, a pada kod svake upale. Samo za sebe skoro ne govori o zalihama.',
    k: 'Uvek uz feritin, transferin/TIBC i saturaciju.',
    g: [[null, 9, 'Snižen', 'Manjak gvožđa ILI zapaljenje (hepcidin zaključava gvožđe) – odlučuju feritin i TSAT.'], [30, 45, 'Povišen', 'Nedavno uzet suplement, hemoliza, oštećenje jetre, transfuzije, hemohromatoza.'], [45, null, 'Visok', 'Hemohromatoza, transfuzijsko preopterećenje, akutni hepatitis, trovanje gvožđem.']],
    dl: 'Feritin, TSAT, CRP.', dh: 'TSAT (> 45 % – HFE), feritin; ponoviti natašte bez suplemenata.', p: 'Uzeti ujutru natašte, ≥ 24 h bez preparata gvožđa.' },
  tibc: { s: 'Ukupni kapacitet vezivanja gvožđa – odražava količinu transferina. Kod manjka gvožđa jetra stvara više transferina; kod upale i pothranjenosti manje.',
    k: 'Uz serumsko gvožđe za saturaciju; razlikovanje manjka gvožđa od anemije hronične bolesti.',
    g: [[75, null, 'Povišen', 'Manjak gvožđa, trudnoća, estrogeni.'], [null, 45, 'Snižen', 'Anemija hronične bolesti (upala), pothranjenost, nefrotski sindrom, ciroza, preopterećenje gvožđem.']],
    dl: 'Feritin, CRP, albumin.', dh: 'Feritin (nizak = manjak gvožđa).', p: '' },
  tsat: { s: 'Saturacija transferina (gvožđe / TIBC × 100) – koliko je gvožđa dostupno za eritropoezu. Kombinuje dva nalaza i stabilnija je od samog gvožđa.',
    k: 'Manjak gvožđa (posebno uz upalu, HBB, srčanu slabost), skrining hemohromatoze.',
    g: [[null, 16, 'Niska', 'Nedovoljno gvožđa za eritropoezu – manjak gvožđa ili anemija zapaljenja (feritin razlikuje).'], [16, 20, 'Granično niska', 'Uz feritin < 100 kod upale, HBB ili srčane slabosti – manjak gvožđa.'], [45, 60, 'Povišena', 'Ponoviti natašte. Ako ostaje > 45 % – HFE genotipizacija (C282Y).'], [60, null, 'Visoka', 'Hemohromatoza, transfuzijsko preopterećenje, neefikasna eritropoeza (talasemija), oštećenje jetre.']],
    dl: 'Feritin i CRP.', dh: 'Feritin, HFE, jetrene probe; MR jetre za procenu gvožđa.', p: '' },
  ferit: { s: 'Feritin – protein u kome se skladišti gvožđe; serumski nivo prati zalihe (1 µg/L ≈ 8–10 mg zaliha). Ali je i reaktant akutne faze i curi iz oštećenih ćelija jetre.',
    k: 'Najbolji pojedinačni test za manjak gvožđa; preopterećenje gvožđem; praćenje terapije.',
    g: [[null, 15, 'Vrlo nizak', 'Sigurno ispražnjene zalihe gvožđa (specifičnost ~99 %). Tražiti uzrok: menstruacije, GIT krvarenje, celijakija, ishrana.'], [15, 30, 'Nizak', 'Manjak gvožđa vrlo verovatan (granica koja se danas najčešće koristi). U trudnoći granica < 30.'], [30, 100, 'Nizak-normalan', 'Uz zapaljenje, HBB ili srčanu slabost – manjak gvožđa moguć (posebno uz TSAT < 20 %).'], [150, 1000, 'Povišen', 'Najčešće NIJE preopterećenje: zapaljenje, masna jetra, alkohol, metabolički sindrom, malignitet. Gledati TSAT.'], [1000, null, 'Visok', 'Uz TSAT > 45 % – preopterećenje (hemohromatoza, transfuzije). Inače: teško zapaljenje, bolest jetre, Stilova bolest, HLH (često > 10 000).']],
    dl: 'Uzrok gubitka (GIT, ginekološki), anti-tTG IgA; terapija gvožđem; kontrola za 4–8 nedelja.', dh: 'TSAT, CRP, ALT/GGT, alkohol, TG/glukoza; TSAT > 45 % – HFE.', p: 'Nedavna i.v. terapija gvožđem jako podiže feritin.' },
  b12: { s: 'Vitamin B12 (kobalamin) – potreban za sintezu DNK i mijelina. Ukupni B12 u serumu je slabo osetljiv; zalihe u jetri traju 3–5 godina.',
    k: 'Makrocitoza, anemija, neurološki simptomi (trnjenje, hod, pamćenje), metformin, IPP, vegani, operacije želuca/ileuma.',
    g: [[null, 110, 'Nizak', 'Verovatan manjak – perniciozna anemija (anti-IF), malapsorpcija, ishrana, metformin, IPP. Nadoknada (i.m. kod neuroloških simptoma).'], [110, 220, 'Granično nizak', 'Manjak moguć: metilmalonska kiselina (MMA) ↑ i homocistein ↑ potvrđuju.'], [640, null, 'Povišen', 'Suplementi, bolest jetre, mijeloproliferativne bolesti (HML), bubrežna slabost, neki tumori – kod neobjašnjeno visokog B12 bez suplemenata razmotriti dalju obradu.']],
    dl: 'MMA/homocistein kod graničnog; anti-IF i anti-parijetalna antitela; krvna slika.', dh: 'Suplementi; jetra; krvna slika.', p: 'Visoka antitela na IF mogu dati lažno normalan B12 kod nekih imunotestova; trudnoća snižava B12.' },
  fol: { s: 'Folati – potrebni za sintezu DNK zajedno sa B12. Zalihe traju samo 3–4 meseca, pa manjak nastaje brzo (ishrana, alkohol, trudnoća).',
    k: 'Makrocitoza, alkohol, trudnoća i planiranje trudnoće, malapsorpcija, metotreksat.',
    g: [[45, null, 'Povišen', 'Suplementi folne kiseline – bez kliničkog značaja. Kod manjka B12 folat u serumu može biti visok (ostaje zarobljen kao metil-folat).'], [null, 7, 'Nizak', 'Loša ishrana, alkohol, trudnoća, hemoliza, celijakija, lekovi (metotreksat, trimetoprim, antiepileptici). Pre nadoknade proveriti B12!']],
    dl: 'B12 (pre folne kiseline), homocistein.', dh: '', p: 'Serumski folat pada posle samo nekoliko dana loše ishrane, a raste posle jednog obroka. Hemoliza lažno podiže (eritrociti sadrže mnogo folata).' },
  vitd: { s: '25-OH vitamin D – oblik koji odražava zalihe (poluživot ~3 nedelje). Aktivni oblik (1,25-OH) se ne koristi za procenu manjka.',
    k: 'Osteoporoza, padovi i prelomi, hipokalcemija, visok ALP, malapsorpcija, HBB, mali izlazak na sunce.',
    g: [[null, 25, 'Teški manjak', 'Rizik osteomalacije (kod dece rahitisa): bolovi u kostima, slabost mišića, visok ALP, nizak fosfat.'], [25, 50, 'Nedovoljan', 'Sekundarni porast PTH, ubrzan gubitak koštane mase. Suplementacija.'], [125, 250, 'Visok', 'Obično suplementi; nema koristi od viših nivoa.'], [250, null, 'Toksičan', 'Hiperkalcemija, nefrokalcinoza – prekinuti suplemente.']],
    dl: 'Ca, P, ALP, PTH; kod nedostatka uprkos suplementima – celijakija.', dh: 'Ca u serumu i urinu; kod normalnog unosa i hiperkalcemije – 1,25-OH D (granulomi, limfom).', p: 'Sezonska varijacija (niže zimi).' },

  chol: { s: 'Ukupni holesterol – zbir holesterola u svim lipoproteinima (LDL, HDL, VLDL). Za odluke o lečenju važniji su LDL i non-HDL.',
    k: 'Procena kardiovaskularnog rizika.',
    g: [[5.2, 6.5, 'Povišen', 'Proceniti ukupan rizik (SCORE2), LDL i non-HDL.'], [6.5, 8, 'Visok', 'Proveriti sekundarne uzroke (TSH, jetra, proteinurija).'], [8, null, 'Vrlo visok', 'Moguća familijarna hiperholesterolemija – LDL, porodična anamneza.']],
    dl: 'Vrlo nizak – malapsorpcija, hipertireoza, teška bolest jetre, malignitet.', dh: 'LDL, HDL, TG, TSH.', p: '' },
  ldl: { s: 'LDL-holesterol – lipoproteini koji ulaze u zid arterija i izazivaju aterosklerozu. Glavni cilj lečenja. Često se izračunava (Friedewald) – ne važi kada su TG > 4,5.',
    k: 'Kardiovaskularni rizik, praćenje statina (cilj zavisi od rizika: < 1,4 vrlo visok, < 1,8 visok, < 2,6 umeren).',
    g: [[3.0, 4.9, 'Povišen', 'Cilj zavisi od ukupnog rizika – kod osoba sa infarktom, dijabetesom sa oštećenjem organa ili HBB cilj je < 1,4–1,8.'], [4.9, null, 'Vrlo visok', 'Kod odrasle osobe – posumnjati na familijarnu hiperholesterolemiju (Dutch Lipid Clinic skor), testirati srodnike.']],
    dl: '', dh: 'Sekundarni uzroci (TSH, nefrotski sindrom, holestaza, lekovi), Lp(a) jednom u životu, SCORE2.', p: 'Friedewald nije pouzdan kod TG > 4,5 i vrlo niskog LDL – direktno merenje ili Martin-Hopkins.' },
  hdl: { s: 'HDL-holesterol – vraća holesterol u jetru. Nizak HDL je faktor rizika, ali podizanje lekovima ne smanjuje rizik.',
    k: 'Procena rizika (SCORE2), non-HDL holesterol.',
    g: [[null, 1.2, 'Nizak (muškarci < 1,0, žene < 1,2)', 'Metabolički sindrom, gojaznost, pušenje, fizička neaktivnost, dijabetes tip 2, visoki TG.']],
    dl: 'Izračunati non-HDL (ukupni − HDL), proceniti metabolički sindrom.', dh: 'Vrlo visok HDL (> 2,5) nije uvek zaštitan; alkohol, estrogeni.', p: '' },
  tg: { s: 'Trigliceridi – masti u VLDL i hilomikronima. Jako zavise od obroka i alkohola. Vrlo visoki uzrokuju pankreatitis.',
    k: 'Procena rizika, dijabetes, pankreatitis.',
    g: [[1.7, 5.6, 'Povišeni', 'Metabolički sindrom, dijabetes, gojaznost, alkohol, hipotireoza, lekovi (estrogeni, retinoidi, kortikosteroidi).'], [5.6, 10, 'Visoki', 'Rizik pankreatitisa počinje da raste; lečenje sekundarnih uzroka, fibrati/omega-3.'], [10, null, 'Vrlo visoki', 'Visok rizik akutnog pankreatitisa. Lipemija ometa druge analize (lažno nizak Na, greške fotometrije).']],
    dl: '', dh: 'Natašte ponoviti, glukoza/HbA1c, TSH, alkohol, lekovi; kod > 10 – urgentno lečenje.', p: 'Nenatašte uzorak podiže TG do ~0,3 mmol/L (prihvatljivo za procenu rizika, osim ako su TG > 4,5).' },

  tsh: { s: 'TSH (tireostimulišući hormon) iz hipofize podstiče štitastu žlezdu. Odnos TSH i fT4 je logaritamski – zato je TSH najosetljiviji test za primarne bolesti štitaste žlezde, ali samo ako hipofiza radi normalno.',
    k: 'Simptomi hipo/hipertireoze, struma, poremećaj ciklusa i plodnost, trudnoća, amiodaron/litijum, dislipidemija, AF.',
    g: [[null, 0.1, 'Potisnut', 'Tireotoksikoza (Grejvs, toksični čvor, tireoiditis) ili previše levotiroksina. fT4 i fT3; TRAb. Kod normalnih fT4/fT3 – subklinička hipertireoza (rizik AF i osteoporoze kod starijih).'], [0.1, 0.4, 'Snižen', 'Subklinička hipertireoza, prvi trimestar trudnoće, teška bolest, kortikosteroidi, dopamin; centralna hipotireoza (uz nizak fT4).'], [4.0, 10, 'Povišen', 'Subklinička hipotireoza (ako je fT4 normalan) – anti-TPO, ponoviti za 6–12 nedelja; oporavak od bolesti.'], [10, null, 'Visok', 'Hipotireoza (najčešće Hašimoto) – lečenje levotiroksinom; u trudnoći hitno.']],
    dl: 'fT4 (i fT3); ako je fT4 nizak uz nizak/normalan TSH – hipofiza (kortizol, MR).', dh: 'fT4, anti-TPO; kod lečenih – uzimanje leka i interakcije (gvožđe, kalcijum, IPP).', p: 'Biotin lažno snižava TSH. Uzorak pre jutarnje doze levotiroksina. TSH je viši noću.' },
  ft4: { s: 'Slobodni tiroksin – nevezani T4, glavni hormon štitaste žlezde; u tkivima se pretvara u aktivni T3.',
    k: 'Uz TSH; praćenje centralne hipotireoze i prvih meseci lečenja hipertireoze (kada je TSH još potisnut).',
    g: [[null, 12, 'Snižen', 'Primarna hipotireoza (TSH visok) ili centralna (TSH nizak/normalan) ili bolesna eutireoza.'], [22, 35, 'Povišen', 'Tireotoksikoza (uz nizak TSH); levotiroksin uzet pre vađenja; amiodaron; heparin (in vitro).'], [35, null, 'Visok', 'Jasna tireotoksikoza; kod TSH koji nije potisnut – interferencija ili TSH-om/rezistencija.']],
    dl: 'TSH; ako TSH nije visok – hipofiza.', dh: 'TSH, fT3, TRAb, ultrazvuk/scintigrafija.', p: 'Biotin i heterofilna antitela daju lažno visok fT4; heparin oslobađa masne kiseline i podiže fT4 in vitro.' },
  ft3: { s: 'Slobodni trijodtironin – aktivni hormon. Najveći deo nastaje u tkivima od T4.',
    k: 'Tireotoksikoza sa niskim TSH i normalnim fT4 (T3 tireotoksikoza).',
    g: [[null, 3.1, 'Snižen', 'Bolesna eutireoza (teška bolest, gladovanje) – ne leči se; hipotireoza.'], [6.8, null, 'Povišen', 'Grejvs i toksični čvor (pretežno T3), T3 tireotoksikoza; uzimanje T3.']],
    dl: 'Kod teško bolesnih ne tumačiti kao hipotireozu.', dh: 'TSH, fT4, TRAb.', p: 'Biotin.' },
  pth: { s: 'Paratireoidni hormon podiže kalcijum (kost, bubreg, aktivacija vitamina D) i snižava fosfat. Uvek se tumači uz istovremeni kalcijum.',
    k: 'Hiperkalcemija i hipokalcemija, HBB (mineralno-koštani poremećaj), kamen, osteoporoza.',
    g: [[6.9, 15, 'Povišen', 'Uz visok Ca – primarni hiperparatireoidizam. Uz nizak/normalan Ca – sekundarni (manjak vitamina D, HBB, malapsorpcija).'], [15, null, 'Visok', 'HBB (sekundarni/tercijarni), teški manjak vitamina D; vrlo visok uz Ca > 3,5 – karcinom paraštitne žlezde (retko).'], [null, 1.6, 'Snižen', 'Uz hiperkalcemiju – nije paratireoidna (malignitet, vitamin D). Uz hipokalcemiju – hipoparatireoidizam (posle operacije vrata), hipomagnezijemija.']],
    dl: 'Ca, Mg, P; vitamin D, PTHrP kod hiperkalcemije.', dh: 'Ca (korigovan), vitamin D, kreatinin, Ca u urinu (FHH).', p: 'Uzorak u EDTA stabilniji; biotin snižava PTH.' },

  ck: { s: 'Kreatin-kinaza – enzim skeletnih mišića (i srca, mozga). Raste kod oštećenja mišića; vrhunac 1–3 dana posle povrede.',
    k: 'Mišićni bolovi ili slabost, statini, rabdomioliza, napor, hipotireoza, miozitis.',
    g: [[170, 1000, 'Povišena', 'Napor, i.m. injekcije, pad, statini, hipotireoza; kod crnaca fiziološki viša.'], [1000, 5000, 'Visoka', 'Teško oštećenje mišića: rabdomioliza, miozitis, statinska miopatija (> 10× – prekinuti statin).'], [5000, null, 'Vrlo visoka', 'Rabdomioliza – rizik AKI (mioglobin). Agresivna hidratacija, K, Ca, P, kreatinin.']],
    dl: '', dh: 'Kreatinin, K, Ca, P, urin (traka krv + bez eritrocita – mioglobin); TSH; lekovi; anti-HMGCR/miozitisna antitela.', p: 'Napor 24–72 h ranije, i.m. injekcija, EMG.' },
  trop: { s: 'Visoko osetljivi troponin – deo kontraktilnog aparata srčanih ćelija; pokazuje oštećenje miokarda bilo kog uzroka. Granica je 99. percentil (zavisi od testa i pola).',
    k: 'Bol u grudima, sumnja na infarkt, miokarditis, plućna embolija.',
    g: [[14, 50, 'Blago povišen', 'Odlučuje DINAMIKA (0/1 h ili 0/2 h): stabilan – hronično (HBB, srčana slabost, hipertrofija); rastući – akutno oštećenje.'], [50, 1000, 'Povišen', 'Akutno oštećenje miokarda vrlo verovatno: infarkt (tip 1 ili 2), miokarditis, plućna embolija, sepsa, tahiaritmija.'], [1000, null, 'Visok', 'Veliki infarkt, miokarditis, kontuzija srca, Takotsubo.']],
    dl: '', dh: 'EKG, ponovljeni troponin (algoritam ESC), klinička slika (ishemija?), kreatinin.', p: 'Granice se ne prenose između testova (TnT ≠ TnI). Biotin, heterofilna antitela i makrotroponin daju lažne nalaze.' },
  bnp: { s: 'NT-proBNP – neaktivni deo prohormona koji luče istegnute srčane komore. Najveća vrednost je u isključivanju srčane slabosti.',
    k: 'Dispneja, otoci, sumnja na srčanu slabost, praćenje.',
    g: [[125, 300, 'Granično', 'Hronični simptomi: > 125 zahteva ehokardiografiju. Kod akutne dispneje < 300 isključuje akutnu srčanu slabost.'], [300, 1800, 'Povišen', 'Srčana slabost verovatna (zavisno od godina: > 450 < 50 god, > 900 50–75, > 1800 > 75). Takođe AF, plućna embolija, HBB.'], [1800, null, 'Visok', 'Srčana slabost vrlo verovatna; loša prognoza. Ehokardiografija.']],
    dl: '', dh: 'Ehokardiografija, EKG, kreatinin, Hb.', p: 'Viši kod starijih, HBB, AF; niži kod gojaznih. Sakubitril podiže BNP, ali ne NT-proBNP.' },
  ddim: { s: 'D-dimer – fragmenti razgradnje umreženog fibrina; dokazuje da se fibrin stvarao i razgrađivao. Vrlo osetljiv, nespecifičan.',
    k: 'Isključivanje DVT i plućne embolije kod niske/umerene kliničke verovatnoće; DIK.',
    g: [[500, 1000, 'Povišen', 'Uz nisku/umerenu verovatnoću – snimanje (ultrazvuk vena, CTPA). Kod starijih proveriti granicu prema godinama (godine × 10).'], [1000, 5000, 'Visok', 'Tromboza, DIK, posle operacije/traume, infekcija, karcinom, trudnoća.'], [5000, null, 'Vrlo visok', 'Masivna tromboza ili plućna embolija, DIK, disekcija aorte, sepsa.']],
    dl: 'Negativan uz nisku/umerenu verovatnoću – tromboza isključena.', dh: 'Wells/Geneva skor, snimanje; kod sumnje na DIK – trombociti, PT, fibrinogen.', p: 'Jedinice se razlikuju (FEU ili DDU – faktor ~2). Raste sa godinama i u trudnoći.' },
  inr: { s: 'INR – standardizovano protrombinsko vreme (spoljašnji put: faktori VII, X, V, II, fibrinogen). Koristi se za praćenje varfarina i procenu sintetske funkcije jetre.',
    k: 'Varfarin (cilj obično 2–3, kod mehaničkih zalistaka 2,5–3,5), bolest jetre, krvarenje, pre zahvata, manjak vitamina K.',
    g: [[null, 0.8, 'Skraćen', 'Nema kliničkog značaja.'], [1.2, 1.5, 'Blago produžen', 'Rana bolest jetre, manjak vitamina K (antibiotici, gladovanje), početak varfarina, DOAK (anti-Xa).'], [1.5, 2.0, 'Produžen', 'Bolest jetre, DIK, manjak vitamina K; subterapijski kod varfarina.'], [2.0, 3.5, 'Terapijski opseg varfarina', 'Bez antikoagulanasa – teška bolest jetre ili DIK.'], [3.5, 5, 'Previsok na varfarinu', 'Rizik krvarenja; interakcije (antibiotici!), smanjen unos hrane. Preskočiti dozu.'], [5, null, 'Kritično visok', 'Visok rizik krvarenja; vitamin K, kod krvarenja koncentrat protrombinskog kompleksa.']],
    dl: '', dh: 'Lekovi, krvarenje; bez varfarina – jetra (albumin, bilirubin), vitamin K i.v. (koriguje se ako je manjak vitamina K), fibrinogen, trombociti (DIK).', p: 'Nedovoljno napunjena citratna epruveta; Hct > 0,55.' },
  aptt: { s: 'Aktivirano parcijalno tromboplastinsko vreme – unutrašnji put (XII, XI, IX, VIII) i zajednički put. Osetljivo na nefrakcionisani heparin i lupusni antikoagulans.',
    k: 'Krvarenje, praćenje heparina, pre zahvata, sumnja na hemofiliju ili lupusni antikoagulans.',
    g: [[null, 25, 'Skraćen', 'Akutna faza (visok faktor VIII), teško uzet uzorak sa aktivacijom; dijagnostički bez vrednosti.'], [37, 50, 'Produžen', 'Heparin, lupusni antikoagulans, manjak faktora (VIII, IX, XI, XII), von Willebrand, DOAK. Test mešanja.'], [50, 100, 'Izrazito produžen', 'Heparin (terapijski opseg 1,5–2,5× kontrole), hemofilija, stečeni inhibitor VIII, DIK.'], [100, null, 'Ekstremno produžen', 'Kontaminacija heparinom (uzorak iz katetera!), teška hemofilija, inhibitor.']],
    dl: 'Skraćen aPTT – akutna faza (visok faktor VIII), loše uzet uzorak; nema dijagnostičku vrednost.', dh: 'Anamneza krvarenja i lekova, test mešanja, faktori VIII/IX/XI/XII, vWF, lupusni antikoagulans.', p: 'Uzorak iz katetera sa heparinom; nedovoljno punjenje; Hct > 0,55.' },
  lakt: { s: 'Laktat – proizvod anaerobne glikolize; raste kada tkiva nemaju dovoljno kiseonika, ali i pri adrenergičkoj stimulaciji (sepsa), slabom uklanjanju (jetra) i lekovima.',
    k: 'Sepsa i šok, metabolička acidoza, ishemija creva, trovanja.',
    g: [[null, 0.5, 'Nizak', 'Nema kliničkog značaja.'], [2.2, 4, 'Povišen', 'Hipoperfuzija ili sepsa; posle napora i konvulzija prolazno. Ponoviti za 2–4 h – pad je dobar znak.'], [4, 10, 'Visok', 'Teška hipoperfuzija/septički šok, ishemija creva, metformin uz AKI. Agresivno lečenje uzroka.'], [10, null, 'Vrlo visok', 'Šok, ishemija creva, trovanja (cijanid, CO, metformin), teška insuficijencija jetre. Loša prognoza.']],
    dl: '', dh: 'Gasne analize, anjonski procep, krvni pritisak, fokus infekcije; kod ishemije creva CT.', p: 'Uzorak bez poveske, odmah analizirati ili na ledu (ćelije nastavljaju da stvaraju laktat).' },
});

// ---------------- prikaz
const liNum = (x) => (typeof fx === 'function' ? fx(x, x < 10 ? (x < 1 ? 2 : 1) : 0) : String(x));
const liRange = (g, u) => (g[0] == null ? `< ${liNum(g[1])}` : g[1] == null ? `≥ ${liNum(g[0])}` : `${liNum(g[0])}–${liNum(g[1])}`) + (u ? ' ' + u : '');
const liH = (s) => esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
const liUnit = (id) => (typeof NUMREF !== 'undefined' && NUMREF[id] ? (Array.isArray(NUMREF[id]) ? NUMREF[id][2] : NUMREF[id].u) : (LAB_INFO[id] && LAB_INFO[id].u) || '');
const LI_OK = /^(Terapijski|Niži terapijski|Dovoljan|Iznad cilja za)/;
function liCls(id, g) {
  if (LI_OK.test(g[2])) return 'n';
  const r = typeof NUMREF !== 'undefined' && NUMREF[id] && typeof nref === 'function' ? nref(id, 'z') : null;
  if (r) return g[0] != null && g[0] >= r.hi ? 'h' : 'l';
  return g[0] == null ? 'l' : 'h';
}
function liBand(id, v) { const I = LAB_INFO[id]; if (!I || !I.g || v == null) return null; if (id === 'hct' && v > 1.5) v /= 100; return I.g.find((g) => (g[0] == null || v >= g[0]) && (g[1] == null || v < g[1])) || null; }
function labInfoHtml(a, v, f) {
  const I = LAB_INFO[a.id]; if (!I) return '';
  const u = liUnit(a.id);
  const cur = v != null ? liBand(a.id, v) : null;
  let h = `<div class="lab-pf"><b>🔬 Šta je i šta meri</b><p>${liH(I.s)}</p></div>`;
  if (I.k) h += `<div class="lab-pf"><b>🎯 Kada se traži</b><p>${liH(I.k)}</p></div>`;
  if (I.g && I.g.length) h += `<div class="lab-pf"><b>📏 Tumačenje po visini</b><div class="li-tab">${I.g.map((g) => `<div class="li-row ${g === cur ? 'on' : ''} ${liCls(a.id, g)}"><span class="li-r">${esc(liRange(g, u))}</span><span><b>${esc(g[2])}</b>${g[3] ? '<br>' + liH(g[3]) : ''}</span></div>`).join('')}</div></div>`;
  if (I.t && I.t.length) h += `<div class="lab-pf"><b>🧭 Tumačenje</b>${I.t.map((x) => `<p>${liH(x)}</p>`).join('')}</div>`;
  const nx = [I.dh && (!f || f === 'h') ? ['↑', I.dh] : null, I.dl && (!f || f === 'l') ? ['↓', I.dl] : null].filter(Boolean);
  if (nx.length) h += `<div class="lab-pf"><b>➡️ Šta dalje</b>${nx.map(([s, t]) => `<p>${nx.length > 1 ? `<b>${s}</b> ` : ''}${liH(t)}</p>`).join('')}</div>`;
  if (I.p) h += `<div class="lab-pf li-warn"><b>⚠️ Uzorak i zamke</b><p>${liH(I.p)}</p></div>`;
  if (typeof lesAnHtml === 'function') h += lesAnHtml(a.id);
  return h;
}
function numInfoHtml(dev, L) {
  const cards = dev.filter((k) => LAB_INFO[k]).map((k, i) => {
    const a = LAB_BY[k], v = num(L.nv[k]), f = nflag(k, v, L.nsx), g = liBand(k, v), I = LAB_INFO[k], r = nref(k, L.nsx);
    const nx = f === 'h' ? I.dh : I.dl;
    return `<details class="li-card ${f}" ${i < 4 ? 'open' : ''}><summary><span class="lab-chip ${f}">${esc(a.ab)} ${esc(L.nv[k])} ${f === 'h' ? '↑' : '↓'}</span><b>${esc(g ? g[2] : f === 'h' ? 'Povišeno' : 'Sniženo')}</b></summary>
      <p>${g && g[3] ? liH(g[3]) : esc(f === 'h' ? a.hi : a.lo)}</p>${nx ? `<p class="li-next">➡️ ${liH(nx)}</p>` : ''}${I.p ? `<p class="li-p">⚠️ ${liH(I.p)}</p>` : ''}
      <button class="lab-link" data-x="ana" data-id="${k}" data-v="${esc(L.nv[k])}">Sve o analizi (${esc(nrefTxt(r))} ${esc(r.u)}) ›</button></details>`;
  });
  return cards.length ? `<div class="lab-sec">Šta znače tvoje vrednosti</div>${cards.join('')}` : '';
}
