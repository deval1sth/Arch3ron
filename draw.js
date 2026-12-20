/* Draw it from memory (11.18.33): a prompt ("Draw the circuit symbol for a diode"), a blank pad, then the real diagram fades in
   over your drawing so you can see what you missed, and you tick what examiners look for. Works with a pen, a mouse or a
   finger on any device. Each diagram is drawn in a 300 x 200 box, the same shape as the pad. Progress per diagram lives in
   S.tc.draw = { id: [times drawn, right in a row, last day] }; the next diagram is a new one, else the least sure, oldest first. */
const DRAWIT = (() => {
  const f = n => Math.round(n * 10) / 10;
  /* a line with an arrowhead at fraction t of the way along it (1 = the end) */
  function arrow(x1, y1, x2, y2, t = 1) {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, tx = x1 + (x2 - x1) * t, ty = y1 + (y2 - y1) * t;
    const ax = tx - ux * 10 + uy * 5, ay = ty - uy * 10 - ux * 5, bx = tx - ux * 10 - uy * 5, by = ty - uy * 10 + ux * 5;
    return `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}M${f(ax)} ${f(ay)}L${f(tx)} ${f(ty)}L${f(bx)} ${f(by)}"/>`;
  }
  const T = (x, y, s, a = 'middle', sz = 12) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" fill="currentColor" stroke="none">${s}</text>`;
  const wire = (a, b) => `<path d="M${a} 100H${b}"/>`;
  /* axes: L-shaped from (40,170), or crossing at the centre (150,100) for graphs with negative values */
  const axesL = (xl, yl) => arrow(40, 170, 280, 170) + arrow(40, 170, 40, 15) + T(278, 188, xl, 'end', 11) + `<text transform="translate(26 95) rotate(-90)" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">${yl}</text>`;
  const axesX = (xl, yl) => arrow(25, 100, 280, 100) + arrow(150, 190, 150, 12) + T(282, 116, xl, 'end', 11) + T(158, 16, yl, 'start', 11);
  const plot = (fn, x0, x1, sx, sy, ox = 150, oy = 100) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60, y = fn(x); d += (i ? 'L' : 'M') + f(ox + x * sx) + ' ' + f(oy - y * sy); } return `<path d="${d}"/>`; };
  const resistorBox = `<rect x="110" y="85" width="80" height="30"/>`;
  const I = [
    /* ---------- physics: circuit symbols ---------- */
    ['cell', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a cell.', wire(40, 140) + wire(160, 260) + '<path d="M140 65V135"/><path d="M160 82V118" stroke-width="6"/>',
      ['Two parallel lines across the wire', 'One long thin line and one short thick line', 'Wires join both sides']],
    ['battery', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a battery.', wire(40, 100) + wire(120, 180) + wire(200, 260) + '<path d="M100 70V130M180 70V130"/><path d="M120 85V115M200 85V115" stroke-width="6"/>',
      ['Two or more cells joined in a line', 'Each cell: a long thin line and a short thick line', 'The cells face the same way']],
    ['switch', 'physics', 'Circuit symbols', 'Draw the circuit symbol for an open switch.', wire(40, 115) + wire(185, 260) + '<path d="M118 100L180 70"/><circle cx="115" cy="100" r="4"/><circle cx="185" cy="100" r="4"/>',
      ['A gap in the wire', 'A line hinged at one side, angled up and away from the other contact']],
    ['lamp', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a lamp.', wire(40, 125) + wire(175, 260) + '<circle cx="150" cy="100" r="25"/><path d="M132.3 82.3L167.7 117.7M167.7 82.3L132.3 117.7"/>',
      ['A circle in the wire', 'A cross inside the circle']],
    ['fuse', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a fuse.', '<path d="M40 100H260"/><rect x="110" y="85" width="80" height="30"/>',
      ['A rectangle', 'The wire goes straight through the rectangle']],
    ['resistor', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a resistor.', wire(40, 110) + wire(190, 260) + resistorBox,
      ['An empty rectangle', 'Wires join each end, not through it']],
    ['varres', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a variable resistor.', wire(40, 110) + wire(190, 260) + resistorBox + arrow(112, 138, 188, 62),
      ['A resistor (empty rectangle)', 'A diagonal arrow drawn across it']],
    ['ammeter', 'physics', 'Circuit symbols', 'Draw the circuit symbol for an ammeter.', wire(40, 125) + wire(175, 260) + '<circle cx="150" cy="100" r="25"/>' + T(150, 109, 'A', 'middle', 24),
      ['A circle in the wire', 'A capital A inside']],
    ['voltmeter', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a voltmeter.', wire(40, 125) + wire(175, 260) + '<circle cx="150" cy="100" r="25"/>' + T(150, 109, 'V', 'middle', 24),
      ['A circle', 'A capital V inside', 'In a circuit it goes in parallel']],
    ['diode', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a diode.', '<path d="M40 100H260"/><path d="M130 78V122L170 100Z"/><path d="M170 78V122"/>',
      ['A triangle pointing along the wire', 'A straight bar across the tip of the triangle']],
    ['led', 'physics', 'Circuit symbols', 'Draw the circuit symbol for an LED (light-emitting diode).', '<path d="M40 100H260"/><path d="M130 78V122L170 100Z"/><path d="M170 78V122"/>' + arrow(160, 72, 182, 46) + arrow(174, 78, 196, 52),
      ['A diode: triangle with a bar at its tip', 'Two arrows pointing away from it (light going out)']],
    ['ldr', 'physics', 'Circuit symbols', 'Draw the circuit symbol for an LDR (light-dependent resistor).', wire(40, 110) + wire(190, 260) + resistorBox + arrow(92, 38, 122, 76) + arrow(116, 32, 146, 70),
      ['A resistor (rectangle)', 'Two arrows pointing towards it (light coming in)']],
    ['thermistor', 'physics', 'Circuit symbols', 'Draw the circuit symbol for a thermistor.', wire(40, 110) + wire(190, 260) + resistorBox + '<path d="M92 132H108L196 66"/>',
      ['A resistor (rectangle)', 'A diagonal line through it', 'A short flat line at the bottom end of the diagonal']],
    /* ---------- physics: graphs and rays ---------- */
    ['iv-res', 'physics', 'Graphs', 'Sketch the current–potential difference (I–V) graph for a resistor at constant temperature. Include negative values.', axesX('V', 'I') + '<path d="M70 147L230 53"/>',
      ['A straight line', 'Through the origin', 'Continues into the negative quarter (opposite corner)']],
    ['iv-lamp', 'physics', 'Graphs', 'Sketch the I–V graph for a filament lamp. Include negative values.', axesX('V', 'I') + '<path d="M50 135C90 132 125 125 150 100C175 75 210 68 250 65"/>',
      ['Through the origin', 'Steepest near the origin', 'Curves and flattens as V gets bigger, both ways (an S shape)']],
    ['iv-diode', 'physics', 'Graphs', 'Sketch the I–V graph for a diode. Include negative values.', axesX('V', 'I') + '<path d="M30 100H162C170 100 174 94 178 80L190 22"/>',
      ['Zero current for all negative values of V', 'Still zero for a small positive V', 'Then the current rises very steeply']],
    ['dt-graph', 'physics', 'Graphs', 'Sketch a distance–time graph for an object that moves at a constant speed, then stops.', axesL('time', 'distance') + '<path d="M40 170L170 70H262"/>',
      ['A straight sloping line from the origin (constant speed)', 'Then a flat horizontal line (stationary)']],
    ['vt-graph', 'physics', 'Graphs', 'Sketch a velocity–time graph for an object that speeds up at a steady rate from rest, then moves at a constant velocity.', axesL('time', 'velocity') + '<path d="M40 170L150 70H262"/>',
      ['Starts at the origin (from rest)', 'A straight sloping line (steady acceleration)', 'Then a flat horizontal line (constant velocity)']],
    ['reflect', 'physics', 'Ray diagrams', 'Draw a ray diagram for light reflecting off a plane mirror. Label the normal.', '<path d="M40 150H260"/><path d="M50 150l-10 12M70 150l-10 12M90 150l-10 12M110 150l-10 12M130 150l-10 12M150 150l-10 12M170 150l-10 12M190 150l-10 12M210 150l-10 12M230 150l-10 12M250 150l-10 12" stroke-width="1"/><path d="M150 35V150" stroke-dasharray="6 5" stroke-width="1.4"/>' + arrow(70, 55, 150, 150, .55) + arrow(150, 150, 230, 55, .55) + T(158, 40, 'normal', 'start', 11),
      ['Normal drawn at 90° to the mirror (dashed)', 'Arrows on both rays', 'Angle of incidence = angle of reflection, measured from the normal']],
    ['refract', 'physics', 'Ray diagrams', 'Draw a ray of light passing through a rectangular glass block at an angle. Show the normals.', '<rect x="60" y="80" width="180" height="60"/><path d="M130 45V115M150 105V175" stroke-dasharray="6 5" stroke-width="1.4"/>' + arrow(80, 20, 130, 80, .6) + arrow(130, 80, 150, 140, .6) + arrow(150, 140, 190, 188, .6) + T(244, 76, 'glass', 'end', 11),
      ['Normals at 90° to each surface where the ray meets it', 'Ray bends towards the normal going into the glass', 'Ray bends away from the normal coming out', 'The ray coming out is parallel to the ray going in']],
    /* ---------- chemistry ---------- */
    ['exo', 'chemistry', 'Energy and practicals', 'Draw a reaction profile for an exothermic reaction. Label the activation energy.', axesL('progress of reaction', 'energy') + '<path d="M50 95H90C120 95 122 40 145 40C168 40 172 140 202 140H262"/><path d="M90 95H262" stroke-dasharray="4 4" stroke-width="1"/>' + arrow(108, 95, 108, 44) + arrow(240, 95, 240, 138) + T(70, 88, 'reactants', 'middle', 10) + T(232, 156, 'products', 'middle', 10) + T(114, 72, 'activation', 'start', 10) + T(114, 84, 'energy', 'start', 10),
      ['Products lower than reactants', 'A hump between them', 'Activation energy: from the reactants up to the top of the hump', 'The drop from reactants to products is the energy given out']],
    ['endo', 'chemistry', 'Energy and practicals', 'Draw a reaction profile for an endothermic reaction. Label the activation energy.', axesL('progress of reaction', 'energy') + '<path d="M50 140H90C120 140 122 40 145 40C168 40 172 95 202 95H262"/><path d="M90 140H262" stroke-dasharray="4 4" stroke-width="1"/>' + arrow(108, 140, 108, 44) + arrow(240, 140, 240, 97) + T(70, 133, 'reactants', 'middle', 10) + T(232, 88, 'products', 'middle', 10) + T(114, 92, 'activation', 'start', 10) + T(114, 104, 'energy', 'start', 10),
      ['Products higher than reactants', 'A hump between them', 'Activation energy: from the reactants up to the top of the hump', 'The rise from reactants to products is the energy taken in']],
    ['chrom', 'chemistry', 'Energy and practicals', 'Draw the set-up for paper chromatography. Label the start line and the solvent.', '<path d="M80 40V170H220V40"/><path d="M82 150H218" stroke-width="1.4"/><path d="M110 28H190"/><rect x="128" y="28" width="44" height="137"/><path d="M128 132H172" stroke-width="1.2"/><circle cx="141" cy="132" r="3.5" fill="currentColor"/><circle cx="159" cy="132" r="3.5" fill="currentColor"/>' + T(226, 128, 'pencil line', 'start', 10) + T(226, 160, 'solvent', 'start', 10) + T(226, 60, 'paper', 'start', 10) + '<path d="M174 132H222M200 156H222M174 60H222" stroke-width="1"/>',
      ['Paper hanging in a beaker of solvent', 'Start line drawn in pencil', 'Spots of ink on the start line', 'The solvent level is below the start line']],
    /* ---------- biology ---------- */
    ['animal-cell', 'biology', 'Cells and graphs', 'Draw and label an animal cell. Include five parts.', '<ellipse cx="110" cy="100" rx="85" ry="62"/><circle cx="100" cy="95" r="22"/><ellipse cx="150" cy="70" rx="15" ry="7"/><path d="M138 70q4 -4 8 0t8 0t8 0" stroke-width="1"/><ellipse cx="80" cy="135" rx="14" ry="7"/><path d="M69 135q4 -4 8 0t8 0t7 0" stroke-width="1"/><circle cx="150" cy="120" r="1.8" fill="currentColor"/><circle cx="160" cy="112" r="1.8" fill="currentColor"/><circle cx="142" cy="132" r="1.8" fill="currentColor"/><circle cx="60" cy="80" r="1.8" fill="currentColor"/>' +
      '<path d="M112 92H212M190 100H212M165 70H212M160 112H212M176 140H212" stroke-width="1"/>' + T(216, 74, 'mitochondrion', 'start', 10) + T(216, 96, 'nucleus', 'start', 10) + T(216, 104, 'cytoplasm', 'start', 10) + T(216, 116, 'ribosome', 'start', 10) + T(216, 144, 'cell membrane', 'start', 10),
      ['Nucleus', 'Cytoplasm', 'Cell membrane round the outside', 'Mitochondria', 'Ribosomes', 'No cell wall, no chloroplasts, no permanent vacuole']],
    ['plant-cell', 'biology', 'Cells and graphs', 'Draw and label a plant cell. Include six parts.', '<rect x="30" y="30" width="170" height="140" rx="4"/><rect x="36" y="36" width="158" height="128" rx="6" stroke-width="1.2"/><rect x="72" y="56" width="92" height="88" rx="16"/><circle cx="179" cy="88" r="10"/><ellipse cx="54" cy="70" rx="9" ry="5"/><ellipse cx="180" cy="140" rx="9" ry="5"/><ellipse cx="118" cy="155" rx="9" ry="5"/><ellipse cx="54" cy="128" rx="9" ry="5"/>' +
      '<path d="M200 36H214M194 58H214M172 46H214M189 88H214M150 112H214M189 140H214" stroke-width="1"/>' + T(217, 40, 'cell wall', 'start', 10) + T(217, 51, 'cytoplasm', 'start', 10) + T(217, 62, 'cell membrane', 'start', 10) + T(217, 92, 'nucleus', 'start', 10) + T(217, 116, 'vacuole', 'start', 10) + T(217, 144, 'chloroplast', 'start', 10),
      ['Cell wall outside the cell membrane', 'Cell membrane', 'Large permanent vacuole', 'Chloroplasts', 'Nucleus', 'Cytoplasm']],
    ['enzyme', 'biology', 'Cells and graphs', 'Sketch a graph of the rate of an enzyme reaction against temperature.', axesL('temperature', 'rate of reaction') + '<path d="M45 162C110 150 150 72 175 55C190 46 200 75 226 165"/>' + T(176, 46, 'optimum', 'middle', 10),
      ['Rate rises as temperature rises', 'A peak at the optimum temperature', 'Falls steeply after the optimum (the enzyme denatures)', 'Drops to zero']],
    /* ---------- geography ---------- */
    ['hydro', 'geography', 'Rivers', 'Draw a storm hydrograph. Label the lag time, the rising limb and the peak discharge.', axesL('time (hours)', 'discharge') + '<path d="M60 170V140H75V170M75 170V118H90V170M90 170V130H105V170M105 170V156H120V170" stroke-width="1.2"/><path d="M42 150C80 150 95 148 110 128C130 98 140 52 155 52C175 52 200 110 262 142"/>' + arrow(82, 32, 155, 32) + '<path d="M82 26V40M155 26V60" stroke-width="1" stroke-dasharray="3 3"/>' + T(118, 26, 'lag time', 'middle', 10) + T(160, 48, 'peak discharge', 'start', 10) + T(104, 110, 'rising limb', 'end', 10) + T(210, 104, 'falling limb', 'start', 10),
      ['Rainfall as bars', 'Rising limb steeper than the falling limb', 'Peak discharge comes after peak rainfall', 'Lag time: from peak rainfall to peak discharge']],
    ['long-profile', 'geography', 'Rivers', 'Sketch the long profile of a river from its source to its mouth.', axesL('distance from source', 'height') + '<path d="M44 30C80 115 150 155 268 166"/>' + T(52, 28, 'source', 'start', 10) + T(266, 160, 'mouth', 'end', 10) + T(80, 105, 'steep', 'end', 10) + T(210, 150, 'gentle', 'middle', 10),
      ['Starts high at the source', 'Steep in the upper course', 'Gentle in the lower course', 'A smooth concave curve down to the mouth']],
    /* ---------- maths ---------- */
    ['quad', 'maths', 'Graph shapes', 'Sketch the graph of y = x².', arrow(25, 175, 280, 175) + arrow(150, 192, 150, 12) + T(282, 191, 'x', 'end', 11) + T(158, 16, 'y', 'start', 11) + plot(x => x * x, -2.6, 2.6, 34, 22, 150, 175),
      ['A U shape', 'Lowest point at the origin', 'Symmetrical about the y-axis']],
    ['cubic', 'maths', 'Graph shapes', 'Sketch the graph of y = x³.', axesX('x', 'y') + plot(x => x * x * x, -2, 2, 40, 10.5),
      ['Passes through the origin', 'Flat for a moment at the origin', 'Low on the left, high on the right (an S shape)']],
    ['recip', 'maths', 'Graph shapes', 'Sketch the graph of y = 1/x.', axesX('x', 'y') + plot(x => 1 / x, .22, 3.2, 38, 20) + plot(x => 1 / x, -3.2, -.22, 38, 20),
      ['Two separate curves', 'One in the top right, one in the bottom left', 'Never touches either axis']]
  ];
  const ITEMS = I.map(([id, subj, group, prompt, svg, keys]) => ({ id, subj, group, prompt, svg, keys }));
  const svgOf = it => `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" font-family="inherit" aria-hidden="true">${it.svg}</svg>`;
  return { ITEMS, svgOf };
})();

