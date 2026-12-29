/* Answers from GCSE Practice, Runo's own PDF practice app on the PC (29 Dec 2026). Its "Send to Archeron" button opens
   #practice=<base64url JSON> here. Nothing is added until you press Add.
   { v: 1, d: { day: [[set id, subject, [topic ids], [[card, 1 right or 0 not]]]] } }
   Answers join that day's counts, and a topic you got wrong comes up sooner through the rule paper mistakes use (S.tc.plost, app.js pickTopic).
   S.items and S.skill are left alone: a whole PDF question says nothing exact about one fact or one skill.
   S.tc.gp = { day: { 'set.card': 1 or 0 } } remembers what was added, so sending twice never counts twice. */
const PRACTICE_IN = (() => {
  const SUBJ = ['maths', 'biology', 'chemistry', 'physics'];
  let box = null;
  function parse(text) {
    try {
      const raw = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))), out = [];
      if (raw.v !== 1) return null;
      for (const [day, sets] of Object.entries(raw.d)) {
        if (!isKey(day) || day > dkey() || day < addDays(-60)) continue;
        for (const [set, subj, topics, marks] of sets) {
          if (!/^[0-9a-f]{12}$/.test(set) || !SUBJ.includes(subj)) return null;
          const ids = topics.filter(t => Object.hasOwn(LEARN.TOPIC, t) && LEARN.TOPIC[t].subject === subj);
          for (const [c, ok] of marks) if (Number.isInteger(c) && c >= 0 && c < 1000) out.push({ day, k: set + '.' + c, subj, ids, ok: ok ? 1 : 0 });
        }
      }
      return out;
    } catch (e) { return null; }
  }
  const seen = a => obj(obj(obj(S.tc).gp)[a.day])[a.k];
  const fresh = list => list.filter(a => seen(a) !== a.ok); /* not added yet, or the mark was changed since */
  function add(list) {
    const G = S.tc.gp = obj(S.tc.gp), PL = S.tc.plost = obj(S.tc.plost), old = addDays(-21), todo = fresh(list);
    for (const a of todo) {
      const was = seen(a);
      countDay(a.subj, was === undefined ? 1 : 0, was === undefined ? a.ok : a.ok - was, a.day);
      (G[a.day] = obj(G[a.day]))[a.k] = a.ok;
      if (!a.ok && a.day >= old) for (const t of a.ids) if (!(PL[t] >= a.day)) PL[t] = a.day;
    }
    for (const d of Object.keys(G)) if (d < addDays(-90)) delete G[d]; /* parse() refuses anything over 60 days old */
    save();
    return todo.length;
  }
  const close = () => { if (box) { box.close(); box.remove(); box = null; } };
  function open() {
    const m = /^#practice=([\w-]+)$/.exec(location.hash); if (!m) return;
    history.replaceState(history.state, '', location.pathname + location.search); /* a reload must not ask again */
    if (!S.me || !S.me.ok) { toast('Finish setting up Archeron, then send your answers again.'); return; }
    const list = parse(m[1]); if (!list) { toast('Those answers could not be read, so nothing was added.'); return; }
    const todo = fresh(list); if (!todo.length) { toast('Your GCSE Practice answers are already here.'); return; }
    const right = todo.filter(a => a.ok).length, names = [...new Set(todo.filter(a => !a.ok && a.day >= addDays(-21)).flatMap(a => a.ids))].map(LEARN.name);
    close();
    box = h('dialog', { class: 'card', 'aria-label': 'Answers from GCSE Practice', style: 'max-width:min(32rem,92vw);margin:auto;color:inherit' },
      h('h2', null, 'Answers from GCSE Practice'),
      h('p', null, `${todo.length} new ${todo.length === 1 ? 'answer' : 'answers'}: ${right} correct, ${todo.length - right} to work on.`),
      names.length ? h('p', null, `These will come up sooner: ${names.slice(0, 6).join(', ')}${names.length > 6 ? ` and ${names.length - 6} more` : ''}.`) : null,
      h('p', { class: 'muted' }, 'They join your daily totals. Your fact reviews do not change.'),
      h('div', { style: 'display:flex;gap:10px;margin-top:16px' }, B('Add', 'practiceAdd'), B('Not now', 'practiceClose', 'ghost')));
    box._list = list; document.body.append(box); box.showModal();
  }
  ACT.practiceAdd = () => { if (!box) return; const n = add(box._list); close(); toast(`${n} ${n === 1 ? 'answer' : 'answers'} added`); render(); };
  ACT.practiceClose = close;
  addEventListener('hashchange', open);
  open();
  return { parse, add, fresh };
})();
