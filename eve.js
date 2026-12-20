/* Tomorrow / Today card on Focus (11.18.45): from the day before a mock day, and on the day for papers still to come, Focus
   shows those papers with their start times and a link to each game plan. Runo's profile only. Drafted by Codex, reworked by
   Claude: today's remaining papers come first (on back-to-back mock days Codex's version showed tomorrow instead). */
(() => {
  const f = VIEWS.home;
  VIEWS.home = function () {
    const r = f.apply(this, arguments);
    try {
      if (!r || !mdMine()) return r;
      const n = new Date(), now = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0');
      const T = MOCK_TT.find(x => x[0] === dkey()), M = MOCK_TT.find(x => x[0] === addDays(1));
      const ahead = T ? T[1].filter(p => p[0] > now) : [];
      const [day, ps, tom] = ahead.length ? [T, ahead, false] : M ? [M, M[1], true] : [];
      if (!day) return r;
      r.prepend(h('div', { class: 'banner eve' }, icon('calendar'), h('div', { class: 'grow' },
        h('b', null, (tom ? 'Tomorrow: ' : 'Today: ') + mdFmt(day[0])),
        ps.map(p => h('div', { class: 'row' }, h('span', { class: 'grow' }, `${p[0]} ${p[3].replace(/ \(.*\)$/, '')}`), B('Game plan', 'gpOpen', 'link sm', { 'data-d': day[0], 'data-i': day[1].indexOf(p) }))),
        tom && h('p', { class: 'muted xs' }, 'Tonight: a light look at the game plans, then sleep. A good night does more than an extra hour of revision.'))));
    } catch (_) {}
    return r;
  };
})();
