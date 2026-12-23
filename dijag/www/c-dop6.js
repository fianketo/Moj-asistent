/* Dopune 6: srčani markeri i lipidi – kinetika, algoritmi, zamke troponina, NT-proBNP; LDL-receptor, lekovi, Lp(a), apoB */
'use strict';

/* ---------- Srčani markeri ---------- */
const F_TNK = LINE({ xmax: 10, ymax: 118, ymin: 0, xt: [0, 1, 2, 4, 6, 8, 10], yt: [25, 50, 75, 100], xl: 'dani od početka bola', yl: '% maksimuma', al: 'Kinetika srčanih markera',
  s: [{ p: [[0, 0], [0.1, 40], [0.25, 100], [0.5, 60], [1, 15], [1.5, 4], [2, 0]], c: 'd', l: 'mioglobin', lx: 0.45, ly: 104, la: 'start' },
    { p: [[0, 0], [0.25, 30], [0.75, 100], [1.5, 55], [2, 25], [3, 5], [4, 0]], c: 'c', l: 'CK-MB', lx: 2.1, ly: 40, la: 'start' },
    { p: [[0, 0], [0.12, 25], [0.5, 70], [1, 100], [2, 85], [4, 60], [6, 38], [8, 22], [10, 12]], c: 'b', l: 'troponin (7–14 dana)', lx: 4.2, ly: 72, la: 'start' }] });
