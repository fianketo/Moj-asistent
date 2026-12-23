/* Modul: Infektivna serologija – principi (IgM/IgG, aviditet), TORCH, H. pylori, EBV, Borrelia, vežbaonica */
'use strict';
MODS.push({ id: 'ser', t: 'Infektivna serologija', ic: '🛡️', d: 'IgM, IgG i aviditet; TORCH u trudnoći (toksoplazma, rubela, CMV, HSV, parvovirus B19, sifilis), Helicobacter pylori, EBV (mononukleoza), Borrelia (Lajmska bolest) – kako čitati kombinacije antitela i izbeći lažne zaključke' });

const F_IGK = LINE({ xmax: 52, ymax: 110, ymin: 0, xt: [0, 4, 8, 12, 26, 52], yt: [], xl: 'nedelje od infekcije', yl: 'nivo antitela', al: 'Tipična kinetika IgM i IgG', vx: [[1, 'infekcija']],
  s: [{ p: [[1, 0], [2, 30], [3, 80], [4, 95], [6, 70], [8, 45], [12, 25], [16, 14], [26, 8], [40, 6], [52, 5]], c: 'b', l: 'IgM (može trajati mesecima!)', lx: 13, ly: 36, la: 'start' },
    { p: [[1, 0], [2, 4], [3, 18], [4, 40], [6, 70], [8, 88], [12, 98], [26, 92], [52, 88]], c: 'a', l: 'IgG (doživotno)', lx: 26, ly: 104, la: 'start' }] });
const F_AVI = LINE({ xmax: 24, ymax: 100, ymin: 0, xt: [0, 4, 8, 12, 16, 20, 24], yt: [20, 40, 60, 80, 100], xl: 'nedelje od infekcije', yl: 'aviditet IgG (%)', al: 'Sazrevanje aviditeta', thr: [[60, 'visok'], [30, 'nizak']],
  s: [{ p: [[2, 8], [4, 14], [8, 24], [12, 36], [16, 52], [20, 64], [24, 72]], c: 'a', dots: true, l: 'aviditet', lx: 23.5, ly: 80 }] });

