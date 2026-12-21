/* Biohemija: bubreg */
'use strict';
const SVG_GFR = `<svg viewBox="0 0 320 210" role="img" aria-label="Hiperbolični odnos kreatinina i GFR">
<path d="M48 14V174H306" class="ln"/>
<text x="12" y="100" transform="rotate(-90 14 100)" class="sm">kreatinin (µmol/L)</text><text x="180" y="200" class="sm">GFR (mL/min) →</text>
<text x="44" y="30" text-anchor="end" class="sm">600</text><text x="44" y="96" text-anchor="end" class="sm">300</text><text x="44" y="150" text-anchor="end" class="sm">100</text>
<text x="70" y="188" class="sm">15</text><text x="128" y="188" class="sm">30</text><text x="190" y="188" class="sm">60</text><text x="282" y="188" class="sm">120</text>
<rect x="190" y="20" width="114" height="154" style="fill:var(--amber-soft)"/>
<path d="M62 20C80 80 110 120 150 140C190 152 240 160 304 164" class="lnA"/>
<text x="200" y="44" class="sm">„slepi opseg”:</text><text x="200" y="58" class="sm">GFR pada za pola,</text><text x="200" y="72" class="sm">kreatinin raste malo</text>
<text x="96" y="34" class="sm">kod niske GFR:</text><text x="96" y="48" class="sm">mali pad GFR =</text><text x="96" y="62" class="sm">veliki skok</text></svg>`;

