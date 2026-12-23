/* Hematologija: hematološke neoplazme iz ugla laboratorije – akutne leukemije, HLL i limfocitoza, HML i Ph-negativne MPN, MDS, vežbaonica */
'use strict';

/* ---------- crteži ---------- */
const SVG_HNKL = `<svg viewBox="0 0 330 230" role="img" aria-label="Podela hematoloških neoplazmi">
${MK('hnA')}
<rect x="105" y="6" width="120" height="34" rx="9" class="bx"/><text x="165" y="21" text-anchor="middle" class="sm b">matična ćelija</text><text x="165" y="34" text-anchor="middle" class="sm">mutacija → klon</text>
<path d="M140 40L70 66M190 40L260 66" class="ln" marker-end="url(#hnA)"/>
<rect x="6" y="68" width="150" height="30" rx="9" class="bxW"/><text x="81" y="87" text-anchor="middle" class="sm b">MIJELOIDNA loza</text>
<rect x="174" y="68" width="150" height="30" rx="9" class="bxA"/><text x="249" y="87" text-anchor="middle" class="sm b">LIMFOIDNA loza</text>
<rect x="6" y="108" width="72" height="56" rx="8" class="bxB"/><text x="42" y="124" text-anchor="middle" class="sm b">AML</text><text x="42" y="138" text-anchor="middle" class="sm">blasti</text><text x="42" y="151" text-anchor="middle" class="sm">≥ 20 %</text>
<rect x="84" y="108" width="72" height="56" rx="8" class="bx"/><text x="120" y="124" text-anchor="middle" class="sm b">MPN</text><text x="120" y="138" text-anchor="middle" class="sm">previše</text><text x="120" y="151" text-anchor="middle" class="sm">zrelih ćelija</text>
<rect x="6" y="170" width="150" height="54" rx="8" class="bx"/><text x="81" y="186" text-anchor="middle" class="sm b">MDS</text><text x="81" y="200" text-anchor="middle" class="sm">neefikasna, displastična</text><text x="81" y="213" text-anchor="middle" class="sm">→ citopenije</text>
<rect x="174" y="108" width="72" height="56" rx="8" class="bxB"/><text x="210" y="124" text-anchor="middle" class="sm b">ALL</text><text x="210" y="138" text-anchor="middle" class="sm">limfoblasti</text><text x="210" y="151" text-anchor="middle" class="sm">(deca)</text>
<rect x="252" y="108" width="72" height="56" rx="8" class="bx"/><text x="288" y="124" text-anchor="middle" class="sm b">HLL</text><text x="288" y="138" text-anchor="middle" class="sm">mali zreli</text><text x="288" y="151" text-anchor="middle" class="sm">B-limfociti</text>
<rect x="174" y="170" width="150" height="54" rx="8" class="bx"/><text x="249" y="186" text-anchor="middle" class="sm b">limfomi, mijelom</text><text x="249" y="200" text-anchor="middle" class="sm">čvorovi / plazma ćelije</text><text x="249" y="213" text-anchor="middle" class="sm">(elektroforeza)</text></svg>`;

const SVG_PH = `<svg viewBox="0 0 330 168" role="img" aria-label="Filadelfija hromozom i BCR::ABL1">
${MK('hnB')}
<rect x="30" y="14" width="22" height="110" rx="10" class="bx"/><text x="41" y="140" text-anchor="middle" class="sm b">9</text><rect x="30" y="92" width="22" height="16" style="fill:#e3b35c"/><text x="41" y="158" text-anchor="middle" class="sm">ABL1</text>
<rect x="80" y="30" width="22" height="94" rx="10" class="bx"/><text x="91" y="140" text-anchor="middle" class="sm b">22</text><rect x="80" y="78" width="22" height="14" style="fill:#7fa6cf"/><text x="91" y="158" text-anchor="middle" class="sm">BCR</text>
<path d="M118 70H176" class="ln" marker-end="url(#hnB)"/><text x="147" y="62" text-anchor="middle" class="sm">t(9;22)</text>
<rect x="196" y="40" width="22" height="58" rx="10" class="bxB"/><rect x="196" y="74" width="22" height="12" style="fill:#7fa6cf"/><rect x="196" y="86" width="22" height="12" style="fill:#e3b35c"/><text x="207" y="114" text-anchor="middle" class="sm b">Ph</text><text x="207" y="128" text-anchor="middle" class="sm">(kratki 22)</text>
<text x="290" y="56" text-anchor="middle" class="sm b">BCR::ABL1</text><text x="290" y="71" text-anchor="middle" class="sm">tirozin-kinaza</text><text x="290" y="85" text-anchor="middle" class="sm">stalno uključena</text><text x="290" y="104" text-anchor="middle" class="sm">→ deobe</text><text x="290" y="128" text-anchor="middle" class="sm b">imatinib je koči</text></svg>`;

const F_MR = LINE({ xmax: 24, ymax: 2.2, ymin: -3.6, xt: [0, 3, 6, 12, 18, 24], yt: [], xl: 'meseci lečenja inhibitorom tirozin-kinaze', yl: 'BCR::ABL1 (IS)', al: 'Molekularni odgovor kod HML',
  thr: [[1, '10 %'], [0, '1 %'], [-1, '0,1 % = MMR'], [-2, '0,01 %']],
  s: [{ p: [[0, 2], [3, 0.6], [6, -0.4], [12, -1.4], [18, -2.3], [24, -2.8]], c: 'a', dots: true, l: 'dobar odgovor', lx: 6, ly: -2.6, la: 'start' },
      { p: [[0, 2], [3, 1.5], [6, 1.2], [12, 0.8]], c: 'b', d: true, dots: true, l: 'neuspeh', lx: 13, ly: 1.4, la: 'start' }] });

