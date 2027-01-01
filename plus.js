/* Archeron · mock hall (timed papers), "Do this now", grade predictor, weekly review.
   Loaded before app.js; everything here runs at render or click time, so it can use app.js and study.js helpers. */
'use strict';

/* ---------- Grade boundaries ---------- */
/* Rough boundaries as % of total marks, best grade first: Edexcel for Maths and Science, AQA for the rest. shortcut: one table per tier from recent years; boundaries move every year. */
const BOUNDS = {
  maths: [[5, 74], [4, 61], [3, 45], [2, 28], [1, 12]], /* Edexcel 1MA1 Foundation, capped at 5: mean of June 2026 (181 151 110 69 29) and Nov 2025 (174 143 105 67 29), out of 240 */
  mathsH: [[9, 87], [8, 75], [7, 62], [6, 49], [5, 35], [4, 21], [3, 14]], /* Edexcel 1MA1 Higher: mean of June 2026 (208 177 146 114 82 50 34) and Nov 2025 (211 182 153 119 85 51 34), out of 240 */
  sci: [[5, 61], [4, 51], [3, 37], [2, 24], [1, 11]], /* Edexcel Combined Science 1SC0 Foundation, per grade (5-5, 4-4 ...): mean of June 2024, 2025 and 2026, out of 360 */
  open: [[9, 80], [8, 72], [7, 63], [6, 55], [5, 47], [4, 38], [3, 28], [2, 18], [1, 9]] };
// Approximate percentages from Pearson's June 2025 notional component boundaries.
// https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/GCSE/grade-boundaries-june-2025-notional-component-gcse.pdf
const sciGuide = {
  Biology: { F: [65, 56, 41, 26, 11], H: [84, 78, 72, 62, 52, 42, 37] },
  Chemistry: { F: [62, 52, 39, 26, 14], H: [81, 72, 64, 53, 42, 31, 26] },
  Physics: { F: [66, 57, 43, 29, 15], H: [81, 73, 65, 55, 45, 36, 31] },
  Science: { H: [79, 70, 63, 50, 40, 30] } // equal double grades 9-9 to 4-4
};
function boundsOf(subj) {
  const tier = tierFor(subj) || 'F', sci = sciGuide[subj]?.[tier];
  if (sci) return sci.map((p, i) => [(tier === 'H' ? 9 : 5) - i, p]);
  return subj === 'Maths' ? (tier === 'H' ? BOUNDS.mathsH : BOUNDS.maths) : subj === 'Science' ? BOUNDS.sci : BOUNDS.open;
}
function mockSubjects() {
  return [...new Set(mySubjects().filter(x => PPP_SPEC[x.id]).map(x => gradeSubject(x.id)))];
}
function predictionRows() {
  return mockSubjects().map(s => ({ s, p: predict(s), aim: profileAim(s) }));
}
const gradeFor = (subj, pc) => (boundsOf(subj).find(([, p]) => pc >= p) || ['U'])[0];
const boundFor = (subj, g) => { const b = boundsOf(subj), x = b.find(([gg]) => gg <= g); return x ? x[1] : b[0][1]; };
// The spread describes the papers we saw. It is not a statistical interval for the exam.
function gradeEvidence(subj, pts) {
  const scores = pts.map(pctOf), lo = Math.min(...scores), hi = Math.max(...scores);
  const timed = pts.filter(x => /\(timed\)/.test(x.paper) && !/\(\d+ of \d+ questions\)/.test(x.paper)).length;
  const days = new Set(pts.map(x => x.date)).size;
  const recent = pts.filter(x => x.date >= addDays(-42) && x.date <= dkey()).length;
  const gaps = new Map();
  for (const paper of pts) for (const row of paper.lost || []) {
    const topic = row.topic.trim();
    if (topic && row.marks > 0) gaps.set(topic, (gaps.get(topic) || 0) + row.marks);
  }
  const top = [...gaps].sort((a, b) => b[1] - a[1])[0];
  const low = gradeFor(subj, lo), high = gradeFor(subj, hi);
  const range = low === high ? String(low) : low + '–' + high;
  const spread = hi - lo;
  const reason = pts.length < 2 ? 'One result gives a starting point. A second paper will show the spread.'
    : days < 2 ? 'All these results are from the same day.'
    : recent < 2 ? 'Fewer than two results are from the past six weeks.'
    : spread > 15 ? 'Scores vary by more than 15 percentage points.'
    : !timed ? 'No completed timed paper was recorded in this sample.'
    : 'Results come from different days and include timed practice.';
  const strong = pts.length === 3 && days === 3 && timed >= 2 && recent === 3 && spread <= 8;
  const label = strong ? 'Consistent' : days >= 2 && recent >= 2 && timed && spread <= 15 ? 'Moderate' : 'Limited';
  return { range, timed, label, reason, top };
}
function gradeDetails(s, p) {
  const e = gradeEvidence(s, subjPts(s).slice(-p.used));
  return h('details', { class: 'grade-proof' },
    h('summary', null, h('span', null, e.label + ' evidence'), h('span', null, p.used + (p.used === 1 ? ' paper' : ' papers') + ' · ' + e.timed + ' timed')),
    h('p', null, e.reason),
    p.used > 1 && h('p', null, 'Observed grades across these papers ', h('b', null, e.range), '. Your exam result can fall outside this range.'),
    h('ul', null, subjPts(s).slice(-p.used).reverse().map(x => h('li', null, h('span', null, fmtDate(x.date) + ' · ' + x.paper), h('b', null, pctOf(x) + '%')))),
    e.top && h('p', null, 'Most marks lost on ', h('b', null, e.top[0]), ' · ', e.top[1], e.top[1] === 1 ? ' mark' : ' marks'),
    h('small', null, 'Evidence reflects how recent, consistent and timed the attempts were. The range comes from individual scores using your current grade boundaries.'));
}
function predict(subj) {
  const all = subjPts(subj), pts = all.slice(-3);
  if (!pts.length) return null;
  /* generated papers count less than real ones; full-length ones nearly as much. "PPP Maths paper (40 questions)" is generated too
     (one-mark questions); real-format PPP papers are "PPP Maths Paper 1 (...)" with a capital P and count fully */
  const w = x => !/^Generated |^PPP .* paper( \(\d+ questions\))?$/.test(x.paper) ? 1 : x.max >= 40 ? .8 : .5;
  const pc = Math.round(pts.reduce((a, s) => a + pctOf(s) * w(s), 0) / pts.reduce((a, s) => a + w(s), 0)), nx = boundsOf(subj).slice().reverse().find(([, p]) => p > pc);
  const last = all.length >= 2 ? pctOf(all[all.length - 1]) - pctOf(all[all.length - 2]) : null;
  return { pc, g: gradeFor(subj, pc), n: all.length, used: pts.length, next: nx && { g: nx[0], need: nx[1] - pc }, last };
}
const aimOf = subj => Math.round(gradeNum(subjGap(subj).tgtS) || 4);

/* A track from 0 to 100% with a tick at every grade boundary, your score and your aim */
function ladder(subj, pc, aim) {
  const B = boundsOf(subj), aimP = aim ? boundFor(subj, aim) : null;
  return h('div', { class: 'ladder', role: 'img', 'aria-label': `${pc}%, grade ${gradeFor(subj, pc)}${aim ? `; aim is grade ${aim} at about ${aimP}%` : ''}` },
    h('div', { class: 'ld-trk' }, h('i', { class: 'ld-fill', style: `width:${pc}%` })),
    B.map(([g, p]) => h('span', { class: 'ld-tk' + (g === aim ? ' aim' : '') + (pc >= p ? ' got' : ''), style: `left:${p}%` }, h('em', null, String(g)))),
    h('span', { class: 'ld-me', style: `left:${pc}%` }),
    aimP != null && h('span', { class: 'ld-flag', style: `left:${aimP}%` }, 'aim'));
}
const medal = (g, cls = '') => h('span', { class: 'medal ' + cls }, h('b', null, String(g)), h('small', null, 'grade'));

function predictCard() {
  const rows = predictionRows()   /* only your subjects */, have = rows.filter(r => r.p), none = rows.filter(r => !r.p);
  const aimed = have.filter(r => r.aim), onTrack = aimed.filter(r => typeof r.p.g === 'number' && r.p.g >= r.aim).length, days = daysToMocks();
  return h('section', { class: 'card predict' },
    h('div', { class: 'card-h' }, h('h2', null, 'Predicted grades'), h('span', { class: 'pill' }, days > 0 ? `mocks in ${days} days` : 'mock season')),
    have.length ? h('p', { class: 'muted xs' }, (aimed.length ? `On track in ${onTrack} of ${aimed.length} subjects with targets. ` : '') + 'Estimates use up to three recent papers.')
      : h('p', { class: 'muted' }, 'Sit a timed mock and your predicted grade appears here, with how far you are from your aim.'),
    have.map(({ s, p, aim }) => h('div', { class: 'pr-row' + (aim && typeof p.g === 'number' && p.g >= aim ? ' ok' : '') },
      h('div', { class: 'pr-h' },
        h('div', { class: 'grow' }, h('b', null, s), h('small', null, `${p.pc}% average`,
          p.last > 0 && h('span', { class: 'trend up' }, ` ▲ ${p.last}% last paper`))), /* rises only (Runo, 8 Dec 2026) */
        medal(p.g, aim && typeof p.g === 'number' && p.g >= aim ? 'won' : '')),
      ladder(s, p.pc, aim),
      h('p', { class: 'pr-f muted xs' }, p.next ? `${p.next.need}% more gets you a ${p.next.g}.` : 'Top grade on this tier.'), gradeDetails(s, p))),
    none.length > 0 && h('div', { class: 'pr-none' }, h('p', { class: 'muted xs' }, have.length ? 'Not tested yet. Pick one to sit a timed mock:' : 'Pick a subject to sit your first timed mock:'),
      h('div', { class: 'chips' }, none.map(r => chip([icon('flame'), r.s], false, 'mockGo', { 'data-subj': r.s })))),
    h('p', { class: 'muted xs' }, 'These are estimates. Science uses Edexcel reference boundaries. Shared-topic practice may differ from your full course. Foundation grades go up to 5.'));
}

/* ---------- the clock on a timed paper ---------- */
let MOCK_PREV = null;
const mockLeftS = E => Math.round((E.end - Date.now()) / 1000);
function mockBar() {
  const E = S.exam; if (!E || !E.end) return null;
  return h('div', { id: 'mockbar', class: 'mockbar' }, h('div', { class: 'mb-row' }, h('span', { class: 'mb-l' }, icon('flame'), 'Mock'), h('b', { class: 'mb-t', role: 'timer' }, ''), h('span', { class: 'mb-r muted xs' }, ''), typeof hallBtn === 'function' && hallBtn()),
    h('div', { class: 'mb-trk' }, h('i')), (setTimeout(paintMock), null));
}
function paintMock() {
  const E = S.exam, el = document.getElementById('mockbar');
  if (!E || !E.end) { MOCK_PREV = null; return; }
  const left = mockLeftS(E), p = paperOf(E.pid), tot = p.mins * 60;
  const hit = MOCK_PREV == null ? null : [[0, 'Pens down. Time is up.'], [300, '5 minutes left. Finish the question you are on.'], [600, '10 minutes left. Start checking your answers.']].find(([th]) => MOCK_PREV > th && left <= th); /* most urgent only */
  if (hit) { beep(); toast(hit[1], hit[0] ? '' : 'big'); if (!hit[0] && TAB === 'examq') render(); }
  MOCK_PREV = left;
  if (!el) return;
  const s = Math.max(0, left);
  el.className = 'mockbar' + (left <= 0 ? ' over' : left <= 300 ? ' crit' : left <= 600 ? ' low' : '');
  el.querySelector('.mb-t').textContent = left > 0 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Time is up';
  el.querySelector('.mb-r').textContent = left > 0 ? `of ${p.mins} min` : 'mark what you wrote';
  el.querySelector('.mb-trk i').style.width = `${Math.max(0, Math.min(100, left / tot * 100))}%`;
}
setInterval(paintMock, 1000);
const mockOver = () => !!(S.exam && S.exam.end && Date.now() > S.exam.end);

/* The report after a paper: grade medal, the ladder, time used */
function examReport(R) {
  const pc = Math.round(R.got / R.max * 100), g = gradeFor(R.subj, pc), aim = profileAim(R.subj);
  const sc = R.sid && typeof dbView === 'function' && S.scores.find(x => x.id === R.sid); /* Sebastian's debrief (debrief.js) takes over the topic list */
  return [h('section', { class: 'card report' },
    h('div', { class: 'rp-top' }, medal(g, aim && typeof g === 'number' && g >= aim ? 'won big' : 'big'),
      h('div', { class: 'grow' }, h('p', { class: 'eyebrow' }, R.timed ? 'Mock result' : 'Paper marked'), h('h2', null, `${R.got} / ${R.max} · ${pc}%`), h('p', { class: 'muted xs' }, R.name))),
    ladder(R.subj, pc, aim),
    aim && h('p', { class: 'muted xs' }, typeof g === 'number' && g >= aim ? `At or above your aim of grade ${aim}. Now make it consistent.` : `Grade ${aim} needs about ${boundFor(R.subj, aim)}%: ${Math.max(0, boundFor(R.subj, aim) - pc)}% more. The weakest topics below are where to find it.`),
    R.timed && h('div', { class: 'tiles' }, h('div', { class: 'tile' }, h('b', null, `${R.used}`), h('span', null, 'minutes used'), h('small', null, `of ${R.mins} allowed`)),
      h('div', { class: 'tile' }, h('b', null, (R.used / Math.max(1, R.marked)).toFixed(1)), h('span', null, 'minutes a question'), h('small', null, 'your pace')), h('div', { class: 'tile' }, h('b', null, `${R.marked}`), h('span', null, 'questions marked'), h('small', null, `of ${R.total}`))),
    !sc && h('ul', { class: 'hbars' }, R.tp.slice().sort((a, b) => a.got / a.max - b.got / b.max).map(t => h('li', null, h('div', { class: 'hb-l' }, h('b', null, t.topic)),
      h('div', { class: 'hb-b' }, h('i', { style: `width:${t.got / t.max * 100}%;background:var(--y)` }), h('span', null, `${t.got}/${t.max}`))))),
    !sc && h('p', { class: 'muted xs' }, 'Lost marks are in Past papers → Marks to win back, and weak topics are in your fix queue.'),
    h('div', { class: 'row' }, B('See the chart', 'go', 'ghost', { 'data-tab': 'papers' }), B('Close', 'exClose', 'link'))), sc && dbView(sc)];
}

/* ---------- Do this now ---------- */
/* why the next set's subject matters right now, and the guide to read first; replaces a separate Do this now card when they agree */
function missionWhy(track) {
  const s = track && SUBJ_BY[track]; if (!s || activeSession()) return null;
  const gp = subjGap(gradeSubject(track)), blk = (makeSession(25, [track]).blocks || [])[0], g = blk && STUDY_BY[blk.gid];
  const acc = blk && blk.topic ? accOf(blk.topic) : null, fixes = S.queue.filter(x => LEARN.trackOf(x.id) === track).length;
  const parts = [gp.own && `now ${gp.curS}, aim ${gp.tgtS}`, blk && blk.topic && (acc != null ? `${LEARN.name(blk.topic)} is ${Math.round(acc * 100)}% right` : `${LEARN.name(blk.topic)} not practised yet`), fixes && `${fixes} in your fix queue`].filter(Boolean);
  return h('div', { class: 'm-why' }, h('p', null, h('b', null, 'Why it matters: '), parts.join(' · ')),
    g && B([icon('book'), h('span', null, 'Stuck? Read the guide: ', h('b', null, g.title))], 'guide', 'ghost sm m-guide', { 'data-id': g.id }));
}

/* ---------- Weekly review ---------- */
const weekStart = () => addDays(-((new Date().getDay() + 6) % 7)); /* Monday */
const weekSlips = () => Object.keys(LEARN.TOPIC).filter(id => usable(id) && skill(id).rec.length >= 3)
  .map(id => { const k = skill(id); return [id, k.rec.filter(Boolean).length / k.rec.length]; }).filter(x => x[1] < .7).sort((a, b) => a[1] - b[1]).slice(0, 6);
function vWeek() {
  const span = (a, b) => { let sets = 0, n = 0, r = 0; for (let i = a; i < b; i++) { const k = addDays(-i), d = S.days[k] || {}; sets += setsOn(k); n += d.qa || 0; r += d.qr || 0; } return { sets, n, pc: n ? Math.round(r / n * 100) : null }; };
  const wk = span(0, 7), pv = span(7, 14), from = addDays(-6), papers = S.scores.filter(x => x.date >= from), slip = weekSlips(), wkKey = weekStart();
  if (DRAFT.wk == null) DRAFT.wk = S.notes[wkKey] || '';
  const days = Array.from({ length: 7 }, (_, i) => { const k = addDays(i - 6), dt = parseKey(k); return { k, d: DAYN[dt.getDay()], done: setsOn(k), plan: daySets(dt.getDay()), q: (S.days[k] || {}).qa || 0 }; });
  const top = Math.max(1, ...days.map(d => Math.max(d.done, d.plan))), best = days.reduce((a, d) => d.done > a.done ? d : a, days[0]);
  const delta = (a, b, unit = '') => b == null || a == null || a <= b ? null : h('small', { class: 'trend up' }, `▲ ${a - b}${unit} on last week`); /* rises only (Runo, 8 Dec 2026) */
  const tile = (v, l, d) => h('div', { class: 'tile' }, h('b', null, v), h('span', null, l), d);
  const verdict = !wk.sets && !wk.n ? 'A quiet week. Rest counts too: one set whenever you feel ready.' : wk.sets > pv.sets ? 'More than last week. Nice work.' : `${wk.sets} set${wk.sets === 1 ? '' : 's'} this week, all of it banked.`;
  const mk = mockSubjects().map(s => ({ s, p: predict(s), aim: aimOf(s) })).sort((a, b) => (a.p ? a.p.pc - boundFor(a.s, a.aim) : -99) - (b.p ? b.p.pc - boundFor(b.s, b.aim) : -99))[0], subjMock = mk && mk.s;
  const goals = [
    [`Hit ${Math.max(weekTarget(), wk.sets)} sets`, `This week: ${wk.sets}. Your plan: ${weekTarget()}.`, null],
    subjMock && [`One timed mock in ${subjMock}`, mk.p ? 'The subject with the most room to grow right now.' : 'Not tested yet. A mock shows where you really stand.', B([icon('flame'), 'Book it now'], 'mockGo', 'ghost sm', { 'data-subj': subjMock })],
    S.queue.length ? [`Clear ${Math.min(5, S.queue.length)} topics from your fix queue`, 'Each one you fix is marks back in the bank.', B([icon('wrench'), 'Open'], 'go', 'ghost sm', { 'data-tab': 'fix' })]
      : [`Answer ${Math.max(100, wk.n + 20)} questions`, `This week: ${wk.n}.`, null]].filter(Boolean);
  return h('div', { class: 'stack narrow' },
    hero('Stats', 'Weekly review', verdict),
    h('section', { class: 'card week' },
      h('div', { class: 'card-h' }, h('h2', null, 'Last 7 days'), h('span', { class: 'muted' }, `${fmtDate(from)} to today`)),
      h('div', { class: 'wk-chart', role: 'img', 'aria-label': days.map(d => `${d.d}: ${d.done} of ${d.plan} sets`).join(', ') }, days.map((d, i) => h('div', { class: 'wk-col' + (i === 6 ? ' today' : '') + (d === best && d.done ? ' best' : '') },
        h('span', { class: 'wk-n' }, d.done ? String(d.done) : ''),
        h('div', { class: 'wk-bar' }, d.plan > 0 && h('i', { class: 'plan', style: `height:${d.plan / top * 100}%` }), h('i', { class: 'done', style: `height:${d.done / top * 100}%` })),
        h('small', null, i === 6 ? 'Today' : d.d)))),
      h('p', { class: 'muted xs wk-key' }, h('i', { class: 'k done' }), ' sets done ', h('i', { class: 'k plan' }), ' planned'),
      h('div', { class: 'tiles' }, tile(wk.sets, 'sets done', delta(wk.sets, pv.sets)), tile(wk.n, 'questions', delta(wk.n, pv.n)),
        tile(wk.pc == null ? '–' : wk.pc + '%', 'right', wk.pc != null && pv.pc != null ? delta(wk.pc, pv.pc, '%') : null))),
    card('Papers this week', h('span', { class: 'muted' }, String(papers.length)), papers.length
      ? h('ul', { class: 'list' }, papers.map(p => h('li', null, medal(gradeFor(scoreSubject(p), pctOf(p)), 'sm'), h('div', { class: 'grow' }, h('b', null, p.paper), h('small', null, fmtDate(p.date))), h('div', { class: 'num' }, h('b', null, pctOf(p) + '%')))))
      : h('p', { class: 'muted' }, 'No papers this week. One timed mock a week is the closest practice to January.')),
    card('Kept slipping', null, slip.length ? [h('div', { class: 'chips' }, slip.map(([id, a]) => chip([LEARN.name(id), h('small', null, ` ${Math.round(a * 100)}%`)], false, 'drill', { 'data-topic': id }))),
      h('p', { class: 'muted xs' }, 'Pick one to practise it now, or send them all to your fix queue so your next revision sessions start with them.'),
      B([icon('wrench'), 'Add all to next week'], 'weekFix', 'primary')]
      : h('p', { class: 'muted' }, 'Nothing is slipping yet. Answer more questions and weak spots show up here.')),
    card('Next week', h('span', { class: 'muted' }, 'three goals'), h('ol', { class: 'goals' }, goals.map(([t, d, b]) => h('li', null, h('div', { class: 'grow' }, h('b', null, t), h('small', null, d)), b)))),
    card('Your reflection', null, h('p', { class: 'muted xs' }, 'Two lines: what worked this week, and one thing to change.'),
      h('textarea', { rows: 3, 'data-draft': 'wk', value: DRAFT.wk, maxlength: 2000, placeholder: 'What worked… / What I will change…', 'aria-label': 'Your reflection' }),
      h('div', { class: 'row' }, B('Save', 'weekNote', 'ghost'), S.notes[wkKey] && h('small', { class: 'muted' }, 'Saved for this week'))),
    predictCard());
}

const PLUSACT = {
  doNow() {
    if (activeSession()) { go('session'); return scrollTo({ top: 0 }); }
    const rank = sessRank(); S.sess = makeSession(25, [rank[0]]); save();
    if (!T.run) STUDYACT.sessTimer(); else go('session');
    toast('Session planned and the 25-minute timer is running'); scrollTo({ top: 0 });
  },
  /* a timed mock is always a real-format paper: open PPP mode on that subject (for Science, the one with fewest papers so far) */
  mockGo(el) {
    const n = id => S.scores.filter(x => x.paper.startsWith(`PPP ${TRACK_NAME(id)} Paper`)).length;
    const t = el.dataset.track || mySubjects().filter(x => gradeSubject(x.id) === el.dataset.subj && PPP_SPEC[x.id]).map(x => x.id).sort((a, b) => n(a) - n(b))[0];
    if (!t) return toast('No practice paper for that subject yet');
    DRAFT.pppT = t; EXRES = null; go('ppp'); scrollTo({ top: 0 });
  },
  weekFix() { const n = addFix(weekSlips().map(x => x[0]), 'Weekly review: kept slipping'); toast(n ? `${n} topic${n > 1 ? 's' : ''} added to next week` : 'Already in your fix queue'); render(); },
  weekNote() { S.notes[weekStart()] = str(DRAFT.wk || '', 2000).trim(); save(); toast('Reflection saved'); render(); }
};

/* ---------- Mock readiness: one number for "how ready am I for January", built from things you control ---------- */
/* Per subject: grade on papers vs your aim (50), what you have learned (30), timed mocks sat (20). Maths counts double: it is the top priority. */
const READY_W = { grade: 50, know: 30, mocks: 20 }, READY_MOCKS = 3;
const subjWeight = s => s === 'Maths' ? 2 : 1;
let READY_C = null;
function readiness() {
  const sig = `${S.scores.length}|${Object.keys(S.items).length}|${Object.values(S.items).reduce((a, m) => a + m[0] + m[2], 0)}|${Object.values(S.skill).reduce((a, k) => a + k.n, 0)}|${JSON.stringify(S.grades)}|${JSON.stringify(S.me?.subs)}|${JSON.stringify(S.hidden)}`;
  if (READY_C && READY_C.sig === sig && READY_C.day === dkey()) return READY_C;
  const mine = mockSubjects(); /* only your subjects, as on Predicted grades */
  const BK = LEARN.bank(), rows = mine.map(subj => {
    let L = 0, T = 0;
    for (const s of mySubjects().filter(x => gradeSubject(x.id) === subj)) {
      const b = BK[s.id] || {}, keys = [...(b.def || []), ...(b.recall || []), ...(b.eq || []), ...(b.vocab || [])], calc = s.topics.filter(id => LEARN.TOPIC[id].type === 'calc' && !S.hidden[id]);
      L += keys.filter(learned).length + masteredIn(calc); T += keys.length + calc.length;
    }
    const p = predict(subj), aim = aimOf(subj), need = boundFor(subj, aim), timed = S.scores.filter(x => scoreSubject(x) === subj && /\(timed(\)|$)/.test(x.paper)).length; /* "(timed" at the end: a name cut at 80 characters before 11.12.2 */
    const parts = { grade: p ? Math.min(1, p.pc / need) : 0, know: T ? L / T : 0, mocks: Math.min(1, timed / READY_MOCKS) };
    const pct = Object.keys(READY_W).reduce((a, k) => a + parts[k] * READY_W[k], 0);
    return { subj, p, aim, need, timed, L, T, parts, pct, w: subjWeight(subj) };
  });
  const W = rows.reduce((a, r) => a + r.w, 0) || 1, pct = Math.round(rows.reduce((a, r) => a + r.pct * r.w, 0) / W);
  /* every gap, as overall points you would gain by closing it */
  const wins = [];
  for (const r of rows) for (const k of Object.keys(READY_W)) { const gain = (1 - r.parts[k]) * READY_W[k] * r.w / W; if (gain >= .5) wins.push({ r, k, gain }); }
  wins.sort((a, b) => b.gain - a.gain);
  if (S.readyLog[dkey()] !== pct) S.readyLog[dkey()] = pct; /* one snapshot a day, saved with the next save */
  return READY_C = { sig, day: dkey(), pct, rows, wins };
}
const readyTier = p => p >= 90 ? 'Mock ready' : p >= 75 ? 'Nearly there' : p >= 50 ? 'Getting there' : p >= 25 ? 'Building' : 'Just starting';
const readyAgo = days => { const keys = Object.keys(S.readyLog).filter(k => k <= addDays(-days)).sort(); return keys.length ? S.readyLog[keys[keys.length - 1]] : null; };
function readyChip() {
  const R = readiness();
  return h('button', { type: 'button', class: 'rd-chip', 'data-act': 'go', 'data-tab': 'ready', 'aria-label': `Mock readiness ${R.pct}%. ${readyTier(R.pct)}. Open the breakdown` },
    h('span', { class: 'rd-mini', style: `--p:${R.pct}` }), h('b', null, R.pct + '%'), h('span', { class: 'rd-l' }, 'ready'));
}
function winRow(w) {
  const { r, k } = w, s = r.subj, sid = mySubjects().find(x => gradeSubject(x.id) === s).id;
  const t = k === 'grade' ? (r.p ? `Lift ${s} from ${r.p.pc}% to ${r.need}% on papers` : `Sit your first ${s} mock`)
    : k === 'know' ? `Learn more ${s}: ${r.L} of ${r.T} done` : `Sit ${READY_MOCKS - r.timed} more timed ${s} mock${READY_MOCKS - r.timed > 1 ? 's' : ''}`;
  const why = k === 'grade' ? (r.p ? profileAim(s) ? `That is grade ${r.aim}, your aim.` : 'Set a target in Settings to personalise this estimate.' : 'Until you sit one, this part counts as zero.') : k === 'know' ? 'Questions in Learn and revision sessions move this.' : 'Practising under time pressure is what mocks test.';
  const btn = k === 'know' ? B([icon('play'), 'Practise'], 'readyDrill', 'ghost sm', { 'data-track': sid }) : B([icon('flame'), 'Mock'], 'mockGo', 'ghost sm', { 'data-subj': s });
  return h('li', null, h('span', { class: 'rw-gain' }, `+${Math.round(w.gain)}`), h('div', { class: 'grow' }, h('b', null, t), h('small', null, why)), btn);
}
function vReady() {
  const R = readiness(), wk = readyAgo(7), d = wk == null ? null : R.pct - wk, days = daysToMocks();
  const log = Array.from({ length: 28 }, (_, i) => S.readyLog[addDays(i - 27)]), have = log.filter(v => v != null);
  return h('div', { class: 'stack narrow' },
    hero('Stats', 'Mock readiness'),
    h('section', { class: 'card rd-hero' },
      h('div', { class: 'rd-ring', style: `--p:${R.pct}`, role: 'img', 'aria-label': `${R.pct}% ready` }, h('div', null, h('b', null, R.pct + '%'), h('small', null, 'ready'))),
      h('h2', null, readyTier(R.pct)),
      h('p', { class: 'muted' }, d == null ? 'Your score is tracked daily from today, so you can watch it climb.' : d > 0 ? `Up ${d} point${d === 1 ? '' : 's'} in the last week.` : d < 0 ? 'Old weak spots creep back between reviews; a few fixes win them back.' : 'Level with last week.', /* rises only (Runo, 8 Dec 2026) */
        days > 0 ? ` ${days} days to your mocks.` : ''),
      have.length > 1 && h('div', { class: 'rd-spark', 'aria-hidden': 'true' }, log.map(v => h('i', { style: v == null ? 'opacity:0' : `height:${Math.max(6, v / Math.max(...have) * 100)}%`, title: `${v}%` })))),
    card('Biggest wins', h('span', { class: 'muted' }, 'points you would gain'), R.wins.length
      ? h('ul', { class: 'rwins' }, R.wins.slice(0, 4).map(winRow)) : h('p', { class: 'muted' }, R.rows.length ? 'Nothing left to win. You are ready.' : 'Readiness is available for subjects with practice papers.')),
    card('By subject', h('span', { class: 'muted' }, 'Maths counts double'), h('ul', { class: 'rsubs' }, R.rows.slice().sort((a, b) => a.pct - b.pct).map(r => h('li', null,
      h('div', { class: 'rs-h' }, h('b', null, r.subj), h('span', { class: 'rs-p' }, Math.round(r.pct) + '%')),
      h('div', { class: 'rs-bars' }, [['grade', 'Grade', r.p ? `${r.p.pc}% of ${r.need}%` : 'no mock'], ['know', 'Learned', `${Math.round(r.parts.know * 100)}%`], ['mocks', 'Mocks', `${Math.min(r.timed, READY_MOCKS)} of ${READY_MOCKS}`]].map(([k, l, v]) =>
        h('div', { class: 'rs-b' }, h('div', { class: 'rs-bl' }, h('span', null, l), h('small', null, v)), h('div', { class: 'bar' }, h('i', { style: `width:${r.parts[k] * 100}%` }))))))))),
    acc('ready-how', h('b', null, 'How the score works'), h('div', { class: 'muted xs' },
      h('p', null, 'Each subject scores out of 100: 50 for how close your recent paper scores are to the grade you are aiming for, 30 for how much of the subject you have learned in Learn, and 20 for sitting 3 timed mocks.'),
      h('p', null, 'Maths counts double because a grade 4 means no resit. Aims come from your target grades in Settings. Every set of practice moves it; 100% means your papers already hit every aim.'))));
}
/* Today's sets: one segment per planned set, bonus sets after them */
function todayBar() {
  const plan = todayTrain().reduce((a, x) => a + x.n, 0), done = setsOn(dkey()), n = Math.min(16, Math.max(plan, done, 1));
  const msg = !plan ? (done ? `${done} bonus set${done > 1 ? 's' : ''} on a rest day` : 'Rest day. A bonus set still counts.')
    : done >= plan ? (done > plan ? `Plan done, plus ${done - plan} bonus` : 'Plan complete for today') : ''; /* no counters of what is left (Runo's rule) */
  return h('button', { type: 'button', class: 'tbar', 'data-act': 'go', 'data-tab': 'today', 'aria-label': `Today: ${done} of ${plan} sets. ${msg ? msg + '. ' : ''}Open today's plan` },
    h('div', { class: 'tb-h' }, h('span', null, 'Today'), h('b', null, `${done} / ${plan} sets`), h('small', null, msg)),
    h('div', { class: 'tb-segs' }, Array.from({ length: n }, (_, i) => h('i', { class: i < Math.min(done, plan) ? 'on' : i < done ? 'bonus' : '' }))));
}
PLUSACT.readyDrill = el => { startDrill(el.dataset.track, null, 'learn'); go('drill', '#ans'); };

