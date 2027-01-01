/* Archeron · Sebastian's debrief. Shown under the result of every PPP, exam-practice and generated paper, and from
   Past papers → All papers. What went well, what would make it even better (ranked by the marks each cause cost),
   how to fix each one, and the numbers behind it.
   Everything comes from the paper's saved per-part record (score.qd, written by exFinish and mpFinish in app.js) and your
   earlier papers. Nothing is guessed: a claim is only made when the data for it is there. Papers saved before 11.17
   have no per-part record, so they get topics and history only. Runs at render time only, never during load. */
'use strict';
const DB_TYPE = { r: 'Recall', c: 'Calculations', w: 'Long answers' };
const DB_SIZE = ['1–2 marks', '3–4 marks', '5+ marks'];
const DB_SHOWN = new Map(); /* score id → when its debrief first drew: it animates in once, not on every redraw */
let DB_SEL = null;
const dbPc = (g, m) => m ? Math.round(g / m * 100) : 0;
const dbSum = (L, f) => L.reduce((a, q) => a + f(q), 0);
const dbBase = sc => sc.paper.replace(/ \((timed|\d+ of \d+ questions)\)/g, '').trim(); /* the same paper, sat again */
const dbWho = sc => sc.subj === 'Science' ? sc.paper.replace(/^(PPP|Generated) /, '').split(' ')[0] || 'Science' : sc.subj; /* Science papers say which science */
const dbT = s => { s = Math.round(s); return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : `${s}s`; };
const dbQ = (Q, L) => L.map(i => 'Q' + Q[i].n).join(', ');
const dbMarks = n => `${n} mark${n === 1 ? '' : 's'}`;
function dbGroup(L, key) {
  const o = {};
  for (const q of L) { const k = key(q), e = o[k] = o[k] || { got: 0, max: 0, lost: 0, qs: [] }; e.got += q.g; e.max += q.m; e.lost += q.lost; if (q.lost) e.qs.push(q.i); }
  return o;
}
/* a skill to drill for a topic: the part's own id, else the topic's link in papers.js */
function dbSkill(sc, topic, Q) {
  const ok = id => id && LEARN.TOPIC[id];
  return Q.filter(q => q.t === topic).map(q => q.k).find(ok) || (EXAM_LINK[dbWho(sc) + '|' + topic] || []).find(ok) || null;
}

