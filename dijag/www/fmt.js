/* Vizuelno sortiranje teksta lekcija: kartice pojmova, lanci uzrok → posledica, čipovi za nabrajanja, stranice dugih koraka */
'use strict';

function fmZavEnd(h, i) { let d = 0; const re = /<span\b|<\/span>/g; re.lastIndex = i; let m; while ((m = re.exec(h))) { d += m[0] === '</span>' ? -1 : 1; if (!d) return m.index + 7; } return h.length; }
const fmNoZav = (h) => { let s = String(h == null ? '' : h), i; while ((i = s.indexOf('<span class="zav"')) > -1) s = s.slice(0, i) + s.slice(fmZavEnd(s, i)); return s; };
const fmVis = (h) => String(h == null ? '' : h).replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x');
const fmFx = (h) => String(h == null ? '' : h).replace(/(<[^>]*>)|→|↑|↓/g, (m, tag) => (tag ? tag : m === '→' ? '<span class="ar">→</span>' : m === '↑' ? '<span class="up">↑</span>' : '<span class="dn">↓</span>'));
const FM_TAGS = ['b', 'i', 'sub', 'sup', 'span', 'a', 'small', 'u', 'em', 'strong'];
const fmBal = (h) => FM_TAGS.every((t) => (h.match(new RegExp(`<${t}[\\s>]`, 'g')) || []).length === (h.match(new RegExp(`</${t}>`, 'g')) || []).length);

/* podela na vrhu (van zagrada i tagova) */
function fmSplit(h, sep) {
  const out = []; let d = 0, tag = false, cur = '';
  for (let i = 0; i < h.length; i++) {
    if (!tag && h.startsWith('<span class="zav"', i)) { const e = fmZavEnd(h, i); cur += h.slice(i, e); i = e - 1; continue; }
    const c = h[i];
    if (c === '<') tag = true;
    if (tag) { cur += c; if (c === '>') tag = false; continue; }
    if (c === '(' || c === '[') d++;
    if ((c === ')' || c === ']') && d) d--;
    if (!d && h.startsWith(sep, i)) { out.push(cur); cur = ''; i += sep.length - 1; continue; }
    cur += c;
  }
  out.push(cur); return out;
}
const fmHasTop = (h, sep) => fmSplit(h, sep).length > 1;

/* „<b>Pojam</b> (napomena) – objašnjenje” */
function fmLead(y) {
  if (typeof y !== 'string') return null;
  const m = /^\s*<b>([^<]{1,80})<\/b>\s*(\([^()]{0,90}\))?\s*(?:–|—|:|-)\s*([\s\S]+)$/.exec(y);
  if (!m || !fmBal(m[3])) return null;
  return { t: m[1].replace(/:\s*$/, ''), p: m[2] || '', r: m[3] };
}

/* lanac „A → B → C” (uvod do poslednje rečenice/dvotačke ostaje iznad) */
function fmChain(y, min) {
  if (typeof y !== 'string' || y.indexOf('→') < 0 || y.indexOf('<table') >= 0) return null;
  const parts = fmSplit(y, '→').map((x) => x.trim());
  if (parts.length < min || parts.length > 7 || parts.some((x) => !x || !fmBal(x))) return null;
  for (let k = 1; k < parts.length - 1; k++) { const p = parts[k]; if (fmHasTop(p, '. ') || fmHasTop(p, '; ') || fmHasTop(p, ': ') || fmHasTop(p, ', ') || fmVis(fmNoZav(p)).length > 160) return null; }
  let intro = '', head = parts[0];
  const cut = Math.max(head.lastIndexOf('. '), head.lastIndexOf(': '));
  if (cut > -1) { const a = head.slice(0, cut + 1), b = head.slice(cut + 2); if (fmBal(a) && fmBal(b) && fmVis(b).trim()) { intro = a; head = b; } else return null; }
  if (fmVis(fmNoZav(head)).length > 150 || fmVis(head).trim().length < 2) return null;
  return { intro, parts: [head, ...parts.slice(1)] };
}
const fmChainHtml = (c) => `${c.intro ? `<div class="ci">${fmFx(c.intro)}</div>` : ''}<div class="chain">${c.parts.map((p, k) => `<div class="cb${k === c.parts.length - 1 ? ' end' : k === 0 ? ' st' : ''}">${fmInl(p)}</div>`).join('<div class="ca">↓</div>')}</div>`;

/* „uvod: a, b, c, d” → čipovi */
function fmChips(h) {
  if (typeof h !== 'string' || h.indexOf('<table') >= 0) return null;
  const sp = fmSplit(h, ': '); if (sp.length !== 2) return null;
  const head = sp[0], tail = sp[1].trim().replace(/\.\s*$/, '');
  const parts = fmSplit(tail, ', ').map((x) => x.trim());
  if (parts.length < 4 || !fmVis(head).trim()) return null;
  if (parts.some((p) => { const v = fmVis(fmNoZav(p)).trim(); return !v || v.length > 44 || /[:→=;]|\. /.test(v) || !fmBal(p); })) return null;
  return `${fmFx(head)}:<span class="chs">${parts.map((p) => `<span class="ch">${fmFx(p)}</span>`).join('')}</span>`;
}

