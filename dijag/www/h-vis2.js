/* Šematski crteži: razmaz periferne krvi i proteinska elektroforeza */
'use strict';
function cStar(n, r1, r2, jit, seed) {
  const r = hRng(seed || 'st' + n); let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2, rr = (i % 2 ? r2 : r1) + (jit ? (r() - 0.5) * jit : 0);
    d += `${i ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`;
  }
  return d + 'Z';
}
function cDots(n, R, rd, cls, seed) {
  const r = hRng(seed); let s = '';
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R; s += `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${rd}" class="${cls}"/>`; }
  return s;
}
const lobes = (pts, rr) => `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('')}" class="cNs"/>` + pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${rr}" class="cN"/>`).join('');
const CEL = {
  rbc: () => '<circle r="16" class="cR"/><circle r="6" class="cP"/>',
  hipo: () => '<circle r="15" class="cR"/><circle r="11.5" class="cP"/>',
  mikro: () => '<circle r="11" class="cR"/><circle r="4.5" class="cP"/>',
  makro: () => '<ellipse rx="22" ry="18" class="cR"/><ellipse rx="6" ry="5" class="cP"/>',
  sfero: () => '<circle r="12" class="cR cD"/>',
  target: () => '<circle r="16" class="cR"/><circle r="10.5" class="cP"/><circle r="5" class="cR"/>',
  elipt: () => '<ellipse rx="20" ry="9" class="cR"/><ellipse rx="10" ry="3" class="cP"/>',
  srp: () => '<path d="M-22 5Q0 -24 22 5Q0 -9 -22 5Z" class="cR cD"/>',
  sist: () => '<path d="M-14 8Q-14 -12 0 -12Q14 -12 14 8L6 0L-6 0Z" class="cR cD"/>',
  sist2: () => '<path d="M-9 7L0 -10L9 7Z" class="cR cD"/>',
  kap: () => '<path d="M26 0Q12 -4 5 -11A12 12 0 1 0 5 11Q12 4 26 0Z" class="cR"/><circle cx="-6" r="4" class="cP"/>',
  ehino: () => `<path d="${cStar(14, 14.5, 17.5, 0)}" class="cR"/><circle r="5" class="cP"/>`,
  akanto: () => `<path d="${cStar(6, 11, 19, 6, 'ak')}" class="cR cD"/>`,
  ugriz: () => '<circle r="16" class="cR"/><circle cx="15" cy="-7" r="8" class="cF"/><circle r="5" class="cP"/>',
  hj: () => '<circle r="16" class="cR"/><circle r="5" class="cP"/><circle cx="7" cy="6" r="2.8" class="cNd"/>',
  punkt: () => '<circle r="16" class="cR"/>' + cDots(16, 13, 1.2, 'cG', 'pk'),
  poli: () => '<circle r="19" class="cPoly"/>',
  nrbc: () => '<circle r="14" class="cPoly"/><circle cx="2" cy="-1" r="8.5" class="cNd"/>',
  aglut: () => [[-14, -6], [2, -10], [16, -2], [-6, 8], [10, 12], [-20, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" class="cR cD"/>`).join(''),
  rul: () => [-36, -24, -12, 0, 12, 24, 36].map((x, i) => `<circle cx="${x}" cy="${(i % 2) * 2}" r="15" class="cR cRo"/>`).join(''),
  neu: () => '<circle r="25" class="cC"/>' + lobes([[-11, -6], [0, 6], [11, -4]], 6.5),
  hiper: () => '<circle r="27" class="cC"/>' + lobes([[-15, -2], [-9, 10], [2, 13], [12, 6], [15, -6], [4, -12]], 5.2),
  pelger: () => '<circle r="24" class="cC"/>' + lobes([[-9, 0], [9, 0]], 8),
  toks: () => '<circle r="25" class="cC"/>' + cDots(26, 22, 1.4, 'cG', 'tx') + lobes([[-11, -6], [0, 6], [11, -4]], 6.5),
  ly: () => '<circle r="18" class="cB"/><circle cx="1.5" r="15" class="cNd"/>',
  rly: () => '<path d="M-30 -6Q-24 -28 0 -26Q26 -26 31 -4Q34 14 18 24Q4 20 -2 30Q-24 28 -30 12Z" class="cB cBe"/><ellipse cx="-6" cy="-2" rx="14" ry="12" class="cN"/>',
  mono: () => '<circle r="29" class="cM"/><path d="M-16 -10Q-2 -20 13 -11Q21 0 13 11Q3 4 -6 13Q-20 6 -16 -10Z" class="cN"/>' + [[18, -16], [-20, 14], [20, 14], [-14, -20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" class="cV"/>`).join(''),
  eo: () => '<circle r="26" class="cC"/>' + cDots(46, 23, 2.3, 'cE', 'eo') + lobes([[-9, 2], [9, 2]], 7.5),
  baso: () => '<circle r="22" class="cC"/>' + lobes([[-5, 0], [6, 2]], 7) + cDots(34, 20, 2.4, 'cG', 'ba'),
  blast: () => '<circle r="28" class="cB"/><circle cx="2" r="23.5" class="cNb"/><circle cx="-5" cy="-6" r="3.6" class="cNl"/><circle cx="8" cy="5" r="3" class="cNl"/>',
  auer: () => CEL.blast() + '<path d="M-12 22L6 14" class="cAu"/>',
  smudge: () => '<path d="M-24 -4Q-20 -22 2 -20Q26 -20 28 0Q24 20 4 22Q-14 26 -22 12Q-30 6 -24 -4Z" class="cNb cSm"/>',
  plt: () => '<circle r="3.2" class="cT"/>',
  gplt: () => '<circle r="13" class="cT"/>' + cDots(10, 9, 1.3, 'cG', 'gp'),
  pltk: () => [[-12, -4], [-6, 4], [0, -6], [4, 3], [10, -2], [-2, 10], [8, 9], [-10, 8], [14, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" class="cT"/>`).join(''),
};
/* FIELD({seed, c: [[tip, x, y, oznaka?, rot?]], bg: broj normalnih eritrocita, plt: broj trombocita, bgk: tip pozadine}) */
function FIELD(o) {
  const W = 300, H = 170, r = hRng(o.seed || JSON.stringify(o.c)), occ = (o.c || []).map((c) => [c[1], c[2], ['neu', 'hiper', 'pelger', 'toks', 'mono', 'eo', 'blast', 'auer', 'smudge', 'rly', 'rul', 'aglut'].includes(c[0]) ? 32 : 18]);
  let s = '';
  const put = (n, k, rad) => { let tries = 0; while (n > 0 && tries++ < 600) { const x = 18 + r() * (W - 36), y = 18 + r() * (H - 36); if (occ.every(([a, b, q]) => Math.hypot(a - x, b - y) > q + rad)) { occ.push([x, y, rad]); s += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${CEL[k]()}</g>`; n--; } } };
  let fg = '';
  for (const [k, x, y, lab, rot] of o.c || []) fg += `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}">${CEL[k]()}</g>` + (lab ? `<text x="${x}" y="${y - 30}" text-anchor="middle" class="clab">${lab}</text>` : '');
  put(o.bg == null ? 9 : o.bg, o.bgk || 'rbc', 17);
  put(o.plt || 0, 'plt', 5);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Šematski crtež razmaza"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" class="cF cFb"/>${s}${fg}</svg>`;
}

/* Proteinska elektroforeza */
const EF_N = [{ m: 22, s: 3, a: 1 }, { m: 36, s: 2, a: 0.1 }, { m: 47, s: 2.8, a: 0.24 }, { m: 58, s: 2, a: 0.17 }, { m: 64, s: 2, a: 0.1 }, { m: 80, s: 6.5, a: 0.15 }];
function EFc(ch) { return EF_N.map((c, i) => Object.assign({}, c, (ch || {})[i] || {})).concat((ch || {}).x || []); }
function EF(comps, extra) {
  const o = Object.assign({ xmax: 100, c: comps, ref: EF_N, k: 'elfo', xl: ' ', al: 'Šematska proteinska elektroforeza', marks: [[22, 'Alb', 176], [36, 'α1', 176], [47, 'α2', 176], [61, 'β', 176], [80, 'γ', 176]] }, extra || {});
  if (o.ref === false) o.ref = null;
  return HIST(o).replace(`x="24" y="26" class="sm">- - normalno`, `x="286" y="26" text-anchor="end" class="sm">- - normalno`);
}

/* Linijski grafikon: LINE({xmax, ymax, xmin, ymin, xt, yt, xl, yl, band:[y1,y2,tekst], thr:[[y, tekst]], vx:[[x, tekst]], s:[{p:[[x,y]], c:'a'|'b'|'c'|'d', l:'oznaka', d:true(isprekidano), dots:true}]}) */
function LINE(o) {
  const W = 300, H = 200, L = 36, B = 168, R = 290, T = 12, x0 = o.xmin || 0, y0 = o.ymin || 0;
  const px = (x) => L + ((x - x0) / (o.xmax - x0)) * (R - L), py = (y) => B - ((y - y0) / (o.ymax - y0)) * (B - T);
  let s = `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" class="plot"/>`;
  if (o.band) s += `<rect x="${L}" y="${py(o.band[1]).toFixed(1)}" width="${R - L}" height="${(py(o.band[0]) - py(o.band[1])).toFixed(1)}" class="lBand"/>` + (o.band[2] ? `<text x="${R - 4}" y="${(py(o.band[1]) + 12).toFixed(1)}" text-anchor="end" class="sm">${o.band[2]}</text>` : '');
  for (const t of o.yt || []) s += `<path d="M${L - 3} ${py(t).toFixed(1)}H${R}" class="lGrid"/><text x="${L - 5}" y="${(py(t) + 4).toFixed(1)}" text-anchor="end" class="sm">${t}</text>`;
  for (const t of o.xt || []) s += `<path d="M${px(t).toFixed(1)} ${B}v4" class="ln"/><text x="${px(t).toFixed(1)}" y="${B + 15}" text-anchor="middle" class="sm">${t}</text>`;
  for (const [y, tx] of o.thr || []) s += `<path d="M${L} ${py(y).toFixed(1)}H${R}" class="disc"/><text x="${R - 3}" y="${(py(y) - 3).toFixed(1)}" text-anchor="end" class="sm">${tx}</text>`;
  for (const [x, tx] of o.vx || []) s += `<path d="M${px(x).toFixed(1)} ${T}V${B}" class="disc"/><text x="${(px(x) + 3).toFixed(1)}" y="${T + 11}" class="sm">${tx}</text>`;
  for (const se of o.s || []) {
    const d = se.p.map(([x, y], i) => `${i ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)}`).join('');
    s += `<path d="${d}" class="lS l-${se.c || 'a'}${se.d ? ' lD' : ''}"/>`;
    if (se.dots) s += se.p.map(([x, y]) => `<circle cx="${px(x).toFixed(1)}" cy="${py(y).toFixed(1)}" r="3.2" class="lP l-${se.c || 'a'}"/>`).join('');
    if (se.l) { const [x, y] = se.p[se.p.length - 1]; const lx = se.lx != null ? se.lx : x, ly = se.ly != null ? se.ly : y; s += `<text x="${px(lx).toFixed(1)}" y="${(py(ly) - 7).toFixed(1)}" text-anchor="${se.la || 'end'}" class="clab lT l-${se.c || 'a'}">${se.l}</text>`; }
  }
  s += `<path d="M${L} ${B}H${R}M${L} ${T}V${B}" class="ln"/>`;
  if (o.xl) s += `<text x="${R}" y="${H - 2}" text-anchor="end" class="sm">${o.xl}</text>`;
  if (o.yl) s += `<text x="${L - 30}" y="${T - 2}" class="sm" text-anchor="start">${o.yl}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.al || 'Šematski grafikon'}">${s}</svg>`;
}
