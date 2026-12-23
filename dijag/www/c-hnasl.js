/* Hematologija: nasledne anemije – talasemije, srpasta anemija i hemoglobinopatije, membranopatije i enzimopatije (sferocitoza, G6PD, piruvat-kinaza), vežbaonica */
'use strict';

/* ---------- crteži ---------- */
/* hromatogram HPLC: pikovi [poz, visina, oznaka] */
function HPLCtr(y0, peaks, title) {
  const g = (x, m, h, w) => h * Math.exp(-((x - m) ** 2) / (2 * w * w));
  let d = '';
  for (let x = 40; x <= 320; x += 2) { let v = 0; for (const [m, h, , w] of peaks) v += g(x, m, h, w || 6); d += `${x === 40 ? 'M' : 'L'}${x} ${(y0 - v).toFixed(1)}`; }
  return `<text x="40" y="${y0 - 62}" class="sm b">${title}</text><path d="M40 ${y0}H320" class="ln"/><path d="${d}" style="fill:none;stroke:#2f6fb0;stroke-width:1.6"/>` +
    peaks.filter((p) => p[2]).map(([m, h, l]) => `<text x="${m}" y="${(y0 - Math.min(h, 46) - 5).toFixed(1)}" text-anchor="middle" class="sm">${l}</text>`).join('');
}
const SVG_HPLC = `<svg viewBox="0 6 330 264" role="img" aria-label="HPLC hemoglobina: normalno, beta-talasemijsko nosilaštvo, HbAS">
${HPLCtr(80, [[80, 6, 'F <1 %'], [150, 46, 'A0'], [210, 5, 'A2 2,6 %', 4]], 'normalno')}
${HPLCtr(165, [[80, 10, 'F 2 %'], [150, 44, 'A0'], [210, 12, 'A2 5,4 %', 4]], 'β-talasemijsko nosilaštvo')}
${HPLCtr(250, [[80, 5, ''], [150, 30, 'A0 ~58 %'], [210, 5, 'A2', 4], [270, 22, 'S ~38 %', 5]], 'nosilac HbS (HbAS)')}
<text x="320" y="266" text-anchor="end" class="sm">vreme zadržavanja →</text></svg>`;

const SVG_GLOB = `<svg viewBox="0 0 330 202" role="img" aria-label="Alfa i beta globinski geni i oblici talasemija">
<text x="10" y="16" class="sm b">α-geni: 4 (hromozom 16)</text>
${[0, 1, 2, 3, 4].map((k) => { const y = 30 + k * 32; const lab = ['normalno', 'tihi nosilac', 'α-talasemija trag', 'bolest HbH', 'Hb Bart – hidrops'][k]; return [0, 1, 2, 3].map((i) => `<rect x="${10 + i * 22}" y="${y}" width="18" height="18" rx="4" class="${i < 4 - k ? 'bxA' : 'bxB'}"/>`).join('') + `<text x="102" y="${y + 13}" class="sm">${lab}</text>`; }).join('')}
<text x="214" y="16" class="sm b">β-geni: 2 (hrom. 11)</text>
${[[0, 'normalno'], [1, 'nosilac'], [2, 'major']].map(([k, lab], j) => { const y = 30 + j * 48; return [0, 1].map((i) => `<rect x="${214 + i * 24}" y="${y}" width="20" height="20" rx="4" class="${i < 2 - k ? 'bxA' : 'bxB'}"/>`).join('') + `<text x="264" y="${y + 14}" class="sm">${lab}</text>`; }).join('')}
<text x="10" y="194" class="sm">zeleno = gen radi, crveno = ne radi; intermedija – blaži β-defekti</text></svg>`;

