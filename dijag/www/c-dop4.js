/* Dopune 4: jetra i bubreg – mehanizmi, kinetika, ciroza, nefron, proteinurija */
'use strict';

/* ---------- Enzimi jetre ---------- */
const SVG_HEPC2 = `<svg viewBox="0 0 330 240" role="img" aria-label="Gde se u hepatocitu nalaze enzimi">
<rect x="10" y="20" width="230" height="180" rx="18" class="bx"/><text x="20" y="40" class="b">Hepatocit</text>
<rect x="30" y="56" width="120" height="52" rx="10" class="bxW"/><text x="90" y="76" text-anchor="middle" class="sm b">citoplazma</text><text x="90" y="92" text-anchor="middle" class="sm">ALT, deo AST, LDH</text>
<ellipse cx="95" cy="150" rx="62" ry="30" class="bxB"/><text x="95" y="146" text-anchor="middle" class="sm b">mitohondrija</text><text x="95" y="162" text-anchor="middle" class="sm">~80 % AST</text>
<rect x="164" y="56" width="70" height="130" rx="8" class="bxA"/><text x="199" y="78" text-anchor="middle" class="sm b">membrana</text><text x="199" y="94" text-anchor="middle" class="sm b">kanalića</text><text x="199" y="120" text-anchor="middle" class="sm">ALP</text><text x="199" y="136" text-anchor="middle" class="sm">GGT</text><text x="199" y="152" text-anchor="middle" class="sm">5'-NT</text>
<rect x="248" y="56" width="76" height="130" rx="10" class="bxA"/><text x="286" y="78" text-anchor="middle" class="sm b">žučni</text><text x="286" y="92" text-anchor="middle" class="sm b">kanalić</text><text x="286" y="120" text-anchor="middle" class="sm">zastoj žuči</text><text x="286" y="136" text-anchor="middle" class="sm">→ ćelija</text><text x="286" y="152" text-anchor="middle" class="sm">pravi više</text><text x="286" y="168" text-anchor="middle" class="sm">ALP i GGT</text>
<text x="165" y="218" text-anchor="middle" class="sm">Blago oštećenje → curi citoplazma (ALT).</text><text x="165" y="233" text-anchor="middle" class="sm">Teško → i mitohondrije (AST ↑↑).</text></svg>`;
const F_KIN = LINE({ xmax: 14, ymax: 5000, ymin: 0, xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [1000, 2000, 3000, 4000, 5000], xl: 'dani', yl: 'ALT U/L', al: 'Kinetika ALT po uzroku',
  s: [{ p: [[0, 40], [1, 4600], [2, 2600], [3, 1200], [4, 600], [6, 200], [8, 90], [14, 50]], c: 'b', l: 'ishemija / paracetamol', lx: 2.2, ly: 3600, la: 'start' },
    { p: [[0, 60], [2, 600], [4, 1300], [6, 1800], [8, 1600], [10, 1100], [12, 700], [14, 450]], c: 'a', l: 'akutni hepatitis', lx: 6.3, ly: 2000, la: 'start' },
    { p: [[0, 40], [0.5, 700], [1.5, 300], [3, 120], [5, 60], [14, 40]], c: 'd', l: 'kamen', lx: 1.3, ly: 1000, la: 'start' }] });
