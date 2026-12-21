/* Biohemija: jetra */
'use strict';
const SVG_BILI = `<svg viewBox="0 0 320 300" role="img" aria-label="Put bilirubina od hema do stolice i urina">
<defs><marker id="mbl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>
<rect x="10" y="10" width="140" height="46" rx="12" class="bxB"/><text x="80" y="29" text-anchor="middle" class="b">Stari eritrociti</text><text x="80" y="46" text-anchor="middle" class="sm">hem → biliverdin (slezina)</text>
<rect x="10" y="84" width="140" height="50" rx="12" class="bxW"/><text x="80" y="103" text-anchor="middle" class="b">Nekonjugovani</text><text x="80" y="119" text-anchor="middle" class="sm">vezan za albumin,</text><text x="80" y="131" text-anchor="middle" class="sm">ne ide u urin</text>
<rect x="170" y="84" width="140" height="50" rx="12" class="bxA"/><text x="240" y="103" text-anchor="middle" class="b">Jetra: UGT1A1</text><text x="240" y="119" text-anchor="middle" class="sm">konjugacija sa</text><text x="240" y="131" text-anchor="middle" class="sm">glukuronskom kiselinom</text>
<rect x="170" y="162" width="140" height="46" rx="12" class="bxA"/><text x="240" y="181" text-anchor="middle" class="b">Konjugovani</text><text x="240" y="198" text-anchor="middle" class="sm">u žuč (rastvorljiv)</text>
<rect x="170" y="236" width="140" height="54" rx="12" class="bx"/><text x="240" y="255" text-anchor="middle" class="b">Crevo: bakterije</text><text x="240" y="271" text-anchor="middle" class="sm">urobilinogen →</text><text x="240" y="284" text-anchor="middle" class="sm">sterkobilin (boja stolice)</text>
<rect x="10" y="236" width="140" height="54" rx="12" class="bx"/><text x="80" y="255" text-anchor="middle" class="b">Urin</text><text x="80" y="271" text-anchor="middle" class="sm">deo urobilinogena;</text><text x="80" y="284" text-anchor="middle" class="sm">konjugovani samo u višku</text>
<path d="M80 56V82" class="lnA" marker-end="url(#mbl)"/><path d="M150 109H168" class="lnA" marker-end="url(#mbl)"/><path d="M240 134V160" class="lnA" marker-end="url(#mbl)"/><path d="M240 208V234" class="lnA" marker-end="url(#mbl)"/><path d="M170 263H152" class="lnA" marker-end="url(#mbl)"/>
<text x="20" y="160" class="sm">PRE jetre: hemoliza</text><text x="20" y="176" class="sm">U jetri: hepatitis, Gilbert</text><text x="20" y="192" class="sm">POSLE jetre: opstrukcija</text></svg>`;