function dbAnalyse(sc) {
  const pc = pctOf(sc), aim = profileAim(scoreSubject(sc)), grade = gradeFor(scoreSubject(sc), pc), who = dbWho(sc), timed = / \(timed\)/.test(sc.paper);
  const gen = x => /^Generated /.test(x.paper); /* quick generated sets and real-format papers are compared only with their own kind */
  const earlier = x => x.id !== sc.id && byDateId(x, sc) < 0, peer = x => x.subj === sc.subj && (sc.subj !== 'Science' || dbWho(x) === who) && gen(x) === gen(sc);
  const before = S.scores.filter(x => earlier(x) && peer(x)).sort(byDateId);
  const last = before[before.length - 1] || null, best = before.length ? Math.max(...before.map(pctOf)) : null, l5 = before.slice(-5);
  const avg5 = l5.length >= 2 ? Math.round(dbSum(l5, pctOf) / l5.length) : null, again = before.filter(x => dbBase(x) === dbBase(sc)).pop() || null;
  const hist = {};
  for (const x of S.scores) if (earlier(x) && scoreSubject(x) === scoreSubject(sc)) for (const t of x.tp) {
    const o = hist[t.topic] = hist[t.topic] || { got: 0, max: 0, lostIn: 0 }; o.got += t.got; o.max += t.max; if (t.got < t.max) o.lostIn++;
  }
  const Q = arr(sc.qd).map((q, i) => Object.assign({ i, lost: q.m - q.g }, q)), has = Q.length > 0, tot = dbSum(Q, q => q.m);
  const topics = sc.tp.map(t => {
    const H = hist[t.topic], was = H && H.max >= 4 && t.max >= 3 ? dbPc(H.got, H.max) : null, now = dbPc(t.got, t.max); /* a 2-mark topic swings 50 points on one mark: no trend */
    return { topic: t.topic, got: t.got, max: t.max, pc: now, was, d: was === null ? null : now - was, lostIn: H ? H.lostIn : 0, qs: Q.filter(q => q.t === t.topic && q.lost).map(q => q.i) };
  }).sort((a, b) => a.pc - b.pc || b.max - a.max);
  const types = dbGroup(Q, q => q.y), sizes = dbGroup(Q, q => q.m <= 2 ? 0 : q.m <= 4 ? 1 : 2);
  const blanks = Q.filter(q => q.b && q.lost), blankLost = dbSum(blanks, q => q.lost), why = dbGroup(Q.filter(q => q.w && q.lost), q => q.w);
  /* halves by marks, not by part count: a 6-mark question weighs six 1-mark ones */
  let half = null;
  if (tot >= 20) {
    const h1 = [], h2 = []; let run = 0;
    for (const q of Q) { (run + q.m / 2 <= tot / 2 ? h1 : h2).push(q); run += q.m; }
    if (h1.length >= 3 && h2.length >= 3) half = { a: dbPc(dbSum(h1, q => q.g), dbSum(h1, q => q.m)), b: dbPc(dbSum(h2, q => q.g), dbSum(h2, q => q.m)), h2: h2.map(q => q.i) };
  }
  /* pace: only when most parts were timed on this device; the paper's own allowance per mark is the yardstick */
  let pace = null;
  const T = Q.filter(q => q.s > 0);
  if (sc.spm && T.length >= Math.max(3, Q.length * .6)) {
    const rows = T.map(q => Object.assign({ exp: q.m * sc.spm }, q));
    pace = { rows, used: dbSum(T, q => q.s), allowed: dbSum(T, q => q.m) * sc.spm,
      slow: rows.filter(q => q.s >= 1.6 * q.exp && q.s - q.exp >= 60).sort((a, b) => (b.s - b.exp) - (a.s - a.exp)),
      rushed: rows.filter(q => q.m >= 2 && q.s <= .3 * q.exp && q.lost && !q.b) };
  }
  const ranOut = timed && sc.lim && sc.mins >= sc.lim;
  const A = { sc, pc, aim, grade, who, timed, ranOut, last, best, avg5, n5: l5.length, again, pb: best !== null && pc > best, Q, has, topics, types, sizes, blanks, blankLost, why, half, pace };
  A.www = dbWWW(A); A.ebi = dbEBI(A);
  /* what the paper would have scored with the chosen fixes: each part counted once, however many causes it shares */
  const gain = has ? dbSum([...new Set(A.ebi.flatMap(e => e.qs))], i => Q[i].lost) : dbSum(A.ebi, e => e.lost);
  A.gain = Math.min(sc.max - sc.score, gain);
  A.toAim = !aim || typeof grade === 'number' && grade >= aim ? 0 : Math.max(0, Math.ceil(boundFor(scoreSubject(sc), aim) * sc.max / 100) - sc.score);
  A.say = dbSay(A);
  return A;
}

