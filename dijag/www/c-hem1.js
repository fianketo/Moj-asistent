/* Hematologija 1: krvna slika, histogrami, skatergram leukocita */
'use strict';
/* Figure (šematske) */
const F_SC_N = scN('norm1');
const F_SC_IG = SCAT({ seed: 'ig1', cl: [['deb', 150], ['ly', 200], ['mo', 70], ['ne', 760, { sy: 5.5 }], ['eo', 25], ['ig', 140]] });
const F_SC_BL = SCAT({ seed: 'bl1', cl: [['deb', 150], ['ly', 220], ['mo', 50], ['ne', 260], ['bl', 420]] });
const F_SC_HFL = SCAT({ seed: 'hfl1', cl: [['deb', 150], ['ly', 380], ['hfl', 200], ['mo', 90], ['ne', 330], ['eo', 25]] });
const F_SC_HLL = SCAT({ seed: 'hll1', cl: [['deb', 150], ['ly', 1100, { sx: 2.6, sy: 3.6, l: 'Ly (mnogo, sitni)' }], ['mo', 40], ['ne', 260], ['eo', 20]] });
const F_SC_LR = SCAT({ seed: 'lr1', cl: [['deb', 150], ['lr', 420], ['ly', 300], ['mo', 70], ['ne', 600], ['eo', 40]] });
const F_SC_PLT = SCAT({ seed: 'plt1', cl: [['deb', 150], ['plt', 260], ['ly', 300], ['mo', 70], ['ne', 600], ['eo', 40]] });
const F_SC_NRBC = SCAT({ seed: 'nrbc1', cl: [['deb', 150], ['nrbc', 200], ['ly', 300], ['mo', 70], ['ne', 600], ['eo', 40]] });
const F_SC_OLD = SCAT({ seed: 'old1', cl: [['deb', 200, { sx: 7, sy: 4 }], ['ly', 300, { sx: 5, sy: 7 }], ['mo', 60, { sx: 6, sy: 6 }], ['ne', 600, { x: 52, y: 40, sx: 10, sy: 8, rot: 25 }], ['eo', 40, { sx: 5, sy: 5 }]] });
const F_RBC_N = HIST({ xmax: 250, c: RBC_N, k: 'rbc', ticks: [50, 100, 150, 200, 250], disc: [25, 200], marks: [[90, 'MCV ≈ 90 fL', 30]] });
const F_RBC_MIC = RH([{ m: 66, s: 0.2, a: 1, ln: true }], { marks: [[150, 'MCV ↓, RDW ↑', 40]] });
const F_RBC_THAL = RH([{ m: 64, s: 0.11, a: 1, ln: true }], { marks: [[150, 'MCV ↓, RDW normalan', 40]] });
const F_RBC_MAC = RH([{ m: 118, s: 0.18, a: 1, ln: true }], { marks: [[190, 'MCV ↑, RDW ↑', 40]] });
const F_RBC_DIM = RH([{ m: 68, s: 0.12, a: 0.7, ln: true }, { m: 93, s: 0.11, a: 0.75, ln: true }], { marks: [[190, 'dve populacije', 40]] });
const F_RBC_AGL = RH([{ m: 92, s: 0.14, a: 0.7, ln: true }, { m: 185, s: 28, a: 0.22 }, { m: 260, s: 30, a: 0.12 }], { marks: [[200, 'rep desno', 60]] });
const F_RBC_FRAG = RH([{ m: 88, s: 0.15, a: 0.9, ln: true }, { m: 18, s: 10, a: 0.28 }], { marks: [[38, '↑ levi kraj', 70, 'start']] });
const F_PLT_N = HIST({ xmax: 40, c: PLT_N, k: 'plt', ticks: [2, 10, 20, 30, 40], disc: [2, 30], marks: [[20, 'MPV ≈ 9–11 fL', 30, 'start']] });
const F_PLT_MAC = PH([{ m: 12, s: 0.45, a: 0.7, ln: true }, { m: 32, s: 9, a: 0.3 }], { marks: [[26, 'ne pada na nulu', 40, 'start']] });
const F_PLT_MICRO = PH([{ m: 9, s: 0.42, a: 0.85, ln: true }, { m: 44, s: 9, a: 0.55 }], { marks: [[24, 'rep raste udesno', 40, 'start']] });
const F_PLT_CLUMP = PH([{ m: 9, s: 0.45, a: 0.45, ln: true }, { m: 22, s: 4, a: 0.12 }, { m: 30, s: 3, a: 0.13 }, { m: 37, s: 3, a: 0.15 }], { marks: [[22, 'nazubljen desni deo', 40, 'start']] });
const F_WBC3 = HIST({ xmax: 400, k: 'wbc', c: [{ m: 6, s: 6, a: 0.7 }, { m: 70, s: 13, a: 0.65 }, { m: 125, s: 20, a: 0.12 }, { m: 250, s: 45, a: 0.5 }], ticks: [35, 90, 160, 300, 400], disc: [35, 90, 160], marks: [[18, '↑', 30], [62, 'Ly', 30], [125, 'MID', 30], [250, 'GRAN', 30]] });

