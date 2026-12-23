/* Modul: Preanalitika i kvalitet – uzorkovanje, HIL interferencije, kontrola kvaliteta (Levey-Jennings, Westgard), tumačenje broja */
'use strict';
MODS.push({ id: 'kval', t: 'Preanalitika i kvalitet', ic: '🎯', d: 'Priprema pacijenta, redosled epruveta, stabilnost uzorka, hemoliza/lipemija/ikterus, makroenzimi, Levey-Jennings i Westgard pravila, sigma, referentne i kritične vrednosti, RCV i delta-check' });

/* Levey-Jennings grafikon: vrednosti u SD jedinicama */
function LJ(a, b) {
  const n = a.length, xt = n <= 10 ? Array.from({ length: n }, (_, i) => i + 1) : [1, 5, 10, 15, 20, 25, 30].filter((x) => x <= n);
  const s = [{ p: a.map((v, i) => [i + 1, v]), c: 'a', dots: true }];
  if (b) s.push({ p: b.map((v, i) => [i + 1, v]), c: 'd', dots: true });
  return LINE({ xmin: 0, xmax: n + 1, ymin: -3.8, ymax: 3.8, xt, yt: [-3, -2, -1, 0, 1, 2, 3], band: [-1, 1, ''], thr: [[3, '+3 SD'], [2, '+2 SD'], [-2, '−2 SD'], [-3, '−3 SD']], xl: b ? 'serija (plavo: nivo 1, narandžasto: nivo 2)' : 'serija / dan', yl: 'odstupanje (SD)', al: 'Levey-Jennings grafikon', s });
}

/* ================= 1. PREANALITIKA ================= */
const SVG_TUBES = `<svg viewBox="0 0 330 210" role="img" aria-label="Redosled epruveta">
${[['#f2f2f2', 'hemo-', 'kultura', '1'], ['#8fc3ea', 'citrat', '(plava)', '2'], ['#e05a4f', 'serum', '(crvena)', '3'], ['#3f9a5a', 'heparin', '(zelena)', '4'], ['#9b6fc4', 'EDTA', '(ljubič.)', '5'], ['#9aa1a8', 'fluorid', '(siva)', '6']].map(([c, a, b, n], i) => { const x = 14 + i * 52; return `<rect x="${x + 12}" y="22" width="24" height="16" rx="4" fill="${c}" stroke="#777" stroke-width=".8"/><rect x="${x + 14}" y="38" width="20" height="92" rx="9" class="bx"/><rect x="${x + 16}" y="80" width="16" height="46" rx="7" fill="${c}" opacity=".55"/><text x="${x + 24}" y="16" text-anchor="middle" class="b">${n}</text><text x="${x + 24}" y="148" text-anchor="middle" class="sm b">${a}</text><text x="${x + 24}" y="162" text-anchor="middle" class="sm">${b}</text>`; }).join('')}
<text x="165" y="190" text-anchor="middle" class="sm">Aditiv iz prethodne epruvete može ući u sledeću preko igle –</text><text x="165" y="204" text-anchor="middle" class="sm">zato one sa „opasnim” aditivima (EDTA, fluorid) idu poslednje.</text></svg>`;
const F_GLU = LINE({ xmax: 4, ymax: 6, ymin: 3, xt: [0, 1, 2, 3, 4], yt: [3, 4, 5, 6], xl: 'sati do centrifugiranja', yl: 'glukoza mmol/L', al: 'Pad glukoze u uzorku',
  s: [{ p: [[0, 5.5], [1, 5.18], [2, 4.88], [3, 4.6], [4, 4.33]], c: 'b', l: 'puna krv, sobna temp.', lx: 3.9, ly: 4.0, dots: true },
    { p: [[0, 5.5], [1, 5.25], [2, 5.12], [3, 5.1], [4, 5.1]], c: 'd', l: 'fluorid', lx: 3.9, ly: 4.66, dots: true },
    { p: [[0, 5.5], [1, 5.5], [2, 5.49], [3, 5.49], [4, 5.48]], c: 'a', l: 'citratni pufer / odmah odvojeno', lx: 3.9, ly: 5.8, dots: true }] });

