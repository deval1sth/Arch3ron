/* Archeron · Stats tab: your numbers for today, this week, this month or all time.
   Reads only what the app already records (day logs, papers, mistakes, readiness snapshots). Loaded before app.js. */
'use strict';

let STAT_P = 'week';
const STAT_PERIODS = [['day', 'Today', 'Today'], ['week', 'Week', 'This week'], ['month', 'Month', 'This month'], ['all', 'All time', 'All time']]; /* id, button, heading */

/* the date range for a period, plus the same stretch of the period before it, so comparisons are fair mid-week */
function statRange(p) {
  const today = dkey(), t = parseKey(today);
  if (p === 'day') return { from: today, to: today, prev: [addDays(-1), addDays(-1)], vs: 'yesterday' };
  if (p === 'week') {
    const mon = wkStart(today), n = Math.round((t - parseKey(mon)) / 864e5);
    return { from: mon, to: today, prev: [addDays(-7, mon), addDays(n - 7, mon)], vs: 'last week' };
  }
  if (p === 'month') {
    const pm = new Date(t.getFullYear(), t.getMonth() - 1, 1), pmLen = new Date(t.getFullYear(), t.getMonth(), 0).getDate();
    return { from: today.slice(0, 8) + '01', to: today, prev: [dkey(pm), dkey(new Date(pm.getFullYear(), pm.getMonth(), Math.min(t.getDate(), pmLen)))], vs: 'last month' };
  }
  const first = [...Object.keys(S.days), ...S.scores.map(s => s.date), ...S.mistakes.map(m => m.date)].filter(isKey).sort()[0];
  return { from: first && first < today ? first : today, to: today, prev: null, vs: '' };
}
function keysBetween(a, b) { const out = []; for (let k = a; k <= b && out.length < 1000; k = addDays(1, k)) out.push(k); return out; }
const studied = k => { const d = S.days[k]; return !!d && (setsOn(k) > 0 || ((d.ev || {}).sets || 0) > 0 || (d.qa || 0) >= 20); };

/* time logged by hand for revision away from the app: S.tc.tlog = [{ id, k: day, m: minutes, s: subject, n: note }] */
const tlogList = () => (S.tc && Array.isArray(S.tc.tlog) ? S.tc.tlog : []).filter(x => x && isKey(x.k) && x.m > 0); /* not tcArr: teach.js loads later and Stats can render at boot */
/* minutes spent on a paper: saved since 11.9.69; older ones estimated (generated: 1.5 min a question, real papers: about 1.15 min a mark) */
const paperMinsOf = p => p.mins || Math.min(150, Math.round(p.max * (/^(Generated|PPP) .* paper( \(|$)/.test(p.paper) ? 1.5 : 1.15)));
function statsFor(from, to) {
  const keys = keysBetween(from, to), focus = S.timer.focus || 25;
  const per = keys.map(k => { const d = S.days[k] || {}, ev = d.ev || {}; return { k, sets: Math.max(setsOn(k), ev.sets || 0), plan: daySets(parseKey(k).getDay()), qa: d.qa || 0, qr: d.qr || 0, t: d.t || {}, ev }; });
  const sum = f => per.reduce((a, d) => a + f(d), 0);
  const papers = S.scores.filter(x => x.date >= from && x.date <= to).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id), pcs = papers.map(pctOf);
  const subj = {}, lost = {}, lostT = {};
  for (const d of per) for (const [t, n] of Object.entries(d.t)) if (SUBJ_BY[t]) subj[t] = (subj[t] || 0) + n;
  let lostSum = 0;
  for (const p of papers) for (const l of p.lost || []) {
    const key = p.subj + '|' + l.topic.toLowerCase();
    lost[key] = lost[key] || { subj: p.subj, topic: l.topic, marks: 0 }; lost[key].marks += l.marks; lostT[l.type] = (lostT[l.type] || 0) + l.marks; lostSum += l.marks;
  }
  const sets = sum(d => d.sets), rescue = Math.min(sets, sum(d => d.ev.rescue || 0)), qa = sum(d => d.qa), qr = sum(d => d.qr), pmins = papers.reduce((a, p) => a + paperMinsOf(p), 0);
  const amins = Math.round(sum(d => d.ev.pms || 0) / 60), logs = tlogList().filter(x => x.k >= from && x.k <= to), lmins = logs.reduce((a, x) => a + x.m, 0);
  return {
    keys, per, sets, plan: sum(d => d.plan), rescue, pmins, amins, logs, lmins, mins: (sets - rescue) * focus + rescue * 10 + pmins + amins + lmins, qa, qr, acc: qa ? Math.round(qr / qa * 100) : null,
    active: keys.filter(studied).length, fix: sum(d => d.ev.fix || 0), run: Math.max(0, ...per.map(d => d.ev.run || 0)),
    papers, avg: pcs.length ? Math.round(pcs.reduce((a, b) => a + b, 0) / pcs.length) : null, best: pcs.length ? Math.max(...pcs) : null,
    marks: papers.reduce((a, p) => a + p.score, 0), outOf: papers.reduce((a, p) => a + p.max, 0),
    mistakes: S.mistakes.filter(m => m.date >= from && m.date <= to).length,
    subj: Object.entries(subj).sort((a, b) => b[1] - a[1]), lostSum,
    lostT: Object.entries(lostT).sort((a, b) => b[1] - a[1]), lostTop: Object.values(lost).sort((a, b) => b.marks - a.marks).slice(0, 5)
  };
}
function streaks() {
  let cur = 0, k = studied(dkey()) ? dkey() : addDays(-1);
  while (studied(k) && cur < 1000) { cur++; k = addDays(-1, k); }
  let best = 0, run = 0, last = null;
  for (const x of Object.keys(S.days).filter(isKey).sort()) if (studied(x)) { run = last && addDays(1, last) === x ? run + 1 : 1; best = Math.max(best, run); last = x; }
  return { cur, best };
}
const readyBefore = k => { const ks = Object.keys(S.readyLog).filter(x => x < k).sort(); return ks.length ? S.readyLog[ks[ks.length - 1]] : null; };

