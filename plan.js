/* Game plans (11.18.44): a calm one-page plan for each of Runo's mock papers, to read the night before or that morning.
   Pace: three rough checkpoints (a quarter, half and three quarters of the time) with the question you'd be near if marks
   were spread evenly over the real-format PPP paper, and when to stop and check. Watch for: Runo's two biggest reasons for
   lost marks so far (S.why, from marked papers), each with something to do in the exam itself. Kit for the paper.
   Drafted by Codex from a spec, reviewed and tightened by Claude. Runo's own profile only, like the timetable it reads. */
function gpData(track, k, mins) {
  if (typeof k !== 'number') return null;
  try {
    const qs = pppBuild(track, k).qs, marks = qs.map(q => +qMax(q) || 0), total = marks.reduce((a, b) => a + b, 0);
    if (!total || !(mins > 0)) return null;
    const checks = [.25, .5, .75].map(f => { let run = 0, n = marks.length; for (let i = 0; i < marks.length; i++) { run += marks[i]; if (run >= total * f) { n = i + 1; break; } } return { min: Math.round(mins * f), q: n, f }; });
    return { total, qs: qs.length, per: mins / total, checks, checkAt: mins - Math.max(5, Math.round(mins * .1)) };
  } catch (_) { return null; }
}
function gpView() {
  if (!mdMine()) return VIEWS.mocks();
  const G = S.tc.gp, day = G && MOCK_TT.find(x => x[0] === G.d), p = day && day[1][G.i];
  const head = subHero('Mocks', 'Game plan', 'mockday', p ? 'Read it once the night before or that morning. Then put it away and just sit the paper.' : 'Pick a paper for a short plan: pace, what to watch for, and what to bring.');
  if (!p) return h('div', { class: 'stack narrow' }, head,
    MOCK_TT.map(([d, ps]) => card(mdFmt(d), null, h('div', { class: 'gp-list' }, ps.map((x, i) => B(`${x[0]} · ${x[3].replace(/ \(.*\)$/, '')}`, 'gpOpen', 'ghost', { 'data-d': d, 'data-i': i }))))));
  const [start, track, k, label, mins] = p, D = gpData(track, k, mins), at = m => mdEnd(start, m);
  const TIP = {
    know: 'If a question looks unfamiliar, write down anything you do know about it: a formula, a key word, a fact. Part marks add up.',
    misread: 'Underline the command word and the key numbers before you write anything, and read the last line of the question twice.',
    method: 'Before you start a long question, write the method in a few words at the top. If it does not fit the numbers, rethink before you calculate.',
    slip: 'Write every step down, not in your head. In the checking time, redo one calculation per page and check the units.',
    time: 'If a question has you stuck for more than a minute or two, put a mark by it, move on and come back at the end.'
  };
  const lost = Object.entries(S.why || {}).filter(([w, n]) => TIP[w] && n > 0).sort((a, b) => b[1] - a[1]).slice(0, 2);
  const name = w => (WHY.find(x => x[0] === w) || [, w])[1];
  const kit = track === 'maths' ? (k === 0 ? ['Black pens and a pencil', 'Ruler, protractor and compasses', 'No calculator: this one is non-calculator'] : ['Black pens and a pencil', 'Ruler, protractor and compasses', 'Calculator, with a fresh battery'])
    : ['biology', 'chemistry', 'physics'].includes(track) ? ['Black pens and a pencil', 'Ruler', 'Calculator']
      : track === 'geography' ? ['Black pens and a pencil', 'Ruler', 'Calculator (for the skills questions)']
        : ['Two black pens', 'A watch, if the room has no clock in view'];
  const plan = h('div', { class: 'stack gp-plan' },
    card(label.replace(/ \(the app.*\)$/, ''), h('span', { class: 'muted' }, mdFmt(day[0])),
      h('p', null, `${start} to ${mdEnd(start, mins)} · ${mdHrs(mins)}`),
      D ? h('p', { class: 'muted' }, `${D.total} marks: about ${D.per.toFixed(1)} minutes a mark.`) : h('p', { class: 'muted' }, 'The app has no paper in this format, so there is no pace guide for this one.')),
    D && card('Pace', null,
      h('ul', { class: 'list gp-pace' }, D.checks.map(c => h('li', null, h('b', null, at(c.min)), ` (${c.min} minutes in): about ${Math.round(D.total * c.f)} of the ${D.total} marks done`)),
        h('li', null, h('b', null, at(D.checkAt)), ` (${D.checkAt} minutes in): stop starting new questions and check your answers`)),
      h('p', { class: 'muted xs' }, 'Rough guides, not targets: some marks take longer than others.')),
    card('Watch for', lost.length ? h('span', { class: 'muted' }, 'from your marked papers') : null,
      h('ul', { class: 'list' }, lost.length ? lost.map(([w]) => h('li', null, h('span', null, h('b', null, name(w) + '. '), TIP[w])))
        : [h('li', null, 'Underline the command word before you answer.'), h('li', null, 'Write your working down, even when it feels obvious.'), h('li', null, 'Use the last few minutes to check units and that every question has an answer.')])),
    card('Bring', null, h('ul', { class: 'list' }, kit.map(x => h('li', null, x)))));
  return h('div', { class: 'stack narrow' }, head, plan,
    h('div', { class: 'row' }, B('All papers', 'gpBack', 'ghost'), B([icon('scroll'), 'Print'], 'gpPrint', 'ghost desk-only')));
}
VIEWS.gameplan = gpView; PARENT.gameplan = 'mocks'; /* the tab the sidebar lights up; the header's back link goes to Mock day */
Object.assign(ACT, {
  gpOpen(el) { S.tc.gp = { d: el.dataset.d, i: +el.dataset.i }; save(); go('gameplan'); scrollTo({ top: 0 }); },
  gpList() { delete S.tc.gp; save(); go('gameplan'); scrollTo({ top: 0 }); },
  gpBack() { delete S.tc.gp; save(); render(); },
  gpPrint() {
    const src = document.querySelector('.gp-plan'); if (!src) return;
    let box = document.getElementById('print'); if (!box) { box = h('div', { id: 'print' }); document.body.append(box); }
    box.replaceChildren(src.cloneNode(true)); document.body.classList.add('printing');
    const done = () => { document.body.classList.remove('printing'); box.innerHTML = ''; removeEventListener('afterprint', done); };
    addEventListener('afterprint', done); setTimeout(() => print(), 60);
  }
});
(() => { /* the way in: a Game plans button on the Mock day page, and one on each paper while rehearsing */
  const f = VIEWS.mockday;
  VIEWS.mockday = function () {
    const r = f.apply(this, arguments);
    if (mdMine() && r && r.querySelector) {
      const R = S.tc.reh, step = R && r.querySelector('.md-steps');
      if (step) { const p = mdPapers(R)[R.i], idx = p ? MOCK_TT.find(x => x[0] === R.d)[1].indexOf(p) : -1; if (idx >= 0) step.after(h('div', { class: 'row' }, B([icon('calendar'), 'Game plan for this paper'], 'gpOpen', 'link sm', { 'data-d': R.d, 'data-i': idx }))); }
      else { const c = r.querySelector('.md-days'); if (c) c.closest('.card').after(h('div', { class: 'row' }, B([icon('calendar'), 'Game plans for each paper'], 'gpList', 'ghost'), h('span', { class: 'muted xs' }, 'Pace, what to watch for, what to bring.'))); }
    }
    return r;
  };
})();