/* ================= 1. TALASEMIJE ================= */
addLesson({
  id: 'l_tal', m: 'hem', ic: '🧬', min: 24,
  t: 'Talasemije: kada fali jedan lanac globina',
  d: 'Građa hemoglobina (HbA, HbA2, HbF), mehanizam (višak nesparenih lanaca, neefikasna eritropoeza), α-talasemije (1–4 gena, HbH, Hb Bart), β-talasemije (nosilaštvo, intermedija, major), krvna slika nosioca (mikrocitoza sa visokim brojem eritrocita, Mentzerov indeks), HPLC i kapilarna elektroforeza (HbA2 > 3,5 %, HbF), zamke (manjak gvožđa snižava HbA2, δ-talasemija), preopterećenje gvožđem i praćenje, savetovanje partnera',
  uvod: 'Hemoglobin odrasle osobe (HbA) čine <b>dva α i dva β lanca</b>. Talasemija znači da se jedan od lanaca stvara <b>premalo ili nimalo</b> – ne zato što je lanac pogrešan, već zato što ga nema dovoljno. Problem nije samo manjak hemoglobina: preostali, <b>nespareni lanci</b> talože se u eritroblastima i ubijaju ih još u srži. Kod nas (Mediteran, Balkan) β-talasemijsko nosilaštvo nije retko i najčešći je razlog mikrocitoze koja se pogrešno leči gvožđem.',
  pre: ['l_kks', 'l_anem', 'l_fe'],
  cilj: ['objasniš mehanizam talasemija', 'razlikuješ oblike α- i β-talasemija', 'prepoznaš nosioca po krvnoj slici', 'protumačiš HbA2 i HbF na HPLC', 'izbegneš zamke (gvožđe, δ-talasemija) i znaš šta se prati'],
  rel: ['l_anem', 'l_fe', 'l_hist', 'l_razmaz', 'l_hemoh', 'l_srp', 'l_nanvez'],
  steps: [
    { k: 't', h: 'Hemoglobini i mehanizam', b: [
      '<table class="mini"><tr><th>Hemoglobin</th><th>Lanci</th><th>Odrasli</th><th>Napomena</th></tr><tr><td><b>HbA</b> (A0)</td><td>α₂β₂</td><td>~97 %</td><td>glavni</td></tr><tr><td><b>HbA2</b></td><td>α₂δ₂</td><td>2,2–3,3 %</td><td>raste kod β-talasemije</td></tr><tr><td><b>HbF</b></td><td>α₂γ₂</td><td>&lt; 1 %</td><td>fetalni; posle rođenja pada do ~6–12 meseca</td></tr></table>',
      ['<b>β-talasemija</b>: β-lanaca nema dovoljno → višak <b>α-lanaca</b> (nerastvorljivi, talože se) → eritroblasti umiru u srži = <b>neefikasna eritropoeza</b>; srž se širi (kosti lica i lobanje), EPO i eritropoeza rastu, a hepcidin pada → organizam <b>upija gvožđe</b> i bez transfuzija.', '<b>α-talasemija</b>: višak <b>β-lanaca</b> (kod odraslih) stvara <b>HbH (β₄)</b>, a kod fetusa višak γ-lanaca <b>Hb Bart (γ₄)</b>. Ovi tetrameri su rastvorljiviji, ali ne predaju kiseonik i oksidišu → više hemolize nego neefikasne eritropoeze.', 'Zato se kod β-talasemije kompenzatorno povećavaju HbA2 i HbF (δ i γ se vezuju za višak α), a kod α-talasemije HbA2 je normalan ili nizak.'] ],
      key: 'β-tal: višak α → smrt eritroblasta; HbA2 ↑. α-tal: višak β/γ → HbH, Hb Bart.' },
    { k: 't', h: 'Oblici α- i β-talasemija', b: [
      ['<b>α-talasemija</b> (četiri gena, delecije su najčešće):', ['1 gen ne radi – <b>tihi nosilac</b>: krvna slika normalna ili MCV na donjoj granici;', '2 gena – <b>α-talasemija trag</b>: mikrocitoza i hipohromija, Hb normalan ili blago snižen, <b>HbA2 normalan</b> → dijagnoza DNK analizom (posle isključenja manjka gvožđa i β-nosilaštva);', '3 gena – <b>bolest HbH</b>: umerena hemolitička anemija (Hb 70–100 g/L), splenomegalija, HbH vidljiv na HPLC/elektroforezi i kao „<b>loptice za golf</b>” inkluzije posle bojenja briljantnim krezil plavim;', '4 gena – <b>Hb Bart hidrops</b> fetusa – nespojivo sa životom bez intrauterinih transfuzija (rizik i za majku – preeklampsija).'], '<b>β-talasemija</b> (mutacije, β⁰ = nema lanca, β⁺ = smanjen):', ['<b>nosilac (minor)</b>: blaga ili bez anemije, izražena mikrocitoza, <b>HbA2 > 3,5 %</b>; bez simptoma, ne leči se – ne davati gvožđe bez dokazanog manjka;', '<b>intermedija</b> (sada „bez stalnih transfuzija”): Hb 70–100, splenomegalija, preopterećenje gvožđem iz creva, ekstramedularna hematopoeza;', '<b>major</b> (Kulijeva anemija): teška anemija od 6.–24. meseca (kada HbF opada), zavisnost od transfuzija, HbF vrlo visok, HbA odsutan (β⁰/β⁰).'] ] ],
      v: SVG_GLOB,
      key: 'α: 1 – tih, 2 – trag (HbA2 normalan, DNK), 3 – HbH, 4 – hidrops. β: nosilac (HbA2 > 3,5 %), intermedija, major.' },
    { k: 't', h: 'Nosilac u krvnoj slici', b: [
      ['<b>Mikrocitoza</b> (MCV 60–75 fL) i <b>niski MCH</b> (< 27 pg), ali <b>broj eritrocita normalan ili visok</b> (> 5,5 × 10¹²/L) i <b>RDW normalan ili blago povišen</b> – srž pravi mnogo malih, ali ujednačenih ćelija. Hb normalan ili blago snižen.', 'Kod manjka gvožđa je obrnuto: broj eritrocita nizak, RDW visok, anemija u srazmeri sa mikrocitozom.', '<b>Mentzerov indeks</b> = MCV (fL) / RBC (× 10¹²/L): <b>< 13</b> govori za talasemiju, <b>> 13</b> za manjak gvožđa. Primer: MCV 64, RBC 6,1 → 10,5. Postoje i drugi indeksi (Green-King, Shine-Lal); nijedan nije dovoljno pouzdan da zameni HbA2 i feritin – služe samo za usmeravanje.', 'Razmaz: mikrociti, hipohromija, <b>ciljaste ćelije (meta)</b>, <b>bazofilne punktacije</b>; histogram eritrocita uzak i pomeren ulevo.', 'Feritin je kod nosilaca normalan (može biti i nešto viši) – <b>nizak feritin</b> znači da postoji i manjak gvožđa.'] ],
      key: 'Mikrocitoza + visok RBC + normalan RDW + normalan feritin → misli na talasemiju (Mentzer < 13).' },
    { k: 't', h: 'HPLC i elektroforeza hemoglobina', b: [
      ['<b>HPLC</b> (tečna hromatografija katjonske izmene) i <b>kapilarna elektroforeza</b> razdvajaju hemoglobine po naelektrisanju i kvantifikuju HbA2, HbF i varijante (S, C, E, D…).', '<b>HbA2 > 3,5 %</b> (obično 4–7 %) = β-talasemijsko nosilaštvo; granična zona ~3,3–3,8 % – ponoviti, gvožđe, DNK. HbF blago povišen kod dela nosilaca.', '<b>Zamke</b>:', ['<b>manjak gvožđa snižava HbA2</b> → nosilac sa udruženim manjkom gvožđa može imati normalan HbA2; ponoviti posle nadoknade;', '<b>δ-talasemija</b> u istoj osobi snižava HbA2 i „sakrije” β-nosilaštvo;', 'HbA2 je povišen i kod megaloblastne anemije, hipertireoze, HIV terapije; na HPLC <b>HbE</b> izlazi u istom prozoru kao HbA2 (vrednost > 10 % je sumnjiva – to je HbE, ne HbA2);', 'α-talasemija trag: HbA2 normalan ili snižen – HPLC je ne dokazuje.'], '<b>HbF povišen</b>: β-talasemija, δβ-talasemija (HbF 5–20 %, HbA2 normalan), nasledna perzistencija HbF (HPFH – bez anemije), trudnoća, oporavak srži, mijelodisplazija, kod dece do 1 godine normalno više.', 'Varijanta na HPLC se <b>ne potvrđuje samo vremenom zadržavanja</b> – potrebna druga metoda (elektroforeza, DNK).'] ],
      v: SVG_HPLC,
      key: 'HbA2 > 3,5 % = β-nosilac. Gvožđe snižava HbA2; HbE u prozoru A2; α-trag – DNK.' },
    { k: 't', h: 'Praćenje teških oblika i savetovanje', b: [
      ['<b>Preopterećenje gvožđem</b>: transfuzije (svaka jedinica ~200–250 mg gvožđa) + pojačana apsorpcija (nizak hepcidin) → jetra, srce, endokrine žlezde. Praćenje: <b>feritin</b> (orijentaciono svaka 3 meseca; nespecifičan – raste i u upali), <b>saturacija transferina</b>, MRI T2* srca i jetre (najpouzdanije), funkcija jetre. Helatori: deferoksamin, deferipron (rizik agranulocitoze – <b>nedeljna krvna slika</b>), deferasiroks (prati se kreatinin i proteinurija).', '<b>Endokrine posledice</b> (laboratorija ih otkriva): hipogonadizam, zastoj rasta, dijabetes, hipotireoza, hipoparatireoidizam, osteoporoza, manjak vitamina D.', 'Transfuzije: cilj Hb pre transfuzije ~95–105 g/L (gasi neefikasnu eritropoezu); fenotipski usaglašena krv (aloimunizacija); kod splenektomiranih – Howell-Jolly telašca, trombocitoza, rizik infekcija i tromboza.', 'Novije terapije: luspatercept (poboljšava sazrevanje eritroblasta), genska terapija, transplantacija matičnih ćelija.', '<b>Savetovanje</b>: ako su <b>oba partnera nosioci β-talasemije</b>, rizik za β-talasemiju major je <b>25 %</b> u svakoj trudnoći → prenatalna dijagnostika. Zato se kod trudnice sa mikrocitozom testira i partner. Nosilac β + nosilac HbS = rizik HbS/β-talasemije (srpasta bolest).'] ],
      key: 'Feritin, saturacija, MRI T2*; helatori – krvna slika i kreatinin. Oba partnera nosioci → 25 % rizik.' },
    { k: 'case', h: 'Slučaj: „anemija” koja ne odgovara na gvožđe', b: 'Žena 26 godina, poreklom sa juga Italije, godinu dana uzima gvožđe zbog „mikrocitne anemije”. Bez krvarenja.',
      lab: [['Hb', '112', 'g/L', '120–150', 'l'], ['RBC', '5,9', '× 10¹²/L', '3,8–5,2', 'h'], ['MCV', '63', 'fL', '80–100', 'l'], ['MCH', '19', 'pg', '27–33', 'l'], ['RDW', '14,8', '%', '< 15', ''], ['Feritin', '186', 'µg/L', '15–150', 'h'], ['HbA2 (HPLC)', '5,6', '%', '2,2–3,3', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['β-talasemijsko nosilaštvo – prekinuti gvožđe', 'Manjak gvožđa', 'Anemija hronične bolesti', 'α-talasemija trag'], e: 'Mentzer 63/5,9 = 10,7; HbA2 5,6 %; feritin čak povišen od nepotrebnog gvožđa.' },
        { q: 'Planira trudnoću. Šta je važno?', o: ['Testirati partnera (krvna slika, HbA2/HPLC)', 'Ništa', 'Splenektomija', 'Stalno gvožđe'], e: 'Dva nosioca – 25 % rizik β-talasemije major.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Nosilac β-talasemije obično ima visok broj eritrocita.', true, 'Mnogo malih ćelija.'],
      ['HbA2 dokazuje α-talasemiju trag.', false, 'Normalan – potrebna DNK analiza.'],
      ['Manjak gvožđa može lažno sniziti HbA2.', true, 'Ponoviti posle nadoknade.'],
      ['Kod β-talasemije major simptomi počinju odmah po rođenju.', false, 'Posle 6 meseci, kada HbF opada.'],
      ['Kod teških talasemija hepcidin je nizak i crevo upija višak gvožđa.', true, 'Eritroferon iz eritroblasta koči hepcidin.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Pristup anemiji; gvožđe; histogrami; razmaz; hemohromatoza; srpasta anemija; vežbaonica.', to: ['l_anem', 'l_fe', 'l_hist', 'l_razmaz', 'l_hemoh', 'l_srp', 'l_nanvez'] },
    { k: 'sum', pts: ['Talasemija = premalo jednog globinskog lanca; višak drugog oštećuje ćelije.', 'α: 1–4 gena (trag – DNK, HbH, Bart); β: nosilac, intermedija, major.', 'Nosilac: MCV ↓, RBC ↑, RDW normalan, feritin normalan; Mentzer < 13.', 'HbA2 > 3,5 %; zamke – gvožđe, δ-tal, HbE.', 'Teški oblici: preopterećenje gvožđem, endokrine posledice; oba partnera nosioci → 25 %.'] },
  ],
  test: [
    { q: 'MCV 66, RBC 6,2, feritin 80, HbA2 2,6 %:', o: ['Misliti na α-talasemiju trag (DNK)', 'β-nosilaštvo', 'Manjak gvožđa', 'Normalan nalaz'], e: 'Mikrocitoza sa visokim RBC, normalan feritin i HbA2.' },
    { q: 'Mentzerov indeks MCV 72 / RBC 4,0 = 18:', o: ['Govori više za manjak gvožđa', 'Govori za talasemiju', 'Dijagnostikuje α-talasemiju', 'Nevažan'], e: '> 13.' },
    { q: 'Prve „loptice za golf” inkluzije posle bojenja briljantnim krezil plavim:', o: ['Bolest HbH', 'β-talasemija minor', 'Sferocitoza', 'G6PD'], e: 'Taloženje β₄.' },
  ],
});

/* ================= 2. SRPASTA ANEMIJA ================= */
addLesson({
  id: 'l_srp', m: 'hem', ic: '🌙', min: 22,
  t: 'Srpasta anemija i druge hemoglobinopatije (S, C, E, D)',
  d: 'Mehanizam HbS (polimerizacija u deoksi stanju), HbAS, HbSS, HbSC i HbS/β-talasemija, laboratorija (srpaste ćelije, retikulociti, Howell-Jolly, test rastvorljivosti i njegove zamke, HPLC), krize (vazookluzivna, akutni grudni sindrom, sekvestracija, aplastična – parvovirus), praćenje (HbS % kod transfuzija izmene, hidroksiurea i HbF), HbC, HbE, HbD, nestabilni hemoglobini i hemoglobini visokog afiniteta, uticaj varijanti na HbA1c',
  uvod: 'Kod talasemija lanca je <b>premalo</b>, a kod hemoglobinopatija lanac je <b>pogrešan</b> – jedna zamenjena aminokiselina menja ponašanje cele molekule. Najpoznatija je <b>HbS</b>: kada preda kiseonik, molekuli se lepe u dugačka vlakna i eritrocit postaje krut i srpast. Takve ćelije zapušavaju male krvne sudove i brzo se razgrađuju – bolest je istovremeno <b>hemolitička i vaskularna</b>.',
  pre: ['l_tal', 'l_hemol'],
  cilj: ['objasniš mehanizam srpljenja', 'razlikuješ nosilaštvo i oblike srpaste bolesti', 'izabereš i protumačiš testove (rastvorljivost, HPLC)', 'prepoznaš krize po laboratoriji', 'znaš uticaj varijanti hemoglobina na druge analize (HbA1c)'],
  rel: ['l_tal', 'l_hemol', 'l_razmaz', 'l_dm', 'l_nanvez'],
  steps: [
    { k: 't', h: 'Mehanizam i oblici', b: [
      ['<b>HbS</b>: zamena glutaminske kiseline valinom na 6. mestu β-lanca. U <b>deoksi</b> obliku hidrofobni valin se vezuje za susedni molekul → <b>polimeri</b> → kruta srpasta ćelija. Srpljenje podstiču: <b>hipoksija, acidoza, dehidracija (visok MCHC), hladnoća, infekcija</b>. HbF ometa polimerizaciju – zato bolest počinje posle 6. meseca i zato hidroksiurea (podiže HbF) pomaže.', '<table class="mini"><tr><th>Genotip</th><th>HPLC</th><th>Klinika</th></tr><tr><td><b>HbAS</b> (nosilac)</td><td>HbA ~60 %, HbS ~35–40 %</td><td>bez anemije; retko hematurija, poremećaj koncentrovanja urina, rizik pri ekstremnom naporu/dehidraciji</td></tr><tr><td><b>HbSS</b></td><td>HbS 80–95 %, HbF 2–20 %, <b>HbA 0</b></td><td>teška hemolitička anemija (Hb 60–90), krize</td></tr><tr><td><b>HbSC</b></td><td>HbS ~50 %, HbC ~50 %</td><td>blaža anemija, ali retinopatija, avaskularna nekroza</td></tr><tr><td><b>HbS/β⁰-tal</b></td><td>HbS + HbA2 ↑, HbA 0, <b>mikrocitoza</b></td><td>kao HbSS</td></tr><tr><td><b>HbS/β⁺-tal</b></td><td>HbS > HbA (obrnuto od nosioca!), HbA2 ↑</td><td>blaža</td></tr></table>',
      'Ključ za HPLC: kod nosioca je <b>HbA > HbS</b>; ako je <b>HbS > HbA</b>, to nije prosto nosilaštvo (S/β⁺ ili transfundovan HbSS).'] ],
      key: 'HbS polimerizuje bez kiseonika; nosilac HbA > HbS; HbSS bez HbA; HbF štiti.' },
    { k: 't', h: 'Laboratorijski testovi i zamke', b: [
      ['<b>Krvna slika kod HbSS</b>: Hb 60–90 g/L, <b>retikulociti visoki</b>, MCV normalan (mikrocitoza → misli na udruženu talasemiju), leukocitoza i trombocitoza bazalno; LDH, indirektni bilirubin ↑, haptoglobin ↓.', '<b>Razmaz</b>: srpaste ćelije, ciljaste ćelije (posebno HbSC – i kristali HbC), <b>Howell-Jolly telašca</b> (slezina „infarkcirana” – funkcionalna asplenija od detinjstva → infekcije pneumokokom).', '<b>Test rastvorljivosti</b> (redukujući agens taloži HbS – mutno): brz trijažni test, <b>ne razlikuje AS od SS</b>; lažno negativan kod <b>odojčadi</b> (mnogo HbF) i pri Hb < 70–80 g/L ili HbS < 20 %; lažno pozitivan kod hiperlipidemije, paraproteinemije. Nikada sam za dijagnozu.', '<b>HPLC/elektroforeza</b> + potvrda varijante drugom metodom ili DNK. Neonatalni skrining (u mnogim zemljama) na kapljici krvi.', '<b>Posle transfuzije</b> u HPLC se vidi HbA davaoca – genotip se ne tumači 3–4 meseca; tada pomaže DNK.', '<b>HbA1c</b>: varijante S, C, E, D mogu interferirati sa nekim HPLC i imunohemijskim metodama, a kod HbSS (kratak život eritrocita) HbA1c je <b>lažno nizak</b> bez obzira na metodu → koristiti glukozu, fruktozamin ili CGM. Laboratorija treba da prijavi uočenu varijantu.'] ],
      key: 'Test rastvorljivosti ne razlikuje AS/SS i lažno je negativan kod odojčadi – potvrda HPLC/DNK. HbA1c kod hemolize lažno nizak.' },
    { k: 't', h: 'Krize i praćenje', b: [
      '<table class="mini"><tr><th>Kriza</th><th>Laboratorija</th></tr><tr><td><b>Vazookluzivna</b> (bol)</td><td>Hb blizu bazalnog, LDH ↑, leukocitoza (ne mora biti infekcija)</td></tr><tr><td><b>Akutni grudni sindrom</b></td><td>pad Hb, hipoksemija, novi infiltrat, trombociti padaju – hitna transfuzija (često izmenska)</td></tr><tr><td><b>Sekvestracija u slezini</b> (deca)</td><td><b>nagli pad Hb</b>, retikulociti visoki, slezina naglo uvećana, trombociti ↓</td></tr><tr><td><b>Aplastična kriza</b> (parvovirus B19)</td><td><b>nagli pad Hb sa retikulocitima ≈ 0</b> – parvovirus IgM/PCR; prolazi za 7–10 dana</td></tr><tr><td>Hiperhemoliza (posle transfuzije)</td><td>Hb pada ispod pretransfuzijskog, LDH ↑↑, retikulociti padaju</td></tr></table>',
      ['<b>Transfuzija izmene</b>: cilj <b>HbS < 30 %</b> (moždani udar, grudni sindrom, pre velike operacije) – HbS % se meri HPLC pre i posle. Ukupni Hb ne podizati iznad ~100–110 g/L (viskoznost).', '<b>Hidroksiurea</b>: prati se <b>HbF</b> (cilj > 20 %), MCV (raste – znak uzimanja leka), neutrofili i trombociti (mijelosupresija).', 'Deca: transkranijalni dopler za rizik moždanog udara; svi: penicilinska profilaksa i vakcine (asplenija). Hronično: bubreg (albuminurija, hipostenurija), plućna hipertenzija, preopterećenje gvožđem.'] ],
      key: 'Retikulociti ≈ 0 + pad Hb = aplastična (parvovirus); retikulociti ↑ + slezina = sekvestracija. Izmena: HbS < 30 %. Hidroksiurea: HbF, MCV, neutrofili.' },
    { k: 't', h: 'Druge varijante hemoglobina', b: [
      ['<b>HbC</b> (Glu6Lys): homozigoti – blaga hemoliza, mnogo <b>ciljastih ćelija</b>, kristali HbC; nosioci bez tegoba. Značaj: HbSC.', '<b>HbE</b> (jugoistočna Azija): mikrocitoza kao kod talasemije (sintetiše se smanjeno); HbE/β-talasemija – može biti teška. Na HPLC u prozoru HbA2 (25–30 % kod nosioca!).', '<b>HbD-Punjab</b>: nosioci bez tegoba; HbSD – srpasta bolest.', '<b>Nestabilni hemoglobini</b> (npr. Hb Köln): hemoliza sa Heinzovim telašcima, test izopropanolom pozitivan.', '<b>Hemoglobini visokog afiniteta</b> za kiseonik: <b>eritrocitoza</b> bez JAK2, EPO normalan/visok, <b>nizak P50</b> (gasna analiza venske krvi sa izračunatim P50) – deo obrade eritrocitoze kod mladih sa porodičnom anamnezom.', '<b>Methemoglobinemije</b> (nasledne – HbM, manjak citohrom b5 reduktaze; stečene – lekovi, nitriti): cijanoza sa normalnim pO₂, pulsni oksimetar ~85 %, MetHb meri CO-oksimetar.'] ],
      key: 'HbC – ciljaste ćelije; HbE – mikrocitoza i lažno visok „A2”; visokog afiniteta – eritrocitoza i nizak P50.' },
    { k: 'case', h: 'Slučaj: dete i nagli pad hemoglobina', b: 'Dečak 7 godina, HbSS, bazalni Hb 82 g/L. Pre nedelju dana temperatura i osip na obrazima; sada bled i malaksao, slezina se ne palpira.',
      lab: [['Hb', '41', 'g/L', 'bazalno 82', 'l'], ['Retikulociti', '4', '× 10⁹/L', 'bazalno ~250', 'l'], ['Leukociti / trombociti', '8,1 / 260', '', '', ''], ['Bilirubin', '18', 'µmol/L', 'bazalno 45', '']],
      qs: [
        { q: 'Uzrok?', o: ['Aplastična kriza – parvovirus B19 (IgM/PCR), transfuzija', 'Sekvestracija u slezini', 'Hiperhemoliza', 'Manjak gvožđa'], e: 'Retikulociti skoro nula, bilirubin pao (manje hemolize jer nema novih ćelija), slezina nije velika.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Pozitivan test rastvorljivosti znači srpastu anemiju.', false, 'I nosilac je pozitivan.'],
      ['Kod nosioca HbS je HbA veći od HbS.', true, 'HbS ~35–40 %.'],
      ['Kod HbSS HbA1c može biti lažno nizak.', true, 'Kratak život eritrocita.'],
      ['Hidroksiurea deluje podizanjem HbF.', true, 'HbF koči polimerizaciju.'],
      ['Hemoglobin visokog afiniteta daje anemiju.', false, 'Eritrocitozu.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Talasemije; hemoliza; razmaz; dijabetes (HbA1c); vežbaonica.', to: ['l_tal', 'l_hemol', 'l_razmaz', 'l_dm', 'l_nanvez'] },
    { k: 'sum', pts: ['HbS polimerizuje u deoksi obliku; hipoksija, acidoza, dehidracija pogoršavaju.', 'Nosilac HbA > HbS; HbSS bez HbA; HbS/β-tal – mikrocitoza, HbA2 ↑.', 'Rastvorljivost – samo trijaža; HPLC + potvrda; transfuzija menja sliku 3–4 meseca.', 'Aplastična kriza: retikulociti ≈ 0; sekvestracija: slezina; izmena do HbS < 30 %.', 'HbC, HbE, nestabilni, visokog afiniteta, MetHb; HbA1c nepouzdan.'] },
  ],
  test: [
    { q: 'HPLC: HbS 62 %, HbA 26 %, HbA2 5,1 %, MCV 68, bez transfuzija:', o: ['HbS/β⁺-talasemija', 'HbAS', 'HbSS', 'HbSC'], e: 'HbS > HbA, povišen HbA2, mikrocitoza.' },
    { q: 'Odojče 2 meseca, test rastvorljivosti negativan – isključuje HbSS?', o: ['Ne – visok HbF daje lažno negativan rezultat; HPLC/DNK', 'Da', 'Da, ako je Hb normalan', 'Samo kod devojčica'], e: 'Neonatalni skrining HPLC.' },
  ],
});

/* ================= 3. MEMBRANA I ENZIMI ================= */
addLesson({
  id: 'l_membr', m: 'hem', ic: '🫧', min: 24,
  t: 'Nasledna sferocitoza, G6PD i piruvat-kinaza',
  d: 'Membrana eritrocita (spektrin, ankirin, band 3), nasledna sferocitoza – krvna slika (MCHC > 360, hiperdense ćelije, sferociti, retikulociti), DAT negativan, EMA test i osmotska fragilnost, komplikacije (žučni kamenci, parvovirus, megaloblastna kriza), eliptocitoza i ovalocitoza; G6PD – pentozni put i glutation, okidači (fava, lekovi), Heinzova telašca i ugrizne ćelije, kada je test lažno normalan, testiranje pre primakina/dapsona/rasburikaze; piruvat-kinaza – ehinociti, 2,3-BPG, preopterećenje gvožđem',
  uvod: 'Eritrocit nema jedro ni mitohondrije – ne može da popravi ni membranu ni enzime. Živi 120 dana zahvaljujući <b>savitljivoj membrani</b> i dvema „mašinama”: <b>glikolizi</b> (energija – ATP) i <b>pentoznom putu</b> (zaštita od oksidacije – NADPH i glutation). Nasledni kvar bilo kog od ta tri dela skraćuje život eritrocita: membrana – <b>sferocitoza</b>; zaštita – <b>G6PD</b>; energija – <b>piruvat-kinaza</b>.',
  pre: ['l_hemol', 'l_razmaz'],
  cilj: ['objasniš kako kvar membrane stvara sferocit', 'postaviš dijagnozu nasledne sferocitoze i razlikuješ je od AIHA', 'objasniš oksidativnu hemolizu kod G6PD i okidače', 'izbegneš lažno normalan G6PD test', 'prepoznaš manjak piruvat-kinaze'],
  rel: ['l_hemol', 'l_razmaz', 'l_kks', 'l_hll', 'l_tal', 'l_nanvez'],
  steps: [
    { k: 't', h: 'Nasledna sferocitoza: mehanizam i krvna slika', b: [
      ['Membranski lipidni dvosloj je „prikovan” za mrežu <b>spektrina</b> preko <b>ankirina</b>, <b>band 3</b> i proteina 4.2. Kod sferocitoze (najčešće autozomno dominantno; mutacije ankirina, band 3, spektrina) veza je slaba → ćelija gubi delove membrane u obliku mehurića → <b>manje membrane za istu zapreminu = lopta</b>. Sferocit je krut i slezina ga zadržava i razgrađuje (ekstravaskularna hemoliza).', '<b>Krvna slika</b>: anemija od blage do teške (ili kompenzovana), <b>retikulociti ↑</b>, <b>MCHC > 360 g/L</b> (jedan od retkih stvarnih uzroka visokog MCHC), MCV normalan ili nizak, RDW ↑; analizatori pokazuju povećan udeo <b>hiperdenznih ćelija</b> (% Hyper).', '<b>Razmaz</b>: <b>sferociti</b> – mali, okrugli, bez centralnog prosvetljenja; retikulociti (polihromazija).', 'Hemoliza: indirektni bilirubin ↑, LDH ↑ (umereno), haptoglobin ↓; splenomegalija; <b>žučni kamenci</b> (pigmentni) već kod dece i mladih.', 'Kod novorođenčeta: produžena žutica (može zahtevati fototerapiju ili transfuziju izmene) – sferocite je teško tumačiti zbog normalne neonatalne morfologije.'] ],
      key: 'Slaba veza membrane → gubi membranu → sferocit; MCHC > 360, retikulociti ↑, DAT negativan.' },
    { k: 't', h: 'Dijagnoza sferocitoze i komplikacije', b: [
      ['<b>Prvo isključiti AIHA</b>: <b>DAT (Kumbsov test) negativan</b> kod sferocitoze; sferociti nastaju i kod tople AIHA, posle transfuzije (ABO hemolitička bolest novorođenčeta), opekotina, ujeda zmije, sepse klostridijumom.', 'Porodična anamneza + tipična krvna slika + DAT negativan često su dovoljni za dijagnozu.', '<b>EMA test</b> (protočna citometrija; boja eozin-5-maleimid se vezuje za band 3): smanjena fluorescencija kod sferocitoze – osetljiv i specifičan, brz.', '<b>Osmotska fragilnost</b> (eritrociti u rastvorima NaCl sve manje koncentracije): sferociti pucaju pri višoj koncentraciji – posebno posle inkubacije 24 h; nije specifična (i AIHA).', 'Ostalo: test lize u glicerolu, elektroforeza membranskih proteina, genetika (nejasni slučajevi).', '<b>Komplikacije</b>: <b>aplastična kriza</b> (parvovirus B19 – retikulociti padaju na ~0, nagli pad Hb, često istovremeno u porodici), <b>megaloblastna kriza</b> (pojačana eritropoeza troši <b>folat</b> – nadoknada folne kiseline), hemolitička kriza uz infekciju. Splenektomija (teški oblici, posle 6. godine) ukida anemiju, sferociti ostaju; posle – Howell-Jolly telašca, trombocitoza.', '<b>Eliptocitoza</b> (spektrin): eliptični eritrociti, najčešće bez anemije. <b>Piropoikilocitoza</b> – teška. <b>Jugoistočnoazijska ovalocitoza</b> – stomatociti, otpornost na malariju. <b>Stomatocitoza sa dehidracijom (kserocitoza)</b> – MCHC visok, pseudohiperkalijemija, ne raditi splenektomiju (tromboze).'] ],
      key: 'DAT negativan + EMA smanjen = sferocitoza. Parvovirus → aplastična kriza; folat se troši.' },
    { k: 't', h: 'G6PD: kada eritrocit ne može da se brani', b: [
      ['<b>Glukoza-6-fosfat dehidrogenaza</b> je prvi enzim pentoznog puta i <b>jedini izvor NADPH</b> u eritrocitu; NADPH održava <b>redukovani glutation</b>, koji neutrališe oksidanse. Bez njega oksidansi denaturišu hemoglobin → <b>Heinzova telašca</b> (talog na membrani) → slezina „odgrize” talog (<b>ugrizne ćelije</b>, „bite cells”) ili ćelija pukne u krvotoku (<b>blister ćelije</b>, hemoglobinurija).', '<b>X-vezano</b>: oboleli su uglavnom muškarci; žene heterozigotne su mozaik (deo eritrocita bez enzima) i mogu imati hemolizu. Najčešći enzimski defekt na svetu (Afrika, Mediteran, Bliski istok, Azija – mediteranska varijanta teža od afričke A−).', '<b>Okidači</b> (hemoliza 1–3 dana posle): <b>infekcije</b> (najčešće), <b>fava pasulj</b> (favizam – mediteranska varijanta), lekovi: <b>primakin, tafenokvin, dapson, rasburikaza, metilensko plavo</b>, nitrofurantoin, sulfonamidi (deo), visoke doze vitamina C, naftalin. Metilensko plavo se ne daje za methemoglobinemiju kod G6PD manjka (ne deluje i izaziva hemolizu).', 'Novorođenčad: <b>teška neonatalna žutica</b> (i bez hemolize – smanjena konjugacija) → rizik kernikterusa.', '<b>Laboratorija u akutnoj epizodi</b>: nagli pad Hb, intravaskularna hemoliza (tamna mokraća, haptoglobin ↓↓, LDH ↑, traka urina – krv + bez eritrocita), <b>DAT negativan</b>, razmaz – ugrizne i blister ćelije, Heinzova telašca (supravitalno bojenje). Retikulociti rastu posle 3–5 dana.'] ],
      key: 'G6PD → NADPH → glutation. Oksidans (infekcija, fava, primakin, dapson, rasburikaza) → Heinz, ugrizne ćelije, intravaskularna hemoliza.' },
    { k: 't', h: 'G6PD test: kada laže', b: [
      ['Metode: kvantitativna spektrofotometrija (U/g Hb, uz istovremeno merenje Hb) ili fluorescentni „spot” test (kvalitativno); brzi testovi na mestu pružanja zdravstvene zaštite pre primakina/tafenokvina.', '<b>Lažno normalan</b> rezultat:', ['<b>u akutnoj hemolizi i odmah posle</b> – najstarije ćelije (sa najmanje enzima) su već razgrađene, a mladi retikulociti imaju više enzima → ponoviti <b>2–3 meseca</b> posle epizode, ili tumačiti u odnosu na retikulocite / meriti i enzim koji zavisi od starosti ćelije (npr. heksokinaza) kao kontrolu;', 'posle <b>transfuzije</b> (enzim davaoca) – sačekati ~3 meseca;', 'heterozigotne žene – spot test često normalan; potreban kvantitativni test ili genetika;', 'leukocitoza (leukociti imaju G6PD) – kod kvantitativnog testa iz pune krvi.'], '<b>Kome testirati pre leka</b>: rasburikaza (lečenje sindroma lize tumora – teška hemoliza i methemoglobinemija), primakin/tafenokvin (malarija), dapson; novorođenčad sa teškom žuticom; muškarci sa epizodom akutne hemolize.', 'Lečenje: ukloniti okidač, transfuzija po potrebi; većina epizoda je samoograničena jer novi eritrociti imaju dovoljno enzima.'] ],
      key: 'U akutnoj fazi i posle transfuzije G6PD može biti lažno normalan → ponoviti za 2–3 meseca. Testirati pre rasburikaze, primakina, dapsona.' },
    { k: 't', h: 'Manjak piruvat-kinaze i drugi enzimi', b: [
      ['<b>Piruvat-kinaza (PK)</b> – poslednji korak glikolize; bez nje eritrocit nema dovoljno <b>ATP</b> → ne održava jonske pumpe, dehidrira, krut je → hronična ekstravaskularna hemoliza (autozomno recesivno).', 'Krvna slika: anemija od blage do teške, retikulociti visoki (posebno <b>posle splenektomije</b> – paradoksalno vrlo visoki), <b>nema sferocita</b>, mogu se videti <b>ehinociti</b> (nazubljene ćelije), DAT negativan, MCHC normalan.', '<b>2,3-BPG je povišen</b> (nakuplja se iznad bloka) → hemoglobin lakše predaje kiseonik (P50 ↑) → pacijenti bolje podnose anemiju nego što bi Hb sugerisao.', '<b>Preopterećenje gvožđem</b> i bez transfuzija (neefikasna eritropoeza, nizak hepcidin) – pratiti feritin i saturaciju.', 'Dijagnoza: aktivnost PK (zamke kao kod G6PD – transfuzija, retikulociti; leukociti imaju PK – ukloniti ih filtriranjem), genetika (PKLR). Novi lek: mitapivat (aktivator PK).', 'Retko: manjak pirimidin-5′-nukleotidaze (<b>izrazite bazofilne punktacije</b> – slično trovanju olovom, koje inhibiše isti enzim), heksokinaze, glukoza-6-fosfat izomeraze.', '<b>Nesferocitna DAT-negativna hemoliza od detinjstva</b> = misli na enzimopatiju (G6PD, PK) ili nestabilni hemoglobin.'] ],
      key: 'PK: ATP ↓, ehinociti, bez sferocita, 2,3-BPG ↑, gvožđe ↑. Bazofilne punktacije → pirimidin-5′-nukleotidaza ili olovo.' },
    { k: 'case', h: 'Slučaj: majka i sin sa žuticom', b: 'Mladić 17 godina, povremena žutica, žučni kamenci. Majka operisala slezinu u detinjstvu.',
      lab: [['Hb', '118', 'g/L', '130–170', 'l'], ['MCHC', '372', 'g/L', '320–360', 'h'], ['Retikulociti', '290', '× 10⁹/L', '25–100', 'h'], ['Bilirubin (indir.)', '58', 'µmol/L', '< 17', 'h'], ['DAT', 'negativan', '', '', ''], ['EMA test', 'smanjena fluorescencija (68 %)', '', '', 'l']],
      qs: [
        { q: 'Dijagnoza?', o: ['Nasledna sferocitoza', 'Topla AIHA', 'G6PD', 'Žilberov sindrom'], e: 'Porodica, MCHC visok, retikulociti, DAT negativan, EMA smanjen.' },
        { q: 'Na šta upozoriti ako dobije temperaturu i osip a Hb naglo padne?', o: ['Aplastična kriza (parvovirus) – retikulociti padaju; hitna kontrola', 'Ništa', 'Manjak gvožđa', 'Leukemija'], e: 'Parvovirus B19.' },
      ] },
    { k: 'case', h: 'Slučaj: posle rasburikaze', b: 'Muškarac 58 godina, limfom sa sindromom lize tumora, dobio rasburikazu. Dan kasnije: tamna mokraća, cijanoza, SpO₂ 86 % uz normalan pO₂.',
      lab: [['Hb', '74 (juče 118)', 'g/L', '', 'l'], ['LDH', '1840', 'U/L', '< 250', 'h'], ['Haptoglobin', '< 0,1', 'g/L', '', 'l'], ['DAT', 'negativan', '', '', ''], ['MetHb', '9', '%', '< 1,5', 'h'], ['G6PD (sada)', 'u referentnom opsegu', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Oksidativna hemoliza i methemoglobinemija kod manjka G6PD – test je u akutnoj fazi lažno normalan; ponoviti za 2–3 meseca, ne davati metilensko plavo', 'AIHA', 'TTP', 'Normalan G6PD isključuje manjak'], e: 'Rasburikaza stvara H₂O₂; mladi eritrociti imaju dovoljno enzima.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod nasledne sferocitoze DAT je pozitivan.', false, 'Negativan – to razlikuje od AIHA.'],
      ['MCHC > 360 g/L može biti stvaran nalaz kod sferocitoze.', true, 'Dehidrirani sferociti.'],
      ['Normalan G6PD tokom akutne hemolize isključuje manjak.', false, 'Lažno normalan – mladi eritrociti.'],
      ['Ugrizne ćelije i Heinzova telašca ukazuju na oksidativnu hemolizu.', true, 'G6PD.'],
      ['Kod manjka piruvat-kinaze su sferociti brojni.', false, 'Nema sferocita; ehinociti.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Hemoliza; razmaz; krvna slika (MCHC); HLL (AIHA); talasemije; vežbaonica.', to: ['l_hemol', 'l_razmaz', 'l_kks', 'l_hll', 'l_tal', 'l_nanvez'] },
    { k: 'sum', pts: ['Membrana (sferocitoza), zaštita (G6PD), energija (PK).', 'Sferocitoza: MCHC ↑, retikulociti ↑, DAT negativan, EMA ↓; parvovirus, folat, kamenci.', 'G6PD: X-vezano; oksidansi → Heinz, ugrizne ćelije, intravaskularna hemoliza.', 'G6PD lažno normalan u akutnoj fazi i posle transfuzije; testirati pre rasburikaze/primakina/dapsona.', 'PK: ehinociti, 2,3-BPG ↑, gvožđe ↑.'] },
  ],
  test: [
    { q: 'Sferociti, retikulociti 220, DAT IgG+:', o: ['Topla AIHA', 'Nasledna sferocitoza', 'G6PD', 'PK'], e: 'DAT pozitivan.' },
    { q: 'Muškarac posle fava pasulja: tamna mokraća, ugrizne ćelije:', o: ['Favizam – manjak G6PD', 'Sferocitoza', 'TTP', 'Mioglobinurija'], e: 'Oksidativni stres.' },
    { q: 'Hronična DAT-negativna hemoliza, bez sferocita, posle splenektomije retikulociti 40 %:', o: ['Manjak piruvat-kinaze', 'Sferocitoza', 'β-nosilaštvo', 'Manjak gvožđa'], e: 'Paradoksalni porast retikulocita.' },
  ],
});

/* ================= 4. VEŽBAONICA ================= */
addLesson({
  id: 'l_nanvez', m: 'hem', ic: '🧩', min: 18,
  t: 'Vežbaonica: nasledne anemije',
  d: '12 nalaza – talasemije i manjak gvožđa, HPLC, srpasta anemija i krize, sferocitoza i AIHA, G6PD, piruvat-kinaza',
  uvod: 'Za svaki nalaz: <b>1)</b> da li je problem u <b>proizvodnji</b> (retikulociti niski) ili <b>razgradnji</b> (retikulociti visoki); <b>2)</b> MCV i MCHC; <b>3)</b> razmaz i DAT; <b>4)</b> koji test potvrđuje.',
  pre: ['l_tal', 'l_srp', 'l_membr'],
  cilj: ['razvrstaš nasledne anemije po krvnoj slici i izabereš potvrdni test'],
  rel: ['l_tal', 'l_srp', 'l_membr', 'l_anem', 'l_hemol', 'l_histvez'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Hb', '124 g/L', '130–170', 'l'], ['RBC', '6,4', '4,5–5,9', 'h'], ['MCV', '62 fL', '80–100', 'l'], ['Feritin', '110 µg/L', '', ''], ['HbA2', '5,2 %', '2,2–3,3', 'h']]) + 'Dijagnoza?', o: ['β-talasemijsko nosilaštvo', 'Manjak gvožđa', 'α-talasemija trag', 'Sferocitoza'], e: 'HbA2 > 3,5 %.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['Hb', '96 g/L', '', 'l'], ['RBC', '3,9', '', 'l'], ['MCV', '68 fL', '', 'l'], ['RDW', '19 %', '< 15', 'h'], ['Feritin', '4 µg/L', '15–150', 'l']]) + 'Dijagnoza?', o: ['Manjak gvožđa', 'β-nosilaštvo', 'HbH', 'PK'], e: 'Nizak RBC, visok RDW, nizak feritin (Mentzer 17).' },
    { k: 'q', h: 'Nalaz 3', q: LT([['MCV', '64 fL', '', 'l'], ['RBC', '5,8', '', 'h'], ['Feritin', '6 µg/L', '', 'l'], ['HbA2', '3,1 %', '2,2–3,3', '']]) + 'Može li se isključiti β-nosilaštvo?', o: ['Ne – manjak gvožđa snižava HbA2; ponoviti posle nadoknade', 'Da', 'Da, ako je HbF normalan', 'To je HbH'], e: 'Udruženo stanje.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['Hb', '84 g/L', '', 'l'], ['Retikulociti', 'visoki', '', 'h'], ['Razmaz', 'meta ćelije, „loptice za golf” (krezil plavo)', '', ''], ['HPLC', 'brzi pik HbH 12 %', '', 'h']]) + 'Dijagnoza?', o: ['Bolest HbH (3 α-gena)', 'β-major', 'HbSS', 'Sferocitoza'], e: 'β₄.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['HPLC', 'HbA 59 %, HbS 37 %, HbA2 3,0 %', '', ''], ['Hb', '142 g/L', '', ''], ['MCV', '88 fL', '', '']]) + 'Tumačenje?', o: ['Nosilac HbS (HbAS)', 'HbSS', 'HbS/β⁺', 'HbSC'], e: 'HbA > HbS.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['HbSS, dete', '', '', ''], ['Hb', '38 (bazalno 78)', '', 'l'], ['Retikulociti', '480', '', 'h'], ['Slezina', 'naglo uvećana', '', ''], ['Trombociti', '82', '', 'l']]) + 'Tumačenje?', o: ['Sekvestracija u slezini – hitna transfuzija', 'Aplastična kriza', 'Manjak folata', 'ITP'], e: 'Retikulociti visoki, slezina velika.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['HbSS, na hidroksiurei', '', '', ''], ['HbF', '4 %', 'cilj > 20 %', 'l'], ['MCV', '86 fL (isto kao pre leka)', '', '']]) + 'Na šta posumnjati?', o: ['Neredovno uzimanje leka', 'Odličan odgovor', 'Talasemija', 'Toksičnost'], e: 'HbF i MCV ne rastu.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['MCHC', '378 g/L', '320–360', 'h'], ['Retikulociti', '260', '', 'h'], ['Razmaz', 'sferociti', '', ''], ['DAT', 'negativan', '', ''], ['Hladni aglutinini / lipemija', 'nema', '', '']]) + 'Sledeći test?', o: ['EMA test (protočna citometrija)', 'HbA2', 'G6PD', 'JAK2'], e: 'Nasledna sferocitoza.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['Sferociti', 'da', '', ''], ['DAT', 'IgG + C3d +', '', 'h'], ['Leukociti', '34 (limfociti 29)', '', 'h']]) + 'Tumačenje?', o: ['AIHA uz HLL', 'Nasledna sferocitoza', 'G6PD', 'PK'], e: 'DAT pozitivan.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['Muškarac posle nitrofurantoina', '', '', ''], ['Hb', '82 (pre 140)', '', 'l'], ['Razmaz', 'ugrizne i blister ćelije', '', ''], ['DAT', 'negativan', '', ''], ['Traka urina', 'krv +++, eritrociti 0–1', '', '']]) + 'Dijagnoza?', o: ['Oksidativna hemoliza – manjak G6PD (test ponoviti za 2–3 meseca)', 'AIHA', 'Sferocitoza', 'Kamen u bubregu'], e: 'Hemoglobinurija, ugrizne ćelije.' },
    { k: 'q', h: 'Nalaz 11', q: LT([['Hronična hemoliza od detinjstva', '', '', ''], ['DAT', 'negativan', '', ''], ['Sferociti', 'nema; ehinociti', '', ''], ['Feritin', '820 µg/L, bez transfuzija', '', 'h'], ['G6PD', 'normalan', '', '']]) + 'Sledeći test?', o: ['Aktivnost piruvat-kinaze', 'EMA', 'HbA2', 'JAK2'], e: 'Nesferocitna enzimopatija.' },
    { k: 'q', h: 'Nalaz 12', q: LT([['Hb', '186 g/L', '', 'h'], ['JAK2', 'negativan', '', ''], ['EPO', 'visok-normalan', '', ''], ['P50', '17 mmHg', '~27', 'l'], ['Otac', 'isto „visok Hb”', '', '']]) + 'Tumačenje?', o: ['Hemoglobin visokog afiniteta (nasledna eritrocitoza)', 'PV', 'Talasemija', 'Dehidracija'], e: 'Nizak P50.' },
    { k: 'sum', pts: ['Mikrocitoza + visok RBC + normalan feritin → HbA2 (β) ili DNK (α).', 'Gvožđe snižava HbA2 – ponoviti posle nadoknade.', 'HbAS: HbA > HbS; krize se razlikuju po retikulocitima i slezini.', 'Sferociti + DAT negativan → EMA; DAT pozitivan → AIHA.', 'Oksidans + ugrizne ćelije → G6PD (kasnije); nesferocitna hemoliza → PK.'] },
  ],
  test: [
    { q: 'Retikulociti ≈ 0 i nagli pad Hb kod sferocitoze:', o: ['Aplastična kriza – parvovirus B19', 'Hemolitička kriza', 'Sekvestracija', 'Manjak gvožđa'], e: 'Srž stala.' },
    { q: 'Pre rasburikaze kod muškarca iz Mediterana treba:', o: ['Proveriti G6PD', 'HbA2', 'EMA', 'JAK2'], e: 'Rizik hemolize i methemoglobinemije.' },
  ],
});

(function () {
  const mv = (id, after) => { const i = LES.findIndex((l) => l.id === id); if (i < 0 || LES.findIndex((l) => l.id === after) < 0) return; const [x] = LES.splice(i, 1); LES.splice(LES.findIndex((l) => l.id === after) + 1, 0, x); };
  mv('l_tal', 'l_hemol'); mv('l_srp', 'l_tal'); mv('l_membr', 'l_srp'); mv('l_nanvez', 'l_membr');
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_hemol', ['l_tal', 'l_srp', 'l_membr', 'l_nanvez']); add('l_anem', ['l_tal']); add('l_fe', ['l_tal']); add('l_razmaz', ['l_membr', 'l_srp']); add('l_dm', ['l_srp']); add('l_mpn', ['l_srp']); add('l_hist', ['l_tal']);
})();
