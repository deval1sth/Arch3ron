/* Archeron · Notes (11.19.0): proper topic notes, a few short pages each, with diagrams, bold key
   words, tap-a-term definitions, memory aids, a Key terms glossary and a one-page cheat sheet poster per topic.
   Content lives in notes-*.js as NOTE(id, {...}); diagrams in diagrams.js (DIAG). Written in Archeron's own words.

   Page markup, one block per line:
     ## Heading            - bullet            1. numbered
     !aid text             a memory aid box     !tip text   an exam tip box     !eq text   an equation box
     !fig name             a diagram from DIAG  !vs A | B   then rows "x | y" until a blank line: a comparison table
     !sheet text           a line only the cheat sheet shows (its summary of the page)
   Inline: **bold**, *italic*, [[term]] or [[shown words|term]] taps open the definition. */
'use strict';
const NOTES = {}, NOTE_ORDER = [];
function NOTE(id, n) { NOTES[id] = n; NOTE_ORDER.push(id); }
const NOTE_SUBJ = [['biology', 'Biology'], ['chemistry', 'Chemistry'], ['physics', 'Physics'], ['maths', 'Maths'],
  ['englit', 'English Literature'], ['englang', 'English Language'], ['geography', 'Geography'], ['business', 'Business']];
const noteSubjName = s => (NOTE_SUBJ.find(x => x[0] === s) || ['', ''])[1];
const NOTE_PAL = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#ef4444', '#84cc16'];

/* ---------- glossary: every definition Archeron already teaches, kept apart by subject (one word can mean two things:
   "development" in Geography, "proportion" in Maths) ---------- */
let GLOSS = null, GLOSS_M = '';
function gloss() {
  if (GLOSS && GLOSS_M === SPEC.mode()) return GLOSS;
  GLOSS = {}; GLOSS_M = SPEC.mode();
  for (const [k] of NOTE_SUBJ) GLOSS[k] = {};
  for (const [id, t] of Object.entries(LEARN.TOPIC)) {
    if (t.type !== 'def' || !GLOSS[t.subject]) continue;
    for (const it of LEARN.itemsOf(id)) GLOSS[t.subject][it.p.toLowerCase()] = { t: it.p, d: it.a, k: it.k, id, s: t.subject };
  }
  for (const n of Object.values(NOTES)) for (const [t, d] of Object.entries(n.terms || {})) if (!GLOSS[n.s][t.toLowerCase()]) GLOSS[n.s][t.toLowerCase()] = { t, d, s: n.s };
  return GLOSS;
}
/* a word is looked up in its own subject; the three sciences share theirs, and so do the two Englishes */
const GLOSS_NEAR = [['biology', 'chemistry', 'physics'], ['englit', 'englang']];
const glossFind = (w, s = NT.s) => {
  const all = gloss(), k = String(w).toLowerCase().trim(), near = GLOSS_NEAR.find(g => g.includes(s)) || [];
  for (const one of [s, ...near.filter(x => x !== s)]) { const G = all[one] || {}, g = G[k] || G[k.replace(/s$/, '')] || G[k.replace(/es$/, '')] || G[k + 's']; if (g) return g; }
  return null;
};