addLesson({
  id: 'l_pre', m: 'kval', ic: '🩸', min: 22,
  t: 'Preanalitika: od pacijenta do analizatora',
  d: 'Priprema pacijenta, položaj, podveza, redosled epruveta, citrat 9:1, infuzija, stabilnost uzorka (glukoza, kalijum, amonijak) – zašto se najviše grešaka desi pre analize',
  uvod: 'Oko <b>60–70 % laboratorijskih grešaka</b> nastaje pre nego što uzorak stigne u analizator: pogrešan pacijent, pogrešna epruveta, predugo stezanje, uzorak iz ruke sa infuzijom, krv koja je stajala. Analizator će takav uzorak izmeriti savršeno tačno – i dati savršeno pogrešan rezultat. Zato je preanalitika deo tumačenja svakog nalaza.',
  pre: [],
  cilj: ['objasniš kako priprema i položaj pacijenta menjaju nalaze', 'navedeš redosled epruveta i zašto baš taj', 'prepoznaš kontaminaciju infuzijom i aditivima', 'znaš koji analiti se menjaju stajanjem i kako se to sprečava'],
  rel: ['l_hil', 'l_kal', 'l_qc', 'l_urtr'],
  steps: [
    { k: 't', h: 'Pacijent: šta se menja pre nego što igla uđe', b: [
      ['<b>Natašte</b> (8–12 h, voda dozvoljena): posle obroka rastu glukoza, trigliceridi (i 3–5 sati), insulin, fosfat; lipemija ometa druge testove. Za LDL i ukupni holesterol natašte danas nije obavezno, ali za trigliceride > 4,5 mmol/L jeste.', '<b>Vreme</b>: kortizol, ACTH, testosteron, prolaktin, TSH, gvožđe imaju dnevni ritam; lekovi koji se prate (levotiroksin, digoksin, antiepileptici) – uzorak pre jutarnje doze.', '<b>Položaj</b>: kada osoba ustane, voda iz krvnih sudova prelazi u tkivo za 10–15 minuta – sve što ne prolazi kroz zid suda (proteini, albumin, ćelije, kalcijum i hormoni vezani za proteine, holesterol) raste za <b>8–10 %</b>. Ležeći hospitalizovani pacijent tako ima „niži” albumin i Ca od istog pacijenta u ambulanti.', '<b>Napor</b> (trčanje, teretana prethodnog dana): CK, AST, LDH, mioglobin, troponin, kreatinin, laktat, leukociti rastu; proteinurija i hematurija prolazno.', '<b>Stres</b>: prolaktin, kortizol, glukoza, leukociti; <b>pušenje</b>: CEA, karboksihemoglobin, Hb, leukociti; <b>alkohol</b>: GGT, urat, trigliceridi; <b>kafa</b>: kortizol, slobodne masne kiseline.'] ],
      key: 'Ista osoba, isti dan – drugačiji broj ako stoji, ako je jela, ako je trčala, ako je jutro ili veče.' },
    { k: 't', h: 'Podveza i pesnica', b: [
      ['Podveza duže od <b>1 minuta</b> → voda izlazi iz suda ispod podveze → <b>hemokoncentracija</b>: proteini, Ca, holesterol, ćelije rastu za 5–10 %, a iz ćelija pritisnutih tkiva izlaze K i laktat.', '<b>Stiskanje i otpuštanje pesnice</b> (pumpanje) – mišić oslobađa kalijum: K može porasti za <b>1–2 mmol/L</b> u istom uzorku. To je jedan od najčešćih uzroka „hiperkalemije” kod zdravih ljudi.', 'Previše tanka igla, snažno usisavanje špricom, mućkanje epruvete, prebacivanje krvi kroz iglu u epruvetu pod pritiskom → <b>hemoliza</b>.', 'Krv iz kanile/katetera: prva količina je razblažena rastvorom ili heparinom – treba je odbaciti (3–6 puta zapremina mrtvog prostora).'] ],
      key: 'Kratka podveza, bez pumpanja pesnicom, igla odgovarajuće debljine, nežno okretanje epruvete.' },
    { k: 't', h: 'Redosled epruveta', b: [
      'Preporučen redosled (CLSI): <b>hemokultura → citrat → serum (sa ili bez gela) → heparin → EDTA → fluorid/oksalat</b>. Logika: igla koja je bila u epruveti sa aditivom unosi delić tog aditiva u sledeću.',
      ['<b>EDTA</b> (kalijumova so) u serumskoj ili heparinskoj epruveti: <b>K ↑↑, Ca ↓↓, Mg ↓, ALP ↓</b> (EDTA vezuje Zn i Mg – kofaktore ALP). Pacijent bez simptoma sa K 7–9 i Ca 0,5 – to nije bolest, to je EDTA.', '<b>Aktivator zgrušavanja ili heparin u citratnoj epruveti</b> → skraćuje ili produžava PT i aPTT – zato citrat ide pre seruma i heparina.', '<b>Fluorid/oksalat</b> u drugim epruvetama: oksalat vezuje Ca, fluorid koči enzime (ALP, amilazu) – zato je poslednji.', 'Kod vađenja leptir-iglom, ako je citratna epruveta prva, prvo se uzme mala „epruveta za bacanje” – vazduh iz cevčice bi inače smanjio zapreminu krvi u citratu.'] ],
      v: SVG_TUBES,
      key: 'K ↑ + Ca ↓ + ALP ↓ kod osobe bez tegoba = EDTA kontaminacija. Ponoviti, ne lečiti.' },
    { k: 't', h: 'Citratna epruveta: odnos 9 : 1', b: [
      'Za koagulaciju je potreban tačan odnos: <b>9 delova krvi na 1 deo citrata</b> (3,2 %). Citrat vezuje kalcijum; laboratorija pred analizu dodaje tačno onoliko kalcijuma koliko je potrebno za taj odnos.',
      ['<b>Nedovoljno napunjena epruveta</b> (< 90 %) → višak citrata vezuje dodati kalcijum → PT i aPTT <b>lažno produženi</b>. Takav uzorak se odbija.', '<b>Visok hematokrit</b> (> 55 %, npr. policitemija, novorođenčad) → manje plazme u istoj zapremini krvi → opet relativni višak citrata → lažno produženi PT/aPTT. Zapremina citrata se smanjuje po formuli (kalkulator „Citrat” u Alatima).', 'Ugrušak u citratnoj epruveti (loše mešanje, sporo vađenje) troši faktore i fibrinogen – lažno produžena vremena, nizak fibrinogen, lažno niski trombociti.', 'Heparin iz katetera – aPTT izuzetno produžen, a anti-Xa i trombinsko vreme otkrivaju heparin.'] ],
      key: 'Kratko napunjena citratna epruveta ili hematokrit > 55 % → lažno produženo PT/aPTT.' },
    { k: 'q', h: 'Ruka sa infuzijom', q: 'Pacijent na infuziji 5 % glukoze u levu ruku. Uzorak iz iste ruke: glukoza 38 mmol/L, Na 128, K 3,1, Cl 96, kreatinin 45 (juče 88), Hb 98 (juče 132), ukupni proteini 44 (juče 70). Tumačenje?',
      o: ['Kontaminacija infuzijom – sve razblaženo, a glukoza visoka; ponoviti iz druge ruke', 'Hiperosmolarno hiperglikemijsko stanje', 'Akutno krvarenje', 'SIADH'], e: 'Kada svi „neinfuzioni” sastojci (kreatinin, proteini, Hb) padnu za isti procenat preko noći, a sastojak infuzije skoči – to je razblaženje uzorka. Kod infuzije fiziološkog rastvora rastu Na i Cl, kod infuzije KCl – kalijum. Krv se uzima iz suprotne ruke ili ispod mesta infuzije posle zaustavljanja infuzije.' },
    { k: 't', h: 'Uzorak stoji: šta se menja', b: [
      ['<b>Glukoza</b>: eritrociti i leukociti nastavljaju glikolizu – pad oko <b>5–7 % na sat</b> u nerazdvojenoj krvi na sobnoj temperaturi (više kod leukocitoze). Fluorid koči enzim enolazu, ali tek posle 1–2 h; epruvete sa <b>citratnim puferom</b> (kiseo pH) zaustavljaju glikolizu odmah. Zakasneli uzorak može sakriti dijabetes (gestacijski!).', '<b>Kalijum</b>: na <b>hladnom</b> (frižider, zima u transportu) Na/K pumpa staje i K izlazi iz ćelija → lažna hiperkalemija. Na toplom, uz veliki broj leukocita, ćelije mogu <b>uvući</b> K → lažna hipokalemija.', '<b>Fosfat, LDH, AST</b> rastu (izlaze iz ćelija); <b>bikarbonat</b> pada (CO₂ izlazi iz otvorene epruvete).', '<b>Amonijak i laktat</b> rastu brzo (amonijak ~20 % na sat) – uzorak na ledu, analiza za 30 min.', '<b>Bilirubin</b> se razgrađuje na svetlu (do 30 % na sat na direktnom suncu) – kod novorođenčadi uzorak zaštititi.', '<b>ACTH, glukagon, osteokalcin</b> – razgrađuju ih proteaze: EDTA, led, brzo centrifugiranje.', '<b>Gasne analize</b>: vazduh u špricu → pO₂ ide ka ~20 kPa, pCO₂ pada; ćelije troše O₂ i prave laktat ako se analiza odloži.'] ],
      v: F_GLU,
      key: 'Glukoza pada, K raste na hladnom, amonijak i laktat rastu, bilirubin bledi na svetlu, HCO₃⁻ beži iz otvorene epruvete.' },
    { k: 'case', h: 'Slučaj: hiperkalemija iz doma zdravlja', b: 'Krv izvađena u 7 h u ambulanti na selu, epruvete transportovane bez hlađenja-zagrevanja kroz zimsko jutro (–5 °C), centrifugirane u 13 h. Pacijent nema tegoba.',
      lab: [['K', '6,9', 'mmol/L', '3,5–5,1', 'h'], ['Glukoza', '3,1', 'mmol/L', '3,9–6,1', 'l'], ['Fosfat', '1,7', 'mmol/L', '0,8–1,5', 'h'], ['LDH', '290', 'U/L', '< 250', 'h'], ['Hemolitički indeks', 'nizak', '', '', ''], ['Kreatinin', '82', 'µmol/L', '60–110', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Preanalitička greška – hladnoća zaustavila Na/K pumpu (K izašao iz ćelija), a 6 h kontakta sa ćelijama snizilo glukozu', 'Prava hiperkalemija – hitno lečiti', 'Insulinom', 'Bubrežna insuficijencija'], e: 'Nema hemolize, a K je visok, glukoza niska, fosfat i LDH viši – sve tipično za dugo nerazdvojen uzorak. Rešenje: centrifugiranje na mestu uzorkovanja u roku od 1–2 h, transport na sobnoj temperaturi.' },
        { q: 'Kako bi izgledao isti uzorak leti uz leukocite 80 × 10⁹/L?', o: ['K bi mogao biti lažno nizak – ćelije na toplom aktivno uvlače K', 'Isto, K lažno visok', 'Glukoza lažno visoka', 'Bez promene'], e: 'Pseudohipokalemija se viđa kod leukemija sa velikim brojem ćelija i na visokoj temperaturi.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Albumin izmeren dok pacijent leži može biti niži nego u ambulanti.', true, 'U ležećem položaju voda se vraća u krvne sudove i razblažuje proteine.'],
      ['EDTA epruveta se uzima pre citratne.', false, 'EDTA ide pred kraj (pre fluorida); citrat ide odmah posle hemokulture.'],
      ['Fluoridna epruveta trenutno zaustavlja pad glukoze.', false, 'Fluorid deluje na enolazu, nizvodno u glikolizi – prva 1–2 h glukoza i dalje pada. Citratni pufer deluje odmah.'],
      ['Stiskanje pesnice može podići kalijum za više od 1 mmol/L.', true, 'Mišićna kontrakcija oslobađa kalijum lokalno.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Hemoliza, lipemija i ikterus su sledeća lekcija; kalijum i pseudohiperkalemija; stajanje urina.', to: ['l_hil', 'l_kal', 'l_urtr', 'l_qc'] },
    { k: 'sum', pts: ['60–70 % grešaka je preanalitičko.', 'Natašte, vreme dana, položaj (± 10 % proteini), napor, stres, lekovi pre doze.', 'Podveza < 1 min, bez pesnice (K +1–2), odbaciti prvu krv iz katetera.', 'Redosled: hemokultura → citrat → serum → heparin → EDTA → fluorid. EDTA potpis: K ↑, Ca ↓, Mg ↓, ALP ↓.', 'Citrat 9:1; nepotpuna epruveta ili Hct > 55 % → lažno dugo PT/aPTT.', 'Infuzija: sve razblaženo + sastojak infuzije ↑ → nova krv iz druge ruke.', 'Stajanje: glukoza ↓ 5–7 %/h, K ↑ na hladnom, amonijak/laktat ↑, bilirubin ↓ na svetlu, HCO₃⁻ ↓.'] },
  ],
  test: [
    { q: 'Redosled epruveta:', o: ['Citrat → serum → heparin → EDTA → fluorid', 'EDTA → citrat → serum → fluorid → heparin', 'Serum → EDTA → citrat → heparin → fluorid', 'Fluorid → EDTA → heparin → serum → citrat'], e: 'Aditivi koji najviše smetaju idu poslednji.' },
    { q: 'K 8,2, Ca 0,4, ALP 9 kod osobe bez simptoma:', o: ['EDTA kontaminacija', 'Hipoparatireoidizam', 'Rabdomioliza', 'Hemoliza'], e: 'Tipičan potpis.' },
    { q: 'Citratna epruveta napunjena do pola:', o: ['Lažno produžen PT/aPTT – odbiti uzorak', 'Lažno skraćen PT', 'Nema uticaja', 'Lažno visok fibrinogen'], e: 'Višak citrata vezuje dodati kalcijum.' },
    { q: 'Uzorak za glukozu analiziran posle 4 h stajanja na sobnoj temperaturi:', o: ['Glukoza lažno niska', 'Glukoza lažno visoka', 'Bez promene', 'Glukoza raste pa pada'], e: 'Glikoliza ćelija.' },
    { q: 'Puna krv čuvana preko noći u frižideru:', o: ['K lažno visok', 'K lažno nizak', 'Glukoza raste', 'Na raste'], e: 'Na/K-ATPaza ne radi na hladnom.' },
    { q: 'Prelazak iz ležećeg u stojeći položaj najviše menja:', o: ['Albumin i ukupni kalcijum', 'Natrijum', 'Glukozu', 'Kreatinin'], e: 'Velike čestice ostaju u sudu dok voda izlazi.' },
  ],
});

/* ================= 2. HEMOLIZA, LIPEMIJA, IKTERUS ================= */
const SVG_HIL = `<svg viewBox="0 0 330 200" role="img" aria-label="Tri mehanizma interferencije">
<rect x="6" y="8" width="102" height="184" rx="10" class="bxB"/><text x="57" y="28" text-anchor="middle" class="b">Hemoliza</text>
<text x="57" y="50" text-anchor="middle" class="sm b">1. oslobađanje</text><text x="57" y="64" text-anchor="middle" class="sm">K, LDH, AST, Mg,</text><text x="57" y="78" text-anchor="middle" class="sm">fosfat, folat</text>
<text x="57" y="102" text-anchor="middle" class="sm b">2. boja (Hb)</text><text x="57" y="116" text-anchor="middle" class="sm">415 i 540 nm</text>
<text x="57" y="140" text-anchor="middle" class="sm b">3. hemija</text><text x="57" y="154" text-anchor="middle" class="sm">proteaze:</text><text x="57" y="168" text-anchor="middle" class="sm">troponin, insulin ↓</text>
<rect x="114" y="8" width="102" height="184" rx="10" class="bxW"/><text x="165" y="28" text-anchor="middle" class="b">Lipemija</text>
<text x="165" y="50" text-anchor="middle" class="sm b">1. rasipanje svetla</text><text x="165" y="64" text-anchor="middle" class="sm">mutnoća → lažno</text><text x="165" y="78" text-anchor="middle" class="sm">visoka apsorbanca</text>
<text x="165" y="102" text-anchor="middle" class="sm b">2. istiskivanje</text><text x="165" y="116" text-anchor="middle" class="sm">volumena → Na ↓</text><text x="165" y="130" text-anchor="middle" class="sm">(indirektni ISE)</text>
<text x="165" y="154" text-anchor="middle" class="sm b">3. nehomogenost</text><text x="165" y="168" text-anchor="middle" class="sm">masti plutaju</text>
<rect x="222" y="8" width="102" height="184" rx="10" class="bxA"/><text x="273" y="28" text-anchor="middle" class="b">Ikterus</text>
<text x="273" y="50" text-anchor="middle" class="sm b">1. boja</text><text x="273" y="64" text-anchor="middle" class="sm">apsorbuje 450 nm</text>
<text x="273" y="88" text-anchor="middle" class="sm b">2. hemija</text><text x="273" y="102" text-anchor="middle" class="sm">troši H₂O₂ →</text><text x="273" y="116" text-anchor="middle" class="sm">kreatinin, holest.,</text><text x="273" y="130" text-anchor="middle" class="sm">trigliceridi, urat ↓</text><text x="273" y="144" text-anchor="middle" class="sm">(peroksidazne</text><text x="273" y="158" text-anchor="middle" class="sm">metode)</text></svg>`;
const F_HEMK = LINE({ xmax: 5, ymax: 6, ymin: 3.5, xt: [0, 1, 2, 3, 4, 5], yt: [4, 5, 6], xl: 'slobodan Hb u serumu (g/L)', yl: 'K mmol/L', al: 'Kalijum i hemoliza', thr: [[5.1, '']],
  s: [{ p: [[0, 4.1], [1, 4.4], [2, 4.65], [3, 4.95], [4, 5.2], [5, 5.5]], c: 'b', l: '~ +0,3 mmol/L po g/L Hb', lx: 4.9, ly: 5.6, dots: true }] });

addLesson({
  id: 'l_hil', m: 'kval', ic: '🧴', min: 20,
  t: 'Hemoliza, lipemija, ikterus i makroenzimi',
  d: 'Kako svaka interferencija kvari rezultat, HIL indeksi, in vivo i in vitro hemoliza, pseudohiponatremija, makro-CK i makroamilaza',
  uvod: 'Analizator meri svetlo koje prolazi kroz uzorak ili hemijsku reakciju u njemu. Crven, mlečan ili žut serum menja i jedno i drugo. Savremeni analizatori za svaki uzorak automatski mere <b>HIL indekse</b> (hemolitički, lipemični, ikterični) i za svaki test znaju granicu iznad koje rezultat ne izdaju. Ali da bi se nalaz pravilno protumačio, treba znati <b>zašto</b>.',
  pre: ['l_pre'],
  cilj: ['objasniš tri mehanizma interferencije', 'razlikuješ hemolizu u telu od hemolize u epruveti', 'prepoznaš pseudohiponatremiju', 'otkriješ makroenzim kada enzim „ne prati” kliniku'],
  rel: ['l_pre', 'l_kal', 'l_na', 'l_hemol', 'l_qc'],
  steps: [
    { k: 't', h: 'Tri mehanizma, tri boje', b: ['Svaka interferencija deluje na jedan ili više načina: <b>dodaje supstancu</b> (hemoliza oslobađa sadržaj ćelije), <b>menja optiku</b> (boja ili mutnoća) ili <b>ometa hemijsku reakciju</b>. Isti uzorak može biti pogrešan za jedan test, a sasvim ispravan za drugi.'], v: SVG_HIL },
    { k: 't', h: 'Hemoliza: koliko i šta', b: [
      'Eritrocit sadrži ~25 puta više kalijuma, ~160 puta više LDH i ~40 puta više AST od plazme. Već <b>0,5 g/L</b> slobodnog hemoglobina (jedva ružičast serum) menja ove nalaze.',
      ['<b>Kalijum</b> raste otprilike 0,3 mmol/L po svakom g/L slobodnog Hb – blaga hemoliza može „napraviti” hiperkalemiju ili sakriti hipokalemiju.', '<b>LDH, AST, Mg, fosfat, folat u serumu</b> rastu; <b>troponin</b> (zavisno od metode) i <b>insulin</b> padaju (proteaze iz eritrocita razgrađuju peptide).', 'Hemoglobin apsorbuje svetlo na 415 i 540–570 nm – ometa bilirubin, lipazu, gvožđe i druge kolorimetrijske testove u oba smera.', 'Koagulacija: oslobođeni fosfolipidi i ADP aktiviraju zgrušavanje – hemolizovan citratni uzorak se ne analizira.'],
      'Najčešći uzroci: tanka igla, snažno usisavanje, transport pneumatskom poštom, mućkanje, kapilarni uzorak (prst, peta), smrzavanje pune krvi.'],
      v: F_HEMK,
      key: 'Hemolizovan uzorak: K, LDH, AST, Mg, fosfat lažno ↑; troponin i insulin mogu biti ↓.' },
    { k: 't', h: 'Hemoliza u telu ili u epruveti?', b: [
      'Crveni serum može značiti i bolest – <b>intravaskularnu hemolizu</b> (transfuzijska reakcija, PNH, mehanički zalistak, G6PD). Pogrešno odbacivanje uzorka kao „lošeg” znači promašenu dijagnozu.',
      '<table class="mini"><tr><th></th><th>In vitro (uzorkovanje)</th><th>In vivo (bolest)</th></tr><tr><td>haptoglobin</td><td>normalan</td><td>nemerljiv</td></tr><tr><td>ponovljeni uzorak</td><td>bistar</td><td>opet crven</td></tr><tr><td>K</td><td>↑ (iz epruvete)</td><td>često normalan (bubreg izbaci)</td></tr><tr><td>retikulociti, bilirubin</td><td>normalni</td><td>↑</td></tr><tr><td>urin</td><td>normalan</td><td>hemoglobinurija</td></tr><tr><td>razmaz</td><td>normalan</td><td>šistociti, sferociti…</td></tr></table>',
      'Kod pacijenta sa stalno hemolizovanim uzorcima: proveriti haptoglobin i razmaz pre nego što se okrivi sestra.'],
      key: 'Uvek hemolizovan + nemerljiv haptoglobin = hemoliza u pacijentu, ne u epruveti.' },
    { k: 't', h: 'Lipemija i pseudohiponatremija', b: [
      'Lipemiju daju uglavnom <b>hilomikroni i VLDL</b> (trigliceridi > ~4–5 mmol/L): posle obroka, nekontrolisan dijabetes, alkohol, pankreatitis, propofol, parenteralna ishrana (lipidne emulzije).',
      ['<b>Mutnoća</b> rasipa svetlo i lažno povećava apsorbancu – greška u oba smera zavisno od toga da li metoda meri porast ili pad apsorbance (ALT, AST, kreatinin, fosfat, amilaza…).', '<b>Pseudohiponatremija</b>: plazma je normalno ~93 % voda. Mnogo lipida (ili proteina kod mijeloma) smanjuje udeo vode. Većina analizatora meri Na <b>indirektnim ISE</b> – uzorak se razblaži i pretpostavi se normalan udeo vode → <b>Na lažno nizak</b>, iako je koncentracija u vodi plazme normalna. <b>Direktni ISE</b> (aparat za gasne analize) i osmolalnost su normalni.', '<b>Rešenje</b>: ultracentrifugiranje (masti isplivaju), bistrenje, merenje direktnim ISE. Hemoglobin i ćelijski parametri: lipemija lažno povisuje Hb, MCH i MCHC.'],
      'Pravilo: hiponatremija sa <b>normalnom osmolalnošću</b> = pseudohiponatremija (lipidi, paraprotein) – ne leči se.'],
      key: 'Mlečan serum + nizak Na + normalna osmolalnost = pseudohiponatremija. Izmeri direktnim ISE.' },
    { k: 't', h: 'Ikterus', b: [
      ['Bilirubin apsorbuje svetlo oko 450–460 nm i <b>reaguje sa vodonik-peroksidom</b>. Metode koje stvaraju H₂O₂ i mere ga peroksidazom (Trinder reakcija) daju <b>lažno niske</b> vrednosti: kreatinin (enzimski), holesterol, trigliceridi, urat, glukoza (oksidaza).', '<b>Jaffe kreatinin</b> je takođe lažno nizak kod visokog bilirubina – kod pacijenata sa teškom žuticom kreatinin potcenjuje oštećenje bubrega (i zbog male mišićne mase).', 'Konjugovani bilirubin interferiše više od nekonjugovanog. Uzorci novorođenčadi sa ikterusom i hemolizom istovremeno su posebno izazovni.'] ] },
    { k: 'log', h: 'Makroenzimi: enzim koji ne prati kliniku', q: 'Žena 52 godine, potpuno zdrava, CK 640 U/L stalno, mesecima, bez napora i bez lekova. Ostale analize normalne. CK-MB aktivnost je izmerena 380 U/L – više od polovine ukupnog CK. Šta se dešava?',
      s: ['Mišićna bolest bi dala i druge znake (slabost, aldolaza, mioglobin, AST). Srce: CK-MB „aktivnost” > 25 % ukupnog CK nije moguća iz srčanog mišića (CK-MB u srcu je ~20 % ukupnog CK).',
        'Test za CK-MB „aktivnost” zapravo koči M podjedinicu i meri ostatak (B) – sve što nije CK-MM računa se kao MB. Ako je u krvi nešto drugo sa aktivnošću koju antitelo ne koči, CK-MB izgleda ogroman.',
        '<b>Makro-CK tip 1</b>: CK-BB vezan za IgG (ili IgA) – kompleks je prevelik da bi ga bubreg uklonio, pa se gomila. Česta kod starijih žena, autoimunih bolesti; bezopasna.',
        '<b>Makro-CK tip 2</b>: oligomeri mitohondrijske CK – kod teško bolesnih i maligniteta (loš prognostički znak).',
        'Dokaz: <b>precipitacija PEG-om</b> (polietilen-glikol taloži imunoglobuline sa vezanim enzimom) – ako aktivnost posle PEG padne za > 60–70 %, radi se o makroenzimu; ili elektroforeza izoenzima. Troponin (imunotest specifičan za srce) je normalan.'],
      z: 'Stalno povišen enzim bez kliničkog objašnjenja → makroenzim (makro-CK, makro-AST, makroamilaza, makroprolaktin). PEG test.' },
    { k: 't', h: 'Makroamilaza i ostali makro-oblici', b: [
      ['<b>Makroamilaza</b>: amilaza vezana za imunoglobulin ne prolazi kroz glomerul → amilaza u serumu stalno visoka, <b>lipaza normalna</b>, amilaza u urinu <b>niska</b> (odnos klirensa amilaze i kreatinina < 1 %). Povezana sa celijakijom i autoimunim bolestima. Bez bolesti pankreasa.', '<b>Makro-AST</b>: izolovano povišen AST (ALT normalan) godinama, kod zdravih – PEG test pre ispitivanja jetre i mišića.', '<b>Makroprolaktin</b> (videti lekciju o prolaktinu) i <b>makro-TSH</b> – isti princip.'] ],
      key: 'Makroenzim = enzim + antitelo → ne izlučuje se → stalno visok, bez bolesti. PEG razotkriva.' },
    { k: 'case', h: 'Slučaj: natrijum 121 bez simptoma', b: 'Muškarac 44 godine, nekontrolisan dijabetes, alkohol. Uzorak mlečan.',
      lab: [['Na (indirektni ISE)', '121', 'mmol/L', '136–145', 'l'], ['Na (direktni ISE, gasni aparat)', '139', 'mmol/L', '136–145', ''], ['Osmolalnost (merena)', '296', 'mOsm/kg', '275–295', ''], ['Trigliceridi', '48', 'mmol/L', '< 1,7', 'h'], ['Glukoza', '11', 'mmol/L', '3,9–6,1', 'h'], ['Lipaza', '420', 'U/L', '< 60', 'h']],
      qs: [
        { q: 'Tumačenje natrijuma?', o: ['Pseudohiponatremija – lipidi istiskuju vodu plazme; direktni ISE i osmolalnost su normalni', 'Prava hipotona hiponatremija – nadoknada NaCl', 'SIADH', 'Hiperglikemijska (translokaciona) hiponatremija'], e: 'Direktni ISE meri aktivnost Na u vodi plazme, bez razblaženja – zato nije pogođen. Davanje hipertoničnog rastvora bi bilo opasno.' },
        { q: 'Šta je klinički važno u ovom slučaju?', o: ['Trigliceridi > 11 mmol/L mogu izazvati akutni pankreatitis – lipaza je visoka', 'Ništa – sve je artefakt', 'Hipotireoza', 'Mijelom'], e: 'Hipertrigliceridemija je treći najčešći uzrok pankreatitisa. Amilaza može biti lažno normalna u lipemičnom uzorku (interferencija).' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Blaga hemoliza može da sakrije hipokalemiju.', true, 'Kalijum iz eritrocita podigne nizak K u „normalan” opseg.'],
      ['Pseudohiponatremija ima nisku osmolalnost seruma.', false, 'Osmolalnost je normalna – broj čestica u vodi plazme je normalan.'],
      ['Kod makroamilaze amilaza u urinu je visoka.', false, 'Kompleks se ne filtrira – amilaza u urinu je niska.'],
      ['Stalno hemolizovani uzorci uz nemerljiv haptoglobin upućuju na hemolizu u pacijentu.', true, 'In vitro hemoliza ne troši haptoglobin.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Preanalitika; kalijum i natrijum; hemoliza u telu; makroprolaktin i interferencije štitaste.', to: ['l_pre', 'l_kal', 'l_na', 'l_hemol', 'l_prl', 'l_stfiz'] },
    { k: 'sum', pts: ['Tri mehanizma: dodavanje supstance, optika (boja/mutnoća), hemija.', 'Hemoliza: K (~0,3 po g/L Hb), LDH, AST, Mg, fosfat ↑; troponin/insulin mogu ↓; koagulacija se ne radi.', 'In vivo hemoliza: haptoglobin nemerljiv, ponovljeni uzorak opet crven.', 'Lipemija: mutnoća + pseudohiponatremija (indirektni ISE); rešenje ultracentrifuga, direktni ISE.', 'Ikterus: lažno niski testovi sa H₂O₂/peroksidazom (kreatinin, holesterol, urat) i Jaffe kreatinin.', 'Makroenzimi (CK, AST, amilaza, prolaktin): stalno ↑ bez bolesti → PEG.'] },
  ],
  test: [
    { q: 'Hemoliza najviše povećava:', o: ['K, LDH, AST', 'Na, Cl, glukozu', 'Albumin', 'Kreatinin'], e: 'Supstance koje su koncentrovane u eritrocitima.' },
    { q: 'Lipemija i Na 124 na indirektnom ISE, 140 na direktnom:', o: ['Pseudohiponatremija', 'SIADH', 'Hiperglikemija', 'Greška direktnog ISE'], e: 'Istiskivanje volumena.' },
    { q: 'Amilaza stalno 450, lipaza normalna, amilaza u urinu niska:', o: ['Makroamilaza', 'Pankreatitis', 'Bubrežna insuficijencija', 'Parotitis'], e: 'Kompleks sa imunoglobulinom.' },
    { q: 'Ikterus može lažno sniziti:', o: ['Kreatinin (enzimski i Jaffe)', 'Kalijum', 'Natrijum', 'Hemoglobin'], e: 'Bilirubin troši H₂O₂ i ometa Jaffe reakciju.' },
    { q: 'CK-MB aktivnost veća od polovine ukupnog CK:', o: ['Makro-CK ili CK-BB – ne srčani izvor', 'Veliki infarkt', 'Rabdomioliza', 'Normalan nalaz'], e: 'Srčani CK-MB je ~20 % ukupnog CK.' },
    { q: 'Test za otkrivanje makroenzima:', o: ['Precipitacija polietilen-glikolom (PEG)', 'Ultracentrifugiranje', 'Razblaženje fiziološkim', 'Zagrevanje'], e: 'PEG taloži imunoglobuline zajedno sa vezanim enzimom.' },
  ],
});

/* ================= 3. KONTROLA KVALITETA ================= */
const SVG_META = `<svg viewBox="0 0 330 140" role="img" aria-label="Tačnost i preciznost">
${[[55, 'tačno i', 'precizno', [[0, 0], [3, -2], [-2, 3], [2, 2], [-3, -1]]], [165, 'precizno, ali', 'netačno (bias)', [[24, -20], [27, -22], [22, -17], [26, -18], [21, -21]]], [275, 'tačno u proseku,', 'neprecizno', [[0, -26], [24, 10], [-22, 14], [10, 24], [-12, -18]]]].map(([cx, a, b, pts]) => `<circle cx="${cx}" cy="58" r="46" class="bx"/><circle cx="${cx}" cy="58" r="30" class="bx"/><circle cx="${cx}" cy="58" r="14" class="bxA"/>${pts.map(([x, y]) => `<circle cx="${cx + x}" cy="${58 + y}" r="4" class="lP l-b"/>`).join('')}<text x="${cx}" y="120" text-anchor="middle" class="sm b">${a}</text><text x="${cx}" y="134" text-anchor="middle" class="sm">${b}</text>`).join('')}</svg>`;

addLesson({
  id: 'l_qc', m: 'kval', ic: '📈', min: 26,
  t: 'Kontrola kvaliteta: Levey-Jennings i Westgard',
  d: 'Tačnost i preciznost, SD i CV, Levey-Jennings grafikon, Westgard pravila (1-2s, 1-3s, 2-2s, R-4s, 4-1s, 10x), slučajna i sistematska greška, sigma, spoljna kontrola',
  uvod: 'Svakog dana, pre pacijenata, analizator meri <b>kontrolne uzorke</b> poznate vrednosti. Ako kontrola „pobegne”, i pacijentski rezultati su pogrešni. Levey-Jennings grafikon i Westgard pravila su jezik kojim laboratorija odlučuje: <b>pustiti seriju ili zaustaviti</b>. Ova lekcija uči da čitaš grafikon kao što čitaš EKG.',
  pre: ['l_pre'],
  cilj: ['razlikuješ tačnost i preciznost, slučajnu i sistematsku grešku', 'nacrtaš i pročitaš Levey-Jennings grafikon', 'primeniš Westgard pravila i znaš šta svako otkriva', 'izračunaš sigmu i znaš šta znači za izbor pravila', 'tumačiš spoljnu kontrolu (z-skor)'],
  rel: ['l_ref', 'l_qcvez', 'l_pre'],
  steps: [
    { k: 't', h: 'Tačnost i preciznost', b: [
      ['<b>Preciznost</b> – koliko se ponovljena merenja slažu međusobno; izražava se kao <b>SD</b> i <b>koeficijent varijacije</b> (CV = SD / srednja vrednost × 100 %). Loša preciznost = <b>slučajna greška</b> (svaki rezultat odstupa nepredvidivo).', '<b>Tačnost</b> – koliko je prosek blizu prave vrednosti; odstupanje proseka se zove <b>bias</b> (sistematska greška): svi rezultati su pomereni u istom smeru.', '<b>Ukupna greška</b> ≈ |bias| + 1,65 × SD (ili 2 × SD) – ona mora biti manja od <b>dozvoljene ukupne greške (TEa)</b>, koja se definiše prema biološkoj varijaciji ili propisima.'],
      'Uzroci slučajne greške: mehurići, ugrušak u igli, nestabilno napajanje, loše mešanje, nestabilna temperatura. Uzroci sistematske: nova serija reagensa, pogrešna kalibracija, istrošena lampa, isparavanje kalibratora, pogrešno čuvanje reagensa.'],
      v: SVG_META,
      key: 'Slučajna greška = rasipanje (SD, CV). Sistematska = pomak (bias). Obe zajedno = ukupna greška.' },
    { k: 't', h: 'Levey-Jennings grafikon', b: [
      'Kontrolni materijal se meri ~20 puta da bi se dobili srednja vrednost i SD. Zatim se svaki novi rezultat crta kao tačka: x-osa je dan ili serija, y-osa je odstupanje od srednje vrednosti u SD jedinicama. Linije su na ±1, ±2 i ±3 SD.',
      ['Ako je metoda stabilna, rezultati su <b>Gausova raspodela</b>: ~68 % unutar ±1 SD, ~95 % unutar ±2 SD, ~99,7 % unutar ±3 SD.', 'Dakle 1 od 20 kontrola će <b>sasvim normalno</b> biti izvan ±2 SD – zato 1 tačka izvan 2 SD nije razlog za odbacivanje, nego upozorenje.', 'Obično se rade <b>dva nivoa</b> kontrole (nizak i visok – blizu kliničkih granica odlučivanja); pravila se primenjuju i unutar jednog nivoa i preko oba.'] ],
      v: LJ([0.3, -0.6, 1.1, -0.2, 0.8, -1.3, 0.1, 0.5, -0.9, 1.6, -0.4, 0.2, -2.1, 0.7, -0.1, 0.9, -0.7, 1.2, -0.3, 0.4]),
      key: 'Stabilna metoda: tačke nasumično oko sredine, retko preko 2 SD, praktično nikad preko 3 SD.' },
    { k: 't', h: 'Westgard pravila', b: [
      '<table class="mini"><tr><th>Pravilo</th><th>Značenje</th><th>Otkriva</th></tr><tr><td><b>1-2s</b></td><td>1 kontrola izvan ±2 SD</td><td><b>upozorenje</b> – proveri ostala pravila</td></tr><tr><td><b>1-3s</b></td><td>1 kontrola izvan ±3 SD</td><td>odbaci – <b>slučajna</b> (ili velika sistematska)</td></tr><tr><td><b>2-2s</b></td><td>2 uzastopne (ili oba nivoa) izvan 2 SD <b>na istoj strani</b></td><td>odbaci – <b>sistematska</b></td></tr><tr><td><b>R-4s</b></td><td>razlika između dve kontrole u istoj seriji &gt; 4 SD (jedna &gt; +2, druga &lt; −2)</td><td>odbaci – <b>slučajna</b></td></tr><tr><td><b>4-1s</b></td><td>4 uzastopne izvan 1 SD na istoj strani</td><td>odbaci (ili održavanje) – <b>sistematska</b></td></tr><tr><td><b>10x</b></td><td>10 uzastopnih na istoj strani srednje vrednosti</td><td><b>sistematska</b> (mali pomak)</td></tr></table>',
      'Logika: pravila koja traže <b>rasipanje</b> (1-3s, R-4s) hvataju slučajnu grešku; pravila koja traže <b>istu stranu</b> (2-2s, 4-1s, 10x) hvataju pomak. Kada se serija odbaci, rezultati pacijenata se ne izdaju, traži se uzrok, a posle popravke se ponavljaju i pacijenti od poslednje dobre kontrole.'],
      key: 'Rasipanje → slučajna greška (1-3s, R-4s). Ista strana → sistematska (2-2s, 4-1s, 10x). 1-2s samo upozorava.' },
    VQ('Prepoznaj pravilo', LJ([0.2, -0.5, 0.9, -0.1, 0.4, -0.8, 0.3, 3.4]), 'Poslednja kontrola na grafikonu. Odluka?', ['Odbaciti seriju – pravilo 1-3s (slučajna greška); proveriti uzorak, iglu, mehuriće', 'Pustiti – samo upozorenje 1-2s', 'Pravilo 10x', 'Pravilo 2-2s'], 'Tačka izvan 3 SD se kod stabilne metode javlja u ~0,3 % merenja – verovatnoća da je slučajnost je mala. Prvo ponoviti kontrolu iz sveže alikvote; ako je ponovo loša – tražiti tehnički uzrok.'),
    VQ('Dve tačke', LJ([0.1, -0.4, 0.6, -0.9, 0.3, 0.5, 2.3, 2.6]), 'Dve poslednje kontrole istog nivoa, uzastopno. Odluka?', ['Odbaciti – 2-2s, sistematska greška (kalibracija, reagens)', 'Pustiti – svaka je samo 1-2s', 'R-4s', 'Slučajna greška'], 'Dve tačke preko 2 SD na istoj strani su malo verovatne slučajno (~0,06 %). Tipični uzroci: nova serija reagensa, kalibracija, degradacija reagensa ili kalibratora.'),
    VQ('Dva nivoa u istoj seriji', LJ([0.2, -0.3, 0.6, 2.4], [-0.4, 0.5, -0.2, -2.3]), 'U četvrtoj seriji nivo 1 je +2,4 SD, a nivo 2 −2,3 SD. Odluka?', ['Odbaciti – R-4s (raspon 4,7 SD), slučajna greška', 'Pustiti – nijedna nije preko 3 SD', '2-2s', '10x'], 'Kontrole u istoj seriji su „pobegle” na suprotne strane – to nije pomak nego nestabilnost: mehur, ugrušak, pipetiranje, zamenjene kontrole.'),
    VQ('Polako, ali sigurno', LJ([0.3, -0.2, 0.4, 0.6, 0.5, 0.9, 0.7, 1.1, 0.8, 0.6, 1.0, 0.9]), 'Poslednjih 10 kontrola je iznad srednje vrednosti, nijedna nije preko 2 SD. Šta znači?', ['Pravilo 10x – mali sistematski pomak (npr. reagens stari, kalibracija „klizi”)', 'Sve je u redu – nema tačke preko 2 SD', 'Slučajna greška', 'R-4s'], 'Kod stabilne metode verovatnoća da 10 uzastopnih padne na istu stranu je (1/2)¹⁰ ≈ 0,1 %. Mali pomak sam po sebi možda ne odbacuje seriju, ali traži rekalibraciju i proveru reagensa pre nego što preraste u veći.'),
    { k: 't', h: 'Sigma: koliko je metoda dobra', b: [
      '<b>Sigma = (TEa − |bias|) / CV</b> (sve u %). Pokazuje koliko „standardnih devijacija” metode staje između tipične greške i granice prihvatljivog.',
      ['<b>≥ 6 sigma</b> – odlična metoda; dovoljno je jednostavno pravilo (npr. samo 1-3s), sa malo kontrola.', '<b>4–5 sigma</b> – dobra; kombinacija 1-3s/2-2s/R-4s.', '<b>&lt; 4 sigma</b> – slaba; potrebna sva pravila, više kontrola i više nivoa, češće serije – ili bolja metoda.'],
      'Primer: TEa za glukozu 7 %, bias 1 %, CV 1,5 % → sigma = (7 − 1) / 1,5 = <b>4</b>. Natrijum ima vrlo usku biološku varijaciju (TEa ~1,5–2 %), pa je i dobra metoda često ispod 4 sigma – zato se Na kontroliše strože.'],
      key: 'Veća sigma = manje kontrola i jednostavnija pravila. Niska sigma = strogo multipravilo.' },
    { k: 'q', h: 'Izračunaj sigmu', q: 'Kreatinin: TEa 8 %, bias 2 %, CV 3 %. Kolika je sigma i šta to znači?', o: ['2 – slaba metoda; potrebna sva Westgard pravila i češće kontrole (ili poboljšanje metode)', '6 – odlična metoda', '3,3 – dovoljna je samo 1-3s', '10 – nisu potrebne kontrole'], e: '(8 − 2) / 3 = 2. Na ovom nivou kvaliteta značajan deo grešaka ostaje neotkriven čak i uz više pravila.' },
    { k: 't', h: 'Spoljna kontrola kvaliteta (EQA)', b: [
      'Interna kontrola kaže da li je metoda <b>stabilna</b>; spoljna – da li je <b>tačna</b> u poređenju sa drugim laboratorijama. Organizator šalje iste nepoznate uzorke svima; svaka laboratorija vraća rezultate i dobija ocenu.',
      ['<b>z-skor</b> = (rezultat laboratorije − ciljna vrednost) / SD grupe. |z| ≤ 2 – zadovoljava; 2–3 – upozorenje; > 3 – nezadovoljava, potrebna korektivna mera.', 'Ako je z-skor stalno na istoj strani (npr. +1,5, +1,8, +2,2) – laboratorija ima <b>bias</b> iako interna kontrola izgleda dobro (interna kontrola meri sopstvenu srednju vrednost, ne pravu).', 'Poređenje „sa istom metodom” (peer grupa) i „sa svim metodama” pokazuje da li je razlika do laboratorije ili do metode.'] ],
      key: 'Interna kontrola = stabilnost. Spoljna (z-skor) = tačnost u odnosu na druge.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod stabilne metode oko 5 % kontrola pada izvan ±2 SD.', true, 'Zato je 1-2s samo upozorenje – kada bi bilo pravilo odbacivanja, odbacivala bi se svaka 20. serija bez razloga.'],
      ['Pravilo R-4s otkriva sistematsku grešku.', false, 'Raspon preko 4 SD znači da su kontrole otišle na suprotne strane – slučajna greška.'],
      ['Posle odbačene serije treba ponoviti i pacijente od poslednje prihvaćene kontrole.', true, 'Nije poznato kada je tačno greška nastala.'],
      ['Odlična interna kontrola garantuje tačne rezultate.', false, 'Interna kontrola meri stabilnost oko sopstvene srednje vrednosti; bias se vidi u spoljnoj kontroli.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Kako analitička i biološka varijacija određuju da li je promena nalaza stvarna – RCV; vežbaonica sa još grafikona.', to: ['l_ref', 'l_qcvez'] },
    { k: 'sum', pts: ['Preciznost = SD/CV (slučajna greška); tačnost = bias (sistematska); ukupna greška < TEa.', 'LJ grafikon: ±1/2/3 SD; 68/95/99,7 %.', '1-2s upozorenje; 1-3s i R-4s = slučajna; 2-2s, 4-1s, 10x = sistematska.', 'Sigma = (TEa − |bias|) / CV; ≥ 6 jednostavno, < 4 strogo.', 'EQA: z-skor; stalno ista strana = bias.'] },
  ],
  test: [
    { q: 'Pravilo koje otkriva sistematsku grešku:', o: ['2-2s', 'R-4s', '1-3s', '1-2s'], e: 'Dve uzastopne na istoj strani.' },
    { q: 'CV = 4 %, srednja vrednost 5,0 mmol/L. SD je:', o: ['0,2 mmol/L', '0,4 mmol/L', '0,8 mmol/L', '1,25 mmol/L'], e: '5,0 × 0,04 = 0,2.' },
    { q: 'Jedna kontrola na +2,3 SD, ostale u redu:', o: ['Upozorenje 1-2s – proveriti ostala pravila, serija se može pustiti', 'Odbaciti seriju', 'Ponovo kalibrisati', '10x'], e: 'Očekuje se kod ~5 % merenja.' },
    { q: 'Sigma = (TEa − |bias|)/CV za TEa 10 %, bias 1 %, CV 1,5 %:', o: ['6', '4', '9', '2'], e: '(10 − 1)/1,5 = 6.' },
    { q: 'z-skor −3,4 u spoljnoj kontroli:', o: ['Nezadovoljavajuće – korektivna mera', 'Odlično', 'Upozorenje', 'Ne znači ništa'], e: '|z| > 3.' },
    { q: 'Najčešći uzrok sistematske greške:', o: ['Nova serija reagensa ili kalibracija', 'Mehurić u uzorku', 'Ugrušak u igli', 'Loše mešanje kontrole'], e: 'Pomera sve rezultate u istom smeru.' },
  ],
});

/* ================= 4. TUMAČENJE BROJA ================= */
const F_RCV = LINE({ xmax: 4, ymax: 130, ymin: 70, xt: [1, 2, 3, 4], yt: [80, 90, 100, 110, 120], xl: 'kontrola', yl: 'kreatinin µmol/L', al: 'Kada je promena značajna', band: [85.5, 114.5, 'RCV ±14,5 %'],
  s: [{ p: [[1, 100], [2, 108], [3, 96], [4, 119]], c: 'a', dots: true, l: '119: značajno', lx: 3.95, ly: 122 }] });
addLesson({
  id: 'l_ref', m: 'kval', ic: '📏', min: 18,
  t: 'Tumačenje broja: referentni opseg, RCV, kritične vrednosti',
  d: 'Kako nastaje referentni opseg i zašto 5 % zdravih ispadne iz njega, biološka varijacija, referentna promenljiva vrednost (RCV), delta-check, kritične vrednosti',
  uvod: 'Kada je nalaz „malo iznad granice” – da li je to bolest? Kada je kreatinin porastao sa 100 na 110 – da li se bubreg pogoršao? Odgovor ne daje sam broj, nego znanje o tome koliko taj broj <b>prirodno varira</b> – zbog metode i zbog samog čoveka.',
  pre: ['l_qc'],
  cilj: ['objasniš kako se pravi referentni opseg i njegove granice', 'razlikuješ referentni opseg od granice odlučivanja', 'izračunaš RCV i primeniš ga na promenu nalaza', 'koristiš delta-check i kritične vrednosti'],
  rel: ['l_qc', 'l_pre', 'l_qcvez'],
  steps: [
    { k: 't', h: 'Referentni opseg: centralnih 95 % zdravih', b: [
      ['Referentni opseg se dobija merenjem ≥ 120 pažljivo odabranih zdravih osoba i uzimanjem srednjih <b>95 %</b> rezultata (2,5. do 97,5. percentila). Dakle po definiciji <b>5 % zdravih je „van granica”</b>.', 'Što se više testova uradi, veća je šansa za bar jedan „abnormalan” kod zdrave osobe: za 20 nezavisnih testova verovatnoća da su svi normalni je 0,95²⁰ ≈ <b>36 %</b>.', 'Opseg zavisi od <b>metode</b> (zato se tumači uz opseg laboratorije koja je radila), <b>uzrasta, pola, trudnoće</b>, ponekad etničke pripadnosti i nadmorske visine (Hb).'],
      '<b>Granice odlučivanja</b> su nešto drugo: one se ne izvode iz zdravih, nego iz studija ishoda – npr. HbA1c ≥ 48 mmol/mol (6,5 %) za dijabetes, LDL ciljevi prema riziku, troponin 99. percentila, vitamin D. Za lipide „referentni opseg” praktično nema smisla – „normalan” LDL populacije nije zdrav.'],
      key: 'Van referentnog opsega ≠ bolest (5 % zdravih). Za neke analite važe granice odlučivanja, ne referentni opseg.' },
    { k: 't', h: 'Biološka varijacija: svako ima svoj opseg', b: [
      'Svaki analit kod iste osobe varira oko njene sopstvene „zadate tačke” – to je <b>intraindividualna</b> varijacija (CVi). Razlika između ljudi je <b>interindividualna</b> (CVg).',
      ['Kod mnogih analita (kreatinin, PSA, TSH, imunoglobulini, Hb) <b>CVi je mnogo manji od CVg</b> – svaki čovek ima uzak lični opseg unutar širokog populacijskog. <b>Indeks individualnosti</b> (CVi/CVg) < 0,6 znači da populacijski opseg slabo otkriva promene kod pojedinca: kreatinin može dvostruko porasti, a ostati „u granicama”.', 'Za takve analite <b>trend kod iste osobe</b> govori više od poređenja sa referentnim opsegom.', 'Primeri CVi (orijentaciono): Na ~0,5 %, Ca ~2 %, kreatinin ~4–5 %, glukoza ~5 %, holesterol ~5–6 %, ALT ~10–20 %, trigliceridi ~20 %, CRP ~40 %.'] ],
      key: 'Kod analita sa niskim indeksom individualnosti (kreatinin, TSH) prati promenu kod iste osobe, ne samo granice.' },
    { k: 't', h: 'RCV: kada je promena stvarna', b: [
      '<b>Referentna promenljiva vrednost (RCV)</b> je najmanja razlika između dva rezultata iste osobe koja je sa 95 % sigurnošću stvarna, a ne posledica šuma metode i prirodne varijacije:',
      '<b>RCV = 2,77 × √(CVa² + CVi²)</b> (2,77 = √2 × 1,96)',
      ['Kreatinin: CVa 3 %, CVi 4,5 % → RCV ≈ 2,77 × 5,4 ≈ <b>15 %</b>. Porast sa 100 na 110 (10 %) nije siguran; na 119 jeste.', 'Holesterol: CVa 2 %, CVi 5,5 % → RCV ≈ 16 % – posle uvođenja statina pad za 10 % ne dokazuje efekat, pad za 30 % dokazuje.', 'CRP: CVi ~40 % → RCV > 100 % – CRP mora da se udvostruči da bi promena bila sigurna.', 'Na: CVi 0,5 %, CVa 1 % → RCV ~3 % (~4 mmol/L).'] ],
      v: F_RCV,
      key: 'Promena manja od RCV je šum. Kreatinin ~15 %, holesterol ~16 %, CRP > 100 %.' },
    { k: 'q', h: 'Da li je statin delovao?', q: 'LDL pre terapije 4,2 mmol/L, posle 6 nedelja 3,9 mmol/L. CVa 3 %, CVi 8 %. Šta reći pacijentu?', o: ['Pad od ~7 % je manji od RCV (~24 %) – ne može se tvrditi da je lek delovao; proveriti uzimanje leka, dozu, ponoviti', 'Lek odlično deluje', 'LDL je normalan – sve je u redu', 'Prekinuti lek'], e: 'RCV = 2,77 × √(9 + 64) ≈ 2,77 × 8,5 ≈ 24 %. Statini u uobičajenim dozama snižavaju LDL 30–50 % – ovako mali pad govori za nepridržavanje ili slab odgovor.' },
    { k: 't', h: 'Delta-check: nalaz koji se ne slaže sa sobom', b: [
      'Laboratorijski informacioni sistem upoređuje novi rezultat sa prethodnim istog pacijenta. Ako je promena neverovatno velika za kratko vreme, rezultat se zadrži dok se ne proveri.',
      ['<b>MCV</b> se praktično ne menja za nekoliko dana (eritrociti žive 120 dana) – promena MCV za > 3–5 fL preko noći gotovo uvek znači <b>zamenu uzorka</b> (pogrešan pacijent) – ili transfuziju.', 'Nagla promena krvne grupe = zamena uzorka (opasno!).', 'Kreatinin, Hb, kalijum, kalcijum – nagle promene mogu biti stvarne, ali traže proveru preanalitike (infuzija, EDTA, hemoliza).'],
      'Zamena uzoraka između dva pacijenta se često otkriva tek kada se uporede <b>oba</b> pacijenta – njihovi rezultati su „zamenili mesta”.'] },
    { k: 't', h: 'Kritične vrednosti', b: [
      'Kritična (panična) vrednost je rezultat koji ukazuje na <b>neposrednu životnu opasnost</b> i mora se odmah, lično, saopštiti odgovornom lekaru – i to se dokumentuje (ko, kome, kada). Orijentacioni primeri za odrasle (svaka laboratorija ima svoju listu):',
      '<table class="mini"><tr><th>Analit</th><th>Nisko</th><th>Visoko</th></tr><tr><td>K (mmol/L)</td><td>&lt; 2,8</td><td>&gt; 6,2</td></tr><tr><td>Na (mmol/L)</td><td>&lt; 120</td><td>&gt; 160</td></tr><tr><td>Glukoza (mmol/L)</td><td>&lt; 2,5</td><td>&gt; 25</td></tr><tr><td>Ca ukupni (mmol/L)</td><td>&lt; 1,6</td><td>&gt; 3,3</td></tr><tr><td>Hb (g/L)</td><td>&lt; 60–70</td><td>&gt; 200</td></tr><tr><td>Trombociti (× 10⁹/L)</td><td>&lt; 20–30</td><td>&gt; 1000</td></tr><tr><td>Leukociti / neutrofili</td><td>neutrofili &lt; 0,5</td><td>&gt; 50 (blasti)</td></tr><tr><td>INR</td><td></td><td>&gt; 5</td></tr><tr><td>pH</td><td>&lt; 7,2</td><td>&gt; 7,6</td></tr></table>',
      'Pre javljanja – brza provera da nije artefakt (hemoliza, EDTA, infuzija, ugrušak), ali bez odlaganja: ako postoji sumnja, javlja se uz napomenu.'] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod 20 testova kod zdrave osobe, verovatnoća da je bar jedan van referentnog opsega je veća od 50 %.', true, '1 − 0,95²⁰ ≈ 64 %.'],
      ['Promena MCV za 8 fL između jučerašnjeg i današnjeg uzorka verovatno je stvarna.', false, 'MCV se menja sporo; to je najverovatnije zamena uzorka (ili transfuzija).'],
      ['Kod CRP-a porast sa 8 na 12 mg/L je pouzdano stvaran.', false, 'CRP ima ogromnu biološku varijaciju; RCV je preko 100 %.'],
      ['Granica HbA1c za dijabetes je referentni opseg zdravih.', false, 'To je granica odlučivanja zasnovana na riziku komplikacija.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Kontrola kvaliteta daje CVa; preanalitika objašnjava nagle promene; vežbaonica.', to: ['l_qc', 'l_pre', 'l_qcvez'] },
    { k: 'sum', pts: ['Referentni opseg = 95 % zdravih; 5 % zdravih van njega; više testova → veća šansa za „abnormalan”.', 'Granice odlučivanja (HbA1c, LDL, troponin) nisu referentni opseg.', 'Nizak indeks individualnosti (kreatinin, TSH) → prati trend kod iste osobe.', 'RCV = 2,77 × √(CVa² + CVi²); kreatinin ~15 %, CRP > 100 %.', 'Delta-check: MCV, krvna grupa → zamena uzorka.', 'Kritične vrednosti se javljaju odmah i dokumentuju.'] },
  ],
  test: [
    { q: 'Koliki deo zdravih je po definiciji van referentnog opsega?', o: ['5 %', '1 %', '0 %', '10 %'], e: 'Opseg obuhvata centralnih 95 %.' },
    { q: 'RCV za CVa 2 % i CVi 5 %:', o: ['≈ 15 %', '≈ 7 %', '≈ 3 %', '≈ 30 %'], e: '2,77 × √29 ≈ 2,77 × 5,4 ≈ 15 %.' },
    { q: 'Najverovatniji uzrok promene MCV sa 82 na 96 fL za jedan dan bez transfuzije:', o: ['Zamena uzorka', 'Manjak B12', 'Hemoliza', 'Retikulocitoza'], e: 'MCV se ne može toliko promeniti za dan.' },
    { q: 'K 6,8 mmol/L kod pacijenta na odeljenju, uzorak bez hemolize:', o: ['Odmah javiti lekaru i dokumentovati', 'Izdati rezultat redovnim putem', 'Ponoviti sutra', 'Ne izdavati'], e: 'Kritična vrednost.' },
    { q: 'Zašto kod kreatinina trend znači više od referentnog opsega?', o: ['CVi je mnogo manji od CVg – lični opseg je uzak', 'Metoda je nepouzdana', 'Kreatinin nema referentni opseg', 'Zbog dnevnog ritma'], e: 'Nizak indeks individualnosti.' },
  ],
});

/* ================= 5. VEŽBAONICA QC ================= */
addLesson({
  id: 'l_qcvez', m: 'kval', ic: '🧩', min: 20,
  t: 'Vežbaonica: grafikoni kontrole i preanalitičke zamke',
  d: '12 zadataka – Levey-Jennings grafikoni sa jednim i dva nivoa, Westgard odluke, i nalazi koji otkrivaju grešku u uzorkovanju',
  uvod: 'Za svaki grafikon: <b>1)</b> da li je neka tačka preko 3 SD? <b>2)</b> da li su dve uzastopne (ili oba nivoa) preko 2 SD na istoj strani? <b>3)</b> da li su kontrole u istoj seriji na suprotnim stranama sa rasponom > 4 SD? <b>4)</b> da li postoji niz na istoj strani (4 preko 1 SD, 10 uzastopnih)? Pa tek onda: slučajna ili sistematska greška i šta proveriti.',
  pre: ['l_qc', 'l_pre', 'l_hil'],
  cilj: ['brzo primeniš Westgard pravila', 'povežeš tip greške sa uzrokom', 'prepoznaš preanalitičke potpise'],
  rel: ['l_qc', 'l_ref', 'l_pre', 'l_hil'],
  steps: [
    VQ('Grafikon 1', LJ([0.4, -0.3, 0.8, -1.2, 0.2, 1.4, -0.6, 2.2]), 'Poslednja kontrola +2,2 SD, drugi nivo u istoj seriji +0,6 SD. Odluka?', ['Pustiti seriju – samo upozorenje 1-2s, ostala pravila nisu prekršena', 'Odbaciti – 1-3s', 'Odbaciti – 2-2s', 'Rekalibrisati odmah'], 'Jedna kontrola između 2 i 3 SD bez drugih kršenja je očekivana kod ~5 % serija.'),
    VQ('Grafikon 2', LJ([0.2, 0.5, -0.3, 0.1, 1.3, 1.5, 1.2, 1.6]), 'Šta pokazuje kraj grafikona?', ['4-1s – četiri uzastopne preko +1 SD: sistematski pomak', 'Sve u redu', 'R-4s', '1-3s'], 'Pomak počinje u 5. seriji – šta se tada promenilo? Nova serija reagensa, kalibracija, održavanje.'),
    VQ('Grafikon 3', LJ([0.1, -0.2, 0.3, -2.3, -2.5, 0.4]), 'Nivo 1 u dve uzastopne serije: −2,3 i −2,5 SD. Odluka za 5. seriju?', ['Trebalo je odbaciti – 2-2s (sistematska greška)', 'Pustiti – nijedna nije preko 3 SD', 'R-4s', '10x'], 'Dve uzastopne na istoj strani preko 2 SD. Rezultati pacijenata iz serija 4 i 5 su sumnjivi i moraju se ponoviti posle otklanjanja uzroka.'),
    VQ('Grafikon 4', LJ([0.3, -0.4, 0.2, -3.6, 0.1]), 'Jedna kontrola na −3,6 SD, ponovljena odmah iz iste alikvote: −0,2 SD. Šta se verovatno desilo?', ['Slučajna greška pri prvom merenju (mehur, mala zapremina, ugrušak u igli) – posle provere serija se može nastaviti', 'Sistematska greška – rekalibracija', 'Nova serija reagensa', '10x'], 'Pravilo 1-3s zahteva zaustavljanje; ako je uzrok prolazan i ponavljanje dobro, nastavlja se – uz zapis o događaju.'),
    VQ('Grafikon 5', LJ([1.1, 1.3, 0.9, 1.5, 1.2, 1.4, 1.0, 1.6, 1.3, 1.5, 1.7, 1.2, 1.4, 1.8], [1.2, 1.0, 1.4, 1.1, 1.3, 1.6, 1.2, 1.5, 1.1, 1.4, 1.3, 1.6, 1.5, 1.7]), 'Oba nivoa dve nedelje stalno iznad srednje vrednosti, između +1 i +2 SD. Šta je najverovatnije?', ['Sistematski pomak (bias) – proveriti kalibraciju, seriju reagensa; možda i pogrešno postavljenu srednju vrednost nove serije kontrole', 'Slučajna greška', 'Sve je u redu jer nema tačke preko 2 SD', 'Loše mešanje kontrole'], 'Kršenja 4-1s i 10x. Ako je nova serija kontrolnog materijala uvedena sa srednjom vrednošću proizvođača umesto sopstvene – grafikon će izgledati ovako iako je metoda dobra.'),
    VQ('Grafikon 6', LJ([0.2, -0.5, 1.2, -1.4, 2.1, -2.2, 2.4, -2.6]), 'Šta se dešava sa preciznošću?', ['Rasipanje raste – slučajna greška se pogoršava (pipetiranje, lampa, temperatura); poslednje dve kontrole daju R-4s', 'Sistematski pomak', 'Sve u redu', '10x'], 'Tačke se ne pomeraju na jednu stranu, nego se šire – SD raste. Tipično za istrošenu lampu, problem sa pipetom ili nestabilnu inkubaciju.'),
    { k: 'q', h: 'Zadatak 7', q: LT([['K', '7,4', '3,5–5,1', 'h'], ['Ca', '0,9', '2,15–2,55', 'l'], ['Mg', '0,3', '0,7–1,0', 'l'], ['ALP', '12', '40–130', 'l']]) + 'Pacijent bez tegoba, EKG normalan. Tumačenje?', o: ['EDTA kontaminacija – pogrešan redosled ili presipanje', 'Hipoparatireoidizam', 'Hemoliza', 'Bubrežna insuficijencija'], e: 'K iz kalijum-EDTA, a Ca, Mg i Zn (kofaktor ALP) vezani helatorom.' },
    { k: 'q', h: 'Zadatak 8', q: LT([['MCV juče', '84', '80–98', ''], ['MCV danas', '97', '80–98', ''], ['Hb juče / danas', '128 / 102', '', ''], ['Transfuzija', 'nije data', '', '']]) + 'Šta prvo?', o: ['Sumnja na zamenu uzorka – proveriti identifikaciju i ponoviti uzorkovanje', 'Hitno ispitati megaloblastnu anemiju', 'Akutno krvarenje', 'Retikulocitoza'], e: 'Delta-check: MCV ne može porasti 13 fL za dan. Treba proveriti i drugog pacijenta čiji je uzorak možda zamenjen.' },
    { k: 'q', h: 'Zadatak 9', q: LT([['PT (INR)', '1,6', '0,8–1,2', 'h'], ['aPTT', '48', '25–36', 'h'], ['Fibrinogen', '3,1', '2–4', ''], ['Napomena', 'epruveta napunjena ~60 %', '', '']]) + 'Pacijent pred operaciju, bez krvarenja u anamnezi, Hct 42 %. Tumačenje?', o: ['Nedovoljno napunjena citratna epruveta – lažno produžena vremena; novi uzorak', 'Manjak faktora VII', 'Lupus antikoagulans', 'Heparin'], e: 'Višak citrata vezuje dodati kalcijum. Uzorak se odbija.' },
    { k: 'q', h: 'Zadatak 10', q: LT([['Na', '126', '136–145', 'l'], ['Ukupni proteini', '118', '64–83', 'h'], ['Osmolalnost', '291', '275–295', ''], ['Na (direktni ISE)', '138', '136–145', '']]) + 'Tumačenje?', o: ['Pseudohiponatremija zbog paraproteina – ispitati mijelom', 'SIADH', 'Hipotona hiponatremija', 'Greška direktnog ISE'], e: 'Veliki višak proteina istiskuje vodu plazme kao i lipidi. Ukupni protein 118 g/L traži elektroforezu.' },
    { k: 'q', h: 'Zadatak 11', q: LT([['Glukoza', '2,6', '3,9–6,1', 'l'], ['WBC', '180', '4–10', 'h'], ['Vreme do centrifugiranja', '5 h', '', ''], ['Pacijent', 'svestan, bez simptoma hipoglikemije', '', '']]) + 'Tumačenje?', o: ['Lažna hipoglikemija – ogroman broj leukocita troši glukozu u epruveti', 'Insulinom', 'Adrenalna insuficijencija', 'Prava hipoglikemija'], e: 'Kod leukemija i policitemije glikoliza u uzorku je brza. Kapilarna glukoza uz krevet ili brzo odvajanje plazme daju pravu vrednost.' },
    { k: 'q', h: 'Zadatak 12', q: LT([['CK', '580 (stalno, 2 godine)', '< 170', 'h'], ['CK-MB aktivnost', '310', '< 25', 'h'], ['Troponin', 'negativan', '', ''], ['CK posle PEG', '95', '', '']]) + 'Tumačenje?', o: ['Makro-CK – bezopasno, bez daljeg ispitivanja srca i mišića', 'Infarkt', 'Miopatija', 'Hipotireoza'], e: 'Pad aktivnosti posle PEG za > 80 % = enzim vezan za imunoglobulin.' },
    { k: 'sum', pts: ['1-3s, R-4s → slučajna greška: mehur, ugrušak, pipeta, lampa.', '2-2s, 4-1s, 10x → sistematska: kalibracija, reagens, kontrola.', 'Odbačena serija → ponoviti pacijente od poslednje dobre kontrole.', 'Preanalitički potpisi: EDTA (K↑ Ca↓ ALP↓), kratak citrat, infuzija, stajanje, leukocitoza, paraprotein/lipidi (pseudo-Na), makroenzimi, delta MCV.'] },
  ],
  test: [
    { q: 'Kontrole istog nivoa: +2,4 pa +2,1 SD:', o: ['2-2s – odbaciti', '1-2s – pustiti', 'R-4s', '1-3s'], e: 'Sistematska.' },
    { q: 'U istoj seriji nivo 1 = −2,2, nivo 2 = +2,3 SD:', o: ['R-4s – slučajna greška', '2-2s', '10x', 'Nema kršenja'], e: 'Raspon 4,5 SD.' },
    { q: 'Rasipanje kontrola raste iz dana u dan:', o: ['Pogoršanje preciznosti – slučajna greška', 'Sistematski pomak', 'Bias', 'Nova kalibracija je uspela'], e: 'SD raste.' },
    { q: '10 uzastopnih kontrola ispod srednje vrednosti, sve unutar 2 SD:', o: ['Pravilo 10x – mali sistematski pomak', 'Sve je u redu', '1-3s', 'R-4s'], e: 'Verovatnoća slučajnosti ~0,1 %.' },
  ],
});
