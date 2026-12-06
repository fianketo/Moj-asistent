/* Rečnik skraćenica: svaka poznata skraćenica u tekstu (šeme, analize, obrasci, simptomi) postaje
 * podvučena; dodir prikazuje oblačić sa punim nazivom. Dugmad, linkovi i grafikoni se ne diraju. */
'use strict';
const ABBR = {
  // ---- organi, bolesti, stanja
  HBB: 'hronična bolest bubrega', AKI: 'akutno oštećenje bubrega', ATN: 'akutna tubulska nekroza', GN: 'glomerulonefritis',
  FSGS: 'fokalna segmentna glomeruloskleroza', RTA: 'renalna tubulska acidoza', IMP: 'infekcija mokraćnih puteva',
  HOBP: 'hronična opstruktivna bolest pluća', PE: 'plućna embolija', VTE: 'venski tromboembolizam', DVT: 'duboka venska tromboza',
  HTA: 'hipertenzija (povišen krvni pritisak)', AF: 'atrijalna fibrilacija', DM: 'dijabetes melitus (šećerna bolest)', DM2: 'dijabetes melitus tip 2',
  DKA: 'dijabetesna ketoacidoza', HHS: 'hiperglikemijsko hiperosmolarno stanje', LADA: 'latentni autoimunski dijabetes odraslih',
  MODY: 'nasledni (monogenski) dijabetes mladih', PCOS: 'sindrom policističnih jajnika', CAH: 'kongenitalna adrenalna hiperplazija',
  SIADH: 'sindrom neodgovarajućeg lučenja antidiuretskog hormona', FHH: 'familijarna hipokalciurijska hiperkalcemija',
  FH: 'familijarna hiperholesterolemija', MASLD: 'masna bolest jetre povezana sa metaboličkom disfunkcijom', NAFLD: 'nealkoholna masna bolest jetre (stari naziv za MASLD)',
  PBC: 'primarni bilijarni holangitis', PSC: 'primarni sklerozirajući holangitis', HCC: 'hepatocelularni karcinom (rak jetre)',
  IBD: 'zapaljenska bolest creva (Kronova bolest, ulcerozni kolitis)', IBS: 'sindrom iritabilnog creva', GIT: 'gastrointestinalni trakt (organi za varenje)',
  SLE: 'sistemski eritemski lupus', RA: 'reumatoidni artritis', MCTD: 'mešovita bolest vezivnog tkiva', APS: 'antifosfolipidni sindrom',
  GPA: 'granulomatoza sa poliangiitisom', EGPA: 'eozinofilna granulomatoza sa poliangiitisom (Čerg-Štraus)', MPA: 'mikroskopski poliangiitis',
  CVID: 'obična varijabilna imunodeficijencija', AIDS: 'sindrom stečene imunodeficijencije', TBC: 'tuberkuloza',
  DIK: 'diseminovana intravaskularna koagulacija', ITP: 'imunska trombocitopenija', TTP: 'trombotska trombocitopenijska purpura',
  HUS: 'hemolitičko-uremijski sindrom', HIT: 'heparinom indukovana trombocitopenija', PNH: 'paroksizmalna noćna hemoglobinurija',
  HELLP: 'hemoliza, povišeni jetreni enzimi i niski trombociti (komplikacija trudnoće)', HLH: 'hemofagocitna limfohistiocitoza',
  HLL: 'hronična limfocitna leukemija', KML: 'hronična mijeloidna leukemija', MDS: 'mijelodisplastični sindrom', MPN: 'mijeloproliferativne neoplazme',
  MGUS: 'monoklonska gamapatija neodređenog značaja', CRAB: 'hiperkalcemija, bubrežna insuficijencija, anemija, lezije kostiju (mijelom)',
  BPH: 'benigna hiperplazija prostate', DRESS: 'teška reakcija na lek sa eozinofilijom i zahvatanjem organa',
  SIRS: 'sindrom sistemskog zapaljenskog odgovora', CNS: 'centralni nervni sistem',
  // ---- skorovi i snimanja
  SOFA: 'skor otkazivanja organa (sepsa)', MELD: 'skor težine bolesti jetre', 'MELD-Na': 'MELD skor dopunjen natrijumom', 'FIB-4': 'skor fibroze jetre iz godina, AST, ALT i trombocita',
  'HOMA-IR': 'indeks insulinske rezistencije', SAAG: 'gradijent albumina serum–ascites', BMI: 'indeks telesne mase',
  MAP: 'srednji arterijski pritisak', HU: 'Haunsfildove jedinice (gustina na CT-u)', IU: 'internacionalne jedinice',
  FEU: 'jedinice ekvivalenta fibrinogena (način izražavanja D-dimera)',
  CT: 'kompjuterizovana tomografija (skener)', MR: 'magnetna rezonanca', MRCP: 'MR holangiografija (snimak žučnih puteva)', UZ: 'ultrazvuk',
  RTG: 'rendgenski snimak', PET: 'pozitronska emisiona tomografija', DXA: 'denzitometrija (merenje gustine kostiju)',
  EKG: 'elektrokardiogram', ERCP: 'endoskopsko snimanje i lečenje žučnih i pankreasnih puteva', QT: 'QT interval na EKG-u', QRS: 'QRS kompleks na EKG-u',
  SZO: 'Svetska zdravstvena organizacija',
  // ---- lekovi
  IPP: 'inhibitori protonske pumpe (pantoprazol, omeprazol, esomeprazol…) – lekovi za želudac',
  NSAIL: 'nesteroidni antiinflamatorni lekovi (ibuprofen, diklofenak, naproksen…)',
  ARB: 'blokatori receptora angiotenzina (losartan, valsartan…) – lekovi za pritisak',
  'ACE-i': 'ACE inhibitori (enalapril, ramipril…) – lekovi za pritisak',
  DOAK: 'direktni oralni antikoagulansi (rivaroksaban, apiksaban, dabigatran)', VKA: 'antagonisti vitamina K (varfarin)',
  SGLT2: 'SGLT2 inhibitori (empagliflozin, dapagliflozin) – lekovi za dijabetes', SSRI: 'antidepresivi – selektivni inhibitori ponovnog preuzimanja serotonina',
  // ---- analize i markeri
  KKS: 'kompletna krvna slika', SE: 'sedimentacija eritrocita', CRP: 'C-reaktivni protein (marker zapaljenja)', 'hs-CRP': 'visokoosetljivi CRP',
  PCT: 'prokalcitonin (marker bakterijske infekcije)', 'IL-6': 'interleukin 6', MCV: 'srednja zapremina eritrocita', MCH: 'srednja količina hemoglobina u eritrocitu',
  MCHC: 'srednja koncentracija hemoglobina u eritrocitima', RDW: 'širina raspodele veličine eritrocita',
  ALT: 'alanin-aminotransferaza (enzim jetre)', AST: 'aspartat-aminotransferaza (enzim jetre i mišića)', ALP: 'alkalna fosfataza',
  GGT: 'gama-glutamil transferaza', LDH: 'laktat-dehidrogenaza', CK: 'kreatin-kinaza (enzim mišića)', 'CK-MB': 'srčani oblik kreatin-kinaze',
  BNP: 'B-tip natriuretskog peptida (marker srčane insuficijencije)', 'NT-proBNP': 'N-terminalni pro-BNP (marker srčane insuficijencije)',
  LDL: 'LDL holesterol („loš“ holesterol)', HDL: 'HDL holesterol („dobar“ holesterol)', TG: 'trigliceridi',
  GFR: 'brzina glomerulske filtracije (rad bubrega)', eGFR: 'procenjena brzina glomerulske filtracije (rad bubrega)', ACR: 'odnos albumin/kreatinin u urinu',
  FENa: 'frakciona ekskrecija natrijuma', OGTT: 'oralni test opterećenja glukozom', TIBC: 'ukupni kapacitet vezivanja gvožđa',
  TSAT: 'saturacija transferina (zasićenost gvožđem)', sTfR: 'solubilni receptor za transferin', EPO: 'eritropoetin',
  MMA: 'metilmalonska kiselina', B12: 'vitamin B12 (kobalamin)', B6: 'vitamin B6 (piridoksin)', G6PD: 'glukoza-6-fosfat dehidrogenaza',
  DAT: 'direktni antiglobulinski (Kumbsov) test', EDTA: 'antikoagulans u epruveti za krvnu sliku', PT: 'protrombinsko vreme',
  INR: 'međunarodni normalizovani odnos (protrombinsko vreme)', aPTT: 'aktivirano parcijalno tromboplastinsko vreme', TT: 'trombinsko vreme',
  LA: 'lupus antikoagulans', APC: 'aktivirani protein C', ADAMTS13: 'enzim koji razlaže von Vilebrandov faktor (nizak kod TTP)',
  PCR: 'lančana reakcija polimeraze – dokaz genetskog materijala uzročnika', DNK: 'dezoksiribonukleinska kiselina', RNK: 'ribonukleinska kiselina',
  ELISA: 'imunoenzimski test', IIF: 'indirektna imunofluorescencija', IGRA: 'test oslobađanja interferona gama (infekcija tuberkulozom)',
  IgG: 'imunoglobulin G (kasna, trajna antitela)', IgM: 'imunoglobulin M (rana antitela)', IgA: 'imunoglobulin A (antitela sluzokoža)', IgE: 'imunoglobulin E (alergija)',
  PSA: 'prostata-specifični antigen', CEA: 'karcinoembrionski antigen', AFP: 'alfa-fetoprotein', 'CA 19-9': 'tumorski marker (pankreas, žučni putevi)',
  'CA 125': 'tumorski marker (jajnik)', 'CA 15-3': 'tumorski marker (dojka)', HE4: 'humani epididimalni protein 4 (marker za jajnik)',
  ROMA: 'algoritam rizika karcinoma jajnika (CA 125 + HE4)', NSE: 'neuron-specifična enolaza', CYFRA: 'fragment citokeratina 19 (marker za pluća)',
  CgA: 'hromogranin A (neuroendokrini tumori)', '5-HIAA': '5-hidroksiindolsirćetna kiselina (razgradni produkt serotonina)',
  PBG: 'porfobilinogen', FOBT: 'test na skriveno krvarenje u stolici', FIT: 'imunohemijski test na krv u stolici',
  PEth: 'fosfatidiletanol (marker konzumiranja alkohola)', COHb: 'karboksihemoglobin (hemoglobin vezan za ugljen-monoksid)', MetHb: 'methemoglobin',
  'PAPP-A': 'plazma protein A povezan sa trudnoćom', hCG: 'humani horionski gonadotropin (hormon trudnoće)', hPL: 'humani placentni laktogen',
  // ---- hormoni
  TSH: 'tireostimulirajući hormon (hipofiza → štitasta žlezda)', TRH: 'tireotropin-oslobađajući hormon', FT4: 'slobodni tiroksin', FT3: 'slobodni trijodtironin',
  T4: 'tiroksin', T3: 'trijodtironin', TRAb: 'antitela na TSH receptor (Grejvsova bolest)', aTPO: 'antitela na tireoperoksidazu (Hašimoto)',
  PTH: 'paratireoidni hormon', PTHrP: 'peptid sličan paratireoidnom hormonu (luče ga neki tumori)', ACTH: 'adrenokortikotropni hormon (hipofiza → nadbubreg)',
  ADH: 'antidiuretski hormon (vazopresin)', AVP: 'arginin-vazopresin (antidiuretski hormon)', GH: 'hormon rasta', GHRH: 'hormon koji oslobađa hormon rasta',
  'IGF-1': 'insulinu sličan faktor rasta 1', FSH: 'folikulostimulirajući hormon', LH: 'luteinizirajući hormon', PRL: 'prolaktin',
  AMH: 'anti-Milerov hormon (rezerva jajnika)', SHBG: 'globulin koji vezuje polne hormone', 'DHEA-S': 'dehidroepiandrosteron-sulfat (androgen nadbubrega)',
  FGF23: 'faktor rasta fibroblasta 23 (reguliše fosfat)',
  // ---- antitela i imunologija
  ANA: 'antinukleusna antitela', ENA: 'ekstraktibilni nukleusni antigeni (panel antitela)', dsDNA: 'dvolančana DNK (antitela kod lupusa)',
  ANCA: 'antitela na citoplazmu neutrofila (vaskulitisi)', MPO: 'mijeloperoksidaza (cilj p-ANCA)', AMA: 'antimitohondrijska antitela (PBC)',
  ASMA: 'antitela na glatke mišiće (autoimunski hepatitis)', EMA: 'endomizijumska antitela (celijakija)', GAD: 'antitela na dekarboksilazu glutaminske kiseline (dijabetes tip 1)',
  RF: 'reumatoidni faktor', 'anti-CCP': 'antitela na ciklične citrulinisane peptide (reumatoidni artritis)', 'anti-GBM': 'antitela na glomerulsku bazalnu membranu',
  ASO: 'antistreptolizin O (antitela na streptokok)', HLA: 'humani leukocitni antigeni (tkivni tipovi)', 'HLA-B27': 'tkivni tip povezan sa spondiloartritisima',
  HFE: 'gen za nasleđenu hemohromatozu', CD4: 'CD4 limfociti (T-pomoćnici; meri se kod HIV-a)', 'C1-INH': 'inhibitor C1-esteraze (nasledni angioedem)',
  CH50: 'ukupna aktivnost komplementa', C3: 'komponenta komplementa C3', C4: 'komponenta komplementa C4',
  // ---- uzročnici i serologija
  HIV: 'virus humane imunodeficijencije', EBV: 'Epštajn-Barov virus (infektivna mononukleoza)', CMV: 'citomegalovirus', HSV: 'herpes simpleks virus',
  VZV: 'varičela-zoster virus (ovčije boginje, herpes zoster)', HAV: 'virus hepatitisa A', HBV: 'virus hepatitisa B', HCV: 'virus hepatitisa C',
  HDV: 'virus hepatitisa D', HEV: 'virus hepatitisa E', HBsAg: 'površinski antigen virusa hepatitisa B', HBeAg: 'e-antigen virusa hepatitisa B (replikacija)',
  HBc: 'jezgarni (core) antigen virusa hepatitisa B', VCA: 'kapsidni antigen EBV', EBNA: 'nukleusni antigen EBV (kasna antitela)',
  VDRL: 'netreponemski test na sifilis', RPR: 'netreponemski test na sifilis', TPHA: 'treponemski test na sifilis (ostaje + doživotno)',
  TORCH: 'toksoplazma, ostali uzročnici, rubeola, citomegalovirus, herpes – infekcije opasne u trudnoći',
};
(function () {
  const keys = Object.keys(ABBR).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(?<![\\p{L}\\d])(${keys.join('|')})(?![\\p{L}\\d])`, 'gu');
  const SKIP = 'button,a,input,textarea,select,summary,svg,abbr,script,style,.ch-tip,.ab-tip,.lab-ab,.lab-nm b,#nav,header';
  function mark(root) {
    if (!root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode(n) {
      const p = n.parentElement; if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
      re.lastIndex = 0; return re.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } });
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    for (const n of list) {
      const f = document.createDocumentFragment(), t = n.data; let last = 0; re.lastIndex = 0; let m;
      while ((m = re.exec(t))) {
        if (m.index > last) f.append(t.slice(last, m.index));
        const a = document.createElement('abbr'); a.className = 'ab'; a.textContent = m[1]; a.tabIndex = 0; f.append(a); last = m.index + m[1].length;
      }
      if (last < t.length) f.append(t.slice(last));
      n.replaceWith(f);
    }
  }
  const tip = document.createElement('div'); tip.className = 'ab-tip'; tip.hidden = true; document.body.append(tip);
  const hide = () => { tip.hidden = true; };
  function show(el) {
    const k = el.textContent; tip.innerHTML = `<b>${esc(k)}</b> – ${esc(ABBR[k] || '')}`; tip.hidden = false;
    const r = el.getBoundingClientRect(), tw = Math.min(innerWidth - 24, 320); tip.style.width = 'auto'; tip.style.maxWidth = tw + 'px';
    const left = Math.max(12, Math.min(innerWidth - 12 - Math.min(tw, tip.offsetWidth), r.left + r.width / 2 - tip.offsetWidth / 2));
    const below = r.bottom + 8 + tip.offsetHeight < innerHeight - 70;
    tip.style.left = left + 'px'; tip.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - 8 - tip.offsetHeight)) + 'px';
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('abbr.ab');
    if (a) { e.stopPropagation(); e.preventDefault(); if (!tip.hidden && tip.dataset.k === a.textContent && tip.dataset.el === '1') { hide(); tip.dataset.el = ''; return; } show(a); tip.dataset.k = a.textContent; tip.dataset.el = '1'; if (typeof haptic === 'function') haptic(); return; }
    if (!tip.hidden) hide();
  }, true);
  document.addEventListener('scroll', hide, true); addEventListener('resize', hide);
  // označavanje posle svakog iscrtavanja ekrana i lista (MutationObserver; konvergira jer se abbr i dugmad preskaču)
  let q = false;
  const run = () => { q = false; mark(document.getElementById('sheet')); mark(document.getElementById('view')); };
  const obs = new MutationObserver(() => { if (!q) { q = true; requestAnimationFrame(run); } });
  const start = () => { ['sheet', 'view'].forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el, { childList: true, subtree: true }); }); run(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.abbrMark = mark;
})();