/* ================= 1. PRINCIPI ================= */
addLesson({
  id: 'l_serosn', m: 'ser', ic: '🧭', min: 20,
  t: 'Serologija: IgM, IgG i aviditet',
  d: 'Kako telo pravi antitela i zašto IgM ne znači uvek „sveže”, serokonverzija i porast titra, aviditet IgG, prozor bez antitela, lažno pozitivni IgM, imunosupresija, potvrdni testovi (imunoblot), unakrsne reakcije',
  uvod: 'Serologija ne traži mikroorganizam, nego <b>trag koji je imunski sistem ostavio</b> – antitela. Zato uvek kasni za infekcijom, zavisi od imunskog sistema pacijenta i ostaje pozitivna i kada je infekcija davno prošla. Ko razume <b>vreme</b> (kada se koje antitelo pojavljuje i nestaje), tumači serologiju ispravno; ko čita samo „pozitivno/negativno”, greši – i u trudnoći to može značiti nepotreban strah ili čak prekid željene trudnoće.',
  pre: [],
  cilj: ['nacrtaš kinetiku IgM i IgG', 'objasniš zašto IgM ne dokazuje svežu infekciju', 'koristiš aviditet IgG za određivanje vremena infekcije', 'prepoznaš serokonverziju, prozor i unakrsne reakcije', 'znaš zašto se pozitivan skrining potvrđuje'],
  rel: ['l_torch', 'l_ebv', 'l_bor', 'l_hp', 'l_servez', 'l_tmosn'],
  steps: [
    { k: 't', h: 'Redosled antitela', b: [
      ['<b>Prozor</b> (prvih 1–2 nedelje): infekcija postoji, antitela još nema – serologija je <b>negativna</b>. Kod sumnje na sveže oboljenje – ponoviti za 2–3 nedelje.', '<b>IgM</b> se pojavljuje prvi (1–2 nedelje), vrh za 2–4 nedelje, zatim pada – ali kod mnogih infekcija (toksoplazma, CMV, Borrelia, rubela posle vakcine) <b>ostaje merljiv mesecima, pa i godinama</b> („rezidualni IgM”).', '<b>IgG</b> se pojavljuje 1–2 nedelje kasnije, raste nedeljama i obično ostaje <b>doživotno</b> – znak da je osoba bila u kontaktu (ili je vakcinisana) i najčešće zaštićena.', 'Kod <b>reaktivacije</b> (CMV, EBV, HSV) i ponovne infekcije IgM može ponovo blago porasti, a IgG skočiti.'],
      'Dakle: <b>IgG negativan</b> = nije bilo kontakta (osetljiva osoba) ili je prerano; <b>IgG pozitivan, IgM negativan</b> = stara infekcija; <b>IgM pozitivan</b> = sveža infekcija, ostatak stare, reaktivacija ili lažno pozitivan rezultat – to se tek mora razrešiti.'],
      v: F_IGK,
      key: 'IgM pozitivan ≠ sveža infekcija. On je samo pitanje na koje odgovaraju IgG, aviditet i ponovljeni uzorak.' },
    { k: 't', h: 'Aviditet: koliko je antitelo „zrelo”', b: [
      'Na početku imunskog odgovora IgG antitela se vezuju za antigen <b>slabo</b> (nizak aviditet). Tokom nedelja i meseci B-limfociti „vežbaju” (afinitetno sazrevanje) i prave antitela koja se vezuju sve čvršće. Test meri koliko antitela ostane vezano kada se doda supstanca koja raskida slabe veze (urea).',
      ['<b>Visok aviditet</b> = infekcija je bila pre više od ~3–4 meseca (tačna granica zavisi od testa i mikroorganizma) – <b>to je najkorisniji nalaz</b>: kod trudnice u prvom trimestru isključuje infekciju u trudnoći.', '<b>Nizak aviditet</b> govori u prilog sveže infekcije, ali je ne dokazuje – kod nekih osoba (i u trudnoći, posle terapije) aviditet sazreva sporo i ostaje nizak mesecima.', 'Granična vrednost („siva zona”) – ne zaključuje se, ponavlja se ili traži druga metoda.'] ],
      v: F_AVI,
      key: 'Visok aviditet isključuje svežu infekciju (poslednja ~3–4 meseca). Nizak je samo sumnja.' },
    { k: 't', h: 'Dokaz sveže infekcije', b: [
      ['<b>Serokonverzija</b>: IgG negativan u prvom uzorku, pozitivan u drugom – <b>najjači dokaz</b> sveže infekcije. Zato je dragoceno kada trudnica ima negativan nalaz sa početka trudnoće (ili od ranije) – i zato se serum često <b>čuva</b> u laboratoriji.', '<b>Značajan porast IgG</b> između dva uzorka uzeta u razmaku 2–3 nedelje, <b>testirana zajedno, u istoj seriji</b> (parni serumi) – inače je razlika često samo analitička varijacija (videti RCV).', '<b>IgM + nizak aviditet + klinička slika</b> – uverljivo, ali ne apsolutno.'] ] },
    { k: 't', h: 'Lažno pozitivni IgM i unakrsne reakcije', b: [
      ['<b>Poliklonska aktivacija B-limfocita</b>: kod akutne EBV infekcije (i CMV) B-ćelije prave mnoštvo nespecifičnih IgM – pa su IgM na CMV, toksoplazmu, rubelu, parvovirus, Borreliju često „pozitivni”. Pravilo: kod više istovremeno pozitivnih IgM – prvo proveri EBV.', '<b>Reumatoidni faktor</b> (IgM protiv IgG) vezuje IgG specifičan za antigen i lažno daje „IgM” signal; savremeni testovi ga uklanjaju, ali ne uvek potpuno.', '<b>Autoimune bolesti, trudnoća</b>, nedavne vakcinacije (rubela, MMR) i transfuzije/IVIG (pasivno preneti IgG!).', 'Unakrsne reakcije srodnih mikroorganizama: Borrelia ↔ treponema (sifilis), HSV-1 ↔ HSV-2 (zato tipski specifični testovi), EBV ↔ CMV.'],
      'Zato se pozitivan rezultat osetljivog skrining testa (ELISA, hemiluminiscencija) kod Borrelije, sifilisa, HIV-a potvrđuje <b>specifičnijim</b> testom (imunoblot) – „dvostepeno testiranje”.'],
      key: 'Više IgM pozitivnih odjednom → misli na EBV, RF, autoimunost. Pozitivan skrining → potvrdni test.' },
    { k: 't', h: 'Kada serologija ne radi', b: [
      ['<b>Imunosupresija</b> (transplantacija, hemoterapija, biološka terapija, HIV, hipogamaglobulinemija): antitela kasne ili izostaju – koristi se direktni dokaz mikroorganizma (PCR, antigen).', '<b>Novorođenče</b>: IgG prelazi placentu – IgG kod deteta do ~12–18 meseci može biti <b>majčin</b>. Infekciju deteta dokazuje IgM (ne prolazi placentu), IgA ili porast/održavanje IgG posle 12 meseci, odnosno direktne metode.', '<b>Posle transfuzije plazme/IVIG</b> – pasivno preneti IgG mesecima.', '<b>Rano lečena infekcija</b> (npr. erythema migrans) – antitela mogu izostati.'] ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Pozitivan IgM uvek znači da je infekcija trajala manje od mesec dana.', false, 'IgM često ostaje merljiv mesecima, a može biti i lažno pozitivan.'],
      ['Visok aviditet IgG u 10. nedelji trudnoće isključuje infekciju nastalu tokom trudnoće.', true, 'Visok aviditet znači infekciju pre više od ~3–4 meseca, tj. pre začeća.'],
      ['Pozitivan IgG kod deteta od 4 meseca dokazuje da je dete preležalo infekciju.', false, 'To mogu biti majčina IgG antitela preneta kroz placentu.'],
      ['Parni serumi se testiraju u istoj seriji.', true, 'Tako se izbegava da analitička varijacija izgleda kao porast titra.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'TORCH, EBV, Borrelia i H. pylori primenjuju ove principe; heterofilna antitela i RCV iz drugih modula.', to: ['l_torch', 'l_ebv', 'l_bor', 'l_hp', 'l_servez', 'l_ref'] },
    { k: 'sum', pts: ['Prozor → IgM → IgG; IgM može trajati mesecima, IgG doživotno.', 'IgG−: osetljiv (ili prerano); IgG+ IgM−: stara infekcija; IgM+: tek treba razrešiti.', 'Aviditet: visok isključuje svežu infekciju (~3–4 meseca); nizak samo sumnja.', 'Najjači dokaz: serokonverzija; parni serumi u istoj seriji.', 'Lažni IgM: EBV (poliklonska aktivacija), RF, autoimunost, vakcine.', 'Imunosupresija i novorođenčad – serologija nepouzdana; majčin IgG do 12–18 meseci.'] },
  ],
  test: [
    { q: 'IgG negativan, IgM negativan kod trudnice:', o: ['Osetljiva – nije bilo kontakta (ili je prerano)', 'Imuna', 'Sveža infekcija', 'Stara infekcija'], e: 'Nema antitela.' },
    { q: 'IgG pozitivan, IgM pozitivan, aviditet visok:', o: ['Infekcija pre više od 3–4 meseca, IgM rezidualan', 'Sveža infekcija', 'Lažno pozitivan IgG', 'Osetljiva osoba'], e: 'Visok aviditet.' },
    { q: 'Najjači dokaz sveže infekcije:', o: ['Serokonverzija IgG', 'Pozitivan IgM', 'Visok IgG', 'Nizak aviditet'], e: 'Negativan pa pozitivan IgG.' },
    { q: 'Istovremeno pozitivni IgM na CMV, toksoplazmu i parvovirus:', o: ['Proveriti EBV i RF – verovatno nespecifični IgM', 'Tri sveže infekcije', 'Imunodeficijencija', 'Ništa ne raditi'], e: 'Poliklonska aktivacija.' },
  ],
});

/* ================= 2. TORCH ================= */
const SVG_TORCHA = `<svg viewBox="0 0 330 240" role="img" aria-label="Algoritam IgG/IgM u trudnoći">${MK('mto')}
<rect x="90" y="6" width="150" height="34" rx="10" class="bxW"/><text x="165" y="28" text-anchor="middle" class="b">IgG i IgM u trudnoći</text>
<rect x="4" y="64" width="100" height="56" rx="10" class="bx"/><text x="54" y="82" text-anchor="middle" class="sm b">IgG − IgM −</text><text x="54" y="97" text-anchor="middle" class="sm">osetljiva:</text><text x="54" y="111" text-anchor="middle" class="sm">prevencija, ponoviti</text>
<rect x="115" y="64" width="100" height="56" rx="10" class="bxA"/><text x="165" y="82" text-anchor="middle" class="sm b">IgG + IgM −</text><text x="165" y="97" text-anchor="middle" class="sm">stara infekcija</text><text x="165" y="111" text-anchor="middle" class="sm">(zaštićena*)</text>
<rect x="226" y="64" width="100" height="56" rx="10" class="bxB"/><text x="276" y="82" text-anchor="middle" class="sm b">IgM +</text><text x="276" y="97" text-anchor="middle" class="sm">sveža? rezidualna?</text><text x="276" y="111" text-anchor="middle" class="sm">lažna?</text>
<path d="M130 40L60 62M165 40V62M200 40L270 62" class="ln" marker-end="url(#mto)"/>
<rect x="160" y="144" width="166" height="44" rx="10" class="bx"/><text x="243" y="162" text-anchor="middle" class="sm b">aviditet IgG</text><text x="243" y="177" text-anchor="middle" class="sm">+ ranije sačuvan serum</text>
<path d="M276 120V142" class="ln" marker-end="url(#mto)"/>
<rect x="160" y="202" width="78" height="34" rx="8" class="bxA"/><text x="199" y="217" text-anchor="middle" class="sm b">visok</text><text x="199" y="230" text-anchor="middle" class="sm">pre trudnoće</text>
<rect x="248" y="202" width="78" height="34" rx="8" class="bxB"/><text x="287" y="217" text-anchor="middle" class="sm b">nizak / IgG −</text><text x="287" y="230" text-anchor="middle" class="sm">specijalista</text>
<path d="M220 188L205 200M266 188L281 200" class="ln" marker-end="url(#mto)"/>
<text x="4" y="150" class="sm">* CMV i HSV mogu se</text><text x="4" y="164" class="sm">reaktivirati; rizik za</text><text x="4" y="178" class="sm">plod mnogo manji nego</text><text x="4" y="192" class="sm">kod primarne infekcije</text></svg>`;
addLesson({
  id: 'l_torch', m: 'ser', ic: '🤰', min: 26,
  t: 'TORCH: infekcije u trudnoći',
  d: 'Toksoplazma, rubela, citomegalovirus, herpes simpleks i „ostali” (parvovirus B19, sifilis, varičela): šta znače IgG, IgM i aviditet, kada je rizik za plod, kako tumačiti nalaz u prvom trimestru',
  uvod: 'TORCH je skraćenica za infekcije koje mogu preći na plod: <b>T</b>oksoplazma, <b>O</b>stale (sifilis, parvovirus B19, varičela, Zika…), <b>R</b>ubela, <b>C</b>itomegalovirus, <b>H</b>erpes simpleks. Opasna je uglavnom <b>primarna</b> infekcija majke tokom trudnoće (prva u životu), naročito u prvom trimestru. Najvažnije pitanje koje laboratorija treba da odgovori je: <b>da li je infekcija nastala pre ili posle začeća?</b>',
  pre: ['l_serosn'],
  cilj: ['tumačiš kombinacije IgG/IgM za svaki TORCH uzročnik', 'koristiš aviditet u prvom trimestru', 'znaš kada je rizik za plod najveći', 'prepoznaš parvovirus B19 kao uzrok aplastične krize i hidropsa', 'čitaš sifilisnu serologiju (treponemski i netreponemski testovi)'],
  rel: ['l_serosn', 'l_trud', 'l_ebv', 'l_hemol', 'l_servez'],
  steps: [
    { k: 't', h: 'Opšti algoritam', b: [
      'Najbolje je testiranje <b>pre trudnoće</b> ili na samom početku: negativan IgG znači da je žena osetljiva (treba je savetovati i eventualno ponavljati test), pozitivan IgG bez IgM – da je infekcija stara.',
      ['Svaki <b>pozitivan IgM</b> u trudnoći: ponoviti istim testom, uraditi <b>aviditet IgG</b>, potražiti ranije sačuvane serume (serokonverzija?).', 'Laboratorija često čuva serum – kasniji uzorak se testira paralelno sa ranijim.', 'Konačna odluka (amniocenteza, terapija) pripada specijalisti fetomaternalne medicine i infektologu; laboratorija pruža vremenski okvir.'] ],
      v: SVG_TORCHA },
    { k: 't', h: 'Toksoplazma', b: [
      '<i>Toxoplasma gondii</i> – parazit; infekcija preko nedovoljno termički obrađenog mesa, neopranog povrća, mačjeg izmeta. Kod odraslih obično bez simptoma ili sa limfadenopatijom.',
      ['<b>Rizik za plod</b>: verovatnoća prenosa <b>raste</b> sa trajanjem trudnoće (1. trimestar ~10–15 %, 3. trimestar 60–70 %), ali je <b>težina oštećenja najveća rano</b> (hidrocefalus, horioretinitis, kalcifikacije).', '<b>IgM</b> kod toksoplazme često traje <b>godinu dana i duže</b> – zato je pozitivan IgM vrlo često rezidualan.', '<b>Aviditet</b> je ovde najkorisniji: visok aviditet u prvih 12–16 nedelja trudnoće praktično isključuje infekciju u trudnoći.', 'Kod sveže infekcije – terapija (spiramicin, kasnije kombinacija) smanjuje prenos; prenatalna dijagnostika iz plodove vode.'] ],
      key: 'Toksoplazma: IgM dugo traje → aviditet. Prenos češći kasnije, oštećenje teže ranije.' },
    { k: 't', h: 'Rubela', b: [
      ['Kongenitalni rubela sindrom (srce, oči – katarakta, gluvoća) – najveći rizik u prvih 12 nedelja (do 90 %), posle 20. nedelje mali.', 'Većina žena je <b>vakcinisana</b> (MMR) – pozitivan IgG je očekivan. IgG ≥ 10 IU/mL se smatra zaštitnim (granice zavise od testa).', '<b>IgM</b> rubele je čest <b>lažno pozitivan</b> (parvovirus B19, EBV, RF) ili rezidualan posle vakcine. Bez kontakta sa obolelim i bez osipa, izolovan IgM uz stabilan IgG i visok aviditet nije sveža rubela.', 'Seronegativnim ženama vakcina se daje <b>posle porođaja</b> (živa vakcina – ne u trudnoći; trudnoću odložiti 1 mesec posle vakcine).'] ] },
    { k: 't', h: 'Citomegalovirus (CMV)', b: [
      'CMV je <b>najčešća kongenitalna infekcija</b> (~0,5–1 % novorođenčadi) i vodeći infektivni uzrok urođene gluvoće. Prenosi se pljuvačkom i urinom male dece (zato su majke u kontaktu sa decom iz vrtića u većem riziku).',
      ['<b>Primarna infekcija</b> u trudnoći: prenos na plod ~30–40 %, oštećenje najteže u prvom trimestru.', '<b>Reaktivacija ili reinfekcija</b> (žena je već bila IgG pozitivna): prenos ~1–2 % i obično blaži tok – zato je IgG pozitivna žena relativno zaštićena, ali ne potpuno.', '<b>IgM</b> može trajati mesecima, javlja se i pri reaktivaciji, i lažno je pozitivan kod EBV-a → <b>aviditet</b> (nizak < ~3 meseca od infekcije).', 'Novorođenče: kongenitalna infekcija se potvrđuje direktnim dokazom virusa u urinu ili pljuvački <b>u prve 3 nedelje</b> života (kasnije se ne može razlikovati od infekcije posle rođenja).', 'Kod odraslih CMV može izazvati mononukleozni sindrom sa negativnim monospot testom, limfocitozom i blagim porastom transaminaza – slično EBV-u.'] ],
      key: 'CMV: primarna infekcija u trudnoći = najveći rizik; IgG+ pre trudnoće = mali rizik. IgM → aviditet.' },
    { k: 't', h: 'Herpes simpleks (HSV)', b: [
      ['Opasnost za novorođenče je uglavnom <b>tokom porođaja</b> – najveća kada majka dobije <b>primarnu genitalnu infekciju u poslednjem trimestru</b> (nema vremena da prenese antitela).', 'Koriste se <b>tipski specifični IgG</b> testovi (glikoprotein G1 za HSV-1, G2 za HSV-2) – stari testovi nisu razlikovali tipove.', '<b>IgM za HSV se ne koristi</b> – nespecifičan, javlja se i pri reaktivaciji.', 'Aktivna lezija se dokazuje direktno (PCR iz brisa), ne serologijom.'] ] },
    { k: 't', h: 'Parvovirus B19: veza sa hematologijom', b: [
      'Parvovirus B19 (peta bolest, „ošamareni obrazi” kod dece) se razmnožava u <b>prekursorima eritrocita</b> u kostnoj srži (vezuje se za P-antigen krvne grupe) i zaustavlja eritropoezu na ~1–2 nedelje.',
      ['Kod zdravih – neprimetno (eritrociti žive 120 dana). Kod osoba sa <b>skraćenim životom eritrocita</b> (sferocitoza, srpasta anemija, talasemija, autoimuna hemolitička anemija) → <b>aplastična kriza</b>: nagli pad Hb, <b>retikulociti ≈ 0</b>, bez porasta bilirubina.', 'Kod imunosuprimiranih – hronična aplazija crvene loze.', 'Kod <b>ploda</b> (posebno 9.–20. nedelja): teška anemija → srčana insuficijencija → <b>fetalni hidrops</b> (~3–10 % inficiranih); prati se doplerom srednje cerebralne arterije, intrauterina transfuzija.', 'Kod odraslih: simetrični artritis malih zglobova (liči na reumatoidni!), prolazna leukopenija i trombocitopenija.', 'Serologija: IgM pozitivan (2–3 meseca), IgG doživotno; kod imunosuprimiranih – PCR.'] ],
      key: 'Hemolitička anemija + nagli pad Hb + retikulociti 0 → parvovirus B19 aplastična kriza.' },
    { k: 't', h: 'Sifilis: dva tipa testova', b: [
      ['<b>Treponemski testovi</b> (TPHA/TPPA, ELISA/CLIA, imunoblot) – antitela specifična za <i>Treponema pallidum</i>; ostaju <b>pozitivni doživotno</b>, i posle izlečenja. Govore „ikada inficiran”.', '<b>Netreponemski testovi</b> (RPR, VDRL) – antitela na kardiolipin (lipid oštećenih ćelija); titar prati <b>aktivnost</b> bolesti i <b>pada posle uspešnog lečenja</b> (pad ≥ 4 puta = dobar odgovor). Lažno pozitivni: trudnoća, autoimune bolesti (antifosfolipidni sindrom!), starost, druge infekcije – ali tada je treponemski test negativan.', 'Danas se najčešće prvo radi treponemski test (automatizovan), pa RPR za aktivnost.'],
      '<table class="mini"><tr><th>Treponemski</th><th>RPR</th><th>Tumačenje</th></tr><tr><td>−</td><td>−</td><td>nema sifilisa (ili vrlo rana faza)</td></tr><tr><td>+</td><td>+</td><td>aktivni ili nedavno lečeni sifilis</td></tr><tr><td>+</td><td>−</td><td>lečen ranije (ili kasni latentni) – drugi treponemski test za potvrdu</td></tr><tr><td>−</td><td>+</td><td>lažno pozitivan RPR (trudnoća, APS, autoimunost)</td></tr></table>',
      'U trudnoći sifilis prelazi na plod u svakom trimestru; lečenje penicilinom je efikasno – zato se testira na početku trudnoće.'],
      key: 'Treponemski = ikada (doživotno). RPR = aktivnost (pada posle terapije). Samo RPR+ → misli na APS i trudnoću.' },
    { k: 'case', h: 'Slučaj: pozitivan IgM u 9. nedelji', b: 'Trudnica 29 godina, 9. nedelja, prvi pregled. Bez simptoma. Ima dete od 3 godine koje ide u vrtić.',
      lab: [['CMV IgG', 'pozitivan (85 AU/mL)', '', '', 'h'], ['CMV IgM', 'pozitivan (1,4 indeks)', '', '< 1,0', 'h'], ['CMV IgG aviditet', '78 %', '', '> 60 % visok', ''], ['Toksoplazma IgG / IgM', '− / −', '', '', ''], ['Rubela IgG', '62 IU/mL', '', '≥ 10', ''], ['EBV VCA IgM', 'negativan', '', '', '']],
      qs: [
        { q: 'Tumačenje CMV nalaza?', o: ['Infekcija pre trudnoće (visok aviditet); IgM rezidualan ili od reaktivacije – rizik za plod mali', 'Primarna CMV infekcija u trudnoći – visok rizik', 'Lažno pozitivan IgG', 'Osetljiva na CMV'], e: 'Aviditet 78 % znači da je infekcija bila pre više od ~3–4 meseca, tj. pre začeća. Reaktivacija nosi rizik ~1–2 %, uglavnom blag.' },
        { q: 'Šta joj savetovati za toksoplazmu?', o: ['Osetljiva je – higijenske mere (meso, povrće, mačji pesak) i ponavljanje testa tokom trudnoće prema protokolu', 'Imuna je', 'Terapija spiramicinom', 'Prekid trudnoće'], e: 'IgG negativan = nije bilo kontakta.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Kod toksoplazme IgM može ostati pozitivan više od godinu dana.', true, 'Zato je aviditet ključan.'],
      ['Žena koja je CMV IgG pozitivna pre trudnoće ne može preneti CMV na plod.', false, 'Može (reaktivacija, reinfekcija), ali je rizik mnogo manji (~1–2 %).'],
      ['IgM za HSV pouzdano dokazuje primarnu infekciju.', false, 'Javlja se i u reaktivaciji; koriste se tipski specifični IgG i PCR lezije.'],
      ['Posle uspešnog lečenja sifilisa treponemski test postaje negativan.', false, 'Ostaje pozitivan doživotno; pada titar RPR.'],
      ['Parvovirus B19 kod bolesnika sa sferocitozom može izazvati nagli pad Hb sa retikulocitima blizu nule.', true, 'Aplastična kriza.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi serologije; trudnoća; EBV (lažni IgM); hemolitičke anemije i retikulociti.', to: ['l_serosn', 'l_trud', 'l_ebv', 'l_hemol', 'l_servez'] },
    { k: 'sum', pts: ['Ključno pitanje: infekcija pre ili posle začeća → IgG, IgM, aviditet, sačuvani serum.', 'Toksoplazma: IgM dugo traje; prenos raste sa trajanjem trudnoće, težina pada.', 'Rubela: vakcinisane IgG+; IgM često lažan; vakcina posle porođaja.', 'CMV: najčešća kongenitalna; primarna infekcija 30–40 % prenosa, reaktivacija 1–2 %; novorođenče – urin/pljuvačka u prve 3 nedelje.', 'HSV: tipski IgG, ne IgM; rizik pri porođaju.', 'Parvovirus B19: aplastična kriza (retikulociti 0), hidrops ploda.', 'Sifilis: treponemski doživotno, RPR prati aktivnost.'] },
  ],
  test: [
    { q: 'Toksoplazma IgG+, IgM+, aviditet nizak u 10. nedelji:', o: ['Moguća infekcija u poslednjih ~4 meseca – specijalista, eventualno prenatalna dijagnostika', 'Sigurno stara infekcija', 'Osetljiva', 'Lažno pozitivan IgG'], e: 'Nizak aviditet ne dokazuje, ali ne isključuje svežu infekciju.' },
    { q: 'Najčešća kongenitalna infekcija:', o: ['CMV', 'Rubela', 'Toksoplazma', 'Sifilis'], e: '~0,5–1 % novorođenčadi.' },
    { q: 'RPR pozitivan 1:2, TPHA negativan, trudnica sa ranijim pobačajima:', o: ['Lažno pozitivan RPR – misliti na antifosfolipidni sindrom', 'Aktivni sifilis', 'Lečeni sifilis', 'Neurosifilis'], e: 'Kardiolipinska antitela.' },
    { q: 'Talasemija intermedija, nagli pad Hb sa 95 na 52, retikulociti 0,1 %:', o: ['Parvovirus B19 aplastična kriza', 'Hemolitička kriza', 'Krvarenje', 'Manjak folata'], e: 'Kod hemolize bi retikulociti rasli.' },
    { q: 'Kongenitalni CMV se dokazuje:', o: ['Virusom u urinu/pljuvački u prve 3 nedelje', 'IgG kod deteta sa 6 meseci', 'IgG kod majke', 'RPR'], e: 'IgG može biti majčin; posle 3 nedelje ne zna se kada je inficirano.' },
  ],
});

/* ================= 3. H. PYLORI ================= */
const SVG_HP = `<svg viewBox="0 0 330 230" role="img" aria-label="Izbor testa za H. pylori">${MK('mhp')}
<rect x="90" y="4" width="150" height="40" rx="10" class="bxW"/><text x="165" y="22" text-anchor="middle" class="b">H. pylori – koji test?</text><text x="165" y="37" text-anchor="middle" class="sm">pitanje: da li je sada prisutan</text>
<rect x="4" y="66" width="156" height="72" rx="10" class="bxA"/><text x="82" y="85" text-anchor="middle" class="sm b">Aktivna infekcija</text><text x="82" y="101" text-anchor="middle" class="sm">urea izdisajni test</text><text x="82" y="116" text-anchor="middle" class="sm">ili antigen u stolici</text><text x="82" y="131" text-anchor="middle" class="sm">(± biopsija kod gastroskopije)</text>
<rect x="170" y="66" width="156" height="72" rx="10" class="bx"/><text x="248" y="85" text-anchor="middle" class="sm b">Serologija (IgG)</text><text x="248" y="101" text-anchor="middle" class="sm">„ikada inficiran”</text><text x="248" y="116" text-anchor="middle" class="sm">ostaje + mesecima-godinama</text><text x="248" y="131" text-anchor="middle" class="sm">posle eradikacije</text>
<path d="M140 44L90 64M190 44L240 64" class="ln" marker-end="url(#mhp)"/>
<rect x="4" y="156" width="156" height="70" rx="10" class="bxB"/><text x="82" y="174" text-anchor="middle" class="sm b">Lažno negativni ako:</text><text x="82" y="190" text-anchor="middle" class="sm">IPP &lt; 2 nedelje pre testa</text><text x="82" y="205" text-anchor="middle" class="sm">antibiotik/bizmut &lt; 4 ned.</text><text x="82" y="220" text-anchor="middle" class="sm">aktivno krvarenje</text>
<rect x="170" y="156" width="156" height="70" rx="10" class="bx"/><text x="248" y="174" text-anchor="middle" class="sm b">Serologija korisna:</text><text x="248" y="190" text-anchor="middle" class="sm">pacijent mora na IPP</text><text x="248" y="205" text-anchor="middle" class="sm">krvarenje iz ulkusa</text><text x="248" y="220" text-anchor="middle" class="sm">atrofija, MALT limfom</text>
<path d="M82 138V154M248 138V154" class="ln" marker-end="url(#mhp)"/></svg>`;
addLesson({
  id: 'l_hp', m: 'ser', ic: '🦠', min: 18,
  t: 'Helicobacter pylori: koji test i kada',
  d: 'Urea izdisajni test, antigen u stolici, serologija – šta koji pokazuje, kada su lažno negativni (IPP, antibiotici), provera eradikacije, veze sa anemijom (gvožđe, B12), ITP, atrofični gastritis, pepsinogeni',
  uvod: '<i>Helicobacter pylori</i> živi u sluzi želuca i ima enzim <b>ureazu</b> koji razlaže ureu u amonijak (štiti se od kiseline) i CO₂. Inficirana je skoro polovina sveta, kod nas i više u starijim generacijama. Izaziva gastritis, ulkus, a dugoročno atrofiju, karcinom želuca i MALT limfom. Za laboratoriju je ključna razlika: <b>da li testom tražimo bakteriju koja je sada tu, ili trag da je nekad bila</b>.',
  pre: ['l_serosn'],
  cilj: ['izabereš pravi test za dijagnozu i za proveru izlečenja', 'pripremiš pacijenta (IPP, antibiotici)', 'protumačiš pozitivnu serologiju posle terapije', 'povežeš H. pylori sa anemijom, ITP-om i atrofijom'],
  rel: ['l_serosn', 'l_fe', 'l_anem', 'l_plt', 'l_servez'],
  steps: [
    { k: 't', h: 'Tri pristupa', b: [
      ['<b>Urea izdisajni test</b> (¹³C-urea): pacijent popije ureu obeleženu ugljenikom-13; ako u želucu ima ureaze, obeleženi CO₂ se pojavi u izdahu za 10–30 min. Pokazuje <b>sadašnju</b> infekciju; osetljivost i specifičnost ~95 %.', '<b>Antigen u stolici</b> (monoklonski test): direktno dokazuje proteine bakterije – takođe sadašnja infekcija; pogodan za decu.', '<b>Serologija (IgG)</b>: dokazuje da je organizam <b>ikada</b> reagovao na bakteriju. Posle uspešne eradikacije IgG pada sporo (pola godine do više godina) – <b>ne koristi se za proveru izlečenja</b>. Brza, jeftina, ne zavisi od lekova.', 'Kod gastroskopije: brzi ureaza test, histologija, kultura (osetljivost na antibiotike).'] ],
      v: SVG_HP,
      key: 'Izdisajni test i antigen u stolici = sada. Serologija = ikada.' },
    { k: 't', h: 'Priprema: zašto IPP kvari test', b: [
      ['<b>Inhibitori protonske pumpe</b> (pantoprazol, omeprazol…) smanjuju broj bakterija i aktivnost ureaze → izdisajni test i antigen u stolici mogu biti <b>lažno negativni</b>. Prekinuti <b>2 nedelje</b> pre testa (H2-blokatori i antacidi se mogu koristiti).', '<b>Antibiotici i bizmut</b>: prekid <b>4 nedelje</b> pre testa.', '<b>Provera eradikacije</b>: izdisajni test ili antigen u stolici <b>najmanje 4 nedelje posle antibiotika</b> (i 2 nedelje bez IPP). Raniji test može pokazati privremeno suzbijenu, ne iskorenjenu bakteriju.', 'Krvarenje iz ulkusa takođe smanjuje osetljivost testova u akutnoj fazi – tu serologija pomaže (negativna gotovo isključuje).'] ],
      key: 'IPP stop 2 nedelje, antibiotici 4 nedelje; kontrola eradikacije ≥ 4 nedelje posle terapije – nikad serologijom.' },
    { k: 't', h: 'H. pylori i krvna slika', b: [
      ['<b>Sideropenijska anemija</b> nejasnog uzroka: H. pylori smanjuje kiselost (gvožđe se slabije upija) i može izazvati skriveno krvarenje. Preporučuje se testiranje kod refrakterne sideropenije (uz celijakiju i autoimuni gastritis).', '<b>Manjak B12</b>: hronični gastritis → atrofija → manje kiseline i unutrašnjeg faktora.', '<b>Imunska trombocitopenija (ITP)</b>: kod dela odraslih sa H. pylori eradikacija dovodi do porasta trombocita (unakrsna reakcija antitela) – testirati odrasle sa ITP-om.', '<b>Atrofični gastritis</b> – serumski <b>pepsinogen I nizak</b> i odnos <b>PGI/PGII &lt; 3</b>, <b>gastrin-17 visok</b> (kod atrofije tela želuca, zbog manjka kiseline); povećan rizik karcinoma. Kod atrofije izdisajni test može biti lažno negativan (bakterija napušta atrofičnu sluznicu) – serologija ostaje pozitivna.'] ],
      key: 'Refrakterna sideropenija, manjak B12, ITP kod odraslih → misli na H. pylori.' },
    { k: 'case', h: 'Slučaj: „još uvek pozitivan”', b: 'Muškarac 47 godina, pre 3 meseca završio trojnu terapiju zbog ulkusa dvanaestopalačnog creva. Bez tegoba. Lekar opšte prakse je poslao serologiju „da vidimo da li je izlečen”.',
      lab: [['H. pylori IgG', 'pozitivan (68 U/mL)', '', '< 20', 'h'], ['Pre terapije', '92 U/mL', '', '', ''], ['Terapija IPP', 'i dalje pije pantoprazol', '', '', '']],
      qs: [
        { q: 'Da li je terapija bila neuspešna?', o: ['Ne može se zaključiti – IgG pada mesecima-godinama posle eradikacije; treba izdisajni test ili antigen u stolici', 'Da – IgG je pozitivan', 'Da – IgG mora biti negativan za 4 nedelje', 'Ne – pad sa 92 na 68 dokazuje izlečenje'], e: 'Serologija pokazuje „ikada”. Pad titra je spor i nepouzdan za odluku.' },
        { q: 'Kako pravilno uraditi kontrolu?', o: ['Prekinuti pantoprazol 2 nedelje (po potrebi H2-blokator), zatim urea izdisajni test ili antigen u stolici', 'Izdisajni test odmah, uz pantoprazol', 'Ponoviti serologiju za mesec dana', 'Gastroskopija uvek'], e: 'IPP daje lažno negativne rezultate.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Serologija je dobar test za proveru eradikacije.', false, 'Antitela ostaju dugo posle izlečenja.'],
      ['Izdisajni test na IPP-u može biti lažno negativan.', true, 'IPP suzbija bakteriju i ureazu.'],
      ['Kod krvarenja iz ulkusa negativna serologija praktično isključuje H. pylori.', true, 'Serologija ne zavisi od lokalnih uslova i lekova.'],
      ['Nizak odnos pepsinogena I/II govori za atrofiju tela želuca.', true, 'Atrofične žlezde tela prave manje pepsinogena I.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi serologije; sideropenija; B12 i anemije; trombociti (ITP).', to: ['l_serosn', 'l_fe', 'l_anem', 'l_plt', 'l_servez'] },
    { k: 'sum', pts: ['Izdisajni test (¹³C-urea) i antigen u stolici = sadašnja infekcija; serologija = ikada.', 'Priprema: IPP 2 nedelje, antibiotici/bizmut 4 nedelje.', 'Provera eradikacije ≥ 4 nedelje posle terapije – ne serologijom.', 'Serologija korisna: obavezan IPP, krvarenje, atrofija, MALT.', 'Veze: sideropenija, manjak B12, ITP; pepsinogen I/II i gastrin-17 za atrofiju.'] },
  ],
  test: [
    { q: 'Test za proveru eradikacije:', o: ['Urea izdisajni test ili antigen u stolici ≥ 4 nedelje posle terapije', 'IgG serologija', 'IgM serologija', 'Gastrin'], e: 'Pokazuju sadašnju infekciju.' },
    { q: 'Pre izdisajnog testa IPP treba prekinuti:', o: ['2 nedelje', '1 dan', '6 meseci', 'Nije potrebno'], e: 'Lažno negativni rezultati.' },
    { q: 'Serologija H. pylori je najkorisnija kod:', o: ['Pacijenta koji ne može da prekine IPP', 'Provere izlečenja', 'Dece', 'Svih pre gastroskopije'], e: 'Ne zavisi od lekova.' },
    { q: 'Odrasla osoba sa ITP-om:', o: ['Testirati na H. pylori – eradikacija može podići trombocite', 'Nema veze sa H. pylori', 'Samo serologija na EBV', 'Samo kod dece'], e: 'Kod dela pacijenata trombociti se oporave.' },
  ],
});

/* ================= 4. EBV ================= */
const F_EBV = LINE({ xmax: 52, ymax: 112, ymin: 0, xt: [0, 4, 8, 12, 26, 52], yt: [], xl: 'nedelje od početka simptoma', yl: 'nivo', al: 'Antitela na EBV kroz vreme',
  s: [{ p: [[0, 40], [1, 90], [3, 95], [6, 55], [10, 20], [14, 6], [20, 0], [52, 0]], c: 'b', l: 'VCA IgM', lx: 4, ly: 102, la: 'start' },
    { p: [[0, 50], [2, 85], [6, 98], [12, 90], [26, 80], [52, 76]], c: 'a', l: 'VCA IgG', lx: 26, ly: 92, la: 'start' },
    { p: [[0, 0], [4, 0], [8, 10], [12, 30], [26, 60], [52, 70]], c: 'c', l: 'EBNA IgG (kasni)', lx: 30, ly: 48, la: 'start' },
    { p: [[0, 20], [1, 65], [3, 70], [8, 40], [14, 15], [26, 5], [52, 2]], c: 'd', l: 'heterofilna', lx: 10, ly: 58, la: 'start' }] });
addLesson({
  id: 'l_ebv', m: 'ser', ic: '🧑‍⚕️', min: 22,
  t: 'EBV i infektivna mononukleoza',
  d: 'Krvna slika (limfocitoza, atipični limfociti), jetra, heterofilna antitela (monospot), VCA IgM, VCA IgG, EBNA IgG, aviditet, obrasci nalaza, CMV i drugi uzroci mononukleoznog sindroma, komplikacije (hladni aglutinini, trombocitopenija, ruptura slezine)',
  uvod: 'Epstein-Barr virus inficira ~95 % odraslih. U detinjstvu prolazi neprimetno, a kod adolescenata i mladih izaziva <b>infektivnu mononukleozu</b>: povišena temperatura, angina, uvećani limfni čvorovi, umor. Virus ulazi u <b>B-limfocite</b> i ostaje u njima doživotno; T-limfociti koji ih napadaju su „atipični limfociti” na razmazu. EBV je odlična lekcija spajanja hematologije, biohemije i serologije.',
  pre: ['l_serosn'],
  cilj: ['prepoznaš krvnu sliku i biohemiju mononukleoze', 'tumačiš kombinacije VCA IgM, VCA IgG i EBNA IgG', 'znaš ograničenja monospot testa', 'razlikuješ EBV od CMV i drugih uzroka sličnog sindroma', 'prepoznaš hematološke komplikacije'],
  rel: ['l_serosn', 'l_torch', 'l_enz', 'l_servez'],
  steps: [
    { k: 't', h: 'Krvna slika i biohemija', b: [
      ['<b>Limfocitoza</b> (limfociti > 50 % leukocita) sa <b>> 10 % atipičnih (reaktivnih) limfocita</b> – veliki limfociti sa obilnom plavom citoplazmom koja se „uvlači” između eritrocita. To su CD8+ T-ćelije koje uništavaju inficirane B-limfocite. Leukociti obično 10–20 × 10⁹/L. Analizatori često daju alarm za atipične limfocite/blaste – razmaz razrešava.', '<b>Transaminaze</b> povišene kod ~80 % (obično 2–5×, retko više), ponekad blago povišen bilirubin i ALP; LDH povišen.', '<b>Trombociti</b> blago sniženi kod ~50 %.', 'CRP obično umeren (ne kao kod bakterijske angine).'],
      '<b>Amoksicilin/ampicilin</b> kod mononukleoze (ako je angina pogrešno shvaćena kao streptokokna) izaziva makulopapulozni osip kod velikog broja pacijenata – to nije trajna alergija na penicilin.'],
      key: 'Angina + limfocitoza sa atipičnim limfocitima + ALT ↑ = misli na EBV.' },
    { k: 't', h: 'Heterofilna antitela (monospot)', b: [
      'EBV izaziva poliklonsku aktivaciju B-ćelija; među antitelima su i <b>heterofilna</b> – IgM koja aglutinišu eritrocite ovce/konja (Paul-Bunnell). Brzi test (monospot) ih otkriva za nekoliko minuta.',
      ['Specifičnost visoka (~95 %), ali <b>osetljivost ograničena</b>: negativan u prvoj nedelji bolesti (~25 %) i kod <b>dece mlađe od 4 godine</b> (do 50 %).', 'Ostaju pozitivna nekoliko meseci.', 'Ista heterofilna antitela mogu ometati <b>druge imunotestove</b> (lažno pozitivni hormoni, tumorski markeri) – veza sa lekcijama o interferencijama.', 'Negativan monospot uz kliničku sumnju → EBV-specifična antitela.'] ] },
    { k: 't', h: 'EBV-specifična antitela', b: [
      ['<b>VCA IgM</b> (antigen kapsida) – rano, nestaje za 1–3 meseca.', '<b>VCA IgG</b> – rano (već pri pojavi simptoma), doživotno.', '<b>EBNA IgG</b> (nuklearni antigen) – javlja se <b>kasno, posle 1–3 (do 6) meseci</b>, doživotno. Njegovo prisustvo isključuje svežu primarnu infekciju.', '<b>EA</b> (rani antigen) – nespecifičan, ne koristi se rutinski.'],
      '<table class="mini"><tr><th>VCA IgM</th><th>VCA IgG</th><th>EBNA IgG</th><th>Tumačenje</th></tr><tr><td>−</td><td>−</td><td>−</td><td>nije bilo infekcije (ili vrlo rano)</td></tr><tr><td>+</td><td>+</td><td>−</td><td><b>akutna primarna infekcija</b></td></tr><tr><td>+</td><td>−</td><td>−</td><td>vrlo rana infekcija ili lažno pozitivan IgM → ponoviti</td></tr><tr><td>−</td><td>+</td><td>+</td><td><b>stara infekcija</b></td></tr><tr><td>+</td><td>+</td><td>+</td><td>kasna faza akutne ili reaktivacija/nespecifičan IgM – obično stara</td></tr><tr><td>−</td><td>+</td><td>−</td><td>kasna akutna (IgM već nestao) ili stara uz gubitak EBNA (~5–10 %, imunosupresija) → aviditet VCA IgG</td></tr></table>'],
      v: F_EBV,
      key: 'EBNA IgG pozitivan = infekcija starija od ~2–3 meseca. Akutna: VCA IgM+, VCA IgG+, EBNA−.' },
    { k: 't', h: 'Isti sindrom, drugi uzrok', b: [
      '„Mononukleozni sindrom” (temperatura, limfocitoza sa atipičnim limfocitima, ALT ↑) sa <b>negativnim</b> EBV testovima:',
      ['<b>CMV</b> – najčešće; manje izražena angina i limfadenopatija, duža temperatura; CMV IgM + nizak aviditet.', '<b>Toksoplazma</b> – limfadenopatija vrata.', '<b>Akutna HIV infekcija</b> – angina, osip, ulceracije; uvek misliti kod rizika (antigen/antitelo test 4. generacije).', 'Adenovirus, hepatitis A, rubela; reakcije na lekove (DRESS – eozinofilija!).', 'I obrnuto: kod starijih osoba sa limfocitozom i atipičnim ćelijama uvek razmotriti <b>limfoproliferativnu bolest</b> – protočna citometrija razlikuje reaktivne (poliklonske) od klonalnih ćelija.'] ] },
    { k: 't', h: 'Komplikacije koje se vide u laboratoriji', b: [
      ['<b>Hladni aglutinini anti-i</b> → autoimuna hemolitička anemija (DAT pozitivan na C3), aglutinacija u epruveti, lažno visok MCV i MCHC na analizatoru (zagrevanje uzorka na 37 °C popravlja).', '<b>Imunska trombocitopenija</b>, retko teška.', '<b>Ruptura slezine</b> (spontana ili pri naporu) – pad Hb, bol; zato zabrana kontaktnih sportova ~4 nedelje.', '<b>Hemofagocitna limfohistiocitoza (HLH)</b> – retko, opasno: visoka temperatura, citopenije, <b>feritin vrlo visok</b> (> 10 000), trigliceridi ↑, fibrinogen ↓.', 'EBV je povezan sa Burkittovim i Hodgkinovim limfomom, nazofaringealnim karcinomom i limfoproliferacijom posle transplantacije – tada se prati <b>EBV DNK u krvi</b> (PCR), ne serologija.'] ],
      key: 'EBV: hladni aglutinini (lažni MCV/MCHC), ITP, HLH (feritin ↑↑), ruptura slezine.' },
    { k: 'case', h: 'Slučaj: student sa anginom', b: 'Student 19 godina, 6 dana temperatura, jaka angina sa naslagama, uvećani limfni čvorovi vrata, uvećana slezina. Dobio amoksicilin – pojavio se osip.',
      lab: [['Leukociti', '16,2', '× 10⁹/L', '4–10', 'h'], ['Limfociti', '64 %', '', '20–45', 'h'], ['Atipični limfociti (razmaz)', '22 %', '', '', 'h'], ['Trombociti', '118', '× 10⁹/L', '150–400', 'l'], ['ALT', '186', 'U/L', '< 45', 'h'], ['Monospot', 'pozitivan', '', '', 'h'], ['VCA IgM / VCA IgG / EBNA IgG', '+ / + / −', '', '', '']],
      qs: [
        { q: 'Dijagnoza?', o: ['Akutna infektivna mononukleoza (primarna EBV infekcija)', 'Streptokokna angina sa alergijom na penicilin', 'Akutna leukemija', 'Stara EBV infekcija'], e: 'Tipična trijada nalaza i serološki obrazac akutne infekcije (EBNA još nije stigao da se pojavi).' },
        { q: 'Šta je važno reći pacijentu?', o: ['Bez kontaktnih sportova i teškog napora ~4 nedelje zbog rizika rupture slezine; osip nije trajna alergija', 'Mora doživotno izbegavati penicilin', 'Hitna punkcija kostne srži', 'Antivirusna terapija obavezno'], e: 'Lečenje je simptomatsko; ALT se normalizuje za nekoliko nedelja.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Pozitivan EBNA IgG isključuje akutnu primarnu EBV infekciju.', true, 'EBNA se javlja tek mesecima posle početka.'],
      ['Negativan monospot kod deteta od 3 godine isključuje EBV.', false, 'Kod male dece monospot je često negativan.'],
      ['Hladni aglutinini mogu dati lažno visok MCV na analizatoru.', true, 'Aglutinati se broje kao veliki eritrociti; zagrevanje uzorka.'],
      ['Mononukleozni sindrom sa negativnim EBV testovima najčešće izaziva CMV.', true, 'Uz toksoplazmu, akutni HIV, lekove.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi; TORCH (CMV i lažni IgM); jetreni enzimi; vežbaonica.', to: ['l_serosn', 'l_torch', 'l_enz', 'l_servez'] },
    { k: 'sum', pts: ['Krvna slika: limfocitoza, > 10 % atipičnih; ALT ↑ kod ~80 %; PLT blago ↓.', 'Monospot: specifičan, ali negativan rano i kod male dece.', 'Akutna: VCA IgM+, VCA IgG+, EBNA−; stara: VCA IgG+, EBNA+.', 'Samo VCA IgG+ → aviditet.', 'Negativan EBV: CMV, toksoplazma, akutni HIV, lekovi; kod starijih isključiti limfom.', 'Komplikacije: hladni aglutinini, ITP, HLH, ruptura slezine; amoksicilinski osip.'] },
  ],
  test: [
    { q: 'VCA IgM+, VCA IgG+, EBNA IgG−:', o: ['Akutna primarna EBV infekcija', 'Stara infekcija', 'Nije bilo infekcije', 'Reaktivacija sigurno'], e: 'EBNA još nije nastao.' },
    { q: 'VCA IgM−, VCA IgG+, EBNA IgG+:', o: ['Stara infekcija', 'Akutna', 'Lažno pozitivan', 'Prozor'], e: 'Tipičan obrazac većine odraslih.' },
    { q: 'Ćelije koje se na razmazu vide kao atipični limfociti su:', o: ['Reaktivni CD8+ T-limfociti', 'Inficirani eritrociti', 'Blasti', 'Monociti'], e: 'Napadaju inficirane B-ćelije.' },
    { q: 'Feritin 25 000, pancitopenija, temperatura posle EBV:', o: ['Sumnja na hemofagocitnu limfohistiocitozu', 'Manjak gvožđa', 'Normalan oporavak', 'Hemohromatoza'], e: 'Hiperinflamacija.' },
  ],
});

/* ================= 5. BORRELIA ================= */
const SVG_BOR = `<svg viewBox="0 0 330 220" role="img" aria-label="Dvostepeno testiranje na Borreliju">${MK('mbo')}
<rect x="4" y="6" width="150" height="50" rx="10" class="bxA"/><text x="79" y="26" text-anchor="middle" class="sm b">Erythema migrans</text><text x="79" y="42" text-anchor="middle" class="sm">dijagnoza klinička – bez testa</text>
<rect x="176" y="6" width="150" height="50" rx="10" class="bxW"/><text x="251" y="26" text-anchor="middle" class="sm b">Drugi znaci (zglob,</text><text x="251" y="42" text-anchor="middle" class="sm">nerv, srce) → serologija</text>
<rect x="176" y="80" width="150" height="40" rx="10" class="bx"/><text x="251" y="98" text-anchor="middle" class="sm b">1. ELISA / CLIA</text><text x="251" y="112" text-anchor="middle" class="sm">(osetljiv skrining)</text>
<path d="M251 56V78" class="ln" marker-end="url(#mbo)"/>
<rect x="4" y="80" width="150" height="40" rx="10" class="bx"/><text x="79" y="98" text-anchor="middle" class="sm b">negativan</text><text x="79" y="112" text-anchor="middle" class="sm">→ nije Lajmska (ili rano)</text>
<path d="M176 100H156" class="ln" marker-end="url(#mbo)"/>
<rect x="176" y="144" width="150" height="40" rx="10" class="bxB"/><text x="251" y="162" text-anchor="middle" class="sm b">2. imunoblot</text><text x="251" y="176" text-anchor="middle" class="sm">(potvrda; specifične trake)</text>
<path d="M251 120V142" class="ln" marker-end="url(#mbo)"/><text x="258" y="136" class="sm">+ ili granično</text>
<text x="4" y="150" class="sm">IgM važi samo ako bolest</text><text x="4" y="164" class="sm">traje &lt; 6 nedelja.</text><text x="4" y="182" class="sm">IgG ostaje godinama</text><text x="4" y="196" class="sm">i posle izlečenja.</text></svg>`;
addLesson({
  id: 'l_bor', m: 'ser', ic: '🪲', min: 18,
  t: 'Borrelia: Lajmska bolest',
  d: 'Kada testirati, a kada ne (ujed krpelja, erythema migrans), dvostepeno testiranje (ELISA/CLIA + imunoblot), pravilo 6 nedelja za IgM, trajna IgG antitela, lažno pozitivni nalazi (EBV, autoimunost, sifilis), praćenje posle terapije',
  uvod: 'Lajmsku bolest izaziva <i>Borrelia burgdorferi</i> sensu lato, koju prenosi krpelj. Česta je i u Srbiji. Serologija na Borreliju je jedna od <b>najčešće pogrešno tumačenih</b> analiza: radi se posle svakog ujeda krpelja, „za svaki slučaj” kod umora i bolova, a pozitivan IgM se uzima kao dokaz bolesti. Pravila su jednostavna kada se razume vreme.',
  pre: ['l_serosn'],
  cilj: ['znaš kada serologija ima smisla', 'primeniš dvostepeno testiranje', 'protumačiš izolovan IgM ili IgG', 'prepoznaš lažno pozitivne nalaze i izbegneš praćenje izlečenja serologijom'],
  rel: ['l_serosn', 'l_ebv', 'l_torch', 'l_servez'],
  steps: [
    { k: 't', h: 'Kada NE testirati', b: [
      ['<b>Posle ujeda krpelja bez simptoma</b> – antitela se ne mogu pojaviti za nekoliko dana; pozitivan nalaz bi bio od ranije (čest kod ljudi koji borave u prirodi). Ne testira se ni sam krpelj radi odluke o lečenju.', '<b>Erythema migrans</b> (crvenilo koje se širi > 5 cm, 3–30 dana posle ujeda) – dijagnoza je <b>klinička</b>; serologija je u tom trenutku negativna kod ~50 % i ne treba da odloži lečenje.', '<b>Nespecifični simptomi</b> (umor, bolovi u mišićima, „magla u glavi”) bez objektivnih znakova – verovatnoća bolesti je mala, a lažno pozitivnih nalaza mnogo (niska PPV, kao kod tumorskih markera).', '<b>Kontrola posle terapije</b> – antitela ostaju mesecima-godinama; izlečenje se procenjuje klinički.'] ],
      key: 'Ujed bez simptoma – ne. Erythema migrans – leči se bez testa. Posle terapije – ne ponavljati.' },
    { k: 't', h: 'Dvostepeno testiranje', b: [
      'Serologija ima smisla kod <b>objektivnih znakova diseminovane ili kasne bolesti</b>: Lajmski artritis (najčešće otok kolena), paraliza facijalisa i druge neurološke manifestacije, AV blok (Lajmski karditis), acrodermatitis chronica atrophicans.',
      ['<b>1. korak</b>: osetljiv test (ELISA/CLIA) za IgG i IgM.', '<b>2. korak</b>: pozitivan ili granični nalaz se potvrđuje <b>imunoblotom</b> – pokazuje antitela na pojedinačne proteine Borrelije (trake). Pozitivan je samo ako postoji dovoljan broj specifičnih traka (npr. VlsE, p100, p39, p41, OspC).', '<b>Pravilo 6 nedelja</b>: <b>IgM</b> nalaz se uzima u obzir samo ako simptomi traju <b>kraće od ~6 nedelja</b>. Kod bolesti koja traje mesecima izolovan IgM (bez IgG) je skoro uvek lažno pozitivan – posle toliko vremena IgG mora postojati.', 'Kasna Lajmska bolest (artritis, acrodermatitis) gotovo uvek ima <b>snažno pozitivan IgG</b>; negativan IgG je praktično isključuje kod imunokompetentne osobe.', 'Neurološke manifestacije potvrđuje specijalista dodatnim ispitivanjem.'] ],
      v: SVG_BOR,
      key: 'ELISA/CLIA → imunoblot. IgM samo u prvih 6 nedelja; kasna bolest = jak IgG.' },
    { k: 't', h: 'Lažno pozitivni i „stari” nalazi', b: [
      ['<b>EBV i CMV</b> – poliklonska aktivacija → lažno pozitivan Borrelia IgM (i IgM traka p41 – flagelin, deli se sa drugim bakterijama).', '<b>Sifilis i druge spirohete</b>, <b>autoimune bolesti</b>, reumatoidni faktor.', '<b>Seropozitivnost zdravih</b>: lovci, šumari, planinari – ~5–20 % ima IgG bez bolesti (preležana ili asimptomatska infekcija). Pozitivan IgG kod njih znači kontakt, ne objašnjava sadašnje tegobe.', 'Antitela posle izlečenja ostaju godinama – ponovni pozitivan nalaz nije znak „hronične infekcije” niti neuspeha terapije.'] ],
      key: 'Izolovan IgM posle više meseci → lažan. IgG kod šumara → kontakt, ne dokaz bolesti.' },
    { k: 'case', h: 'Slučaj: umor i pozitivan IgM', b: 'Žena 38 godina, 8 meseci umor, bolovi u mišićima i zglobovima bez otoka, poremećaj sna. Nema crvenila ni objektivnih znakova. Ranije ujed krpelja „pre par godina”. Urađena serologija.',
      lab: [['Borrelia IgM (CLIA)', 'pozitivan (1,6 indeks)', '', '< 1,0', 'h'], ['Borrelia IgG (CLIA)', 'negativan', '', '', ''], ['Imunoblot IgM', 'samo traka p41', '', '', ''], ['Imunoblot IgG', 'negativan', '', '', ''], ['EBV VCA IgM / IgG / EBNA', '− / + / +', '', '', ''], ['CRP, SE', 'normalni', '', '', '']],
      qs: [
        { q: 'Tumačenje?', o: ['Lažno pozitivan IgM – bolest traje > 6 nedelja bez IgG, a p41 traka je nespecifična; Lajmska bolest nije dokazana', 'Hronična Lajmska bolest – dugotrajni antibiotici', 'Sveža infekcija – ponoviti za 2 dana', 'Neuroborelioza'], e: 'Posle 8 meseci prave infekcije IgG bi morao biti pozitivan. Izolovan p41 nije potvrda. Uzrok tegoba treba tražiti drugde (štitasta, anemija, vitamin D, depresija, fibromialgija…).' },
        { q: 'Šta je sledeći korak?', o: ['Ne ponavljati Borrelia serologiju; osnovno ispitivanje umora (KKS, TSH, feritin, glukoza, kreatinin, jetra, CRP)', 'Ponavljati serologiju svakog meseca', 'Lečiti antibioticima 3 meseca', 'PCR iz krvi'], e: 'Dugotrajni antibiotici kod ovakvih nalaza ne pomažu, a nose rizik.' },
      ] },
    { k: 'tf', h: 'Proveri', items: [
      ['Posle ujeda krpelja treba odmah uraditi serologiju.', false, 'Antitela se ne javljaju tako brzo; testira se samo kod simptoma.'],
      ['Erythema migrans se leči bez čekanja serologije.', true, 'Dijagnoza je klinička; serologija je često još negativna.'],
      ['Kod Lajmskog artritisa IgG je praktično uvek pozitivan.', true, 'Kasna bolest – jak IgG odgovor.'],
      ['Pozitivan IgG godinu dana posle lečenja znači da terapija nije uspela.', false, 'Antitela ostaju dugo posle izlečenja.'],
    ] },
    { k: 'veza', h: 'Poveži', b: 'Principi serologije; EBV (lažni IgM); sifilis (unakrsna reakcija); vežbaonica.', to: ['l_serosn', 'l_ebv', 'l_torch', 'l_servez'] },
    { k: 'sum', pts: ['Ne testirati posle ujeda bez simptoma, kod erythema migrans, niti posle terapije.', 'Testirati kod objektivnih znakova: artritis, facijalis, AV blok, acrodermatitis.', 'Dvostepeno: ELISA/CLIA → imunoblot.', 'IgM samo < 6 nedelja; kasna bolest = jak IgG.', 'Lažno pozitivni: EBV/CMV, autoimunost, RF, sifilis; seropozitivnost u prirodi.'] },
  ],
  test: [
    { q: 'Ujed krpelja pre 3 dana, bez simptoma:', o: ['Ne raditi serologiju; pratiti pojavu crvenila', 'Serologija IgM i IgG', 'Imunoblot', 'Antibiotici 3 nedelje uvek'], e: 'Antitela još ne postoje.' },
    { q: 'Izolovan Borrelia IgM kod tegoba koje traju godinu dana:', o: ['Najverovatnije lažno pozitivan', 'Sveža infekcija', 'Kasna Lajmska bolest', 'Neuroborelioza'], e: 'Pravilo 6 nedelja.' },
    { q: 'Pozitivan ELISA/CLIA skrining se:', o: ['Potvrđuje imunoblotom', 'Smatra konačnim', 'Ponavlja za 1 dan', 'Odbacuje'], e: 'Dvostepeno testiranje.' },
    { q: 'Otok kolena, Borrelia IgG negativan kod imunokompetentne osobe:', o: ['Lajmski artritis praktično isključen', 'Rana Lajmska bolest', 'Treba lečiti antibiotikom', 'Ponoviti za 3 dana'], e: 'Kasna bolest uvek ima IgG.' },
  ],
});

/* ================= 6. VEŽBAONICA ================= */
addLesson({
  id: 'l_servez', m: 'ser', ic: '🧩', min: 18,
  t: 'Vežbaonica: serološki nalazi',
  d: '12 nalaza – TORCH u trudnoći, EBV obrasci, H. pylori pre i posle terapije, Borrelia, sifilis, parvovirus',
  uvod: 'Za svaki nalaz: <b>1)</b> koliko dugo traju tegobe (ili koja je nedelja trudnoće)? <b>2)</b> IgG – da li je bilo kontakta? <b>3)</b> IgM – sveže, rezidualno ili lažno? <b>4)</b> šta razrešava: aviditet, EBNA, ranije sačuvan serum, ponovljeni uzorak, potvrdni test?',
  pre: ['l_serosn', 'l_torch', 'l_hp', 'l_ebv', 'l_bor'],
  cilj: ['primeniš vremensku logiku na konkretne nalaze', 'izbegneš najčešće greške u tumačenju'],
  rel: ['l_serosn', 'l_torch', 'l_hp', 'l_ebv', 'l_bor'],
  steps: [
    { k: 'q', h: 'Nalaz 1', q: LT([['Rubela IgG', '145 IU/mL', '≥ 10', ''], ['Rubela IgM', 'granično pozitivan', '', 'h'], ['Aviditet IgG', 'visok', '', ''], ['Vakcinisana', 'u detinjstvu (MMR)', '', '']]) + '8. nedelja trudnoće, bez osipa i kontakta. Tumačenje?', o: ['Imunost od ranije; IgM nespecifičan/rezidualan – bez rizika', 'Sveža rubela – prekid trudnoće', 'Osetljiva – vakcinisati odmah', 'Ponoviti za 6 meseci'], e: 'Visok aviditet i visok IgG. Izolovan IgM rubele je često lažan.' },
    { k: 'q', h: 'Nalaz 2', q: LT([['Toksoplazma IgG (6. nedelja)', 'negativan', '', ''], ['Toksoplazma IgG (20. nedelja)', 'pozitivan', '', 'h'], ['Toksoplazma IgM (20. nedelja)', 'pozitivan', '', 'h']]) + 'Tumačenje?', o: ['Serokonverzija – infekcija tokom trudnoće; specijalista (terapija, amniocenteza)', 'Stara infekcija', 'Lažno pozitivan', 'Rezidualni IgM'], e: 'Negativan pa pozitivan IgG je najjači dokaz.' },
    { k: 'q', h: 'Nalaz 3', q: LT([['CMV IgG', 'pozitivan', '', 'h'], ['CMV IgM', 'pozitivan', '', 'h'], ['Aviditet', '18 % (nizak)', '> 60 % visok', 'l'], ['Nedelja trudnoće', '11.', '', '']]) + 'Tumačenje?', o: ['Verovatna primarna infekcija u poslednja ~3 meseca, tj. oko začeća ili u trudnoći – specijalista', 'Stara infekcija', 'Reaktivacija bez rizika', 'Lažno pozitivan IgG'], e: 'Nizak aviditet uz IgM; ako postoji ranije sačuvan negativan serum – potvrda.' },
    { k: 'q', h: 'Nalaz 4', q: LT([['VCA IgM', 'negativan', '', ''], ['VCA IgG', 'pozitivan', '', 'h'], ['EBNA IgG', 'pozitivan', '', 'h'], ['CMV IgM', 'pozitivan', '', 'h']]) + 'Mladić sa anginom 5 dana, limfocitoza sa atipičnim limfocitima. Šta se dešava?', o: ['EBV je star; mononukleozni sindrom najverovatnije izaziva CMV – CMV IgG i aviditet', 'Akutna EBV infekcija', 'Lažno pozitivan CMV zbog EBV', 'Ništa'], e: 'EBNA pozitivan isključuje akutnu EBV. CMV je najčešći drugi uzrok.' },
    { k: 'q', h: 'Nalaz 5', q: LT([['VCA IgM', 'pozitivan', '', 'h'], ['VCA IgG', 'pozitivan', '', 'h'], ['EBNA IgG', 'negativan', '', ''], ['Toksoplazma IgM', 'pozitivan', '', 'h'], ['CMV IgM', 'pozitivan', '', 'h']]) + 'Tumačenje?', o: ['Akutna EBV; ostali IgM verovatno nespecifični (poliklonska aktivacija) – ponoviti posle oporavka', 'Tri istovremene infekcije', 'Stara EBV', 'Imunodeficijencija'], e: 'EBV pravi lažno pozitivne IgM na druge uzročnike.' },
    { k: 'q', h: 'Nalaz 6', q: LT([['Urea izdisajni test', 'negativan', '', ''], ['Terapija', 'omeprazol 40 mg, poslednja doza juče', '', ''], ['Gastroskopija ranije', 'ulkus duodenuma', '', '']]) + 'Tumačenje?', o: ['Nepouzdan – IPP daje lažno negativan rezultat; ponoviti 2 nedelje bez IPP ili uraditi serologiju', 'H. pylori isključen', 'Eradikacija uspela', 'Ulkus nije od H. pylori'], e: 'IPP suzbija ureazu.' },
    { k: 'q', h: 'Nalaz 7', q: LT([['H. pylori antigen u stolici', 'negativan', '', ''], ['Vreme od kraja terapije', '6 nedelja', '', ''], ['IPP', 'prekinut pre 3 nedelje', '', ''], ['H. pylori IgG', 'pozitivan', '', 'h']]) + 'Tumačenje?', o: ['Eradikacija uspela; IgG je trag stare infekcije', 'Terapija neuspešna – IgG pozitivan', 'Ponoviti terapiju', 'Lažno negativan antigen'], e: 'Pravilno izveden test aktivne infekcije je negativan.' },
    { k: 'q', h: 'Nalaz 8', q: LT([['Borrelia IgG ELISA', 'pozitivan', '', 'h'], ['Imunoblot IgG', 'pozitivan (VlsE, p39, p41, p58, p100)', '', 'h'], ['Klinika', 'otok desnog kolena 3 meseca, ranije crvenilo na butini', '', '']]) + 'Tumačenje?', o: ['Lajmski artritis – potvrđen; lečenje antibiotikom', 'Lažno pozitivan', 'Stara infekcija bez značaja', 'Ponoviti za 6 meseci'], e: 'Objektivan znak + potvrđen jak IgG odgovor.' },
    { k: 'q', h: 'Nalaz 9', q: LT([['Borrelia IgG', 'pozitivan', '', 'h'], ['Imunoblot IgG', 'pozitivan', '', 'h'], ['Kontrola', '1 godina posle lečenja artritisa', '', ''], ['Klinika', 'koleno bez otoka', '', '']]) + 'Tumačenje?', o: ['Očekivano – antitela ostaju posle izlečenja; ne lečiti ponovo', 'Hronična infekcija – nova terapija', 'Reinfekcija', 'Neuspeh terapije'], e: 'Serologija se ne koristi za praćenje izlečenja.' },
    { k: 'q', h: 'Nalaz 10', q: LT([['TPHA', 'pozitivan', '', 'h'], ['RPR', '1:64', '', 'h'], ['RPR 6 meseci posle penicilina', '1:4', '', '']]) + 'Tumačenje?', o: ['Dobar odgovor na terapiju – pad RPR ≥ 4 puta; TPHA ostaje pozitivan', 'Neuspeh – TPHA i dalje pozitivan', 'Reinfekcija', 'Lažno pozitivan RPR'], e: 'Pad sa 64 na 4 je 16 puta.' },
    { k: 'q', h: 'Nalaz 11', q: LT([['Hb', '58 g/L (pre 2 nedelje 102)', '', 'l'], ['Retikulociti', '0,2 %', '', 'l'], ['Bilirubin', 'normalan', '', ''], ['Anamneza', 'hereditarna sferocitoza; brat ima osip na obrazima', '', '']]) + 'Šta tražiti?', o: ['Parvovirus B19 (IgM, PCR) – aplastična kriza', 'Hemolitička kriza', 'Manjak gvožđa', 'Krvarenje'], e: 'Pad Hb bez retikulocitoze i bez porasta bilirubina.' },
    { k: 'q', h: 'Nalaz 12', q: LT([['Borrelia IgM', 'pozitivan', '', 'h'], ['Borrelia IgG', 'negativan', '', ''], ['Klinika', 'ujed krpelja pre 5 dana, bez simptoma', '', '']]) + 'Tumačenje?', o: ['Test nije trebalo raditi; IgM za 5 dana ne može biti od ovog ujeda – nespecifičan', 'Sveža infekcija – antibiotici', 'Neuroborelioza', 'Stara infekcija'], e: 'Antitela se javljaju tek posle nedelja.' },
    { k: 'sum', pts: ['Vreme je ključ: nedelja trudnoće, trajanje tegoba, vreme od terapije.', 'IgM se razrešava aviditetom, EBNA-om, sačuvanim serumom, ponavljanjem.', 'Više IgM odjednom → EBV.', 'H. pylori: test aktivne infekcije bez IPP; IgG ostaje.', 'Borrelia i sifilis: antitela ostaju posle izlečenja (osim pada RPR).'] },
  ],
  test: [
    { q: 'IgG negativan pa pozitivan u razmaku od 2 meseca:', o: ['Serokonverzija – sveža infekcija', 'Laboratorijska greška uvek', 'Stara infekcija', 'Vakcina uvek'], e: 'Najjači dokaz.' },
    { q: 'EBNA IgG pozitivan:', o: ['Infekcija EBV starija od ~2–3 meseca', 'Akutna infekcija', 'Nikad inficiran', 'Reaktivacija sigurno'], e: 'Kasno antitelo.' },
    { q: 'Kontrola eradikacije H. pylori:', o: ['Izdisajni test ili antigen u stolici, bez IPP, ≥ 4 nedelje posle terapije', 'IgG posle 2 nedelje', 'IgM', 'Gastrin'], e: 'Testovi aktivne infekcije.' },
  ],
});

(function () {
  const add = (id, to) => { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); };
  add('l_trud', ['l_torch']); add('l_hemol', ['l_torch']); add('l_fe', ['l_hp']); add('l_tmosn', ['l_serosn']);
})();
