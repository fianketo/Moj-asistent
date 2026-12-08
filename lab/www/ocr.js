/* Prepoznavanje nalaza sa fotografije (OCR) – potpuno na uređaju (Tesseract, srpska latinica), bez interneta.
 * Prepoznate vrednosti se uvek prikazuju na proveru pre upisa u „Unos nalaza”. */
'use strict';
// nazivi kako se pišu na nalazima (bez kvačica, mala slova) → id analize
const OCR_AL = {
  hb: ['hemoglobin', 'hgb', 'hb'], er: ['eritrociti', 'rbc', 'er'], hct: ['hematokrit', 'hct', 'hkt'], mcv: ['mcv'], mch: ['mch'], rdw: ['rdw-cv', 'rdw'],
  ret: ['retikulociti', 'ret'], le: ['leukociti', 'wbc', 'le'], neu: ['neutrofili', 'neutrofilni granulociti', 'neut', 'gra'], ly: ['limfociti', 'lymph', 'lym', 'ly'],
  mo: ['monociti', 'mono', 'mon', 'mo'], eo: ['eozinofili', 'eos', 'eo'], tr: ['trombociti', 'plt', 'tr'],
  crp: ['c-reaktivni protein', 'c reaktivni protein', 'crp'], pct: ['prokalcitonin', 'pct'], se: ['sedimentacija', 'se'], fib: ['fibrinogen'],
  glu: ['glukoza', 'glikemija', 'glu'], hba1c: ['hba1c', 'glikozilirani hemoglobin', 'hemoglobin a1c'], uric: ['mokracna kiselina', 'urati', 'acidum uricum'],
  ast: ['ast', 'sgot', 'aspartat aminotransferaza'], alt: ['alt', 'sgpt', 'alanin aminotransferaza'], ggt: ['gama gt', 'gama-gt', 'ggt', 'γ-gt'], alp: ['alkalna fosfataza', 'alp', 'af'],
  bil: ['bilirubin ukupni', 'ukupni bilirubin', 'bilirubin total', 'bilirubin'], dbil: ['bilirubin direktni', 'direktni bilirubin', 'bilirubin konjugovani'], ldh: ['laktat dehidrogenaza', 'ldh'],
  alb: ['albumin'], prot: ['ukupni proteini', 'proteini ukupni', 'proteini'], amil: ['amilaza', 'alfa amilaza'], lip: ['lipaza'],
  urea: ['urea'], krea: ['kreatinin'], na: ['natrijum', 'na'], k: ['kalijum', 'k'], cl: ['hloridi', 'hlor', 'cl'], hco3: ['bikarbonati', 'hco3'],
  ca: ['kalcijum ukupni', 'kalcijum', 'ca'], mg: ['magnezijum', 'mg'], p: ['fosfor', 'fosfati', 'neorganski fosfat'],
  fe: ['gvozdje', 'serumsko gvozdje', 'fe'], tibc: ['tibc', 'ukupni kapacitet vezivanja gvozdja'], tsat: ['saturacija transferina', 'tsat'], ferit: ['feritin'],
  b12: ['vitamin b12', 'b12', 'kobalamin'], fol: ['folna kiselina', 'folat'], vitd: ['vitamin d', '25-oh vitamin d', '25(oh)d'],
  chol: ['holesterol ukupni', 'ukupni holesterol', 'holesterol'], ldl: ['ldl holesterol', 'ldl-holesterol', 'ldl'], hdl: ['hdl holesterol', 'hdl-holesterol', 'hdl'], tg: ['trigliceridi'],
  tsh: ['tsh'], ft4: ['ft4', 'slobodni t4', 'ft 4'], ft3: ['ft3', 'slobodni t3'], pth: ['pth', 'parathormon'],
  ck: ['kreatin kinaza', 'ck'], trop: ['troponin'], bnp: ['nt-probnp', 'bnp'], ddim: ['d-dimer', 'd dimer'], inr: ['inr'], aptt: ['aptt'], lakt: ['laktat'],
};
const ocrFold = (t) => fold(String(t)).replace(/[^a-z0-9%.,()\-/ ]/g, ' ').replace(/\s+/g, ' ').trim();
const OCR_LIST = Object.entries(OCR_AL).flatMap(([k, l]) => l.map((a) => [k, ocrFold(a)])).sort((a, b) => b[1].length - a[1].length);
const OCR_PCT_OK = { hct: 1, tsat: 1, hba1c: 1, rdw: 1, ret: 1 };
// iz teksta nalaza izvuci [id, vrednost, red]
function ocrParse(text) {
  const out = {}, rows = [];
  for (const raw of String(text).split(/\n/)) {
    const ln = ocrFold(raw); if (ln.length < 3) continue;
    for (const [k, a] of OCR_LIST) {
      const re = new RegExp(`(^|[ (])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[ :.,(#%])`);
      const m = re.exec(ln); if (!m) continue;
      // kratke oznake (k, na, ca, le…) samo na početku reda – da „k” u sredini reči ne zbuni
      if (a.length <= 2 && m.index > 1) continue;
      let rest = ln.slice(m.index + m[0].length);
      const isPctRow = /^\s*(%|#)/.test(rest) || /^\s*\(?%\)?/.test(rest);
      const nm = rest.match(/(^|[^0-9a-z])(\d{1,5}(?:[.,]\d{1,3})?)(?!\d)\s*(%?)/); if (!nm) break;
      let v = parseFloat(nm[2].replace(',', '.'));
      if ((nm[3] === '%' || isPctRow) && !OCR_PCT_OK[k]) break; // diferencijalna formula u % – preskoči
      if (k === 'hb' && v < 25) v = Math.round(v * 10); // g/dL → g/L
      if (!out[k]) { out[k] = String(v).replace('.', ','); rows.push([k, out[k], raw.trim()]); }
      break;
    }
  }
  return rows;
}
// ---------------------------------------------------------------- Tesseract (učitava se tek kad zatreba)
let OCR_W = null;
function ocrLoadLib() {
  if (window.Tesseract) return Promise.resolve();
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'vendor/ocr/tesseract.min.js'; s.onload = res; s.onerror = () => rej(new Error('Ne mogu da učitam OCR modul')); document.head.appendChild(s); });
}
async function ocrWorker(onp) {
  await ocrLoadLib();
  if (OCR_W) return OCR_W;
  const base = new URL('vendor/ocr/', location.href).href;
  OCR_W = await Tesseract.createWorker('srp_latn', 1, { workerPath: base + 'worker.min.js', corePath: base, langPath: base, gzip: true, workerBlobURL: false, cacheMethod: 'none', logger: (m) => onp && onp(m) });
  await OCR_W.setParameters({ preserve_interword_spaces: '1', tessedit_pageseg_mode: '6' });
  return OCR_W;
}
// priprema fotografije: siva skala, uklanjanje senke (deljenje zamućenom pozadinom), umeren kontrast
function ocrPrep(file) {
  return new Promise((res, rej) => {
    const img = new Image(); img.onload = () => {
      const sc = Math.min(2, 2200 / Math.max(img.width, img.height)), W = Math.round(img.width * sc), H = Math.round(img.height * sc);
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true });
      x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, W, H);
      const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H; const bx = bgc.getContext('2d', { willReadFrequently: true });
      bx.filter = `blur(${Math.round(Math.max(W, H) / 60)}px)`; bx.drawImage(c, 0, 0);
      const d = x.getImageData(0, 0, W, H), p = d.data, q = bx.getImageData(0, 0, W, H).data;
      for (let i = 0; i < p.length; i += 4) {
        const g = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2], bg = 0.299 * q[i] + 0.587 * q[i + 1] + 0.114 * q[i + 2] || 1;
        let v = (g / bg) * 255; v = v > 235 ? 255 : (v - 40) * 1.25; p[i] = p[i + 1] = p[i + 2] = Math.max(0, Math.min(255, v));
      }
      x.putImageData(d, 0, 0); URL.revokeObjectURL(img.src); res(c);
    };
    img.onerror = () => rej(new Error('Slika ne može da se otvori')); img.src = URL.createObjectURL(file);
  });
}
// vrednost daleko van mogućeg opsega (najčešće izgubljen zarez) → ne označava se sama
function ocrOdd(k, v, r) {
  if (v == null || !r) return '';
  const hi = Number.isFinite(r.hi) ? r.hi : r.lo * 4, lo = r.lo || hi / 20, ok = (x) => x >= lo / 4 && x <= hi * 6;
  if (ok(v)) return '';
  for (const f of [10, 100, 1000]) if (ok(v / f)) return `možda ${fx(v / f, v / f < 10 ? 2 : 1)}? (izgubljen zarez)`;
  return 'proveri sa papira';
}
function ocrReview(rows, text) {
  const L = LX();
  const body = rows.length ? `<p class="meta">Prepoznato ${rows.length} analiza. <b>Proveri svaku vrednost</b> sa papirom – OCR može da pogreši zarez ili cifru.</p>
    <div class="ocr-l">${rows.map(([k, v, raw]) => { const a = LAB_BY[k], r = nref(k, L.nsx), w = ocrOdd(k, num(v), r);
      return `<label class="ocr-r ${w ? 'warn' : ''}"><input type="checkbox" data-ok="${k}" ${w ? '' : 'checked'}><span><b>${esc(a.ab)}</b><small>${w ? `⚠️ neverovatno – ${w}` : esc(raw.slice(0, 60))}</small></span><input class="input nv-in" inputmode="decimal" data-ov="${k}" value="${esc(v)}"><small class="ocr-u">${r ? esc(r.u) : ''}</small></label>`; }).join('')}</div>`
    : '<p class="meta">Nijedna analiza nije prepoznata. Probaj oštriju fotografiju: ceo papir u kadru, ravno, dobro osvetljeno, bez senke.</p>';
  openSheet(`<h3>📷 Prepoznate vrednosti</h3>${body}
    <details class="lab-src"><summary>Prepoznat tekst</summary><pre class="ocr-t">${esc(text)}</pre></details>
    <div class="foot"><button class="btn" id="ocrNo">Otkaži</button>${rows.length ? '<button class="btn primary" id="ocrYes">Upiši označene</button>' : ''}</div>`, (sh) => {
    sh.querySelector('#ocrNo').onclick = closeSheet;
    const y = sh.querySelector('#ocrYes'); if (y) y.onclick = () => {
      let n = 0; for (const c of sh.querySelectorAll('[data-ok]')) { if (!c.checked) continue; const k = c.dataset.ok, v = sh.querySelector(`[data-ov="${k}"]`).value.trim(); if (num(v) != null) { L.nv[k] = v; n++; } }
      save(false); closeSheet(); L.tm = 'num'; render(); toast(`Upisano ${n} vrednosti – proveri ↑/↓`);
    };
  });
}
async function ocrRun(file) {
  const st = (t) => { const e = $('#ocrSt'); if (e) e.textContent = t; };
  openSheet(`<h3>📷 Čitam nalaz…</h3><p class="meta" id="ocrSt">Pripremam sliku…</p><div class="tr-bar"><i id="ocrPb" style="width:3%"></i></div><p class="meta">Sve se radi na telefonu, slika se nigde ne šalje. Prvo pokretanje traje duže (učitava se jezik).</p>`);
  try {
    const cv = await ocrPrep(file);
    const w = await ocrWorker((m) => { const pb = $('#ocrPb'); if (m.status === 'recognizing text') { st('Prepoznajem tekst…'); if (pb) pb.style.width = Math.round(10 + m.progress * 90) + '%'; } else if (m.status) st('Učitavam OCR (' + m.status + ')…'); });
    const r = await w.recognize(cv);
    const text = r.data.text || '';
    ocrReview(ocrParse(text), text);
  } catch (e) { closeSheet(); toast('OCR nije uspeo: ' + e.message, 4000); }
}
const ocrBtnHtml = () => `<label class="btn ocr-btn">📷 Učitaj sa fotografije nalaza<input type="file" accept="image/*" capture="environment" id="ocrFile" hidden></label>`;
document.addEventListener('change', (e) => { if (e.target.id === 'ocrFile' && e.target.files[0]) { const f = e.target.files[0]; e.target.value = ''; ocrRun(f); } });
