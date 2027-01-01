/* dash.js (11.18.54): the Focus welcome page as a dashboard, Fresh look only.
   Runo (21 Dec 2026) compared Focus with Cognito: one narrow column, a huge "Welcome back" and an empty logo circle,
   on a wide PC screen. This keeps every button the old page had (Let's focus, Today's plan, the Also today list, notices,
   the welcome-back rescue card) and adds two things the app already knows: what is in the next set, and how far each
   subject has come. Only progress that can never be lost: no streaks, no "left to do", no drops.
   Classic (Settings > Look > Interface) gets the old page untouched. Wraps vHello; new names all start with dh. */
const DH_C = { maths: '#f06418', biology: '#1f9d55', chemistry: '#0f9a94', physics: '#6d5ce0', science: '#1f9d55', englit: '#8a4fe0', englang: '#2f6fe4',
  geography: '#0891b2', business: '#d93a3a', re: '#e0457f', history: '#b7791f', compsci: '#475569', french: '#2563eb', spanish: '#c98a00' };
const dhFresh = () => document.documentElement.dataset.ui === 'fresh';
function dhTotals() {
  const S2 = from => { try { return typeof statsFor === 'function' ? statsFor(from, dkey()) : null; } catch (e) { return null; } };
  const all = S2(statRange('all').from), wk = S2(statRange('week').from) || {}, m = masteredAll();
  const rise = (n, txt) => n > 0 ? h('small', { class: 'dh-t-sub' }, txt) : null; /* rises only: nothing shows on a quiet week */
  const cell = (v, l, ic, sub) => h('li', null, h('span', { class: 'dh-t-ic' }, icon(ic)), h('b', null, v), h('span', null, l), sub);
  return [all && all.qa > 0 && cell(all.qa.toLocaleString('en-GB'), 'questions answered', 'check', rise(wk.qa, `${(wk.qa || 0).toLocaleString('en-GB')} this week`)),
    all && all.mins > 0 && cell(fmtHours(all.mins), 'focused', 'hourglass', rise(wk.mins, `${fmtHours(wk.mins || 0)} this week`)),
    m > 0 && cell(m.toLocaleString('en-GB'), m === 1 ? 'topic mastered' : 'topics mastered', 'star', h('small', { class: 'dh-t-sub calm' }, 'never taken away'))].filter(Boolean);
}
/* the next set, opened up: what it is, what it holds, and the one button */
function dhNext(item, rest, planned) {
  if (rest) return h('section', { class: 'card dh-next rest' },
    h('div', { class: 'dh-n-top' }, h('span', { class: 'dh-badge', style: '--c:var(--rest)' }, icon('moon')),
      h('div', null, h('p', { class: 'eyebrow' }, 'Today'), h('h2', null, planned ? 'The rest is earned' : 'A day of rest'))),
    h('p', { class: 'dh-n-meta' }, planned ? "Today's sets are done. Recovery is part of the programme." : 'Nothing planned today. Rest, or do a set if you feel like it.'),
    h('div', { class: 'dh-n-act' }, B([icon('play'), 'Do a bonus set'], 'focusIn', 'ghost hello-go', { 'data-sid': 'free' }), B("Today's plan", 'go', 'link', { 'data-tab': 'today' })));
  const M = item ? missionFor(item.s.label) : null, title = item ? setTitle(item.s.label) : 'Free study';
  const tr = M ? (M.subj && M.subj !== 'science' ? M.subj : { lit: 'englit', lang: 'englang', re: 're' }[M.id] || M.subj || null) : null;
  const sb = tr && SUBJ_BY[tr], c = DH_C[tr] || 'var(--y)', ic = sb ? sb.icon : tr === 'science' ? 'atom' : 'target';
  const meta = item ? `${S.timer.focus} minutes · set ${Math.min(item.c + 1, item.n)} of ${item.n} in this block` : `${S.timer.focus} minutes · anything you choose`;
  const steps = M && M.steps ? M.steps.slice(0, 3) : [];
  return h('section', { class: 'card dh-next', style: `--c:${c}` },
    h('div', { class: 'dh-n-top' }, h('span', { class: 'dh-badge' }, icon(ic)),
      h('div', null, h('p', { class: 'eyebrow' }, 'Next up'), h('h2', null, title), h('p', { class: 'dh-n-meta' }, meta))),
    M && h('p', { class: 'focus-why' }, focusReason(M)),
    steps.length > 0 && h('div', { class: 'dh-n-in' }, h('small', null, M.title && M.title !== title ? M.title : 'In this set'),
      h('ol', null, steps.map(s => h('li', null, s)))),
    h('div', { class: 'dh-n-act' }, B(["Let's focus", h('span', { class: 'hello-arr', 'aria-hidden': 'true' }, '→')], 'focusIn', 'begin hello-go'),
      B("Today's plan", 'go', 'link', { 'data-tab': 'today' })));
}
/* every subject: its colour, how many topics are mastered, one bar. Opens the subject page */
function dhSubjects() {
  const rows = mySubjects().map(s => {
    const ids = topicsFor(s.id), m = ids.length ? masteredIn(ids) : 0, got = ids.filter(id => stars(id) > 0).length;
    return h('button', { type: 'button', class: 'dh-subj', 'data-act': 'subject', 'data-track': s.id, style: `--c:${DH_C[s.id] || 'var(--y)'}` },
      h('span', { class: 'dh-s-ic' }, icon(s.icon)),
      h('span', { class: 'dh-s-name' }, h('b', null, s.name), h('small', null, ids.length ? `${m} of ${ids.length} mastered${got > m ? ` · ${got - m} under way` : ''}` : 'Planning and tracking')),
      ids.length ? h('span', { class: 'dh-s-bar', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.max(m ? 4 : 0, Math.round(m / ids.length * 100))}%` }), h('i', { class: 'way', style: `width:${Math.round((got - m) / ids.length * 100)}%` })) : h('span'),
      h('span', { class: 'at-go', 'aria-hidden': 'true' }, '›'));
  });
  return h('section', { class: 'card dh-subjects' },
    h('div', { class: 'card-h' }, h('p', { class: 'eyebrow' }, 'Your subjects'), B('All of Learn', 'go', 'link sm', { 'data-tab': 'learn' })),
    h('div', { class: 'dh-s-list' }, rows));
}
const _dhHello = vHello;
vHello = function (item, rest, planned, rough) {
  if (!dhFresh()) return _dhHello(item, rest, planned, rough);
  const wb = welcomeBack(), name = S.profile.name, been = lifeSets() > 0;
  const hi = name ? `${been ? 'Welcome back' : 'Welcome'}, ${name}` : been ? 'Welcome back' : 'Welcome to Archeron';
  const day = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const tot = dhTotals();
  return h('div', { class: 'stack home hello-page dash-home' },
    resumeCard(),
    h('header', { class: 'dh-head' },
      h('div', null, h('p', { class: 'eyebrow' }, day), h('h1', { class: 'focus-title' }, hi)),
      tot.length > 0 && h('ul', { class: 'dh-totals', 'aria-label': 'All time' }, tot)),
    h('div', { class: 'dh-grid' },
      h('div', { class: 'dh-main' }, wb || dhNext(item, rest, planned), firstCheck(), alsoToday(rough && !wb)),
      dhSubjects()),
    noticeLine());
};
/* app.js draws the first page before this file loads: draw Focus again so the dashboard shows from the start */
if (TAB === 'home' && !FOCUS_IN && $('#view .hello-page:not(.dash-home)')) render();