/* ================= 1. AKUTNE LEUKEMIJE ================= */
addLesson({
  id: 'l_akut', m: 'hem', ic: '🚨', min: 24,
  t: 'Akutne leukemije: šta laboratorija vidi prva',
  d: 'Mesto akutnih leukemija u podeli hematoloških neoplazmi, AML i ALL, kriterijum blasta, prvi znaci u krvnoj slici (citopenije, „leukemijski hijatus”, zastavice analizatora), razmaz i Auerovi štapići, protočna citometrija (markeri loza), genetika i prognoza, akutna promijelocitna leukemija kao hitno stanje (DIK, fibrinogen), leukostaza, sindrom lize tumora i lažni nalazi zbog ogromnog broja ćelija',
  uvod: 'Akutna leukemija se najčešće prvi put „vidi” <b>u laboratoriji</b> – u krvnoj slici pacijenta koji se žali na umor, modrice ili infekciju koja ne prolazi. Klon nezrelih ćelija (<b>blasta</b>) koji ne sazreva zatrpa koštanu srž; normalna hematopoeza se gasi, pa su posledice <b>tri citopenije</b>: anemija (umor), trombocitopenija (krvarenje) i neutropenija (infekcije). Broj leukocita može biti nizak, normalan ili ogroman – zato odluku ne donosi broj, već <b>šta su ćelije</b>.',
  pre: ['l_kks', 'l_scat', 'l_wbc', 'l_razmaz'],
  cilj: ['smestiš akutne leukemije u podelu hematoloških neoplazmi', 'prepoznaš krvnu sliku i zastavice koje traže razmaz', 'razlikuješ mijeloidne i limfoidne blaste (Auer, markeri)', 'prepoznaš APL kao hitno stanje', 'prepoznaš lažne nalaze i sindrom lize tumora'],
  rel: ['l_wbc', 'l_razmaz', 'l_scat', 'l_koag', 'l_kal', 'l_hneovez'],
  steps: [
    { k: 't', h: 'Mapa hematoloških neoplazmi', b: [
      ['Sve počinje <b>stečenom mutacijom</b> u matičnoj ili progenitorskoj ćeliji – nastaje <b>klon</b> (sve ćelije potomci jedne). Šta klon radi zavisi od mutacije:', '<b>Ne sazreva i brzo se deli</b> → <b>akutna leukemija</b> (AML, ALL): mnogo blasta, malo zrelih ćelija; bolest danima do nedeljama.', '<b>Sazreva, ali se ne zaustavlja</b> → <b>mijeloproliferativne neoplazme</b> (HML, PV, ET, PMF): previše zrelih granulocita, eritrocita ili trombocita; godine.', '<b>Sazreva loše i umire u srži</b> → <b>mijelodisplazni sindromi</b>: srž puna, a krv prazna (citopenije), ćelije displastične.', '<b>Zreli limfociti koji ne umiru</b> → <b>HLL</b> i limfomi; <b>plazma ćelije</b> → mijelom (monoklonski protein na elektroforezi).', 'Hronične bolesti mogu da „transformišu” u akutnu (blastna kriza HML, AML iz MDS) – zato se u praćenju gleda <b>procenat blasta</b>.'] ],
      v: SVG_HNKL,
      key: 'Ne sazreva → akutna; sazreva previše → MPN; sazreva loše → MDS; zreli limfociti → HLL/limfom.' },
    { k: 't', h: 'Kriterijum i prvi znaci u krvnoj slici', b: [
      ['<b>Dijagnoza</b>: ≥ <b>20 % blasta</b> u perifernoj krvi ili koštanoj srži (brojeno na razmazu, 200 ćelija krvi / 500 srži). Kod nekih genetski definisanih podtipova AML (npr. t(15;17), t(8;21), inv(16)) dijagnoza se postavlja i kod manjeg procenta blasta.', '<b>AML</b>: češća kod odraslih (medijana ~65–70 godina); <b>ALL</b>: najčešći karcinom dečjeg uzrasta (vrhunac 2–5 godina), ali i kod odraslih (lošija prognoza).', '<b>Tipična krvna slika</b>: normocitna anemija sa <b>niskim retikulocitima</b>, trombocitopenija, neutropenija; leukociti od 1 do > 100 × 10⁹/L. „<b>Leukemijski hijatus</b>”: u krvi blasti i nekoliko zrelih neutrofila, a međufaza (mijelociti, metamijelociti) nedostaje – za razliku od HML i leukemoidne reakcije gde su prisutni svi stadijumi.', '<b>Zastavice analizatora</b>: „Blasts?”, „Abn Lympho/Blasts”, „Immature Gran?”, „Left Shift?”; na skatergramu klaster između limfocita i monocita, nisko u granularnosti, visoko u fluorescenciji (mnogo RNK). Pravilo: <b>svaka nova citopenija + zastavica = razmaz</b>, a kritični nalaz (blasti) se javlja lekaru odmah.', '<b>Pancitopenija bez blasta</b> u krvi („aleukemijska” leukemija) ne isključuje leukemiju – potrebna je punkcija srži. Diferencijalno: aplastična anemija, manjak B12/folata, hipersplenizam, infiltracija srži drugim tumorom, MDS, lekovi.'] ],
      key: '≥ 20 % blasta; citopenije + zastavica „Blasts?” = razmaz i hitno javljanje.' },
    { k: 't', h: 'Mijeloidni ili limfoidni blast?', b: [
      '<table class="mini"><tr><th></th><th>Mijeloblast (AML)</th><th>Limfoblast (ALL)</th></tr><tr><td>Veličina</td><td>srednji do krupni</td><td>mali do srednji</td></tr><tr><td>Hromatin, nukleoli</td><td>fin, 2–4 vidljiva nukleola</td><td>fin do zgusnut, nukleoli neupadljivi</td></tr><tr><td>Citoplazma</td><td>umereno, sivoplava, ponekad granule</td><td>oskudna, plava, bez granula</td></tr><tr><td><b>Auerovi štapići</b></td><td><b>da</b> (dokaz mijeloidne loze)</td><td>nikad</td></tr><tr><td>Mijeloperoksidaza (MPO)</td><td>pozitivna (≥ 3 % blasta)</td><td>negativna</td></tr><tr><td>Protočna citometrija</td><td>CD13, CD33, CD117, MPO; CD34, HLA-DR; monocitni: CD14, CD64, CD11b</td><td><b>B-ALL</b>: CD19, CD22, cCD79a, CD10, TdT; <b>T-ALL</b>: citoplazmatski CD3, CD7, CD1a, TdT</td></tr></table>',
      ['Morfologija na razmazu daje sumnju, ali <b>loza se dokazuje protočnom citometrijom</b> (imunofenotip) – u nekim leukemijama oba profila (mešovita loza).', '<b>Genetika</b> određuje podtip, prognozu i lečenje: AML – povoljne t(8;21), inv(16), t(15;17), <b>NPM1</b> mutacija bez <b>FLT3-ITD</b>; nepovoljne – kompleksni kariotip, −7, <b>TP53</b>; ciljani lekovi za FLT3, IDH1/2. ALL – t(9;22) <b>BCR::ABL1</b> (češća kod odraslih, leči se i inhibitorom tirozin-kinaze), hiperdiploidija i ETV6::RUNX1 (povoljne kod dece), KMT2A (nepovoljna, odojčad).', '<b>Merljiva rezidualna bolest</b> (MRD): posle terapije protočnom citometrijom ili PCR traži se 1 leukemijska ćelija na 10⁴–10⁶ normalnih – najjači pojedinačni prognostički pokazatelj.', 'T-ALL: često visoki leukociti i <b>tumor medijastinuma</b>; zahvatanje CNS-a (likvor se ispituje kod specijaliste).'] ],
      key: 'Auerov štapić i MPO = mijeloidno. Loza – protočna citometrija; prognoza – genetika i MRD.' },
    { k: 't', h: 'APL: leukemija koja ubija krvarenjem', b: [
      ['<b>Akutna promijelocitna leukemija</b> (APL), t(15;17) <b>PML::RARA</b>: nenormalni promijelociti puni krupnih granula, često sa <b>snopovima Auerovih štapića</b> („faggot” ćelije), dvorežnjevito jedro (mikrogranularna varijanta).', 'Granule oslobađaju tkivni faktor i aktivatore fibrinolize → <b>DIK sa jakom fibrinolizom</b>: <b>fibrinogen ↓↓</b> (često < 1 g/L), <b>D-dimer ↑↑</b>, PT produžen, trombociti ↓. Pacijenti umiru od krvarenja (mozak, pluća) u prvim danima – <b>pre nego što počne lečenje</b>.', 'Leukociti su često <b>niski</b> (pancitopenija!) – zato je i obična krvna slika sa trombocitopenijom i niskim fibrinogenom alarm.', 'Na <b>samu sumnju</b> (razmaz + koagulacija) počinje se <b>ATRA</b> (all-trans retinoična kiselina) – ne čeka se genetska potvrda; uz ATRA i arsen-trioksid izlečenje > 90 %. Fibrinogen i trombociti se nadoknađuju (ciljevi > 1,5 g/L i > 30–50 × 10⁹/L).', '<b>Sindrom diferencijacije</b> posle ATRA: rast leukocita, otežano disanje, otoci, porast kreatinina – kortikosteroidi.', 'Laboratorijska uloga: <b>odmah</b> javiti sumnju na APL (morfologija) + kompletna koagulacija (PT, aPTT, fibrinogen, D-dimer) ponavljati više puta dnevno.'] ],
      key: 'Promijelociti + fibrinogen ↓↓ + D-dimer ↑↑ = APL → ATRA odmah, bez čekanja genetike.' },
    { k: 't', h: 'Hitna stanja i lažni nalazi', b: [
      ['<b>Leukostaza</b> (najčešće AML sa leukocitima > 100 × 10⁹/L): blasti su krupni i kruti, zapušavaju kapilare pluća i mozga → hipoksija, glavobolja, poremećaj svesti. Hitno: hidroksiurea, leukafereza; <b>izbegavati transfuziju eritrocita</b> pre spuštanja leukocita (viskoznost).', '<b>Sindrom lize tumora</b> (spontano ili posle početka terapije, posebno kod ALL, Burkitovog limfoma, velikog tumorskog opterećenja): <b>K ↑, fosfat ↑, mokraćna kiselina ↑, Ca ↓</b> (vezuje se za fosfat), kreatinin ↑ (kristali mokraćne kiseline i Ca-fosfata u tubulima). Praćenje na 6–8 h; prevencija – hidratacija, alopurinol ili rasburikaza.', '<b>Lažni nalazi zbog mnogo ćelija</b>:', ['<b>pseudohiperkalijemija</b> – krhki blasti/leukociti pucaju pri vađenju, pneumatskoj pošti ili zgrušavanju (serum) → meriti K u <b>heparinskoj plazmi ili gasnom analizatoru</b>, epruvetu nositi ručno;', '<b>pseudohipoglikemija i pseudohipoksemija</b> – ćelije troše glukozu i kiseonik u epruveti → brza analiza, fluorid; pulsna oksimetrija je pouzdanija od pO₂;', '<b>lažno visoki trombociti</b> – fragmenti citoplazme blasta brojani kao trombociti (proveriti na razmazu ili optičkim brojanjem) – opasno jer odlaže transfuziju;', '<b>lažno visok Hb i MCV</b> – zamućenje od ogromnog broja leukocita i brojanje leukocita kao eritrocita.'], 'Uz sve to: LDH i mokraćna kiselina su obično visoki (promet ćelija), a infekcija kod neutropenije (< 0,5 × 10⁹/L) sa temperaturom je hitno stanje – hemokultura i antibiotik u roku od sat vremena.'] ],
      key: 'Leukostaza (WBC > 100), liza tumora (K, P, urati ↑, Ca ↓), lažni K, glukoza, pO₂ i trombociti.' },
    { k: 'case', h: 'Slučaj: modrice i krvarenje iz desni', b: 'Muškarac 38 godina, dve nedelje umor, modrice, krvarenje iz desni. Razmaz: ćelije sa mnogo krupnih granula i snopovima Auerovih štapića.',
      lab: [['Leukociti', '1,8', '× 10⁹/L', '4–10', 'l'], ['Hb', '92', 'g/L', '130–170', 'l'], ['Trombociti', '21', '× 10⁹/L', '150–400', 'l'], ['PT (INR)', '1,7', '', '0,8–1,2', 'h'], ['Fibrinogen', '0,7', 'g/L', '2–4', 'l'], ['D-dimer', '> 20', 'mg/L FEU', '< 0,5', 'h']],
      qs: [
        { q: 'Na šta mora da se misli?', o: ['Akutna promijelocitna leukemija sa DIK – hitno ATRA i nadoknada fibrinogena', 'ITP', 'Manjak vitamina K', 'Hemofilija'], e: 'Pancitopenija + DIK sa fibrinolizom + atipični promijelociti sa Auerovim štapićima.' },
        { q: 'Kada se počinje ATRA?', o: ['Odmah na morfološku sumnju', 'Posle PCR potvrde PML::RARA', 'Posle punkcije srži i kariotipa', 'Tek kada fibrinogen poraste'], e: 'Rana smrt od krvarenja je glavni uzrok neuspeha.' },
      ] },
    { k: 'case', h: 'Slučaj: kalijum 7,2 bez promena na EKG-u', b: 'Žena 72 godine, nova dijagnoza AML. Serum stigao pneumatskom poštom.',
      lab: [['Leukociti', '186', '× 10⁹/L', '4–10', 'h'], ['K (serum)', '7,2', 'mmol/L', '3,5–5,1', 'h'], ['K (gasni analizator, heparin)', '4,1', 'mmol/L', '3,5–5,1', ''], ['Glukoza (serum, analiza posle 2 h)', '1,9', 'mmol/L', '3,9–6,1', 'l'], ['Trombociti (impedanca)', '68', '× 10⁹/L', '', '']],
      qs: [
        { q: 'Tumačenje kalijuma i glukoze?', o: ['Pseudohiperkalijemija i pseudohipoglikemija zbog ogromnog broja leukocita', 'Prava hiperkalijemija – kalcijum glukonat odmah', 'Hipoglikemija zbog insulinoma', 'Sindrom lize tumora'], e: 'Kalijum iz pune krvi u heparinu je normalan; glukozu su potrošile ćelije u epruveti.' },
        { q: 'Broj trombocita 68?', o: ['Može biti lažno visok (fragmenti blasta) – proveriti razmazom/optički', 'Sigurno tačan', 'Lažno nizak', 'Nebitan'], e: 'Odluka o transfuziji zavisi od pravog broja.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Normalan broj leukocita isključuje akutnu leukemiju.', false, 'Leukociti mogu biti niski, normalni ili visoki.'],
      ['Auerov štapić dokazuje mijeloidnu lozu.', true, 'Nikad u limfoblastima.'],
      ['Kod sumnje na APL čeka se genetska potvrda pre ATRA.', false, 'ATRA odmah.'],
      ['U sindromu lize tumora kalcijum je obično snižen.', true, 'Vezuje se za fosfat.'],
      ['Leukemijski hijatus znači da u krvi nedostaju srednji stadijumi sazrevanja.', true, 'Blasti + zreli, bez mijelocita.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Leukociti; razmaz; skatergram; koagulacija (DIK); kalijum; vežbaonica.', to: ['l_wbc', 'l_razmaz', 'l_scat', 'l_koag', 'l_kal', 'l_hneovez'] },
    { k: 'sum', pts: ['Akutna leukemija = klon koji ne sazreva; ≥ 20 % blasta.', 'Citopenije + zastavica „Blasts?” → razmaz i hitno javljanje; leukemijski hijatus.', 'Auer i MPO → AML; loza – protočna citometrija; genetika i MRD određuju prognozu.', 'APL: promijelociti, fibrinogen ↓↓, D-dimer ↑↑ → ATRA odmah.', 'Leukostaza, liza tumora, lažni K/glukoza/pO₂/trombociti.'] },
  ],
  test: [
    { q: 'Najvažniji test za utvrđivanje loze blasta:', o: ['Protočna citometrija', 'Broj leukocita', 'MCV', 'Feritin'], e: 'Imunofenotip.' },
    { q: 'Dete 4 godine, pancitopenija, limfoblasti CD19+ CD10+ TdT+:', o: ['B-ALL', 'AML', 'HLL', 'ITP'], e: 'B-loza.' },
    { q: 'Posle početka hemoterapije: K 6,4, fosfat 2,9, mokraćna kiselina 720 µmol/L, Ca 1,8:', o: ['Sindrom lize tumora', 'Hipoparatireoidizam', 'Pseudohiperkalijemija', 'Rabdomioliza'], e: 'Klasičan tetrad.' },
  ],
});

/* ================= 2. LIMFOCITOZA I HLL ================= */
addLesson({
  id: 'l_hll', m: 'hem', ic: '🔵', min: 22,
  t: 'Limfocitoza i hronična limfocitna leukemija (HLL)',
  d: 'Reaktivna ili monoklonska limfocitoza, kriterijum HLL (≥ 5 × 10⁹/L monoklonskih B-limfocita), monoklonska B-limfocitoza, razmaz (Gumprechtove senke, prolimfociti), protočna citometrija i skor (CD5, CD23, CD20 slabo, laki lanac), razlika od mantle-ćelijskog limfoma i drugih limfoma u krvi, autoimune komplikacije (AIHA, ITP), hipogamaglobulinemija, stadijumi i prognostički markeri (TP53, IGHV), Richterova transformacija',
  uvod: 'Kod starije osobe sa slučajno otkrivenom limfocitozom najčešća bolest je <b>HLL</b> – najčešća leukemija odraslih na Zapadu. Ona je „tiha”: mnogi pacijenti nikada ne dobiju lečenje. Ali da bi se to znalo, laboratorija mora da dokaže <b>monoklonalnost</b> (sve ćelije iz jednog klona) i da je razlikuje od reaktivne limfocitoze i od agresivnijih limfoma koji takođe ulaze u krv.',
  pre: ['l_wbc', 'l_scat', 'l_razmaz'],
  cilj: ['razlikuješ reaktivnu od monoklonske limfocitoze', 'primeniš kriterijum HLL i MBL', 'protumačiš imunofenotip (CD5/CD23, laki lanci)', 'prepoznaš autoimune i imunodeficijentne komplikacije', 'znaš prognostičke markere'],
  rel: ['l_wbc', 'l_scat', 'l_razmaz', 'l_hemol', 'l_elfo', 'l_ebv', 'l_hneovez'],
  steps: [
    { k: 't', h: 'Reaktivna ili klonska?', b: [
      '<table class="mini"><tr><th></th><th>Reaktivna</th><th>HLL</th></tr><tr><td>Uzrast</td><td>deca, mladi</td><td>stariji (medijana ~70 godina), muškarci češće</td></tr><tr><td>Tok</td><td>prolazna (nedelje)</td><td>trajna, polako raste</td></tr><tr><td>Razmaz</td><td><b>polimorfni</b>: reaktivni limfociti sa obilnom plavom citoplazmom (EBV, CMV)</td><td><b>monomorfni</b> mali zreli limfociti, zgusnut „ispucao” hromatin, oskudna citoplazma; <b>Gumprechtove senke</b> (razmazane ćelije)</td></tr><tr><td>Laki lanac (protočna)</td><td>kapa i lambda pomešani (~60 : 40)</td><td><b>samo jedan</b> (restrikcija, obično slabo izražen)</td></tr><tr><td>Uzroci</td><td>virusi (EBV, CMV, hepatitisi), pertusis (mali zreli limfociti!), toksoplazmoza, stres, posle splenektomije, pušenje (poliklonska B-limfocitoza)</td><td>—</td></tr></table>',
      ['Gumprechtove senke nastaju jer su ćelije HLL krhke i pucaju pri razvlačenju razmaza (posebno kad stoje u EDTA) – albumin u kapi smanjuje razaranje i olakšava diferencijal.', 'Na skatergramu analizatora: ogroman ali <b>uniforman</b> klaster limfocita niske fluorescencije.'] ],
      key: 'Polimorfni reaktivni → virus. Monomorfni mali + senke + jedan laki lanac → HLL.' },
    { k: 't', h: 'Kriterijum i imunofenotip', b: [
      ['<b>HLL</b>: ≥ <b>5 × 10⁹/L monoklonskih B-limfocita</b> u krvi najmanje 3 meseca, uz tipičan imunofenotip. Ispod toga, bez uvećanih čvorova, organa ili citopenija → <b>monoklonska B-limfocitoza (MBL)</b> – praćenje (u HLL koja zahteva lečenje prelazi ~1–2 % godišnje). Ista bolest bez krvi, u čvorovima = mali limfocitni limfom.', '<b>Tipičan profil</b>: CD19+, <b>CD5+</b> (inače T-marker), <b>CD23+</b>, CD20 <b>slabo</b>, površinski Ig <b>slabo</b> sa restrikcijom kapa ili lambda, CD200+, CD79b slabo. <b>Matutesov skor</b> (CD5+, CD23+, slab sIg, slab CD79b/CD22, FMC7−) 4–5 = HLL; 0–2 = drugi limfom.', '<b>Mantle-ćelijski limfom</b> (agresivan): takođe CD5+, ali <b>CD23−</b>, jak CD20 i sIg, <b>ciklin D1+</b> i t(11;14) – zato se kod CD5+ CD23− uvek radi ciklin D1/FISH. Ćelije su malo krupnije, nepravilnog jedra.', 'Drugi limfomi u krvi: folikularni (CD10+, „urezana” jedra, t(14;18)), marginalne zone (vilozni limfociti), leukemija vlasastih ćelija (pancitopenija, monocitopenija, „dlakave” izrasline, CD11c, CD25, CD103, BRAF V600E), limfoplazmocitni (IgM paraprotein – Valdenstrem). Uvećani, krupniji limfociti i prolimfociti (> 55 % → prolimfocitna leukemija) uvek zahtevaju dodatnu obradu.'] ],
      key: 'HLL = ≥ 5 × 10⁹/L klonskih B; CD5+ CD23+ slab CD20/sIg. CD5+ CD23− → ciklin D1 (mantle).' },
    { k: 't', h: 'Komplikacije i prognoza – šta prati laboratorija', b: [
      ['<b>Autoimunost</b>: klon remeti imunsku regulaciju → <b>autoimuna hemolitička anemija</b> (topla, DAT pozitivan: retikulociti ↑, bilirubin ↑, haptoglobin ↓, sferociti) kod 5–10 %, ređe <b>ITP</b> i aplazija crvene loze. Važno: <b>anemija kod HLL nije uvek infiltracija srži</b> – retikulociti i DAT razlikuju (infiltracija: retikulociti niski; AIHA: visoki).', '<b>Hipogamaglobulinemija</b> (IgG, IgA, IgM ↓ na elektroforezi i kvantitativno) → ponovljene bakterijske infekcije, glavni uzrok smrti. Mali monoklonski pik se nalazi kod dela pacijenata.', '<b>Stadijumi</b> (Rai, Binet): limfocitoza → čvorovi → slezina/jetra → <b>anemija (Hb < 100 g/L) i trombocitopenija (< 100 × 10⁹/L)</b> zbog infiltracije = uznapredovala bolest.', 'Lečenje se ne počinje zbog broja leukocita, već zbog <b>aktivne bolesti</b>: progresivne citopenije, simptomi, brzo rastući čvorovi, <b>vreme udvostručenja limfocita < 6 meseci</b>.', '<b>Prognostički markeri</b> (pre lečenja): <b>del(17p)/mutacija TP53</b> (otpornost na hemoterapiju – ciljani lekovi), <b>nemutirani IGHV</b> (lošije), del(11q), kompleksni kariotip; β2-mikroglobulin ↑.', '<b>Richterova transformacija</b> (~2–10 %): naglo uvećanje jednog čvora, B-simptomi, <b>LDH ↑↑</b>, hiperkalcemija → difuzni krupnoćelijski limfom.', 'Leukostaza kod HLL je retka i pri > 300–400 × 10⁹/L (male ćelije), za razliku od AML.'] ],
      key: 'Anemija kod HLL: retikulociti + DAT (AIHA ili infiltracija). Hipogamaglobulinemija → infekcije. TP53 → izbor leka. LDH ↑↑ → Richter.' },
    { k: 'case', h: 'Slučaj: slučajna limfocitoza', b: 'Muškarac 71 godina, sistematski pregled, bez simptoma, bez uvećanih čvorova.',
      lab: [['Leukociti', '14,2', '× 10⁹/L', '4–10', 'h'], ['Limfociti', '9,6', '× 10⁹/L', '1–4', 'h'], ['Hb / trombociti', '141 / 212', '', '', ''], ['Razmaz', 'mali zreli limfociti, Gumprechtove senke', '', '', 'h'], ['Protočna', 'CD19+ CD5+ CD23+, CD20 slabo, samo kapa', '', '', 'h']],
      qs: [
        { q: 'Dijagnoza i stav?', o: ['HLL, rani stadijum – praćenje bez lečenja', 'HLL – hitna hemoterapija', 'Reaktivna limfocitoza', 'Mantle-ćelijski limfom'], e: 'Limfocitoza ≥ 5 × 10⁹/L klonskih B; bez aktivne bolesti – posmatranje (krvna slika na 3–6 meseci).' },
      ] },
    { k: 'case', h: 'Slučaj: HLL i pad hemoglobina', b: 'Ista bolest, tri godine kasnije. Hemoglobin za mesec pao sa 135 na 84 g/L.',
      lab: [['Hb', '84', 'g/L', '', 'l'], ['Retikulociti', '210', '× 10⁹/L', '25–100', 'h'], ['Bilirubin (indir.)', '46', 'µmol/L', '< 17', 'h'], ['Haptoglobin', '< 0,1', 'g/L', '0,3–2', 'l'], ['DAT', 'IgG +', '', '', 'h'], ['Trombociti', '188', '× 10⁹/L', '', '']],
      qs: [
        { q: 'Uzrok anemije?', o: ['Topla autoimuna hemolitička anemija udružena sa HLL', 'Infiltracija srži', 'Manjak gvožđa', 'Richter'], e: 'Visoki retikulociti isključuju insuficijenciju srži; DAT+.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Gumprechtove senke su artefakt pripreme razmaza, ali tipične za HLL.', true, 'Krhke ćelije.'],
      ['Mantle-ćelijski limfom je obično CD5+ i CD23+.', false, 'CD23−, ciklin D1+.'],
      ['Kod HLL lečenje se počinje čim limfociti pređu 50 × 10⁹/L.', false, 'Zbog aktivne bolesti, ne zbog broja.'],
      ['Restrikcija jednog lakog lanca ukazuje na klonsku populaciju B-ćelija.', true, 'Monoklonalnost.'],
      ['Pertusis može dati izrazitu limfocitozu malim zrelim limfocitima.', true, 'Kod dece.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Leukociti; skatergram; razmaz; hemoliza; elektroforeza; EBV; vežbaonica.', to: ['l_wbc', 'l_scat', 'l_razmaz', 'l_hemol', 'l_elfo', 'l_ebv', 'l_hneovez'] },
    { k: 'sum', pts: ['Reaktivna: polimorfna, prolazna; HLL: monomorfna, trajna, senke.', 'HLL ≥ 5 × 10⁹/L klonskih B; MBL ispod toga.', 'CD5+ CD23+ slab CD20/sIg + jedan laki lanac; CD5+ CD23− → ciklin D1.', 'AIHA i ITP, hipogamaglobulinemija; anemija – retikulociti + DAT.', 'TP53, IGHV; Richter – LDH ↑↑.'] },
  ],
  test: [
    { q: 'CD19+ CD5+ CD23− jak CD20, ciklin D1+:', o: ['Mantle-ćelijski limfom', 'HLL', 'Folikularni limfom', 'Vlasasta ćelija'], e: 't(11;14).' },
    { q: 'Klonski B-limfociti 2,1 × 10⁹/L, bez čvorova i citopenija:', o: ['Monoklonska B-limfocitoza', 'HLL stadijum A', 'Normalno', 'Akutna leukemija'], e: '< 5 × 10⁹/L.' },
    { q: 'Marker koji najviše menja izbor terapije kod HLL:', o: ['del(17p) / mutacija TP53', 'CD23', 'Broj leukocita', 'Feritin'], e: 'Otpornost na hemoterapiju.' },
  ],
});

/* ================= 3. HML I Ph-NEGATIVNE MPN ================= */
addLesson({
  id: 'l_mpn', m: 'hem', ic: '🧬', min: 26,
  t: 'HML i mijeloproliferativne neoplazme: BCR::ABL1, JAK2, CALR, MPL',
  d: 'Mehanizam (stalno uključena signalizacija), hronična mijeloidna leukemija – krvna slika („mijelocitni pik”, bazofilija), Filadelfija hromozom, faze, praćenje BCR::ABL1 na internacionalnoj skali i molekularni odgovor; policitemija vera (Hb/Hct, JAK2 V617F i egzon 12, EPO), sekundarne eritrocitoze; esencijalna trombocitemija (JAK2/CALR/MPL, isključiti reaktivnu, stečeni von Vilebrand); primarna mijelofibroza (leukoeritroblastoza, suzaste ćelije, LDH); laboratorijske zamke (pseudohiperkalijemija, „lažna” normalnost Hb uz manjak gvožđa)',
  uvod: 'Mijeloproliferativne neoplazme su bolesti u kojima klon <b>sazreva normalno, ali ne zna da stane</b>. Uzrok je gotovo uvek ista logika: mutacija drži signalni put „uključenim” i bez hormona koji inače reguliše proizvodnju. Kod HML to je fuzioni gen <b>BCR::ABL1</b>, kod ostalih – mutacije <b>JAK2, CALR ili MPL</b>. Zato je laboratorijska dijagnoza danas spoj krvne slike i molekularnog testa.',
  pre: ['l_kks', 'l_wbc', 'l_plt'],
  cilj: ['objasniš mehanizam MPN', 'prepoznaš krvnu sliku HML i razlikuješ je od leukemoidne reakcije', 'protumačiš BCR::ABL1 IS i molekularni odgovor', 'postaviš algoritam za eritrocitozu i trombocitozu', 'prepoznaš mijelofibrozu i laboratorijske zamke'],
  rel: ['l_wbc', 'l_plt', 'l_scat', 'l_razmaz', 'l_fe', 'l_kal', 'l_hneovez'],
  steps: [
    { k: 't', h: 'HML: Filadelfija hromozom', b: [
      ['Recipročna translokacija <b>t(9;22)</b> spaja gen <b>BCR</b> (hromozom 22) i <b>ABL1</b> (hromozom 9). Skraćeni hromozom 22 je <b>Filadelfija (Ph) hromozom</b>. Fuzioni protein (p210) je tirozin-kinaza koja je <b>stalno aktivna</b> → granulociti se dele bez kontrole, ali sazrevaju.', '<b>Inhibitori tirozin-kinaze</b> (imatinib, nilotinib, dasatinib…) zatvaraju ATP mesto na kinazi – prvi ciljani lek u onkologiji; preživljavanje danas skoro kao u opštoj populaciji.', '<b>Dokaz</b>: RT-PCR (kvalitativno – tip transkripta; kvantitativno – praćenje), FISH, kariotip (vidi i dodatne hromozomske promene).'] ],
      v: SVG_PH,
      key: 't(9;22) → BCR::ABL1 → kinaza stalno uključena → imatinib.' },
    { k: 't', h: 'HML u krvnoj slici', b: [
      ['<b>Leukocitoza</b> (često 50–200 × 10⁹/L) sa <b>svim stadijumima</b> granulocitne loze – mijelociti i segmentirani u najvećem broju („<b>mijelocitni pik</b>”), malo blasta (< 10 % u hroničnoj fazi).', '<b>Bazofilija</b> (apsolutno povećani bazofili) – vrlo karakteristična, često i eozinofilija. Trombociti normalni ili <b>visoki</b>; blaga normocitna anemija. Splenomegalija.', '<b>Razlika od leukemoidne reakcije</b> (infekcija, upala): kod reakcije – toksične granulacije, Döhle telašca, CRP ↑, <b>bez bazofilije</b>, rešava se lečenjem uzroka; skor alkalne fosfataze leukocita (stari test) kod HML nizak.', 'Faze: <b>hronična</b> (većina dijagnoza) → <b>blastna</b> (≥ 20 % blasta – mijeloidna ~70 % ili limfoidna ~30 %). Prelazak najavljuju rast blasta i bazofila, pad trombocita, nove hromozomske promene. (Nova WHO podela više ne ističe zasebnu „ubrzanu” fazu, ali se ti znaci i dalje prate kao visok rizik.)', '<b>Pseudohiperkalijemija i pseudohipoglikemija</b> – kao kod akutnih leukemija (mnogo ćelija u epruveti). Mokraćna kiselina i LDH ↑. Laboratorijski vitamin B12 je često vrlo visok (transkobalamin iz granulocita).'] ],
      key: 'Leukocitoza sa svim stadijumima, mijelocitni pik, bazofilija, splenomegalija → BCR::ABL1.' },
    { k: 't', h: 'Praćenje: BCR::ABL1 na internacionalnoj skali', b: [
      ['Kvantitativni RT-qPCR meri odnos BCR::ABL1 / kontrolni gen; laboratorija ga množi svojim <b>konverzionim faktorom</b> da bi rezultat bio na <b>internacionalnoj skali (IS)</b>, gde je 100 % = standardizovani početni nivo. Bez IS rezultati različitih laboratorija nisu uporedivi.', '<b>Ciljevi</b> (orijentaciono, prema evropskim preporukama): ≤ <b>10 %</b> posle 3 meseca, ≤ <b>1 %</b> posle 6 meseci, ≤ <b>0,1 %</b> posle 12 meseci = <b>veliki molekularni odgovor (MMR)</b>. Duboki odgovor MR4 (≤ 0,01 %), MR4,5 (≤ 0,0032 %).', 'Neuspeh (npr. > 10 % posle 6 meseci, > 1 % posle 12 meseci, ili gubitak MMR) → proveriti <b>uzimanje leka</b> (najčešći razlog!), interakcije, zatim <b>mutacije kinaznog domena ABL1</b> (npr. T315I) → promena leka.', 'Pacijenti sa stabilnim dubokim odgovorom (MR4 ≥ 2 godine) mogu pod strogim praćenjem pokušati <b>prekid lečenja</b> – zato kvalitet i osetljivost testa direktno utiču na terapiju.', 'Logaritamska skala: svaki pad od 1 log = 10 puta manje leukemijskih ćelija.'] ],
      v: F_MR,
      key: 'IS: 10 % (3 m), 1 % (6 m), 0,1 % = MMR (12 m). Neuspeh → prvo adherenca, pa mutacije ABL1.' },
    { k: 't', h: 'Policitemija vera i druge eritrocitoze', b: [
      ['<b>Eritrocitoza</b>: Hb > <b>165 g/L</b> (muškarci) / > <b>160 g/L</b> (žene) ili hematokrit > 0,49 / 0,48 (WHO). Prvo potvrditi (ponoviti, isključiti dehidraciju, diuretike = relativna eritrocitoza).', '<b>Policitemija vera (PV)</b>: <b>JAK2 V617F</b> kod ~95–97 %, ostali – mutacije <b>egzona 12 JAK2</b>. Klon je preosetljiv na EPO → <b>EPO u serumu nizak ili nizak-normalan</b>. Često i leukocitoza i trombocitoza (panmijeloza), splenomegalija, svrab posle tuširanja, eritromelalgija, tromboze (Bad-Kjari, portna vena – kod mladih uvek misliti na MPN).', '<b>Sekundarne eritrocitoze</b> (EPO normalan ili visok): hronična hipoksija (HOBP, apneja u snu, pušenje – karboksihemoglobin, visina), tumori koji luče EPO (bubreg, jetra, hemangioblastom, mioma materice), posle transplantacije bubrega, <b>testosteron i anabolici</b>, SGLT2 inhibitori; nasledne (hemoglobin visokog afiniteta – nizak P50, mutacije EPO receptora, VHL/HIF puta).', '<b>Manjak gvožđa „maskira” PV</b>: zbog venesekcija ili krvarenja Hb može biti normalan, a MCV nizak i eritrociti visoki – tada PV liči na talasemijsko nosilaštvo; JAK2 rešava dilemu.', 'Lečenje: venesekcije do <b>Hct < 0,45</b>, aspirin, citoredukcija kod visokog rizika – laboratorija prati Hct, feritin (ciljno nizak!) i krvnu sliku.'] ],
      key: 'Eritrocitoza + JAK2 + nizak EPO = PV. Normalan/visok EPO → sekundarna (hipoksija, tumor, testosteron).' },
    { k: 't', h: 'Esencijalna trombocitemija i mijelofibroza', b: [
      ['<b>Esencijalna trombocitemija (ET)</b>: trajno <b>trombociti ≥ 450 × 10⁹/L</b>, mutacija <b>JAK2</b> (~55–60 %), <b>CALR</b> (~25–30 %), <b>MPL</b> (~3–5 %), ostali „trostruko negativni”. Pre testiranja – <b>isključiti reaktivnu trombocitozu</b> (manjak gvožđa, upala – CRP, krvarenje, malignom, posle splenektomije) i HML (BCR::ABL1 – HML može da počne trombocitozom!).', 'Komplikacije: tromboze (arterijske i venske), ali i <b>krvarenje</b> kod vrlo visokih trombocita (> 1000–1500 × 10⁹/L): trombociti adsorbuju i razgrađuju velike multimere vWF → <b>stečeni von Vilebrandov sindrom</b> (aktivnost vWF ↓, odnos aktivnost/antigen < 0,7) – proveriti pre operacije ili aspirina.', 'Laboratorijske zamke trombocitoze: <b>pseudohiperkalijemija</b> u serumu (kalijum iz trombocita pri zgrušavanju) – meriti u plazmi; lažno visoka LDH i fosfat.', '<b>Primarna mijelofibroza (PMF)</b>: klonski megakariociti luče faktore rasta → <b>fibroza srži</b>; hematopoeza se seli u slezinu i jetru (<b>ogromna slezina</b>). Krvna slika: anemija, leukociti i trombociti promenljivi; <b>leukoeritroblastoza</b> (eritroblasti + nezreli granulociti u krvi) i <b>suzasti eritrociti (dakrociti)</b>; LDH ↑, mokraćna kiselina ↑. Punkcija srži je često „<b>suva</b>” (dry tap) – potrebna biopsija sa bojenjem retikulina. Iste mutacije (JAK2/CALR/MPL). PV i ET mogu da pređu u sekundarnu mijelofibrozu, a sve MPN u AML.'] ],
      key: 'ET: PLT ≥ 450 trajno, JAK2/CALR/MPL, isključiti reaktivnu i HML; PLT > 1000 → stečeni vWB. PMF: leukoeritroblastoza + dakrociti + velika slezina.' },
    { k: 'case', h: 'Slučaj: leukociti 148', b: 'Žena 52 godine, osećaj punoće u stomaku, noćno znojenje. Slezina palpabilna 8 cm ispod rebarnog luka.',
      lab: [['Leukociti', '148', '× 10⁹/L', '4–10', 'h'], ['Diferencijal', 'segm. 45 %, mijelociti 22 %, metamijelociti 10 %, bazofili 8 %, eozinofili 4 %, blasti 2 %', '', '', 'h'], ['Hb', '108', 'g/L', '120–150', 'l'], ['Trombociti', '612', '× 10⁹/L', '150–400', 'h'], ['CRP', '6', 'mg/L', '< 5', ''], ['K (serum)', '6,1', 'mmol/L', '', 'h']],
      qs: [
        { q: 'Najverovatnija dijagnoza i potvrda?', o: ['HML u hroničnoj fazi – BCR::ABL1 (PCR/FISH)', 'Leukemoidna reakcija', 'AML', 'HLL'], e: 'Svi stadijumi, mijelocitni pik, bazofilija, splenomegalija, nizak CRP.' },
        { q: 'Kalijum 6,1?', o: ['Verovatno pseudohiperkalijemija – meriti u heparinskoj plazmi', 'Hitno lečiti hiperkalijemiju', 'Bubrežna insuficijencija', 'Hipoaldosteronizam'], e: 'Leukocitoza i trombocitoza.' },
      ] },
    { k: 'case', h: 'Slučaj: hemoglobin 182', b: 'Muškarac 49 godina, glavobolja, svrab posle tuširanja, crvenilo lica. Nepušač.',
      lab: [['Hb', '182', 'g/L', '130–170', 'h'], ['Hct', '0,56', '', '0,40–0,50', 'h'], ['Leukociti / trombociti', '12,8 / 520', '× 10⁹/L', '', 'h'], ['EPO', '1,8', 'IU/L', '4–24', 'l'], ['Feritin', '14', 'µg/L', '30–400', 'l'], ['JAK2 V617F', 'pozitivan (38 %)', '', '', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Policitemija vera', 'Sekundarna eritrocitoza', 'Relativna eritrocitoza', 'HML'], e: 'JAK2 + nizak EPO + panmijeloza; nizak feritin je čest (gvožđe „potrošeno” na eritrocite).' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Bazofilija uz leukocitozu govori za HML.', true, 'Retka u reakcijama.'],
      ['BCR::ABL1 bez internacionalne skale može se direktno porediti između laboratorija.', false, 'Treba konverzioni faktor.'],
      ['Visok EPO uz eritrocitozu govori za policitemiju veru.', false, 'Za sekundarnu.'],
      ['Kod trombocita 1500 × 10⁹/L moguć je stečeni von Vilebrandov sindrom.', true, 'Gubitak velikih multimera.'],
      ['Suzasti eritrociti i eritroblasti u krvi uz veliku slezinu ukazuju na mijelofibrozu.', true, 'Leukoeritroblastoza.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Leukociti; trombociti; skatergram; razmaz; gvožđe; kalijum; vežbaonica.', to: ['l_wbc', 'l_plt', 'l_scat', 'l_razmaz', 'l_fe', 'l_kal', 'l_hneovez'] },
    { k: 'sum', pts: ['MPN: klon sazreva, ali ne staje; BCR::ABL1 ili JAK2/CALR/MPL.', 'HML: svi stadijumi, mijelocitni pik, bazofilija; praćenje BCR::ABL1 IS (MMR ≤ 0,1 %).', 'PV: eritrocitoza + JAK2 + nizak EPO; sekundarne – EPO normalan/visok.', 'ET: PLT ≥ 450, isključiti reaktivnu i HML; stečeni vWB kod PLT > 1000.', 'PMF: leukoeritroblastoza, dakrociti, slezina, LDH; pseudohiperkalijemija kod MPN.'] },
  ],
  test: [
    { q: 'BCR::ABL1 IS 0,08 % posle 12 meseci:', o: ['Veliki molekularni odgovor – nastaviti', 'Neuspeh', 'Blastna kriza', 'Treba prekinuti lek odmah'], e: '≤ 0,1 %.' },
    { q: 'Trombociti 620, feritin 6 µg/L, CRP normalan:', o: ['Prvo nadoknaditi gvožđe i ponoviti', 'JAK2 odmah, ET sigurna', 'HML', 'PMF'], e: 'Reaktivna trombocitoza kod manjka gvožđa.' },
    { q: 'Eritrocitoza, JAK2 negativan, EPO visok, pušač sa apnejom u snu:', o: ['Sekundarna eritrocitoza (hipoksija)', 'PV', 'ET', 'HML'], e: 'EPO odgovor na hipoksiju.' },
  ],
});

/* ================= 4. MDS ================= */
addLesson({
  id: 'l_mds', m: 'hem', ic: '🧩', min: 20,
  t: 'Mijelodisplazni sindromi: kada je srž puna, a krv prazna',
  d: 'Mehanizam neefikasne hematopoeze, ko se ispituje (starija osoba, neobjašnjena makrocitoza i citopenije), šta prvo isključiti (B12, folat, bakar, alkohol, lekovi, HIV, hepatitisi), znaci displazije u krvi (pseudo-Pelger, hipogranularni neutrofili, džinovski trombociti), srž (prstenasti sideroblasti, blasti < 20 %), genetika (del(5q), SF3B1, TP53), IPSS-R, CHIP i CCUS, HMML (monocitoza)',
  uvod: 'Kod MDS srž je obično <b>bogata ćelijama</b>, ali one sazrevaju nepravilno i <b>umiru još u srži</b> (apoptoza) – to je <b>neefikasna hematopoeza</b>. Rezultat su citopenije u krvi, često sa <b>makrocitozom</b>, i rizik prelaska u AML. Najčešće se otkriva kod starije osobe sa anemijom koja „ne odgovara” ni na gvožđe ni na B12.',
  pre: ['l_anem', 'l_razmaz', 'l_akut'],
  cilj: ['prepoznaš kliničko-laboratorijski profil sumnje na MDS', 'nabrojiš stanja koja liče na MDS i moraju se isključiti', 'prepoznaš displaziju na razmazu', 'razumeš ulogu blasta, genetike i IPSS-R', 'razlikuješ CHIP i CCUS od MDS i prepoznaš HMML'],
  rel: ['l_anem', 'l_razmaz', 'l_wbc', 'l_plt', 'l_akut', 'l_hneovez'],
  steps: [
    { k: 't', h: 'Kada misliti na MDS i šta prvo isključiti', b: [
      ['Tipično: <b>> 65–70 godina</b>, makrocitna ili normocitna anemija sa <b>niskim retikulocitima</b>, sa ili bez neutropenije i trombocitopenije, trajno (> 4–6 meseci). Hepatosplenomegalija nije tipična. Rizik: ranija hemoterapija/zračenje (sekundarni MDS), pušenje, benzen; kod mladih – nasledni sindromi (Fanconi, telomeropatije, GATA2).', '<b>Pre nego što se posumnja na MDS</b>, isključiti uzroke displazije i citopenije koji se leče:', ['<b>vitamin B12 i folat</b> (megaloblastna anemija daje gotovo iste promene – hipersegmentacija, makrocitoza, displazija eritroblasta);', '<b>bakar</b> (manjak posle barijatrijske operacije ili zbog viška cinka) – anemija, neutropenija, vakuole u prekursorima, prstenasti sideroblasti;', '<b>alkohol</b>, bolest jetre, hipotireoza;', '<b>lekovi</b>: metotreksat, azatioprin, mikofenolat, valproat, linezolid, hidroksiurea, antiretrovirusni;', '<b>virusi</b>: HIV, hepatitisi B i C, parvovirus B19; autoimune bolesti; nedavna infekcija ili G-CSF (prolazne promene).'], 'Samo kada je sve to isključeno i citopenija traje – punkcija i biopsija srži sa citogenetikom i molekularnom analizom.'] ],
      key: 'Starija osoba + makrocitoza + citopenije + niski retikulociti → isključi B12, folat, bakar, alkohol, lekove, viruse → srž.' },
    { k: 't', h: 'Displazija u krvi i srži', b: [
      '<table class="mini"><tr><th>Loza</th><th>Krv</th><th>Srž</th></tr><tr><td>Eritroidna</td><td>makrocitoza, anizopoikilocitoza, bazofilne punktacije, dvojna populacija (RDW ↑)</td><td>višejedarni eritroblasti, pupljenje jedra, megaloblastoidne promene, <b>prstenasti sideroblasti</b> (gvožđe u mitohondrijama oko jedra – Perlsovo bojenje)</td></tr><tr><td>Granulocitna</td><td><b>pseudo-Pelger-Huët</b> (dvorežnjevito ili okruglo jedro u zrelom neutrofilu), <b>hipogranularni</b> neutrofili (bleda citoplazma – analizator ih može svrstati u pogrešan klaster), hipersegmentacija</td><td>iste promene u prekursorima, blasti</td></tr><tr><td>Megakariocitna</td><td><b>džinovski</b> ili hipogranularni trombociti</td><td>mikromegakariociti, odvojena jedra</td></tr></table>',
      ['Displazija se smatra značajnom kada zahvata ≥ <b>10 %</b> ćelija jedne loze. <b>Blasti</b> u srži: < 5 % (niži rizik), 5–19 % (višak blasta, viši rizik), ≥ 20 % = AML.', '<b>Genetika</b>: izolovana <b>del(5q)</b> – žene, makrocitna anemija, <b>normalni ili visoki trombociti</b>, dobar odgovor na lenalidomid; <b>SF3B1</b> mutacija – prstenasti sideroblasti, blaži tok; <b>TP53</b> i kompleksni kariotip – vrlo loša prognoza; −7, trisomija 8 i druge.', '<b>IPSS-R</b> (i molekularni IPSS-M) boduje: % blasta, kariotip, dubinu citopenija (Hb, ANC, trombociti) → odluka o praćenju/transfuzijama ili intenzivnom lečenju (azacitidin, transplantacija).', 'Transfuzijska zavisnost → <b>preopterećenje gvožđem</b> (feritin raste za ~1000 µg/L na 20 jedinica) – helacija kod nižeg rizika.'] ],
      key: 'Pseudo-Pelger, hipogranulacija, džinovski trombociti; prstenasti sideroblasti; blasti < 20 %; del(5q), SF3B1 povoljno; TP53 loše.' },
    { k: 't', h: 'CHIP, CCUS i HMML', b: [
      ['Sa godinama krvotvorne ćelije stiču mutacije (<b>DNMT3A, TET2, ASXL1</b>…). Ako je mutirani klon ≥ 2 % alela, a <b>krvna slika normalna</b> → <b>CHIP</b> (klonska hematopoeza neodređenog potencijala): ~10 % ljudi > 70 godina; rizik leukemije ~0,5–1 % godišnje, ali i <b>veći kardiovaskularni rizik</b> (upalni klonovi).', 'Klon + neobjašnjena <b>citopenija</b>, ali bez dovoljno displazije i blasta za MDS → <b>CCUS</b> – viši rizik od CHIP, praćenje krvne slike.', 'Značaj za laboratoriju: genetski nalaz bez citopenije <b>nije MDS</b>; krvna slika je ono što razlikuje kategorije.', '<b>Hronična mijelomonocitna leukemija (HMML)</b> – granica MDS i MPN: trajna <b>monocitoza ≥ 0,5 × 10⁹/L i ≥ 10 % leukocita</b>, displazija, blasti < 20 %, BCR::ABL1 negativan. Isključiti reaktivnu monocitozu (tuberkuloza, endokarditis, oporavak srži, autoimune bolesti). Često splenomegalija, mutacije TET2, SRSF2, ASXL1.'] ],
      key: 'CHIP = klon + normalna krvna slika; CCUS = klon + citopenija; MDS = + displazija. HMML: monocitoza ≥ 0,5 i ≥ 10 %.' },
    { k: 'case', h: 'Slučaj: makrocitoza koja ne prolazi', b: 'Muškarac 76 godina, umor. Pre godinu dana MCV 101, B12 i folat tada normalni; dobio B12 bez efekta.',
      lab: [['Hb', '94', 'g/L', '130–170', 'l'], ['MCV', '106', 'fL', '80–100', 'h'], ['Retikulociti', '28', '× 10⁹/L', '25–100', 'l'], ['Neutrofili', '1,1', '× 10⁹/L', '2–7', 'l'], ['Trombociti', '96', '× 10⁹/L', '150–400', 'l'], ['B12 / folat / TSH / bakar', 'normalni', '', '', ''], ['Razmaz', 'pseudo-Pelger neutrofili, hipogranularni, džinovski trombociti', '', '', 'h']],
      qs: [
        { q: 'Sledeći korak?', o: ['Punkcija i biopsija srži sa citogenetikom i molekularnim testom – sumnja na MDS', 'Još B12', 'Gvožđe', 'Ponoviti za 5 godina'], e: 'Trolinijska citopenija sa displazijom, reverzibilni uzroci isključeni.' },
        { q: 'U srži 3 % blasta, del(5q) izolovano – ali trombociti su niski. Koja tvrdnja je tačna?', o: ['Del(5q) je povoljna promena, ali kod MDS del(5q) trombociti su obično normalni ili visoki – nalaz traži celu sliku', 'Del(5q) znači AML', 'Del(5q) je uvek loša prognoza', 'Genetika nije bitna'], e: 'Sindrom 5q− klasično ima trombocitozu; ovde verovatno dodatne promene.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod MDS srž je najčešće hipocelularna.', false, 'Obično hipercelularna – neefikasna hematopoeza.'],
      ['Manjak bakra može da imitira MDS.', true, 'Anemija, neutropenija, sideroblasti.'],
      ['CHIP podrazumeva citopeniju.', false, 'Normalna krvna slika.'],
      ['≥ 20 % blasta u srži znači AML, a ne MDS.', true, 'Granica.'],
      ['Monocitoza ≥ 0,5 × 10⁹/L i ≥ 10 % uz displaziju upućuje na HMML.', true, 'MDS/MPN.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Pristup anemiji; razmaz; leukociti; trombociti; akutne leukemije; vežbaonica.', to: ['l_anem', 'l_razmaz', 'l_wbc', 'l_plt', 'l_akut', 'l_hneovez'] },
    { k: 'sum', pts: ['MDS: neefikasna hematopoeza – srž puna, krv prazna, makrocitoza, niski retikulociti.', 'Prvo isključiti B12, folat, bakar, alkohol, lekove, viruse.', 'Displazija ≥ 10 %; blasti < 20 %; prstenasti sideroblasti.', 'del(5q), SF3B1 povoljno; TP53 loše; IPSS-R/M.', 'CHIP (bez citopenije), CCUS (sa citopenijom), HMML (monocitoza).'] },
  ],
  test: [
    { q: 'Najvažniji reverzibilni uzrok sličan MDS-u:', o: ['Manjak B12/folata', 'HLL', 'PV', 'ET'], e: 'Megaloblastna anemija.' },
    { q: 'Neutrofil sa dvorežnjevitim jedrom „kao naočare” i bledom citoplazmom kod starije osobe sa citopenijama:', o: ['Pseudo-Pelger i hipogranulacija – displazija', 'Normalan neutrofil', 'Toksična granulacija', 'Blast'], e: 'Dysgranulopoeza.' },
  ],
});

/* ================= 5. VEŽBAONICA ================= */
addLesson({
  id: 'l_hneovez', m: 'hem', ic: '🧩', min: 20,
  t: 'Vežbaonica: hematološke neoplazme u krvnoj slici',
  d: '12 nalaza – blasti i zastavice, APL, leukemoidna reakcija ili HML, HLL i mantle, reaktivna limfocitoza, PV i sekundarna eritrocitoza, ET i reaktivna trombocitoza, mijelofibroza, MDS i megaloblastna anemija, HMML, praćenje HML, lažni kalijum',
  uvod: 'Za svaki nalaz: <b>1)</b> koja loza je promenjena i da li su ćelije zrele; <b>2)</b> da li postoji reaktivni uzrok; <b>3)</b> koji jedan test potvrđuje sumnju.',
  pre: ['l_akut', 'l_hll', 'l_mpn', 'l_mds'],
  cilj: ['prepoznaš obrasce hematoloških neoplazmi i izabereš potvrdni test'],
  rel: ['l_akut', 'l_hll', 'l_mpn', 'l_mds', 'l_wbc', 'l_scatvez', 'l_razvez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Leukociti', '38', '4–10', 'h'], ['Blasti', '62 %', '0', 'h'], ['Hb', '78 g/L', '', 'l'], ['Trombociti', '18', '150–400', 'l'], ['Auerovi štapići', 'prisutni', '', '']]) + 'Najverovatnije?', o: ['AML', 'ALL', 'HLL', 'HML'], e: 'Auer = mijeloidno; potvrda protočnom citometrijom i genetikom.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['Leukociti', '2,1', '4–10', 'l'], ['Trombociti', '34', '150–400', 'l'], ['Fibrinogen', '0,9 g/L', '2–4', 'l'], ['D-dimer', '18 mg/L', '< 0,5', 'h'], ['Razmaz', 'hipergranularni promijelociti', '', '']]) + 'Prvi korak?', o: ['ATRA odmah + nadoknada fibrinogena i trombocita', 'Čekati PML::RARA', 'Heparin', 'Vitamin K'], e: 'APL.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['Leukociti', '42', '4–10', 'h'], ['Neutrofili', '36 (toksične granulacije)', '', 'h'], ['Metamijelociti', '4 %', '', ''], ['Bazofili', '0,05', '< 0,1', ''], ['CRP', '214 mg/L', '< 5', 'h']]) + 'Tumačenje?', o: ['Leukemoidna reakcija (teška infekcija)', 'HML', 'AML', 'PV'], e: 'Toksične promene, CRP, bez bazofilije.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['Leukociti', '96', '4–10', 'h'], ['Mijelociti + metamijelociti', '30 %', '', 'h'], ['Bazofili', '5,8', '< 0,1', 'h'], ['Blasti', '3 %', '', ''], ['CRP', '4 mg/L', '< 5', '']]) + 'Potvrdni test?', o: ['BCR::ABL1', 'JAK2', 'Ciklin D1', 'DAT'], e: 'HML.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['Limfociti', '22', '1–4', 'h'], ['Razmaz', 'mali zreli, senke', '', ''], ['Protočna', 'CD5+ CD23+ CD20 slabo, lambda', '', '']]) + 'Dijagnoza?', o: ['HLL', 'Mantle-ćelijski limfom', 'Reaktivna limfocitoza', 'ALL'], e: 'Tipičan imunofenotip.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['Limfociti', '8,4', '1–4', 'h'], ['Razmaz', 'krupni limfociti sa obilnom plavom citoplazmom', '', ''], ['Uzrast', '19 godina, angina, čvorovi', '', '']]) + 'Tumačenje?', o: ['Reaktivna limfocitoza – infektivna mononukleoza (EBV serologija)', 'HLL', 'ALL', 'Limfom'], e: 'Polimorfni reaktivni limfociti.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['Hb', '176 g/L', '130–170', 'h'], ['Hct', '0,53', '', 'h'], ['EPO', '32 IU/L', '4–24', 'h'], ['JAK2 V617F', 'negativan', '', ''], ['Terapija', 'testosteron', '', '']]) + 'Tumačenje?', o: ['Sekundarna eritrocitoza (testosteron)', 'PV', 'ET', 'Hemohromatoza'], e: 'EPO nije nizak, JAK2 negativan.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['Trombociti', '890 (stalno 9 meseci)', '150–400', 'h'], ['Feritin', '96 µg/L', '', ''], ['CRP', 'normalan', '', ''], ['BCR::ABL1', 'negativan', '', ''], ['CALR', 'mutacija tip 1', '', 'h']]) + 'Dijagnoza?', o: ['Esencijalna trombocitemija', 'Reaktivna trombocitoza', 'HML', 'PV'], e: 'Klonski marker, reaktivni uzroci isključeni.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['Hb', '86 g/L', '', 'l'], ['Razmaz', 'suzasti eritrociti, eritroblasti, mijelociti', '', ''], ['LDH', '980 U/L', '< 250', 'h'], ['Slezina', '20 cm', '', ''], ['Punkcija srži', 'suva', '', '']]) + 'Najverovatnije?', o: ['Primarna mijelofibroza', 'MDS', 'HLL', 'Manjak gvožđa'], e: 'Leukoeritroblastoza + dakrociti + splenomegalija.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['Hb', '102 g/L', '', 'l'], ['MCV', '112 fL', '80–100', 'h'], ['B12', '68 pmol/L', '> 150', 'l'], ['Razmaz', 'hipersegmentirani neutrofili', '', ''], ['Retikulociti', 'niski', '', 'l']]) + 'Tumačenje?', o: ['Megaloblastna anemija – nadoknaditi B12 pre bilo kakve sumnje na MDS', 'MDS', 'AML', 'PMF'], e: 'Reverzibilni uzrok.' },
    { k: 'q', h: 'Nalaz 11', q: LT([['Leukociti', '15,2', '4–10', 'h'], ['Monociti', '3,4 (22 %)', '< 0,8', 'h'], ['Trajanje', '> 6 meseci', '', ''], ['Razmaz', 'hipogranularni neutrofili', '', ''], ['BCR::ABL1', 'negativan', '', '']]) + 'Na šta upućuje?', o: ['HMML', 'HML', 'Infekcija', 'HLL'], e: 'Monocitoza ≥ 0,5 i ≥ 10 % + displazija.' },
    { k: 'q', h: 'Nalaz 12', q: LT([['HML na imatinibu', '12. mesec', '', ''], ['BCR::ABL1 IS', '2,6 %', '≤ 0,1 %', 'h'], ['Podizanje recepata', 'neredovno', '', '']]) + 'Prvi korak?', o: ['Proveriti uzimanje leka; zatim mutacije ABL1', 'Odmah transplantacija', 'Prekinuti lek', 'Ništa – odličan odgovor'], e: 'Neuspeh – adherenca je najčešći razlog.' },
    { k: 'sum', pts: ['Blasti + Auer → AML; promijelociti + DIK → APL (ATRA odmah).', 'Svi stadijumi + bazofilija → BCR::ABL1; toksične promene + CRP → reakcija.', 'Monomorfni mali limfociti, CD5+ CD23+ → HLL; polimorfni → virus.', 'Eritrocitoza: JAK2 + nizak EPO → PV; trombocitoza: isključi gvožđe i upalu.', 'Makrocitoza i citopenije: prvo B12/folat; monocitoza + displazija → HMML.'] },
  ],
  test: [
    { q: 'Leukociti 120, sve faze granulocita, bazofilija, CRP normalan:', o: ['HML', 'Leukemoidna reakcija', 'HLL', 'MDS'], e: 'BCR::ABL1.' },
    { q: 'Trombocitoza + nizak feritin:', o: ['Najčešće reaktivna – nadoknada gvožđa', 'ET', 'PMF', 'HML'], e: 'Ponoviti posle nadoknade.' },
  ],
});

(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id); if (i < 0 || LES.findIndex((l) => l.id === after) < 0) return; const [x] = LES.splice(i, 1); LES.splice(LES.findIndex((l) => l.id === after) + 1, 0, x); };
  mv('l_akut', 'l_razvez'); mv('l_hll', 'l_akut'); mv('l_mpn', 'l_hll'); mv('l_mds', 'l_mpn'); mv('l_hneovez', 'l_mds');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_wbc', ['l_akut', 'l_hll', 'l_mpn']); add('l_plt', ['l_mpn']); add('l_anem', ['l_mds']); add('l_razmaz', ['l_akut', 'l_mds']); add('l_razvez', ['l_hneovez']); add('l_elfo', ['l_hll']); add('l_koag', ['l_akut']); add('l_scat', ['l_akut', 'l_hll']);
})();