const fmInl = (h) => fmChips(h) || fmFx(h);
function fmItem(y) {
  if (Array.isArray(y)) return { c: 'sub', h: fmList(y) };
  const L = fmLead(y);
  if (L) { const c = fmChain(L.r, 2); return { c: 'tc', h: `<div class="tt">${L.t}${L.p ? ` <span class="tp">${L.p}</span>` : ''}</div><div class="td">${c ? fmChainHtml(c) : fmInl(L.r)}</div>` }; }
  const c = fmChain(y, 2); if (c) return { c: 'fw', h: fmChainHtml(c) };
  return { c: '', h: fmInl(y) };
}
function fmList(x) {
  let n = 0;
  return `<ul class="rl">${x.map((y) => { const it = fmItem(y); const cls = it.c === 'tc' ? `tc c${n++ % 4}` : it.c; return `<li${cls ? ` class="${cls}"` : ''}>${it.h}</li>`; }).join('')}</ul>`;
}
/* tabela sa 3+ kolone → kartica po redu (naziv kolone uz svaku vrednost) */
function fmTable(t) {
  const rows = [...t.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t([hd])[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => ({ th: c[1] === 'h', h: c[2] })));
  if (rows.length < 2 || !rows[0].every((c) => c.th)) return null;
  const hd = rows[0].map((c) => c.h), nc = hd.length, body = rows.slice(1);
  if (nc < 3 || body.some((r) => r.length !== nc)) return null;
  return `<div class="tcards"><div class="tcap">${hd.map((h) => `<span>${h}</span>`).join('<i>·</i>')}</div>${body.map((r, k) => `<div class="trc c${k % 4}"><div class="trt">${fmFx(r[0].h)}</div><div class="trg">${r.slice(1).map((c, j) => `<span class="trl">${hd[j + 1]}</span><span class="trv">${fmFx(c.h) || '–'}</span>`).join('')}</div></div>`).join('')}</div>`;
}
function fmBlock(x) {
  if (Array.isArray(x)) return fmList(x);
  if (x == null || x === '') return '';
  if (String(x).indexOf('<table') >= 0) {
    const s = String(x), m = /<table[\s\S]*?<\/table>/.exec(s);
    const c = m && fmTable(m[0]);
    if (c) { const pre = s.slice(0, m.index).trim(), post = s.slice(m.index + m[0].length).trim(); return `${pre ? `<p>${fmFx(pre)}</p>` : ''}${c}${post ? `<p>${fmFx(post)}</p>` : ''}`; }
    return `<div class="tbw">${fmFx(x)}</div>`;
  }
  const c = fmChain(x, 3); if (c) return `<div class="pchain">${fmChainHtml(c)}</div>`;
  return `<p>${fmInl(x)}</p>`;
}
const richParas = (b) => (Array.isArray(b) ? b.map(fmBlock).join('') : b ? fmBlock(b) : '');

/* stranice dugih koraka: uvod sa „:” ostaje uz sledeći blok, tabele i spiskovi se ne seku */
const FM_LIM = 880, FM_PG = new WeakMap();
/* duga tabela (3+ kolone, > 5 redova) → delovi od po 4–5 redova, svaki sa zaglavljem */
function fmTableSplit(x) {
  if (typeof x !== 'string') return null;
  const m = /^\s*(<table[^>]*>)([\s\S]*?)<\/table>\s*$/.exec(x); if (!m) return null;
  const rows = m[2].match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []; if (rows.length < 7 || !/<th/.test(rows[0]) || (rows[0].match(/<th/g) || []).length < 3) return null;
  const body = rows.slice(1), np = Math.ceil(body.length / 5), per = Math.ceil(body.length / np), out = [];
  for (let k = 0; k < body.length; k += per) out.push(`${m[1]}${rows[0]}${body.slice(k, k + per).join('')}</table>`);
  return out;
}
function fmW(x) {
  if (Array.isArray(x)) return x.reduce((a, y) => a + fmW(y) + 34, 0);
  const s = String(x || ''); const v = fmVis(s).length;
  if (s.indexOf('<table') >= 0) { const r = (s.match(/<tr/g) || []).length, c = ((s.match(/<tr[^>]*>([\s\S]*?)<\/tr>/) || ['', ''])[1].match(/<t[hd]/g) || []).length; return c >= 3 ? v * 1.05 + r * c * 34 : v * 1.15 + 60; }
  return v + (s.split('→').length - 1) * 26;
}
function tPages(s) {
  if (FM_PG.has(s)) return FM_PG.get(s);
  const bl = Array.isArray(s.b) ? s.b.slice() : s.b ? [s.b] : [];
  const units = [];
  for (let k = 0; k < bl.length; k++) {
    const x = bl[k], tg = fmTableSplit(x);
    if (tg) { const pre = k && typeof bl[k - 1] === 'string' && units.length && units[units.length - 1].length === 1 && units[units.length - 1][0] === bl[k - 1] && /:\s*$/.test(fmVis(bl[k - 1])) ? units.pop()[0] : null; tg.forEach((t, j) => units.push(j === 0 && pre ? [pre, t] : [t])); continue; }
    if (typeof x === 'string' && /:\s*$/.test(fmVis(x)) && k + 1 < bl.length) { units.push([x, bl[k + 1]]); k++; } else units.push([x]);
  }
  const pages = []; let cur = [], w = 0;
  for (const u of units) {
    const uw = u.reduce((a, x) => a + fmW(x), 0);
    if (cur.length && w + uw > FM_LIM) { pages.push(cur); cur = []; w = 0; }
    cur.push(...u); w += uw;
  }
  if (cur.length || !pages.length) pages.push(cur);
  /* vrlo dug jedan spisak: podeli ga na dva dela */
  const out = [];
  for (const p of pages) {
    if (p.length === 1 && Array.isArray(p[0]) && fmW(p[0]) > FM_LIM * 1.5 && p[0].length >= 4) { const h = Math.ceil(p[0].length / 2); out.push([p[0].slice(0, h)], [p[0].slice(h)]); } else out.push(p);
  }
  FM_PG.set(s, out); return out;
}
const tPageCount = (s) => (s && s.k === 't' ? tPages(s).length : 1);
const fmShort = (t) => String(t).split(/[:(]/)[0].trim();