const SVG_TALG = `<svg viewBox="0 0 330 250" role="img" aria-label="Algoritam 0/1 h hs-troponina">${MK('mta')}
<rect x="95" y="6" width="140" height="40" rx="10" class="bxW"/><text x="165" y="24" text-anchor="middle" class="b">hs-troponin 0 h</text><text x="165" y="39" text-anchor="middle" class="sm">(bol > 3 h ranije?)</text>
<rect x="6" y="76" width="100" height="58" rx="10" class="bxA"/><text x="56" y="96" text-anchor="middle" class="sm b">vrlo nizak 0 h</text><text x="56" y="110" text-anchor="middle" class="sm">ili nizak + mala</text><text x="56" y="124" text-anchor="middle" class="sm">promena za 1 h</text>
<rect x="115" y="76" width="100" height="58" rx="10" class="bx"/><text x="165" y="96" text-anchor="middle" class="sm b">između</text><text x="165" y="110" text-anchor="middle" class="sm">(„zona</text><text x="165" y="124" text-anchor="middle" class="sm">posmatranja”)</text>
<rect x="224" y="76" width="100" height="58" rx="10" class="bxB"/><text x="274" y="96" text-anchor="middle" class="sm b">visok 0 h ili</text><text x="274" y="110" text-anchor="middle" class="sm">velika promena</text><text x="274" y="124" text-anchor="middle" class="sm">za 1 h</text>
<path d="M130 46L60 74" class="ln" marker-end="url(#mta)"/><path d="M165 46V74" class="ln" marker-end="url(#mta)"/><path d="M200 46L270 74" class="ln" marker-end="url(#mta)"/>
<rect x="6" y="156" width="100" height="40" rx="10" class="bxA"/><text x="56" y="174" text-anchor="middle" class="sm b">ISKLJUČI</text><text x="56" y="188" text-anchor="middle" class="sm">infarkt (NPV &gt; 99 %)</text>
<rect x="115" y="156" width="100" height="40" rx="10" class="bx"/><text x="165" y="174" text-anchor="middle" class="sm b">3. merenje (3 h)</text><text x="165" y="188" text-anchor="middle" class="sm">+ ehokardiografija</text>
<rect x="224" y="156" width="100" height="40" rx="10" class="bxB"/><text x="274" y="174" text-anchor="middle" class="sm b">POTVRDI</text><text x="274" y="188" text-anchor="middle" class="sm">(+ klinika, EKG)</text>
<path d="M56 134V154M165 134V154M274 134V154" class="ln"/>
<text x="165" y="222" text-anchor="middle" class="sm">Granice su specifične za svaki test (hs-TnT, hs-TnI različitih</text><text x="165" y="237" text-anchor="middle" class="sm">proizvođača) – brojevi se ne prenose sa jedne metode na drugu.</text></svg>`;
dop('l_srce', [
  { k: 't', h: 'Kinetika: ko se pojavi prvi, ko ostaje najduže', b: [
    ['<b>Mioglobin</b> – mali protein, izlazi za 1–2 h, nestaje za dan; nije specifičan za srce, danas se praktično ne koristi.', '<b>CK-MB</b> – raste za 3–6 h, vrh ~24 h, normalizuje se za 2–3 dana; ranije korišćen za <b>reinfarkt</b> (brzo se vraća na normalu).', '<b>Troponin</b> – u ćeliji postoji slobodan (citoplazmatski, brzo izlazi) i vezan za kontraktilni aparat (izlazi sporo, kako se aparat razgrađuje). Zato hs-troponin raste već za 1–3 h, a ostaje povišen <b>7–14 dana</b>. Za reinfarkt se traži novi porast > 20 % u odnosu na prethodnu vrednost.'],
    'Brzina porasta je važnija od visine: stabilno povišen troponin (bez promene) ukazuje na hronično oštećenje (HBB, srčana insuficijencija), a rastući – na akutno.'],
    v: F_TNK,
    key: 'Troponin: rani porast (1–3 h), dug „rep” (do 2 nedelje). Delta pravi razliku između akutnog i hroničnog.' },
  { k: 't', h: 'Algoritam 0/1 h', b: [
    'Visoko osetljivi testovi omogućavaju odluku za 1–2 h. Princip je isti kod svih proizvođača, ali su <b>granične vrednosti specifične za test</b>:',
    ['<b>Isključenje</b>: vrlo nizak troponin na prijemu (ako je bol počeo > 3 h ranije) ili nizak troponin i minimalna promena za 1 h → infarkt praktično isključen; ostaju drugi uzroci bola.', '<b>Potvrda</b>: visok troponin na prijemu ili velika promena za 1 h → verovatan infarkt (uz kliniku i EKG).', '<b>Posmatranje</b>: sve između – treće merenje posle 3 h, ehokardiografija.'],
    'Zamke: vrlo rani dolazak (< 1 h od bola – troponin još nije stigao da poraste), HBB (viši bazalni nivo – granice za isključenje i dalje važe, ali je manje pacijenata u zoni „isključi”), starost (viši nivoi).'],
    v: SVG_TALG },
  { k: 't', h: 'Kada troponin „laže”', b: [
    ['<b>Makrotroponin</b> – troponin vezan za autoantitelo, sporo se uklanja → stalno povišen troponin I bez bolesti srca (PEG test, poređenje sa troponinom T).', '<b>Heterofilna antitela, reumatoidni faktor</b> → lažno visok troponin, obično samo na jednoj platformi.', '<b>Troponin T i skeletni mišić</b>: kod hroničnih bolesti mišića (miozitis, mišićne distrofije) i rabdomiolize hs-TnT može biti povišen bez srčanog oštećenja (reekspresija u oštećenim mišićnim vlaknima); <b>troponin I</b> to ne pokazuje – kod sumnje koristi TnI.', '<b>Hemoliza</b> – kod nekih testova lažno snižava troponin T.', '<b>Biotin</b> u visokim dozama – lažno nizak kod pojedinih streptavidin testova (opasno: propušten infarkt).'],
    'Pravilo: nalaz koji se ne uklapa u kliniku i ne menja se u serijskim merenjima → proveri metodu (drugi troponin, razblaženje, PEG).'],
    key: 'Stalno visok TnI bez kliničke slike → makrotroponin. Visok TnT kod mišićne bolesti → proveri TnI.' },
  { k: 't', h: 'NT-proBNP: kako ga čitati', b: [
    'Kada se srčani mišić rasteže (pritisak ili volumen), ćelije prave proBNP koji se deli na aktivni <b>BNP</b> (širi krvne sudove, izbacuje so) i neaktivni <b>NT-proBNP</b> (duži poluživot, stabilniji).',
    ['<b>Akutna dispneja</b> – srčana insuficijencija malo verovatna ako je NT-proBNP < 300 ng/L (BNP < 100). Granice za potvrdu rastu sa godinama: ~450 (< 50 god.), ~900 (50–75), ~1800 (> 75).', '<b>Hronični simptomi</b> (ambulanta) – niža granica: NT-proBNP < 125 ng/L čini srčanu insuficijenciju malo verovatnom.', '<b>Viši bez srčane insuficijencije</b>: starost, bubrežna insuficijencija (NT-proBNP se izlučuje bubregom), atrijalna fibrilacija, plućna embolija i plućna hipertenzija (desno srce), sepsa, anemija, hipertireoza.', '<b>Niži nego što bi trebalo</b>: <b>gojaznost</b> (masno tkivo ima receptore koji razgrađuju natriuretske peptide – kod BMI > 35 granicu smanjiti za ~50 %), konstriktivni perikarditis, akutni plućni edem u prvih sat vremena.', '<b>Sakubitril/valsartan</b> koči neprilizin koji razgrađuje BNP → BNP raste kao efekat leka; NT-proBNP nije supstrat neprilizina i ostaje pouzdan za praćenje.'] ],
    key: 'NT-proBNP: < 300 akutno / < 125 hronično isključuje. Gojaznost snižava, bubreg i godine podižu. Na sakubitrilu prati NT-proBNP, ne BNP.' },
  { k: 'case', h: 'Slučaj: troponin posle prehlade', b: 'Mladić 24 godine, nedelju dana posle febrilne virusne infekcije bol u grudima koji se pojačava pri disanju i ležanju. EKG: difuzne ST elevacije.',
    lab: [['hs-TnT 0 h', '210', 'ng/L', '< 14', 'h'], ['hs-TnT 3 h', '245', 'ng/L', '< 14', 'h'], ['CRP', '48', 'mg/L', '< 5', 'h'], ['NT-proBNP', '380', 'ng/L', '< 125', 'h'], ['CK', '420', 'U/L', '< 190', 'h']],
    qs: [
      { q: 'Najverovatnije?', o: ['Miokarditis (perimiokarditis) – virusna upala srčanog mišića', 'Infarkt zbog ateroskleroze', 'Makrotroponin', 'Plućna embolija'], e: 'Mlada osoba, prethodna infekcija, pleuritični bol, difuzne promene na EKG-u, povišeni troponin i CRP. Potvrda: magnetna rezonanca srca. Troponin pokazuje oštećenje miocita, ne njegov uzrok.' },
      { q: 'Zašto je ovo „infarkt” u laboratorijskom, a ne u kliničkom smislu?', o: ['Troponin je dokaz akutnog oštećenja miokarda; infarkt zahteva i ishemiju kao uzrok', 'Troponin dokazuje aterosklerozu', 'Ovo jeste infarkt tip 1', 'Troponin je lažno pozitivan'], e: 'Univerzalna definicija: oštećenje miokarda = troponin > 99. percentila; akutni infarkt = akutno oštećenje + klinički dokaz ishemije.' },
    ] },
], 'Slučaj: maratonac');

