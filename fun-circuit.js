/* Fun · Circuit bench. Parts sit between neighbouring dots. The circuit is solved properly (nodal analysis) every time it changes, so
   any arrangement gives the right currents and p.d.s. A lamp's resistance rises with p.d. and a diode only conducts one way, so those are
   solved by repeating until the answer settles. Each cell is 1.5 V. LDR and thermistor values are small so that lamps still light. */
'use strict';
FUN.add({ id: 'circuit', t: 'Circuit bench', c: '#f59e0b', d: 'Build it, break it, blow a bulb, plot its graph.',
  art: '<path d="M25 20h70v42H25z" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="60" cy="20" r="11" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/><path d="M53 13l14 14M67 13L53 27" stroke="#f59e0b" stroke-width="3"/><path d="M55 52v20M65 56v12" stroke="#f59e0b" stroke-width="4"/>',
  see: ['With the hand, drag a part to a new gap, or tap it to change it.', 'Add cells in line until a bulb blows. How many did it take?', 'Turn on Voltage colours and see where the colour changes. It only changes across parts, not along wires.', 'Tap a lamp, plot its graph, then do the same for a resistor and a diode.'],
  topics: ['d-p-electric', 'p-ohm', 'p-power-vi', 'q2-p-electricity'],
  make(root, K) {
    const C = K.colours(), G = 80, OX = 40, OY = 40, NX = 10, NY = 6, info = K.say(), part = h('div', { class: 'fun-part' }), key = (x, y, v) => `${x},${y},${v ? 1 : 0}`, MAXV = 6.4;
    let E = {}, tool = 'hand', sel = null, sol = {}, last = null, held = null, colours = false, electrons = false, past = [], plot = null, hint = '', wants = null;
    const NAME = { wire: 'Wire', cell: 'Cell', lamp: 'Lamp', resistor: 'Resistor', vary: 'Variable resistor', switch: 'Switch', diode: 'Diode', ldr: 'LDR', therm: 'Thermistor', ammeter: 'Ammeter', voltmeter: 'Voltmeter' };
    const NEW = { resistor: { r: 10 }, vary: { r: 10 }, ldr: { x: 20 }, therm: { x: 20 }, switch: { on: false } }, make1 = k => ({ k, ...NEW[k] });
    const sense = x => 150 * Math.pow(4 / 150, x / 100); /* 150 Ω in the dark or cold, down to 4 Ω when bright or hot */
    const lampR = v => 3 + 4 / 3 * Math.abs(v);
    const res = (e, v) => (e.k === 'lamp' ? (e.blown ? 1e9 : lampR(v)) : e.k === 'resistor' || e.k === 'vary' ? e.r : e.k === 'ldr' || e.k === 'therm' ? sense(e.x) : e.k === 'switch' ? (e.on ? 1e-4 : 1e9) : e.k === 'voltmeter' ? 1e7 : e.k === 'cell' ? 1e-3 : 1e-4);
    const ends = k => { const [x, y, v] = k.split(',').map(Number); return [[x, y], v ? [x, y + 1] : [x + 1, y]]; };
    /* i > 0 flows from the first dot to the second. A tiny leak at every dot keeps loose parts solvable. */
    function solve1(E, st) {
      const id = {}, ks = Object.keys(E), nd = p => (id[p] ??= Object.keys(id).length), en = ks.map(k => ends(k).map(p => nd(p.join()))), n = Object.keys(id).length, A = [...Array(n)].map((_, i) => { const r = new Float64Array(n + 1); r[i] = 1e-9; return r; });
      const model = k => { const e = E[k]; if (e.k === 'cell') return [1000, e.flip ? -1.5 : 1.5]; if (e.k === 'diode') return st[k] ? [1, e.flip ? .6 : -.6] : [1e-8, 0]; return [1 / res(e, st[k] || 0), 0]; };
      ks.forEach((k, m) => { const [a, b] = en[m], [g, emf] = model(k), I = emf * g; A[a][a] += g; A[b][b] += g; A[a][b] -= g; A[b][a] -= g; A[b][n] += I; A[a][n] -= I; });
      for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; if (f) for (let m = i; m <= n; m++) A[j][m] -= f * A[i][m]; } }
      const V = new Float64Array(n); for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let j = i + 1; j < n; j++) s -= A[i][j] * V[j]; V[i] = s / A[i][i]; }
      const o = {}; ks.forEach((k, m) => { const [a, b] = en[m], [g, emf] = model(k); o[k] = { v: V[a] - V[b], i: (V[a] - V[b] + emf) * g, va: V[a], vb: V[b] }; }); return o;
    }
    function solveFor(E) {
      const st = {}; let o = {}; const odd = Object.keys(E).filter(k => (E[k].k === 'lamp' && !E[k].blown) || E[k].k === 'diode'); for (const k of odd) if (E[k].k === 'lamp') st[k] = 1;
      for (let n = 0; n < 40; n++) { o = solve1(E, st); let moved = 0; for (const k of odd) { const e = E[k]; if (e.k === 'lamp') { const v = Math.abs(o[k].v), nv = (st[k] + v) / 2; moved = Math.max(moved, Math.abs(nv - st[k])); st[k] = nv; } else { const s = e.flip ? -1 : 1, on = st[k] ? o[k].i * s > 0 : o[k].v * s > .6; if (on !== !!st[k]) { st[k] = on; moved = 1; } } } if (moved < .002) break; }
      return o;
    }
    const f2 = v => (Math.abs(v) < .005 ? 0 : Math.abs(v)).toFixed(2), lit = (o, k) => o[k] && Math.abs(o[k].i * o[k].v) > .02;
    function solve() {
      sol = solveFor(E); let pop = 0; for (let n = 0; n < 6; n++) { const bad = Object.keys(E).filter(k => E[k].k === 'lamp' && !E[k].blown && Math.abs(sol[k].v) > MAXV); if (!bad.length) break; for (const k of bad) { E[k].blown = 1; E[k].pop = .5; pop = 1; } sol = solveFor(E); }
      if (pop) hint = 'A bulb has blown: more than 6 V was too much, so the filament melted and the gap broke the circuit. Tap it with the hand to fit a new one.'; tell(); panel(); goal();
    }
    function tell() {
      const ks = Object.keys(E), top = Math.max(0, ...ks.map(k => (E[k].k === 'cell' ? Math.abs(sol[k].i) : 0)));
      if (top > 20) return info.set('That is a short circuit: there is a path with almost no resistance, so a huge current flows. Real cells and wires would get very hot. Break that path or put a part in it.');
      if (hint) { const s = hint; hint = ''; return info.set(s); }
      if (sel && E[sel]) { const e = E[sel], i = Math.abs(sol[sel].i), v = Math.abs(sol[sel].v), P = f2(i * v), vi = `current ${f2(i)} A, potential difference ${f2(v)} V`;
        return info.set({ voltmeter: `Voltmeter: ${f2(v)} V. It goes across a part, in parallel.`, ammeter: `Ammeter: ${f2(i)} A. It goes in line, in series.`, wire: `Wire: current ${f2(i)} A.`, switch: `Switch ${e.on ? 'closed' : 'open'}: current ${f2(i)} A.`, cell: `Cell (1.5 V): current ${f2(i)} A, so it transfers ${f2(i * 1.5)} J every second.`,
          diode: `Diode: ${vi}. ${i > .004 ? 'It is conducting. Turn it round and it will block.' : 'No current. It only conducts in the direction of its arrow, and needs about 0.6 V to start.'}`, lamp: e.blown ? 'This bulb has blown, so there is a gap in the circuit.' : `Lamp: ${vi}, power ${P} W. Its resistance is ${lampR(v).toFixed(1)} Ω now. It goes up as the filament gets hotter.`,
          ldr: `LDR: ${vi}, resistance ${sense(e.x).toFixed(0)} Ω. More light, less resistance.`, therm: `Thermistor: ${vi}, resistance ${sense(e.x).toFixed(0)} Ω. Hotter, less resistance.` }[e.k] || `${NAME[e.k]} (${e.r} Ω): ${vi}, power ${P} W. Check it: V = I × R.`); }
      if (!ks.length) return info.set('Pick Wire and drag from dot to dot. Then pick a part and tap a gap between two dots.');
      info.set(ks.some(k => lit(sol, k) && E[k].k === 'lamp') ? (electrons ? 'Now you can see the electrons. They are negative, so they move from − to +, the opposite way to conventional current.' : 'The moving dots show conventional current, from + to −. Tap a part with the hand to see its numbers and change it.') : ks.some(k => E[k].k === 'cell') ? ks.some(k => Math.abs(sol[k].i) > .004) ? (ks.some(k => E[k].k === 'lamp') ? 'A current is flowing, but it is too small to light a lamp.' : 'A current is flowing. There is no lamp in this circuit to show it, so look at the moving dots.') : 'No lamp is lit. A current needs a complete loop with a cell in it, and any switch closed.' : 'Nothing flows without a cell. Add one to push the charge round.');
    }
    /* ---------- the panel for the part you tapped ---------- */
    let shown = '';
    function panel() {
      const e = sel && E[sel], sig = e ? sel + e.k + (e.blown || 0) + (e.on || 0) : ''; if (sig === shown) return; shown = sig; part.replaceChildren(); if (!e || e.k === 'wire') return; const add = (...x) => part.append(...x), redo = () => solve();
      add(h('b', null, NAME[e.k]));
      if (e.k === 'resistor' || e.k === 'vary') add(K.slider('Resistance', 1, 50, 1, e.r, v => v + ' Ω', v => { e.r = v; redo(); }));
      if (e.k === 'ldr') add(K.slider('Light', 0, 100, 1, e.x, v => (v < 25 ? 'dark' : v < 65 ? 'dim' : 'bright'), v => { e.x = v; redo(); })); if (e.k === 'therm') add(K.slider('Temperature', 0, 100, 1, e.x, v => v + ' °C', v => { e.x = v; redo(); }));
      if (e.k === 'cell' || e.k === 'diode') add(K.btn('Turn it round', () => { save(); e.flip = !e.flip; redo(); })); if (e.k === 'switch') add(K.btn(e.on ? 'Open it' : 'Close it', () => { save(); e.on = !e.on; redo(); })); if (e.blown) add(K.btn('Fit a new bulb', () => { save(); e.blown = 0; redo(); }, 'primary sm'));
      if (['resistor', 'vary', 'lamp', 'diode', 'ldr', 'therm'].includes(e.k)) add(K.btn('Plot its graph', () => { plot = { e: { ...e, blown: 0, flip: false }, src: sel, t: 0 }; gbox.hidden = false; gsay.textContent = PLOTS[e.k]; })); add(K.btn('Remove it', () => { save(); delete E[sel]; sel = null; redo(); }));
    }
    /* ---------- drawing on the bench ---------- */
    const pack = () => JSON.stringify(E, (k, v) => (k === 'p' || k === 'pop' ? undefined : v)) /* without the moving dots */, save = () => { past.push(pack()); if (past.length > 40) past.shift(); };
    function near(x, y) { let b = null, bd = 30; for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (const v of [0, 1]) { if (v ? j === NY - 1 : i === NX - 1) continue; const cx = OX + i * G + (v ? 0 : G / 2), cy = OY + j * G + (v ? G / 2 : 0), d = Math.hypot((x - cx) * (v ? 1 : .8), (y - cy) * (v ? .8 : 1)); if (d < bd) { bd = d; b = key(i, j, v); } } return b; }
    function hit(k, first) {
      if (!k || k === last) return; last = k; const e = E[k];
      if (tool === 'rub') { if (e) { delete E[k]; if (sel === k) sel = null; } } else if (tool === 'wire') { if (!e) E[k] = { k: 'wire' }; }
      else if (tool === 'hand') { if (first) { held = e ? k : null; sel = held; } else if (held && !e) { E[k] = E[held]; delete E[held]; held = sel = k; } }
      else if (first) { if (e && e.k === tool) { if (tool === 'cell' || tool === 'diode') e.flip = !e.flip; else if (tool === 'switch') e.on = !e.on; } else E[k] = make1(tool); sel = k; }
      solve();
    }
    const run = (x, y, n, v) => { for (let i = 0; i < n; i++) E[key(v ? x : x + i, v ? y + i : y, v)] = { k: 'wire' }; }, loop = (x, y, w, q) => { run(x, y, w, 0); run(x, y + q, w, 0); run(x, y, q, 1); run(x + w, y, q, 1); }, put = (x, y, v, k, o) => { E[key(x, y, v)] = { ...make1(k), ...o }; return key(x, y, v); };
    const SETS = {
      Series: () => { loop(2, 1, 5, 3); put(4, 4, 0, 'cell'); put(3, 1, 0, 'lamp'); put(5, 1, 0, 'lamp'); put(2, 2, 1, 'ammeter'); },
      Parallel: () => { loop(2, 0, 5, 4); run(2, 2, 5, 0); put(4, 4, 0, 'cell'); put(4, 0, 0, 'lamp'); put(4, 2, 0, 'lamp'); put(2, 3, 1, 'ammeter'); },
      'Dimmer switch': () => { loop(2, 1, 5, 3); put(3, 4, 0, 'cell'); put(4, 4, 0, 'cell'); put(3, 1, 0, 'lamp'); sel = put(5, 1, 0, 'vary'); put(7, 2, 1, 'switch', { on: true }); },
      'Test a part': () => { loop(1, 1, 6, 3); run(3, 0, 1, 1); run(5, 0, 1, 1); run(3, 0, 2, 0); put(3, 0, 0, 'voltmeter'); put(3, 4, 0, 'cell'); put(4, 4, 0, 'cell'); sel = put(3, 1, 0, 'resistor'); put(1, 2, 1, 'ammeter'); put(7, 2, 1, 'vary', { r: 5 }); },
      'Light sensor': () => { loop(2, 1, 5, 3); put(3, 4, 0, 'cell'); put(4, 4, 0, 'cell'); put(3, 1, 0, 'lamp'); sel = put(5, 1, 0, 'ldr', { x: 10 }); },
      'Heat sensor': () => { loop(2, 1, 5, 3); put(3, 4, 0, 'cell'); put(4, 4, 0, 'cell'); put(3, 1, 0, 'lamp'); sel = put(5, 1, 0, 'therm', { x: 10 }); },
      Diodes: () => { loop(2, 0, 5, 4); run(2, 2, 5, 0); put(3, 4, 0, 'cell'); put(4, 4, 0, 'cell'); put(3, 0, 0, 'lamp'); put(5, 0, 0, 'diode', { flip: true }); put(3, 2, 0, 'lamp'); put(5, 2, 0, 'diode'); }
    };
    const load = n => { if (plot) { plot = null; gbox.hidden = true; } if (Object.keys(E).length) save(); E = {}; sel = null; hint = ''; SETS[n](); shown = ''; setTool('hand'); solve(); };
    /* one part, drawn along the x axis from 0 to L in exam symbols */
    function symbol(c, e, s, L) {
      const m = L / 2, w = 3.5, I = C.ink, ln = (...p) => K.line(c, p, I, w), gap = a => { ln([0, 0], [m - a, 0]); ln([m + a, 0], [L, 0]); }, box = () => { gap(20); c.lineWidth = w; c.strokeStyle = I; c.strokeRect(m - 20, -9, 40, 18); }, arrow = (x0, y0, x1, y1) => { const a = Math.atan2(y1 - y0, x1 - x0); K.line(c, [[x0, y0], [x1, y1]], I, 2.5); K.line(c, [[x1 - 8 * Math.cos(a - .5), y1 - 8 * Math.sin(a - .5)], [x1, y1], [x1 - 8 * Math.cos(a + .5), y1 - 8 * Math.sin(a + .5)]], I, 2.5); }, ring = (rr, f) => { c.beginPath(); c.arc(m, 0, rr, 0, 7); if (f) { c.fillStyle = C.card; c.fill(); } c.lineWidth = w; c.strokeStyle = I; c.stroke(); };
      if (e.k === 'wire') return ln([0, 0], [L, 0]); if (e.k === 'resistor') return box();
      if (e.k === 'cell') { gap(6); const q = e.flip ? -1 : 1; K.line(c, [[m + 6 * q, -19], [m + 6 * q, 19]], I, 3.5); K.line(c, [[m - 6 * q, -10], [m - 6 * q, 10]], I, 7); K.text(c, '+', m + 19 * q, -17, I, 17); return; }
      if (e.k === 'vary') { box(); arrow(m - 20, 20, m + 20, -21); return; } if (e.k === 'therm') { box(); K.line(c, [[m - 26, 19], [m - 16, 19], [m + 17, -19]], I, 2.5); return; } if (e.k === 'ldr') { box(); ring(25); arrow(m - 34, -40, m - 21, -25); arrow(m - 20, -44, m - 8, -28); return; }
      if (e.k === 'diode') { const q = e.flip ? -1 : 1; ln([0, 0], [L, 0]); K.line(c, [[m - 11 * q, -12], [m + 10 * q, 0], [m - 11 * q, 12], [m - 11 * q, -12]], I, w); K.line(c, [[m + 10 * q, -13], [m + 10 * q, 13]], I, w); return; }
      if (e.k === 'switch') { gap(17); K.disc(c, m - 17, 0, 4.5, I); K.disc(c, m + 17, 0, 4.5, I); ln([m - 17, 0], e.on ? [m + 17, 0] : [m + 12, -21]); return; }
      gap(18); if (e.k !== 'lamp') return ring(18, 1); const g = e.blown ? 0 : Math.sqrt(Math.min(1, Math.abs(s.i * s.v) / 1.3)), glow = (R, a) => { const gr = c.createRadialGradient(m, 0, 6, m, 0, R); gr.addColorStop(0, `rgba(250,204,21,${a})`); gr.addColorStop(1, 'rgba(250,204,21,0)'); c.fillStyle = gr; c.beginPath(); c.arc(m, 0, R, 0, 7); c.fill(); };
      if (g > .05) glow(26 + 60 * g, .95 * g); if (e.pop > 0) glow(150, e.pop * 2); ring(18); ln([m - 12, -12], [m + 12, 12]); if (!e.blown) ln([m + 12, -12], [m - 12, 12]); else { ln([m + 12, -12], [m + 4, -4]); ln([m - 4, 4], [m - 12, 12]); }
    }
    const TOOLS = [['hand', 'Hand'], ['wire', 'Wire'], ['cell', 'Cell'], ['lamp', 'Lamp'], ['resistor', 'Resistor'], ['vary', 'Variable resistor'], ['switch', 'Switch'], ['diode', 'Diode'], ['ldr', 'LDR'], ['therm', 'Thermistor'], ['ammeter', 'Ammeter'], ['voltmeter', 'Voltmeter'], ['rub', 'Rubber']];
    const HOW = { hand: 'Tap a part to see its numbers and change it. Drag it to move it.', wire: 'Drag from dot to dot to draw a wire.', rub: 'Drag over anything to rub it out.', cell: 'Tap a gap to add a cell. Tap it again to turn it round.', diode: 'Tap a gap to add a diode. Tap it again to turn it round.' };
    const tseg = K.seg(TOOLS, tool, v => { setTool(v); sel = null; hint = HOW[v] || `Tap a gap between two dots to add ${/^[al]/.test(v) && v !== 'lamp' ? 'an' : 'a'} ${v === 'ldr' ? 'LDR' : NAME[v].toLowerCase()}.`; tell(); panel(); }), setTool = v => { tool = v; tseg.set(v); };
    root.append(tseg);
    const heat = f => { const a = [59, 130, 246], b = [239, 68, 68]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * f)).join()})`; };
    K.stage(root, { W: 800, H: 480, label: 'A grid of dots for building a circuit', down(x, y) { last = null; const k = near(x, y); if (tool !== 'hand' || (k && E[k])) save(); hit(k, true); if (tool === 'hand' && !k) { sel = null; tell(); panel(); } }, move(x, y) { if (['wire', 'rub', 'hand'].includes(tool)) hit(near(x, y), false); }, up() { last = held = null; if (past[past.length - 1] === pack()) past.pop(); },
      draw(c, dt) {
        for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) K.disc(c, OX + i * G, OY + j * G, 4, C.faint);
        const S1 = Object.values(sol), lo = Math.min(0, ...S1.map(s => Math.min(s.va, s.vb))), hi = Math.max(0, ...S1.map(s => Math.max(s.va, s.vb))), span = hi - lo;
        for (const [k, e] of Object.entries(E)) { const [x, y, v] = k.split(',').map(Number), s = sol[k] || { i: 0, v: 0, va: 0, vb: 0 }; if (e.pop > 0) e.pop -= dt; c.save(); c.translate(OX + x * G, OY + y * G); if (v) c.rotate(Math.PI / 2);
          if (colours && span > .05) { c.globalAlpha = .5; const a = heat((s.va - lo) / span), b = heat((s.vb - lo) / span); if (Math.abs(s.v) < .01) K.line(c, [[0, 0], [G, 0]], a, 15); else { K.line(c, [[0, 0], [G * .25, 0]], a, 15); K.line(c, [[G * .75, 0], [G, 0]], b, 15); } c.globalAlpha = 1; }
          if (sel === k) { c.fillStyle = 'rgba(245,158,11,.22)'; c.fillRect(6, -27, G - 12, 54); } symbol(c, e, s, G);
          const i = Math.max(-3, Math.min(3, s.i)) * (electrons ? -1 : 1); if (Math.abs(i) > .004 && e.k !== 'voltmeter') { e.p = ((e.p || 0) + i * dt * 1.6) % 1; const hide = { lamp: 21, resistor: 22, vary: 22, therm: 22, ldr: 27, ammeter: 21, diode: 15, cell: 11 }[e.k] || 0; for (const o of [0, .5]) { const q = (((e.p + o) % 1) + 1) % 1 * G; if (Math.abs(q - G / 2) >= hide) { K.disc(c, q, 0, electrons ? 7 : 5, electrons ? '#0ea5e9' : '#f59e0b'); if (electrons) K.line(c, [[q - 3, 0], [q + 3, 0]], '#fff', 2); } } } c.restore();
          const cx = OX + (v ? x : x + .5) * G, cy = OY + (v ? y + .5 : y) * G, tag = (t, dx = 24, dy = 31, col = C.soft) => K.text(c, t, cx + (v ? dx : 0), cy + (v ? 0 : dy), col, 15, v ? 'left' : 'center');
          if (e.k === 'ammeter' || e.k === 'voltmeter') { K.text(c, e.k === 'ammeter' ? 'A' : 'V', cx, cy + 1, C.ink, 18, 'center', 700); tag(e.k === 'ammeter' ? f2(s.i) + ' A' : f2(s.v) + ' V', 24, 31, C.ink); } if (e.k === 'resistor' || e.k === 'vary') tag(e.r + ' Ω', 26, 30); if (e.k === 'ldr' || e.k === 'therm') tag(sense(e.x).toFixed(0) + ' Ω', 32, 36); }
      } });
    /* ---------- graphs: I against V, or resistance against light or temperature ---------- */
    const gsay = h('p', { class: 'fun-say' }), gbox = h('div', { hidden: true }), PLOTS = { resistor: 'A straight line through the origin: current is directly proportional to potential difference, so the resistance stays the same.', lamp: 'A curve that flattens off. More current makes the filament hotter, and a hotter filament has more resistance.', diode: 'Flat, then a steep rise. It lets current through in one direction only, once the p.d. passes about 0.6 V.', ldr: 'As the light gets brighter, the resistance falls. Used in lights that come on at night.', therm: 'As it gets hotter, the resistance falls. Used in thermostats and fire alarms.' }; PLOTS.vary = PLOTS.resistor;
    root.append(gbox); K.stage(gbox, { W: 800, H: 250, label: 'A graph for the part you chose', draw(c, dt) {
      if (!plot) return; plot.t = Math.min(1, plot.t + dt / 2.5); const e = plot.e, L = 250, W0 = 480, T = 34, H0 = 186, now = E[plot.src] && E[plot.src].k === e.k ? E[plot.src] : null; K.text(c, NAME[e.k], 110, 80, C.ink, 22, 'center', 700);
      if (e.k === 'ldr' || e.k === 'therm') { const X = x => L + x / 100 * W0, Y = r => T + H0 - r / 160 * H0; K.line(c, [[L, T], [L, T + H0], [L + W0, T + H0]], C.soft, 2); K.text(c, e.k === 'ldr' ? 'light' : 'temperature', L + W0, T + H0 + 18, C.soft, 15, 'right'); K.text(c, 'resistance (Ω)', L - 4, T - 16, C.soft, 15, 'left'); const P = []; for (let x = 0; x <= 100 * plot.t; x += 2) P.push([X(x), Y(sense(x))]); if (P.length > 1) K.line(c, P, '#f59e0b', 4); if (now) K.disc(c, X(now.x), Y(sense(now.x)), 8, '#ef4444'); return; }
      const I = v => (e.k === 'lamp' ? v / lampR(v) : e.k === 'diode' ? Math.max(0, v - .6) : v / (now ? now.r : e.r)), V = e.k === 'diode' ? 2 : 6, top = e.k === 'diode' ? 1.4 : e.k === 'lamp' ? .7 : Math.max(.7, 6 / (now ? now.r : e.r)) * 1.1, X = v => L + W0 / 2 + v / V * W0 / 2, Y = i => T + H0 / 2 - i / top * H0 / 2;
      K.line(c, [[L, Y(0)], [L + W0, Y(0)]], C.soft, 2); K.line(c, [[X(0), T], [X(0), T + H0]], C.soft, 2); K.text(c, 'p.d. (V)', L + W0, Y(0) + 18, C.soft, 15, 'right'); K.text(c, 'current (A)', X(0) + 10, T - 10, C.soft, 15, 'left'); for (const s of [-1, 1]) { K.text(c, (s < 0 ? '−' : '') + V, X(s * V), Y(0) - 14, C.soft, 13, s < 0 ? 'left' : 'right'); K.text(c, (s < 0 ? '−' : '') + top.toFixed(1), X(0) + 8, Y(s * top) - s * -8, C.soft, 13, 'left'); }
      const P = []; for (let n = 0; n <= 120 * plot.t; n++) { const v = -V + n / 120 * 2 * V; P.push([X(v), Y(I(v))]); } if (P.length > 1) K.line(c, P, '#f59e0b', 4); if (now && sol[plot.src] && !now.blown) { const s = sol[plot.src], q = e.k === 'diode' && now.flip ? -1 : 1, v = e.k === 'diode' ? s.v * q : Math.abs(s.v); if (Math.abs(v) <= V) { K.disc(c, X(v), Y(I(v)), 8, '#ef4444'); K.text(c, 'yours now', X(v) + (v > V * .6 ? -14 : 14), Y(I(v)) + 18, C.soft, 14, v > V * .6 ? 'right' : 'left'); } }
    } }); gbox.append(gsay, K.btn('Close the graph', () => { gbox.hidden = true; plot = null; }));
    /* ---------- build challenges, checked by really testing your circuit ---------- */
    const kinds = (E, k) => Object.keys(E).filter(x => E[x].k === k), without = k => { const F = { ...E }; delete F[k]; return solveFor(F); }, swap = (k, o) => solveFor({ ...E, [k]: { ...E[k], ...o } });
    const GOALS = [['Two lamps. Take either one out and the other stays lit.', () => { const L = kinds(E, 'lamp'); return L.length >= 2 && L.every(k => lit(sol, k)) && L.every(k => { const o = without(k); return L.filter(x => x !== k).every(x => lit(o, x)); }); }, 'They are in parallel, so each lamp has its own complete loop.'],
      ['One switch that turns off one lamp but leaves another on.', () => { const L = kinds(E, 'lamp'); return kinds(E, 'switch').some(s => { const a = swap(s, { on: true }), b = swap(s, { on: false }); return L.some(k => lit(a, k) && !lit(b, k)) && L.some(k => lit(a, k) && lit(b, k)); }); }, 'The switch is inside one branch, so it only breaks that loop.'],
      ['A lamp that gets brighter when it gets hot.', () => kinds(E, 'therm').some(s => { const a = swap(s, { x: 0 }), b = swap(s, { x: 100 }); return kinds(E, 'lamp').some(k => Math.abs(b[k].i * b[k].v) > Math.abs(a[k].i * a[k].v) + .05); }), 'Hotter means less resistance in the thermistor, so more current flows.'],
      ['An ammeter that reads exactly 0.30 A.', () => kinds(E, 'ammeter').some(k => f2(sol[k].i) === '0.30'), 'You matched the resistance to the potential difference: R = V ÷ I.'],
      ['Two diodes, so only one of two lamps lights. Then swap which one by turning the cells round.', () => { const L = kinds(E, 'lamp'); if (kinds(E, 'diode').length < 2 || L.length < 2) return false; const F = Object.fromEntries(Object.entries(E).map(([k, e]) => [k, e.k === 'cell' ? { ...e, flip: !e.flip } : e])), o = solveFor(F), a = L.filter(k => lit(sol, k)), b = L.filter(k => lit(o, k)); return a.length === 1 && b.length === 1 && a[0] !== b[0]; }, 'Each diode only lets current through one way, so each lamp needs the cells facing its way.']];
    const gtext = h('p', { class: 'fun-res' }, ''), gnames = K.seg(GOALS.map((g, i) => [i, `Build ${i + 1}`]), -1, i => { wants = i; gtext.hidden = false; gtext.textContent = GOALS[i][0]; goal(); }); gtext.hidden = true;
    function goal() { if (wants == null) return; const [q, ok, why] = GOALS[wants]; if (ok()) gtext.replaceChildren(h('b', null, 'That works. '), why); else gtext.textContent = q; }
    const flip = (get, set, a, b) => K.btn(a, el => { set(!get()); el.textContent = get() ? b : a; tell(); });
    const goLoad = n => { lab.close(); load(n); };
    root.append(part, h('div', { class: 'fun-ctl' }, K.btn('Undo', () => { if (past.length) { E = JSON.parse(past.pop()); sel = null; shown = ''; solve(); } }), flip(() => colours, v => { colours = v; }, 'Voltage colours: off', 'Voltage colours: on'), flip(() => electrons, v => { electrons = v; }, 'Show electrons', 'Show conventional current'), K.btn('Clear the bench', () => { save(); E = {}; sel = null; solve(); })), info,
      h('p', { class: 'muted' }, 'Start from one of these:'), h('div', { class: 'fun-ctl' }, Object.keys(SETS).map(n => K.btn(n, () => goLoad(n)))));
    const slide = (o, to) => { const go = () => { if (!root.isConnected || !Object.values(E).includes(o)) return; o.x = Math.min(to, o.x + 2); shown = ''; solve(); if (o.x < to) setTimeout(go, 40); }; go(); };
    const lab = K.lab([
      { n: 'Series: take one out', q: 'Two lamps in series. You take one out. What does the other lamp do?', o: ['It goes out', 'It stays the same', 'It gets brighter'], a: 0, w: 2.5, set: () => load('Series'), go() { delete E[key(5, 1, 0)]; solve(); }, why: 'There is only one loop. Break it anywhere and the current stops everywhere.' },
      { n: 'Parallel: take one out', q: 'Two lamps in parallel. You take one out. What does the other lamp do?', o: ['It goes out', 'It stays the same', 'It gets dimmer'], a: 1, w: 2.5, set: () => load('Parallel'), go() { delete E[key(4, 0, 0)]; solve(); }, why: 'It still has its own complete loop with the full 1.5 V across it.' },
      { n: 'Parallel: add one', q: 'You add a third lamp in parallel. What happens to the reading on the ammeter by the cell?', o: ['It goes up', 'It stays the same', 'It goes down'], a: 0, w: 3, set: () => load('Parallel'), go() { run(2, 1, 5, 0); put(4, 1, 0, 'lamp'); solve(); }, why: 'Another branch is another path, so the total resistance goes down and the total current goes up.' },
      { n: 'Turn a diode round', q: 'The top lamp is lit through a diode. You turn the diode round. What does the lamp do?', o: ['It stays lit', 'It gets dimmer', 'It goes out'], a: 2, w: 2.5, set: () => load('Diodes'), go() { E[key(5, 0, 0)].flip = !E[key(5, 0, 0)].flip; solve(); }, why: 'A diode has a very high resistance in the reverse direction, so almost no current flows.' },
      { n: 'Heat a thermistor', q: 'You heat the thermistor. What does the lamp do?', o: ['It gets brighter', 'It gets dimmer', 'It stays the same'], a: 0, w: 4, set: () => load('Heat sensor'), go: () => slide(E[key(5, 1, 0)], 100), why: 'Its resistance falls as it gets hotter, so the current in the loop goes up.' },
      { n: 'A second cell', q: 'You add a second cell facing the same way. What happens to the current?', o: ['It exactly doubles', 'It goes up, but does not double', 'It stays the same'], a: 1, w: 3, set: () => load('Series'), go() { put(5, 4, 0, 'cell'); solve(); }, why: 'Twice the p.d. pushes more current. But the lamps get hotter, so their resistance goes up too. With fixed resistors it would double.' }]);
    root.append(lab, h('section', { class: 'fun-lab' }, h('b', null, 'Build it'), h('p', { class: 'muted' }, 'Pick one and build it your way. The bench tests your circuit as you go.'), gnames, gtext)); load('Series'); past = [];
    this.lab = lab;
    this.test = () => { const rd = () => Object.fromEntries(Object.entries(E).filter(([, e]) => !['wire', 'switch'].includes(e.k)).map(([k, e]) => [e.k + ' ' + k, [+f2(sol[k].i), +f2(sol[k].v)]])), o = {}; for (const n of Object.keys(SETS)) { load(n); o[n] = rd(); } const g = []; load('Parallel'); g.push(GOALS[0][1]()); load('Series'); g.push(GOALS[0][1]()); load('Heat sensor'); g.push(GOALS[2][1]()); load('Diodes'); g.push(GOALS[4][1]()); load('Parallel'); put(3, 0, 0, 'switch', { on: true }); solve(); g.push(GOALS[1][1]()); o.goals = g;
      E = {}; loop(1, 1, 7, 3); for (let i = 1; i < 6; i++) put(i, 4, 0, 'cell'); const L = put(4, 1, 0, 'lamp'); solve(); o.blows = [E[L].blown, f2(sol[L].i)]; load('Series'); return o; };
  } });
