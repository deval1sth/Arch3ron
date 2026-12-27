/* One-day plan card on Focus (11.24.1): Runo's request, 27 Dec 2026. Maths, Biology and Physics practice without Focus sets,
   in five blocks, each step with a button that opens the mode. Shows only on TP_DAY and only on Runo's profile.
   Ticks are kept in S.tc.tp as { day: { 'block.step': 1 } }. shortcut: one hard-coded day, delete this file or change TP_DAY to reuse it. */
const TP_DAY = '2026-12-27';
const TP_MIX = (t, n) => [`${SUBJ_BY[t].name}: mixed practice`, `${n} questions, then switch`, 'drill', { 'data-track': t }];
const TP_BLOCKS = () => [
  ['Quick start', 'about 15 minutes', [
    ['Biology: top-ups', 'up to 5 goes of 10', 'fcTop', { 'data-track': 'biology' }],
    ['Physics: top-ups', 'up to 5 goes of 10', 'fcTop', { 'data-track': 'physics' }]]],
  ['Maths', 'about 1 hour 45', [
    ['Maths Paper 1', 'about 37 parts, no calculator', 'pppGo', { 'data-track': 'maths', 'data-k': 0 }],
    TP_MIX('maths', 20),
    ['Spot the method', '30 questions', 'go', { 'data-tab': 'spot' }],
    TP_MIX('maths', 20)]],
  ['Biology', 'about 1 hour', [
    TP_MIX('biology', 20),
    ['Biology: put it in order', '15 questions', 'ordDrill', { 'data-track': 'biology' }],
    TP_MIX('biology', 20),
    ['Biology: gap finder', '12 questions', 'gapStart', { 'data-track': 'biology' }],
    TP_MIX('biology', 20),
    ['Biology: exam questions', 'one round, any topic', 'tpExam', { 'data-track': 'biology' }]]],
  ['Physics', 'about 1 hour 45', [
    TP_MIX('physics', 20),
    ['Physics Paper 5', 'about 36 parts', 'pppGo', { 'data-track': 'physics', 'data-k': 0 }],
    TP_MIX('physics', 20),
    ['Physics: exam questions', 'one round, any topic', 'tpExam', { 'data-track': 'physics' }],
    TP_MIX('physics', 15)]],
  ['Bonus, if you still feel fresh', 'about 1 hour 45', [
    ['Biology Paper 1', 'about 36 parts', 'pppGo', { 'data-track': 'biology', 'data-k': 0 }],
    TP_MIX('maths', 20),
    ['Maths: gap finder', '12 questions', 'gapStart', { 'data-track': 'maths' }],
    TP_MIX('maths', 20),
    ['Maths: spooky questions', '8 questions', 'gtSpooky', { 'data-track': 'maths' }]]]
];
const tpDone = () => { const t = S.tc && S.tc.tp && S.tc.tp[TP_DAY]; return t && typeof t === 'object' ? t : {}; };
function tpCard() {
  const D = tpDone(), blocks = TP_BLOCKS(), full = b => blocks[b][2].every((_, i) => D[`${b}.${i}`]), now = blocks.findIndex((_, b) => !full(b));
  return h('section', { class: 'card tp-card' },
    h('div', { class: 'card-h' }, h('h2', null, 'Your plan for today'), h('span', { class: 'muted' }, 'no sets')),
    h('p', { class: 'muted xs' }, 'Go in any order. The end of every block is a good place to stop.'),
    blocks.map(([name, time, steps], b) => acc(`tp-${b}`, h('span', null, h('b', null, name), h('small', { class: 'muted' }, ` · ${full(b) ? 'done ✓' : time}`)),
      h('ul', { class: 'list' }, steps.map(([t, sub, act, data], i) => { const k = `${b}.${i}`, on = !!D[k];
        return h('li', { class: 'xp-row' },
          h('label', { class: 'chk grow' + (on ? ' d' : '') }, h('input', { type: 'checkbox', checked: on, 'data-act': 'tpTick', 'data-k': k }), checkBox(), h('span', null, h('b', null, t), h('small', { class: 'muted' }, sub))),
          B([icon('play'), 'Start'], act, 'ghost sm', Object.assign({ 'aria-label': `Start ${t}` }, data))); })), { open: b === now, cls: '' })));
}
CHG.tpTick = el => { const D = Object.assign({}, tpDone()); if (el.checked) D[el.dataset.k] = 1; else delete D[el.dataset.k]; S.tc.tp = { [TP_DAY]: D }; save(); render(); };
ACT.tpExam = el => { SUBJ_TAB[el.dataset.track] = 'exam'; ACT.subject(el); };
(() => {
  const f = VIEWS.home;
  VIEWS.home = function () {
    const r = f.apply(this, arguments);
    try { if (r && dkey() === TP_DAY && mdMine() && r.matches('.hello-page')) { const top = r.querySelector('.dh-head'); if (top) top.after(tpCard()); else r.prepend(tpCard()); } } catch (e) { console.error(e); }
    return r;
  };
})();

/* Once, on Runo's PC: put right the totals for 27 Dec 2026, counted before 11.24.3 fixed them (paper parts counted twice; papers and
   exam rounds missing from their subject; an unfinished spooky round and Spot the method not counted). Not on a touch device: both
   devices correcting the same day before they sync would add it twice. */
(() => {
  const t = TCD(), d = S.days[TP_DAY];
  if (t.c27 || !d || !(d.qa > 0) || !mdMine() || matchMedia('(pointer: coarse)').matches || normSkipped.length) return;
  const seen = [], dbl = []; let wait = [0, 0]; d.t = d.t || {};
  const add = (sub, n) => { if (SUBJ_BY[sub]) d.t[sub] = (d.t[sub] || 0) + n; };
  for (const line of tcArr('rlog')) {
    const f = String(line).split(','); if (+f[1] !== dayNum(TP_DAY)) continue;
    if (f[0].startsWith('p:xq:')) add(f[0].split(':')[2], 1);
    else if (f[0].startsWith('p:')) { const id = f[0].split(':')[1]; if (!seen.includes(id)) { seen.push(id); dbl.push(wait); wait = [0, 0]; } }
    else if (!/^[cl]:/.test(f[0]) && !f[3] && !f[6]) { wait[0]++; wait[1] += +f[2]; } /* logged while a paper was being marked, just before the paper's own lines */
  }
  const papers = S.scores.filter(s => s.date === TP_DAY && s.qa > 0 && !s.tk && /^PPP /.test(s.paper));
  if (papers.length === seen.length) papers.forEach((s, i) => {
    s.tk = (LEARN.SUBJECTS.find(x => s.paper.startsWith(`PPP ${x.name} `)) || {}).id || '';
    add(s.tk, s.qa); countDay(s.tk, -dbl[i][0], -dbl[i][1], TP_DAY);
  });
  if (!tcArr('gt').some(g => g.d === TP_DAY)) for (const [k, v] of Object.entries(tcObj('xq'))) if (k.startsWith('gt:') && v[2] === TP_DAY) countDay('maths', 1, v[0] >= v[1] ? 1 : 0, TP_DAY);
  if (tpDone()['1.2']) countDay('maths', 30, 27, TP_DAY); /* the ticked step: 30 questions, at the 43 right out of 48 saved in S.tc.spot */
  t.c27 = 1; save();
})();
