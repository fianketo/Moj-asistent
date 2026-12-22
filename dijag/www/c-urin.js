/* Modul: Analiza urina – test traka, sediment, proteinurija i urinska hemija, vežbaonica */
'use strict';
MODS.push({ id: 'urin', t: 'Analiza urina', ic: '💧', d: 'Test traka i interferencije, sediment (ćelije, cilindri, kristali), proteinurija, nefrotski i nefritički sindrom, urinska hemija, kamenci' });

/* ---------- Crteži elemenata sedimenta ---------- */
const uDots = (pts, cls, r) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`).join('');
const uHex = (R) => Array.from({ length: 6 }, (_, i) => `${(R * Math.cos(Math.PI / 3 * i)).toFixed(1)} ${(R * Math.sin(Math.PI / 3 * i)).toFixed(1)}`).join('L');
const CYL = '<rect x="-40" y="-11" width="80" height="22" rx="11" class="uHy"/>';
const U = {
  er: () => '<circle r="8" class="cR"/><circle r="3" class="cP"/>',
  dis: () => '<circle r="7" class="cR cD"/><circle cx="7" cy="-3" r="3" class="cR"/><circle cx="-5" cy="6" r="2.6" class="cR"/><circle cx="-4" cy="-7" r="2.2" class="cR"/>',
  ghost: () => '<circle r="8" class="cP" style="stroke:#d9a7a7;stroke-width:.8"/>',
  leu: () => `<g transform="scale(.5)">${CEL.neu()}</g>`,
  pl: () => '<path d="M-34 -18L-6 -27L30 -20L36 8L14 25L-26 21Z" class="uEp"/><circle cx="2" cy="0" r="4" class="uNu"/>',
  tub: () => '<path d="M-11 -9L9 -10L12 8L-10 10Z" class="uEp"/><circle r="5.5" class="uNu"/>',
  prel: () => '<path d="M-16 -12Q0 -18 16 -10Q20 4 12 14Q-4 18 -16 10Z" class="uEp"/><circle cx="-1" cy="1" r="5" class="uNu"/>',
  hy: () => CYL,
  gr: () => CYL + uDots([[-30, -3], [-22, 4], [-14, -5], [-8, 3], [0, -2], [7, 5], [14, -4], [21, 2], [28, -3], [-18, 0], [10, 0], [32, 3]], 'uGr', 1.8),
  erc: () => CYL + [[-28, 0], [-14, -2], [0, 1], [14, -1], [28, 1]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="cR"/>`).join(''),
  leuc: () => CYL + [[-26, 0], [-6, 0], [14, 0]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.38)">${CEL.neu()}</g>`).join(''),
  tubc: () => CYL + [[-24, 0], [-4, 0], [16, 0]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.75)"><path d="M-11 -9L9 -10L12 8L-10 10Z" class="uEp"/><circle r="5" class="uNu"/></g>`).join(''),
  wx: () => '<path d="M-40 -10H33L40 -4V10H-33L-40 4Z" class="uWx"/><path d="M-12 -10l4 7M16 10l-4-7M2 -10l2 4" class="ln"/>',
  fatc: () => CYL + uDots([[-28, -2], [-16, 3], [-4, -3], [8, 2], [20, -2], [30, 3]], 'uFat', 4.5),
  oval: () => '<circle r="16" class="uEp"/>' + uDots([[-6, -6], [5, -7], [-8, 5], [6, 6], [0, 0], [10, -1], [-2, 10]], 'uFat', 3.6),
  caox2: () => '<rect x="-12" y="-12" width="24" height="24" class="uCr"/><path d="M-12 -12L12 12M12 -12L-12 12" class="uCr"/>',
  caox1: () => '<path d="M-13 -7A7 7 0 0 0 -13 7Q0 3 13 7A7 7 0 0 0 13 -7Q0 -3 -13 -7Z" class="uCr"/>',
  ur: () => '<path d="M-18 0L-4 -9L18 0L4 9Z" class="uUr"/><path d="M-6 -16L4 -12L6 16L-4 12Z" class="uUr"/>',
  tf: () => '<path d="M-22 0L-14 -10H14L22 0L14 10H-14Z" class="uCr"/><path d="M-14 -10L-8 0L-14 10M14 -10L8 0L14 10M-8 0H8" class="uCr"/>',
  cis: () => `<path d="M${uHex(15)}Z" class="uCr"/><path d="M${uHex(8)}Z" class="uCr"/>`,
  chol: () => '<path d="M-20 -13H18V13H3L-2 6V13H-20Z" class="uCr"/>',
  amorf: () => uDots([[-14, -4], [-9, 3], [-4, -6], [0, 2], [5, -3], [9, 5], [13, -2], [-11, 8], [3, 9], [-2, -11], [10, -9], [16, 4]], 'uGr', 1.5),
  lek: () => '<path d="M-20 -2L20 -6M-18 4L20 0M-16 -9L18 -12M-19 9L16 7" class="uCr" style="stroke-width:2.2"/>',
};
/* atlas: pločice sa nazivom */
const ATS = { er: 2, dis: 2, ghost: 2, leu: 1.7, tub: 1.7, prel: 1.4, caox2: 1.3, caox1: 1.4, ur: 1.2, tf: 1.2, cis: 1.3, chol: 1.2, amorf: 1.5, lek: 1.2, oval: 1.4 };
function ATL(items, cols) {
  cols = cols || 3; const w = 110, h = 92, rows = Math.ceil(items.length / cols);
  return `<svg viewBox="0 0 ${cols * w} ${rows * h}" role="img" aria-label="Atlas sedimenta urina">${items.map(([k, lab], i) => { const x = (i % cols) * w, y = Math.floor(i / cols) * h; return `<rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="10" class="uBg"/><g transform="translate(${x + w / 2} ${y + 38}) scale(${ATS[k] || 1})">${U[k]()}</g><text x="${x + w / 2}" y="${y + h - 12}" text-anchor="middle" class="uLb">${lab}</text>`; }).join('')}</svg>`;
}
/* vidno polje: [ključ, x, y, rotacija] */
const SEDF = (items) => `<svg viewBox="0 0 300 170" role="img" aria-label="Vidno polje sedimenta urina"><rect x="1" y="1" width="298" height="168" rx="14" class="uBg"/>${items.map(([k, x, y, r]) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}">${U[k]()}</g>`).join('')}</svg>`;
const UT = (rows) => `<table class="mini"><tr><th>Polje</th><th>Nalaz</th></tr>${rows.map(([a, b]) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`).join('')}</table>`;

/* ================= 1. TEST TRAKA ================= */
const SVG_TRAKA = `<svg viewBox="0 0 330 250" role="img" aria-label="Polja test trake i šta svako meri">
<rect x="14" y="10" width="40" height="230" rx="6" class="bx"/>
${[['#e9d66b', 'Spec. težina', 'jonska snaga (ne glukoza!)'], ['#e88f5a', 'pH', 'kombinovani indikator'], ['#9ec8e6', 'Proteini', 'boja menja nijansu uz ALBUMIN'], ['#8fc79a', 'Glukoza', 'glukoza-oksidaza'], ['#c79ad6', 'Ketoni', 'nitroprusid: acetoacetat'], ['#d8b26a', 'Bilirubin', 'diazo reakcija'], ['#f0b8a0', 'Urobilinogen', 'Ehrlich / diazo'], ['#e57d7d', 'Krv (hem)', 'pseudoperoksidaza hema'], ['#f2e1a8', 'Nitrit', 'Griess reakcija'], ['#d3c7f0', 'Leukociti', 'esteraza granulocita']].map(([c, n, m], i) => `<rect x="20" y="${16 + i * 22}" width="28" height="16" rx="3" fill="${c}" stroke="#8a8a8a" stroke-width=".6"/><text x="64" y="${28 + i * 22}" class="sm b">${n}</text><text x="160" y="${28 + i * 22}" class="sm">${m}</text>`).join('')}</svg>`;

addLesson({
  id: 'l_urtr', m: 'urin', ic: '🧪', min: 22,
  t: 'Test traka: hemija svakog polja',
  d: 'Uzorkovanje i stajanje urina, specifična težina, pH, glukoza, ketoni, krv, proteini, bilirubin i urobilinogen – šta svako polje stvarno meri i kada laže',
  uvod: 'Test traka izgleda jednostavno – desetak kvadratića koji promene boju. Ali svaki kvadratić je mala hemijska reakcija sa svojim slepim mestima. Ko zna <b>šta reakcija vidi</b>, zna i kada traka laže: zašto je „krv +++” bez ijednog eritrocita, zašto ketoni „rastu” dok se pacijent oporavlja, zašto je proteinurija od mijeloma nevidljiva.',
  pre: ['l_bub'],
  cilj: ['pravilno uzmeš i čuvaš uzorak i znaš šta se menja stajanjem', 'objasniš princip svakog polja trake', 'prepoznaš lažno pozitivne i lažno negativne nalaze', 'povežeš nalaz trake sa sedimentom i biohemijom krvi'],
  rel: ['l_ursed', 'l_urprot', 'l_bili', 'l_dkah', 'l_hemol'],
  steps: [
    { k: 't', h: 'Urin je „živ” uzorak – i brzo se kvari', b: [
      ['<b>Prvi jutarnji urin</b> je najkoncentrovaniji (preko noći u bešici) – najbolji za proteine, nitrit i cilindre. Ali ćelije u njemu stoje satima, pa se delom raspadaju; zato neke laboratorije za sediment traže <b>drugi jutarnji</b> urin.', '<b>Srednji mlaz</b> posle pranja – smanjuje primesu ćelija i sekreta iz spoljnih polnih organa (pločasti epitel u sedimentu je znak lošeg uzorkovanja).', 'Izbegavati uzorak tokom menstruacije i posle jakog napora (prolazna proteinurija i hematurija, hijalini cilindri).', '<b>Analiza u roku od 2 sata</b>; ako ne može – frižider (2–8 °C) do 24 h, ali na hladnom se talože amorfni urati i fosfati i kristali koji nemaju kliničko značenje.'],
      '<b>Šta se menja kada urin stoji na sobnoj temperaturi</b>:',
      '<table class="mini"><tr><th>Parametar</th><th>Promena</th><th>Zašto</th></tr><tr><td>pH</td><td>↑ (alkalan)</td><td>bakterije razlažu ureu u amonijak</td></tr><tr><td>glukoza</td><td>↓</td><td>ćelije i bakterije je troše</td></tr><tr><td>ketoni</td><td>↓</td><td>aceton isparava</td></tr><tr><td>bilirubin, urobilinogen</td><td>↓</td><td>svetlost i oksidacija</td></tr><tr><td>nitrit</td><td>↑ lažno</td><td>bakterije se umnože u posudi</td></tr><tr><td>eritrociti, leukociti, cilindri</td><td>↓</td><td>raspadaju se, naročito u alkalnom i razblaženom urinu</td></tr><tr><td>mutnoća</td><td>↑</td><td>bakterije, talog kristala</td></tr></table>'],
      key: 'Star, topao uzorak: alkalan, bez glukoze i ketona, sa raspadnutim ćelijama i cilindrima. Analiza u 2 h ili frižider.' },
    { k: 't', h: 'Polja trake i reakcije', b: ['Svaki kvadrat je papir natopljen reagensima. Boja se očitava posle tačno određenog vremena (aparatom ili vizuelno – pod dobrim svetlom). Prekratko ili predugo čekanje menja nalaz.'], v: SVG_TRAKA },
    { k: 't', h: 'Specifična težina i osmolalnost', b: [
      'Pokazuju koliko bubreg <b>koncentruje</b>. Osmolalnost (osmometar) broji sve čestice; specifična težina meri gustinu (refraktometar) ili jonsku snagu (traka).',
      ['<b>Traka</b> meri samo <b>jone</b> (oslobađanje H⁺ iz polielektrolita): ne vidi glukozu, ureu ni kontrast – kod obilne glukozurije specifična težina na traci je lažno niska. Alkalan urin takođe daje lažno nisku vrednost.', '<b>Refraktometar</b> vidi sve čestice, uključujući velike molekule: kontrast, manitol, mnogo proteina ili glukoze daju lažno visoku vrednost (> 1,040 – fiziološki teško dostižno, sumnjaj na kontrast).', 'Orijentaciono: 1,010 ≈ 300–350 mOsm/kg (izostenurija – urin iste gustine kao plazma: bubreg ne koncentruje ni ne razblažuje; uznapredovala HBB). < 1,005 – razblažen (puno pijenje, diabetes insipidus). > 1,025–1,030 – koncentrovan (dehidratacija, prerenalno stanje).'],
      'Specifična težina je i <b>kontrola</b> ostalih polja: u vrlo razblaženom urinu proteini, ćelije i nitrit mogu biti lažno negativni, a eritrociti i leukociti se raspadaju (hipotonija).'],
      key: 'Traka meri jone, refraktometar gustinu, osmometar čestice. Razblažen urin krije patologiju.' },
    { k: 't', h: 'pH urina', b: [
      'Normalno 5–6 (raspon 4,5–8). Bubreg izbacuje kiselinu koju telo stvara iz proteina hrane, pa pH zavisi od ishrane i acidobaznog stanja:',
      ['<b>Kiseo</b> (< 5,5): ishrana bogata mesom, metabolička acidoza sa očuvanom bubrežnom funkcijom (ketoacidoza, proliv), gladovanje. U kiselom urinu kristališu <b>urična kiselina</b> i cistin – kamenci urične kiseline se leče alkalizacijom urina.', '<b>Alkalan</b> (> 7): vegetarijanska ishrana, povraćanje (metabolička alkaloza), posle obroka („alkalna plima”), <b>stajanje uzorka</b>, ureaza-pozitivne bakterije (pH > 8 uz struvitne kristale).', '<b>pH > 5,5 uz sistemsku acidozu sa normalnim anjonskim procepom</b> = bubreg ne može da zakiseli urin → <b>distalna renalna tubulska acidoza</b> (tip 1): hipokalemija, nefrokalcinoza, kamenci (Sjögren, lekovi).'],
      'pH > 8 u svežem uzorku nije fiziološki – skoro uvek znači star uzorak ili bakterije koje razlažu ureu. Visok pH može dati lažno pozitivan protein na traci.'],
      key: 'Acidoza + alkalan urin = distalna RTA. pH > 8 = star uzorak (ili ureaza).' },
    { k: 't', h: 'Glukoza: bubrežni prag', b: [
      'Glukoza se slobodno filtrira i skoro sva vraća u proksimalnom tubulu (SGLT2, manje SGLT1). Transporteri imaju gornju granicu – <b>bubrežni prag</b> je oko <b>10 mmol/L</b> glukoze u krvi. Iznad njega glukoza „preliva” u urin i nosi vodu (poliurija, žeđ).',
      ['Reakcija: glukoza-oksidaza + peroksidaza – <b>specifična</b> za glukozu (ne vidi galaktozu, fruktozu, laktozu).', '<b>Glukozurija uz normalnu glukozu u krvi</b>: <b>SGLT2 inhibitori</b> (dapagliflozin, empagliflozin – očekivano jaka glukozurija, to je mehanizam leka!), trudnoća (pad praga), Fanconijev sindrom (uz fosfat, aminokiseline, HCO₃⁻), nasledna renalna glukozurija (bezopasna).', '<b>Lažno negativno</b>: velike količine <b>vitamina C</b> (redukuje peroksid i „briše” boju), stajanje uzorka, jako koncentrovan urin.', 'Glukoza u urinu nije test za dijagnozu ni praćenje dijabetesa – zavisi od praga, volumena i lekova.'] ],
      key: 'Glukoza u urinu = glukoza u krvi > ~10 ILI nizak prag (SGLT2, trudnoća, tubul).' },
    { k: 't', h: 'Ketoni: traka vidi samo deo', b: [
      'Tri ketonska tela: <b>β-hidroksibutirat</b> (BHB, ~75–80 %), <b>acetoacetat</b> i aceton. Nitroprusidna reakcija na traci reaguje sa <b>acetoacetatom</b> (slabije sa acetonom), a <b>BHB uopšte ne vidi</b>.',
      ['U teškoj DKA odnos BHB : acetoacetat raste i do 10 : 1 (višak NADH u jetri) → traka <b>potcenjuje</b> ketozu.', 'Tokom lečenja BHB se pretvara u acetoacetat → traka može pokazivati <b>porast ketona</b> dok se pacijent zapravo oporavlja. Zato se DKA prati <b>BHB-om u krvi</b> i anjonskim procepom, ne trakom.', 'Ketoni u urinu bez dijabetesa: gladovanje, ketogena ishrana, povraćanje u trudnoći, intenzivan napor, alkoholna ketoacidoza (tu dominira BHB – traka može biti skoro negativna!).', 'Lažno pozitivno: lekovi sa sulfhidrilnim grupama (kaptopril, MESNA, N-acetilcistein), levodopa, jako obojen urin.'] ],
      key: 'Traka = acetoacetat. DKA i alkoholna ketoacidoza: meri BHB u krvi.' },
    { k: 'q', h: 'Paradoks oporavka', q: 'Pacijent sa DKA posle 8 h lečenja: anjonski procep pao sa 26 na 14, BHB u krvi sa 6,2 na 1,5 mmol/L, a ketoni na traci porasli sa ++ na +++. Šta je ispravno?',
      o: ['Pacijent se oporavlja – BHB prelazi u acetoacetat koji traka vidi; nastaviti po AP i BHB', 'Pogoršanje – povećati insulin', 'Greška trake – ponoviti analizu urina', 'Razvila se alkoholna ketoacidoza'], e: 'Nitroprusid ne reaguje sa BHB. Kako se oksidaciono stanje jetre popravlja, BHB se pretvara u acetoacetat – traka „raste” baš kada ukupni ketoni padaju.' },
    { k: 't', h: 'Krv na traci: hem, a ne ćelija', b: [
      'Polje reaguje na <b>peroksidaznu aktivnost hema</b> – svejedno da li je hem u eritrocitu, u slobodnom hemoglobinu ili u mioglobinu. Traka je vrlo osetljiva (~5–10 eritrocita/µL).',
      ['<b>Tačkast</b> obrazac boje = celi eritrociti (pucaju na papiru); <b>difuzno</b> obojeno polje = slobodan hemoglobin ili mioglobin.', '<b>Traka +, sediment bez eritrocita</b>: hemoglobinurija (intravaskularna hemoliza), mioglobinurija (rabdomioliza – CK u krvi!), ili su se eritrociti raspali u <b>razblaženom ili alkalnom</b> urinu koji je dugo stajao.', '<b>Traka −, sediment sa eritrocitima</b>: vitamin C (lažno negativna traka), ili greška sedimenta (kristali/kvasnice zamenjeni za eritrocite).', 'Lažno pozitivno: oksidansi (ostatak hipohlorita u posudi), menstrualna krv, neke bakterijske peroksidaze.'],
      'Crvena mokraća bez hema na traci: cvekla, rifampicin, fenazopiridin, porfirija (traži se porfobilinogen), urati.'],
      key: 'Traka meri hem. Hem bez eritrocita = hemoglobin ili mioglobin (ili raspadnuti eritrociti).' },
    { k: 't', h: 'Proteini na traci: slepi za sve osim albumina', b: [
      'Princip je „proteinska greška indikatora”: indikator (tetrabromfenol-plavo) na fiksnom pH menja boju kada se za njega vežu proteini – a najbolje se vezuje <b>albumin</b> (mnogo pozitivnih aminogrupa). Prag je oko 0,15–0,3 g/L albumina.',
      ['<b>Ne vidi</b> slobodne lake lance (Bence Jones), β2-mikroglobulin ni druge male proteine → tubulska i prelivna proteinurija mogu imati negativnu traku.', '<b>Ne vidi mikroalbuminuriju</b> (30–300 mg/dan) – za rano otkrivanje dijabetesne i hipertenzivne bolesti bubrega koristi se odnos albumin/kreatinin (UACR).', '<b>Lažno pozitivno</b>: jako alkalan urin (pH > 8 savlada pufer), kvaternarna amonijumova jedinjenja (dezinficijensi), hlorheksidin, kontrast.', '<b>Lažno negativno</b>: razblažen urin.'],
      'Nalaz „+” na traci je polukvantitativan; svaki pozitivan nalaz se kvantifikuje (UACR ili UPCR iz istog uzorka).'],
      key: 'Traka = albumin iznad ~0,3 g/L. Laki lanci i mikroalbuminurija su joj nevidljivi.' },
    { k: 't', h: 'Bilirubin i urobilinogen: žutica iz mokraće', b: [
      ['U urin prelazi samo <b>konjugovani</b> (direktni) bilirubin – rastvorljiv je u vodi i nije vezan za albumin. Zato je <b>bilirubin u urinu znak hepatocelularne ili holestatske žutice</b>, i nikad hemolize ili Gilberta (tamo raste nekonjugovani).', '<b>Urobilinogen</b> nastaje kada bakterije u crevu razgrade bilirubin; deo se vraća u krv i izluči urinom. Ako žuč ne stiže u crevo (potpuna opstrukcija), urobilinogena <b>nema</b>. Ako se stvara mnogo bilirubina (hemoliza) ili jetra ne preuzima vraćeni urobilinogen (hepatitis), urobilinogen <b>raste</b>. Antibiotici (manje bakterija) ga snižavaju.'],
      '<table class="mini"><tr><th>Žutica</th><th>Bilirubin u urinu</th><th>Urobilinogen</th><th>Boja</th></tr><tr><td>hemolitička</td><td>negativan</td><td>↑↑</td><td>urin normalan/taman, stolica tamna</td></tr><tr><td>hepatocelularna</td><td>pozitivan</td><td>↑ ili N</td><td>taman urin</td></tr><tr><td>opstruktivna (potpuna)</td><td>pozitivan</td><td>odsutan</td><td>taman urin, svetla stolica</td></tr></table>',
      'Oba se razgrađuju na svetlosti – uzorak mora biti svež i zaštićen; vitamin C daje lažno negativan bilirubin.'],
      key: 'Bilirubin u urinu = konjugovani = jetra/žučni putevi. Odsutan urobilinogen + bilirubin u urinu = potpuna opstrukcija.' },
    { k: 't', h: 'Leukociti i nitrit – samo ono što je hemija', b: [
      ['Polje za leukocite meri <b>esterazu</b> iz granula granulocita – vidi i raspadnute leukocite koje mikroskop više ne vidi. Leukociturija bez bakterija („sterilna”) javlja se kod intersticijskog nefritisa (lekovi), kamenaca, posle kateterizacije, kod upale susednih organa.', 'Nitrit nastaje kada određene bakterije redukuju nitrat iz hrane; potrebno je da urin stoji u bešici nekoliko sati. Negativan nitrit zato ne znači mnogo (razblažen urin, često mokrenje, malo nitrata u hrani). Lažno pozitivan nitrit: uzorak koji je dugo stajao.', 'Vitamin C, visoka glukoza i visoka specifična težina snižavaju reakciju na leukocite.'] ] },
    { k: 'tf', h: 'Interferencije', items: [
      ['Velike doze vitamina C mogu dati lažno negativnu glukozu, krv i bilirubin.', true, 'Askorbinska kiselina je redukujuće sredstvo i ometa reakcije koje koriste peroksid ili diazo jedinjenja.'],
      ['Pacijent na empagliflozinu sa glukozom u urinu ++++ ima loše regulisan dijabetes.', false, 'SGLT2 inhibitori deluju tako što izbacuju glukozu urinom – jaka glukozurija je očekivana i nije pokazatelj regulacije.'],
      ['Specifična težina na traci kod pacijenta sa glukozurijom potcenjuje stvarnu koncentraciju urina.', true, 'Traka meri jone, a glukoza nije jon.'],
      ['Bilirubin u urinu se nalazi kod hemolitičke žutice.', false, 'Kod hemolize raste nekonjugovani bilirubin, vezan za albumin – ne prolazi u urin. Raste urobilinogen.'],
      ['Negativna traka za proteine isključuje mijelomsku bolest bubrega.', false, 'Traka ne vidi lake lance.'],
    ] },
    { k: 'case', h: 'Slučaj: tamna mokraća posle maratona', b: 'Muškarac 34 godine, posle ultramaratona po vrućini, slabost i bol u mišićima, mokraća boje koka-kole.',
      lab: [['Urin: krv', '+++ (difuzno)', '', '', 'h'], ['Urin: proteini', '+', '', '', 'h'], ['Sediment: eritrociti', '0–1', '/vp', '< 3', ''], ['Sediment: cilindri', 'granulirani, smeđi', '', '', 'h'], ['CK', '86 000', 'U/L', '< 190', 'h'], ['Kreatinin', '210', 'µmol/L', '60–110', 'h'], ['K', '5,9', 'mmol/L', '3,5–5,1', 'h'], ['Haptoglobin', 'normalan', '', '', '']],
      qs: [
        { q: 'Šta daje pozitivnu krv bez eritrocita?', o: ['Mioglobin iz razorenog mišića', 'Hemoglobin iz hemolize', 'Vitamin C', 'Bilirubin'], e: 'Difuzno obojeno polje = slobodan hem. CK u desetinama hiljada i normalan haptoglobin (nema intravaskularne hemolize) govore za mioglobin. Plazma kod mioglobinurije je bistra (mali molekul se brzo izluči), a kod hemoglobinurije ružičasta.' },
        { q: 'Šta znače smeđi granulirani cilindri?', o: ['Oštećenje tubula (akutna tubulska nekroza) – mioglobin je toksičan za tubul', 'Normalan nalaz posle napora', 'Glomerulonefritis', 'Kontaminacija'], e: '„Prljavo smeđi” granulirani cilindri su potpis ATN. Leči se obilnom nadoknadom tečnosti i praćenjem K, Ca, kreatinina.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Sediment potvrđuje ili ispravlja traku; proteinurija se kvantifikuje odnosima; bilirubin u urinu dopunjuje lekciju o žutici; ketoni i DKA.', to: ['l_ursed', 'l_urprot', 'l_bili', 'l_dkah', 'l_hemol'] },
    { k: 'sum', pts: ['Uzorak: srednji mlaz, analiza u 2 h; stajanje → pH ↑, glukoza/ketoni/bilirubin ↓, ćelije se raspadaju, nitrit lažno ↑.', 'Spec. težina na traci meri jone – ne vidi glukozu ni kontrast; 1,010 = izostenurija.', 'Acidoza + pH urina > 5,5 = distalna RTA.', 'Glukoza u urinu: krv > ~10 mmol/L ili SGLT2/trudnoća/tubul. Vitamin C – lažno negativno.', 'Ketoni na traci = acetoacetat; BHB nevidljiv → DKA se prati BHB-om u krvi.', 'Krv na traci = hem (Er, Hb, mioglobin). Hem bez Er → hemoliza, rabdomioliza ili lizirani Er.', 'Proteini na traci = albumin > ~0,3 g/L; laki lanci i mikroalbuminurija se ne vide.', 'Bilirubin u urinu = konjugovani (jetra, holestaza); urobilinogen odsutan = potpuna opstrukcija.'] },
  ],
  test: [
    { q: 'Koje ketonsko telo traka ne vidi?', o: ['β-hidroksibutirat', 'Acetoacetat', 'Aceton', 'Sva vidi'], e: 'Nitroprusid reaguje sa acetoacetatom i slabije sa acetonom.' },
    { q: 'Krv +++ na traci, sediment bez eritrocita, CK 50 000:', o: ['Mioglobinurija', 'Glomerulonefritis', 'Kamen', 'Lažno negativan sediment zbog vitamina C'], e: 'Hem iz mioglobina.' },
    { q: 'Urin koji je stajao 6 h na sobnoj temperaturi verovatno ima:', o: ['Viši pH i manje glukoze', 'Niži pH i više glukoze', 'Više eritrocita', 'Više ketona'], e: 'Ureaza → amonijak; glikoliza troši glukozu.' },
    { q: 'Bubrežni prag za glukozu je oko:', o: ['10 mmol/L', '5 mmol/L', '20 mmol/L', '2 mmol/L'], e: 'Iznad njega SGLT transporteri su zasićeni.' },
    { q: 'Bilirubin u urinu pozitivan, urobilinogen odsutan:', o: ['Potpuna opstrukcija žučnih puteva', 'Hemoliza', 'Gilbertov sindrom', 'Normalan nalaz'], e: 'Žuč ne stiže u crevo, pa nema ni urobilinogena.' },
    { q: 'Hiperhloremijska acidoza i pH urina 6,8:', o: ['Distalna renalna tubulska acidoza', 'Proliv', 'DKA', 'Normalan odgovor'], e: 'Zdrav bubreg bi zakiselio urin ispod 5,5.' },
    { q: 'Lažno pozitivan protein na traci daje:', o: ['Jako alkalan urin', 'Razblažen urin', 'Vitamin C', 'Laki lanci'], e: 'pH > 8 savladava pufer i menja boju indikatora.' },
    { q: 'Specifična težina 1,050 refraktometrom posle CT-a:', o: ['Verovatno kontrast – lažno visoka', 'Teška dehidratacija', 'Diabetes insipidus', 'Normalan nalaz'], e: 'Fiziološki maksimum je oko 1,035–1,040.' },
  ],
});

/* ================= 2. SEDIMENT ================= */
const ATL_CEL = ATL([['er', 'eritrocit'], ['dis', 'dismorfni Er'], ['ghost', 'Er „duh”'], ['leu', 'leukocit'], ['tub', 'tubulski epitel'], ['pl', 'pločasti epitel']]);
const ATL_CYL = ATL([['hy', 'hijalini'], ['gr', 'granulirani'], ['erc', 'eritrocitni'], ['leuc', 'leukocitni'], ['tubc', 'epitelni'], ['wx', 'voštani'], ['fatc', 'masni'], ['oval', 'masno telašce'], ['prel', 'prelazni epitel']]);
const ATL_KR = ATL([['caox2', 'CaOx dihidrat'], ['caox1', 'CaOx monohidrat'], ['ur', 'urična kiselina'], ['tf', 'tripl-fosfat'], ['cis', 'cistin'], ['chol', 'holesterol'], ['amorf', 'amorfni talog'], ['lek', 'kristali leka']]);

addLesson({
  id: 'l_ursed', m: 'urin', ic: '🔬', min: 26,
  t: 'Sediment: ćelije, cilindri i kristali',
  d: 'Kako se pravi sediment, izomorfni i dismorfni eritrociti, akantociti, epitel, cilindri kao „otisak” tubula, kristali po pH i njihovo značenje – sa atlasom',
  uvod: 'Sediment je jedina analiza koja direktno „vidi” šta se dešava u bubregu. Posebno su dragoceni <b>cilindri</b>: nastaju samo u tubulima, pa je sve što je zarobljeno u njima sigurno došlo iz bubrega, a ne iz bešike. Ova lekcija uči da elemente prepoznaš i da iz njih zaključiš <b>gde</b> je problem.',
  pre: ['l_urtr'],
  cilj: ['opišeš pripremu i ograničenja sedimenta', 'razlikuješ glomerulsku od neglomerulske hematurije', 'objasniš nastanak cilindara i značenje svakog tipa', 'prepoznaš kristale i one koji su uvek patološki'],
  rel: ['l_urtr', 'l_urprot', 'l_bub', 'l_razmaz'],
  steps: [
    { k: 't', h: 'Kako nastaje sediment', b: [
      ['Standardno: <b>10 mL</b> svežeg, promešanog urina centrifugira se ~5 min na niskoj brzini (~400 g), odlije se supernatant, a talog (0,5 mL) resuspenduje i pregleda u komorici ili pod pokrovnim stakalcem – <b>malo uveličanje</b> za cilindre (koji se zadržavaju uz ivice), <b>veliko</b> za ćelije i kristale. Rezultat: elementi po vidnom polju ili po µL.', 'Fazni kontrast pomaže da se vide bledi elementi (hijalini cilindri, „duhovi” eritrocita, dismorfija).', 'Automatski analizatori (protočna citometrija ili digitalne slike) broje elemente brzo i precizno, ali dismorfne eritrocite, retke cilindre i neobične kristale i dalje treba potvrditi mikroskopom.', 'Previše brzo centrifugiranje i snažno mućkanje lome cilindre; razblažen i alkalan urin rastvaraju ćelije i cilindre.'] ] },
    { k: 't', h: 'Atlas: ćelije', b: ['Normalno: eritrociti 0–2 (do 3–5 zavisno od laboratorije), leukociti 0–5 po vidnom polju velikog uveličanja.'], v: ATL_CEL },
    { k: 't', h: 'Hematurija: odakle krv dolazi', b: [
      'Eritrocit koji prođe kroz oštećenu glomerulsku membranu, a zatim kroz tubule sa promenljivim osmolalnošću i pH, <b>izobliči se</b>: ima mehuriće, nabore, neravne ivice. Eritrocit iz bešike, prostate ili kamena u ureteru izgleda kao u krvi – <b>izomorfno</b>.',
      ['<b>Dismorfni eritrociti</b> > 40–80 % (pragovi se razlikuju) ili <b>akantociti</b> (prstenasti sa mehurićima, „Mickey Mouse uši”) ≥ 5 % = <b>glomerulska</b> hematurija.', '<b>Eritrocitni cilindri</b> su dokaz da krv potiče iz nefrona → glomerulonefritis (nefritički sindrom).', '<b>Izomorfni eritrociti</b>, bez proteinurije i cilindara, sa ugrušcima = urološki izvor: kamen, tumor bešike ili bubrega, prostata, upala, napor, antikoagulantna terapija (koja <b>otkriva</b> uzrok, ali ga ne stvara – ispitivanje je obavezno).'],
      'U razblaženom urinu eritrociti nabubre i puknu – ostanu samo bledi „duhovi” (traka pozitivna, mikroskop skoro prazan). U koncentrovanom se naboraju (krenacija) – to nije dismorfija.',
      '<b>Bezbolna makroskopska hematurija kod osobe starije od 40–50 godina, naročito pušača</b> – tumor urotela dok se ne dokaže suprotno.'],
      key: 'Dismorfni Er/akantociti + Er cilindri + proteinurija = glomerul. Izomorfni Er + ugrušci = urološki izvor.' },
    VQ('Pogledaj vidno polje', SEDF([['dis', 50, 40], ['dis', 100, 78], ['er', 210, 50], ['dis', 260, 130], ['dis', 170, 85], ['erc', 80, 125, 10], ['dis', 240, 40]]), 'Sediment muškarca 26 godina, 2 nedelje posle upale grla: hipertenzija, otoci oko očiju, oskudna tamna mokraća. Šta vidiš i šta znači?',
      ['Dismorfni eritrociti i eritrocitni cilindar – glomerulonefritis (nefritički sindrom)', 'Izomorfni eritrociti – kamen u ureteru', 'Leukocitni cilindri – pijelonefritis', 'Kontaminacija menstrualnom krvlju'],
      'Eritrocitni cilindar se može stvoriti samo u tubulu, a dismorfija znači prolaz kroz glomerul. Klinika (hipertenzija, edemi, oligurija posle upale grla) odgovara postinfektivnom glomerulonefritisu; u krvi tipično nizak C3.'),
    { k: 't', h: 'Leukociti i epitelne ćelije', b: [
      ['<b>Leukociti</b> (granulociti, okrugli sa režnjevitim jedrom) – upala bilo gde u mokraćnom traktu. <b>Leukocitni cilindri</b> znače da je upala u bubregu: pijelonefritis ili <b>intersticijski nefritis</b> (alergija na lekove – NSAIL, IPP, antibiotici; ponekad eozinofili u urinu).', '<b>Pločaste ćelije</b> (velike, ravne, sa malim jedrom) potiču iz donje uretre i vagine – <b>znak kontaminacije</b>; uzorak sa mnogo pločastih ćelija je nepouzdan i za ostale elemente.', '<b>Prelazne (uroepitelne) ćelije</b> – iz bešike, uretera, pijelona; više ih je posle kateterizacije, kod kamenaca; grupacije atipičnih ćelija upućuju na citologiju (tumor).', '<b>Tubulske ćelije</b> – male, sa krupnim okruglim jedrom; više od nekoliko po vidnom polju i naročito u cilindrima znači <b>oštećenje tubula</b> (ATN, toksini, lekovi).', '<b>Masna telašca</b> (ovalna masna tela – tubulske ćelije pune kapljica masti) uz masne cilindre = <b>lipidurija</b> kod nefrotskog sindroma; u polarizovanoj svetlosti holesterol daje „malteški krst”.'] ] },
    { k: 't', h: 'Cilindri: otisak tubula', b: [
      'Ćelije debelog uzlaznog kraka Henleove petlje luče <b>uromodulin</b> (Tamm-Horsfallov protein). U distalnom tubulu i sabirnim kanalićima on se pod određenim uslovima pretvara u gel koji ispuni lumen i dobije njegov oblik – nastaje cilindar. Pogoduju mu: <b>spor protok</b> (dehidratacija, oligurija), <b>kiseo pH</b>, <b>visoka koncentracija</b> soli i proteina. Šta god je u tom trenutku u tubulu, ostane zarobljeno u gelu.',
      '<table class="mini"><tr><th>Cilindar</th><th>Šta je zarobljeno</th><th>Značenje</th></tr><tr><td>hijalini</td><td>samo uromodulin</td><td>malo – normalni posle napora, dehidratacije, diuretika; mnogo uz proteinuriju</td></tr><tr><td>eritrocitni</td><td>eritrociti</td><td><b>glomerulonefritis</b>, vaskulitis</td></tr><tr><td>leukocitni</td><td>leukociti</td><td>pijelonefritis, intersticijski nefritis</td></tr><tr><td>epitelni</td><td>tubulske ćelije</td><td>akutna tubulska nekroza, toksini</td></tr><tr><td>granulirani</td><td>raspadnute ćelije, proteini</td><td>„prljavo smeđi” – <b>ATN</b>; fini – razne bolesti</td></tr><tr><td>voštani</td><td>stari, homogeni, sa pukotinama</td><td>dug zastoj – <b>uznapredovala HBB</b></td></tr><tr><td>široki</td><td>nastali u proširenim tubulima</td><td>hronična insuficijencija („cilindri otkazivanja”)</td></tr><tr><td>masni</td><td>kapljice masti</td><td>nefrotski sindrom</td></tr></table>',
      'Cilindri su vremenska linija: ćelijski cilindar se raspada u grubo granulirani, pa fino granulirani, a ako dugo stoji u tubulu – u voštani.'],
      v: ATL_CYL,
      key: 'Cilindar = sigurno iz bubrega. Er cilindri → glomerul; smeđi granulirani → ATN; voštani/široki → hronično.' },
    VQ('Prerenalno ili ATN?', SEDF([['gr', 80, 50, 8], ['gr', 210, 120, -12], ['tub', 220, 45], ['tub', 60, 120], ['tubc', 150, 85, 4], ['tub', 140, 30]]), 'Pacijent posle septičkog šoka, oligurija, kreatinin raste 3 dana uprkos nadoknadi tečnosti. Sediment na slici. Tumačenje?',
      ['Akutna tubulska nekroza – granulirani i epitelni cilindri, tubulske ćelije', 'Prerenalna azotemija – sediment je normalan', 'Glomerulonefritis', 'Intersticijski nefritis'],
      'Kod prerenalnog stanja sediment je „miran” (eventualno hijalini cilindri), a FeNa < 1 %. Kod ATN tubulske ćelije se ljušte i ulaze u cilindre koji postaju „prljavo smeđi” granulirani; FeNa > 2 %.'),
    { k: 't', h: 'Kristali: pH i oblik', b: [
      'Kristali nastaju kada je urin prezasićen nekom supstancom. Većina nastaje i <b>u posudi</b> dok urin stoji i hladi se – zato kristali u starom ili ohlađenom uzorku obično nemaju značaj. Važno je znati koji su <b>uvek patološki</b> i koji upućuju na trovanje ili lek.',
      '<table class="mini"><tr><th>Kristal</th><th>pH</th><th>Izgled</th><th>Značaj</th></tr><tr><td>Ca-oksalat dihidrat</td><td>bilo koji</td><td>„koverta”</td><td>čest, obično bezazlen; kamenci</td></tr><tr><td><b>Ca-oksalat monohidrat</b></td><td>bilo koji</td><td>ovalni, „bučice”, igle</td><td><b>trovanje etilen-glikolom</b> (uz acidozu i osmolalni procep), hiperoksalurija</td></tr><tr><td>urična kiselina</td><td>kiseo</td><td>žuti romboidi, rozete</td><td>u velikom broju: sindrom lize tumora, giht</td></tr><tr><td>amorfni urati</td><td>kiseo</td><td>sitna zrnca (cigla-ružičast talog)</td><td>hlađenje – bez značaja</td></tr><tr><td>tripl-fosfat (struvit)</td><td>alkalan</td><td>„poklopac kovčega”</td><td>ureaza – kamenci koralnog oblika</td></tr><tr><td>amorfni fosfati</td><td>alkalan</td><td>beo talog</td><td>bez značaja</td></tr><tr><td><b>cistin</b></td><td>kiseo</td><td>šestougaone ploče</td><td><b>uvek patološki</b> – cistinurija</td></tr><tr><td>holesterol</td><td>–</td><td>ploče sa usečenim uglom</td><td>nefrotski sindrom</td></tr><tr><td>lekovi</td><td>–</td><td>igle, snopovi</td><td>aciklovir, sulfonamidi, metotreksat, indinavir – mogu začepiti tubule (AKI)</td></tr><tr><td>bilirubin, tirozin, leucin</td><td>kiseo</td><td>igle, kuglice</td><td>teška bolest jetre</td></tr></table>'],
      v: ATL_KR,
      key: 'Cistin – uvek patološki. Monohidratni Ca-oksalat + acidoza = etilen-glikol. Kristali u ohlađenom uzorku – obično bez značaja.' },
    VQ('Kristali i acidoza', SEDF([['caox1', 60, 45, 20], ['caox1', 150, 120, -30], ['caox1', 240, 60, 60], ['caox1', 110, 70, 0], ['caox2', 220, 130], ['caox1', 40, 130, 80], ['caox1', 180, 35, -10]]), 'Muškarac konfuzan, acidoza sa anjonskim procepom 30 i osmolalnim procepom 28, kreatinin raste. Sediment na slici. Šta je najverovatnije?',
      ['Trovanje etilen-glikolom (antifriz) – monohidratni kristali Ca-oksalata', 'Kamen u bubregu', 'Cistinurija', 'Normalan nalaz'],
      'Etilen-glikol se metaboliše u glikolat i oksalat; oksalat vezuje kalcijum (hipokalcemija) i taloži se u tubulima. Hitno: fomepizol/etanol i dijaliza.'),
    { k: 'case', h: 'Slučaj: posle hemoterapije limfoma', b: 'Muškarac 45 godina, 2. dan posle početka hemoterapije Burkittovog limfoma, oskudna mokraća.',
      lab: [['K', '6,6', 'mmol/L', '3,5–5,1', 'h'], ['Fosfat', '2,9', 'mmol/L', '0,8–1,5', 'h'], ['Ca', '1,72', 'mmol/L', '2,15–2,55', 'l'], ['Urat', '1120', 'µmol/L', '200–420', 'h'], ['LDH', '3400', 'U/L', '< 250', 'h'], ['Kreatinin', '320', 'µmol/L', '60–110', 'h'], ['Urin pH', '5,0', '', '', ''], ['Sediment', 'mnogo kristala urične kiseline', '', '', 'h']],
      qs: [
        { q: 'Šta se desilo?', o: ['Sindrom lize tumora – ćelije pucaju, oslobađaju K, fosfat i nukleinske kiseline (urat); urat i Ca-fosfat talože se u tubulima', 'Prerenalna azotemija', 'Hemoliza uzorka', 'Hiperparatireoidizam'], e: 'Laboratorijski kriterijumi: urat, K i fosfat ↑, Ca ↓ (taloži se sa fosfatom), uz AKI. Prevencija: hidratacija, alopurinol ili rasburikaza.' },
        { q: 'Zašto je kalcijum nizak?', o: ['Visok fosfat se vezuje za kalcijum (Ca-fosfat taloženje)', 'Manjak vitamina D', 'Hipoparatireoidizam', 'Zbog EDTA'], e: 'Proizvod Ca × P raste i dolazi do taloženja u tkivima i tubulima. Nadoknada Ca samo kod simptoma – inače pojačava taloženje.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Mnogo pločastih epitelnih ćelija znači oštećenje bubrega.', false, 'Potiču iz uretre i vagine – znak kontaminiranog uzorka.'],
      ['Hijalini cilindri mogu se naći kod zdrave osobe posle napora.', true, 'Napor, dehidratacija i diuretici pojačavaju stvaranje cilindara od samog uromodulina.'],
      ['Cistinski kristali u urinu mogu biti normalan nalaz.', false, 'Cistin je uvek patološki – nasledna cistinurija.'],
      ['Akantociti u urinu upućuju na glomerulsku hematuriju.', true, 'Specifičan oblik dismorfnih eritrocita; ≥ 5 % je jak znak glomerulske bolesti.'],
      ['Voštani cilindri su znak akutnog, sveže nastalog oštećenja.', false, 'Nastaju dugim zadržavanjem cilindra u tubulu – znak hronične bolesti.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Traka i sediment se uvek tumače zajedno; proteinurija i nefrotski/nefritički sindrom slede; tubul, FeNa i AKI su u lekciji o bubregu.', to: ['l_urtr', 'l_urprot', 'l_bub', 'l_urvez'] },
    { k: 'sum', pts: ['Sediment: 10 mL, ~400 g 5 min, malo uveličanje za cilindre, veliko za ćelije; razblažen/alkalan urin razara elemente.', 'Dismorfni Er/akantociti + Er cilindri = glomerul; izomorfni Er = urološki izvor (tumor, kamen).', 'Pločasti epitel = kontaminacija; tubulske ćelije = ATN; masna telašca = nefrotski sindrom.', 'Cilindri nastaju od uromodulina u distalnom nefronu – sve u njima je iz bubrega.', 'Smeđi granulirani = ATN; leukocitni = pijelonefritis/intersticijski nefritis; voštani/široki = hronično.', 'Cistin uvek patološki; monohidratni Ca-oksalat + acidoza = etilen-glikol; mnogo urata = liza tumora; lekovi mogu kristalisati.'] },
  ],
  test: [
    { q: 'Eritrocitni cilindri dokazuju:', o: ['Da krv potiče iz nefrona – glomerulonefritis', 'Kamen u bešici', 'Menstrualnu kontaminaciju', 'Hemolizu'], e: 'Cilindri nastaju samo u tubulima.' },
    { q: 'Od čega se sastoji matriks cilindra?', o: ['Uromodulin (Tamm-Horsfallov protein)', 'Albumin', 'Fibrin', 'Imunoglobulini'], e: 'Luče ga ćelije debelog uzlaznog kraka Henleove petlje.' },
    { q: 'Kristali u obliku šestougaonih ploča:', o: ['Cistin', 'Urična kiselina', 'Tripl-fosfat', 'Ca-oksalat'], e: 'Uvek patološki – cistinurija.' },
    { q: '„Koverta” kristali u ohlađenom uzorku zdrave osobe:', o: ['Ca-oksalat dihidrat – obično bez značaja', 'Trovanje etilen-glikolom', 'Cistinurija', 'Sindrom lize tumora'], e: 'Nastaju hlađenjem i stajanjem.' },
    { q: 'Leukocitni cilindri bez bakterija, posle početka uzimanja IPP, uz porast kreatinina:', o: ['Akutni intersticijski nefritis', 'Glomerulonefritis', 'Prerenalna azotemija', 'Kontaminacija'], e: 'Alergijska reakcija na lek u intersticijumu.' },
    { q: 'Voštani i široki cilindri upućuju na:', o: ['Uznapredovalu hroničnu bolest bubrega', 'Akutnu dehidrataciju', 'Infekciju bešike', 'Normalan nalaz'], e: 'Dugi zastoj u proširenim tubulima.' },
    { q: 'Bezbolna makrohematurija sa izomorfnim eritrocitima kod pušača od 62 godine:', o: ['Isključiti tumor mokraćnih puteva', 'Glomerulonefritis', 'Normalan nalaz', 'Hemoliza'], e: 'Urotelni karcinom dok se ne dokaže suprotno.' },
  ],
});

/* ================= 3. PROTEINURIJA I URINSKA HEMIJA ================= */
const SVG_KDIGO = (() => {
  const G = [['G1', '≥ 90'], ['G2', '60–89'], ['G3a', '45–59'], ['G3b', '30–44'], ['G4', '15–29'], ['G5', '< 15']];
  const C = [['bxA', 'bxW', 'bxB'], ['bxA', 'bxW', 'bxB'], ['bxW', 'bxB', 'bxB'], ['bxB', 'bxB', 'bxB'], ['bxB', 'bxB', 'bxB'], ['bxB', 'bxB', 'bxB']];
  const R = [['nizak', 'umeren', 'visok'], ['nizak', 'umeren', 'visok'], ['umeren', 'visok', 'vrlo visok'], ['visok', 'vrlo visok', 'vrlo visok'], ['vrlo visok', 'vrlo visok', 'vrlo visok'], ['vrlo visok', 'vrlo visok', 'vrlo visok']];
  let s = '<text x="210" y="14" text-anchor="middle" class="sm b">albumin/kreatinin (mg/mmol)</text>';
  [['A1 < 3', 125], ['A2 3–30', 205], ['A3 > 30', 285]].forEach(([t, x]) => { s += `<text x="${x}" y="32" text-anchor="middle" class="sm b">${t}</text>`; });
  G.forEach(([g, v], i) => { const y = 40 + i * 34; s += `<text x="8" y="${y + 21}" class="sm b">${g}</text><text x="40" y="${y + 21}" class="sm">${v}</text>`; [0, 1, 2].forEach((j) => { s += `<rect x="${86 + j * 80}" y="${y}" width="76" height="30" rx="6" class="${C[i][j]}"/><text x="${124 + j * 80}" y="${y + 19}" text-anchor="middle" class="sm">${R[i][j]}</text>`; }); });
  return `<svg viewBox="0 0 330 262" role="img" aria-label="KDIGO mapa rizika">${s}<text x="8" y="258" class="sm">eGFR (mL/min/1,73 m²) → kategorija G</text></svg>`;
})();
addLesson({
  id: 'l_urprot', m: 'urin', ic: '⚗️', min: 22,
  t: 'Proteinurija, nefrotski i nefritički sindrom, urinska hemija',
  d: 'UACR i UPCR umesto 24-h urina, KDIGO mapa rizika, nefrotski i nefritički sindrom, elektroliti i osmolalnost urina, FeNa i FeUrea, 24-h urin kod kamenaca',
  uvod: 'Kada traka pokaže protein ili kada se proverava bubreg dijabetičara, pitanje je <b>koliko</b> i <b>kakvog</b> proteina ima. A elektroliti iz jednog uzorka urina često brže od bilo kog drugog testa odgovore zašto je pacijentu nizak natrijum ili kalijum, ili zašto pravi kamence.',
  pre: ['l_urtr', 'l_bub'],
  cilj: ['kvantifikuješ proteinuriju odnosima i znaš njihova ograničenja', 'svrstaš pacijenta na KDIGO mapu', 'razlikuješ nefrotski i nefritički sindrom i objasniš njihove posledice u laboratoriji', 'koristiš Na, Cl, K, osmolalnost, FeNa i FeUrea iz urina', 'protumačiš 24-h urin kod kamenaca'],
  rel: ['l_bub', 'l_ursed', 'l_elfo', 'l_na', 'l_kal'],
  steps: [
    { k: 't', h: 'Zašto odnos umesto 24-h urina', b: [
      'Sakupljanje 24-h urina je naporno i često netačno (propušteno mokrenje, pogrešno vreme). Pošto se kreatinin izlučuje prilično ravnomerno (~10 mmol/dan kod prosečne odrasle osobe), deljenjem koncentracije proteina sa koncentracijom kreatinina iz <b>jednog uzorka</b> dobija se procena dnevnog gubitka.',
      ['<b>UACR</b> (albumin/kreatinin) – za dijabetes, hipertenziju, HBB. Normalno < 3 mg/mmol (< 30 mg/g); 3–30 umereno povišen (nekad „mikroalbuminurija”); > 30 jako povišen.', '<b>UPCR</b> (ukupni protein/kreatinin) – za ostale bolesti, naročito kada postoje neglomerulski proteini. Grubo: UPCR u mg/mmol × 0,01 ≈ g/dan (npr. 300 mg/mmol ≈ 3 g/dan).', 'Ograničenja: <b>mišićna masa</b> menja kreatinin – kod mršavih starih osoba odnos precenjuje, kod mišićavih potcenjuje gubitak; prolazni porast posle napora, groznice, infekcije, nekontrolisane glukoze i hipertenzije, tokom menstruacije.', 'Potvrda: <b>2 od 3 uzorka</b> u periodu od 3–6 meseci (prvi jutarnji uzorak je najbolji).'],
      'Kada je odnos <b>UACR/UPCR</b> nizak (albumin čini malo ukupnog proteina), proteinurija nije glomerulska → tubulska ili prelivna (laki lanci) – videti lekciju o bubregu.'],
      key: 'UACR za rani glomerulski gubitak, UPCR za ukupni. Potvrdi u 2 od 3 uzorka.' },
    { k: 't', h: 'KDIGO mapa: GFR × albuminurija', b: [
      'Hronična bolest bubrega se ne opisuje samo eGFR-om. Albuminurija je <b>nezavisan</b> i snažan pokazatelj rizika (progresije bolesti, srčanih događaja, smrtnosti). Mapa kombinuje oba – osoba sa eGFR 70 i UACR 50 je u većem riziku od osobe sa eGFR 50 bez albuminurije.',
      'HBB postoji ako bilo koji poremećaj (eGFR < 60 ili albuminurija ili promene u sedimentu, slici, biopsiji) traje <b>duže od 3 meseca</b>. Učestalost kontrola i upućivanje nefrologu rastu sa bojom polja.'],
      v: SVG_KDIGO,
      key: 'Uvek dve ose: G (eGFR) i A (UACR). Albuminurija sama pogoršava prognozu.' },
    { k: 't', h: 'Nefrotski sindrom: kad filter propusti albumin', b: [
      'Definicija: proteinurija <b>> 3,5 g/dan</b> (UPCR > ~300 mg/mmol), <b>albumin < 30 g/L</b>, edemi; obično i hiperlipidemija i lipidurija. Uzroci: kod dece minimalne promene; kod odraslih membranska nefropatija (antitela na PLA2R), FSGS, dijabetes, amiloidoza (mijelom!).',
      'Skoro svaka laboratorijska posledica izvodi se iz jednog pravila – <b>gube se mali i srednji proteini, a jetra pojačano pravi sve, pa i velike</b>:',
      ['<b>Albumin ↓</b> → onkotski pritisak pada → edemi; <b>ukupni Ca ↓</b> (jonizovani normalan).', '<b>Jetra pravi više lipoproteina</b> → holesterol i LDL ↑↑, lipoprotein(a) ↑; masne kapi u urinu (masna telašca, masni cilindri).', '<b>Gubitak antitrombina</b> (mali) + porast fibrinogena i faktora V, VIII (veliki) → <b>sklonost trombozi</b> (tromboza bubrežne vene, posebno kod membranske nefropatije).', '<b>Gubitak IgG</b> → infekcije; <b>gubitak TBG, CBG, proteina koji vezuje vitamin D</b> → ukupni T4, kortizol i 25-OH-D niski uz uglavnom normalne slobodne hormone; kod pacijenata na levotiroksinu potreba može porasti.', '<b>Elektroforeza</b>: albumin ↓↓, <b>α2 ↑↑</b> (α2-makroglobulin je ogroman i ostaje, jetra ga pravi više), γ ↓ (gubitak IgG).'] ],
      key: 'Gube se mali proteini (albumin, antitrombin, IgG, vezujući proteini); veliki rastu (α2-makroglobulin, lipoproteini, fibrinogen).' },
    { k: 't', h: 'Nefritički sindrom: kad se filter upali', b: [
      'Upala glomerula (glomerulonefritis) – kapilari su oštećeni, propuštaju eritrocite, a filtracija pada:',
      ['<b>Hematurija</b> sa dismorfnim eritrocitima i <b>eritrocitnim cilindrima</b>; urin „boje čaja”.', '<b>Oligurija i pad GFR</b> (kreatinin raste), zadržavanje soli i vode → <b>hipertenzija</b> i edemi.', 'Proteinurija obično umerena (< 3 g/dan).'],
      'Laboratorija traži uzrok: <b>komplement</b> C3/C4 (nizak C3 – postinfektivni GN, membranoproliferativni; nizak C3 i C4 – lupus, krioglobulinemija), <b>ANA/anti-dsDNK</b> (lupus), <b>ANCA</b> (vaskulitis – brzo progresivni GN), <b>anti-GBM</b> (Goodpasture – i krvarenje iz pluća), IgA nefropatija (najčešća; hematurija par dana posle infekcije gornjih disajnih puteva, komplement normalan).',
      '<b>Brzo progresivni GN</b> (kreatinin raste iz dana u dan uz aktivan sediment) je hitno stanje – ANCA i anti-GBM se rade odmah.'],
      key: 'Nefrotski = protein (albumin) + edemi + lipidi. Nefritički = krv (Er cilindri) + hipertenzija + pad GFR.' },
    { k: 'q', h: 'Nefrotski ili nefritički?', q: 'Žena 58 godina, otoci nogu 2 meseca, pritisak normalan. UPCR 720 mg/mmol, albumin 19 g/L, holesterol 11,2 mmol/L, sediment: masna telašca, malo eritrocita, bez eritrocitnih cilindara. eGFR 78. Šta je najverovatnije i šta je važna komplikacija?',
      o: ['Nefrotski sindrom (membranska nefropatija verovatna – anti-PLA2R); rizik tromboze, posebno bubrežne vene', 'Nefritički sindrom – hitno ANCA', 'Srčana insuficijencija', 'Ciroza'], e: 'UPCR 720 ≈ 7 g/dan, hipoalbuminemija, hiperlipidemija, lipidurija – nefrotski. Kod odraslih najčešće membranska nefropatija; antitela na PLA2R potvrđuju primarni oblik i prate aktivnost. Gubitak antitrombina + porast faktora → tromboze.' },
    { k: 't', h: 'Elektroliti iz uzorka urina', b: [
      'Urin nema „referentne vrednosti” – njegov sastav zavisi od unosa i potreba tela. Zato se pita: <b>da li bubreg odgovara pravilno</b> na stanje u krvi?',
      '<table class="mini"><tr><th>Pitanje</th><th>Analiza</th><th>Tumačenje</th></tr><tr><td>Da li je volumen nizak (prerenalno)?</td><td>Na u urinu, FeNa</td><td>Na &lt; 20–30, FeNa &lt; 1 % = bubreg štedi so</td></tr><tr><td>Pacijent je na diureticima</td><td><b>FeUrea</b></td><td>&lt; 35 % = prerenalno (urea ne zavisi od diuretika)</td></tr><tr><td>Metabolička alkaloza – uzrok?</td><td>Cl u urinu</td><td>&lt; 20 = povraćanje (reaguje na NaCl); &gt; 20 = diuretici, mineralokortikoidi</td></tr><tr><td>Hipokalemija – gde se gubi?</td><td>K/kreatinin u urinu</td><td>&lt; ~1,5 mmol/mmol = van bubrega; &gt; ~2,5 = bubreg</td></tr><tr><td>Hiponatremija – ADH?</td><td>osmolalnost urina</td><td>&lt; 100 = ADH ugašen (voda, malo osmola); &gt; 100 = ADH deluje</td></tr><tr><td>Poliurija – voda ili osmole?</td><td>osmolalnost × volumen</td><td>&gt; ~1000 mOsm/dan = osmotska (glukoza, urea, so); razblažen urin = DI/polidipsija</td></tr><tr><td>Acidoza sa normalnim AP</td><td><b>urinski anjonski procep</b> (Na + K − Cl)</td><td>negativan = bubreg izbacuje NH₄⁺ (proliv); pozitivan = ne izbacuje (RTA)</td></tr></table>',
      'Kod metaboličke alkaloze sa povraćanjem Na u urinu može biti visok (izlučuje se sa bikarbonatom) – tada je hlorid bolji pokazatelj volumena.'],
      key: 'Urin se ne poredi sa referencom, nego sa onim što bi zdrav bubreg uradio u toj situaciji.' },
    { k: 'log', h: 'FeUrea kod pacijenta na diureticima', q: 'Pacijent sa srčanom insuficijencijom na furosemidu, kreatinin skočio sa 100 na 185 µmol/L. Na u urinu 62 mmol/L, FeNa 2,4 %. Da li je to ATN?',
      s: ['FeNa je visok, ali furosemid sam koči povraćaj natrijuma – FeNa je kod diuretika nepouzdana (lažno visoka).',
        'Urea se vraća u proksimalnom tubulu i sabirnim kanalićima pasivno, nezavisno od mesta delovanja diuretika petlje. Kod smanjenog protoka bubreg vraća više uree.',
        'Formula: <b>FeUrea (%) = (urea u urinu × kreatinin u serumu) / (urea u serumu × kreatinin u urinu) × 100</b>.',
        'Rezultat: FeUrea 24 % (< 35 %) → bubreg štedi ureu → <b>prerenalno</b> stanje (preterana diureza ili nizak minutni volumen srca), ne ATN.',
        'Sediment pomaže: bez granuliranih cilindara i tubulskih ćelija → potvrda prerenalnog uzroka.'],
      z: 'Na diureticima koristi FeUrea (< 35 % = prerenalno, > 50 % = ATN) umesto FeNa.' },
    { k: 't', h: 'Kamenci: šta kaže 24-h urin', b: [
      'Kod ponovljenih kamenaca, dece i osoba sa jednim bubregom traži se metabolički uzrok. Osnova je <b>analiza samog kamena</b> (infracrvena spektroskopija) i <b>dva 24-h urina</b> na uobičajenoj ishrani:',
      '<table class="mini"><tr><th>Nalaz u 24-h urinu</th><th>Kamen</th><th>Uzroci</th></tr><tr><td>volumen &lt; 2 L</td><td>svi</td><td>malo pijenja – najčešći i najlakše popravljiv faktor</td></tr><tr><td>kalcijum ↑</td><td>Ca-oksalat, Ca-fosfat</td><td>idiopatska hiperkalciurija, primarni HPT (izmeri Ca i PTH u krvi!), višak vitamina D, so</td></tr><tr><td>oksalat ↑</td><td>Ca-oksalat</td><td>bolesti tankog creva (malapsorpcija masti → više slobodnog oksalata), barijatrijska operacija, mnogo vitamina C</td></tr><tr><td><b>citrat ↓</b></td><td>Ca kamenci</td><td>citrat je prirodni inhibitor kristalizacije; nizak kod acidoze, RTA, hipokalemije, proliva</td></tr><tr><td>urat ↑ + pH &lt; 5,5</td><td>urična kiselina</td><td>giht, metabolički sindrom (kiseo urin), mnogo mesa</td></tr><tr><td>cistin</td><td>cistin</td><td>cistinurija (nasledno)</td></tr><tr><td>pH &gt; 7, struvit</td><td>struvit</td><td>ureaza-bakterije – koralni kamen</td></tr></table>',
      'Kamenci od urične kiseline se ne vide na običnom rendgenu, ali se rastvaraju alkalizacijom urina (pH 6,5–7). Kalcijumski kamenci uz hiperkalcemiju → prvo isključiti primarni hiperparatireoidizam.'],
      key: 'Kamen: analiza kamena + 24-h urin (volumen, Ca, oksalat, citrat, urat, pH) + Ca i PTH u krvi.' },
    { k: 'case', h: 'Slučaj: treći kamen za dve godine', b: 'Muškarac 41 godina, treći kamen Ca-oksalata. Pije malo vode, voli slanu hranu. Pre 3 godine operisan zbog Kronove bolesti (resekcija ileuma).',
      lab: [['Ca (serum)', '2,38', 'mmol/L', '2,15–2,55', ''], ['PTH', '4,1', 'pmol/L', '1,6–6,9', ''], ['24-h urin: volumen', '1,1', 'L', '> 2', 'l'], ['24-h urin: Ca', '6,8', 'mmol/dan', '< 7,5', ''], ['24-h urin: oksalat', '0,82', 'mmol/dan', '< 0,45', 'h'], ['24-h urin: citrat', '0,9', 'mmol/dan', '> 1,7', 'l'], ['HCO₃⁻ (serum)', '19', 'mmol/L', '22–26', 'l']],
      qs: [
        { q: 'Zašto je oksalat visok?', o: ['Enterična hiperoksalurija – neupijene masne kiseline vezuju kalcijum u crevu, pa slobodni oksalat ostaje i upija se u debelom crevu', 'Primarni hiperparatireoidizam', 'Previše kalcijuma u hrani', 'Genetska greška'], e: 'Normalno kalcijum u crevu vezuje oksalat i oni odlaze stolicom. Kod malapsorpcije masti kalcijum je „zauzet” masnim kiselinama. Zato se savetuje kalcijum uz obrok (ne manje kalcijuma!) i manje masti.' },
        { q: 'Zašto je citrat nizak?', o: ['Hronični proliv daje gubitak bikarbonata i acidozu – tubul tada vraća više citrata', 'Zbog visokog PTH', 'Greška u sakupljanju', 'Zbog oksalata'], e: 'Citrat je baza; u acidozi ga bubreg čuva. Nadoknada kalijum-citrata podiže citrat u urinu i pH i smanjuje kristalizaciju.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Tubulska i prelivna proteinurija i FeNa su u lekciji o bubregu; elektroforeza kod nefrotskog sindroma; natrijum i kalijum; sediment.', to: ['l_bub', 'l_ursed', 'l_elfo', 'l_na', 'l_kal', 'l_urvez'] },
    { k: 'sum', pts: ['UACR (rani glomerulski gubitak) i UPCR (ukupni) iz jednog uzorka; mg/mmol × 0,01 ≈ g/dan; potvrda u 2 od 3.', 'KDIGO: eGFR (G) i albuminurija (A) zajedno određuju rizik; HBB = > 3 meseca.', 'Nefrotski: > 3,5 g/dan, albumin < 30, edemi, LDL ↑, tromboze (antitrombin ↓), α2 ↑ na elektroforezi.', 'Nefritički: dismorfni Er + Er cilindri, hipertenzija, pad GFR; komplement, ANA, ANCA, anti-GBM.', 'Urin se tumači prema situaciji: FeNa < 1 % / FeUrea < 35 % = prerenalno; Cl u urinu za alkalozu; K/kreat. za hipokalemiju; osmolalnost za ADH.', 'Kamenci: analiza kamena + 24-h urin (volumen, Ca, oksalat, citrat, urat, pH) + Ca/PTH u krvi.'] },
  ],
  test: [
    { q: 'UPCR 250 mg/mmol odgovara dnevnom gubitku od oko:', o: ['2,5 g', '250 mg', '25 g', '0,25 g'], e: 'mg/mmol × 0,01 ≈ g/dan.' },
    { q: 'Zašto je nefrotski sindrom protrombotičan?', o: ['Gubi se antitrombin, a rastu fibrinogen i faktori V i VIII', 'Zbog trombocitopenije', 'Zbog visokog albumina', 'Zbog manjka vitamina K'], e: 'Mali proteini se gube, veliki se pojačano stvaraju.' },
    { q: 'Na diureticima, za procenu prerenalnog stanja koristi se:', o: ['FeUrea', 'FeNa', 'Na u urinu', 'Specifična težina'], e: 'Diuretici povećavaju FeNa.' },
    { q: 'Eritrocitni cilindri, hipertenzija i nizak C3 dve nedelje posle angine:', o: ['Postinfektivni glomerulonefritis', 'Nefrotski sindrom', 'ATN', 'Kamen'], e: 'Nefritički sindrom sa potrošnjom komplementa.' },
    { q: 'Nizak citrat u 24-h urinu doprinosi:', o: ['Kalcijumskim kamencima', 'Hipokalcemiji', 'Nefrotskom sindromu', 'Ketozi'], e: 'Citrat vezuje kalcijum i koči kristalizaciju.' },
    { q: 'Urinski anjonski procep negativan kod acidoze sa normalnim AP:', o: ['Bubreg izbacuje NH₄⁺ – gubitak bikarbonata je verovatno kroz creva (proliv)', 'Distalna RTA', 'DKA', 'Laboratorijska greška'], e: 'NH₄⁺ nosi hlorid; više Cl nego Na + K znači dobru amonijagenezu.' },
    { q: 'Na elektroforezi kod nefrotskog sindroma najviše raste:', o: ['α2 frakcija', 'γ frakcija', 'Albumin', 'β2 frakcija uvek'], e: 'α2-makroglobulin je prevelik da bi se izgubio, a jetra ga pravi više.' },
  ],
});

/* ================= 4. VEŽBAONICA ================= */
const UQ = (h, rows, q, o, e) => ({ k: 'q', h, q: UT(rows) + q, o, e });
addLesson({
  id: 'l_urvez', m: 'urin', ic: '🧩', min: 24,
  t: 'Vežbaonica: analiza urina',
  d: '14 nalaza traka + sediment + biohemija – od preanalitike do glomerulske bolesti, sa slikama vidnih polja',
  uvod: 'Za svaki nalaz koristi isti red: <b>1)</b> da li je uzorak verodostojan (stajanje, kontaminacija, razblaženje, lekovi)? <b>2)</b> da li se traka i sediment slažu – i ako ne, zašto? <b>3)</b> gde je problem: glomerul, tubul, donji mokraćni putevi ili van bubrega?',
  pre: ['l_urtr', 'l_ursed', 'l_urprot'],
  cilj: ['brzo uočiš nesklad trake i sedimenta', 'lokalizuješ problem u nefronu', 'prepoznaš interferencije i preanalitičke greške'],
  rel: ['l_urtr', 'l_ursed', 'l_urprot'],
  steps: [
    UQ('Nalaz 1', [['Spec. težina', '1,012'], ['pH', '8,5'], ['Glukoza', 'negativna'], ['Nitrit', '+'], ['Sediment', 'malo raspadnutih ćelija, amorfni fosfati']], 'Uzorak donet od kuće, stajao preko noći na toplom. Tumačenje?', ['Nepouzdan uzorak – stajanje (alkalizacija, raspad ćelija, umnožavanje bakterija); ponoviti sveže', 'Infekcija sa bubrežnim kamencem', 'Distalna RTA', 'Normalan nalaz'], 'pH 8,5 u svežem urinu je skoro nemoguć. Stajanje lažno povisuje pH i nitrit, a smanjuje glukozu i ćelije.'),
    UQ('Nalaz 2', [['Krv', '+++ (difuzno)'], ['Sediment: Er', '0–2/vp'], ['Plazma', 'ružičasta'], ['Haptoglobin', '< 0,1 g/L'], ['LDH', '1800 U/L']], 'Tumačenje?', ['Hemoglobinurija – intravaskularna hemoliza', 'Mioglobinurija', 'Vitamin C', 'Glomerulonefritis'], 'Ružičasta plazma (hemoglobin je vezan za haptoglobin dok ga ima, pa se sporo uklanja), nemerljiv haptoglobin i visok LDH. Kod mioglobina plazma je bistra, a CK visok.'),
    VQ('Nalaz 3', SEDF([['pl', 70, 55, 10], ['pl', 210, 60, -20], ['pl', 140, 125, 30], ['leu', 260, 135], ['er', 40, 135]]), 'Žena 28 godina, sediment na slici, traka: leukociti +, krv +. Šta je prvi korak?', ['Ponoviti pravilno uzet uzorak (srednji mlaz posle pranja) – mnogo pločastih ćelija znači kontaminaciju', 'Zaključiti da je upala bešike', 'Ispitati glomerulonefritis', 'Biopsija bubrega'], 'Pločasti epitel potiče iz uretre/vagine. Uzorak je kontaminiran i leukociti i eritrociti mogu biti iz tog izvora.'),
    UQ('Nalaz 4', [['Glukoza (urin)', '++++'], ['Glukoza (krv)', '6,2 mmol/L'], ['HbA1c', '6,8 %'], ['Ketoni', 'negativni'], ['Lek', 'dapagliflozin']], 'Tumačenje?', ['Očekivan efekat SGLT2 inhibitora', 'Loše regulisan dijabetes', 'Fanconijev sindrom', 'Lažno pozitivna glukoza'], 'Lek blokira povraćaj glukoze u proksimalnom tubulu. Na SGLT2 inhibitorima treba pratiti ketone u krvi kod bolesti/gladovanja – moguća euglikemijska ketoacidoza.'),
    UQ('Nalaz 5', [['Glukoza (urin)', '++'], ['Glukoza (krv)', '5,1 mmol/L'], ['Fosfat (krv)', '0,52 mmol/L ↓'], ['HCO₃⁻ (krv)', '17 mmol/L ↓'], ['Urat (krv)', '95 µmol/L ↓'], ['Protein/albumin u urinu', 'UPCR >> UACR']], 'Muškarac 64 godine, bolovi u kostima. Tumačenje?', ['Fanconijev sindrom (proksimalni tubul) – misliti na mijelom (laki lanci) ili lekove', 'Dijabetes', 'Distalna RTA', 'Hiperparatireoidizam'], 'Proksimalni tubul gubi glukozu, fosfat, bikarbonat, urat i male proteine. Kod odraslih: laki lanci (mijelom), tenofovir, ifosfamid, teški metali. Hipofosfatemija → osteomalacija (bol u kostima).'),
    VQ('Nalaz 6', SEDF([['erc', 90, 50, -6], ['dis', 210, 40], ['dis', 250, 120], ['dis', 50, 130], ['dis', 160, 140], ['dis', 150, 30], ['er', 230, 80]]), 'Muškarac 60 godina, nedelju dana kašlje krv, kreatinin 95 → 340 µmol/L za 10 dana. Sediment na slici. Najhitnija analiza?', ['ANCA i anti-GBM – brzo progresivni glomerulonefritis sa plućnim krvarenjem', 'UACR za 3 meseca', 'Ultrazvuk prostate', 'Kultura urina'], 'Plućno-bubrežni sindrom: ANCA vaskulitis ili anti-GBM bolest. Svaki dan kašnjenja znači gubitak nefrona; terapija se često počinje pre biopsije.'),
    UQ('Nalaz 7', [['Proteini (traka)', 'negativni'], ['UPCR', '310 mg/mmol'], ['UACR', '15 mg/mmol'], ['Ca (krv)', '2,9 mmol/L ↑'], ['Kreatinin', '210 µmol/L ↑']], 'Tumačenje?', ['Prelivna proteinurija lakim lancima (mijelom) – slobodni laki lanci i imunofiksacija', 'Normalan nalaz – traka je negativna', 'Nefrotski sindrom', 'Dijabetesna nefropatija'], 'Traka ne vidi lake lance; UPCR mnogo veći od UACR. Laki lanci se talože u distalnom tubulu sa uromodulinom (cast nefropatija).'),
    UQ('Nalaz 8', [['Ketoni (traka)', '+'], ['BHB (krv)', '5,8 mmol/L ↑'], ['Glukoza (krv)', '7,1 mmol/L'], ['pH', '7,22'], ['Anamneza', 'alkoholičar, ne jede danima, povraća']], 'Tumačenje?', ['Alkoholna ketoacidoza – traka potcenjuje jer dominira BHB', 'Blaga ketoza bez značaja', 'DKA', 'Laktatna acidoza'], 'Alkohol pomera redoks stanje (NADH) ka BHB. Leči se glukozom, tečnošću i tiaminom – ne insulinom kao glavnom terapijom.'),
    UQ('Nalaz 9', [['Bilirubin (urin)', '+++'], ['Urobilinogen', 'negativan'], ['ALP', '640 U/L ↑'], ['GGT', '820 U/L ↑'], ['Stolica', 'svetla']], 'Tumačenje?', ['Potpuna opstrukcija žučnih puteva', 'Hemoliza', 'Gilbert', 'Akutni virusni hepatitis u ranoj fazi'], 'Konjugovani bilirubin prelazi u urin, a pošto žuč ne stiže u crevo, nema urobilinogena; svetla stolica. Bezbolna žutica kod starije osobe → tumor glave pankreasa.'),
    UQ('Nalaz 10', [['Krv (traka)', '+'], ['Sediment: Er', '25/vp, izomorfni'], ['Proteini', 'negativni'], ['Cilindri', 'nema'], ['Anamneza', 'muškarac 67 g., pušač, epizode crvene mokraće sa ugrušcima, bez bola']], 'Sledeći korak?', ['Urološka obrada (cistoskopija, CT urografija) – sumnja na tumor urotela', 'Biopsija bubrega', 'ANCA', 'Ponoviti za godinu dana'], 'Izomorfni eritrociti, bez proteinurije i cilindara, ugrušci – donji urinarni trakt. Pušenje je glavni faktor rizika karcinoma bešike.'),
    UQ('Nalaz 11', [['pH (urin)', '6,9'], ['HCO₃⁻ (krv)', '16 mmol/L'], ['AP', '10 (normalan)'], ['K', '2,8 mmol/L ↓'], ['Urinski anjonski procep', 'pozitivan'], ['UZ', 'nefrokalcinoza']], 'Žena 40 godina sa suvim očima i ustima. Tumačenje?', ['Distalna renalna tubulska acidoza (Sjögrenov sindrom)', 'Proliv', 'Proksimalna RTA', 'DKA'], 'Bubreg ne može da zakiseli urin ni da izbaci NH₄⁺ (pozitivan urinski AP). Alkalan urin i hiperkalciurija + nizak citrat → nefrokalcinoza i kamenci.'),
    VQ('Nalaz 12', SEDF([['oval', 70, 55], ['fatc', 200, 50, 12], ['chol', 230, 125, 20], ['hy', 90, 130, -8], ['oval', 150, 105]]), 'Dečak 5 godina, otoci oko očiju i nogu, traka: proteini ++++. Sediment na slici. Tumačenje?', ['Lipidurija nefrotskog sindroma (masna telašca, masni cilindri, holesterol) – kod dece najčešće bolest minimalnih promena', 'Glomerulonefritis', 'ATN', 'Kontaminacija'], 'Masna telašca su tubulske ćelije koje su resorbovale lipoproteine iz filtrata. Bolest minimalnih promena dobro reaguje na kortikosteroide.'),
    UQ('Nalaz 13', [['Spec. težina', '1,003'], ['Osmolalnost urina', '90 mOsm/kg'], ['Na (krv)', '149 mmol/L ↑'], ['Volumen', '7 L/dan'], ['Lek', 'litijum 12 godina']], 'Tumačenje?', ['Nefrogeni diabetes insipidus od litijuma', 'Psihogena polidipsija', 'SIADH', 'Osmotska diureza'], 'Razblažen urin uz visok natrijum = bubreg ne čuva vodu. Kod polidipsije Na bi bio nizak-normalan.'),
    VQ('Nalaz 14', SEDF([['lek', 70, 50, 15], ['lek', 210, 110, -25], ['lek', 140, 80, 60], ['lek', 240, 45, 5], ['lek', 70, 130, -40]]), 'Pacijent na visokim dozama intravenskog aciklovira, 3. dan kreatinin raste. Sediment na slici. Tumačenje?', ['Kristalna nefropatija od leka – igličasti kristali začepljuju tubule; hidratacija, korekcija doze', 'Cistinurija', 'Urična kiselina', 'Normalan nalaz'], 'Aciklovir je slabo rastvorljiv u urinu; pri brzoj infuziji i dehidrataciji taloži se u tubulima. Slično: sulfonamidi, metotreksat, indinavir.'),
    { k: 'sum', pts: ['Prvo uzorak: stajanje (pH ↑, nitrit ↑, ćelije ↓), pločasti epitel = kontaminacija, razblaženje.', 'Nesklad trake i sedimenta ima objašnjenje: hem bez Er (Hb, mioglobin, liza), protein na traci − uz UPCR ↑ (laki lanci), vitamin C.', 'Glomerul: dismorfni Er, Er cilindri, albuminurija. Tubul: glukoza/fosfat/HCO₃⁻ u urinu, mali proteini, tubulske ćelije. Donji trakt: izomorfni Er, ugrušci.', 'Lekovi menjaju sve: SGLT2 (glukozurija), litijum (DI), aciklovir (kristali), IPP (intersticijski nefritis).'] },
  ],
  test: [
    { q: 'Mnogo pločastih ćelija u sedimentu znači:', o: ['Kontaminaciju uzorka', 'ATN', 'Nefrotski sindrom', 'Tumor bešike'], e: 'Ćelije iz uretre i vagine.' },
    { q: 'Glukozurija + hipofosfatemija + acidoza sa normalnim AP:', o: ['Fanconijev sindrom', 'Dijabetes', 'Distalna RTA', 'Hiperparatireoidizam'], e: 'Proksimalni tubul.' },
    { q: 'Traka negativna za proteine, UPCR visok:', o: ['Laki lanci ili tubulski proteini', 'Greška UPCR', 'Mikroalbuminurija', 'Nefrotski sindrom'], e: 'Traka vidi albumin.' },
    { q: 'Ružičasta plazma i hem na traci bez Er:', o: ['Hemoglobinurija', 'Mioglobinurija', 'Hematurija iz bešike', 'Bilirubinurija'], e: 'Mioglobin ne boji plazmu.' },
    { q: 'Igličasti kristali posle IV aciklovira i porast kreatinina:', o: ['Kristalna nefropatija', 'Cistinurija', 'Urati od hlađenja', 'Kontaminacija'], e: 'Lek se taloži u tubulima.' },
    { q: 'Masna telašca i masni cilindri:', o: ['Nefrotski sindrom', 'Nefritički sindrom', 'ATN', 'Pijelonefritis'], e: 'Lipidurija.' },
  ],
});

/* veze iz postojećih lekcija ka novom modulu */
(function () {
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); if (l.rel) to.forEach((t) => { if (!l.rel.includes(t)) l.rel.push(t); }); };
  add('l_bub', ['l_urtr', 'l_ursed', 'l_urprot']);
  add('l_bili', ['l_urtr']);
})();