function dbWWW(A) {
  const L = [], { sc, pc, last, best, Q, topics, types } = A;
  if (A.pb) L.push({ s: 100, t: `A personal best: ${pc}%`, d: `Your best ${A.who} paper before this was ${best}%.` });
  else if (last && pc - pctOf(last) >= 5) L.push({ s: 90, t: `Up ${pc - pctOf(last)} points on your last ${A.who} paper`, d: `${pctOf(last)}% then, ${pc}% now.` });
  if (A.aim && typeof A.grade === 'number' && A.grade >= A.aim) L.push({ s: 85, t: `Grade ${A.grade}: at or above your aim`, d: `You are aiming for grade ${A.aim}.` });
  const full = topics.filter(t => t.got === t.max && t.max >= 3).sort((a, b) => b.max - a.max);
  if (full.length) L.push({ s: 70 + Math.min(10, full.length), t: full.length === 1 ? `Full marks on ${full[0].topic}` : `Full marks on ${full.length} topics`, d: full.slice(0, 3).map(t => `${t.topic} ${t.got}/${t.max}`).join(' · ') });
  const up = topics.filter(t => t.d !== null && t.d >= 15 && t.max >= 3).sort((a, b) => b.d - a.d)[0];
  if (up) L.push({ s: 75, t: `${up.topic} is improving`, d: `${up.was}% on earlier papers, ${up.pc}% here.` });
  if (Object.keys(types).length > 1) for (const [k, e] of Object.entries(types)) if (e.max >= 6 && dbPc(e.got, e.max) >= 75) L.push({ s: 60, t: `Strong on ${DB_TYPE[k].toLowerCase()}`, d: `${e.got}/${e.max} marks (${dbPc(e.got, e.max)}%).` });
  if (sc.mk && sc.mk[1] >= 3 && sc.mk[0] === sc.mk[1]) L.push({ s: 65, t: 'You marked like an examiner', d: `All ${sc.mk[1]} parts the app could check agree with your marking.` });
  if (A.has && !sc.pr && Q.length >= 6 && !Q.some(q => q.b)) L.push({ s: 50, t: 'Every part attempted', d: A.timed && sc.lim && sc.mins < sc.lim ? `And finished with ${sc.lim - sc.mins} min to spare.` : 'No marks given away by leaving a blank.' });
  if (!L.length) L.push({ s: 0, t: 'You sat it and you marked it', d: 'That habit is what moves grades. This paper is now a map of where your next marks are.' });
  return L.sort((a, b) => b.s - a.s).slice(0, 3);
}

