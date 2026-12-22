/* Equation sheet that adapts (11.18.33): desk.js eqSheet lists the Physics and Maths equation decks in a fixed order. This
   reorders each list by how you do on it: equations you keep missing go to the top under "Most missed", the rest stay in
   order, and ones you clearly know move to the bottom, faded. Signals: the flashcard box for that card (S.cards, 0 after a
   miss) and, for physics, your last answers on the matching Learn equation topic (p-<id>, matched by the card's name).
   Also adds an Equation sheet button on Learn, so it opens on the iPad too (on the PC the E key still works). */
function eqScore(deck, i) {
  const card = DECKS[deck].cards[i], s = S.cards[deck + i];
  let miss = 0, know = 0;
  if (s) { if (s.box === 0) miss += 2; if (s.box >= 4) know++; }
  if (deck === 'phy') {
    const e = Object.values(LEARN.PEQ).find(x => x.name === card[0]), k = e && S.skill['p-' + e.id];
    if (k && Array.isArray(k.rec) && k.rec.length) { miss += k.rec.filter(x => !x).length; if (k.rec.length >= 3 && k.rec.slice(-3).every(Boolean)) know++; }
  }
  return { miss, know: know > 0 && miss === 0 };
}
(() => {
  const base = eqSheet;
  eqSheet = function () {
    base.apply(this, arguments);
    const box = document.getElementById('eqs'); if (!box) return;
    for (const h3 of box.querySelectorAll('h3')) {
      const deck = Object.keys(DECKS).find(k => DECKS[k].name === h3.textContent), ul = h3.nextElementSibling;
      if (!deck || !ul || ul.tagName !== 'UL') continue;
      const rows = [...ul.children].map((li, i) => ({ li, i, ...eqScore(deck, i) })).filter(r => !SPEC.cardOff(deck, DECKS[deck].cards[r.i][0])); /* after pairing by position, so no equation shifts */
      const hard = rows.filter(r => r.miss > 0).sort((a, b) => b.miss - a.miss), known = rows.filter(r => r.know), mid = rows.filter(r => !r.miss && !r.know);
      for (const r of hard) r.li.classList.add('eq-hard');
      for (const r of known) r.li.classList.add('eq-known');
      const out = [];
      if (hard.length) out.push(h('li', { class: 'eq-sec' }, 'Most missed'), ...hard.map(r => r.li));
      if (hard.length && (mid.length || known.length)) out.push(h('li', { class: 'eq-sec' }, 'The rest'));
      out.push(...mid.map(r => r.li));
      if (known.length) out.push(h('li', { class: 'eq-sec' }, 'You know these'), ...known.map(r => r.li));
      ul.replaceChildren(...out);
    }
  };
  const vl = VIEWS.learn;
  VIEWS.learn = function () {
    const r = vl.apply(this, arguments), row = r.querySelector && r.querySelector('.tools-row');
    if (row && mySubjects().some(s => s.id === 'physics' || s.id === 'maths')) row.append(B([icon('pi'), 'Equation sheet'], 'eqs', 'ghost'));
    return r;
  };
})();
