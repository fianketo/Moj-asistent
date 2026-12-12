/* Šeme – pregled urina (4. deo): izgled, test traka, pH, specifična težina, mikroskopski atlas
 * (kristali, cilindri, ćelije), hematurija, urinokultura, pokazatelji u urinu.
 * Crteži su ŠEMATSKI (tipičan izgled pod svetlosnim mikroskopom), ne fotografije. */
'use strict';

// ================================================================ crteži za mikroskopski atlas (vidno polje 100×100)
const UMX = (() => {
  const S = '#4b4f55', GL = 'rgba(255,255,255,.62)';
  const p = (d, f = GL, s = S, w = 1.1) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const c = (x, y, r, f = GL, s = S, w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const e = (x, y, rx, ry, f = GL, s = S, w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const g = (x, y, r, k, inner) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${inner}</g>`;
  const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const dots = (n, seed, f, rmin, rmax, spread = 40) => { const R = rnd(seed); let h = ''; for (let i = 0; i < n; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * spread; h += `<circle cx="${(50 + Math.cos(a) * d).toFixed(1)}" cy="${(50 + Math.sin(a) * d).toFixed(1)}" r="${(rmin + R() * (rmax - rmin)).toFixed(2)}" fill="${f}"/>`; } return h; };
  const hex = (r) => { let d = ''; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i; d += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  // gradivni oblici
  const env = p('M-10 -10H10V10H-10Z') + p('M-10 -10L10 10M10 -10L-10 10', 'none', S, .9);
  const rhomb = (f = '#e9c45c', s = '#9b7417') => p('M-12 0L0 -6L12 0L0 6Z', f, s);
  const coffin = p('M-16 -4L-10 -9H10L16 -4V4L10 9H-10L-16 4Z') + p('M-10 -9L-6 0L-10 9M10 -9L6 0L10 9M-6 0H6', 'none', S, .8);
  const prism = p('M-12 0L-9 -2.6H9L12 0L9 2.6H-9Z');
  const wedge = p('M0 0L17 -1.6L20 0L17 1.6Z', GL, S, .8);
  const cast = 'M12 41Q50 35 88 40Q94 50 88 59Q50 64 12 60Q6 50 12 41Z';
  const castW = 'M10 34Q50 28 90 33Q96 50 90 67Q50 72 10 66Q4 50 10 34Z';
  const castPts = (n, seed, y0 = 50, h = 7) => { const R = rnd(seed), a = []; for (let i = 0; i < n; i++) a.push([18 + (64 * (i + R() * .6)) / n, y0 - h + R() * 2 * h]); return a; };
  const rbc = (x, y, r = 5.5) => c(x, y, r, '#f1b9a8', '#bf7a66', .9) + `<circle cx="${x}" cy="${y}" r="${(r * .5).toFixed(1)}" fill="#f9dbd1"/>`;
  const acan = (x, y, r, k) => { let h = c(x, y, r, 'none', '#bf7a66', 1.6); for (let i = 0; i < k; i++) { const a = (6.283 / k) * i + x; h += c((x + Math.cos(a) * r).toFixed(1), (y + Math.sin(a) * r).toFixed(1), 1.8, '#f1b9a8', '#bf7a66', .8); } return h; };
  const wbc = (x, y, r = 8) => c(x, y, r, '#eef0f3', '#6c7279', 1) + dots(10, x * 7 + y, '#b7bcc6', .5, .9, r * .8).replace(/cx="([\d.]+)" cy="([\d.]+)"/g, (m, a, b) => `cx="${(+a - 50 + x).toFixed(1)}" cy="${(+b - 50 + y).toFixed(1)}"`) + c(x - r * .3, y - r * .15, r * .3, '#8d93a0', 'none', 0) + c(x + r * .25, y - r * .3, r * .28, '#8d93a0', 'none', 0) + c(x + r * .05, y + r * .3, r * .3, '#8d93a0', 'none', 0);
  const nucCell = (x, y, r, rn = r * .45) => c(x, y, r, '#eef0f3', '#6c7279', .9) + c(x, y, rn, '#7f8799', 'none', 0);
  const drop = (x, y, r) => c(x, y, r, '#fff6d2', '#a8923f', .7) + `<circle cx="${(x - r * .35).toFixed(1)}" cy="${(y - r * .35).toFixed(1)}" r="${(r * .3).toFixed(1)}" fill="#fff"/>`;
  return {
    // -------------- kristali
    caox2: g(30, 33, 8, 1, env) + g(68, 28, -10, .7, env) + g(60, 66, 22, 1.25, env) + g(27, 70, 0, .5, env) + g(82, 54, 40, .45, env),
    caox1: g(30, 34, 20, 1, e(0, 0, 10, 4.5) + p('M-7 0H7', 'none', S, .7)) + g(66, 30, -30, 1, c(-5, 0, 4.5) + c(5, 0, 4.5)) + g(60, 66, 70, 1.3, prism) + g(30, 68, -15, 1.1, prism) + g(80, 52, 0, .8, e(0, 0, 8, 3.8)),
    uric: g(30, 32, 10, 1, rhomb()) + g(72, 36, -20, .8, rhomb()) + g(56, 68, 0, 1, [0, 45, 90, 135].map((r) => g(0, 0, r, .9, rhomb('#e2b343', '#8a6512'))).join('')) + g(26, 68, 60, .9, p('M-10 -6H10Q13 0 10 6H-10Q-13 0 -10 -6Z', '#edcb6b', '#9b7417')),
    amurat: dots(170, 11, '#c49a52', .7, 1.7, 36) + dots(40, 12, '#a87f3c', 1, 2, 30),
    struvit: g(34, 34, 15, 1.1, coffin) + g(68, 62, -25, 1.3, coffin) + g(70, 24, 50, .6, coffin) + g(28, 70, -60, .7, coffin),
    amfosf: dots(190, 21, '#9aa0a6', .7, 1.6, 38) + dots(30, 22, '#7d838a', 1, 1.8, 30),
    cafosf: g(42, 44, 0, 1.1, [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((r) => g(0, 0, r, 1, wedge)).join('')) + g(76, 74, 35, 1, prism) + g(24, 78, -20, .9, prism) + g(80, 28, 80, .8, prism),
    cacarb: [[30, 30], [62, 36], [42, 62], [72, 68], [24, 52], [54, 80]].map(([x, y], i) => i % 2 ? c(x, y, 3.2) : c(x - 3.4, y, 3.2) + c(x + 3.4, y, 3.2)).join('') + dots(14, 31, '#8d939a', 1, 1.6, 36),
    ambiurat: [[34, 34, 1.1], [68, 42, .9], [44, 70, 1], [76, 72, .7]].map(([x, y, k], i) => { const R = rnd(40 + i); let sp = ''; for (let j = 0; j < 9; j++) { const a = R() * 6.283, l = 9 + R() * 6; sp += `M${(Math.cos(a) * 7).toFixed(1)} ${(Math.sin(a) * 7).toFixed(1)}L${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`; } return g(x, y, 0, k, p(sp, 'none', '#6e4a1c', 1.3) + c(0, 0, 7.5, '#b8823e', '#6e4a1c', 1)); }).join(''),
    cistin: g(40, 40, 0, 1, p(hex(17)) + p(hex(11), 'rgba(255,255,255,.5)', S, .8)) + g(54, 50, 14, 1, p(hex(15), 'rgba(255,255,255,.35)', S, .9)) + g(74, 74, 8, .65, p(hex(14))) + g(26, 74, -6, .5, p(hex(14))),
    tirozin: [[38, 38, 20, 1.1], [68, 66, -30, 1], [72, 28, 70, .6], [26, 72, 50, .6]].map(([x, y, r, k]) => { let d = ''; for (let i = -4; i <= 4; i++) d += `M-16 ${i * 1.2}L16 ${-i * 1.2}`; return g(x, y, r, k, p(d, 'none', '#b58f16', .8)); }).join(''),
    leucin: [[34, 36, 1.1], [66, 60, 1.3], [70, 26, .7], [30, 72, .8]].map(([x, y, k]) => { let d = ''; for (let i = 0; i < 12; i++) { const a = (Math.PI / 6) * i; d += `M${(Math.cos(a) * 3).toFixed(1)} ${(Math.sin(a) * 3).toFixed(1)}L${(Math.cos(a) * 9).toFixed(1)} ${(Math.sin(a) * 9).toFixed(1)}`; } return g(x, y, 0, k, c(0, 0, 9.5, '#dcb76e', '#8a6420', 1) + p(d, 'none', '#a37a2c', .5) + c(0, 0, 6, 'none', '#8a6420', .7) + c(0, 0, 3, '#c99d4e', '#8a6420', .7)); }).join(''),
    holest: g(46, 44, -8, 1.15, p('M-22 -15H22V5H12V15H-22Z', 'rgba(255,255,255,.4)')) + g(58, 58, 14, 1, p('M-22 -15H22V5H12V15H-22Z', 'rgba(255,255,255,.35)')) + g(30, 74, 30, .55, p('M-22 -15H22V5H12V15H-22Z', 'rgba(255,255,255,.45)')),
    bilirubin: [[36, 38, 1], [66, 60, 1.2], [68, 26, .7], [30, 70, .8]].map(([x, y, k], i) => { const R = rnd(70 + i); let d = ''; for (let j = 0; j < 10; j++) { const a = R() * 6.283, l = 5 + R() * 7; d += `M0 0L${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`; } return g(x, y, 0, k, p(d, 'none', '#b5541b', 1.3) + c(0, 0, 2.2, '#9c4314', 'none', 0)); }).join('') + dots(16, 77, '#b5541b', .8, 1.5, 36),
    lek: [[40, 52, 0, 1.2], [70, 34, 120, .8], [66, 74, 230, .8]].map(([x, y, r, k]) => { let d = ''; for (let a = -28; a <= 28; a += 7) { const t = (a * Math.PI) / 180; d += `M0 0L${(Math.cos(t) * 26).toFixed(1)} ${(Math.sin(t) * 26).toFixed(1)}M0 0L${(-Math.cos(t) * 26).toFixed(1)} ${(-Math.sin(t) * 26).toFixed(1)}`; } return g(x, y, r, k, p(d, 'none', '#646a72', .7)); }).join(''),
    // -------------- cilindri
    hijal: p(cast, 'rgba(255,255,255,.35)', '#9aa0a6', .9) + p('M20 47Q50 43 80 46', 'none', '#c4c8cc', .6),
    eritr: p(cast, 'rgba(241,185,168,.35)', '#a7837a', 1) + castPts(10, 3, 50, 5).map(([x, y]) => rbc(x.toFixed(1), y.toFixed(1), 4)).join('') + rbc(30, 82, 5) + rbc(70, 18, 5),
    leukoc: p(cast, 'rgba(238,240,243,.5)', '#7a7f85', 1) + castPts(7, 5, 50, 4).map(([x, y]) => wbc(+x.toFixed(1), +y.toFixed(1), 5.2)).join('') + wbc(78, 82, 7),
    epitel: p(cast, 'rgba(238,240,243,.5)', '#7a7f85', 1) + castPts(7, 9, 50, 4).map(([x, y]) => nucCell(+x.toFixed(1), +y.toFixed(1), 5, 2.6)).join(''),
    zrnast: p(cast, '#c9a77c', '#7a5b35', 1.1) + dots(140, 13, '#6e4e2a', .5, 1.2, 40).replace(/<circle cx="([\d.]+)" cy="([\d.]+)"/g, (m, x, y) => { const X = 16 + ((+x - 10) / 80) * 68, Y = 44 + ((+y - 10) / 80) * 12; return `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}"`; }) + g(50, 82, 6, .55, p(cast, '#b88f5e', '#6e4e2a', 1.4)),
    vostan: p('M11 40Q50 35 89 39L90 60Q50 64 10 61Z', '#ddd6c2', '#6b665a', 1.4) + p('M34 36L37 42M58 37L56 43M47 63L49 57M72 62L70 56M22 61L24 56', 'none', '#6b665a', 1.1) + p('M18 46Q50 42 82 45', 'none', '#f5f1e6', 1.5),
    masni: p(cast, 'rgba(255,255,255,.4)', '#8f8a72', 1) + castPts(12, 17, 50, 5).map(([x, y], i) => drop(+x.toFixed(1), +y.toFixed(1), 1.6 + (i % 3) * .8)).join(''),
    sirok: p(castW, '#e4dfcf', '#6b665a', 1.4) + p('M30 30L33 37M66 30L64 37M48 70L50 63', 'none', '#6b665a', 1.1) + dots(30, 19, '#9c9580', .6, 1.1, 14).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${(50 + (+y - 50) * .9).toFixed(1)}"`),
    // -------------- ćelije i ostalo
    eumorf: [[28, 30], [52, 24], [74, 36], [36, 54], [62, 56], [26, 76], [50, 78], [76, 72], [84, 54]].map(([x, y]) => rbc(x, y, 6)).join(''),
    dismorf: acan(30, 32, 6, 4) + acan(64, 30, 5, 3) + acan(46, 58, 7, 5) + acan(76, 64, 5, 3) + acan(28, 74, 4.5, 2) + c(56, 82, 3.6, '#f1b9a8', '#bf7a66', .8) + g(80, 44, 30, 1, p('M-5 -4Q0 -8 5 -4Q8 1 4 5Q-1 7 -5 4Q-8 0 -5 -4Z', '#f1b9a8', '#bf7a66', .8)),
    leuko: wbc(32, 34, 10) + wbc(66, 38, 9) + wbc(46, 68, 10) + wbc(78, 70, 8),
    plocast: g(44, 42, -10, 1.1, p('M-26 -18L18 -24L30 4L8 24L-24 16Z', 'rgba(255,255,255,.6)', '#7a7f85', 1) + p('M-14 10Q2 2 20 -4', 'none', '#b4b8bd', .8) + c(-2, -4, 3.2, '#8e95a3', 'none', 0)) + g(74, 74, 30, .6, p('M-26 -18L18 -24L30 4L8 24L-24 16Z', 'rgba(255,255,255,.6)', '#7a7f85', 1.3) + c(0, 0, 3.5, '#8e95a3', 'none', 0)),
    prelaz: nucCell(32, 36, 11, 4) + nucCell(70, 34, 9, 3.6) + g(52, 70, -20, 1, p('M-10 0C-10 -11 10 -11 11 -2C13 4 20 8 25 10C14 13 -1 12 -10 0Z', '#eef0f3', '#6c7279', .9) + c(0, -1, 3.8, '#7f8799', 'none', 0)),
    tubul: [[40, 40], [52, 36], [46, 50], [58, 48], [34, 52], [70, 70], [26, 74]].map(([x, y]) => g(x, y, x * 3, 1, p(hex(6.5), '#eef0f3', '#6c7279', .9) + c(0, 0, 3.4, '#7f8799', 'none', 0))).join(''),
    omt: c(36, 40, 13, '#eef0f3', '#6c7279', 1) + [[30, 34, 3], [40, 33, 2.4], [34, 44, 2.8], [44, 43, 2.2], [28, 46, 1.8], [38, 50, 2], [46, 36, 1.6]].map(([x, y, r]) => drop(x, y, r)).join('') + c(72, 70, 13, '#1f2328', 'none', 0) + p('M72 60V80M62 70H82', 'none', '#f3f4f6', 3.2) + c(72, 70, 2.4, '#1f2328', 'none', 0),
    bakt: (() => { const R = rnd(91); let h = ''; for (let i = 0; i < 46; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * 40, x = 50 + Math.cos(a) * d, y = 50 + Math.sin(a) * d; h += `<rect x="${(x - 2.6).toFixed(1)}" y="${(y - .9).toFixed(1)}" width="5.2" height="1.8" rx=".9" fill="#5c6470" transform="rotate(${Math.round(R() * 180)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return h; })(),
    gljiv: e(30, 32, 5, 3.8) + e(37, 28, 3, 2.4) + e(64, 36, 4.6, 3.6) + e(70, 40, 2.6, 2) + g(50, 66, -15, 1, [0, 11, 22, 33].map((x) => e(x - 16, 0, 5.4, 2.4)).join('') + e(19, 5, 2.4, 1.9)) + e(28, 64, 4.5, 3.5),
    trih: g(38, 44, -20, 1, p('M0 -14Q11 -12 10 2Q8 14 0 16Q-8 14 -10 2Q-11 -12 0 -14Z', '#e9edf0', '#6c7279', 1) + p('M-2 -14Q-8 -26 -4 -32M2 -14Q4 -26 10 -30M0 -14Q-1 -24 2 -33', 'none', '#6c7279', .8) + p('M9 -6Q12 -2 9 2Q12 6 9 10', 'none', '#6c7279', .8) + p('M0 16V24', 'none', '#6c7279', .8) + e(-2, -6, 3, 4, '#8e95a3', 'none', 0)) + g(74, 70, 30, .65, p('M0 -14Q11 -12 10 2Q8 14 0 16Q-8 14 -10 2Q-11 -12 0 -14Z', '#e9edf0', '#6c7279', 1.2) + p('M-2 -14Q-8 -26 -4 -32M2 -14Q4 -26 10 -30', 'none', '#6c7279', 1.1)),
    sperma: [[30, 30, 20], [62, 50, -30], [36, 70, 60]].map(([x, y, r]) => g(x, y, r, 1, e(0, 0, 4, 2.8, '#e3e6ea', '#6c7279', .9) + p('M4 0Q10 -3 16 0T28 0T40 0', 'none', '#6c7279', .8))).join(''),
    sluz: p('M8 36Q30 26 50 38T92 34', 'none', 'rgba(150,156,164,.35)', 7) + p('M10 62Q34 54 52 64T94 58', 'none', 'rgba(150,156,164,.3)', 6) + p('M8 36Q30 26 50 38T92 34M10 62Q34 54 52 64T94 58', 'none', '#9aa0a6', .6),
  };
})();
let UMX_N = 0;
function umxSvg(k, big) {
  const id = 'umx' + ++UMX_N;
  return `<svg viewBox="0 0 100 100" class="um-svg${big ? ' big' : ''}" role="img" aria-label="Mikroskopski izgled (šematski)"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="47"/></clipPath></defs>
    <circle cx="50" cy="50" r="48" fill="#eceee7" stroke="#c9ccc4" stroke-width="2"/><g clip-path="url(#${id})">${UMX[k] || ''}</g></svg>`;
}
// blok „micro”: galerija vidnih polja
const UPH = () => (typeof UFOTO !== 'undefined' ? UFOTO : {});
function umxPic(k) {
  const f = UPH()[k];
  if (!f) return umxSvg(k);
  return `<button class="um-pic" data-umz="${k}" aria-label="Uvećaj fotografiju"><img src="${f.f}" alt="" loading="lazy" decoding="async"><i class="um-ins">${umxSvg(k)}</i><em>🔍</em></button>`;
}
function umxCredits(items) {
  const L = items.map((it) => [it, UPH()[it.k]]).filter((x) => x[1]);
  return L.length ? `<details class="lab-src"><summary>📷 Fotografije – autori i licence (${L.length})</summary><ol>${L.map(([it, f]) => `<li><b>${esc(it.n)}</b>: ${esc(f.a)}, ${esc(f.l)} – Wikimedia Commons: ${esc(f.u)}</li>`).join('')}</ol><p class="meta">Fotografije su isečene i smanjene za prikaz u aplikaciji. Licence: creativecommons.org/licenses</p></details>` : '';
}
// uvećan prikaz fotografije (preko svega, zatvara se dodirom)
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-umz]'); const z = document.getElementById('umz');
  if (z && e.target.closest('#umz')) { e.stopPropagation(); z.remove(); return; }
  if (!b) return; e.stopPropagation(); e.preventDefault();
  const k = b.dataset.umz, f = UPH()[k]; if (!f) return;
  const it = SCH.flatMap((s) => s.blocks).filter((x) => x.type === 'micro').flatMap((x) => x.items).find((x) => x.k === k) || {};
  const d = document.createElement('div'); d.id = 'umz';
  d.innerHTML = `<figure><img src="${f.f}" alt=""><figcaption><b>${esc(it.n || '')}</b><span class="umz-row">${umxSvg(k)}<small>Šema: tipičan izgled</small></span><small>📷 ${esc(f.a)} · ${esc(f.l)} · Wikimedia Commons</small><small class="umz-x">Dodirni bilo gde da zatvoriš</small></figcaption></figure>`;
  document.body.appendChild(d);
}, true);
function schMicro(b) {
  return `${b.title ? `<div class="um-tt">${esc(b.title)}</div>` : ''}<div class="um-g">${b.items.map((it) => `<figure class="um-it ${it.c || ''}">${umxPic(it.k)}<figcaption><b>${esc(it.n)}</b>${it.ph ? `<span class="um-ph">pH ${esc(it.ph)}</span>` : ''}<small>${esc(it.d)}</small></figcaption></figure>`).join('')}</div>${umxCredits(b.items)}`;
}
// blok „swatch”: boje urina u epruvetama
function schSwatch(b) {
  return `<div class="us-g">${b.items.map((it) => `<div class="us-it"><i class="us-tube" style="--uc:${it.col}"></i><span><b>${esc(it.n)}</b><small>${esc(it.d)}</small></span></div>`).join('')}</div>`;
}
// blok „scale”: vodoravna skala sa opsezima (pH, specifična težina)
function schScale(b) {
  const W = 340, X0 = Math.min(178, Math.max(118, 10 + Math.max(0, ...b.bands.map((x) => x[0].length)) * 5.3)), X1 = 332, xs = (v) => X0 + ((v - b.min) / (b.max - b.min)) * (X1 - X0), RH = 17, top = 40, H = top + b.bands.length * RH + 8;
  const gid = 'usg' + ++UMX_N;
  const stops = b.grad.map((col, i) => `<stop offset="${(i / (b.grad.length - 1)) * 100}%" stop-color="${col}"/>`).join('');
  let s = `<defs><linearGradient id="${gid}">${stops}</linearGradient></defs><rect x="${X0}" y="10" width="${X1 - X0}" height="12" rx="6" fill="url(#${gid})"/>`;
  s += `<text class="ch-tick" x="4" y="20">${esc(b.label || '')}</text>`;
  for (const t of b.ticks) s += `<line x1="${xs(t)}" y1="22" x2="${xs(t)}" y2="${H - 6}" class="us-gl"/><text class="ch-tick" x="${xs(t)}" y="34" text-anchor="middle">${String(t).replace('.', ',')}</text>`;
  b.bands.forEach(([t, a, z, cl], i) => { const y = top + i * RH; s += `<text class="us-lb" x="4" y="${y + 9}">${esc(t)}</text><rect class="us-b ${cl}" x="${xs(a)}" y="${y + 1}" width="${Math.max(4, xs(z) - xs(a))}" height="10" rx="5"/>`; });
  return `<figure class="ch"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(b.title || 'skala')}">${s}</svg>${b.hint ? `<small class="ch-hint">${esc(b.hint)}</small>` : ''}</figure>`;
}

// ================================================================ šeme
SCH.push(
  { id: 'uizgled', name: 'Izgled urina – boja, bistrina, miris, pena', area: 'Urin', icon: '🎨',
    rel: ['usg', 'hemu', 'ubil', 'ck', 'hapt', 'leuu'], pat: ['rhabdo', 'hemol', 'holest', 'uti'],
    blocks: [
      { type: 'swatch', items: [
        { col: '#f7f6ee', n: 'Bezbojan, kao voda', d: 'Mnogo tečnosti, diuretici, alkohol (koči ADH), diabetes insipidus; nekontrolisan dijabetes (svetao, ali visoke specifične težine).' },
        { col: '#f6e7a0', n: 'Svetlo do slamasto žut', d: 'Normalno – pigment urohrom. Što je urin koncentrovaniji, boja je tamnija.' },
        { col: '#e0a530', n: 'Tamnožut, ćilibar', d: 'Koncentrovan urin – malo tečnosti, jutarnji urin, groznica; vitamini B (riboflavin daje fluorescentno žutu boju).' },
        { col: '#ee8a2a', n: 'Narandžast', d: 'Rifampicin, fenazopiridin, sulfasalazin, varfarin; bilirubin (žuta pena pri mućkanju); jaka dehidracija.' },
        { col: '#d64c45', n: 'Crven ili ružičast', d: 'Hematurija (mutan, talog), hemoglobin ili mioglobin (bistar), cvekla, kupine, rifampicin, porfirija (tamni na svetlu).' },
        { col: '#6e3b1e', n: 'Smeđ, boja koka-kole', d: 'Mioglobin (rabdomioliza), glomerulonefritis (izmenjena krv), bilirubin, metronidazol, nitrofurantoin, malarija.' },
        { col: '#2a1a12', n: 'Crn ili tamni posle stajanja', d: 'Alkaptonurija (homogentizinska kiselina), metastatski melanom (melanin), methemoglobin, levodopa.' },
        { col: '#3f9a8c', n: 'Zelen ili plav', d: 'Metilensko plavo, propofol, amitriptilin, indometacin, triamteren; infekcija Pseudomonasom; biliverdin.' },
        { col: '#7b3f8f', n: 'Ljubičast (u kesi katetera)', d: '„Purple urine bag” sindrom – bakterije u alkalnom urinu razlažu indoksil sulfat; stariji sa kateterom i zatvorom.' },
        { col: '#f1ede4', n: 'Mlečno beo, mutan', d: 'Gnoj (piurija), fosfati u alkalnom urinu, hilurija (limfa), lipidurija, sperma.' },
      ] },
      { type: 'table', cols: ['Nalaz', 'Misliti na'], rows: [
        ['Mutan urin', 'leukociti i bakterije (IMP), kristali (fosfati, urati), epitel, sluz, sperma; mutnoća od fosfata nestaje dodatkom kiseline, od urata zagrevanjem'],
        ['Obilna pena koja dugo stoji', 'proteinurija (nefrotski sindrom); žuta pena – bilirubin'],
        ['Miris na amonijak', 'IMP bakterijama koje razlažu ureu, uzorak koji je dugo stajao'],
        ['Voćni miris (aceton)', 'ketoacidoza, gladovanje'],
        ['Miris na javorov sirup', 'bolest javorovog sirupa (MSUD) – novorođenče'],
        ['Miris „na miša”', 'neprepoznata fenilketonurija'],
        ['Miris na ribu', 'trimetilaminurija'],
        ['Truo miris, mehurići gasa', 'infekcija anaerobima, fistula između bešike i creva (pneumaturija)'],
      ] },
      { type: 'note', t: 'Crven urin, a traka NEGATIVNA na krv → nije krv (cvekla, lekovi, porfirija). Crven urin, traka POZITIVNA, a u sedimentu nema eritrocita → hemoglobin ili mioglobin (pogledaj plazmu: ružičasta = hemoglobin, bistra = mioglobin).' },
    ],
    src: ['Aycock RD, Kass DA. Abnormal urine color. South Med J. 2012;105:43–7.', 'Simerville JA, Maxted WC, Pahira JJ. Urinalysis: a comprehensive review. Am Fam Physician. 2005;71:1153–62.'] },
  { id: 'utraka', name: 'Test traka – šta meri i kada greši', area: 'Urin', icon: '🧻',
    rel: ['hemu', 'leuu', 'unit', 'prtu', 'uglu', 'uket', 'ubil', 'uph', 'usg'], pat: ['uti', 'dm', 'nefrot', 'rhabdo'],
    blocks: [
      { type: 'table', cols: ['Polje', 'Šta meri', 'Lažno pozitivno', 'Lažno negativno'], rows: [
        ['Krv', 'peroksidaznu aktivnost hema (eritrociti, hemoglobin, mioglobin)', 'mioglobin, slobodan hemoglobin, menstruacija, sredstva za čišćenje (hipohlorit)', 'vitamin C, visoka specifična težina'],
        ['Leukociti', 'esterazu granulocita', 'kontaminacija vaginalnim sekretom, Trichomonas', 'visoka glukoza ili SG, vitamin C, nitrofurantoin, cefaleksin; limfociti se ne vide'],
        ['Nitriti', 'bakterije koje redukuju nitrat u nitrit (E. coli, Klebsiella, Proteus)', 'uzorak koji je stajao (bakterije se namnože), fenazopiridin', 'enterokok, stafilokok, Pseudomonas, urin kraće od 4 h u bešici, vitamin C'],
        ['Proteini', 'pretežno ALBUMIN', 'jako alkalan urin (pH > 8), dezinficijensi, jodni kontrast', 'laki lanci (Bens-Džons) i tubulski proteini, razblažen urin'],
        ['Glukoza', 'glukozu (glukoza-oksidaza)', 'oksidansi (hipohlorit)', 'vitamin C, ketoni, visoka SG'],
        ['Ketoni', 'acetoacetat (i aceton), NE β-hidroksibutirat', 'kaptopril, MESNA, levodopa', 'rana DKA u kojoj dominira β-hidroksibutirat'],
        ['Bilirubin', 'konjugovani (direktni) bilirubin', 'fenazopiridin, hlorpromazin', 'uzorak na svetlu ili star, vitamin C'],
        ['Urobilinogen', 'urobilinogen', 'porfobilinogen, sulfonamidi', 'potpuna opstrukcija žučnih puteva, svetlo, formalin'],
        ['pH', 'koncentraciju H⁺ (4,5–8)', 'uzorak stajao – bakterije stvaraju amonijak (lažno alkalan)', 'očitavanje je grubo (± 0,5) – za RTA pH-metar'],
        ['Specifična težina', 'jonsku koncentraciju', 'proteini, ketoacidoza', 'alkalan urin; glukoza i kontrast je ne podižu na traci (refraktometar da)'],
      ] },
      { type: 'note', t: 'Najveći „prikrivač” je vitamin C (askorbinska kiselina) – daje lažno negativne nalaze za krv, glukozu, bilirubin, nitrite i leukocite. Nitriti + leukociti zajedno imaju dobru pozitivnu prediktivnu vrednost za IMP; negativna oba kod žene sa tipičnim simptomima ipak ne isključuju cistitis.' },
    ],
    src: ['Simerville JA, Maxted WC, Pahira JJ. Urinalysis: a comprehensive review. Am Fam Physician. 2005;71:1153–62.', 'European Confederation of Laboratory Medicine. European urinalysis guidelines. Scand J Clin Lab Invest Suppl. 2000;231:1–86.'] },
  { id: 'uphk', name: 'pH urina i kristali', area: 'Urin', icon: '⚗️',
    rel: ['uph', 'hco3', 'k', 'uua', 'uca', 'citr', 'cys'], pat: ['gout', 'uti', 'macid', 'malk', 'hypok'],
    blocks: [
      { type: 'scale', title: 'Kristali po pH urina', label: 'pH urina', min: 4.5, max: 8.5, ticks: [5, 6, 7, 8], grad: ['#f08b2e', '#e6cf3c', '#a8c84b', '#3f9e6b', '#2e6f99'],
        bands: [['Mokraćna kiselina', 4.5, 5.8, 'w'], ['Amorfni urati', 4.8, 6.2, 'n'], ['Cistin', 4.5, 6.8, 'h'], ['Leucin, tirozin', 4.5, 6.2, 'h'], ['Holesterol', 4.5, 6.5, 'h'], ['Ca-oksalat', 4.5, 7.2, 'n'], ['Ca-fosfat', 6.3, 8, 'n'], ['Struvit', 6.8, 8.5, 'w'], ['Amorfni fosfati', 6.8, 8.5, 'n'], ['Amonijum-biurat', 6.8, 8.5, 'w'], ['Ca-karbonat', 7, 8.5, 'n']],
        hint: 'Zeleno – obično bez značaja · narandžasto – zavisi od situacije · crveno – patološki' },
      { type: 'table', cols: ['pH urina', 'Misliti na'], rows: [
        ['Stalno < 5,5', 'metabolički sindrom, DM2, giht → kamen od mokraćne kiseline; mnogo životinjskih proteina, hroničan proliv'],
        ['5,5–6,5', 'uobičajeno uz mešovitu ishranu'],
        ['> 7 uz infekciju', 'bakterije koje razlažu ureu (Proteus, Klebsiella) → struvitni (koralni) kamen'],
        ['> 5,5 uz sistemsku acidozu (normalan AZ)', 'distalna RTA (tip 1) – hipokalijemija, nefrokalcinoza, kalcijum-fosfatni kamen'],
        ['Alkalan, bez infekcije', 'vegetarijanska ishrana, povraćanje (metabolička alkaloza), acetazolamid, posle obroka („alkalna plima”), uzorak stajao'],
        ['Kiseo uprkos metaboličkoj alkalozi', '„paradoksalna aciduria” – povraćanje sa teškim manjkom K i Cl'],
      ] },
      { type: 'note', t: 'Kristali se stvaraju i u epruveti dok se uzorak hladi – nalaz iz uzorka starijeg od 2 h ili iz frižidera precenjuje urate, fosfate i oksalate. Terapijski: kamen od mokraćne kiseline i cistina se rastvara ALKALIZACIJOM urina (kalijum-citrat, cilj pH 6,5–7), a struvit zahteva lečenje infekcije i uklanjanje kamena.' },
    ],
    src: ['Fogazzi GB. Crystalluria: a neglected aspect of urinary sediment analysis. Nephrol Dial Transplant. 1996;11:379–87.', 'Pearle MS, et al. Medical management of kidney stones: AUA guideline. J Urol. 2014;192:316–24.'] },
  { id: 'usgk', name: 'Specifična težina i osmolalnost urina', area: 'Urin', icon: '💧',
    rel: ['usg', 'uosm', 'osm', 'na', 'glu', 'una'], pat: ['hypona', 'prerenal', 'dm', 'aki', 'li_tox'],
    blocks: [
      { type: 'scale', title: 'Specifična težina urina', label: 'SG', min: 1.000, max: 1.040, ticks: [1.005, 1.010, 1.020, 1.030], grad: ['#f8f6e4', '#f6e7a0', '#e9bd4f', '#c98a20'],
        bands: [['Normalan opseg', 1.005, 1.030, 'n'], ['DI, polidipsija', 1.000, 1.005, 'i'], ['Izostenurija (HBB)', 1.008, 1.012, 'w'], ['Dehidracija, SIADH', 1.025, 1.035, 'w'], ['Glukoza, kontrast', 1.030, 1.040, 'h']],
        hint: 'Gruba procena: poslednje dve cifre × 30–40 ≈ osmolalnost (1,010 ≈ 300–400 mOsm/kg)' },
      { type: 'table', cols: ['Nalaz', 'Misliti na'], rows: [
        ['SG < 1,005 uz visok Na u krvi', 'diabetes insipidus (centralni ili nefrogeni)'],
        ['SG < 1,005 uz nizak Na u krvi', 'primarna polidipsija, „pivska” hiponatremija (malo soli i proteina)'],
        ['SG stalno oko 1,010', 'izostenurija – bubreg ne može ni da koncentruje ni da razblaži (uznapredovala HBB)'],
        ['SG > 1,030', 'dehidracija; ako je osmolalnost niska – glukoza, proteini, jodni kontrast ili manitol „dižu” SG'],
        ['Osm. urina > 100 uz hiponatremiju', 'ADH deluje: SIADH (Na u urinu > 30) ili hipovolemija (Na u urinu < 20)'],
        ['Osm. urina > 600–800 uz hipernatremiju', 'bubreg dobro koncentruje – gubitak vode van bubrega ili slab unos'],
      ] },
      { type: 'note', t: 'Osmolalnost (broj čestica) je tačnija od specifične težine (masa čestica): velike molekule (glukoza, proteini, kontrast) jako podižu SG, a malo osmolalnost. Test traka ne „vidi” glukozu ni kontrast – refraktometar ih vidi.' },
    ],
    src: ['Simerville JA, Maxted WC, Pahira JJ. Urinalysis: a comprehensive review. Am Fam Physician. 2005;71:1153–62.', 'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170:G1–47.'] },
  { id: 'ukrist', name: 'Kristali u urinu – atlas', area: 'Urin', icon: '💎',
    rel: ['uph', 'uua', 'uca', 'oxal', 'citr', 'cys', 'osm', 'bil'], pat: ['gout', 'uti', 'hpt', 'holest', 'nefrot'],
    blocks: [
      { type: 'micro', title: 'Kiseo urin (pH < 6)', items: [
        { k: 'caox2', n: 'Kalcijum-oksalat dihidrat', ph: '4,5–7', c: 'n', d: 'Bezbojni oktaedri – „koverta” sa X. Najčešći kristal, obično bez značaja (spanać, čokolada, orašasti plodovi); u velikom broju – hiperkalciurija i kamen.' },
        { k: 'caox1', n: 'Kalcijum-oksalat monohidrat', ph: '4,5–7', c: 'h', d: 'Ovalni, „bučice” ili izduženi kao kolje ograde. Mnogo njih: trovanje etilen-glikolom (antifriz – uz visok osmolalni i anjonski zjap), hiperoksalurija (bolest creva, velike doze vitamina C).' },
        { k: 'uric', n: 'Mokraćna kiselina', ph: '< 5,8', c: 'w', d: 'Žuto-smeđi romboidi, „bačvice” i rozete. Giht, kamen od mokraćne kiseline, sindrom lize tumora (akutna uratna nefropatija), dehidracija.' },
        { k: 'amurat', n: 'Amorfni urati', ph: '< 6,2', c: 'n', d: 'Sitna žuto-smeđa zrnca, u epruveti ružičast talog „crvene cigle”. Nastaju hlađenjem uzorka – bez značaja; nestaju zagrevanjem na 60 °C.' },
      ] },
      { type: 'micro', title: 'Alkalan urin (pH > 7)', items: [
        { k: 'struvit', n: 'Triple fosfat (struvit)', ph: '> 7', c: 'w', d: 'Bezbojne prizme poput „poklopca kovčega”. Infekcija bakterijama koje razlažu ureu (Proteus) → struvitni (koralni) kamen; ima ga i u ustajalom urinu.' },
        { k: 'amfosf', n: 'Amorfni fosfati', ph: '> 7', c: 'n', d: 'Sitna bezbojna do siva zrnca, beo talog; rastvaraju se u sirćetnoj kiselini. Bez značaja (posle obroka, ustajao urin).' },
        { k: 'cafosf', n: 'Kalcijum-fosfat', ph: '6,3–8', c: 'n', d: 'Tanke prizme pojedinačno ili u rozetama („zvezde”). Obično bez značaja; u velikom broju – distalna RTA, hiperparatireoidizam, kalcijum-fosfatni kamen.' },
        { k: 'cacarb', n: 'Kalcijum-karbonat', ph: '> 7', c: 'n', d: 'Sitne kuglice i „bučice”; sa sirćetnom kiselinom oslobađaju gas. Bez kliničkog značaja.' },
        { k: 'ambiurat', n: 'Amonijum-biurat', ph: '> 7', c: 'w', d: 'Žuto-smeđe kuglice sa šiljcima – „jabuka trnjača”. U starom uzorku bez značaja; u svežem – infekcija bakterijama koje stvaraju ureazu, zloupotreba laksativa.' },
      ] },
      { type: 'micro', title: 'Patološki – uvek prijaviti', items: [
        { k: 'cistin', n: 'Cistin', ph: '< 6,8', c: 'h', d: 'Bezbojne pravilne šestougaone pločice, često naslagane. UVEK patološki: nasledna cistinurija – ponavljani kamenci od detinjstva.' },
        { k: 'tirozin', n: 'Tirozin', ph: '< 6', c: 'h', d: 'Fine žute iglice u snopovima. Teška insuficijencija jetre, nasledna tirozinemija; često zajedno sa leucinom.' },
        { k: 'leucin', n: 'Leucin', ph: '< 6', c: 'h', d: 'Žuto-smeđe kuglice sa koncentričnim prstenovima i radijalnim prugama. Teško oštećenje jetre, bolest javorovog sirupa.' },
        { k: 'holest', n: 'Holesterol', ph: '< 6,5', c: 'h', d: 'Velike providne pločice sa zasečenim uglom („stepenik”), naslagane. Nefrotski sindrom (uz masne cilindre i ovalna masna tela), hilurija.' },
        { k: 'bilirubin', n: 'Bilirubin', ph: '< 6', c: 'h', d: 'Crveno-smeđe iglice i granule u grupicama. Konjugovana hiperbilirubinemija (hepatitis, opstrukcija) – traka je i na bilirubin pozitivna.' },
        { k: 'lek', n: 'Kristali lekova', ph: 'obično kiseo', c: 'h', d: 'Iglice i lepeze („snop žita”): aciklovir i.v., sulfametoksazol, metotreksat, indinavir/atazanavir, velike doze amoksicilina. Mogu da začepe tubule → AKI.' },
      ] },
      { type: 'note', t: 'Kristali nastaju kada je urin prezasićen – zavise od koncentracije, pH i temperature. Kristal ≠ kamen: većina kristala u kiselom ili alkalnom urinu je bez značaja. Uvek se prijavljuju cistin, leucin, tirozin, holesterol, bilirubin, lekovi i mnoštvo Ca-oksalat monohidrata.' },
    ],
    src: ['Fogazzi GB. Crystalluria: a neglected aspect of urinary sediment analysis. Nephrol Dial Transplant. 1996;11:379–87.', 'Fogazzi GB, Garigali G. The Urinary Sediment: An Integrated View. 3rd ed. Elsevier; 2010.', 'Brunzel NA. Fundamentals of Urine and Body Fluid Analysis. 4th ed. Elsevier; 2018.'] },
  { id: 'ucil', name: 'Cilindri u urinu – atlas', area: 'Urin', icon: '🧫',
    rel: ['prtu', 'hemu', 'leuu', 'krea', 'ck', 'c3', 'c4'], pat: ['aki', 'nefrot', 'rhabdo', 'sle', 'gpa', 'gbm'],
    blocks: [
      { type: 'micro', items: [
        { k: 'hijal', n: 'Hijalini cilindar', c: 'n', d: 'Providan, homogen – Tamm-Horsfallov protein bez ćelija. Nekoliko je normalno: posle napora, dehidracije, diuretika, groznice.' },
        { k: 'eritr', n: 'Eritrocitni cilindar', c: 'h', d: 'Eritrociti zarobljeni u cilindru – krv potiče iz GLOMERULA. Glomerulonefritis (IgA, postinfektivni, lupus, ANCA, anti-GBM) – hitna nefrološka obrada.' },
        { k: 'leukoc', n: 'Leukocitni cilindar', c: 'h', d: 'Zapaljenje u bubrežnom tkivu: akutni pijelonefritis (uz bakterije), intersticijski nefritis (lekovi – NSAIL, IPP, antibiotici), lupus nefritis.' },
        { k: 'epitel', n: 'Cilindar tubulskih ćelija', c: 'h', d: 'Odlubljen tubulski epitel: akutna tubulska nekroza, nefrotoksini, intersticijski nefritis, odbacivanje transplantata.' },
        { k: 'zrnast', n: 'Zrnasti („prljavo-smeđi”) cilindar', c: 'h', d: 'Raspadnute ćelije u cilindru. Mnoštvo tamnosmeđih zrnastih cilindara = akutna tubulska nekroza (ishemija, kontrast, aminoglikozidi; pigmentni kod rabdomiolize).' },
        { k: 'vostan', n: 'Voštani cilindar', c: 'h', d: 'Homogen, sjajan, oštrih ivica sa pukotinama – „star” cilindar koji je dugo stajao u tubulu. Uznapredovala HBB, brzo progresivni GN.' },
        { k: 'masni', n: 'Masni cilindar', c: 'h', d: 'Kapljice masti (holesterolski estri) u cilindru; pod polarizacijom „malteški krst”. Nefrotski sindrom.' },
        { k: 'sirok', n: 'Široki cilindar', c: 'h', d: 'Nastaje u proširenim, atrofičnim tubulima – „cilindar bubrežne insuficijencije”. Teška hronična bolest bubrega.' },
      ] },
      { type: 'table', cols: ['Nalaz u sedimentu', 'Gde je problem'], rows: [
        ['Eritrocitni cilindri + dismorfni eritrociti + proteinurija', 'glomerul – nefritički sindrom'],
        ['Masni cilindri, ovalna masna tela, proteinurija > 3,5 g/dan', 'glomerul – nefrotski sindrom'],
        ['Mnogo prljavo-smeđih zrnastih cilindara i tubulskih ćelija', 'tubul – akutna tubulska nekroza'],
        ['Leukocitni cilindri + bakterije + groznica', 'bubrežni parenhim – pijelonefritis'],
        ['Leukocitni cilindri, sterilna piurija, osip, eozinofilija', 'intersticijum – akutni intersticijski nefritis (lek)'],
        ['Samo poneki hijalini cilindar', 'nema bolesti bubrega (napor, dehidracija)'],
        ['Voštani i široki cilindri', 'hronično oštećenje – uznapredovala HBB'],
      ] },
      { type: 'note', t: 'Cilindri nastaju SAMO u tubulima (kalup tubula od Tamm-Horsfallovog proteina) – zato je svaki ćelijski cilindar dokaz da je problem u bubregu, a ne u bešici ili uretri. Raspadaju se u alkalnom i razblaženom urinu – pregledati svež uzorak.' },
    ],
    src: ['Fogazzi GB, Garigali G. The Urinary Sediment: An Integrated View. 3rd ed. Elsevier; 2010.', 'Perazella MA. The urine sediment as a biomarker of kidney disease. Am J Kidney Dis. 2015;66:748–55.'] },
  { id: 'used', name: 'Ćelije i ostalo u sedimentu – atlas', area: 'Urin', icon: '🔬',
    rel: ['hemu', 'leuu', 'unit', 'utrich', 'prtu'], pat: ['uti', 'nefrot', 'aki', 'sle'],
    blocks: [
      { type: 'micro', items: [
        { k: 'eumorf', n: 'Eumorfni eritrociti', c: 'w', d: 'Okrugli, pravilni, bledo-crveni diskovi sa svetlijim centrom. Krvarenje iz mokraćnih puteva: kamen, tumor, infekcija, prostata. Normalno < 3/vidnom polju.' },
        { k: 'dismorf', n: 'Dismorfni eritrociti (akantociti)', c: 'h', d: 'Nepravilni, prstenasti sa „mehurićima” (akantociti, „Miki Maus”). Prošli kroz oštećen glomerul: > 80 % dismorfnih ili ≥ 5 % akantocita = glomerulsko krvarenje.' },
        { k: 'leuko', n: 'Leukociti', c: 'w', d: 'Okrugle zrnaste ćelije sa režnjevitim jedrom. Piurija (> 5/vidnom polju): IMP; sterilna piurija – TBC, hlamidija, intersticijski nefritis, kamen.' },
        { k: 'plocast', n: 'Pločasti epitel', c: 'n', d: 'Velike ravne mnogouglaste ćelije sa malim jedrom, iz vagine i uretre. Mnogo pločastog epitela = KONTAMINIRAN uzorak – ponoviti iz srednjeg mlaza.' },
        { k: 'prelaz', n: 'Prelazni epitel (urotel)', c: 'w', d: 'Okrugle ili kruškaste ćelije sa centralnim jedrom, ponekad sa „repom”. Pojedinačno normalno; u grupama – kateter, kamen, zapaljenje; atipične – tumor urotela. (Fotografija je citološki razmaz obojen po Papanikolau; u nativnom sedimentu ćelije su bezbojne.)' },
        { k: 'tubul', n: 'Tubulske ćelije', c: 'h', d: 'Male mnogouglaste ćelije sa krupnim okruglim jedrom. Više od ~15 u 10 vidnih polja – oštećenje tubula (ATN, intersticijski nefritis, toksini).' },
        { k: 'omt', n: 'Ovalna masna tela', c: 'h', d: 'Tubulske ćelije pune kapljica masti; pod polarizovanom svetlošću „malteški krst” (desno). Nefrotski sindrom; ređe Fabrijeva bolest.' },
        { k: 'bakt', n: 'Bakterije', c: 'w', d: 'Sitni štapići ili koki. Uz leukocite i nitrite – IMP; bez leukocita – kontaminacija ili uzorak koji je stajao.' },
        { k: 'gljiv', n: 'Gljivice (kandida)', c: 'w', d: 'Ovalne ćelije koje pupe i pseudohife. Dijabetes, antibiotici, kateter, imunosupresija; često kontaminacija iz vagine.' },
        { k: 'trih', n: 'Trichomonas vaginalis', c: 'h', d: 'Kruškast parazit sa bičevima i talasastom membranom – pokretan u svežem uzorku. Polno prenosiva infekcija – lečiti i partnera.' },
        { k: 'sperma', n: 'Spermatozoidi', c: 'n', d: 'Ovalna glava sa dugim repom. Posle ejakulacije ili retrogradna ejakulacija; obično bez značaja.' },
        { k: 'sluz', n: 'Sluz', c: 'n', d: 'Talasaste providne trake. Bez značaja; mnogo sluzi – zapaljenje ili kontaminacija.' },
      ] },
      { type: 'note', t: 'Prvi jutarnji (ili drugi) urin, srednji mlaz posle pranja, pregled u roku od 2 h. Ćelije i cilindri se u razblaženom (SG < 1,010) i alkalnom urinu raspadaju – „čist” sediment u takvom uzorku ne isključuje bolest.' },
    ],
    src: ['Fogazzi GB, Garigali G. The Urinary Sediment: An Integrated View. 3rd ed. Elsevier; 2010.', 'European Confederation of Laboratory Medicine. European urinalysis guidelines. Scand J Clin Lab Invest Suppl. 2000;231:1–86.'] },
  { id: 'uhemat', name: 'Hematurija – pristup', area: 'Urin', icon: '🩸',
    rel: ['hemu', 'prtu', 'krea', 'leuu', 'unit', 'ck', 'hapt', 'ldh', 'c3', 'c4', 'iga', 'aso'], pat: ['uti', 'rhabdo', 'hemol', 'sle', 'gpa', 'gbm'],
    blocks: [
      { type: 'tree', root: { t: 'Traka pozitivna na krv', d: 'Traka reaguje na hem – eritrocite, slobodan hemoglobin i mioglobin. Sledeći korak je UVEK mikroskopski pregled sedimenta.', c: 'i', labs: ['hemu'], k: [
        { e: 'u sedimentu nema eritrocita', t: 'Pigmenturija (hemoglobin ili mioglobin)', c: 'h', k: [
          { e: 'plazma ružičasta, haptoglobin ↓, LDH ↑', t: 'Hemoglobinurija – intravaskularna hemoliza', d: 'Transfuziona reakcija, PNH, deficit G6PD, mehanički zalisci, malarija, „marš-hemoglobinurija”.', c: 'h', labs: ['hapt', 'ldh'] },
          { e: 'plazma bistra, CK ↑↑', t: 'Mioglobinurija – rabdomioliza', d: 'Napor, trauma, statini, alkohol, epileptični napad; rizik akutnog oštećenja bubrega i hiperkalijemije.', c: 'h', labs: ['ck'] },
        ] },
        { e: 'eritrociti ≥ 3/vidnom polju', t: 'Prava hematurija', c: 'w', k: [
          { e: 'dismorfni Er, eritrocitni cilindri, proteinurija, kreatinin ↑', t: 'Glomerulska hematurija', d: 'IgA nefropatija (1–3 dana posle infekcije grla), postinfektivni GN (posle 2–3 nedelje, C3 ↓), lupus, ANCA vaskulitis, anti-GBM, Alport – nefrolog.', c: 'h', labs: ['c3', 'c4', 'iga', 'aso', 'prtu'] },
          { e: 'eumorfni Er, bez proteinurije', t: 'Neglomerulska (urološka) hematurija', d: 'Kamen (kolika), infekcija (leukociti, nitriti), prostata. Starost > 35–40 god, pušenje, izloženost hemikalijama → cistoskopija + CT urografija (karcinom bešike ili bubrega).', c: 'w', labs: ['leuu', 'unit', 'psa'] },
          { e: 'prolazna, uz jasan povod', t: 'Prolazna hematurija', d: 'Menstruacija, jak napor (maraton), seksualni odnos, trauma, groznica – ponoviti nalaz posle nekoliko dana.', c: 'n' },
        ] },
      ] } },
      { type: 'note', t: 'Antikoagulansi NE objašnjavaju hematuriju – i kod pacijenta na varfarinu ili DOAK-u treba tražiti uzrok (često se tako otkrije tumor). Crven urin bez pozitivne trake nije krv (cvekla, rifampicin, porfirija).' },
    ],
    src: ['Barocas DA, et al. Microhematuria: AUA/SUFU guideline. J Urol. 2020;204:778–86.', 'Fogazzi GB, Garigali G. The Urinary Sediment: An Integrated View. 3rd ed. Elsevier; 2010.'] },
  { id: 'ukult', name: 'Leukociturija i urinokultura', area: 'Urin', icon: '🦠',
    rel: ['leuu', 'unit', 'uph', 'crp', 'pct', 'utrich'], pat: ['uti', 'sepsa', 'bact'],
    blocks: [
      { type: 'tree', root: { t: 'Urinokultura – koliki broj bakterija je značajan?', d: 'Srednji mlaz posle pranja; zasejati u roku od 2 h ili čuvati na 4 °C do 24 h. Rezultat u CFU/mL (broj kolonija).', c: 'i', labs: ['leuu', 'unit'], k: [
        { e: 'žena sa simptomima cistitisa', t: '≥ 10³ CFU/mL jedne vrste – značajno', d: 'Kod tipičnih simptoma je značajan i manji broj E. coli ili S. saprophyticus.', c: 'w' },
        { e: 'bez simptoma, 2 uzorka', t: '≥ 10⁵ CFU/mL – asimptomatska bakteriurija', d: 'Lečiti SAMO trudnice i pre uroloških zahvata sa krvarenjem sluznice. Kod starijih, dijabetičara i pacijenata sa kateterom – ne lečiti.', c: 'i' },
        { e: 'uzorak iz katetera / suprapubična punkcija', t: '≥ 10³ CFU/mL (kateter) ili bilo koji rast (punkcija)', d: 'Uzorak iz katetera uzeti iz novopostavljenog katetera, nikad iz kese.', c: 'w' },
        { e: '≥ 3 vrste ili „mešovita flora”', t: 'Kontaminacija – ponoviti uzorak', d: 'Pogotovo uz mnogo pločastog epitela u sedimentu.', c: 'n' },
        { e: 'leukociti prisutni, kultura sterilna', t: 'Sterilna piurija', d: 'Već uzet antibiotik, hlamidija ili gonokok, tuberkuloza (kultura na mikobakterije), kamen, intersticijski nefritis, tumor.', c: 'h' },
      ] } },
      { type: 'table', cols: ['Nalaz', 'Misliti na'], rows: [
        ['Leukociti + nitriti + bakterije', 'IMP gram-negativnim bakterijama (E. coli)'],
        ['Leukociti + bakterije, nitriti negativni', 'enterokok, stafilokok, Pseudomonas, ili urin kratko u bešici'],
        ['Bakterije bez leukocita', 'kontaminacija ili uzorak koji je dugo stajao'],
        ['Leukocitni cilindri + groznica + bol u slabini', 'akutni pijelonefritis – hemokulture, kreatinin'],
        ['Alkalan urin + struvit + Proteus', 'infekcija bakterijama koje razlažu ureu → kamen'],
      ] },
      { type: 'note', t: 'Mutan ili neprijatnog mirisa urin bez simptoma NIJE indikacija za antibiotik. Kod starijih osoba zbunjenost bez groznice i bez urinarnih simptoma ne treba pripisivati pozitivnoj urinokulturi bez traženja drugih uzroka.' },
    ],
    src: ['Nicolle LE, et al. Clinical practice guideline for the management of asymptomatic bacteriuria: 2019 update by the IDSA. Clin Infect Dis. 2019;68:e83–110.', 'Bonkat G, et al. EAU Guidelines on Urological Infections. 2024.'] },
  { id: 'uodnos', name: 'Pokazatelji u urinu – odnosi i 24-h urin', area: 'Urin', icon: '🧮',
    rel: ['ualb', 'uprot24', 'una', 'uk', 'ucl', 'uurea', 'ucr', 'uca', 'uosm', 'krea'], pat: ['aki', 'prerenal', 'nefrot', 'hypona', 'hypok', 'malk', 'macid', 'hpt'],
    blocks: [
      { type: 'table', cols: ['Pokazatelj', 'Računanje / granica', 'Tumačenje'], rows: [
        ['ACR (albumin/kreatinin)', '< 3 · 3–30 · > 30 mg/mmol', 'albuminurija A1/A2/A3 u HBB; kod dijabetesa jednom godišnje'],
        ['PCR (protein/kreatinin)', '< 15 mg/mmol; > 300 ≈ > 3 g/dan', 'zamena za 24-h urin; > 300 mg/mmol – nefrotski opseg'],
        ['FENa', '(UNa × PKrea) / (PNa × UKrea) × 100', '< 1 % prerenalno · > 2 % ATN; ne važi uz diuretike'],
        ['FEUrea', '(UUrea × PKrea) / (PUrea × UKrea) × 100', '< 35 % prerenalno – upotrebljiva i uz diuretike'],
        ['Na u urinu', '< 20 mmol/L', 'bubreg čuva Na – hipovolemija; > 30 uz hiponatremiju – SIADH, diuretici, Adison'],
        ['Cl u urinu', '< 20 mmol/L', 'alkaloza koja reaguje na NaCl (povraćanje); > 40 – višak aldosterona, Barter/Gitelman, diuretik'],
        ['K u urinu', '< 25 mmol/dan', 'hipokalijemija van bubrega (proliv, laksativi); više – bubrežni gubitak (diuretik, aldosteron)'],
        ['Urinarni anjonski zjap', 'Na + K − Cl (u urinu)', 'negativan – bubreg izlučuje NH₄⁺ (proliv); pozitivan uz acidozu sa normalnim AZ – RTA'],
        ['Ca/kreatinin', '> 0,6 mmol/mmol ili > 7,5 mmol/dan', 'hiperkalciurija – kamenci; vrlo nizak uz hiperkalcemiju – FHH'],
        ['Klirens kreatinina', '(UKrea × V) / (PKrea × t)', 'tačnost zavisi od sakupljanja – očekivano ~0,13–0,2 mmol kreatinina/kg/dan'],
      ] },
      { type: 'note', t: 'Sakupljanje 24-h urina: prvi jutarnji urin se baca (zabeležiti vreme), zatim se skuplja sve do istog vremena sledećeg jutra, uključujući taj jutarnji urin; čuvati na hladnom. Ako je ukupni kreatinin u uzorku mnogo manji od očekivanog – urin nije ceo sakupljen.' },
    ],
    src: ['KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. Kidney Int. 2024;105(4S):S117–314.', 'Rose BD, Post TW. Clinical Physiology of Acid-Base and Electrolyte Disorders. 5th ed. McGraw-Hill; 2001.'] },
);

// ================================================================ potvrdne (hemijske) reakcije u urinu
SCH.push(
  { id: 'upotvrd', name: 'Potvrdne reakcije u urinu – kako se rade', area: 'Urin', icon: '🧫',
    rel: ['prtu', 'ubil', 'uket', 'uglu', 'hemu', 'unit', 'ubj', 'pbg', 'cys', 'hemos', 'uphen'], pat: ['myelo', 'holest', 'hemol', 'dm', 'rhabdo'],
    blocks: [
      { type: 'note', t: 'Test traka je brz skrining, ali „vidi” samo ono za šta je napravljena (npr. proteini = pretežno albumin, ketoni = acetoacetat). Kada traka i klinika ne odgovaraju, rade se klasične potvrdne reakcije u epruveti. Uzorak: svež, bistar (centrifugiran) urin; bilirubin i urobilinogen čuvati od svetla.' },
      { type: 'table', cards: true, title: 'Proteini', cols: ['Reakcija', 'Šta dokazuje', 'Kako se radi', 'Pozitivno', 'Napomena'], rows: [
        ['Sulfosalicilna kiselina (SSA, 3 %)', 'SVE proteine – albumin, globuline i lake lance (Bens-Džons)', 'jednak volumen bistrog urina i 3 % SSA (npr. po 2 mL), promešati, posle 10 min oceniti zamućenje na tamnoj pozadini', 'belo zamućenje do talog: tragovi → 1+ (providno) → 4+ (pahuljast talog)', 'traka − a SSA + → laki lanci (mijelom) ili tubulski proteini; lažno +: jodni kontrast, velike doze penicilina i cefalosporina, sulfonamidi, tolbutamid'],
        ['Hellerova proba', 'proteine (taloženje jakom kiselinom)', 'u epruvetu sa 2 mL koncentrovane HNO₃ pažljivo niz zid naslojiti urin', 'beo prsten na granici slojeva', 'obojen prsten (smeđ, ljubičast) nije protein – pigmenti, indikan; urati daju prsten iznad granice'],
        ['Proba kuvanjem (+ sirćetna kiselina)', 'proteine (koagulacija toplotom)', 'zagrejati gornji deo urina u epruveti do ključanja, dodati par kapi 10 % sirćetne kiseline', 'zamućenje koje ostaje posle dodavanja kiseline', 'zamućenje koje NESTANE sa kiselinom = fosfati'],
        ['Bens-Džonsova toplotna proba', 'slobodne lake lance imunoglobulina', 'zakiseliti urin do pH ~5, postepeno zagrevati u vodenom kupatilu', 'talog na 40–60 °C, rastvara se na ~100 °C i vraća pri hlađenju', 'danas se ne koristi za dijagnozu – zamenile su je imunofiksacija urina i slobodni laki lanci u serumu'],
      ] },
      { type: 'table', cards: true, title: 'Bilirubin, urobilinogen i porfobilinogen', cols: ['Reakcija', 'Šta dokazuje', 'Kako se radi', 'Pozitivno', 'Napomena'], rows: [
        ['Jodna proba (Rosin)', 'bilirubin (oksidacija u biliverdin)', 'u epruvetu sa urinom niz zid naslojiti 1 % alkoholni rastvor joda (jodnu tinkturu)', 'ZELEN prsten na granici slojeva', 'brza orijentaciona proba; svež urin zaštićen od svetla'],
        ['Gmelinova proba', 'bilirubin', 'urin pažljivo naslojiti na koncentrovanu HNO₃', 'niz obojenih prstenova: zelen, plav, ljubičast, crven, žut', 'presudan je zeleni prsten (biliverdin)'],
        ['Fušeova proba (Harrison)', 'bilirubin – osetljivija od joda', 'urin + 10 % BaCl₂ → profiltrirati; na talog na filter-papiru kanuti Fušeov reagens (trihlorsirćetna kiselina + FeCl₃)', 'zeleno-plava boja taloga', 'bilirubin se vezuje za talog barijum-sulfata, pa se koncentriše'],
        ['Ictotest (tableta)', 'bilirubin (diazo reakcija)', '5 kapi urina na podlogu, tableta, 2 kapi vode na tabletu', 'plavo-ljubičasta boja za 60 s', '4–5 puta osetljivija od trake – potvrda kada je traka sumnjiva'],
        ['Ehrlichova proba', 'urobilinogen i porfobilinogen (PBG)', 'svež urin + Ehrlichov reagens (p-dimetilaminobenzaldehid u HCl) 10 : 1; posle 3–5 min posmatrati; za ↑ uporediti razblaženja', 'trešnjacrvena boja (pri razblaženju > 1 : 20 = povišen urobilinogen)', 'crvena boja ne razlikuje urobilinogen od PBG → Watson-Schwartz ili Hoesch'],
        ['Watson-Schwartzova proba', 'razlikuje urobilinogen od porfobilinogena', 'Ehrlich-pozitivan uzorak + natrijum-acetat, pa mućkati sa hloroformom (i posebno sa n-butanolom)', 'PBG: crvena boja OSTAJE u gornjem (vodenom) sloju i sa hloroformom i sa butanolom', 'urobilinogen prelazi u hloroform (donji sloj crven); druge Ehrlich-supstance prelaze u butanol'],
        ['Hoeschova proba', 'porfobilinogen – brz skrining akutne porfirije', '2 kapi svežeg urina u 2 mL Hoeschovog reagensa (Ehrlich u 6 M HCl)', 'trenutna crvena boja na vrhu, pa u celoj epruveti', 'pri toj kiselosti urobilinogen skoro ne reaguje; kod napada bola u stomaku + taman urin – hitno, pa kvantitativni PBG'],
      ] },
      { type: 'table', cards: true, title: 'Šećeri i ketoni', cols: ['Reakcija', 'Šta dokazuje', 'Kako se radi', 'Pozitivno', 'Napomena'], rows: [
        ['Benediktova proba', 'redukujuće šećere (glukoza, galaktoza, fruktoza, laktoza, pentoze)', '5 mL Benediktovog reagensa (CuSO₄ u alkalnom citratu) + 8 kapi urina, 5 min u ključalom vodenom kupatilu', 'boja: plava (−) → zelena → žuta → narandžasta → ciglastocrvena (≥ 2 %)', 'traka (glukoza-oksidaza) − a Benedikt + → drugi šećer: galaktozemija kod novorođenčeta; lažno +: vitamin C, salicilati, cefalosporini, homogentizinska kiselina'],
        ['Clinitest (tableta)', 'redukujuće supstance – Benediktov princip', '5 kapi urina + 10 kapi vode + tableta (reakcija se sama zagreva); paziti na „pass-through” – boja ode do narandžaste pa se vrati u zeleno-smeđu', 'zelena do narandžasta', 'skrining novorođenčadi na galaktozemiju; metoda sa 2 kapi urina za visoke koncentracije'],
        ['Fehlingova proba', 'redukujuće šećere', 'Fehling A (CuSO₄) + Fehling B (alkalni tartarat) jednako, dodati urin, kuvati', 'crveni talog bakar(I)-oksida', 'istorijska; isti princip kao Benedikt, manje stabilna'],
        ['Legalova proba', 'aceton i acetoacetat', 'urin + nekoliko kapi sveže 5 % natrijum-nitroprusida + 10 % NaOH; zatim zakiseliti sirćetnom kiselinom', 'crvena boja koja posle sirćetne kiseline postaje ljubičasto-crvena', 'kreatinin daje crvenu boju koja nestaje sa sirćetnom kiselinom; β-hidroksibutirat ne reaguje'],
        ['Rotherina proba', 'acetoacetat (i aceton)', '5 mL urina zasititi amonijum-sulfatom, dodati par kapi nitroprusida i naslojiti koncentrovani amonijak', 'ljubičasti (permanganatni) prsten', 'osetljivija od Legalove; princip trake i Acetest tablete'],
        ['Gerhardtova proba (FeCl₃)', 'acetoacetat', 'u urin dodavati 10 % FeCl₃ kap po kap', 'crveno-smeđa (bordo) boja', 'salicilati daju istu boju – posle kuvanja acetoacetat nestaje, a salicilat ostaje'],
      ] },
      { type: 'table', cards: true, title: 'Pigmenti i metaboličke bolesti', cols: ['Reakcija', 'Šta dokazuje', 'Kako se radi', 'Pozitivno', 'Napomena'], rows: [
        ['Blondheimova proba', 'razlikuje mioglobin od hemoglobina', 'urin (+ krv na traci) zasititi amonijum-sulfatom (80 %), profiltrirati, traku ponovo potopiti u filtrat', 'filtrat i dalje + na krv = MIOGLOBIN (hemoglobin se istaloži)', 'danas mioglobin u serumu/urinu imunohemijski i CK'],
        ['Perlsova reakcija (berlinsko plavo)', 'hemosiderin u ćelijama sedimenta', 'sediment osušiti na pločici, fiksirati, bojiti kalijum-ferocijanidom u HCl', 'plave granule u tubulskim ćelijama', 'hronična intravaskularna hemoliza (PNH, mehanički zalisci) – pozitivan 3–5 dana posle početka'],
        ['Woodova lampa (UV)', 'porfirine', 'urin (zakiseljen) posmatrati pod UV svetlom u mraku', 'crvena (ružičasta) fluorescencija', 'porfirija cutanea tarda, kongenitalna eritropoetska porfirija; PBG je bezbojan i ne fluorescira'],
        ['Cijanid-nitroprusidna proba (Brand)', 'cistin (i homocistin)', 'urin + amonijak + 5 % natrijum-cijanid, 10 min, zatim 5 % nitroprusid', 'trajna ljubičasto-crvena (magenta) boja', 'cistinurija – potvrda kvantitativno; ketoni i acetilcistein mogu da smetaju'],
        ['FeCl₃ proba (Phenistix)', 'fenilpiruvat (fenilketonurija), ali i druge supstance', 'u urin dodati par kapi 10 % FeCl₃', 'zelena (PKU); prolazno plava – homogentizinska kiselina; ljubičasta – salicilati', 'skrining novorođenčadi danas iz krvi (tandem MS)'],
        ['Alkalizacija (NaOH)', 'homogentizinsku kiselinu (alkaptonurija)', 'u urin dodati NaOH ili ostaviti na vazduhu', 'urin brzo potamni do crne boje', 'tamne pelene u detinjstvu; kasnije artropatija i ohronoza'],
        ['Obermajerova proba', 'indikan (indoksil-sulfat)', 'urin + Obermajerov reagens (FeCl₃ u HCl), mućkati sa hloroformom', 'plav hloroformski sloj (indigo)', 'truljenje u crevima, opstrukcija, „purple urine bag”'],
        ['Etarska proba (Sudan III)', 'hiluriju i lipiduriju', 'mućkati urin sa etrom; mutnoća od masti NESTAJE; sediment bojiti Sudanom III', 'bistrenje urina / narandžasto-crvene kapljice masti', 'hilurija: filarijaza, trauma ili tumor limfnih puteva'],
        ['Griessova reakcija', 'nitrit', 'sulfanilna kiselina + α-naftilamin (ili naftiletilendiamin) u kiseloj sredini', 'ružičasto-crvena boja', 'hemijski princip polja za nitrite na traci'],
      ] },
      { type: 'tree', root: { t: 'Ehrlichova proba pozitivna (crvena boja)', d: 'Svež urin! Urobilinogen se na svetlu i stajanjem oksiduje u urobilin (ne reaguje), a PBG se polimerizuje u porfobilin.', c: 'i', labs: ['pbg'], k: [
        { e: 'crvena boja prelazi u hloroform (donji sloj)', t: 'Urobilinogen', d: 'Hemoliza, hepatocelularno oštećenje, zatvor; ODSUSTVO urobilinogena – potpuna opstrukcija žučnih puteva.', c: 'w' },
        { e: 'crvena ostaje u vodenom sloju i sa hloroformom i sa butanolom', t: 'Porfobilinogen – akutna porfirija', d: 'Akutna intermitentna, hereditarna koproporfirija, varijegatna porfirija; napadi bolova u stomaku, tahikardija, hiponatremija, neuropatija; lekovi (barbiturati, sulfonamidi), alkohol, gladovanje. Kvantitativno PBG i ALA u urinu; hemin.', c: 'h', labs: ['pbg', 'alau'] },
        { e: 'crvena prelazi u butanol, ne u hloroform', t: 'Druge Ehrlich-reaktivne supstance', d: 'Indol, lekovi (metildopa, sulfonamidi, fenazopiridin) – nije PBG.', c: 'n' },
      ] } },
      { type: 'note', t: 'Rad sa koncentrovanim kiselinama, amonijakom, cijanidom i hloroformom samo u laboratoriji, uz zaštitu (rukavice, naočare, digestor). Većinu ovih proba danas zamenjuju trake, tablete i kvantitativne metode – ali objašnjavaju princip trake i javljaju se na ispitima.' },
    ],
    src: ['Brunzel NA. Fundamentals of Urine and Body Fluid Analysis. 4th ed. Elsevier; 2018.', 'Strasinger SK, Di Lorenzo MS. Urinalysis and Body Fluids. 7th ed. F.A. Davis; 2021.', 'Simerville JA, Maxted WC, Pahira JJ. Urinalysis: a comprehensive review. Am Fam Physician. 2005;71:1153–62.'] },
);
