/* Lekcije 2–4: štitasta žlezda */
'use strict';
const SVG_FOL = `<svg viewBox="0 0 320 230" role="img" aria-label="Folikul štitaste žlezde i sinteza hormona">
<defs><marker id="mf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>
<circle cx="160" cy="112" r="92" class="bx"/><circle cx="160" cy="112" r="56" class="bxW"/>
<text x="160" y="104" text-anchor="middle" class="b">Koloid</text><text x="160" y="120" text-anchor="middle" class="sm">tireoglobulin (Tg)</text><text x="160" y="134" text-anchor="middle" class="sm">+ jod → MIT, DIT</text>
<text x="160" y="40" text-anchor="middle" class="sm">tireocit (ćelija)</text>
<text x="160" y="190" text-anchor="middle" class="tA">TPO</text><text x="160" y="204" text-anchor="middle" class="sm">jodira i spaja</text>
<path d="M14 60H62" class="lnA" marker-end="url(#mf)"/><text x="10" y="52" class="sm">jodid (I⁻) iz krvi</text>
<path d="M258 150H306" class="lnA" marker-end="url(#mf)"/><text x="232" y="172" class="sm">T4 (~90 %) i T3</text><text x="232" y="186" class="sm">izlaze u krv</text>
<path d="M14 170H62" class="lnA" marker-end="url(#mf)"/><text x="6" y="162" class="sm">TSH → receptor</text></svg>`;

const SVG_DEJOD = `<svg viewBox="0 0 320 170" role="img" aria-label="Pretvaranje T4 u T3 i rT3">
<defs><marker id="md" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>
<rect x="10" y="62" width="90" height="46" rx="12" class="bxW"/><text x="55" y="82" text-anchor="middle" class="b">T4</text><text x="55" y="98" text-anchor="middle" class="sm">prohormon</text>
<rect x="210" y="10" width="100" height="46" rx="12" class="bxA"/><text x="260" y="30" text-anchor="middle" class="b">T3</text><text x="260" y="46" text-anchor="middle" class="sm">aktivan</text>
<rect x="210" y="114" width="100" height="46" rx="12" class="bx"/><text x="260" y="134" text-anchor="middle" class="b">rT3</text><text x="260" y="150" text-anchor="middle" class="sm">neaktivan</text>
<path d="M100 76L206 36" class="lnA" marker-end="url(#md)"/><path d="M100 96L206 134" class="ln" marker-end="url(#md)"/>
<text x="112" y="40" class="sm">dejodinaze D1, D2</text><text x="112" y="144" class="sm">D3 (gladovanje,</text><text x="112" y="158" class="sm">teška bolest)</text></svg>`;