addLesson({
  id: 'l_enz', m: 'bio', ic: '🫀', min: 20,
  t: 'Jetrini enzimi: kako se čita obrazac oštećenja',
  d: 'ALT, AST, ALP, GGT – gde se nalaze, šta znači koji obrazac, visina i odnosi',
  uvod: 'Jetrini enzimi ne mere koliko jetra radi, već koliko ćelija „curi”. Umesto da pamtiš uzroke napamet, naučićeš da gledaš tri stvari: <b>obrazac</b> (koji enzimi dominiraju), <b>visinu</b> (koliko puta iznad granice) i <b>odnose</b> (AST/ALT, ALT/LDH). Iz te tri stvari se izvodi većina dijagnoza.',
  cilj: ['objasniš gde se nalazi svaki enzim i zašto je ALT specifičniji od AST', 'razlikuješ hepatocelularni, holestatski i mešoviti obrazac (R faktor)', 'iz visine porasta suziš krug uzroka', 'tumačiš AST/ALT odnos (alkohol, ciroza, mišić)', 'prepoznaš vanjetrene izvore (kost, mišić, hemoliza, placenta)'],
  rel: ['l_bili'],
  steps: [
    { k: 't', h: 'Enzimi mere oštećenje, ne funkciju', b: [
      'Kada se ćelija ošteti, njen sadržaj iscuri u krv. Zato povišen enzim znači <b>oštećenje</b>, a ne smanjenu funkciju. Jetra sa 90 % ožiljaka (ciroza) može imati sasvim normalne enzime, jer nema više mnogo ćelija koje bi curile.',
      '<table class="mini"><tr><th>Enzim</th><th>Gde je</th><th>Šta znači</th></tr><tr><td><b>ALT</b></td><td>citoplazma hepatocita; malo u drugim tkivima</td><td>najspecifičniji za jetrenu ćeliju</td></tr><tr><td><b>AST</b></td><td>citoplazma i <b>mitohondrije</b>; jetra, mišić, srce, eritrociti</td><td>manje specifičan; dublje oštećenje (mitohondrije)</td></tr><tr><td><b>ALP</b></td><td>membrana žučnih kanalića; kost, placenta, crevo</td><td>holestaza ili kost</td></tr><tr><td><b>GGT</b></td><td>membrane žučnih puteva, mikrozomi</td><td>holestaza; <b>indukcija</b> alkoholom i lekovima</td></tr></table>'],
      key: 'ALT/AST = „curi hepatocit”. ALP/GGT = „zastoj žuči” (ili kost za ALP, indukcija za GGT). Funkciju jetre pokazuju albumin, INR i bilirubin.' },
    { k: 'q', q: 'Koji od ovih nalaza najbolje govori o tome da je SINTETSKA funkcija jetre narušena?',
      o: ['Produžen INR koji se ne ispravlja vitaminom K', 'ALT 600 U/L', 'GGT 300 U/L', 'ALP 250 U/L'],
      e: 'Faktori koagulacije se prave u jetri i imaju kratak poluživot (sati), pa INR brzo pokazuje pad funkcije. Enzimi pokazuju oštećenje – ALT od 600 može postojati uz potpuno očuvanu funkciju.' },
    { k: 't', h: 'Obrazac: hepatocelularni, holestatski ili mešoviti', b: [
      'Prvi korak je da vidiš <b>koja grupa enzima više odstupa</b> – u odnosu na gornju granicu normale (GGN). Za to služi <b>R faktor</b>:',
      '<b>R = (ALT / GGN za ALT) ÷ (ALP / GGN za ALP)</b>',
      ['<b>R > 5</b> → hepatocelularni obrazac (oštećenje ćelija: hepatitisi, lekovi, ishemija, MASLD).', '<b>R < 2</b> → holestatski obrazac (zastoj žuči: kamen, tumor, lekovi, bolesti žučnih puteva).', '<b>R 2–5</b> → mešoviti.'] ],
      key: 'Nije bitno samo „koliko je visoko”, već „šta je više povišeno u odnosu na svoju normalu”.' },
    { k: 'q', h: 'Izračunaj R', q: 'ALT 400 U/L (GGN 40), ALP 150 U/L (GGN 120). Koji je obrazac?',
      o: ['Hepatocelularni (R = 8)', 'Holestatski (R = 0,1)', 'Mešoviti (R = 3)', 'Ne može se odrediti'],
      e: 'ALT je 10× GGN, ALP 1,25× GGN → R = 10 / 1,25 = 8 → hepatocelularni obrazac. Sledeći korak su uzroci oštećenja ćelija.' },
    { k: 't', h: 'Visina porasta sužava uzroke', b: [
      ['<b>Ekstremno visoko (ALT/AST > 1000, često > 3000)</b>: ishemijski hepatitis („šok jetra” posle hipotenzije), toksično oštećenje (paracetamol, gljive), akutni virusni hepatitis, ponekad u prvih 24–48 h prolaska kamena kroz holedohus.', '<b>Umereno (5–15× GGN)</b>: akutni lekovima izazvan hepatitis, autoimuni hepatitis, akutna faza bolesti.', '<b>Blago (< 5× GGN), dugotrajno</b>: mastna jetra (MASLD), alkohol, lekovi, hronični hepatitisi, hemohromatoza, celijakija, bolesti štitaste, mišić.'],
      'Alkoholni hepatitis gotovo nikad ne podiže AST iznad ~300–400 U/L. Ako vidiš AST 2000 kod alkoholičara – traži drugi uzrok (paracetamol, ishemija).'],
      tip: 'Kod ishemijskog hepatitisa enzimi naglo skoče i već za 3–5 dana padnu za više od pola; LDH je izrazito visok (ALT/LDH < 1,5). Kod virusnog hepatitisa pad je sporiji, a LDH srazmerno niži.' },
    { k: 't', h: 'AST/ALT odnos (De Ritisov odnos)', b: [
      ['<b>< 1</b> (ALT > AST): tipično za MASLD, virusne i lekovima izazvane hepatitise – ALT ima duži poluživot (~47 h, AST ~17 h) i dominira u hroničnom blagom oštećenju.', '<b>> 2</b> (AST mnogo veći): <b>alkohol</b>. Alkohol oštećuje mitohondrije (gde je deo AST), a manjak piridoksal-fosfata (vitamina B6) kod alkoholičara više smanjuje aktivnost ALT nego AST.', '<b>> 1 kod hronične bolesti</b>: znak uznapredovale fibroze/ciroze (smanjen klirens AST).', '<b>AST mnogo veći, ALT skoro normalan</b> bez bolesti jetre: misli na <b>mišić</b> (CK!) ili <b>hemolizu</b> uzorka.'] ],
      key: 'AST/ALT > 2 + visok GGT + makrocitoza (MCV ↑) = obrazac alkohola.' },
    { k: 'log', h: 'Mladić posle teretane', q: 'Muškarac 23 godine, sistematski pregled. AST 180 U/L, ALT 65 U/L, GGT 22, ALP 70, bilirubin normalan. Dan pre je imao naporan trening nogu. Kako razmišljaš?',
      s: ['AST je 4–5× GGN, ALT tek blago povišen, GGT i ALP potpuno normalni. Obrazac „AST >> ALT” bez holestaze.',
        'Ovakav odnos kod mlade osobe bez alkohola tipičan je za <b>mišićni izvor</b>: mišić ima mnogo AST, a i nešto ALT (ALT može biti umereno povišen kod jakog mišićnog oštećenja).',
        'Proveravam <b>CK</b> – očekujem da bude višestruko povišena (često hiljade U/L posle ekscentričnog treninga).',
        'Ako je CK visoka: ponoviti enzime posle 7–10 dana bez treninga. Ako je CK normalna, a AST ostaje izolovano visok – misliti na hemolizu ili <b>makro-AST</b> (AST vezan za imunoglobulin, bezopasan).'],
      z: 'Pre nego što posumnjaš na jetru kod izolovanog porasta AST – proveri CK i hemolizu.' },
    { k: 'tf', h: 'Vanjetreni izvori', items: [
      ['Hemoliza uzorka može lažno da poveća AST, LDH i kalijum.', true, 'Eritrociti imaju mnogo AST, LDH i K. Laboratorija zato prijavljuje indeks hemolize; kod jače hemolize rezultat se ne izdaje ili se ponavlja uzorkovanje.'],
      ['Izolovano povišen ALP kod deteta od 13 godina u fazi rasta je najčešće fiziološki.', true, 'Osteoblasti u rastu luče koštani ALP; vrednosti mogu biti i 2–3× iznad granice za odrasle. Zato se koriste referentne vrednosti po uzrastu.'],
      ['U trećem trimestru trudnoće ALP može biti dvostruko povišen bez bolesti.', true, 'Placenta proizvodi sopstveni (placentni) ALP. GGT u trudnoći je normalan ili čak niži – zato GGT pomaže da se razlikuje.'],
    ] },
    { k: 't', h: 'Odakle je ALP: jetra ili kost?', b: [
      'Kada je ALP povišen, prvo pitanje je izvor. Najjednostavniji „test” je <b>GGT</b>:',
      ['ALP ↑ + <b>GGT ↑</b> → jetra/žučni putevi (holestaza).', 'ALP ↑ + <b>GGT normalan</b> → kost (rast, prelom u zarastanju, Pedžetova bolest, metastaze u kosti, osteomalacija, hiperparatireoidizam) ili placenta/crevo.'],
      'Može se odrediti i izoenzim/koštani ALP. Kod sumnje na kost – kalcijum, fosfat, PTH i vitamin D.'],
      key: 'GGT „prati” ALP samo kad je izvor jetra – zato je GGT najbolji pomoćnik u tumačenju ALP.' },
    { k: 'q', q: 'Žena 72 godine: ALP 380 U/L (GGN 105), GGT 30 U/L (normalan), ALT i bilirubin normalni, kalcijum normalan. Bole je kosti karlice. Šta je najverovatnije?',
      o: ['Koštani izvor ALP-a (npr. Pedžetova bolest ili metastaze) – ispitati kost', 'Opstrukcija žučnih puteva', 'Alkoholna bolest jetre', 'Hemoliza'],
      e: 'Normalan GGT praktično isključuje holestazu kao izvor ALP-a. Izolovan, visok ALP uz bol u kostima kod starije osobe → Pedžetova bolest ili metastaze; sledi snimanje i, po potrebi, koštani ALP.' },
    { k: 't', h: 'GGT: osetljiv, ali „brbljiv”', b: [
      'GGT raste rano kod holestaze, ali i zbog <b>indukcije enzima</b> – jetra ga pravi više bez ikakvog oštećenja:',
      ['<b>Alkohol</b> (redovno pijenje, ne jednokratno; posle prestanka pada za 2–4 nedelje).', '<b>Lekovi induktori</b>: fenitoin, karbamazepin, fenobarbital, rifampicin.', '<b>MASLD</b>, gojaznost, IR, pušenje.'],
      'Izolovano blago povišen GGT, bez drugih promena, najčešće nije bolest jetre već znak navika i metabolizma. Ali GGT je i nezavisan marker kardiometaboličkog rizika.'] },
    { k: 'case', h: 'Slučaj: posle srčanog zastoja', b: 'Muškarac 68 godina, hospitalizovan zbog srčane insuficijencije; dan ranije imao je epizodu teške hipotenzije (pritisak 70/40) koja je korigovana. Ne pije alkohol, ne uzima paracetamol.',
      lab: [['ALT', '3200', 'U/L', '< 50', 'h'], ['AST', '4100', 'U/L', '< 50', 'h'], ['LDH', '2900', 'U/L', '< 250', 'h'], ['ALP', '130', 'U/L', '40–130', ''], ['Bilirubin', '32', 'µmol/L', '< 21', 'h'], ['INR', '1,8', '', '0,8–1,2', 'h'], ['Kreatinin', '190', 'µmol/L', '64–104', 'h']],
      qs: [
        { q: 'Koji je obrazac i najverovatniji uzrok?', o: ['Hepatocelularni, ekstremno visok – ishemijski hepatitis („šok jetra”)', 'Holestatski – kamen u holedohusu', 'Alkoholni hepatitis', 'Gilbertov sindrom'], e: 'Enzimi > 1000 odmah posle hipotenzije, visok LDH (ALT/LDH ≈ 1,1), istovremeno akutno oštećenje bubrega – sve odgovara hipoperfuziji.' },
        { q: 'Šta očekuješ ako se cirkulacija održi?', o: ['Brz pad enzima – za 3–5 dana i do 50 % ili više', 'Rast enzima tokom više nedelja', 'Prelazak u holestatski obrazac', 'Trajno visoke vrednosti'], e: 'Kada se perfuzija vrati, nema više novog oštećenja; AST pada brže (kraći poluživot) od ALT.' },
        { q: 'Zašto je INR produžen?', o: ['Akutno oštećenje hepatocita smanjuje sintezu faktora sa kratkim poluživotom', 'Manjak vitamina K zbog dijete', 'Laboratorijska greška', 'Zbog bubrega'], e: 'INR je brz pokazatelj sintetske funkcije; kod ishemijskog hepatitisa se obično oporavlja zajedno sa enzimima.' },
      ] },
    { k: 'case', h: 'Slučaj: „samo malo popijem”', b: 'Muškarac 52 godine, umoran, crven u licu. Kaže da pije „samo uz ručak”.',
      lab: [['AST', '142', 'U/L', '< 50', 'h'], ['ALT', '58', 'U/L', '< 50', 'h'], ['GGT', '460', 'U/L', '< 55', 'h'], ['ALP', '115', 'U/L', '40–130', ''], ['MCV', '103', 'fL', '80–98', 'h'], ['Trigliceridi', '3,4', 'mmol/L', '< 1,7', 'h'], ['Urat', '520', 'µmol/L', '< 420', 'h']],
      qs: [
        { q: 'Koji obrazac vidiš?', o: ['AST/ALT ≈ 2,4 + visok GGT + makrocitoza → obrazac alkohola', 'MASLD (ALT > AST)', 'Holestaza zbog kamena', 'Mišićno oštećenje'], e: 'Sve tri karakteristike alkohola; dodatno trigliceridi i urat rastu kod redovnog pijenja.' },
        { q: 'Zašto je MCV povišen?', o: ['Alkohol direktno toksično deluje na eritropoezu i membrane eritrocita (i često uz manjak folata)', 'Zbog manjka gvožđa', 'Zbog hemolize', 'Zbog visokog GGT'], e: 'Makrocitoza od alkohola može postojati i bez anemije i bez manjka B12/folata; normalizuje se za ~2–4 meseca apstinencije.' },
        { q: 'Kako proveriti da li je savet o apstinenciji poštovan?', o: ['Ponoviti GGT posle 4–6 nedelja – očekuje se značajan pad', 'Ponoviti MCV sledeće nedelje', 'Uraditi ALP', 'Nije moguće'], e: 'GGT pada za nekoliko nedelja (poluživot ~2–4 nedelje); MCV mnogo sporije, jer eritrociti žive ~120 dana.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Enzimi su prva polovina priče. Druga polovina je bilirubin (gde je zastoj) i sintetska funkcija (albumin, INR) – sledeća lekcija.', to: ['l_bili'] },
    { k: 'sum', pts: ['Enzimi = oštećenje, ne funkcija; funkcija = albumin, INR, bilirubin.', 'ALT najspecifičniji za hepatocit; AST i u mišiću, srcu, eritrocitima, mitohondrijama.', 'R = (ALT/GGN) ÷ (ALP/GGN): > 5 hepatocelularni, < 2 holestatski, 2–5 mešoviti.', '> 1000 U/L: ishemija, toksini/paracetamol, akutni virusni, rani kamen. Alkohol retko > 300–400.', 'AST/ALT > 2 = alkohol; < 1 = MASLD, hepatitisi; AST >> ALT bez jetre → CK, hemoliza, makro-AST.', 'ALP + GGT ↑ = jetra; ALP ↑ + GGT normalan = kost, placenta, rast.', 'GGT raste i od indukcije (alkohol, antiepileptici) – osetljiv, ali nespecifičan.'] },
  ],
  test: [
    { q: 'Koji enzim je najspecifičniji za oštećenje hepatocita?', o: ['ALT', 'AST', 'ALP', 'LDH'], e: 'ALT je pretežno u jetri.' },
    { q: 'ALT 120 (GGN 40), ALP 480 (GGN 120). R faktor i obrazac:', o: ['0,75 – holestatski', '4 – mešoviti', '12 – hepatocelularni', '3 – hepatocelularni'], e: '(120/40)/(480/120) = 3/4 = 0,75.' },
    { q: 'AST 2400 i ALT 1800 dan posle teške hipotenzije, LDH vrlo visok:', o: ['Ishemijski hepatitis', 'Alkoholni hepatitis', 'Gilbertov sindrom', 'MASLD'], e: 'Šok jetra.' },
    { q: 'AST/ALT > 2 sa visokim GGT najviše upućuje na:', o: ['Alkohol', 'MASLD', 'Kamen u holedohusu', 'Hemolizu'], e: 'Mitohondrije i manjak B6.' },
    { q: 'ALP visok, GGT normalan. Izvor je najverovatnije:', o: ['Kost (ili placenta)', 'Žučni putevi', 'Hepatocit', 'Mišić'], e: 'GGT prati samo jetreni ALP.' },
    { q: 'Izolovan porast AST kod sportiste – šta proveriti prvo?', o: ['CK', 'GGT', 'Amilazu', 'Bilirubin'], e: 'Mišićni izvor.' },
    { q: 'Kod ciroze enzimi mogu biti normalni jer:', o: ['Ostalo je malo funkcionalnih ćelija koje bi curile', 'Jetra je zdrava', 'Ciroza smanjuje klirens enzima pa su uvek visoki', 'Metoda ne meri enzime kod ciroze'], e: 'Enzimi ne mere funkciju.' },
    { q: 'GGT raste bez oštećenja jetre zbog:', o: ['Indukcije alkoholom i lekovima (npr. karbamazepin)', 'Hemolize', 'Napora', 'Trudnoće'], e: 'Mikrozomalna indukcija.' },
  ],
});

addLesson({
  id: 'l_bili', m: 'bio', ic: '🟡', min: 20,
  t: 'Bilirubin, holestaza i funkcija jetre',
  d: 'Put bilirubina, žutica pre, u i posle jetre, Gilbert, albumin, INR i procena fibroze',
  uvod: 'Žutica je simptom, a ne dijagnoza. Ako znaš put kojim bilirubin putuje od eritrocita do stolice, svaku žuticu možeš da „smestiš” na jedno od tri mesta – pre jetre, u jetri ili posle jetre – i da odabereš prave analize.',
  pre: ['l_enz'],
  cilj: ['opišeš put bilirubina i razliku konjugovanog i nekonjugovanog', 'razvrstaš žuticu na prehepatičnu, hepatičnu i posthepatičnu', 'prepoznaš Gilbertov sindrom i razlikuješ ga od hemolize', 'tumačiš albumin, INR (test sa vitaminom K) i trombocite', 'izračunaš FIB-4 i protumačiš ga'],
  rel: ['l_enz'],
  steps: [
    { k: 't', h: 'Put bilirubina', b: [
      'Eritrociti žive ~120 dana. Kada se razgrade, hem se pretvara u bilirubin koji je <b>nerastvorljiv u vodi</b> – putuje vezan za albumin (<b>nekonjugovani, indirektni</b>). Jetra ga preuzima i enzimom <b>UGT1A1</b> kači za glukuronsku kiselinu → <b>konjugovani (direktni)</b>, rastvorljiv, ide u žuč.',
      'U crevu bakterije prave <b>urobilinogen</b>: deo se vrati u krv i izluči urinom, a ostatak postaje <b>sterkobilin</b> koji boji stolicu u braon.'],
      v: SVG_BILI,
      key: 'Samo konjugovani bilirubin može da pređe u urin (rastvorljiv je). Tamna mokraća od bilirubina = višak konjugovanog.' },
    { k: 't', h: 'Tri mesta kvara', b: [
      '<table class="mini"><tr><th></th><th>Pre jetre (hemoliza)</th><th>U jetri</th><th>Posle jetre (opstrukcija)</th></tr><tr><td>Dominira</td><td>nekonjugovani</td><td>oba</td><td>konjugovani</td></tr><tr><td>Bilirubin u urinu</td><td>ne</td><td>da</td><td>da (tamna mokraća)</td></tr><tr><td>Urobilinogen u urinu</td><td>↑↑</td><td>↑ ili normalan</td><td>↓ ili odsutan</td></tr><tr><td>Stolica</td><td>tamna</td><td>normalna</td><td><b>svetla, acholična</b></td></tr><tr><td>Enzimi</td><td>normalni (LDH ↑)</td><td>ALT/AST ↑</td><td>ALP/GGT ↑</td></tr></table>'],
      key: 'Nekonjugovani → misli na eritrocite ili Gilberta. Konjugovani → misli na jetru i žučne puteve.' },
    { k: 'q', q: 'Pacijent primećuje mokraću boje „crnog čaja” i svetlu, glinastu stolicu, svrbi ga koža. Šta očekuješ u krvi?',
      o: ['Visok konjugovani bilirubin, visok ALP i GGT', 'Visok nekonjugovani bilirubin, visok LDH, nizak haptoglobin', 'Samo visok ALT', 'Normalan bilirubin'],
      e: 'Žuč ne stiže u crevo (svetla stolica), konjugovani bilirubin se vraća u krv i izlučuje urinom (tamna mokraća), a žučne kiseline u koži izazivaju svrab. To je holestaza – često opstrukcija.' },
    { k: 't', h: 'Gilbertov sindrom', b: [
      'Kod 5–10 % ljudi aktivnost enzima UGT1A1 je smanjena na ~30 % (genetska varijanta promotora). Posledica: blago povišen <b>nekonjugovani</b> bilirubin, koji raste pri <b>gladovanju, bolesti, naporu, nedostatku sna</b>, a pada posle obroka.',
      'Kriterijumi u praksi:',
      ['izolovano povišen nekonjugovani bilirubin (obično < 70 µmol/L);', 'normalni jetrini enzimi;', '<b>nema hemolize</b>: normalna KKS, retikulociti, LDH i haptoglobin.'],
      'Stanje je bezopasno i ne zahteva lečenje. Važno je samo da se ne proglasi bolešću jetre – i da se zna da neki lekovi (npr. irinotekan) zbog njega mogu biti toksičniji.'],
      tip: 'Direktni (konjugovani) bilirubin kod Gilberta je normalan. Ako je direktni povišen, to nije Gilbert.' },
    { k: 'log', h: 'Bilirubin posle posta', q: 'Student, 21 godina, posle četiri dana posta i ispitnog roka ima blago žute beonjače. Bilirubin ukupni 48 µmol/L, direktni 6 µmol/L, ALT, AST, ALP normalni. Šta dalje?',
      s: ['Ukupni 48, direktni 6 → indirektni ≈ 42 µmol/L: izolovano povišen <b>nekonjugovani</b> bilirubin.',
        'Enzimi su normalni – nema oštećenja ćelija ni holestaze.',
        'Dve glavne mogućnosti: <b>hemoliza</b> ili <b>Gilbert</b>. Razlikuje ih krv: KKS, retikulociti, LDH, haptoglobin.',
        'Ako su svi normalni, a porast je vezan za gladovanje i stres – Gilbertov sindrom. Ponovljen nalaz posle normalne ishrane obično je niži.'],
      z: 'Izolovano povišen indirektni bilirubin + normalni enzimi + bez hemolize = Gilbert. Nije potrebno dalje ispitivanje jetre.' },
    { k: 'tf', h: 'Hemoliza ili Gilbert?', items: [
      ['Nizak haptoglobin govori u prilog hemolize.', true, 'Haptoglobin vezuje slobodni hemoglobin i taj kompleks se uklanja – kod hemolize haptoglobin pada. Oprez: haptoglobin je i protein akutne faze (raste kod upale) i pravi se u jetri (nizak kod ciroze).'],
      ['Kod hemolize su retikulociti obično povišeni.', true, 'Koštana srž odgovara na gubitak eritrocita pojačanom proizvodnjom.'],
      ['Kod Gilberta je LDH tipično visok.', false, 'LDH raste kod hemolize jer eritrociti imaju mnogo LDH; kod Gilberta je normalan.'],
    ] },
    { k: 't', h: 'Holestaza: zastoj žuči', b: [
      'Holestaza znači da žuč ne teče normalno. Laboratorijski potpis je <b>ALP i GGT ↑</b>, a kasnije i <b>konjugovani bilirubin</b>.',
      ['<b>Ekstrahepatična</b> (mehanička): kamen u holedohusu, tumor glave pankreasa ili žučnih vodova, striktura. <b>Ultrazvuk</b> pokazuje proširene žučne puteve.', '<b>Intrahepatična</b>: lekovi (amoksicilin-klavulonska kiselina, anabolici, hlorpromazin), primarni bilijarni holangitis (antimitohondrijska antitela – AMA), primarni sklerozirajući holangitis, infiltrativne bolesti, sepsa, holestaza u trudnoći (žučne kiseline ↑, svrab).'],
      'Bezbolna žutica sa velikom, palpabilnom žučnom kesom kod starije osobe → tumor glave pankreasa dok se ne dokaže suprotno.'],
      tip: 'Kod naglog zaglavljivanja kamena ALT/AST mogu u prvih 24–48 h skočiti i iznad 500–1000, pre nego što ALP poraste. Ne zaključuj „hepatitis” samo zbog visokog ALT ako postoji tipičan bilijarni bol.' },
    { k: 't', h: 'Sintetska funkcija: albumin, INR, trombociti', b: [
      ['<b>Albumin</b> – poluživot ~20 dana → pokazuje <b>hroničnu</b> bolest. Snižavaju ga i upala, gubitak urinom (nefrotski sindrom) ili crevima, pothranjenost – nije specifičan za jetru.', '<b>PT/INR</b> – faktori VII, X, II, V imaju poluživot od nekoliko sati → najbrži pokazatelj <b>akutnog</b> pada funkcije.', '<b>Trombociti</b> – kod ciroze padaju zbog portne hipertenzije (zadržavanje u uvećanoj slezini) i manje trombopoetina iz jetre. Pad trombocita je često prvi trag ciroze.', '<b>Bilirubin</b> – u kasnoj fazi raste i zbog slabe funkcije.'],
      'Kod produženog INR važno je pitanje: <b>da li nedostaje vitamin K</b> (holestaza smanjuje apsorpciju masti i vitamina K, antibiotici, ishrana) <b>ili nema dovoljno ćelija da prave faktore</b>?'],
      key: 'Test sa vitaminom K: INR se popravi za 24–48 h → manjak vitamina K (npr. holestaza). Ne popravi se → oštećena sintetska funkcija.' },
    { k: 'q', q: 'Pacijent sa opstruktivnom žuticom ima INR 1,9. Posle vitamina K i.v. sledećeg dana INR je 1,1. Šta to znači?',
      o: ['Manjak vitamina K zbog holestaze (malapsorpcija masti); sintetska funkcija jetre je očuvana', 'Teška insuficijencija jetre', 'Laboratorijska greška', 'Hemofilija'],
      e: 'Bez žuči u crevu nema apsorpcije liposolubilnih vitamina (A, D, E, K). Brza korekcija pokazuje da jetra može da pravi faktore kada dobije vitamin K.' },
    { k: 't', h: 'FIB-4: procena fibroze iz rutinskih analiza', b: [
      '<b>FIB-4 = (godine × AST) / (trombociti [×10⁹/L] × √ALT)</b>',
      ['<b>< 1,3</b> – mala verovatnoća uznapredovale fibroze (kod osoba > 65 godina granica ~2,0).', '<b>1,3–2,67</b> – neodređeno → elastografija (FibroScan) ili drugi test.', '<b>> 2,67</b> – velika verovatnoća uznapredovale fibroze → hepatolog.'],
      'Logika formule: AST raste i ALT relativno pada sa fibrozom, trombociti padaju sa portnom hipertenzijom, a godine povećavaju rizik.'],
      tip: 'FIB-4 je danas prvi korak kod svih sa MASLD, dijabetesom tip 2 ili metaboličkim sindromom.' },
    { k: 'q', h: 'Izračunaj FIB-4', q: 'Muškarac 60 godina, AST 50 U/L, ALT 36 U/L, trombociti 150 × 10⁹/L. FIB-4?',
      o: ['≈ 3,3 – velika verovatnoća uznapredovale fibroze', '≈ 0,9 – niska verovatnoća', '≈ 1,8 – neodređeno', '≈ 33'],
      e: '60 × 50 = 3000; √36 = 6; 150 × 6 = 900; 3000 / 900 ≈ <b>3,3</b>. Iako su enzimi tek blago povišeni, kombinacija godina, AST > ALT i trombocita na donjoj granici ukazuje na fibrozu.' },
    { k: 'case', h: 'Slučaj: žutica i umor', b: 'Žena 29 godina, umorna, bleda, beonjače žute. Pre nedelju dana je imala prehladu i uzimala lekove.',
      lab: [['Bilirubin ukupni', '68', 'µmol/L', '< 21', 'h'], ['Bilirubin direktni', '8', 'µmol/L', '< 5', 'h'], ['ALT', '22', 'U/L', '< 35', ''], ['LDH', '620', 'U/L', '< 250', 'h'], ['Haptoglobin', '< 0,1', 'g/L', '0,3–2,0', 'l'], ['Hemoglobin', '92', 'g/L', '120–155', 'l'], ['Retikulociti', '6,2', '%', '0,5–2,5', 'h']],
      qs: [
        { q: 'Gde je problem?', o: ['Pre jetre – hemoliza', 'U jetri – hepatitis', 'Posle jetre – opstrukcija', 'Gilbertov sindrom'], e: 'Dominira nekonjugovani bilirubin; LDH ↑, haptoglobin ↓, retikulociti ↑, anemija.' },
        { q: 'Koji je sledeći korak u traženju uzroka hemolize?', o: ['Razmaz periferne krvi i direktni antiglobulinski (Kumbsov) test; kod muškaraca i nekih lekova i G6PD', 'Ultrazvuk žučnih puteva', 'AMA antitela', 'Biopsija jetre'], e: 'Razmaz (sferociti, šistociti, „ugrizne” ćelije), DAT za autoimunu hemolizu, G6PD kod hemolize posle lekova/infekcije.' },
      ] },
    { k: 'case', h: 'Slučaj: bezbolna žutica', b: 'Muškarac 71 godina, nekoliko nedelja žut, svrbi ga koža, izgubio je 6 kg, nema bolove. Mokraća tamna, stolica svetla. Žučna kesa se pipa.',
      lab: [['Bilirubin ukupni', '210', 'µmol/L', '< 21', 'h'], ['Bilirubin direktni', '172', 'µmol/L', '< 5', 'h'], ['ALP', '640', 'U/L', '40–130', 'h'], ['GGT', '900', 'U/L', '< 55', 'h'], ['ALT', '140', 'U/L', '< 50', 'h'], ['INR', '1,6', '', '0,8–1,2', 'h'], ['Albumin', '36', 'g/L', '35–52', '']],
      qs: [
        { q: 'Obrazac i lokalizacija?', o: ['Holestatski, posthepatično – opstrukcija žučnih puteva', 'Hepatocelularni', 'Hemoliza', 'Gilbert'], e: 'R = (140/50)/(640/130) ≈ 0,6; dominira konjugovani bilirubin.' },
        { q: 'Šta je najverovatniji uzrok?', o: ['Tumor glave pankreasa (bezbolna žutica, gubitak težine, palpabilna žučna kesa)', 'Kamen u holedohusu', 'Alkoholni hepatitis', 'Akutni virusni hepatitis'], e: 'Kamen tipično boli; tumor postepeno zatvara vod i rasteže žučnu kesu (Kurvoazijeov znak). Sledi ultrazvuk/CT.' },
        { q: 'Albumin je normalan, a INR produžen. Kako to objasniti?', o: ['Manjak vitamina K zbog holestaze – očekuje se korekcija posle vitamina K', 'Teška ciroza', 'Hemofilija', 'Nefrotski sindrom'], e: 'Funkcija jetre je uglavnom očuvana (normalan albumin); INR je posledica malapsorpcije vitamina K.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Hemoliza povezuje jetru sa hematologijom (LDH, retikulociti, haptoglobin), a holestaza i malapsorpcija vitamina D povezuju se sa kalcijumom i kostima.', to: ['l_enz', 'l_ca'] },
    { k: 'sum', pts: ['Nekonjugovani (indirektni) – vezan za albumin, ne ide u urin; konjugovani (direktni) – rastvorljiv, ide u žuč i urin.', 'Prehepatično (hemoliza): indirektni ↑, LDH ↑, haptoglobin ↓, retikulociti ↑.', 'Posthepatično (opstrukcija): direktni ↑, ALP/GGT ↑, tamna mokraća, svetla stolica, svrab.', 'Gilbert: izolovan indirektni (obično < 70), raste pri gladovanju, normalni enzimi i bez hemolize.', 'Albumin = hronično (t½ ~20 dana), INR = akutno (sati); vitamin K test razlikuje malapsorpciju od oštećenja.', 'FIB-4 = godine × AST / (trombociti × √ALT): < 1,3 nizak, > 2,67 visok rizik fibroze.'] },
  ],
  test: [
    { q: 'Bilirubin u urinu (pozitivna traka) znači da je povišen:', o: ['Konjugovani bilirubin', 'Nekonjugovani bilirubin', 'Urobilinogen samo', 'Hem'], e: 'Samo konjugovani je rastvorljiv.' },
    { q: 'Svetla stolica i tamna mokraća upućuju na:', o: ['Opstrukciju žučnih puteva', 'Hemolizu', 'Gilbertov sindrom', 'Normalno stanje'], e: 'Žuč ne stiže u crevo.' },
    { q: 'Gilbertov sindrom karakteriše:', o: ['Izolovan nekonjugovani bilirubin koji raste pri gladovanju', 'Visok direktni bilirubin', 'Visok LDH i nizak haptoglobin', 'Visok ALP'], e: 'Smanjena UGT1A1.' },
    { q: 'Najbrži laboratorijski pokazatelj akutnog pada sintetske funkcije jetre:', o: ['INR', 'Albumin', 'ALP', 'GGT'], e: 'Faktori imaju poluživot od nekoliko sati.' },
    { q: 'INR se normalizuje posle vitamina K. To znači:', o: ['Manjak vitamina K (npr. holestaza), funkcija očuvana', 'Teška insuficijencija jetre', 'DIK', 'Grešku'], e: 'Jetra može da sintetiše faktore.' },
    { q: 'FIB-4 2,9 kod pacijenta sa MASLD znači:', o: ['Velika verovatnoća uznapredovale fibroze – uputiti hepatologu', 'Nema fibroze', 'Akutni hepatitis', 'Holestazu'], e: '> 2,67.' },
    { q: 'Kod hemolize očekuješ:', o: ['LDH ↑, haptoglobin ↓, retikulociti ↑, indirektni bilirubin ↑', 'ALP ↑ i GGT ↑', 'Direktni bilirubin ↑ i bilirubin u urinu', 'Nizak LDH'], e: 'Razgradnja eritrocita.' },
    { q: 'Trombociti kod ciroze su često sniženi jer:', o: ['Portna hipertenzija zadržava ih u slezini i manje je trombopoetina', 'Jetra ih razgrađuje', 'Zbog manjka vitamina K', 'Zbog visokog bilirubina'], e: 'Hipersplenizam i manje TPO.' },
  ],
});
