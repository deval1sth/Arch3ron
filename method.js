/* Spot the method (11.18.43): read a worded maths question and pick the method it needs, before any working. Recognising
   the method is where many Foundation marks go: the maths is often fine once you know what to do. The questions are real
   generated ones from 18 worded topics; the three wrong choices come from the same confusion group (percentages, sharing,
   rates, triangles, shapes, chance), so they are the methods you could actually mix up. After you pick: the right method in
   plain words, and Solve it opens the same question in practice. Mix-ups this session are listed at the bottom. Picks count
   as answers on Stats (11.24.3) but never change a topic's skill or its review dates; they are also kept in
   S.tc.spot[topic] = [times, right] so the usual mix-ups can show first later. */
const SPOT = (() => {
  const M = {
    'pct-of': 'Percentage of an amount',
    'pct-incdec': 'Increase or decrease by a percentage: one multiplier',
    'pct-change': 'Percentage change: change ÷ original × 100',
    'h-revpct': 'Reverse percentage: divide by the multiplier',
    compound: 'Compound interest: multiplier to the power of the years',
    'frac-of': 'Fraction of an amount: ÷ the bottom, × the top',
    'ratio-share': 'Share in a ratio: add the parts, find one part',
    'inv-prop': 'Inverse proportion: the total work stays the same',
    sdt: 'Speed = distance ÷ time',
    pressure: 'Pressure = force ÷ area',
    pythag: "Pythagoras: a² + b² = c²",
    'h-trig': 'Trigonometry: SOH CAH TOA',
    area: 'Area formula for the shape',
    circles: 'Circle: area πr², circumference πd',
    prob: 'Probability: what you want ÷ all outcomes',
    counting: 'Counting: multiply the number of choices',
    'freq-tree': 'Two-way table: fill the gaps from the totals'
  };
  const G = [
    ['pct-change', 'h-revpct', 'compound', 'pct-incdec', 'pct-of'],
    ['frac-of', 'ratio-share', 'inv-prop', 'pct-of'],
    ['sdt', 'pressure', 'inv-prop', 'ratio-share'],
    ['pythag', 'h-trig', 'area'],
    ['area', 'circles', 'pythag'],
    ['prob', 'counting', 'freq-tree', 'frac-of']
  ];
  /* the topics asked about (pct-of and pct-incdec only as wrong choices: their questions name the method) */
  const ASK = Object.keys(M).filter(id => id !== 'pct-of' && id !== 'pct-incdec');
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const live = () => ASK.filter(id => LEARN.TOPIC[id] && !S.hidden[id]);
  const st = { q: null, id: null, opts: [], pick: null, mix: [], last: null };
  function next() {
    const ids = live(); if (!ids.length) { st.q = null; return; }
    const sp = (S.tc.spot = S.tc.spot && typeof S.tc.spot === 'object' ? S.tc.spot : {});
    /* topics you have mixed up come round more often, but never the same one twice in a row */
    const pool = ids.filter(id => id !== st.last).flatMap(id => { const r = sp[id]; return r && r[0] > r[1] ? [id, id, id] : [id]; });
    for (let tries = 0; tries < 6; tries++) {
      const id = pool[Math.floor(Math.random() * pool.length)];
      let q = null; try { q = LEARN.gen(id); } catch (_) { q = null; }
      if (!q || !q.q) continue;
      const wrong = shuf([...new Set(G.filter(g => g.includes(id)).flat())].filter(x => x !== id && M[x] && LEARN.TOPIC[x]));
      for (const x of shuf(Object.keys(M))) if (wrong.length < 3 && x !== id && !wrong.includes(x) && LEARN.TOPIC[x]) wrong.push(x);
      Object.assign(st, { q, id, opts: shuf([id, ...wrong.slice(0, 3)]), pick: null, last: id });
      return;
    }
    st.q = null;
  }
  function pick(id) {
    if (!st.q || st.pick) return;
    st.pick = id; const ok = id === st.id, sp = S.tc.spot = S.tc.spot || {}, r = sp[st.id] = Array.isArray(sp[st.id]) ? sp[st.id] : [0, 0];
    r[0]++; if (ok) r[1]++; else st.mix.unshift([st.id, id]); st.mix = st.mix.slice(0, 6); countDay('maths', 1, ok ? 1 : 0); save();
  }
  function solve() {
    if (!st.q) return; const q = st.q;
    startDrill(LEARN.trackOf(st.id), null, 'learn'); DR.q = q; DR.state = 'ask'; DRAFT.dr = '';
    st.q = null; go('drill'); scrollTo({ top: 0 });
  }
  function view() {
    if (!st.q) next();
    const head = subHero('Learn', 'Spot the method', 'learn', 'Read the question and pick the method it needs. No working yet: just decide what to do.');
    if (!st.q) return h('div', { class: 'stack narrow' }, head, card('Nothing to show', null, h('p', null, 'The topics this uses are hidden in Settings.')));
    const q = st.q, pic = typeof DEMO !== 'undefined' && DEMO.picOf(q), pe = pic && typeof PIC !== 'undefined' ? PIC.el(pic) : null, done = !!st.pick;
    const opt = id => {
      const b = B(M[id], 'spPick', 'spot-opt' + (done ? (id === st.id ? ' ok' : id === st.pick ? ' no' : '') : ''), { 'data-id': id });
      if (done) b.disabled = true; return b;
    };
    const why = done && (typeof EXPLAIN !== 'undefined' && EXPLAIN[st.id] ? EXPLAIN[st.id].split(/(?<=\.)\s/).slice(0, 2).join(' ') : '');
    return h('div', { class: 'stack narrow' }, head,
      h('div', { class: 'card qcard spot' },
        h('p', { class: 'qtext' }, q.q), pe && h('div', { class: 'qpic-w' }, pe),
        h('p', { class: 'muted xs' }, 'Which method does this need?'),
        h('div', { class: 'spot-opts' }, st.opts.map(opt)),
        done && h('div', { class: 'fb ' + (st.pick === st.id ? 'ok' : 'no') },
          h('p', { class: 'fb-h' }, st.pick === st.id ? 'Yes, that is the one.' : `This one needs: ${M[st.id]}.`),
          why && h('p', null, why),
          h('div', { class: 'row' }, B('Next question', 'spNext', 'primary grow'), B([icon('edit'), 'Solve it'], 'spSolve', 'ghost')))),
      st.mix.length ? card('Mixed up this time', null, h('ul', { class: 'list' }, st.mix.map(([a, b]) => h('li', null, h('b', null, LEARN.name(a)), h('small', null, `You picked: ${M[b]}`))))) : null);
  }
  return { next, pick, solve, view, M, G };
})();
VIEWS.spot = () => SPOT.view(); PARENT.spot = 'learn';
Object.assign(ACT, {
  spPick(el) { SPOT.pick(el.dataset.id); render(); },
  spNext() { SPOT.next(); render(); scrollTo({ top: 0 }); },
  spSolve() { SPOT.solve(); }
});
(() => { /* a Spot the method button on Learn, for anyone taking maths */
  const vl = VIEWS.learn;
  VIEWS.learn = function () {
    const r = vl.apply(this, arguments), row = r && r.querySelector && r.querySelector('.tools-row');
    if (row && mySubjects().some(s => s.id === 'maths')) row.append(B([icon('search'), 'Spot the method'], 'go', 'ghost', { 'data-tab': 'spot' }));
    return r;
  };
})();
