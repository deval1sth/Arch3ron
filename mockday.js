/* Mock day rehearsal (11.18.33): sit one day of Runo's January 2027 mocks the way it will really run, the same papers in the
   same order, each a timed real-format PPP paper. Between papers you mark the one you just sat (the real gap is about an
   hour), then start the next. Timetable from the school's Year 11 PPE spreadsheet (Runo's subjects only). The school calls the
   three science papers Science 1, 2 and 3; they are taken here as Edexcel combined Biology 1, Chemistry 1 (Paper 3) and
   Physics 1 (Paper 5), which is an assumption. The app has no Geography Paper 3, so that slot uses the extra physical practice.
   State: S.tc.reh = { d: day, i: paper reached, pid: the paper started for it, t: when the rehearsal began }. */
const MOCK_TT = [
  ['2027-01-11', [['09:00', 'maths', 0, 'Maths Paper 1 (non-calculator)', 90], ['11:30', 'englit', 0, 'English Literature Paper 1', 105]]],
  ['2027-01-12', [['09:00', 're', 0, 'RE Paper 1', 105], ['11:30', 'business', 0, 'Business Paper 1', 105]]],
  ['2027-01-13', [['11:30', 'geography', 0, 'Geography Paper 1', 90]]],
  ['2027-01-14', [['09:00', 'biology', 0, 'Science Paper 1 (biology)', 70], ['11:30', 'englit', 1, 'English Literature Paper 2', 135]]],
  ['2027-01-15', [['09:00', 'maths', 1, 'Maths Paper 2 (calculator)', 90]]],
  ['2027-01-18', [['09:00', 'chemistry', 0, 'Science Paper 2 (chemistry)', 70], ['11:30', 'englang', 0, 'English Language Paper 1', 105]]],
  ['2027-01-19', [['11:30', 're', 1, 'RE Paper 2', 105]]],
  ['2027-01-20', [['09:00', 'geography', 1, 'Geography Paper 2', 90], ['11:30', 'englang', 1, 'English Language Paper 2', 125]]],
  ['2027-01-21', [['09:00', 'maths', 2, 'Maths Paper 3 (calculator)', 90], ['11:30', 'business', 1, 'Business Paper 2', 105]]],
  ['2027-01-22', [['09:00', 'physics', 0, 'Science Paper 3 (physics)', 70], ['11:30', 'geography', 'g3', 'Geography Paper 3 (the app has no Paper 3: extra physical practice)', 90]]]
];
/* Runo's own Archeron only (their call): shown only on a profile that syncs to Runo's save repository, which only their PC and
   iPad have. Everyone else never sees the tile, the banner or the page. archeron-mdtest is an agents' switch for the local server. */
