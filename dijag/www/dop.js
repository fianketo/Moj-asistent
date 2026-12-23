/* Dopune postojećih lekcija: novi koraci se ubacuju ispred koraka „Poveži” (ili rezimea), ništa se ne briše.
   Svaki novi korak dobija stabilnu oznaku nov = 'id_lekcije#n' – aplikacija po njoj prikazuje „✨ dopunjeno”
   i šalje nova pitanja iz već pređenih lekcija u dnevno ponavljanje. */
'use strict';
function DOP(lid, steps, test) {
  const l = LES.find((x) => x.id === lid); if (!l) return;
  let at = l.steps.findIndex((s) => s.k === 'veza'); if (at < 0) at = l.steps.findIndex((s) => s.k === 'sum'); if (at < 0) at = l.steps.length;
  let n = l.steps.filter((s) => s.nov).length;
  steps.forEach((s) => (s.nov = `${lid}#${++n}`));
  l.steps.splice(at, 0, ...steps);
  if (test) { test.forEach((q) => (q.nov = 1)); (l.test = l.test || []).push(...test); }
  l.min = (l.min || 10) + steps.length * 2;
}
/* premesti lekciju iza druge; dodaj veze u korak „Poveži” */
function DMV(id, after) { const i = LES.findIndex((l) => l.id === id); if (i < 0 || LES.findIndex((l) => l.id === after) < 0) return; const [x] = LES.splice(i, 1); LES.splice(LES.findIndex((l) => l.id === after) + 1, 0, x); }
function DVZ(id, to) { const l = LES.find((x) => x.id === id); if (!l) return; const v = l.steps.find((s) => s.k === 'veza'); if (v) to.forEach((t) => { if (!v.to.includes(t)) v.to.push(t); }); }
