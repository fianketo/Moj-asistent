/* Generator šematskih skatergrama i histograma hematoloških aparata (za lekcije i vežbe).
 * Prikazi su šematski (tip kanala SSC/SFL i impedantni histogrami) – položaji se razlikuju među aparatima. */
'use strict';
function hRng(seed) { let a = 0; for (const ch of String(seed)) a = (a * 31 + ch.charCodeAt(0)) >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hGauss(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

/* Klasteri: x = SSC (0–100), y = SFL (0–100); sx/sy = rasipanje; rot = nagib u stepenima */
const HC = {
  deb: { x: 9, y: 7, sx: 5, sy: 2.8, c: 'deb', l: 'ostaci Er', lx: 6 },
  ly: { x: 24, y: 44, sx: 3.2, sy: 4.5, c: 'lym', l: 'Ly' },
  mo: { x: 37, y: 62, sx: 3.8, sy: 3.8, c: 'mon', l: 'Mo' },
  ne: { x: 61, y: 35, sx: 7, sy: 4.6, rot: 12, c: 'neu', l: 'Ne' },
  eo: { x: 86, y: 29, sx: 3.6, sy: 3.4, c: 'eos', l: 'Eo' },
  ig: { x: 58, y: 55, sx: 5, sy: 4, c: 'ig', l: 'IG' },
  bl: { x: 31, y: 72, sx: 4.5, sy: 6, c: 'abn', l: 'blasti' },
  hfl: { x: 26, y: 59, sx: 3.6, sy: 5, c: 'abn', l: 'reaktivni Ly' },
  nrbc: { x: 15, y: 22, sx: 2.6, sy: 2.6, c: 'nrbc', l: 'NRBC' },
  lr: { x: 15, y: 20, sx: 4, sy: 9, rot: -25, c: 'deb2', l: 'nelizirani Er' },
  plt: { x: 12, y: 33, sx: 2.6, sy: 9, rot: -10, c: 'plt', l: 'agregati Tr' },
};
/* SCAT({ seed, cl: [[ključ, broj, {izmene}], ...], lab: true/false, note }) */
function SCAT(o) {
  const r = hRng(o.seed || JSON.stringify(o.cl)), W = 300, H = 250, L = 34, B = 216, R = 292, T = 10;
  const px = (x) => L + (x / 100) * (R - L), py = (y) => B - (y / 100) * (B - T);
  let dots = '', labs = '';
  for (const [k, n, mod] of o.cl) {
    const c = Object.assign({}, HC[k], mod || {}), a = ((c.rot || 0) * Math.PI) / 180;
    let d = '';
    for (let i = 0; i < n; i++) {
      const gx = hGauss(r) * c.sx, gy = hGauss(r) * c.sy;
      const x = c.x + gx * Math.cos(a) - gy * Math.sin(a), y = c.y + gx * Math.sin(a) + gy * Math.cos(a);
      if (x < 0 || x > 100 || y < 0 || y > 100) continue;
      d += `M${px(x).toFixed(1)} ${py(y).toFixed(1)}h0`;
    }
    dots += `<path d="${d}" class="pt p-${c.c}"/>`;
    if (o.lab !== false && c.l && !(mod && mod.l === '')) labs += `<text x="${px(c.x + (c.lx || 0)).toFixed(0)}" y="${py(c.y + c.sy * 1.7 + 3 + (c.ly || 0)).toFixed(0)}" text-anchor="middle" class="clab">${c.l}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.al || 'Šematski skatergram leukocita'}"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" class="plot"/>${dots}${labs}
<text x="${(L + R) / 2}" y="${B + 16}" text-anchor="middle" class="sm">SSC – unutrašnja struktura, granule →</text>
<text x="12" y="${(T + B) / 2}" transform="rotate(-90 12 ${(T + B) / 2})" text-anchor="middle" class="sm">SFL – RNK/DNK (fluorescencija) →</text>
${o.note ? `<text x="${R - 4}" y="${T + 14}" text-anchor="end" class="sm">${o.note}</text>` : ''}</svg>`;
}

/* Histogrami: komponente {m, s, a, ln:true (log-normalna, s u log jedinicama)}; ref: komponente normalne krive (isprekidano) */
function hDens(comps, x) { let f = 0; for (const c of comps) { if (c.ln) { if (x > 0) f += c.a * Math.exp(-((Math.log(x) - Math.log(c.m)) ** 2) / (2 * c.s * c.s)); } else f += c.a * Math.exp(-((x - c.m) ** 2) / (2 * c.s * c.s)); } return f; }
function HIST(o) {
  const W = 300, H = 190, L = 20, B = 160, R = 290, T = 14, xm = o.xmax, N = 160;
  const px = (x) => L + (x / xm) * (R - L);
  let mx = 0; const sample = (cs) => { const p = []; for (let i = 0; i <= N; i++) { const x = (i / N) * xm, f = hDens(cs, x); p.push([x, f]); if (f > mx) mx = f; } return p; };
  const main = sample(o.c), ref = o.ref ? sample(o.ref) : null; mx *= 1.08;
  const py = (f) => B - (f / mx) * (B - T);
  const line = (p) => p.map(([x, f], i) => `${i ? 'L' : 'M'}${px(x).toFixed(1)} ${py(f).toFixed(1)}`).join('');
  const ticks = (o.ticks || []).map((t) => `<path d="M${px(t)} ${B}v4" class="ln"/><text x="${px(t)}" y="${B + 15}" text-anchor="middle" class="sm">${t}</text>`).join('');
  const disc = (o.disc || []).map((t) => `<path d="M${px(t)} ${T}V${B}" class="disc"/>`).join('');
  const marks = (o.marks || []).map((m) => `<text x="${px(m[0])}" y="${m[2] || T + 12}" text-anchor="${m[3] || 'middle'}" class="sm b">${m[1]}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.al || 'Šematski histogram'}"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" class="plot"/>${disc}
${ref ? `<path d="${line(ref)}" class="hRef"/>` : ''}<path d="${line(main)}L${px(xm)} ${B}L${px(0)} ${B}Z" class="hFill h-${o.k || 'rbc'}"/><path d="${line(main)}" class="hLine h-${o.k || 'rbc'}"/>
<path d="M${L} ${B}H${R}" class="ln"/>${ticks}${marks}<text x="${R}" y="${H - 2}" text-anchor="end" class="sm">${o.xl || 'fL'}</text>
${o.ref ? `<text x="${L + 4}" y="${T + 12}" class="sm">- - normalno</text>` : ''}</svg>`;
}
/* Gotovi histogrami */
const RBC_N = [{ m: 90, s: 0.14, a: 1, ln: true }];
const PLT_N = [{ m: 9, s: 0.42, a: 1, ln: true }];
const RH = (c, extra) => HIST(Object.assign({ xmax: 250, c, ref: RBC_N, k: 'rbc', ticks: [50, 100, 150, 200, 250], disc: [25, 200] }, extra || {}));
const PH = (c, extra) => HIST(Object.assign({ xmax: 40, c, ref: PLT_N, k: 'plt', ticks: [2, 10, 20, 30, 40], disc: [2, 30] }, extra || {}));
const FIG = (svg) => `<div class="vis">${svg}</div>`;

/* Česti skatergrami */
const SC_NORM = [['deb', 160], ['ly', 330], ['mo', 70], ['ne', 620], ['eo', 45]];
const scN = (seed) => SCAT({ seed, cl: SC_NORM });