function dbTypeFix(y, subj) {
  if (y === 'c') return subj === 'Maths' ? 'Write every line of working: method marks come from it even when the final answer slips. Then ask whether the answer makes sense.'
    : 'Write the equation, put the numbers in with their units, then give the answer with its unit. Each step can earn a mark on its own.';
  if (y === 'w') return subj === 'English Literature' ? 'Each paragraph: a clear point, a short quotation, what one word in it suggests, and why the writer chose it. Link to context where it fits.'
    : subj === 'English Language' ? 'Pick a short quotation, name the method, then explain its effect on the reader in detail. A few examples in depth beat a long list.'
    : subj === 'Science' ? 'Before writing, jot down 3 or 4 key terms. Write linked points with "because" or "so", and answer every part the question asks for.'
    : subj === 'Maths' ? 'Lay the working out step by step: long Maths questions give a mark for each correct stage.'
    : 'Spend a minute planning: what the command word asks for, then 3 developed points.';
  return 'These are memory marks. Short daily drills and flashcards fix them fastest: little and often beats one long session.';
}
function dbTopicFix(t, Q, sc) {
  const lostBy = dbGroup(t.qs.map(i => Q[i]), q => q.y), old = arr(sc.lost).find(l => l.topic === t.topic); /* papers before 11.17: the type is in score.lost */
  const y = Object.keys(lostBy).sort((a, b) => lostBy[b].lost - lostBy[a].lost)[0] || (old && ({ Calculation: 'c', 'Extended writing': 'w' }[old.type] || 'r'));
  return (t.lostIn >= 2 ? 'It keeps costing marks, so it goes first. ' : '') + (y === 'c' ? 'Read the method in the guide, then drill it up the fix ladder: Warm-up, Standard, then Exam.'
    : y === 'w' ? 'Learn the key terms and ideas for this topic, then write one long answer on it and mark it against the scheme.' : 'Drill it little and often until it sticks.');
}
function dbEBI(A) {
  const L = [], { sc, Q, has } = A, mpm = sc.spm ? String(+(sc.spm / 60).toFixed(1)) : null, ex = typeof vExaminer === 'function';
  for (const t of A.topics) {
    const lost = t.max - t.got, rec = t.lostIn >= 2;
    if (lost < 2 && !(lost && rec)) continue;
    const id = dbSkill(sc, t.topic, Q), g = id && STUDY.find(x => x.topics.includes(id));
    L.push({ kind: 'topic', lost, rank: lost + (rec ? 1.5 : 0), qs: t.qs, t: t.topic,
      d: `${t.got}/${t.max} on this paper${rec ? ` · lost marks on it in ${t.lostIn} earlier papers too` : t.d !== null && t.d <= -10 ? ` · down from ${t.was}% on earlier papers` : ''}`,
      fix: dbTopicFix(t, Q, sc), btns: [id && B([icon('play'), 'Drill it'], 'drill', 'primary sm', { 'data-topic': id }), g && B([icon('book'), 'Guide'], 'guide', 'ghost sm', { 'data-id': g.id })] });
  }
  const small = A.topics.filter(t => t.max - t.got === 1 && t.lostIn < 2); /* one mark here and there: no single topic stands out, but together they add up */
  if (small.length >= 3) L.push({ kind: 'spread', lost: small.length, rank: small.length - .5, qs: small.flatMap(t => t.qs), t: `Single marks across ${small.length} topics`,
    d: small.slice(0, 4).map(t => t.topic).join(', ') + (small.length > 4 ? ` and ${small.length - 4} more` : ''),
    fix: S.queue.length ? 'Each one is small; together they add up. Clear your fix queue before the next paper, 3 or 4 topics a day.' : 'Each one is small; together they add up. Give each a short drill this week.',
    btns: [S.queue.length > 0 && B([icon('wrench'), 'Fix queue'], 'drill', 'ghost sm', { 'data-track': 'fix' })] });
  const ty = Object.entries(A.types);
  for (const [k, e] of ty) {
    const rest = ty.filter(([k2]) => k2 !== k).reduce((a, [, x]) => ({ got: a.got + x.got, max: a.max + x.max }), { got: 0, max: 0 });
    if (e.max < 4 || rest.max < 4 || e.lost < 3 || dbPc(e.got, e.max) > dbPc(rest.got, rest.max) - 15) continue;
    L.push({ kind: 'type', lost: e.lost, rank: e.lost, qs: e.qs, t: DB_TYPE[k], d: `${e.got}/${e.max} (${dbPc(e.got, e.max)}%), against ${dbPc(rest.got, rest.max)}% on the other questions`,
      fix: dbTypeFix(k, sc.subj), btns: [k === 'r' ? B([icon('cards'), 'Flashcards'], 'go', 'ghost sm', { 'data-tab': 'cards' }) : ex && B([icon('mark'), 'Be the examiner'], 'go', 'ghost sm', { 'data-tab': 'examiner' })] });
  }
  if (A.blankLost >= 2) L.push({ kind: 'blank', lost: A.blankLost, rank: A.blankLost + .5, qs: A.blanks.map(q => q.i), t: 'Parts left blank',
    d: `${A.blanks.length} part${A.blanks.length > 1 ? 's' : ''} (${dbQ(Q, A.blanks.map(q => q.i))}): ${dbMarks(A.blankLost)}`,
    fix: ['Maths', 'Science'].includes(sc.subj) ? 'Never leave a part blank. Write the formula, a key word or the first step: a correct start can earn marks even if you cannot finish.'
      : 'Never leave a part blank. One relevant point or key word can earn a mark.', btns: [] });
  for (const [k, e] of Object.entries(A.why)) {
    if (e.lost < 3) continue;
    L.push({ kind: k === 'time' ? 'time' : 'why', lost: e.lost, rank: e.lost - .25, qs: e.qs, t: (WHY.find(w => w[0] === k) || [, k])[1], d: `${dbMarks(e.lost)} on ${dbQ(Q, e.qs)}`, fix: WHY_FIX[k] || '',
      btns: [k === 'know' && S.queue.length > 0 && B([icon('wrench'), 'Fix queue'], 'drill', 'ghost sm', { 'data-track': 'fix' })] });
  }
  const P = A.pace;
  if (P && P.rushed.length && dbSum(P.rushed, q => q.lost) >= 3) {
    const lost = dbSum(P.rushed, q => q.lost);
    L.push({ kind: 'time', lost, rank: lost, qs: P.rushed.map(q => q.i), t: 'Rushed answers', d: `${dbQ(Q, P.rushed.map(q => q.i))}: well under the time they were worth, and marks lost`,
      fix: `On questions worth 2 marks or more, read it twice and underline the command word and the numbers before answering.${A.timed && sc.lim && sc.mins < sc.lim ? ` You had ${sc.lim - sc.mins} min to spare, so the time is there.` : ''}`, btns: [] });
  }
  if (A.half && A.half.a - A.half.b >= 15) {
    /* only a time problem when the evidence says so: later parts left blank, the clock ran out, or rushed late answers. Otherwise papers just get harder. */
    const late = new Set(A.half.h2), lq = Q.filter(q => late.has(q.i) && q.lost && (q.b || (P && P.rushed.some(r => r.i === q.i)))), lost = dbSum(lq, q => q.lost);
    if (lost >= 2 || (A.ranOut && lost >= 1)) L.push({ kind: 'time', lost, rank: lost + .25, qs: lq.map(q => q.i), t: 'Marks slipped late in the paper', d: `${A.half.a}% in the first half, ${A.half.b}% in the second`,
      fix: A.ranOut ? `You used all ${sc.lim} minutes. Keep to about ${mpm} min a mark, and if one question passes double that, move on and come back.`
        : 'Later answers got quicker and less accurate. One timed paper a week builds stamina; check your pace at the halfway point.',
      btns: [B([icon('hourglass'), 'Timed mock'], 'go', 'ghost sm', { 'data-tab': 'ppp' })] });
  }
  if (P && P.slow.length && (A.ranOut || A.blanks.length)) {
    const after = Q.filter(q => q.i > P.slow[0].i && q.b && q.lost), lost = dbSum(after, q => q.lost);
    if (lost >= 1) L.push({ kind: 'time', lost, rank: lost, qs: after.map(q => q.i), t: 'Time sunk into a few questions',
      d: P.slow.slice(0, 3).map(q => `Q${q.n}: ${dbT(q.s)} (about ${dbT(q.exp)} expected)`).join(' · '),
      fix: `Give each question about ${mpm} min a mark. Stuck at double that? Mark it, move on, and come back at the end.`, btns: [] });
  }
  /* biggest first; at most 2 topics and 1 timing cause, so the three are different kinds of fix */
  const out = [], cap = { topic: 2, time: 1 }, n = {};
  for (const e of L.sort((a, b) => b.rank - a.rank)) {
    if ((n[e.kind] || 0) >= (cap[e.kind] || 1) || out.length >= 3) continue;
    n[e.kind] = (n[e.kind] || 0) + 1; out.push(e);
  }
  if (!has) out.forEach(e => { e.qs = []; });
  return out;
}

