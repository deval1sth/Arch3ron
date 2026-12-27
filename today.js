/* One-day plan card on Focus: Runo's request (27 Dec 2026, then 28 Dec). Practice without Focus sets, in short blocks, each step with
   a button that opens the mode. Shows only on TP_DAY and only on Runo's profile. Ticks are kept in S.tc.tp as
   { day: { 'block.step': 1 } }. shortcut: one hard-coded day, change TP_DAY and TP_BLOCKS to reuse it, or delete this file. */
const TP_DAY = '2026-12-28';
const TP_MIX = (t, n) => [`${SUBJ_BY[t].name}: mixed practice`, `${n} questions, then switch`, 'drill', { 'data-track': t }];
const TP_BLOCKS = () => [
  ['Warm up', 'about 20 minutes', [
    ["Today's fixes", 'four topics, then it stops', 'drill', { 'data-track': 'fixday' }],
    ['Stuck facts', 'four science facts, taught another way', 'skGo', { 'data-m': 'teach' }]]],
  ['Chemistry', 'about 30 minutes', [
    ['Chemistry: top-ups', 'up to 3 goes of 10', 'fcTop', { 'data-track': 'chemistry' }],
    TP_MIX('chemistry', 20),
    ['Chemistry: gap finder', '12 questions', 'gapStart', { 'data-track': 'chemistry' }]]],
  ['Chemistry paper', 'about 1 hour 30', [
    ['Chemistry Paper 3', 'timed, then mark it', 'pppGo', { 'data-track': 'chemistry', 'data-k': 0 }]]],
  ['Physics', 'about 40 minutes', [
    ['Radioactivity notes', 'three short pages', 'ntOpen', { 'data-id': 'n-p6' }],
    ['Radioactivity: exam questions', 'one round of 10', 'xqStart', { 'data-track': 'physics', 'data-label': 'Radioactivity' }],
    TP_MIX('physics', 20)]],
  ['Maths', 'about 40 minutes', [
    ['Reverse percentages', '8 questions', 'drill', { 'data-topic': 'h-revpct' }],
    ['Estimating', '6 questions', 'drill', { 'data-topic': 'estimate' }],
    ['Simultaneous equations', '6 questions', 'drill', { 'data-topic': 'h-sim' }],
    TP_MIX('maths', 20)]],
  ['English Literature, Business and RE', 'about 35 minutes', [
    ['Macbeth quotes', 'type 8 from memory', 'tpDeck', { 'data-deck': 'mac' }],
    ["Journey's End quotes", 'type 8 from memory', 'tpDeck', { 'data-deck': 'je' }],
    TP_MIX('business', 15),
    TP_MIX('re', 15)]],
  ['Bonus, if you still feel fresh', 'about 25 minutes', [
    TP_MIX('geography', 15),
    ['Spot the method', '20 questions', 'go', { 'data-tab': 'spot' }]]]
];
const tpDone = () => { const t = S.tc && S.tc.tp && S.tc.tp[TP_DAY]; return t && typeof t === 'object' ? t : {}; };
function tpCard() {
  const D = tpDone(), blocks = TP_BLOCKS(), full = b => blocks[b][2].every((_, i) => D[`${b}.${i}`]), now = blocks.findIndex((_, b) => !full(b));
  return h('section', { class: 'card tp-card' },
    h('div', { class: 'card-h' }, h('h2', null, 'Your plan for today'), h('span', { class: 'muted' }, 'about 4 hours')),
    h('p', { class: 'muted xs' }, 'Go in any order. The end of every block is a good place to stop.'),
    blocks.map(([name, time, steps], b) => acc(`tp-${b}`, h('span', null, h('b', null, name), h('small', { class: 'muted' }, ` · ${full(b) ? 'done ✓' : time}`)),
      h('ul', { class: 'list' }, steps.map(([t, sub, act, data], i) => { const k = `${b}.${i}`, on = !!D[k];
        return h('li', { class: 'xp-row' },
          h('label', { class: 'chk grow' + (on ? ' d' : '') }, h('input', { type: 'checkbox', checked: on, 'data-act': 'tpTick', 'data-k': k }), checkBox(), h('span', null, h('b', null, t), h('small', { class: 'muted' }, sub))),
          B([icon('play'), 'Start'], act, 'ghost sm', Object.assign({ 'aria-label': `Start ${t}` }, data))); })), { open: b === now, cls: '' })));
}
CHG.tpTick = el => { const D = Object.assign({}, tpDone()); if (el.checked) D[el.dataset.k] = 1; else delete D[el.dataset.k]; S.tc.tp = { [TP_DAY]: D }; save(); render(); };
ACT.tpDeck = el => { ACT.deck(el); go('cards'); };
(() => {
  const f = VIEWS.home;
  VIEWS.home = function () {
    const r = f.apply(this, arguments);
    try { if (r && dkey() === TP_DAY && mdMine() && r.matches('.hello-page')) { const top = r.querySelector('.dh-head'); if (top) top.after(tpCard()); else r.prepend(tpCard()); } } catch (e) { console.error(e); }
    return r;
  };
})();
