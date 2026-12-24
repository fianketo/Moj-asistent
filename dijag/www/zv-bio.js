/* Biohemija – od čega još zavisi */
'use strict';

ZAV('l_enz', [
  ['Funkciju jetre pokazuju albumin, INR i bilirubin.', 'drugih organa – albumin pada i u upali, nefrotskom sindromu i pothranjenosti, a INR raste uz varfarin i manjak vitamina K', 'l_bili'],
  ['AST/ALT > 2 + visok GGT + makrocitoza (MCV ↑) = obrazac alkohola.', '~AST dolazi i iz mišića i eritrocita (napor, hemoliza) – proveri CK pre zaključka', 'l_enzim2'],
  ['zato je GGT najbolji pomoćnik u tumačenju ALP', 'lekova i alkohola – GGT raste indukcijom (alkohol, antiepileptici) i bez holestaze; u trudnoći ALP raste iz placente uz normalan GGT', 'l_trud'],
  ['Hiljade + brz pad + LDH ↑↑ = ishemija/toksin.', '~kod paracetamola presudna je koncentracija leka i vreme uzimanja; i rabdomioliza daje AST u hiljadama – proveri CK'],
]);
ZAV('l_enzim2', [
  ['ALT dugo, AST kratko', 'poluživota – ALT ~2 dana, AST ~17 h; zato posle kratkog oštećenja ALT ostaje povišen duže'],
  ['Niska ALP – hipofosfatazija, Vilson, Zn/Mg, EDTA.', '~EDTA kontaminacija istovremeno daje K ↑, Ca ↓ i ALP ↓ – traži taj trojac', 'l_pre'],
  ['CK-MM mišić', 'mišićne mase i napora – trening, intramuskularne injekcije, statini i hipotireoza dižu CK bez bolesti srca', 'l_hipot'],
  ['LD: hemoliza', '~i hemoliza u epruveti diže LD, K i AST – proveri indeks hemolize', 'l_hil'],
]);
ZAV('l_bili', [
  ['Tamna mokraća od bilirubina = višak konjugovanog.', 'uzorka – bilirubin se na svetlu razgrađuje, a vitamin C daje lažno negativnu traku', 'l_urtr'],
  ['Nekonjugovani → misli na eritrocite ili Gilberta.', 'gladovanja i lekova – gladovanje i bolest pojačavaju Gilberta; rifampicin i atazanavir koče konjugaciju', 'l_hemol'],
  ['Ne popravi se → oštećena sintetska funkcija.', '~ili potrošnja faktora (DIK) – pogledaj fibrinogen, D-dimer i trombocite', 'l_koag'],
  ['MELD i Child-Pugh', '~MELD koristi kreatinin, a kod cirotičara je mišićna masa mala – kreatinin je nizak i precenjuje GFR', 'l_bub'],
  ['Amonijak: bez podveze, na led, 30 minuta.', 'pacijenta – pušenje, stezanje šake i napor lažno podižu amonijak, kao i hemoliza i čekanje', 'l_pre'],
]);
ZAV('l_hemoh', [
  ['Nizak hepcidin = otvoren feroportin', 'eritropoeze i upale – ubrzana i neefikasna eritropoeza (talasemija) koči hepcidin, a upala (IL-6) ga diže', 'l_tal'],
  ['Saturacija > 45 % (natašte, ponovljeno)', 'doba dana i suplemenata – serumsko gvožđe ima dnevni ritam i skače posle tablete gvožđa', 'l_fe'],
  ['Visok feritin + normalna saturacija', 'upale i metabolizma – feritin je reaktant akutne faze, a raste i uz masnu jetru i insulinsku rezistenciju', 'l_ir'],
  ['HbA1c lažno nizak pri venesekcijama!', '~mlađi eritrociti kraće su izloženi glukozi', 'l_dm'],
]);
ZAV('l_vils', [
  ['normalan ne isključuje (akutna faza, estrogen)', '~trudnoća, pilula i upala mogu podići ceruloplazmin u normalu i kod bolesnog', 'l_trud'],
  ['Ukupni Cu nizak, slobodni Cu ↑', '~ukupni bakar prati svoj nosač (ceruloplazmin) – isti zakon kao ukupni i slobodni hormon', 'l_endozak'],
  ['Kumbs-negativna hemoliza', '~slobodan bakar direktno oštećuje membranu eritrocita', 'l_hemol'],
  ['Previše lečenja: neutropenija, anemija, mijelopatija.', '~manjak bakra daje anemiju i neutropeniju koje u razmazu i srži liče na MDS', 'l_mds'],
]);
ZAV('l_a1at', [
  ['Prazna α1', '~α1 zona je niska i kod nefrotskog sindroma i teške bolesti jetre – nije uvek manjak A1AT', 'l_elfo'],
  ['PR3-ANCA → A1AT', '~Z alel je češći kod PR3-ANCA vaskulitisa', 'l_anca'],
]);
ZAV('l_bub', [
  ['Kreatinin = proizvodnja (mišić) ÷ izlučivanje (GFR).', 'obroka i lekova – kuvano meso i kreatin dižu proizvodnju; trimetoprim, cimetidin i dolutegravir koče tubulsku sekreciju, pa kreatinin raste bez pada GFR'],
  ['Bez poznavanja mišićne mase kreatinin je nepotpun podatak.', '~cistatin C ne zavisi od mišića, ali ga dižu hipertireoza, glukokortikoidi i upala', 'l_stfiz'],
  ['Porast kreatinina sa 60 na 90 µmol/L kod iste osobe je značajan', '~koliko je promena stvarna određuje referentna promena (RCV ≈ 15 % za kreatinin)', 'l_kvalzak'],
  ['Urea raste više od kreatinina kod dehidratacije, GI krvarenja i katabolizma.', 'unosa proteina i jetre – urea raste uz proteinsku ishranu i glukokortikoide, a pada kod bolesti jetre i u trudnoći', 'l_bili'],
  ['koji lek je primio (u)', '~najopasnija je kombinacija NSAIL + ACE inhibitor/sartan + diuretik, a zatim kontrast i aminoglikozidi', 'l_pfbub'],
  ['Traka ih ne vidi.', '~traka reaguje pretežno na albumin; za lake lance treba imunofiksacija urina i slobodni laki lanci u serumu', 'l_elfo'],
]);
ZAV('l_na', [
  ['Hiponatremija gotovo uvek znači da ADH zadržava vodu.', '~izuzeci: pseudohiponatremija (lipemija ili paraprotein na indirektnom ISE) i hiperglikemija, koja izvlači vodu iz ćelija', 'l_metode'],
  ['Tri broja razvrstavaju gotovo svaku hiponatremiju.', 'diuretika i trenutka – tiazidi dižu Na u urinu i kod dehidriranog; uzorak urina se uzima pre infuzije', 'l_pfna'],
  ['Visok Na + razblažen urin (osmolalnost', '~razblažen urin daju i litijum, hiperkalcemija i hipokalemija – svi smanjuju koncentrovanje', 'l_ca'],
]);
ZAV('l_kal', [
  ['Serum K = preraspodela (minuti) + bubreg (sati/dani).', 'pH, insulina i adrenalina (premeštanje) i aldosterona (izlučivanje) – acidoza izbacuje K iz ćelija, insulin i salbutamol ga uvlače', 'l_aldo'],
  ['proveri hemolizu, Ca (EDTA), trombocite i leukocite', '~i stezanje šake pri vađenju (do +1–2 mmol/L), hlađenje i dugo stajanje pre centrifugiranja', 'l_pre'],
  ['samo izbacivanje stvarno smanjuje K u telu', 'bubrega i lekova – kod oligurije i uz ACE inhibitore ili spironolakton ostaju vezivači K i dijaliza', 'l_bub'],
]);
ZAV('l_abs', [
  ['Suprotni smerovi = mešoviti poremećaj.', '~mešovit je i poremećaj gde kompenzacija postoji, ali je slabija ili jača od očekivane', 'l_pfkis'],
  ['Visok AP = dodata kiselina', 'albumina – nizak albumin skriva visok AP (oko +2,5 mmol/L na svakih 10 g/L manjka)', 'l_pfkis'],
  ['Visok laktat bez šoka → metformin, jetra, tiamin, lekovi, tumor.', '~i uzorka – laktat raste u epruveti koja stoji i uz dugu podvezu; uzorak na ledu i analiza brzo', 'l_pre'],
]);
ZAV('l_ca', [
  ['Ukupni Ca prati albumin', 'pH – acidoza povećava, a alkaloza (hiperventilacija) smanjuje jonizovani Ca pri istom ukupnom', 'l_abs'],
  ['Zato fosfat pomaže da se razlikuju.', 'bubrega – kod bubrežne slabosti fosfat raste bez obzira na PTH', 'l_bub'],
  ['Visok Ca + nesuprimiran PTH = paratireoidne žlezde.', '~ili litijum, tiazidi i familijarna hipokalciurijska hiperkalcemija – proveri Ca u urinu', 'l_apth'],
  ['Hipokalcemija + visok PTH + nizak fosfat = manjak vitamina D.', '~i bubrežna slabost daje visok PTH, ali uz visok fosfat', 'l_kost'],
  ['izmeri Mg; čest krivac su IPP', '~u serumu je ~1 % ukupnog Mg, pa normalan nalaz ne isključuje manjak; hemoliza ga lažno diže', 'l_hil'],
  ['prati P, K, Mg i daj tiamin', '~insulin posle obroka uvlači P, K i Mg u ćelije – isti mehanizam kao u lečenju DKA', 'l_dkah'],
]);
ZAV('l_lip', [
  ['Kod visokih triglicerida gledaj non-HDL (ili apoB)', '~uzrok visokih TG je često van lipida: alkohol, loše regulisan dijabetes, hipotireoza, oralni estrogen, nefrotski sindrom', 'l_ir'],
  ['Vrlo visok LDL kod mlade osobe', 'štitaste, bubrega i jetre – hipotireoza, nefrotski sindrom i holestaza daju sličan broj; isključi ih pre FH', 'l_hipot'],
  ['Lp(a) jednom u životu.', 'metode i jedinice (nmol/L i mg/dL se ne preračunavaju pouzdano); raste kod bubrežne slabosti i posle menopauze'],
]);
ZAV('l_srce', [
  ['Troponin > 99. percentila = oštećenje miokarda.', 'metode i pola – granice za hs-TnI i hs-TnT nisu iste, a kod mnogih testova posebne su za muškarce i žene', 'l_ref'],
  ['pitaj zašto', '~kod hronične bubrežne bolesti troponin je često stalno blago povišen – zato odlučuje delta', 'l_bub'],
  ['Stalno visok TnI bez kliničke slike → makrotroponin.', '~i heterofilna antitela ili reumatoidni faktor – isti mehanizam kao kod lažnih hormona', 'l_hetero'],
]);
ZAV('l_elfo', [
  ['Uzak šiljak = monoklonsko → imunofiksacija.', '~pik mogu glumiti fibrinogen (plazma umesto seruma), CRP u jakoj upali i kompleks hemoglobina (hemoliza)', 'l_pre'],
  ['β-γ most = ciroza.', '~most nastaje kada poraste IgA, koji putuje između β i γ zone', 'l_bili'],
  ['Visok α2 + nizak albumin + niska gama = nefrotski sindrom.', '~potvrda je u urinu: proteinurija > 3,5 g/dan', 'l_urprot'],
]);
ZAV('l_pank', [
  ['Lipaza ≥ 3 × GGR + tipičan bol = dijagnoza.', 'bubrega i drugih bolesti – bubrežna slabost, makrolipaza i bolesti creva dižu enzime bez pankreatitisa', 'l_bub'],
  ['Težinu procenjuju urea, Hct, CRP, kreatinin, Ca, organi – ne lipaza.', '~nizak Ca ovde nastaje saponifikacijom masti – koriguj ga za albumin pre zaključka', 'l_ca'],
  ['Visok CA 19-9 uz žuticu prvo znači holestazu.', '~osobe Lewis-negativne krvne grupe (~5–10 %) ne stvaraju CA 19-9, pa im je uvek nizak', 'l_tmca'],
]);
ZAV('l_metode', [
  ['potrošen supstrat → razblaži', '~vrlo visoka aktivnost potroši supstrat pre merenja i daje lažno nizak rezultat – isti princip kao hook efekat', 'l_imuno'],
  ['Bez P5P ALT/AST lažno nizak kod manjka B6.', '~manjak B6 je čest kod alkoholičara i dijaliziranih – baš kod njih ALT može izgledati „normalno”', 'l_enz'],
  ['lipemija/paraprotein = lažno nizak Na', '~pravi Na se proverava direktnim ISE ili osmolalnošću', 'l_hil'],
  ['Jaffe: ketoni i cefalosporini ↑', '~u DKA Jaffe kreatinin može lažno ukazati na oštećenje bubrega', 'l_dkah'],
]);
