/* Vizuelne šeme (krug 7): štitasta, insulinska rezistencija, PCOS, tip dijabetesa, nadbubreg. Krive su šematske. */
'use strict';
SCH.push(
  { id: 'hipotir', name: 'Hipotireoza i Hašimoto – od antitela do terapije', area: 'Endokrinologija', icon: '🦋',
    rel: ['tsh', 'ft4', 'atpo', 'tgat', 'ft3'], pat: [],
    blocks: [
      { type: 'chart', title: 'Prirodni tok Hašimotovog tireoiditisa (šematski)', x: 'godine od pojave antitela', xmax: 20, ticks: [0, 5, 10, 15, 20],
        bands: [{ from: 8, to: 14, label: 'subklinička' }],
        series: [
          { n: 'anti-TPO', p: [[0, 0.55], [3, 0.8], [8, 0.9], [14, 0.85], [20, 0.75]] },
          { n: 'TSH', p: [[0, 0.2], [6, 0.24], [9, 0.4], [12, 0.55], [15, 0.85], [20, 0.95]] },
          { n: 'fT4', p: [[0, 0.6], [8, 0.58], [12, 0.52], [14, 0.4], [16, 0.22], [20, 0.12]] },
        ] },
      { type: 'tree', root: { t: 'TSH povišen', d: 'Prvo ponoviti TSH sa fT4 za 6–12 nedelja (prolazni porast je čest).', c: 'i', labs: ['tsh', 'ft4'], k: [
        { e: 'fT4 nizak', t: 'Manifestna hipotireoza', d: 'Levotiroksin ~1,6 µg/kg (stariji i srčani – 25–50 µg); TSH posle 6–8 nedelja.', c: 'l', labs: ['atpo'] },
        { e: 'fT4 normalan, TSH > 10', t: 'Subklinička – lečiti', d: 'Veći rizik prelaska u manifestnu i kardiovaskularni rizik.', c: 'w' },
        { e: 'fT4 normalan, TSH 4,5–10', t: 'Subklinička – individualno', d: 'Trudnoća ili planiranje → lečiti. Mlađi sa simptomima i anti-TPO+ → probni tretman. Stariji od 65–70 → uglavnom praćenje.', c: 'w', labs: ['atpo'] },
        { e: 'TSH N/↓ uz nizak fT4', t: 'Centralna hipotireoza', d: 'Hipofiza – ostale ose, MR. Doza se vodi po fT4, ne po TSH. Pre levotiroksina isključiti manjak kortizola.', c: 'h', labs: ['kort', 'prl', 'lh'] },
      ] } },
      { type: 'table', title: 'TSH visok uprkos terapiji – šta proveriti', cols: ['Uzrok', 'Mehanizam', 'Rešenje'], rows: [
        ['Kafa, doručak', '↓ apsorpcija', '30–60 min pre jela, samo voda'],
        ['IPP, atrofični gastritis', 'nema kiseline za rastvaranje', 'antitela na parijetalne ćelije, B12'],
        ['Ca, Fe, Mg, antacidi', 'vezuju levotiroksin', 'razmak 4 h'],
        ['Celijakija', 'malapsorpcija', 'tTG-IgA'],
        ['Estrogeni, trudnoća', '↑ TBG', 'veća doza'],
        ['Karbamazepin, rifampicin', '↑ razgradnja', 'veća doza, kontrola'],
      ] },
      { type: 'note', t: 'TSH se meri 6–8 nedelja posle svake promene doze (poluživot T4 ~7 dana, stabilno stanje posle ~5 poluživota). Biotin pre uzorkovanja prekinuti 2–7 dana.' },
    ],
    src: ['Pearce SH i sar. 2013 ETA Guideline: Management of Subclinical Hypothyroidism. Eur Thyroid J 2013;2:215–28.', 'Jonklaas J i sar. Guidelines for the Treatment of Hypothyroidism (ATA). Thyroid 2014;24:1670–751.', 'Stott DJ i sar. Thyroid Hormone Therapy for Older Adults with Subclinical Hypothyroidism (TRUST). N Engl J Med 2017;376:2534–44.', 'Chaker L i sar. Hypothyroidism. Lancet 2017;390:1550–62.'] },

  { id: 'grejvs', name: 'Tireotoksikoza – uzrok i praćenje lečenja', area: 'Endokrinologija', icon: '🔥',
    rel: ['tsh', 'ft4', 'ft3', 'trab', 'tgb'], pat: [],
    blocks: [
      { type: 'tree', root: { t: 'TSH suprimovan', d: 'Izmeriti fT4 i fT3; isključiti preveliku dozu levotiroksina, biotin, tešku bolest.', c: 'i', labs: ['tsh', 'ft4', 'ft3'], k: [
        { e: 'TRAb +', t: 'Grejvsova bolest', d: 'Difuzna struma, oftalmopatija. Tiamazol 12–18 meseci; krvna slika i enzimi na početku.', c: 'h', labs: ['trab'] },
        { e: 'TRAb −, čvor(ovi)', t: 'Toksični nodus / multinodozna struma', d: 'Scintigrafija: topli čvor, ostatak ugašen. Često T3 tireotoksikoza. Radioaktivni jod ili operacija.', c: 'h' },
        { e: 'TRAb −, bol, CRP ↑', t: 'Subakutni tireoiditis', d: 'Preuzimanje na scintigrafiji skoro nula; NSAIL ili kortikosteroidi, β-blokator. Bez tireostatika.', c: 'w', labs: ['crp'] },
        { e: 'TRAb −, posle porođaja', t: 'Postpartalni tireoiditis', d: 'Prolazno; sledi hipotireozna faza.', c: 'w' },
        { e: 'Tg nizak', t: 'Egzogeni hormon', d: 'Tireoglobulin nizak uz nisko preuzimanje – tablete (namerno ili greškom).', c: 'i', labs: ['tgb'] },
      ] } },
      { type: 'chart', title: 'Grejvs na tiamazolu – zašto TSH kasni (šematski)', x: 'nedelje lečenja', xmax: 40, ticks: [0, 4, 8, 12, 20, 30, 40],
        bands: [{ from: 0, to: 16, label: 'doza po fT4' }],
        series: [
          { n: 'fT4', p: [[0, 0.95], [3, 0.8], [6, 0.5], [10, 0.45], [20, 0.45], [40, 0.45]] },
          { n: 'fT3', p: [[0, 1], [3, 0.85], [6, 0.55], [10, 0.45], [40, 0.45]] },
          { n: 'TSH', p: [[0, 0.02], [12, 0.03], [16, 0.08], [22, 0.3], [30, 0.42], [40, 0.45]] },
          { n: 'TRAb', p: [[0, 0.8], [10, 0.65], [20, 0.45], [30, 0.3], [40, 0.2]] },
        ] },
      { type: 'note', t: 'Tiamazol + temperatura ili grlobolja = odmah prekinuti lek i uraditi krvnu sliku (agranulocitoza). Negativna TRAb pred kraj lečenja – veća šansa za trajnu remisiju.' },
    ],
    src: ['Kahaly GJ i sar. 2018 European Thyroid Association Guideline for the Management of Graves’ Hyperthyroidism. Eur Thyroid J 2018;7:167–86.', 'Ross DS i sar. 2016 ATA Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis. Thyroid 2016;26:1343–421.'] },

  { id: 'insrez', name: 'Insulinska rezistencija – od kompenzacije do dijabetesa', area: 'Endokrinologija', icon: '🍩',
    rel: ['ins', 'homa', 'tyg', 'glu', 'hba1c', 'ogtt', 'tg', 'hdl', 'alt', 'cpep'], pat: [],
    blocks: [
      { type: 'chart', title: 'Prirodni tok ka dijabetesu tipa 2 (šematski)', x: 'godine', xmax: 20, ticks: [0, 5, 10, 15, 20],
        bands: [{ from: 10, to: 15, label: 'predijabetes' }],
        series: [
          { n: 'Insulinska rezistencija', p: [[0, 0.3], [5, 0.55], [10, 0.7], [15, 0.78], [20, 0.82]] },
          { n: 'Insulin (lučenje)', p: [[0, 0.35], [5, 0.65], [9, 0.85], [13, 0.75], [17, 0.5], [20, 0.35]] },
          { n: 'Glukoza posle obroka', p: [[0, 0.25], [8, 0.3], [11, 0.5], [15, 0.75], [20, 0.9]] },
          { n: 'Glukoza našte', p: [[0, 0.22], [10, 0.25], [13, 0.4], [16, 0.65], [20, 0.85]] },
          { n: 'Trigliceridi', p: [[0, 0.3], [5, 0.5], [10, 0.65], [20, 0.75]] },
        ] },
      { type: 'table', title: 'Gde se vidi insulinska rezistencija', cols: ['Organ', 'Nalaz'], rows: [
        ['Jetra', 'TG ↑, ALT ↑ (masna jetra), glukoza našte ↑'],
        ['Masno tkivo', 'slobodne masne kiseline ↑, struk ↑'],
        ['Lipidi', 'HDL ↓, male guste LDL čestice, TG/HDL ↑'],
        ['Jajnik', 'testosteron ↑, SHBG ↓ (PCOS)'],
        ['Bubreg', 'urati ↑, zadržavanje Na (pritisak ↑)'],
        ['Koža', 'acanthosis nigricans, fibromi'],
      ] },
      { type: 'note', t: 'Insulin i HOMA-IR nisu standardizovani – nisu dijagnostički kriterijum. Odluke se donose prema obimu struka, TG, HDL, pritisku, glukozi, HbA1c i OGTT.' },
    ],
    src: ['DeFronzo RA. From the triumvirate to the ominous octet. Diabetes 2009;58:773–95.', 'Alberti KG i sar. Harmonizing the Metabolic Syndrome. Circulation 2009;120:1640–5.', 'ADA. Standards of Care in Diabetes – 2025. Diabetes Care 2025;48(Suppl 1).', 'Lean ME i sar. Primary care-led weight management for remission of type 2 diabetes (DiRECT). Lancet 2018;391:541–51.'] },

  { id: 'pcos', name: 'Hiperandrogenizam i PCOS – pristup', area: 'Endokrinologija', icon: '🌸',
    rel: ['testo', 'shbg', 'fai', 'dheas', 'ohp17', 'amh', 'lh', 'fsh', 'prl', 'tsh', 'bhcg', 'ogtt'], pat: [],
    blocks: [
      { type: 'tree', root: { t: 'Neredovni ciklusi i/ili hirzutizam', d: 'Prvo: β-hCG, TSH, prolaktin; testosteron, SHBG (FAI), DHEA-S; 17-OHP ujutru u folikularnoj fazi. Bez hormonske kontracepcije ≥ 3 meseca.', c: 'i', labs: ['bhcg', 'tsh', 'prl', 'testo', 'shbg', 'fai', 'ohp17'], k: [
        { e: 'testosteron > ~5 nmol/L, brza virilizacija', t: 'Tumor jajnika ili nadbubrega', d: 'DHEA-S vrlo visok → nadbubreg (CT); inače ultrazvuk/MR jajnika.', c: 'h', labs: ['dheas'] },
        { e: '17-OHP > ~6 nmol/L', t: 'Neklasična CAH?', d: 'ACTH test: 17-OHP posle 60 min > ~30 nmol/L potvrđuje; genetika (CYP21A2).', c: 'w', labs: ['ohp17'] },
        { e: 'PRL ili TSH ↑', t: 'Hiperprolaktinemija / hipotireoza', d: 'Lečiti uzrok – ciklusi se često normalizuju.', c: 'w', labs: ['prl', 'tsh'] },
        { e: 'FSH ↑ (> 25, 2×)', t: 'Prevremena insuficijencija jajnika', d: 'AMH vrlo nizak; kariotip, FMR1.', c: 'l', labs: ['fsh', 'amh'] },
        { e: 'LH, FSH, E2 niski', t: 'Hipotalamusna amenoreja', d: 'Gubitak težine, trening, stres. Pazi: AMH može biti visok kao kod PCOS!', c: 'l' },
        { e: 'ostalo isključeno, 2 od 3 kriterijuma', t: 'PCOS', d: 'Oligo/anovulacija + hiperandrogenizam ± policistični jajnici/AMH. Zatim: OGTT, lipidi, pritisak, raspoloženje.', c: 'n', labs: ['ogtt', 'amh'] },
      ] } },
      { type: 'axis', levels: [['Hipotalamus', 'GnRH – brži pulsevi'], ['Hipofiza', 'LH ↑ (u odnosu na FSH)'], ['Jajnik (teka ćelije)', 'androgeni ↑ (LH + insulin)'], ['Folikuli', 'zastoj sazrevanja, anovulacija']], fbFrom: 2, fbTo: [0, 1], fb: 'oslabljena – bez ovulacije nema progesterona koji usporava GnRH pulseve, a androgeni smanjuju osetljivost na njega, pa se krug održava' },
      { type: 'note', t: 'Insulin pojačava dejstvo LH na jajnik i koči SHBG u jetri – zato gubitak 5–10 % težine i metformin smanjuju androgene i mogu vratiti ovulaciju.' },
    ],
    src: ['Teede HJ i sar. Recommendations from the 2023 International Evidence-based Guideline for the Assessment and Management of PCOS. J Clin Endocrinol Metab 2023;108:2447–69.', 'Martin KA i sar. Evaluation and Treatment of Hirsutism in Premenopausal Women: Endocrine Society Guideline. J Clin Endocrinol Metab 2018;103:1233–57.', 'Speiser PW i sar. Congenital Adrenal Hyperplasia Due to 21-Hydroxylase Deficiency: Endocrine Society Guideline. J Clin Endocrinol Metab 2018;103:4043–88.'] },

  { id: 'tipdm', name: 'Tip dijabetesa – antitela i C-peptid', area: 'Endokrinologija', icon: '🧬',
    rel: ['cpep', 'gad', 'ia2', 'iaa', 'znt8', 'hba1c', 'glu', 'ogtt'], pat: [],
    blocks: [
      { type: 'tree', root: { t: 'Novi dijabetes – koji tip?', d: 'Antitela na početku (pre ili ubrzo posle insulina); C-peptid uz glukozu > 4 mmol/L, najbolje posle 3+ godine.', c: 'i', labs: ['gad', 'ia2', 'znt8', 'cpep'], k: [
        { e: 'antitela +', t: 'Autoimunski dijabetes', d: 'Tip 1 (mlađi, brz tok) ili LADA (> 30 god, sporiji). Insulin ranije, izbegavati sulfonilureje; SGLT2 – rizik DKA.', c: 'h', labs: ['gad'], k: [
          { e: 'C-peptid < 0,2 nmol/L', t: 'Apsolutni manjak insulina', d: 'Insulin obavezan, edukacija o ketonima.', c: 'h' },
          { e: 'C-peptid 0,2–0,6', t: 'LADA / rana faza', d: 'Pratiti C-peptid; insulin kada padne.', c: 'w' },
        ] },
        { e: 'antitela −, C-peptid > 0,6', t: 'Tip 2 ili MODY', d: 'Gojaznost, metabolički sindrom → tip 2. Mlad, mršav, porodica u 2–3 generacije → MODY.', c: 'n', k: [
          { e: 'blaga stabilna glukoza 5,5–8, HbA1c 5,8–7,6 %', t: 'GCK-MODY', d: 'Terapija nije potrebna.', c: 'n' },
          { e: 'glikozurija, nizak hsCRP, progresija', t: 'HNF1A-MODY', d: 'Vrlo osetljiv na niske doze sulfonilureje.', c: 'w' },
        ] },
        { e: 'pankreatitis, karcinom, hemohromatoza', t: 'Pankreasni (3c)', d: 'Manjak i insulina i glukagona – sklonost hipoglikemijama; feritin/TSAT, elastaza u stolici.', c: 'w', labs: ['ferit', 'tsat'] },
      ] } },
      { type: 'chart', title: 'C-peptid kroz godine (šematski)', x: 'godine od dijagnoze', xmax: 10, ticks: [0, 1, 2, 3, 5, 7, 10],
        series: [
          { n: 'Tip 1', p: [[0, 0.35], [0.5, 0.45], [1.5, 0.25], [3, 0.08], [5, 0.03], [10, 0.02]] },
          { n: 'LADA', p: [[0, 0.6], [2, 0.5], [4, 0.3], [6, 0.15], [10, 0.06]] },
          { n: 'Tip 2', p: [[0, 0.85], [3, 0.8], [6, 0.7], [10, 0.55]] },
          { n: 'GCK-MODY', p: [[0, 0.75], [10, 0.75]] },
        ] },
      { type: 'note', t: '„Medeni mesec” tipa 1: u prvoj godini preostale beta-ćelije se oporave i C-peptid privremeno raste – zato se rano merenje ne koristi za konačnu klasifikaciju.' },
    ],
    src: ['Holt RIG i sar. The management of type 1 diabetes in adults. ADA/EASD consensus. Diabetologia 2021;64:2609–52.', 'Jones AG, Hattersley AT. The clinical utility of C-peptide measurement in diabetes. Diabet Med 2013;30:803–17.', 'Buzzetti R i sar. Management of LADA: consensus. Diabetes 2020;69:2037–47.', 'Shields BM i sar. The development and validation of a clinical prediction model to determine MODY. Diabetologia 2012;55:1265–72.'] },

  { id: 'ogttsch', name: 'OGTT, predijabetes i gestacijski dijabetes – pragovi', area: 'Endokrinologija', icon: '🧁',
    rel: ['ogtt', 'glu', 'hba1c', 'fruk'], pat: [],
    blocks: [
      { type: 'scale', title: 'Glukoza našte (venska plazma, mmol/L)', label: 'glukoza našte', min: 3.5, max: 8.5, ticks: [4, 5.1, 5.6, 7], grad: ['#3f9e6b', '#a8c84b', '#e6cf3c', '#f08b2e', '#d9534f'],
        bands: [['Normalno', 3.9, 5.6, 'n'], ['Predijabetes (ADA)', 5.6, 6.95, 'w'], ['Dijabetes', 7, 8.5, 'h'], ['GDM u trudnoći', 5.1, 6.95, 'w'], ['Očigledni DM u trudnoći', 7, 8.5, 'h']],
        hint: 'U trudnoći je prag mnogo niži (5,1) – fiziološki je glukoza našte trudnice niža.' },
      { type: 'chart', title: '75 g OGTT – tipične krive (šematski)', x: 'minuti posle napitka', xmax: 120, ticks: [0, 30, 60, 90, 120],
        series: [
          { n: 'Normalno', p: [[0, 0.3], [30, 0.6], [60, 0.5], [90, 0.4], [120, 0.33]] },
          { n: 'GDM / predijabetes', p: [[0, 0.38], [30, 0.72], [60, 0.78], [90, 0.68], [120, 0.6]] },
          { n: 'Dijabetes', p: [[0, 0.55], [30, 0.85], [60, 0.98], [90, 0.97], [120, 0.92]] },
        ] },
      { type: 'table', title: 'Pragovi (mmol/L)', cols: ['', 'Našte', '60 min', '120 min'], rows: [
        ['Predijabetes', '5,6–6,9', '–', '7,8–11,0'],
        ['Dijabetes', '≥ 7,0', '–', '≥ 11,1'],
        ['GDM (jedna vrednost dovoljna)', '≥ 5,1', '≥ 10,0', '≥ 8,5'],
      ] },
      { type: 'note', t: 'Uzorak bez fluorida koji stoji – glukoza pada ~5–7 % na sat (lažno normalan nalaz). 3 dana pre testa normalan unos ugljenih hidrata.' },
    ],
    src: ['IADPSG Consensus Panel. Recommendations on the diagnosis and classification of hyperglycemia in pregnancy. Diabetes Care 2010;33:676–82.', 'WHO. Diagnostic criteria and classification of hyperglycaemia first detected in pregnancy. 2013.', 'ADA. Standards of Care in Diabetes – 2025, poglavlje 2. Diabetes Care 2025;48(Suppl 1).'] },

  { id: 'adins', name: 'Adrenalna insuficijencija – dijagnoza i kriza', area: 'Endokrinologija', icon: '🧂',
    rel: ['kort', 'acth', 'synk', 'na', 'k', 'renin', 'eo'], pat: [],
    blocks: [
      { type: 'tree', root: { t: 'Sumnja na adrenalnu insuficijenciju', d: 'Ako je bolesnik nestabilan: uzorak za kortizol i ACTH, pa ODMAH hidrokortizon 100 mg i.v. – ne čekati rezultat.', c: 'h', labs: ['kort', 'acth'], k: [
        { e: 'kortizol u 8 h < 100 nmol/L', t: 'Insuficijencija vrlo verovatna', d: 'ACTH određuje nivo.', c: 'l', k: [
          { e: 'ACTH ↑↑, K ↑, renin ↑', t: 'Primarna (Adison)', d: 'Anti-21-hidroksilaza; ako −: CT (TBC, metastaze, krvarenje); mladi muškarci – VLCFA. Hidrokortizon + fludrokortizon.', c: 'h', labs: ['renin', 'k'] },
          { e: 'ACTH N/↓, K normalan', t: 'Sekundarna / tercijarna', d: 'Glukokortikoidi (najčešće), opioidi, hipofiza – ostale ose, MR. Samo hidrokortizon.', c: 'w' },
        ] },
        { e: '100–350/450 nmol/L', t: 'Nejasno → Synacthen test', d: 'Kortizol na 30/60 min ≥ ~430–500 (zavisi od metode) = normalan odgovor.', c: 'w', labs: ['synk'] },
        { e: '> 350–450 nmol/L', t: 'Insuficijencija praktično isključena', d: 'Osim sveže sekundarne (prve nedelje posle operacije hipofize) i stanja sa visokim CBG (estrogeni).', c: 'n' },
      ] } },
      { type: 'chart', title: 'Kortizol tokom 24 sata (šematski)', x: 'sati (doba dana)', xmax: 24, ticks: [0, 4, 8, 12, 16, 20, 24],
        bands: [{ from: 7, to: 9, label: 'uzorak' }],
        series: [
          { n: 'Zdrava osoba', p: [[0, 0.08], [3, 0.25], [6, 0.8], [8, 0.95], [12, 0.6], [16, 0.4], [20, 0.2], [23, 0.08], [24, 0.08]] },
          { n: 'Adrenalna insuficijencija', p: [[0, 0.04], [8, 0.12], [16, 0.07], [24, 0.04]] },
          { n: 'Kušingov sindrom', p: [[0, 0.6], [8, 0.95], [16, 0.75], [23, 0.65], [24, 0.6]] },
        ] },
      { type: 'note', t: 'Pravila bolesnog dana: temperatura > 38 °C – dupla doza hidrokortizona; povraćanje – 100 mg i.m. i hitna pomoć. Kod primarne insuficijencije fludrokortizon se dozira prema pritisku, K i reninu.' },
    ],
    src: ['Bornstein SR i sar. Diagnosis and Treatment of Primary Adrenal Insufficiency: Endocrine Society Guideline. J Clin Endocrinol Metab 2016;101:364–89.', 'Beuschlein F i sar. ESE and Endocrine Society Guideline on Glucocorticoid-induced Adrenal Insufficiency. Eur J Endocrinol 2024;190:G25–51.', 'Husebye ES i sar. Adrenal insufficiency. Lancet 2021;397:613–29.'] },

  { id: 'praldo', name: 'Primarni aldosteronizam – skrining i potvrda', area: 'Endokrinologija', icon: '💧',
    rel: ['aldo', 'renin', 'arr', 'k', 'na'], pat: [],
    blocks: [
      { type: 'tree', root: { t: 'Hipertenzija sa indikacijom za skrining', d: 'Rezistentna, ≥ 150/100, hipokalijemija, incidentalom, apneja, AF bez uzroka, rani moždani udar u porodici. Pre testa: K u normali, lekovi prilagođeni.', c: 'i', labs: ['k', 'aldo', 'renin'], k: [
        { e: 'ARR nizak ili aldosteron nizak', t: 'Skrining negativan', d: 'Uz diuretik/ACE-i/ARB ponoviti bez njih ako je sumnja velika.', c: 'n' },
        { e: 'ARR ↑ + aldosteron nije nizak', t: 'Skrining pozitivan', c: 'w', labs: ['arr'], k: [
          { e: 'spontana hipokalijemija + nemerljiv renin + aldosteron > ~550 pmol/L', t: 'Potvrđeno bez dodatnog testa', c: 'h' },
          { e: 'ostali', t: 'Potvrdni test', d: 'Infuzija fiziološkog rastvora (aldosteron posle > ~170 pmol/L), kaptopril ili oralno so.', c: 'w' },
        ] },
        { e: 'potvrđeno', t: 'CT nadbubrega → AVS (ako je operacija opcija)', d: 'Jednostrano → adrenalektomija. Obostrano → spironolakton/eplerenon (cilj: renin više nije supresovan).', c: 'h' },
      ] } },
      { type: 'table', title: 'Lekovi i ARR', cols: ['Lek', 'Renin', 'ARR'], rows: [
        ['β-blokatori, klonidin, NSAIL', '↓', '↑ lažno pozitivan'],
        ['Diuretici, spironolakton, eplerenon', '↑', '↓ lažno negativan'],
        ['ACE-i, ARB, SGLT2', '↑', '↓ lažno negativan'],
        ['Dihidropiridini (amlodipin)', '↑ blago', '↓ blago'],
        ['Verapamil SR, hidralazin, doksazosin', 'N', 'N – bezbedni tokom testa'],
      ] },
      { type: 'note', t: 'Hipokalijemija koči lučenje aldosterona – pre testa nadoknaditi K. Supresovan renin uprkos ACE-i/ARB/diuretiku snažno podržava dijagnozu.' },
    ],
    src: ['Funder JW i sar. The Management of Primary Aldosteronism: Endocrine Society Guideline. J Clin Endocrinol Metab 2016;101:1889–916.', 'Mulatero P i sar. Genetics, prevalence, screening and confirmation of primary aldosteronism: ESH position statement. J Hypertens 2020;38:1919–28.'] },
);
