/* Asistent lab – samostalna aplikacija: simptomi, tumačenje analiza, učenje, priručnik.
 * Radi kao web aplikacija (PWA) i kao Android aplikacija (Capacitor). Podaci ostaju samo na uređaju. */
'use strict';
const Cap = window.Capacitor;
const IS_NATIVE = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
let AppP = null;
try { AppP = IS_NATIVE && Cap.registerPlugin ? Cap.registerPlugin('App') : null; } catch (e) { AppP = null; }
const BUILD = '__BUILD__';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fold = (t) => t.toLowerCase().replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/đ/g, 'dj');
const haptic = (p = 6) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* bez vibracije */ } };
const DAYS = ['ned', 'pon', 'uto', 'sre', 'čet', 'pet', 'sub'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec'];

const KEY = 'asistent-lab-v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Greška pri čuvanju: ' + e.message); } }

let tab = 'lab'; // lab.js očekuje aktivan „lab” tab
const TITLES = { sim: 'Simptomi', tum: 'Tumačenje', uci: 'Učenje', pri: 'Priručnik' };

function toast(msg, ms = 2600) {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>`; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), ms);
}
function openSheet(html, onMount) {
  $('#toast').hidden = true;
  const sh = $('#sheet'); sh.innerHTML = html; sh.scrollTop = 0; $('#sheetBg').hidden = false;
  onMount && onMount(sh);
}
function closeSheet() { if (window.onSheetClose) window.onSheetClose(); $('#sheetBg').hidden = true; $('#sheet').innerHTML = ''; }
$('#sheetBg').addEventListener('click', (e) => { if (e.target.id === 'sheetBg') closeSheet(); });

function render() {
  const d = new Date(), L = LB();
  if (!TITLES[L.sub]) L.sub = 'sim';
  $('#today').textContent = `${DAYS[d.getDay()]} ${d.getDate()}. ${MONTHS[d.getMonth()]}`;
  $('#title').textContent = TITLES[L.sub];
  $$('#nav button').forEach((b) => b.classList.toggle('active', b.dataset.sub === L.sub));
  document.body.dataset.sub = L.sub;
  document.documentElement.style.setProperty('--navh', $('#nav').offsetHeight + 'px');
  renderLab();
}
function setSub(s) { const L = LB(); L.sub = s; save(); render(); window.scrollTo(0, 0); }
$('#nav').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { haptic(); setSub(b.dataset.sub); } });

$('#hdInfo').addEventListener('click', () => {
  openSheet(`<h3>Asistent lab</h3><p class="meta" style="margin:-2px 0 10px">Verzija 1.0.${BUILD.startsWith('__') ? 'dev' : BUILD}</p>
    <div class="lab-pf"><b>Šta radi</b><p>🩺 Simptomi → moguća stanja i koje analize uraditi · 🔬 tumačenje nalaza (↓ N ↑ / − +) · 🎓 kviz slučajeva · 📖 priručnik analiza, obrazaca i stanja sa smernicama i literaturom.</p></div>
    <div class="lab-pf"><b>Namena</b><p>Edukativni alat za stručno usavršavanje laboratorijskih i zdravstvenih radnika. Ne postavlja dijagnozu i ne zamenjuje lekara, kliničku procenu ni referentne vrednosti laboratorije koja je uradila analizu.</p></div>
    <div class="lab-pf"><b>Privatnost</b><p>Sve što označiš ostaje samo na ovom uređaju; aplikacija ne šalje podatke nikuda i radi bez interneta.</p></div>
    ${typeof bkHtml === 'function' ? bkHtml() : ''}
    <div class="foot"><button class="btn" id="infoMeth">Metodologija i izvori</button><button class="btn primary" id="infoClose">Zatvori</button></div>`, (sh) => {
    sh.querySelector('#infoClose').onclick = closeSheet;
    if (typeof bkMount === 'function') bkMount(sh);
    sh.querySelector('#infoMeth').onclick = () => { closeSheet(); const L = LB(); L.sub = 'pri'; L.pg = 'izv'; save(); render(); };
  });
});

// Android dugme „nazad”: zatvori prozor → vrati na Simptome → izađi
if (AppP) AppP.addListener('backButton', () => {
  if (!$('#sheetBg').hidden) return closeSheet();
  if (LB().sub !== 'sim') return setSub('sim');
  AppP.exitApp();
});
if ('serviceWorker' in navigator && !IS_NATIVE && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
