/* Fun · Particle box: states of matter, gas pressure, rates of reaction. The heating curve uses real values for 1 kg of water
   (kJ): ice 2.1 per °C, melting 334, water 4.2 per °C, boiling 2260, steam 2.0 per °C. The particles are a picture, not to scale. */
'use strict';
FUN.add({ id: 'particles', t: 'Particle box', c: '#0ea5e9', d: 'Heat it, cool it, make it react.',
  art: '<rect x="22" y="12" width="76" height="56" rx="8" fill="none" stroke="#0ea5e9" stroke-width="3"/><g fill="#0ea5e9"><circle cx="36" cy="58" r="6"/><circle cx="50" cy="58" r="6"/><circle cx="64" cy="58" r="6"/><circle cx="43" cy="46" r="6"/><circle cx="58" cy="45" r="6"/></g><g fill="#f97316"><circle cx="82" cy="28" r="6"/><circle cx="44" cy="24" r="6"/></g>',
  see: ['Heat the ice and watch the temperature stop rising while it melts. The energy is separating the particles, not making them faster.', 'In Gas, cool the box to −273 °C. The particles stop, and so does the pressure.', 'In Reaction, run it cold, then hot. The curve gets steeper but finishes at the same height.', 'Add the catalyst: the same collisions, but more of them have enough energy.'],
  topics: ['d-p-particles', 'c-rates', 'd-c-energy'],
  make(root, K) {
    const C = K.colours(), info = K.say(), ctl = h('div', { class: 'fun-ctl' }), R = Math.random;
    let mode = 'states', P = [], E = 0, power = 0, Tg = 20, pressure = [], hits = 0;
    const BX = 20, BY = 20, BW = 440, BH = 440, r = 13;
    /* ----- states ----- */
    const N = 56, SEGS = [[42, -20, 0], [334, 0, 0], [420, 0, 100], [2260, 100, 100], [60, 100, 130]], TOT = SEGS.reduce((a, s) => a + s[0], 0);
    let trace = [];
    const at = e => { let x = e; for (let i = 0; i < SEGS.length; i++) { const [q, a, b] = SEGS[i]; if (x <= q || i === SEGS.length - 1) return { seg: i, f: Math.min(1, x / q), T: a + (b - a) * Math.min(1, x / q) }; x -= q; } };
    function resetStates() { E = 0; trace = [[0, -20]]; P = [...Array(N)].map((_, i) => { const c = i % 14, ro = Math.floor(i / 14), x = BX + 38 + c * 28 + (ro % 2) * 13, y = BY + BH - r - 2 - ro * 25; return { x, y, hx: x, hy: y, vx: 0, vy: 0, o: R() }; }); const ord = P.map((_, i) => i).sort((a, b) => P[a].hy - P[b].hy || R() - .5); ord.forEach((i, k) => { P[i].o = (k + .5) / N; }); }
    function stepStates(dt) {
      E = Math.max(0, Math.min(TOT, E + power * 75 * dt));
      const s = at(E), melted = s.seg < 1 ? 0 : s.seg === 1 ? s.f : 1, boiled = s.seg < 3 ? 0 : s.seg === 3 ? s.f : 1;
      if (power) { const l = trace[trace.length - 1]; if (Math.abs(l[0] - E) > 8) { if (power < 0) while (trace.length > 1 && trace[trace.length - 1][0] > E) trace.pop(); else trace.push([E, s.T]); } }
      const jig = 14 + (s.T + 20) * .35, sub = 3, d = dt / sub;
      for (let k = 0; k < sub; k++) {
        for (const p of P) {
          p.st = p.o < boiled ? 2 : p.o < melted ? 1 : 0;
          if (p.st === 0) { p.vx += (p.hx - p.x) * 260 * d + (R() - .5) * jig * 40 * d; p.vy += (p.hy - p.y) * 260 * d + (R() - .5) * jig * 40 * d; p.vx *= 1 - 5 * d; p.vy *= 1 - 5 * d; }
          else if (p.st === 1) { p.vy += 520 * d; p.vx += (R() - .5) * 2600 * d; p.vy += (R() - .5) * 1500 * d; p.vx *= 1 - 1.6 * d; p.vy *= 1 - 1.6 * d; }
          else { let v = Math.hypot(p.vx, p.vy) || 1; if (p.was !== 2) { p.vy = -200 - R() * 90; p.vx = (R() - .5) * 200; v = Math.hypot(p.vx, p.vy); } const want = 235 + (s.T - 100); p.vx *= 1 + (want / v - 1) * Math.min(1, 3 * d); p.vy *= 1 + (want / v - 1) * Math.min(1, 3 * d); }
          p.was = p.st; p.x += p.vx * d; p.y += p.vy * d; wall(p);
        }
        push(P, 1);
      }
      return s;
    }
    function wall(p, bounce = 1) {
      let hit = 0; const b = p.st === 1 ? .3 : bounce;
      if (p.x < BX + r) { p.x = BX + r; p.vx = Math.abs(p.vx) * b; hit = 1; } if (p.x > BX + BW - r) { p.x = BX + BW - r; p.vx = -Math.abs(p.vx) * b; hit = 1; }
      if (p.y < BY + r) { p.y = BY + r; p.vy = Math.abs(p.vy) * b; hit = 1; } if (p.y > BY + BH - r) { p.y = BY + BH - r; p.vy = -Math.abs(p.vy) * b; hit = 1; }
      return hit;
    }
    /* overlapping particles move apart and swap the speed along the line between them (equal masses) */
    function push(A, e, on) {
      for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
        const a = A[i], b = A[j]; let dx = b.x - a.x, dy = b.y - a.y; const q = dx * dx + dy * dy; if (q >= 4 * r * r || q === 0) continue;
        const d = Math.sqrt(q), o = (2 * r - d) / 2; dx /= d; dy /= d; a.x -= dx * o; a.y -= dy * o; b.x += dx * o; b.y += dy * o;
        const v = (a.vx - b.vx) * dx + (a.vy - b.vy) * dy; if (v <= 0) continue;
        const el = a.st === 1 || b.st === 1 ? .55 : e; a.vx -= dx * v * el; a.vy -= dy * v * el; b.vx += dx * v * el; b.vy += dy * v * el;
        if (on) on(a, b, v);
      }
    }
    /* ----- gas ----- */
    const kelvin = () => Tg + 273;
    const speedNow = () => 200 * Math.sqrt(kelvin() / 293);
    const fly = (n, k) => [...Array(n)].map(() => { const a = R() * 7; return { x: BX + r + R() * (BW - 2 * r), y: BY + r + R() * (BH - 2 * r), vx: Math.cos(a) * (.4 + R()), vy: Math.sin(a) * (.4 + R()), k, st: 2 }; });
    /* keep the average kinetic energy at the chosen temperature without making every particle the same speed */
    function thermo(A, want) { const m = Math.sqrt(A.reduce((s, p) => s + p.vx * p.vx + p.vy * p.vy, 0) / A.length) || 1, f = want / m; for (const p of A) { p.vx *= f; p.vy *= f; } }
    /* ----- reaction ----- */
    let hot = 25, conc = 24, cat = false, go = false, t = 0, runs = [], cur = [], bumps = 0, wins = 0; const NB = 14, EA = 330, EAC = 215;
    function resetRx() { P = [...fly(conc, 'a'), ...fly(NB, 'b')]; if (cur.length > 4) runs = [...runs, cur].slice(-2); cur = [[0, 0]]; cur.tag = `${hot} °C${cat ? ', catalyst' : ''}`; t = 0; bumps = wins = 0; go = false; }
    const vRx = () => 175 * Math.sqrt((hot + 273) / 298) * (1 + (hot - 25) / 260); /* the change with temperature is stretched so you can see it */
    function controls() {
      ctl.replaceChildren(); info.set('');
      if (mode === 'states') { resetStates(); power = 0; const s = K.slider('Heater', -1, 1, .1, 0, v => (v > 0 ? 'heating' : v < 0 ? 'cooling' : 'off'), v => { power = v; }); ctl.append(s, K.btn('Start again as ice', () => { resetStates(); power = 0; s.set(0); })); }
      else if (mode === 'gas') { Tg = 20; P = fly(26, 'g'); pressure = []; hits = 0; ctl.append(K.slider('Temperature of the gas', -273, 500, 1, 20, v => `${String(v).replace('-', '−')} °C = ${v + 273} K`, v => { Tg = v; })); }
      else { runs = []; cur = []; resetRx(); const go1 = K.btn('Start', b => { if (P.every(p => p.k !== 'b')) resetRx(); go = !go; b.textContent = go ? 'Pause' : 'Start'; }, 'primary sm'), again = () => { resetRx(); go1.textContent = 'Start'; };
        ctl.append(K.slider('Temperature', 5, 85, 5, hot, v => v + ' °C', v => { hot = v; again(); }), K.slider('Concentration of blue', 14, 44, 5, conc, v => (v < 20 ? 'low' : v < 32 ? 'medium' : 'high'), v => { conc = v; again(); }),
          K.btn(cat ? 'Catalyst: in' : 'Catalyst: out', b => { cat = !cat; b.textContent = cat ? 'Catalyst: in' : 'Catalyst: out'; again(); }), go1, K.btn('Run again', again)); }
    }
    const GX = 520, GY = 60, GW = 250, GH = 300;
    const axes = (c, xl, yl) => { K.line(c, [[GX, GY], [GX, GY + GH], [GX + GW, GY + GH]], C.soft, 2); K.text(c, xl, GX + GW / 2, GY + GH + 40, C.soft, 15); K.text(c, yl, GX - 4, GY - 24, C.soft, 15, 'left'); };
    root.append(K.seg([['states', 'Solid, liquid, gas'], ['gas', 'Gas pressure'], ['rx', 'Reaction']], mode, v => { mode = v; controls(); }));
    K.stage(root, { label: 'A box of moving particles with a graph beside it', draw(c, dt) {
      c.fillStyle = C.wash; c.fillRect(BX, BY, BW, BH); c.strokeStyle = C.soft; c.lineWidth = 3; c.strokeRect(BX, BY, BW, BH);
      if (mode === 'states') {
        const s = stepStates(dt), X = e => GX + e / TOT * GW, Y = T => GY + GH - (T + 30) / 170 * GH;
        for (const p of P) K.disc(c, p.x, p.y, r, p.st === 2 ? '#f97316' : p.st === 1 ? '#0ea5e9' : '#64748b');
        axes(c, 'energy supplied', 'temperature (°C)');
        for (const T of [0, 100]) { K.line(c, [[GX, Y(T)], [GX + GW, Y(T)]], C.faint, 1.5); K.text(c, String(T), GX - 8, Y(T), C.soft, 14, 'right'); }
        K.line(c, [...trace.map(q => [X(q[0]), Y(q[1])]), [X(E), Y(s.T)]], '#0ea5e9', 4); K.disc(c, X(E), Y(s.T), 7, '#f97316'); K.text(c, `${Math.round(s.T)} °C`.replace('-', '−'), GX + GW / 2, GY + GH + 76, C.ink, 26);
        info.set(['Ice: the particles are held in a pattern and vibrate about fixed positions.', 'Melting: the temperature stays at 0 °C. The energy is overcoming the forces that hold the pattern together.', 'Water: the particles are still close together, but they can slide past each other.', 'Boiling: the temperature stays at 100 °C. This takes far more energy than melting, because the particles have to separate completely.', 'Steam: the particles are far apart and move quickly in all directions.'][s.seg]);
      } else if (mode === 'gas') {
        const v = speedNow(), k = kelvin(), sub = 2; if (k > 0) { thermo(P, Math.max(1, v)); for (let i = 0; i < sub; i++) { for (const p of P) { p.x += p.vx * dt / sub; p.y += p.vy * dt / sub; if (wall(p)) { p.f = .25; hits++; } } push(P, 1); } }
        for (const p of P) { if (p.f > 0) { p.f -= dt; c.strokeStyle = '#f97316'; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, r + 5, 0, 7); c.stroke(); } K.disc(c, p.x, p.y, r, '#0ea5e9'); }
        const kpa = 100 * k / 293, X = q => GX + q / 800 * GW, Y = q => GY + GH - q / 280 * GH; axes(c, 'temperature (K)', 'pressure (kPa)');
        K.line(c, [[X(0), Y(0)], [X(773), Y(100 * 773 / 293)]], C.faint, 3); K.line(c, [[X(0), Y(0)], [X(k), Y(kpa)]], '#0ea5e9', 4); K.disc(c, X(k), Y(kpa), 8, '#f97316'); K.text(c, `${Math.round(kpa)} kPa`, GX + GW / 2, GY + GH + 76, C.ink, 26);
        info.set(k <= 0 ? 'Absolute zero, −273 °C or 0 K: the particles have stopped, so nothing hits the walls and there is no pressure.' : 'Each orange ring is a particle hitting a wall. Hotter gas means faster particles, which hit the walls harder and more often, so the pressure goes up. The box stays the same size.');
      } else {
        const ea = cat ? EAC : EA; if (go) { t += dt; thermo(P, vRx()); for (const p of P) { p.x += p.vx * dt; p.y += p.vy * dt; wall(p); }
          push(P, 1, (a, b, v) => { const pr = a.k + b.k; if (pr !== 'ab' && pr !== 'ba') return; bumps++; if (v >= ea) { wins++; a.k = b.k = 'c'; a.f = b.f = .5; } else a.m = b.m = .2; }); cur.push([t, P.filter(p => p.k === 'c').length / 2]); }
        for (const p of P) { if (p.f > 0) { p.f -= dt; K.disc(c, p.x, p.y, r + 12, 'rgba(250,204,21,.55)'); } K.disc(c, p.x, p.y, r, p.k === 'a' ? '#0ea5e9' : p.k === 'b' ? '#ef4444' : '#22c55e'); }
        const X = q => GX + Math.min(1, q / Math.max(30, t)) * GW, Y = q => GY + GH - q / (NB * 1.15) * GH; axes(c, 'time (s)', 'amount of product');
        runs.forEach((R0, i) => { K.line(c, R0.filter((_, j) => j % 6 === 0).map(q => [X(q[0]), Y(q[1])]), i === runs.length - 1 ? C.soft : C.faint, 2.5); }); if (cur.length > 1) K.line(c, cur.filter((_, j) => j % 4 === 0 || j === cur.length - 1).map(q => [X(q[0]), Y(q[1])]), '#22c55e', 4);
        K.text(c, `${wins} of ${bumps} collisions reacted`, GX + GW / 2, GY + GH + 76, C.ink, 18);
        info.set(P.every(p => p.k !== 'b') ? 'All the red is used up, so the reaction has finished. Change something and run it again: the grey line is your last run.' : 'Blue and red only react if they collide with enough energy, the activation energy. A yellow flash is a successful collision.');
      }
    } });
    root.append(ctl, info); controls();
  } });
