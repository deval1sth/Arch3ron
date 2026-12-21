/* Physics Paper 6 mix-ups (11.18.51): marking a PPP Physics Paper 6 keeps the lost questions that fall in a pair of
   ideas that are easy to swap. Starting the next Paper 6 shows them first: the one difference, what Runo wrote,
   what the marks wanted, and a pen pad to put it in their own words. Shown once per marked paper. */
const MIXUP = [
  ['motor', 'Motor effect vs induction', /motor|generator|induc|dynamo|transformer|coil/i, 'Motor effect: current + magnetic field gives a force (movement). Induction: movement + magnetic field gives a potential difference (current).'],
  ['heat', 'Specific heat vs latent heat', /specific heat|latent|change of state|temperature rise/i, 'Specific heat capacity: energy to raise 1 kg by 1 °C, so the temperature changes. Latent heat: energy to change state, so the temperature stays the same.'],
  ['series', 'Series vs parallel', /series|parallel/i, 'Series: the same current everywhere, the potential difference is shared. Parallel: the same potential difference across each branch, the current is shared, and total resistance goes down.'],
  ['iv', 'Current vs potential difference', /current|potential difference|voltage|ammeter|voltmeter/i, 'Current is the flow of charge (A), measured with an ammeter in series. Potential difference is the energy per charge (V), measured with a voltmeter in parallel, across the component.'],
  ['res', 'What changes resistance', /resist|thermistor|LDR|diode/i, 'R = V ÷ I. Thermistor: hotter means less resistance. LDR: brighter means less resistance. A diode lets current flow one way only.'],
  ['power', 'Energy vs power', /power|watt|work done|energy transferred/i, 'Energy (J) is how much is transferred. Power (W) is how fast: P = E ÷ t.'],
  ['spring', 'Elastic vs inelastic', /spring|extension|elastic|stretch/i, 'Elastic: it goes back to its shape. Inelastic: it stays stretched. F = k × e only works up to the limit of proportionality.'],
  ['mass', 'Mass vs weight', /weight|mass|gravit/i, 'Mass (kg) is the amount of matter. Weight (N) is the force of gravity on it: W = m × g.'],
  ['part', 'How particles are arranged vs how they move', /particle|density|gas pressure|melt|boil|solid|liquid/i, 'Solid: close, regular, vibrate. Liquid: close, random, slide past each other. Gas: far apart, random, fast. Heating makes particles move faster, not get bigger.']
];
const mixP6 = p => !!p && p.ppp && /Physics Paper 6/.test(p.name);
{
  const fin = ACT.exFinish;
  ACT.exFinish = function () {
    const E = S.exam, p = E && paperOf(E.pid);
    if (mixP6(p)) {
      const items = [], used = {};
      p.qs.forEach((q, k) => {
        if (!qDone(E, k, q) || qType(q) === 'Calculation' || qScore(q, E.got[k], E.lv[k]) >= qMax(q)) return;
        const pr = MIXUP.find(m => m[2].test(q[0] + ' ' + q[1])); if (!pr || used[pr[0]]) return; used[pr[0]] = 1;
        const t = qTicks(q) || [], want = Array.isArray(q[2]) ? t.filter((_, i) => !E.got[k][i]) : t;
        items.push({ id: pr[0], q: String(q[1]).slice(0, 220), a: String((qX(q).same ? E.ans[k - 1] : E.ans[k]) || '').slice(0, 220), w: want.slice(0, 3).map(String) });
      });
      S.tc.mix = items.length ? { d: dkey(), items: items.slice(0, 4) } : null;
    }
    return fin.apply(this, arguments);
  };
  const goP = ACT.pppGo;
  ACT.pppGo = function (el) {
    const sp = PPP_SPEC[el.dataset.track] && PPP_SPEC[el.dataset.track][+el.dataset.k];
    if (el.dataset.track === 'physics' && sp && sp.n === 'Paper 6' && S.tc.mix && !S.tc.mix.seen && !S.exam) { MIXGO = { t: 'physics', k: +el.dataset.k }; return go('mixup'); }
    return goP.apply(this, arguments);
  };
}
let MIXGO = null;
ACT.mixStart = () => { if (S.tc.mix) S.tc.mix.seen = dkey(); save(); const g = MIXGO || { t: 'physics', k: 1 }; MIXGO = null; pppStart(g.t, g.k); };
VIEWS.mixup = function () {
  const m = S.tc.mix;
  if (!m) return h('div', null, subHero('Mocks', 'Paper 6 mix-ups', 'ppp'), card(null, null, h('p', null, 'Nothing to look at yet.')));
  return h('div', null,
    subHero('Mocks', 'Before Paper 6', 'ppp', `Last Paper 6 (${fmtDate(m.d)}), these ideas got swapped. The clock hasn't started.`),
    m.items.map((it, i) => {
      const pr = MIXUP.find(x => x[0] === it.id);
      return card(pr[1], null,
        h('p', null, h('b', null, pr[3])),
        h('p', { class: 'muted xs' }, it.q),
        h('p', { class: 'xs' }, h('b', null, 'You wrote: '), it.a || '(left blank)'),
        it.w.length && h('p', { class: 'xs' }, h('b', null, 'The marks wanted: '), it.w.join(' · ')),
        h('p', { class: 'muted xs' }, 'Put the difference in your own words:'),
        WPAD.el('mix|' + m.d + '|' + i));
    }),
    h('div', { class: 'row' }, B('Start Paper 6', 'mixStart', 'primary'), B('Not now', 'go', 'link', { 'data-tab': 'ppp' })));
};
PARENT.mixup = 'mocks';
