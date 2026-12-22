/* Fun · Circuit bench. Parts sit between neighbouring dots. The circuit is solved properly (nodal analysis) every time it changes,
   so any series or parallel arrangement gives the right currents and p.d.s. Each cell is 1.5 V, each lamp is treated as a fixed 5 Ω. */
'use strict';
FUN.add({ id: 'circuit', t: 'Circuit bench', c: '#f59e0b', d: 'Draw a circuit and watch the charge flow.',
  art: '<path d="M25 20h70v42H25z" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="60" cy="20" r="11" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/><path d="M53 13l14 14M67 13L53 27" stroke="#f59e0b" stroke-width="3"/><path d="M55 52v20M65 56v12" stroke="#f59e0b" stroke-width="4"/>',
  see: ['Load Series, then tap one lamp with the rubber. Both lamps go out, because there is only one path.', 'Load Parallel and rub out one lamp. The other stays just as bright.', 'Add a second cell in line with the first. What happens to the current?', 'Put an ammeter in different places in a series circuit. It reads the same everywhere.'],
  topics: ['d-p-electric', 'p-ohm', 'p-power-vi'],
  make(root, K) {
    const C = K.colours(), G = 80, OX = 40, OY = 40, NX = 10, NY = 6, info = K.say(), key = (x, y, v) => `${x},${y},${v ? 1 : 0}`;
    let E = {}, tool = 'wire', sel = null, sol = {}, last = null, ph = 0;
    const R = { wire: 1e-4, ammeter: 1e-4, lamp: 5, voltmeter: 1e7, cell: 1e-3 }, NAMES = { wire: 'Wire', cell: 'Cell', lamp: 'Lamp', resistor: 'Resistor', switch: 'Switch', ammeter: 'Ammeter', voltmeter: 'Voltmeter' };
    const res = e => (e.k === 'resistor' ? e.r : e.k === 'switch' ? (e.on ? 1e-4 : 1e9) : R[e.k]);
    const ends = k => { const [x, y, v] = k.split(',').map(Number); return [[x, y], v ? [x, y + 1] : [x + 1, y]]; };
    /* conductance matrix with a tiny leak at every dot, so a part that is not connected to anything is still solvable */
    function solve() {
      const id = {}, ks = Object.keys(E), nd = p => (id[p] ??= Object.keys(id).length); ks.forEach(k => ends(k).forEach(p => nd(p.join())));
      const n = Object.keys(id).length, A = [...Array(n)].map((_, i) => { const r = Array(n + 1).fill(0); r[i] = 1e-9; return r; });
      for (const k of ks) { const e = E[k], [a, b] = ends(k).map(p => id[p.join()]), g = 1 / res(e), I = e.k === 'cell' ? 1.5 * g * (e.flip ? -1 : 1) : 0; A[a][a] += g; A[b][b] += g; A[a][b] -= g; A[b][a] -= g; A[b][n] += I; A[a][n] -= I; }
      for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; if (f) for (let m = i; m <= n; m++) A[j][m] -= f * A[i][m]; } }
      const V = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let j = i + 1; j < n; j++) s -= A[i][j] * V[j]; V[i] = s / A[i][i]; }
      sol = {}; for (const k of ks) { const e = E[k], [a, b] = ends(k).map(p => V[id[p.join()]]), emf = e.k === 'cell' ? 1.5 * (e.flip ? -1 : 1) : 0; sol[k] = { v: a - b, i: (a - b + emf) / res(e) }; } /* i > 0 flows from the first dot to the second */
      tell();
    }
    const f2 = v => (Math.abs(v) < .005 ? 0 : Math.abs(v)).toFixed(2);
    function tell() {
      const ks = Object.keys(E), top = Math.max(0, ...ks.map(k => (E[k].k === 'cell' ? Math.abs(sol[k].i) : 0)));
      if (top > 20) return info.set('That is a short circuit: there is a path with almost no resistance, so a huge current flows. A real cell would get hot. Break that path or put a lamp in it.');
      if (sel && E[sel]) { const e = E[sel], s = sol[sel], i = Math.abs(s.i), v = Math.abs(s.v);
        if (e.k === 'voltmeter') return info.set(`Voltmeter: ${f2(v)} V. It is connected across a part, in parallel.`); if (e.k === 'ammeter') return info.set(`Ammeter: ${f2(i)} A. It is connected in line, in series.`);
        if (e.k === 'lamp' || e.k === 'resistor') return info.set(`${NAMES[e.k]} (${res(e)} Ω): current ${f2(i)} A, potential difference ${f2(v)} V, power ${f2(i * v)} W. Check it: V = I × R.`);
        return info.set(`${NAMES[e.k]}: current ${f2(i)} A.`); }
      if (!ks.length) return info.set('Pick Wire and drag from dot to dot. Then pick a part and tap a gap between two dots.');
      info.set(ks.some(k => E[k].k === 'lamp' && Math.abs(sol[k].i) > .02) ? 'The moving dots show conventional current, from + to −. Electrons really move the other way. Tap a part with the hand to see its numbers.' : ks.some(k => E[k].k === 'cell') ? 'No current yet. It needs a complete loop with a cell in it, and any switch closed.' : 'Nothing flows without a cell. Add one to push the charge round.');
    }
    function near(x, y) { let b = null, bd = 30; for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (const v of [0, 1]) { if (v ? j === NY - 1 : i === NX - 1) continue; const cx = OX + i * G + (v ? 0 : G / 2), cy = OY + j * G + (v ? G / 2 : 0), d = Math.hypot((x - cx) * (v ? 1 : .8), (y - cy) * (v ? .8 : 1)); if (d < bd) { bd = d; b = key(i, j, v); } } return b; }
    function hit(k, first) {
      if (!k || k === last) return; last = k; const e = E[k];
      if (tool === 'rub') { delete E[k]; if (sel === k) sel = null; } else if (tool === 'hand') { if (!first) return; sel = e ? k : null; if (e && e.k === 'switch') e.on = !e.on; if (e && e.k === 'resistor' && e.seen) e.r = { 5: 10, 10: 20, 20: 5 }[e.r]; if (e) e.seen = 1; }
      else if (tool === 'wire') { if (!e) E[k] = { k: 'wire' }; } else { if (!first) return; if (e && e.k === tool) { if (tool === 'cell') e.flip = !e.flip; else if (tool === 'switch') e.on = !e.on; } else E[k] = tool === 'resistor' ? { k: tool, r: 10 } : { k: tool }; sel = k; }
      solve();
    }
    const run = (x, y, n, v, k = 'wire') => { for (let i = 0; i < n; i++) E[key(v ? x : x + i, v ? y + i : y, v)] = { k }; };
    const SETS = {
      Series: () => { run(2, 1, 5, 0); run(2, 4, 5, 0); run(2, 1, 3, 1); run(7, 1, 3, 1); E[key(4, 4, 0)] = { k: 'cell' }; E[key(3, 1, 0)] = { k: 'lamp' }; E[key(5, 1, 0)] = { k: 'lamp' }; E[key(2, 2, 1)] = { k: 'ammeter' }; },
      Parallel: () => { run(2, 0, 5, 0); run(2, 2, 5, 0); run(2, 4, 5, 0); run(2, 0, 4, 1); run(7, 0, 4, 1); E[key(4, 4, 0)] = { k: 'cell' }; E[key(4, 0, 0)] = { k: 'lamp' }; E[key(4, 2, 0)] = { k: 'lamp' }; E[key(2, 3, 1)] = { k: 'ammeter' }; },
      'Two cells and a switch': () => { run(2, 1, 5, 0); run(2, 4, 5, 0); run(2, 1, 3, 1); run(7, 1, 3, 1); run(3, 0, 1, 1); run(5, 0, 1, 1); run(3, 0, 2, 0); E[key(3, 0, 0)] = { k: 'voltmeter' }; E[key(3, 4, 0)] = { k: 'cell' }; E[key(4, 4, 0)] = { k: 'cell' }; E[key(3, 1, 0)] = { k: 'lamp' }; E[key(7, 2, 1)] = { k: 'switch' }; }
    };
    const load = n => { E = {}; sel = null; SETS[n](); solve(); };
    function part(c, e, s, L) { /* drawn along the x axis from 0 to L, in exam symbols */
      const m = L / 2, w = 3.5, ln = (...p) => K.line(c, p, C.ink, w), gap = a => { ln([0, 0], [m - a, 0]); ln([m + a, 0], [L, 0]); };
      if (e.k === 'wire') return ln([0, 0], [L, 0]);
      if (e.k === 'cell') { gap(6); const q = e.flip ? -1 : 1; K.line(c, [[m + 6 * q, -19], [m + 6 * q, 19]], C.ink, 3.5); K.line(c, [[m - 6 * q, -10], [m - 6 * q, 10]], C.ink, 7); K.text(c, '+', m + 19 * q, -17, C.ink, 17); return; }
      if (e.k === 'resistor') { gap(20); c.lineWidth = w; c.strokeStyle = C.ink; c.strokeRect(m - 20, -9, 40, 18); return; }
      if (e.k === 'switch') { gap(17); K.disc(c, m - 17, 0, 4.5, C.ink); K.disc(c, m + 17, 0, 4.5, C.ink); ln([m - 17, 0], e.on ? [m + 17, 0] : [m + 12, -21]); return; }
      gap(18); if (e.k === 'lamp') { const p = Math.min(1, Math.abs(s.i * s.v) / .45), g = Math.sqrt(p); if (g > .05) { const gr = c.createRadialGradient(m, 0, 6, m, 0, 26 + 44 * g); gr.addColorStop(0, `rgba(250,204,21,${.9 * g})`); gr.addColorStop(1, 'rgba(250,204,21,0)'); c.fillStyle = gr; c.beginPath(); c.arc(m, 0, 26 + 44 * g, 0, 7); c.fill(); } }
      c.beginPath(); c.arc(m, 0, 18, 0, 7); c.fillStyle = C.card; if (e.k !== 'lamp') c.fill(); c.lineWidth = w; c.strokeStyle = C.ink; c.stroke(); if (e.k === 'lamp') { ln([m - 12, -12], [m + 12, 12]); ln([m + 12, -12], [m - 12, 12]); }
    }
    const TOOLS = [['hand', 'Hand'], ['wire', 'Wire'], ['cell', 'Cell'], ['lamp', 'Lamp'], ['resistor', 'Resistor'], ['switch', 'Switch'], ['ammeter', 'Ammeter'], ['voltmeter', 'Voltmeter'], ['rub', 'Rubber']];
    root.append(K.seg(TOOLS, tool, v => { tool = v; sel = null; solve(); info.set({ hand: 'Tap a part to see its numbers. Tap a switch to open or close it, or a resistor again to change it.', wire: 'Drag from dot to dot to draw a wire.', rub: 'Drag over anything to rub it out.', cell: 'Tap a gap to add a cell. Tap it again to turn it round.' }[v] || `Tap a gap between two dots to add ${/^[aeiou]/.test(v) ? 'an' : 'a'} ${v}.`); }));
    K.stage(root, { W: 800, H: 480, label: 'A grid of dots for building a circuit', down(x, y) { last = null; hit(near(x, y), true); }, move(x, y) { if (tool === 'wire' || tool === 'rub') hit(near(x, y), false); }, up() { last = null; },
      draw(c, dt) {
        ph += dt; for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) K.disc(c, OX + i * G, OY + j * G, 4, C.faint);
        for (const [k, e] of Object.entries(E)) { const [x, y, v] = k.split(',').map(Number), s = sol[k] || { i: 0, v: 0 }; c.save(); c.translate(OX + x * G, OY + y * G); if (v) c.rotate(Math.PI / 2); if (sel === k) { c.fillStyle = 'rgba(245,158,11,.22)'; c.fillRect(6, -25, G - 12, 50); } part(c, e, s, G);
          const i = Math.max(-3, Math.min(3, s.i)); if (Math.abs(i) > .004 && e.k !== 'voltmeter') { e.p = ((e.p || 0) + i * dt * 1.6) % 1; const hide = ['lamp', 'resistor', 'ammeter'].includes(e.k) ? 21 : e.k === 'cell' ? 11 : 0; for (const o of [0, .5]) { const q = (((e.p + o) % 1) + 1) % 1 * G; if (Math.abs(q - G / 2) >= hide) K.disc(c, q, 0, 5, '#f59e0b'); } } c.restore();
          if (e.k === 'ammeter' || e.k === 'voltmeter') { const cx = OX + (v ? x : x + .5) * G, cy = OY + (v ? y + .5 : y) * G; K.text(c, e.k === 'ammeter' ? 'A' : 'V', cx, cy + 1, C.ink, 18, 'center', 700); K.text(c, e.k === 'ammeter' ? f2(s.i) + ' A' : f2(s.v) + ' V', cx + (v ? 24 : 0), cy + (v ? 0 : 31), C.ink, 15, v ? 'left' : 'center'); }
          if (e.k === 'resistor') K.text(c, e.r + ' Ω', OX + (v ? x : x + .5) * G + (v ? 16 : 0), OY + (v ? y + .5 : y) * G + (v ? 0 : 24), C.soft, 14, v ? 'left' : 'center'); }
      } });
    root.append(h('div', { class: 'fun-ctl' }, Object.keys(SETS).map(n => K.btn(n, () => load(n))), K.btn('Clear the bench', () => { E = {}; sel = null; solve(); })), info); load('Series');
    this.test = () => { const g = n => { load(n); return Object.fromEntries(Object.entries(E).filter(([, e]) => ['lamp', 'ammeter', 'cell', 'voltmeter'].includes(e.k)).map(([k, e]) => [e.k + k, [+f2(sol[k].i), +f2(sol[k].v)]])); }; const o = { s: g('Series'), p: g('Parallel') }; load('Two cells and a switch'); o.open = Object.keys(E).map(k => +f2(sol[k].i)).reduce((a, b) => Math.max(a, b)); Object.values(E).find(e => e.k === 'switch').on = true; solve(); o.two = Object.entries(E).filter(([, e]) => ['lamp', 'voltmeter'].includes(e.k)).map(([k]) => [+f2(sol[k].i), +f2(sol[k].v)]); return o; };
  } });