function dbSay(A) {
  if (!A.has) return 'This paper is from before I kept part-by-part notes, so this one is lighter. The topics still show where the marks went.';
  if (A.pb) return `A personal best in ${A.who}. I told Emmanuel. He said "fine" in a very impressed voice.`;
  if (A.aim && typeof A.grade === 'number' && A.grade >= A.aim) return `Grade ${A.grade}: that is your aim. Now we make it normal, not lucky.`;
  if (A.toAim > 0 && A.toAim <= Math.max(3, A.sc.max * .1)) return `${dbMarks(A.toAim)} from grade ${A.aim}. ${A.gain >= A.toAim ? 'The fixes below cover it.' : 'The fixes below are the start.'}`;
  if (A.last && A.pc > pctOf(A.last)) return 'Up on last time. Same plan, more of it. Here is where the next marks are.';
  if (!A.ebi.length) return 'Very little to fix on this one. Keep doing exactly this.';
  return `This paper did its job: it found the gaps. The ${['', 'main one is', 'two biggest are', 'three biggest are'][A.ebi.length]} below, with how to fix ${A.ebi.length > 1 ? 'each' : 'it'}.`;
}

/* ---------- drawing ---------- */
function dbBar(pc, color, k, label) {
  return h('div', { class: 'hb-b db-bar' }, h('i', { style: `width:${Math.max(0, Math.min(100, pc))}%;background:${color};--d:${k}` }), h('span', null, label));
}
function dbTrend(d) {
  if (d === null || d < 5) return null; /* rises only (Runo, 8 Dec 2026): a topic that went down shows nothing */
  return h('em', { class: 'db-tr ' + (d > 0 ? 'up' : 'dn'), role: 'img', 'aria-label': `${d > 0 ? 'up' : 'down'} ${Math.abs(d)} points on earlier papers` }, `${d > 0 ? '↑' : '↓'}${Math.abs(d)}`);
}
function dbTile(sign, n, unit, label, sub) {
  return h('div', { class: 'tile' }, h('b', null, sign, n === null ? '–' : h('em', { 'data-count': n }, String(n)), n === null ? '' : unit), h('span', null, label), h('small', null, sub));
}
function dbView(sc) {
  const A = dbAnalyse(sc), now = Date.now(), seen = DB_SHOWN.get(sc.id), anim = !seen || now - seen < 900;
  if (!seen) DB_SHOWN.set(sc.id, now);
  let d = 0; const st = () => `--d:${d++}`;
  const { Q, pace: P } = A, pc = A.pc, seb = S.seb !== false;
  const rat = seb && h('button', { type: 'button', class: 'seb-rat mini' + (anim ? ' hop' : ''), 'data-act': 'dbHop', 'aria-label': 'Sebastian. Tap him' });
  if (rat) rat.innerHTML = SEB_SVG;
  const g2 = gradeFor(scoreSubject(sc), dbPc(sc.score + A.gain, sc.max));

  const main = h('section', { class: 'card db' + (anim ? ' anim' : '') },
    seb ? h('div', { class: 'seb fact db-head db-in', style: st() }, rat, h('div', { class: 'seb-say', role: 'note' }, h('b', null, 'Sebastian’s debrief'), h('p', null, A.say)))
      : h('div', { class: 'db-in', style: st() }, h('div', { class: 'card-h' }, h('h2', null, 'Debrief')), h('p', { class: 'muted' }, A.say)),
    A.gain > 0 && h('div', { class: 'db-reach db-in', style: st() },
      h('div', { class: 'db-reach-t' }, h('span', { class: 'eyebrow' }, 'Within reach'),
        h('b', null, `${sc.score} → `, h('span', { 'data-count': sc.score + A.gain }, String(sc.score + A.gain)), ` / ${sc.max}`, g2 !== A.grade && h('small', null, ` · grade ${A.grade} → ${g2}`))),
      h('div', { class: 'db-rbar', role: 'img', 'aria-label': `${pc}% now, ${dbPc(sc.score + A.gain, sc.max)}% with the fixes below` },
        h('i', { class: 'now', style: `width:${pc}%` }), h('i', { class: 'gain', style: `left:${pc}%;width:${dbPc(A.gain, sc.max)}%` })),
      h('p', { class: 'muted xs' }, `If you had got the marks behind ${A.ebi.length > 1 ? 'the fixes' : 'the fix'} below, this paper would score ${dbPc(sc.score + A.gain, sc.max)}%.`)),
    h('h3', { class: 'db-h ok db-in', style: st() }, icon('check'), 'What went well'),
    h('ul', { class: 'db-www' }, A.www.map(w => h('li', { class: 'db-in', style: st() }, icon('check'), h('div', null, h('b', null, w.t), h('small', null, w.d))))),
    A.ebi.length > 0 && [h('h3', { class: 'db-h eb db-in', style: st() }, icon('target'), 'Even better if'),
      h('ol', { class: 'db-ebi' }, A.ebi.map(e => h('li', { class: 'db-in', style: st() },
        h('div', { class: 'db-t' }, h('b', null, e.t), h('span', { class: 'db-lost' }, `−${dbMarks(e.lost)}`)),
        h('small', { class: 'muted' }, e.d),
        h('p', { class: 'db-fix' }, h('b', null, 'Fix: '), e.fix),
        e.btns.some(Boolean) && h('div', { class: 'row' }, e.btns))))]);

  /* the numbers */
  const tiles = h('div', { class: 'tiles db-in', style: st() },
    /* rises only (Runo, 8 Dec 2026): a lower score than last time shows the last paper plainly, never a minus */
    A.last ? (pc >= pctOf(A.last) ? dbTile('+', pc - pctOf(A.last), '', 'vs last paper', `${pctOf(A.last)}% on ${fmtDate(A.last.date)}`) : dbTile('', pctOf(A.last), '%', 'last paper', fmtDate(A.last.date))) : dbTile('', null, '', 'vs last paper', `first ${A.who} paper`),
    dbTile('', A.best, '%', 'best before', A.best === null ? 'nothing to beat yet' : A.pb ? 'beaten' : A.best === pc ? 'equalled' : 'your best so far'),
    dbTile('', A.avg5, '%', 'recent average', A.avg5 === null ? 'needs 2 papers' : `your last ${A.n5}`));
  const trow = (t, k) => h('li', null, h('div', { class: 'hb-l' }, h('b', null, t.topic), dbTrend(t.d)),
    dbBar(t.pc, t.pc >= 75 ? 'var(--g)' : t.pc >= 45 ? 'var(--y)' : 'var(--ember)', k, `${t.got}/${t.max}`));
  const TOP = 6, tlist = [h('ul', { class: 'hbars db-topics' }, A.topics.slice(0, TOP).map(trow)), /* the weakest on show, the rest one tap away */
    A.topics.length > TOP && acc('db-topics', h('span', { class: 'btn link' }, `All ${A.topics.length} topics`), h('ul', { class: 'hbars db-topics' }, A.topics.slice(TOP).map((t, k) => trow(t, k + TOP))), { cls: 'db-all' })];
  const bars = (o, names, order) => h('ul', { class: 'hbars' }, order.filter(k => o[k]).map((k, j) => h('li', null, h('div', { class: 'hb-l' }, h('b', null, names[k]), h('small', null, `${o[k].got}/${o[k].max} marks`)),
    dbBar(dbPc(o[k].got, o[k].max), 'var(--y)', j, `${dbPc(o[k].got, o[k].max)}%`))));
  const whyRows = Object.entries(A.why).sort((a, b) => b[1].lost - a[1].lost), whyTot = dbSum(whyRows, ([, e]) => e.lost);
  const gen = Q.filter(q => q.x === 1), harsh = Q.filter(q => q.x === -1);
  const more = [
    A.has && acc('db-types', h('b', null, 'Question types'), h('div', { class: 'db-sub' },
      bars(A.types, DB_TYPE, ['r', 'c', 'w']), h('p', { class: 'fb-h db-sh' }, 'By size'), bars(A.sizes, DB_SIZE, [0, 1, 2]),
      A.blanks.length > 0 && h('p', { class: 'muted xs' }, `On the parts you answered: ${dbPc(dbSum(Q.filter(q => !q.b), q => q.g), dbSum(Q.filter(q => !q.b), q => q.m))}%. Blank parts cost ${dbMarks(A.blankLost)}.`)), { cls: '' }),
    P && acc('db-pace', h('b', null, 'Time'), h('div', { class: 'db-sub' },
      h('p', { class: 'muted xs' }, `${dbT(P.used)} on the timed parts, against about ${dbT(P.allowed)} the real paper allows for them (${dbT(sc.spm)} a mark).`),
      h('ul', { class: 'hbars db-pace' }, P.rows.slice().sort((a, b) => b.s / b.exp - a.s / a.exp).slice(0, 6).map((q, k) => h('li', { class: P.slow.includes(q) ? 'slow' : '' },
        h('div', { class: 'hb-l' }, h('b', null, `Q${q.n}`), h('small', null, `${dbMarks(q.m)} · ${q.g}/${q.m}`)),
        h('div', { class: 'hb-b db-bar' }, h('i', { style: `width:${Math.min(100, q.s / Math.max(...P.rows.map(r => Math.max(r.s, r.exp))) * 62)}%;background:${P.slow.includes(q) ? 'var(--ember)' : 'var(--y)'};--d:${k}` }),
          h('b', { class: 'db-exp', style: `left:${Math.min(100, q.exp / Math.max(...P.rows.map(r => Math.max(r.s, r.exp))) * 62)}%`, 'aria-hidden': 'true' }), h('span', null, `${dbT(q.s)} of ${dbT(q.exp)}`))))),
      h('p', { class: 'muted xs' }, 'The slowest six: time spent of the time each was worth. The line marks the real paper’s pace.')), { cls: '' }),
    A.half && acc('db-half', h('b', null, 'First half and second half'), h('div', { class: 'db-sub' },
      h('ul', { class: 'hbars' }, [['First half', A.half.a], ['Second half', A.half.b]].map(([l, v], k) => h('li', null, h('div', { class: 'hb-l' }, h('b', null, l)), dbBar(v, 'var(--y)', k, v + '%')))),
      h('p', { class: 'muted xs' }, 'Split by marks. Papers usually get harder towards the end, so a small drop is normal; a big one with blanks or rushed answers is a time problem.')), { cls: '' }),
    whyTot > 0 && acc('db-why', h('b', null, 'Why marks went'), h('div', { class: 'db-sub' },
      h('ul', { class: 'hbars' }, whyRows.map(([k, e], j) => h('li', null, h('div', { class: 'hb-l' }, h('b', null, (WHY.find(w => w[0] === k) || [, k])[1])), dbBar(e.lost / whyTot * 100, 'var(--ember)', j, dbMarks(e.lost))))),
      h('p', { class: 'muted xs' }, 'Counted in marks, not questions: a lost 6-marker weighs six times a lost 1-marker.')), { cls: '' }),
    sc.mk && acc('db-mark', h('b', null, 'Your marking'), h('div', { class: 'db-sub' },
      h('p', null, `${sc.mk[0]} of ${sc.mk[1]} parts the app could check agree with your marking.`),
      gen.length > 0 && h('p', { class: 'muted xs' }, h('b', null, 'Too generous: '), `${dbQ(Q, gen.map(q => q.i))}. The real score is probably up to ${dbMarks(dbSum(gen, q => q.g))} lower.`),
      harsh.length > 0 && h('p', { class: 'muted xs' }, h('b', null, 'Too harsh: '), `${dbQ(Q, harsh.map(q => q.i))}. You earned up to ${dbMarks(dbSum(harsh, q => q.m - q.g))} more.`),
      !gen.length && !harsh.length && h('p', { class: 'muted xs' }, 'You marked exactly to the scheme. That is a real skill.')), { cls: '' })
  ].filter(Boolean);

  const nums = h('section', { class: 'card db' + (anim ? ' anim' : '') },
    h('div', { class: 'card-h db-in', style: st() }, h('h2', null, 'The numbers'), A.again && A.again !== A.last && h('span', { class: 'muted' }, `last time on this paper: ${pctOf(A.again)}%`)),
    tiles,
    h('div', { class: 'db-in', style: st() }, h('p', { class: 'fb-h db-sh' }, 'Topics', h('span', { class: 'muted xs' }, 'weakest first · arrows compare with your earlier papers')), tlist),
    more.length > 0 && h('div', { class: 'db-more db-in', style: st() }, more));
  return h('div', { class: 'twocol' }, h('div', { class: 'twocol-c' }, main), h('div', { class: 'twocol-c' }, nums)); /* side by side on a wide screen */
}

