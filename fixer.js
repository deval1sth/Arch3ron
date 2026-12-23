/* Archeron · Fix by broken step (11.22, Runo's request, 23 Dec 2026). A Maths or Science calculation in Fix is asked cold, with
   no topic name. Get it wrong and the same question opens one line at a time: the first line that fails is the broken step.
   Only that step is explained and practised twice, then a full question again. The rules for moving on (S.queue) are fixStep
   and fxStart in app.js; this file is the screens. The lines come from the question's own worked steps, so nothing here can
   disagree with the method shown everywhere else. */
'use strict';
const FIXER = (() => {
  const SUB = { maths: 'Maths', biology: 'Biology', chemistry: 'Chemistry', physics: 'Physics' };
  const entry = id => fxRoute(id) ? S.queue.find(x => x.id === id) || null : null;
  const inFix = () => !!DR && DR.ctx === 'learn' && (DR.track === 'fix' || DR.track === 'fixday' || !!DR.topic);

  /* ---------- reading values: a worked line's result, and what was typed ---------- */
  const NUM = /^([+−-]?)[£×]?\s*([+−-]?)(\d[\d,]*(?:\.\d+)?|\.\d+)(…)?(?:\/(\d+))?\s*(%|°|[a-zA-ZΩ³²°µ/][a-zA-ZΩ³²°µ/ ]*)?$/;
  function value(s) {
    s = s.trim(); const m = NUM.exec(s); if (!m) return null;
    if (m[6] && /^[a-z][²³]?$/.test(m[6]) && !/\s/.test(s) && !/[gms]/.test(m[6])) return null; /* 7x is algebra, 7 m is a length */
    const v = +m[3].replace(/,/g, '') / (m[5] ? +m[5] : 1) * (m[1] && m[1] !== '+' || m[2] && m[2] !== '+' ? -1 : 1);
    return Number.isFinite(v) ? { v, dp: (m[3].split('.')[1] || '').length, cut: !!m[4], frac: !!m[5] } : null;
  }
  /* one-letter algebra like 77x − 209, compared by its value at three points, so 5 + 2x and 2x + 5 both count */
  function algebra(s) {
    const t = s.replace(/[−–]/g, '-').replace(/\s/g, '').replace(/\^2/g, '²').replace(/\^3/g, '³'), L = [...new Set(t.match(/[a-z]/g) || [])];
    if (L.length !== 1 || !/^[\da-z.+\-()²³]+$/.test(t) || /[a-z]{2}/.test(t)) return null;
    const js = t.replace(/[a-z]/g, 'x').replace(/(\d|\)|x|²|³)(?=[x(])/g, '$1*').replace(/²/g, '**2').replace(/³/g, '**3');
    try { const f = Function('x', '"use strict";return (' + js + ')'), v = [1.7, -2.3, 5.1].map(f); return v.every(Number.isFinite) ? { alg: v, l: L[0] } : null; } catch (_) { return null; }
  }
  const sum = s => /[×÷√^²³]|\d[%°]?\s*[+−-]\s*[\d(£]|\)\s*[+−×÷-]|\d\)/.test(s) && /\d/.test(s); /* a sum with numbers in it: seeing it gives the method away */

  /* the worked steps as lines: { full, note, shown: what to show before the blank, help: the sum with the answer hidden, ans: [values] or null, key } */
  function lines(q) {
    const raw = [];
    for (const s of arr(q && q.steps)) {
      if (/^(Calculator check|Check |Answer:|Estimate:)/.test(s)) continue;
      if (/^= /.test(s) && raw.length) raw[raw.length - 1] += ' ' + s; /* "Area = π × r²" then "= π × 7²" is one line */
      else raw.push(...s.split(/\s{3}and\s{3}|, so (?=[^,]* = )/));
    }
    const out = [];
    for (const full0 of raw) {
      let full = full0.trim(), note = '';
      const nt = / \(([^()]*(?:[a-z]{3}|d\.p|s\.f)[^()]*)\)$/.exec(full); if (nt && !/ over /.test(nt[1])) { note = nt[1]; full = full.slice(0, nt.index); }
      const i = full.indexOf(': '), label = i > 0 && i < 80 ? full.slice(0, i) : '', segs = (label ? full.slice(i + 2) : full).split(' = ');
      const last = segs[segs.length - 1], v = value(last) || (segs.length > 1 && algebra(last));
      const typed = v && (segs.length > 1 || label && !/[=≤<>]/.test(last));
      const show0 = segs.length > 1 && !sum(segs[0]) ? segs[0] + ' = ' : '';
      const line = { full, note, ans: null, shown: '', help: '', key: (label || show0 || full).replace(/[−-]?[\d.,]+/g, '#') };
      if (typed) {
        line.ans = segs.slice(segs.length > 1 ? 1 : 0).map(x => value(x) || algebra(x)).filter(Boolean); /* 82.5% and 0.825 are the same line */
        const sums = segs.slice(0, -1).filter((x, k) => !k || !value(x)).join(' = ') + ' = ', tag = label ? label + ': ' : '';
        line.shown = tag + (show0 || (label ? '' : segs[0] + ' = '));
        if (segs.length > 1 && tag + sums !== line.shown) line.help = tag + sums;
      } else if (full === String(q.show) || out.length && full.endsWith(' = ' + q.show) && out[out.length - 1].full.endsWith(full)) continue; /* the answer said again */
      out.push(line);
    }
    return out;
  }
  const canWalk = q => !!q && !['mcq', 'def', 'word', 'order', 'match'].includes(q.kind) && lines(q).some(l => l.ans);
  /* null: not readable. A typed value may be rounded where the line is not, or fuller than a rounded line */
  function right(line, raw, q, isLast) {
    const t = String(raw).trim().replace(/^[a-zA-Z] ?= ?/, '').replace(/\s*\/\s*/g, '/'); if (!t) return null;
    const a = value(t), g = a ? null : algebra(t); if (!a && !g) return null;
    for (const v of line.ans) {
      if (v.alg ? g && g.alg.every((y, i) => Math.abs(y - v.alg[i]) < 1e-6) : a && (Math.abs(a.v - v.v) <= 1e-9 * Math.max(1, Math.abs(v.v)) || !a.frac && a.dp > 0 && v.cut && Math.abs(a.v - v.v) <= .5 * 10 ** -a.dp + 1e-9 || v.dp > 0 && a.dp > v.dp && Math.abs(a.v - v.v) <= .5 * 10 ** -v.dp + 1e-9)) return true;
    }
    if (isLast) { const r = LEARN.check(q, t); if (r.valid && r.ok) return true; }
    return false;
  }

  /* ---------- the walk ---------- */
  const W = () => DR && DR.fx;
  function start(q, cold) { DR.fx = { q, L: lines(q), i: 0, cold, st: 'line', tries: 0, help: false, msg: '' }; DR.state = 'walk'; DRAFT.fx = ''; }
  const cur = () => { const w = W(); return w.st === 'mini' ? w.m.L[w.m.j] : w.L[w.i]; };
  const show = () => render({ focus: '#fxans, #nextq' });
  function step() { const w = W(); w.i++; w.tries = 0; w.help = false; w.msg = ''; DRAFT.fx = ''; if (w.i >= w.L.length) w.st = 'clear'; show(); }
  function broke() { const w = W(); w.st = 'found'; w.brk = w.i; w.msg = ''; DRAFT.fx = ''; SFX.play('reveal'); show(); }
  /* a fresh question whose method has the same step: the line itself, or the first sum after a line that was only words */
  function mini() {
    const w = W(), key = w.L[w.brk].key;
    for (let n = 0; n < 40; n++) {
      const q = LEARN.gen(w.q.id, 3); if (!q || q.q === w.q.q || w.m && q.q === w.m.q.q) continue;
      const L = lines(q), k = L.findIndex(l => l.key === key), j = k < 0 ? -1 : L.findIndex((l, i) => i >= k && l.ans);
      if (j >= 0) return { q, L, j, done: null };
    }
    return null;
  }
  function next() {
    const w = W(); w.n = (w.n || 0) + 1; DRAFT.fx = ''; w.msg = '';
    w.m = w.n <= 2 ? mini() : null; w.st = w.m ? 'mini' : 'ready'; show();
  }

  const kpQ = l => ({ kind: l.ans[0].alg ? 'lin' : l.ans[0].frac ? 'frac' : 'num', v: l.ans[0].l });
  const box = l => [h('div', { class: 'answer fx-ask' }, h('span', { class: 'adorn fx-shown' }, l.shown),
    h('input', { id: 'fxans', 'data-draft': 'fx', value: DRAFT.fx || '', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', maxlength: 40, inputmode: kpMode(kpQ(l), l.ans[0].alg || l.ans[0].frac || l.ans[0].v < 0 ? 'text' : 'decimal'), 'aria-label': l.shown + ' what?' })), keypad(kpQ(l), 'fxans')];
  const lineLi = (l, cls) => h('li', { class: cls || null }, l.full, l.note && h('small', { class: 'muted' }, ` (${l.note})`));
  function panel() {
    const w = W(), q = w.st === 'mini' ? w.m.q : w.q, wrap = (tag, ...kids) => h('section', { class: 'card qcard fx-walk' },
      h('div', { class: 'drill-meta' }, h('span', { class: 'pill' }, LEARN.name(q.id)), h('span', null, tag)), h('p', { class: 'qtext' }, q.q), DEMO.picOf(q) && h('div', { class: 'qpic-w' }, PIC.el(DEMO.picOf(q))), ...kids);
    const msg = w.msg && h('p', { class: 'fx-msg', role: 'status' }, w.msg), full = B([icon('play'), 'Now a full question'], 'fxFull', 'primary grow', { id: 'nextq' }), skip = B('Skip', 'fxSkip', 'link');
    if (w.st === 'line') {
      const l = w.L[w.i], done = w.L.slice(0, w.i);
      return wrap('One line at a time', done.length > 0 && h('ol', { class: 'steps fx-done' }, done.map(x => lineLi(x))),
        l.ans ? [h('p', { class: 'fb-h' }, 'What does this line come to?'), w.help && h('p', { class: 'fx-help' }, l.help, '?'), box(l), msg,
          h('div', { class: 'row' }, B('Check', 'fxCheck', 'primary grow'), B('I\'m stuck here', 'fxStuck', 'ghost'), skip)]
        : [h('p', { class: 'fb-h' }, w.cold ? 'Did you know this part?' : 'Did you do this part?'), h('p', { class: 'fx-line' }, l.full, l.note && h('small', { class: 'muted' }, ` (${l.note})`)),
          h('div', { class: 'row' }, B('Yes', 'fxYes', 'primary grow', { id: 'nextq' }), B('No, that is the bit', 'fxStuck', 'ghost grow'), skip)]);
    }
    if (w.st === 'found') {
      const why = typeof EXPLAIN !== 'undefined' && EXPLAIN[q.id];
      return wrap('Found it', h('p', { class: 'fb-h' }, 'This is the step to fix.'), h('ol', { class: 'steps fx-map' }, w.L.map((l, i) => lineLi(l, i === w.brk ? 'fx-brk' : 'fx-ok'))),
        why && h('p', { class: 'ex3-plain' }, why), h('div', { class: 'row' }, B('Practise just that step', 'fxMini', 'primary grow', { id: 'nextq' }), skip));
    }
    if (w.st === 'mini') {
      const m = w.m, l = m.L[m.j];
      return wrap(`Just that step · ${w.n} of 2`, m.j > 0 && h('ol', { class: 'steps fx-done' }, m.L.slice(0, m.j).map(x => lineLi(x))),
        m.done === null ? [h('p', { class: 'fb-h' }, 'Your turn: only this line.'), box(l), msg, h('div', { class: 'row' }, B('Check', 'fxCheck', 'primary grow'), B('Show me', 'fxStuck', 'ghost'))]
        : h('div', { class: 'fb ' + (m.done ? 'ok' : 'no') }, h('p', { class: 'fb-h' }, m.done && successCheck(), m.done ? 'That is the step.' : 'It goes like this.'), h('p', null, h('b', null, l.full)), B('Continue', 'fxMini', 'primary wide', { id: 'nextq' })));
    }
    return wrap(w.st === 'clear' ? 'Every line done' : 'Step practised', h('p', { class: 'fb-h' }, w.st === 'clear' ? 'You can do every line of this.' : 'Now put it back into a whole question.'),
      h('p', { class: 'muted' }, w.st === 'clear' ? 'So the method is there. Write each line down as you go and try a whole one.' : 'Same kind of question, new numbers, nothing filled in.'), h('div', { class: 'row' }, full, skip));
  }

  Object.assign(ACT, {
    fxStart() { if (DR && DR.q && canWalk(DR.q)) { start(DR.q, false); show(); } },
    fxYes() { if (W() && W().st === 'line') step(); },
    fxStuck() { const w = W(); if (!w) return; if (w.st === 'line') broke(); else if (w.st === 'mini' && w.m.done === null) { w.m.done = false; show(); } },
    fxCheck() {
      const w = W(); if (!w || DR.state !== 'walk' || !['line', 'mini'].includes(w.st)) return;
      const l = cur(), m = w.st === 'mini' ? w.m : null; if (!l.ans || m && m.done !== null) return;
      const L = m ? m.L : w.L, r = right(l, DRAFT.fx || '', m ? m.q : w.q, l === L[L.length - 1]);
      if (r === null) { w.msg = 'Type what the line comes to, like 12 or 3/8.'; return show(); }
      recordStudyActivity(); SFX.play(r ? 'correct' : 'wrong');
      if (m) { m.done = r; DRAFT.fx = ''; return show(); }
      if (r) return w.help ? broke() : step(); /* right only once the sum was shown: setting it up is the broken step */
      if (++w.tries >= 2) return broke();
      w.help = !!l.help; DRAFT.fx = ''; w.msg = l.help ? 'Not that. Here is the sum: work it out.' : 'Not that. Have one more look.'; show();
    },
    fxMini() { if (W() && ['found', 'mini'].includes(W().st)) next(); },
    fxFull() { const w = W(); if (!w) return; const x = entry(w.q.id); if (x && x.st === 1) { x.st = 2; save(); } DR.fx = null; ACT.similar(); },
    fxSkip() { if (!DR) return; DR.fx = null; ACT.next(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'fxans') { e.preventDefault(); if (!e.repeat) ACT.fxCheck(); } });

  /* ---------- in practice ---------- */
  const nq = nextQ;
  nextQ = function (sameTopic) {
    if (DR) DR.fx = null;
    nq(sameTopic);
    const q = DR && DR.q, x = q && DR.state === 'ask' && !q.back && inFix() && entry(q.id);
    if (!x || x.st !== 1) return;
    if (x.how === 'know') { /* never learned: one worked example, then straight into a full question */
      const ex = LEARN.gen(q.id, 2), d = ex && DEMO.build(ex);
      x.how = ''; x.st = 2; save();
      if (d && d.ok) { DR.ex = d; DR.state = 'example'; }
    } else if (canWalk(q)) start(q, true);
    else { x.st = 2; save(); }
  };
  let clock = 0;
  function tick(el, secs) {
    clearInterval(clock);
    const draw = () => { const left = Math.ceil(secs - (Date.now() - (DR.t0 || Date.now()) - (DR.away || 0)) / 1000); el.textContent = left > 0 ? `Aim to finish in ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : 'Finish it anyway'; };
    draw(); clock = setInterval(() => { if (!el.isConnected || !DR || DR.state !== 'ask') return clearInterval(clock); draw(); }, 1000);
  }
  const dp = drillPanel;
  drillPanel = function () {
    if (DR && DR.state === 'walk' && DR.fx) return panel();
    const el = dp.apply(this, arguments), q = DR && DR.q;
    try {
      if (!q && DR && (DR.track === 'fix' || DR.track === 'fixday') && !DR.topic)
        return card(null, null, h('p', { class: 'fb-h' }, 'That is all for Fix today.'), h('p', { class: 'muted' }, 'What you got right comes back as a surprise check on another day.'), B('Done', 'go', 'primary wide', { 'data-tab': 'fix', id: 'nextq' }));
      const x = q && el && el.querySelector && !TEST_CTX.has(DR.ctx) && DR.ctx !== 'lesson' && entry(q.id); if (!x) return el;
      const pill = el.querySelector('.drill-meta .pill');
      if (DR.state === 'ask' && pill) {
        pill.textContent = SUB[LEARN.trackOf(q.id)] || 'Mixed'; /* the exam does not name the topic */
        const side = el.querySelector('.drill-meta > span:last-child'); if (x.how === 'time' && x.st === 2 && side && side !== pill) tick(side, fxSecs(q.id));
      }
      if (DR.state === 'wrong' && canWalk(q)) { /* the answer stays hidden until the broken step is found, or they ask for it */
        const fb = el.querySelector('.fb.no'), slip = fb && fb.querySelector('.slip');
        if (fb && DR.fxShow !== q) fb.replaceChildren(h('p', { class: 'fb-h' }, 'Not quite. Let\'s find the step that broke.', DR.msg && h('span', null, ' ' + DR.msg)), slip || '',
          h('div', { class: 'row' }, B([icon('target'), 'Find the step'], 'fxStart', 'primary grow', { id: 'nextq' }), B('Just show me', 'fxShow', 'ghost')));
      }
    } catch (e) { console.error(e); }
    return el;
  };
  ACT.fxShow = () => { if (DR && DR.q) { DR.fxShow = DR.q; render({ focus: '#nextq' }); } };

  /* every calculation topic, n fresh questions each: each typed line must accept its own result and refuse a different one */
  function selfTest(n = 40) {
    const bad = [], none = []; let asked = 0;
    for (const s of FX_SUBJ) for (const id of SUBJ_BY[s].topics) if (fxRoute(id)) {
      let walk = 0;
      for (let k = 0; k < n; k++) {
        const q = LEARN.gen(id, 3); if (!q || !canWalk(q)) continue; walk++;
        for (const l of lines(q)) if (l.ans) {
          asked++; const res = l.full.split(' = ').pop().split(': ').pop().replace('…', '');
          if (right(l, res, q, false) !== true) bad.push(`${id}: refuses "${res}" in "${l.full}"`);
          if (right(l, '987654.5', q, false) !== false) bad.push(`${id}: accepts anything in "${l.full}"`);
          if (/undefined|NaN/.test(l.shown + l.help)) bad.push(`${id}: ${l.shown}`);
          if (l.help && l.help.split(': ').pop().split(' = ').slice(1, -1).some(x => value(x))) bad.push(`${id}: the sum shows the answer in "${l.help}"`);
          if (!l.shown.trim()) bad.push(`${id}: blank prompt for "${l.full}"`);
        }
      }
      if (walk < n) none.push(`${id} ${walk}/${n}`);
    }
    return { asked, bad: [...new Set(bad)].slice(0, 40), badN: bad.length, none };
  }
  return { lines, canWalk, right, selfTest };
})();
