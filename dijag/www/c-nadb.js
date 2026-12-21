/* Lekcije 5–7: nadbubrežna žlezda */
'use strict';
const SVG_NADB = `<svg viewBox="0 0 320 250" role="img" aria-label="Slojevi nadbubrežne žlezde i njihovi hormoni">
<rect x="10" y="10" width="300" height="230" rx="18" class="bx"/>
<rect x="24" y="22" width="272" height="44" rx="12" class="bxW"/><text x="36" y="41" class="b">Zona glomerulosa</text><text x="36" y="57" class="sm">aldosteron · kontrola: renin-angiotenzin, K⁺</text>
<rect x="24" y="72" width="272" height="50" rx="12" class="bxA"/><text x="36" y="93" class="b">Zona fasciculata</text><text x="36" y="110" class="sm">kortizol · kontrola: ACTH (dnevni ritam, stres)</text>
<rect x="24" y="128" width="272" height="44" rx="12" class="bx"/><text x="36" y="147" class="b">Zona reticularis</text><text x="36" y="163" class="sm">androgeni (DHEA-S) · kontrola: ACTH</text>
<rect x="24" y="180" width="272" height="48" rx="12" class="bxB"/><text x="36" y="200" class="b">Srž (medula)</text><text x="36" y="217" class="sm">adrenalin, noradrenalin · simpatikus</text>
<text x="292" y="58" text-anchor="end" class="tA">KORA</text></svg>`;

const SVG_KORTR = `<svg viewBox="0 0 320 180" role="img" aria-label="Dnevni ritam kortizola">
<path d="M40 16V150H308" class="ln"/>
<text x="10" y="90" transform="rotate(-90 14 90)" class="sm">kortizol</text>
<path d="M40 128C70 128 80 120 100 70C110 40 118 30 128 32C150 36 170 70 200 92C230 112 260 126 308 132" class="lnA"/>
<path d="M40 70C90 62 140 66 190 64C230 62 270 66 308 64" class="lnB"/>
<text x="46" y="168" class="sm">00 h</text><text x="116" y="168" class="sm">08 h</text><text x="186" y="168" class="sm">16 h</text><text x="270" y="168" class="sm">24 h</text>
<text x="210" y="80" class="sm" style="fill:var(--accent)">zdrava osoba</text><text x="200" y="54" class="sm" style="fill:var(--bad)">Kušing: ravna kriva</text></svg>`;

