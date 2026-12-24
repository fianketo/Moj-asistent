/* Hematologija – od čega još zavisi */
'use strict';

ZAV('l_kks', [
  ['MCHC > 370 g/L = prvo traži grešku', '~isti artefakt (lipemija, hladni aglutinini) kvari i Hb i MCH – proveri ih zajedno', 'l_kksgr'],
  ['Retikulociti razdvajaju anemije', 'stepena anemije i vremena – apsolutni broj i korekcija za Hct; posle krvarenja ili gvožđa retikulociti rastu tek za 3–5 dana', 'l_anem'],
]);
ZAV('l_hist', [
  ['Pitaj za transfuziju i terapiju.', '~dve populacije daje i početak lečenja gvožđem, B12 ili folatom, i mešana anemija (manjak gvožđa + B12)', 'l_fe'],
  ['podignut desni kraj PLT krive', '~male čestice mogu biti i mikrociti kod talasemije ili delići citoplazme leukemijskih ćelija – aparat ih broji kao trombocite', 'l_tal'],
  ['proveri NRBC, agregate trombocita i lizu', 'uzorka i pacijenta – NRBC raste kod hemolize, talasemije i hipoksije; agregati kod EDTA zavisne pseudotrombocitopenije', 'l_plt'],
]);
ZAV('l_scat', [
  ['Uz visok CRP i neutrofiliju – tipično za bakterijsku infekciju.', '~nezreli granulociti rastu i uz G-CSF, u trudnoći, posle operacije i kod HML', 'l_mpn'],
  ['razmaz istog dana', '~zastavicu „Blasts?” daju i reaktivni limfociti (EBV) i atipični monociti', 'l_ebv'],
]);
ZAV('l_kksgr', [
  ['Naglo promenjen MCV = zamena uzorka.', '~isti zakon kao delta provera – nagla promena „stabilnog” parametra je sumnjiva', 'l_kvalzak'],
  ['Hiperosmolarnost: MCV ↑, MCHC ↓.', '~eritrociti u hiperglikemiji ili hipernatremiji nabubre u razblaživaču aparata', 'l_na'],
]);
ZAV('l_anem', [
  ['Pancitopenija → misli na srž ili B12.', '~i na slezinu (hipersplenizam kod ciroze), lekove i viruse', 'l_bili'],
  ['Blaga makrocitoza sa normalnim RDW = alkohol, jetra, štitasta, lekovi.', '~lekovi: metotreksat, hidroksiurea, antiretrovirusni i antiepileptici; i retikulocitoza diže MCV (veće mlade ćelije)', 'l_hipot'],
  ['Samo B12 → MMA ↑ i neurologija.', 'bubrega – MMA raste i kod bubrežne slabosti, a B12 u serumu raste uz bolesti jetre i mijeloproliferativne bolesti', 'l_bub'],
]);
ZAV('l_fe', [
  ['Upala → hepcidin → gvožđe zaključano.', '~hepcidin raste i kod bubrežne slabosti (slabije se izlučuje) – deo anemije hronične bolesti bubrega', 'l_bub'],
  ['Nizak feritin (< ~30 µg/L) = manjak gvožđa', '~granica zavisi od situacije: kod upale, HBB i srčane insuficijencije manjak je moguć i do ~100 µg/L'],
  ['Visok feritin + normalna saturacija = upala, MASLD, alkohol.', '~i hemoliza, raspad ćelija jetre i retko hiperferitinemija-katarakta', 'l_hemoh'],
  ['Redosled: feritin → saturacija/RET-He → Hb → MCV.', '~kod nosioca talasemije MCV je nizak od početka, nezavisno od gvožđa', 'l_tal'],
]);
ZAV('l_hemol', [
  ['= hemoliza', 'uzorka i drugih bolesti – hemoliza u epruveti diže LDH, a haptoglobin pada i kod bolesti jetre (manja sinteza) i raste u upali (prikriva hemolizu)', 'l_hil'],
  ['Žutica + splenomegalija + sferociti = ekstravaskularna.', '~sferocite daju i autoimuna hemoliza (DAT +) i nasledna sferocitoza (DAT −)', 'l_membr'],
]);
ZAV('l_tal', [
  ['HbA2 ↑', 'gvožđa i B12 – manjak gvožđa snižava HbA2 (maskira nosioca), a manjak B12/folata ga blago diže', 'l_fe'],
  ['(Mentzer < 13)', '~indeksi su samo orijentacija; potvrda je HPLC (β) ili DNK (α), uz popunjeno gvožđe'],
  ['Oba partnera nosioci → 25 % rizik.', '~testira se i partner sa „samo” blagom mikrocitozom; α i β nosioci mogu biti zajedno'],
]);
ZAV('l_srp', [
  ['HbF štiti.', 'gena i lekova – nasledno visok HbF i hidroksiurea ublažavaju bolest'],
  ['HbA1c kod hemolize lažno nizak.', '~a varijanta hemoglobina može ometati i samo merenje HbA1c (zavisi od metode)', 'l_dm'],
  ['= aplastična (parvovirus)', '~isti mehanizam u svakoj hroničnoj hemolizi – sferocitoza, PK manjak, talasemija', 'l_membr'],
]);
ZAV('l_membr', [
  ['DAT negativan + EMA smanjen = sferocitoza.', '~sferocite daje i autoimuna hemoliza – zato DAT prvo', 'l_hemol'],
  ['Oksidans (infekcija, fava, primakin, dapson, rasburikaza)', '~i metilensko plavo – kod manjka G6PD ne deluje i pogoršava hemolizu'],
  ['ponoviti za 2–3 meseca', 'pola i ženskih nosilaca – kod žena heterozigota (lionizacija) test može biti normalan uprkos riziku'],
]);
ZAV('l_koag', [
  ['Samo PT ↑ → VII (vitamin K, varfarin, rana jetra).', '~vitamin K zavisi od ishrane, antibiotika (crevna flora) i holestaze (apsorpcija masti)', 'l_bili'],
  ['Samo aPTT ↑ → VIII, IX, XI, XII, heparin, lupus antikoagulans.', 'reagensa – osetljivost aPTT reagensa na heparin, LA i manjak faktora razlikuje se od laboratorije do laboratorije', 'l_koaggr'],
  ['pozitivan samo kaže „ima fibrina”', 'godina, trudnoće i upale – D-dimer raste sa godinama (posle 50. godine granica = godine × 10 µg/L FEU), u trudnoći, posle operacije, kod raka i infekcije', 'l_trud'],
  ['normalni PT/aPTT → vWF antigen, aktivnost i FVIII', 'krvne grupe, estrogena i stresa – grupa O ima ~25 % niži vWF; trudnoća, pilula, upala i napor ga dižu, pa jedan normalan nalaz ne isključuje bolest'],
]);
ZAV('l_koaggr', [
  ['Hct > 0,55 → manje citrata', '~visok Hct imaju policitemija vera, sekundarne eritrocitoze i novorođenčad', 'l_mpn'],
  ['Visok FVIII skraćuje aPTT → anti-Xa.', '~FVIII je reaktant akutne faze: raste u upali, trudnoći i posle operacije', 'l_trud'],
  ['D-dimer: RF lažno +', '~isti mehanizam kao lažni hormoni – antitela premošćuju reagens', 'l_hetero'],
]);
ZAV('l_plt', [
  ['razmaz i citratna epruveta pre bilo kakvog zaključka', '~EDTA pseudotrombocitopenija nije bolest, ali mora biti naznačena da ne bi dovela do nepotrebne terapije ili odlaganja operacije', 'l_kksgr'],
  ['Izolovana trombocitopenija kod zdrave osobe → najčešće ITP.', '~ITP je dijagnoza isključenja: proveri HIV, HCV, H. pylori, lekove i trudnoću', 'l_hp'],
  ['= reaktivna', '~reaktivnu trombocitozu daju i asplenija, krvarenje i oporavak posle prestanka alkohola'],
]);
ZAV('l_wbc', [
  ['Uvek preračunaj u apsolutne brojeve pre tumačenja.', 'etničkog porekla – kod dela osoba afričkog i bliskoistočnog porekla neutrofili su fiziološki niži (Duffy-null)'],
  ['Bazofilija + neutrofilija + splenomegalija → misli na HML (BCR-ABL1).', '~a eozinofilija bez alergije i parazita – seti se lekova i manjka kortizola (Adison)', 'l_adins'],
]);
ZAV('l_akut', [
  ['citopenije + zastavica „Blasts?” = razmaz i hitno javljanje', '~blaste u krvi mogu imati i oporavak srži posle hemioterapije i G-CSF'],
  ['Promijelociti + fibrinogen ↓↓ + D-dimer ↑↑ = APL', '~isti obrazac (DIK) kao kod sepse – razmaz odlučuje', 'l_koag'],
  ['lažni K, glukoza, pO₂ i trombociti', '~veliki broj ćelija troši glukozu i kiseonik u epruveti i oslobađa K – isti mehanizam kao kod leukocitoze', 'l_pre'],
]);
ZAV('l_hll', [
  ['Polimorfni reaktivni → virus.', '~kod EBV-a i CMV-a limfociti su krupni, sa plavom citoplazmom koja „grli” eritrocite', 'l_ebv'],
  ['Hipogamaglobulinemija → infekcije.', '~vidi se kao niska gama zona na elektroforezi', 'l_elfo'],
]);
ZAV('l_mpn', [
  ['Neuspeh → prvo adherenca, pa mutacije ABL1.', '~i interakcije – IPP i hrana menjaju apsorpciju nekih inhibitora kinaze'],
  ['Normalan/visok EPO → sekundarna (hipoksija, tumor, testosteron).', '~i SGLT2 inhibitori, pušenje (karboksihemoglobin) i bubrežne ciste', 'l_hipog'],
  ['PLT > 1000 → stečeni vWB', '~trombociti adsorbuju i razgrađuju velike vWF multimere – merenje vWF aktivnosti', 'l_koag'],
]);
ZAV('l_mds', [
  ['isključi B12, folat, bakar, alkohol, lekove, viruse', '~manjak bakra često je posledica viška cinka ili barijatrijske operacije', 'l_vils'],
  ['CHIP = klon + normalna krvna slika', 'godina – klonovi su sve češći posle 60. godine i nisu sami po sebi bolest'],
]);
