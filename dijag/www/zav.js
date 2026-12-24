/* „(zavisi i od …)” – oznake koje povezuju tvrdnju sa onim od čega još zavisi, uz vezu na lekciju gde je to objašnjeno */
'use strict';

const ZAVMISS = [];
function zavHtml(note, to) {
  const L = to && LES.find((x) => x.id === to);
  const lead = note[0] === '~' ? '' : '<span class="zk">zavisi i od</span> ';
  const txt = note[0] === '~' ? note.slice(1) : note;
  return `<span class="zav">(${lead}${txt}${L ? ` <a class="zl" data-a="open" data-id="${to}">📘 ${fmShort(L.t)}</a>` : ''})</span>`;
}
/* ZAV('l_id', [[sidro, beleška, 'l_veza'?], ...]) – sidro je tačan deo teksta koraka; beleška ide odmah iza njega */
function ZAV(lid, arr) {
  const l = LES.find((x) => x.id === lid); if (!l) { ZAVMISS.push(`${lid}: nema lekcije`); return; }
  for (const [anc, note, to] of arr) {
    const span = zavHtml(note, to); let done = false;
    const put = (str, lim) => {
      let i = str.indexOf(anc), e = i + anc.length;
      if (i < 0) { let vis = '', tag = false; const map = []; for (let k = 0; k < str.length; k++) { const c = str[k]; if (c === '<') tag = true; if (!tag) { vis += c; map.push(k); } if (c === '>') tag = false; } const j = vis.indexOf(anc); if (j < 0) return null; e = map[j + anc.length - 1] + 1; }
      { const rest = str.slice(e), m = /^[\s\S]*?[.!?](?=\s|$)/.exec(rest); if (m && fmVis(m[0]).length <= lim && !/<(?![\s\d=])(?!\/(b|i|strong|em)>)/.test(m[0])) e += m[0].length; }
      done = true; let m; while ((m = /^<\/(b|i|strong|em)>/.exec(str.slice(e)))) e += m[0].length; return str.slice(0, e) + ' ' + span + str.slice(e); };
    const walk = (b) => { if (done) return b; if (typeof b === 'string') { const r = put(b, 140); return r == null ? b : r; } if (Array.isArray(b)) { for (let k = 0; k < b.length && !done; k++) b[k] = walk(b[k]); } return b; };
    for (const s of l.steps) { if (done) break; if (s.k === 't' || s.k === 'case') s.b = walk(s.b); }
    if (!done) for (const s of l.steps) { if (done) break; if (s.k === 't' && s.key) { const r = put(s.key, 220); if (r) s.key = r; } }
    if (!done) ZAVMISS.push(`${lid}: ${anc}`);
  }
}
