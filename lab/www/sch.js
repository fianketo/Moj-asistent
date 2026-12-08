/* Šeme: crtanje stabala odlučivanja, tabela, vremenskih krivih, elektroforeze, hormonskih osovina i kaskade. */
'use strict';
const SCH_BY = Object.fromEntries(SCH.map((s) => [s.id, s]));
const schFor = (labId) => SCH.filter((s) => s.rel.includes(labId));
const schForPat = (patId) => SCH.filter((s) => (s.pat || []).includes(patId));
const schLinks = (list) => (list.length ? `<div class="lab-pf"><b>📊 Šeme</b><p>${list.map((s) => `<button class="lab-link" data-lab="sch" data-id="${s.id}">${s.icon} ${esc(s.name)}</button>`).join('')}</p></div>` : '');

// ---------------- stablo
const schLabChips = (labs) => (labs && labs.length ? `<div class="tr-labs">${labs.filter((id) => LAB_BY[id]).map((id) => `<button class="lab-chip sym-lc" data-sch="ana" data-id="${id}">${esc(LAB_BY[id].ab)}</button>`).join('')}</div>` : '');
function schNode(n) {
  return `<div class="tr-i"><div class="tr-n ${n.c || 'i'}">${n.e ? `<div class="tr-e">${esc(n.e)}</div>` : ''}<b>${esc(n.t)}</b>${n.d ? `<p>${esc(n.d)}</p>` : ''}${schLabChips(n.labs)}</div>
    ${n.k && n.k.length ? `<div class="tr-k">${n.k.map(schNode).join('')}</div>` : ''}</div>`;
}
// ---------------- tabela (strelice i +/− se boje)
function schCell(v) {
  const t = String(v), rk = { nizak: 'n', umeren: 'w', visok: 'h', 'vrlo visok': 'x' }[t];
  if (rk) return `<span class="tb-r ${rk}">${esc(t)}</span>`;
  const m = t.match(/^(↑↑|↑|↓|N|\+|−)(?=$|[\s/(])/);
  if (!m) return esc(t);
  const cls = { '↑↑': 'h', '↑': 'h', '↓': 'l', N: 'n', '+': 'h', '−': 'n' }[m[1]];
  return `<span class="tb-v ${cls}">${esc(t)}</span>`;
}
const schTable = (b) => (b.title ? `<div class="um-tt">${esc(b.title)}</div>` : '') + (b.cards ? `<div class="tc-g">${b.rows.map((r) => `<div class="tc"><b>${esc(r[0])}</b>${r.slice(1).map((v, j) => `<p><small>${esc(b.cols[j + 1])}</small>${schCell(v)}</p>`).join('')}</div>`).join('')}</div>` : `<div class="tb-w"><table class="tb"><thead><tr>${b.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${esc(c)}</th>` : `<td>${schCell(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`);

// ---------------- vremenska kriva (šematski nivo 0–1)
const CH = { W: 340, H: 180, l: 10, r: 10, t: 12, b: 30 };
function schChart(b, idx) {
  const xf = b.xs === 'sqrt' ? (x) => Math.sqrt(x / b.xmax) : (x) => x / b.xmax;
  const X = (x) => CH.l + xf(x) * (CH.W - CH.l - CH.r), Y = (y) => CH.t + (1 - y) * (CH.H - CH.t - CH.b);
  // glatka kriva (Catmull-Rom → Bezier), ograničena na [0, 1]
  const path = (p) => {
    const q = p.map(([x, y]) => [X(x), Y(y)]); let d = `M${q[0][0].toFixed(1)},${q[0][1].toFixed(1)}`;
    for (let i = 0; i < q.length - 1; i++) {
      const p0 = q[i - 1] || q[i], p1 = q[i], p2 = q[i + 1], p3 = q[i + 2] || p2, cl = (v) => Math.min(Y(0), Math.max(Y(1.02), v));
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, cl(p1[1] + (p2[1] - p0[1]) / 6)], c2 = [p2[0] - (p3[0] - p1[0]) / 6, cl(p2[1] - (p3[1] - p1[1]) / 6)];
      d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d;
  };
  const bands = (b.bands || []).map((r) => `<rect class="ch-band" x="${X(r.from)}" y="${CH.t}" width="${X(r.to) - X(r.from)}" height="${CH.H - CH.t - CH.b}" rx="4"/><text class="ch-bl" x="${(X(r.from) + X(r.to)) / 2}" y="${CH.t + 10}" text-anchor="middle">${esc(r.label)}</text>`).join('');
  const ticks = b.ticks.map((t) => `<line class="ch-grid" x1="${X(t)}" x2="${X(t)}" y1="${CH.t}" y2="${CH.H - CH.b}"/><text class="ch-tick" x="${X(t)}" y="${CH.H - CH.b + 14}" text-anchor="middle">${t}</text>`).join('');
  const lines = b.series.map((s, i) => `<path class="ch-ln s${i + 1}" d="${path(s.p)}"/>`).join('');
  return `<figure class="ch" data-ch="${idx}">${b.title ? `<figcaption>${esc(b.title)}</figcaption>` : ''}
    <div class="ch-legend">${b.series.map((s, i) => `<span><i class="s${i + 1}"></i>${esc(s.n)}</span>`).join('')}</div>
    <div class="ch-box"><svg viewBox="0 0 ${CH.W} ${CH.H}" role="img" aria-label="${esc(b.title || 'grafikon')}">
      ${bands}${ticks}<line class="ch-axis" x1="${CH.l}" x2="${CH.W - CH.r}" y1="${CH.H - CH.b}" y2="${CH.H - CH.b}"/>${lines}
      <line class="ch-x" x1="0" x2="0" y1="${CH.t}" y2="${CH.H - CH.b}" visibility="hidden"/>
      <text class="ch-xl" x="${CH.W / 2}" y="${CH.H - 2}" text-anchor="middle">${esc(b.x)}</text></svg><div class="ch-tip" hidden></div></div>
    <small class="ch-hint">Dodirni grafikon za nivoe u tom trenutku · krive su šematske (tipičan tok)</small></figure>`;
}
// vrednost serije u tački x (linearno između tačaka – za oblačić)
const schAt = (p, x) => { for (let i = 0; i < p.length - 1; i++) if (x >= p[i][0] && x <= p[i + 1][0]) { const [x0, y0] = p[i], [x1, y1] = p[i + 1]; return x1 === x0 ? y1 : y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return x < p[0][0] ? p[0][1] : p[p.length - 1][1]; };
const lvl = (v) => (v < 0.05 ? 'odsutan' : v < 0.35 ? 'nizak' : v < 0.7 ? 'umeren' : 'visok');
function schChartBind(root, sc) {
  root.querySelectorAll('.ch[data-ch]').forEach((fig) => {
    const b = sc.blocks[+fig.dataset.ch], svg = fig.querySelector('svg'), tip = fig.querySelector('.ch-tip'), ln = fig.querySelector('.ch-x');
    const inv = b.xs === 'sqrt' ? (f) => f * f * b.xmax : (f) => f * b.xmax;
    const show = (e) => {
      const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * CH.W, f = Math.min(1, Math.max(0, (px - CH.l) / (CH.W - CH.l - CH.r))), x = inv(f);
      ln.setAttribute('x1', px); ln.setAttribute('x2', px); ln.setAttribute('visibility', 'visible');
      tip.hidden = false; tip.style.left = Math.min(r.width - 150, Math.max(0, (px / CH.W) * r.width - 75)) + 'px';
      tip.innerHTML = `<b>${Math.round(x)} ${esc(b.x.split(' ')[0])}</b>${b.series.map((s, i) => { const v = schAt(s.p, x); return `<span><i class="s${i + 1}"></i>${esc(s.n)}: ${lvl(v)}</span>`; }).join('')}`;
    };
    svg.addEventListener('pointerdown', show); svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) show(e); });
    svg.addEventListener('pointerleave', () => { tip.hidden = true; ln.setAttribute('visibility', 'hidden'); });
  });
}