addLesson({
  id: 'l_stfiz', m: 'endo', ic: '🦋', min: 20,
  t: 'Štitasta žlezda: kako radi i kako se čitaju TSH, fT4 i fT3',
  d: 'Od joda do T3 u ćeliji, algoritam testiranja, lekovi i trudnoća',
  uvod: 'Štitasta žlezda je „gas pedala” metabolizma. Ako razumeš kako nastaje hormon, gde se aktivira i šta ga kontroliše, svaki nalaz postaje priča koju možeš da ispričaš – a ne kombinacija strelica koju treba napamet znati.',
  pre: ['l_osa'],
  cilj: ['objasniš sintezu T4/T3 i ulogu TPO, tireoglobulina i joda', 'povežeš simptome sa delovanjem T3 na tkiva', 'odabereš analize po algoritmu (TSH → fT4 → fT3 → antitela)', 'prepoznaš uticaj lekova, teške bolesti i trudnoće na nalaz', 'rešiš problem „TSH visok iako pije terapiju”'],
  rel: ['l_hipot', 'l_tirtox'],
  steps: [
    { k: 't', h: 'Fabrika u folikulu', b: [
      'Štitasta žlezda je sastavljena od hiljada malih mehurića – <b>folikula</b>. Zid čine ćelije (tireociti), a unutra je gusti <b>koloid</b> pun proteina <b>tireoglobulina (Tg)</b>.',
      ['Ćelija „hvata” <b>jod</b> iz krvi (pumpa NIS) – zato je jod neophodan.', 'Enzim <b>tireoidna peroksidaza (TPO)</b> kači jod na tirozine u tireoglobulinu i spaja ih → nastaju T4 (4 joda) i T3 (3 joda), još uvek vezani u Tg.', 'Na signal <b>TSH</b> ćelija „pojede” deo koloida, iseče hormon iz Tg i pusti ga u krv – oko 90 % kao T4, 10 % kao T3.'],
      'Odatle dolaze i antitela koja merimo: <b>anti-TPO</b> i <b>anti-Tg</b> su antitela upravo na ove dve ključne komponente fabrike.'],
      v: SVG_FOL,
      key: 'Jod + tireoglobulin + TPO = hormon. TSH je jedini „šef” koji uključuje i rast i rad žlezde.' },
    { k: 't', h: 'T4 je rezervoar, T3 je ključ', b: [
      'T4 skoro da nema dejstvo – to je <b>prohormon</b> sa dugim poluživotom (~7 dana). U tkivima ga enzimi <b>dejodinaze</b> pretvaraju u aktivni <b>T3</b> (poluživot ~1 dan). Oko 80 % T3 u krvi nastaje upravo ovako, van štitaste žlezde.',
      'Kada je organizam u krizi (gladovanje, sepsa, infarkt, operacija), aktivira se dejodinaza D3 koja T4 skreće u neaktivni <b>reverzni T3 (rT3)</b>. Telo tako štedi energiju.'],
      v: SVG_DEJOD,
      tip: 'Ovo objašnjava „sindrom niskog T3” kod teško bolesnih: fT3 nizak, TSH normalan ili blago nizak, a štitasta je zdrava. To je adaptacija, ne bolest žlezde.' },
    { k: 'q', h: 'Zašto se leči tiroksinom?', q: 'Zašto je standardna terapija hipotireoze levotiroksin (T4), a ne T3?',
      o: ['T4 ima dug poluživot pa daje stabilan nivo, a tkiva ga sama pretvaraju u T3 prema potrebi', 'T3 ne postoji kao lek', 'T4 je jači hormon od T3', 'T3 se ne apsorbuje iz creva'],
      e: 'Zbog poluživota od ~7 dana jedna tableta dnevno daje ravan nivo. Tkiva dejodinazama prave T3 koliko im treba. T3 (liotironin) postoji, ali zbog kratkog poluživota daje „talase” i rizik od palpitacija.' },
    { k: 't', h: 'Šta T3 radi – i zašto to vidiš u drugim analizama', b: [
      'T3 ulazi u jedro gotovo svake ćelije i pojačava „broj obrtaja” metabolizma. Kad razumeš gde deluje, simptomi i nalazi drugih analiza postaju logični:',
      ['<b>Srce</b> – povećava broj beta-receptora → u višku tahikardija i fibrilacija pretkomora; u manjku bradikardija.', '<b>Jetra i lipidi</b> – povećava broj LDL-receptora → u manjku <b>LDL raste</b>, u višku holesterol pada.', '<b>Mišić</b> – u manjku spor metabolizam mišića i curenje enzima → <b>CK raste</b>.', '<b>Kost</b> – ubrzava pregradnju → u višku <b>ALP i kalcijum</b> rastu, gubi se gustina kosti.', '<b>Bubreg i voda</b> – u teškom manjku pad protoka i višak ADH → <b>hiponatremija</b>.', '<b>Creva</b> – višak: proliv; manjak: opstipacija.'] ],
      key: 'Kada vidiš neobjašnjen visok LDL, CK ili hiponatremiju – proveri TSH. Kada vidiš neobjašnjen nizak holesterol, visok ALP i kalcijum uz gubitak težine – takođe.' },
    { k: 'tf', h: 'Poveži štitastu sa ostalim nalazima', items: [
      ['Nelečena hipotireoza može da izazove povišen LDL-holesterol.', true, 'Manje LDL-receptora u jetri → sporije uklanjanje LDL-a. Zato se pre uvođenja statina kod visokog LDL-a proverava TSH.'],
      ['Povišena CK kod hipotireoze isključuje da je uzrok štitasta, pa treba tražiti miozitis.', false, 'Upravo suprotno: hipotireoza je čest i previđen uzrok blago do umereno povišene CK. Statini uz nelečenu hipotireozu dodatno povećavaju rizik od miopatije.'],
      ['Kod hipertireoze se može naći blago povišen ALP i kalcijum.', true, 'T3 ubrzava koštanu pregradnju (osteoklasti i osteoblasti) → koštana frakcija ALP-a raste, kalcijum izlazi iz kosti.'],
    ] },
    { k: 't', h: 'Koju analizu i kada', b: [
      '<table class="mini"><tr><th>Analiza</th><th>Odgovara na pitanje</th></tr><tr><td><b>TSH</b></td><td>Da li je funkcija u redu? Prvi test (skrining) kod zdrave hipofize.</td></tr><tr><td><b>fT4</b></td><td>Koliko je teško? Da li je primarno ili centralno? Praćenje posle bolesti hipofize i u početku lečenja hipertireoze.</td></tr><tr><td><b>fT3</b></td><td>Samo kod sumnje na <b>hiper</b>tireozu (T3-tireotoksikoza). Kod hipotireoze ne pomaže – ostaje normalan do kasno.</td></tr><tr><td><b>anti-TPO</b></td><td>Da li je uzrok autoimun (Hašimoto)? Rizik progresije.</td></tr><tr><td><b>TRAb</b></td><td>Da li je hipertireoza Grejvsova bolest?</td></tr><tr><td><b>Tireoglobulin</b></td><td>Tumor marker posle operacije karcinoma; razlikovanje egzogenog unosa hormona.</td></tr><tr><td><b>Kalcitonin</b></td><td>Medularni karcinom (C-ćelije), ne funkcija.</td></tr></table>'],
      key: 'Redosled: TSH → ako je nenormalan, fT4 → kod niskog TSH i normalnog fT4 dodaj fT3 → antitela za uzrok.' },
    { k: 'q', q: 'TSH 0,02 mIU/L, fT4 19 pmol/L (normalan), pacijent ima palpitacije i gubi na težini. Koja je sledeća analiza?',
      o: ['fT3 – moguća T3-tireotoksikoza', 'anti-TPO', 'Ponoviti TSH za godinu dana', 'Kalcitonin'],
      e: 'Kod ranog Grejvsa i toksičnog čvora žlezda često prvo pojača proizvodnju T3. Zato je fT3 bitan upravo kada je TSH suprimiran, a fT4 normalan. Ako je i fT3 normalan → subklinička hipertireoza.' },
    { k: 'log', h: 'Algoritam u glavi', q: 'Kako za 10 sekundi razvrstaš bilo koji par TSH/fT4?',
      s: ['Gledam <b>TSH</b>. Ako je normalan i nema sumnje na bolest hipofize – funkcija je praktično isključena kao problem.',
        'Ako je <b>TSH visok</b>: fT4 nizak → manifestna primarna hipotireoza; fT4 normalan → subklinička. fT4 visok uz visok TSH → sumnjam na interferenciju ili (retko) TSH-om.',
        'Ako je <b>TSH nizak</b>: fT4 (ili fT3) visok → tireotoksikoza; oba normalna → subklinička hipertireoza (ili lek, teška bolest, rana trudnoća); fT4 nizak → centralna hipotireoza ili teška netireoidna bolest.',
        'Onda pitam za <b>kontekst</b>: lekovi (amjodaron, litijum, kortikosteroidi, levotiroksin, biotin), trudnoća, teška akutna bolest, operacija hipofize.'],
      z: 'TSH određuje smer, fT4 težinu, a kontekst (lekovi, trudnoća, bolest) – da li je to uopšte štitasta.' },
    { k: 't', h: 'Lekovi i stanja koja „pomeraju” nalaz', b: [
      ['<b>Glukokortikoidi i dopamin</b> (u JIL) suprimiraju TSH – nizak TSH ne znači hipertireozu.', '<b>Amjodaron</b> sadrži ogromnu količinu joda i koči D1: može izazvati i hipo- i hipertireozu; u prvim mesecima fT4 blago raste, a T3 pada.', '<b>Litijum</b> koči oslobađanje hormona → hipotireoza i struma.', '<b>Heparin</b> (i niskomolekularni) aktivira lipazu i in vitro oslobađa masne kiseline koje istiskuju T4 sa TBG → <b>lažno visok fT4</b> u uzorku.', '<b>Inhibitori kontrolnih tačaka</b> (imunoterapija karcinoma) → autoimuni tireoiditis.', '<b>Oporavak od teške bolesti</b> – TSH može prolazno da skoči i preko 10, pa se normalizuje.'],
      'Sve ovo se zove i „eutireoidna bolest” ili <b>sindrom netireoidne bolesti</b>: nalazi su promenjeni, a žlezda je zdrava. Pravilo: <b>kod teško bolesnih ne testiraj štitastu osim ako zaista sumnjaš na nju.</b>'] },
    { k: 'q', q: 'Pacijent u JIL zbog sepse: fT3 2,0 pmol/L (nizak), fT4 13 pmol/L, TSH 0,4 mIU/L. Šta je najverovatnije?',
      o: ['Sindrom netireoidne bolesti – adaptacija, ne leči se hormonima', 'Centralna hipotireoza – odmah levotiroksin', 'Hašimoto', 'Subklinička hipertireoza'],
      e: 'Kod sepse dejodinaza D3 skreće T4 u rT3, a citokini i lekovi blago koče TSH. Nadoknada hormona ne pomaže. Ponoviti analize posle oporavka.' },
    { k: 't', h: 'Trudnoća menja pravila', b: [
      ['<b>hCG liči na TSH</b> i u prvom trimestru (vrh oko 10.–12. nedelje) blago stimuliše štitastu → fT4 malo raste, <b>TSH pada</b>. Zato trudnice imaju niže referentne vrednosti TSH, posebno u 1. trimestru.', '<b>Estrogen povećava TBG</b> → ukupni T4 raste ~1,5 puta; fT4 se zato tumači po trimestarskim referencama metode.', '<b>Potreba za hormonom raste 25–50 %</b> (veći TBG, placentalna D3, potrebe ploda). Žena koja već pije levotiroksin treba da poveća dozu <b>čim potvrdi trudnoću</b>.', 'Plod do ~12. nedelje zavisi od majčinog T4 – zato je nelečena hipotireoza rizik za razvoj ploda.'] ],
      key: 'Prvi trimestar: nizak TSH je često fiziološki (hCG). Žena na levotiroksinu: odmah povećaj dozu i kontroliši TSH svake 4 nedelje do sredine trudnoće.' },
    { k: 'q', q: 'Trudnica u 9. nedelji, jako povraća (hyperemesis), TSH 0,08 mIU/L, fT4 malo iznad gornje granice, TRAb negativan, nema strume ni oftalmopatije. Najverovatnije?',
      o: ['Gestacijska prolazna tireotoksikoza izazvana visokim hCG', 'Grejvsova bolest – tireostatici odmah', 'Toksični adenom', 'Subakutni tireoiditis'],
      e: 'Vrlo visok hCG (blizanci, hiperemeza) stimuliše TSH-receptor. Stanje je prolazno i povlači se posle ~14.–18. nedelje kako hCG pada. TRAb negativan i odsustvo znakova Grejvsa idu u prilog ovome. Tireostatici obično nisu potrebni.' },
    { k: 'case', h: 'Slučaj: „Pijem terapiju, a TSH raste”', b: 'Žena, 46 godina, 5 godina na levotiroksinu 100 µg zbog Hašimota, TSH je bio stabilan oko 1,5. Poslednjih meseci je umorna. Pre 4 meseca je počela da uzima gvožđe zbog anemije i omeprazol zbog gorušice. Tabletu pije ujutru uz kafu i doručak, „da ne zaboravi”.',
      lab: [['TSH', '9,4', 'mIU/L', '0,27–4,2', 'h'], ['fT4', '12,6', 'pmol/L', '12–22', ''], ['Feritin', '18', 'µg/L', '15–150', '']],
      qs: [
        { q: 'Šta je najverovatniji uzrok porasta TSH?', o: ['Smanjena apsorpcija levotiroksina (gvožđe, IPP, kafa i hrana)', 'Žlezda je „potpuno propala” pa treba duplu dozu', 'Laboratorijska greška', 'Razvila se centralna hipotireoza'], e: 'Gvožđe i kalcijum vezuju tiroksin u crevu; IPP smanjuju kiselost želuca potrebnu za rastvaranje tablete; kafa i hrana smanjuju apsorpciju 20–40 %. Promena navika je vremenski povezana sa porastom TSH.' },
        { q: 'Koji je najbolji prvi savet?', o: ['Levotiroksin natašte, sa vodom, 30–60 min pre doručka i kafe; gvožđe najmanje 4 h kasnije', 'Odmah povećati dozu na 200 µg', 'Prekinuti gvožđe', 'Preći na T3'], e: 'Prvo se ispravlja način uzimanja. Alternativa je uzimanje uveče, 3–4 h posle poslednjeg obroka. Tek ako to ne pomogne – korekcija doze.' },
        { q: 'Kada ponoviti TSH posle ove promene?', o: ['Za 6–8 nedelja', 'Za 3 dana', 'Za godinu dana', 'Sutradan, natašte'], e: 'Poluživot T4 je ~7 dana; potrebno je ~5 poluživota (oko 5–6 nedelja) da se uspostavi nova ravnoteža, a TSH reaguje sa dodatnim kašnjenjem. Raniji TSH bi zavarao.' },
      ] },
    { k: 'tf', h: 'Uzorkovanje kod pacijenata na terapiji', items: [
      ['Ako pacijent na levotiroksinu popije tabletu sat vremena pre vađenja krvi, fT4 može biti prolazno viši.', true, 'Vrh nivoa je 2–4 h posle doze. Za praćenje je TSH pouzdan, ali kod tumačenja fT4 je bolje vaditi krv pre jutarnje tablete.'],
      ['Kod centralne hipotireoze dozu levotiroksina vodimo prema TSH.', false, 'Hipofiza ne odgovara pa je TSH nizak bez obzira na dozu. Doza se vodi prema fT4 (cilj: gornja polovina reference).'],
    ] },
    { k: 'veza', h: 'Dalje', b: 'Sada znaš kako žlezda radi i kako se čita nalaz. Sledeće dve lekcije su dve strane iste medalje: kada žlezda radi premalo i kada je hormona previše.', to: ['l_hipot', 'l_tirtox'] },
    { k: 'sum', pts: ['Sinteza: jod (NIS) + tireoglobulin + TPO → T4 (90 %) i T3; TSH pokreće sve korake.', 'T4 je prohormon (t½ ~7 dana); dejodinaze ga u tkivima pretvaraju u aktivni T3; kod teške bolesti ide u rT3.', 'T3 deluje na srce, LDL-receptore, mišić (CK), kost (ALP, Ca), natrijum – pa štitasta „curi” u druge analize.', 'Algoritam: TSH → fT4 → (fT3 kod niskog TSH) → antitela za uzrok.', 'Glukokortikoidi, dopamin, amjodaron, litijum, heparin, teška bolest menjaju nalaz bez bolesti žlezde.', 'Trudnoća: hCG snižava TSH u 1. trimestru; potreba za LT4 raste 25–50 %.', 'LT4 natašte, odvojeno od gvožđa, kalcijuma, IPP i kafe; kontrola TSH posle 6–8 nedelja.'] },
  ],
  test: [
    { q: 'Koji enzim je meta antitela kod Hašimota i ključan je za jodiranje tireoglobulina?', o: ['Tireoidna peroksidaza (TPO)', 'Dejodinaza D3', 'Natrijum-jodid simporter (NIS)', 'Karboanhidraza'], e: 'TPO jodira i spaja tirozine. Anti-TPO je glavni marker autoimunog tireoiditisa.' },
    { q: 'Najveći deo T3 u cirkulaciji nastaje:', o: ['Pretvaranjem T4 u perifernim tkivima', 'Direktno u štitastoj žlezdi', 'U hipofizi', 'U placenti'], e: 'Oko 80 % T3 nastaje perifernom dejodinacijom T4.' },
    { q: 'Kada fT3 ima najviše smisla?', o: ['Kod niskog TSH i normalnog fT4 uz simptome hipertireoze', 'Za praćenje terapije hipotireoze', 'Kao prvi skrining test', 'Kod svakog pacijenta sa umorom'], e: 'T3-tireotoksikoza; kod hipotireoze fT3 ostaje normalan dugo i ne pomaže.' },
    { q: 'Pacijent prima niskomolekularni heparin. fT4 je neočekivano visok, TSH normalan. Moguće objašnjenje?', o: ['In vitro oslobađanje masnih kiselina istiskuje T4 sa TBG', 'Heparin izaziva hipertireozu', 'Heparin povećava TSH', 'Hemoliza'], e: 'Heparin aktivira lipoproteinsku lipazu; nastale slobodne masne kiseline in vitro podižu fT4.' },
    { q: 'Žena na levotiroksinu je upravo saznala da je trudna. Šta je ispravno?', o: ['Povećati dozu odmah (~25–30 %) i kontrolisati TSH na 4 nedelje', 'Prekinuti terapiju do kraja prvog trimestra', 'Ne menjati ništa do porođaja', 'Preći na T3'], e: 'Potreba raste već od 4.–6. nedelje; plod u ranoj trudnoći zavisi od majčinog T4.' },
    { q: 'Pacijent sa teškom pneumonijom: nizak fT3, normalan fT4, TSH 0,5. Šta radiš?', o: ['Ne lečiš; ponavljaš posle oporavka', 'Daješ T3', 'Daješ levotiroksin', 'Daješ tireostatik'], e: 'Sindrom netireoidne bolesti je adaptacija.' },
    { q: 'Nelečena hipotireoza najčešće daje:', o: ['Visok LDL, moguće visoku CK i hiponatremiju', 'Nizak holesterol i hiperkalcemiju', 'Hipoglikemiju i hiperkalemiju', 'Visok ALP i nizak CK'], e: 'Manje LDL-receptora, spor mišićni metabolizam, višak ADH.' },
    { q: 'Posle promene doze levotiroksina TSH se proverava za:', o: ['6–8 nedelja', '3–5 dana', '2 nedelje', '6 meseci'], e: 'Nova ravnoteža posle ~5 poluživota T4, a TSH dodatno kasni.' },
  ],
});

