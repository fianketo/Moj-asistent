/* Dopune 1: dublji mehanizmi i tumačenje – anemije, gvožđe, hemoliza, koagulacija, pankreas, DKA */
'use strict';
/* ubaci korake pre koraka „veza” (ili pre rezimea) */
function dop(id, steps, afterH) {
  const l = LES.find((x) => x.id === id); if (!l) return;
  let i = afterH ? l.steps.findIndex((s) => s.h === afterH) + 1 : l.steps.findIndex((s) => s.k === 'veza');
  if (i <= 0) i = l.steps.findIndex((s) => s.k === 'sum');
  if (i < 0) i = l.steps.length;
  l.steps.splice(i, 0, ...steps);
}
const MK = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>`;

/* ---------- Eritropoeza ---------- */
const SVG_ERI = `<svg viewBox="0 0 330 250" role="img" aria-label="Eritropoeza i mesta kvara">${MK('mer')}
<rect x="6" y="8" width="96" height="44" rx="10" class="bxA"/><text x="54" y="27" text-anchor="middle" class="b">Bubreg</text><text x="54" y="43" text-anchor="middle" class="sm">hipoksija → EPO</text>
<rect x="6" y="88" width="96" height="58" rx="10" class="bx"/><text x="54" y="108" text-anchor="middle" class="b">Srž</text><text x="54" y="124" text-anchor="middle" class="sm">matična ćelija →</text><text x="54" y="138" text-anchor="middle" class="sm">eritroblasti (~7 d)</text>
<rect x="124" y="88" width="88" height="58" rx="10" class="bx"/><text x="168" y="108" text-anchor="middle" class="b">Retikulocit</text><text x="168" y="124" text-anchor="middle" class="sm">1 dan u krvi</text><text x="168" y="138" text-anchor="middle" class="sm">(RNK, IRF)</text>
<rect x="234" y="88" width="90" height="58" rx="10" class="bx"/><text x="279" y="108" text-anchor="middle" class="b">Eritrocit</text><text x="279" y="124" text-anchor="middle" class="sm">živi ~120 dana</text><text x="279" y="138" text-anchor="middle" class="sm">→ slezina</text>
<path d="M54 52V86" class="lnA" marker-end="url(#mer)"/><path d="M102 117H122" class="lnA" marker-end="url(#mer)"/><path d="M212 117H232" class="lnA" marker-end="url(#mer)"/>
<rect x="6" y="176" width="96" height="66" rx="10" class="bxW"/><text x="54" y="194" text-anchor="middle" class="sm b">Gvožđe → hem</text><text x="54" y="210" text-anchor="middle" class="sm b">B12, folat → DNK</text><text x="54" y="226" text-anchor="middle" class="sm b">globin</text>
<path d="M54 176V148" class="lnB" marker-end="url(#mer)"/>
<rect x="124" y="176" width="200" height="66" rx="10" class="bxB"/><text x="224" y="194" text-anchor="middle" class="sm b">Gde se kvari:</text><text x="224" y="210" text-anchor="middle" class="sm">EPO ↓ (bubreg) · Fe, B12, folat ↓</text><text x="224" y="225" text-anchor="middle" class="sm">srž ↓ (aplazija, infiltracija, MDS)</text><text x="224" y="239" text-anchor="middle" class="sm">gubitak (hemoliza, krvarenje)</text></svg>`;
const SVG_ALG = `<svg viewBox="0 0 330 270" role="img" aria-label="Algoritam anemije">${MK('mal')}
<rect x="105" y="6" width="120" height="34" rx="10" class="bxA"/><text x="165" y="28" text-anchor="middle" class="b">Anemija → MCV</text>
<rect x="4" y="68" width="100" height="40" rx="10" class="bx"/><text x="54" y="86" text-anchor="middle" class="b">&lt; 80</text><text x="54" y="101" text-anchor="middle" class="sm">mikrocitna</text>
<rect x="115" y="68" width="100" height="40" rx="10" class="bx"/><text x="165" y="86" text-anchor="middle" class="b">80–100</text><text x="165" y="101" text-anchor="middle" class="sm">normocitna</text>
<rect x="226" y="68" width="100" height="40" rx="10" class="bx"/><text x="276" y="86" text-anchor="middle" class="b">&gt; 100</text><text x="276" y="101" text-anchor="middle" class="sm">makrocitna</text>
<path d="M130 40L60 66" class="ln" marker-end="url(#mal)"/><path d="M165 40V66" class="ln" marker-end="url(#mal)"/><path d="M200 40L270 66" class="ln" marker-end="url(#mal)"/>
<rect x="4" y="136" width="100" height="86" rx="10" class="bxW"/><text x="54" y="154" text-anchor="middle" class="sm b">feritin</text><text x="54" y="170" text-anchor="middle" class="sm">↓ manjak Fe</text><text x="54" y="185" text-anchor="middle" class="sm">N/↑ + CRP: upala</text><text x="54" y="200" text-anchor="middle" class="sm">N + RBC ↑:</text><text x="54" y="214" text-anchor="middle" class="sm">talasemija</text>
<rect x="115" y="136" width="100" height="86" rx="10" class="bxW"/><text x="165" y="154" text-anchor="middle" class="sm b">retikulociti</text><text x="165" y="170" text-anchor="middle" class="sm">↑ hemoliza,</text><text x="165" y="185" text-anchor="middle" class="sm">krvarenje</text><text x="165" y="200" text-anchor="middle" class="sm">↓ bubreg, upala,</text><text x="165" y="214" text-anchor="middle" class="sm">srž, endokrino</text>
<rect x="226" y="136" width="100" height="86" rx="10" class="bxW"/><text x="276" y="154" text-anchor="middle" class="sm b">B12, folat, ret.</text><text x="276" y="170" text-anchor="middle" class="sm">megaloblastna</text><text x="276" y="185" text-anchor="middle" class="sm">ili: alkohol, jetra,</text><text x="276" y="200" text-anchor="middle" class="sm">štitasta, lekovi,</text><text x="276" y="214" text-anchor="middle" class="sm">MDS, retikulociti</text>
<path d="M54 108V134" class="ln" marker-end="url(#mal)"/><path d="M165 108V134" class="ln" marker-end="url(#mal)"/><path d="M276 108V134" class="ln" marker-end="url(#mal)"/>
<rect x="40" y="238" width="250" height="28" rx="10" class="bxB"/><text x="165" y="257" text-anchor="middle" class="sm b">Uvek: druge loze? razmaz? trend? klinika?</text></svg>`;

dop('l_anem', [
  { k: 't', h: 'Kako nastaje eritrocit – i gde sve može da se pokvari', b: [
    'Bubreg je „senzor kiseonika”: kada tkivo dobija manje kiseonika, ćelije bubrega preko HIF signala luče <b>eritropoetin (EPO)</b>. EPO spasava eritroidne prekursore u srži od programirane smrti i ubrzava njihovo sazrevanje. Od rane eritroidne ćelije do retikulocita prođe oko <b>7 dana</b>; retikulocit zatim oko 1 dan sazreva u krvi, a eritrocit živi oko <b>120 dana</b>.',
    'Za ovaj proces su potrebni: <b>signal</b> (EPO), <b>zdrava srž</b>, <b>sirovine</b> – gvožđe za hem, B12 i folat za sintezu DNK, aminokiseline za globin – i <b>normalan vek eritrocita</b>. Svaka anemija je kvar na jednom od ovih mesta, a laboratorija pokušava da odgovori gde.',
    ['Signal ne stiže: hronična bolest bubrega (EPO neprimereno nizak za stepen anemije), upala (citokini koče odgovor na EPO), hipotireoza, hipogonadizam (testosteron stimuliše eritropoezu).', 'Fabrika ne radi: aplastična anemija, infiltracija srži (leukemija, metastaze, fibroza), MDS, toksični efekti lekova i alkohola.', 'Nema sirovina: gvožđe, B12, folat (ređe bakar, proteini).', 'Proizvod se gubi: krvarenje, hemoliza, hipersplenizam.'] ],
    v: SVG_ERI,
    key: 'Anemija = premalo proizvodnje (retikulociti niski) ili prevelik gubitak (retikulociti visoki). Sve ostalo je detalj o tome zašto.' },
  { k: 't', h: 'Zašto manjak B12 ili folata daje veliku ćeliju', b: [
    'Za sintezu DNK potreban je timidin; on nastaje uz pomoć folata (metilen-tetrahidrofolat). Vitamin B12 je potreban da folat „oslobodi” iz oblika metil-tetrahidrofolata – bez B12 folat ostaje zarobljen u neupotrebljivom obliku (<b>„zamka metil-folata”</b>). Zato i manjak B12 i manjak folata daju istu krvnu sliku.',
    'Ćelija čiji DNK ne može da se udvostruči na vreme nastavlja da raste – citoplazma sazreva, jedro kasni (<b>asinhronija jedra i citoplazme</b>). Nastaju krupni prekursori (megaloblasti) od kojih mnogi umiru u srži → LDH i indirektni bilirubin rastu. Iste promene pogađaju sve ćelije koje se brzo dele: leukocite (hipersegmentacija), trombocite, sluzokožu (glositis).',
    'B12 ima i drugu ulogu: enzim metilmalonil-CoA mutaza (metabolizam masnih kiselina u nervnom tkivu). Zato kod manjka B12 raste <b>metilmalonska kiselina</b> i nastaju neurološka oštećenja (trnjenje, poremećaj hoda, kognitivni pad) – kod manjka folata ne. <b>Homocistein</b> raste kod oba.'],
    key: 'Folat i B12 su potrebni za DNK → velika ćelija, umiranje u srži, pancitopenija. Samo B12 → MMA ↑ i neurologija.' },
  { k: 't', h: 'Algoritam na jednoj slici', b: ['Algoritam je okvir, ne zakon: kombinacije (gvožđe + B12, talasemija + upala) daju normalan MCV i širok RDW. Zato uvek pogledaj RDW, histogram i razmaz.'], v: SVG_ALG },
  { k: 'case', h: 'Slučaj: anemija kod hronične bolesti bubrega', b: 'Muškarac 64 godine, dijabetes 20 godina, umor i zaduvanost. Nema krvarenja.',
    lab: [['Hb', '92', 'g/L', '130–170', 'l'], ['MCV', '89', 'fL', '80–98', ''], ['Retikulociti', '22', '× 10⁹/L', '25–100', 'l'], ['eGFR', '24', 'mL/min/1,73 m²', '> 60', 'l'], ['Feritin', '180', 'µg/L', '30–300', ''], ['Saturacija', '16', '%', '20–45', 'l'], ['CRP', '4', 'mg/L', '< 5', '']],
    qs: [
      { q: 'Glavni mehanizam anemije?', o: ['Nedovoljna proizvodnja eritropoetina u oštećenom bubregu, uz funkcionalni manjak gvožđa', 'Hemoliza', 'Manjak B12', 'Krvarenje iz digestivnog trakta'], e: 'Normocitna, aregenerativna anemija sa eGFR < 30 – bubreg ne luči dovoljno EPO. Saturacija < 20 % uz feritin < 500 znači da gvožđa nema dovoljno za srž (funkcionalni manjak).' },
      { q: 'Šta se radi pre uvođenja lekova koji stimulišu eritropoezu?', o: ['Nadoknadi se gvožđe (često intravenski) i isključe drugi uzroci (B12, folat, krvarenje, upala)', 'Odmah visoke doze EPO bez gvožđa', 'Transfuzija do Hb 150', 'Ništa – anemija je očekivana'], e: 'EPO bez dovoljno gvožđa ne deluje. Cilj Hb kod HBB je umeren (oko 100–115 g/L); previsok Hb na EPO povećava rizik tromboza i moždanog udara.' },
    ] },
]);

/* ---------- Gvožđe ---------- */
const SVG_FECYC = `<svg viewBox="0 0 330 230" role="img" aria-label="Kruženje gvožđa">${MK('mfc')}
<rect x="10" y="12" width="110" height="52" rx="10" class="bx"/><text x="65" y="32" text-anchor="middle" class="b">Hrana</text><text x="65" y="49" text-anchor="middle" class="sm">10–20 mg/dan</text>
<rect x="10" y="96" width="110" height="52" rx="10" class="bxA"/><text x="65" y="116" text-anchor="middle" class="b">Duodenum</text><text x="65" y="133" text-anchor="middle" class="sm">upije 1–2 mg</text>
<rect x="140" y="96" width="80" height="52" rx="10" class="bxW"/><text x="180" y="116" text-anchor="middle" class="b">Plazma</text><text x="180" y="133" text-anchor="middle" class="sm">~3 mg Fe</text>
<rect x="240" y="12" width="84" height="52" rx="10" class="bx"/><text x="282" y="32" text-anchor="middle" class="b">Srž</text><text x="282" y="49" text-anchor="middle" class="sm">~25 mg/dan</text>
<rect x="240" y="96" width="84" height="52" rx="10" class="bx"/><text x="282" y="116" text-anchor="middle" class="b">Eritrociti</text><text x="282" y="133" text-anchor="middle" class="sm">~2,5 g u Hb</text>
<rect x="240" y="176" width="84" height="48" rx="10" class="bx"/><text x="282" y="196" text-anchor="middle" class="b">Makrofagi</text><text x="282" y="212" text-anchor="middle" class="sm">reciklaža</text>
<rect x="120" y="176" width="100" height="48" rx="10" class="bx"/><text x="170" y="196" text-anchor="middle" class="b">Jetra</text><text x="170" y="212" text-anchor="middle" class="sm">zalihe (feritin)</text>
<path d="M65 64V94" class="ln" marker-end="url(#mfc)"/><path d="M120 122H138" class="lnA" marker-end="url(#mfc)"/><path d="M215 100L248 66" class="lnA" marker-end="url(#mfc)"/><path d="M282 64V94" class="lnA" marker-end="url(#mfc)"/><path d="M282 148V174" class="lnA" marker-end="url(#mfc)"/><path d="M244 190L205 148" class="lnA" marker-end="url(#mfc)"/><path d="M180 148V174" class="ln" marker-end="url(#mfc)"/>
<text x="10" y="178" class="sm">Gubitak: ~1 mg/dan</text><text x="10" y="193" class="sm">(+ menstruacija,</text><text x="10" y="208" class="sm">krvarenje)</text></svg>`;
const F_FEPH = LINE({ xmax: 4, ymax: 110, ymin: 0, xt: [0, 1, 2, 3, 4], yt: [25, 50, 75, 100], xl: 'faza manjka gvožđa', yl: '% normalnog', al: 'Faze manjka gvožđa',
  s: [{ p: [[0, 100], [1, 20], [2, 10], [3, 6], [4, 4]], c: 'd', l: 'feritin', lx: 1, ly: 20, la: 'start', dots: true }, { p: [[0, 100], [1, 85], [2, 35], [3, 22], [4, 15]], c: 'a', l: 'saturacija', lx: 2, ly: 35, la: 'start', dots: true }, { p: [[0, 100], [1, 100], [2, 90], [3, 80], [4, 72]], c: 'c', l: 'MCV / RET-He', lx: 3.1, ly: 64, dots: true }, { p: [[0, 100], [1, 100], [2, 98], [3, 85], [4, 70]], c: 'b', l: 'Hb', lx: 3.2, ly: 102, dots: true }] });
dop('l_fe', [
  { k: 't', h: 'Kruženje gvožđa: telo reciklira, ne izbacuje', b: [
    'Odrasla osoba ima 3–4 g gvožđa; oko dve trećine je u hemoglobinu. Svakog dana srž potroši oko 25 mg, ali skoro sve to dolazi iz <b>reciklaže</b> – makrofagi slezine i jetre razgrađuju stare eritrocite i vraćaju gvožđe u plazmu. Iz hrane se upije samo 1–2 mg, koliko se i izgubi (koža, creva, menstruacija).',
    ['Gvožđe ulazi u enterocit preko <b>DMT1</b> (fero oblik – zato pomaže vitamin C, a smetaju čaj, kafa, kalcijum, IPP), a izlazi u krv kroz <b>feroportin</b>.', 'U plazmi ga nosi <b>transferin</b>; ćelije ga uzimaju preko transferinskih receptora (najviše eritroidne).', 'Višak se čuva kao <b>feritin</b> (jetra, makrofagi); mala količina feritina u serumu verno prati zalihe – osim kada upala, oštećenje jetre ili malignom „isteraju” feritin iz ćelija.'],
    'Pošto ne postoji aktivno izbacivanje, jedina kontrola je ulaz – i zato je hepcidin toliko važan.'],
    v: SVG_FECYC },
  { k: 't', h: 'Faze manjka: šta pada prvo', b: [
    ['<b>Faza 1 – iscrpljene zalihe</b>: feritin pada, sve ostalo je normalno. Simptomi mogu postojati (umor, opadanje kose, nemirne noge).', '<b>Faza 2 – manjak za eritropoezu</b>: pada saturacija transferina, raste TIBC i sTfR; novi retikulociti imaju manje hemoglobina (RET-He ↓), Hb je još normalan.', '<b>Faza 3 – anemija</b>: pada Hb, zatim MCV i MCH; RDW raste jer se mešaju stari normalni i novi mali eritrociti.'],
    'Zato <b>normalan Hb ne isključuje manjak gvožđa</b>, a normalan MCV ne znači da je gvožđe u redu – mikrocitoza je kasni znak.'],
    v: F_FEPH,
    key: 'Redosled: feritin → saturacija/RET-He → Hb → MCV.' },
  { k: 't', h: 'Lečenje i praćenje – šta laboratorija vidi', b: [
    ['<b>Oralno gvožđe</b>: jedna doza podiže hepcidin na ~24 h i smanjuje apsorpciju sledeće doze – zato se danas često preporučuje <b>svaki drugi dan</b>, ujutru natašte, bez čaja, kafe, mleka i IPP.', '<b>Odgovor</b>: retikulociti i RET-He rastu za 5–10 dana; Hb za ~10–20 g/L u 2–4 nedelje. Izostanak odgovora → malapsorpcija (celijakija, atrofični gastritis, H. pylori, operacije), nastavljeno krvarenje, nepridržavanje, pogrešna dijagnoza (talasemija, upala).', '<b>Intravensko gvožđe</b>: malapsorpcija, IBD, HBB, srčana insuficijencija, kasna trudnoća, netolerancija. Posle IV gvožđa feritin je neko vreme lažno visok – kontrola posle 4–8 nedelja. Ferikarboksimaltoza može izazvati <b>hipofosfatemiju</b> (FGF23).'],
    'Ako se kod mikrocitoze sumnja i na β-talasemijsko nosilaštvo: manjak gvožđa snižava HbA2 i može ga sakriti – HbA2 se tumači posle nadoknade gvožđa.'] },
  { k: 'case', h: 'Slučaj: gvožđe „ne pomaže”', b: 'Žena 34 godine, sideropenijska anemija, 3 meseca pije gvožđe redovno, Hb se nije pomerio. Ima nadutost i proliv.',
    lab: [['Hb', '98', 'g/L', '120–155', 'l'], ['MCV', '71', 'fL', '80–98', 'l'], ['Feritin', '6', 'µg/L', '15–150', 'l'], ['tTG-IgA', '128', 'U/mL', '< 10', 'h'], ['Ukupni IgA', '2,1', 'g/L', '0,7–4', ''], ['Folat', '4,1', 'nmol/L', '> 7', 'l']],
    qs: [
      { q: 'Najverovatnije objašnjenje?', o: ['Celijakija – oštećen duodenum ne upija gvožđe (i folat)', 'Talasemija', 'Nepridržavanje terapije', 'Anemija hronične bolesti'], e: 'Gvožđe se upija baš u duodenumu, koji je najviše oštećen kod celijakije. Visoka antitela na tkivnu transglutaminazu uz normalan ukupni IgA (da test nije lažno negativan) – potvrda biopsijom.' },
      { q: 'Zašto je važan ukupni IgA?', o: ['Kod manjka IgA tTG-IgA je lažno negativan – tada se koriste IgG testovi', 'Zbog alergije', 'Da bi se odredila doza gvožđa', 'Nije važan'], e: 'Manjak IgA je češći kod celijakije nego u opštoj populaciji.' },
    ] },
]);

/* ---------- Hemoliza ---------- */
const SVG_HEMO = `<svg viewBox="0 0 330 250" role="img" aria-label="Intravaskularna i ekstravaskularna hemoliza">${MK('mhm')}
<rect x="6" y="8" width="150" height="40" rx="10" class="bxB"/><text x="81" y="25" text-anchor="middle" class="b">U krvnom sudu</text><text x="81" y="40" text-anchor="middle" class="sm">(intravaskularna)</text>
<rect x="174" y="8" width="150" height="40" rx="10" class="bxA"/><text x="249" y="25" text-anchor="middle" class="b">U slezini/jetri</text><text x="249" y="40" text-anchor="middle" class="sm">(ekstravaskularna)</text>
<rect x="6" y="70" width="150" height="40" rx="10" class="bx"/><text x="81" y="94" text-anchor="middle" class="sm b">slobodan Hb u plazmi</text>
<rect x="6" y="132" width="150" height="40" rx="10" class="bx"/><text x="81" y="150" text-anchor="middle" class="sm b">haptoglobin ↓↓ (troši se)</text><text x="81" y="164" text-anchor="middle" class="sm">višak → bubreg</text>
<rect x="6" y="194" width="150" height="50" rx="10" class="bxB"/><text x="81" y="212" text-anchor="middle" class="sm b">hemoglobinurija,</text><text x="81" y="226" text-anchor="middle" class="sm b">hemosiderinurija,</text><text x="81" y="240" text-anchor="middle" class="sm">oštećenje bubrega</text>
<rect x="174" y="70" width="150" height="40" rx="10" class="bx"/><text x="249" y="88" text-anchor="middle" class="sm b">makrofag „pojede”</text><text x="249" y="102" text-anchor="middle" class="sm">obeležen eritrocit</text>
<rect x="174" y="132" width="150" height="40" rx="10" class="bx"/><text x="249" y="150" text-anchor="middle" class="sm b">hem → bilirubin</text><text x="249" y="164" text-anchor="middle" class="sm">(indirektni ↑)</text>
<rect x="174" y="194" width="150" height="50" rx="10" class="bxA"/><text x="249" y="212" text-anchor="middle" class="sm b">splenomegalija,</text><text x="249" y="226" text-anchor="middle" class="sm b">sferociti, žutica,</text><text x="249" y="240" text-anchor="middle" class="sm">žučni kamenci</text>
<path d="M81 48V68M81 110V130M81 172V192M249 48V68M249 110V130M249 172V192" class="ln"/>
<path d="M81 48V68" class="ln" marker-end="url(#mhm)"/><path d="M81 110V130" class="ln" marker-end="url(#mhm)"/><path d="M81 172V192" class="ln" marker-end="url(#mhm)"/><path d="M249 48V68" class="ln" marker-end="url(#mhm)"/><path d="M249 110V130" class="ln" marker-end="url(#mhm)"/><path d="M249 172V192" class="ln" marker-end="url(#mhm)"/></svg>`;
dop('l_hemol', [
  { k: 't', h: 'Gde se eritrocit razgrađuje – i zašto je to važno', b: [
    'Eritrocit može biti uništen na dva mesta, i svako ostavlja drugačiji laboratorijski trag:',
    ['<b>Intravaskularno</b> – ćelija puca u krvotoku (komplement, mehaničko sečenje, toksini, inkompatibilna transfuzija, PNH, G6PD kriza). Slobodan hemoglobin se odmah veže za haptoglobin (koji nestaje), višak prolazi kroz bubreg → <b>crvena/tamna mokraća</b> (hemoglobinurija; traka „krv +” bez eritrocita u sedimentu), kasnije hemosiderin u ćelijama tubula. Slobodan Hb vezuje azot-monoksid → spazmi, bol u trbuhu, disfagija, tromboze (PNH).', '<b>Ekstravaskularno</b> – makrofagi slezine i jetre uklanjaju ćelije obeležene antitelima (IgG) ili krute ćelije (sferociti, srpaste). Hem se pretvara u bilirubin → žutica, žučni kamenci (pigmentni), splenomegalija. Haptoglobin pada manje, nema hemoglobinurije.'],
    '<b>LDH</b> raste više kod intravaskularne (vrlo visok kod TTP, PNH, megaloblastne anemije), a kod ekstravaskularne umereno. Eritrociti su bogati izoenzimima LD1 i LD2.'],
    v: SVG_HEMO,
    key: 'Tamna mokraća + haptoglobin nemerljiv + LDH ↑↑ = intravaskularna. Žutica + splenomegalija + sferociti = ekstravaskularna.' },
  { k: 't', h: 'Retikulociti: kad srž ne prati hemolizu', b: [
    'Srž odgovara na hemolizu sa zakašnjenjem od 3–5 dana; zdrava srž može da poveća proizvodnju 6–8 puta. Ako su markeri hemolize jasni, a retikulociti <b>niski</b>, nešto blokira odgovor:',
    ['<b>Parvovirus B19</b> napada eritroidne prekursore → „aplastična kriza” kod osoba sa hroničnom hemolizom (sferocitoza, srpasta bolest) – Hb naglo pada.', 'Iscrpljen <b>folat</b> (hronična hemoliza ga troši) ili <b>gvožđe</b> (gubitak urinom kod intravaskularne).', 'Autoantitela koja napadaju i prekursore u srži; infiltracija srži; rani stadijum (prva 2–3 dana).'],
    'Kod hronične hemolize zato se rutinski daje folna kiselina, a nagli pad Hb uz pad retikulocita je hitan znak.'] },
  { k: 't', h: 'Kumbsov test (DAT) – kako radi i kako se čita', b: [
    'Antitela na eritrocitima obično ih ne slepe sama (IgG je mali). Test dodaje <b>anti-humani globulin</b> – antitelo koje premošćava IgG ili komplement na susednim ćelijama i pravi vidljivu aglutinaciju. Monospecifični reagensi kažu <b>šta</b> je na ćeliji:',
    '<table class="mini"><tr><th>Nalaz</th><th>Tumačenje</th></tr><tr><td>IgG (± C3d)</td><td>topla AIHA (idiopatska, lupus, HLL, limfomi), lekovi</td></tr><tr><td>samo C3d</td><td>hladni aglutinini (IgM se odvoji na 37 °C, komplement ostaje), paroksizmalna hladna hemoglobinurija</td></tr><tr><td>pozitivan posle transfuzije</td><td>odložena hemolitička reakcija – antitela na transfundovane ćelije („mešovito polje”)</td></tr><tr><td>negativan uz jasnu hemolizu</td><td>mehanička (šistociti), defekt membrane/enzima/hemoglobina, PNH, infekcije, toksini – ili AIHA sa malo antitela</td></tr></table>',
    'Pozitivan DAT bez hemolize nalazi se kod malog procenta zdravih i bolničkih pacijenata (IVIG, neki lekovi, hipergamaglobulinemija) – DAT se uvek tumači uz markere hemolize.'] },
  { k: 'case', h: 'Slučaj: jutarnja tamna mokraća i tromboza', b: 'Muškarac 31 godina, umor, ujutru tamna mokraća, sada tromboza jetrinih vena (Budd-Chiari).',
    lab: [['Hb', '88', 'g/L', '130–170', 'l'], ['Retikulociti', '140', '× 10⁹/L', '25–100', 'h'], ['LDH', '2400', 'U/L', '< 250', 'h'], ['Haptoglobin', '< 0,1', 'g/L', '0,3–2', 'l'], ['DAT', 'negativan', '', '', ''], ['PLT', '98', '× 10⁹/L', '150–400', 'l'], ['WBC', '3,1', '× 10⁹/L', '4–10', 'l']],
    qs: [
      { q: 'Na šta treba misliti?', o: ['Paroksizmalna noćna hemoglobinurija (PNH)', 'Topla AIHA', 'Nasledna sferocitoza', 'TTP'], e: 'Intravaskularna DAT-negativna hemoliza + tromboza na neobičnom mestu + citopenije = PNH. Stečeni klon matične ćelije nema GPI-sidrene proteine (CD55, CD59) koji štite od komplementa.' },
      { q: 'Kojim testom se potvrđuje?', o: ['Protočnom citometrijom krvi – nedostatak GPI-proteina (FLAER, CD59, CD24/CD14) na granulocitima i eritrocitima', 'Kumbsovim testom', 'Elektroforezom hemoglobina', 'Biopsijom jetre'], e: 'Protočna citometrija meri veličinu PNH klona. Lečenje: inhibitori komplementa i antikoagulacija.' },
    ] },
  { k: 'tf', h: 'Proveri mehanizme', items: [
    ['Kod intravaskularne hemolize test traka za krv u urinu je pozitivna, a u sedimentu nema eritrocita.', true, 'Traka reaguje na hemoglobin (peroksidazna aktivnost hema), a ne na celu ćeliju. Isto daje mioglobin (rabdomioliza).'],
    ['Haptoglobin je pouzdan marker hemolize kod teške ciroze.', false, 'Jetra ga pravi malo – nizak je i bez hemolize. Tada pomažu LDH, retikulociti, bilirubin i razmaz.'],
    ['Kod hladnih aglutinina DAT je tipično pozitivan na C3d.', true, 'IgM se na 37 °C odvoji od ćelije, a komplement koji je aktivirao ostaje vezan.'],
  ] },
]);

/* ---------- Koagulacija ---------- */
const SVG_KOAG = `<svg viewBox="0 0 330 260" role="img" aria-label="Ćelijski model koagulacije">${MK('mko')}
<rect x="6" y="8" width="318" height="62" rx="10" class="bx"/><text x="14" y="26" class="b">1. Početak</text><text x="14" y="43" class="sm">povreda → tkivni faktor + VIIa → malo Xa →</text><text x="14" y="58" class="sm">malo trombina (meri ga <tspan class="tA">PT</tspan>)</text>
<rect x="6" y="88" width="318" height="62" rx="10" class="bxW"/><text x="14" y="106" class="b">2. Pojačanje</text><text x="14" y="123" class="sm">trombin aktivira trombocite, V, VIII i XI</text><text x="14" y="138" class="sm">(XII u epruveti – samo <tspan class="tA">aPTT</tspan>)</text>
<rect x="6" y="168" width="318" height="62" rx="10" class="bxA"/><text x="14" y="186" class="b">3. Širenje na trombocitu</text><text x="14" y="203" class="sm">IXa–VIIIa → mnogo Xa; Xa–Va → „eksplozija” trombina</text><text x="14" y="218" class="sm">(meri <tspan class="tA">aPTT</tspan>) → fibrinogen → fibrin → XIII ga umrežava</text>
<path d="M165 70V86" class="lnA" marker-end="url(#mko)"/><path d="M165 150V166" class="lnA" marker-end="url(#mko)"/>
<text x="165" y="252" text-anchor="middle" class="sm">Kočnice: antitrombin (heparin ga pojačava), protein C i S, TFPI</text></svg>`;
dop('l_koag', [
  { k: 't', h: 'Kako koagulacija stvarno radi (ćelijski model)', b: [
    'Klasična „kaskada” sa spoljašnjim i unutrašnjim putem objašnjava testove u epruveti, ali u telu se zgrušavanje odvija na površini ćelija, u tri faze:',
    ['<b>Početak</b>: na mestu povrede tkivni faktor iz zida krvnog suda vezuje faktor VIIa i stvara malo Xa i malo trombina – dovoljno da „upali iskru”.', '<b>Pojačanje</b>: taj mali trombin aktivira trombocite i kofaktore V i VIII, kao i faktor XI.', '<b>Širenje</b>: na aktiviranim trombocitima kompleks IXa–VIIIa („tenaza”) pravi mnogo Xa, a Xa–Va („protrombinaza”) daje eksploziju trombina → fibrin.'],
    'Zato hemofilija A i B (manjak VIII ili IX) teško krvare iako je „spoljašnji put” očuvan – iskra postoji, ali nema pojačanja. A manjak XII ne krvari jer XII u telu nije potreban.'],
    v: SVG_KOAG,
    key: 'PT meri početnu iskru (VII) + zajednički put; aPTT meri pojačanje i širenje (VIII, IX, XI) + zajednički put.' },
  { k: 't', h: 'Kočnice i trombofilija', b: [
    'Prirodni antikoagulansi: <b>antitrombin</b> (inaktivira trombin i Xa; heparin ga ubrzava ~1000 puta), <b>protein C</b> i njegov kofaktor <b>protein S</b> (razgrađuju Va i VIIIa), TFPI.',
    ['Nasledni manjak antitrombina, proteina C ili S, faktor V Leiden (Va otporan na aktivirani protein C) i protrombin G20210A povećavaju rizik venske tromboze.', '<b>Kada NE testirati</b>: u akutnoj trombozi (proteini se troše), na heparinu (antitrombin ↓), na varfarinu (protein C i S ↓ – zavise od vitamina K), na DOAK (lažni nalazi funkcionalnih testova), u trudnoći i uz estrogen (protein S ↓). Genetski testovi (FV Leiden, protrombin) ne zavise od terapije.', 'Rezultat retko menja lečenje prve tromboze – testiranje ima smisla kod mladih, neobičnih lokalizacija, jake porodične anamneze, i pre odluke o dužini terapije u specifičnim situacijama.'] ] },
  { k: 't', h: 'Von Willebrand bolest: najčešći nasledni poremećaj krvarenja', b: [
    'Von Willebrand faktor (vWF) lepi trombocite za oštećen zid krvnog suda i čuva faktor VIII od razgradnje. Manjak daje krvarenje iz sluzokoža: obilne menstruacije, krvarenje iz nosa, posle vađenja zuba.',
    ['<b>PT normalan, aPTT normalan ili blago produžen</b> (samo ako je FVIII nizak) – rutinski testovi često propuste bolest.', 'Testovi: <b>vWF antigen, vWF aktivnost</b> (vezivanje za GPIb), <b>FVIII</b>; odnos aktivnost/antigen < 0,7 upućuje na kvalitativni tip 2.', 'vWF raste kod stresa, upale, trudnoće, estrogena i napora (može sakriti bolest – ponoviti); osobe krvne grupe O imaju ~25 % niži vWF.'] ],
    key: 'Obilne menstruacije + krvarenje iz sluzokoža + normalni PT/aPTT → vWF antigen, aktivnost i FVIII.' },
  { k: 'case', h: 'Slučaj: obilne menstruacije od prve', b: 'Devojka 17 godina, od prve menstruacije obilna krvarenja, česta krvarenja iz nosa, dugo krvarenje posle vađenja umnjaka. Majka ima slične tegobe.',
    lab: [['Hb', '104', 'g/L', '120–155', 'l'], ['Feritin', '5', 'µg/L', '15–150', 'l'], ['PLT', '245', '× 10⁹/L', '150–400', ''], ['PT (INR)', '1,0', '', '0,8–1,2', ''], ['aPTT', '36', 's', '25–36', ''], ['vWF antigen', '0,32', 'IU/mL', '0,5–1,6', 'l'], ['vWF aktivnost', '0,30', 'IU/mL', '0,5–1,6', 'l'], ['FVIII', '0,45', 'IU/mL', '0,5–1,5', 'l']],
    qs: [
      { q: 'Dijagnoza?', o: ['Von Willebrand bolest tip 1 (kvantitativni manjak)', 'Hemofilija A', 'ITP', 'Normalan nalaz'], e: 'Antigen i aktivnost su podjednako sniženi (odnos ~0,9 → tip 1), FVIII blago nizak. Autozomno nasleđivanje – zato i majka.' },
      { q: 'Zašto je aPTT normalan?', o: ['FVIII je samo blago snižen – aPTT se produžava tek kad FVIII padne ispod ~0,3–0,4', 'Greška laboratorije', 'vWF nema veze sa aPTT', 'Zbog manjka gvožđa'], e: 'Normalni koagulacioni testovi ne isključuju poremećaj krvarenja – anamneza krvarenja je ključna.' },
    ] },
]);

/* ---------- Pankreas ---------- */
const SVG_PANK = `<svg viewBox="0 0 330 220" role="img" aria-label="Mehanizam akutnog pankreatitisa">${MK('mpk')}
<rect x="6" y="8" width="150" height="54" rx="10" class="bx"/><text x="81" y="28" text-anchor="middle" class="b">Okidač</text><text x="81" y="45" text-anchor="middle" class="sm">kamen, alkohol, TG ↑,</text><text x="81" y="57" text-anchor="middle" class="sm">Ca ↑, ERCP, lekovi</text>
<rect x="174" y="8" width="150" height="54" rx="10" class="bxW"/><text x="249" y="28" text-anchor="middle" class="b">U acinusu</text><text x="249" y="45" text-anchor="middle" class="sm">tripsinogen → tripsin</text><text x="249" y="57" text-anchor="middle" class="sm">pre vremena</text>
<rect x="174" y="88" width="150" height="54" rx="10" class="bxB"/><text x="249" y="108" text-anchor="middle" class="b">Samosvarivanje</text><text x="249" y="125" text-anchor="middle" class="sm">lipaza, elastaza, fosfolipaza</text><text x="249" y="137" text-anchor="middle" class="sm">→ nekroza, enzimi u krv</text>
<rect x="6" y="88" width="150" height="54" rx="10" class="bxB"/><text x="81" y="108" text-anchor="middle" class="b">Upala (SIRS)</text><text x="81" y="125" text-anchor="middle" class="sm">citokini → curenje</text><text x="81" y="137" text-anchor="middle" class="sm">tečnosti, Hct ↑, urea ↑</text>
<rect x="6" y="166" width="318" height="48" rx="10" class="bxA"/><text x="165" y="186" text-anchor="middle" class="b">Organi: bubreg (kreatinin), pluća (pO₂), cirkulacija</text><text x="165" y="203" text-anchor="middle" class="sm">težinu određuje odgovor organizma, ne količina enzima u krvi</text>
<path d="M156 35H172" class="lnA" marker-end="url(#mpk)"/><path d="M249 62V86" class="lnA" marker-end="url(#mpk)"/><path d="M174 115H158" class="lnA" marker-end="url(#mpk)"/><path d="M81 142V164" class="lnA" marker-end="url(#mpk)"/></svg>`;
dop('l_pank', [
  { k: 't', h: 'Kako pankreas sam sebe svari', b: [
    'Pankreas pravi enzime u neaktivnom obliku (tripsinogen i drugi zimogeni) i aktiviraju se tek u crevu. Kod pankreatitisa se <b>tripsin aktivira prerano, u samoj ćeliji</b> – zbog zastoja (kamen na papili), toksičnog dejstva alkohola, masnih kiselina iz triglicerida, kalcijuma. Tripsin aktivira ostale enzime i tkivo počinje da se vari.',
    'Enzimi „cure” u krv – zato rastu lipaza i amilaza – ali <b>težinu</b> bolesti određuje sistemski upalni odgovor: citokini povećavaju propustljivost krvnih sudova, tečnost odlazi u tkiva (hematokrit raste, bubreg dobija manje krvi – urea i kreatinin rastu), mogu otkazati pluća i bubreg.',
    '<b>Atlanta klasifikacija</b>: blagi (bez otkazivanja organa i lokalnih komplikacija), umereno teški (prolazno otkazivanje organa < 48 h ili lokalne komplikacije), teški (otkazivanje organa > 48 h). Smrtnost teškog oblika je 20–40 %.'],
    v: SVG_PANK },
  { k: 't', h: 'CA 19-9 i pankreas: šta marker može, a šta ne', b: [
    ['CA 19-9 <b>nije test za otkrivanje</b> karcinoma pankreasa – kod malih tumora je često normalan.', 'Lažno visok: <b>holestaza</b> bilo kog uzroka (kamen, holangitis – može biti i > 1000), pankreatitis, ciroza, bolesti pluća i štitaste žlezde.', 'Oko 5–10 % ljudi (Lewis-negativni) uopšte ne može da ga stvara – kod njih je uvek nizak, čak i kod uznapredovalog tumora.', 'Koristan je za <b>praćenje</b> poznatog tumora (odgovor na lečenje, povratak bolesti), uvek u istoj laboratoriji i istom metodom, i tumači se posle rešavanja holestaze.'],
    'Novi dijabetes posle 50. godine uz gubitak težine je klinički znak koji traži snimanje pankreasa – ne čeka se marker.'],
    key: 'Visok CA 19-9 uz žuticu prvo znači holestazu. Normalan CA 19-9 ne isključuje karcinom.' },
]);

/* ---------- DKA: dopuna ---------- */
dop('l_dkah', [
  { k: 't', h: 'Zašto se bez insulina telo „kiseli”', b: [
    'Insulin je hormon sitosti: kaže jetri da prestane da pravi glukozu i masnom tkivu da čuva mast. Kada ga nema (tip 1, teška bolest, preskočen insulin), a glukagon, kortizol i adrenalin rastu (infekcija, stres), događaju se tri stvari:',
    ['<b>Jetra pravi glukozu</b> iz glikogena i aminokiselina, a mišić je ne uzima → hiperglikemija.', '<b>Masno tkivo oslobađa masne kiseline</b>; jetra ih, pod glukagonom, pretvara u ketokiseline (acetoacetat, β-hidroksibutirat) – brže nego što ih tkiva mogu da potroše → acidoza.', '<b>Bubreg gubi glukozu</b> i sa njom vodu, natrijum, kalijum i fosfat (osmotska diureza) → dehidratacija, pad funkcije bubrega, sve veća glukoza.'],
    'Kussmaul-ovo disanje je pokušaj pluća da izbace CO₂ i ublaže acidozu; miris acetona daje aceton nastao iz acetoacetata. Povraćanje i bol u trbuhu su deo acidoze (ne znače nužno hirurški problem).'] },
  { k: 'tf', h: 'Proveri mehanizme DKA', items: [
    ['U DKA je PaCO₂ tipično nizak.', true, 'Respiratorna kompenzacija metaboličke acidoze; očekivani PaCO₂ ≈ 1,5 × HCO₃ + 8 (± 2) mmHg (Wintersova formula). Viši PaCO₂ znači da pluća ne prate – zamor ili dodatni respiratorni problem.'],
    ['Amilaza i lipaza mogu biti povišene u DKA i bez pankreatitisa.', true, 'Nespecifično povišenje je često; dijagnoza pankreatitisa zahteva i kliniku i snimanje.'],
    ['Leukocitoza u DKA uvek znači infekciju.', false, 'Stres hormoni i ketoza podižu leukocite i bez infekcije (često 15–20); infekciju sugerišu temperatura, CRP/prokalcitonin i jako levo skretanje.'],
  ] },
]);