addLesson({
  id: 'l_kort', m: 'endo', ic: '⚖️', min: 22,
  t: 'Kortizol i Kušingov sindrom',
  d: 'Šta kortizol radi, kako se dokazuje višak i kako se traži izvor',
  uvod: 'Kortizol je hormon stresa i preživljavanja: diže šećer, čuva pritisak, gasi upalu. Kad ga je stalno previše, telo polako „klizi” u sliku koja liči na metabolički sindrom – zato se Kušing često previdi. Naučićeš kako da ga razlikuješ i kako da ga dokažeš korak po korak.',
  pre: ['l_osa'],
  cilj: ['navedeš slojeve nadbubrega i ko kontroliše svaki', 'objasniš dejstva kortizola i povežeš ih sa nalazima (glukoza, K, KKS)', 'izabereš skrining testove za Kušing i objasniš njihovu logiku', 'razlikuješ ACTH-zavisan i ACTH-nezavisan Kušing', 'prepoznaš pseudo-Kušing i najčešći uzrok – lekove'],
  rel: ['l_adins', 'l_ir'],
  steps: [
    { k: 't', h: 'Jedna žlezda, četiri fabrike', b: [
      'Nadbubreg je zapravo dve žlezde u jednoj: <b>kora</b> (steroidi iz holesterola) i <b>srž</b> (kateholamini). Kora ima tri sloja – svaki sa svojim hormonom i <b>svojim šefom</b>:'],
      v: SVG_NADB,
      key: 'Aldosteron sluša renin i kalijum, a ne ACTH. Zato kod manjka ACTH (centralni problem) aldosteron ostaje očuvan – to je ključ za razlikovanje primarne i sekundarne adrenalne insuficijencije.' },
    { k: 't', h: 'Šta kortizol radi', b: [
      'Kortizol je glukokortikoid – ime kaže: podiže <b>glukozu</b>. Ali radi mnogo više:',
      ['<b>Metabolizam</b>: pojačava glukoneogenezu u jetri, razgrađuje proteine mišića i kože (sirovina za glukozu), smanjuje osetljivost na insulin, preraspoređuje masno tkivo ka trbuhu, licu i vratu.', '<b>Krvni sudovi</b>: povećava osetljivost na adrenalin/noradrenalin → održava pritisak. Bez kortizola – hipotenzija i šok.', '<b>Imunitet</b>: koči upalu i imunski odgovor; u krvnoj slici izaziva <b>neutrofiliju</b> (izlazak iz zida krvnih sudova), a <b>limfopeniju i eozinopeniju</b>.', '<b>Bubreg</b>: u visokoj koncentraciji „zasiti” enzim koji ga normalno gasi u bubregu (11β-HSD2) i deluje kao aldosteron → zadržava natrijum, gubi <b>kalijum</b>.', '<b>Kost i koža</b>: koči osteoblaste i stvaranje kolagena → osteoporoza, tanka koža, modrice, strije.'] ],
      key: 'Kortizol = glukoza ↑, proteini ↓, upala ↓, pritisak ↑. Svaki simptom Kušinga je preterivanje jednog od ovih dejstava.' },
    { k: 'q', h: 'Krvna slika i kortizol', q: 'Pacijent prima visoke doze prednizolona. Kakvu leukocitarnu formulu očekuješ?',
      o: ['Neutrofilija, limfopenija, eozinopenija', 'Neutropenija i limfocitoza', 'Eozinofilija', 'Bez promena'],
      e: 'Glukokortikoidi „odlepe” neutrofile od zida krvnih sudova (demarginacija) i odlažu njihovu apoptozu, a limfocite i eozinofile premeštaju u tkiva i ubrzavaju njihovu apoptozu. Leukocitoza na kortikosteroidima zato ne mora da znači infekciju. Obrnuto: <b>eozinofilija</b> kod teško bolesnog pacijenta može biti znak manjka kortizola.' },
    { k: 't', h: 'Ritam: ključ dijagnostike', b: [
      'Kortizol ima izražen dnevni ritam: vrh oko buđenja (6–8 h), najniži oko ponoći. Kod Kušingovog sindroma <b>prvo nestaje noćni pad</b> – kriva postaje ravna, a jutarnji kortizol može biti potpuno normalan.'],
      v: SVG_KORTR,
      key: 'Jedan jutarnji kortizol NIJE test za Kušing. Višak se traži kad bi kortizol trebalo da bude nizak: noću ili posle supresije.' },
    { k: 'q', q: 'Gojazna žena sa hipertenzijom i dijabetesom, sumnja na Kušing. Jutarnji kortizol 480 nmol/L (u referenci). Da li to isključuje Kušingov sindrom?',
      o: ['Ne – jutarnji kortizol je kod Kušinga često normalan; potreban je skrining test', 'Da – kortizol je u referenci', 'Da, ako je ACTH takođe normalan', 'Ne, ali dokazuje adrenalnu insuficijenciju'],
      e: 'Kod Kušinga je problem gubitak ritma i autonomija, a ne obavezno visok vrh. Zato koristimo testove koji gledaju „dno” krive.' },
    { k: 't', h: 'Tri skrining testa – i šta svaki pita', b: [
      '<table class="mini"><tr><th>Test</th><th>Logika</th><th>Zamke</th></tr><tr><td><b>1 mg deksametazona</b> u 23 h, kortizol u 8 h</td><td>Supresija: da li se osa gasi? Normalno kortizol < 50 nmol/L.</td><td>Lekovi koji ubrzavaju razgradnju deksametazona (karbamazepin, fenitoin, rifampicin) i estrogen (↑CBG) → lažno pozitivan</td></tr><tr><td><b>Kasni večernji kortizol u pljuvački</b> (oko 23 h)</td><td>Ritam: da li je noćni pad očuvan?</td><td>Smenski rad, nesanica, pušenje, krvarenje desni</td></tr><tr><td><b>Slobodni kortizol u 24-h urinu</b></td><td>Ukupna dnevna proizvodnja</td><td>Nepotpun sakupljanje, velik unos tečnosti, bubrežna insuficijencija</td></tr></table>',
      'Preporuka je da se urade <b>najmanje dva različita</b> testa (ili isti ponovljen) – jer svaki ima svoje lažno pozitivne rezultate.'],
      tip: 'Koncept „supresije” iz prve lekcije: deksametazon je jak glukokortikoid koji se ne meri u testu za kortizol; on gasi ACTH, pa sopstveni kortizol mora da padne – osim ako je lučenje autonomno.' },
    { k: 'q', q: 'Žena na oralnim kontraceptivima ima posle 1 mg deksametazona kortizol 95 nmol/L. Šta je najrazumnije?',
      o: ['Rezultat može biti lažno pozitivan zbog estrogena (↑CBG); bolje kortizol u pljuvački/urinu ili ponoviti 6 nedelja posle prekida', 'Dokazan Kušingov sindrom', 'Normalan nalaz', 'Odmah CT nadbubrega'],
      e: 'Estrogen povećava CBG → ukupni kortizol je viši iako je slobodni suprimiran. Pljuvačka i urin mere slobodni kortizol i nisu toliko pod uticajem CBG.' },
    { k: 't', h: 'Kušingov sindrom: uzroci', b: [
      ['<b>Egzogeni (jatrogeni)</b> – daleko najčešći: tablete, injekcije, inhalacije, kreme, intraartikularne injekcije kortikosteroida. Uvek prvo pitaj!', '<b>ACTH-zavisni (~80 % endogenih)</b>: <b>Kušingova bolest</b> (adenom hipofize koji luči ACTH, najčešće) i <b>ektopični ACTH</b> (tumori pluća – sitnoćelijski karcinom, karcinoidi, neuroendokrini tumori).', '<b>ACTH-nezavisni (~20 %)</b>: adenom ili karcinom nadbubrega, bilateralna hiperplazija.'],
      'Ime: <b>„sindrom”</b> = višak kortizola bilo kog uzroka; <b>„bolest”</b> = samo hipofizni adenom.'],
      key: 'Kad je višak kortizola dokazan, sledeći test je ACTH: nizak → nadbubreg; normalan/visok → hipofiza ili ektopični izvor.' },
    { k: 'log', h: 'Gde je izvor?', q: 'Dokazan endogeni Kušingov sindrom. ACTH je < 2 pg/mL (ref. 7–63). Kako dalje razmišljaš?',
      s: ['ACTH je suprimiran. Po pravilu smera (prva lekcija): kortizol visok, tropni hormon nizak → suprotni smerovi → izvor je u <b>periferiji</b>, odnosno u nadbubregu.',
        'Hipofiza je zdrava i „vidi” višak kortizola – zato ćuti.',
        'Sledeći korak je snimanje <b>nadbubrega</b> (CT): jednostrani adenom, karcinom ili bilateralna bolest.',
        'Da je ACTH bio normalan ili visok – izvor bi bio ACTH: tražio bih hipofizni adenom (MR), a ako je nejasno, i ektopični izvor (npr. pluća).'],
      z: 'Prvo dokaži višak (biohemija), pa odredi zavisnost od ACTH, pa tek onda snimaj. Snimanje bez biohemije pronalazi slučajne „incidentalome”, koji su vrlo česti.' },
    { k: 'tf', h: 'Ektopični ACTH', items: [
      ['Kod ektopičnog lučenja ACTH (npr. sitnoćelijski karcinom pluća) često postoji teška hipokalemija.', true, 'Vrlo visok kortizol zasiti 11β-HSD2 u bubregu i deluje kao mineralokortikoid → hipokalemija i metabolička alkaloza. Bolest napreduje brzo, pa klasični izgled Kušinga često ni ne stigne da se razvije.'],
      ['Kod ektopičnog ACTH može se javiti hiperpigmentacija.', true, 'ACTH nastaje iz istog prekursora (POMC) kao i hormon koji stimuliše melanocite; vrlo visok ACTH tamni kožu.'],
      ['Kušingova bolest i adenom nadbubrega imaju isti nivo ACTH.', false, 'Kod adenoma nadbubrega ACTH je suprimiran, kod Kušingove bolesti normalan ili umereno povišen.'],
    ] },
    { k: 't', h: 'Pseudo-Kušing i najvažniji klinički znaci', b: [
      'Mnoga stanja aktiviraju osu i daju blago pozitivne testove, a nisu tumor: <b>alkoholizam, teška depresija, teška gojaznost, nekontrolisan dijabetes, PCOS, trudnoća, akutna bolest</b>. Testovi se ponavljaju kada se stanje popravi.',
      'Koje kliničke osobine najbolje razlikuju pravi Kušing od „običnog” metaboličkog sindroma?',
      ['<b>Široke ljubičaste strije</b> (> 1 cm) – razgradnja kolagena.', '<b>Slabost proksimalnih mišića</b> – teško ustajanje iz čučnja ili sa stolice.', '<b>Laka pojava modrica</b> bez povrede, tanka koža.', '<b>Osteoporoza i prelomi</b> kod mlade osobe, nove pojave dijabetesa i hipertenzije kod mladih.'],
      'Sama gojaznost, akne ili hirzutizam su česti i nespecifični.'] },
    { k: 'q', q: 'Kod kojeg pacijenta je skrining na Kušingov sindrom najopravdaniji?',
      o: ['Muškarac 35 godina sa novim dijabetesom, hipertenzijom, širokim ljubičastim strijama i slabošću pri ustajanju', 'Gojazna žena 50 godina sa hipertenzijom', 'Muškarac 60 godina sa dijabetesom tip 2 dugo godina', 'Tinejdžerka sa aknama'],
      e: 'Kombinacija više „diskriminativnih” znakova i neobične pojave za godine (mlad čovek sa dijabetesom i hipertenzijom) diže verovatnoću. Testirati svakog gojaznog dijabetičara bi dalo mnogo lažno pozitivnih.' },
    { k: 'case', h: 'Slučaj: incidentalom nadbubrega', b: 'Muškarac 62 godine; na CT abdomena urađenom zbog kamena u bubregu slučajno je nađena promena na levom nadbubregu, 2,8 cm, niske gustine (izgleda kao benigni adenom). Ima hipertenziju i predijabetes.',
      lab: [['Kortizol posle 1 mg deksametazona', '118', 'nmol/L', '< 50', 'h'], ['ACTH', '4', 'pg/mL', '7–63', 'l'], ['K⁺', '4,0', 'mmol/L', '3,5–5,1', ''], ['Metanefrini u plazmi', 'normalni', '', '', '']],
      qs: [
        { q: 'Zašto se kod svakog incidentaloma radi deksametazonski test?', o: ['Da se otkrije autonomno lučenje kortizola koje nema jasne simptome', 'Da se dokaže maligna priroda', 'Da se proceni funkcija bubrega', 'Ne radi se rutinski'], e: 'Oko 5–30 % adrenalnih incidentaloma luči kortizol autonomno, najčešće bez klasičnog izgleda Kušinga. Pored toga se rade i metanefrini (feohromocitom), a kod hipertenzije i aldosteron/renin.' },
        { q: 'Tumačenje?', o: ['Autonomno lučenje kortizola iz adenoma (ACTH suprimiran, kortizol se ne gasi)', 'Normalan nalaz', 'Kušingova bolest hipofize', 'Adrenalna insuficijencija'], e: 'Kortizol nije pao posle deksametazona, ACTH je nizak – adenom luči kortizol nezavisno od hipofize. To doprinosi hipertenziji, poremećaju glukoze i osteoporozi.' },
        { q: 'Ako se adenom operiše, šta očekuješ posle operacije?', o: ['Prolaznu adrenalnu insuficijenciju – druga žlezda i hipofiza su dugo bile utišane', 'Odmah normalan kortizol', 'Hipertireozu', 'Hiperkalemiju zbog aldosterona'], e: 'Suprimirana osa se budi mesecima. Pacijent dobija hidrokortizon posle operacije dok se osa ne oporavi. Isti princip važi za prekid dugotrajne terapije kortikosteroidima.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Kortizol izaziva insulinsku rezistenciju i trbušnu gojaznost – zato se Kušing preklapa sa metaboličkim sindromom i PCOS-om. Druga strana iste ose je manjak kortizola.', to: ['l_adins', 'l_ir', 'l_pcos'] },
    { k: 'sum', pts: ['Kora: glomerulosa (aldosteron – renin, K), fasciculata (kortizol – ACTH), reticularis (androgeni); srž: kateholamini.', 'Kortizol: glukoza ↑, proteini ↓, upala ↓, pritisak ↑; KKS: neutrofilija, limfopenija, eozinopenija; visok kortizol → hipokalemija.', 'Kušing prvo gubi noćni pad; jutarnji kortizol nije skrining.', 'Skrining: 1 mg deksametazona, kasni večernji kortizol u pljuvački, 24-h urin – najmanje dva testa.', 'Najčešći uzrok: egzogeni kortikosteroidi. Endogeni: ACTH-zavisni (hipofiza, ektopični) ili ACTH-nezavisni (nadbubreg).', 'Redosled: dokaži višak → ACTH → snimanje.', 'Pseudo-Kušing: alkohol, depresija, gojaznost, dijabetes, estrogen (CBG).'] },
  ],
  test: [
    { q: 'Koji hormon nadbubrega NIJE pod glavnom kontrolom ACTH?', o: ['Aldosteron', 'Kortizol', 'DHEA-S', 'Androstendion'], e: 'Aldosteron kontrolišu renin-angiotenzin i kalijum.' },
    { q: 'Najčešći uzrok Kušingovog sindroma je:', o: ['Terapija kortikosteroidima', 'Adenom hipofize', 'Karcinom nadbubrega', 'Ektopični ACTH'], e: 'Uvek prvo pitaj za lekove, uključujući kreme i inhalacije.' },
    { q: 'Normalan odgovor na 1 mg deksametazona je kortizol ujutru:', o: ['< 50 nmol/L', '> 500 nmol/L', 'Isti kao pre testa', 'Dvostruko viši'], e: 'Supresija ose.' },
    { q: 'Visok kortizol i suprimiran ACTH upućuju na:', o: ['Izvor u nadbubregu', 'Adenom hipofize', 'Ektopični ACTH', 'Adisonovu bolest'], e: 'Suprotni smerovi = periferni izvor.' },
    { q: 'Zašto visok kortizol može izazvati hipokalemiju?', o: ['Zasićuje 11β-HSD2 i aktivira mineralokortikoidni receptor', 'Povećava ulazak K u ćelije preko insulina', 'Izaziva proliv', 'Smanjuje aldosteron'], e: 'Posebno izraženo kod ektopičnog ACTH.' },
    { q: 'Klinički znak koji najbolje razlikuje Kušing od obične gojaznosti:', o: ['Široke ljubičaste strije i proksimalna miopatija', 'Akne', 'Gojaznost', 'Hipertenzija'], e: 'Razgradnja kolagena i mišića.' },
    { q: 'Lažno pozitivan deksametazonski test može izazvati:', o: ['Karbamazepin (ubrzana razgradnja deksametazona)', 'Paracetamol', 'Metformin', 'Levotiroksin u normalnoj dozi'], e: 'Induktori CYP3A4 snižavaju nivo deksametazona.' },
    { q: 'Posle operacije adenoma koji luči kortizol očekuješ:', o: ['Prolaznu adrenalnu insuficijenciju', 'Hiperkortizolizam', 'Hipertireozu', 'Hiperkalcemiju'], e: 'Suprimirana osa se sporo oporavlja.' },
  ],
});

addLesson({
  id: 'l_adins', m: 'endo', ic: '🪫', min: 18,
  t: 'Adrenalna insuficijencija',
  d: 'Primarna ili centralna, elektroliti kao trag, ACTH test i adrenalna kriza',
  uvod: 'Manjak kortizola je jedno od retkih hormonskih stanja koje može da ubije za nekoliko sati – a počinje nespecifično: umor, mučnina, gubitak težine. Laboratorija često prva „šapne” dijagnozu kroz natrijum, kalijum, glukozu i eozinofile.',
  pre: ['l_kort'],
  cilj: ['razlikuješ primarnu i centralnu insuficijenciju po mehanizmu', 'objasniš zašto samo primarna daje hiperkalemiju i pigmentaciju', 'tumačiš jutarnji kortizol i ACTH (Synacthen) test', 'prepoznaš da su kortikosteroidi najčešći uzrok centralnog oblika', 'znaš šta se radi kod sumnje na adrenalnu krizu'],
  rel: ['l_aldo', 'l_kort'],
  steps: [
    { k: 't', h: 'Dva tipa, dva mehanizma', b: [
      ['<b>Primarna (Adisonova bolest)</b> – uništena je sama kora nadbubrega. Najčešći uzrok je <b>autoimuni</b> (antitela na 21-hidroksilazu); zatim tuberkuloza, metastaze, krvarenje u nadbubreg (antikoagulansi, sepsa), lekovi. Nedostaju <b>i kortizol i aldosteron</b> (i androgeni).', '<b>Centralna (sekundarna/tercijarna)</b> – nadbubreg je zdrav, ali nema ACTH: bolest hipofize, a najčešće <b>naglo prekinuta dugotrajna terapija kortikosteroidima</b> (koja je mesecima gasila osu). Nedostaje <b>samo kortizol</b>; aldosteron je očuvan jer ga kontroliše renin.'] ],
      key: 'Primarna: nema kortizola NI aldosterona. Centralna: nema kortizola, aldosteron radi.' },
    { k: 'q', h: 'Izvedi elektrolite', q: 'Koji nalaz očekuješ kod primarne, a NE kod centralne adrenalne insuficijencije?',
      o: ['Hiperkalemiju', 'Hiponatremiju', 'Hipoglikemiju', 'Umor'],
      e: 'Bez aldosterona bubreg ne izlučuje kalijum (i gubi natrijum) → <b>hiperkalemija</b>. Kod centralnog oblika aldosteron je očuvan, pa kalijuma nema u višku. <b>Hiponatremija</b> se javlja u oba oblika: manjak kortizola povećava lučenje ADH (zadržavanje vode), a kod primarnog se dodaje i gubitak natrijuma.' },
    { k: 't', h: 'Svaki nalaz ima svoj razlog', b: [
      ['<b>Hiponatremija</b> – manjak kortizola → više ADH; u primarnoj i gubitak Na bez aldosterona.', '<b>Hiperkalemija</b> – samo u primarnoj (bez aldosterona).', '<b>Hipoglikemija</b> – nema podrške glukoneogenezi; češća kod dece i kod centralnog oblika sa manjkom hormona rasta.', '<b>Eozinofilija i limfocitoza</b> – nema kortizola koji ih normalno suzbija.', '<b>Prerenalna azotemija</b> (urea ↑) – gubitak volumena i niski pritisak.', '<b>Blaga hiperkalcemija i normocitna anemija</b> – ređe.', '<b>Hiperpigmentacija</b> (koža, desni, ožiljci, nabori dlanova) – samo primarna: visok ACTH iz POMC-a nosi i stimulaciju melanocita.', 'Kod žena – gubitak dlakavosti pazuha/pubične regije (nema nadbubrežnih androgena).'],
      'Pacijenti često dobiju dijagnozu „gastroenteritis” ili „depresija”. Kombinacija <b>niskog Na, visokog K i hipotenzije</b> mora da „upali lampicu”.'],
      key: 'Na ↓ + K ↑ + hipotenzija + tamna koža = misli na Adisona.' },
    { k: 'tf', h: 'Proveri', items: [
      ['Hiperpigmentacija se javlja i kod centralne adrenalne insuficijencije.', false, 'Kod centralnog oblika ACTH je nizak, pa nema stimulacije melanocita – koža je često čak bleda.'],
      ['Eozinofilija kod pacijenta u šoku može biti trag za manjak kortizola.', true, 'Kod zdravog čoveka pod stresom kortizol raste i eozinofili padaju skoro na nulu. „Normalni” ili visoki eozinofili u šoku su sumnjivi.'],
      ['Pacijent koji je godinu dana uzimao 20 mg prednizolona i naglo ga prekinuo ima rizik od adrenalne krize.', true, 'Dugotrajna egzogena terapija suprimira CRH i ACTH; nadbubreg atrofira i ne može da odgovori. Kortikosteroidi se zato postepeno smanjuju.'],
    ] },
    { k: 't', h: 'Kako se dokazuje', b: [
      '<b>1. Jutarnji kortizol (8 h)</b> – logika iz prve lekcije: tražimo manjak, gledamo kad bi trebalo da bude najviši.',
      ['Vrlo nizak (npr. < ~100 nmol/L) → insuficijencija je vrlo verovatna.', 'Jasno visok (npr. > ~400–450 nmol/L, zavisno od metode) → insuficijencija je malo verovatna.', 'Između → potreban je dinamički test.'],
      '<b>2. ACTH (Synacthen) stimulacioni test</b> – 250 µg sintetskog ACTH, kortizol na 0, 30 i 60 min. Zdrav nadbubreg podiže kortizol iznad granice (obično oko 420–500 nmol/L, <b>granica zavisi od metode</b>).',
      '<b>3. ACTH u plazmi</b> (vadi se istovremeno sa kortizolom, u hladnu EDTA epruvetu, brzo na centrifugu): visok → primarna; nizak/normalan → centralna.',
      '<b>4. Renin i aldosteron</b> – u primarnoj renin visok, aldosteron nizak.',
      '<b>5. Uzrok</b> – antitela na 21-hidroksilazu (autoimuni), snimanje nadbubrega ili hipofize.'],
      tip: 'Kod nedavno nastale centralne insuficijencije (npr. nekoliko nedelja posle operacije hipofize) nadbubreg još nije atrofirao i može normalno da odgovori na Synacthen – test može biti lažno normalan.' },
    { k: 'q', q: 'Jutarnji kortizol 210 nmol/L, posle 250 µg Synacthena kortizol na 60 min je 290 nmol/L (granica metode ~450). ACTH 380 pg/mL. Šta je dijagnoza?',
      o: ['Primarna adrenalna insuficijencija', 'Centralna adrenalna insuficijencija', 'Normalan odgovor', 'Kušingova bolest'],
      e: 'Nadbubreg ne odgovara ni na jak spoljašnji ACTH, a sopstveni ACTH je jako visok → hipofiza „viče”, žlezda ne odgovara → <b>primarna</b>.' },
    { k: 'log', h: 'Pacijent na kortikosteroidima', q: 'Žena 58 godina, 2 godine na prednizolonu zbog reumatske bolezni, doza smanjena na 5 mg. Ujutru, 24 h posle poslednje doze, kortizol je 60 nmol/L. Da li je to Adisonova bolest?',
      s: ['Prvo: prednizolon se u nekim imunoeseja delimično meri kao kortizol, zato se uzorak uzima najmanje ~24 h posle doze (što je ovde urađeno). Deksametazon se ne meri.',
        'Dugotrajni egzogeni glukokortikoidi gase CRH i ACTH → ovo je <b>centralna</b> (tercijarna) supresija, ne bolest nadbubrega.',
        'Očekujem nizak ili nizak-normalan ACTH, normalan kalijum, nema pigmentacije.',
        'Posledica za praksu: dozu smanjivati vrlo postepeno i proveravati jutarnji kortizol dok se osa ne oporavi; u stresu (operacija, infekcija) potrebna je dodatna doza.'],
      z: 'Najčešći uzrok adrenalne insuficijencije u praksi nije Adison, već supresija ose kortikosteroidima.' },
    { k: 't', h: 'Adrenalna kriza: ne čekaj rezultat', b: [
      'Kriza nastaje kada osoba sa manjkom kortizola dobije stres (infekcija, povraćanje, operacija) ili kada se naglo prekine terapija: teška hipotenzija/šok, povraćanje, bol u stomaku, konfuzija, hipoglikemija, hiponatremija, hiperkalemija.',
      ['<b>Uzmi krv</b> za kortizol i ACTH (i elektrolite, glukozu) – ali <b>ne čekaj rezultat</b>.', '<b>Odmah hidrokortizon 100 mg i.v.</b> (ili i.m.), zatim nastavak (npr. 200 mg/24 h).', 'Nadoknada tečnosti (fiziološki rastvor, glukoza kod hipoglikemije).'],
      'Hidrokortizon u visokoj dozi ima i mineralokortikoidno dejstvo, pa u krizi nije potreban dodatni fludrokortizon.'],
      key: 'Sumnja na adrenalnu krizu = krv za kortizol/ACTH, pa odmah hidrokortizon. Kašnjenje zbog čekanja nalaza može biti fatalno.' },
    { k: 'q', q: 'Zašto se kod pacijenta sa istovremenim manjkom kortizola i hipotireozom prvo daje hidrokortizon?',
      o: ['Levotiroksin ubrzava razgradnju kortizola i može izazvati krizu', 'Hidrokortizon ubrzava apsorpciju levotiroksina', 'Zbog cene leka', 'Redosled nije bitan'],
      e: 'Veza sa lekcijama o osama i štitastoj: hormon štitaste ubrzava metabolizam i klirens kortizola. Kod neprepoznatog manjka kortizola to može izazvati krizu.' },
    { k: 'case', h: 'Slučaj: „stalno sam umorna i tamna”', b: 'Žena 36 godina, mesecima je umorna, izgubila je 8 kg, ima mučninu i vrtoglavicu pri ustajanju, žudi za slanim. Koža je tamnija, posebno nabori dlanova i ožiljak od carskog reza. Ima Hašimoto.',
      lab: [['Na⁺', '128', 'mmol/L', '136–145', 'l'], ['K⁺', '5,8', 'mmol/L', '3,5–5,1', 'h'], ['Glukoza', '3,6', 'mmol/L', '3,9–6,1', 'l'], ['Urea', '9,8', 'mmol/L', '2,8–7,2', 'h'], ['Eozinofili', '0,8', '× 10⁹/L', '0,02–0,5', 'h'], ['Kortizol 8 h', '68', 'nmol/L', '133–537', 'l'], ['ACTH', '620', 'pg/mL', '7–63', 'h']],
      qs: [
        { q: 'Dijagnoza?', o: ['Primarna adrenalna insuficijencija (verovatno autoimuna Adisonova bolest)', 'Centralna adrenalna insuficijencija', 'Hipotireoza', 'Anoreksija'], e: 'Nizak kortizol + vrlo visok ACTH + hiperkalemija + pigmentacija.' },
        { q: 'Zašto žudi za slanim?', o: ['Manjak aldosterona – gubi natrijum preko bubrega', 'Visok kortizol', 'Hipotireoza', 'Hiperglikemija'], e: 'Gubitak Na i volumena; organizam traži so.' },
        { q: 'Koji test potvrđuje autoimuni uzrok?', o: ['Antitela na 21-hidroksilazu', 'anti-TPO', 'TRAb', 'ANA'], e: 'Uz Hašimoto se ovo uklapa u autoimuni poliglandularni sindrom (tip 2).' },
        { q: 'Dugotrajna terapija?', o: ['Hidrokortizon (kortizol) + fludrokortizon (aldosteron), uz pravila za „bolesne dane”', 'Samo hidrokortizon', 'Samo fludrokortizon', 'Levotiroksin u većoj dozi'], e: 'Primarna zahteva nadoknadu oba hormona. Kod bolesti/temperature doza hidrokortizona se privremeno udvostručuje ili utrostručuje.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Hiperkalemija i hiponatremija vode direktno u sistem renin–aldosteron, koji se obrađuje u sledećoj lekciji – kao i njegov „suprotni” poremećaj: višak aldosterona.', to: ['l_aldo', 'l_osa'] },
    { k: 'sum', pts: ['Primarna (Adison): nema kortizola + aldosterona; ACTH ↑, hiperkalemija, pigmentacija.', 'Centralna: nema kortizola, aldosteron očuvan; ACTH nizak; bez hiperkalemije i pigmentacije; najčešće posle prekida kortikosteroida.', 'Laboratorija: Na ↓, K ↑ (primarna), glukoza ↓, eozinofili ↑, urea ↑.', 'Dijagnoza: jutarnji kortizol → Synacthen test → ACTH → renin/aldosteron → uzrok.', 'Kriza: krv za kortizol/ACTH, pa odmah 100 mg hidrokortizona i.v. – ne čekati nalaz.', 'Uz hipotireozu: prvo hidrokortizon, pa levotiroksin.'] },
  ],
  test: [
    { q: 'Hiperkalemija je tipična za:', o: ['Primarnu adrenalnu insuficijenciju', 'Centralnu adrenalnu insuficijenciju', 'Kušingov sindrom', 'Hiperaldosteronizam'], e: 'Nema aldosterona.' },
    { q: 'Najčešći uzrok centralne adrenalne insuficijencije:', o: ['Prekid dugotrajne terapije kortikosteroidima', 'Adenom hipofize', 'Tuberkuloza', 'Metastaze u nadbubregu'], e: 'Supresija ose.' },
    { q: 'Hiperpigmentacija kod Adisonove bolesti nastaje zbog:', o: ['Visokog ACTH (POMC) koji stimuliše melanocite', 'Visokog kortizola', 'Niskog aldosterona', 'Hiperkalemije'], e: 'Samo primarna.' },
    { q: 'Synacthen test spada u:', o: ['Stimulacione testove', 'Supresione testove', 'Testove opterećenja glukozom', 'Testove sa solju'], e: 'Manjak → stimulacija.' },
    { q: 'Pacijent u šoku, sumnja na adrenalnu krizu. Šta se radi?', o: ['Uzme se krv, pa odmah hidrokortizon 100 mg i.v.', 'Čeka se kortizol pre terapije', 'Radi se Synacthen test pa tek onda terapija', 'Daje se levotiroksin'], e: 'Ne čekati nalaz.' },
    { q: 'Zašto se hiponatremija javlja i kod centralne insuficijencije?', o: ['Manjak kortizola povećava lučenje ADH', 'Zbog manjka aldosterona', 'Zbog hiperglikemije', 'Ne javlja se'], e: 'Kortizol normalno koči ADH.' },
    { q: 'Eozinofilija kod teško bolesnog pacijenta može da ukaže na:', o: ['Manjak kortizola', 'Višak kortizola', 'Hipertireozu', 'Dehidrataciju'], e: 'Kortizol normalno snižava eozinofile.' },
    { q: 'Kod primarne insuficijencije terapija uključuje:', o: ['Hidrokortizon i fludrokortizon', 'Samo fludrokortizon', 'Samo deksametazon jednom nedeljno', 'Spironolakton'], e: 'Nadoknada kortizola i aldosterona.' },
  ],
});

addLesson({
  id: 'l_aldo', m: 'endo', ic: '🧂', min: 18,
  t: 'Aldosteron, renin i feohromocitom',
  d: 'Hipertenzija kao hormonski problem: odnos aldosteron/renin, lekovi koji ometaju i metanefrini',
  uvod: 'Kod jednog od deset hipertoničara uzrok može biti hormon. Dve najvažnije, izlečive hormonske hipertenzije su primarni hiperaldosteronizam i feohromocitom – obe se otkrivaju laboratorijski, ali samo ako znaš kako da pripremiš pacijenta i protumačiš lekove.',
  pre: ['l_osa', 'l_adins'],
  cilj: ['objasniš sistem renin–angiotenzin–aldosteron kao povratnu spregu', 'tumačiš odnos aldosteron/renin i znaš koji lekovi ga lažiraju', 'izvedeš zašto hipokalemija nije obavezna kod hiperaldosteronizma', 'razlikuješ primarni i sekundarni hiperaldosteronizam', 'pripremiš pacijenta za metanefrine i protumačiš nalaz'],
  rel: ['l_adins', 'l_ir'],
  steps: [
    { k: 't', h: 'Renin – aldosteron kao termostat za volumen', b: [
      'Ovaj sistem čuva pritisak i količinu natrijuma (vode) u telu:',
      ['Bubreg „oseća” slab protok, nizak pritisak ili malo natrijuma → luči <b>renin</b>.', 'Renin pretvara angiotenzinogen u angiotenzin I, a ACE (enzim konverzije, uglavnom u plućima) u <b>angiotenzin II</b> → sužava krvne sudove i stimuliše <b>aldosteron</b>.', 'Aldosteron u bubregu zadržava <b>natrijum</b> (i vodu), a izbacuje <b>kalijum</b> i H⁺.', 'Više volumena → bubreg „smiruje” renin. To je povratna sprega.'],
      'Drugi snažan stimulus za aldosteron je <b>visok kalijum</b> – direktno na zonu glomerulosu.'],
      key: 'Renin je „tropni hormon” ovog sistema. Isto pravilo smera kao kod hipofize: aldosteron ↑ + renin ↓ = primarni (autonomni) višak; aldosteron ↑ + renin ↑ = sekundarni višak.' },
    { k: 'q', q: 'Pacijent sa srčanom insuficijencijom i diureticima ima visok aldosteron i visok renin. Kako se ovo zove?',
      o: ['Sekundarni hiperaldosteronizam – aldosteron je visok jer ga renin „gura”', 'Primarni hiperaldosteronizam', 'Adisonova bolest', 'Laboratorijska greška'],
      e: 'Isti smer → izvor je „gore” (renin). Bubreg doživljava slab efektivni volumen (srčana insuficijencija, ciroza, diuretici, stenoza bubrežne arterije) i pojačava renin. Ovo je odgovor, ne autonomija.' },
    { k: 't', h: 'Primarni hiperaldosteronizam: najčešća sekundarna hipertenzija', b: [
      'Kod primarnog hiperaldosteronizma nadbubreg luči aldosteron <b>autonomno</b> – adenom (Konov sindrom) ili obostrana hiperplazija. Posledice:',
      ['Zadržavanje Na i vode → <b>hipertenzija</b>, često rezistentna na tri leka.', 'Gubitak K → <b>hipokalemija</b> (ali samo kod otprilike trećine pacijenata!), metabolička alkaloza, slabost, grčevi, poliurija.', 'Višak volumena „guši” renin → <b>renin suprimiran</b>.', 'Aldosteron direktno oštećuje srce i bubreg – rizik od fibrilacije pretkomora i moždanog udara je veći nego kod iste vrednosti pritiska „obične” hipertenzije.'],
      'Koga testirati: rezistentna hipertenzija, hipertenzija sa hipokalemijom (spontanom ili od diuretika), incidentalom nadbubrega, rana hipertenzija ili moždani udar u porodici, apneja u snu.'],
      key: 'Normalan kalijum NE isključuje primarni hiperaldosteronizam. Skrining je odnos aldosteron/renin (ARR).' },
    { k: 'tf', h: 'Zašto kalijum ne mora biti nizak', items: [
      ['Kod blažeg oblika bubreg nadoknađuje gubitak K, pa je kalijum često normalan.', true, 'Hipokalemija se pojavljuje kod težih oblika, velikog unosa soli ili posle uvođenja tiazida.'],
      ['Hipokalemija sama po sebi smanjuje lučenje aldosterona i može da „sakrije” dijagnozu.', true, 'Nizak K koči glomerulosu. Zato se kalijum nadoknadi do normale pre određivanja ARR.'],
      ['Uzorak za aldosteron i renin se uzima uveče u ležećem položaju.', false, 'Standard: ujutru, pacijent je bio budan i u pokretu najmanje 2 h, pa sedi 5–15 min. Položaj i vreme menjaju oba hormona.'],
    ] },
    { k: 't', h: 'Lekovi koji lažiraju odnos aldosteron/renin', b: [
      'Pošto je ARR razlomak, sve što menja renin menja i rezultat. Logika:',
      '<table class="mini"><tr><th>Lek</th><th>Šta radi</th><th>Efekat na ARR</th></tr><tr><td>Spironolakton, eplerenon</td><td>blokiraju receptor → ↑ renin</td><td>lažno <b>negativan</b> (prekid ~4–6 nedelja)</td></tr><tr><td>Diuretici (tiazidi, furosemid)</td><td>gubitak volumena → ↑ renin</td><td>lažno negativan</td></tr><tr><td>ACE inhibitori, sartani</td><td>prekid povratne sprege → ↑ renin</td><td>lažno negativan</td></tr><tr><td>Beta-blokatori, klonidin, metildopa</td><td>↓ renin</td><td>lažno <b>pozitivan</b></td></tr><tr><td>NSAIL</td><td>zadržavanje Na, ↓ renin</td><td>lažno pozitivan</td></tr><tr><td>Estrogen (kontraceptivi)</td><td>↑ angiotenzinogen; kod direktnog merenja renina ↓ koncentracija</td><td>lažno pozitivan</td></tr></table>',
      'Bezbedni lekovi za vreme testiranja (malo utiču): verapamil sporog oslobađanja, hidralazin, doksazosin/prazosin.'],
      key: 'Ako je renin „neočekivano visok” – pitaj za diuretike, ACE inhibitore, sartane i spironolakton. Ako je ARR pozitivan – pitaj za beta-blokatore.' },
    { k: 'q', q: 'Hipertoničar na ramiprilu i hidrohlorotiazidu ima ARR negativan, ali renin je potpuno suprimiran. Šta to znači?',
      o: ['Visoko sumnjivo na primarni hiperaldosteronizam – renin bi na ovim lekovima trebalo da bude visok', 'Isključuje hiperaldosteronizam', 'Nalaz je bezvredan', 'Znak Adisonove bolesti'],
      e: 'ACE inhibitori i diuretici podižu renin. Ako je renin i pored njih suprimiran, nešto ga snažno gasi – najverovatnije autonomni aldosteron. Lekovi koji bi trebalo da podignu renin, a nisu – to je vredan trag.' },
    { k: 't', h: 'Od skrininga do lečenja', b: [
      ['<b>1. Skrining</b> – ARR (uz korigovan kalijum i, kad je moguće, prilagođene lekove). Granica zavisi od jedinica i metode.', '<b>2. Potvrda (supresija)</b> – infuzija fiziološkog rastvora, opterećenje solju ili kaptopril test: aldosteron koji ne padne = autonomija. Kod spontane hipokalemije, suprimiranog renina i vrlo visokog aldosterona potvrda nekad nije potrebna.', '<b>3. Podtip</b> – CT nadbubrega, a zatim <b>uzorkovanje krvi iz nadbubrežnih vena</b> (AVS) kod kandidata za operaciju: da li luči jedna strana (adenom → operacija) ili obe (hiperplazija → spironolakton/eplerenon).'] ],
      tip: 'CT sam po sebi može da prevari: kod starijih su nefunkcionalni incidentalomi česti, pa „adenom” na CT-u ne mora biti onaj koji luči aldosteron.' },
    { k: 't', h: 'Feohromocitom: oluja kateholamina', b: [
      'Tumor srži nadbubrega (ili paraganglioma van nadbubrega) luči adrenalin i noradrenalin – često u <b>napadima</b>.',
      ['Klasična trijada napada: <b>glavobolja, preznojavanje, lupanje srca</b>; uz hipertenziju (trajnu ili u talasima), bledilo, drhtanje.', 'Napade izazivaju fizički pritisak na abdomen, anestezija, neki lekovi (metoklopramid, glukokortikoidi, beta-blokator bez alfa-blokade).', 'Metabolički: hiperglikemija (kateholamini koče insulin), gubitak težine.'],
      '<b>Test izbora: slobodni metanefrini u plazmi</b> (ili frakcionisani u 24-h urinu). Metanefrini nastaju razgradnjom kateholamina <b>unutar samog tumora</b> i oslobađaju se kontinuirano – zato su osetljiviji od samih kateholamina koji se luče u talasima.'],
      key: 'Metanefrin = „otisak” tumora koji je stalno prisutan, čak i između napada.' },
    { k: 'q', q: 'Kako se pravilno uzima krv za metanefrine u plazmi?',
      o: ['Pacijent leži ~20–30 min pre uzorkovanja, uz prethodno postavljenu kanilu', 'Odmah posle dolaska, u sedećem položaju', 'Posle napora da se izazove napad', 'Posle obroka bogatog kafom'],
      e: 'Stajanje i stres aktiviraju simpatikus i podižu normetanefrin – mnogi lažno pozitivni nalazi nastaju zbog sedenja i uboda. Referentne vrednosti često važe za ležeći položaj.' },
    { k: 'log', h: 'Lažno pozitivni metanefrini', q: 'Normetanefrin je 1,4 puta iznad gornje granice kod žene sa paničnim napadima koja uzima triciklični antidepresiv. Da li je to feohromocitom?',
      s: ['Gledam <b>veličinu</b> porasta: kod feohromocitoma metanefrini su obično <b>više od 2–4 puta</b> iznad gornje granice. Blagi porast je najčešće lažno pozitivan.',
        'Gledam <b>lekove</b>: triciklični antidepresivi, SNRI (venlafaksin), MAO inhibitori, levodopa, simpatomimetici (pseudoefedrin), neki alfa-blokatori podižu normetanefrin; kod nekih metoda i paracetamol ometa merenje.',
        'Gledam <b>uslove</b>: sedenje, stres, teška bolest, apneja u snu, odvikavanje od alkohola.',
        'Plan: ponoviti u ležećem položaju, posle prekida (ili zamene) leka, ako je to bezbedno. Kod graničnog nalaza – klonidinski supresioni test.'],
      z: 'Kod feohromocitoma porast je obično veliki. Mali porast – prvo isključi lekove i uslove uzorkovanja.' },
    { k: 'case', h: 'Slučaj: hipertenzija koja ne popušta', b: 'Muškarac 44 godine, hipertenzija od 32. godine, sada na 3 leka (amlodipin, ramipril, hidrohlorotiazid), pritisak i dalje 165/100. Grčevi u nogama, noću često mokri.',
      lab: [['K⁺', '3,1', 'mmol/L', '3,5–5,1', 'l'], ['HCO₃⁻', '31', 'mmol/L', '22–29', 'h'], ['Na⁺', '143', 'mmol/L', '136–145', ''], ['Aldosteron', '820', 'pmol/L', '', 'h'], ['Renin (direktni)', '< 2', 'mIU/L', '', 'l']],
      qs: [
        { q: 'Tumačenje?', o: ['Visoko suspektan primarni hiperaldosteronizam (aldosteron visok, renin suprimiran uprkos ACE inhibitoru i diuretiku)', 'Sekundarni hiperaldosteronizam od diuretika', 'Kušingov sindrom', 'Normalan nalaz za hipertoničara'], e: 'Lekovi bi podigli renin; on je i dalje suprimiran → autonomni aldosteron.' },
        { q: 'Odakle metabolička alkaloza?', o: ['Aldosteron pojačava izlučivanje H⁺ u bubregu, a hipokalemija tome dodatno doprinosi', 'Povraćanje', 'Hiperventilacija', 'Laboratorijska greška'], e: 'Aldosteron izbacuje K⁺ i H⁺ zajedno; nizak K⁺ dodatno pojačava stvaranje bikarbonata.' },
        { q: 'Zašto noću mokri?', o: ['Hipokalemija smanjuje sposobnost bubrega da koncentruje urin (nefrogeni diabetes insipidus)', 'Dijabetes', 'Prostata – jedini mogući uzrok', 'Visok kortizol'], e: 'Hronična hipokalemija smanjuje odgovor bubrega na ADH.' },
        { q: 'Koji je sledeći korak ka mogućem izlečenju?', o: ['Potvrdni test, CT nadbubrega i uzorkovanje iz nadbubrežnih vena', 'Dodati četvrti lek i ne istraživati dalje', 'Samo nadoknada kalijuma', 'Scintigrafija štitaste'], e: 'Ako jedan nadbubreg luči višak, operacija može izlečiti ili znatno poboljšati hipertenziju.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Aldosteron je druga strana adrenalne insuficijencije (manjak → hiperkalemija). Hipertenzija, hiperglikemija i gojaznost spajaju ovu lekciju sa insulinskom rezistencijom.', to: ['l_adins', 'l_ir'] },
    { k: 'sum', pts: ['Renin → angiotenzin II → aldosteron → Na zadržan, K i H⁺ izbačeni → volumen gasi renin.', 'Aldosteron ↑ + renin ↓ = primarni; oba ↑ = sekundarni (srce, jetra, diuretici, stenoza).', 'Primarni hiperaldosteronizam: najčešća sekundarna hipertenzija; hipokalemija samo kod ~1/3.', 'Skrining ARR; kalijum korigovati; lekovi: spironolakton, diuretici, ACEi/sartani → lažno negativno; beta-blokatori → lažno pozitivno.', 'Potvrda supresijom, podtip CT + AVS.', 'Feohromocitom: glavobolja, znojenje, palpitacije; test – slobodni metanefrini u plazmi (u ležećem položaju) ili urinu.', 'Blag porast metanefrina – prvo lekovi i uslovi; kod tumora porast je obično > 2–4 puta.'] },
  ],
  test: [
    { q: 'Aldosteron visok, renin suprimiran:', o: ['Primarni hiperaldosteronizam', 'Sekundarni hiperaldosteronizam', 'Adisonova bolest', 'Srčana insuficijencija'], e: 'Autonomni aldosteron.' },
    { q: 'Koji lek može dati lažno POZITIVAN odnos aldosteron/renin?', o: ['Beta-blokator', 'Spironolakton', 'ACE inhibitor', 'Tiazid'], e: 'Snižava renin.' },
    { q: 'Normokalemija kod hipertoničara:', o: ['Ne isključuje primarni hiperaldosteronizam', 'Isključuje primarni hiperaldosteronizam', 'Dokazuje feohromocitom', 'Znači da je ARR nepotreban'], e: 'Hipokalemija samo kod ~1/3.' },
    { q: 'Pre određivanja ARR kalijum treba:', o: ['Nadoknaditi do normale', 'Sniziti ispod 3,5', 'Ignorisati', 'Meriti samo u urinu'], e: 'Hipokalemija koči aldosteron.' },
    { q: 'Test izbora za feohromocitom:', o: ['Slobodni metanefrini u plazmi ili urinu', 'Adrenalin u slučajnom uzorku', 'Kortizol', 'Vanilmandelična kiselina kao jedini test'], e: 'Kontinuirano oslobađanje iz tumora.' },
    { q: 'Normetanefrin 1,3 puta iznad gornje granice, uzet u sedećem položaju, pacijent na venlafaksinu:', o: ['Verovatno lažno pozitivan – ponoviti u ležećem, razmotriti lek', 'Siguran feohromocitom', 'Operacija odmah', 'Bez značaja, nikad ne ponavljati'], e: 'Mali porast + položaj + lek.' },
    { q: 'Kod primarnog hiperaldosteronizma acido-bazni status obično pokazuje:', o: ['Metaboličku alkalozu', 'Metaboličku acidozu', 'Respiratornu acidozu', 'Normalan nalaz uvek'], e: 'Gubitak H⁺ i hipokalemija.' },
    { q: 'Uzorkovanje iz nadbubrežnih vena služi da se:', o: ['Odredi da li višak aldosterona dolazi iz jedne ili obe žlezde', 'Potvrdi feohromocitom', 'Izmeri renin', 'Isključi Kušing'], e: 'Odluka o operaciji.' },
  ],
});