/* ---------- pieces ---------- */
function stTrend(cur, prev, vs, unit = '') {
  if (!vs || cur == null || prev == null || (!cur && !prev)) return null;
  const d = Math.round((cur - prev) * 10) / 10;
  return d > 0 ? h('small', { class: 'trend up' }, `▲ ${d}${unit} on ${vs}`) : null; /* rises only: Runo found red "down on last week" arrows demotivating (8 Dec 2026) */
}
const stTile = (v, l, sub) => h('div', { class: 'tile' }, h('b', null, v), h('span', null, l), sub);
function stBars(rows, colourOf, fmt = n => String(n)) {
  const top = Math.max(1, ...rows.map(r => r[1]));
  return h('ul', { class: 'hbars' }, rows.map(([name, n, sub, key]) => h('li', null,
    h('div', { class: 'hb-l' }, h('b', null, name), sub && h('small', null, sub)),
    h('div', { class: 'hb-b' }, h('i', { style: `width:${n / top * 100}%;background:${colourOf(key || name)}` }), h('span', null, fmt(n))))));
}
/* sets each day against the plan; whole weeks for all time */
function activityCard(P, R, st) {
  if (P === 'day') {
    const d = st.per[0];
    return card('Today against your plan', h('span', { class: 'muted' }, `${d.sets} of ${d.plan} sets`),
      bar(d.plan ? d.sets / d.plan * 100 : d.sets ? 100 : 0),
      h('p', { class: 'muted xs' }, !d.plan ? 'No sets planned today. Anything you do is a bonus.' : d.sets >= d.plan ? 'Plan done for today. Anything more is a bonus.' : `One set is ${S.timer.focus} minutes, then a ${S.timer.brk}-minute break.`));
  }
  let cols;
  if (P === 'all') {
    const weeks = {};
    for (const d of st.per) { const w = wkStart(d.k); weeks[w] = weeks[w] || { k: w, sets: 0, plan: 0 }; weeks[w].sets += d.sets; weeks[w].plan += d.plan; }
    cols = Object.values(weeks).slice(-26).map((w, i, a) => ({ label: i === 0 || i === a.length - 1 || !(i % 4) ? fmtDate(w.k) : '', title: `Week of ${fmtDate(w.k)}: ${w.sets} sets`, sets: w.sets, plan: w.plan, now: i === a.length - 1 }));
  } else {
    const end = P === 'week' ? addDays(6, R.from) : (() => { const t = parseKey(R.from); return dkey(new Date(t.getFullYear(), t.getMonth() + 1, 0)); })();
    cols = keysBetween(R.from, end).map((k, i) => {
      const d = st.per.find(x => x.k === k), dt = parseKey(k), future = k > R.to;
      return { label: P === 'week' ? DAYN[dt.getDay()] : (i === 0 || dt.getDate() % 5 === 0 || k === R.to ? String(dt.getDate()) : ''), title: `${fmtDate(k)}: ${d ? d.sets : 0} of ${daySets(dt.getDay())} sets`,
        sets: d ? d.sets : 0, plan: daySets(dt.getDay()), future, now: k === R.to };
    });
  }
  const top = Math.max(1, ...cols.map(c => Math.max(c.sets, c.plan)));
  return card(P === 'all' ? 'Sets each week' : 'Sets each day', h('span', { class: 'muted' }, `${st.sets} sets · ${st.plan} planned`),
    h('div', { class: 'st-chart' + (cols.length > 12 ? ' dense' : ''), role: 'img', 'aria-label': cols.map(c => c.title).join('; ') },
      cols.map(c => h('div', { class: 'st-col' + (c.future ? ' future' : '') + (c.now ? ' now' : ''), title: c.title },
        h('div', { class: 'st-bar' }, c.plan > 0 && h('i', { class: 'plan', style: `height:${c.plan / top * 100}%` }), c.sets > 0 && h('i', { class: 'done', style: `height:${c.sets / top * 100}%` })),
        h('small', null, c.label)))),
    h('div', { class: 'wk-key muted xs' }, h('span', { class: 'k done' }), 'sets done', h('span', { class: 'k plan' }), 'planned'));
}
// Derive progress from recorded attempts. A T: key identifies a topic, never an exact question.
function revisionEvidence(R) {
  const from = dayNum(R.from), until = dayNum(R.to);
  const before = R.prev ? R.prev.map(dayNum) : null;
  const counts = new Map(), assisted = new Map(), independent = new Set(), retained = new Set(), last = new Map();
  const log = arr(S.tc?.rlog);
  for (const line of log) {
    if (typeof line !== 'string' || /^(p|l|c):/.test(line)) continue;
    const [key, stamp, answer, kind, help, , ctx, , , , , , shown] = line.split(',');
    const day = Number(stamp);
    if (!key || !stamp || !Number.isInteger(day) || day > until || !/^[01]$/.test(answer) || shown === 's') continue;
    const topicOnly = key.startsWith('T:');
    const id = topicOnly ? key.slice(2) : typeof fcIndex === 'function' && fcIndex().get(key)?.id;
    if (!id || !LEARN.TOPIC[id] || !usable(id)) continue;
    const right = answer === '1', inRange = day >= from;
    if (inRange || (before && day >= before[0] && day <= before[1])) {
      const pair = counts.get(id) || [[0,0],[0,0]];
      const bin = pair[inRange ? 1 : 0]; bin[0] += Number(right); bin[1]++;
      counts.set(id, pair);
    }
    if (topicOnly || !kind || !ctx || !help) continue;
    if (help !== '0') { assisted.set(key, day); last.delete(key); continue; }
    if (right && inRange) {
      if (assisted.get(key) < day) independent.add(key);
      if (last.has(key) && day - last.get(key) >= 3) retained.add(key);
    }
    if (right) last.set(key, day); else last.delete(key);
  }
  const gains = [];
  for (const [id, [a, b]] of counts) {
    if (a[1] < 5 || b[1] < 5) continue;
    const pc = x => Math.round(100 * x[0] / x[1]), gain = pc(b) - pc(a);
    if (gain > 0) gains.push({ id, gain, a, b, old: pc(a), now: pc(b) });
  }
  return { gains: gains.sort((a,b) => b.gain - a.gain).slice(0,3), independent: independent.size, retained: retained.size };
}
function progressProof(R, st) {
  const e = revisionEvidence(R);
  const metric = (n, text) => h('div', null, h('b', null, String(n)), h('span', null, text));
  return h('section', { class: 'card progress-proof' },
    h('p', { class: 'eyebrow' }, 'Practice progress'),
    h('h2', null, 'What’s sticking'),
    h('div', { class: 'proof-grid' },
      metric(e.independent, 'Facts answered unaided after using help on an earlier day'),
      metric(e.retained, 'Facts recalled unaided after a gap of at least three days'),
      metric(st.fix, 'Topics cleared from Fix')),
    e.gains.length ? h('div', { class: 'proof-comparisons' },
      h('h3', null, 'Accuracy gains since ' + R.vs),
      e.gains.map(x => h('button', { type: 'button', 'data-act': 'drill', 'data-topic': x.id },
        h('span', null, h('b', null, LEARN.name(x.id)), h('small', null, TRACK_NAME(LEARN.trackOf(x.id)) + ' · ' + x.a.join('/') + ' → ' + x.b.join('/') + ' correct')),
        h('span', { class: 'proof-amount' }, x.old + '% → ' + x.now + '%'),
        h('span', { class: 'proof-bar', 'aria-hidden': 'true' }, h('i', { style: 'width:' + x.now + '%' }, h('i', { style: 'width:' + x.old / x.now * 100 + '%' })))))) : null,
    h('p', { class: 'muted xs' }, R.prev ? 'Gains compare the same part of ' + R.vs + ' with this period, using at least five attempts in each. ' : 'Select Week or Month to compare topic accuracy. ',
      'Fact counts use saved reviews with hint and note history. A fact can count in both groups.'));
}
function gradesTable(st) {
  const rows = mockSubjects().map(s => { /* only your subjects, as on Predicted grades */
    const p = predict(s), g = profileGrade(s), rep = String(g.cur || '–'), aim = profileAim(s), mine = st.papers.filter(x => scoreSubject(x) === s);
    return { s, rep, p, aim, mine, avg: mine.length ? Math.round(mine.reduce((a, x) => a + pctOf(x), 0) / mine.length) : null };
  });
  const ok = rows.filter(r => r.p && r.aim && typeof r.p.g === 'number' && r.p.g >= r.aim).length, tested = rows.filter(r => r.p && r.aim).length;
  return card('Grades', h('span', { class: 'pill' }, tested ? `${ok} of ${tested} on track` : rows.some(r => r.p) ? 'no targets yet' : 'no papers yet'),
    h('div', { class: 'tbl' }, h('table', { class: 'st-grades' },
      h('thead', null, h('tr', null, h('th', null, 'Subject'), h('th', null, 'Report'), h('th', null, 'Papers say'), h('th', null, 'Aim'), h('th', { class: 'num' }, 'Marks here'))),
      h('tbody', null, rows.map(r => h('tr', { class: r.p && r.aim && typeof r.p.g === 'number' && r.p.g >= r.aim ? 'ok' : '' },
        h('td', null, h('span', { class: 'st-sn' }, h('i', { class: 'sw', style: `background:${SUBJ_COLOR[r.s] || 'var(--y)'}` }), r.s)),
        h('td', null, r.rep), h('td', null, r.p ? h('b', null, String(r.p.g)) : '–'), h('td', null, r.aim ?? '–'),
        h('td', { class: 'num' }, r.avg == null ? '–' : `${r.avg}%`, r.mine.length > 1 && h('small', null, ` (${r.mine.length})`))))))),
    rows.filter(r => r.p).map(r => h('div', { class: 'grade-subject' }, h('b', null, r.s), gradeDetails(r.s, r.p))),
    h('p', { class: 'muted xs' }, '"Papers say" uses your last 3 papers in each subject. "Marks here" is your average on papers in this period. Grades are a rough guide from recent boundaries (Edexcel for Maths and Science, AQA for the rest).'));
}
function marksCard(st, R) {
  if (!st.papers.length) return card('Marks', null, h('p', { class: 'muted' }, R.prev ? 'No papers in this period. A timed paper is the best way to see where you really stand.' : 'No papers yet. Log or sit one and your marks appear here.'),
    h('div', { class: 'row' }, B([icon('flame'), 'Sit a paper'], 'go', 'primary sm', { 'data-tab': 'ppp' }), B('Log a paper', 'go', 'link', { 'data-tab': 'papers' })));
  const bySubj = {};
  for (const p of st.papers) { bySubj[scoreSubject(p)] = bySubj[scoreSubject(p)] || []; bySubj[scoreSubject(p)].push(pctOf(p)); }
  const subRows = Object.entries(bySubj).map(([s, a]) => [s, Math.round(a.reduce((x, y) => x + y, 0) / a.length), `${a.length} paper${a.length > 1 ? 's' : ''}`]).sort((a, b) => b[1] - a[1]);
  return card('Marks', h('span', { class: 'muted' }, `${st.marks} of ${st.outOf} marks`),
    h('div', { class: 'tiles st-two' }, stTile(`${st.avg}%`, 'average', h('small', null, `over ${st.papers.length} paper${st.papers.length === 1 ? '' : 's'}`)), stTile(`${st.best}%`, 'best paper', h('small', null, `grade ${gradeFor(scoreSubject(st.papers.find(p => pctOf(p) === st.best)), st.best)}`))),
    h('h3', null, 'Average by subject'), stBars(subRows, s => SUBJ_COLOR[s] || 'var(--y)', n => n + '%'),
    h('h3', null, 'Latest papers'),
    h('ul', { class: 'list st-papers' }, st.papers.slice(0, 6).map(p => h('li', null,
      h('i', { class: 'sw', style: `background:${SUBJ_COLOR[p.subj] || 'var(--m)'}` }),
      h('div', { class: 'grow' }, h('b', null, p.paper), h('small', null, `${fmtDate(p.date)} · ${p.score}/${p.max}`)),
      h('span', { class: 'st-pc' }, `${pctOf(p)}%`, h('small', null, `grade ${gradeFor(scoreSubject(p), pctOf(p))}`))))),
    st.papers.length > 6 && h('p', { class: 'muted xs' }, `And ${st.papers.length - 6} more on the Papers tab.`));
}
function practiceCard(st) {
  if (!st.qa) return card('Practice by subject', null, h('p', { class: 'muted' }, 'No questions answered in this period. Learn has quick drills for every subject.'));
  const rows = st.subj.map(([id, n]) => [SUBJ_BY[id].name, n, `${Math.round(n / st.qa * 100)}% of questions`, SUBJ_BY[id].subj]);
  return card('Practice by subject', h('span', { class: 'muted' }, `${st.qa} questions`), stBars(rows, s => SUBJ_COLOR[s] || 'var(--y)'),
    h('p', { class: 'muted xs' }, st.acc == null ? '' : `${st.qr} right out of ${st.qa}: ${st.acc}%.`));
}
function lostMarksCard(st) {
  if (!st.lostSum) return null;
  const top = st.lostTop;
  return card('Where marks went', h('span', { class: 'muted' }, `${st.lostSum} marks lost`),
    h('h3', null, 'By question type'), stBars(st.lostT.map(([k, v]) => [k, v]), () => 'var(--danger)'),
    h('h3', null, 'Topics worth the most'), stBars(top.map(t => [t.topic, t.marks, t.subj, t.subj]), s => SUBJ_COLOR[s] || 'var(--y)'),
    h('div', { class: 'row' }, B([icon('wrench'), 'Fix these'], 'go', 'ghost sm', { 'data-tab': 'fix' })));
}
/* each topic on the last 3 papers it came up in, so one fixed since stops looking weak. All time, whatever the period above */
function topicResults() {
  const by = {};
  for (const sc of S.scores.slice().sort(byDateId).reverse()) for (const t of sc.tp) {
    const o = by[sc.subj + '|' + t.topic] = by[sc.subj + '|' + t.topic] || { subj: sc.subj, topic: t.topic, got: 0, max: 0, n: 0 };
    if (o.n < 3) { o.got += t.got; o.max += t.max; o.n++; }
  }
  return Object.values(by).sort((a, b) => a.got / a.max - b.got / b.max || b.max - a.max);
}
function topicCard() {
  const all = topicResults(); if (!all.length) return null;
  const list = rows => h('ul', { class: 'hbars' }, rows.map(t => h('li', null, h('div', { class: 'hb-l' }, h('b', null, t.topic), h('small', null, `${t.subj} · ${t.got}/${t.max} marks`)),
    h('div', { class: 'hb-b' }, h('i', { style: `width:${t.got / t.max * 100}%;background:${SUBJ_COLOR[t.subj] || 'var(--y)'}` }), h('span', null, Math.round(t.got / t.max * 100) + '%')))));
  return card('Results by topic', h('span', { class: 'muted' }, 'weakest first'), h('p', { class: 'muted xs' }, 'From the last 3 papers each topic came up in.'),
    list(all.slice(0, 8)), all.length > 8 && acc('topicres', h('span', { class: 'btn link' }, `Show the other ${all.length - 8}`), list(all.slice(8)), { cls: '' }));
}
function recordsCard() {
  const all = statsFor(statRange('all').from, dkey()), sk = streaks();
  const bestDay = all.per.reduce((a, d) => d.sets > (a ? a.sets : 0) ? d : a, null);
  const bestP = S.scores.slice().sort((a, b) => pctOf(b) - pctOf(a))[0];
  const rec = (v, l, sub) => h('li', null, h('b', null, v), h('span', null, l), sub && h('small', null, sub));
  return card('Personal records', h('span', { class: 'muted' }, 'all time'),
    h('ul', { class: 'st-recs' },
      rec(`${sk.best} day${sk.best === 1 ? '' : 's'}`, 'longest streak', sk.cur ? `${sk.cur} right now` : 'start one today'),
      rec(bestDay ? `${bestDay.sets} sets` : '–', 'best day', bestDay && fmtDate(bestDay.k)),
      rec(bestP ? `${pctOf(bestP)}%` : '–', 'best paper', bestP && bestP.paper),
      rec(String(S.stat.bestRun || 0), 'right in a row', 'longest run of right answers'),
      rec(fmtHours(all.mins), 'focused in total', `${all.sets} sets, ${all.papers.length} papers`),
      rec(all.qa.toLocaleString('en-GB'), 'questions answered', all.acc == null ? null : `${all.acc}% right`)));
}

