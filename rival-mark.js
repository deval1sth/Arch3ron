/* Mark Onur's paper: Onur sits the Maths or Science paper you have just finished in PPP mode, and you mark his script with a
   red pen. Then the real marks are shown. app.js (paperKeep) leaves the newest finished paper in 'archeron-rival-paper' on this
   device; your marking is kept in 'archeron-rival'. His script is built from the paper's own mark scheme in a few fixed ways, so
   the real mark is known, not guessed: every line right; right answer with no working; a slip in the last line; stopping early;
   the wrong operation; a statement the wrong way round; a point missing; blank. Parts whose mark needs judgement (levels
   questions, reasons, "at least 3 correct") are left out. */
(() => {
  'use strict';
  const PAPER = 'archeron-rival-paper', STORE = 'archeron-rival', PER = 8;
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const json = k => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; } catch (e) { return null; } };
  const num = s => parseFloat(String(s).replace(/−/g, '-').replace(/,(?=\d{3})/g, ''));
  const NUM = /[−-]?\d[\d,]*(?:\.\d+)?/;

  /* a mark-scheme line as somebody would write it in an answer: no codes, no examiner's notes, the first of any alternatives */
  function clean(line, sum) { /* sum: a calculation, where anything after "or" is another way of doing it */
    let s = String(line);
    for (let i = 0; i < 3; i++) s = s.replace(/^\s*(?:[MPABC]\d\b|\(\d\)|(?:Method|Answer|Equation|Step)s?:)\s*/, '');
    return s.replace(/\(=\s*([^)]*)\)/g, '= $1').replace(/\ba\s+\([^()]*\)\s+(?=[aeio])/g, 'an ').replace(/\ban\s+\([^()]*\)\s+(?=[^aeiou])/g, 'a ').replace(/\btheir\s+/g, '').replace(/\s+\((?=[^()]*[A-Za-z]{2,})[^()]*\)/g, '').split(sum ? /,?\s+or\s+|;\s|\s\/\s/ : /,\s+or\s+|\s\/\s/)[0].replace(/^\s*and\s+/, '').replace(/\s+/g, ' ').replace(/[\s.,:]+$/, '').trim();
  }
  const JUDGE = /\bone of\b|a second|different|at least|all correct|no working|on its own|conclusion|\breason|\bany\b|award|allow|accept|complete method|counting|\bseen\b|scores?\b|correct|marks?\b|\beg\b|e\.g\.|such as|for each|supported|compar|sensible|suitable|similar|written as|all three|\bmethod\b/i;
  const LEAN = /^\s*(?:\(\d\)\s*|[MPABC]\d\s*)?(?:so|because|and|this|which|therefore|then)\b/i; /* a point that only makes sense after the one before it */
  const isSum = s => /\d/.test(s) && /[×÷+−=√²³]/.test(s) && (s.match(/[A-Za-z]{3,}/g) || []).length <= 5;
  /* the opposite word: swapping exactly one makes a right statement contradict the scheme */
  const FLIP = [['increases', 'decreases'], ['increase', 'decrease'], ['increased', 'decreased'], ['higher', 'lower'], ['more', 'less'], ['faster', 'slower'], ['larger', 'smaller'], ['bigger', 'smaller'], ['longer', 'shorter'], ['stronger', 'weaker'], ['hotter', 'colder'], ['gains', 'loses'], ['gain', 'lose'],
    ['positive', 'negative'], ['endothermic', 'exothermic'], ['acidic', 'alkaline'], ['attract', 'repel'], ['absorbed', 'released'], ['oxidised', 'reduced'], ['anode', 'cathode'], ['parallel', 'series'], ['aerobic', 'anaerobic'], ['arteries', 'veins'], ['soluble', 'insoluble']];
  function flip(s) {
    if (/[,:;]|\band\b/.test(s)) return null; /* the rest of the line could still earn the mark by itself */
    if (/\b(to get|more of|or|no|not|never|than one|more or less|one or more|opposite|both|same)\b/i.test(s)) return null;
    let best = null;
    for (const [a, b] of FLIP) for (const [x, y] of [[a, b], [b, a]]) { const m = new RegExp(`\\b${x}\\b`, 'i').exec(s); if (m && (!best || m.index < best.i)) best = { i: m.index, x: m[0], y: m[0][0] === m[0][0].toUpperCase() ? y[0].toUpperCase() + y.slice(1) : y }; }
    return best && s.slice(0, best.i) + best.y + s.slice(best.i + best.x.length);
  }
  const k0 = L => /\d/.test(L[L.length - 1]) && L.slice(0, -1).some(s => /\d.*[→=÷×].*\d/.test(s)); /* working that ends in a number, e.g. half-lives counted down */
  /* what kind of part it is, or null when a fair mark would need judgement */
  function kind(q) {
    if (!q || q.skip || !(q.m > 0) || /\bshow that\b|\bprove\b/i.test(q.t)) return null;
    const list = Array.isArray(q.s) ? q.s : q.s && Array.isArray(q.s.any) ? q.s.any : null; if (!list || !list.length) return null;
    const m = Array.isArray(q.s) ? list.length : q.s.max; if (m !== q.m) return null;
    const L = list.map(s => clean(s, !!q.a)); if (L.some(s => !s || s.length > 130)) return null;
    if (q.a) {
      if (!Array.isArray(q.s)) return null;
      const show = String(q.a.show || ''), v = num((NUM.exec(show) || [])[0]);
      if (!(Math.abs(v - q.a.v) < 1e-9)) return null;
      if (!(L[m - 1].match(new RegExp(NUM, 'g')) || []).some(x => Math.abs(num(x) - v) < 1e-9 || Math.abs(Math.abs(num(x)) - Math.abs(v)) < 1e-9)) return null;
      const M = L.slice(0, -1), gives = M.some(s => (s.match(new RegExp(NUM, 'g')) || []).some(x => Math.abs(num(x) - v) < 1e-9 && s.lastIndexOf('=') >= 0 && s.lastIndexOf(x) > s.lastIndexOf('=')));
      return { t: 'calc', m, L: M, show: (q.a.pre && !show.startsWith(q.a.pre) ? q.a.pre : '') + show, lines: M.every((s, i) => isSum(s) && !JUDGE.test(q.s[i])) && !gives };
    }
    if (m > 1 && (list.some(s => /^\s*[MPABC]\d\b/.test(s)) || /\b(?:calculate|work out|determine|solve|estimate|find)\b/i.test(q.t))) return null; /* a chain of working: the last line right earns the earlier marks too */
    if (m > 1 && k0(L)) return null;
    if (list.some(s => JUDGE.test(s)) || L.some(s => !/[A-Za-z0-9]/.test(s))) return null;
    if (new Set(L).size !== L.length) return null;
    return { t: Array.isArray(q.s) ? 'points' : 'any', m, L, lean: list.map(s => LEAN.test(s)) };
  }
  /* a believable wrong value: two digits swapped, one digit out, or ten times out */
  function wrongShow(k, a, r, seen) { /* seen: every number in the scheme; one of those could still earn a mark */
    const raw = NUM.exec(k.show)[0], s = raw.replace(/,/g, ''), dp = (s.split('.')[1] || '').length, v = num(s), out = [];
    for (let i = 0; i < s.length - 1; i++) if (/\d/.test(s[i]) && /\d/.test(s[i + 1]) && s[i] !== s[i + 1] && !(s[i + 1] === '0' && (i === 0 || /[−-]/.test(s[i - 1])))) out.push(num(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2)));
    const u = Math.pow(10, -dp); out.push(v + u, v - u, v + 2 * u, v * 10);
    const far = out.filter(x => Number.isFinite(x) && !seen.some(y => Math.abs(Math.abs(y) - Math.abs(x)) < 1e-9) && Math.abs(x - v) > Math.max(1e-9, (a.tol || 0) * 1.5, Math.abs(v) * (a.rel || 0) * 1.5, Math.abs(v) * .006) && Math.abs(x) > 1e-9 && Math.sign(x) === Math.sign(v || 1));
    if (!far.length) return null; const w = far[Math.floor(r() * far.length)];
    return k.show.replace(raw, (w < 0 ? '−' : '') + Math.abs(w).toFixed(w === v * 10 && !k.show.includes('£') ? Math.max(0, dp - 1) : dp));
  }
  /* Onur's answer to one part: ink = the lines he wrote, real = the mark, why = where it comes from */
  function answer(q, acc, r) {
    const k = kind(q); if (!k) return null;
    const m = k.m, p = Math.max(.2, Math.min(.95, acc - .05 * (m - 2) + (r() - .5) * .1)), blank = { ink: [], real: 0, why: 'Left blank, so there is nothing to mark.' };
    if (k.t === 'calc') {
      const own = !/show (?:your|all|that)|must show|explain|give (?:a|your) reason/i.test(q.t), all = { ink: [...(k.lines ? k.L : []), k.show], real: m, why: m === 1 ? 'Right.' : k.lines ? 'Every line matches the scheme.' : 'The right answer with no working still gets every mark, because the question did not ask for working.' };
      if (r() < p) return !k.lines && m > 1 && !own ? null : m > 1 && own && k.lines && r() < .22 ? { ink: [k.show], real: m, why: 'The right answer with no working still gets every mark, because the question did not ask for working.' } : all;
      const bad = wrongShow(k, q.a, r, q.s.flatMap(s => (String(s).match(new RegExp(NUM, 'g')) || []).map(num))), ways = [[1, () => blank]];
      if (bad) ways.push([m === 1 ? 5 : 1, () => ({ ink: [bad], real: 0, why: m === 1 ? `The answer is ${k.show}.` : `The answer is ${k.show}. A wrong answer with no working has nothing to give marks for.` })]);
      if (k.lines && m > 1) {
        if (bad) ways.push([5, () => ({ ink: [...k.L, bad], real: m - 1, why: `The method is all there, so it keeps ${m - 1} mark${m > 2 ? 's' : ''}. The answer should be ${k.show}, so the last mark goes.` })]);
        ways.push([3, () => { const j = 1 + Math.floor(r() * (m - 1)); return { ink: k.L.slice(0, j), real: j, why: `He stops early. ${j === 1 ? 'The one line he wrote is' : `The ${j} lines he wrote are`} on the scheme, and nothing after ${j === 1 ? 'it' : 'them'} is there.` }; }]);
        const op = /^(£?)(\d+(?:\.\d+)?) ([×÷]) (£?)(\d+(?:\.\d+)?)(?: = .*)?$/.exec(k.L[0]);
        if (op) { const x = +op[2], y = +op[5], w = op[3] === '×' ? x / y : x * y, o = op[3] === '×' ? '÷' : '×', ws = String(Number(w.toPrecision(4)));
          const near = [q.a.v, ...k.L.flatMap(s => (s.match(new RegExp(NUM, 'g')) || []).map(num))].some(z => Math.abs(z - w) <= Math.abs(z) * .02);
          if (!near) ways.push([2, () => ({ ink: [`${op[1]}${op[2]} ${o} ${op[4]}${op[5]} = ${ws}`, ws], real: 0, why: `The first step should be ${op[2]} ${op[3]} ${op[5]}. Doing the opposite is a wrong method, so it scores nothing.` })]); }
      }
      let t = r() * ways.reduce((s, w) => s + w[0], 0); for (const [w, f] of ways) if ((t -= w) <= 0) return f(); return blank;
    }
    const idx = k.L.map((_, i) => i); if (k.t === 'any') { for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } idx.length = m; idx.sort((a, b) => a - b); }
    const ink = [], why = [], had = {}; let real = 0;
    for (const i of idx) {
      const hangs = k.t === 'points' && k.lean[i] && !had[i - 1]; /* "because..." after a missing or wrong first point would be a judgement, so he leaves it out too */
      if (r() < p && !hangs) { ink.push(k.L[i]); had[i] = 1; real++; continue; }
      const f = !hangs && (k.t === 'any' || i === m - 1) && r() < .75 ? flip(k.L[i]) : null;
      if (f) { ink.push(f); why.push(`“${f}” is the wrong way round. The scheme says “${k.L[i]}”.`); } else why.push(k.t === 'any' ? 'He gives one point fewer than the question asks for.' : `He never says “${k.L[i]}”.`);
    }
    if (!ink.length) return blank;
    return { ink, real, why: why.length ? why.join(' ') : m === 1 ? 'Right.' : 'Every point is on the scheme.' };
  }
  const script = (paper, acc) => (Array.isArray(paper.qs) ? paper.qs : []).map((q, i) => { const a = answer(q, acc, rng(hash(`${paper.id}|${i}|onur`))); return a && { i, q, ...a }; }).filter(Boolean);

  /* every mark in range, and the ink agrees with it: the right answer never sits in an answer that lost its last mark */
  function selfTest(paper) {
    return [.45, .6, .75, .9].flatMap(a => script(paper, a)).filter(x => { const v = x.q.a && x.ink.length && !/[×÷+√∛²³]/.test(x.ink[x.ink.length - 1].replace(/^×|[cm]?m[²³]|s²/g, '')) ? num((NUM.exec(x.ink[x.ink.length - 1]) || [])[0]) : null, right = v != null && Math.abs(v - x.q.a.v) < 1e-9;
      return !(x.real >= 0 && x.real <= x.q.m) || x.ink.some(s => !s || /undefined|NaN/.test(s)) || (x.q.a && x.real === x.q.m) && !right || (x.q.a && x.real < x.q.m) && right; });
  }

  const readPen = id => { const s = json(STORE) || {}, r = s.redpen; return r && r.id === id && [r.g, r.s, r.own, r.open].every(x => x && typeof x === 'object') ? r : null; };
  const savePen = r => { const s = json(STORE) || {}; s.redpen = r; try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) {} };
  let shown = '', was = null;
  function mount(el, cfg) {
    if (!el) return;
    let raw = ''; try { raw = cfg.key + '|' + localStorage.getItem(PAPER); } catch (e) {} if (raw === was && el.firstChild) return; was = raw; /* rival.js calls this every second */
    const paper = json(PAPER), mine = paper && Array.isArray(paper.qs) && paper.key === cfg.key ? paper : null, sig = mine ? mine.id : 'none';
    if (shown === sig && el.firstChild) return; shown = sig;
    if (!mine) { el.innerHTML = `<h2>Mark Onur's paper</h2><p class="sub">Finish a Maths or Science paper in PPP mode on this device. Onur sits the same one, and his script lands here for you to mark.</p>`; return; }
    const R = readPen(mine.id) || { id: mine.id, acc: Math.max(.45, Math.min(.9, cfg.acc())), pg: 0, g: {}, s: {}, own: {}, open: {} };
    const parts = script(mine, R.acc), pages = Math.ceil(parts.length / PER);
    if (!parts.length) { el.innerHTML = `<h2>Mark Onur's paper</h2><p class="sub">That paper has no parts with one certain mark. The next one will show here.</p>`; return; }
    const paint = focus => {
      R.pg = Math.max(0, Math.min(pages - 1, R.pg)); const list = parts.slice(R.pg * PER, R.pg * PER + PER), open = !!R.open[R.pg], done = list.filter(x => R.g[x.i] != null);
      const part = x => {
        const m = x.q.m, g = R.g[x.i], sch = Array.isArray(x.q.s) ? x.q.s : x.q.s.any, same = g === x.real;
        return `<article class="rm-q"><div class="rm-top"><div class="rm-print"><b>${esc(x.q.n || x.i + 1)}</b><div><p>${esc(x.q.t)}</p>${x.q.pic ? `<div class="rm-pic">${x.q.pic}</div>` : ''}</div></div>
          <div class="rm-ms"><h3>Mark scheme <small>${m} mark${m > 1 ? 's' : ''}${Array.isArray(x.q.s) ? '' : `, any ${m}`}</small></h3><ul>${sch.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div></div>
          <div class="rm-ink">${x.ink.length ? x.ink.map((s, l) => { const st = R.s[`${x.i}.${l}`] || 0; return `<button type="button" class="rm-l" data-l="${x.i}.${l}" ${open ? 'disabled' : ''} aria-label="${esc(s)}: ${st > 0 ? 'ticked' : st < 0 ? 'crossed' : 'not marked'}"><span>${esc(s)}</span>${st ? `<svg class="rm-st" viewBox="0 0 30 26" aria-hidden="true"><path d="${st > 0 ? 'M4 14L11 22L27 3' : 'M6 4L24 22M24 4L6 22'}"/></svg>` : ''}</button>`; }).join('') : '<p class="rm-blank">He left this one blank.</p>'}</div>
          <div class="rm-foot"><span id="rm-m${x.i}">Your mark</span><div class="rm-mk" role="group" aria-labelledby="rm-m${x.i}">${Array.from({ length: m + 1 }, (_, v) => `<button type="button" data-g="${x.i}.${v}" aria-pressed="${g === v}" ${open ? 'disabled' : ''}>${v}</button>`).join('')}</div>
          ${open ? `<p class="rm-real ${g == null ? '' : same ? 'same' : 'diff'}"><b>Real mark ${x.real}/${m}</b>${g == null ? ', you did not mark this one.' : same ? ', the same as yours.' : `, you gave ${g}.`} ${esc(x.why)}</p>` : ''}</div></article>`;
      };
      const real = done.reduce((a, x) => a + x.real, 0), gave = done.reduce((a, x) => a + R.g[x.i], 0), max = done.reduce((a, x) => a + x.q.m, 0), agree = done.filter(x => R.g[x.i] === x.real).length, hi = done.filter(x => R.g[x.i] > x.real).length, lo = done.length - agree - hi;
      const you = done.length && done.every(x => Number.isFinite(x.q.g)) ? done.reduce((a, x) => a + x.q.g, 0) : null;
      el.innerHTML = `<h2>Mark Onur's paper <small>${esc(mine.name)}</small></h2>
        <p class="sub">Onur sat the paper you finished. Press a line to tick it, press again to cross it, then set the mark. Only the parts with one certain mark are here, so ${parts.length} of the ${mine.qs.length}.</p>
        <div class="rm-sheet" tabindex="-1"><header><b>Onur</b><span>Page ${R.pg + 1} of ${pages}</span></header>${list.map(part).join('')}</div>
        ${open ? `<div class="rm-sum" role="status"><p><b>You matched the real mark on ${agree} of ${done.length} parts.</b>${hi ? ` Too generous on ${hi}.` : ''}${lo ? ` Too strict on ${lo}.` : ''}</p><p>Onur scored ${real}/${max} on this page. You gave him ${gave}.${you == null ? '' : ` On the same parts, you scored ${you}.`}</p></div>` : ''}
        <div class="rm-go">${R.pg ? '<button type="button" class="rm-b" data-p="-1">Last page</button>' : ''}${open ? (R.pg < pages - 1 ? '<button type="button" class="rm-b main" data-p="1">Next page</button>' : '') : `<button type="button" class="rm-b main" data-p="0" ${done.length ? '' : 'disabled'}>Show the real marks</button>`}</div>
        ${open || done.length ? '' : '<p class="sub">Mark at least one part to see the real marks.</p>'}`;
      if (focus) { const t = el.querySelector(focus); (t && !t.disabled ? t : el.querySelector('.rm-sheet')).focus({ preventScroll: true }); }
    };
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; let f = '';
      if (d.l) { const [i, l] = d.l.split('.').map(Number), x = parts.find(y => y.i === i), st = R.s[d.l] || 0; R.s[d.l] = st === 0 ? 1 : st > 0 ? -1 : 0;
        if (!R.own[i]) { const t = x.ink.map((_, n) => R.s[`${i}.${n}`] || 0); if (t.some(Boolean)) R.g[i] = Math.min(x.q.m, t.filter(v => v > 0).length); else delete R.g[i]; } f = `[data-l="${d.l}"]`; }
      else if (d.g) { const [i, v] = d.g.split('.').map(Number); R.g[i] = v; R.own[i] = 1; f = `[data-g="${d.g}"]`; }
      else if (d.p === '0') { R.open[R.pg] = 1; f = '.rm-b.main'; } else if (d.p) { R.pg += +d.p; f = '.rm-b.main'; } else return;
      savePen(R); paint(f);
      if (d.p === '0') el.querySelector('.rm-sum')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); else if (d.p) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
    paint();
  }
  globalThis.RIVALMARK = Object.freeze({ mount, script, selfTest, answer, kind, clean, flip, rng });
})();