/* ---------- Undo: snapshot before quick, easy-to-mis-tap actions; one tap puts everything back ---------- */
const UNDO_MSG = { tick: 'Set ticked', fin: 'Finisher updated', chk: 'Checklist updated', conf: 'Confidence updated', rate: 'Card rated', delCard: 'Card deleted', lostDel: 'Removed',
  delScore: 'Score deleted', misOk: 'Marked as fixed', misAgain: 'Sent back to redo', misDel: 'Mistake deleted', planDel: 'Session removed', planSets: 'Sets changed', planMove: 'Session moved',
  pbDel: 'Plan deleted', sessTick: 'Step updated', hide: 'Topic setting changed' };
let UNDO_SNAP = null;
function withUndo(name, fn) {
  if (!UNDO_MSG[name]) {
    /* anything else that changes progress while an Undo is still offered ends the offer, so Undo can never wipe it (an answer, a set) */
    const before = UNDO_SNAP && name !== 'undo' ? JSON.stringify(S) : null, r = fn();
    if (before && UNDO_SNAP && JSON.stringify(S) !== before) { UNDO_SNAP = null; document.querySelectorAll('#toasts .undo').forEach(t => t.remove()); }
    return r;
  }
  const snap = JSON.stringify(S); fn();
  if (JSON.stringify(S) !== snap) undoToast(UNDO_MSG[name], snap);
}
function runAct(name, el, e) { withUndo(name, () => ACT[name](el, e)); checkAch(); }
function undoToast(msg, snap) {
  document.querySelectorAll('#toasts .undo').forEach(t => t.remove());
  UNDO_SNAP = snap;
  const t = h('div', { class: 'toast t-toast undo' }, h('span', null, msg), h('button', { type: 'button', class: 'undo-b', 'data-act': 'undo' }, icon('back'), 'Undo'));
  $('#toasts').append(t); toastSpot(); requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('is-open')));
  setTimeout(() => { t.classList.remove('is-open'); setTimeout(() => t.remove(), 300); if (UNDO_SNAP === snap) UNDO_SNAP = null; }, 5000); /* the offer ends with its toast */
}
PLUSACT.undo = () => {
  if (!UNDO_SNAP) return;
  S = normalize(JSON.parse(UNDO_SNAP)); UNDO_SNAP = null; READY_C = null; save();
  document.querySelectorAll('#toasts .undo').forEach(t => t.remove()); toast('Undone'); render();
};

/* ---------- Backup reminder ---------- */
/* ask the browser not to evict saved progress (iOS clears unused site data after ~7 days otherwise) */
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
const daysSince = k => isKey(k) ? Math.round((parseKey(dkey()) - parseKey(k)) / 864e5) : null;
const backupLine = () => { const d = daysSince(S.lastBackup); return d == null ? 'Never backed up on this device.' : d === 0 ? 'Last backup: today.' : `Last backup: ${d} day${d > 1 ? 's' : ''} ago.`; };
async function backupNow() {
  const name = 'archeron-backup-' + dkey() + '.json', json = JSON.stringify(S, null, 1);
  try { /* phones: the share sheet offers Save to Files / Drive, which survives losing the browser */
    const f = new File([json], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) { await navigator.share({ files: [f], title: 'Archeron backup' }); return true; }
  } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = h('a', { href: URL.createObjectURL(new Blob([json], { type: 'application/json' })), download: name });
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); return true;
}
PLUSACT.backupLater = () => { S.backupSnooze = dkey(); save(); render(); };