dop('l_enz', [
  { k: 't', h: 'Gde enzimi stanuju u ćeliji', b: [
    'Da bi se nalaz razumeo, pomaže da se zna <b>odakle</b> enzim „curi”:',
    ['<b>ALT</b> je u citoplazmi hepatocita, a skoro ga nema u drugim tkivima – zato je najspecifičniji za jetru. Poluživot ~47 h.', '<b>AST</b> je oko 80 % u mitohondrijama, i ima ga mnogo u mišiću, srcu i eritrocitima. Poluživot ~17 h – zato posle akutnog oštećenja AST pada brže od ALT-a.', '<b>ALP i GGT</b> su vezani za membranu žučnog kanalića. Kod zastoja žuči ćelija ih <b>pojačano stvara</b> (indukcija), pa rastu sporije – za 1–2 dana – i padaju sporo (ALP poluživot ~7 dana).'],
    'Zato <b>AST > ALT</b> znači dublje oštećenje (mitohondrije – alkohol, ishemija, ciroza) ili vanjetreni izvor (mišić), a „čist” ALT porast tipično masnu jetru ili virusno/toksično oštećenje u ranoj fazi. Alkohol uz to troši piridoksal-fosfat (B6), koji je ALT-u potrebniji nego AST-u – još jedan razlog za odnos AST/ALT > 2.'],
    v: SVG_HEPC2 },
  { k: 't', h: 'Kinetika: oblik krive otkriva uzrok', b: [
    ['<b>Ishemijski hepatitis</b> (šok, srčani zastoj, teška hipotenzija) i <b>paracetamol</b>: transaminaze skoče na hiljade u prvih 24–48 h i <b>brzo padaju</b> (za 50 % za 1–3 dana). LDH je jako visok (ALT/LDH < 1,5 govori za ishemiju), bilirubin raste kasnije i umereno, često i kreatinin (isti uzrok – šok).', '<b>Akutni virusni ili autoimuni hepatitis</b>: porast traje danima, vrh je kasniji, pad spor (nedeljama); bilirubin prati.', '<b>Kamen u holedohusu</b>: ALT može prolazno skočiti i preko 500–1000 U/L u prvih sat-dva (nagli pritisak u žučnim putevima) – pa naglo pasti, dok ALP, GGT i bilirubin rastu narednih dana. Visok ALT ne isključuje opstrukciju!'],
    'Zato je uvek korisno ponoviti enzime za 24–48 h – brzina pada je dijagnostički podatak.'],
    v: F_KIN,
    key: 'Hiljade + brz pad + LDH ↑↑ = ishemija/toksin. Spor rast i pad = hepatitis. Kratak skok ALT pa ALP/GGT = kamen.' },
  { k: 'case', h: 'Slučaj: posle pokušaja samoubistva', b: 'Žena 22 godine, pre ~30 h uzela „mnogo” tableta paracetamola. Mučnina, bol ispod desnog rebarnog luka.',
    lab: [['ALT', '3850', 'U/L', '< 35', 'h'], ['AST', '4200', 'U/L', '< 35', 'h'], ['Bilirubin', '48', 'µmol/L', '< 21', 'h'], ['INR', '2,6', '', '0,8–1,2', 'h'], ['Kreatinin', '165', 'µmol/L', '45–90', 'h'], ['Laktat', '4,1', 'mmol/L', '< 2', 'h'], ['pH', '7,26', '', '7,35–7,45', 'l'], ['Paracetamol', '18', 'mg/L', '', '']],
    qs: [
      { q: 'Mehanizam oštećenja?', o: ['Toksični metabolit (NAPQI) troši glutation i razara hepatocite oko centralne vene', 'Autoimuni hepatitis', 'Opstrukcija žučnih puteva', 'Hemoliza'], e: 'Normalno se paracetamol vezuje za glukuronid i sulfat; kod predoziranja višak ide u NAPQI. Kad se glutation potroši, NAPQI uništava ćelije. N-acetilcistein obnavlja glutation – daje se i kasno, i kada je nivo leka već nizak.' },
      { q: 'Šta najviše govori o težini?', o: ['INR, pH/laktat, kreatinin i encefalopatija – pokazatelji otkazivanja jetre', 'Visina ALT', 'Visina AST', 'Nivo paracetamola posle 30 h'], e: 'Visina transaminaza govori koliko je ćelija umrlo, ne koliko ih je ostalo. Acidoza, rastući INR i kreatinin su kriterijumi za upućivanje na transplantaciju (Kings College).' },
    ] },
  { k: 't', h: 'ALT stalno blago povišen: sistematska potraga', b: [
    'Kod hroničnog blagog porasta (> 6 meseci), posle isključivanja alkohola i lekova i potvrde da je izvor jetra, traže se uzroci koje laboratorija može da otkrije:',
    '<table class="mini"><tr><th>Uzrok</th><th>Analiza</th></tr><tr><td>masna jetra (MASLD)</td><td>trigliceridi, glukoza/HbA1c, ultrazvuk, FIB-4</td></tr><tr><td>hemohromatoza</td><td>saturacija transferina (&gt; 45 %) i feritin → HFE</td></tr><tr><td>autoimuni hepatitis</td><td>IgG ↑, ANA, ASMA (anti-glatki mišić), anti-LKM1</td></tr><tr><td>Vilsonova bolest (&lt; 40 god.)</td><td>ceruloplazmin ↓, bakar u 24-h urinu ↑</td></tr><tr><td>manjak α1-antitripsina</td><td>α1-antitripsin (i slaba α1 zona na elektroforezi)</td></tr><tr><td>celijakija</td><td>tTG-IgA uz ukupni IgA</td></tr><tr><td>štitasta, nadbubreg</td><td>TSH; ređe kortizol</td></tr><tr><td>mišić (nije jetra)</td><td>CK</td></tr></table>',
    '<b>Vilsonova bolest</b> u akutnoj formi ima tipičan potpis: hemoliza (bakar oštećuje eritrocite), vrlo <b>nizak ALP</b> (ALP/bilirubin < 4) i AST/ALT > 2,2.'] },
], 'Slučaj: posle srčanog zastoja');

