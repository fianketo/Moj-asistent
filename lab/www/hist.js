/* Istorija nalaza (sačuvani unosi + grafikoni kretanja vrednosti) i rezervna kopija napretka. */
'use strict';
const HS = () => { const L = LX(); if (!L.hist) L.hist = []; return L; };
const hDate = (s) => { const [y, m, d] = s.split('-').map(Number); return `${d}.${m}.${y}.`; };
const hToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function histChart(k) {
  const L = HS(), a = LAB_BY[k], pts = L.hist.map((h) => ({ d: h.d, v: num(h.v[k]), sx: h.sx || 'z' })).filter((p) => p.v != null).sort((x, y) => (x.d < y.d ? -1 : 1));
  if (pts.length < 2) return '';
  const r = nref(k, pts[pts.length - 1].sx) || { lo: 0, hi: INF, u: '' };
  const W = 340, H = 180, X0 = 40, X1 = 326, Y0 = 18, Y1 = 146;
  const t = pts.map((p) => Date.parse(p.d)), tmin = t[0], tmax = t[t.length - 1] === tmin ? tmin + 864e5 : t[t.length - 1];
  const vals = pts.map((p) => p.v).concat([r.lo, r.hi].filter((x) => Number.isFinite(x) && x > 0));
  let lo = Math.min(...vals), hi = Math.max(...vals); const pad = (hi - lo || hi || 1) * 0.12; lo = Math.max(0, lo - pad); hi += pad;
  const xs = (ti) => X0 + ((ti - tmin) / (tmax - tmin)) * (X1 - X0), ys = (v) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
  const dg = hi - lo < 5 ? 1 : 0;
  let s = '';
  // referentni opseg
  const bLo = Math.max(lo, r.lo || lo), bHi = Math.min(hi, Number.isFinite(r.hi) ? r.hi : hi);
  if (bHi > bLo) s += `<rect x="${X0}" y="${ys(bHi)}" width="${X1 - X0}" height="${ys(bLo) - ys(bHi)}" class="hc-ref"/><text x="${X1}" y="${ys(bHi) - 3}" text-anchor="end" class="ch-tick">ref. ${esc(nrefTxt(r))}</text>`;
  for (let i = 0; i <= 3; i++) { const v = lo + ((hi - lo) * i) / 3; s += `<line x1="${X0}" x2="${X1}" y1="${ys(v)}" y2="${ys(v)}" class="hc-gl"/><text x="${X0 - 5}" y="${ys(v) + 3}" text-anchor="end" class="ch-tick">${fx(v, dg)}</text>`; }
  s += `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + xs(t[i]).toFixed(1) + ' ' + ys(p.v).toFixed(1)).join('')}" class="hc-line"/>`;
  const lab = pts.length <= 8;
  pts.forEach((p, i) => { const f = nflag(k, p.v, p.sx), x = xs(t[i]), y = ys(p.v);
    s += `<circle cx="${x}" cy="${y}" r="4.5" class="hc-pt ${f}"/>`;
    if (lab || i === 0 || i === pts.length - 1) s += `<text x="${x}" y="${y - 9}" text-anchor="middle" class="hc-v">${fx(p.v, p.v < 10 ? 1 : 0)}</text>`;
    if (lab || i === 0 || i === pts.length - 1) s += `<text x="${x}" y="${H - 16}" text-anchor="${i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle'}" class="ch-tick">${hDate(p.d).slice(0, -5)}</text>`; });
  const first = pts[0].v, last = pts[pts.length - 1].v, ch = first ? Math.round(((last - first) / first) * 100) : 0;
  return `<figure class="ch hc"><figcaption><b>${esc(a.name)}</b> <small>${esc(r.u || '')} · ${pts.length} merenja · ${ch > 0 ? '+' : ''}${ch} % od prvog</small></figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Kretanje vrednosti ${esc(a.name)}">${s}</svg>
    <table class="hc-tb"><tr>${pts.map((p) => `<td><small>${hDate(p.d)}</small><b class="${nflag(k, p.v, p.sx)}">${fx(p.v, p.v < 10 ? 1 : 0)}</b></td>`).join('')}</tr></table></figure>`;
}
function histHtml() {
  const L = HS(), H = [...L.hist].sort((a, b) => (a.d < b.d ? 1 : -1)), cur = Object.keys(L.nv).filter((k) => num(L.nv[k]) != null).length;
  let h = `<div class="lab-sec">📈 Istorija nalaza</div><div class="hs-save"><input type="date" id="hsDate" class="input" value="${hToday()}"><input id="hsLbl" class="input" placeholder="Opis (npr. kontrola)" maxlength="40"><button class="btn primary" data-x="hsave" ${cur ? '' : 'disabled'}>💾 Sačuvaj</button></div>`;
  h += `<p class="meta">${cur ? `Čuva se ${cur} unetih vrednosti sa izabranim datumom.` : 'Unesi vrednosti iznad, pa sačuvaj nalaz da bi pratio promene kroz vreme.'} Podaci ostaju samo na ovom uređaju.</p>`;
  if (!H.length) return h;
  const cnt = {}; for (const x of L.hist) for (const k of Object.keys(x.v)) if (num(x.v[k]) != null && LAB_BY[k]) cnt[k] = (cnt[k] || 0) + 1;
  const ks = Object.keys(cnt).filter((k) => cnt[k] >= 2).sort((a, b) => cnt[b] - cnt[a]);
  if (ks.length) { const sel = ks.includes(L.hk) ? L.hk : ks[0]; h += `<div class="chips hs-ks">${ks.map((k) => `<button class="chip ${k === sel ? 'on' : ''}" data-x="hk" data-v="${k}">${esc(LAB_BY[k].ab)}</button>`).join('')}</div>${histChart(sel)}`; }
  else h += '<p class="meta">Grafikon se pojavljuje kad ista analiza postoji u bar dva sačuvana nalaza.</p>';
  h += H.map((x) => { const i = L.hist.indexOf(x), ks2 = Object.keys(x.v).filter((k) => LAB_BY[k] && num(x.v[k]) != null), dev = ks2.filter((k) => { const f = nflag(k, num(x.v[k]), x.sx); return f === 'h' || f === 'l'; });
    return `<div class="hs-row"><span><b>${hDate(x.d)}${x.l ? ' · ' + esc(x.l) : ''}</b><small>${ks2.length} analiza${dev.length ? ` · van opsega: ${dev.slice(0, 6).map((k) => esc(LAB_BY[k].ab) + arw(k, nflag(k, num(x.v[k]), x.sx))).join(', ')}${dev.length > 6 ? '…' : ''}` : ' · sve u opsegu'}</small></span><button class="btn small" data-x="hload" data-i="${i}" title="Učitaj u unos">↺</button><button class="btn small" data-x="hdel" data-i="${i}" title="Obriši" aria-label="Obriši">🗑</button></div>`; }).join('');
  return h;
}
// ---------------------------------------------------------------- rezervna kopija
const bkText = () => JSON.stringify({ app: 'asistent-lab', v: 1, d: new Date().toISOString(), data: S });
function bkHtml() {
  return `<div class="lab-pf"><b>💾 Rezervna kopija napretka</b><p>Napredak (trening, ispiti, slučajevi, sačuvani nalazi) čuva se samo na ovom uređaju. Pre brisanja aplikacije ili prelaska na novi telefon napravi kopiju.</p>
    <div class="bk-b"><button class="btn" id="bkExp">⬆️ Izvezi</button><button class="btn" id="bkImp">⬇️ Uvezi</button></div><div id="bkBox"></div></div>`;
}
function bkMount(sh) {
  const box = sh.querySelector('#bkBox');
  sh.querySelector('#bkExp').onclick = async () => {
    const t = bkText(), name = `asistent-lab-${hToday()}.json`;
    box.innerHTML = `<textarea class="input bk-ta" readonly>${esc(t)}</textarea><small class="meta">${Math.round(t.length / 1024)} KB · ceo tekst je kopija; sačuvaj ga (npr. pošalji sebi porukom ili mejlom).</small>`;
    const ta = box.querySelector('textarea'); ta.focus(); ta.select();
    try { if (navigator.share) { await navigator.share({ title: name, text: t }); return; } } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(t); toast('Kopija je u međuspremniku – nalepi je u poruku ili beleške'); } catch (e) { toast('Označi ceo tekst i kopiraj ga ručno'); }
    if (!IS_NATIVE) { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'application/json' })); a.download = name; a.click(); } catch (e) { /* bez preuzimanja */ } }
  };
  sh.querySelector('#bkImp').onclick = () => {
    box.innerHTML = `<textarea class="input bk-ta" id="bkIn" placeholder="Nalepi ovde tekst rezervne kopije…"></textarea><div class="bk-b"><label class="btn">📄 Iz fajla<input type="file" accept=".json,application/json,text/plain" id="bkFile" hidden></label><button class="btn primary" id="bkGo">Učitaj</button></div>`;
    box.querySelector('#bkFile').onchange = (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { box.querySelector('#bkIn').value = r.result; }; r.readAsText(f); };
    box.querySelector('#bkGo').onclick = () => {
      let o; try { o = JSON.parse(box.querySelector('#bkIn').value.trim()); } catch (e) { return toast('Tekst nije ispravna rezervna kopija'); }
      if (!o || o.app !== 'asistent-lab' || !o.data || typeof o.data !== 'object') return toast('Ovo nije rezervna kopija Asistent lab-a');
      if (!confirm(`Zameniti trenutni napredak kopijom od ${new Date(o.d).toLocaleDateString('sr-RS')}?`)) return;
      for (const k of Object.keys(S)) delete S[k]; Object.assign(S, o.data); save(); closeSheet(); render(); toast('Napredak je vraćen ✅');
    };
  };
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-x]'); if (!b || b.closest('#sheet')) return;
  const x = b.dataset.x; if (!['hsave', 'hk', 'hload', 'hdel'].includes(x)) return;
  const L = HS();
  if (x === 'hsave') { const v = {}; for (const [k, val] of Object.entries(L.nv)) if (num(val) != null) v[k] = val; const d = ($('#hsDate') || {}).value || hToday(); L.hist.push({ d, l: (($('#hsLbl') || {}).value || '').trim(), sx: L.nsx, v }); toast('Nalaz je sačuvan u istoriji'); haptic(10); }
  else if (x === 'hk') L.hk = b.dataset.v;
  else if (x === 'hload') { const hh = L.hist[+b.dataset.i]; if (!hh) return; if (Object.keys(L.nv).length && !confirm('Zameniti trenutni unos ovim nalazom?')) return; L.nv = { ...hh.v }; L.nsx = hh.sx || L.nsx; save(false); render(); return window.scrollTo(0, 0); }
  else if (x === 'hdel') { if (!confirm('Obrisati ovaj nalaz iz istorije?')) return; L.hist.splice(+b.dataset.i, 1); }
  save(false); const y = window.scrollY; render(); window.scrollTo(0, y);
});
