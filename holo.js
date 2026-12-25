/* Holografski efekat (proba): preliv duginih boja na pločicama koji se pomera kad nagneš telefon, i odsjaj na mestu dodira. */
'use strict';
(function () {
  const UI = () => (S.ui = Object.assign({ holo: false }, S.ui || {}));
  const root = document.documentElement;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, sensor = false, auto = 0;
  const apply = () => {
    raf = 0;
    cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; // omekšavanje – bez trzanja
    root.style.setProperty('--hx', cx.toFixed(3)); root.style.setProperty('--hy', cy.toFixed(3));
    root.style.setProperty('--ha', (cx * 40 + cy * 25).toFixed(1) + 'deg');
    if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(apply);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };
  function onTilt(e) {
    if (e.gamma == null) return;
    sensor = true;
    tx = Math.max(-1, Math.min(1, e.gamma / 35));         // levo-desno
    ty = Math.max(-1, Math.min(1, (e.beta - 45) / 35));   // napred-nazad (telefon u ruci ≈ 45°)
    kick();
  }
  function autoMove() { // bez senzora (računar): lagano „disanje“ boja
    if (sensor || !document.body.classList.contains('holo')) { auto = 0; return; }
    const t = performance.now() / 4000; tx = Math.sin(t) * 0.6; ty = Math.cos(t * 0.7) * 0.4; kick();
    auto = setTimeout(autoMove, 60);
  }
  // odsjaj na mestu prsta
  function glare(e) {
    const el = e.target.closest && e.target.closest('.tile, .card, .subv-card, .pr-card');
    if (!el) return;
    const r = el.getBoundingClientRect(), p = e.touches ? e.touches[0] : e;
    el.style.setProperty('--gx', ((p.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    el.style.setProperty('--gy', ((p.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    el.classList.add('glare'); clearTimeout(el._g); el._g = setTimeout(() => el.classList.remove('glare'), 700);
  }
  window.setHolo = function (on) {
    UI().holo = !!on; save(false);
    document.body.classList.toggle('holo', !!on);
    if (on) {
      window.addEventListener('deviceorientation', onTilt);
      document.addEventListener('touchstart', glare, { passive: true });
      document.addEventListener('touchmove', glare, { passive: true });
      document.addEventListener('pointermove', glare, { passive: true });
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(() => { if (!sensor && !auto) autoMove(); }, 1200);
    } else {
      window.removeEventListener('deviceorientation', onTilt);
      document.removeEventListener('touchstart', glare); document.removeEventListener('touchmove', glare); document.removeEventListener('pointermove', glare);
    }
  };
  window.holoSettingsCard = () => `<h2>Izgled</h2><div class="card">
    <label class="switch" style="margin-top:0"><input type="checkbox" id="holoOn" ${UI().holo ? 'checked' : ''}> ✨ Holografski efekat <span class="meta">(proba)</span></label>
    <p>Pločice dobijaju preliv duginih boja kao hologramska nalepnica. Nagni telefon – boje se pomeraju. Dodirni pločicu – zasija odsjaj.</p></div>`;
  document.addEventListener('change', (e) => { if (e.target.id === 'holoOn') { setHolo(e.target.checked); toast(e.target.checked ? '✨ Holografski efekat uključen – nagni telefon' : 'Holografski efekat isključen'); } });
  document.addEventListener('DOMContentLoaded', () => { if (UI().holo) setHolo(true); });
})();