/* ---------- Bilirubin, ciroza ---------- */
dop('l_bili', [
  { k: 't', h: 'Ciroza: šta laboratorija meri i zašto', b: [
    'Kod ciroze transaminaze mogu biti <b>normalne</b> – malo je preostalih ćelija koje bi umirale. Težinu pokazuju testovi <b>funkcije</b> i <b>portne hipertenzije</b>:',
    ['<b>Albumin ↓</b> – jetra ga sporo pravi (poluživot ~3 nedelje, pa pada sporo); <b>INR ↑</b> – faktori zgrušavanja imaju poluživot od sati (VII ~6 h), pa INR najbrže pokazuje akutni pad funkcije.', '<b>Trombociti ↓</b> – uvećana slezina ih zadržava i jetra pravi manje trombopoetina; prvi i često najraniji znak portne hipertenzije.', '<b>Bilirubin ↑</b>, <b>natrijum ↓</b> (razblaženje – telo zadržava vodu zbog „praznih” krvnih sudova), <b>kreatinin ↑</b> (hepatorenalni sindrom; kreatinin pritom potcenjuje oštećenje jer je mišićna masa mala).', '<b>Gama-globulini ↑</b> (beta-gama premošćavanje na elektroforezi), <b>glukoza ↓</b> u teškoj insuficijenciji.'],
    '<b>MELD skor</b> (bilirubin, INR, kreatinin; noviji MELD-Na i MELD 3.0 dodaju natrijum i albumin) predviđa tromesečnu smrtnost i redosled za transplantaciju. <b>Child-Pugh</b> kombinuje bilirubin, albumin, INR, ascites i encefalopatiju (klase A, B, C).',
    'Paradoks: INR je produžen, ali pacijent nije „antikoagulisan” – pada i proizvodnja proteina C i S, pa je ravnoteža krhka i moguća je i tromboza (portna vena).'],
    key: 'Ciroza: ALT može biti normalan. Gledaj albumin, INR, trombocite, bilirubin, Na i kreatinin – to su MELD i Child-Pugh.' },
  { k: 't', h: 'Amonijak: najosetljiviji uzorak u laboratoriji', b: [
    ['Amonijak nastaje iz proteina i bakterija u crevu; zdrava jetra ga pretvara u ureu. Kod ciroze i portosistemskih šantova raste i deluje na mozak (hepatična encefalopatija).', '<b>Uzorkovanje</b>: bez stezanja podveze i stiskanja pesnice (mišić oslobađa amonijak), EDTA ili heparin, <b>odmah na led</b> i analiza u roku od 30 minuta. U uzorku koji stoji amonijak raste ~20 % na sat (deaminacija aminokiselina iz eritrocita). Hemoliza i pušenje pre vađenja ga povećavaju.', 'Vrednost <b>ne korelira dobro</b> sa težinom encefalopatije i nije potrebna za dijagnozu kod poznate ciroze; najkorisnija je kada je <b>normalna</b> – tada je hepatična encefalopatija malo verovatna i traži se drugi uzrok poremećaja svesti.', 'Visok amonijak bez bolesti jetre: valproat, poremećaji ciklusa uree, krvarenje u GIT, jak napor, infekcije urinarnog trakta bakterijama koje razlažu ureu uz zastoj urina.'] ],
    key: 'Amonijak: bez podveze, na led, 30 minuta. Normalan nalaz ima veću vrednost od visokog.' },
  { k: 'case', h: 'Slučaj: alkoholni hepatitis', b: 'Muškarac 48 godina, dugogodišnje pijenje, poslednje 3 nedelje žut, temperatura, uvećana bolna jetra.',
    lab: [['AST', '210', 'U/L', '< 35', 'h'], ['ALT', '72', 'U/L', '< 35', 'h'], ['GGT', '890', 'U/L', '< 55', 'h'], ['Bilirubin', '245', 'µmol/L', '< 21', 'h'], ['INR', '1,9', '', '0,8–1,2', 'h'], ['MCV', '104', 'fL', '80–98', 'h'], ['WBC', '17', '× 10⁹/L', '4–10', 'h'], ['Albumin', '27', 'g/L', '35–52', 'l']],
    qs: [
      { q: 'Zašto AST nije u hiljadama iako je bolest teška?', o: ['Kod alkoholnog hepatitisa AST je tipično < 300–400 U/L i odnos AST/ALT > 2; visina enzima ne odražava težinu', 'Greška laboratorije', 'Zbog hemolize', 'Jer nije hepatitis'], e: 'AST > 500 kod alkoholičara navodi na drugi uzrok (paracetamol, ishemija, virus). Težinu ovde pokazuju bilirubin i INR.' },
      { q: 'Šta objedinjuje MCV 104 i GGT 890?', o: ['Direktan toksični efekat alkohola (na srž i indukcija GGT) – markeri hroničnog pijenja', 'Manjak B12', 'Hipotireoza', 'Holestaza zbog kamena'], e: 'Makrocitoza od alkohola nastaje i bez manjka folata; povlači se posle 2–4 meseca apstinencije. Leukocitoza je deo upalnog odgovora, ali se uvek traži infekcija.' },
    ] },
]);

