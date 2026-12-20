/* Send it to the iPad (11.18.33): on the PC, "Work it out on iPad" puts the practice question on screen into the save
   (S.tc.hand) and syncs straight away. The iPad shows it at the top of Focus, Learn and practice; you work it out there
   with the pen and answer. Your answer and your working go back the same way, and the PC shows them. Needs sync on both
   devices (sync.js); nothing else is sent anywhere. One question at a time; a new one replaces the old.
   S.tc.hand = { id, q: the question, at, res: { ok, a, w, W, H, at } once answered, seen: true once the PC has shown it } */
const HANDOFF = (() => {
  const on = () => typeof SYNC !== 'undefined' && SYNC.on();
  const cur = () => { const x = S.tc && S.tc.hand; if (!(x && typeof x === 'object' && x.q && typeof x.q === 'object' && Date.now() - (+x.at || 0) < 2 * 86400000)) return null;
    /* sync merges field by field: an answer to an older question must never sit under a newer one */
    if (x.res && x.res.id !== x.id) delete x.res; return x; };
  function send() {
    const q = DR && DR.q; if (!q || !on()) return;
    S.tc.hand = { id: Date.now(), q: JSON.parse(JSON.stringify(q)), at: Date.now(), seen: false }; /* seen set explicitly: a merge must not carry the last one's over */
    save(); SYNC.run(true); toast('Sent. Open Archeron on your iPad: it is at the top.'); render();
  }
  function open() {
    const x = cur(); if (!x) return;
    startDrill(LEARN.trackOf(x.q.id), null, 'learn');
    DR.q = JSON.parse(JSON.stringify(x.q)); DR.state = 'ask'; DR.hand = x.id; DRAFT.dr = '';
    go('drill'); scrollTo({ top: 0 });
  }
  /* on the iPad, once the sent question is answered: the answer and the working go back */
  function answered() {
    const x = cur(); if (!x || !DR || DR.hand !== x.id || x.res || !DR.q || DR.q.id !== x.q.id || DR.q.q !== x.q.q || !['right', 'wrong', 'shown'].includes(DR.state)) return;
    const pad = WPAD.peek('d' + WPAD.keyOf(DR.q)), wh = pad ? pad._wh() : [0, 0];
    x.res = { id: x.id, ok: DR.state === 'right', a: DR.q.kind === 'mcq' ? (DR.picked != null ? DR.q.options[DR.picked] : '') : String(DRAFT.dr || '').trim().slice(0, 60), at: Date.now(),
      w: pad ? pad._st.strokes.map(s => s.p.flatMap(p => [Math.round(p[0]), Math.round(p[1])])) : [], W: Math.round(wh[0]), H: Math.round(wh[1]) };
    save(); SYNC.run(true);
  }
  /* the card at the top: on the iPad "work this out", on the PC "waiting" and then the result */
  function card_() {
    const x = cur(); if (!x || !on()) return null;
    if (WPAD.on) {
      if (x.res || (DR && DR.hand === x.id && TAB === 'drill')) return null;
      return h('div', { class: 'banner hand' }, icon('edit'), h('div', { class: 'grow' }, h('b', null, 'From your PC: ' + LEARN.name(x.q.id)), h('p', null, String(x.q.q).slice(0, 140))), B('Work it out', 'handOpen', 'primary sm'));
    }
    if (x.seen) return null;
    if (!x.res) return h('div', { class: 'banner hand' }, icon('hourglass'), h('div', { class: 'grow' }, h('b', null, 'Sent to your iPad: ' + LEARN.name(x.q.id)), h('p', null, 'Work it out there. The answer and your working come back here once both have synced.')), B('Check', 'handCheck', 'ghost sm'), B('Cancel', 'handDrop', 'link sm'));
    const r = x.res;
    return h('div', { class: 'banner hand' }, icon(r.ok ? 'check' : 'reset'), h('div', { class: 'grow' }, h('b', null, `Your iPad: ${r.ok ? 'right' : 'not quite'} · ${LEARN.name(x.q.id)}`),
      h('p', null, String(x.q.q).slice(0, 200)), h('p', { class: 'muted xs' }, r.a ? `You answered ${r.a}. ` : '', 'Answer: ', h('b', null, x.q.show)),
      r.w && r.w.length && r.W ? h('div', { class: 'wpad pw-box' }, h('div', { class: 'wpad-box' }, PADWORK.picture({ W: r.W, H: r.H, w: r.w }))) : null,
      !r.ok && x.q.steps && h('ol', { class: 'steps' }, x.q.steps.map(s => h('li', null, s)))), B('Done', 'handSeen', 'ghost sm'));
  }
  return { on, cur, send, open, answered, card: card_ };
})();
Object.assign(ACT, {
  handSend() { HANDOFF.send(); },
  handOpen() { HANDOFF.open(); },
  async handCheck() { toast('Checking…'); await SYNC.run(true); render(); },
  handDrop() { delete S.tc.hand; save(); SYNC.run(true); render(); },
  handSeen() { const x = HANDOFF.cur(); if (x) x.seen = true; save(); render(); }
});
(() => {
  /* the card on Focus (home), Learn and practice */
  for (const v of ['home', 'learn', 'drill']) {
    const f = VIEWS[v]; if (!f) continue;
    VIEWS[v] = function () { const r = f.apply(this, arguments), c = HANDOFF.card(); if (c && r) r.prepend(c); return r; };
  }
  /* on the PC, a "Work it out on iPad" link under a practice question that is waiting for an answer */
  const dp = drillPanel;
  drillPanel = function () {
    const r = dp.apply(this, arguments);
    if (HANDOFF.on() && !WPAD.on && DR && DR.q && DR.state === 'ask' && WPAD.mathsy(DR.q) && r && r.matches && r.matches('.qcard')) {
      const x = HANDOFF.cur(), sent = x && !x.res && JSON.stringify(x.q) === JSON.stringify(DR.q);
      r.append(h('div', { class: 'row end' }, sent ? h('span', { class: 'muted xs' }, 'Sent to your iPad') : B([icon('edit'), 'Work it out on iPad'], 'handSend', 'link sm')));
    }
    if (WPAD.on) HANDOFF.answered();
    return r;
  };
})();
