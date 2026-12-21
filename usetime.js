/* Use your time (11.18.50): a science paper handed in with over half its time left first offers the
   3+ mark answers that look shortest for their marks. Once per sitting; "Mark it now" goes straight on. */
const USETIME = {
  sci: p => /Science|Biology|Chemistry|Physics/.test((p.subj || '') + ' ' + (p.name || '')),
  /* words written per mark: a 6-marker with one line is the one worth going back to */
  pick(E, p) {
    return p.qs.map((q, k) => ({ k, m: qMax(q), w: String(E.ans[k] || '').trim().split(/\s+/).filter(Boolean).length }))
      .filter(r => r.m >= 3 && qType(p.qs[r.k]) === 'Extended writing' && r.w < r.m * 8)
      .sort((a, b) => a.w / a.m - b.w / b.m).slice(0, 3);
  }
};
{
  const mark = ACT.exPppMark;
  ACT.exPppMark = function () {
    const E = S.exam, p = E && paperOf(E.pid);
    if (E && p && !E.utDone && !mockOver() && E.end && USETIME.sci(p) && E.end - Date.now() > p.mins * 30000) {
      E.ans[E.i] = (DRAFT.ex || '').trim();
      const list = USETIME.pick(E, p);
      if (list.length) { E.utDone = 1; E.ut = list; save(); render(); scrollTo({ top: 0 }); return; }
    }
    if (E) E.ut = null;
    return mark.apply(this, arguments);
  };
  ACT.utGo = el => { exOpen(+el.dataset.k); render(); scrollTo({ top: 0 }); };
  ACT.utOff = () => { S.exam.ut = null; save(); render(); };
  const view = VIEWS.examq;
  VIEWS.examq = function () {
    const out = view.apply(this, arguments), E = S.exam;
    if (!E || !E.ut || E.ph === 'mark' || !E.end) return out;
    const p = paperOf(E.pid), left = Math.round((E.end - Date.now()) / 60000);
    const box = card(null, null,
      h('h3', null, `You still have ${left} minutes, Runo`),
      h('p', { class: 'muted' }, 'These answers look short for their marks. Each mark usually needs its own point, in the science words the question uses.'),
      h('div', { class: 'row' }, E.ut.map(r => B(`Q${r.k + 1}: ${r.m} marks, ${r.w ? r.w + ' words' : 'blank'}`, 'utGo', 'ghost sm', { 'data-k': r.k }))),
      h('div', { class: 'row' }, B('Done, mark it now', 'exPppMark', 'primary sm'), B('Hide this', 'utOff', 'link')));
    const wrap = h('div', null, box, out);
    return wrap;
  };
}