addLesson({
  id: 'l_kks', m: 'hem', ic: '🩸', min: 20,
  t: 'Krvna slika: kako aparat meri i šta znače indeksi',
  d: 'Impedanca, fotometrija i protočna citometrija; MCV, MCH, MCHC, RDW, retikulociti, IPF i najčešće zamke',
  uvod: 'Svaki broj u krvnoj slici nastaje na određen način – i svaki način ima svoje slabe tačke. Ko zna <b>kako</b> aparat dolazi do broja, prepoznaje kada broj laže: hladni aglutinini, lipemija, agregati trombocita, star uzorak. Ova lekcija je temelj za histograme i skatergrame.',
  cilj: ['objasniš principe merenja (impedanca, fotometrija Hb, protočna citometrija sa fluorescencijom)', 'izvedeš kako se računaju Hct, MCH i MCHC', 'koristiš MCHC kao „detektor grešaka”', 'prepoznaš hladne aglutinine, lipemiju i EDTA-agregate trombocita', 'tumačiš retikulocite, RET-He, IRF i IPF'],
  rel: ['l_hist', 'l_scat'],
  steps: [
    { k: 't', h: 'Tri načina merenja', b: [
      ['<b>Impedanca (Kulterov princip)</b> – ćelije u provodnoj tečnosti prolaze jedna po jedna kroz mali otvor; svaka privremeno poveća električni otpor. <b>Broj impulsa</b> = broj ćelija, <b>visina impulsa</b> = volumen ćelije. Tako se broje eritrociti i trombociti i dobija se MCV. Iz ovih impulsa nastaju <b>histogrami</b>.', '<b>Fotometrija</b> – deo uzorka se lizira, hemoglobin se prevede u stabilan obojeni oblik (npr. sa SLS reagensom) i meri se apsorbancija. Sve što zamuti rastvor (lipidi, mnogo leukocita, paraproteini) lažno <b>povećava</b> Hb.', '<b>Protočna citometrija</b> – ćelije prolaze kroz laserski snop: <b>FSC</b> (rasipanje unapred) ≈ veličina, <b>SSC</b> (bočno rasipanje) ≈ unutrašnja struktura i granule, a <b>fluorescencija (SFL)</b> posle bojenja nukleinskih kiselina ≈ količina RNK/DNK. Iz ovoga nastaju <b>skatergrami</b> i diferencijalna formula.'] ],
      key: 'Histogram = impedanca (veličina). Skatergram = optika + fluorescencija (struktura i nukleinske kiseline).' },
    { k: 't', h: 'Indeksi: šta je mereno, a šta izračunato', b: [
      '<table class="mini"><tr><th>Parametar</th><th>Kako nastaje</th></tr><tr><td><b>RBC</b></td><td>izbrojan (impedanca)</td></tr><tr><td><b>MCV</b></td><td>meren – srednja visina impulsa</td></tr><tr><td><b>Hb</b></td><td>meren – fotometrijski</td></tr><tr><td><b>Hct</b></td><td>kod većine aparata <b>izračunat</b>: RBC × MCV</td></tr><tr><td><b>MCH</b></td><td>izračunat: Hb / RBC (pg)</td></tr><tr><td><b>MCHC</b></td><td>izračunat: Hb / Hct (g/L)</td></tr><tr><td><b>RDW</b></td><td>širina RBC histograma (CV % ili SD u fL)</td></tr></table>',
      'MCHC je u biologiji vrlo stabilan (~320–360 g/L): eritrocit ne može da „napuni” više hemoglobina od određene granice. Vrednost iznad ~370 g/L je fiziološki moguća praktično samo kod <b>sferocitoze</b> (ćelija izgubi membranu, a zadrži Hb). Mnogo češće je znak <b>greške merenja</b>.'],
      key: 'MCHC > 370 g/L = prvo traži grešku (hladni aglutinini, lipemija, ikterus, hemoliza), a tek onda sferocite.' },
    { k: 'q', q: 'RBC 2,1 × 10¹²/L, Hb 128 g/L, MCV 118 fL, MCHC 516 g/L. Uzorak je stajao u hladnjaku. Šta je najverovatnije?',
      o: ['Hladni aglutinini – eritrociti se slepljuju, aparat broji grupe kao jednu veliku ćeliju', 'Teška makrocitna anemija zbog manjka B12', 'Lipemija', 'Sferocitoza'],
      e: 'Hb se meri posle lize i <b>tačan</b> je. Ali slepljeni eritrociti se broje kao manje „ćelija” većeg volumena: RBC ↓, MCV ↑, Hct (RBC × MCV) ↓ → MCHC = Hb / Hct nemoguće visok. Rešenje: uzorak zagrejati na 37 °C 15–30 min i odmah ponovo izmeriti.' },
    { k: 't', h: 'Najčešće zamke u krvnoj slici', b: [
      '<table class="mini"><tr><th>Smetnja</th><th>Potpis</th><th>Rešenje</th></tr><tr><td><b>Hladni aglutinini</b></td><td>RBC ↓, MCV ↑, MCHC ↑↑</td><td>zagrevanje na 37 °C</td></tr><tr><td><b>Lipemija, ikterus, paraprotein, WBC > ~50</b></td><td>Hb lažno ↑ → MCH ↑, MCHC ↑ (RBC i MCV normalni)</td><td>zamena plazme fiziološkim rastvorom, ili Hb iz Hct</td></tr><tr><td><b>EDTA-agregati trombocita</b></td><td>PLT lažno ↓, flag, ponekad WBC lažno ↑</td><td>razmaz; novi uzorak u citratu (× 1,1)</td></tr><tr><td><b>Mikrougrušak</b></td><td>PLT ↓, ponekad svi parametri niži</td><td>novi uzorak, pravilno mešanje</td></tr><tr><td><b>Star uzorak (> 24 h)</b></td><td>MCV ↑ (ćelije bubre), MCHC ↓, nepouzdana formula</td><td>analiza u roku, sobna temperatura</td></tr><tr><td><b>Teška hiperglikemija</b></td><td>MCV lažno ↑ (ćelija bubri u razblaživaču)</td><td>tumačiti uz glukozu</td></tr></table>'] },
    { k: 'log', h: 'Trombociti 35, a pacijent ne krvari', q: 'Rutinski pregled zdrave žene: PLT 35 × 10⁹/L, aparat prijavljuje upozorenje za agregate trombocita. Nema modrica ni krvarenja. Kako postupaš?',
      s: ['Teška trombocitopenija bez ikakvih znakova krvarenja i uz upozorenje aparata → sumnja na <b>pseudotrombocitopeniju</b>.',
        'Uzrok je najčešće <b>EDTA-zavisna aglutinacija</b>: antitela (bezopasna) u prisustvu EDTA i na sobnoj temperaturi slepljuju trombocite. Agregati su preveliki da bi se brojali kao trombociti.',
        'Pregledam <b>razmaz</b> iz EDTA epruvete – vide se nakupine trombocita, najčešće na rubu razmaza.',
        'Novi uzorak u <b>citratnoj</b> epruveti (rezultat × 1,1 zbog razblaženja) ili analiza odmah po vađenju – broj je normalan.',
        'U nalazu se napiše napomena, da pacijentkinja ubuduće ne bi dobila pogrešnu dijagnozu, ili čak lečenje.'],
      z: 'Nizak PLT + flag za agregate + bez krvarenja = razmaz i citrat pre bilo kakve dijagnoze.' },
    { k: 't', h: 'Retikulociti: da li srž radi', b: [
      'Kod svake anemije postavlja se pitanje: <b>da li srž ne proizvodi dovoljno</b> ili <b>proizvodi, ali se eritrociti gube</b> (krvarenje, hemoliza)? Odgovor daju retikulociti – mladi eritrociti sa ostacima RNK (aparat ih vidi fluorescencijom).',
      ['<b>Apsolutni broj</b> (× 10⁹/L) je bolji od procenta (procenat raste i kad je ukupni RBC nizak). Kod anemije, < ~50 × 10⁹/L = nedovoljan odgovor; > ~100 = pojačana proizvodnja.', '<b>IRF</b> (frakcija nezrelih retikulocita) – najraniji znak da srž „kreće”: raste posle hemioterapije, transplantacije, u prvim danima lečenja gvožđem/B12.', '<b>RET-He</b> (sadržaj Hb u retikulocitima) – pokazuje dostupnost gvožđa <b>u poslednja 3–4 dana</b>: rano pada kod manjka gvožđa i rano raste posle i.v. gvožđa; nije pod uticajem upale kao feritin.'],
      'Kod trombocita postoji isti koncept: <b>IPF</b> (frakcija nezrelih trombocita) – visok IPF uz nizak PLT = periferna potrošnja (npr. ITP); nizak IPF = slaba proizvodnja u srži.'],
      key: 'Retikulociti razdvajaju anemije na „srž ne radi” (nizak) i „srž radi, ali se gubi” (visok).' },
    { k: 'q', q: 'Hb 88 g/L, retikulociti 310 × 10⁹/L, LDH visok, haptoglobin nizak. Kakva je anemija?',
      o: ['Regenerativna – hemoliza (srž radi pojačano)', 'Aregenerativna – aplazija', 'Anemija hronične bolesti', 'Manjak gvožđa'],
      e: 'Visoki retikulociti znače da srž odgovara; uz LDH ↑ i haptoglobin ↓ – razgradnja eritrocita. Kod akutnog krvarenja retikulociti rastu tek posle 3–5 dana.' },
    { k: 'tf', h: 'Trombociti i leukociti', items: [
      ['Visok IPF uz nizak broj trombocita govori u prilog pojačane periferne potrošnje (npr. ITP).', true, 'Srž odgovara izbacivanjem mladih, većih trombocita.'],
      ['Leukocitarna formula se tumači pre svega u procentima.', false, 'Uvek apsolutni brojevi! Limfociti 60 % uz WBC 3,0 = 1,8 × 10⁹/L (normalno), a neutrofili su tada 1,0 – neutropenija je pravi nalaz, a ne „limfocitoza”.'],
      ['MPV je obično viši kod mladih trombocita.', true, 'Mladi trombociti su veći. Ali MPV zavisi i od metode i vremena stajanja uzorka u EDTA (trombociti bubre), pa se poredi samo u istim uslovima.'],
    ] },
    { k: 'q', q: 'WBC 3,2 × 10⁹/L, neutrofili 28 %, limfociti 62 %. Šta je pravi nalaz?',
      o: ['Neutropenija (Ne ≈ 0,9 × 10⁹/L); limfociti su apsolutno normalni (≈ 2,0)', 'Limfocitoza', 'Normalna krvna slika', 'Leukocitoza'],
      e: '3,2 × 0,28 ≈ 0,9 → neutropenija (granica obično ~1,5–2,0, a < 1,0 je umerena). Limfociti 3,2 × 0,62 ≈ 2,0 – normalno. Procenti zavaravaju.' },
    { k: 'case', h: 'Slučaj: neverovatan MCHC', b: 'Uzorak iz intenzivne nege, serum se posle centrifugiranja vidi kao mlečan. Pacijent na parenteralnoj ishrani sa lipidima.',
      lab: [['RBC', '3,40', '× 10¹²/L', '4,2–5,4', 'l'], ['Hb', '142', 'g/L', '120–160', ''], ['MCV', '88', 'fL', '80–98', ''], ['Hct', '0,30', 'L/L', '0,36–0,47', 'l'], ['MCH', '41,8', 'pg', '27–33', 'h'], ['MCHC', '475', 'g/L', '320–360', 'h']],
      qs: [
        { q: 'Koji parametar je pogrešan?', o: ['Hb – lipemija lažno povećava fotometrijski Hb', 'RBC', 'MCV', 'Svi su tačni'], e: 'RBC, MCV i Hct se slažu (anemija). Samo Hb „ne pripada” – a od njega zavise MCH i MCHC.' },
        { q: 'Kako dobiti tačan Hb?', o: ['Zameniti lipemičnu plazmu istom zapreminom fiziološkog rastvora i ponoviti merenje (ili proceniti Hb ≈ Hct × 330)', 'Zagrejati uzorak na 37 °C', 'Uzeti citratni uzorak', 'Razblažiti uzorak vodom'], e: 'Eritrociti ostaju, smetnja iz plazme nestaje. Procena: 0,30 × 330 ≈ 99 g/L – pacijent je zapravo anemičan.' },
      ] },
    { k: 'veza', h: 'Dalje', b: 'Impedanca daje histograme, a protočna citometrija skatergrame. Sledeće dve lekcije uče kako se oni čitaju – a posle njih slede vežbaonice sa mnogo slika.', to: ['l_hist', 'l_scat'] },
    { k: 'sum', pts: ['Impedanca: broj i volumen (RBC, PLT, MCV, histogrami); fotometrija: Hb; protočna citometrija + fluorescencija: diferencijal, retikulociti, skatergrami.', 'Hct = RBC × MCV; MCH = Hb/RBC; MCHC = Hb/Hct.', 'MCHC > 370 → hladni aglutinini (zagrej), lipemija/ikterus/WBC ↑↑ (zamena plazme); stvarno visok samo kod sferocitoze.', 'Pseudotrombocitopenija: EDTA-agregati → razmaz, citrat.', 'Retikulociti apsolutno: nizak = srž ne radi; visok = gubitak/hemoliza. IRF = rani oporavak; RET-He = gvožđe poslednjih dana.', 'IPF: visok uz nizak PLT = potrošnja.', 'Leukociti se tumače u apsolutnim brojevima.'] },
  ],
  test: [
    { q: 'Kod većine aparata hematokrit je:', o: ['Izračunat iz RBC × MCV', 'Meren centrifugiranjem', 'Izračunat iz Hb × 3', 'Meren fotometrijski'], e: 'Zato greške u RBC i MCV utiču i na Hct i MCHC.' },
    { q: 'Hladni aglutinini daju:', o: ['RBC ↓, MCV ↑, MCHC ↑↑', 'Hb ↑ i MCH ↑ uz normalan RBC', 'PLT ↓', 'MCV ↓'], e: 'Grupe eritrocita.' },
    { q: 'Lipemija lažno povećava:', o: ['Hemoglobin (i MCH, MCHC)', 'RBC', 'MCV', 'Broj trombocita uvek'], e: 'Zamućenje u fotometriji.' },
    { q: 'PLT 25 × 10⁹/L, flag za agregate, nema krvarenja. Sledeći korak:', o: ['Razmaz i uzorak u citratu', 'Transfuzija trombocita', 'Biopsija kostne srži', 'Kortikosteroidi'], e: 'Pseudotrombocitopenija.' },
    { q: 'RET-He je koristan jer:', o: ['Pokazuje dostupnost gvožđa za eritropoezu u poslednjih nekoliko dana, bez uticaja upale', 'Meri feritin', 'Pokazuje hemolizu', 'Meri vitamin B12'], e: 'Rani marker manjka gvožđa.' },
    { q: 'Anemija sa retikulocitima 20 × 10⁹/L znači:', o: ['Nedovoljnu proizvodnju u srži', 'Hemolizu', 'Akutno krvarenje pre 7 dana', 'Normalan odgovor'], e: 'Aregenerativna.' },
    { q: 'Uzorak star 30 h obično ima:', o: ['Lažno povišen MCV', 'Lažno snižen MCV', 'Lažno povišen Hb', 'Nepromenjenu formulu'], e: 'Eritrociti bubre.' },
    { q: 'MCHC 375 g/L uz sferocite na razmazu i hemolizu:', o: ['Može biti stvaran – nasledna sferocitoza', 'Uvek greška', 'Znak manjka gvožđa', 'Znak talasemije'], e: 'Jedini čest „pravi” visok MCHC.' },
  ],
});