// ---------------- elektroforeza (male višestruke slike)
function schEpf(b) {
  const W = 160, H = 70, pos = [0.14, 0.36, 0.48, 0.62, 0.8], wid = [0.035, 0.022, 0.03, 0.035, 0.075];
  const one = (pt) => {
    const ps = pos.slice(), ws = wid.slice(); if (pt.bridge) { ws[3] = 0.06; ps[4] = 0.76; }
    const g = (x) => pt.h.reduce((s, h, i) => s + h * Math.exp(-((x - ps[i]) ** 2) / (2 * ws[i] ** 2)), 0) + (pt.m ? pt.m[1] * Math.exp(-((x - pt.m[0]) ** 2) / (2 * 0.011 ** 2)) : 0);
    const pts = []; for (let i = 0; i <= 120; i++) { const x = i / 120; pts.push([x * W, H - 12 - Math.min(1.05, g(x)) * (H - 18)]); }
    const d = `M0,${H - 12} ` + pts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ') + ` L${W},${H - 12} Z`;
    return `<div class="epf"><b>${esc(pt.n)}</b><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="epf-a" d="${d}"/>
      ${['Alb', 'α1', 'α2', 'β', 'γ'].map((l, i) => `<text class="ch-tick" x="${ps[i] * W}" y="${H - 1}" text-anchor="middle">${l}</text>`).join('')}</svg>${pt.d ? `<small>${esc(pt.d)}</small>` : ''}</div>`;
  };
  return `<div class="epf-g">${b.pats.map(one).join('')}</div>`;
}