addLesson({
  id: 'l_hipot', m: 'endo', ic: '🐢', min: 18,
  t: 'Hipotireoza i Hašimotov tireoiditis',
  d: 'Kako autoimuni proces gasi žlezdu, subklinička faza, kada lečiti i kako pratiti',
  uvod: 'Hipotireoza je najčešći hormonski poremećaj koji ćeš videti u laboratoriji. Najvažnije je razumeti da se ona razvija <b>postepeno</b>, kroz faze – i da svaka faza ima svoj prepoznatljiv nalaz.',
  pre: ['l_stfiz'],
  cilj: ['objasniš kako Hašimoto postepeno uništava žlezdu i šta znači anti-TPO', 'razvrstaš nalaz po fazama (antitela → subklinička → manifestna)', 'povežeš simptome i „nehormonske” nalaze sa mehanizmom', 'odlučiš kada se subklinička hipotireoza ponavlja, a kada leči', 'vodiš praćenje terapije i u trudnoći'],
  rel: ['l_tirtox', 'l_ir'],
  steps: [
    { k: 't', h: 'Odakle hipotireoza', b: [
      'Hipotireoza znači: tkiva dobijaju premalo hormona štitaste žlezde. Uzroci, od najčešćih:',
      ['<b>Hašimotov (hronični autoimuni) tireoiditis</b> – daleko najčešći tamo gde ima dovoljno joda, 5–10 puta češći kod žena.', '<b>Posle lečenja</b> – operacija štitaste, radioaktivni jod.', '<b>Lekovi</b> – amjodaron, litijum, imunoterapija (inhibitori kontrolnih tačaka), interferon.', '<b>Prolazni tireoiditisi</b> – postpartalni, subakutni (hipotireozna faza).', '<b>Centralna</b> – bolest hipofize/hipotalamusa (retko, ali se lako previdi).', '<b>Nedostatak joda</b> – u svetu i dalje veoma čest uzrok.'] ] },
    { k: 't', h: 'Kako Hašimoto gasi žlezdu', b: [
      'Imunski sistem „pogrešno” prepoznaje proteine štitaste žlezde kao strane. T-limfociti ulaze u žlezdu i postepeno uništavaju tireocite; žlezda je infiltrisana limfocitima (zato je često uvećana, tvrda, „zrnasta” na ultrazvuku – hipoehogena).',
      '<b>Anti-TPO</b> antitela su <b>marker</b> ovog procesa – pokazuju da je autoimunitet prisutan. Ona sama nisu glavni ubica ćelija, ali njihov visok titar znači aktivniji proces i veći rizik da će žlezda otkazati.',
      'Proces traje godinama i ide kroz faze:',
      ['<b>1. Samo antitela</b> – anti-TPO +, TSH i fT4 normalni. Žlezda kompenzuje.', '<b>2. Subklinička</b> – TSH počinje da raste (hipofiza „gura” oštećenu žlezdu), fT4 još normalan.', '<b>3. Manifestna</b> – TSH visok, fT4 nizak, simptomi jasni.'],
      'Povremeno, na početku, razaranje ćelija oslobodi uskladišteni hormon → kratkotrajna tireotoksikoza („hašitoksikoza").'],
      key: 'Anti-TPO govori o uzroku i riziku, TSH o tome koliko je žlezda već izgubila. Lečimo manjak hormona (TSH/fT4), ne antitela.' },
    { k: 'q', q: 'Žena 30 godina, slučajno nađen anti-TPO 250 IU/mL (ref. <34), TSH 2,1, fT4 15. Ne planira trudnoću. Šta je ispravno?',
      o: ['Ne lečiti; kontrolisati TSH povremeno (npr. jednom godišnje ili kod simptoma)', 'Odmah uvesti levotiroksin da se „smire antitela”', 'Ponavljati anti-TPO svaka 3 meseca', 'Uraditi scintigrafiju'],
      e: 'Faza 1: žlezda još kompenzuje. Levotiroksin ne smanjuje autoimunitet. Rizik prelaska u hipotireozu je otprilike 2–4 % godišnje, veći kod višeg TSH. Ponavljanje anti-TPO nema smisla – titar ne usmerava lečenje. Ako planira trudnoću, TSH se proverava ranije i češće.' },
    { k: 't', h: 'Simptomi kroz mehanizam', b: [
      'Manjak T3 usporava sve sisteme. Ne pamti spisak – izvedi ga:',
      ['Manje stvaranja toplote → <b>osetljivost na hladnoću</b>, umor, usporenost.', 'Sporija creva → <b>opstipacija</b>.', 'Manje beta-receptora u srcu → <b>bradikardija</b>, slabiji rad srca.', 'Nakupljanje glikozaminoglikana u koži i tkivima, koji vezuju vodu → otok lica i kapaka, hrapav glas, <b>miksedem</b>; težina raste uglavnom zbog vode, retko više od nekoliko kg.', 'Usporena obnova kose i kože → suva koža, lomljiva kosa.', 'Poremećaj ovulacije i viši prolaktin → <b>neredovni ciklusi</b>, otežano začeće.'] ],
      tip: 'Hipotireoza retko objašnjava veliku gojaznost. Ako pacijent ima +20 kg i TSH 6, štitasta nije glavni uzrok – razmisli o insulinskoj rezistenciji.' },
    { k: 'q', h: 'Zašto prolaktin?', q: 'Kod teže primarne hipotireoze prolaktin može biti blago povišen. Kojim mehanizmom?',
      o: ['Visok TRH iz hipotalamusa stimuliše i laktotropne ćelije hipofize', 'T4 direktno koči prolaktin, pa ga u manjku nema ko da koči', 'Prolaktin se stvara u štitastoj žlezdi', 'To je uvek znak prolaktinoma'],
      e: 'Kada je T4 nizak, hipotalamus luči više <b>TRH</b>. TRH ne stimuliše samo TSH, već i prolaktin. Zato se kod hiperprolaktinemije uvek proverava TSH – lečenjem hipotireoze prolaktin se vraća u normalu. Hronično stimulisana hipofiza može čak i da se uveća i liči na adenom.' },
    { k: 'tf', h: 'Laboratorija van štitaste', items: [
      ['Kod hipotireoze može postojati normocitna ili blago makrocitna anemija.', true, 'Manje T3 → manje eritropoetina i sporija eritropoeza (normocitna). Makrocitoza može biti i od same hipotireoze ili od pridruženog nedostatka B12 – autoimuni gastritis i Hašimoto se često javljaju zajedno.'],
      ['Hiponatremija kod blage hipotireoze je česta i obično teška.', false, 'Klinički značajna hiponatremija javlja se uglavnom kod teške, dugotrajne hipotireoze (pad protoka kroz bubreg, višak ADH). Kod blage hipotireoze traži drugi uzrok.'],
      ['Kod pacijenta sa Hašimotom vredi misliti i na druge autoimune bolesti (celijakija, perniciozna anemija, dijabetes tip 1, Adisonova bolest).', true, 'Autoimunitet „voli društvo”. Npr. neobjašnjena sideropenija ili potreba za većom dozom LT4 → misli na celijakiju (loša apsorpcija).'],
    ] },
    { k: 't', h: 'Subklinička hipotireoza: posmatrati ili lečiti?', b: [
      'Definicija: TSH iznad gornje granice, fT4 normalan. Pre bilo kakve odluke:',
      ['<b>Ponovi TSH i fT4 za 6–12 nedelja.</b> Kod mnogih se TSH sam vrati u normalu (oporavak od bolesti, prolazni tireoiditis, varijacija).', '<b>Godine:</b> TSH fiziološki raste sa starenjem. Kod osoba preko 70–80 godina TSH do ~6–7 je često normalan i lečenje ne donosi korist.', '<b>Isključi druge uzroke:</b> oporavak od teške bolesti, lekovi, nekompenzovana adrenalna insuficijencija (može podići TSH), gojaznost (blago viši TSH).'],
      'Lečenje se uglavnom razmatra kada je:',
      ['TSH trajno <b>> 10 mIU/L</b>;', 'žena <b>trudna ili planira trudnoću</b> (prag niži, TSH > 2,5–4 zavisno od preporuke i antitela);', 'mlađa osoba sa jasnim simptomima i anti-TPO + (probni period terapije).'] ],
      key: 'Jedan povišen TSH nije dijagnoza. Ponovi, uzmi u obzir godine, trudnoću i antitela – tek onda odluči.' },
    { k: 'log', h: 'TSH 6,5 kod starije osobe', q: 'Žena 81 godina, krhka, bez simptoma hipotireoze. TSH 6,5 mIU/L (ref. 0,27–4,2), fT4 14 pmol/L. Porodica pita da li treba „tablete za štitnu”.',
      s: ['Ovo je subklinička hipotireoza po definiciji laboratorije. Ali referentni opseg je napravljen uglavnom na mlađim ljudima.',
        'Kod osoba preko 80 godina TSH fiziološki raste; vrednosti do ~7 često su normalne za te godine.',
        'Studije kod starijih nisu pokazale korist od lečenja blage subkliničke hipotireoze (TSH < 10) – ni na simptome, ni na kvalitet života. Prekomerno lečenje kod starijih nosi rizik od fibrilacije pretkomora i gubitka koštane mase.',
        'Razuman plan: ponoviti TSH i fT4 za nekoliko meseci; lečiti samo ako TSH pređe ~10 ili se fT4 spusti.'],
      z: 'Isti broj ne znači isto kod svih: godine, trudnoća i klinička slika menjaju tumačenje.' },
    { k: 'q', q: 'Asimptomatski muškarac 45 godina, prvi put TSH 6,2, fT4 normalan. Prvi korak?',
      o: ['Ponoviti TSH i fT4 (uz anti-TPO) za 6–12 nedelja', 'Odmah levotiroksin 100 µg', 'Ultrazvuk i biopsija', 'Scintigrafija'],
      e: 'Prolazni porast TSH je čest. Anti-TPO pomaže da se proceni rizik progresije (pozitivan → veća šansa trajne hipotireoze).' },
    { k: 't', h: 'Kako se prati lečenje', b: [
      ['Doza levotiroksina zavisi od težine i preostale funkcije: puna nadoknada je oko <b>1,6 µg/kg</b>; kod starijih i srčanih bolesnika se počinje nisko (25–50 µg) i polako diže.', '<b>Cilj</b>: TSH u referentnom opsegu (kod mlađih obično 0,5–2,5; kod starijih može više).', '<b>TSH posle 6–8 nedelja</b> od svake promene doze; kada je stabilan – na 6–12 meseci.', 'Ako TSH „luta” bez promene doze – pitaj za način uzimanja, nove lekove (gvožđe, kalcijum, IPP, estrogen), promenu proizvođača tablete, telesnu masu, trudnoću, celijakiju.', 'TSH ispod reference na terapiji = <b>predoziranje</b> → rizik fibrilacije i osteoporoze, posebno kod starijih.'] ],
      key: 'Primarna hipotireoza: dozu vodi TSH. Centralna: dozu vodi fT4.' },
    { k: 'q', q: 'Pacijent na levotiroksinu ima TSH 0,05 mIU/L i fT4 na gornjoj granici, bez ikakvih tegoba. Šta je ispravno?',
      o: ['Smanjiti dozu – radi se o jatrogenoj subkliničkoj hipertireozi', 'Ništa ne menjati jer se oseća dobro', 'Dodati T3', 'Uraditi TRAb'],
      e: 'Čak i bez simptoma, trajno suprimiran TSH na terapiji povećava rizik od fibrilacije pretkomora i gubitka koštane mase. Izuzetak: pacijenti posle karcinoma štitaste kod kojih se TSH namerno drži nisko.' },
    { k: 'case', h: 'Slučaj: planira trudnoću', b: 'Žena 34 godine, umorna, kosa joj opada, ciklusi su neredovni. Sa partnerom pokušava da zatrudni 8 meseci. Majka ima Hašimoto.',
      lab: [['TSH', '5,8', 'mIU/L', '0,27–4,2', 'h'], ['fT4', '13,0', 'pmol/L', '12–22', ''], ['anti-TPO', '420', 'IU/mL', '< 34', 'h'], ['Prolaktin', '19', 'µg/L', '4,8–23,3', '']],
      qs: [
        { q: 'Kako bi nazvao ovaj nalaz?', o: ['Subklinička hipotireoza autoimunog porekla (Hašimoto)', 'Manifestna hipotireoza', 'Centralna hipotireoza', 'Hiperprolaktinemija'], e: 'TSH povišen, fT4 normalan (nizak-normalan), anti-TPO jasno pozitivan.' },
        { q: 'Da li ima smisla lečiti?', o: ['Da – planira trudnoću i ima anti-TPO; cilj TSH < 2,5', 'Ne – fT4 je normalan', 'Samo ako TSH pređe 10', 'Ne – prvo treba smanjiti antitela selenom'], e: 'Kod žena koje planiraju trudnoću, posebno sa anti-TPO, preporuke savetuju lečenje već pri blago povišenom TSH. Nelečena hipotireoza je povezana sa neplodnošću, pobačajem i lošijim razvojem ploda.' },
        { q: 'Kad zatrudni, šta treba odmah uraditi?', o: ['Povećati dozu levotiroksina ~25–30 % i proveriti TSH za 4 nedelje', 'Prekinuti terapiju', 'Ne menjati dok ne uradi ultrazvuk', 'Preći na propiltiouracil'], e: 'Potreba za hormonom raste već od 4.–6. nedelje trudnoće.' },
      ] },
    { k: 'case', h: 'Slučaj: srčani bolesnik na amjodaronu', b: 'Muškarac 70 godina, 9 meseci uzima amjodaron zbog aritmije. Umoran je, usporen, hladno mu je.',
      lab: [['TSH', '18,2', 'mIU/L', '0,27–4,2', 'h'], ['fT4', '9,0', 'pmol/L', '12–22', 'l'], ['LDL', '4,6', 'mmol/L', '< 3,0', 'h'], ['CK', '310', 'U/L', '< 190', 'h']],
      qs: [
        { q: 'Mehanizam hipotireoze?', o: ['Veliki unos joda iz amjodarona koči sintezu hormona (Wolff–Chaikoffov efekat), naročito u žlezdi sklonoj autoimunitetu', 'Amjodaron uništava hipofizu', 'Amjodaron je T3 analog', 'Amjodaron povećava TBG'], e: 'Jedna tableta amjodarona sadrži desetine puta više joda od dnevne potrebe. Zdrava žlezda se „oslobodi” Wolff–Chaikoffovog efekta, ali oštećena (anti-TPO +) ne uspeva.' },
        { q: 'Zašto su LDL i CK povišeni?', o: ['Posledica hipotireoze: manje LDL-receptora i usporen mišićni metabolizam', 'Infarkt miokarda', 'Amjodaron izaziva rabdomiolizu', 'Bubrežna insuficijencija'], e: 'Uklapa se u hipotireozu. Pre statina – lečiti hipotireozu i ponoviti lipide.' },
        { q: 'Lečenje?', o: ['Levotiroksin (polako, niska početna doza); amjodaron se obično ne mora prekidati', 'Obavezno prekinuti amjodaron i ništa više', 'Tireostatik', 'Radioaktivni jod'], e: 'Za razliku od amjodaronske tireotoksikoze, hipotireoza se jednostavno nadoknađuje levotiroksinom; kod srčanih bolesnika počinje se niskom dozom.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Hipotireoza menja lipide, telesnu masu i ciklus – zato se preklapa sa insulinskom rezistencijom i PCOS-om. Sa druge strane, ista autoimuna žlezda može na početku da prođe kroz fazu viška hormona.', to: ['l_tirtox', 'l_ir', 'l_pcos'] },
    { k: 'sum', pts: ['Najčešći uzrok: Hašimoto (autoimuni); zatim posle operacije/radiojoda, lekovi (amjodaron, litijum, imunoterapija), centralna.', 'Faze: samo anti-TPO → subklinička (TSH ↑, fT4 normalan) → manifestna (TSH ↑, fT4 ↓).', 'anti-TPO = uzrok i rizik; ne prati se ponavljano i ne leči se.', 'Simptomi i „van-štitasti” nalazi: zima, opstipacija, bradikardija, LDL ↑, CK ↑, anemija, prolaktin ↑ (TRH), hiponatremija u teškim oblicima.', 'Subklinička: ponovi za 6–12 nedelja; leči kod TSH > 10, trudnoće/planiranja, mlađih sa simptomima i antitelima; oprez kod starijih.', 'Praćenje: TSH 6–8 nedelja posle promene doze; suprimiran TSH na terapiji = predoziranje.'] },
  ],
  test: [
    { q: 'Najčešći uzrok hipotireoze u zemljama sa dovoljnim unosom joda je:', o: ['Hašimotov tireoiditis', 'Nedostatak joda', 'Tumor hipofize', 'Subakutni tireoiditis'], e: 'Hronični autoimuni tireoiditis.' },
    { q: 'Anti-TPO kod eutireoidne osobe znači:', o: ['Povećan rizik da će se razviti hipotireoza', 'Da odmah treba levotiroksin', 'Da je u pitanju Grejvsova bolest', 'Da je nalaz lažno pozitivan'], e: 'Marker autoimuniteta i rizika (~2–4 %/god).' },
    { q: 'Kod hiperprolaktinemije uvek treba proveriti TSH jer:', o: ['Primarna hipotireoza povećava TRH koji stimuliše prolaktin', 'TSH i prolaktin se mere istom metodom', 'Prolaktin koči štitastu', 'Prolaktinom uvek luči i TSH'], e: 'Lečenje hipotireoze normalizuje prolaktin.' },
    { q: 'Subklinička hipotireoza, TSH 7, žena 38 godina koja ne planira trudnoću i nema simptome. Prvi korak:', o: ['Ponoviti TSH/fT4 i uraditi anti-TPO', 'Levotiroksin doživotno', 'Scintigrafija', 'Ne raditi ništa nikada'], e: 'Potvrda pre odluke.' },
    { q: 'TSH 0,03 kod pacijenta na levotiroksinu (ne zbog karcinoma). Šta to znači?', o: ['Predoziranje – smanjiti dozu', 'Odlična regulacija', 'Grejvsova bolest', 'Centralna hipotireoza'], e: 'Jatrogena subklinička hipertireoza; rizik AF i osteoporoze.' },
    { q: 'Zašto pacijent sa Hašimotom i rastućim potrebama za levotiroksinom treba testiranje na celijakiju?', o: ['Celijakija smanjuje apsorpciju levotiroksina, a autoimune bolesti se udružuju', 'Celijakija izaziva hipertireozu', 'Gluten sadrži jod', 'Celijakija povećava TBG'], e: 'Malapsorpcija + autoimuni „klaster”.' },
    { q: 'Kod koga je TSH 6,5 najverovatnije normalan za godine?', o: ['Osoba od 85 godina', 'Trudnica u 1. trimestru', 'Žena od 30 godina koja planira trudnoću', 'Dete od 10 godina'], e: 'TSH raste sa starenjem; kod trudnica su granice niže.' },
    { q: 'Amjodaronom izazvana hipotireoza se najčešće leči:', o: ['Levotiroksinom, obično bez prekida amjodarona', 'Tireostaticima', 'Hirurški', 'Kortikosteroidima'], e: 'Jednostavna nadoknada.' },
  ],
});

addLesson({
  id: 'l_tirtox', m: 'endo', ic: '🔥', min: 20,
  t: 'Tireotoksikoza: Grejvs, čvorovi i tireoiditisi',
  d: 'Žlezda koja previše pravi, žlezda koja „curi” i hormon spolja – kako ih razlikovati',
  uvod: 'Nizak TSH i visok fT4 kažu samo da hormona ima previše. Najvažnije dijagnostičko pitanje je: <b>odakle</b> dolazi taj višak? Od odgovora zavisi lečenje – a pogrešan odgovor znači lek koji ne pomaže ili čak škodi.',
  pre: ['l_stfiz'],
  cilj: ['razlikuješ tireotoksikozu od hipertireoze', 'svrstaš uzrok u jednu od tri grupe (sinteza, curenje, spolja)', 'objasniš mehanizam Grejvsove bolesti i ulogu TRAb', 'koristiš TRAb, preuzimanje radiojoda, tireoglobulin i SE za razlikovanje', 'pratiš lečenje i prepoznaš opasne neželjene efekte tireostatika'],
  rel: ['l_hipot', 'l_kort'],
  steps: [
    { k: 't', h: 'Tri izvora viška', b: [
      '<b>Tireotoksikoza</b> = previše hormona štitaste žlezde u krvi, bilo odakle. <b>Hipertireoza</b> = posebno stanje kada sama žlezda <b>pravi</b> previše hormona. Sve hipertireoze su tireotoksikoze, ali ne i obrnuto.',
      '<table class="mini"><tr><th>Mehanizam</th><th>Primeri</th><th>Preuzimanje joda</th></tr><tr><td><b>1. Žlezda pravi previše</b> (hipertireoza)</td><td>Grejvsova bolest, toksični adenom, toksična multinodozna struma, (retko) TSH-om, hCG</td><td>visoko</td></tr><tr><td><b>2. Žlezda „curi”</b> (razaranje folikula)</td><td>subakutni, postpartalni i tihi tireoiditis, amjodaron tip 2, imunoterapija</td><td>nisko</td></tr><tr><td><b>3. Hormon spolja</b></td><td>previsoka doza levotiroksina, tajno uzimanje „za mršavljenje”</td><td>nisko</td></tr></table>'],
      key: 'Tireostatici blokiraju SINTEZU. Pomažu samo u grupi 1. Kod „curenja” i spoljašnjeg unosa – ne pomažu.' },
    { k: 'q', q: 'Zašto tireostatik (metimazol) ne pomaže kod subakutnog tireoiditisa?',
      o: ['Višak potiče od izlivanja već stvorenog hormona iz razorenih folikula, a ne od nove sinteze', 'Jer se metimazol ne apsorbuje kod upale', 'Jer subakutni tireoiditis izaziva hipotireozu', 'Pomaže, samo deluje sporije'],
      e: 'Metimazol koči TPO, dakle novu sintezu. Kod tireoiditisa sinteza je zapravo smanjena – hormon „curi” iz oštećenih folikula. Leči se simptomatski (beta-blokator) i protiv upale.' },
    { k: 't', h: 'Grejvsova bolest: lažni TSH', b: [
      'Kod Grejvsove bolesti telo stvara antitela na <b>TSH-receptor (TRAb)</b>. Većina njih je <b>stimulišuća</b> (TSI) – vezuje se za receptor i ponaša se kao TSH koji nikad ne prestaje.',
      ['Žlezda je stalno uključena → difuzno uvećana (struma), dobro prokrvljena, proizvodi mnogo T4 i posebno T3.', 'Prava hipofiza vidi višak hormona i gasi TSH skoro na nulu – ali to ništa ne menja, jer antitela ne slušaju povratnu spregu.', 'Fibroblasti iza oka i u koži potkolenica takođe imaju TSH-receptor → <b>oftalmopatija</b> (izbuljene oči, dvoslike) i pretibijalni miksedem. To su znaci koji postoje samo kod Grejvsa.', 'TRAb prolaze kroz placentu → kod trudnice sa visokim TRAb može doći do hipertireoze ploda/novorođenčeta.'] ],
      key: 'TRAb pozitivan + tireotoksikoza = Grejvs. Oftalmopatija je praktično „potpis” Grejvsove bolesti.' },
    { k: 't', h: 'Kako razlikovati uzroke u laboratoriji', b: [
      ['<b>TRAb</b> – visoko specifičan i osetljiv za Grejvsa (> 95 %).', '<b>Preuzimanje radioaktivnog joda/scintigrafija</b> – visoko i difuzno (Grejvs), fokalno „vrući” čvor (toksični adenom), nisko (tireoiditis, spoljašnji unos).', '<b>Odnos fT3 / fT4</b> – kod Grejvsa i toksičnog čvora pretežno raste T3 (žlezda aktivno pravi više T3); kod tireoiditisa i egzogenog T4 pretežno raste T4.', '<b>Tireoglobulin</b> – kod curenja iz žlezde je visok; kod tajnog uzimanja levotiroksina <b>nizak</b> (sopstvena žlezda je utišana).', '<b>SE i CRP</b> – jako povišeni kod subakutnog tireoiditisa.'] ],
      tip: 'Ultrazvuk sa doplerom pomaže brzo i bez zračenja: pojačan protok (Grejvs) naspram smanjenog (tireoiditis).' },
    { k: 'log', h: 'Misterija iz apoteke', q: 'Žena 32 godine, radi u apoteci, želi da smrša. Palpitacije, gubitak 6 kg. TSH < 0,01, fT4 41 pmol/L, fT3 9 pmol/L. Nema strume ni promena na očima. TRAb negativan, preuzimanje joda nisko. Odakle hormon?',
      s: ['Tireotoksikoza je jasna. Nema strume, nema oftalmopatije, TRAb negativan → Grejvs je malo verovatan.',
        'Nisko preuzimanje joda → žlezda ne pravi hormon. Ostaju dve mogućnosti: tireoiditis (curenje) ili hormon spolja.',
        'Nema bola, SE bi trebalo proveriti. Odnos fT4 prema fT3 je visok – više T4 nego T3, kao kod unosa levotiroksina.',
        'Ključni test: <b>tireoglobulin</b>. Kod curenja (tireoiditis) je visok; kod spoljašnjeg unosa nizak, jer je sopstvena žlezda „ugašena”.',
        'Tireoglobulin nizak → tireotoksikoza od spoljašnjeg unosa hormona (thyrotoxicosis factitia).'],
      z: 'Nisko preuzimanje joda + nizak tireoglobulin = hormon spolja. Nisko preuzimanje + visok tireoglobulin (i često visok SE) = tireoiditis.' },
    { k: 'q', q: 'Žena 41 godina, 3 nedelje posle prehlade ima jak bol u prednjem delu vrata koji se širi ka uvu, temperaturu, žlezda je bolna na dodir. TSH < 0,01, fT4 35, SE 85 mm/h, preuzimanje joda vrlo nisko. Dijagnoza?',
      o: ['Subakutni (de Kervenov) tireoiditis', 'Grejvsova bolest', 'Toksični adenom', 'Hašimoto'],
      e: 'Bolna žlezda + skorašnja virusna infekcija + visok SE + nisko preuzimanje = subakutni tireoiditis. Leči se nesteroidnim antiinflamatornim lekovima ili kortikosteroidima, uz beta-blokator. Nisu potrebni tireostatici.' },
    { k: 't', h: 'Tok tireoiditisa: tri faze', b: [
      'Svaki destruktivni tireoiditis (subakutni, postpartalni, tihi) ima isti tok, jer prati sudbinu folikula:',
      ['<b>1. Tireotoksikoza</b> (nedelje 1–6) – razoreni folikuli izliju zalihu hormona.', '<b>2. Hipotireoza</b> (meseci 2–6) – zalihe su ispražnjene, a ćelije se još oporavljaju.', '<b>3. Oporavak</b> – većina se vrati u eutireozu; deo (posebno postpartalni, sa anti-TPO) ostane trajno hipotireozan.'],
      '<b>Postpartalni tireoiditis</b> se javlja 1–6 meseci posle porođaja, kod oko 5–8 % žena, mnogo češće kod onih sa pozitivnim anti-TPO. Za razliku od subakutnog, bezbolan je i SE nije povišen.'],
      key: 'Tireoiditis = curenje → manjak → oporavak. Zato hipotireozna faza ne znači uvek doživotnu terapiju.' },
    { k: 'tf', h: 'Razlikuj', items: [
      ['Kod postpartalne tireotoksikoze treba razlikovati tireoiditis od Grejvsove bolesti, jer se Grejvs takođe često javlja posle porođaja.', true, 'TRAb, odnos T3/T4 i dopler (ili preuzimanje joda ako žena ne doji) pomažu u razlikovanju. Lečenje je potpuno različito.'],
      ['Toksični adenom („vrući čvor”) obično ima pozitivan TRAb.', false, 'Toksični adenom nastaje od mutacije koja trajno uključi TSH-receptor u jednom čvoru; nije autoimun i TRAb je negativan.'],
      ['Kod hipertireoze je čest nizak holesterol i blago povišena glukoza.', true, 'T3 ubrzava razgradnju LDL-a i povećava stvaranje glukoze i apsorpciju iz creva; dijabetičari se pogoršavaju.'],
    ] },
    { k: 't', h: 'Subklinička hipertireoza', b: [
      'TSH ispod reference, fT4 i fT3 normalni. Uzroci: rana Grejvsova bolest, multinodozna struma (posebno kod starijih), prevelika doza levotiroksina, ali i nehormonski: kortikosteroidi, prvi trimestar trudnoće, oporavak posle teške bolesti.',
      ['Razlikuj <b>TSH 0,1–0,4</b> (blago snižen) od <b>TSH < 0,1</b> (jasno suprimiran) – rizik raste sa stepenom supresije.', 'Kod osoba > 65 godina i kod žena posle menopauze trajno suprimiran TSH nosi rizik od <b>fibrilacije pretkomora</b> i <b>osteoporoze</b>.', 'Uvek ponoviti za 6–12 nedelja pre zaključka.'] ] },
    { k: 't', h: 'Lečenje i laboratorija koja čuva život', b: [
      '<b>Tireostatici</b> (metimazol, propiltiouracil) koče TPO. Dva ozbiljna, retka neželjena efekta treba da zna svaki laborant:',
      ['<b>Agranulocitoza</b> (~0,2–0,5 %, najčešće u prva 3 meseca): naglo nestanu neutrofili. Simptomi su <b>temperatura i bol u grlu</b>. Tada <b>odmah KKS sa diferencijalnom</b> – neutrofili < 0,5 × 10⁹/L su hitan slučaj.', '<b>Hepatotoksičnost</b> – propiltiouracil može izazvati tešku hepatocelularnu povredu (zato se koristi pretežno u 1. trimestru trudnoće); metimazol češće holestatski obrazac.'],
      'Pre početka terapije se radi bazna KKS i jetrini enzimi – jer hipertireoza sama po sebi može da da blagu neutropeniju i povišene enzime, pa je važno znati od čega se kreće.'],
      key: 'Pacijent na tireostaticima + temperatura + grlobolja = KKS istog dana.' },
    { k: 'q', q: 'Pacijentkinja 6 nedelja na metimazolu dolazi sa temperaturom 39 °C i grloboljom. Šta je prioritet?',
      o: ['Hitna KKS sa leukocitarnom formulom (neutrofili)', 'Kontrola TSH', 'Bris grla i čekanje rezultata za 3 dana', 'Povećati dozu metimazola'],
      e: 'Isključiti agranulocitozu. Ako su neutrofili jako sniženi – lek se trajno prekida i pacijent se zbrinjava kao febrilna neutropenija.' },
    { k: 't', h: 'Zašto TSH „zaostaje” posle lečenja', b: [
      'Kada se tireotoksikoza leči, fT4 i fT3 padnu za nekoliko nedelja. Ali TSH može da ostane suprimiran još <b>mesecima</b>: tireotropne ćelije hipofize su dugo bile „ugašene” i sporo se bude.',
      'Zato se u prvih nekoliko meseci lečenja doza tireostatika vodi prema <b>fT4 (i fT3)</b>, a ne prema TSH. Kada se TSH vrati u referencu – ponovo postaje glavni parametar.'],
      key: 'Početak lečenja hipertireoze: prati fT4/fT3. TSH je spor svedok.' },
    { k: 'q', q: 'Posle 8 nedelja metimazola: fT4 13 pmol/L (normalan, nizak-normalan), TSH 0,02 mIU/L. Šta uraditi sa dozom?',
      o: ['Smanjiti ili zadržati dozu – fT4 je normalizovan, TSH samo kasni', 'Povećati dozu jer je TSH i dalje suprimiran', 'Prekinuti lek i uraditi operaciju', 'Dodati levotiroksin'],
      e: 'Povećanje doze zbog niskog TSH vodilo bi u jatrogenu hipotireozu. fT4 je na donjoj polovini – vreme je da se doza smanji.' },
    { k: 'case', h: 'Slučaj: mlada žena sa izbuljenim očima', b: 'Žena 29 godina, 3 meseca ima lupanje srca, drhtanje ruku, nesanicu, gubitak 7 kg uprkos dobrom apetitu. Okolina primećuje da „gleda razrogačeno”. Žlezda difuzno uvećana, nad njom se čuje šum.',
      lab: [['TSH', '< 0,005', 'mIU/L', '0,27–4,2', 'l'], ['fT4', '45', 'pmol/L', '12–22', 'h'], ['fT3', '18,5', 'pmol/L', '3,1–6,8', 'h'], ['TRAb', '9,6', 'IU/L', '< 1,75', 'h'], ['ALP', '165', 'U/L', '35–105', 'h'], ['Holesterol', '3,1', 'mmol/L', '< 5,2', '']],
      qs: [
        { q: 'Dijagnoza?', o: ['Grejvsova bolest', 'Subakutni tireoiditis', 'Toksični adenom', 'Unos levotiroksina'], e: 'Difuzna struma sa šumom, oftalmopatija, TRAb pozitivan, izrazito visok fT3.' },
        { q: 'Zašto je fT3 srazmerno više povišen od fT4?', o: ['Stimulisana žlezda pojačano pravi T3 i pojačano pretvara T4 u T3', 'Laboratorijska greška', 'Bubreg ne izlučuje T3', 'T3 je vezan za TBG'], e: 'Aktivna hiperfunkcija žlezde „gura” T3 – suprotno od curenja hormona i egzogenog T4.' },
        { q: 'Zašto je ALP povišen?', o: ['Ubrzana koštana pregradnja pod uticajem T3', 'Holestaza od Grejvsa', 'Trudnoća', 'Metastaze'], e: 'Koštana frakcija ALP raste; dugoročno – gubitak koštane mase.' },
        { q: 'Šta se radi pre uvođenja metimazola?', o: ['Bazna KKS i jetrini enzimi', 'Samo TSH', 'Biopsija štitaste', 'Ništa'], e: 'Da bi se kasnije znalo da li je promena posledica leka ili bolesti.' },
      ] },
    { k: 'case', h: 'Slučaj: posle porođaja', b: 'Žena 31 godina, 3 meseca posle porođaja, doji. Nervozna je, loše spava, srce lupa. Žlezda nije bolna i nije znatno uvećana. Pre trudnoće je nađen anti-TPO pozitivan.',
      lab: [['TSH', '0,02', 'mIU/L', '0,27–4,2', 'l'], ['fT4', '28', 'pmol/L', '12–22', 'h'], ['fT3', '6,9', 'pmol/L', '3,1–6,8', 'h'], ['TRAb', '0,9', 'IU/L', '< 1,75', ''], ['SE', '12', 'mm/h', '< 20', '']],
      qs: [
        { q: 'Najverovatnije?', o: ['Postpartalni (tihi) tireoiditis – tireotoksična faza', 'Grejvsova bolest', 'Subakutni tireoiditis', 'Toksični adenom'], e: 'Vremenski okvir, bezbolnost, normalan SE, TRAb negativan, anti-TPO + i pretežno porast T4.' },
        { q: 'Šta očekuješ za 2–3 meseca?', o: ['Moguću hipotireoznu fazu, pa oporavak (ali i rizik trajne hipotireoze)', 'Postepeno pogoršanje tireotoksikoze', 'Oftalmopatiju', 'Ništa – stanje je trajno'], e: 'Tok tireoiditisa: curenje → manjak → oporavak. Kontrola TSH na 4–8 nedelja; kod anti-TPO + godišnje i dugoročno.' },
        { q: 'Lečenje sada?', o: ['Simptomatski beta-blokator (pogodan uz dojenje) ako je potrebno; bez tireostatika', 'Metimazol u visokoj dozi', 'Radioaktivni jod', 'Operacija'], e: 'Tireostatici ne pomažu kod curenja. Radioaktivni jod je kontraindikovan tokom dojenja.' },
      ] },
    { k: 'veza', h: 'Poveži', b: 'Višak hormona štitaste ubrzava i razgradnju kortizola – kod pacijenta sa skrivenom adrenalnom insuficijencijom tireotoksikoza može da izazove krizu. Isti princip kao u lekciji o osama: uvek misli na više osa odjednom.', to: ['l_adins', 'l_hipot'] },
    { k: 'sum', pts: ['Tireotoksikoza = višak hormona; hipertireoza = žlezda pravi previše.', 'Tri izvora: sinteza (Grejvs, toksični čvorovi), curenje (tireoiditisi), spolja (LT4).', 'Grejvs: TRAb stimulišu TSH-receptor; difuzna struma, oftalmopatija, T3 dominira.', 'Razlikovanje: TRAb, preuzimanje joda, odnos T3/T4, tireoglobulin (nizak kod spoljašnjeg unosa), SE (subakutni).', 'Tireoiditis: tireotoksikoza → hipotireoza → oporavak; tireostatici ne pomažu.', 'Tireostatici: agranulocitoza (temperatura + grlobolja → odmah KKS), hepatotoksičnost.', 'Na početku lečenja prati fT4/fT3 – TSH ostaje suprimiran mesecima.'] },
  ],
  test: [
    { q: 'Koja tvrdnja je tačna?', o: ['Svaka hipertireoza je tireotoksikoza, ali svaka tireotoksikoza nije hipertireoza', 'Tireotoksikoza i hipertireoza su isto', 'Tireoiditis je oblik hipertireoze', 'Unos levotiroksina je hipertireoza'], e: 'Hipertireoza = žlezda pravi previše.' },
    { q: 'Tireotoksikoza, nisko preuzimanje joda, nizak tireoglobulin. Uzrok?', o: ['Egzogeni unos hormona', 'Subakutni tireoiditis', 'Grejvs', 'Toksični adenom'], e: 'Sopstvena žlezda je utišana.' },
    { q: 'Oftalmopatija se javlja kod Grejvsa jer:', o: ['Fibroblasti orbite imaju TSH-receptor na koji deluju TRAb', 'Višak T3 direktno oštećuje mišiće oka', 'Nizak TSH oštećuje oko', 'Jod se nakuplja u orbiti'], e: 'Autoimuni proces na zajedničkom antigenu.' },
    { q: 'Najvažnija analiza kod pacijenta na metimazolu sa temperaturom i grloboljom:', o: ['KKS sa diferencijalnom', 'TSH', 'fT3', 'CRP sutra'], e: 'Agranulocitoza.' },
    { q: 'Bolna štitasta, visok SE, nisko preuzimanje joda:', o: ['Subakutni tireoiditis', 'Postpartalni tireoiditis', 'Grejvs', 'Toksična multinodozna struma'], e: 'De Kervenov tireoiditis.' },
    { q: 'U prvim mesecima lečenja hipertireoze dozu vodiš prema:', o: ['fT4 i fT3', 'TSH', 'anti-TPO', 'Tireoglobulinu'], e: 'TSH kasni mesecima.' },
    { q: 'Toksični adenom:', o: ['Nastaje mutacijom koja trajno aktivira TSH-receptor u čvoru; TRAb negativan', 'Ima uvek pozitivan TRAb', 'Je oblik tireoiditisa', 'Ima nisko preuzimanje joda u čvoru'], e: 'Vrući čvor, ostatak žlezde suprimiran.' },
    { q: 'Postpartalni tireoiditis je najčešći kod žena:', o: ['Sa pozitivnim anti-TPO', 'Sa pozitivnim TRAb', 'Sa nedostatkom joda', 'Koje ne doje'], e: 'Autoimuna podloga.' },
  ],
});
