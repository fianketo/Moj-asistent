/* Šeme – periferni razmaz krvi (atlas): oblici eritrocita, inkluzije, leukociti, trombociti, paraziti.
 * Crteži su ŠEMATSKI (bojenje po May-Grünwald-Giemsi), uz prave fotografije gde postoje (krv-foto.js). */
'use strict';
Object.assign(UMX, (() => {
  const S = '#8a5a62', RB = '#e6a3a3', PAL = '#f4d3cf', NU = '#5a3d8f', NUS = '#3f2a6b', CY = '#eedde8', BL = '#b9c8e8';
  const p = (d, f = RB, s = S, w = 0.9) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const c = (x, y, r, f = RB, s = S, w = 0.9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const e = (x, y, rx, ry, f = RB, s = S, w = 0.9, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" transform="rotate(${rot} ${x} ${y})"/>`;
  const g = (x, y, r, k, inner) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${inner}</g>`;
  const rbc = (x, y, r = 7) => c(x, y, r) + c(x, y, r * 0.42, PAL, 'none', 0);
  // pozadina: normalni eritrociti, izostavljeni oni blizu „glavnih” ćelija
  const BG = [[14, 30], [26, 18], [40, 12], [58, 12], [74, 18], [86, 30], [90, 48], [86, 66], [74, 80], [58, 88], [40, 88], [24, 80], [12, 66], [10, 48], [30, 42], [50, 30], [70, 42], [30, 60], [50, 70], [70, 60], [50, 50]];
  const bg = (skip = []) => BG.filter(([x, y]) => !skip.some(([a, b, r]) => Math.hypot(x - a, y - b) < r)).map(([x, y]) => rbc(x, y)).join('');
  const lobe = (x, y, r) => c(x, y, r, NU, NUS, 0.7);
  const neut = (x, y, lobes, k = 1, gran = '') => g(x, y, 0, k, c(0, 0, 12, CY, '#a88aa6', 0.8) + gran + lobes.map(([a, b, r]) => lobe(a, b, r)).join('') + (lobes.length > 1 ? `<path d="${lobes.map(([a, b], i) => (i ? 'L' : 'M') + a + ' ' + b).join('')}" stroke="${NU}" stroke-width="1.6" fill="none"/>` : ''));
  const R = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const spots = (n, seed, rad, f, rr = 0.45) => { const r = R(seed); let h = ''; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * rad; h += `<circle cx="${(Math.cos(a) * d).toFixed(2)}" cy="${(Math.sin(a) * d).toFixed(2)}" r="${rr}" fill="${f}"/>`; } return h; };
  const plt = (x, y, k = 1) => g(x, y, 0, k, c(0, 0, 1.6, '#b9a2d4', '#7e64a8', 0.5) + c(0.3, -0.2, 0.6, '#7e64a8', 'none', 0));
  const spiky = (n, r1, r2) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = (Math.PI / n) * i, r = i % 2 ? r2 : r1; d += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(2) + ' ' + (r * Math.sin(a)).toFixed(2); } return d + 'Z'; };
  return {
    r_norm: bg([[50, 50, 18], [30, 60, 8]]) + neut(50, 50, [[-5, -3, 3.4], [1, -5, 3.2], [5, 1, 3.4], [0, 5, 3]], 1.3) + plt(30, 58) + plt(36, 64) + plt(64, 30),
    r_sist: bg([[50, 50, 22]]) + g(42, 46, 10, 1, p('M-7 -5A8 8 0 0 1 7 -5L5 4L-6 3Z')) + g(58, 56, -30, 1, p('M-6 -4L6 -3L0 6Z')) + g(54, 38, 50, 1, p('M-7 0A7 7 0 0 1 7 0Q0 -2 -7 0Z')) + g(40, 62, 0, 1, p('M-5 -3Q0 -6 5 -2L3 3L-4 4Z')),
    r_sfer: bg([[44, 44, 12], [60, 58, 12], [40, 64, 10]]) + c(44, 44, 5, '#d27d84') + c(60, 58, 5, '#d27d84') + c(40, 64, 4.8, '#d27d84'),
    r_meta: bg([[44, 44, 12], [62, 58, 12]]) + [[44, 44], [62, 58]].map(([x, y]) => c(x, y, 7.5) + c(x, y, 5, PAL, 'none', 0) + c(x, y, 2.3, '#d98e93', 'none', 0)).join(''),
    r_elip: bg([[50, 50, 26]]) + [[40, 40, 20], [58, 48, -10], [44, 60, 70], [62, 64, 30]].map(([x, y, r]) => e(x, y, 9, 4.2, RB, S, 0.9, r) + e(x, y, 6, 1.6, PAL, 'none', 0, r)).join(''),
    r_srp: bg([[50, 50, 22]]) + g(46, 44, 20, 1, p('M-12 2Q0 -12 12 2Q0 -5 -12 2Z', '#d27d84')) + g(58, 60, -40, 1, p('M-10 3Q0 -10 10 3Q0 -3 -10 3Z', '#d27d84')) + e(36, 62, 8, 3.5, '#d27d84', S, 0.9, 60),
    r_ehin: bg([[50, 50, 22]]) + [[44, 44], [60, 56], [42, 62]].map(([x, y]) => g(x, y, 0, 1, p(spiky(14, 7.6, 6.2)) + c(0, 0, 2.6, PAL, 'none', 0))).join(''),
    r_akan: bg([[50, 50, 22]]) + g(44, 44, 0, 1, p('M-6 -2L-9 -5L-5 -5L-2 -7L0 -10L2 -6L6 -6L5 -2L9 1L5 3L4 7L0 5L-4 8L-5 3L-9 2Z', '#d27d84')) + g(60, 58, 40, 0.9, p('M-6 -2L-10 -3L-5 -6L-1 -9L2 -6L7 -7L6 -2L8 3L4 4L1 8L-3 5L-8 5Z', '#d27d84')),
    r_dakr: bg([[50, 50, 24]]) + g(46, 46, -30, 1, p('M-7 0A7 7 0 0 1 7 0Q6 6 0 8Q-2 14 -1 20Q-4 12 -7 0Z') + c(0, 1, 2.6, PAL, 'none', 0)) + g(62, 60, 70, 0.9, p('M-7 0A7 7 0 0 1 7 0Q6 6 0 8Q-2 14 -1 18Q-4 12 -7 0Z') + c(0, 1, 2.6, PAL, 'none', 0)),
    r_hj: bg([[48, 48, 12]]) + rbc(48, 48, 7.5) + c(51, 45, 1.5, NUS, 'none', 0),
    r_bp: bg([[48, 48, 12]]) + c(48, 48, 7.5, '#e0a0a6') + g(48, 48, 0, 1, spots(26, 11, 6.3, '#4a3a8a', 0.5)),
    r_rul: [[10, 16, 18], [6, 42, 18], [2, 68, 18]].map(([x, y, r]) => g(x, y, r, 1, Array.from({ length: 12 }, (_, i) => e(i * 7.4, 0, 3.2, 7, RB, S, 0.8)).join(''))).join(''),
    r_agl: [[34, 38], [62, 56], [40, 70]].map(([x, y], j) => g(x, y, j * 40, 1, [[0, 0], [9, 2], [4, 9], [-6, 7], [-8, -3], [2, -9], [11, -7], [14, 8], [-2, 16]].map(([a, b]) => c(a, b, 6)).join(''))).join('') + rbc(80, 24) + rbc(16, 16),
    r_hiper: bg([[50, 50, 20]]) + neut(50, 50, [[-7, -2, 2.6], [-4, -7, 2.4], [2, -7, 2.5], [7, -3, 2.6], [6, 4, 2.4], [0, 7, 2.5], [-6, 5, 2.4]], 1.25),
    r_auer: bg([[50, 50, 22]]) + g(50, 50, 0, 1.3, c(0, 0, 13, '#c3cdea', '#7f8fbf', 0.8) + c(-1, 0, 9.5, '#7b64b4', NUS, 0.7) + spots(40, 7, 8, '#8f7cc4', 0.6) + c(-3, -2, 1.6, '#b4a6dc', 'none', 0) + c(3, 3, 1.4, '#b4a6dc', 'none', 0) + p('M7 -6L10.5 2', 'none', '#b0283a', 1.4)),
    r_rlim: bg([[50, 50, 22]]) + g(50, 50, 0, 1.3, p('M-14 -4Q-12 -13 -2 -14Q10 -14 14 -6Q16 2 12 8Q8 15 -2 14Q-12 13 -14 4Q-11 0 -14 -4Z', '#d6e0f4', '#4f68b0', 1.4) + e(-3, -1, 6.5, 6, NU, NUS, 0.7)) + rbc(68, 66) + rbc(34, 72),
    r_pelg: bg([[50, 50, 18]]) + neut(50, 50, [[-4.5, 0, 3.6], [4.5, 0, 3.6]], 1.15),
    r_tox: bg([[50, 50, 20]]) + neut(50, 50, [[-5, -3, 3.2], [1, -5, 3.1], [5, 1, 3.2], [0, 5, 3]], 1.25, spots(60, 5, 10.5, '#4b2d7a', 0.55) + e(-7, 7, 2.6, 1.6, '#8fa7d8', 'none', 0, 30)),
    r_falc: bg([[46, 46, 12], [62, 60, 12], [34, 64, 8]]) + [[46, 46], [62, 60]].map(([x, y]) => rbc(x, y, 7.5)).join('') + `<circle cx="44" cy="44" r="2" fill="none" stroke="#5a3d8f" stroke-width=".8"/><circle cx="45.5" cy="42.2" r=".8" fill="#b0283a"/><circle cx="50" cy="49" r="1.8" fill="none" stroke="#5a3d8f" stroke-width=".8"/><circle cx="51.3" cy="47.6" r=".7" fill="#b0283a"/><circle cx="62" cy="61" r="2" fill="none" stroke="#5a3d8f" stroke-width=".8"/><circle cx="63.4" cy="59.4" r=".8" fill="#b0283a"/>` + g(34, 66, 20, 1, p('M-9 1Q0 -7 9 1Q0 -3 -9 1Z', '#c7a7c6', '#6f4f7f') + c(0, -2, 1.2, '#5a3d8f', 'none', 0)),
    r_gump: bg([[50, 50, 22]]) + g(46, 46, 0, 1, p('M-9 -6Q-2 -12 7 -8Q13 -2 9 6Q4 12 -4 10Q-12 6 -9 -6Z', 'rgba(110,80,160,.55)', 'rgba(90,61,143,.5)', 0.6) + `<path d="M-6 -4L5 3M-3 -8L8 -1M-8 2L2 8M-1 -2L6 7" stroke="rgba(70,45,120,.55)" stroke-width=".7"/>`) + g(64, 62, 0, 1.2, c(0, 0, 6.5, '#dde3f3', '#6f7fb6', 0.6) + c(0, 0, 5, NU, NUS, 0.6)),
    r_nrbc: bg([[50, 50, 16]]) + c(50, 50, 8.5, '#d9a6b6', S) + c(49, 49, 4.4, '#2f1f55', 'none', 0),
    r_trom: bg([[50, 50, 18], [28, 70, 10]]) + g(50, 50, 0, 1, c(0, 0, 7.2, '#c9b6e0', '#7e64a8', 0.7) + spots(20, 3, 5.5, '#7e64a8', 0.6)) + [[24, 68], [28, 72], [31, 67], [26, 64], [32, 73], [22, 73]].map(([x, y]) => plt(x, y, 1.1)).join(''),
    r_plaz: bg([[50, 50, 20]]) + g(50, 50, -20, 1.3, e(0, 0, 13, 9, '#4f68b0', '#344a8a', 0.8) + e(5, 0, 6, 6, '#e2e8f6', 'none', 0) + c(6, 0, 5, NU, NUS, 0.7) + `<g fill="#2a1d4d">${[[4, -2], [8, -2], [6, 2], [3, 2], [9, 2], [6, -4]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r=".8"/>`).join('')}</g>`),
    r_dlak: bg([[50, 50, 22]]) + g(50, 50, 0, 1.2, p('M-11 -3L-15 -6L-11 -7L-12 -11L-7 -10L-6 -14L-2 -11L2 -15L4 -11L9 -13L9 -8L14 -8L11 -3L15 0L11 3L14 7L9 7L9 12L4 10L1 14L-2 10L-7 13L-7 8L-12 9L-10 4L-15 2Z', '#c9d4ee', '#6f7fb6', 0.7) + e(0, 0, 6, 5.4, '#7a68b0', NUS, 0.6)),
  };
})());

SCH.push(
  { id: 'razer', name: 'Razmaz krvi – eritrociti (atlas)', area: 'Hematologija', icon: '🩸',
    rel: ['hb', 'mcv', 'rdw', 'ret', 'ldh', 'hapt', 'ibil', 'b12', 'ferit', 'g6pd', 'hbelfo', 'sickle'], pat: ['hemol', 'ida', 'thal', 'mega', 'dic', 'lead', 'myelo', 'aplast'],
    blocks: [
      { type: 'note', t: 'Razmaz se gleda u „zoni čitanja” (eritrociti se dodiruju, ali ne preklapaju), na imerziji (×1000). Normalan eritrocit je veličine jedra malog limfocita (~7,5 µm), sa centralnim prosvetljenjem do 1/3 prečnika.' },
      { type: 'micro', title: 'Oblik eritrocita (poikilocitoza)', items: [
        { k: 'r_norm', n: 'Normalan razmaz', c: 'n', d: 'Normocitni, normohromni eritrociti sa centralnim prosvetljenjem; segmentirani neutrofil (3–5 režnjeva) i trombociti (8–20 na polju imerzije ≈ normalan broj).' },
        { k: 'r_sist', n: 'Šistociti (fragmentociti)', c: 'h', d: 'Šlemovi, trouglovi, „ugrizi” – mehanička fragmentacija: TTP, HUS, DIK, maligna hipertenzija, veštački zalisci. >1 % je značajno → hitno trombociti, LDH, haptoglobin, koagulacija!' },
        { k: 'r_sfer', n: 'Sferociti', c: 'h', d: 'Mali, gusti, BEZ centralnog prosvetljenja. Nasledna sferocitoza (Coombs neg.) ili autoimunska hemolitička anemija (Coombs poz.), opekotine. MCHC je povišen.' },
        { k: 'r_meta', n: 'Ćelije mete (kodociti)', c: 'h', d: 'Tamna tačka u sredini prosvetljenja – „meta”. Talasemije, HbC, bolest jetre (holestaza), stanje posle splenektomije.' },
        { k: 'r_elip', n: 'Eliptociti / ovalociti', c: 'w', d: 'Izduženi eritrociti. >25 % – nasledna eliptocitoza; manji broj kod sideropenije („olovke”), mijelofibroze, megaloblastne anemije (makroovalociti).' },
        { k: 'r_srp', n: 'Srpasti eritrociti (drepanociti)', c: 'h', d: 'Polimerizacija HbS pri deoksigenaciji. Srpasta anemija – potvrda elektroforezom hemoglobina.' },
        { k: 'r_ehin', n: 'Ehinociti („čičak” ćelije)', c: 'w', d: 'Pravilni, kratki, ravnomerno raspoređeni izraštaji. Najčešće ARTEFAKT (staro razmazivanje, EDTA); pravi – uremija, deficit piruvat-kinaze.' },
        { k: 'r_akan', n: 'Akantociti', c: 'h', d: 'Malo, NEPRAVILNIH izraštaja različite dužine, bez prosvetljenja. Teška bolest jetre („spur cell” anemija), abetalipoproteinemija, posle splenektomije. U urinu – glomerulska hematurija!' },
        { k: 'r_dakr', n: 'Dakrociti (ćelije suze)', c: 'h', d: 'Kapljica sa „repom” – eritrocit iscedila fibrozirana srž. Mijelofibroza, infiltracija koštane srži (metastaze), talasemija. Uz eritroblaste i mlade granulocite = leukoeritroblastna slika.' },
      ] },
      { type: 'micro', title: 'Inkluzije i raspored eritrocita', items: [
        { k: 'r_hj', n: 'Howell-Jolly telašca', c: 'w', d: 'Okrugli ostatak jedra (DNK) – normalno ga uklanja slezina. Asplenija/hiposplenizam (posle splenektomije, srpasta anemija, celijakija), megaloblastna anemija.' },
        { k: 'r_bp', n: 'Bazofilne punktacije', c: 'h', d: 'Sitne plave tačke – zaostali ribozomi. Trovanje OLOVOM (krupne, grube), talasemije, deficit pirimidin-5′-nukleotidaze, sideroblastna anemija.' },
        { k: 'r_rul', n: 'Rouleaux (slaganje u novčiće)', c: 'h', d: 'Eritrociti složeni kao kovanice – višak paraproteina ili fibrinogena smanjuje odbojnost. Multipli mijelom, Waldenström, hronična zapaljenja (visoka SE). Plava pozadina razmaza = visoki proteini.' },
        { k: 'r_agl', n: 'Aglutinacija', c: 'h', d: 'Nepravilne GRUDVE (ne nizovi) – hladni aglutinini: M. pneumoniae, EBV, limfomi. Lažno nizak broj Er i visok MCV/MCHC – zagrej uzorak na 37 °C i ponovi.' },
        { k: 'r_nrbc', n: 'Eritroblast (jedarni eritrocit)', c: 'h', d: 'Nije normalan u krvi odraslog. Teška hemoliza, akutno krvarenje, infiltracija srži, mijelofibroza, hipoksija, novorođenčad (normalno). Lažno povećava broj leukocita na nekim aparatima.' },
      ] },
      { type: 'table', title: 'Brzi ključ: nalaz → misli na', cols: ['Nalaz u razmazu', 'Najvažnije da se ne propusti'], rows: [
        ['Šistociti + trombocitopenija', 'TTP / HUS / DIK – hitno (ADAMTS13, koagulacija, kreatinin)'],
        ['Sferociti + retikulocitoza', 'Autoimunska hemolitička anemija (DAT) ili nasledna sferocitoza'],
        ['Dakrociti + eritroblasti + mladi granulociti', 'Leukoeritroblastna slika – mijelofibroza, infiltracija srži'],
        ['Rouleaux + anemija + hiperkalcemija', 'Multipli mijelom – elektroforeza i slobodni laki lanci'],
        ['Makroovalociti + hipersegmentisani neutrofili', 'Deficit B12 ili folata'],
        ['Mikrociti + ćelije mete + bazofilne punktacije', 'Talasemija ili trovanje olovom'],
        ['Howell-Jolly telašca', 'Asplenija – vakcine protiv inkapsuliranih bakterija'],
      ] },
    ],
    src: ['Bain BJ. Diagnosis from the blood smear. N Engl J Med. 2005;353:498–507.', 'Palmer L, Briggs C, McFadden S, et al. ICSH recommendations for the standardization of nomenclature and grading of peripheral blood cell morphological features. Int J Lab Hematol. 2015;37:287–303.'] },
  { id: 'razle', name: 'Razmaz krvi – leukociti, trombociti, paraziti (atlas)', area: 'Hematologija', icon: '🔬',
    rel: ['le', 'neu', 'ly', 'mo', 'eo', 'tr', 'ldh', 'b12', 'ebvm', 'elfo', 'crp'], pat: ['bact', 'sepsa', 'viral', 'ebvak', 'mega', 'myelo', 'itp', 'dic', 'aplast'],
    blocks: [
      { type: 'micro', title: 'Leukociti', items: [
        { k: 'r_hiper', n: 'Hipersegmentisan neutrofil', c: 'h', d: 'Jedan neutrofil sa ≥6 režnjeva ili >5 % sa 5 režnjeva. Rani i pouzdan znak deficita B12/folata (megaloblastna anemija); i metotreksat, hidroksiurea.' },
        { k: 'r_tox', n: 'Toksične granulacije i Döhleova telašca', c: 'w', d: 'Krupne tamne granule i bledoplave mrlje u citoplazmi (Döhle) – reaktivni neutrofili: bakterijska infekcija, sepsa, opekotine, G-CSF, trudnoća. Često uz „skretanje ulevo” (štapići).' },
        { k: 'r_pelg', n: 'Pelger-Huët ćelija', c: 'w', d: 'Dvorežnjevno jedro „kao naočare” (pince-nez) sa zrelim hromatinom. Nasledna anomalija (bezazleno) ili STEČENA (pseudo-Pelger) – mijelodisplazni sindrom, lekovi. Ne brkati sa „skretanjem ulevo”.' },
        { k: 'r_rlim', n: 'Reaktivni (atipični) limfocit', c: 'w', d: 'Krupan, obilna citoplazma koja „grli” susedne eritrocite, sa plavim rubom. Infektivna mononukleoza (EBV), CMV, HIV, hepatitisi, toksoplazmoza, lekovi.' },
        { k: 'r_auer', n: 'Blast sa Auerovim štapićem', c: 'h', d: 'Krupna ćelija, fin hromatin, nukleolusi, oskudna bazofilna citoplazma; crveni štapić = MIJELOIDNA loza. Akutna mijeloidna leukemija; snopovi štapića („faggot” ćelije) – promijelocitna (APL) – HITNO (DIK)!' },
        { k: 'r_gump', n: 'Gumprechtove senke', c: 'w', d: 'Razmrskani, krhki limfociti – artefakt pravljenja razmaza. Tipično za hroničnu limfocitnu leukemiju (uz brojne male zrele limfocite).' },
        { k: 'r_plaz', n: 'Plazma ćelija', c: 'h', d: 'Ekscentrično jedro „točak kola”, tamnoplava citoplazma, svetla perinuklearna zona (Goldži). U krvi – plazmocitna leukemija, teški mijelom, ponekad reaktivno (infekcije).' },
        { k: 'r_dlak', n: 'Dlakava ćelija', c: 'h', d: 'Limfocit sa tankim citoplazmatskim „dlačicama”. Leukemija vlasastih ćelija – pancitopenija, monocitopenija, splenomegalija; BRAF V600E, TRAP+.' },
      ] },
      { type: 'micro', title: 'Trombociti i paraziti', items: [
        { k: 'r_trom', n: 'Gigantski trombociti i agregati', c: 'w', d: 'Trombocit veličine eritrocita – ubrzan promet (ITP), nasledne makrotrombocitopenije (May-Hegglin, Bernard-Soulier), MPN. AGREGATI = pseudotrombocitopenija (EDTA) – ponovi u citratu!' },
        { k: 'r_falc', n: 'Plasmodium falciparum', c: 'h', d: 'Sitni prstenovi (često dva hromatinska zrnca, više prstenova u jednom eritrocitu), eritrociti nisu uvećani; gametocit u obliku banane. Malarija tropika – hitno, procena parazitemije u %.' },
      ] },
      { type: 'tree', root: { t: 'Kada tražiti pregled razmaza krvi?', d: 'Aparat broji ćelije, ali oblik i inkluzije vidi samo oko.', c: 'i', k: [
        { e: 'trombocitopenija bez jasnog uzroka', t: 'Prvo isključi agregate', d: 'Pseudotrombocitopenija (EDTA) – ponovi u citratu. Gigantski trombociti → ITP ili nasledna makrotrombocitopenija.', c: 'w', labs: ['tr'] },
        { e: 'LDH ↑, haptoglobin ↓, indirektni bilirubin ↑', t: 'Hemoliza – šistociti ili sferociti?', d: 'Šistociti + trombocitopenija = TTP/HUS/DIK (hitno). Sferociti = AIHA (DAT) ili nasledna sferocitoza.', c: 'h', labs: ['ldh', 'hapt', 'ibil'] },
        { e: 'leukocitoza, limfocitoza ili citopenija', t: 'Reaktivno ili maligno?', d: 'Toksične granulacije i štapići = infekcija; reaktivni limfociti = virus; blasti → hitno hematologu.', c: 'w', labs: ['le', 'ly'] },
        { e: 'groznica posle boravka u tropima', t: 'Gust i tanak razmaz na malariju', d: 'Negativan nalaz ponoviti na 12–24 h (ukupno 3 puta). P. falciparum je hitno stanje.', c: 'h' },
        { e: 'alarmi brojača', t: 'Pregled razmaza obavezan', d: '„Blasti?”, atipični limfociti, NRBC, agregati, neslaganje MCHC (aglutinacija, lipemija).', c: 'w' },
      ] } },
    ],
    src: ['Bain BJ. Diagnosis from the blood smear. N Engl J Med. 2005;353:498–507.', 'Gulati G, Song J, Florea AD, Gong J. Purpose and criteria for blood smear scan, blood smear examination, and blood smear review. Ann Lab Med. 2013;33:1–7.', 'WHO. Basic malaria microscopy, 2nd ed. Geneva: WHO; 2010.'] },
);