// ---------------- hormonska osovina sa povratnom spregom
function schAxis(b) {
  const n = b.levels.length, bh = 44, gap = 26, W = 340, bw = 230, x0 = 14, H = n * bh + (n - 1) * gap + 8;
  let s = '';
  b.levels.forEach(([org, hor], i) => {
    const y = 4 + i * (bh + gap);
    s += `<rect class="ax-b" x="${x0}" y="${y}" width="${bw}" height="${bh}" rx="12"/><text class="ax-o" x="${x0 + 12}" y="${y + 18}">${esc(org)}</text><text class="ax-h" x="${x0 + 12}" y="${y + 35}">${esc(hor)}</text>`;
    if (i < n - 1) s += `<line class="ax-ar" x1="${x0 + bw / 2}" x2="${x0 + bw / 2}" y1="${y + bh + 2}" y2="${y + bh + gap - 4}" marker-end="url(#axA)"/><text class="ax-p" x="${x0 + bw / 2 + 8}" y="${y + bh + gap / 2 + 4}">+</text>`;
  });
  // povratna sprega: od nivoa fbFrom (podrazumevano pretposlednji) ka nivoima fbTo (podrazumevano prva dva)
  const yc = (i) => 4 + i * (bh + gap) + bh / 2, xr = x0 + bw, from = b.fbFrom ?? n - 2, to = b.fbTo || [0, 1], top = Math.min(...to);
  s += `<path class="ax-fb" d="M${xr},${yc(from)} H${xr + 40} V${yc(top)} H${xr + 6}" marker-end="url(#axF)"/>`;
  to.filter((i) => i !== top).forEach((i) => { s += `<path class="ax-fb" d="M${xr + 40},${yc(i)} H${xr + 6}" marker-end="url(#axF)"/>`; });
  s += `<text class="ax-m" x="${xr + 46}" y="${(yc(top) + yc(from)) / 2 + 4}">−</text>`;
  return `<figure class="ch"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Osovina sa negativnom povratnom spregom">
    <defs><marker id="axA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="ax-mk"/></marker>
    <marker id="axF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="ax-mkf"/></marker></defs>${s}</svg>
    <small class="ch-hint">→ + stimulacija · - - − negativna povratna sprega: ${esc(b.fb)}</small></figure>`;
}

// ---------------- koagulaciona kaskada
function schCascade() {
  const box = (x, y, w, t, cls = '') => `<rect class="cs-b ${cls}" x="${x}" y="${y}" width="${w}" height="26" rx="8"/><text class="cs-t" x="${x + w / 2}" y="${y + 17}" text-anchor="middle">${t}</text>`;
  const ar = (x1, y1, x2, y2) => `<line class="ax-ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#csA)"/>`;
  return `<figure class="ch"><svg viewBox="0 0 340 330" role="img" aria-label="Koagulaciona kaskada">
    <defs><marker id="csA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="ax-mk"/></marker></defs>
    <rect class="cs-z in" x="4" y="2" width="160" height="152" rx="14"/><text class="cs-zl" x="84" y="18" text-anchor="middle">UNUTRAŠNJI · aPTT</text>
    <rect class="cs-z ex" x="176" y="2" width="160" height="152" rx="14"/><text class="cs-zl" x="256" y="18" text-anchor="middle">SPOLJAŠNJI · PT</text>
    <rect class="cs-z co" x="4" y="164" width="332" height="162" rx="14"/><text class="cs-zl" x="170" y="180" text-anchor="middle">ZAJEDNIČKI · PT + aPTT</text>
    ${box(44, 28, 80, 'XII → XIIa')}${ar(84, 54, 84, 66)}${box(44, 68, 80, 'XI → XIa')}${ar(84, 94, 84, 106)}${box(24, 108, 120, 'IX → IXa + VIIIa')}
    ${box(196, 48, 120, 'tkivni faktor')}${ar(256, 74, 256, 98)}${box(196, 100, 120, 'VII → VIIa')}
    ${ar(84, 134, 150, 192)}${ar(256, 126, 190, 192)}
    ${box(110, 194, 120, 'X → Xa + Va', 'k')}${ar(170, 220, 170, 232)}${box(90, 234, 160, 'protrombin (II) → trombin', 'k')}${ar(170, 260, 170, 270)}
    ${box(70, 272, 200, 'fibrinogen → fibrin', 'k')}${ar(170, 298, 170, 302)}<text class="cs-t" x="170" y="318" text-anchor="middle">+ XIIIa → stabilan (umrežen) fibrin</text>
    <text class="ch-tick" x="300" y="248">TT</text></svg>
    <small class="ch-hint">Vitamin K–zavisni: II, VII, IX, X (i proteini C i S) · najkraći poluživot ima VII → PT se prvi produžava</small></figure>`;
}