/* ---------- the view ---------- */
function vNumbers() {
  const P = STAT_PERIODS.some(x => x[0] === STAT_P) ? STAT_P : 'week', R = statRange(P), st = statsFor(R.from, R.to), pv = R.prev && statsFor(R.prev[0], R.prev[1]);
  const sk = streaks(), rd = readiness(), rdWas = readyBefore(R.from), label = STAT_PERIODS.find(x => x[0] === P)[2];
  const span = P === 'day' ? fmtDate(R.to) : P === 'all' ? `since ${fmtDate(R.from)}` : R.from === R.to ? `${fmtDate(R.from)} so far` : `${fmtDate(R.from)} to ${fmtDate(R.to)}`; /* Monday's week is one day: not "7 Dec to 7 Dec" */
  const empty = !st.sets && !st.qa && !st.papers.length;
  return h('div', { class: 'stack numbers' },
    hero('Stats', 'Your numbers', `${label}: ${span}.`),
    h('div', { class: 'st-seg', role: 'tablist', 'aria-label': 'Period' }, STAT_PERIODS.map(([k, l]) =>
      h('button', { type: 'button', class: k === P ? 'on' : '', role: 'tab', 'aria-selected': String(k === P), 'data-act': 'statP', 'data-p': k }, l))),
    h('section', { class: 'card st-head' },
      empty && h('p', { class: 'muted' }, P === 'day' ? 'Nothing logged yet today. One set on Focus starts the numbers moving.' : 'Nothing logged in this period yet. Every set, question and paper you do shows up here.'),
      h('div', { class: 'tiles st-tiles' },
        stTile(String(st.sets), st.sets === 1 ? 'set' : 'sets', stTrend(st.sets, pv && pv.sets, R.vs)),
        stTile(fmtHours(st.mins), 'focused', stTrend(Math.round(st.mins / 6) / 10, pv && Math.round(pv.mins / 6) / 10, R.vs, 'h')),
        stTile(st.qa.toLocaleString('en-GB'), 'questions', stTrend(st.qa, pv && pv.qa, R.vs)),
        stTile(st.acc == null ? '–' : st.acc + '%', 'right', stTrend(st.acc, pv && pv.acc, R.vs, '%')),
        stTile(String(st.papers.length), st.papers.length === 1 ? 'paper' : 'papers', st.avg != null ? h('small', null, `average ${st.avg}%`) : null),
        stTile(`${sk.cur}`, 'day streak', h('small', null, P === 'day' ? `best ${sk.best}` : `${st.active} day${st.active === 1 ? '' : 's'} studied`)),
        stTile(String(st.fix), st.fix === 1 ? 'topic fixed' : 'topics fixed', h('small', null, `${st.mistakes} mistake${st.mistakes === 1 ? '' : 's'} logged`)),
        stTile(rd.pct + '%', 'mock ready', P === 'all' || rdWas == null || rd.pct <= rdWas ? null : h('small', { class: 'trend up' },
          `▲ ${rd.pct - rdWas}% since ${P === 'day' ? 'yesterday' : P === 'week' ? 'Monday' : 'the 1st'}`))),
      h('p', { class: 'muted xs' }, `${R.prev ? `Green arrows show where you're up on the same stretch of ${R.vs}. ` : ''}Focused = ${[[st.mins - st.pmins - st.amins - st.lmins, 'sets'], [st.pmins, 'papers'], [st.amins, 'practice outside sets'], [st.lmins, 'logged by you']].filter(x => x[0] > 0).map(x => `${fmtHours(x[0])} ${x[1]}`).join(' + ') || 'sets, papers, practice outside sets and time you log'}.`)),
    progressProof(R, st),
    timeLogCard(st, R),
    activityCard(P, R, st),
    gradesTable(st),
    marksCard(st, R),
    practiceCard(st),
    lostMarksCard(st),
    topicCard(),
    recordsCard());
}

/* revision done away from the app (books, videos, essays on paper): added to focused time */
function timeLogCard(st, R) {
  const D = DRAFT.tlog = DRAFT.tlog || { k: dkey(), m: '', s: 'Maths', n: '' };
  return card('Log time away from the app', h('span', { class: 'muted' }, st.lmins ? `${fmtHours(st.lmins)} logged` : 'books, videos, essays'),
    h('div', { class: 'grid2' }, field('Date', h('input', { type: 'date', 'data-draft': 'tlog.k', value: D.k, max: dkey() })),
      field('Minutes', h('input', { type: 'number', inputmode: 'numeric', min: 1, max: 600, 'data-draft': 'tlog.m', value: D.m, placeholder: 'e.g. 45', id: 'tlm' }))),
    h('div', { class: 'grid2' }, field('Subject', selectSubj('tlog.s', D.s)),
      field('What you did', h('input', { 'data-draft': 'tlog.n', value: D.n, placeholder: 'e.g. textbook notes', maxlength: 60 }))),
    B('Add time', 'tlogAdd', 'primary wide'),
    st.logs.length ? h('ul', { class: 'list' }, [...st.logs].sort((a, b) => a.k < b.k ? 1 : -1).map(x => h('li', null,
      h('i', { class: 'sw', style: `background:${SUBJ_COLOR[x.s] || 'var(--m)'}` }),
      h('div', { class: 'grow' }, h('b', null, x.s || 'Revision'), h('small', null, [fmtDate(x.k), x.n].filter(Boolean).join(' · '))),
      h('div', { class: 'num' }, h('b', null, fmtHours(x.m))),
      B(icon('x'), 'tlogDel', 'ghost icon-only', { 'data-id': x.id, 'aria-label': `Delete ${fmtHours(x.m)} logged on ${fmtDate(x.k)}` }))))
      : null);
}

Object.assign(PLUSACT, {
  statP(el) { if (!STAT_PERIODS.some(x => x[0] === el.dataset.p)) return; STAT_P = el.dataset.p; render(); },
  tlogAdd() {
    const D = DRAFT.tlog || {}, m = Math.round(parseFloat(D.m)), k = isKey(D.k) && D.k <= dkey() ? D.k : null;
    if (!(m > 0)) { toast('Enter the minutes'); $('#tlm')?.focus(); return; }
    if (m > 600) return toast('That is more than 10 hours. Split it over the days you did it.');
    if (!k) return toast('Pick a date up to today');
    tcArr('tlog').push({ id: newId(), k, m, s: profileSubjects().includes(D.s) ? D.s : profileSubjects()[0], n: String(D.n || '').trim().slice(0, 60) });
    toast(`${fmtHours(m)} added to ${k === dkey() ? 'today' : fmtDate(k)}`);
    DRAFT.tlog = { k: dkey(), m: '', s: D.s, n: '' }; save(); render();
  },
  tlogDel(el) {
    if (!sure('Delete this logged time?', el.dataset.id)) return;
    S.tc.tlog = tlogList().filter(x => x.id !== +el.dataset.id); save(); render();
  }
});