addLesson({
  id: 'l_hist', m: 'hem', ic: '📈', min: 22,
  t: 'Histogrami eritrocita, trombocita i leukocita',
  d: 'Pomeranje, širina, dve populacije, repovi i krajevi krive – šta svaki oblik znači',
  uvod: 'Histogram je slika raspodele veličina ćelija. Brojevi (MCV, RDW, PLT) su samo sažetak te slike – a slika često kaže ono što broj sakrije: dve populacije eritrocita sa „normalnim” MCV-om, krupne trombocite koje aparat nije izbrojao, fragmente koji se predstavljaju kao trombociti.',
  pre: ['l_kks'],
  cilj: ['pročitaš osi i diskriminatore histograma', 'povežeš pomeranje i širinu krive sa MCV i RDW', 'prepoznaš dimorfnu populaciju i njene uzroke', 'prepoznaš aglutinaciju, fragmente i makrotrombocite po krajevima krive', 'razumeš levi pik na WBC histogramu (NRBC, agregati, nelizirani eritrociti)'],
  rel: ['l_histvez', 'l_anem'],
  steps: [
    { k: 't', h: 'Kako se čita histogram eritrocita', b: [
      'Na x-osi je <b>volumen</b> (fL), na y-osi <b>relativan broj ćelija</b>. Normalna kriva je zvono sa vrhom oko 85–95 fL. Isprekidane uspravne linije su <b>diskriminatori</b>: aparat broji samo impulse između njih (ispod donjeg su trombociti i šum, iznad gornjeg – leukociti i grupe).',
      ['<b>Položaj vrha</b> ≈ MCV.', '<b>Širina</b> ≈ RDW (anizocitoza).', '<b>Krajevi</b> – normalno kriva počinje i završava na nuli, između diskriminatora.'] ],
      v: F_RBC_N,
      key: 'Čitaj redom: gde je vrh (MCV) → koliko je široka (RDW) → koliko vrhova → kako se ponašaju krajevi.' },
    { k: 't', h: 'Pomeranje i širina', b: [
      'Pomeranje ulevo = <b>mikrocitoza</b>, udesno = <b>makrocitoza</b>. Ali širina je ono što pomaže u razlikovanju uzroka:'],
      v: F_RBC_MIC,
      tip: 'Manjak gvožđa: kriva je ulevo i <b>široka</b> (RDW ↑) – mešaju se stariji normalni i noviji sve manji eritrociti. Talasemijsko nosilaštvo: kriva je ulevo, ali <b>uska</b> (RDW normalan) – sve ćelije su podjednako male od rođenja, a RBC je često visok.' },
    { k: 'q', h: 'Uska ili široka?', q: `${FIG(F_RBC_THAL)}Žena 25 godina: Hb 112 g/L, RBC 5,9 × 10¹²/L, MCV 63 fL, RDW 13 %, feritin 85 µg/L. Šta histogram i nalaz najviše sugerišu?`,
      o: ['β-talasemijsko nosilaštvo (proveriti HbA2)', 'Manjak gvožđa', 'Anemija hronične bolesti', 'Manjak B12'],
      e: 'Uska kriva pomerena ulevo, visok RBC, normalan RDW i normalan feritin – tipično za talasemijsko nosilaštvo. Mentzerov indeks MCV/RBC = 63/5,9 ≈ 10,7 (< 13 govori u prilog talasemije). Potvrda: elektroforeza hemoglobina/HbA2.' },
    { k: 't', h: 'Dve populacije (dimorfna slika)', b: [
      'Kada su u krvi dve različite populacije eritrocita, kriva ima <b>dva vrha</b> ili „rame”. MCV je tada <b>prosek</b> i može biti potpuno normalan – zato je histogram (i RDW) nezamenljiv.',
      ['<b>Transfuzija</b> – pacijentove ćelije + donorove normocitne.', '<b>Odgovor na lečenje</b> – posle gvožđa se pojavljuje nova normocitna populacija uz staru mikrocitnu; posle B12 nova normocitna uz staru makrocitnu.', '<b>Mešani manjak</b> – gvožđe + B12/folat (npr. celijakija, posle operacije želuca).', '<b>Sideroblastna anemija</b> – dimorfna populacija je klasičan znak.', 'Kod hladnih aglutinina „druga populacija” se vidi desno (grupe ćelija).'] ],
      v: F_RBC_DIM,
      key: 'Normalan MCV + visok RDW + dva vrha = dve populacije. Pitaj za transfuziju i terapiju.' },
    { k: 'q', q: `${FIG(F_RBC_DIM)}Žena sa sideropenijskom anemijom, pre 3 nedelje počela oralno gvožđe. MCV je sada 79 fL (bio 68). Kako objasniti ovaj histogram?`,
      o: ['Nova normocitna populacija (odgovor na gvožđe) uz staru mikrocitnu', 'Hladni aglutinini', 'Pogoršanje anemije', 'Talasemija'],
      e: 'Srž sada pravi normalne eritrocite; stari mikrociti nestaju postepeno (~120 dana). RDW je u ovoj fazi najviši. Dobar znak – terapija deluje.' },
    { k: 't', h: 'Desni kraj: aglutinacija i velike ćelije', b: [
      'Kada kriva desno ne pada na nulu ili ima drugi „talas” iznad ~150 fL:',
      ['<b>Aglutinacija</b> (hladni aglutinini) – dva ili tri slepljena eritrocita izgledaju kao jedna velika ćelija; deo je iza gornjeg diskriminatora i ne broji se.', '<b>Izražena retikulocitoza</b> – retikulociti su veći.', '<b>Vrlo visoka leukocitoza</b> – leukociti prolaze kroz isti kanal.'],
      'Potpis aglutinacije u brojevima: RBC ↓, MCV ↑, MCHC ↑↑.'],
      v: F_RBC_AGL },
    { k: 't', h: 'Levi kraj: fragmenti i mikrociti', b: [
      'Kada kriva počinje <b>iznad nule</b> već kod donjeg diskriminatora, u krvi ima vrlo malih čestica koje se „mešaju” sa trombocitima:',
      ['<b>Šistociti</b> (fragmenti eritrocita) – mikroangiopatije (TTP, HUS, DIK), veštački zalisci.', '<b>Izražena mikrocitoza</b>, mikrosferociti (opekotine, sferocitoza).', '<b>Krupni trombociti</b> koji pređu u eritrocitni kanal.'],
      'Isti delići se istovremeno pojavljuju na <b>desnom kraju PLT histograma</b> – dva histograma treba gledati zajedno.'],
      v: F_RBC_FRAG,
      key: 'Podignut levi kraj RBC krive + podignut desni kraj PLT krive = male čestice na granici kanala → razmaz (šistociti?) i optičko brojanje trombocita.' },
    { k: 't', h: 'Histogram trombocita', b: [
      'Trombociti imaju <b>log-normalnu</b> raspodelu: brz uspon, vrh oko 7–10 fL, duži rep udesno; kriva treba da se spusti na nulu pre ~20–25 fL.'],
      v: F_PLT_N,
      tip: 'Mnogi aparati imaju „plivajući” gornji diskriminator koji traži dolinu između trombocita i eritrocita. Kada doline nema – aparat prijavljuje upozorenje, a broj je nepouzdan.' },
    { k: 'q', q: `${FIG(F_PLT_MAC)}PLT 48 × 10⁹/L (impedanca), MPV nije izračunat. Mladić koji od detinjstva ima „niske trombocite” i retko krvari. Šta pokazuje kriva i šta uraditi?`,
      o: ['Makrotrombociti izlaze iz PLT kanala – broj je potcenjen; razmaz i optičko/fluorescentno brojanje', 'Normalna kriva', 'Agregati u citratu', 'Mikrociti'],
      e: 'Kriva se ne spušta na nulu – mnogo velikih trombocita prelazi gornju granicu. Kod naslednih makrotrombocitopenija (npr. poremećaji MYH9, Bernard–Soulier) impedanca znatno potcenjuje broj. Razmaz potvrđuje džinovske trombocite.' },
    { k: 'q', q: `${FIG(F_PLT_MICRO)}Pacijentkinja sa teškom sideropenijom: MCV 58 fL, PLT (impedanca) 510 × 10⁹/L, a optičko brojanje daje 290. Zašto?`,
      o: ['Vrlo mali eritrociti (mikrociti) se broje kao trombociti – desni rep PLT krive raste', 'Agregati trombocita', 'Makrotrombociti', 'Hladni aglutinini'],
      e: 'Mikrociti i fragmenti eritrocita padaju u opseg veličine trombocita. Optički/fluorescentni kanal razlikuje trombocite po sadržaju i strukturi.' },
    { k: 't', h: 'Histogram leukocita (aparati sa 3 populacije)', b: [
      'Aparati koji leukocite dele na tri grupe rade impedancom posle lize: <b>limfociti</b> (~35–90 fL), <b>MID</b> – monociti, eozinofili, bazofili (~90–160 fL) i <b>granulociti</b> (~160–450 fL). Veličine su „posle lize” i ne odgovaraju živim ćelijama.',
      'Najvažnije: <b>levi kraj</b>. Normalno kriva kreće sa nule kod ~35 fL. Ako je ispred limfocitnog vrha <b>visok signal</b>, tu su sitne čestice koje aparat može da broji kao limfocite:',
      ['<b>NRBC</b> (eritroblasti) – jedra su veličine malih limfocita.', '<b>Agregati trombocita</b>, džinovski trombociti.', '<b>Nelizirani eritrociti</b> (otporni na lizu: novorođenčad, HbS/HbC, talasemija, uremija, ciroza).', 'Paraziti, krioglobulini (ređe).'] ],
      v: F_WBC3,
      key: 'Podignut levi kraj WBC histograma (ispred 35 fL) → WBC i limfociti mogu biti lažno visoki; proveri NRBC, agregate trombocita i lizu.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Normalan MCV isključuje poremećaj veličine eritrocita.', false, 'Dimorfna populacija (mikrociti + makrociti ili transfuzija) može dati normalan prosek. RDW i histogram otkrivaju problem.'],
      ['Kada PLT kriva ne pada na nulu na desnoj strani, broj trombocita impedancom može biti nepouzdan.', true, 'Krupni trombociti ili agregati prelaze gornju granicu, a male čestice eritrocita ulaze u kanal.'],
      ['Uska kriva pomerena ulevo sa visokim RBC tipična je za manjak gvožđa.', false, 'To je slika talasemijskog nosilaštva. Manjak gvožđa obično ima širu krivu (RDW ↑) i niži RBC.'],
    ] },
    { k: 'case', h: 'Slučaj: posle transfuzije', b: 'Muškarac 70 godina sa mijelodisplastičnim sindromom, pre 5 dana primio 2 jedinice eritrocita. Sopstveni MCV mu je ranije bio 108 fL.',
      lab: [['Hb', '96', 'g/L', '130–170', 'l'], ['MCV', '98', 'fL', '80–98', ''], ['RDW', '21', '%', '11,5–14,5', 'h']],
      qs: [
        { q: 'Kakav histogram očekuješ?', o: ['Dve populacije: normocitna (donor) i makrocitna (pacijent)', 'Jednu usku normalnu krivu', 'Krivu pomerenu ulevo', 'Ravnu liniju'], e: 'MCV 98 je prosek dve populacije; RDW 21 otkriva mešavinu.' },
        { q: 'Zašto se u ovom periodu MCV ne može koristiti za praćenje bolesti?', o: ['Prosek je „razblažen” transfuzijom', 'Zato što transfuzija menja MCV donora', 'MCV se nikad ne koristi', 'Zbog hemolize'], e: 'Kada transfundovane ćelije nestanu (do ~3 meseca), MCV se vraća na pacijentovu vrednost.' },
      ] },
    { k: 'veza', h: 'Vežbaj', b: 'Sada slede skatergrami leukocita – a zatim dve vežbaonice sa mnogo slika: posebno za histograme i posebno za skatergrame.', to: ['l_scat', 'l_histvez'] },
    { k: 'sum', pts: ['Histogram = raspodela volumena (impedanca); vrh ≈ MCV, širina ≈ RDW; diskriminatori određuju šta se broji.', 'Ulevo i široko = manjak gvožđa; ulevo i usko + visok RBC = talasemijsko nosilaštvo; udesno i široko = megaloblastna anemija.', 'Dva vrha = dve populacije: transfuzija, odgovor na terapiju, mešani manjak, sideroblastna anemija.', 'Desni rep RBC = aglutinacija (MCHC ↑↑), retikulocitoza, leukocitoza.', 'Podignut levi kraj RBC i desni kraj PLT = fragmenti/mikrociti/krupni trombociti → razmaz, optičko brojanje.', 'PLT kriva koja ne pada na nulu = makrotrombociti ili agregati.', 'Podignut levi kraj WBC histograma = NRBC, agregati, nelizirani eritrociti.'] },
  ],
  test: [
    { q: 'Na RBC histogramu položaj vrha odgovara:', o: ['MCV', 'MCHC', 'Hemoglobinu', 'Broju retikulocita'], e: 'Srednji volumen.' },
    { q: 'Širina RBC krive odgovara:', o: ['RDW', 'MCH', 'MPV', 'Hct'], e: 'Anizocitoza.' },
    { q: 'Dve populacije eritrocita i normalan MCV:', o: ['Mogući posle transfuzije ili tokom lečenja gvožđem', 'Isključuju anemiju', 'Znak lipemije', 'Znak trombocitoze'], e: 'Prosek sakriva.' },
    { q: 'Desni rep RBC krive uz MCHC 480:', o: ['Hladni aglutinini', 'Manjak gvožđa', 'Talasemija', 'Šistociti'], e: 'Grupe eritrocita.' },
    { q: 'Mikrociti mogu lažno da povećaju:', o: ['Broj trombocita (impedanca)', 'MCV', 'Broj leukocita', 'Hb'], e: 'Padaju u PLT kanal.' },
    { q: 'PLT kriva ne pada na nulu desno kod pacijenta sa naslednom makrotrombocitopenijom:', o: ['Impedanca potcenjuje broj trombocita', 'Impedanca precenjuje broj', 'Normalan nalaz', 'Znak hemolize'], e: 'Veliki trombociti izlaze iz kanala.' },
    { q: 'Podignut levi kraj WBC histograma (< 35 fL) može da znači:', o: ['NRBC ili agregate trombocita', 'Eozinofiliju', 'Neutrofiliju', 'Hladne aglutinine'], e: 'Male čestice ispred limfocita.' },
    { q: 'Ulevo pomerena, uska kriva, RBC 6,2, feritin normalan:', o: ['Talasemijsko nosilaštvo', 'Manjak gvožđa', 'Manjak B12', 'Hemoliza'], e: 'Mentzer < 13.' },
  ],
});