/* ---------- Search everything ---------- */
let SIDX = null, SIDX_M = '';
function searchIndex() {
  if (!SIDX || SIDX_M !== SPEC.mode()) {
    SIDX = []; SIDX_M = SPEC.mode(); const lines = t => String(t).split('\n').map(l => l.trim()).filter(l => l && l.includes('|'));
    for (const g of STUDY) SIDX.push({ k: 'Guide', t: g.title, d: g.lead, s: (SUBJ_BY[g.subj] || {}).name || '', body: SPEC.guide(g.body), gid: g.id });
    for (const src of [DEFS, typeof DEFS_MORE !== 'undefined' ? DEFS_MORE : {}]) for (const [id, [, title, txt]] of Object.entries(src)) for (const l of lines(txt)) { const [t, d] = l.split('|'); if (!SPEC.isOff(id, t.trim())) SIDX.push({ k: 'Definition', t, d, s: title, topic: id }); }
    for (const [id, [, title, txt]] of Object.entries(BANKS)) for (const l of lines(txt)) { const [t, d] = l.split('|'); if (!SPEC.isOff(id, t.trim())) SIDX.push({ k: 'Fact', t, d, s: title, topic: id }); }
    for (const [id, [title, txt]] of Object.entries(VOCAB)) for (const l of lines(txt)) { const [t, m, ex] = l.split('|'); SIDX.push({ k: 'Word', t, d: `${m}. "${ex}"`, s: title, topic: id }); }
  }
  const decks = [];
  for (const k of profileDecks()) if (k !== 'vocab') for (const c of cardsOf(k)) decks.push({ k: k === 'phy' || k === 'mat' ? 'Formula' : k === 'my' ? 'My card' : 'Quote', t: c.f, d: c.b, s: DECKS[k].name, deck: k });
  return SIDX.concat(decks); /* decks rebuilt each time: your own cards change */
}
function searchFind(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(w => w.length > 1); if (!terms.length) return [];
  const out = [];
  for (const it of searchIndex()) {
    if ((it.topic && S.hidden[it.topic]) || (it.gid && !mySubjects().some(s => s.id === STUDY_BY[it.gid]?.subj))) continue;
    const T = it.t.toLowerCase(), D = (it.d + ' ' + it.s).toLowerCase(), B = it.body ? it.body.toLowerCase() : '';
    if (!terms.every(w => T.includes(w) || D.includes(w) || B.includes(w))) continue;
    let sc = terms.reduce((a, w) => a + (T.startsWith(w) ? 60 : T.includes(w) ? 30 : D.includes(w) ? 8 : 2), 0);
    if (T === q.toLowerCase()) sc += 100;
    if (it.k === 'Guide') sc += 5;
    out.push([sc, it]);
  }
  return out.sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => x[1]);
}
function mark(text, q) { /* highlight matches without innerHTML */
  const terms = q.toLowerCase().split(/\s+/).filter(w => w.length > 1).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) return text;
  return String(text).split(new RegExp(`(${terms.join('|')})`, 'gi')).map((p, i) => i % 2 ? h('mark', null, p) : p);
}
function snippet(body, q) {
  const w = q.toLowerCase().split(/\s+/).find(x => x.length > 1 && body.toLowerCase().includes(x)); if (!w) return null;
  const i = body.toLowerCase().indexOf(w), a = Math.max(0, i - 60), b = Math.min(body.length, i + 90);
  return (a ? '…' : '') + body.slice(a, b).replace(/^[#>!*?-]+\s*/gm, '').replace(/\s+/g, ' ').trim() + (b < body.length ? '…' : '');
}
function searchResults(q) {
  const res = searchFind(q);
  if (!q.trim()) return h('div', { id: 'sres', class: 'sres' }, h('p', { class: 'muted' }, 'Search every guide, definition, key fact, formula, quote and descriptive word.'),
    h('div', { class: 'chips' }, ['osmosis', 'Lady Macbeth', 'percentage', 'tectonic', 'speed', 'Stanhope'].map(s => chip(s, false, 'searchTry', { 'data-q': s }))));
  if (!res.length) return h('div', { id: 'sres', class: 'sres' }, h('p', { class: 'muted' }, `Nothing matches "${q}". Try a shorter word or a different spelling.`));
  return h('div', { id: 'sres', class: 'sres' }, h('p', { class: 'muted xs' }, `${res.length === 40 ? '40+' : res.length} result${res.length > 1 ? 's' : ''}`),
    h('ul', { class: 'slist' }, res.map(it => {
      const extra = it.k === 'Guide' && !it.t.toLowerCase().includes(q.toLowerCase()) && !it.d.toLowerCase().includes(q.toLowerCase()) ? snippet(it.body, q) : null;
      const btn = it.gid ? B([icon('book'), 'Open guide'], 'guide', 'ghost sm', { 'data-id': it.gid }) : it.topic && LEARN.TOPIC[it.topic] ? B([icon('play'), 'Practise'], 'searchDrill', 'ghost sm', { 'data-topic': it.topic })
        : it.deck ? B([icon('cards'), 'Flashcards'], 'searchDeck', 'ghost sm', { 'data-deck': it.deck }) : null;
      return h('li', null, h('div', { class: 'sl-h' }, h('span', { class: 'pill' }, it.k), h('small', { class: 'muted' }, it.s)),
        h('b', null, mark(it.t, q)), h('p', null, mark(it.d, q)), extra && h('p', { class: 'muted xs' }, mark(extra, q)), btn);
    })));
}
function vSearch() {
  return h('div', { class: 'stack narrow' },
    h('div', { class: 'sbox' }, icon('search'), h('input', { id: 'q', type: 'search', value: DRAFT.q || '', placeholder: 'Search guides, definitions, quotes…', autocomplete: 'off', enterkeyhint: 'search', 'aria-label': 'Search' }),
      DRAFT.q ? B(icon('x'), 'searchClear', 'ghost icon-only', { 'aria-label': 'Clear search' }) : null),
    searchResults(DRAFT.q || ''));
}
document.addEventListener('input', e => { if (e.target.id === 'q') { DRAFT.q = e.target.value; const r = $('#sres'); if (r) r.replaceWith(searchResults(DRAFT.q)); } });
document.addEventListener('keydown', e => { if ((e.key === '/' && !e.target.matches('input, textarea, select')) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); go('search', '#q'); } });
Object.assign(PLUSACT, {
  searchOpen() { go('search', '#q'); setTimeout(() => { const q = $('#q'); if (q && document.activeElement !== q) q.focus({ preventScroll: true }); }, 350); }, /* view transitions can finish after go() tries to focus */
  searchTry(el) { DRAFT.q = el.dataset.q; render({ focus: '#q' }); },
  searchClear() { DRAFT.q = ''; render({ focus: '#q' }); },
  searchDrill(el) { startDrill(LEARN.trackOf(el.dataset.topic), el.dataset.topic, 'learn'); go('drill', '#ans'); },
  searchDeck(el) { CD.deck = el.dataset.deck; CD.i = 0; CD.flip = false; go('cards'); },
  exp() { backupNow().then(ok => { if (ok) { S.lastBackup = dkey(); save(); toast('Backup saved'); render(); } }); }
});
ICONS.search = ['M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0', 'm21 21-4.3-4.3']; /* Lucide, see data.js */
ICONS.share = ['M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8', 'M16 6L12 2L8 6', 'M12 2L12 15'];
const searchBtn = () => h('button', { type: 'button', class: 'srch-b', 'data-act': 'searchOpen', 'aria-label': 'Search everything' }, icon('search'));

/* ---------- Pick up where you left off ---------- */
let RESUME_HIDE = false;
function resumeCard() {
  if (RESUME_HIDE) return null;
  let t, sub, btn;
  const ex = S.exam && paperOf(S.exam.pid);
  if (ex) {
    const left = S.exam.end ? mockLeftS(S.exam) : null;
    t = `${S.exam.end ? 'Mock' : 'Paper'} in progress: ${ex.name}`; sub = `Question ${S.exam.i + 1} of ${ex.qs.length}${left != null ? (left > 0 ? ` · ${Math.ceil(left / 60)} min left on the clock` : ' · time is up, mark what you wrote') : ''}`;
    btn = B([icon('play'), 'Carry on'], 'exStart', 'primary sm', { 'data-id': ex.id });
  } else if (S.mp && S.mp.at && daysSince(S.mp.at) <= 7) { t = `Generated ${TRACK_NAME(S.mp.track || 'maths')} paper in progress`; sub = `Question ${S.mp.i + 1} of ${S.mp.qs.length}`; btn = B([icon('play'), 'Carry on'], 'mpResume', 'primary sm'); }
  else if (S.resume && STUDY_BY[S.resume.g] && !S.read[S.resume.g] && daysSince(S.resume.at) <= 2) {
    t = `Carry on reading: ${STUDY_BY[S.resume.g].title}`; sub = 'You opened this guide but have not marked it read.'; btn = B([icon('book'), 'Open'], 'guide', 'primary sm', { 'data-id': S.resume.g });
  } else return null;
  return h('section', { class: 'card resume' }, h('span', { class: 'nag-ic' }, icon('play')),
    h('div', { class: 'grow' }, h('p', { class: 'eyebrow' }, 'Pick up where you left off'), h('b', null, t), h('small', { class: 'muted' }, sub), h('div', { class: 'row' }, btn)),
    B(icon('x'), 'resumeHide', 'ghost icon-only', { 'aria-label': 'Hide' }));
}
PLUSACT.resumeHide = () => { RESUME_HIDE = true; render(); };
{ const g0 = STUDYACT.guide; STUDYACT.guide = el => { S.resume = { g: el.dataset.id, at: dkey() }; save(); g0(el); }; }

/* ---------- Swipe flashcards: right = got it, left = again ---------- */
let SW = null, SWIPED = false;
document.addEventListener('pointerdown', e => { const c = e.target.closest('.flash'); if (c && c.classList.contains('flipped')) SW = { c, x: e.clientX, y: e.clientY, dx: 0 }; });
document.addEventListener('pointermove', e => {
  if (!SW) return; SW.dx = e.clientX - SW.x;
  if (Math.abs(SW.dx) < 8 || Math.abs(e.clientY - SW.y) > Math.abs(SW.dx) * 1.2) return;
  SW.c.style.transition = 'none'; SW.c.style.transform = `translateX(${SW.dx}px) rotate(${SW.dx / 22}deg)`;
  SW.c.dataset.swipe = SW.dx > 40 ? 'ok' : SW.dx < -40 ? 'no' : '';
});
document.addEventListener('pointerup', () => {
  if (!SW) return; const { c, dx } = SW; SW = null;
  if (Math.abs(dx) > 90) {
    SWIPED = true; setTimeout(() => { SWIPED = false; }, 400);
    c.style.transition = 'transform .25s ease-in, opacity .25s'; c.style.transform = `translateX(${dx > 0 ? 520 : -520}px) rotate(${dx > 0 ? 18 : -18}deg)`; c.style.opacity = '0';
    setTimeout(() => runAct('rate', { dataset: { ok: dx > 0 ? '1' : '0' } }), 200);
  } else { c.style.transition = ''; c.style.transform = ''; c.dataset.swipe = ''; }
});
document.addEventListener('pointercancel', () => { if (SW) { SW.c.style.transform = ''; SW.c.dataset.swipe = ''; SW = null; } });
document.addEventListener('click', e => { if (SWIPED && e.target.closest('.flash')) { e.stopPropagation(); e.preventDefault(); } }, true);

/* ---------- Focus lock: no reward pop-ups during a focus set or a timed mock; they are shown after ---------- */
const quietNow = () => !!((S.exam && S.exam.end && Date.now() < S.exam.end) || (T.run && T.mode === 'focus'));
const HELD = [];
if (typeof FX !== 'undefined') { const rev = FX.reveal; FX.reveal = (a, b, c) => quietNow() ? void HELD.push(b ? `${a}: ${b}` : a) : rev(a, b, c); } /* FXS in app.js is this same object */
setInterval(() => {
  const lock = !!(S.exam && S.exam.end && Date.now() < S.exam.end && TAB === 'examq');
  document.body.classList.toggle('lockdown', lock);
  if (!quietNow() && HELD.length) { const n = HELD.length; toast(n === 1 ? `While you focused: ${HELD[0]}` : `While you focused you earned ${n} achievements. See your profile.`, 'big'); HELD.length = 0; }
}, 1000);

/* ---------- Text size ---------- */
const TEXT_SIZES = [['normal', 'Normal'], ['large', 'Large'], ['xl', 'Extra large']];
PLUSACT.textSize = el => { S.text = el.dataset.v; save(); applyTheme(); render(); };

/* ---------- Update ready ---------- */
function showUpdate() {
  if ($('#upd')) return;
  document.body.append(h('div', { id: 'upd', class: 'upd', role: 'status' }, icon('sparkle'), h('span', null, h('b', null, 'A new version is ready'), h('small', null, 'Refresh when you are free. Nothing is lost.')),
    h('button', { type: 'button', class: 'btn primary sm', 'data-act': 'appReload' }, 'Refresh')));
}
PLUSACT.appReload = () => { try { sessionStorage.setItem('archeron-updated', '1'); } catch (e) {} location.reload(); };

/* ---------- Sebastian: the resident rat. Just for fun, always on your side. ---------- */
const SEB_SVG = `<svg viewBox="0 0 120 110" aria-hidden="true">
<path class="sb-tail" d="M34 94 C12 98 4 84 13 74 C20 66 19 57 9 55" fill="none" stroke="#c99aa5" stroke-width="4.4" stroke-linecap="round"/>
<g class="sb-body"><ellipse cx="52" cy="77" rx="28" ry="24" fill="#8b8194"/><ellipse cx="58" cy="83" rx="16" ry="15" fill="#b8aebf"/>
<ellipse cx="46" cy="100" rx="7" ry="3.6" fill="#d5a3ae"/><ellipse cx="68" cy="100" rx="7" ry="3.6" fill="#d5a3ae"/>
<rect x="56" y="76" width="26" height="17" rx="2.5" fill="#2c2238" stroke="var(--y)" stroke-width="1.6" transform="rotate(-8 69 84)"/>
<path d="M69 77.5 L69.5 93" stroke="var(--y)" stroke-width="1" opacity=".7" transform="rotate(-8 69 84)"/>
<ellipse cx="59" cy="78" rx="4.6" ry="3.6" fill="#d5a3ae"/><ellipse cx="79" cy="75" rx="4.6" ry="3.6" fill="#d5a3ae"/>
<path d="M48 61 Q66 70 84 61 L86 67.5 Q66 78 46 67.5 Z" fill="var(--y)"/><path d="M53 67 L48 85 L55 83.5 L59 69.5 Z" fill="var(--y3)"/></g>
<g class="sb-head"><g class="sb-ear"><circle cx="57" cy="34" r="10.5" fill="#958b9e"/><circle cx="57" cy="34" r="6.4" fill="#e3a0b0"/></g>
<g class="sb-ear sb-ear2"><circle cx="77" cy="31" r="10" fill="#958b9e"/><circle cx="77" cy="31" r="6" fill="#e3a0b0"/></g>
<ellipse cx="69" cy="49" rx="22" ry="19" fill="#958b9e"/><path d="M80 44 Q100 46 106 53 Q104 60 84 64 Z" fill="#958b9e"/>
<ellipse cx="84" cy="59" rx="4.2" ry="2.4" fill="#e88fa0" opacity=".35"/><circle cx="105.5" cy="53.5" r="3.4" fill="#e88fa0"/>
<g class="sb-eye"><circle cx="80" cy="46" r="4.3" fill="#120f16"/><circle cx="81.6" cy="44.4" r="1.5" fill="#fff"/></g>
<path class="sb-x" d="M76.5 42.5 L83.5 49.5 M83.5 42.5 L76.5 49.5" stroke="#120f16" stroke-width="2.2" stroke-linecap="round"/>
<path d="M99 56 L117 50 M99 57.5 L119 57.5 M99 59 L116 64.5" stroke="rgba(255,255,255,.5)" stroke-width=".8" stroke-linecap="round"/></g></svg>`;
/* Sebastian's material. He cannot stop talking about his cousin Emmanuel. Clean jokes only.
   Nothing repeats until every line in its group has been used (see fresh() below). */
const SEB_GENERAL = [
  'My book is called Algebra for Rodents. It is three pages long. Two of them are pictures of cheese. Emmanuel wrote it. It shows.',
  'Write down what you remember BEFORE you check your notes. That is the Sebastian Method. Emmanuel says he invented it. He did not.',
  'My arch-nemesis is a pigeon called Derek. Derek has never done a past paper in his life. Do not be Derek.',
  'Fun fact: rats laugh when tickled, but it is too high-pitched for humans to hear. Emmanuel laughs at his own jokes. You can hear that one. Everyone can.',
  'Scientists found rats replay the day\'s mazes in their sleep. Emmanuel replays his grade 9. Out loud. Anyway, sleep helps revision.',
  'My front teeth never stop growing. If I ever go quiet, assume I am stuck in a table leg. Do not tell Emmanuel.',
  'I once opened a crisp packet first try. Emmanuel says it does not count because it was already open. It counts.',
  'Mitochondria is the powerhouse of the cell. Emmanuel is the powerhouse of being annoying. Only one of those is on the exam.',
  'I tried revising once. Fell asleep on the textbook. Woke up with "photosynthesis" printed on my face. Emmanuel took a photo. It is his lock screen.',
  'You are the main character. I am the weird rat in the corner. Emmanuel thinks he is the main character. Emmanuel is a side quest.',
  'Every set is a crumb. Enough crumbs make a feast. That is not a revision tip, I am just hungry.',
  'Emmanuel lives behind a Greggs and has never once been hungry. I think about that a lot. Like, a lot a lot.',
  'Emmanuel has a gym membership. He is a rat. He goes on the treadmill and just lies there. Calls it "cardio".',
  'Emmanuel is on holiday in Majorca. A rat. In Majorca. He sent me a postcard. It was a crumb with "wish you were here" chewed into it.',
  'When I said I was helping someone with their GCSEs, Emmanuel said "cute". CUTE. Let us get you a grade 4 and shut him up forever.',
  'Emmanuel thinks Macbeth is a burger. I love him, but he is wrong, and I need you to be right.',
  'Did I mention my cousin Emmanuel? I did? Well he is doing great. Thanks for asking. You did not ask.',
  'Emmanuel\'s tail is two centimetres longer than mine. Not that I have measured. I have measured. Eleven times.',
  'Emmanuel says the trick to exams is "just being naturally gifted". Emmanuel failed his driving test. He is a RAT. He was not allowed to take it.',
  'Is this a lot of revision? Yes. Is it more than the amount of cheese I have eaten today? Absolutely not. Let us both stop judging each other.',
  'Emmanuel once tried to revise by sleeping with the textbook under his pillow. He woke up with a sore neck and zero knowledge.',
  'My nan used to say "a rat who revises is a rat who thrives". She also said "never trust a pigeon". She was right about both.',
  'I am not saying I am clever. I am saying I once found my way out of a maze and only cried twice.',
  'Emmanuel claims he can read upside down. He just holds the book upside down. It is not the same thing.',
  'Derek the pigeon asked me what a past paper is. I said it is like bread but it makes you smarter. He ate one. He is not smarter.',
  'I made a revision playlist. It is just the sound of a crisp packet, on repeat, for three hours. Very focusing. For me.',
  'New game: every time I mention Emmanuel, you do one question. Wait. That is a terrible deal for you. Forget I said anything.',
  'Emmanuel highlights every single word. The whole page is yellow. He calls it "being thorough". It is a crime.',
  'Your brain is a muscle. Sort of. Not really. But revision makes it stronger, so the metaphor works. I am a rat, not a neuroscientist.',
  'Little and often beats massive and never. That is the best revision advice I know, and I know two pieces of advice.',
  'Emmanuel says "practice makes perfect". Emmanuel has never practised anything. He was just born like that. Annoying.',
  'If you ever feel stuck, remember I once spent a whole week trying to climb a sock. You are doing great by comparison.',
  'Emmanuel and I once had a staring contest. He blinked first. I will be talking about that until I die.',
  'My lucky number is 4, because that is your Maths target. Before that, my lucky number was "cheese". I have grown as a rat.',
  'Emmanuel sent me a voice note. It was eleven minutes long. It was about a crumb. I listened to all of it. That is family.',
  'Emmanuel wrote "I am the best" on a sticky note and stuck it on his mirror. Then he stuck one on mine. I took it down. He put it back. Twice.',
  'Take a sip of water. Go on. Done? Great. I am basically your personal trainer now. I charge in crumbs.',
  'Emmanuel thinks a hypotenuse is a type of dinosaur. I have stopped correcting him. It is easier for everyone.',
  'I respect you in a strictly professional, rat-to-student way. Now do some revision before this gets weird.',
  'Emmanuel once got lost in a cereal box for two days. He says he was "exploring". He was crying.',
  'I tried to teach Derek the pigeon long division. He did a poo on the worksheet. Honestly, fair review.',
  'Emmanuel has a podcast. It has one listener. It is his mum. She skips the intro.'];
const SEB_BREAK = ['Break time. Stretch. Emmanuel does yoga on his breaks. He cannot touch his toes. He is a rat. None of us can.',
  'Drink some water. Emmanuel drinks sparkling water and calls it "fizzy hydration". I am so embarrassed for my family.',
  'Look at something far away. Not your phone. Your phone is close. I measured. Emmanuel helped. He measured wrong.',
  'Five minutes. Walk around. Do NOT open the fridge. The fridge is a trap. I lived in one for a week. Emmanuel still calls me "Chilly".',
  'Break time. Emmanuel spends his breaks posing for photos. Nobody is taking the photos. He just poses.',
  'Rest your eyes. Stare at a wall. Walls are great. I have lived inside several.'];
const SEB_POKE = { 5: 'Are you poking me? You are poking me.', 8: 'I am a rat, not a button. The button is up there. It says Begin. It is lovely. Go and press it.',
  11: 'Poke me again and I am calling Emmanuel. You do not want Emmanuel here. He will bring up his grade 9 within four seconds.',
  14: 'Right. That is it. I am fainting dramatically.', 17: 'I am back. I saw a bright light. It was Emmanuel\'s grade 9 certificate. Horrible. Do a set.' };
const s_ = n => n === 1 ? '' : 's';
/* lines that react to what is going on right now; several versions of each so the same situation reads differently */
function sebSituation() {
  const hr = new Date().getHours(), days = daysToMocks(), plan = todayTrain().reduce((a, x) => a + x.n, 0), n = setsOn(dkey());
  const due = S.mistakes.filter(m => !m.fixed && m.redo <= dkey()).length + S.queue.length, mp = predict('Maths'), rd = readiness().pct, L = [];
  if (hr >= 23 || hr < 5) L.push('It is late. Go to bed. Emmanuel goes to bed at 9 and look how insufferable he is. Hm. Bad argument. Go to bed anyway, sleep is when memories stick.',
    'It is past 11. I am nocturnal and even I think this is late. Your brain saves what you learned while you sleep. Mine saves crumbs.');
  else if (hr < 9) L.push('Morning. Emmanuel has been up since 5 doing push-ups. I have been up since 5 watching Emmanuel do push-ups. We all have our roles.', 'Good morning. I have been awake since 4. Not studying. Just vibrating.');
  if (plan && n >= plan) L.push('Plan done! Emmanuel has never finished a plan. Well, once. He has talked about it every day since. Now YOU get to talk about it every day.',
    'That is the whole plan done. I would throw you a party, but I only know four people and one of them is a woodlouse called Kevin.',
    'Plan complete. You are now legally allowed to lie on the floor. That is what I do. Every day. Regardless.', 'All sets done. I am celebrating by running in a small circle for no reason. As is rat tradition.');
  else if (n > 0) L.push(`${n} set${s_(n)} done. I am telling Emmanuel. He will pretend not to care. He cares. It eats him up inside.`,
    `${n} down. You are on fire. Not literally. I checked. I am very jumpy about fire.`,
    `${n} set${s_(n)} already. If revision were cheese, you would be a small block of cheddar by now. Mature cheddar. Respect.`,
    `${n} done. I would high-five you, but my hand is the size of a raisin. Imagine it anyway. Powerful raisin high-five.`);
  else L.push('Emmanuel would have pressed Begin by now. Not that it is a competition. It is, though. It always has been.',
    'Squeak. That is rat for "press Begin". It is also rat for "hello", "cheese" and "have you met my cousin Emmanuel".',
    'I have been staring at that Begin button for an hour. It has not pressed itself. Lazy button.',
    'One set is 25 minutes. I once hid under a fridge for three days because I heard a crisp packet. You can do 25 minutes.',
    'If you press Begin I will do a little dance. I will not, I have no rhythm. But I will think about it really hard.',
    'Today\'s sets are not going to do themselves. I checked. I asked them nicely. Nothing.');
  if (mp && mp.g !== 'U' && mp.g >= 4) L.push(`Maths at a ${mp.g}?! Wait till Emmanuel hears. Actually, do not tell him. He will make it about himself.`,
    `Maths is at a ${mp.g}. I would do a backflip, but last time I landed in a teapot and we do not talk about the teapot.`, `A ${mp.g} in Maths. That is a no-resit grade. Now we guard it like the last crumb on Earth.`);
  else {
    L.push('A grade 4 in Maths means no resit. No resit means freedom. Freedom means cheese. Maybe freedom means something else for you. I do not know your life.',
      'Fractions are just pizza with anxiety. Percentages are pizza out of 100. Everything is pizza if you are brave enough.',
      'Nobody has ever regretted doing a Maths set. Except me. I did one and fell into the protractor drawer.');
    if (mp) L.push(`Maths is at a ${mp.g} on your papers. Emmanuel got a 9, but he also lives behind a Greggs and has an unfair amount of confidence. You need a 4. A 4 is plenty.`,
      `Maths is sitting at a ${mp.g}. I am sitting at a U, but in my defence, I ate the calculator.`);
  }
  if (due) L.push(`${due} mistake${s_(due)} waiting to be fixed. Emmanuel says he has never made a mistake. Emmanuel once fell into a bin. On purpose. Fix yours.`,
    `${due} mistake${s_(due)} in the fix queue. I would fix them myself, but last time I tried I accidentally ate question 3.`,
    `You have ${due} mistake${s_(due)} to win back. Mistakes are just marks you have not collected yet. I read that on a poster. The poster was in a bin. Still true.`);
  if (days > 0) L.push(`Mocks in ${days} days. That is ${(days * 24).toLocaleString('en-GB')} hours. I counted on my toes. I ran out of toes. Emmanuel lent me his. Weird day.`,
    `${days} days until mocks. I am not panicking. I am just chewing a sock really fast. Normal behaviour.`,
    `Mocks in ${days} days. That is ${days} chances to get one per cent better, or ${days} chances to listen to Emmanuel brag. Let us do the first one.`);
  if (!rd) L.push('You are 0% mock ready. Everyone starts at zero. Even Emmanuel. He will deny it. Sit one timed mock and watch it jump.', 'Readiness: 0%. Same as me before my morning crumb. One timed mock and that number moves. Promise.');
  else L.push(`You are ${rd}% mock ready. That is higher than Emmanuel was at this point. I made that up. Feels good though, doesn't it.`,
    `${rd}% mock ready. I am about 4% ready for anything, ever, and I am thriving. You are doing way better than me.`, `Readiness is at ${rd}%. Every set nudges it up. Even the boring ones. Especially the boring ones.`);
  return L;
}

/* Memory: what he has said, per device. Cosmetic, so plain localStorage is fine; it fails quietly. */
const strHash = s => { let x = 7; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
const sebSeen = new Set((() => { try { const v = JSON.parse(localStorage.getItem('archeron-seb')); return Array.isArray(v) ? v : []; } catch (e) { return []; } })());
function sebMark(t) { const k = strHash(t); sebSeen.delete(k); sebSeen.add(k); try { localStorage.setItem('archeron-seb', JSON.stringify([...sebSeen].slice(-800))); } catch (e) {} }
const rnd = a => a[Math.floor(Math.random() * a.length)];
/* an unseen item; once the whole group has been seen, forget that group and start again (never the line just shown) */
function fresh(list, avoid, reset = true) {
  if (!list || !list.length) return null;
  let pool = list.filter(t => t !== avoid && !sebSeen.has(strHash(t)));
  if (!pool.length && reset) { for (const t of list) sebSeen.delete(strHash(t)); pool = list.filter(t => t !== avoid); }
  return pool.length ? rnd(pool) : null;
}
let SEB_CUR = null, SEB_TAPS = 0, SEB_LAST = 0;
function sebPick(ctx, avoid) {
  if (ctx === 'break') { const t = fresh(Math.random() < .6 ? SEB_BREAK : SEB_GENERAL, avoid) || fresh(SEB_BREAK, avoid); sebMark(t); return t; }
  const top = sessRank()[0], r = Math.random();
  const order = r < .4 ? ['now', 'joke', 'fact'] : r < .78 ? ['joke', 'now', 'fact'] : ['fact', 'joke', 'now'];
  /* unused lines from any group first; a group only starts again once every group has run dry */
  for (const reset of [false, true]) for (const k of order) {
    if (k === 'fact') { const f = top && factPick(SUBJ_BY[top].name, top, avoid, reset); if (f) return `${f.head}: ${f.text}`; continue; }
    const t = fresh(k === 'now' ? sebSituation() : SEB_GENERAL, avoid, reset); if (t) { sebMark(t); return t; }
  }
  return avoid || '';
}
function sebShowLine(sec, line) { sec.querySelector('.seb-say p').textContent = line; }
function sebastian(ctx = 'home') {
  if (S.seb === false) return null;
  const rat = h('button', { type: 'button', class: 'seb-rat', 'data-act': 'sebTap', 'data-ctx': ctx, 'aria-label': 'Sebastian the rat. Tap him' }); rat.innerHTML = SEB_SVG;
  const sec = h('section', { class: 'seb' }, rat,
    h('div', { class: 'seb-say', role: 'status', 'aria-live': 'polite' }, h('b', null, 'Sebastian'), h('p', null, '')));
  if (!SEB_CUR || SEB_CUR.ctx !== ctx || Date.now() - SEB_CUR.at > 45000) { /* a new line when you come back, the same one while you are here */
    SEB_CUR = { ctx, at: Date.now(), line: sebPick(ctx, SEB_CUR && SEB_CUR.line) }; sebShowLine(sec, SEB_CUR.line);
  } else sebShowLine(sec, SEB_CUR.line);
  return sec;
}
const SEB_MOVES = ['hop', 'spin', 'squish', 'wiggle'];
Object.assign(PLUSACT, {
  sebTap(el) {
    const now = Date.now(); SEB_TAPS = now - SEB_LAST < 3000 ? SEB_TAPS + 1 : 1; SEB_LAST = now;
    const sec = el.closest('.seb'), line = SEB_POKE[SEB_TAPS] || sebPick(el.dataset.ctx, SEB_CUR && SEB_CUR.line);
    SEB_CUR = { ctx: el.dataset.ctx, at: now, line }; sebShowLine(sec, line);
    const move = SEB_TAPS === 14 ? 'faint' : rnd(SEB_MOVES.filter(m => !el.classList.contains(m)));
    el.classList.remove(...SEB_MOVES, 'faint'); void el.offsetWidth; el.classList.add(move);
    if (SEB_TAPS >= 17) SEB_TAPS = 0;
  },
  sebShow(el) { S.seb = el.dataset.v === '1'; save(); render(); }
});

/* ---------- Sebastian's topic facts: real facts about the people and history behind what you are studying ---------- */
/* [subjects, topic pattern or null for any topic in the subject, fact]. Facts checked; legends are called legends. */
const SEB_FACTS = [
  ['maths', /pythag|trigonometr/, 'Pythagoras led a group of followers in ancient Greece, and legend says they were not allowed to eat beans. The Babylonians were using his triangle rule more than 1,000 years before he was born, though.'],
  ['maths', /trigonometr/, '"Trigonometry" is Greek for "triangle measuring". Ancient astronomers used it to estimate the distance to the Moon.'],
  ['maths', /percent|%|interest|multiplier/, 'The % sign comes from Italian merchants writing "per cento", meaning per hundred. Centuries of lazy handwriting squashed it down into %.'],
  ['maths|business', /interest/, 'Albert Einstein is often quoted calling compound interest "the eighth wonder of the world". There is no evidence he ever said it. The internet just really wanted him to.'],
  ['maths', /fraction/, 'The flat line in a fraction is called a vinculum. The slanted one, like in 3/4, is called a solidus. Use those words to scare people.'],
  ['maths', /ratio|proportion/, 'The golden ratio, about 1.618, shows up in nature, like the spirals of seeds in a sunflower head and the scales of a pine cone.'],
  ['maths', /algebra|equation|expand|substitut|unknown|factoris|simplif/, 'The word "algebra" comes from "al-jabr" in the title of a book by al-Khwarizmi, a mathematician in 9th-century Baghdad. His name also gave us the word "algorithm".'],
  ['maths', /equation|unknown|solv/, 'The equals sign was invented in 1557 by the Welsh mathematician Robert Recorde. He picked two parallel lines because "no two things can be more equal".'],
  ['maths', /sequence|nth/, 'The Fibonacci sequence (1, 1, 2, 3, 5, 8...) is named after Leonardo of Pisa, who made it famous in 1202 with a puzzle about breeding rabbits. Rabbits. Not rats. I am offended.'],
  ['maths', /circle/, 'Pi Day is 14 March, because Americans write that date as 3/14. It is also Albert Einstein\'s birthday.'],
  ['maths', /circle/, 'Pi goes on forever without repeating. Computers have worked it out to more than 100 trillion digits. You need about two of them. 3.14. Done.'],
  ['maths', /angle|polygon/, 'There are 360 degrees in a circle probably because of the ancient Babylonians, who counted in 60s. 360 divides neatly by 2, 3, 4, 5, 6, 8, 9, 10, 12 and loads more.'],
  ['maths', /negative|number skill/, 'Over 2,000 years ago, Chinese mathematicians used red counting rods for positive numbers and black ones for negatives. In the 1500s, some European mathematicians were still calling negative numbers "absurd".'],
  ['maths', /bidmas|order of operations|number skill/, 'BIDMAS is called BODMAS in lots of places and PEMDAS in America. Same rules, different letters. Everyone still argues about it online.'],
  ['maths|physics', /standard form/, 'A googol is 1 × 10^100. The name was made up by a 9-year-old, Milton Sirotta, nephew of the mathematician Edward Kasner. Google is named after it, spelled wrong.'],
  ['maths', /probab/, 'Probability theory started in 1654 with letters between Blaise Pascal and Pierre de Fermat about how to fairly split the prize money from a game of chance that was stopped halfway.'],
  ['maths|geography|biology', /mean|median|mode|average|range|statistic|frequency|population|rainfall/, 'Florence Nightingale was a statistics pioneer. Her diagrams proved more soldiers were dying from disease than from battle wounds, and in 1858 she became the first woman in the Royal Statistical Society.'],
  ['maths', /round/, 'In 1982 the Vancouver Stock Exchange launched an index at 1,000, then kept chopping off decimals instead of rounding properly. Within two years it showed roughly half its real value. Rounding matters.'],
  ['maths|physics', /speed|distance|compound measure|unit/, 'Usain Bolt\'s 100 m world record of 9.58 seconds works out at about 10.4 metres per second, or roughly 23 miles per hour.'],
  ['maths', /area|volume|perimeter|trapez|triangle/, 'The Great Pyramid of Giza was the tallest human-made structure in the world for about 3,800 years.'],
  ['maths', /graph|y = mx/, 'Graphs with x and y axes are called Cartesian graphs, after René Descartes. Legend says he got the idea watching a fly crawl across his ceiling.'],
  ['maths', null, 'Zero as a proper number was developed in India. The mathematician Brahmagupta wrote rules for calculating with it in 628 AD.'],
  ['physics', /newton|force|resultant|momentum|motion|acceleration|weight/, 'Isaac Newton studied at Trinity College, Cambridge. When plague shut the university in 1665, he went home to Woolsthorpe in Lincolnshire and worked out huge chunks of his ideas on gravity, light and calculus. Best lockdown ever.'],
  ['physics', /newton|force|resultant|momentum|motion/, 'Newton later ran the Royal Mint and personally hunted down people forging coins. He reportedly went undercover in pubs to gather evidence.'],
  ['physics', /weight|gravit|newton/, 'The apple story is mostly true: Newton told friends that seeing an apple fall in his garden got him thinking about gravity. It never hit him on the head. That bit was added later.'],
  ['physics', /energy|work done|kinetic|potential energy/, 'The joule is named after James Prescott Joule, a brewer\'s son from Salford who showed work can be turned into heat. Legend says he took a thermometer on his honeymoon to measure waterfalls.'],
  ['physics', /power/, 'The watt is named after James Watt, the Scottish engineer who massively improved the steam engine. He also came up with "horsepower" to help sell it.'],
  ['physics', /charge|electric|circuit|potential difference/, 'Alessandro Volta built the first battery in 1800 by stacking zinc and copper discs with salty cardboard or cloth between them. The volt is named after him.'],
  ['physics', /resistance|circuit|electric/, 'Georg Ohm was a maths and physics teacher when he did the experiments behind V = IR. Your teacher could be next. Be nice to them.'],
  ['physics', /charge|electric/, 'Benjamin Franklin is the reason electrons count as "negative". He chose the labels before anyone knew electrons existed, and we have been stuck with it ever since.'],
  ['physics', /wave|spectrum|light/, 'Light from the Sun takes about 8 minutes to reach Earth. So if the Sun vanished, you would get 8 more minutes of revision. Use them wisely.'],
  ['physics', /wave|spectrum|radio/, 'Heinrich Hertz was the first to deliberately make and detect radio waves, in the 1880s. The hertz, the unit of frequency, is named after him.'],
  ['physics', /magnet/, 'Earth\'s magnetic north pole wanders. It has been drifting tens of kilometres a year, so navigation maps have to be updated regularly.'],
  ['physics|chemistry', /particle|radiation|radioactiv|atom/, 'Marie Curie is the only person to win Nobel Prizes in two different sciences: Physics in 1903 and Chemistry in 1911. Her notebooks are still radioactive and are kept in lead-lined boxes.'],
  ['physics', /density|particle model/, 'Archimedes supposedly shouted "Eureka!" ("I have found it!") in the bath after working out how to test whether a king\'s crown was pure gold, using water displacement. Legend, not on the exam.'],
  ['physics', /spring|force/, 'Hooke\'s law is named after Robert Hooke, who also named biological "cells". He and Isaac Newton could not stand each other.'],
  ['physics', /speed|wave/, 'Sound travels at about 340 metres per second in air. Count the seconds between lightning and thunder, divide by 3, and you get roughly how many kilometres away the storm is.'],
  ['chemistry', /periodic|group|atom|electron/, 'Dmitri Mendeleev left gaps in his periodic table for elements nobody had discovered yet, and predicted what they would be like. When gallium and germanium were found, he was spot on.'],
  ['chemistry|physics', /atom|electron|nucle/, 'Rutherford\'s gold foil experiment showed atoms are mostly empty space. He said seeing particles bounce back was like firing a shell at tissue paper and having it come back and hit you.'],
  ['chemistry', /bond|structure|ionic|formula|naming/, 'Table salt is sodium, a metal that reacts violently with water, bonded to chlorine, a poisonous gas. Together they go on your chips.'],
  ['chemistry', /bond|structure|propert/, 'Diamond and the graphite in pencils are both pure carbon. The only difference is how the carbon atoms are bonded together.'],
  ['chemistry', /electrolysis/, 'Humphry Davy used electrolysis to discover potassium and sodium in 1807. His cousin wrote that he danced around the lab with joy.'],
  ['chemistry', /acid|salt|reactivity|chemical change/, 'The pH scale was invented in 1909 by Søren Sørensen while he worked at the Carlsberg brewery\'s laboratory in Copenhagen.'],
  ['chemistry|biology', /rate|energy change|catalys|enzyme/, 'Enzymes are biological catalysts. Without them, some reactions in your body would take millions of years. With them, it takes a fraction of a second.'],
  ['chemistry', /crude oil|fuel/, 'Crude oil mostly formed from tiny sea creatures like plankton, buried and squashed for millions of years. Not dinosaurs. Sorry.'],
  ['chemistry', /atmosphere|resource/, 'Earth\'s early atmosphere had almost no oxygen. It built up over hundreds of millions of years thanks to algae and, later, plants doing photosynthesis.'],
  ['chemistry', /mixture|separation|chromatograph|rf value|analysis/, 'Chromatography was invented by the botanist Mikhail Tsvet to separate plant pigments. "Chroma" is Greek for colour, and "tsvet" is Russian for colour. A built-in pun.'],
  ['chemistry', /formula|equation|balanc|mass|concentration|calculation/, 'Antoine Lavoisier showed that mass is conserved in chemical reactions, which is exactly why equations have to balance. He also named oxygen and hydrogen.'],
  ['chemistry', /gas test/, 'The squeaky pop test works because hydrogen burns so fast with oxygen that it makes a tiny explosion. Rat-sized. Very safe. Mostly.'],
  ['chemistry', null, 'The Haber process makes ammonia for fertiliser. It is estimated that food grown with it feeds around half the people on Earth.'],
  ['biology', /cell|magnification|microscop/, 'Robert Hooke named "cells" in 1665 after looking at cork under a microscope. The tiny boxes reminded him of the small rooms monks lived in, which were called cells.'],
  ['biology', /cell|microscop|disease/, 'Antonie van Leeuwenhoek, a Dutch cloth merchant, was the first person to see bacteria, using microscopes he made himself in the 1670s.'],
  ['biology', /diffusion|osmosis|transport/, 'One estimate says your body has around 37 trillion cells, and every single one relies on diffusion to get oxygen in and carbon dioxide out.'],
  ['biology', /enzyme|digest/, 'The word "enzyme" comes from Greek for "in yeast", because they were first studied in fermenting yeast.'],
  ['biology', /photosynth|respiration|bioenerg|plant/, 'About half of the oxygen on Earth is made by tiny plankton in the oceans, not by trees.'],
  ['biology', /heart|blood|lung|organisation/, 'In 1628, William Harvey showed that blood circulates around the body. Before that, many people believed the liver kept making fresh blood that the body used up.'],
  ['biology', /disease|immun|medicine|infection/, 'Edward Jenner tested the first vaccine in 1796, using cowpox. "Vaccine" comes from "vacca", the Latin word for cow.'],
  ['biology', /disease|immun|medicine|infection/, 'Alexander Fleming discovered penicillin in 1928 when mould grew on a dish of bacteria he had left out while he was on holiday. Messy desks: occasionally world-changing.'],
  ['biology', /hormone|homeostasis|glucose/, 'Insulin was discovered in 1921 by Frederick Banting and Charles Best in Toronto. They sold the patent for just $1 each so it could help as many people as possible.'],
  ['biology', /nerv|reflex|homeostasis/, 'Some nerve signals travel at over 100 metres per second. That is roughly ten times faster than Usain Bolt.'],
  ['biology', /inherit|genetic|variation/, 'Gregor Mendel, a monk, worked out the basic rules of inheritance by growing and studying tens of thousands of pea plants in his monastery garden.'],
  ['biology', /inherit|genetic|dna/, 'Rosalind Franklin\'s X-ray image, known as Photo 51, was key to discovering that DNA is shaped like a double helix.'],
  ['biology', /evolution|selective|variation/, 'Charles Darwin studied at Cambridge and spent nearly five years sailing around the world on HMS Beagle, collecting the evidence that led to his theory of evolution.'],
  ['biology', /ecolog|ecosystem|cycle|sampling/, 'A single teaspoon of healthy soil can contain more living organisms than there are people on Earth.'],
  ['englit', /macbeth/, 'Shakespeare probably wrote Macbeth around 1606, partly with King James I in mind. James was so into witches that he wrote a whole book about them called Daemonologie.'],
  ['englit', /macbeth/, 'Actors traditionally refuse to say "Macbeth" inside a theatre and call it "the Scottish play" instead, because of an old superstition that the play is cursed.'],
  ['englit', /christmas carol|scrooge|stave/, 'Dickens wrote A Christmas Carol in about six weeks in 1843, and paid for it to be published himself.'],
  ['englit', /christmas carol|scrooge|stave/, 'When Dickens was 12, his dad was sent to a debtors\' prison and Dickens had to work in a factory sticking labels on pots of boot polish. You can see why he cared so much about poverty.'],
  ['englit', /journey|stanhope|sherriff/, 'R. C. Sherriff served as an officer in the First World War and was wounded at Passchendaele in 1917. He started writing plays to raise money for his rowing club.'],
  ['englit', /conflict|poet|poem/, 'Wilfred Owen, who wrote "Exposure", was killed one week before the First World War ended. His mother got the telegram on Armistice Day, as church bells rang for peace.'],
  ['englit', /conflict|poet|poem/, 'Byron based "The Destruction of Sennacherib" (1815) on a story in the Bible, in which an Assyrian army besieging Jerusalem dies in a single night.'],
  ['englit', /essay|literature/, '"Essay" comes from the French "essayer", meaning "to try". So technically every essay is just an attempt. No pressure.'],
  ['englit|englang', null, 'Shakespeare is credited with the earliest recorded uses of hundreds of English words, including "lonely" and "bedroom".'],
  ['englang', /sound/, 'Animal noises change by language. A dog says "woof" in English, "wan wan" in Japanese and "guau" in Spanish.'],
  ['englang', /sight|colour|light/, 'Homer, the ancient Greek poet, famously described the sea as "wine-dark" rather than blue. Writers have been choosing surprising colour words for about 2,800 years.'],
  ['englang', null, 'The words "run" and "set" have some of the longest entries in the Oxford English Dictionary, with hundreds of meanings each.'],
  ['geography', /tectonic|hazard|earthquake|volcan/, 'Charles Richter created the Richter scale in 1935. Each whole number up means about ten times more ground shaking.'],
  ['geography', /tectonic|hazard|earthquake|volcan/, 'Iceland sits on the Mid-Atlantic Ridge, so it is being pulled apart by about 2 centimetres a year. At Silfra you can snorkel in the gap between two tectonic plates.'],
  ['geography', /weather|climate|rainfall|hazard/, 'The UK\'s highest temperature ever recorded is 40.3°C, at Coningsby in Lincolnshire, in July 2022.'],
  ['geography', /coast/, 'The Holderness coast in Yorkshire is one of the fastest-eroding coastlines in Europe, losing around 1 to 2 metres a year in places.'],
  ['geography', /river|coast/, 'The River Thames used to freeze so solid that Londoners held "frost fairs" on it, with stalls and games on the ice. The last one was in 1814.'],
  ['geography', /urban|population|development|natural increase/, 'Since about 2007, more than half of all the people on Earth have lived in towns and cities.'],
  ['geography', /living world|ecosystem/, 'Tropical rainforests cover a small slice of Earth\'s land, but they are home to around half of its plant and animal species.'],
  ['business', /enterprise|ownership|entrepreneur/, 'James Dyson built 5,127 prototypes of his bagless vacuum cleaner before he got it right. Emmanuel gave up on a sandwich after one attempt.'],
  ['business', /marketing/, 'Nike\'s swoosh logo was designed in 1971 by a student, Carolyn Davidson. She was paid $35.'],
  ['business', /finance|cash|profit|revenue|break-even|margin|return|calculation/, 'Luca Pacioli published the first description of double-entry bookkeeping in 1494. He was friends with Leonardo da Vinci and taught him maths.'],
  ['business', /operations|people/, 'Henry Ford\'s moving assembly line cut the time to build a Model T car from about 12 hours to about an hour and a half.'],
  ['business', /external|finance/, 'The Bank of England, which sets the UK\'s base interest rate, was founded in 1694 to raise money for a war against France.'],
  ['re', /christian/, 'The Bible is the most translated book in the world. The full Bible is available in over 700 languages.'],
  ['re', /christian/, 'The Bible never says what date Jesus was born. The first recorded Christmas on 25 December was in Rome in the 300s AD.'],
  ['re', /islam/, 'The Qur\'an was revealed in Arabic, and many Muslims memorise all of it. Someone who has done that is called a hafiz.'],
  ['re', /islam/, 'Ramadan moves about 11 days earlier each year, because the Islamic calendar follows the Moon.'],
  ['re', /islam/, 'Around two million Muslims perform Hajj, the pilgrimage to Makkah, each year.'],
  ['re', /theme|key term|answering/, 'The word "ethics" comes from the Greek "ethos", meaning character or custom.']];
const SEBF_HEADS = ['Sebastian\'s fun fact', 'Fun fact, from a rat', 'Okay, nerd moment', 'Did you know?', 'Rat fact of the moment', 'Quick history lesson'];
const SEBF_TAILS = ['Emmanuel says he knew that. He did not.', 'I told Emmanuel this and he said "cool" and ate a napkin.', 'Not on the exam. But now you will never forget the topic.',
  'Emmanuel thinks this fact is about him. It is not.', 'I learned that from a book. Well, I ate a book. Same thing.', 'Tell someone that today. Not Emmanuel. He will pretend he already knew.',
  'Derek the pigeon has never heard of this. Derek has never heard of anything.', 'Anyway. Back to it. You are doing great.'];
/* topic facts first, then the rest of the subject; nothing repeats until the subject's facts are used up */
function factPick(text, subj, avoidText, reset = true) {
  const t = String(text).toLowerCase(), mine = f => f[0].split('|').includes(subj);
  const topical = SEB_FACTS.filter(f => mine(f) && f[1] && f[1].test(t)).map(f => f[2]), all = SEB_FACTS.filter(mine).map(f => f[2]);
  if (!all.length) return null;
  const avoid = all.find(x => avoidText && String(avoidText).includes(x));
  const unseenTop = topical.filter(x => x !== avoid && !sebSeen.has(strHash(x)));
  const raw = unseenTop.length ? rnd(unseenTop) : fresh(all, avoid, reset);
  if (!raw) return null;
  sebMark(raw);
  const tail = Math.random() < .4 ? fresh(SEBF_TAILS) : null; if (tail) sebMark(tail);
  return { head: rnd(SEBF_HEADS), text: raw + (tail ? ' ' + tail : '') };
}
const SEBF_CUR = {}, SEBF_CTX = {}; /* the fact on screen for each guide or question, so redraws do not swap it */
function sebFactCard(text, subj, key) {
  if (S.seb === false) return null;
  SEBF_CTX[key] = [text, subj];
  const f = SEBF_CUR[key] || (SEBF_CUR[key] = factPick(text, subj)); if (!f) return null;
  const rat = h('button', { type: 'button', class: 'seb-rat mini', 'data-act': 'sebFact', 'data-k': key, 'aria-label': 'Sebastian. Tap for another fact' }); rat.innerHTML = SEB_SVG;
  return h('section', { class: 'seb fact' }, rat, h('div', { class: 'seb-say', role: 'note' }, h('b', null, f.head), h('p', null, f.text)));
}
/* in practice: every fourth question, once you have answered */
function drillFact() {
  if (!DR || !DR.q || DR.state === 'ask' || DR.count % 4 !== 3) return null;
  const id = DR.q.id, g = STUDY.find(x => x.topics.includes(id));
  return sebFactCard(`${LEARN.name(id)} ${g ? g.title : ''}`, LEARN.trackOf(id), 'd' + id + DR.count);
}
{ const g1 = STUDYACT.guide; STUDYACT.guide = el => { delete SEBF_CUR['g' + el.dataset.id]; g1(el); }; }
PLUSACT.sebFact = el => {
  const k = el.dataset.k, c = SEBF_CTX[k]; if (!c) return;
  const f = factPick(c[0], c[1], SEBF_CUR[k] && SEBF_CUR[k].text); if (!f) return;
  SEBF_CUR[k] = f; const sec = el.closest('.seb');
  sec.querySelector('.seb-say b').textContent = f.head; sec.querySelector('.seb-say p').textContent = f.text;
  el.classList.remove(...SEB_MOVES); void el.offsetWidth; el.classList.add(rnd(SEB_MOVES));
};

/* ---------- One Fix page: topics to retrain (the fix ladder, app.js fixStep), mistakes to redo, marks lost on papers ---------- */
const fixCount = () => S.queue.length + S.mistakes.filter(m => !m.fixed && m.redo <= dkey()).length;
/* the stages behind you filled, the one you are on marked; the fact ladder also shows its 2 right-in-a-row dots */
function fixLadder(x) {
  const st = x.st || 1, r = Math.min(2, x.r || 0), calc = fxRoute(x.id), N = fixNames(x.id);
  return h('div', { class: 'fl', role: 'img', 'aria-label': calc ? `${N[st - 1]} stage` : `${N[st - 1]} stage, ${r} of 2 right in a row` },
    N.map((l, i) => h('span', { class: 'fl-s' + (i + 1 < st ? ' done' : i + 1 === st ? ' on' : '') }, l,
      i + 1 === st && !calc && h('i', { class: 'fl-dots' }, [0, 1].map(j => h('em', { class: j < r ? 'hit' : '' }))))));
}
const fixWhy = o => [o.x.why, o.lost ? `${o.lost} mark${o.lost > 1 ? 's' : ''} lost on papers this month` : '', `since ${fmtDate(o.x.date)}`].filter(Boolean).join(' · ');
const fixGuide = id => STUDY.find(g => g.topics.includes(id));
function fixTopics() {
  const R = fixRanked(), top = R.slice(0, 3), rest = R.slice(3), bySubj = {};
  for (const o of rest) (bySubj[LEARN.trackOf(o.x.id)] = bySubj[LEARN.trackOf(o.x.id)] || []).push(o);
  const act = o => fxWait(o.x) ? 'Practise it' : fxRoute(o.x.id) ? ['Fix it', 'See how it is done', 'Fix it line by line'][o.x.st === 1 ? o.x.how === 'know' ? 1 : 2 : 0] : `Drill it · ${FIX_ST[(o.x.st || 1) - 1]}`;
  return [
    card('Fix next', h('span', { class: 'muted' }, 'biggest first'),
      h('p', { class: 'muted xs' }, 'Maths and Science calculations: one full question with no topic name. Get it wrong and you find the exact step that broke, fix that step, then try again. Facts climb Warm-up, Standard, Exam. Nothing counts as fixed until it is right again on a later day.'),
      h('ol', { class: 'fx-next' }, top.map((o, k) => { const g = fixGuide(o.x.id);
        return h('li', { class: 'fx-in', style: `--d:${k}` },
          h('div', { class: 'fx-top' }, h('b', null, LEARN.name(o.x.id)), h('span', { class: 'muted xs' }, TRACK_NAME(LEARN.trackOf(o.x.id)))),
          fixLadder(o.x), h('small', { class: 'muted' }, fxWait(o.x) ? (o.x.how === 'slip' || o.x.how === 'misread' ? 'You know this one: it was a slip. A surprise check comes on another day.' : 'Done for today. A surprise check comes on another day.') : fixWhy(o)),
          o.method && h('p', { class: 'fx-method' }, h('b', null, 'Method first. '), `${skill(o.x.id).n} tries, ${Math.round(skill(o.x.id).ok / skill(o.x.id).n * 100)}% right: more practice will not fix this. Re-learn the method${g ? ' in the guide' : ''}, then drill: it opens with a worked example.`),
          h('div', { class: 'row' }, o.method && g ? [B([icon('book'), 'Re-learn the method'], 'guide', 'primary sm', { 'data-id': g.id }), B([icon('play'), 'Drill it'], 'drill', 'ghost sm', { 'data-topic': o.x.id })]
            : [B([icon('play'), act(o)], 'drill', 'primary sm', { 'data-topic': o.x.id }), g && B([icon('book'), 'Guide'], 'guide', 'ghost sm', { 'data-id': g.id })])); })),
      h('div', { class: 'row' }, B([icon('play'), 'Today\'s fixes'], 'drill', 'primary', { 'data-track': 'fixday' }),
        S.queue.length > 4 && B('Mix them all', 'drill', 'ghost', { 'data-track': 'fix' }))),
    rest.length > 0 && card('The rest', h('span', { class: 'muted' }, 'by subject'),
      Object.entries(bySubj).map(([sid, L]) => acc('fixg-' + sid, h('b', null, TRACK_NAME(sid)), h('ul', { class: 'fx-list' }, L.map(o => h('li', null,
        h('button', { type: 'button', class: 'fx-row', 'data-act': 'drill', 'data-topic': o.x.id }, h('span', { class: 'grow' }, h('b', null, LEARN.name(o.x.id)), h('small', null, fixWhy(o))),
          h('span', { class: 'fx-pips', role: 'img', 'aria-label': fixNames(o.x.id)[(o.x.st || 1) - 1] + ' stage' }, [1, 2, 3].map(i => h('i', { class: i < (o.x.st || 1) ? 'done' : i === (o.x.st || 1) ? 'on' : '' }))),
          h('small', { class: 'fx-st' }, o.method ? 'Method first' : fixNames(o.x.id)[(o.x.st || 1) - 1]))))), { cls: '' })))];
}
function vFixAll() {
  const open = S.mistakes.filter(m => !m.fixed).sort((a, b) => a.redo < b.redo ? -1 : 1), M = DRAFT.mis;
  const ev = d => (S.days[d] && S.days[d].ev && S.days[d].ev.fix) || 0, wk = Array.from({ length: 7 }, (_, i) => ev(addDays(-i))).reduce((a, b) => a + b, 0);
  const all = Object.keys(S.days).reduce((a, d) => a + ev(d), 0) + S.fixedCount, log = arr(S.tc.fixlog).filter(e => Array.isArray(e) && LEARN.TOPIC[e[0]] && isKey(e[1])).slice(-6).reverse(); /* the log is synced and merged: trust nothing in it */
  return h('div', { class: 'stack narrow w2' },
    subHero('Mocks', 'Fix', 'mocks', 'Everything you have got wrong, in one place. Each thing you fix is a mark you take back on the day.'),
    h('div', { class: 'tiles fix-tiles' }, /* progress that can never be lost, not counts of what is left */
      h('div', { class: 'tile' }, h('b', { 'data-count': wk }, String(wk)), h('span', null, 'fixed this week')),
      h('div', { class: 'tile' }, h('b', { 'data-count': all }, String(all)), h('span', null, 'fixed in total')),
      h('div', { class: 'tile' }, h('b', null, String(S.queue.filter(x => x.st === 3).length)), h('span', null, 'at the last stage'))),
    h('div', { class: 'twocol' }, h('div', { class: 'twocol-c' }, S.queue.length ? fixTopics() : card('Topics to fix', null, h('p', { class: 'muted' }, 'Nothing to fix. Topics you lose marks on, in practice or on papers, land here by themselves.'))),
    h('div', { class: 'twocol-c' }, log.length > 0 && card('Recently fixed', null, h('ul', { class: 'fx-log' }, log.map(([id, d]) => h('li', null, icon('check'), h('b', null, LEARN.name(id)), h('small', { class: 'muted' }, fmtDate(d)))))),
    card('Mistakes to redo', h('span', { class: 'muted' }, 'ones you added'), open.length ? fixList(open) : h('p', { class: 'muted' }, 'Nothing waiting. After a paper or homework, add what tripped you up below.'),
      acc('fix-add', h('b', null, 'Add a mistake'), [
        h('div', { class: 'grid2' }, field('Subject', selectSubj('mis.subj', M.subj)), field('Topic', h('input', { 'data-draft': 'mis.topic', value: M.topic, placeholder: 'e.g. Ratio', maxlength: 80 }))),
        field('What went wrong', h('textarea', { rows: 2, 'data-draft': 'mis.note', value: M.note, placeholder: 'e.g. Shared in the wrong order', maxlength: 300 })),
        B('Add · redo in 3 days', 'addMis', 'primary wide')], { open: !open.length })),
    lostCard())));
}

/* ---------- Stats tab: Overview, Readiness, Learned, This week, Papers ---------- */
const PROG_TABS = [['numbers', 'Overview'], ['ready', 'Readiness'], ['stats', 'Learned'], ['week', 'Weekly review'], ['papers', 'Papers']];
const tabRow = (list, cur, label) => h('div', { class: 'chips scroll ptabs', role: 'tablist', 'aria-label': label }, list.map(([t, l]) => chip(l, t === cur, 'go', { 'data-tab': t, role: 'tab', 'aria-selected': String(t === cur) })));
const withTabs = (list, label) => (id, fn) => () => { const v = fn(); v.classList.add('dash'); /* one layout on every tab, so switching tabs does not jump; a card grid on a computer */ const top = v.firstElementChild; if (top) top.after(tabRow(list, id, label)); return v; };
const progView = withTabs(PROG_TABS, 'Stats');
const planView = withTabs([['today', 'Today'], ['plan', 'Your week']], 'Plan');


/* ---------- Writing feedback: package an answer for Claude to mark like an examiner, then keep the mark and the fix ---------- */
const CLAUDE_URL = 'https://claude.ai/new';
function fbPrompt(c) {
  const lv = c.levels && c.levels.length ? c.levels.map(([lo, hi, d], i) => `- Level ${c.levels.length - i} (${lo === hi ? lo : `${lo}-${hi}`} marks): ${d}`).join('\n') : '';
  return [`You are an experienced ${/Maths|Science|Biology|Chemistry|Physics|English/.test(c.subj || '') ? 'Pearson Edexcel' : 'AQA'} GCSE ${c.subj} examiner. Mark my answer${c.max ? ` out of ${c.max}` : ''} the way a real examiner would.`,
    `\nQuestion:\n${c.question.trim()}`,
    c.source && `\nSource / extract the question is about:\n${c.source.trim()}`,
    lv && `\nMark scheme levels (a summary of how the bands read):\n${lv}`,
    c.look && c.look.length && `\nWhat examiners look for:\n${c.look.map(x => '- ' + x).join('\n')}`,
    c.scheme && `\nMark scheme / what the question wants:\n${c.scheme.trim()}`,
    `\nMy answer:\n"""\n${c.answer.trim()}\n"""`,
    `\nPlease reply with:\n1. Mark: X${c.max ? `/${c.max}` : ''}${c.levels ? ' and the level' : ''}, with one sentence saying why.\n2. Two things I did well (quote my words).\n3. The ONE change that would move me up a level. Show me by rewriting one of my sentences.\n4. A short model sentence or paragraph for my weakest part.`,
    `\nKeep it short, honest and specific.${c.aim ? ` I am aiming for a grade ${c.aim}.` : ''} Do not rewrite my whole answer.`].filter(Boolean).join('\n');
}
const FB = {}; /* the answer each feedback box packages, by key */
function fbBox(key, ctx) {
  FB[key] = ctx;
  const D = DRAFT.fb && DRAFT.fb.k === key ? DRAFT.fb : (DRAFT.fb = { k: key, mark: '', fix: '', note: '' });
  const canShare = !!navigator.share;
  return h('section', { class: 'card fbbox' },
    h('div', { class: 'card-h' }, h('h2', null, 'Get examiner feedback'), h('span', { class: 'pill' }, 'with Claude')),
    h('p', { class: 'muted xs' }, 'Marking your own long answers is hard: you cannot see what you did not do. Send this to Claude and you get a mark, two strengths and the one change that moves you up a level.'),
    h('ol', { class: 'fb-steps' },
      h('li', null, h('b', null, 'Send it. '), canShare ? 'Share it straight to the Claude app, or copy it and paste it into a new chat.' : 'Copy it, then paste it into a new Claude chat.'),
      h('li', null, h('b', null, 'Read the feedback. '), 'Do the rewrite it suggests, in your own words.'),
      h('li', null, h('b', null, 'Come back and save the mark '), 'and the one thing to fix. The fix goes to your Fix page.')),
    h('div', { class: 'row' }, canShare && B([icon('sparkle'), 'Share to Claude'], 'fbShare', 'primary', { 'data-k': key }), B([icon('check'), 'Copy for Claude'], 'fbCopy', canShare ? 'ghost' : 'primary', { 'data-k': key }),
      h('a', { class: 'btn ghost', href: CLAUDE_URL, target: '_blank', rel: 'noopener' }, 'Open Claude')),
    acc('fbsee-' + key, h('b', null, 'See exactly what gets sent'), h('pre', { class: 'fb-pre' }, fbPrompt(ctx))),
    h('div', { class: 'fb-save' }, h('p', { class: 'fb-h' }, 'Got your feedback?'),
      h('div', { class: 'fb-fields' }, field(`Claude's mark${ctx.max ? ` (out of ${ctx.max})` : ''}`, h('input', { type: 'number', inputmode: 'numeric', min: 0, max: ctx.max || 100, 'data-draft': 'fb.mark', value: D.mark })),
        field('The one thing to fix', h('input', { 'data-draft': 'fb.fix', value: D.fix, maxlength: 200, placeholder: 'e.g. explain the effect of each quote' }))),
      field('Paste the feedback to keep it (optional)', h('textarea', { rows: 3, 'data-draft': 'fb.note', value: D.note, maxlength: 4000 })),
      B([icon('check'), 'Save feedback'], 'fbSave', 'primary', { 'data-k': key })));
}
/* in a practice paper: long answers only, once written */
function examFeedback(p, q, E, i) {
  const x = qX(q), m = qMax(q), ans = (x.same ? E.ans[i - 1] : E.ans[i]) || '';
  if (!(q[2].lv || m >= 4) || ans.trim().length < 40) return null;
  const src = [].concat(x.src || []).filter(k => p.src && p.src[k]).map(k => `${p.src[k][0]}\n${p.src[k][1]}`).join('\n\n');
  return fbBox(`ex-${p.id}-${i}`, { subj: p.subj, question: q[1], source: src, levels: q[2].lv || null, look: qTicks(q), max: m, answer: ans, aim: profileAim(paperTrack(p) ? gradeSubject(paperTrack(p)) : p.subj), exam: { pid: p.id, i } });
}
/* anything else: homework, a plan you wrote up, a past-paper answer on paper */
function vFeedback() {
  const F = DRAFT.fbf || (DRAFT.fbf = { subj: 'English Language', max: '', question: '', answer: '', scheme: '' }), past = (S.fbk || []).slice().reverse();
  const ready = F.question.trim().length > 5 && F.answer.trim().length > 40;
  return h('div', { class: 'stack narrow' },
    subHero('Learn', 'Writing feedback', 'write', 'For any long answer: homework, a past paper you did on paper, or practice writing. Practice papers in the app have this built in after you mark.', 'Plans and writing'),
    card('Your answer', null,
      h('div', { class: 'grid2 g-wl' }, field('Subject', selectSubj('fbf.subj', F.subj)), field('Marks available', h('input', { type: 'number', inputmode: 'numeric', min: 1, max: 60, 'data-draft': 'fbf.max', value: F.max, placeholder: 'e.g. 12' }))),
      field('The question', h('textarea', { rows: 2, 'data-draft': 'fbf.question', value: F.question, maxlength: 1500 })),
      field('Your answer', h('textarea', { rows: 8, class: 'long', 'data-draft': 'fbf.answer', value: F.answer, maxlength: 12000, placeholder: 'Type it, or paste it from your notes' })),
      field('Mark scheme or what the question wants (optional)', h('textarea', { rows: 2, 'data-draft': 'fbf.scheme', value: F.scheme, maxlength: 3000, placeholder: 'Paste the mark scheme if you have it: it makes the mark more accurate' })),
      B('Get it ready for Claude', 'fbReady', 'primary wide')),
    ready && FB_FREE && fbBox('free', { subj: F.subj, question: F.question, answer: F.answer, scheme: F.scheme, max: +F.max || 0, aim: profileAim(F.subj) }),
    past.length > 0 && card('Feedback you have saved', h('span', { class: 'muted' }, String(past.length)),
      past.slice(0, 20).map(f => acc('fbk' + f.id, h('span', { class: 'pl-h' }, h('b', null, f.subj), h('small', null, `${fmtDate(f.date)}${f.mark >= 0 ? ` · ${f.mark}${f.max ? '/' + f.max : ''}` : ''}`)),
        [h('p', null, h('b', null, 'Question: '), f.q), f.fix && h('p', null, h('b', null, 'Fix: '), f.fix), f.note && h('p', { class: 'fb-note' }, f.note)], { cls: 'saved' }))));
}
let FB_FREE = false;
const fbText = k => FB[k] && fbPrompt(FB[k]);
Object.assign(PLUSACT, {
  fbReady() { const F = DRAFT.fbf; if (F.question.trim().length <= 5) return toast('Add the question'); if (F.answer.trim().length <= 40) return toast('Add your answer first'); FB_FREE = true; render(); setTimeout(() => $('.fbbox')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 80); },
  fbCopy(el) {
    const t = fbText(el.dataset.k); if (!t) return;
    const done = () => toast('Copied. Paste it into a new Claude chat'), ta = () => { const a = h('textarea', { style: 'position:fixed;opacity:0' }); a.value = t; document.body.append(a); a.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Could not copy. Open "See exactly what gets sent" and copy it from there'); } a.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, ta); else ta();
  },
  fbShare(el) { const t = fbText(el.dataset.k); if (t) navigator.share({ text: t }).catch(() => {}); },
  fbSave(el) {
    const k = el.dataset.k, c = FB[k], D = DRAFT.fb; if (!c || !D) return;
    const mark = D.mark === '' ? -1 : Math.round(+D.mark), fix = str(D.fix, 200).trim(), note = str(D.note, 4000).trim();
    if (mark < 0 && !fix && !note) return toast('Add the mark, the fix or the feedback first');
    if (c.max && mark > c.max) return toast(`The mark can be at most ${c.max}`);
    (S.fbk = S.fbk || []).push({ id: newId(), date: dkey(), subj: c.subj, q: str(c.question, 300), mark, max: c.max || 0, fix, note });
    if (S.fbk.length > 60) S.fbk = S.fbk.slice(-60);
    if (fix) S.mistakes.push({ id: newId(), date: dkey(), subj: profileSubjects().includes(c.subj) ? c.subj : profileSubjects()[0], topic: str(c.question, 60).replace(/\s+/g, ' ').trim(), note: fix, redo: addDays(3), fixed: false });
    const E = S.exam, ex = c.exam;
    if (ex && mark >= 0 && E && E.pid === ex.pid) { const q = paperOf(ex.pid).qs[ex.i]; if (q[2].lv) { E.lv[ex.i] = Math.min(mark, qMax(q)); E.marked[ex.i] = true; } }
    DRAFT.fb = { k, mark: '', fix: '', note: '' }; save();
    toast(fix ? 'Saved. The fix is on your Fix page, back in 3 days' : 'Feedback saved'); render();
  }
});

/* how much a planned set's subject needs doing now (same scale as the session planner) */
function setPriority(label) {
  /* ranked by what was planned, not by what a swap turns it into: a swap changes what you do in a set, never which set comes next.
     (Ranking by the swapped subject let swapped sets jump the queue and push Chemistry out of the day; found by the simulation.) */
  const M = missionPlan(label), tr = M.id === 'lit' ? 'englit' : M.id === 'lang' ? 'englang' : M.id === 're' ? 're' : M.subj;
  if (M.id === 'fixes') return fixCount() ? 30 : -20;
  if (M.id === 'self') return ME.selfPriority(label);
  if (tr === 'science') return Math.max(...['biology', 'chemistry', 'physics'].map(subjPriority));
  return tr && SUBJ_BY[tr] ? subjPriority(tr) : 0;
}

/* ---------- Experimental: features being tried out. Hidden behind a password; only its SHA-256 fingerprint is stored here.
   shortcut: a static app cannot truly protect code, so this hides features from normal users, not from someone reading the source. ---------- */
const LAB_HASH = 'c6743c006b5ff18a6003be3327a25830b367b71714bb16a5c1a99a847820bc4c';
const labOpen = () => { try { return localStorage.getItem('archeron-lab') === LAB_HASH; } catch (e) { return false; } };
async function labTry(pw) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('') === LAB_HASH;
}
function vLab() {
  if (!labOpen()) return h('div', { class: 'stack narrow' },
    subHero('Toolkit', 'Experimental', 'tools', 'Features being tried out before they join the main app.'),
    card('Locked', null, h('p', { class: 'muted xs' }, 'Enter the password to unlock experimental features on this device.'),
      h('form', { class: 'row lab-form', 'data-lab': '1' }, h('input', { id: 'labpw', type: 'password', autocomplete: 'off', placeholder: 'Password', 'aria-label': 'Password' }), h('button', { type: 'submit', class: 'btn primary' }, 'Unlock'))));
  return h('div', { class: 'stack narrow' },
    subHero('Toolkit', 'Experimental', 'tools', 'Features being tried out. They may change or disappear. Tell Claude what works.'),
    card('Nothing being tried out right now', null, h('p', { class: 'muted xs' }, 'PPP mode has graduated: it lives in Mocks now.')),
    B('Lock again on this device', 'labLock', 'link'));
}
document.addEventListener('submit', e => {
  if (!e.target.dataset || !e.target.dataset.lab) return; e.preventDefault();
  const pw = $('#labpw').value;
  labTry(pw).then(ok => { if (ok) { try { localStorage.setItem('archeron-lab', LAB_HASH); } catch (err) {} toast('Experimental unlocked'); render(); } else { toast('Wrong password'); $('#labpw').value = ''; } });
});
PLUSACT.labLock = () => { try { localStorage.removeItem('archeron-lab'); } catch (e) {} go('tools'); };

/* ---------- PPP mode: the paper → mark → correct loop. Papers follow the real format: the same marks, time and number of questions
   (Maths: Edexcel 1MA1, three papers of 80 marks in 1 hour 30 minutes, Paper 1 non-calculator; geography, business and RE: AQA; Combined Science: Edexcel 1SC0 Foundation: six papers of 60 marks in 1 hour 10 minutes, each on a fixed set of spec topics).
   Short parts are fresh every paper (generated, or unused bank questions); longer written parts come from the practice papers, unused ones first. ---------- */
const PPP_IDS = s => s.split(' ');
const PPP_SCIENCE = new Set(['biology', 'chemistry', 'physics']);
const pppBoard = track => PPP_SCIENCE.has(track) || track === 'maths' || track === 'englit' || track === 'englang' ? 'Edexcel' : 'AQA';
/* Edexcel topic names, as the written questions are labelled. Topic 1 (key concepts) is on both papers of each science. */
const EDX = {
  b: ['Key concepts in biology', 'Cells and control', 'Genetics', 'Natural selection and genetic modification', 'Health, disease and medicines',
    'Plant structures and their functions', 'Animal coordination, control and homeostasis', 'Exchange and transport in animals', 'Ecosystems and material cycles'],
  c: ['Key concepts in chemistry', 'States of matter and mixtures', 'Chemical changes', 'Extracting metals and equilibria', null,
    'Groups in the periodic table', 'Rates of reaction and energy changes', 'Fuels and Earth science'],
  p: ['Key concepts of physics', 'Motion and forces', 'Conservation of energy', 'Waves', 'Light and the electromagnetic spectrum', 'Radioactivity', null,
    'Energy: forces doing work', 'Forces and their effects', 'Electricity and circuits', null, 'Magnetism and the motor effect', 'Electromagnetic induction', 'Particle model', 'Forces and matter'] };
const edxTopics = (s, nums) => nums.map(n => EDX[s][n - 1]);
const PPP_SCI = (n, t, s, nums, ids, clus) => ({ n, t, mins: 70, marks: 60, qn: 'about 6 questions of about 10 marks, in parts', ws: .45, parts: 8, letters: 5, maxQ: 10, minQ: 7, long: 1, clus,
  sec: [[null, 60, [s + '1', s + '2', s + '1x', s + '2x', s + '3x'], edxTopics(s, nums), PPP_IDS(ids)]] }); /* real Edexcel papers have exactly one 6-mark question (48 of 48 papers); clus: headings for bank topics that span both papers */
const PPP_SPEC = {
  maths: [['Paper 1', 'Non-calculator', 'm1'], ['Paper 2', 'Calculator', 'm2'], ['Paper 3', 'Calculator', 'm2']].map(([n, t, w]) => ({ n, t, mins: 90, marks: 80, qn: 'about 25 to 30 questions', ws: .3, parts: 2, maxQ: 6, easy: true, sec: [[null, 80, [w], null, null]] }))
    /* only the 3+ mark question types, for practising the long questions that carry half of a real paper's marks */
    .concat({ n: 'Long questions', t: 'Calculator', mins: 35, marks: 30, qn: 'about 9 questions, all worth 3 marks or more', ws: 0, parts: 1, maxQ: 6, easy: true, minM: 3, extra: true, sec: [[null, 30, [], null, null]] }),
  biology: [PPP_SCI('Paper 1', '1BF: cells, genetics, evolution, health and disease', 'b', [1, 2, 3, 4, 5], 'bc-mag bc-osmosis bc-mean b-cells b-transport b-digestion b-nerves b-genes b-disease b-immune q2-b-cells q2-b-infection q2-b-genetics q3-b-practicals q6-b-cells q6-b-evolution q6-b-health d-b-cells d-b-disease d-b-genetics'),
    PPP_SCI('Paper 2', '2BF: plants, hormones, exchange and transport, ecosystems', 'b', [1, 6, 7, 8, 9], 'bc-mag bc-osmosis bc-mean b-cells b-transport b-digestion b-heart b-plants b-energy b-hormones b-ecology q2-b-organisation q2-b-bioenergetics q2-b-homeostasis q2-b-ecology q3-b-practicals q6-b-body q6-b-eco d-b-organisation d-b-energy d-b-homeostasis d-b-ecology')],
  chemistry: [PPP_SCI('Paper 3', '1CF: atoms and bonding, mixtures, acids and electrolysis, metals', 'c', [1, 2, 3, 4], 'cc-mr cc-pct cc-conc cc-rf c-atoms c-electrons c-separation c-bonding c-reactions q2-c-atoms q2-c-bonding q2-c-quantitative q2-c-changes q3-c-practicals q6-c-p3 d-c-atoms d-c-bonding d-c-changes ce-formula ce-name ce-word ce-balance'),
    PPP_SCI('Paper 4', '2CF: groups, rates and energy changes, fuels and Earth science', 'c', [1, 6, 7, 8], 'cc-mr cc-rate c-atoms c-groups c-rates c-organic c-tests c-atmos q2-c-energy-rates q2-c-organic-atmos q3-c-practicals q6-c-p4 d-c-energy d-c-organic ce-formula ce-word ce-balance', { 'c-tests': EDX.c[7] })],
  physics: [PPP_SCI('Paper 5', '1PF: motion and forces, energy, waves, light, radioactivity', 'p', [1, 2, 3, 4, 5, 6], 'p-weight p-speed p-accel p-newton2 p-ke p-gpe p-wave ph-units pr-energy pr-particles pr-forces-waves q2-p-energy q2-p-forces q2-p-waves-magnets q2-p-particles q3-p-practicals q6-p-p5 d-p-energy d-p-forces d-p-waves d-p-particles', { 'q2-p-particles': EDX.p[5], 'pr-particles': EDX.p[5], 'd-p-particles': EDX.p[5] }),
    PPP_SCI('Paper 6', '2PF: work and power, electricity, magnetism, particles, forces and matter', 'p', [1, 8, 9, 10, 12, 13, 14, 15], 'p-work p-power-e p-ke p-gpe p-spring p-charge p-ohm p-power-vi p-power-ir p-energy-pt p-energy-qv p-density ph-units pr-electric pr-particles pr-forces-waves q2-p-electricity q2-p-particles q2-p-waves-magnets q3-p-practicals q6-p-p6 d-p-electric d-p-particles d-p-forces',
      { 'q2-p-waves-magnets': EDX.p[11], 'pr-forces-waves': EDX.p[8], 'd-p-forces': EDX.p[8], 'p-ke': EDX.p[7], 'p-gpe': EDX.p[7], 'q2-p-particles': EDX.p[13], 'pr-particles': EDX.p[13] })],
  /* Edexcel 1EN0 (Runo's board, from 8 Dec 2026) */
  englang: [{ n: 'Paper 1', t: 'Fiction and imaginative writing', mins: 105, marks: 64, qn: '5 questions', fixed: ['el1'], rot: ['el1', 'el3', 'el5'] }, { n: 'Paper 2', t: 'Non-fiction and transactional writing', mins: 125, marks: 96, qn: '8 questions', fixed: ['el2'], rot: ['el2', 'el4', 'el6'] }],
  /* Edexcel 1ET0 (Runo's board, from 8 Dec 2026), built from lit1/lit2 plus the lit3x bank (papers.js). Shakespeare and the novel come as an (a) extract + (b) elsewhere pair of 20 + 20;
     SPaG (8 marks) goes only on the post-1914 essay (spagSec); poetry is the anthology comparison then the unseen comparison, 20 marks each */
  englit: [{ n: 'Paper 1', t: 'Shakespeare and post-1914 literature', mins: 105, marks: 80, qn: '3 questions, plus SPaG', long: 1, ws: 1, keepOrder: true, spag: [8], spagSec: 'Section B: Post-1914 literature',
      sec: [['Section A: Shakespeare', 40, ['lit1', 'lit3x'], ['Macbeth']], ['Section B: Post-1914 literature', 32, ['lit1', 'lit3x'], ["Journey's End"]]] },
    { n: 'Paper 2', t: '19th-century novel and poetry', mins: 135, marks: 80, qn: '4 questions', long: 1, ws: 1, keepOrder: true,
      sec: [['Section A: 19th-century novel', 40, ['lit2', 'lit3x'], ['A Christmas Carol']], ['Section B, Part 1: Poetry anthology', 20, ['lit2', 'lit3x'], ['Conflict poetry']], ['Section B, Part 2: Unseen poetry', 20, ['lit2', 'lit3x'], ['Unseen poetry']]] }],
  re: [{ n: 'Paper 1', t: 'Christianity and Islam', mins: 105, marks: 102, qn: '4 questions of 5 parts, plus SPaG', fixed: ['re1', 're2'], spag: [3, 3] }, { n: 'Paper 2', t: 'Thematic studies', mins: 105, marks: 99, qn: '4 questions of 5 parts, plus SPaG', fixed: ['re3', 're4'], spag: [3] }],
  geography: [{ n: 'Paper 1', t: 'Living with the physical environment', mins: 90, marks: 88, qn: '3 sections, plus SPaG', ws: .85, spag: [3], sec: [
      ['Section A: The challenge of natural hazards', 30, ['g1', 'g3'], ['Natural hazards', 'Weather and climate'], PPP_IDS('g-tectonics g-weather q2-g-hazards q2-g-climate q3-g-cases-hazards gc-data')],
      ['Section B: The living world', 25, ['g1', 'g3'], ['The living world'], PPP_IDS('g-living q2-g-living')],
      ['Section C: Physical landscapes in the UK', 30, ['g1', 'g3'], ['Coasts and rivers'], PPP_IDS('g-coasts-rivers q2-g-landscapes q3-g-cases-landscapes')]] },
    { n: 'Paper 2', t: 'Challenges in the human environment', mins: 90, marks: 88, qn: '3 sections, plus SPaG', ws: .85, spag: [3], sec: [
      ['Section A: Urban issues and challenges', 30, ['g2', 'g4'], ['Urban issues'], PPP_IDS('g-urban gc-density q2-g-human q3-g-cases-human')],
      ['Section B: The changing economic world', 30, ['g2', 'g4'], ['Changing economic world'], PPP_IDS('gc-natinc q2-g-human q3-g-cases-human')],
      ['Section C: The challenge of resource management', 25, ['g2', 'g4'], ['Resource management'], PPP_IDS('q2-g-human q3-g-cases-human')]] }],
  business: [{ n: 'Paper 1', t: 'Operations and human resources', mins: 105, marks: 90, qn: '3 sections', ws: .7, sec: [
      ['Section A: multiple choice and short answers', 20, null, null, PPP_IDS('bz-profit bz-breakeven bs-enterprise bs-ops-people bs-external q2-bs-activity q2-bs-ops q2-bs-people q2-bs-external q3-bs-terms2 d-bs-terms')],
      ['Section B: case study (Pedal & Pour)', 34, ['bs1'], null, PPP_IDS('bs-ops-people q2-bs-ops q2-bs-people q3-bs-scenarios bz-profit'), 1],
      ['Section C: case study (Glow Skincare)', 36, ['bs2'], null, PPP_IDS('bs-ops-people bs-external q2-bs-ops q2-bs-people q2-bs-external q3-bs-scenarios'), 1]] },
    { n: 'Paper 2', t: 'Marketing and finance', mins: 105, marks: 90, qn: '3 sections', ws: .7, sec: [
      ['Section A: multiple choice and short answers', 20, null, null, PPP_IDS('bz-profit bz-breakeven bz-margins bz-cash bz-arr bs-marketing bs-finance q2-bs-marketing q2-bs-finance q3-bs-terms2 d-bs-terms')],
      ['Section B: case study (Glow Skincare)', 34, ['bs2'], null, PPP_IDS('bs-marketing bs-finance q2-bs-marketing q2-bs-finance bz-margins bz-cash'), 1],
      ['Section C: case study (Pedal & Pour)', 36, ['bs1'], null, PPP_IDS('bs-marketing bs-finance bz-breakeven bz-arr q2-bs-marketing q3-bs-scenarios'), 1]] }]
};
const PPP_NOTE = {
  maths: 'Same length, marks, time and calculator rules as the real Edexcel papers. The mix of question types matches 45 real Edexcel Foundation papers (2017 to 2025). In the 2027 exams Pearson gives you a formulae sheet.',
  englang: 'Same format as the real Edexcel paper. Each paper has three sets of sources that come round in turn, the one you have gone longest without first. Most are real extracts (Collins, Brontë, Scott, Jack London); the rest were written for Archeron.',
  englit: 'Same format as the real papers, with new essay questions each time. Extract questions name the passage: read it in your own copy first.',
  re: 'The 1-mark questions are new each time. The longer questions repeat once you have done them, like redoing a past paper.',
  geography: 'Paper 3 uses AQA\'s pre-release booklet and your own fieldwork, so it cannot be generated here. Section C covers coasts and rivers.'
};
/* SPaG on the longest answer, as AQA marks it */
const PPP_SPAG3 = [[3, 3, 'High: consistently accurate spelling, punctuation and grammar; a wide range of specialist terms.'], [2, 2, 'Intermediate: considerable accuracy; a good range of specialist terms.'], [1, 1, 'Threshold: reasonable accuracy; some specialist terms.']];
const PPP_FRESH = { 'Christianity: beliefs': 'r-chr-beliefs q2-r-chr-beliefs q3-r-chr-more', 'Christianity: practices': 'r-chr-practice q2-r-chr-practice q3-r-chr-more', 'Islam: beliefs': 'r-isl-beliefs q2-r-isl-beliefs q3-r-isl-more',
  'Islam: practices': 'r-isl-practice q2-r-isl-practice q3-r-isl-more', 'Relationships and families': 'r-themes q2-r-themes', 'Religion and life': 'r-themes q2-r-themes q3-r-themes2', 'Peace and conflict': 'r-themes q2-r-themes q3-r-themes2', 'Crime and punishment': 'r-themes q2-r-themes q3-r-themes2' };
const PPP_CLUSTER = { 'q2-b-homeostasis': EDX.b[6], 'q2-b-genetics': EDX.b[2], 'bc-osmosis': EDX.b[0], 'bc-mean': 'Core practicals', 'ce-name': EDX.c[0], 'q2-c-organic-atmos': EDX.c[7],
  'q2-c-energy-rates': EDX.c[6], 'q2-p-particles': EDX.p[13], 'q2-p-waves-magnets': EDX.p[3], 'p-work': EDX.p[7], 'p-speed': EDX.p[1], 'p-momentum': EDX.p[1], 'p-power-ir': EDX.p[9], 'p-energy-qv': EDX.p[9],
  'q3-b-practicals': 'Core practicals', 'q3-c-practicals': 'Core practicals', 'q3-p-practicals': 'Core practicals', 'q2-c-atoms': EDX.c[0], 'q2-c-bonding': EDX.c[0], 'q2-p-forces': EDX.p[1],
  'q2-b-cells': EDX.b[0], 'q2-b-infection': EDX.b[4], 'q2-b-organisation': EDX.b[7], 'q2-b-bioenergetics': EDX.b[5], 'q2-b-ecology': EDX.b[8], 'q2-c-quantitative': EDX.c[0], 'q2-c-changes': EDX.c[2],
  'q2-p-energy': EDX.p[2], 'q2-p-electricity': EDX.p[9], 'ph-units': EDX.p[0], 'q6-b-cells': EDX.b[1], 'q6-b-evolution': EDX.b[3], 'q6-b-health': EDX.b[4], 'q6-b-body': EDX.b[6], 'q6-b-eco': EDX.b[8],
  'q6-c-p3': EDX.c[2], 'q6-c-p4': EDX.c[7], 'q6-p-p5': EDX.p[1], 'q6-p-p6': EDX.p[9],
  'q2-bs-activity': 'Business in the real world', 'q2-bs-external': 'Influences on business', 'q2-bs-ops': 'Business operations', 'q2-bs-people': 'Human resources', 'q2-bs-marketing': 'Marketing', 'q2-bs-finance': 'Finance',
  'q3-bs-terms2': 'Business in the real world', 'q3-bs-scenarios': 'Business in the real world', 'bz-arr': 'Finance', 'bs-enterprise': 'Business in the real world' };
const PPP_G = t => ({ biology: 'Biology', chemistry: 'Chemistry', physics: 'Physics' })[t] || trackSubj(t);
const hrs = m => [Math.floor(m / 60) && `${Math.floor(m / 60)} hour${m >= 120 ? 's' : ''}`, m % 60 && `${m % 60} minutes`].filter(Boolean).join(' ');
const shuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const PPP_KINDS = ['mcq', 'num', 'frac', 'ratio', 'lin', 'sf', 'def', 'formula', 'coef', 'eint', 'expr', 'pair', 'roots', 'quad'];
/* a bank question in exam form: multiple choice is 1 mark; a calculation earns method marks plus the answer; a definition is any 2 of its key points */
/* bank questions are written without a closing "?" (they read as flashcards); on a paper a question needs one */
const pppQm = s => typeof s === "string" && /^(What|Which|How|Why|When|Where|Who|Is|Are|Does|Do|Can|Name|State)\b/.test(s) && !/[?.!:)…]\s*$/.test(s) ? (/^(Name|State)\b/.test(s) ? s + "." : s + "?") : s;
/* 17 Dec 2026: the marks Edexcel 1MA1 gives these Learn questions, instead of one mark per teaching step. Before this,
   "Expand 3(x − 4)" and "Round to 2 significant figures" were worth 3 marks each (real: 1), and solving 6x + 17 = 41 was worth 1 (real: 2). */
const PPP_REAL_M = { 'h-dbl': 2, 'h-sim': 3, 'h-quad': 3, expand: 1, rounding: 1, 'h-ind': 1, 'std-form': 1, 'ratio-simp': 1, prob: 1, 'nth-term': 2, 'pct-of': 2, 'pct-incdec': 2, 'frac-add': 2, 'solve-1': 2, pythag: 3, compound: 3, 'h-revpct': 3, 'err-int': 2, estimate: 2, 'fn-machine': 2, rearrange: 2, 'freq-tree': 2, counting: 2, pressure: 2, vectors: 2, 'inv-prop': 3, 'shape-eq': 3, 'expand-simp': 2 };
function pppBankQ(q, track, left) {
  if (q.kind === 'def') { const k = arr(q.points); return k.length ? [LEARN.name(q.id), pppQm(q.q), { any: k, max: Math.min(2, k.length, left) }, { tid: q.id }] : null; }
  if (q.kind === 'mcq') return [LEARN.name(q.id), pppQm(q.q), [`${'ABCD'[q.a]}: ${q.options[q.a]}`], withPic({ tid: q.id, auto: q }, q)];
  const steps = arr(q.steps).filter(s => !/^Calculator check/.test(s)), eq = LEARN.TOPIC[q.id].type === 'eq', rm = track === 'maths' && PPP_REAL_M[q.id];
  const m = eq ? 1 : Math.min(left, rm ? Math.min(rm, Math.max(1, steps.length)) : clamp(steps.length - 1, 1, track === 'maths' ? 4 : 3));
  /* a physics equation in exam words, not the drill's symbols: "Calculate the speed when the distance is 1000 m and the time is 10 s." */
  const pe = q.dm && q.dm.pid && LEARN.PEQ[q.dm.pid], all = pe ? [pe.out, ...pe.ins] : [], tgt = all.find(i => i[0] === q.dm.find);
  const known = tgt ? all.filter(i => i !== tgt).map(i => `the ${i[2]} is ${String(+(+q.dm.v[i[0]]).toPrecision(10))} ${i[3]}`) : [];
  const text = tgt ? `Calculate the ${tgt[2]} when ${known.slice(0, -1).join(', ')}${known.length > 1 ? ' and ' : ''}${known[known.length - 1]}.` : q.q;
  return [LEARN.name(q.id), pppQm(text), m > 1 ? [...steps.slice(0, m - 1).map(s => 'Method: ' + s), 'Answer: ' + q.show] : [q.show], withPic({ tid: q.id, auto: q }, q)];
}
/* 11.18.15: a Learn question keeps its picture on the paper (plain data, so it survives saving: see normPaper) */
function withPic(x, q) { return Object.assign(x, paperArt(q) || {}); }
/* non-calculator papers: no topic that needs a calculator, and no generated answer that only works out to a rounded decimal */
const NEEDS_CALC = /Compound|Circles: area|Trigonometry|sine rule|cosine rule|sin C|Iteration|quadratic formula/i;
/* topics whose level 1 numbers are the ones a non-calculator paper uses (reverse percentages: 10, 20, 25 or 50% with exact answers, not 15% of 74.80) */
const NC_LEVEL1 = new Set(['h-revpct']);
let PPP_SEEN = new Set(); /* question wordings already on the paper being built: the used list alone can fall back to a repeat */
/* what the paper being built already holds, so it stays spread like a real one: picks per topic, marks per heading (Percentages, Algebra ...),
   and the most marks one heading may take (about twice its fair share). Before 11.10.2 the spread reset every question, and a student weak
   in four percentage topics got papers that were a third percentages (42 of 80 marks at worst). */
let PPP_PICK = new Map(), PPP_FAMM = new Map(), PPP_CAP = Infinity, PPP_MCQ = 0;
const PPP_MCQ_MAX = 10;
const PPP_FAMC = {};
function pppFam(track, id) {
  const g = PPP_G(track), k = g + '|' + id; if (k in PPP_FAMC) return PPP_FAMC[k];
  const hit = Object.entries(EXAM_LINK).find(([key, v]) => key.startsWith(g + '|') && v.includes(id));
  return (PPP_FAMC[k] = hit ? hit[0].split('|')[1] : id);
}
function pppBank(ids, used, track, left, noCalc) {
  const base = ids.map(id => { const k = skill(id), acc = k.rec.length ? k.rec.filter(Boolean).length / k.rec.length : .5, f = pppFam(track, id);
    return { id, f, w: (S.queue.some(x => x.id === id) ? 3 : 1) * (1.5 - acc) * (MUST4.has(id) ? 1.5 : 1) * .35 ** (PPP_PICK.get(id) || 0) * (PPP_FAMM.get(f) >= PPP_CAP ? 0 : .6 ** ((PPP_FAMM.get(f) || 0) / 3)) }; });
  let W = base.some(x => x.w > 0) ? base.filter(x => x.w > 0) : base.map(x => Object.assign(x, { w: 1 })); /* every heading full: carry on evenly */
  /* science recall topics only give multiple choice: once a paper has PPP_MCQ_MAX of those, pick from key-point and calculation topics */
  if (PPP_SCIENCE.has(track) && PPP_MCQ >= PPP_MCQ_MAX) { const wr = base.filter(x => LEARN.TOPIC[x.id] && LEARN.TOPIC[x.id].type !== 'recall'); if (wr.length) W = wr.map(x => Object.assign(x, { w: Math.max(x.w, .05) })); } /* even a heading at its cap beats more multiple choice */
  for (let tries = 0; tries < 12 && W.length; tries++) {
    let r = Math.random() * W.reduce((a, b) => a + b.w, 0); const o = W.find(x => (r -= x.w) <= 0) || W[W.length - 1];
    let q = null;
    for (let t = 0; t < 30; t++) { const c = LEARN.gen(o.id, noCalc && NC_LEVEL1.has(o.id) ? 1 : undefined); if (!c || !PPP_KINDS.includes(c.kind) || (c.kind === 'mcq' && (track === 'maths' || (PPP_SCIENCE.has(track) && PPP_MCQ >= PPP_MCQ_MAX && tries < 10))) || (noCalc && /â€¦|d\.p\.|s\.f\./.test(c.q + arr(c.steps).join(' '))) || PPP_SEEN.has(c.q)) continue; q = q || c; if (!used.has(qSig(c))) { q = c; break; } }
    o.w *= .35; /* spread a paper across topics, like a real one */
    /* real Edexcel science papers are about half 1-mark parts, not mostly multiple choice: after PPP_MCQ_MAX, another topic is tried first */
    if (q && q.kind === 'mcq' && PPP_SCIENCE.has(track) && PPP_MCQ >= PPP_MCQ_MAX && tries < 10) continue;
    if (q && q.kind === 'mcq') PPP_MCQ++;
    const bq = q && pppBankQ(q, track, left); if (bq) { used.add(qSig(q)); PPP_SEEN.add(q.q); PPP_PICK.set(o.id, (PPP_PICK.get(o.id) || 0) + 1); PPP_FAMM.set(o.f, (PPP_FAMM.get(o.f) || 0) + qMax(bq)); return bq; }
  }
  return null;
}
/* on the Higher tier the written questions come from the Higher papers, keeping to the topics of the paper being built */
const HIGHER_OF = { m1: 'mh1', m2: 'mh2', b1: 'bh', b2: 'bh', c1: 'ch', c2: 'ch', p1: 'ph', p2: 'ph' };
function pppPool(pid, track) {
  const p = paperOf(pid), hp = HIGHER_OF[pid] && paperOf(HIGHER_OF[pid]);
  if (!hp || tierFor(track || p.subj) !== 'H') return p.qs.map((q, j) => ({ q, pid, sig: `w|${pid}|${j}` }));
  const keep = p.subj === 'Maths' ? null : new Set(p.qs.map(q => q[0]));
  return hp.qs.map((q, j) => ({ q, pid: hp.id, sig: `w|${hp.id}|${j}` })).filter(o => !keep || keep.has(o.q[0]));
}
/* whole fixed papers taken in turn (Edexcel Language, 11 Dec 2026): first one never built or sat, else the one built longest ago. A built paper is remembered in S.pused as 'rot:<id>' */
function pppRot(ids, used) {
  const have = ids.filter(id => paperOf(id)), sat = id => S.scores.some(x => String(x.paper || '').startsWith(paperOf(id).name)), age = [...used].filter(x => x.startsWith('rot:'));
  const pid = have.find(id => !used.has('rot:' + id) && !sat(id)) || have.slice().sort((a, b) => age.indexOf('rot:' + a) - age.indexOf('rot:' + b))[0] || ids[0];
  used.delete('rot:' + pid); used.add('rot:' + pid);
  return pid;
}
function pppTopic(track, sp) {
  return PPP_SCIENCE.has(track) ? sp.t.replace(/^([12][BCP])F:/, (_, prefix) => prefix + (tierFor(track) || 'F') + ':') : sp.t;
}
function pppFormat(track) {
  const c = courseFor(track), board = pppBoard(track), sci = PPP_SCIENCE.has(track);
  const format = [board, sci ? 'Combined Science' : TRACK_NAME(track), c?.tier].filter(Boolean).join(' · ');
  const mismatch = c && (c.board !== board || (sci && c.id !== 'combined'));
  return h('div', { class: 'ppp-format' }, h('b', null, format),
    h('p', { class: 'muted xs' }, mismatch
      ? `Your course is ${c.board} ${ME.byId[c.id].name}. Use this for shared topics. Coverage and exam format can differ from your course.`
      : 'Archeron builds each practice paper from its question bank. For official past papers, use your exam board.'));
}
function pppBuild(track, k) {
  PPP_SEEN = new Set(); PPP_PICK = new Map(); PPP_FAMM = new Map(); PPP_CAP = Infinity; PPP_MCQ = 0;
  const sp = PPP_SPEC[track][k], used = new Set(S.pused || []), g = PPP_G(track), srcFrom = new Set(), out = [];
  let spag = (sp.spag || []).slice();
  const spagQ = n => ['Spelling, punctuation and grammar', `Mark your answer to the question before for spelling, punctuation and grammar (${n} marks).`, { lv: n === 3 ? PPP_SPAG3 : n === 8 ? LV.spag8 : LV.spag4, look: LOOK.spag }, { same: true }];
  /* SPaG goes on the first long answer: once per religion on RE Paper 1, once per paper elsewhere; only in sp.spagSec when a paper names one (Edexcel Literature) */
  const push = (q, grp, sec, sk = 'paper') => { out.push([q[0], q[1], q[2], Object.assign({}, q[3] || {}, { grp, sec: sec || '' })]); if (q[2].lv && qMax(q) >= 9 && spag.length && (!sp.spagSec || sec === sp.spagSec) && !out.some(o => o[3].sk === sk)) out.push(Object.assign(spagQ(spag.shift()), { 3: { same: true, grp, sec: sec || '', sk } })); };
  if (sp.fixed) for (const pid of sp.rot ? [pppRot(sp.rot, used)] : sp.fixed) {
    const p = paperOf(pid); srcFrom.add(pid); let prev = '';
    p.qs.forEach((q, j) => {
      let qq = q;
      const fresh = PPP_FRESH[q[0]];
      if (fresh && qMax(q) === 1 && /^Which one/.test(q[1])) { const b = pppBank(PPP_IDS(fresh).filter(id => LEARN.TOPIC[id] && usable(id)), used, track, 1); if (b && b[3].auto && b[3].auto.kind === 'mcq') { b[0] = q[0]; qq = b; } }
      const grp = qX(q).same ? prev : track === 're' ? pid + q[0] : qX(q).qg ? pid + qX(q).qg : pid + j; prev = grp; /* qg: parts of one numbered question, e.g. Edexcel Language 7(a) and 7(b) */
      if (!qX(q).same || !out.length) push(qq, grp, '', pid); else out.push([q[0], q[1], q[2], Object.assign({}, q[3], { grp })]);
    });
  } else sp.sec.forEach(([title, marks, wps, wt, bank, ws], si) => {
    const pool = (wps || []).flatMap(pid => pppPool(pid, track)).filter((o, j, all) => !qX(o.q).same && !qX(o.q).pairOf && (!wt || wt.includes(o.q[0])) && all.findIndex(x => x.sig === o.sig) === j); /* two papers can share one Higher paper; a pairOf part only comes with its pair */
    const partner = o => qX(o.q).pair && pppPool(o.pid).find(x => qX(x.q).pairOf === qX(o.q).pair); /* unseen poetry: the 8-mark comparison that belongs to this 24-mark question */
    let left = marks; const items = [];
    /* written questions already sat come back only for the long answers (too few of those yet); short marks go to fresh bank parts instead */
    const isLong = o => o.q[2].lv && qMax(o.q) >= 6, order = [...shuf(pool.filter(o => !used.has(o.sig))), ...shuf(pool.filter(o => used.has(o.sig) && isLong(o)))];
    const longs = order.filter(isLong).slice(0, sp.long || 0);
    for (const o of [...longs, ...order.filter(o => !longs.includes(o) && !(sp.long && isLong(o)))]) {
      const pt = partner(o), m = qMax(o.q) + (pt ? qMax(pt.q) : 0); if (m > left || marks - left + m > marks * (ws || sp.ws || .45) + 1) continue;
      for (const x of pt ? [o, pt] : [o]) { items.push({ q: x.q, m: qMax(x.q) }); used.add(x.sig); if (x.q[3] && x.q[3].src) srcFrom.add(x.pid); }
      left -= m;
    }
    /* bank parts are labelled with the paper topic they belong to (e.g. "Cell biology"), like a real paper, and results group the same way */
    const wTopics = [...new Set(pool.map(o => o.q[0]))], link = Object.entries(EXAM_LINK).filter(([key]) => key.startsWith(g + '|'));
    const clus = id => { const hit = link.filter(([, v]) => v.includes(id)).map(([key]) => key.split('|')[1]); const l = hit.find(t => wTopics.includes(t)) || (wt && hit.find(t => wt.includes(t))) || PPP_CLUSTER[id] || (sp.sec.length > 1 && wTopics[0]) || hit[0] || LEARN.name(id).replace(/: key terms$/, '');
      return !wt || wt.includes(l) || l === 'Core practicals' ? l : (sp.clus && sp.clus[id]) || wt[0]; }; /* a bank topic that spans both papers takes a topic of this paper */
    const noCalc = /^Non-calculator/.test(sp.t), ids = (bank || topicsFor(track).filter(id => LEARN.TOPIC[id].type === 'calc')).filter(id => LEARN.TOPIC[id] && usable(id) && !(noCalc && NEEDS_CALC.test(LEARN.name(id))));
    PPP_CAP = Math.max(6, Math.round(2 * left / Math.max(1, new Set(ids.map(id => pppFam(track, id))).size)));
    /* Maths: Foundation mix from 45 real Edexcel 1MA1F papers (re-rated 13 Dec 2026; 11.11.0 used 51 AQA papers); Higher weighted to the AQA Higher specification (11.14.0) */
    if (track === 'maths' && typeof PPPR !== 'undefined') { items.push(...PPPR.fill(left, noCalc, items, used, sp.minM || 0, tierFor('Maths') === 'H')); left = 0; }
    /* Science: Edexcel topic marks and question kinds from real Foundation papers (11.11.2); Higher adds the HT-only content (11.14.1) */
    if (PPP_SCIENCE.has(track) && typeof PPPR !== 'undefined') { items.push(...PPPR.fillPhys(k, left, items, used, track, tierFor(track) === 'H')); left = 0; }
    for (let guard = 0; left > 0 && ids.length && guard < 200; guard++) { const bq = pppBank(ids, used, track, left, noCalc); if (!bq) break; bq[0] = clus(bq[3].tid); items.push({ q: bq, m: qMax(bq) }); left -= qMax(bq); }
    if (sp.sec.length > 1) { if (!sp.keepOrder) items.sort((a, b) => !!a.q[2].lv - !!b.q[2].lv || a.m - b.m); items.forEach(it => push(it.q, 's' + si, title)); return; }
    /* one section: group parts into numbered questions by topic, like a real paper */
    const byC = new Map(), sets = new Map(); for (const it of items) { const st = it.q[3] && it.q[3].set; if (st) { if (!sets.has(st)) sets.set(st, []); sets.get(st).push(it); continue; } const c = it.q[0]; if (!byC.has(c)) byC.set(c, []); byC.get(c).push(it); }
    const sum = l => l.reduce((a, it) => a + it.m, 0);
    let groups = [];
    /* science: the 6-mark answer ends a question on its own topic (it joins that topic's last question even past the usual size);
       small topics that real papers fold into others (key concepts, the EM spectrum, induction) are spread into other questions
       instead of making a block of leftover one-mark parts */
    const isSix = it => it.q[2].lv && it.m >= 6, floaters = [], tops = new Map(), anyHost = new Set(), ones = l => l.filter(x => x.m === 1 && !(x.q[3] && x.q[3].blk)).length, lets = gr => new Set(gr.map(x => (x.q[3] && x.q[3].blk) || x)).size;
    const HOST = sp.long ? { 'Key concepts of physics': '*', 'Light and the electromagnetic spectrum': 'Waves', 'Electromagnetic induction': 'Magnetism and the motor effect', 'Forces and their effects': 'Energy: forces doing work' } : {};
    for (const c of [...wTopics, ...[...byC.keys()].filter(c => !wTopics.includes(c))]) {
      if (HOST[c] && (byC.get(c) || []).every(it => !isSix(it))) { floaters.push(...(byC.get(c) || [])); continue; }
      const longs = sp.long ? (byC.get(c) || []).filter(isSix) : [], g0 = groups.length;
      /* a short setup (blk) is one lettered part with (i), (ii) ...: its sub-parts stay together and in order */
      const units = [], byB = new Map();
      for (const it of (byC.get(c) || []).filter(it => !longs.includes(it))) { const bk = it.q[3] && it.q[3].blk; if (!bk) { units.push([it]); continue; } if (!byB.has(bk)) { byB.set(bk, []); units.push(byB.get(bk)); } byB.get(bk).push(it); }
      units.sort((a, b) => sum(a) - sum(b)); let cur = [], cu = 0;
      /* real 1SC0 questions have about 3 lettered parts of about 3 marks (48 papers); the bank's one-liners are smaller, so up to 5 letters here keeps about 6 questions a paper. A short setup counts as one letter */
      const maxL = sp.letters || sp.parts;
      for (const un of units) { if (sp.long && un.length === 1 && un[0].m === 1 && !isSix(un[0]) && ones(cur) >= 2) { floaters.push(un[0]); anyHost.add(un[0]); continue; } /* no run of one-mark parts: a third one goes to another question */ if (cur.length && (cu >= maxL || cur.length + un.length > sp.parts + 2 || sum(cur) + sum(un) > sp.maxQ)) { groups.push(cur); cur = []; cu = 0; } cur.push(...un); cu++; }
      if (cur.length) groups.push(cur);
      if (longs.length) { if (groups.length > g0) groups[groups.length - 1].push(...longs); else groups.push(longs); }
      for (let gi = g0; gi < groups.length; gi++) tops.set(groups[gi], c);
    }
    for (const it of shuf(floaters)) {
      const host = anyHost.has(it) ? '*' : HOST[it.q[0]], ok = groups.filter(gr => host === '*' || tops.get(gr) === host), pool = ok.length ? ok : groups;
      if (!pool.length) { groups.push([it]); continue; }
      /* the question with the fewest lettered parts, then the fewest one-mark parts, so no question grows long or gets a run of one-markers */
      const gr = pool.slice().sort((a, b) => lets(a) - lets(b) || ones(a) - ones(b))[0], li = gr.findIndex(isSix);
      li >= 0 ? gr.splice(li, 0, it) : gr.push(it);
    }
    /* a shared-setup question stays whole, in its own order, at a random place among the others */
    const isSet = gr => !!(gr[0].q[3] && gr[0].q[3].set);
    for (const gr of sets.values()) groups.splice(Math.floor(Math.random() * (groups.length + 1)), 0, gr);
    const nL = gr => new Set(gr.map(it => (it.q[3] && it.q[3].blk) || it)).size; /* lettered parts in a question */
    if (sp.minQ) groups = groups.reduce((acc, gr) => { const last = acc[acc.length - 1]; if (last && !isSet(gr) && !isSet(last) && (sum(gr) < sp.minQ || sum(last) < sp.minQ) && sum(last) + sum(gr) <= sp.maxQ + 4 && (!sp.letters || nL(last) + nL(gr) <= sp.letters + 1)) last.push(...gr); else acc.push(gr); return acc; }, []);
    /* science: real 1SC0 papers have 6 questions (46 of 47) and most real questions mix two topics (172 of 282), so while there are more than 6,
       the smallest question joins the next smallest one it fits with, by the same limits as above */
    if (PPP_SCIENCE.has(track) && sp.letters) for (;;) { const c = groups.filter(gr => !isSet(gr) && !gr.some(isSix)).sort((a, b) => sum(a) - sum(b)), a = c[0];
      const b = a && c.slice(1).find(gr => sum(a) + sum(gr) <= sp.maxQ + 4 && nL(a) + nL(gr) <= sp.letters + 1); if (groups.length <= 6 || !b) break; b.push(...a); groups.splice(groups.indexOf(a), 1); }
    /* maths papers run from easy to hard; real-paper parts carry where their type sits on the real papers (pos 0 start to 2 end) */
    const gpos = gr => gr.some(it => it.pos != null) ? gr.reduce((a, it) => a + (it.pos != null ? it.pos : 1), 0) / gr.length : null;
    /* science: the 6-mark answer ends its question, and that question comes near the end of the paper, like a real one */
    /* science: real questions mix one-mark parts in among bigger ones, not a run of them at the start: interleave (a short setup moves as one) */
    if (sp.long) groups = groups.map(gr => {
      if (gr[0].q[3] && gr[0].q[3].set) return gr;
      const us = [], bb = new Map(); for (const it of gr) { const bk = it.q[3] && it.q[3].blk; if (!bk) { us.push([it]); continue; } if (!bb.has(bk)) { bb.set(bk, []); us.push(bb.get(bk)); } bb.get(bk).push(it); }
      const one = us.filter(u => u.length === 1 && u[0].m === 1), big = us.filter(u => !one.includes(u)), mixed = [];
      if (!PPP_SCIENCE.has(track)) { while (one.length || big.length) { if (one.length) mixed.push(one.shift()); if (big.length) mixed.push(big.shift()); } return mixed.flat(); }
      /* science (16 Dec 2026): the biggest part ends the question (real 1SC0: the last part is a one-mark part in 23% of questions, the first in 62%),
         and a question with more bigger parts than one-mark parts starts with a bigger one */
      const lastM = u => u[u.length - 1].m * 99 + sum(u), end = big.length ? big.splice(big.reduce((bi, u, i) => lastM(u) > lastM(big[bi]) ? i : bi, 0), 1) : [];
      for (let bg = big.length > one.length; one.length || big.length; bg = !bg) mixed.push(bg && big.length || !one.length ? big.shift() : one.shift());
      return [...mixed, ...end].flat();
    });
    /* science (16 Dec 2026): real 1SC0 Foundation questions grow along the paper, about 7, 8, 10, 11 and 11 marks, then the question that ends
       with the 6-mark answer; topics come in any order (47 papers, science-patterns-work/question_part_index_v2.tsv). So the other questions go smallest first, with a little shuffle */
    if (sp.long && !sp.easy) { const hasLong = gr => gr.some(it => it.q[2].lv && it.m >= 6), rest = groups.filter(gr => !hasLong(gr));
      groups = [...(PPP_SCIENCE.has(track) ? rest.map(gr => [sum(gr) + 3 * Math.random(), gr]).sort((a, b) => a[0] - b[0]).map(x => x[1]) : rest), ...groups.filter(hasLong)]; groups.forEach(gr => { const i = gr.findIndex(it => it.q[2].lv && it.m >= 6); if (i >= 0) gr.push(...gr.splice(i, 1)); }); }
    /* Foundation maths (11.18.16, Runo's request): since 2019 almost every real Edexcel 1MA1F paper opens with exactly five one-mark
       questions, and after about question 8 question size stays flat (45 papers, maths-patterns-work/edexcel-question-marks.csv).
       So lone one-mark parts come out of their topic questions until there are five, those five open the paper, and the rest follow
       topic position with a small pull of bigger questions towards the back (the bank's late topics are mostly short) */
    const rampF = sp.easy && !sp.minM && track === 'maths' && tierFor('Maths') !== 'H', openOnes = [];
    if (rampF) {
      /* opening one-markers come from early-paper topics (number, fractions, units, shape names); a late one such as tan 0° keeps its place */
      const one = it => it.m === 1 && !(it.q[3] && (it.q[3].blk || it.q[3].set)), solo = gr => gr.length === 1 && one(gr[0]), early = gr => gpos(gr) < 1.35;
      const stem = it => it.q[1].split("\n")[0].replace(/[−-]?\d[\d.,]*/g, "#").slice(0, 24); /* "The temperature is −12°C." and "... −5°C." are one question's (a) and (b), never two questions */
      for (const gr of groups.filter(g => g.length > 1 && !isSet(g) && (g.some(it => !one(it)) || new Set(g.map(stem)).size === g.length)).sort((a, b) => gpos(a) - gpos(b))) {
        if (groups.filter(g => solo(g) && early(g)).length >= 5 || groups.length >= 31) break; const i = gr.findIndex(one); /* real papers have 23 to 31 questions */ if (i >= 0) groups.push(gr.splice(i, 1));
      }
      const lone = groups.filter(solo).sort((a, b) => gpos(a) - gpos(b)); openOnes.push(...[...lone.filter(early), ...lone.filter(g => !early(g))].slice(0, 5));
      groups = groups.filter(gr => !openOnes.includes(gr));
    }
    const PULL = rampF ? .08 : 0, gkey = gr => gpos(gr) + PULL * (sum(gr) - 3);
    if (sp.easy) groups = [...openOnes, ...shuf(groups).sort((a, b) => gpos(a) != null && gpos(b) != null ? gkey(a) - gkey(b) || sum(a) - sum(b) : sum(a) - sum(b))];
    groups.forEach((gr, gi) => gr.forEach(it => push(it.q, 'q' + gi, title)));
  });
  /* number it like the board: AQA 01, 02.1, 02.2 ...; Edexcel 1, 2(a), 2(b) ... */
  let num = 0, part = 0, last = null;
  const sizes = {}; for (const q of out) if (!q[3].same) sizes[q[3].grp] = (sizes[q[3].grp] || 0) + 1;
  const edx = pppBoard(track) === 'Edexcel', label = (n, p, many) => edx ? n + (many ? `(${'abcdefghijklmnop'[p - 1] || p})` : '') : String(n).padStart(2, '0') + (many ? '.' + p : '');
  /* Edexcel sub-parts: the parts of one short setup share a letter, 2(b)(i), 2(b)(ii), like the real papers */
  const bsz = {}; for (const q of out) if (q[3].blk) bsz[q[3].blk] = (bsz[q[3].blk] || 0) + 1;
  let sub = 0;
  for (const q of out) {
    if (q[3].same) { q[3].n = last ? last[3].n : label(1, 1, false); continue; }
    const newQ = !last || q[3].grp !== last[3].grp;
    if (newQ) { num++; part = 0; q[3].g0 = true; }
    const bk = q[3].blk;
    if (edx && bk && !newQ && last[3].blk === bk) sub++; else { part++; sub = edx && bk && bsz[bk] > 1 ? 1 : 0; }
    const either = /^\d+ or \d+$/.test(q[3].n || '') ? q[3].n : ''; /* Edexcel Language writing: "5 or 6", the last question on a whole fixed paper */
    q[3].n = either || label(num, part, sizes[q[3].grp] > 1 || sub > 0) + (sub ? `(${['i', 'ii', 'iii', 'iv', 'v', 'vi'][sub - 1]})` : ''); last = q;
  }
  S.pused = [...used].slice(-4000);
  const qs = out.map(q => [q[0], q[1], q[2], Object.fromEntries(Object.entries(q[3]).filter(([key, v]) => key !== 'grp' && key !== 'sk' && key !== 'set' && key !== 'blk' && v !== '' && v != null && v !== false))]);
  return { id: 'ppp' + newId(), g, subj: trackSubj(track), name: `PPP ${g} ${sp.n}${sp.t ? ` (${pppTopic(track, sp)})` : ''}`, mins: sp.mins, srcFrom: [...srcFrom], src: srcUsed(pppSrc([...srcFrom]), qs), ppp: { track, k, qn: num, parts: qs.filter(q => !q[3].same).length }, qs };
}
const pppSrc = ids => Object.assign({}, ...ids.map(id => (paperOf(id) || {}).src || {}));
/* only the sources a paper's questions refer to, so a printed paper does not carry every extract of the papers it drew on */
const srcUsed = (all, qs) => { const keep = new Set(qs.flatMap(q => [].concat((q[3] && q[3].src) || []))); return Object.fromEntries(Object.entries(all).filter(([k]) => keep.has(k))); };
/* a saved PPP paper, rebuilt field by field: a restored backup is untrusted */
function normPaper(p) {
  p = obj(p); const s = (v, n = 400) => str(v, n);
  const sch = v => Array.isArray(v) ? v.slice(0, 20).map(x => s(x)).filter(Boolean) : obj(v).lv ? { lv: arr(v.lv).slice(0, 8).map(l => [clamp(num(arr(l)[0]), 0, 40), clamp(num(arr(l)[1]), 0, 40), s(arr(l)[2])]), look: arr(v.look).slice(0, 20).map(x => s(x)) }
    : { any: arr(obj(v).any).slice(0, 20).map(x => s(x)).filter(Boolean), max: clamp(Math.round(num(obj(v).max, 1)), 1, 20) };
  const prim = x => ['string', 'number', 'boolean'].includes(typeof x);
  const plain = o => Object.fromEntries(Object.entries(obj(o)).filter(([, v]) => prim(v) || (Array.isArray(v) && v.every(prim))).map(([k, v]) => [k, typeof v === 'string' ? s(v, 600) : Array.isArray(v) ? v.slice(0, 12).map(e => typeof e === 'string' ? s(e, 300) : e) : v]));
  const qs = arr(p.qs).slice(0, 150).map(q => { q = arr(q); const x = obj(q[3]);
    return [s(q[0], 80), s(q[1], 4000), sch(q[2]), Object.fromEntries(Object.entries({ n: s(x.n, 8), sec: s(x.sec, 90), src: Array.isArray(x.src) ? x.src.slice(0, 4).map(v => s(v, 4)) : s(x.src, 4), same: !!x.same, g0: !!x.g0, tid: s(x.tid, 40), auto: x.auto ? plain(x.auto) : null, fig: x.fig ? plain(x.fig) : null, pic: x.pic ? picPlain(x.pic) : null }).filter(([, v]) => v))]; })
    .filter(q => q[0] && q[1] && qMax(q) > 0);
  const ids = arr(p.srcFrom).filter(id => EXAMS.some(e => e.id === id)), pp = obj(p.ppp);
  /* straight from EXAMS, not pppSrc: this runs inside app.js's load(), before paperOf exists, and the throw made the whole save "unreadable" */
  const src = srcUsed(Object.assign({}, ...ids.map(id => EXAMS.find(e => e.id === id).src || {})), qs);
  return { id: s(p.id, 40) || 'ppp', g: s(p.g, 40), subj: SUBJ.includes(p.subj) ? p.subj : 'Maths', name: s(p.name, 140), mins: clamp(Math.round(num(p.mins, 60)), 5, 200), srcFrom: ids, src, ppp: { track: s(pp.track, 20), k: num(pp.k), qn: num(pp.qn), parts: num(pp.parts) }, qs };
}
/* the app checks your marking on the parts it can mark itself, and your reasons for lost marks build up across papers */
function pppCheck(p, E) {
  const generous = [], harsh = [], why = {}; let total = 0;
  const day = ensureDay(dkey()), was = { qa: day.qa || 0, qr: day.qr || 0, t: Object.assign({}, day.t) };
  p.qs.forEach((q, k) => {
    const x = qX(q), m = qMax(q), got = qScore(q, E.got[k], E.lv[k]), r = arr(E.why)[k];
    if (got < m && r) why[r] = (why[r] || 0) + 1;
    if (!x.auto || !E.marked[k] || E.printed) return; total++; /* a paper sat in pen: the app has no typed answer to check */
    const a = E.ans[k], c = a ? LEARN.check(x.auto, a) : { valid: false }, ok = !!(c.valid && c.ok);
    if (x.auto.id) record(x.auto.id, ok, x.auto.key); /* real-paper parts (pppreal.js) have no generator id: check them, but there is no skill to log */
    if (got === m && !ok) generous.push(x.n || k + 1); if (got < m && ok) harsh.push(x.n || k + 1);
  });
  Object.assign(day, was); /* record() is only for the skill here: exFinish counts every part on Stats, so these would count twice */
  for (const [k, n] of Object.entries(why)) S.why[k] = (S.why[k] || 0) + n;
  return { agree: total - generous.length - harsh.length, total, generous, harsh, why };
}
function pppStart(track, k, printed) {
  if (S.exam && !sure('You have another paper in progress. Stop that one and start this one?')) return false;
  const p = pppBuild(track, k); if (!p.qs.length) { toast('All the topics for this paper are hidden in Settings'); return false; }
  S.exam = { pid: p.id, paper: p, ph: 'sit', i: 0, ans: p.qs.map(() => ''), got: p.qs.map(q => qTicks(q).map(() => false)), lv: p.qs.map(() => -1), marked: p.qs.map(() => false), why: p.qs.map(() => ''), end: printed ? 0 : Date.now() + p.mins * 60000, printed: !!printed };
  EXRES = null; exOpen(0); go('examq', '#exans'); scrollTo({ top: 0 });
}
function vPPP() {
  const papers = S.scores.filter(x => /^PPP /.test(x.paper)), corrections = S.queue.length, run = S.exam && paperOf(S.exam.pid); /* also a fixed paper: the rehearsal's Geography 3, or one started before 11.20.1 */
  const bySubj = {}; for (const p of papers) (bySubj[scoreSubject(p)] ||= []).push(pctOf(p));
  const available = mySubjects().filter(x => PPP_SPEC[x.id]).map(x => x.id);
  const T = [DRAFT.pppT, ...sessRank(), ...available].find(t => available.includes(t)), R = EXRES;
  if (!T && !run) return h('div', { class: 'stack narrow' }, subHero('Mocks', 'PPP mode', 'mocks', 'No practice papers available for your selected subjects yet.'));
  return h('div', { class: 'stack narrow' + (R ? ' w2 w2n' : '') },
    subHero('Mocks', 'PPP mode', 'mocks', 'Sit a generated practice paper, mark it against the mark scheme and revisit the questions you missed.'),
    R && examReport(R), R && R.self && (R.self.total > 0 || Object.keys(R.self.why).length > 0) && selfCard(R.self),
    h('ol', { class: 'ppp-loop' },
      h('li', { class: run ? 'on' : '' }, h('b', null, 'Sit it'), h('small', null, 'Work to the time and marks shown on the paper')),
      h('li', { class: corrections ? 'on' : '' }, h('b', null, 'Correct it'), h('small', null, 'Find the step that broke in each question, fix it, then prove it on another day')),
      h('li', null, h('b', null, 'Next paper'), h('small', null, 'New short questions every time, aimed at your weak spots'))),
    corrections > 0 && card('Corrections first', null, h('p', { class: 'muted xs' }, 'Redo the questions you missed, then sit the next paper. This is where a paper turns into marks.'),
      B([icon('wrench'), 'Do the corrections'], 'drill', 'primary', { 'data-track': 'fix' })),
    run ? card('Paper in progress', null, h('p', null, h('b', null, run.name.replace(/^PPP /, '')), h('small', { class: 'muted' }, ` · ${S.exam.ph === 'mark' ? 'marking' : 'sitting'}, part ${S.exam.i + 1} of ${run.qs.length}`)),
        h('div', { class: 'row' }, B([icon('play'), 'Carry on'], 'exStart', 'primary', { 'data-id': run.id }), B([icon('scroll'), 'Print'], 'printRun', 'ghost desk-only'), B('Stop', 'exQuit', 'link')))
      : S.mp && S.mp.ppp ? card('Paper in progress', null, B([icon('play'), `Carry on: ${TRACK_NAME(S.mp.track)} (question ${S.mp.i + 1})`], 'mpResume', 'primary'))
      : card('Sit a paper', h('span', { class: 'muted' }, 'Generated practice'),
        h('div', { class: 'chips scroll' }, mySubjects().filter(x => PPP_SPEC[x.id]).map(x => chip([icon(x.icon), x.name], x.id === T, 'pppSubj', { 'data-track': x.id }))),
        pppFormat(T),
        h('ul', { class: 'list' }, PPP_SPEC[T].map((sp, k) => h('li', { class: 'xp-row' },
          h('div', { class: 'grow' }, h('b', null, `${SUBJ_BY[T].name} ${sp.n}: ${pppTopic(T, sp)}`), h('small', null, `${sp.marks} marks · ${hrs(sp.mins)} · ${sp.qn}`)),
          h('div', { class: 'row' }, B([icon('play'), 'Sit it'], 'pppGo', corrections ? 'ghost sm' : 'primary sm', { 'data-track': T, 'data-k': k }), B([icon('scroll'), 'Print it'], 'pppPrint', 'ghost sm desk-only', { 'data-track': T, 'data-k': k }))))),
        PPP_NOTE[T] && h('p', { class: 'muted xs' }, PPP_NOTE[T])),
    Object.keys(S.why || {}).length > 0 && card('Why you lose marks', h('span', { class: 'muted' }, 'all PPP papers'), whyBars(S.why)),
    card('Your PPP record', h('span', { class: 'muted' }, `${papers.length} paper${papers.length === 1 ? '' : 's'}`),
      papers.length ? h('ul', { class: 'list' }, Object.entries(bySubj).map(([s, l]) => h('li', null, h('div', { class: 'grow' }, h('b', null, s), h('small', null, `${l.length} paper${l.length > 1 ? 's' : ''} · latest ${l[l.length - 1]}% · best ${Math.max(...l)}%`)), medal(gradeFor(s, l[l.length - 1]), 'sm'))))
        : h('p', { class: 'muted' }, 'No PPP papers yet. Your first one sets the baseline.')));
}
Object.assign(PLUSACT, {
  pppSubj(el) { DRAFT.pppT = el.dataset.track; render(); },
  pppGo(el) { pppStart(el.dataset.track, +el.dataset.k); }
});

/* ---------- PPP self-marking: be the examiner. Compare your answer with the mark scheme, decide the mark, say why you lost it.
   Then the app checks your marking, and your reasons for losing marks build up across papers. ---------- */
const WHY = [['know', "Didn't know it"], ['misread', 'Misread the question'], ['method', 'Wrong method'], ['slip', 'Careless slip'], ['time', 'Rushed or ran out of time']];
const WHY_FIX = { know: 'Learn it: these topics go to Fix, and the guide for each is the place to start.', misread: 'Underline the command word and key numbers before answering. Read the question twice.',
  method: 'Copy the worked method from the mark scheme, then redo a fresh version without looking.', slip: 'Check every answer against the question at the end. Write down working so slips are visible.',
  time: 'Do a timed mock: aim for about a minute per mark, and skip and return to hard questions.' };
const answerText = (q, a) => a === '' || a == null ? '(left blank)' : q.kind === 'mcq' ? q.options[+a] : a;
function vSelfMark(M) {
  const SM = M.self, i = SM.i, q = M.qs[i], done = SM.my.filter(x => x !== null).length;
  return h('div', { class: 'stack narrow' },
    subHero(TRACK_NAME(M.track || 'maths'), 'Mark your paper', 'ppp', null, 'PPP mode'),
    h('div', { class: 'exdots' }, M.qs.map((_, k) => h('button', { type: 'button', class: 'exdot' + (k === i ? ' on' : '') + (SM.my[k] === true ? ' done' : SM.my[k] === false ? ' miss' : ''), 'data-act': 'smGo', 'data-i': k, 'aria-label': `Question ${k + 1}` }))),
    i === 0 && !done && h('div', { class: 'banner' }, icon('sparkle'), h('div', null, h('b', null, 'You are the examiner now'), h('p', null, 'Compare each answer with the mark scheme. Only give the mark if your answer really matches it: examiners do not give the benefit of the doubt. When you lose a mark, say why.'))),
    h('section', { class: 'card qcard' },
      h('div', { class: 'drill-meta' }, h('span', { class: 'pill' }, LEARN.name(q.id)), h('span', null, `Question ${i + 1} of ${M.qs.length}`)),
      h('p', { class: 'qtext' }, q.q),
      h('div', { class: 'sm-cols' },
        h('div', { class: 'sm-box mine' }, h('small', null, 'Your answer'), h('b', null, answerText(q, M.ans[i]))),
        h('div', { class: 'sm-box scheme' }, h('small', null, 'Mark scheme'), h('b', null, q.show || String(q.a)),
          q.steps && q.steps.length > 0 && h('ol', { class: 'steps' }, q.steps.map(x => h('li', null, x))), boardBtn(q, 'link'))),
      h('div', { class: 'row' }, B([icon('check'), 'I got the mark'], 'smMark', 'ghost grow' + (SM.my[i] === true ? ' on' : ''), { 'data-v': '1' }), B([icon('x'), 'I lost the mark'], 'smMark', 'ghost grow' + (SM.my[i] === false ? ' on' : ''), { 'data-v': '0' })),
      SM.my[i] === false && [h('p', { class: 'fb-h' }, 'Why did you lose it?'), h('div', { class: 'chips' }, WHY.map(([k, l]) => chip(l, SM.why[i] === k, 'smWhy', { 'data-r': k })))]),
    h('div', { class: 'row' }, i > 0 && B('Back', 'smGo', 'ghost', { 'data-i': i - 1 }),
      done === M.qs.length ? B([icon('check'), 'Finish marking'], 'smDone', 'primary grow') : B('Next', 'smGo', 'primary grow', { 'data-i': Math.min(M.qs.length - 1, i + 1), disabled: SM.my[i] === null || (SM.my[i] === false && !SM.why[i]) })),
    done < M.qs.length && (SM.my[i] === null || (SM.my[i] === false && !SM.why[i])) && h('p', { class: 'muted xs center' }, SM.my[i] === null ? 'Mark this one to go on.' : 'Pick a reason to go on.'),
    h('p', { class: 'muted xs center' }, `${done} of ${M.qs.length} marked. Your place is saved if you leave.`));
}
function selfReport(M, rows) {
  const generous = [], harsh = [], why = {};
  rows.forEach((r, k) => { const me = M.self.my[k]; if (me && !r.ok) generous.push(k + 1); if (me === false && r.ok) harsh.push(k + 1); if (!r.ok && M.self.why[k]) why[M.self.why[k]] = (why[M.self.why[k]] || 0) + 1; });
  for (const [k, n] of Object.entries(why)) S.why[k] = (S.why[k] || 0) + n;
  return { agree: rows.length - generous.length - harsh.length, total: rows.length, generous, harsh, why };
}
function whyBars(why) {
  const tot = Object.values(why).reduce((a, b) => a + b, 0); if (!tot) return null;
  const top = WHY.filter(([k]) => why[k]).sort((a, b) => why[b[0]] - why[a[0]]);
  return [h('ul', { class: 'hbars' }, top.map(([k, l]) => h('li', null, h('div', { class: 'hb-l' }, h('b', null, l)), h('div', { class: 'hb-b' }, h('i', { style: `width:${why[k] / tot * 100}%;background:var(--y)` }), h('span', null, `${why[k]}`))))),
    h('p', { class: 'muted xs' }, h('b', null, 'Biggest fix: '), WHY_FIX[top[0][0]])];
}
function selfCard(R) {
  return card('How you marked', R.total ? h('span', { class: 'pill' }, `${R.agree}/${R.total} checked parts agree`) : null,
    h('p', { class: 'muted xs' }, !R.total ? 'Every part of this paper was a written answer, so your marking is the only marking.' : R.generous.length || R.harsh.length ? 'Examiners mark exactly to the scheme. The app checked the parts it can mark itself; look again at these:' : 'On every part the app could check, you marked exactly like an examiner. That is a real skill.'),
    R.generous.length > 0 && h('p', null, h('b', null, 'Too generous on: '), R.generous.map(n => 'Q' + n).join(', '), h('small', { class: 'muted' }, ' (you gave a mark the scheme would not)')),
    R.harsh.length > 0 && h('p', null, h('b', null, 'Too harsh on: '), R.harsh.map(n => 'Q' + n).join(', '), h('small', { class: 'muted' }, ' (your answer was actually right)')),
    Object.keys(R.why).length > 0 && [h('p', { class: 'fb-h' }, 'Why you lost marks on this paper'), whyBars(R.why)]);
}
Object.assign(PLUSACT, {
  smGo(el) { S.mp.self.i = +el.dataset.i; save(); render(); scrollTo({ top: 0 }); },
  smMark(el) { const SM = S.mp.self, v = el.dataset.v === '1'; SM.my[SM.i] = v; if (v) { SM.why[SM.i] = ''; if (SM.i < S.mp.qs.length - 1) SM.i++; } save(); render(); if (v) scrollTo({ top: 0 }); },
  smWhy(el) { const SM = S.mp.self; SM.why[SM.i] = el.dataset.r; if (SM.i < S.mp.qs.length - 1) SM.i++; save(); render(); scrollTo({ top: 0 }); },
  smDone() { MPACT.mpFinish(); }
});

/* ---------- Mocks: the exam hub that replaced the Realm. What to sit next, corrections, predicted grades, and your week ---------- */
/* the paper that would move your grades most: furthest below your aim (no paper yet counts as far), sat longest ago, Maths first */
function nextMock() {
  const rows = mockSubjects().map(s => {
    const p = predict(s), aim = aimOf(s), last = subjPts(s).slice(-1)[0], gap = p ? boundFor(s, aim) - p.pc : 30;
    const ago = last ? Math.round((parseKey(dkey()) - parseKey(last.date)) / 864e5) : 14;
    return { s, p, aim, w: gap + Math.min(ago, 14) * 2 + (s === 'Maths' && gap > 0 ? 15 : 0) };
  });
  return rows.sort((a, b) => b.w - a.w)[0];
}
const hubTool = (tab, ic, name, sub, act = 'go') => ({ tab, ic, name, sub, act });
/* the Mocks hub: the bat in the middle, the tools as glowing orbs on a ring joined by dotted lines; they pop in clockwise
   (html.rm skips that). Under 640px it becomes a two-column grid. */
const ORB_C = ['#2f55e4', '#e0457f', '#8a4fe0', '#0f9a94', '#f06418', '#1f9d55', '#c98a00', '#d93a3a'];
function mockOrbs(title, sub, list, cls = '') {
  const n = list.length, pos = list.map((_, i) => { const a = (i / n) * 2 * Math.PI; return [50 + 40 * Math.sin(a), 50 - 39 * Math.cos(a)]; });
  const NS = 'http://www.w3.org/2000/svg', lines = document.createElementNS(NS, 'svg'), poly = document.createElementNS(NS, 'polygon');
  lines.setAttribute('class', 'orb-lines'); lines.setAttribute('viewBox', '0 0 100 100'); lines.setAttribute('preserveAspectRatio', 'none'); lines.setAttribute('aria-hidden', 'true');
  poly.setAttribute('points', pos.map(p => p.join(',')).join(' ')); lines.append(poly);
  return h('div', { class: 'orbhub ' + cls + (n > 8 ? ' many' : '') }, lines,
    h('div', { class: 'orb-core' }, emblemEl('bat', 'orb-bat'), h('h1', null, title), h('p', null, sub)),
    list.map((t, i) => h('button', { ...t.attrs, type: 'button', class: (t.pct == null ? 'orb' : 'orb prog') + (t.cls ? ' ' + t.cls : ''), 'data-act': t.act, 'data-tab': t.tab, style: `left:${pos[i][0].toFixed(2)}%;top:${pos[i][1].toFixed(2)}%;--c:${t.c || ORB_C[i % ORB_C.length]};--i:${i}${t.pct == null ? '' : ';--p:' + Math.round(t.pct)}` },
      h('span', { class: 'orb-ball' }, icon(t.ic)), h('b', null, t.name), h('small', null, t.sub))));
}
function vMocks() {
  const days = daysToMocks(), R = readiness(), fx = fixCount(), nm = nextMock(), run = S.exam && paperOf(S.exam.pid);
  const rows = predictionRows()   /* only your subjects */;
  const doNext = run ? [h('p', null, h('b', null, run.name.replace(/^PPP /, '')), ' is in progress.'), B([icon('play'), 'Carry on'], 'exStart', 'primary', { 'data-id': run.id })]
    : fx >= 5 ? [h('p', null, 'Your corrections are the best next step. Doing them first makes the next paper more useful.'), B([icon('wrench'), 'Do the corrections'], 'go', 'primary', { 'data-tab': 'fix' })]
    : !nm ? [h('p', null, 'Choose a subject in Learn to get started.'), B('Open Learn', 'go', 'primary', { 'data-tab': 'learn' })]
    : [h('p', null, nm.p && !profileAim(nm.s) ? `${nm.s}: your recent average is ${nm.p.pc}%. Try another timed paper.` : nm.p ? `${nm.s}: you average ${nm.p.pc}%, and grade ${nm.aim} needs about ${boundFor(nm.s, nm.aim)}%.` : `${nm.s}: no paper yet, so you cannot know where you stand. One timed paper fixes that.`),
      B([icon('flame'), `Sit a timed ${nm.s} paper`], 'mockGo', 'primary', { 'data-subj': nm.s })];
  return h('div', { class: 'stack dash mockhub' },
    mockOrbs('Mocks', `${fmtDate(S.mock)} · ${R.pct}% ready`, [
      typeof vGradeTest === 'function' && hubTool('gtest', 'trophy', 'Grade tests', 'Fifteen questions at one grade'),
      typeof vExaminer === 'function' && hubTool('examiner', 'mark', 'Be the examiner', 'Mark real-style answers'),
      typeof GROW === 'object' && hubTool('grow', 'leaf', 'Growing questions', 'One question, 1 mark up to 5'),
      typeof vForecast === 'function' && hubTool('forecast', 'curve', 'Mock-day memory', fcLine()),
      hubTool('fix', 'wrench', 'Fix', fx ? 'Topics and mistakes to redo' : 'Nothing waiting. Nice.'),
      typeof vMockDay === 'function' && mdMine() && hubTool('mockday', 'calendar', 'Mock day rehearsal', 'Sit a whole mock day, in order'),
      typeof weekSheet === 'function' && hubTool('fix', 'scroll', 'Week sheet', "Print this week's fix-ups, new numbers", 'weekSheet'),
      hubTool('numbers', 'chart', 'Stats', `${R.pct}% ready · grades and marks`),
      hubTool('wrapped', 'star', 'Your week, wrapped', 'Last week as a story', 'wrapOpen'),
      hubTool('ppp', 'scroll', 'PPP mode', S.exam ? 'Paper in progress · carry on' : 'New real-format papers: sit, mark, correct')].filter(Boolean)),
    card('Do this next', h('span', { class: 'pill' }, 'moves your grades most'), ...doNext, h('div', { class: 'row' }, B('Choose a different paper', 'go', 'link', { 'data-tab': 'ppp' }))),
    card('Predicted grades', B('Details', 'go', 'link sm', { 'data-tab': 'stats' }),
      h('ul', { class: 'mg' }, rows.map(({ s, p, aim }) => h('li', { class: p && aim && typeof p.g === 'number' && p.g >= aim ? 'ok' : '' },
        h('b', null, s), h('span', { class: 'mg-bar', role: 'img', 'aria-label': p ? `${p.pc}%` + (aim ? `, aim about ${boundFor(s, aim)}%` : '') : 'no paper yet' }, h('i', { style: `width:${p ? p.pc : 0}%` }), aim && h('em', { style: `left:${boundFor(s, aim)}%` })),
        h('span', { class: 'mg-g' }, p ? String(p.g) : '–'), h('small', null, aim ? `aim ${aim}` : 'No target'), p && gradeDetails(s, p)))),
      h('p', { class: 'muted xs' }, 'Estimates use up to three recent papers per subject. A target line appears when you set an aim. Shared-topic practice may differ from your full exam.')));
}

/* ---------- Your week, wrapped: the week as a story, a slide at a time ---------- */
const wkStart = k => addDays(-((parseKey(k).getDay() + 6) % 7), k); /* Monday of that week */
const wrapWeek = () => new Date().getDay() === 0 ? wkStart(dkey()) : addDays(-7, wkStart(dkey())); /* Sunday shows this week; other days the last full week */
function weekStats(mon) {
  const keys = Array.from({ length: 7 }, (_, i) => addDays(i, mon)), end = keys[6];
  const per = keys.map(k => { const d = S.days[k] || {}, ev = d.ev || {}; return { k, qa: d.qa || 0, qr: d.qr || 0, sets: Math.max(setsOn(k), ev.sets || 0), t: d.t || {}, ev }; });
  const sum = f => per.reduce((a, d) => a + f(d), 0), subj = {};
  for (const d of per) for (const [t, n] of Object.entries(d.t)) subj[t] = (subj[t] || 0) + n;
  const papers = S.scores.filter(x => x.date >= mon && x.date <= end);
  return { mon, end, per, sets: sum(d => d.sets), qa: sum(d => d.qa), qr: sum(d => d.qr), fix: sum(d => d.ev.fix || 0), rescue: sum(d => d.ev.rescue || 0), run: Math.max(0, ...per.map(d => d.ev.run || 0)),
    active: per.filter(d => d.sets || d.qa >= 20).length, subj: Object.entries(subj).filter(([t]) => SUBJ_BY[t]).sort((a, b) => b[1] - a[1]), papers, best: per.slice().sort((a, b) => b.qa - a.qa)[0] };
}
const WRAP_SEB = [
  W => `Emmanuel did one flashcard this week and told his mum he "revised all weekend". You did ${W.qa}. I am telling her.`,
  () => 'I tried to make a Wrapped for Emmanuel. It was one slide. It just said "nap".',
  W => `${W.sets} sets. Emmanuel thinks a set is when you set an alarm and then ignore it.`,
  () => 'Proud of you. Do not tell Emmanuel I said that. He will want a speech too.',
  () => 'Emmanuel asked if Wrapped means the week is over. I said yes. He went back to sleep.'
];
function wrapSlides(W, P) {
  const pc = W.qa ? Math.round(W.qr / W.qa * 100) : 0, ppc = P.qa ? Math.round(P.qr / P.qa * 100) : null, pl = (n, w) => `${w}${n === 1 ? '' : 's'}`;
  const vs = (a, b, w) => !b ? '' : a > b ? ` ${a - b} more than the week before.` : a < b ? ` ${b - a} fewer than the week before.` : ' Same as the week before.';
  const out = [{ eyebrow: `${fmtDate(W.mon)} to ${fmtDate(W.end)}`, big: 'Your week,', title: 'wrapped', sub: W.qa || W.sets ? 'Tap to see how it went.' : 'A quiet one. Tap anyway.' }];
  if (!W.qa && !W.sets && !W.papers.length) out.push({ big: 0, title: 'sets this week', sub: 'Everyone has a quiet week. One 25-minute set on Monday restarts everything.' });
  else {
    out.push({ big: `${W.active}/7`, title: 'days you showed up', dots: W.per.map(d => !!(d.sets || d.qa >= 20)), sub: W.active >= 5 ? 'That is a proper habit.' : W.active >= 3 ? 'Solid. One more day next week makes a real difference.' : 'Little and often beats one big day. Aim for 3 days next week.' });
    if (W.sets) out.push({ big: W.sets, title: pl(W.sets, 'focus set'), sub: `${fmtHours((W.sets - W.rescue) * S.timer.focus + W.rescue * 10)} of real focus.${vs(W.sets, P.sets)}` });
    if (W.rescue) out.push({ big: W.rescue, title: pl(W.rescue, 'rescue set'), sub: 'Days you nearly skipped, but did not. That is what stops the forgetting.' });
    if (W.qa) out.push({ big: W.qa, title: pl(W.qa, 'question') + ' answered', sub: `${pc}% right.${ppc == null ? '' : pc >= ppc ? ` Up from ${ppc}% the week before.` : ` Down from ${ppc}%, which usually means harder topics. Good.`}` });
    if (W.subj.length) out.push({ big: TRACK_NAME(W.subj[0][0]), title: 'was your main subject', bars: W.subj.slice(0, 4).map(([t, n]) => [TRACK_NAME(t), Math.round(n / Math.max(1, W.qa) * 100)]), sub: W.subj.length < 3 ? 'Only a couple of subjects got time. Spread it out a bit next week.' : `${W.subj.length} subjects got some time this week.` });
    if (W.best && W.best.qa >= 10) out.push({ big: DAYFULL[parseKey(W.best.k).getDay()], title: 'was your biggest day', sub: `${W.best.qa} questions${W.best.sets ? ` and ${W.best.sets} ${pl(W.best.sets, 'set')}` : ''}.` });
    if (W.run >= 5) out.push({ big: W.run, title: 'right in a row', sub: 'Your longest run of right answers this week.' });
    const bp = W.papers.slice().sort((a, b) => pctOf(b) - pctOf(a))[0];
    out.push({ big: W.papers.length, title: pl(W.papers.length, 'paper'), sub: bp ? `Best: ${bp.paper.replace(/^PPP /, '').replace(/ \(timed\)$/, '')} at ${pctOf(bp)}%.` : 'No papers this week. One timed paper next week tells you more than a hundred flashcards.' });
    if (W.fix) out.push({ big: W.fix, title: `${pl(W.fix, 'mistake')} fixed`, sub: 'Each one is a mark you would have dropped in the exam.' });
  }
  const nx = sessRank()[0], g = SUBJ_BY[nx] && subjGap(gradeSubject(nx));
  out.push({ eyebrow: 'Next week', big: SUBJ_BY[nx] ? SUBJ_BY[nx].name : 'Maths', title: 'is the one to push', sub: g?.own ? `Now ${g.curS}, aiming for ${g.tgtS}. Give it the first set on Monday.` : 'Give it the first set on Monday.',
    seb: S.seb !== false && WRAP_SEB[strHash(W.mon) % WRAP_SEB.length](W), end: true });
  return out;
}
let WRAP_I = 0;
function vWrapped() {
  const mon = wrapWeek(), W = weekStats(mon), sl = wrapSlides(W, weekStats(addDays(-7, mon))), i = clamp(WRAP_I, 0, sl.length - 1), s = sl[i];
  if (S.wrapSeen !== mon) { S.wrapSeen = mon; save(); }
  return h('div', { class: 'stack narrow' },
    subHero('Mocks', 'Your week, wrapped', 'mocks', null, 'Mocks'),
    h('section', { class: `wrap w${i % 5}` + (s.end ? ' end' : '') },
      h('div', { class: 'wrap-bars', 'aria-hidden': 'true' }, sl.map((_, k) => h('i', { class: k < i ? 'done' : k === i ? 'on' : '' }))),
      h('div', { class: 'wrap-tap', 'data-act': s.end ? null : 'wrapGo', 'data-d': 1, 'aria-live': 'polite' },
        s.eyebrow && h('p', { class: 'eyebrow' }, s.eyebrow),
        h('p', { class: 'wrap-big' }, typeof s.big === 'number' ? h('span', { 'data-count': s.big }, String(s.big)) : s.big),
        h('p', { class: 'wrap-title' }, s.title),
        s.dots && h('div', { class: 'wrap-dots' }, s.dots.map((on, k) => h('span', { class: on ? 'on' : '' }, h('i'), h('small', null, DAYN[(k + 1) % 7])))),
        s.bars && h('ul', { class: 'wrap-share' }, s.bars.map(([n, p]) => h('li', null, h('b', null, n), h('span', null, h('i', { style: `width:${p}%` })), h('small', null, p + '%')))),
        s.sub && h('p', { class: 'wrap-sub' }, s.sub),
        s.seb && h('p', { class: 'wrap-seb' }, h('b', null, 'Sebastian: '), s.seb)),
      h('div', { class: 'wrap-nav' }, B('Back', 'wrapGo', 'ghost sm', { 'data-d': -1, disabled: i === 0 }), h('span', { class: 'muted xs' }, `${i + 1} of ${sl.length}`),
        s.end ? B([icon('share'), 'Share'], 'wrapShare', 'primary sm') : B('Next', 'wrapGo', 'primary sm', { 'data-d': 1 }))),
    s.end && h('div', { class: 'row center' }, B('Full weekly review', 'go', 'ghost', { 'data-tab': 'week' }), B('Watch again', 'wrapOpen', 'link')));
}
/* Sunday and Monday: a nudge on Focus until you have watched it */
function wrapNudge() {
  const mon = wrapWeek(); if (new Date().getDay() > 1 || S.wrapSeen === mon) return null;
  const W = weekStats(mon); if (!W.qa && !W.sets) return null;
  return h('button', { type: 'button', class: 'qw', 'data-act': 'wrapOpen' }, icon('star'), h('span', null, h('b', null, 'Your week, wrapped'), h('small', null, `${W.sets} sets · ${W.qa} questions · tap to watch`)));
}
Object.assign(PLUSACT, {
  wrapOpen() { WRAP_I = 0; go('wrapped'); },
  wrapGo(el) { WRAP_I = Math.max(0, WRAP_I + (+el.dataset.d || 1)); render({ enter: !REDUCED }); },
  wrapShare() {
    const W = weekStats(wrapWeek()), pc = W.qa ? Math.round(W.qr / W.qa * 100) : 0;
    const text = `My revision week: ${W.sets} focus sets, ${W.qa} questions (${pc}% right), ${W.papers.length} past papers, ${W.active}/7 days. Mocks in ${daysToMocks()} days.`;
    if (navigator.share) navigator.share({ text }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Copied. Paste it anywhere.'), () => toast(text));
    else toast(text);
  }
});

/* ---------- figures on practice papers (11.13.0, Runo's request) ----------
   About 1 part in 6 on the real 1SC0 papers is built on a figure ("Figure 3 shows ..."). A question carries a small flat description
   (numbers and short labels only, so a restored backup cannot inject anything) and this draws it as SVG, on screen and in print.
   Types: graph (one or two lines or plotted points), circuit (series or parallel), wave (lettered arrows), shells (electron shells),
   cyl (measuring cylinder readings); maths (11.17.10): tri, par (parallel lines), poly, lsh (L-shape), circ, cub (cuboid), bar (bar chart), picto (pictogram); scatter graphs use graph with pts. Unknown or broken descriptions draw nothing. */
function figSVG(f) {
  f = f && typeof f === 'object' ? f : {};
  const E = s => String(s == null ? '' : s).slice(0, 60).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const N = v => { v = +v; return isFinite(v) ? v : 0; }, A = v => (Array.isArray(v) ? v : []).map(N);
  const fmt = v => String(Math.round(v * 1000) / 1000);
  const T = (x, y, s, a = 'middle', sz = 12, extra = '') => `<text x="${fmt(x)}" y="${fmt(y)}" text-anchor="${a}" font-size="${sz}" fill="currentColor" ${extra}>${E(s)}</text>`;
  const open = (w, h) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="--w:${w}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="inherit" stroke-linecap="round" stroke-linejoin="round">`;
  if (f.t === 'graph') {
    const xs = A(f.xs), ys = A(f.ys), y2 = A(f.ys2); if (!xs.length || xs.length !== ys.length) return '';
    const W = 380, H = 260, L = 54, R = 14, Tp = 14, B = 46, xmax = N(f.xmax) || Math.max(...xs), ymax = N(f.ymax) || Math.max(...ys, ...y2), xst = N(f.xstep) || xmax / 5, yst = N(f.ystep) || ymax / 5;
    if (!(xmax > 0 && ymax > 0 && xst > 0 && yst > 0) || xmax / xst > 30 || ymax / yst > 30) return '';
    const px = x => L + x / xmax * (W - L - R), py = y => H - B - y / ymax * (H - B - Tp);
    let s = open(W, H) + '<g stroke="currentColor" stroke-opacity=".18" stroke-width="1">';
    for (let v = xst; v <= xmax + 1e-9; v += xst) s += `<line x1="${fmt(px(v))}" y1="${fmt(py(0))}" x2="${fmt(px(v))}" y2="${fmt(py(ymax))}"/>`;
    for (let v = yst; v <= ymax + 1e-9; v += yst) s += `<line x1="${fmt(px(0))}" y1="${fmt(py(v))}" x2="${fmt(px(xmax))}" y2="${fmt(py(v))}"/>`;
    s += `</g><g stroke="currentColor" stroke-width="1.6" fill="none"><line x1="${L}" y1="${fmt(py(0))}" x2="${fmt(px(xmax))}" y2="${fmt(py(0))}"/><line x1="${L}" y1="${fmt(py(0))}" x2="${L}" y2="${Tp}"/></g>`;
    for (let v = 0; v <= xmax + 1e-9; v += xst) s += T(px(v), py(0) + 16, fmt(v), 'middle', 11);
    for (let v = yst; v <= ymax + 1e-9; v += yst) s += T(L - 6, py(v) + 4, fmt(v), 'end', 11);
    s += T((L + W - R) / 2, H - 8, f.xl, 'middle', 12) + `<text transform="translate(14 ${fmt((Tp + H - B) / 2)}) rotate(-90)" text-anchor="middle" font-size="12" fill="currentColor">${E(f.yl)}</text>`;
    const line = (ys_, dash) => f.pts ? ys_.map((y, i) => `<path d="M${fmt(px(xs[i]) - 4)} ${fmt(py(y) - 4)}l8 8m0 -8l-8 8" stroke="currentColor" stroke-width="1.8"/>`).join('')
      : `<polyline points="${ys_.map((y, i) => fmt(px(xs[i])) + ',' + fmt(py(y))).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.4"${dash ? ' stroke-dasharray="6 5"' : ''}/>`;
    s += line(ys, false); if (y2.length === xs.length) s += line(y2, true);
    if (f.l1) s += T(W - R - 4, Tp + 12, f.l1 + (f.l2 ? ' (solid)' : ''), 'end', 11) + (f.l2 ? T(W - R - 4, Tp + 27, f.l2 + ' (dashed)', 'end', 11) : '');
    return s + '</svg>';
  }
  if (f.t === 'circuit') {
    const comps = (Array.isArray(f.c) ? f.c : []).filter(c => c === 'lamp' || c === 'resistor').slice(0, 3), lab = Array.isArray(f.lab) ? f.lab : [];
    if (!comps.length) return '';
    const W = 340, H = 220, x0 = 40, x1 = 300, yT = 50, yB = 180, par = f.k === 'parallel';
    const draw = (c, cx, cy, l) => (c === 'lamp' ? `<circle cx="${cx}" cy="${cy}" r="13" style="fill:var(--card,#fff)" stroke="currentColor" stroke-width="1.8"/><path d="M${cx - 9} ${cy - 9}l18 18m0 -18l-18 18" stroke="currentColor" stroke-width="1.5"/>`
      : `<rect x="${cx - 20}" y="${cy - 8}" width="40" height="16" style="fill:var(--card,#fff)" stroke="currentColor" stroke-width="1.8"/>`) + (l ? T(cx, cy - 20, l, 'middle', 12, 'font-weight="600"') : '');
    const meter = (ch, cx, cy) => `<circle cx="${cx}" cy="${cy}" r="13" style="fill:var(--card,#fff)" stroke="currentColor" stroke-width="1.8"/>` + T(cx, cy + 5, ch, 'middle', 13, 'font-weight="700"');
    let s = open(W, H) + `<g stroke="currentColor" stroke-width="1.8" fill="none">`;
    if (!par) s += `<path d="M${x0} ${yT}H${x1}V${yB}H${x0}Z"/>`;
    else { const ys = comps.map((_, i) => yT + i * ((yB - 50 - yT) / Math.max(1, comps.length - 1 || 1))); s += `<path d="M${x0} ${yT}V${yB}H${x1}V${yT}"/>`; ys.forEach(y => { s += `<path d="M${x0} ${y}H${x1}"/>`; }); }
    s += `</g>`;
    /* the cell, on the left side */
    s += `<rect x="${x0 - 14}" y="${(yT + yB) / 2 - 10}" width="28" height="20" style="fill:var(--card,#fff)" stroke="none"/><path d="M${x0 - 12} ${(yT + yB) / 2 - 5}H${x0 + 12}M${x0 - 6} ${(yT + yB) / 2 + 5}H${x0 + 6}" stroke="currentColor" stroke-width="2.2"/>`;
    if (!par) { comps.forEach((c, i) => { const cx = x0 + (i + 1) * (x1 - x0) / (comps.length + 1); s += draw(c, cx, yT, lab[i]);
        if (N(f.v) === i + 1) s += `<path d="M${cx - 30} ${yT}V${yT - 32}H${cx - 14}M${cx + 14} ${yT - 32}H${cx + 30}V${yT}" stroke="currentColor" stroke-width="1.6" fill="none"/>` + meter('V', cx, yT - 32); }); }
    else { const ys = comps.map((_, i) => yT + i * ((yB - 50 - yT) / Math.max(1, comps.length - 1 || 1))); comps.forEach((c, i) => { s += draw(c, (x0 + x1) / 2, ys[i], lab[i]); }); }
    if (f.a) s += meter('A', (x0 + x1) / 2, yB);
    return s + '</svg>';
  }
  if (f.t === 'wave') {
    const W = 380, H = 200, y0 = 100, amp = 55, lam = 150, x0 = 30, lab = Array.isArray(f.lab) ? f.lab : ['A', 'B', 'C'];
    let d = `M${x0} ${y0}`; for (let x = 0; x <= 320; x += 4) d += `L${fmt(x0 + x)} ${fmt(y0 - amp * Math.sin(2 * Math.PI * x / lam))}`;
    const arrow = (x1_, y1_, x2_, y2_) => `<path d="M${x1_} ${y1_}L${x2_} ${y2_}" stroke="currentColor" stroke-width="1.5"/><path d="M${x1_} ${y1_}l${x2_ === x1_ ? -4 : 6} ${x2_ === x1_ ? 7 : -4}M${x1_} ${y1_}l${x2_ === x1_ ? 4 : 6} ${x2_ === x1_ ? 7 : 4}M${x2_} ${y2_}l${x2_ === x1_ ? -4 : -6} ${x2_ === x1_ ? -7 : -4}M${x2_} ${y2_}l${x2_ === x1_ ? 4 : -6} ${x2_ === x1_ ? -7 : 4}" stroke="currentColor" stroke-width="1.5" fill="none"/>`;
    const cr = x0 + lam / 4, tr = x0 + 3 * lam / 4;
    let s = open(W, H) + `<path d="M${x0} ${y0}H${x0 + 330}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="4 4"/><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
    s += arrow(cr, y0, cr, y0 - amp) + T(cr + 10, y0 - amp / 2 + 4, lab[0], 'start', 13, 'font-weight="700"');          /* amplitude */
    s += arrow(cr, y0 - amp - 14, cr + lam, y0 - amp - 14) + T(cr + lam / 2, y0 - amp - 20, lab[1], 'middle', 13, 'font-weight="700"'); /* wavelength */
    s += arrow(tr + lam, y0 - amp, tr + lam, y0 + amp) + T(tr + lam + 10, y0 + 4, lab[2], 'start', 13, 'font-weight="700"'); /* crest to trough */
    return s + '</svg>';
  }
  if (f.t === 'shells') {
    const sh = A(f.sh).filter(v => v > 0 && v <= 8).slice(0, 4); if (!sh.length) return '';
    const W = 240, H = 240, c = 120; let s = open(W, H) + `<circle cx="${c}" cy="${c}" r="16" fill="none" stroke="currentColor" stroke-width="1.8"/>` + T(c, c + 4, f.nuc || '', 'middle', 11);
    sh.forEach((nE, i) => { const r = 36 + i * 26; s += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-opacity=".7"/>`;
      for (let k = 0; k < nE; k++) { const a = -Math.PI / 2 + 2 * Math.PI * k / nE; s += `<circle cx="${fmt(c + r * Math.cos(a))}" cy="${fmt(c + r * Math.sin(a))}" r="4.5" fill="currentColor"/>`; } });
    return s + '</svg>';
  }
  if (f.t === 'cyl') {
    const vs = A(f.v).slice(0, 2), mx = N(f.max) || 100, st = N(f.step) || 10; if (!vs.length || !(mx > 0 && st > 0) || mx / st > 25) return '';
    const W = 120 * vs.length + 40, H = 260, top = 20, bot = 230; let s = open(W, H);
    vs.forEach((v, i) => { const x = 40 + i * 120, y = l => bot - l / mx * (bot - top);
      s += `<rect x="${x}" y="${fmt(y(v))}" width="44" height="${fmt(bot - y(v))}" fill="currentColor" fill-opacity=".16"/><path d="M${x} ${top - 6}V${bot}H${x + 44}V${top - 6}" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
      for (let l = st; l <= mx + 1e-9; l += st) s += `<path d="M${x} ${fmt(y(l))}h${l % (st * 2) < 1e-9 ? 14 : 8}" stroke="currentColor" stroke-width="1"/>` + (l % (st * 2) < 1e-9 ? T(x - 4, y(l) + 4, fmt(l), 'end', 10) : '');
      s += `<path d="M${x} ${fmt(y(v))}h44" stroke="currentColor" stroke-width="1.8"/>` + (vs.length > 1 ? T(x + 22, bot + 20, i ? 'after' : 'before', 'middle', 11) : ''); });
    return s + T(W - 6, top, 'cm³', 'end', 10) + '</svg>';
  }
  /* ---------- maths diagrams (11.17.10): drawn from the numbers in the question, labelled "Diagram NOT accurately drawn" as on Edexcel papers ---------- */
  const NAD = (W, H) => T(W - 6, H - 6, 'Diagram NOT accurately drawn', 'end', 10, 'font-style="italic" fill-opacity=".75"');
  const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  /* an angle mark at V between the rays to P1 and P2, with its label just outside the arc */
  const angMark = (V, P1, P2, lab, r = 18) => {
    const u1 = unit(P1[0] - V[0], P1[1] - V[1]), u2 = unit(P2[0] - V[0], P2[1] - V[1]), cr = u1[0] * u2[1] - u1[1] * u2[0];
    const b = unit(u1[0] + u2[0], u1[1] + u2[1]), rl = r + 8 + Math.min(18, String(lab || '').length * 3);
    return `<path d="M${fmt(V[0] + u1[0] * r)} ${fmt(V[1] + u1[1] * r)}A${r} ${r} 0 0 ${cr > 0 ? 1 : 0} ${fmt(V[0] + u2[0] * r)} ${fmt(V[1] + u2[1] * r)}" fill="none" stroke="currentColor" stroke-width="1.3"/>`
      + (lab ? T(V[0] + b[0] * rl, V[1] + b[1] * rl + 4, lab, 'middle', 12) : '');
  };
  const tick = (P, Q) => { const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], u = unit(Q[0] - P[0], Q[1] - P[1]); return `<path d="M${fmt(m[0] - u[1] * 6)} ${fmt(m[1] + u[0] * 6)}L${fmt(m[0] + u[1] * 6)} ${fmt(m[1] - u[0] * 6)}" stroke="currentColor" stroke-width="1.6"/>`; };
  const fitPts = (pts, W, H, pad) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), sc = Math.min((W - 2 * pad) / (Math.max(...xs) - x0 || 1), (H - 2 * pad - 14) / (Math.max(...ys) - y0 || 1));
    const ox = (W - (Math.max(...xs) - x0) * sc) / 2; return pts.map(p => [ox + (p[0] - x0) * sc, pad + (p[1] - y0) * sc]); };
  if (f.t === 'tri') {
    const a = A(f.a), v = Array.isArray(f.v) ? f.v : ['A', 'B', 'C'], al = Array.isArray(f.al) ? f.al : []; if (a.length !== 3 || a.some(x => !(x > 0 && x < 180)) || Math.abs(a[0] + a[1] + a[2] - 180) > .5) return '';
    const R = d => d * Math.PI / 180, AB = Math.sin(R(a[2])) / Math.sin(R(a[0])), ext = f.ext ? .5 : 0;
    /* B at the origin, C at (1, 0), A above: screen y points down */
    const raw = [[AB * Math.cos(R(a[1])), -AB * Math.sin(R(a[1]))], [0, 0], [1, 0]].concat(ext ? [[1 + ext, 0]] : []);
    const W = 360, H = 240, P = fitPts(raw, W, H, 34), [pA, pB, pC] = P;
    let s = open(W, H) + `<path d="M${fmt(pA[0])} ${fmt(pA[1])}L${fmt(pB[0])} ${fmt(pB[1])}L${fmt(P[3] ? P[3][0] : pC[0])} ${fmt(pC[1])}M${fmt(pC[0])} ${fmt(pC[1])}L${fmt(pA[0])} ${fmt(pA[1])}" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
    const out = (p, l, dx, dy) => T(p[0] + dx, p[1] + dy, l, 'middle', 13, 'font-weight="600"');
    s += out(pA, v[0], 0, -8) + out(pB, v[1], -10, 16) + out(pC, v[2], ext ? 0 : 10, 16) + (P[3] ? out(P[3], f.ext, 8, 16) : '');
    const nb = [[pB, pC], [pA, pC], [pA, pB]]; [pA, pB, pC].forEach((p, i) => { if (al[i]) s += angMark(p, nb[i][0], nb[i][1], String(al[i])); });
    if (P[3] && f.xl) s += angMark(pC, pA, P[3], String(f.xl));
    if (f.eq) s += tick(pA, pB) + tick(pA, pC);
    return s + NAD(W, H) + '</svg>';
  }
  if (f.t === 'par') {
    const a = N(f.a); if (!(a > 10 && a < 170)) return '';
    const W = 380, H = 240, y1 = 60, y2 = 170, X = [190, y1], cot = Math.cos(a * Math.PI / 180) / Math.sin(a * Math.PI / 180), Y = [190 - (y2 - y1) * cot, y2];
    const u = unit(Y[0] - X[0], Y[1] - X[1]);
    let s = open(W, H) + `<g stroke="currentColor" stroke-width="1.8" fill="none"><path d="M20 ${y1}H360M20 ${y2}H360"/><path d="M${fmt(X[0] - u[0] * 30)} ${fmt(X[1] - u[1] * 30)}L${fmt(Y[0] + u[0] * 30)} ${fmt(Y[1] + u[1] * 30)}"/>`
      + [y1, y2].map(y => `<path d="M${a < 90 ? 300 : 80} ${y - 5}l7 5l-7 5"/>`).join('') + '</g>';
    s += T(12, y1 + 4, 'P', 'middle', 13, 'font-weight="600"') + T(370, y1 + 4, 'Q', 'middle', 13, 'font-weight="600"') + T(12, y2 + 4, 'R', 'middle', 13, 'font-weight="600"') + T(370, y2 + 4, 'S', 'middle', 13, 'font-weight="600"');
    s += T(X[0] + (cot > 0 ? -12 : 12), X[1] - 8, 'X', 'middle', 13, 'font-weight="600"') + T(Y[0] + (cot > 0 ? 12 : -12), Y[1] + 18, 'Y', 'middle', 13, 'font-weight="600"');
    s += angMark(X, [20, y1], Y, f.al1 ? String(f.al1) : '') + angMark(Y, X, [360, y2], f.al2 ? String(f.al2) : '');
    return s + NAD(W, H) + '</svg>';
  }
  if (f.t === 'poly') {
    const n = Math.round(N(f.n)); if (n < 3 || n > 12) return '';
    const W = 260, H = 240, c = [130, 112], r = 88, P = []; for (let k = 0; k < n; k++) { const t = Math.PI / 2 + Math.PI / n + 2 * Math.PI * k / n; P.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); }
    let s = open(W, H) + `<polygon points="${P.map(p => fmt(p[0]) + ',' + fmt(p[1])).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
    if (f.mark) s += angMark(P[0], P[n - 1], P[1], f.al ? String(f.al) : '');
    return s + NAD(W, H) + '</svg>';
  }
  if (f.t === 'lsh') {
    const L = N(f.L), Wd = N(f.W), l = N(f.l), w = N(f.w), u = E(f.u || 'cm'); if (!(L > l && l > 0 && Wd > w && w > 0)) return '';
    const W = 360, H = 250, sc = Math.min(270 / L, 170 / Wd), x0 = (W - L * sc) / 2, y0 = 30, X = v => x0 + v * sc, Y = v => y0 + v * sc;
    /* the missing rectangle is at the top right */
    let s = open(W, H) + `<path d="M${fmt(X(0))} ${fmt(Y(0))}H${fmt(X(L - l))}V${fmt(Y(w))}H${fmt(X(L))}V${fmt(Y(Wd))}H${fmt(X(0))}Z" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.8"/>`;
    s += T(X(L / 2), Y(Wd) + 18, fmt(L) + ' ' + u) + T(X(0) - 8, Y(Wd / 2) + 4, fmt(Wd) + ' ' + u, 'end') + T(X(L - l / 2), Y(w) - 8, fmt(l) + ' ' + u) + T(X(L - l) + 8, Y(w / 2) + 4, fmt(w) + ' ' + u, 'start');
    return s + NAD(W, H) + '</svg>';
  }
  if (f.t === 'circ') {
    const k = [1, 2, 4].includes(N(f.k)) ? N(f.k) : 1, W = 280, H = 230, r = 80, lab = E(f.lab);
    let s = open(W, H), c;
    if (k === 1) { c = [140, 108]; s += `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="currentColor"/>`;
      s += f.d ? `<path d="M${c[0] - r} ${c[1]}H${c[0] + r}" stroke="currentColor" stroke-width="1.5"/>` + T(c[0], c[1] - 8, f.lab) : `<path d="M${c[0]} ${c[1]}H${c[0] + r}" stroke="currentColor" stroke-width="1.5"/>` + T(c[0] + r / 2, c[1] - 8, f.lab); }
    else if (k === 2) { c = [140, 150]; s += `<path d="M${c[0] - r} ${c[1]}A${r} ${r} 0 0 1 ${c[0] + r} ${c[1]}Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="currentColor"/>` + T(f.d ? c[0] : c[0] + r / 2, c[1] + 18, f.lab); } /* f.d: the label is the diameter (11.18.17) */
    else { c = [90, 170]; s += `<path d="M${c[0]} ${c[1]}V${c[1] - r * 1.4}A${r * 1.4} ${r * 1.4} 0 0 1 ${c[0] + r * 1.4} ${c[1]}Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M${c[0]} ${c[1] - 12}h12v12" fill="none" stroke="currentColor" stroke-width="1.2"/>` + T(c[0] + r * .7, c[1] + 18, f.lab); }
    return s + NAD(W, H) + '</svg>';
  }
  if (f.t === 'bar') {
    const lab = (Array.isArray(f.lab) ? f.lab : []).slice(0, 8), v = A(f.v).slice(0, lab.length), mx = N(f.max), st = N(f.step); if (!v.length || !(mx > 0 && st > 0) || mx / st > 25 || v.some(x => x < 0 || x > mx)) return '';
    const W = 380, H = 260, L = 50, R = 14, Tp = 16, B = 44, py = y => H - B - y / mx * (H - B - Tp), bw = (W - L - R) / v.length;
    let s = open(W, H) + '<g stroke="currentColor" stroke-opacity=".18" stroke-width="1">';
    for (let y = st; y <= mx + 1e-9; y += st) s += `<line x1="${L}" y1="${fmt(py(y))}" x2="${W - R}" y2="${fmt(py(y))}"/>`;
    s += '</g>' + v.map((y, i) => `<rect x="${fmt(L + i * bw + bw * .2)}" y="${fmt(py(y))}" width="${fmt(bw * .6)}" height="${fmt(py(0) - py(y))}" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.4"/>` + T(L + i * bw + bw / 2, H - B + 16, lab[i], 'middle', 11)).join('');
    s += `<path d="M${L} ${Tp - 4}V${fmt(py(0))}H${W - R}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    for (let y = 0; y <= mx + 1e-9; y += st * (mx / st > 12 ? 2 : 1)) s += T(L - 6, py(y) + 4, fmt(y), 'end', 11);
    return s + T((L + W - R) / 2, H - 8, f.xl, 'middle', 12) + `<text transform="translate(13 ${fmt((Tp + H - B) / 2)}) rotate(-90)" text-anchor="middle" font-size="12" fill="currentColor">${E(f.yl)}</text></svg>`;
  }
  if (f.t === 'picto') {
    const lab = (Array.isArray(f.lab) ? f.lab : []).slice(0, 6), v = A(f.v).slice(0, lab.length); if (!v.length || v.some(x => x < 0 || x > 8 || (x * 2) % 1)) return '';
    const W = 380, rh = 34, H = 40 + rh * v.length + 40, L = 100, sym = (x, y, half) => half ? `<path d="M${x} ${y - 11}A11 11 0 0 0 ${x} ${y + 11}Z" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.4"/>`
      : `<circle cx="${x}" cy="${y}" r="11" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.4"/>`;
    let s = open(W, H) + `<path d="M${L - 8} 20V${20 + rh * v.length}" stroke="currentColor" stroke-width="1.2"/>`;
    v.forEach((n_, i) => { const y = 20 + rh * i + rh / 2; s += T(L - 14, y + 4, lab[i], 'end', 12); for (let k = 0; k < Math.ceil(n_); k++) s += sym(L + 14 + k * 28, y, n_ - k === .5); });
    const ky = H - 22; return s + T(L - 14, ky + 4, 'Key:', 'end', 12) + sym(L + 14, ky, false) + T(L + 32, ky + 4, 'represents ' + fmt(N(f.k)) + ' ' + (f.u || ''), 'start', 12) + '</svg>';
  }
  if (f.t === 'cub') {
    const W = 340, H = 230, fw = f.cube ? 110 : 170, fh = f.cube ? 110 : 100, dx = f.cube ? 50 : 60, dy = f.cube ? -34 : -40, x = f.cube ? 90 : 50, y = f.cube ? 70 : 90; /* cube (11.18.15): equal sides */
    let s = open(W, H) + `<g fill="none" stroke="currentColor" stroke-width="1.8"><path d="M${x} ${y}h${fw}v${fh}h${-fw}Z"/><path d="M${x} ${y}l${dx} ${dy}h${fw}l${-dx} ${-dy}M${x + fw + dx} ${y + dy}v${fh}l${-dx} ${-dy}"/></g>`;
    s += `<path d="M${x + dx} ${y + dy}v${fh}h${fw}M${x + dx} ${y + dy + fh}l${-dx} ${-dy}" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" stroke-opacity=".6"/>`;
    s += T(x + fw / 2, y + fh + 18, f.l) + T(x - 8, y + fh / 2 + 4, f.h, 'end') + T(x + fw + dx / 2 + 8, y + fh + dy / 2 + 10, f.w, 'start');
    /* diag (11.18.15): the long diagonal and its shadow on the base, with the angle θ between them */
    if (f.diag) { const P0 = [x, y + fh], P1 = [x + fw + dx, y + dy], Pb = [x + fw + dx, y + fh + dy];
      s += `<path d="M${P0[0]} ${P0[1]}L${P1[0]} ${P1[1]}" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M${P0[0]} ${P0[1]}L${Pb[0]} ${Pb[1]}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>` + angMark(P0, Pb, P1, 'θ', 34); }
    return s + NAD(W, H) + '</svg>';
  }
  /* ---------- more maths diagrams (11.18.15, Runo's request; first drafts by Codex) ----------
     Kept flat (numbers and short strings in flat lists) so normPaper's filter keeps them on a saved paper.
     pg: straight-sided shapes. p = [x1, y1, x2, y2, ...] in maths coordinates (y up), up to 6 points; v vertex letters, s side labels (s[i] is the side
       from point i to point i + 1), an angle labels, ra right-angle vertices, eq sides with an equal tick, fill 1 to shade. A second shape: p2 v2 s2 an2 ra2.
       d = [x1, y1, x2, y2] a dashed line (a height), dl its label, dr 1 for a right angle at its second end.
     pie: v angles, lab names, an angle labels.   brg: b bearing of p[1] from p[0], al the angle label at p[0].
     grid: x0 x1 y0 y1 axes, px py pl plotted points.   prism: triangular prism, labels l h w. */
  if (f.t === 'pg') {
    const flat = (p, v, s_, an, ra, eq, fill) => { const xy = A(p); if (xy.length < 6 || xy.length > 12 || xy.length % 2) return null; const P = []; for (let i = 0; i < xy.length; i += 2) P.push([xy[i], xy[i + 1]]);
      const L = a => Array.isArray(a) ? a.slice(0, P.length) : [], I = a => A(a).filter(k => Number.isInteger(k) && k >= 0 && k < P.length);
      return { p: P, v: L(v), s: L(s_), an: L(an), ra: I(ra), eq: I(eq), fill: !!N(fill) }; };
    const sh = [flat(f.p, f.v, f.s, f.an, f.ra, f.eq, f.fill)].concat(f.p2 ? [flat(f.p2, f.v2, f.s2, f.an2, f.ra2, f.eq2, f.fill2)] : []);
    if (sh.some(x => !x)) return '';
    const dd = A(f.d), segs = dd.length === 4 ? [[dd[0], dd[1], dd[2], dd[3], f.dl, !!N(f.dr)]] : [];
    const W = f.W == null ? 360 : N(f.W), H = f.H == null ? 240 : N(f.H); if (!(W >= 180 && W <= 800 && H >= 150 && H <= 700)) return '';
    const all = sh.flatMap(x => x.p).concat(segs.flatMap(d => [[d[0], d[1]], [d[2], d[3]]]));
    for (const x of sh) { let ar = 0; x.p.forEach((p, i) => { const q = x.p[(i + 1) % x.p.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (Math.abs(ar) < 1e-9) return ''; }
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); if (!(x1 > x0 && y1 > y0)) return '';
    /* fit, then stretch a very thin drawing so its labels have room (it says "not accurately drawn") */
    const aw = W - 92, ah = H - 90, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; let sc = Math.min(aw / (x1 - x0), ah / (y1 - y0)), ex = 1, ey = 1; const pw = (x1 - x0) * sc, ph = (y1 - y0) * sc;
    if (ph < pw * .38) ey = pw * .38 / ph; if (pw < ph * .38) ex = ph * .38 / pw; sc *= Math.min(1, aw / (pw * ex), ah / (ph * ey));
    const M = p => [W / 2 + (p[0] - cx) * sc * ex, (H - 14) / 2 - (p[1] - cy) * sc * ey], C = M([cx, cy]), sq = (a, u1, u2) => `<path d="M${fmt(a[0] + u1[0] * 11)} ${fmt(a[1] + u1[1] * 11)}L${fmt(a[0] + (u1[0] + u2[0]) * 11)} ${fmt(a[1] + (u1[1] + u2[1]) * 11)}L${fmt(a[0] + u2[0] * 11)} ${fmt(a[1] + u2[1] * 11)}" fill="none" stroke="currentColor" stroke-width="1.3"/>`;
    let o = open(W, H);
    for (const x of sh) {
      const P = x.p.map(M), n = P.length, cc = P.reduce((a, p) => [a[0] + p[0] / n, a[1] + p[1] / n], [0, 0]);
      o += `<path d="M${P.map(p => fmt(p[0]) + ' ' + fmt(p[1])).join('L')}Z" fill="${x.fill ? 'currentColor' : 'none'}"${x.fill ? ' fill-opacity=".15"' : ''} stroke="currentColor" stroke-width="1.8"/>`;
      for (let i = 0; i < n; i++) {
        const a = P[i], b = P[(i + 1) % n], pr = P[(i - 1 + n) % n], u = unit(b[0] - a[0], b[1] - a[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        let no = [-u[1], u[0]]; if (no[0] * (m[0] - cc[0]) + no[1] * (m[1] - cc[1]) < 0) no = [-no[0], -no[1]];
        if (x.s[i]) o += T(m[0] + no[0] * 12, m[1] + no[1] * 12 + 4 + (no[1] > .45 ? 8 : no[1] < -.45 ? -2 : 0), x.s[i], no[0] > .45 ? 'start' : no[0] < -.45 ? 'end' : 'middle', 12);
        if (x.eq.includes(i)) o += tick(a, b);
        if (x.v[i]) { const uo = unit(a[0] - cc[0], a[1] - cc[1]); o += T(a[0] + uo[0] * 15, a[1] + uo[1] * 15 + 4, x.v[i], 'middle', 13, 'font-weight="600"'); }
        if (x.ra.includes(i)) o += sq(a, unit(pr[0] - a[0], pr[1] - a[1]), unit(b[0] - a[0], b[1] - a[1]));
        else if (x.an[i]) o += angMark(a, pr, b, String(x.an[i]));
      }
    }
    for (const d of segs) {
      const a = M([d[0], d[1]]), b = M([d[2], d[3]]), u = unit(b[0] - a[0], b[1] - a[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      let nn = [-u[1], u[0]]; if (nn[0] * (C[0] - b[0]) + nn[1] * (C[1] - b[1]) < 0) nn = [-nn[0], -nn[1]]; /* nn points into the shape: the label goes the other way */
      o += `<path d="M${fmt(a[0])} ${fmt(a[1])}L${fmt(b[0])} ${fmt(b[1])}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>`;
      if (d[4]) o += T(m[0] - nn[0] * 8, m[1] - nn[1] * 8 + 4, d[4], nn[0] < -.45 ? 'start' : nn[0] > .45 ? 'end' : 'middle', 12);
      if (d[5]) o += sq(b, [-u[0], -u[1]], nn);
    }
    return o + NAD(W, H) + '</svg>';
  }
  if (f.t === 'pie') {
    const v = A(f.v), lab = Array.isArray(f.lab) ? f.lab : [], an = Array.isArray(f.an) ? f.an : [];
    if (v.length < 2 || v.length > 8 || v.some(z => z <= 0) || Math.abs(v.reduce((a, z) => a + z, 0) - 360) > 1) return '';
    const W = 300, H = 260, cx = 150, cy = 128, r = 100, pt = (a, d) => [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; let o = open(W, H) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.8"/>`, a = -Math.PI / 2;
    v.forEach((z, i) => { /* clockwise from 12 o'clock */
      const e = a + z * Math.PI / 180, m = (a + e) / 2, q = pt(a, r), small = z < 28, nm = pt(m, small ? r + 10 : r * .62);
      o += `<path d="M${cx} ${cy}L${fmt(q[0])} ${fmt(q[1])}" fill="none" stroke="currentColor" stroke-width="1.8"/>` + T(nm[0], nm[1] + 4, lab[i], small ? (Math.cos(m) >= 0 ? 'start' : 'end') : 'middle', 12);
      /* a thin slice gets a wider arc and its angle just past the slice's edge, so the text does not sit on the lines */
      if (an[i]) { const thin = z < 40, ra = thin ? 40 : 16, p1 = pt(a, ra), p2 = pt(e, ra), t = thin ? pt(e + .14, ra + 2) : pt(m, 32), anc = thin ? (Math.cos(e + .14) >= 0 ? 'start' : 'end') : 'middle';
        o += `<path d="M${fmt(p1[0])} ${fmt(p1[1])}A${ra} ${ra} 0 ${z > 180 ? 1 : 0} 1 ${fmt(p2[0])} ${fmt(p2[1])}" fill="none" stroke="currentColor" stroke-width="1.3"/>` + T(t[0], t[1] + 4, an[i], anc, 12); }
      a = e; });
    return o + '</svg>';
  }
  if (f.t === 'brg') {
    const b = N(f.b), p = Array.isArray(f.p) ? f.p : ['A', 'B']; if (!(b > 0 && b < 360) || b === 180) return '';
    const W = 320, H = 260, q = b * Math.PI / 180, dx = Math.sin(q), dy = -Math.cos(q), P0 = [160 - dx * 55, 150 - dy * 55], P1 = [160 + dx * 55, 150 + dy * 55];
    const north = P => `<path d="M${fmt(P[0])} ${fmt(P[1])}V${fmt(P[1] - 60)}M${fmt(P[0] - 4)} ${fmt(P[1] - 53)}L${fmt(P[0])} ${fmt(P[1] - 60)}L${fmt(P[0] + 4)} ${fmt(P[1] - 53)}" fill="none" stroke="currentColor" stroke-width="1.3"/>` + T(P[0], P[1] - 66, 'N', 'middle', 12, 'font-weight="600"');
    let o = open(W, H) + `<path d="M${fmt(P0[0])} ${fmt(P0[1])}L${fmt(P1[0])} ${fmt(P1[1])}" fill="none" stroke="currentColor" stroke-width="1.8"/>` + north(P0) + north(P1) + [P0, P1].map(P => `<circle cx="${fmt(P[0])}" cy="${fmt(P[1])}" r="3" fill="currentColor"/>`).join('');
    /* each letter goes in the middle of the widest gap between the lines at its point (bearings in degrees, clockwise from north) */
    const lab = (P, deg, s) => { const t = (deg - 90) * Math.PI / 180; return T(P[0] + Math.cos(t) * 16, P[1] + Math.sin(t) * 16 + 5, s, 'middle', 13, 'font-weight="600"'); };
    const back = (b + 180) % 360; o += (b > 300 ? T(P0[0] - 36, P0[1] + 5, p[0], "middle", 13, 'font-weight="600"') : lab(P0, (b + 360) / 2, p[0])) + lab(P1, back > 180 ? back / 2 : (back + 360) / 2, p[1]);
    if (f.al) { const e = (b - 90) * Math.PI / 180, z = (b / 2 - 90) * Math.PI / 180; o += `<path d="M${fmt(P0[0])} ${fmt(P0[1] - 24)}A24 24 0 ${b > 180 ? 1 : 0} 1 ${fmt(P0[0] + Math.cos(e) * 24)} ${fmt(P0[1] + Math.sin(e) * 24)}" fill="none" stroke="currentColor" stroke-width="1.3"/>`
      + (b < 60 ? T(P0[0] - 7, P0[1] - 24, f.al, 'end', 12) : T(P0[0] + Math.cos(z) * 42, P0[1] + Math.sin(z) * 42 + 4, f.al, 'middle', 12)); } /* a small bearing: beside the north line, not on it */
    return o + NAD(W, H) + '</svg>';
  }
  if (f.t === 'grid') {
    const x0 = N(f.x0), x1 = N(f.x1), y0 = N(f.y0), y1 = N(f.y1), px = A(f.px).slice(0, 4), py = A(f.py), pl = Array.isArray(f.pl) ? f.pl : [];
    if (![x0, x1, y0, y1].every(Number.isInteger) || !(x0 <= 0 && x1 > 0 && y0 <= 0 && y1 > 0 && x1 - x0 <= 20 && y1 - y0 <= 20) || px.some((x, i) => x < x0 || x > x1 || !(py[i] >= y0 && py[i] <= y1))) return '';
    const cs = Math.min(300 / (x1 - x0), 240 / (y1 - y0), 26), gw = (x1 - x0) * cs, gh = (y1 - y0) * cs, H = gh + 44, U = 16;
    const lx = f.lx != null && N(f.lx) >= x0 && N(f.lx) <= x1 ? N(f.lx) : null, ly = f.ly != null && N(f.ly) >= y0 && N(f.ly) <= y1 ? N(f.ly) : null, neg = v => String(v).replace('-', '−'), wd = s => String(s || '').length * 7.2;
    /* a point's label goes on the side away from the mirror line, and off the axis numbers; the margins grow to fit it */
    const below = px.map((x, i) => py[i] === -1 || (ly != null && py[i] < ly)), toL = px.map((x, i) => lx != null ? x < lx : x < 0 && (x === -1 || -x * cs < wd(pl[i]) + 27)), lyR = toL.some(Boolean);
    const L = Math.ceil(Math.max(28, ly != null && !lyR ? wd('y = ' + neg(ly)) + 12 : 0, ...px.map((x, i) => toL[i] ? wd(pl[i]) + (x ? 10 : 25) - (x - x0) * cs : 0))), W = L + gw + Math.max(16, ly != null && lyR ? wd('y = ' + neg(ly)) + 12 : 0, ...px.map((x, i) => toL[i] ? 0 : wd(pl[i]) + 10 - (x1 - x) * cs)), X = x => L + (x - x0) * cs, Y = y => U + (y1 - y) * cs, ax = X(0), ay = Y(0);
    let o = open(W, H) + '<g stroke="currentColor" stroke-opacity=".18" stroke-width="1">';
    for (let x = x0; x <= x1; x++) o += `<line x1="${fmt(X(x))}" y1="${U}" x2="${fmt(X(x))}" y2="${fmt(U + gh)}"/>`;
    for (let y = y0; y <= y1; y++) o += `<line x1="${L}" y1="${fmt(Y(y))}" x2="${fmt(L + gw)}" y2="${fmt(Y(y))}"/>`;
    o += `</g><path d="M${L} ${fmt(ay)}H${fmt(L + gw)}M${fmt(L + gw - 6)} ${fmt(ay - 3)}L${fmt(L + gw)} ${fmt(ay)}L${fmt(L + gw - 6)} ${fmt(ay + 3)}M${fmt(ax)} ${fmt(U + gh)}V${U}M${fmt(ax - 3)} ${U + 6}L${fmt(ax)} ${U}L${fmt(ax + 3)} ${U + 6}" fill="none" stroke="currentColor" stroke-width="1.6"/>`
      + T(L + gw - 4, ay - 7, 'x', 'end', 12, 'font-style="italic"') + T(ax + 7, U + 10, 'y', 'start', 12, 'font-style="italic"') + T(ax - 5, ay + 13, 'O', 'end', 10);
    for (let x = x0; x <= x1; x++) if (x && (x1 - x0 <= 12 || x % 2 === 0)) o += T(X(x), ay + 13, String(x).replace('-', '−'), 'middle', 10);
    for (let y = y0; y <= y1; y++) if (y && (y1 - y0 <= 12 || y % 2 === 0)) o += T(ax - 6, Y(y) + 3, String(y).replace('-', '−'), 'end', 10);
    /* lx / ly: a mirror line x = k or y = k, with a gap at its own axis number and its label outside the grid */
    const dash = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4"/>`;
    if (lx != null) o += dash(`M${fmt(X(lx))} ${U}V${fmt(lx ? ay + 3 : U + gh)}` + (lx ? `M${fmt(X(lx))} ${fmt(ay + 16)}V${fmt(U + gh)}` : '')) + T(X(lx), U + gh + 17, 'x = ' + neg(lx), 'middle', 12, 'font-weight="600"');
    if (ly != null) o += dash(`M${L} ${fmt(Y(ly))}H${fmt(ly ? ax - 19 : L + gw)}` + (ly ? `M${fmt(ax - 3)} ${fmt(Y(ly))}H${fmt(L + gw)}` : '')) + T(lyR ? L + gw + 6 : L - 6, Y(ly) + 4, 'y = ' + neg(ly), lyR ? 'start' : 'end', 12, 'font-weight="600"');
    px.forEach((x, i) => { const X0 = X(x), Y0 = Y(py[i]); o += `<path d="M${fmt(X0 - 4)} ${fmt(Y0 - 4)}l8 8m0 -8l-8 8" stroke="currentColor" stroke-width="1.8"/>`
      + T(X0 + (!toL[i] ? 7 : x ? -7 : -22), Y0 + (below[i] ? (py[i] ? 16 : 27) : !py[i] ? -18 : x ? -7 : 4), pl[i], toL[i] ? 'end' : 'start', 12, 'font-weight="600"'); });
    return o + '</svg>';
  }
  if (f.t === 'prism') {
    const W = 340, H = 230, A0 = [55, 165], B0 = [195, 165], C0 = [125, 65], A1 = [175, 125], B1 = [315, 125], C1 = [245, 25];
    const ln = (a, b, dash) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" fill="none" stroke="currentColor" stroke-width="${dash ? '1.2' : '1.8'}"${dash ? ' stroke-dasharray="5 4" stroke-opacity=".6"' : ''}/>`;
    /* the back bottom-left corner is hidden, so its three edges are dashed */
    let o = open(W, H) + ln(A0, B0) + ln(B0, C0) + ln(C0, A0) + ln(B0, B1) + ln(C0, C1) + ln(C1, B1) + ln(A0, A1, 1) + ln(A1, B1, 1) + ln(C1, A1, 1);
    o += T(125, 184, f.w) + T(262, 158, f.l, 'start');
    if (f.h) o += `<path d="M125 65V165" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/>` + T(131, 122, f.h, 'start');
    return o + NAD(W, H) + '</svg>';
  }
  if (f.t === 'pyr') { /* square-based pyramid: the back-left corner is hidden, so its three edges are dashed */
    const W = 320, H = 230, FL = [70, 175], FR = [200, 175], BR = [250, 135], BL = [120, 135], AP = [160, 30];
    const ln = (a, b, dash) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" fill="none" stroke="currentColor" stroke-width="${dash ? '1.2' : '1.8'}"${dash ? ' stroke-dasharray="5 4" stroke-opacity=".6"' : ''}/>`;
    return open(W, H) + ln(FL, FR) + ln(FR, BR) + ln(AP, FL) + ln(AP, FR) + ln(AP, BR) + ln(BL, FL, 1) + ln(BL, BR, 1) + ln(AP, BL, 1) + NAD(W, H) + '</svg>';
  }
  return '';
}
/* a Learn question's own picture (pics.js / demo.js) carried on a paper question, 11.18.15. Pictures for probability counters are left off,
   as on a real paper. Plain data only (a restored backup cannot inject anything: PIC.el writes with setAttribute and textContent). */
const PAPER_NOPIC = new Set(['prob']);
function paperPic(q) {
  if (!q || PAPER_NOPIC.has(q.id) || typeof DEMO === 'undefined') return null;
  try { return picPlain(DEMO.picOf(q)); } catch (e) { return null; }
}
/* what a Learn question shows on a paper: { fig } or { pic } or null. A regular polygon gets a plain drawing of the polygon, because the
   lesson sketch marks the exterior angle, which is the method */
function paperArt(q) {
  if (q && q.id === 'angles' && /regular/i.test(q.q || '')) { const n = +((q.q.match(/\((\d+) sides\)/) || [])[1]);
    return n >= 3 && n <= 12 ? { fig: { t: 'poly', n, mark: /interior/i.test(q.q) ? 1 : 0, al: /interior/i.test(q.q) ? '?' : '' } } : null; }
  const p = paperPic(q); return p ? { pic: p } : null;
}
function artBox(a) { return a ? (a.fig ? figBox(a.fig) : picBox(a.pic)) : null; }
function picPlain(F) {
  if (!F || typeof F !== 'object' || !Array.isArray(F.parts)) return null;
  const cut = v => typeof v === 'number' ? (isFinite(v) ? v : 0) : String(v == null ? '' : v).slice(0, 600);
  const parts = F.parts.slice(0, 120).filter(p => Array.isArray(p) && ['l', 't', 'o'].includes(p[0])).map(p => p.slice(0, 6).map(cut));
  const w = +F.w, ht = +F.h; if (!parts.length || !(w > 20 && w < 1000 && ht > 20 && ht < 1000)) return null;
  return { w, h: ht, label: String(F.label || '').slice(0, 300), parts, pic: true };
}
function picBox(F) { F = picPlain(F); return F && typeof PIC !== 'undefined' ? h('div', { class: 'qpic-w' }, PIC.el(F)) : null; }
function figBox(f) { const s = figSVG(f); if (!s) return null; const d = h('div', { class: 'fig' }); d.innerHTML = s; return d; }