// ---------------- prikaz šeme
function schHtml(sc) {
  return `<h3>${sc.icon} ${esc(sc.name)}</h3><p class="meta" style="margin:-4px 0 8px">${esc(sc.area)}</p>
    ${sc.blocks.map((b, i) => ({ tree: () => `<div class="tr">${schNode(b.root)}</div>`, table: () => schTable(b), chart: () => schChart(b, i), epf: () => schEpf(b), axis: () => schAxis(b), cascade: () => schCascade(), micro: () => schMicro(b), swatch: () => schSwatch(b), scale: () => schScale(b), note: () => `<div class="lab-note">💡 ${esc(b.t)}</div>` })[b.type]()).join('')}
    ${(sc.pat || []).filter((p) => LAB_PBY[p]).length ? `<div class="lab-pf"><b>📖 Povezani obrasci</b><p>${sc.pat.filter((p) => LAB_PBY[p]).map((p) => `<button class="lab-link" data-lab="pat" data-id="${p}">${esc(LAB_PBY[p].name)}</button>`).join('')}</p></div>` : ''}
    <details class="lab-src"><summary>📚 Literatura (${sc.src.length})</summary><ol>${sc.src.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></details>`;
}
function schOpen(id, back) {
  const sc = SCH_BY[id]; if (!sc) return;
  openSheet(`<div class="lab-sh sch-sh">${back ? '<button class="lab-link" data-sch="back">‹ Nazad</button>' : ''}${schHtml(sc)}<div class="foot"><button class="btn" data-sch="close">Zatvori</button></div></div>`, (sh) => {
    sh.classList.add('full');
    schChartBind(sh, sc);
    sh.querySelector('.sch-sh').addEventListener('click', (e) => {
      const b = e.target.closest('[data-sch],[data-lab]'); if (!b) return;
      const a = b.dataset.sch || b.dataset.lab;
      if (a === 'close') return closeSheet();
      if (a === 'back' && back) return back();
      if (a === 'ana') { const aa = LAB_BY[b.dataset.id]; return openSheet(`<div class="lab-sh sch-sh"><button class="lab-link" data-sch="back">‹ Nazad na šemu</button><h3>${esc(aa.name)} <span class="lab-ab">${esc(aa.ab)}</span></h3><p class="meta" style="margin:-4px 0 8px">Ref. ${esc(aa.ref)}</p>${labAnaHtml(aa)}<div class="foot"><button class="btn" data-sch="close">Zatvori</button></div></div>`, (s2) => {
        s2.classList.add('full');
        s2.querySelector('.sch-sh').addEventListener('click', (ev) => { const c = ev.target.closest('[data-sch],[data-lab]'); if (!c) return; const x = c.dataset.sch || c.dataset.lab;
          if (x === 'close') closeSheet(); else if (x === 'back') schOpen(id, back); else if (x === 'pat') { closeSheet(); labPattern(c.dataset.id); } else if (x === 'sch') schOpen(c.dataset.id); });
      }); }
      if (a === 'pat') { closeSheet(); return labPattern(b.dataset.id); }
      if (a === 'sch') return schOpen(b.dataset.id);
    });
  });
  const prev = window.onSheetClose; window.onSheetClose = () => { $('#sheet').classList.remove('full'); window.onSheetClose = prev; };
}
// lista šema u priručniku
function schList(q) {
  const list = SCH.filter((s) => !q || fold(s.name + ' ' + s.area + ' ' + s.rel.map((id) => LAB_BY[id] ? LAB_BY[id].name + ' ' + LAB_BY[id].ab : '').join(' ')).includes(q));
  const areas = [...new Set(list.map((s) => s.area))];
  const kind = (s) => [...new Set(s.blocks.map((b) => ({ tree: 'stablo', table: 'tabela', chart: 'grafikon', epf: 'krive', axis: 'osovina', cascade: 'kaskada', micro: 'mikroskop', swatch: 'boje', scale: 'skala' })[b.type]).filter(Boolean))].join(' · ');
  return areas.map((ar) => `<div class="lab-gh">${esc(ar)}</div>` + list.filter((s) => s.area === ar).map((s) => `<button class="bk-row sch-row" data-lab="sch" data-id="${s.id}"><i class="sch-ic">${s.icon}</i><span><b>${esc(s.name)}</b><small>${kind(s)}</small></span><em>›</em></button>`).join('')).join('') || '<p class="meta" style="text-align:center;padding:20px">Nema rezultata</p>';
}