addLesson({
  id: 'l_scat', m: 'hem', ic: '🔵', min: 24,
  t: 'Skatergram leukocita: kako se čita',
  d: 'Ose SSC i SFL, normalna mapa, nezreli granulociti, blasti, reaktivni limfociti, HLL, artefakti i star uzorak',
  uvod: 'Skatergram je „mapa” na kojoj je svaka tačka jedan leukocit. Aparat ih razvrstava po tome koliko rasipaju svetlost (struktura, granule) i koliko fluoresciraju (nukleinske kiseline). Kad znaš <b>zašto</b> je svaka populacija baš na svom mestu, svaki novi „oblak” možeš da protumačiš logikom, a ne napamet.',
  pre: ['l_kks'],
  cilj: ['objasniš šta pokazuju ose SSC, SFL (i FSC)', 'objasniš položaj svake normalne populacije', 'prepoznaš nezrele granulocite, blaste, reaktivne limfocite i obrazac HLL', 'prepoznaš artefakte: nelizirane eritrocite, agregate trombocita, NRBC, star uzorak', 'primeniš sistematičan redosled čitanja i znaš kada je obavezan razmaz'],
  rel: ['l_scatvez'],
  steps: [
    { k: 't', h: 'Šta su ose', b: [
      'U kanalu za diferencijal leukocita eritrociti se liziraju, a membrane leukocita se blago propuste za <b>fluorescentnu boju koja se vezuje za nukleinske kiseline</b>. Zatim ćelija prolazi kroz laser:',
      ['<b>SSC</b> (bočno rasipanje, x-osa): koliko je ćelija „zrnasta” iznutra – granule, segmentirano jedro. Više granula → <b>desno</b>.', '<b>SFL</b> (bočna fluorescencija, y-osa): koliko boje je ćelija vezala ≈ količina <b>RNK/DNK</b>. Više RNK (mlade, aktivne ćelije) → <b>gore</b>.', '<b>FSC</b> (rasipanje unapred): veličina – često treća osa koju vidimo na drugom prikazu.'],
      'Slike u ovoj aplikaciji su <b>šematske</b>: položaji odgovaraju logici kanala tipa SSC/SFL, ali svaki aparat ima svoj izgled – uvek nauči normalnu sliku svog aparata.'],
      key: 'Desno = više granula/strukture. Gore = više RNK (mlađe ili aktivirane ćelije). Dole levo = ostaci i sitne čestice.' },
    { k: 't', h: 'Normalna mapa', b: ['Pogledaj gde je koja populacija i zašto:'],
      v: F_SC_N,
      tip: '<b>Ly</b> – malo citoplazme i granula → levo; srednja fluorescencija. <b>Mo</b> – više citoplazme i RNK → iznad limfocita, malo desno. <b>Ne</b> – mnogo granula, segmentirano jedro → desno; zrele su, sa malo RNK → nisko. <b>Eo</b> – krupne granule jako rasipaju svetlost → skroz desno. <b>Ostaci Er</b> – membrane liziranih eritrocita → dole levo (ne broje se).' },
    { k: 'q', q: 'Zašto su monociti na skatergramu iznad limfocita?',
      o: ['Imaju više citoplazme bogate RNK pa jače fluoresciraju', 'Imaju više granula od neutrofila', 'Manji su od limfocita', 'Zato što su to nezreli limfociti'],
      e: 'SFL meri nukleinske kiseline; monocit je aktivna ćelija sa mnogo citoplazme i RNK.' },
    { k: 't', h: 'Pravilo „gore = mlado”', b: [
      'Sve ćelije koje imaju više RNK od svojih zrelih rođaka pomeraju se <b>naviše</b>:',
      ['<b>Nezreli granulociti (IG)</b> – metamijelociti, mijelociti, promijelociti: granule kao neutrofili (desno), ali više RNK → <b>iznad neutrofila</b>.', '<b>Blasti</b> – malo granula (levo), mnogo RNK → <b>visoko levo</b>, između i iznad limfocita i monocita.', '<b>Reaktivni (aktivirani) limfociti i plazma ćelije</b> – više RNK → <b>iznad limfocita</b>.', '<b>Aktivirani neutrofili</b> (teška infekcija) – ceo neutrofilni oblak se blago podiže i širi.'],
      'Zato svaki „novi oblak” iznad postojećih populacija znači: proveri razmaz.'] },
    { k: 't', h: 'Nezreli granulociti – levo skretanje', b: [
      'IG se pojavljuju kada srž ubrzano izbacuje granulocite: bakterijska infekcija i sepsa, upala, G-CSF terapija, trudnoća, oporavak srži, a ređe infiltracija srži (metastaze) ili hronična mijeloidna leukemija (tada uz bazofile i ceo spektar zrelosti).',
      'IG % do ~0,5–1 % može biti normalan; > 2–3 % je značajan. Mnogi aparati ih broje posebno (IG #, IG %).'],
      v: F_SC_IG,
      key: 'Oblak odmah iznad neutrofila = nezreli granulociti. Uz visok CRP i neutrofiliju – tipično za bakterijsku infekciju.' },
    { k: 't', h: 'Blasti', b: [
      'Blasti su nezrele ćelije sa malo granula i mnogo RNK. Na skatergramu: <b>gust oblak visoko levo</b>, koji se stapa sa monocitima i limfocitima, bez jasnih granica. Aparat obično javlja upozorenje (npr. „Blasts?”) i često ne može da razdvoji populacije.',
      'Nijedan aparat ne postavlja dijagnozu leukemije – skatergram samo <b>zahteva razmaz</b> i hitnu komunikaciju sa lekarom kada je nalaz nov.'],
      v: F_SC_BL,
      key: 'Visok oblak levo koji „briše” granicu Ly–Mo = sumnja na blaste → razmaz istog dana.' },
    { k: 'q', q: `${FIG(F_SC_IG.replace(/>IG</, '>?<'))}Pacijent sa pneumonijom: WBC 21 × 10⁹/L, CRP 180 mg/L. Šta je oblak označen sa „?”?`,
      o: ['Nezreli granulociti (levo skretanje)', 'Blasti', 'Eozinofili', 'Nelizirani eritrociti'],
      e: 'Položaj iznad neutrofila (iste granule, više RNK). Tipičan odgovor srži na bakterijsku infekciju.' },
    { k: 't', h: 'Limfociti: reaktivni ili klonalni?', b: [
      '<b>Reaktivni limfociti</b> (virusne infekcije, imuni odgovor): krupniji, bazofilna citoplazma bogata RNK → deo limfocita se pomera <b>naviše</b> (visoko-fluorescentni limfociti), klaster je širi i „razvučen”.'],
      v: F_SC_HFL,
      tip: '<b>Hronična limfocitna leukemija (HLL)</b>: obrnuto – mnogo <b>malih, zrelih</b>, uniformnih limfocita → klaster je ogroman, ali <b>gust i kompaktan</b>, na mestu normalnih limfocita (ponekad i niže). Na razmazu: Gumprechtove senke (razmazana jedra). Tipično kod starije osobe sa trajnom limfocitozom > 5 × 10⁹/L.' },
    { k: 'q', q: `${FIG(F_SC_HLL)}Muškarac 74 godine, bez simptoma: WBC 38 × 10⁹/L, limfociti 33 × 10⁹/L, Hb i PLT normalni. Šta skatergram sugeriše?`,
      o: ['Klonalnu limfocitozu tipa HLL – kompaktan klaster malih zrelih limfocita; razmaz i imunofenotipizacija', 'Reaktivnu limfocitozu', 'Blaste', 'Nezrele granulocite'],
      e: 'Ogroman, ali uniforman i nisko-fluorescentan klaster limfocita kod starije osobe. Potvrda: razmaz (Gumprechtove senke) i protočna citometrija (CD5/CD19/CD23).' },
    { k: 't', h: 'Artefakti: kada oblak nije leukocit', b: [
      ['<b>Nelizirani eritrociti</b> – neki eritrociti su otporni na lizu (novorođenčad, HbS/HbC, talasemija, uremija, ciroza, neki lekovi). Oblak <b>dole levo</b> koji se proteže naviše prema limfocitima → <b>lažno visok WBC i limfociti</b>. Rešenje: produžena liza ili poseban mod merenja.', '<b>Agregati trombocita</b> – oblak levo od limfocita, izdužen uspravno. WBC može biti lažno ↑, PLT lažno ↓.', '<b>NRBC</b> (eritroblasti) – jedro bez citoplazme: malo rasipanja, umerena fluorescencija → <b>ispod limfocita</b>. Aparati sa posebnim kanalom ih broje i koriguju WBC.'] ],
      v: F_SC_LR,
      key: 'Novi oblak dole levo, koji „curi” ka limfocitima = sitne čestice (nelizirani eritrociti, agregati trombocita, NRBC) – ne leukociti.' },
    { k: 'q', q: `${FIG(F_SC_NRBC.replace('>NRBC<', '>?<'))}Novorođenče, WBC 28 × 10⁹/L (nekorigovan). Ispod limfocita je jasan mali klaster. Šta je to i šta znači za WBC?`,
      o: ['NRBC – jedra eritroblasta; stvarni WBC je niži kada se oni oduzmu', 'Blasti – hitno', 'Eozinofili', 'Monociti'],
      e: 'Kod novorođenčadi NRBC su česti. Ako ih aparat ne oduzme, broje se kao limfociti. Korigovani WBC = nekorigovani × 100 / (100 + NRBC na 100 leukocita).' },
    { k: 't', h: 'Kvalitet uzorka: star uzorak', b: [
      'Leukociti u EDTA posle ~24 h (brže na toplom) menjaju se: neutrofili gube granule i segmentaciju, membrane oštećuju. Na skatergramu:',
      ['klasteri se <b>razmazuju</b> i stapaju,', 'neutrofili se pomeraju <b>ulevo i naviše</b> (prema monocitima),', 'ostaci rastu, pojavljuju se lažna upozorenja (IG, blasti, atipični Ly).'],
      'Razmaz iz starog uzorka je takođe nepouzdan. Najbolje: analiza u roku od nekoliko sati, a razmaz u roku od ~2–3 h.'],
      v: F_SC_OLD },
    { k: 'log', h: 'Redosled čitanja svakog skatergrama', q: 'Kako sistematski pregledati skatergram da ništa ne propustiš?',
      s: ['<b>1. Kvalitet</b>: da li su populacije jasno razdvojene? Razmazane granice → star uzorak, loša liza, mikrougrušak.',
        '<b>2. Raspored</b>: da li je svaka normalna populacija na svom mestu i odgovarajuće veličine (poveži sa apsolutnim brojevima)?',
        '<b>3. Novi oblaci gore</b>: iznad Ne → IG; visoko levo → blasti; iznad Ly → reaktivni limfociti/plazma ćelije.',
        '<b>4. Novi oblaci dole levo</b>: nelizirani eritrociti, agregati trombocita, NRBC → proveri WBC i PLT.',
        '<b>5. Poveži</b> sa upozorenjima aparata, histogramima i kliničkim podacima (CRP, godine, terapija).',
        '<b>6. Odluka</b>: kad god postoji nova populacija, upozorenje za blaste, ili nalaz ne odgovara klinici → <b>razmaz</b>.'],
      z: 'Kvalitet → raspored → gore (nezrelo) → dole levo (artefakti) → poveži → razmaz.' },
    { k: 'case', h: 'Slučaj: sepsa', b: 'Žena 67 godina, temperatura 39,5 °C, hipotenzija, urinarni izvor.',
      lab: [['WBC', '24,5', '× 10⁹/L', '4–10', 'h'], ['Neutrofili', '21,8', '× 10⁹/L', '2–7', 'h'], ['IG', '6,2', '%', '< 0,6', 'h'], ['Limfociti', '0,6', '× 10⁹/L', '1–4', 'l'], ['PLT', '92', '× 10⁹/L', '150–400', 'l'], ['CRP', '245', 'mg/L', '< 5', 'h']],
      qs: [
        { q: 'Šta očekuješ na skatergramu?', o: ['Veliki neutrofilni oblak, dodatni oblak iznad neutrofila (IG) i malo limfocita', 'Ogroman kompaktan limfocitni oblak', 'Oblak visoko levo (blasti)', 'Normalnu sliku'], e: 'Neutrofilija sa levim skretanjem; limfopenija je česta u sepsi (stres, kortizol).' },
        { q: 'Trombociti 92 u sepsi – na šta misliti?', o: ['Potrošnja/DIK – proveriti koagulaciju (PT, fibrinogen, D-dimer)', 'Normalno', 'Samo greška aparata', 'Manjak gvožđa'], e: 'Veza sa lekcijom o koagulaciji.' },
      ] },
    { k: 'veza', h: 'Vežbaj', b: 'Sada najvažniji deo – vežbaonica sa mnogo skatergrama: prepoznaj populacije, abnormalne oblake i artefakte.', to: ['l_scatvez', 'l_histvez'] },
    { k: 'sum', pts: ['SSC (x) = granule/struktura; SFL (y) = RNK/DNK; dole levo = ostaci.', 'Normalno: Ly levo; Mo iznad Ly; Ne desno nisko; Eo skroz desno.', '„Gore = mlado”: IG iznad Ne, blasti visoko levo, reaktivni Ly iznad Ly.', 'HLL: ogroman, ali kompaktan klaster malih limfocita.', 'Artefakti dole levo: nelizirani eritrociti, agregati trombocita, NRBC – lažno ↑ WBC/Ly.', 'Star uzorak: razmazani klasteri, neutrofili se pomeraju ka Mo.', 'Svaka nova populacija ili upozorenje = razmaz.'] },
  ],
  test: [
    { q: 'Na skatergramu SSC/SFL, osa SFL pokazuje:', o: ['Količinu nukleinskih kiselina (RNK/DNK)', 'Veličinu ćelije', 'Količinu hemoglobina', 'Broj granula'], e: 'Fluorescentna boja.' },
    { q: 'Eozinofili su skroz desno jer:', o: ['Krupne granule jako rasipaju svetlost (SSC)', 'Imaju mnogo RNK', 'Najmanji su', 'Ne vežu boju'], e: 'SSC.' },
    { q: 'Oblak iznad neutrofila odgovara:', o: ['Nezrelim granulocitima', 'Eozinofilima', 'NRBC', 'Agregatima trombocita'], e: 'Više RNK, slične granule.' },
    { q: 'Gust oblak visoko levo, bez granice između Ly i Mo:', o: ['Sumnja na blaste – razmaz', 'Normalna slika', 'Star uzorak', 'Eozinofilija'], e: 'Mnogo RNK, malo granula.' },
    { q: 'HLL na skatergramu obično izgleda kao:', o: ['Ogroman kompaktan klaster malih limfocita', 'Razvučen visoko-fluorescentni limfocitni oblak', 'Oblak iznad neutrofila', 'Oblak dole levo'], e: 'Uniformni zreli limfociti.' },
    { q: 'Nelizirani eritrociti mogu lažno povećati:', o: ['Broj leukocita i limfocita', 'Broj eozinofila', 'Hemoglobin', 'MCV'], e: 'Oblak dole levo ka Ly.' },
    { q: 'NRBC se na skatergramu nalaze:', o: ['Ispod limfocita', 'Desno od eozinofila', 'Iznad monocita', 'Unutar neutrofila'], e: 'Jedro bez citoplazme.' },
    { q: 'Klasteri su razmazani i neutrofili pomereni ka monocitima. Uzorak je star 36 h. Šta je ispravno?', o: ['Formula je nepouzdana – tražiti novi uzorak', 'Izdati nalaz bez komentara', 'Prijaviti blaste', 'Prijaviti monocitozu'], e: 'Starenje uzorka.' },
  ],
});