function mdMine() {
  try { if (localStorage.getItem('archeron-mdtest') === '1') return true; const c = JSON.parse(read(K + '-sync') || 'null'); return !!c && String(c.repo).toLowerCase() === 'deval1sth/archeron-savea'; } catch (_) { return false; }
}
const mdDays = () => { const mine = new Set(mySubjects().map(s => s.id)); return MOCK_TT.map(([d, ps]) => [d, ps.filter(p => mine.has(p[1]))]).filter(([, ps]) => ps.length); };
const mdFmt = d => { const x = parseKey(d); return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][x.getDay()] + ' ' + fmtDate(d); };
const mdHrs = m => (m >= 60 ? Math.floor(m / 60) + 'h' : '') + (m % 60 ? (m >= 60 ? ' ' : '') + (m % 60) + 'm' : '');
const mdEnd = (t, m) => { const [hh, mm] = t.split(':').map(Number), e = hh * 60 + mm + m; return String(Math.floor(e / 60)).padStart(2, '0') + ':' + String(e % 60).padStart(2, '0'); };
function mdState() {
  const R = S.tc.reh; if (!R || typeof R !== 'object' || !MOCK_TT.some(x => x[0] === R.d)) return null;
  /* the paper started for this step is finished (sat and marked) or abandoned: move on to the next one */
  if (R.pid && !(S.exam && S.exam.pid === R.pid)) { R.i++; R.pid = null; save(); }
  return R;
}
function mdPapers(R) { const day = mdDays().find(x => x[0] === R.d); return day ? day[1] : []; }
function mdBanner() {
  if (!mdMine()) return null;
  const R = mdState(); if (!R) return null;
  const ps = mdPapers(R), p = ps[R.i];
  return h('div', { class: 'banner md-banner' }, icon('calendar'), h('div', { class: 'grow' }, h('b', null, `Mock day rehearsal: ${mdFmt(R.d)}`),
    h('p', null, p ? (R.pid ? `${p[3]} is in progress.` : R.i ? `Next: ${p[3]}. In the real mock it starts at ${p[0]}.` : `First: ${p[3]} at ${p[0]}.`) : 'All papers done. That is the whole day.')),
    B(p ? 'Open the day' : 'See the day', 'go', 'ghost sm', { 'data-tab': 'mockday' }));
}
function vMockDay() {
  if (!mdMine()) return VIEWS.mocks();
  const R = mdState(), days = mdDays(), today = dkey();
  const head = subHero('Mocks', 'Mock day rehearsal', 'mocks', 'Sit one day of your mocks the way it will really run: the same papers, in the same order, each timed like the real thing.');
  if (R) {
    const ps = mdPapers(R), p = ps[R.i], prev = ps[R.i - 1];
    const gap = prev && p ? (() => { const [a, b] = [mdEnd(prev[0], prev[4]), p[0]]; return `${a} to ${b}`; })() : '';
    return h('div', { class: 'stack narrow' }, head,
      card(mdFmt(R.d), h('span', { class: 'pill' }, `${Math.min(R.i, ps.length)} of ${ps.length} done`),
        h('ol', { class: 'md-steps' }, ps.map((x, k) => h('li', { class: k < R.i ? 'done' : k === R.i ? 'on' : '' },
          h('b', null, x[3]), h('small', null, `${x[0]} to ${mdEnd(x[0], x[4])} · ${mdHrs(x[4])}${k < R.i ? ' · done' : k === R.i && R.pid ? ' · in progress' : ''}`)))),
        p ? [
          R.pid ? h('p', null, 'This paper is in progress.') : prev ? h('p', null, `${prev[3]} is done and marked. In the real mock the gap is ${gap}: have a drink and something to eat, then start the next paper.`)
            : h('p', null, `Clear the desk, phone in another room, water and a pen ready. The paper is timed like the real one.`),
          h('div', { class: 'row' }, R.pid ? B([icon('play'), 'Carry on'], 'exStart', 'primary grow', { 'data-id': R.pid }) : B([icon('play'), `Start ${p[3].replace(/ \(.*\)$/, '')} · ${mdHrs(p[4])}`], 'mdGo', 'primary grow'), B('Stop the rehearsal', 'mdStop', 'link'))]
          : [h('p', null, 'That is the whole day done, in the real order and timings. Your marks are in Past papers, and anything you dropped is in your fix queue.'), B('Finish', 'mdStop', 'primary')]));
  }
  const next = days.find(([d]) => d >= today);
  return h('div', { class: 'stack narrow' }, head,
    next && h('p', { class: 'muted' }, `Your first real paper: ${mdFmt(next[0])}, ${next[1][0][3]} at ${next[1][0][0]}.`),
    card('Your mock days', h('span', { class: 'muted' }, 'January 2027'),
      h('ul', { class: 'list md-days' }, days.map(([d, ps]) => h('li', { class: d < today ? 'past' : '' },
        h('div', { class: 'grow' }, h('b', null, mdFmt(d)), ps.map(x => h('small', null, `${x[0]} ${x[3]} · ${mdHrs(x[4])}`))),
        B('Rehearse', 'mdDay', 'ghost sm', { 'data-d': d }))))),
    h('p', { class: 'muted xs center' }, 'Science papers are taken as Biology 1, Chemistry 1 and Physics 1. Tell Claude if your school does them differently.'));
}
VIEWS.mockday = vMockDay; PARENT.mockday = 'mocks';
Object.assign(ACT, {
  mdDay(el) {
    if (!mdMine()) return;
    if (S.exam && !sure('You have a paper in progress. Abandon it and start the rehearsal?')) return;
    S.exam = null; S.tc.reh = { d: el.dataset.d, i: 0, pid: null, t: Date.now() }; save(); render(); scrollTo({ top: 0 });
  },
  mdGo() {
    const R = mdState(), p = R && mdPapers(R)[R.i]; if (!p) return;
    if (typeof p[2] === 'string') { if (S.exam && !sure('You have another paper in progress. Abandon it and start this one?')) return; S.exam = null; EXACT.exStart({ dataset: { id: p[2], timed: '1' } }); } else if (pppStart(p[1], p[2]) === false) return;
    if (S.exam) { R.pid = S.exam.pid; save(); }
  },
  mdStop() { delete S.tc.reh; save(); render(); }
});
(() => { /* while a rehearsal is on, Exam practice, PPP mode and the Mocks hub say what comes next */
  for (const v of ['ppp', 'exam', 'mocks']) {
    const f = VIEWS[v]; if (!f) continue;
    VIEWS[v] = function () { const r = f.apply(this, arguments), b = mdBanner(); if (b && r && r.firstChild) r.insertBefore(b, r.children[1] || null); return r; };
  }
})();
/* abandoning the rehearsal's paper is not finishing it: the step stays, so Start offers the same paper again */
(() => {
  const q = ACT.exQuit; if (!q) return;
  ACT.exQuit = function () {
    const R = S.tc.reh, mine = R && R.pid && S.exam && R.pid === S.exam.pid;
    if (mine) R.pid = null; /* before exQuit redraws, or mdState would count the paper as done */
    const r = q.apply(this, arguments);
    if (mine && S.exam) { R.pid = S.exam.pid; save(); } /* not abandoned after all (first tap of sure) */
    return r;
  };
})();
