/* Growing questions (11.24.0, Runo's pick): one diagram, one question that grows from 1 mark to 3 to 5. Each stage keeps the
   lines you already have and adds to the picture, so a 5-marker is seen as a small question with more on the end. Then a new
   full-size question of the same kind, with other numbers and no steps. Three families to start with, from the topics where long
   questions lost the most marks. Nothing is timed or scored; S.tc.grow[family] = full questions got right without opening a line.
   A family's make() gives: L five mark-scheme lines (one per mark), v the value each line ends on, ask/ans/slip for the three
   stages, full the whole question, pic(stage, bare) the drawing. Every line is needed for the last answer. */
'use strict';
const GROW = (() => {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const cl = x => Number(x.toPrecision(10)), n = x => String(cl(x)).replace('-', '−'), gbp = x => '£' + (Number.isInteger(cl(x)) ? cl(x) : cl(x).toFixed(2)), d1 = x => n(Math.round(x * 10) / 10);
  const MARKS = [1, 3, 5, 5];
  const num = (v, x) => ({ kind: 'num', v: cl(v), tol: Math.max(1e-6, Math.abs(v) * .001), show: n(v), ...x });
  /* drawing: every part carries the stage it arrives in */
  const R = v => Math.round(v * 10) / 10, T = (x, y, s, c = '') => `<text x="${R(x)}" y="${R(y)}" class="${c}">${s}</text>`, P = (d, c = '') => `<path d="${d}" class="${c}"/>`;

  /* ---------- 1. a rectangle with a circle cut out, then what it costs to cover ---------- */
  const PLACES = [
    { big: 'garden', hole: 'pond', rest: 'grass', L: [14, 24], W: [9, 13], d: [5, 6, 8], c: [15, 20, 25, 30], p: [6, 7, 8, 9, 12], unit: 'box', units: 'boxes', what: 'grass seed', w: 'wide',
      a: 'A circular pond is dug in the garden. The rest of the garden is grass.', b: 'There is a circular pond in it. The rest of the garden is going to be covered with grass seed.' },
    { big: 'wall', hole: 'window', rest: 'wall to paint', L: [7, 12], W: [3, 4], d: [1, 2], c: [4, 5, 6, 8], p: [9, 11, 12.5, 14], unit: 'tin', units: 'tins', what: 'paint', w: 'high',
      a: 'There is a circular window in the wall. The rest of the wall is going to be painted.', b: 'There is a circular window in it. The rest of the wall is going to be painted.' },
    { big: 'playground', hole: 'sandpit', rest: 'playground around it', L: [15, 26], W: [10, 14], d: [5, 6, 8], c: [12, 16, 20, 24], p: [18, 22, 25, 35], unit: 'roll', units: 'rolls', what: 'soft flooring', w: 'wide',
      a: 'There is a circular sandpit in the playground. The rest is going to get soft flooring.', b: 'There is a circular sandpit in it. The rest is going to get soft flooring.' }
  ];
  function area(place) {
    for (;;) {
      const C = PLACES[place], L = ri(...C.L), W = ri(...C.W), d = pick(C.d), r = d / 2, c = pick(C.c), p = pick(C.p), A = L * W, H = Math.PI * r * r, G = A - H, k = Math.ceil(G / c), f = G / c % 1;
      if (f < .12 || f > .88 || k < 3 || k > 12 || d > W - 1 || Math.ceil(A / c) === k) continue; /* forgetting the hole must change the answer */
      const big = `The ${C.big} is ${L} m long and ${W} m ${C.w}.`, buy = `Each ${C.unit} of ${C.what} covers ${c} m² and costs ${gbp(p)}.`;
      return { place, L: [`Whole ${C.big}: ${L} × ${W} = ${A} m²`, `Radius: ${d} ÷ 2 = ${n(r)} m, so the ${C.hole} is π × ${n(r)}² = ${d1(H)} m²`, `Take it away: ${A} − ${d1(H)} = ${d1(G)} m²`, `${d1(G)} ÷ ${c} = ${d1(Math.floor(G / c * 10) / 10)}…, so buy ${k} ${C.units}`, `${k} × ${gbp(p)} = ${gbp(k * p)}`],
        v: [A, H, G, k, k * p],
        ask: [`A rectangular ${C.big} is ${L} m long and ${W} m ${C.w}.\nWork out its area.`,
          `${C.a}\nThe ${C.hole} has a diameter of ${d} m.\nWork out the area of the ${C.rest}. Give your answer to 1 decimal place.`,
          `${buy}\nWork out the cost of the ${C.what} needed.`],
        ans: [num(A, { suf: 'm²' }), num(G, { suf: 'm²', tol: .12, show: d1(G) }), num(k * p, { pre: '£', show: gbp(k * p) })],
        slip: [[[2 * (L + W), 'That is the perimeter, all the way round. Area is length × width.']],
          [[A - Math.PI * d * d, `That uses ${d} as the radius. ${d} m is the diameter, so halve it first.`], [A + H, `The ${C.hole} is a hole, so take it away.`], [A - Math.PI * d, `That took away π × diameter, which is the distance round the ${C.hole}. Its area is π × radius².`]],
          [[(k - 1) * p, `${k - 1} ${C.units} would not cover it all. Round up.`], [G / c * p, `You can only buy whole ${C.units}, so round up before finding the cost.`], [Math.ceil(A / c) * p, `That covers the ${C.hole} too. Use the area of the ${C.rest}.`]]],
        full: `The diagram shows a rectangular ${C.big}.\n${big}\n${C.b}\nThe ${C.hole} has a diameter of ${d} m.\n${buy}\nWork out the total cost of the ${C.what} needed.`,
        pic(st, bare) {
          const s = Math.min(230 / L, 120 / W), w = L * s, hh = W * s, x = 26 + (230 - w) / 2, y = 26, cx = x + w * .68, cy = y + hh * .5, rr = Math.max(9, r * s);
          return { w: 330, h: y + hh + (st > 1 ? 80 : 22), say: `A rectangle ${L} m by ${W} m${st > 0 ? ` with a circle of diameter ${d} m inside it` : ''}`, parts: [
            [0, `<rect x="${R(x)}" y="${y}" width="${R(w)}" height="${R(hh)}" rx="2" class="fill"/>` + T(x + w / 2, y - 9, `${L} m`) + T(x + w + 8, y + hh / 2 + 4, `${W} m`, 'start')],
            [1, `<circle cx="${R(cx)}" cy="${R(cy)}" r="${R(rr)}" class="hole"/>` + P(`M${R(cx - rr)} ${R(cy)}H${R(cx + rr)}`, 'dash') + T(cx, cy + rr + 14 > y + hh - 3 ? cy - 6 : cy + rr + 14, `${d} m`)],
            [2, `<rect x="66" y="${R(y + hh + 30)}" width="150" height="44" rx="10" class="tag"/>` + T(141, y + hh + 48, `1 ${C.unit}: ${c} m²`) + T(141, y + hh + 65, gbp(p))],
            !bare && ['p0', T(x + w * .2, y + hh * .5 + 4, `${A} m²`, 'pin')], !bare && ['p1', T(x + w / 2, y + hh + 19, `without the ${C.hole}: ${d1(G)} m²`, 'pin sm')]] };
        } };
    }
  }

  /* ---------- 2. a spring: extension, spring constant, energy ---------- */
  const SPRINGS = [['a spring', 'The spring'], ['the spring from a toy launcher', 'The spring'], ['the spring inside a newton meter', 'The spring']];
  function spring(place) {
    for (;;) {
      const k = pick([20, 25, 40, 50, 80]), L0 = pick([8, 10, 12, 15]), e1 = pick([4, 5, 6, 8, 12]), /* not 10: dividing by 10 cm and multiplying by 0.1 m give the same number */ e2 = pick([10, 12, 15, 16, 18, 20]), F = cl(k * e1 / 100), E = cl(.5 * k * e2 * e2 / 1e4), L1 = L0 + e1, L2 = L0 + e2;
      if (e2 <= e1 + 1 || F * 2 % 1 || String(E).length > 5 || E < .1) continue;
      const it = SPRINGS[place][0], eqF = 'force = spring constant × extension', eqE = 'energy = ½ × spring constant × extension²';
      return { place, L: [`Extension: ${L1} − ${L0} = ${e1} cm`, `In metres: ${e1} ÷ 100 = ${n(e1 / 100)} m`, `Spring constant: ${n(F)} ÷ ${n(e1 / 100)} = ${k} N/m`, `New extension: ${L2} − ${L0} = ${e2} cm = ${n(e2 / 100)} m`, `Energy: ½ × ${k} × ${n(e2 / 100)}² = ${n(E)} J`],
        v: [e1, e1 / 100, k, e2 / 100, E],
        ask: [`With no weight on it, ${it} is ${L0} cm long.\nA weight stretches it to ${L1} cm.\nCalculate the extension.`,
          `The weight is ${n(F)} N.\nCalculate the spring constant in N/m.\nUse ${eqF}.`,
          `The weight is taken off. The spring is now pulled until it is ${L2} cm long.\nCalculate the energy transferred to stretch it this far.\nUse ${eqE}.`],
        ans: [num(e1, { suf: 'cm' }), num(k, { suf: 'N/m' }), num(E, { suf: 'J', tol: E * .012 })],
        slip: [[[L1 + L0, 'That adds the two lengths. Extension is how much longer it got.'], [L1, 'That is the whole stretched length. Extension is only the extra part.']],
          [[F / e1, 'The extension is still in cm. Change it to metres first.'], [F / (L1 / 100), `That uses the whole length. Use the extension, ${e1} cm, in metres.`], [e1 / 100 / F, 'That is upside down. Spring constant = force ÷ extension.'], [F * e1 / 100, 'Divide this time: spring constant = force ÷ extension.']],
          [[.5 * k * e2 * e2, 'The extension is still in cm. Change it to metres before squaring.'], [.5 * k * L2 * L2 / 1e4, `That uses the whole length. The extension is ${L2} − ${L0}.`], [k * e2 * e2 / 1e4, 'Very close: that is missing the ½.'], [.5 * k * e2 / 100, 'The extension needs squaring.'], [.5 * k * e1 * e1 / 1e4, `That uses the first extension. The spring is ${L2} cm long now.`]]],
        full: `With no weight on it, ${it} is ${L0} cm long.\nA weight of ${n(F)} N stretches the spring to ${L1} cm.\nThe weight is taken off. The spring is then pulled until it is ${L2} cm long.\nIt does not go past its limit of proportionality.\nCalculate the energy transferred to stretch the spring to ${L2} cm.`,
        eq: [eqF, eqE],
        pic(st, bare) {
          const s = 158 / L2, top = 30, one = (x, len, wt, lab) => { const b = top + len * s, c = 9, step = (len * s - 12) / c; let d = `M${x} ${top}v6`; for (let i = 0; i < c; i++) d += `l${i % 2 ? -16 : i ? 16 : 8} ${R(step)}`; d += `L${x} ${R(b)}`;
            return P(d, 'spr') + P(`M${x + 24} ${top}V${R(b)}M${x + 20} ${top}h8M${x + 20} ${R(b)}h8`, 'thin') + T(x + 32, top + len * s / 2 + 4, lab, 'start') + (wt === 1 ? `<rect x="${x - 13}" y="${R(b)}" width="26" height="22" rx="4" class="wt"/>` : wt === 2 ? P(`M${x} ${R(b)}v18m-5 -6l5 6l5 -6`, 'pull') : ''); };
          return { w: 330, h: 232, say: `Springs hanging from a bar: ${L0} cm long with no weight, ${L1} cm with a weight${st > 1 ? `, and pulled to ${L2} cm` : ''}`, parts: [
            [0, P('M14 30H316', 'bar') + one(44, L0, 0, `${L0} cm`) + one(146, L1, 1, `${L1} cm`)],
            [1, T(146, top + L1 * s + 38, `${n(F)} N`)], [2, one(248, L2, 2, `${L2} cm`)],
            !bare && ['p0', T(60, 206, `+${e1} cm`, 'pin')], !bare && ['p1', T(60, 225, `k = ${k} N/m`, 'pin')]] };
        } };
    }
  }

  /* ---------- 3. a series circuit: voltage, power, energy ---------- */
  const LOADS = [['lamp', 'a lamp', 'X'], ['motor', 'a motor', 'M']];
  function circuit(place) {
    for (;;) {
      const I = pick([.2, .25, .4, .5, 1.5, 2]), R1 = pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), Vb = pick([6, 9, 12]), V1 = cl(I * R1), V2 = cl(Vb - V1), t = pick([2, 3, 4, 5, 10]), W = cl(V2 * I), E = cl(W * t * 60);
      if (V1 % .5 || V2 < 1 || V1 < 1 || V1 === V2 || String(W).length > 5) continue;
      const [nm, a, sym] = LOADS[place], Nm = nm[0].toUpperCase() + nm.slice(1);
      return { place, L: [`Resistor: ${n(I)} × ${R1} = ${n(V1)} V`, `${Nm}: ${Vb} − ${n(V1)} = ${n(V2)} V`, `Power: ${n(I)} × ${n(V2)} = ${n(W)} W`, `Time: ${t} × 60 = ${t * 60} s`, `Energy: ${n(W)} × ${t * 60} = ${n(E)} J`],
        v: [V1, V2, W, t * 60, E],
        ask: [`The diagram shows part of a series circuit.\nThe current in the ${R1} Ω resistor is ${n(I)} A.\nCalculate the potential difference across the resistor.\nUse potential difference = current × resistance.`,
          `Here is the whole circuit: a ${Vb} V battery, the resistor and ${a} in series.\nCalculate the power of the ${nm}.\nUse power = current × potential difference.`,
          `The ${nm} is on for ${t} minutes.\nCalculate the energy transferred by the ${nm} in this time.\nUse energy = power × time.`],
        ans: [num(V1, { suf: 'V' }), num(W, { suf: 'W' }), num(E, { suf: 'J' })],
        slip: [[[I / R1, 'Multiply this time: potential difference = current × resistance.'], [R1 / I, 'Multiply this time: potential difference = current × resistance.']],
          [[I * Vb, `That is the power of the whole circuit. The ${nm} only gets what the resistor leaves: ${Vb} − ${n(V1)}.`], [I * V1, `That is the resistor's power. The ${nm} gets the rest of the ${Vb} V.`], [I * (Vb + V1), `The two potential differences add up to ${Vb} V, so take away.`], [V2 / I, 'Multiply this time: power = current × potential difference.']],
          [[W * t, 'The time is still in minutes. Change it to seconds.'], [I * Vb * t * 60, `That is the whole circuit. Use the power of the ${nm}.`], [I * V1 * t * 60, `That is the resistor. Use the power of the ${nm}.`], [W / (t * 60), 'Multiply this time: energy = power × time.']]],
        full: `The diagram shows a ${Vb} V battery, a ${R1} Ω resistor and ${a} connected in series.\nThe current in the circuit is ${n(I)} A.\nThe ${nm} is on for ${t} minutes.\nCalculate the energy transferred by the ${nm} in this time.`,
        eq: ['potential difference = current × resistance', 'power = current × potential difference', 'energy = power × time'],
        pic(st, bare) {
          const amp = `<circle cx="60" cy="110" r="15" class="solid"/>` + T(60, 115, 'A', 'sym') + T(82, 107, `${n(I)} A`, 'start'), res = `<rect x="88" y="169" width="54" height="18" class="solid"/>` + T(115, 205, `${R1} Ω`);
          return { w: 330, h: 232, say: st > 0 ? `A series circuit: ${Vb} V battery, ammeter reading ${n(I)} A, ${R1} ohm resistor and ${a}` : `Part of a series circuit: an ammeter reading ${n(I)} A and a ${R1} ohm resistor`, parts: [
            [0, (st < 1 ? P('M60 66V95', 'dash') + P('M170 178H200', 'dash') : '') + P('M60 125V178H88M142 178H170') + amp + res],
            [1, P('M60 95V44H147M171 44H270V178H243M213 178H170') + P('M147 30V58') + P('M153 37V51', 'thick') + P('M165 30V58') + P('M171 37V51', 'thick') + P('M153 44H165', 'dash') + T(159, 20, `${Vb} V`) +
              `<circle cx="228" cy="178" r="15" class="solid"/>` + (sym === 'X' ? P('M217.4 167.4L238.6 188.6M238.6 167.4L217.4 188.6') : T(228, 183, 'M', 'sym')) + T(228, 210, nm)],
            [2, `<rect x="136" y="84" width="104" height="36" rx="10" class="tag"/>` + T(188, 107, `on for ${t} min`)],
            !bare && ['p0', T(115, 160, `${n(V1)} V`, 'pin')], !bare && ['p1', T(228, 154, `${n(W)} W`, 'pin')]] };
        } };
    }
  }

  const F = { area: ['Shape with a hole', 'maths', area, 3], spring: ['Stretched spring', 'physics', spring, 3], circuit: ['Series circuit', 'physics', circuit, 2] };
  const fams = () => { const t = mySubjects().flatMap(s => s.tracks || [s.id]); const my = Object.keys(F).filter(k => t.includes(F[k][1])); return my.length ? my : Object.keys(F); };
  const got = k => Math.max(0, Math.round(num0(S.tc.grow && S.tc.grow[k]))), num0 = v => (Number.isFinite(+v) ? +v : 0);
  let G = null; /* the question on screen: f family, st stage 0-3 (3 = the full one), d its numbers, open lines showing, ok answered, aid a line was opened, msg, isNew the picture has just grown */
  /* numbers where a right step and a slip, or two different slips, come out the same are thrown away, so a message is never about the wrong thing */
  const same = (a, b) => Math.abs(a - b) <= Math.max(1e-6, Math.abs(b) * .009);
  const clash = d => { const sl = d.slip.flat(); return sl.some((s, i) => d.v.slice(0, 4).some(v => same(s[0], v)) || sl.some((t, j) => j > i && t[1] !== s[1] && same(s[0], t[0]))); };
  function make(f, place) { let d; for (let i = 0; i < 400; i++) if (!clash(d = F[f][2](place))) break; return d; }
  function start(f) { DRAFT.gw = ''; G = { f, st: 0, d: make(f, ri(0, F[f][3] - 1)), open: 0, ok: false, aid: false, msg: '', isNew: true }; }
  const cur = () => (G.st === 3 ? { ...G.d.ans[2] } : G.d.ans[G.st]);
  function check() {
    if (!G || G.ok) return;
    const a = cur(), r = LEARN.check(a, DRAFT.gw || '');
    if (!r.valid) { G.msg = r.msg; return; }
    if (r.ok) { G.ok = true; G.open = MARKS[G.st]; G.msg = ''; if (G.st === 3 && !G.aid) { const g = S.tc.grow = S.tc.grow && typeof S.tc.grow === 'object' ? S.tc.grow : {}; g[G.f] = got(G.f) + 1; save(); } SFX.play('right'); return; }
    const x = parseFloat(String(DRAFT.gw).replace(/[−–]/g, '-').replace(/[^\d.-]/g, '')), near = v => Math.abs(x - v) <= Math.max(1e-6, Math.abs(v) * .004);
    const sl = (G.st === 3 ? [...G.d.slip[2], ...G.d.slip[1], ...G.d.slip[0]] : G.d.slip[G.st]).find(s => near(s[0])), i = G.d.v.findIndex((v, k) => k < MARKS[G.st] - 1 && near(v));
    G.msg = i >= 0 ? 'That is one of the steps on the way. Carry on from there.' : sl ? sl[1] : 'Not that one yet. Try again, or open the next line.';
  }
  function line() { if (!G || G.ok) return; G.open++; G.aid = true; G.msg = ''; if (G.open >= MARKS[G.st]) { G.ok = true; G.seen = true; } }
  function grow() {
    if (!G || !G.ok) return; DRAFT.gw = '';
    if (G.st === 2) Object.assign(G, { d: make(G.f, (G.d.place + 1) % F[G.f][3]), open: 0 });
    Object.assign(G, { st: G.st + 1, ok: false, aid: false, seen: false, msg: '', isNew: true });
  }
  function draw() {
    const p = G.d.pic(Math.min(2, G.st), G.st === 3), st = Math.min(2, G.st), isNew = G.isNew; G.isNew = false;
    const pins = G.st === 3 ? 0 : G.ok ? G.st + 1 : G.st, on = k => (typeof k === 'number' ? k <= st : +k[1] < Math.min(2, pins)), fresh = k => (typeof k === 'number' ? isNew && (G.st === 3 || k === st) : isNew && +k[1] === pins - 1);
    const d = h('div', { class: 'gw-pic' });
    d.innerHTML = `<svg viewBox="0 0 ${p.w} ${p.h}" role="img" aria-label="${p.say}">${p.parts.filter(x => x && on(x[0])).map(x => `<g class="${fresh(x[0]) ? 'gw-new' : ''}">${x[1]}</g>`).join('')}</svg>`;
    return d;
  }
  function view() {
    const fs = fams(); if (!G || !fs.includes(G.f)) start(fs[0]);
    const m = MARKS[G.st], a = cur(), full = G.st === 3, next = fs[(fs.indexOf(G.f) + 1) % fs.length];
    const pad = typeof WPAD !== 'undefined' && typeof WPAD_TOUCH !== 'undefined' && WPAD_TOUCH ? WPAD.el(`gw|${G.f}|${G.d.v.join('|')}`) : null;
    return h('div', { class: 'stack gw' },
      subHero('Mocks', 'Growing questions', 'mocks', 'One question that starts at 1 mark and grows to 5. You keep every line you have, and the picture grows with it. Then a new full-size one.'),
      h('div', { class: 'chips' }, fs.map(k => chip(F[k][0] + (got(k) > 0 ? ' ✓' : ''), k === G.f, 'gwFam', { 'data-f': k }))),
      h('section', { class: 'card gw-card' + (G.ok ? ' right' : '') },
        h('ol', { class: 'gw-steps', 'aria-label': `Stage ${G.st + 1} of 4` }, ['1 mark', '3 marks', '5 marks', 'New one'].map((t, i) => h('li', { class: i === G.st ? 'on' : i < G.st ? 'was' : '', 'aria-current': i === G.st ? 'step' : null }, t))),
        h('div', { class: 'gw-cols' },
          h('div', null, draw(),
            h('ol', { class: 'gw-lines', 'aria-label': 'Mark scheme lines' }, Array.from({ length: m }, (_, i) => h('li', { class: i < G.open ? 'on' : '' }, i < G.open ? G.d.L[i] : h('span', { class: 'gw-gap', 'aria-label': 'One mark, not written yet' }))))),
          h('div', { class: 'gw-ask' },
            h('p', { class: 'qtext' }, full ? G.d.full : G.d.ask[G.st]),
            full && G.d.eq && h('p', { class: 'muted xs gw-eq' }, 'Equation sheet: ' + G.d.eq.join('; ')),
            pad,
            !G.ok ? [h('div', { class: 'answer' }, a.pre && h('span', { class: 'adorn' }, a.pre),
              h('input', { id: 'gwans', 'data-draft': 'gw', value: DRAFT.gw || '', maxlength: 40, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', inputmode: kpMode(a, 'decimal'), placeholder: 'Answer', 'aria-label': 'Your answer' }), a.suf && h('span', { class: 'adorn' }, a.suf)), keypad(a, 'gwans'),
              h('p', { class: 'gw-msg', role: 'status' }, G.msg),
              h('div', { class: 'row' }, B('Check', 'gwCheck', 'primary grow'), B(full && !G.open ? 'Show the first line' : 'Show the next line', 'gwLine', 'ghost'))]
            : [h('div', { class: 'fb ok', role: 'status' }, h('p', { class: 'fb-h' }, G.seen ? `The answer is ${ansText(a)}.` : full ? (G.aid ? `Right: ${ansText(a)}.` : `Right, all 5 marks: ${ansText(a)}.`) : `Right: ${ansText(a)}.`),
                h('p', null, full ? 'Those five lines are the same five you grew.' : G.st === 0 ? 'Keep that line. It is the first mark of a 3-mark question.' : G.st === 1 ? 'Three marks done. The 5-mark question only adds two more lines.' : 'That is a whole 5-mark question. Now a new one, with other numbers and no steps.')),
              h('div', { class: 'row' }, full ? [B('Grow another', 'gwAgain', 'primary grow'), next !== G.f && B(F[next][0], 'gwFam', 'ghost', { 'data-f': next })] : B(G.st === 2 ? 'Try the new one' : `Grow it to ${MARKS[G.st + 1]} marks`, 'gwGrow', 'primary grow'))]))));
  }
  const ansText = a => (a.pre && !a.show.startsWith(a.pre) ? a.pre : '') + a.show + (a.suf ? ' ' + a.suf : '');
  /* the numbers behind every family: the shown answer marks as right, no named slip or earlier line is also a right answer, every value is finite */
  function selfTest(times = 300) {
    const bad = [];
    for (const [k, f] of Object.entries(F)) for (let i = 0; i < times; i++) {
      const d = make(k, i % f[3]); if (clash(d)) bad.push([k, 'a slip is the same number as a step', d.L]);
      if (d.L.length !== 5 || d.v.length !== 5 || !d.v.every(Number.isFinite) || /NaN|undefined/.test(JSON.stringify(d.L) + d.ask.join() + d.full)) bad.push([k, 'values', d.L]);
      d.ans.forEach((a, s) => { const c = v => { const r = LEARN.check(a, String(v)); return r.valid && r.ok; };
        if (!c(a.v) || !c(a.show.replace('£', ''))) bad.push([k, s, 'answer', a.show]);
        d.slip[s].forEach(x => { if (c(cl(x[0]))) bad.push([k, s, 'slip is right', x, d.L]); });
        if (Math.abs(a.v - d.v[MARKS[s] - 1]) > 1e-6) bad.push([k, s, 'line', a.v]); });
    }
    return { ok: !bad.length, bad: bad.slice(0, 8), n: bad.length };
  }
  return { view, start, check, line, grow, fams, selfTest, F, clash, now: () => G };
})();
VIEWS.grow = () => GROW.view(); PARENT.grow = 'mocks'; BACKS.grow = 'Growing questions';
{
  const redo = () => { const G = GROW.now(); render({ focus: G && !G.ok ? '#gwans' : '.gw-card .row .btn.primary' }); };
  Object.assign(ACT, {
    gwFam(el) { GROW.start(el.dataset.f); redo(); }, gwAgain() { GROW.start(GROW.now().f); redo(); scrollTo({ top: 0 }); },
    gwCheck() { GROW.check(); redo(); }, gwLine() { GROW.line(); redo(); }, gwGrow() { GROW.grow(); redo(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.repeat && e.target.closest && e.target.closest('.gw-card')) e.preventDefault(); /* a held Enter must not skip past the result */ else if (e.key === 'Enter' && e.target.id === 'gwans') { e.preventDefault(); ACT.gwCheck(); } });
}