/* ---------- Lipidi ---------- */
const SVG_LDLR = `<svg viewBox="0 0 330 250" role="img" aria-label="LDL-receptor i lekovi">${MK('mld')}
<rect x="6" y="40" width="200" height="200" rx="16" class="bx"/><text x="16" y="60" class="b">Hepatocit</text>
<rect x="30" y="74" width="120" height="44" rx="10" class="bxW"/><text x="90" y="92" text-anchor="middle" class="sm b">sinteza holesterola</text><text x="90" y="107" text-anchor="middle" class="sm">HMG-CoA reduktaza</text>
<text x="160" y="92" class="tB">⊣ statin</text>
<rect x="16" y="140" width="164" height="40" rx="10" class="bxA"/><text x="98" y="158" text-anchor="middle" class="sm b">manje holesterola u ćeliji</text><text x="98" y="172" text-anchor="middle" class="sm">→ više LDL-receptora</text>
<path d="M90 118V138" class="lnA" marker-end="url(#mld)"/>
<rect x="196" y="140" width="20" height="40" rx="4" class="bxA"/><text x="222" y="146" class="sm b">LDL-R vuče LDL</text>
<circle cx="300" cy="160" r="14" class="bxW"/><text x="300" y="164" text-anchor="middle" class="sm b">LDL</text><path d="M284 160H220" class="lnA" marker-end="url(#mld)"/>
<rect x="216" y="196" width="108" height="44" rx="10" class="bxB"/><text x="270" y="214" text-anchor="middle" class="sm b">PCSK9</text><text x="270" y="229" text-anchor="middle" class="sm">razgrađuje receptor</text>
<text x="222" y="128" class="tB">⊣ PCSK9-inhib.</text>
<rect x="30" y="198" width="160" height="36" rx="10" class="bx"/><text x="110" y="214" text-anchor="middle" class="sm b">ezetimib ⊣ upijanje</text><text x="110" y="228" text-anchor="middle" class="sm">holesterola u crevu (NPC1L1)</text>
<text x="10" y="16" class="sm">Sve terapije LDL-a rade isto:</text><text x="10" y="31" class="sm">više receptora → manje LDL-a u krvi.</text></svg>`;
dop('l_lip', [
  { k: 't', h: 'LDL-receptor: ključ terapije', b: [
    'Jetra određuje nivo LDL-a u krvi brojem <b>LDL-receptora</b> na svojoj površini. Kada ćelija ima malo holesterola, pravi više receptora i „usisava” LDL iz krvi; kada ima mnogo – smanjuje ih.',
    ['<b>Statini</b> koče HMG-CoA reduktazu → manje sopstvenog holesterola → više receptora → LDL pada <b>30–50 %</b> (visoke doze atorvastatina/rosuvastatina ≥ 50 %). Svako udvostručenje doze daje samo ~6 % dodatnog pada.', '<b>Ezetimib</b> smanjuje upijanje holesterola u crevu → dodatnih ~20–25 %.', '<b>PCSK9-inhibitori</b> (antitela, siRNK) sprečavaju razgradnju receptora → dodatnih ~50–60 %.', 'Kod <b>homozigotne FH</b> receptora skoro nema – statini malo pomažu (nemaju šta da pojačaju).'],
    'Efekat se proverava posle <b>4–12 nedelja</b>. Ako je pad mnogo manji od očekivanog: nepridržavanje, interakcije, hipotireoza (manje receptora – zato se kod visokog LDL-a uvek meri TSH), nefrotski sindrom.'],
    v: SVG_LDLR,
    key: 'Više receptora = manje LDL. Statin 30–50 %, ezetimib +20 %, PCSK9i +50–60 %.' },
  { k: 't', h: 'Statini i laboratorija', b: [
    ['<b>CK</b>: meriti pre početka (posebno kod rizika: starost, hipotireoza, HBB, interakcije, intenzivan napor). Bol u mišićima je čest, prava miopatija retka. CK < 4× gornje granice uz podnošljive simptome – lek se obično nastavlja; > 10× – prekid (rizik rabdomiolize).', '<b>ALT</b>: pre početka i po indikaciji; blag porast (< 3×) nije razlog za prekid. Masna jetra nije kontraindikacija – naprotiv.', '<b>Glukoza/HbA1c</b>: statini malo povećavaju rizik dijabetesa kod predisponiranih, ali korist za srce je mnogo veća.', 'Neuobičajen, progresivan porast CK i slabost uprkos prekidu → imunska nekrotizirajuća miopatija (antitela na HMG-CoA reduktazu) – retka, ali važna.'],
    'Interakcije koje podižu nivo statina (i rizik miopatije): makrolidi, azolni antimikotici, ciklosporin, amjodaron, verapamil, sok od grejpfruta (simvastatin, atorvastatin).'] },
  { k: 't', h: 'Lp(a): genetski faktor rizika koji LDL ne pokazuje', b: [
    'Lp(a) je LDL čestica na koju je vezan dodatni protein <b>apolipoprotein(a)</b>. Apo(a) liči na plazminogen – pa Lp(a) istovremeno nosi holesterol u zid krvnog suda, podstiče upalu (oksidisani fosfolipidi) i koči razgradnju ugruška.',
    ['Nivo je <b>~90 % genetski</b>, malo se menja tokom života i ne zavisi od ishrane. Meri se <b>bar jednom u životu</b> svakoj odrasloj osobi (posebno: rana ateroskleroza u porodici, FH, aortna stenoza).', 'Rizik raste iznad ~<b>50 mg/dL</b> (≈ <b>105–125 nmol/L</b>); vrlo visok > 180 mg/dL (~430 nmol/L) nosi rizik kao FH. Poželjne su jedinice nmol/L (broj čestica); pretvaranje mg/dL ↔ nmol/L je samo približno jer apo(a) ima različite veličine.', 'Standardni „LDL holesterol” <b>sadrži</b> holesterol Lp(a) (~30 % mase Lp(a)) – kod veoma visokog Lp(a) LDL izgleda viši i slabije pada na statinima.', 'Statini ne snižavaju Lp(a) (mogu ga blago podići); PCSK9-inhibitori ga snižavaju ~25 %; novi lekovi ciljaju direktno njegovu sintezu.'] ],
    key: 'Lp(a) jednom u životu. Visok Lp(a) = veći rizik pri istom LDL-u → agresivnije snižavanje LDL-a.' },
  { k: 'case', h: 'Slučaj: infarkt sa 42 godine i „dobrim” LDL-om', b: 'Muškarac 42 godine, infarkt. Ne puši, nije gojazan, otac imao infarkt sa 48.',
    lab: [['LDL', '3,1', 'mmol/L', '< 3,0', 'h'], ['HDL', '1,2', 'mmol/L', '> 1,0', ''], ['Trigliceridi', '1,3', 'mmol/L', '< 1,7', ''], ['Lp(a)', '240', 'nmol/L', '< 75', 'h'], ['apoB', '1,15', 'g/L', '< 1,0', 'h'], ['HbA1c', '5,4', '%', '< 5,7', '']],
    qs: [
      { q: 'Šta najviše objašnjava rani infarkt?', o: ['Visok Lp(a) – nasledni faktor rizika koji se ne vidi u standardnom lipidnom statusu', 'Blago povišen LDL', 'Dijabetes', 'Nizak HDL'], e: 'Lp(a) 240 nmol/L skoro trostruko povećava rizik. Porodična anamneza odgovara (autozomno dominantno nasleđivanje).' },
      { q: 'Šta dalje?', o: ['Intenzivno snižavanje LDL-a (cilj < 1,4 mmol/L), i izmeriti Lp(a) srodnicima prvog reda', 'Lečiti samo kad LDL bude > 5', 'Niacin', 'Ništa – Lp(a) se ne leči'], e: 'Dok specifični lekovi za Lp(a) ne postanu dostupni, smanjuje se ukupni rizik – pre svega LDL. Kaskadni skrining porodice otkriva srodnike sa istim rizikom.' },
    ] },
  { k: 'tf', h: 'Proveri', items: [
    ['Udvostručenje doze statina udvostručuje pad LDL-a.', false, 'Svako udvostručenje dodaje samo oko 6 % – zato se radije dodaje ezetimib.'],
    ['Kod hipotireoze LDL raste jer jetra ima manje LDL-receptora.', true, 'Tireoidni hormoni pojačavaju ekspresiju receptora; zato se pre uvođenja statina proverava TSH.'],
    ['Lp(a) se snižava dijetom.', false, 'Određen je genetski; ishrana ga skoro ne menja.'],
    ['CK 2× iznad gornje granice uz blagi bol u mišićima zahteva obavezan prekid statina.', false, 'Do ~4× uz podnošljive simptome terapija se obično nastavlja ili prilagođava; prekid kod > 10× ili teških simptoma.'],
  ] },
], 'Slučaj: mladić sa kvržicama na tetivama');
