/* Ponavljanje sa razmakom – FSRS-4.5 (Free Spaced Repetition Scheduler, podrazumevani parametri).
   Model pamćenja sa tri veličine: stabilnost S (za koliko dana verovatnoća prisećanja padne na 90 %),
   težina D (1–10) i trenutna verovatnoća prisećanja R. Ocene: 1 = ne znam, 2 = teško, 3 = dobro, 4 = lako. */
'use strict';
const FSRS_W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const FSRS_DECAY = -0.5, FSRS_FACTOR = 19 / 81, FSRS_MAXI = 365;
const fsrsR = (t, s) => Math.pow(1 + FSRS_FACTOR * t / s, FSRS_DECAY);
const fsrsClampD = (d) => Math.min(10, Math.max(1, d));
const fsrsD0 = (g) => fsrsClampD(FSRS_W[4] - (g - 3) * FSRS_W[5]);
/* interval (dani) za željenu verovatnoću prisećanja r */
function fsrsIvl(s, r) { return Math.min(FSRS_MAXI, Math.max(1, Math.round(s / FSRS_FACTOR * (Math.pow(r, 1 / FSRS_DECAY) - 1)))); }
/* novo stanje kartice posle ocene g; c = { s, d, last } ili prazna (nova) kartica */
function fsrsNext(c, g, now) {
  const W = FSRS_W;
  if (!c || !c.s) return { s: W[g - 1], d: fsrsD0(g) };
  const t = Math.max(0, (now - c.last) / 864e5), r = fsrsR(t, c.s);
  const d = fsrsClampD(W[7] * fsrsD0(3) + (1 - W[7]) * (c.d - W[6] * (g - 3)));
  let s;
  if (g === 1) s = Math.min(c.s, W[11] * Math.pow(c.d, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
  else s = c.s * (1 + Math.exp(W[8]) * (11 - c.d) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  return { s: Math.max(0.1, s), d };
}
/* redni broj lokalnog dana */
const dayNum = (ms = Date.now()) => Math.floor((ms - new Date(ms).getTimezoneOffset() * 6e4) / 864e5);
const fmtIvl = (n) => (n <= 1 ? 'sutra' : n < 31 ? `za ${n} d` : n < 365 ? `za ${Math.round(n / 30)} mes` : 'za 1 god');
