/* Registar modula i lekcija. Sadržaj lekcija je u c-*.js.
 * Lekcija: { id, m: modul, t: naslov, d: kratko, min, ic, pre: [preporučeno pre], cilj: [...], steps: [...], test: [...] }
 * Koraci (k):
 *   t    – objašnjenje: { h, b: html ili [pasusi], v: svg, key: ključna misao, tip }
 *   q    – „šta misliš?”: { h, q, o: [tačan prvi, ...], e: obrazloženje }
 *   tf   – tačno/netačno: { h, items: [[tvrdnja, true/false, obrazloženje], ...] }
 *   log  – logika razmišljanja: { h, q: problem, s: [koraci koji se otkrivaju jedan po jedan], z: zaključak }
 *   case – slučaj: { h, b: opis, lab: [[analiza, vrednost, jedinica, ref, 'h'|'l'|'']], qs: [{ q, o, e }] }
 *   veza – povezivanje: { h, b, to: [id lekcija] }
 *   sum  – rezime: { pts: [...] }
 * Pitanja: tačan odgovor je uvek prvi u nizu o; aplikacija ih meša. */
'use strict';
const MODS = [
  { id: 'endo', t: 'Endokrinologija', ic: '🦋', d: 'Osovine, štitasta žlezda, nadbubreg, insulinska rezistencija, PCOS, dijabetes i hitna stanja' },
  { id: 'bio', t: 'Biohemija', ic: '🧪', d: 'Jetra, bubreg, natrijum i kalijum, acido-bazni status, kalcijum, lipidi, srčani markeri, proteinska elektroforeza i mijelom, pankreas' },
  { id: 'hem', t: 'Hematologija', ic: '🩸', d: 'Krvna slika, histogrami i skatergrami, anemije, gvožđe, hemoliza, koagulacija, trombociti, leukociti, razmaz' },
];
const LES = [];
const addLesson = (l) => LES.push(l);