addLesson({
  id: 'l_bub', m: 'bio', ic: '🫘', min: 22,
  t: 'Bubreg: kreatinin, eGFR, urea i albuminurija',
  d: 'Šta stvarno meri kreatinin, ograničenja eGFR, akutno oštećenje (prerenalno/renalno/postrenalno), HBB i albumin u urinu',
  uvod: 'Funkciju bubrega meri brzina glomerulske filtracije (GFR), ali nju ne merimo direktno – zaključujemo je iz supstanci koje bubreg izbacuje. Ko razume koliko te supstance (kreatinin, urea, cistatin C) zavise i od drugih stvari, neće pogrešiti ni kod mišićavog sportiste, ni kod krhke bake, ni kod pacijenta posle krvarenja iz creva.',
  cilj: ['objasniš kreatinin i njegov hiperbolični odnos sa GFR', 'navedeš kada eGFR ne važi i kada pomaže cistatin C', 'tumačiš ureu i odnos urea/kreatinin', 'razvrstaš akutno oštećenje bubrega i izračunaš FeNa', 'stadiraš hroničnu bolest bubrega po eGFR i albuminuriji (ACR)'],
  rel: ['l_na', 'l_kal', 'l_abs'],
  steps: [
    { k: 't', h: 'Kreatinin: otpadni proizvod mišića', b: [
      'Kreatin u mišićima se svakodnevno ravnomerno razgrađuje u <b>kreatinin</b>. Kreatinin se slobodno filtrira u glomerulu i malo sekretuje u tubulu, pa njegov nivo u krvi zavisi od dve stvari:',
      ['<b>Koliko se stvara</b> – mišićna masa (muškarac sportista vs. krhka starica), unos kuvanog mesa, suplementi kreatina.', '<b>Koliko se izbacuje</b> – GFR (i, manje, tubulska sekrecija).'],
      'Zato isti kreatinin od 100 µmol/L znači gotovo normalnu funkciju kod mladog mišićavog muškarca, a teško oštećenje kod mršave žene od 85 godina.'],
      key: 'Kreatinin = proizvodnja (mišić) ÷ izlučivanje (GFR). Bez poznavanja mišićne mase kreatinin je nepotpun podatak.' },
    { k: 't', h: 'Hiperbola: slepi opseg i opasan kraj', b: [
      'Odnos kreatinina i GFR je <b>hiperboličan</b>: kada se GFR prepolovi, kreatinin se udvostruči.',
      ['Na početku (GFR 120 → 60) kreatinin raste npr. sa 60 na 120 µmol/L – i dalje „u referenci” kod mnogih! Pola funkcije izgubljeno, a nalaz izgleda normalno.', 'Na kraju (GFR 20 → 10) kreatinin skače npr. sa 350 na 700 – mali gubitak funkcije, veliki skok broja.'],
      'Zbog toga se ne gleda samo da li je kreatinin u referenci, već <b>promena u odnosu na bazalnu vrednost iste osobe</b> i eGFR.'],
      v: SVG_GFR,
      key: 'Porast kreatinina sa 60 na 90 µmol/L kod iste osobe je značajan (≈ trećina funkcije), iako su obe vrednosti „normalne”.' },
    { k: 'q', q: 'Kod pacijentkinje kreatinin pre 6 meseci 55 µmol/L, sada 95 µmol/L (ref. 45–84 → sada blago iznad). Kako to tumačiš?',
      o: ['Značajan pad GFR – skoro 40 %, iako je pomak u apsolutnim brojevima mali', 'Beznačajno, tek je blago iznad granice', 'Laboratorijska varijacija', 'Znak povećane mišićne mase uvek'],
      e: 'Po hiperboli: kreatinin 55 → 95 (≈ 1,7×) znači da je GFR pala na ~58 % prethodne. Treba tražiti uzrok (lekovi, dehidratacija, opstrukcija) – posebno ako je promena brza.' },
    { k: 't', h: 'eGFR i kada ne važi', b: [
      '<b>eGFR</b> (npr. jednačina CKD-EPI) procenjuje GFR iz kreatinina, godina i pola, i normalizuje na 1,73 m² telesne površine. Odlična je za populaciju, ali ima jasna ograničenja:',
      ['<b>Akutno oštećenje bubrega</b> – formula pretpostavlja stabilno stanje; dok kreatinin raste, eGFR <b>precenjuje</b> funkciju.', '<b>Ekstremi mišićne mase</b> – amputacije, paraplegija, kaheksija, starost (precenjuje); bodibilderi (potcenjuje).', '<b>Trudnoća, deca</b> – posebne formule/reference.', '<b>Doziranje lekova</b> kod vrlo malih ili vrlo velikih osoba – bolje je apsolutni klirens (mL/min, ne normalizovano).'],
      '<b>Cistatin C</b> stvaraju sve ćelije sa jedrom, relativno ravnomerno, i ne zavisi od mišića. Kombinovana formula kreatinin + cistatin C je najtačnija. Na cistatin C utiču poremećaji štitaste žlezde i visoke doze kortikosteroida.'],
      tip: 'Neki lekovi (trimetoprim, cimetidin, dolutegravir, neki inhibitori kinaza) blokiraju tubulsku sekreciju kreatinina → kreatinin raste za ~10–30 % bez stvarnog pada GFR. Cistatin C tada pomaže.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Obilan obrok kuvanog mesa može prolazno povećati kreatinin.', true, 'Kuvanjem se kreatin iz mesa delimično pretvara u kreatinin. Zato se savetuje da se izbegava veliki unos mesa ~12 h pre analize.'],
      ['Kod pacijenta sa amputiranim nogama eGFR iz kreatinina obično potcenjuje funkciju.', false, 'Manje mišića → manje kreatinina → nizak kreatinin → eGFR precenjuje funkciju. Cistatin C je tu korisniji.'],
      ['Kod naglog akutnog oštećenja bubrega eGFR verno pokazuje funkciju od prvog sata.', false, 'Kreatinin se nakuplja tokom dana; u prvim satima je još nizak iako je filtracija pala. eGFR se ne koristi u AKI.'],
    ] },
    { k: 't', h: 'Urea: više od bubrega', b: [
      'Urea nastaje u jetri iz amonijaka (razgradnja proteina). Njen nivo zavisi od:',
      ['<b>Unosa proteina i katabolizma</b> – visokoproteinska ishrana, kortikosteroidi, teška bolest, opekotine → ↑.', '<b>Krvarenja u gornjem delu digestivnog trakta</b> – krv u crevu je „proteinski obrok” → urea ↑ nesrazmerno kreatininu.', '<b>Hidratacije</b> – urea se u tubulu delimično <b>reapsorbuje</b> zajedno sa vodom; kod dehidratacije (prerenalno) reapsorpcija raste → urea raste više od kreatinina.', '<b>Jetre</b> – kod teške insuficijencije jetre urea je niska.', '<b>Trudnoće, niskoproteinske ishrane</b> – niska urea.'],
      'Odnos urea : kreatinin (obe u mmol/L) orijentaciono: <b>> ~100</b> upućuje na prerenalni uzrok, GI krvarenje ili katabolizam; <b>< ~40–50</b> na renalno oštećenje ili malo proteina.'],
      key: 'Urea raste više od kreatinina kod dehidratacije, GI krvarenja i katabolizma. Kreatinin je bolji marker GFR, urea dodaje kontekst.' },
    { k: 'q', q: 'Pacijent sa crnom stolicom (melena): urea 24 mmol/L, kreatinin 105 µmol/L. Šta objašnjava nesrazmerno visoku ureu?',
      o: ['Varenje krvi u crevu (proteinsko opterećenje) i hipovolemija', 'Teško oštećenje glomerula', 'Insuficijencija jetre', 'Laboratorijska greška'],
      e: 'Odnos 24 / 0,105 ≈ 230. Krv u crevu se razgrađuje, apsorbovane aminokiseline postaju urea; uz to gubitak volumena povećava reapsorpciju uree. Nesrazmerno visoka urea može biti trag za skriveno krvarenje iz gornjeg dela GIT-a.' },
    { k: 't', h: 'Akutno oštećenje bubrega (AKI)', b: [
      'Kriterijumi (KDIGO): porast kreatinina za <b>≥ 26,5 µmol/L u 48 h</b>, ili <b>≥ 1,5× bazalne vrednosti</b> u 7 dana, ili diureza < 0,5 mL/kg/h tokom 6 h.',
      'Uzroci se dele po mestu:',
      ['<b>Prerenalni</b> – bubreg je zdrav, ali dobija premalo krvi: dehidratacija, krvarenje, srčana insuficijencija, sepsa, lekovi (NSAIL, ACE inhibitori/sartani + diuretici – „trostruki udar”). Brzo se oporavlja kad se popravi perfuzija.', '<b>Renalni</b> – oštećenje tkiva: akutna tubulska nekroza (produžena ishemija, kontrast, aminoglikozidi), intersticijski nefritis (lekovi: IPP, antibiotici), glomerulonefritis, rabdomioliza.', '<b>Postrenalni</b> – opstrukcija oticanja: prostata, kamen, tumor. Ultrazvuk pokazuje proširen pijelon (hidronefroza).'] ],
      key: 'Kod svakog AKI pitaj: da li je dobio dovoljno tečnosti (pre), koji lek je primio (u), i da li može da mokri (posle).' },
    { k: 'log', h: 'FeNa: da li tubul radi', q: 'Kako izračunati i protumačiti frakcionu ekskreciju natrijuma kod oligurije? Urin: Na 10 mmol/L, kreatinin 8000 µmol/L; serum: Na 140 mmol/L, kreatinin 200 µmol/L.',
      s: ['Formula: <b>FeNa (%) = (Na u urinu × kreatinin u serumu) / (Na u serumu × kreatinin u urinu) × 100</b>. Kreatinine treba uneti u istim jedinicama.',
        'Brojilac: 10 × 200 = 2000. Imenilac: 140 × 8000 = 1.120.000. Količnik × 100 ≈ <b>0,18 %</b>.',
        'Logika: kod <b>prerenalnog</b> stanja tubuli su zdravi i „štede” natrijum svom snagom → FeNa < 1 %. Kod <b>akutne tubulske nekroze</b> tubuli su oštećeni i ne mogu da zadrže Na → FeNa > 2 %.',
        'FeNa 0,18 % → prerenalni uzrok. <b>Ograničenje</b>: diuretici veštački povećavaju Na u urinu; tada se koristi frakciona ekskrecija uree (FeUrea < 35 % = prerenalno).'],
      z: 'Niska FeNa = tubuli rade i štede so → problem je dotok krvi.' },
    { k: 't', h: 'Hronična bolest bubrega (HBB) i albuminurija', b: [
      'HBB = eGFR < 60 mL/min/1,73 m² <b>ili</b> znaci oštećenja (najčešće albuminurija) tokom <b>više od 3 meseca</b>. Stadijum se određuje po dva parametra:',
      '<table class="mini"><tr><th>G (eGFR)</th><th></th><th>A (ACR, mg/mmol)</th><th></th></tr><tr><td>G1 ≥ 90</td><td>G3a 45–59</td><td>A1 &lt; 3</td><td>normalno/blago</td></tr><tr><td>G2 60–89</td><td>G3b 30–44</td><td>A2 3–30</td><td>umereno povišeno</td></tr><tr><td>G4 15–29</td><td>G5 &lt; 15</td><td>A3 &gt; 30</td><td>jako povišeno</td></tr></table>',
      '<b>ACR (albumin/kreatinin u urinu)</b>, iz jutarnjeg uzorka, je najosetljiviji rani znak oštećenja glomerula (dijabetes, hipertenzija). Test trakom za proteine ne „vidi” umerenu albuminuriju (A2).',
      'Albuminurija je i nezavisan pokazatelj kardiovaskularnog rizika: čak i pri normalnoj eGFR, A2–A3 znače veći rizik.'],
      tip: 'ACR lažno raste kod napora, temperature, urinarne infekcije, menstruacije, nekontrolisane glukoze i visokog pritiska. Dijagnoza traži 2 od 3 pozitivna uzorka u roku od 3–6 meseci.' },
    { k: 'q', q: 'Rekreativac je dan posle polumaratona dao urin: ACR 12 mg/mmol. Šta je ispravno?',
      o: ['Ponoviti ACR posle nekoliko dana bez napora (ukupno 2 od 3 uzorka)', 'Dijagnostikovati HBB A2', 'Uraditi biopsiju bubrega', 'Ignorisati zauvek'],
      e: 'Napor prolazno povećava albuminuriju. Za dijagnozu je potrebna potvrda.' },
    { k: 't', h: 'Laboratorija kao ogledalo HBB', b: [
      'Kako GFR pada, bubreg gubi i druge funkcije – svaku možeš izvesti:',
      ['<b>Anemija</b> (normocitna) – manje eritropoetina.', '<b>Fosfat ↑, kalcijum ↓, PTH ↑</b> – manje izlučivanje fosfata i manje aktivnog vitamina D (1α-hidroksilaza je u bubregu) → sekundarni hiperparatireoidizam.', '<b>Metabolička acidoza</b> (HCO₃⁻ ↓) – manje izlučivanje kiselina (amonijum).', '<b>Kalijum ↑</b> – posebno uz ACE inhibitore/sartane/spironolakton.', '<b>Urat ↑</b>, <b>urea ↑</b>.'] ] },
    { k: 'case', h: 'Slučaj: povraćanje i lekovi', b: 'Žena 79 godina, tri dana povraća i slabo pije. Pije ramipril, hidrohlorotiazid i zbog bolova u kolenu ibuprofen. Malo mokri. Bazalni kreatinin pre 2 meseca bio je 80 µmol/L.',
      lab: [['Kreatinin', '210', 'µmol/L', '45–84', 'h'], ['Urea', '28', 'mmol/L', '2,8–7,2', 'h'], ['Na⁺', '133', 'mmol/L', '136–145', 'l'], ['K⁺', '5,6', 'mmol/L', '3,5–5,1', 'h'], ['Na u urinu', '12', 'mmol/L', '', ''], ['Osmolalnost urina', '620', 'mOsm/kg', '', '']],
      qs: [
        { q: 'Da li je ovo AKI?', o: ['Da – kreatinin je > 1,5× bazalne vrednosti (2,6×)', 'Ne – eGFR nije izračunata', 'Ne – kreatinin je ispod 300', 'Samo ako je urea > 30'], e: 'KDIGO stadijum 2 (2,0–2,9× bazalne).' },
        { q: 'Koji tip AKI je najverovatniji?', o: ['Prerenalni – hipovolemija + „trostruki udar” lekova (ACEi + diuretik + NSAIL)', 'Postrenalni – kamen', 'Glomerulonefritis', 'Rabdomioliza'], e: 'Urea/kreatinin = 28 / 0,21 ≈ 133, nizak Na u urinu i koncentrovan urin – bubreg štedi so i vodu.' },
        { q: 'Šta je prvi korak lečenja?', o: ['Nadoknada tečnosti i privremeni prekid ramiprila, diuretika i ibuprofena', 'Hemodijaliza odmah', 'Furosemid u visokoj dozi', 'Kontrast CT bubrega'], e: 'Prerenalno oštećenje se oporavlja kad se vrati perfuzija; lekovi koji smanjuju glomerulski pritisak se pauziraju („sick day rules”).' },
      ] },
    { k: 'case', h: 'Slučaj: dijabetičar na kontroli', b: 'Muškarac 64 godine, dijabetes tip 2 15 godina, hipertenzija. Kontrola.',
      lab: [['eGFR', '42', 'mL/min/1,73m²', '> 90', 'l'], ['ACR (2 uzorka)', '45 i 52', 'mg/mmol', '< 3', 'h'], ['Hemoglobin', '108', 'g/L', '130–170', 'l'], ['Fosfat', '1,6', 'mmol/L', '0,8–1,5', 'h'], ['PTH', '14,5', 'pmol/L', '1,6–6,9', 'h'], ['HCO₃⁻', '20', 'mmol/L', '22–29', 'l'], ['K⁺', '5,2', 'mmol/L', '3,5–5,1', 'h']],
      qs: [
        { q: 'Stadijum HBB?', o: ['G3b A3', 'G2 A1', 'G4 A2', 'G3a A2'], e: 'eGFR 30–44 = G3b; ACR > 30 = A3.' },
        { q: 'Zašto je PTH povišen?', o: ['Manje aktivnog vitamina D i zadržavanje fosfata → sekundarni hiperparatireoidizam', 'Adenom paratireoidne žlezde', 'Laboratorijska greška', 'Zbog anemije'], e: 'Bubreg ne pravi dovoljno kalcitriola i ne izbacuje fosfat.' },
        { q: 'Anemija je najverovatnije posledica:', o: ['Smanjenog stvaranja eritropoetina (uz obaveznu proveru gvožđa)', 'Hemolize', 'Manjka B12 isključivo', 'Krvarenja isključivo'], e: 'Renalna anemija; pre lečenja eritropoetinom proverava se i gvožđe (feritin, saturacija).' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Bubreg reguliše vodu i natrijum, kalijum i kiseline – sledeće tri lekcije su zapravo nastavak ove.', to: ['l_na', 'l_kal', 'l_abs'] },
    { k: 'sum', pts: ['Kreatinin zavisi od mišićne mase i GFR; odnos sa GFR je hiperboličan („slepi opseg”).', 'Gledaj promenu u odnosu na bazalnu vrednost iste osobe.', 'eGFR ne važi u AKI, kod ekstrema mišićne mase, trudnoće; cistatin C ne zavisi od mišića.', 'Urea: raste i kod dehidratacije, GI krvarenja, katabolizma; odnos urea/kreatinin > ~100 → prerenalno.', 'AKI: ≥ 26,5 µmol/L za 48 h ili ≥ 1,5× bazalne; pre-, renalni, postrenalni.', 'FeNa < 1 % prerenalno, > 2 % ATN (na diureticima FeUrea).', 'HBB: G (eGFR) + A (ACR) > 3 meseca; ACR potvrditi u 2 od 3 uzorka.', 'HBB u laboratoriji: anemija, fosfat ↑, PTH ↑, HCO₃⁻ ↓, K ↑.'] },
  ],
  test: [
    { q: 'Kreatinin 100 µmol/L najverovatnije znači najlošiju funkciju kod:', o: ['Mršave žene od 88 godina', 'Mišićavog muškarca od 25 godina', 'Bodibildera', 'Muškarca od 40 godina prosečne građe'], e: 'Malo mišića – svaki kreatinin znači manju GFR.' },
    { q: 'Zašto eGFR nije pouzdana u akutnom oštećenju bubrega?', o: ['Kreatinin nije u stabilnom stanju', 'Zbog pola', 'Formula ne uključuje godine', 'Pouzdana je uvek'], e: 'Kreatinin kasni za padom GFR.' },
    { q: 'Cistatin C je posebno koristan kod:', o: ['Osoba sa vrlo malo ili vrlo mnogo mišića', 'Svih zdravih osoba umesto kreatinina', 'Hipertireoze', 'Visokih doza kortikosteroida'], e: 'Ne zavisi od mišića; tiroidni hormoni i steroidi ga menjaju.' },
    { q: 'FeNa 0,4 % kod oliguričnog pacijenta bez diuretika:', o: ['Prerenalni uzrok', 'Akutna tubulska nekroza', 'Postrenalna opstrukcija', 'Nije moguće tumačiti'], e: 'Tubuli štede natrijum.' },
    { q: 'Porast kreatinina za 15 % posle uvođenja trimetoprima, bez drugih promena, najverovatnije je:', o: ['Blokada tubulske sekrecije kreatinina', 'Akutna tubulska nekroza', 'Rabdomioliza', 'Glomerulonefritis'], e: 'GFR nije stvarno pala.' },
    { q: 'eGFR 52 i ACR 18 mg/mmol (potvrđeno) =', o: ['G3a A2', 'G2 A1', 'G3b A3', 'G4 A2'], e: '45–59; 3–30.' },
    { q: 'Visoka urea uz normalan kreatinin može biti posledica:', o: ['Krvarenja iz gornjeg GIT-a', 'Insuficijencije jetre', 'Niskoproteinske ishrane', 'Trudnoće'], e: 'Proteinsko opterećenje i hipovolemija.' },
    { q: 'Zašto u HBB raste PTH?', o: ['Manje kalcitriola i zadržavanje fosfata', 'Zbog anemije', 'Zbog acidoze isključivo', 'Zbog visokog kalcijuma'], e: 'Sekundarni hiperparatireoidizam.' },
  ],
});