/* ---------- inline markup ---------- */
function noteInline(s) {
  const out = []; let rest = String(s);
  const re = /\*\*(.+?)\*\*|\[\[(.+?)\]\]|\*([^*\s][^*]*)\*/;
  while (rest) {
    const m = re.exec(rest); if (!m) { out.push(rest); break; }
    if (m.index) out.push(rest.slice(0, m.index));
    if (m[1]) out.push(h('b', null, noteInline(m[1])));
    else if (m[3]) out.push(h('i', null, m[3]));
    else { const [shown, term] = m[2].split("|"), g = glossFind(term || shown) || glossFind(shown);
      out.push(g ? h('button', { type: 'button', class: 'gl-term', 'data-act': 'glShow', 'data-t': (term || shown) }, shown) : h('b', null, shown)); }
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}
/* ---------- block markup ---------- */
function noteBlocks(text, opt = {}) {
  const L = String(text).replace(/^\n+|\s+$/g, '').split('\n'), out = [];
  for (let i = 0; i < L.length; i++) {
    const l = L[i].trim(); if (!l) continue;
    let m;
    if ((m = /^## (.*)/.exec(l))) out.push(h('h3', { class: 'nt-h3' }, noteInline(m[1])));
    else if (/^- /.test(l)) { const li = []; while (i < L.length && /^- /.test(L[i].trim())) li.push(h('li', null, noteInline(L[i++].trim().slice(2)))); i--; out.push(h('ul', { class: 'nt-ul' }, li)); }
    else if (/^\d+\. /.test(l)) { const li = []; while (i < L.length && /^\d+\. /.test(L[i].trim())) li.push(h('li', null, noteInline(L[i++].trim().replace(/^\d+\. /, '')))); i--; out.push(h('ol', { class: 'nt-ol' }, li)); }
    else if ((m = /^!aid (.*)/.exec(l))) out.push(h('div', { class: 'nt-box aid' }, h('span', { class: 'nt-tag' }, 'Memory aid'), h('p', null, noteInline(m[1]))));
    else if ((m = /^!tip (.*)/.exec(l))) out.push(h('div', { class: 'nt-box tip' }, h('span', { class: 'nt-tag' }, 'Exam tip'), h('p', null, noteInline(m[1]))));
    else if ((m = /^!eq (.*)/.exec(l))) out.push(h('div', { class: 'nt-eq' }, noteInline(m[1])));
    else if ((m = /^!fig (\S+)(?: (.*))?/.exec(l))) { const f = noteFig(m[1], m[2]); if (f) out.push(f); }
    else if ((m = /^!vs ?(.*)/.exec(l))) {
      if (!m[1].trim() && i + 1 < L.length) m[1] = L[++i];
      const head = m[1].split('|').map(x => x.trim()), rows = [];
      while (i + 1 < L.length && L[i + 1].trim() && L[i + 1].includes('|') && !/^!/.test(L[i + 1].trim())) rows.push(L[++i].split('|').map(x => x.trim()));
      out.push(h('div', { class: 'nt-vs-wrap' }, h('table', { class: 'nt-vs' }, h('thead', null, h('tr', null, head.map(x => h('th', null, noteInline(x))))),
        h('tbody', null, rows.map(r => h('tr', null, r.map((c, k) => h(k ? 'td' : 'th', null, noteInline(c)))))))));
    }
    else if (/^!sheet /.test(l)) { if (opt.sheet) out.push(h('p', null, noteInline(l.slice(7)))); }
    else out.push(h('p', null, noteInline(l)));
  }
  return out;
}
function noteFig(name, cap) {
  if (typeof DIAG === 'undefined' || !DIAG[name]) return null;
  const box = h('figure', { class: 'nt-fig' }); box.innerHTML = DIAG[name]();
  if (cap) box.append(h('figcaption', null, cap));
  return box;
}
const noteFigs = n => n.pages.flatMap(p => [...String(p.b).matchAll(/^!fig (\S+)/gm)].map(m => m[1]));

/* ---------- tap-a-term popover ---------- */
function glClose() { document.querySelector('.gl-pop')?.remove(); }
ACT.glShow = el => {
  glClose(); const g = glossFind(el.dataset.t); if (!g) return;
  const m = g.k && S.items[g.k], seen = m ? (m[2] >= 2 ? 'You know this one.' : m[0] > m[1] ? 'You have missed this one before.' : '') : '';
  const pop = h('div', { class: 'gl-pop', role: 'dialog', 'aria-label': g.t },
    h('b', null, g.t), h('p', null, g.d), seen && h('p', { class: 'muted xs' }, seen),
    h('div', { class: 'row' }, B('All key terms', 'ktOpen', 'link sm', { 'data-s': g.s || 'biology', 'data-q': g.t }), B('Close', 'glClose', 'link sm')));
  document.body.append(pop);
  const r = el.getBoundingClientRect(), w = Math.min(340, innerWidth - 24);
  pop.style.width = w + 'px'; pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px';
  const below = r.bottom + 10 + pop.offsetHeight < innerHeight; pop.style.top = (below ? r.bottom + 10 : Math.max(12, r.top - pop.offsetHeight - 10)) + 'px';
};
ACT.glClose = glClose;
document.addEventListener('pointerdown', e => { if (!e.target.closest('.gl-pop, .gl-term')) glClose(); }, true);
addEventListener('scroll', glClose, { passive: true });

/* ---------- state ---------- */
const NT = { s: 'biology', id: null, p: 0 };
const ntSeen = () => (S.tc.notes = S.tc.notes || {});
const ntProg = id => { const n = NOTES[id], r = ntSeen()[id]; return r ? Math.min(n.pages.length, (r.p || 0) + 1) : 0; };
const ntSubj = s => NOTE_ORDER.filter(id => NOTES[id].s === s);
/* marks lost on this topic in papers: PPP topic names are the Edexcel topic names the notes use */
function ntLost(n) {
  const names = [n.t].concat(n.also || []).map(x => x.toLowerCase()); let m = 0; const by = {};
  for (const sc of S.scores || []) for (const l of sc.lost || []) if (names.includes(String(l.topic).toLowerCase())) { m += +l.marks || 0; by[l.type] = (by[l.type] || 0) + (+l.marks || 0); }
  const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0];
  return m ? { m, top: top && top[0] } : null;
}

/* ---------- hub ---------- */
function profileNotes() {
  const tracks = ME.tracks();
  return NOTE_SUBJ.filter(([s]) => !tracks || tracks.has(s));
}
function vNotes() {
  const options = profileNotes().filter(([k]) => ntSubj(k).length);
  if (!options.some(([k]) => k === NT.s)) NT.s = options[0]?.[0] || '';
  const s = NT.s, ids = ntSubj(s);
  return h('div', { class: 'stack' },
    subHero('Learn', 'Notes', 'learn', 'Short pages with the diagrams, the key words and a cheat sheet for each topic. Press any highlighted word for its meaning.'),
    h('div', { class: 'chips nt-subj', role: 'tablist' }, options.map(([k, l]) => chip(l, k === s, 'ntSubj', { 'data-s': k }))),
    h('div', { class: 'row' }, B([ntMark('book'), 'Key terms'], 'ktOpen', 'ghost', { 'data-s': s })),
    h('div', { class: 'nt-grid' }, ids.map((id, k) => {
      const n = NOTES[id], f = noteFigs(n)[0], done = ntProg(id), col = NOTE_PAL[k % NOTE_PAL.length], lost = ntLost(n);
      const th = h('div', { class: 'nt-thumb', style: `--c:${col}` }); if (f && DIAG[f]) th.innerHTML = DIAG[f](); else { const eq = (n.pages.map(p => p.b).join("\n").match(/^!eq (.+)$/m) || [])[1]; th.append(h("div", { class: "nt-thumb-eq" }, eq || n.t)); }
      return h('article', { class: 'nt-card', style: `--c:${col}` },
        h('button', { type: 'button', class: 'nt-open', 'data-act': 'ntOpen', 'data-id': id, 'aria-label': 'Read ' + n.t }, th,
          h('span', { class: 'nt-card-t' }, h('small', null, n.code || ''), h('b', null, n.t), h('span', { class: 'muted xs' }, n.blurb || ''),
            h('span', { class: 'nt-meta' }, `${n.pages.length} pages`, done ? ` · read ${done} of ${n.pages.length}` : '', lost ? ` · ${lost.m} marks to win back on papers` : ''))),
        h('div', { class: 'row nt-card-b' }, B('Read', 'ntOpen', 'primary sm', { 'data-id': id }), B([ntMark('scroll'), 'Cheat sheet'], 'csOpen', 'ghost sm', { 'data-id': id })));
    })));
}
/* ---------- reader ---------- */
function vNote() {
  const n = NOTES[NT.id]; if (!n) return vNotes();
  const p = Math.max(0, Math.min(n.pages.length - 1, NT.p)), pg = n.pages[p], last = p === n.pages.length - 1, col = NOTE_PAL[ntSubj(n.s).indexOf(NT.id) % NOTE_PAL.length];
  const r = ntSeen()[NT.id] = ntSeen()[NT.id] || { p: 0 }; if (p > (r.p || 0)) { r.p = p; save(); }
  const lost = last && ntLost(n);
  return h('div', { class: 'stack narrow nt-read', style: `--c:${col}` },
    subHero(noteSubjName(n.s), n.t, 'notes', null, 'Notes'),
    h('div', { class: 'nt-dots', 'aria-hidden': 'true' }, n.pages.map((_, k) => h('button', { type: 'button', class: 'nt-dot' + (k === p ? ' on' : k <= (r.p || 0) ? ' seen' : ''), 'data-act': 'ntGo', 'data-p': k }))),
    h('section', { class: 'card nt-page' },
      h('span', { class: 'nt-chip' }, `Note ${p + 1} of ${n.pages.length}`),
      h('h2', { class: 'nt-h2' }, pg.h),
      noteBlocks(pg.b),
      last && h('div', { class: 'nt-end' },
        lost && h('p', { class: 'muted xs' }, `This topic has marks to win back on your papers${lost.top ? `, mostly on ${lost.top.toLowerCase()} questions` : ''}. These pages are where they come from.`),
        h('div', { class: 'row' }, LEARN.TOPIC[n.test] && B([ntMark('target'), LEARN.TOPIC[n.test].type === 'def' ? 'Test me on these words' : LEARN.TOPIC[n.test].type === 'quote' ? 'Test me on the quotes' : 'Practise this topic'], 'drill', 'primary', { 'data-topic': n.test }), B([ntMark('scroll'), 'Cheat sheet'], 'csOpen', 'ghost', { 'data-id': NT.id })))),
    h('div', { class: 'row nt-nav' }, p > 0 ? B([ntMark('back'), 'Back'], 'ntGo', 'ghost', { 'data-p': p - 1 }) : h('span'),
      !last ? B('Next', 'ntGo', 'primary', { 'data-p': p + 1 }) : B('Back to notes', 'go', 'ghost', { 'data-tab': 'notes' })),
    h('p', { class: 'muted xs center desk-only' }, 'Keys: ← and → turn the page'));
}
/* ---------- Key terms ---------- */
const KT = { s: 'biology', q: '', topic: '', hide: false, open: {} };
function ktList() {
  const out = [];
  for (const [id, t] of Object.entries(LEARN.TOPIC)) {
    if (S.hidden[id] || t.type !== 'def' || t.subject !== KT.s) continue;
    for (const it of LEARN.itemsOf(id)) out.push({ t: it.p, d: it.a, k: it.k, id, tn: t.name.replace(/: key terms$/i, '') });
  }
  return out.sort((a, b) => a.t.localeCompare(b.t));
}
function vTerms() {
  const options = profileNotes();
  if (!options.some(([s]) => s === KT.s)) { KT.s = options[0]?.[0] || ''; KT.topic = ''; }
  const all = ktList(), topics = [...new Set(all.map(x => x.id))], q = KT.q.toLowerCase();
  const L = all.filter(x => (!KT.topic || x.id === KT.topic) && (!q || x.t.toLowerCase().includes(q) || x.d.toLowerCase().includes(q)));
  const letters = [...new Set(L.map(x => x.t[0].toUpperCase()))];
  const mark = x => { const m = S.items[x.k]; return !m ? '' : m[2] >= 2 ? 'known' : m[0] > m[1] && m[2] === 0 ? 'missed' : ''; };
  const missed = L.filter(x => mark(x) === 'missed').length;
  return h('div', { class: 'stack kt' },
    subHero('Learn', 'Key terms', 'notes', `${all.length} words, in Archeron's own definitions. A dot marks a word you have missed before; a tick, one you know.`, 'Notes'),
    h('div', { class: 'chips', role: 'tablist' }, options.map(([k, l]) => chip(l, k === KT.s, 'ktSubj', { 'data-s': k }))),
    h('div', { class: 'kt-bar' },
      h('input', { id: 'ktq', type: 'search', value: KT.q, placeholder: `Search ${all.length} key terms`, 'aria-label': 'Search key terms', autocomplete: 'off' }),
      h('select', { id: 'ktt', 'aria-label': 'Topic' }, h('option', { value: '' }, 'All topics'), topics.map(id => h('option', { value: id, selected: id === KT.topic }, LEARN.name(id).replace(/: key terms$/i, '')))),
      B(KT.hide ? 'Show meanings' : 'Cover meanings', 'ktHide', 'ghost sm'),
      KT.topic ? B([ntMark('target'), 'Test me'], 'drill', 'primary sm', { 'data-topic': KT.topic }) : null),
    h('div', { class: 'kt-az', role: 'navigation', 'aria-label': 'Jump to letter' }, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(c => letters.includes(c) ? h('a', { href: '#kt-' + c, 'data-act': 'ktJump', 'data-c': c }, c) : h('span', null, c))),
    missed > 0 && h('p', { class: 'muted xs' }, `${missed} word${missed > 1 ? 's' : ''} here you have missed before. ${KT.topic ? 'Test me drills this topic.' : 'Pick a topic to drill it.'}`),
    !L.length ? card(null, null, h('p', { class: 'muted' }, 'No words match that.')) :
    letters.map(c => h('section', { class: 'card kt-sec', id: 'kt-' + c }, h('span', { class: 'kt-letter' }, c),
      L.filter(x => x.t[0].toUpperCase() === c).map(x => { const mk = mark(x), shown = !KT.hide || KT.open[x.k];
        return h('div', { class: 'kt-row' + (mk ? ' ' + mk : '') }, h('b', null, x.t, mk && h('i', { class: 'kt-mk', 'aria-label': mk === 'known' ? 'you know this' : 'missed before' })),
          shown ? h('p', null, x.d) : h('button', { type: 'button', class: 'kt-cover', 'data-act': 'ktReveal', 'data-k': x.k }, 'Say it, then press to check'),
          h('small', { class: 'muted' }, x.tn)); }))));
}
/* ---------- cheat sheet poster ---------- */
function vSheetPoster() {
  const n = NOTES[NT.id]; if (!n) return vNotes();
  const lost = ntLost(n), subj = noteSubjName(n.s);
  const boxes = n.pages.map((pg, k) => {
    /* a page's !sheet lines are its summary; with none, the whole page goes on */
    const L = String(pg.b).split('\n').map(x => x.trim()), sl = L.filter(x => /^!sheet /.test(x)).map(x => x.slice(7));
    const fig = L.find(x => /^!fig /.test(x)), aid = L.find(x => /^!aid /.test(x));
    const sheet = sl.length ? [fig ? fig.replace(/^(!fig \S+).*/, '$1') : '', ...sl, aid || ''].join('\n') : pg.b, body = noteBlocks(sheet);
    return h('section', { class: 'cs-box', style: `--c:${NOTE_PAL[k % NOTE_PAL.length]}` }, h('h3', { class: 'cs-tab' }, pg.h), body);
  });
  const poster = h('div', { class: 'cs-poster', id: 'cs-poster' },
    h('header', { class: 'cs-head' }, h('span', { class: 'cs-badge' }, 'GCSE'), h('span', { class: 'cs-badge two' }, subj), h('h1', null, n.t)),
    h('div', { class: 'cs-cols' }, boxes,
      lost && h('section', { class: 'cs-box slip', style: '--c:#ef4444' }, h('h3', { class: 'cs-tab' }, 'Your marks to win back'),
        h('p', null, `This topic has marks to win back on your papers${lost.top ? `, mostly on ${lost.top.toLowerCase()} questions` : ''}.`), n.slip && h('p', null, noteInline(n.slip)))),
    h('footer', { class: 'cs-foot' }, 'Archeron · ' + n.t));
  return h('div', { class: 'stack cs-wrap' },
    subHero(subj, 'Cheat sheet', 'notes', null, 'Notes'),
    h('div', { class: 'row' }, B([ntMark('book'), 'Read the notes'], 'ntOpen', 'ghost sm', { 'data-id': NT.id }), B([ntMark('scroll'), 'Save as picture'], 'csSave', 'primary sm'), B('Print', 'csPrint', 'ghost sm desk-only')),
    poster);
}
/* a picture of the poster: the page's own styles copied inline into an SVG, drawn onto a canvas */
async function csPicture() {
  const src = document.getElementById('cs-poster'); if (!src) return;
  const clone = src.cloneNode(true), a = [src, ...src.querySelectorAll('*')], b = [clone, ...clone.querySelectorAll('*')];
  a.forEach((el, i) => { const cs = getComputedStyle(el); let t = ''; for (const p of cs) t += `${p}:${cs.getPropertyValue(p)};`; b[i].setAttribute('style', t); });
  const w = src.offsetWidth, hh = src.offsetHeight, sc = 2;
  const xml = new XMLSerializer().serializeToString(clone);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * sc}" height="${hh * sc}" viewBox="0 0 ${w} ${hh}"><foreignObject width="100%" height="100%">${xml}</foreignObject></svg>`;
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  const c = document.createElement('canvas'); c.width = w * sc; c.height = hh * sc; c.getContext('2d').drawImage(img, 0, 0);
  return new Promise((res, rej) => { try { c.toBlob(bl => bl ? res(bl) : rej(new Error('blank')), 'image/png'); } catch (e) { rej(e); } });
}

/* ---------- actions ---------- */
Object.assign(ACT, {
  ntSubj(el) { NT.s = el.dataset.s; render(); },
  ntOpen(el) { NT.id = el.dataset.id; NT.s = NOTES[NT.id].s; const r = ntSeen()[NT.id]; NT.p = 0; if (r && r.p && r.p < NOTES[NT.id].pages.length - 1) NT.p = r.p; go('note'); scrollTo({ top: 0 }); },
  ntGo(el) { NT.p = +el.dataset.p; render(); scrollTo({ top: 0 }); },
  csOpen(el) { NT.id = el.dataset.id; NT.s = NOTES[NT.id].s; go('cheatsheet'); scrollTo({ top: 0 }); },
  csPrint() { document.documentElement.classList.add('cs-printing'); setTimeout(() => { print(); document.documentElement.classList.remove('cs-printing'); }, 50); },
  async csSave() {
    const n = NOTES[NT.id], name = `Archeron cheat sheet - ${n.t}.png`;
    try {
      const bl = await csPicture(), f = new File([bl], name, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer: coarse)').matches) { await navigator.share({ files: [f], title: n.t }); return; }
      const a = h('a', { href: URL.createObjectURL(bl), download: name }); document.body.append(a); a.click(); a.remove(); toast('Saved to your downloads');
    } catch (e) { if (e && e.name === 'AbortError') return; toast('This browser cannot make the picture, so here is Print instead: choose Save as PDF'); ACT.csPrint(); }
  },
  ktOpen(el) { KT.s = el.dataset.s || NT.s || 'biology'; KT.q = el.dataset.q || ''; KT.topic = ''; glClose(); go('terms'); scrollTo({ top: 0 }); },
  ktSubj(el) { KT.s = el.dataset.s; KT.topic = ''; render(); },
  ktHide() { KT.hide = !KT.hide; KT.open = {}; render(); },
  ktReveal(el) { KT.open[el.dataset.k] = 1; render(); },
  ktJump(el, e) { if (e) e.preventDefault(); document.getElementById('kt-' + el.dataset.c)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});
document.addEventListener('input', e => { if (e.target.id === 'ktq') { KT.q = e.target.value; const pos = e.target.selectionStart; render(); const i = document.getElementById('ktq'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) {} } } });
document.addEventListener('change', e => { if (e.target.id === 'ktt') { KT.topic = e.target.value; render(); } });
document.addEventListener('keydown', e => {
  if (TAB !== 'note' || e.ctrlKey || e.metaKey || e.altKey || (e.target.matches && e.target.matches('input, textarea, select'))) return;
  const n = NOTES[NT.id]; if (!n) return;
  if (e.key === 'ArrowRight' && NT.p < n.pages.length - 1) { NT.p++; render(); scrollTo({ top: 0 }); }
  if (e.key === 'ArrowLeft' && NT.p > 0) { NT.p--; render(); scrollTo({ top: 0 }); }
});
Object.assign(VIEWS, { notes: vNotes, note: vNote, terms: vTerms, cheatsheet: vSheetPoster });
Object.assign(PARENT, { notes: 'learn', note: 'learn', terms: 'learn', cheatsheet: 'learn' });
if (typeof BACKS !== 'undefined') Object.assign(BACKS, { notes: 'Notes' });
/* the way in: a card at the top of Learn */
{
  const lv = VIEWS.learn;
  if (lv) VIEWS.learn = function () {
    const out = lv.apply(this, arguments); if (!out || !out.querySelector || !NOTE_ORDER.length) return out;
    const ids = profileNotes().flatMap(([s]) => ntSubj(s));
    if (!ids.length) return out;
    const n = ids.length, figs = [...new Set(ids.flatMap(id => noteFigs(NOTES[id])))].filter(f => typeof DIAG !== 'undefined' && DIAG[f]).slice(0, 3);
    const art = h('div', { class: 'nt-promo-art', 'aria-hidden': 'true' }); art.innerHTML = figs.map(f => `<div>${DIAG[f]()}</div>`).join('');
    const box = h('section', { class: 'card nt-promo' }, art, h('div', null, h('p', { class: 'eyebrow' }, 'Notes'), h('h2', null, 'Notes, cheat sheets and key terms'),
      h('p', { class: 'muted' }, `${n} topics across your subjects, with diagrams and a one-page cheat sheet each.`),
      h('div', { class: 'row' }, B([ntMark('book'), 'Open notes'], 'go', 'primary', { 'data-tab': 'notes' }), B('Key terms', 'ktOpen', 'ghost', { 'data-s': NOTES[ids[0]].s }))));
    const first = out.querySelector('.card, section'); if (first && first.parentNode) first.parentNode.insertBefore(box, first.nextSibling); else out.append(box);
    return out;
  };
}
/* small hand-drawn marks for the Notes buttons, their own rather than the app's icon set */
function ntMark(k) {
  const P = { book: '<path d="M3 5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5v13c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z M12 5.5v13"/>',
    scroll: '<path d="M5 3.5h11l3 3v14H5z M8.5 9h7 M8.5 12.5h7 M8.5 16h4"/>',
    target: '<path d="M4.5 12.5l4.5 4.5 10.5-11"/>', back: '<path d="M15 5l-7 7 7 7"/>' };
  const s = h('span', { class: 'nt-mk', 'aria-hidden': 'true' });
  s.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${P[k] || ''}</svg>`;
  return s;
}