/* ---------- Bubreg: nefron i proteinurija ---------- */
const SVG_NEF = `<svg viewBox="0 0 330 270" role="img" aria-label="Nefron i šta koji deo radi">${MK('mnf')}
<circle cx="46" cy="46" r="32" class="bxA"/><text x="46" y="42" text-anchor="middle" class="sm b">glomerul</text><text x="46" y="56" text-anchor="middle" class="sm">filter</text>
<rect x="92" y="14" width="232" height="60" rx="10" class="bx"/><text x="100" y="32" class="b">Proksimalni tubul (~65 %)</text><text x="100" y="48" class="sm">glukoza, aminokiseline, HCO₃⁻, fosfat, urat,</text><text x="100" y="62" class="sm">mali proteini (β2-mikroglobulin), Na, voda</text>
<rect x="92" y="88" width="232" height="46" rx="10" class="bx"/><text x="100" y="106" class="b">Henleova petlja</text><text x="100" y="122" class="sm">Na-K-2Cl (furosemid) → koncentrovanje urina</text>
<rect x="92" y="148" width="232" height="46" rx="10" class="bx"/><text x="100" y="166" class="b">Distalni tubul</text><text x="100" y="182" class="sm">NaCl (tiazidi), Ca (PTH)</text>
<rect x="92" y="208" width="232" height="56" rx="10" class="bxW"/><text x="100" y="226" class="b">Sabirni kanalić</text><text x="100" y="242" class="sm">aldosteron: Na unutra, K i H⁺ napolje</text><text x="100" y="256" class="sm">ADH: voda (akvaporin-2)</text>
<path d="M78 46H90" class="lnA" marker-end="url(#mnf)"/><path d="M82 74V236H90" class="ln" marker-end="url(#mnf)"/>
<text x="10" y="120" class="sm b">Kvar</text><text x="10" y="136" class="sm">glomerula →</text><text x="10" y="150" class="sm">albumin, Er</text><text x="10" y="172" class="sm">Kvar tubula →</text><text x="10" y="186" class="sm">gubi šta</text><text x="10" y="200" class="sm">bi vratio</text></svg>`;
dop('l_bub', [
  { k: 't', h: 'Nefron: filter i fabrika za povraćaj', b: [
    'Glomeruli dnevno profiltriraju oko <b>180 L</b> plazme; u mokraći završi 1–2 L. Sve ostalo tubuli vrate. Zato bolest bubrega ima dva lica:',
    ['<b>Kvar filtra (glomerul)</b> – pada GFR (kreatinin raste) ili filter „propušta”: albumin, eritrociti (dismorfni, cilindri) u urinu.', '<b>Kvar povraćaja (tubul)</b> – GFR može biti skoro normalan, ali se gubi ono što tubul vraća. Proksimalni tubul (Fanconijev sindrom): glukoza u urinu uz normalnu glukozu u krvi, fosfat (hipofosfatemija), bikarbonat (acidoza sa normalnim anjonskim procepom), urat, mali proteini. Uzroci: mijelom (laki lanci), lekovi (tenofovir, ifosfamid), teški metali, Vilsonova bolest.', '<b>Kvar koncentrovanja</b> (petlja, sabirni kanalić): velika količina razblaženog urina – litijum, hiperkalcemija, hipokalemija, srpasta anemija.'],
    'Diuretici su „živi dokaz” ove mape: furosemid deluje na petlju (gubi se Na, K, Ca, Mg), tiazidi na distalni tubul (gube se Na i K, ali se <b>Ca zadržava</b> – zato tiazidi mogu otkriti blagi hiperparatireoidizam i izazvati hiponatremiju).'],
    v: SVG_NEF,
    key: 'Glomerul = filter (GFR, albumin, eritrociti). Tubul = povraćaj (glukoza, fosfat, HCO₃⁻, mali proteini, koncentrovanje).' },
  { k: 't', h: 'Tri vrste proteinurije', b: [
    '<table class="mini"><tr><th>Tip</th><th>Mehanizam</th><th>Šta se nalazi</th></tr><tr><td><b>Glomerulska</b></td><td>oštećen filter propušta albumin (i veće proteine)</td><td>albumin dominira; UACR ↑; kod nefrotskog sindroma &gt; 3,5 g/dan</td></tr><tr><td><b>Tubulska</b></td><td>mali proteini se filtriraju normalno, ali se ne vraćaju</td><td>β2-mikroglobulin, α1-mikroglobulin, RBP; albumin malo; ukupni protein/kreatinin &gt;&gt; albumin/kreatinin</td></tr><tr><td><b>Prelivna</b></td><td>u krvi ima previše malog proteina</td><td>slobodni laki lanci (mijelom – Bence Jones), mioglobin, hemoglobin</td></tr></table>',
    '<b>Važna zamka</b>: test traka za proteine reaguje uglavnom na <b>albumin</b> – laki lanci kod mijeloma mogu dati negativnu traku uz ogroman gubitak proteina. Ako je ukupni protein u urinu mnogo veći od albumina, misli na tubulsku ili prelivnu proteinuriju i uradi imunofiksaciju urina i slobodne lake lance u serumu.',
    'Prolazna proteinurija bez bolesti: groznica, jak napor, ortostatska (samo u uspravnom položaju – jutarnji prvi urin je normalan) – zato se nalaz potvrđuje ponavljanjem.'],
    key: 'Ukupni protein >> albumin u urinu → laki lanci ili tubul. Traka ih ne vidi.' },
  { k: 'q', h: 'Šta se krije iza nesklada?', q: 'Muškarac 67 godina, kreatinin 180 µmol/L, test traka: protein negativan. Ukupni protein/kreatinin u urinu 280 mg/mmol, albumin/kreatinin 12 mg/mmol. Kalcijum 2,85 mmol/L, Hb 98 g/L.',
    o: ['Prelivna proteinurija lakim lancima – mijelom (cast nefropatija); slobodni laki lanci i imunofiksacija', 'Ortostatska proteinurija', 'Dijabetesna nefropatija', 'Lažno pozitivan ukupni protein'], e: 'Ogroman nesklad (protein >> albumin) uz negativnu traku znači protein koji traka ne vidi – laki lanci. Hiperkalcemija, anemija i oštećenje bubrega (CRAB) dopunjuju sliku.' },
  { k: 't', h: 'Kreatinin kasni za bubregom', b: [
    ['Kada GFR naglo padne (npr. šok, kontrast), kreatinin <b>ne skoči odmah</b> – nakuplja se postepeno i stabilno stanje dostiže tek posle 24–72 h. Zato rani kreatinin potcenjuje oštećenje, a eGFR formule u AKI <b>ne važe</b> (pretpostavljaju stabilno stanje).', 'Količina urina (< 0,5 mL/kg/h duže od 6 h) je zato ravnopravan KDIGO kriterijum i često raniji signal.', 'U oporavku je obrnuto: kreatinin pada sporo iako se GFR već popravio.', 'Kod teško bolesnih sa malom mišićnom masom (i velikom nadoknadom tečnosti – razblaženje) kreatinin može ostati „normalan” uz značajan pad GFR. Cistatin C i praćenje diureze pomažu.'] ],
    key: 'Kreatinin je tromi svedok: u AKI kasni, eGFR tada ne važi, a diureza je raniji znak.' },
  { k: 'case', h: 'Slučaj: posle pada, ostao ležati dva dana', b: 'Muškarac 78 godina pronađen na podu posle 2 dana. Tamna mokraća.',
    lab: [['CK', '48 000', 'U/L', '< 190', 'h'], ['Kreatinin', '290', 'µmol/L', '60–110', 'h'], ['K', '6,4', 'mmol/L', '3,5–5,1', 'h'], ['Ca', '1,85', 'mmol/L', '2,15–2,55', 'l'], ['Fosfat', '2,6', 'mmol/L', '0,8–1,5', 'h'], ['Urat', '720', 'µmol/L', '200–420', 'h'], ['Urin: traka krv', '+++', '', '', 'h'], ['Urin: eritrociti', '0–2', '/vp', '', '']],
    qs: [
      { q: 'Mehanizam?', o: ['Rabdomioliza – mioglobin oštećuje tubule; iz mišića izlaze K, fosfat, urat', 'Glomerulonefritis', 'Hemoliza', 'Prerenalna azotemija bez oštećenja'], e: 'Traka reaguje na hem iz mioglobina (pozitivna „krv” bez eritrocita). Mioglobin u kiseloj sredini tubula precipitira i stvara cilindre, a slobodni hem oštećuje ćelije. Lečenje: obilna nadoknada tečnosti.' },
      { q: 'Zašto je kalcijum nizak?', o: ['Taloži se sa fosfatom u oštećenom mišiću (u oporavku se oslobađa – moguća hiperkalcemija)', 'Zbog manjka PTH', 'Greška EDTA', 'Zbog manjka vitamina D'], e: 'Hipokalcemiju u rabdomiolizi ne treba agresivno nadoknađivati ako nema simptoma – kasnije se Ca vraća iz mišića.' },
    ] },
], 'Slučaj: povraćanje i lekovi');
