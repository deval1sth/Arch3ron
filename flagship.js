/* Flagship paper loop (11.18.52), maths and science papers:
   1. Explain this answer, while marking: worked steps, plain words, every mark-scheme code decoded, a tip for the
      command word, what would have earned the lost marks, and a copy-to-Claude button for anything deeper.
   2. Keyboard marking on a PC: 1-9 tick points, Q W E R T pick why, Enter or → next, ← back.
   3. Stuck flag while sitting: one tap, the clock keeps going; the flagged ones come up before hand-in.
   4. What the question asked: marks grouped by command word, on the debrief. */
const XP_CODE = {
  M: 'Method mark: for a correct method, even if the final answer is wrong.',
  P: 'Process mark: for a correct step on the way to the answer.',
  A: 'Accuracy mark: for the right answer. It needs the method marks before it.',
  B: 'Independent mark: for this value or fact on its own.',
  C: 'Communication mark: for a clear reason or conclusion written in words.'
};
const XP_CMD = [
  [/show that/i, 'Show that', 'You are given the answer. The marks are for every step that gets there, so write each one down.'],
  [/\b(calculate|work out|determine|estimate|find|solve|simplify|expand|factorise|round|convert|increase|decrease|share|how many|how much|how long|how far)\b/i, 'Calculate', 'Write the equation, put the numbers in, then give the answer with its unit. Method marks come from the working.'],
  [/\b(explain|justify)\b/i, 'Explain', 'Give the reason, joined on with "because" or "so". Each linked step usually scores a mark.'],
  [/\bdescribe\b/i, 'Describe', 'Say what happens or what it is like. No reason needed, but use the data or the science words.'],
  [/\bcompare\b/i, 'Compare', 'Say something about both, with a link word: "higher than", "whereas", "both".'],
  [/\b(evaluate|discuss)\b/i, 'Evaluate', 'Give points for and against, then finish with a judgement: which is better and why.'],
  [/\bsuggest\b/i, 'Suggest', 'Apply what you know to something new. A sensible reason gets the mark even if it is not the textbook one.'],
  [/\b(draw|plot|complete|sketch|label)\b/i, 'Draw or complete', 'Be neat and exact: plot to half a square, join points, label axes and units.'],
  [/\b(state|give|name|identify|write down|what is|which)\b/i, 'State or name', 'A short answer is fine. The key word itself is what scores.']
];
/* the command is usually in the last line of the question */
const xpCmd = t => { const ls = String(t).split('\n').reverse(); for (const l of ls) { const c = XP_CMD.find(c => c[0].test(l)); if (c) return c; } return null; };
const xpCode = pt => { const m = /^\(?([MPABC])\d/.exec(pt); return m ? XP_CODE[m[1]] : /^\(\d\)/.test(pt) ? 'One mark for this point. The idea has to be clearly there; key science words help.' : ''; };
let XP_OPEN = {};
{
  const fb = examFeedback;
  examFeedback = function (p, q, E, i) {
    const orig = fb.apply(this, arguments), x = qX(q), a = x.auto, k = p.id + '|' + i, m = qMax(q);
    if (!XP_OPEN[k]) return [h('div', { class: 'row' }, B([icon('sparkle'), 'Explain this answer'], 'xpOpen', 'ghost sm', { 'data-k': k })), orig];
    const ticks = qTicks(q) || [], cmd = xpCmd(q[1]), id = x.tid || (a && a.id), plain = id && typeof EXPLAIN !== 'undefined' && EXPLAIN[id];
    const lost = Array.isArray(q[2]) ? ticks.filter((_, j) => !E.got[i][j]) : [];
    const box = h('div', { class: 'fb xp' },
      h('p', { class: 'fb-h' }, 'Explain this answer'),
      a && a.show && h('p', null, h('b', null, 'The answer: '), a.show),
      a && a.steps && a.steps.length && [h('p', { class: 'fb-h' }, 'How to get it'), h('ol', { class: 'steps' }, a.steps.map(s => h('li', null, s)))],
      plain && [h('p', { class: 'fb-h' }, 'In plain words'), h('p', null, plain)],
      !a && typeof sciWhy === "function" && (L => L.length > 0 && [h("p", { class: "fb-h" }, "Why it's true"), L.map(w => h("p", null, SPEC.trim(w[2])))])(sciWhy(String(p.g || groupOf(p)).toLowerCase(), q)),
      cmd && [h('p', { class: 'fb-h' }, `"${cmd[1]}" questions`), h('p', null, cmd[2])],
      h('p', { class: 'fb-h' }, 'What each mark is for'),
      h('ul', null, ticks.map(t => { const c = xpCode(String(t)); return h('li', null, h('b', null, String(t)), c && h('span', { class: 'muted xs' }, ' · ' + c)); })),
      lost.length > 0 && lost.length < ticks.length && [h('p', { class: 'fb-h' }, 'What would have got the rest'), h('p', null, `Your answer needed: ${lost.map(String).join('; ')}.`)],
      h('div', { class: 'row' }, B('Go deeper: copy it for Claude', 'xpCopy', 'link', { 'data-k': k }), B('Hide', 'xpOpen', 'link', { 'data-k': k })));
    return [box, orig];
  };
  ACT.xpOpen = el => { XP_OPEN[el.dataset.k] = !XP_OPEN[el.dataset.k]; render(); };
  ACT.xpCopy = () => {
    const E = S.exam, p = paperOf(E.pid), q = p.qs[E.i], x = qX(q);
    const t = `I'm a GCSE Foundation student (Edexcel ${p.subj}). Explain this answer to me in plain words: why the right answer is right, what each mark is for, and how I should have thought about it.\n\nQuestion (${qMax(q)} marks):\n${q[1]}\n\nMark scheme:\n${(qTicks(q) || []).join('\n')}\n\nMy answer:\n${(x.same ? E.ans[E.i - 1] : E.ans[E.i]) || '(blank)'}`;
    const done = () => toast('Copied. Paste it into a Claude chat');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => toast('Copy did not work here'));
  };

  /* 3. stuck flag */
  ACT.stuckTog = () => { const E = S.exam; E.stuck = arr(E.stuck).slice(); const n = E.stuck.indexOf(E.i); if (n >= 0) E.stuck.splice(n, 1); else E.stuck.push(E.i); E.ans[E.i] = (DRAFT.ex || '').trim(); save(); render(); };
  ACT.stuckOff = () => { S.exam.stuckShow = 0; save(); render(); };
  const hand = ACT.exPppMark;
  ACT.exPppMark = function () {
    const E = S.exam;
    if (E && arr(E.stuck).length && !E.stuckSeen && !mockOver()) { E.ans[E.i] = (DRAFT.ex || '').trim(); E.stuckSeen = 1; E.stuckShow = 1; save(); render(); scrollTo({ top: 0 }); return; }
    if (E) E.stuckShow = 0;
    return hand.apply(this, arguments);
  };

  const view = VIEWS.examq;
  VIEWS.examq = function () {
    const out = view.apply(this, arguments), E = S.exam; if (!E || !out || !out.querySelector) return out;
    const p = paperOf(E.pid), st = arr(E.stuck), sit = !!p.ppp && E.ph !== 'mark';
    out.querySelectorAll('.exdot').forEach((d, k) => { if (st.includes(k)) d.classList.add('stuck'); });
    const q = p.qs[E.i], row = out.querySelector('.exq > .row:last-of-type');
    if (sit && row && !qX(q).same) row.before(h('div', { class: 'row end' }, B(st.includes(E.i) ? 'Flagged as stuck: unflag' : 'Stuck? Flag it and move on', 'stuckTog', 'link sm')));
    if (!sit && st.includes(E.i) && row) row.before(h('p', { class: 'muted xs' }, 'You flagged this one as stuck while sitting it.'));
    if (!sit && isDesk() && out.querySelector('.fb.mark')) out.querySelector('.fb.mark').append(h('p', { class: 'muted xs desk-only' }, 'Keys: 1–9 tick a point · Q W E R T why you lost it · Enter next · ← back'));
    if (sit && E.stuckShow && st.length) {
      const box = card(null, null, h('h3', null, 'Before you hand in'),
        h('p', { class: 'muted' }, 'You flagged these as stuck. A fresh look often gets a method mark.'),
        h('div', { class: 'row' }, st.slice().sort((a, b) => a - b).map(k => B(`Q${qX(p.qs[k]).n || k + 1}: ${qMax(p.qs[k])} mark${qMax(p.qs[k]) > 1 ? 's' : ''}`, 'utGo', 'ghost sm', { 'data-k': k }))),
        h('div', { class: 'row' }, B('Done, mark it now', 'exPppMark', 'primary sm'), B('Hide this', 'stuckOff', 'link')));
      return h('div', null, box, out);
    }
    return out;
  };

  /* 2. keyboard marking */
  document.addEventListener('keydown', e => {
    if (TAB !== 'examq' || !S.exam || e.ctrlKey || e.metaKey || e.altKey || e.repeat || (e.target.matches && e.target.matches('input, textarea, select'))) return;
    const E = S.exam, p = paperOf(E.pid); if (!p || (p.ppp && E.ph !== 'mark')) return;
    if (!$('#view .fb.mark') || e.defaultPrevented || document.querySelector('#notes, #keys, #eqs')) return;
    const on = e.target.closest && e.target.closest('button, a, summary'); if (e.key === 'Enter' && on && on.dataset.act !== 'exWhy') return; /* Enter on Back or Topic notes does what it says */
    if (/^[1-9]$/.test(e.key)) { const c = [...document.querySelectorAll('#view .fb.mark .chk input')][+e.key - 1]; if (c) { e.preventDefault(); c.click(); } return; }
    const w = 'qwert'.indexOf(e.key.toLowerCase()); if (w >= 0) { const c = [...document.querySelectorAll('#view [data-act="exWhy"]')][w]; if (c) { e.preventDefault(); c.click(); } return; }
    if (e.key === 'Enter' || e.key === 'ArrowRight') { const n = $('#view .exq [data-act="exGo"].primary, #view .exq [data-act="exFinish"].primary'); if (n) { e.preventDefault(); n.click(); } return; }
    if (e.key === 'ArrowLeft') { const b = $('#view .exq [data-act="exGo"].ghost'); if (b) { e.preventDefault(); b.click(); } }
  });

  /* 4. command words, kept on the score for the debrief */
  const fin = ACT.exFinish;
  ACT.exFinish = function () {
    const E = S.exam, p = E && paperOf(E.pid), before = S.scores.length;
    const cw = {}, stk = [0, 0];
    if (p && (p.subj === 'Maths' || /Science|Biology|Chemistry|Physics/.test(p.subj + p.name))) p.qs.forEach((q, k) => {
      if (!qDone(E, k, q)) return; const c = xpCmd(q[1]), g = qScore(q, E.got[k], E.lv[k]), m = qMax(q), n = c ? c[1] : 'Other';
      cw[n] = cw[n] || [0, 0]; cw[n][0] += g; cw[n][1] += m;
      if (arr(E.stuck).includes(k)) { stk[0] += g; stk[1] += m; }
    });
    const r = fin.apply(this, arguments);
    if (S.scores.length > before && Object.keys(cw).length) { const sc = S.scores[S.scores.length - 1]; sc.cw = cw; if (stk[1]) sc.stk = stk; save(); render(); }
    return r;
  };
  const dv = dbView;
  dbView = function (sc) {
    const out = dv.apply(this, arguments); if (!sc || !sc.cw || !out || !out.querySelector) return out;
    const rows = Object.entries(sc.cw).filter(([n]) => n !== 'Other').sort((a, b) => b[1][1] - a[1][1]);
    if (!rows.length) return out;
    const most = rows.slice().sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0]))[0], tip = XP_CMD.find(c => c[1] === most[0]);
    const box = card('What the questions asked', null,
      h('ul', { class: 'cw-list' }, rows.map(([n, [g, m]]) => h('li', null, h('b', null, n), ` ${g} of ${m} marks`))),
      most[1][1] > most[1][0] && tip && h('p', null, h('b', null, `Most of the marks to gain are on ${most[0]} questions. `), tip[2]),
      sc.stk && h('p', { class: 'muted xs' }, `The ones you flagged as stuck scored ${sc.stk[0]} of ${sc.stk[1]} marks.`));
    const col = out.querySelector('.twocol-c'); (col || out).append(box);
    return out;
  };
}