let DRW = null; /* { id, shown, ticks, subj } */
function drawState() { const o = S.tc.draw = S.tc.draw && typeof S.tc.draw === 'object' && !Array.isArray(S.tc.draw) ? S.tc.draw : {}; return o; }
function drawItems(subj) {
  const mine = new Set(mySubjects().map(s => s.id));
  return DRAWIT.ITEMS.filter(it => mine.has(it.subj) && (!subj || it.subj === subj));
}
function drawNext(subj, not) {
  const st = drawState(), list = drawItems(subj).filter(it => it.id !== not); if (!list.length) return null;
  const fresh = list.filter(it => !st[it.id]); if (fresh.length) return fresh[0];
  return list.slice().sort((a, b) => (st[a.id][1] - st[b.id][1]) || (st[a.id][2] < st[b.id][2] ? -1 : 1))[0];
}
function vDraw() {
  const subs = [...new Set(drawItems().map(it => it.subj))];
  if (!DRW || !DRAWIT.ITEMS.some(it => it.id === DRW.id)) { const it = drawNext(DRW && DRW.subj); DRW = it ? { id: it.id, shown: false, ticks: [], subj: DRW && DRW.subj, n: 1 } : null; }
  const it = DRW && DRAWIT.ITEMS.find(x => x.id === DRW.id), st = drawState();
  const head = subHero('Learn', 'Draw it from memory', 'learn', 'Draw it on the pad from memory. Then the real one appears over yours, and you tick what you got.');
  if (!it) return h('div', { class: 'stack narrow' }, head, card(null, null, h('p', { class: 'muted' }, 'No diagrams for your subjects yet.')));
  const pad = WPAD.el('draw-' + it.id + '-' + DRW.n, { draw: true });
  const box = pad.querySelector('.wpad-box'); box.querySelector('.dr-ans') && box.querySelector('.dr-ans').remove();
  if (DRW.shown) { const a = h('div', { class: 'dr-ans', 'aria-hidden': 'true' }); a.innerHTML = DRAWIT.svgOf(it); box.append(a); }
  const done = Object.keys(st).filter(id => drawItems().some(x => x.id === id)).length;
  return h('div', { class: 'stack narrow' }, head,
    subs.length > 1 && h('div', { class: 'chips scroll' }, chip('All', !DRW.subj, 'drSubj', { 'data-subj': '' }), subs.map(s => chip(TRACK_NAME(s), DRW.subj === s, 'drSubj', { 'data-subj': s }))),
    h('section', { class: 'card qcard dr' },
      h('div', { class: 'drill-meta' }, h('span', { class: 'pill' }, `${TRACK_NAME(it.subj)} · ${it.group}`), h('span', null, st[it.id] ? `Drawn ${st[it.id][0]} time${st[it.id][0] > 1 ? 's' : ''}` : 'New')),
      h('p', { class: 'qtext' }, it.prompt),
      pad,
      !DRW.shown ? h('div', { class: 'row' }, B([icon('sparkle'), 'Show the real one'], 'drShow', 'primary grow', { id: 'nextq' }), B('Skip', 'drNext', 'ghost'))
        : h('div', { class: 'fb mark' }, h('p', { class: 'fb-h' }, 'What examiners look for'), h('p', { class: 'muted xs' }, 'The real diagram is over yours in colour. Tick what your drawing has.'),
          it.keys.map((k, i) => h('label', { class: 'chk' + (DRW.ticks[i] ? ' d' : '') }, h('input', { type: 'checkbox', checked: !!DRW.ticks[i], 'data-act': 'drTick', 'data-i': i }), checkBox(), h('span', null, k))),
          h('div', { class: 'row' }, B(`Done · ${DRW.ticks.filter(Boolean).length} of ${it.keys.length}`, 'drDone', 'primary grow', { id: 'nextq' }), B('Draw it again', 'drAgain', 'ghost')))),
    h('p', { class: 'muted xs center' }, `${done} of ${drawItems().length} diagrams drawn at least once. They come back until you get them all.`));
}
VIEWS.draw = vDraw; PARENT.draw = 'learn';
Object.assign(ACT, {
  drShow() { DRW.shown = true; render({ focus: '#nextq' }); },
  drTick(el) { const i = +el.dataset.i; DRW.ticks[i] = !DRW.ticks[i]; render(); },
  drAgain() { DRW.shown = false; DRW.ticks = []; DRW.n++; render(); },
  drNext() { const it = drawNext(DRW.subj, DRW.id); DRW = it ? { id: it.id, shown: false, ticks: [], subj: DRW.subj, n: 1 } : DRW; render(); scrollTo({ top: 0 }); },
  drDone() {
    const it = DRAWIT.ITEMS.find(x => x.id === DRW.id), st = drawState(), all = DRW.ticks.filter(Boolean).length === it.keys.length;
    const r = st[it.id] = Array.isArray(st[it.id]) ? st[it.id] : [0, 0, ''];
    r[0]++; r[1] = all ? r[1] + 1 : 0; r[2] = dkey(); save();
    toast(all ? 'All of it. It comes back later to check it stuck.' : 'It comes back soon so you can get the rest.');
    ACT.drNext();
  },
  drSubj(el) { const s = el.dataset.subj || null, it = drawNext(s); DRW = it ? { id: it.id, shown: false, ticks: [], subj: s, n: 1 } : { id: null, subj: s }; render(); }
});
(() => { /* a Draw it button next to Mixed practice, Flashcards and the others on Learn */
  const vl = VIEWS.learn;
  VIEWS.learn = function () {
    const r = vl.apply(this, arguments), row = r.querySelector && r.querySelector('.tools-row');
    if (row && drawItems().length) row.append(B([icon('pen'), 'Draw it'], 'go', 'ghost', { 'data-tab': 'draw' }));
    return r;
  };
})();