function vDebrief() {
  const sc = S.scores.find(x => x.id === DB_SEL);
  if (!sc) return h('div', { class: 'stack narrow' }, subHero('Past papers', 'Debrief', 'papers', null, 'Past papers'), card(null, null, h('p', { class: 'muted' }, 'That paper is no longer saved.')));
  const pc = pctOf(sc), g = gradeFor(scoreSubject(sc), pc), aim = profileAim(scoreSubject(sc));
  return h('div', { class: 'stack narrow w2' }, subHero(fmtDate(sc.date), 'Debrief', 'papers', null, 'Past papers'),
    h('section', { class: 'card report' }, h('div', { class: 'rp-top' }, medal(g, aim && typeof g === 'number' && g >= aim ? 'won big' : 'big'),
      h('div', { class: 'grow' }, h('p', { class: 'eyebrow' }, scoreSubject(sc)), h('h2', null, `${sc.score} / ${sc.max} · ${pc}%`), h('p', { class: 'muted xs' }, sc.paper))), ladder(scoreSubject(sc), pc, aim)),
    dbView(sc));
}
VIEWS.debrief = vDebrief; PARENT.debrief = 'numbers'; BACKS.debrief = 'Debrief';
/* hiding the app pauses a paper's question clock (exClock in app.js); coming back restarts it */
document.addEventListener('visibilitychange', () => {
  const E = S.exam; if (!E || TAB !== 'examq') return;
  if (document.hidden) { exClock(E, true); save(); } else E.qt = Date.now();
});
Object.assign(ACT, {
  dbOpen(el) { DB_SEL = +el.dataset.id; DB_SHOWN.delete(DB_SEL); go('debrief'); },
  dbHop(el) { el.classList.remove(...SEB_MOVES, 'hop', 'faint'); void el.offsetWidth; el.classList.add(rnd(SEB_MOVES)); }
});
