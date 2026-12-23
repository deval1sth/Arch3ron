/* Fun · Particle box: states of matter, gas pressure, diffusion, rates of reaction. Melting and boiling points and the shape of each
   heating curve use real values per kg; the particles are a picture, not to scale. The pressure needle adds up real hits on the walls. */
'use strict';
FUN.add({ id: 'particles', t: 'Particle box', c: '#0ea5e9', d: 'Melt it, stir it, burst it, make it react.',
  art: '<rect x="22" y="12" width="76" height="56" rx="8" fill="none" stroke="#0ea5e9" stroke-width="3"/><g fill="#0ea5e9"><circle cx="36" cy="58" r="6"/><circle cx="50" cy="58" r="6"/><circle cx="64" cy="58" r="6"/><circle cx="43" cy="46" r="6"/><circle cx="58" cy="45" r="6"/></g><g fill="#f97316"><circle cx="82" cy="28" r="6"/><circle cx="44" cy="24" r="6"/></g>',
  see: ['Put your pen in the box and stir. Try it in a solid, then in a gas.', 'Follow one particle in the gas. Its path is a random zigzag.', 'Pump in lots of gas, then heat it until the lid blows off.', 'Race a lump against a powder, then try to beat your fastest reaction.'],
  topics: ['d-p-particles', 'c-rates', 'd-c-energy', 'b-transport'],
  make(root, K) {
    const C = K.colours(), info = K.say(), ctl = h('div', { class: 'fun-ctl' }), R = Math.random, BX = 20, BY = 20, BW = 440, BH = 440, neg = v => String(v).replace('-', '−'), cap = s => s[0].toUpperCase() + s.slice(1);
    let mode = 'states', P = [], r = 13, stir = null, follow = false, trail = [], open = false;
    /* ---------- moving and bumping ---------- */
    function wall(p, x0 = BX, x1 = BX + BW) {
      let hit = 0; const b = p.st === 1 ? .3 : 1;
      if (p.x < x0 + r) { p.x = x0 + r; hit += Math.abs(p.vx); p.vx = Math.abs(p.vx) * b; } else if (p.x > x1 - r) { p.x = x1 - r; hit += Math.abs(p.vx); p.vx = -Math.abs(p.vx) * b; }
      if (p.y < BY + r && !open) { p.y = BY + r; hit += Math.abs(p.vy); p.vy = Math.abs(p.vy) * b; } else if (p.y > BY + BH - r) { p.y = BY + BH - r; hit += Math.abs(p.vy); p.vy = -Math.abs(p.vy) * b; }
      return hit;
    }
    /* overlapping particles move apart and swap speed along the line between them; a fixed one (p.fix) does not budge */
    function push(A, on) {
      for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
        const a = A[i], b = A[j]; if (a.fix && b.fix) continue; let dx = b.x - a.x, dy = b.y - a.y; const q = dx * dx + dy * dy; if (q >= 4 * r * r || q === 0) continue;
        const d = Math.sqrt(q), o = 2 * r - d, wa = a.fix ? 0 : b.fix ? 1 : .5; dx /= d; dy /= d; a.x -= dx * o * wa; a.y -= dy * o * wa; b.x += dx * o * (1 - wa); b.y += dy * o * (1 - wa);
        const v = (a.vx - b.vx) * dx + (a.vy - b.vy) * dy; if (v <= 0) continue; const e = (a.st === 1 || b.st === 1 ? 1.1 : 2) * v;
        a.vx -= dx * e * wa; a.vy -= dy * e * wa; b.vx += dx * e * (1 - wa); b.vy += dy * e * (1 - wa); if (on) on(a, b, v);
      }
    }
    const stirring = dt => { if (stir) for (const p of P) { if (p.fix) continue; const dx = p.x - stir[0], dy = p.y - stir[1], d = Math.hypot(dx, dy) || 1; if (d < 75) { p.vx += dx / d * 2600 * dt; p.vy += dy / d * 2600 * dt; } } };
    const fly = (n, k, x0 = BX, x1 = BX + BW) => [...Array(n)].map(() => { const a = R() * 7, s = 100 * (.4 + R()); return { x: x0 + r + R() * (x1 - x0 - 2 * r), y: BY + r + R() * (BH - 2 * r), vx: Math.cos(a) * s, vy: Math.sin(a) * s, k, st: 2 }; });
    /* hold the average kinetic energy at the chosen temperature without making every particle the same speed */
    function thermo(A, want) { const M = A.filter(p => !p.fix); if (!M.length) return; const f = want / (Math.sqrt(M.reduce((s, p) => s + p.vx * p.vx + p.vy * p.vy, 0) / M.length) || 1); for (const p of M) { p.vx *= f; p.vy *= f; } }

    /* ---------- solid, liquid, gas: [lowest, melts, boils, highest °C, then kJ per kg: solid, melting, liquid, boiling, gas] ---------- */
    const N = 56, SUB = { Water: [-20, 0, 100, 130, 2.1, 334, 4.2, 2260, 2], Oxygen: [-230, -219, -183, -165, 1.4, 13.9, 1.7, 213, .92], Lead: [150, 327, 1749, 1900, .13, 23, .14, 859, .1] };
    let sub = 'Water', E = 0, power = 0, SEG = [], TOT = 1, trace = [], heat;
    const at = e => { let x = e; for (let i = 0; i < 5; i++) { const [q, a, b] = SEG[i]; if (x <= q || i === 4) return { seg: i, f: Math.min(1, x / q), T: a + (b - a) * Math.min(1, x / q) }; x -= q; } };
    function resetStates(start = 0) {
      const [lo, mp, bp, hi, cs, lf, cl, lv, cg] = SUB[sub]; r = 13; SEG = [[cs * (mp - lo), lo, mp], [lf, mp, mp], [cl * (bp - mp), mp, bp], [lv, bp, bp], [cg * (hi - bp), bp, hi]]; TOT = SEG.reduce((a, s) => a + s[0], 0); power = 0; E = start * SEG[0][0]; trace = [[0, lo], [E, at(E).T]];
      P = [...Array(N)].map((_, i) => { const ro = Math.floor(i / 14), x = BX + 32 + (i % 14) * 28 + (ro % 2) * 13, y = BY + BH - r - 2 - ro * 25; return { x, y, hx: x, hy: y, vx: 0, vy: 0, o: 0, st: 0 }; });
      P.map((_, i) => i).sort((a, b) => P[a].hy - P[b].hy || R() - .5).forEach((i, k) => { P[i].o = (k + .5) / N; });
    }
    function stepStates(dt) {
      const was = at(E).seg; E = Math.max(0, Math.min(TOT, E + power * TOT / 38 * dt)); const s = at(E), melted = s.seg < 1 ? 0 : s.seg === 1 ? s.f : 1, boiled = s.seg < 3 ? 0 : s.seg === 3 ? s.f : 1, warm = (s.T - SEG[0][1]) / (SEG[4][2] - SEG[0][1]);
      if (power > 0) { if (s.seg !== was) { let e = 0; for (let i = 0; i < s.seg; i++) e += SEG[i][0]; trace.push([e, SEG[s.seg][1]]); } } else while (trace.length > 1 && trace[trace.length - 1][0] > E) trace.pop();
      const jig = 14 + warm * 52, d = dt / 3;
      for (let k = 0; k < 3; k++) {
        stirring(d);
        for (const p of P) {
          p.st = p.o < boiled ? 2 : p.o < melted ? 1 : 0;
          if (p.st === 0) { p.vx += (p.hx - p.x) * 260 * d + (R() - .5) * jig * 40 * d; p.vy += (p.hy - p.y) * 260 * d + (R() - .5) * jig * 40 * d; p.vx *= 1 - 5 * d; p.vy *= 1 - 5 * d; }
          else if (p.st === 1) { p.vy += 520 * d; p.vx += (R() - .5) * 2600 * d; p.vy += (R() - .5) * 1500 * d; p.vx *= 1 - 1.6 * d; p.vy *= 1 - 1.6 * d; }
          else { if (p.was !== 2) { p.vy = -200 - R() * 90; p.vx = (R() - .5) * 200; } const v = Math.hypot(p.vx, p.vy) || 1, f = 1 + ((235 + warm * 40) / v - 1) * Math.min(1, 3 * d); p.vx *= f; p.vy *= f; }
          p.was = p.st; p.x += p.vx * d; p.y += p.vy * d; wall(p);
        }
        push(P);
      }
      return s;
    }

    /* ---------- gas in a box with a lid ---------- */
    let Tg = 20, Tto = null, amount = 26, lid = 0, need = 100, sT, sN; const POP = 350;
    const kPa = () => 100 * amount / 26 * (Tg + 273) / 293;
    function resetGas() { open = false; r = 11; Tg = 20; Tto = null; amount = 26; P = fly(26, 'g'); lid = 0; need = 100; }

    /* ---------- diffusion ---------- */
    let gate = false, Td = 20, tD = 0, DC = []; const MID = BX + BW / 2;
    function resetDiff() { r = 9; gate = false; tD = 0; DC = []; P = [...fly(36, 'p', BX, MID), ...fly(18, 'n', BX, MID), ...fly(18, 'n', MID, BX + BW)]; for (const p of P) p.side = p.x < MID ? 0 : 1; }

    /* ---------- reactions ---------- */
    let hot = 25, conc = 24, cat = false, form = 'sol', going = false, t = 0, runs = [], cur = null, bumps = 0, wins = 0, hitsE = [], goB; const NB = 16, EA = 300, EAC = 205, COLS = ['#22c55e', '#a855f7', '#f59e0b', '#64748b'];
    const vRx = () => 175 * Math.sqrt((hot + 273) / 298) * (1 + (hot - 25) / 260); /* the effect of temperature is stretched so you can see it */
    function resetRx() {
      if (cur && cur.pts.length > 40) runs = [cur, ...runs].slice(0, 3); r = 12; t = bumps = wins = 0; hitsE = []; going = false; if (goB) goB.textContent = 'Start';
      const gap = form === 'lump' ? 24.5 : 100, off = form === 'lump' ? 183 : 70, B0 = form === 'sol' ? fly(NB, 'b') : [...Array(NB)].map((_, i) => ({ x: BX + off + (i % 4) * gap, y: BY + off + Math.floor(i / 4) * gap, vx: 0, vy: 0, k: 'b', st: 2, fix: 1 }));
      P = [...fly(conc, 'a'), ...B0]; for (const p of P) if (!p.fix) for (let n = 0; n < 60 && B0.some(b => b.fix && Math.hypot(b.x - p.x, b.y - p.y) < 2 * r); n++) { p.x = BX + r + R() * (BW - 2 * r); p.y = BY + r + R() * (BH - 2 * r); }
      cur = { pts: [[0, 0]], end: 0, tag: `${hot} °C, ${{ sol: 'solution', lump: 'lump', pow: 'powder' }[form]}, ${{ 18: 'weak', 24: 'medium', 30: 'strong', 36: 'very strong', 42: 'strongest' }[conc]} blue${cat ? ', catalyst' : ''}` };
    }
    function stepRx(dt) {
      if (cur.end) return; t += dt; thermo(P, vRx()); stirring(dt); const ea = cat ? EAC : EA; for (const p of P) if (!p.fix) { p.x += p.vx * dt; p.y += p.vy * dt; wall(p); }
      push(P, (a, b, v) => { if (a.k === b.k || a.k === 'c' || b.k === 'c') return; if (a.fix || b.fix) v *= Math.SQRT2; /* hitting something fixed: twice the energy of the same closing speed between two free particles */ bumps++; hitsE.push(v); if (hitsE.length > 46) hitsE.shift(); if (v < ea) return; wins++; for (const p of [a, b]) { p.k = 'c'; p.f = .5; if (p.fix) { p.fix = 0; const q = R() * 7; p.vx = Math.cos(q) * 150; p.vy = Math.sin(q) * 150; } } });
      cur.pts.push([t, wins]); if (wins >= NB) { cur.end = t; going = false; if (goB) goB.textContent = 'Run again'; }
    }
    const whole = () => { for (let i = 0; i < 6000 && !cur.end; i++) stepRx(1 / 40); for (const p of P) p.f = 0; }; /* a full run without watching it, to compare with */

    /* ---------- controls ---------- */
    let sH, sC, sF, cB; const catT = () => (cat ? 'Catalyst: in' : 'Catalyst: out'), begin = () => { going = true; goB.textContent = 'Pause'; };
    function controls() {
      ctl.replaceChildren(); info.set(''); trail = []; open = false; stir = null;
      if (mode === 'states') { resetStates(); heat = K.slider('Heater', -1, 1, .1, 0, v => (v > 0 ? 'heating' : v < 0 ? 'cooling' : 'off'), v => { power = v; }); ctl.append(K.seg(Object.keys(SUB).map(s => [s, s]), sub, v => { sub = v; resetStates(); heat.set(0); }), heat, K.btn('Start again as a solid', () => { resetStates(); heat.set(0); })); }
      else if (mode === 'gas') { resetGas(); sT = K.slider('Temperature', -273, 600, 1, 20, v => `${neg(v)} °C = ${v + 273} K`, v => { Tg = v; Tto = null; }); sN = K.slider('Amount of gas', 8, 60, 2, 26, v => v + ' particles', v => { amount = v; if (open) return; while (P.length < v) P.push(...fly(1, 'g')); P.length = v; }); ctl.append(sT, sN, K.btn('New box', () => { resetGas(); sT.set(20); sN.set(26); })); }
      else if (mode === 'diff') { resetDiff(); ctl.append(K.slider('Temperature', -100, 300, 10, Td, v => neg(v) + ' °C', v => { Td = v; }), K.btn('Take the wall out', () => { gate = true; }, 'primary sm'), K.btn('Start again', resetDiff)); }
      else { cur = null; runs = []; goB = K.btn('Start', () => { if (cur.end) resetRx(); going = !going; goB.textContent = going ? 'Pause' : 'Start'; }, 'primary sm'); resetRx();
        sF = K.seg([['sol', 'Red in solution'], ['lump', 'Red as a lump'], ['pow', 'Red as a powder']], form, v => { form = v; resetRx(); }); sH = K.slider('Temperature', 5, 85, 5, hot, v => v + ' °C', v => { hot = v; resetRx(); }); sC = K.slider('Concentration of blue', 18, 42, 6, conc, v => ({ 18: 'low', 24: 'medium', 30: 'high', 36: 'very high', 42: 'highest' }[v]), v => { conc = v; resetRx(); }); cB = K.btn(catT(), () => { cat = !cat; cB.textContent = catT(); resetRx(); });
        ctl.append(sF, sH, sC, cB, goB, K.btn('Clear the graph', () => { cur = null; runs = []; resetRx(); })); }
      ctl.append(K.btn(follow ? 'Stop following' : 'Follow one particle', b => { follow = !follow; trail = []; b.textContent = follow ? 'Stop following' : 'Follow one particle'; }));
    }

    /* ---------- drawing ---------- */
    const GX = 520, GY = 56, GW = 250;
    const axes = (c, xl, yl, GH) => { K.line(c, [[GX, GY], [GX, GY + GH], [GX + GW, GY + GH]], C.soft, 2); K.text(c, xl, GX + GW, GY + GH + 18, C.soft, 14, 'right'); K.text(c, yl, GX - 4, GY - 20, C.soft, 14, 'left'); };
    const bar = (c, y, f, col, s) => { K.text(c, s, GX, y - 13, C.soft, 14, 'left'); c.fillStyle = C.faint; c.fillRect(GX, y, GW, 14); c.fillStyle = col; c.fillRect(GX, y, GW * Math.max(0, Math.min(1, f)), 14); };
    function box(c) { c.fillStyle = C.wash; c.fillRect(BX, BY, BW, BH); K.line(c, [[BX, BY], [BX, BY + BH], [BX + BW, BY + BH], [BX + BW, BY]], C.soft, 3); c.save(); c.translate(BX + BW / 2 + (open ? lid * 60 : 0), BY - (open ? lid * 210 : 0)); if (open) c.rotate(lid * 1.7); c.fillStyle = C.soft; c.fillRect(-BW / 2 - 3, -4, BW + 6, 6); c.restore(); }
    function tail(c) { if (!follow || !P[0]) return; const p = P[0]; trail.push([p.x, p.y]); if (trail.length > 260) trail.shift(); if (trail.length > 1) K.line(c, trail, '#ec4899', 2); c.strokeStyle = '#ec4899'; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y, r + 3, 0, 7); c.stroke(); }
    const DRAW = {
      states(c, dt) {
        const s = stepStates(dt), [lo, mp, bp, hi] = SUB[sub], GH = 230, X = e => GX + e / TOT * GW, Y = T => GY + GH - (T - lo + (hi - lo) * .04) / ((hi - lo) * 1.08) * GH; for (const p of P) K.disc(c, p.x, p.y, r, p.st === 2 ? '#f97316' : p.st === 1 ? '#0ea5e9' : '#64748b');
        axes(c, 'energy supplied', 'temperature (°C)', GH); for (const T of [mp, bp]) { K.line(c, [[GX, Y(T)], [GX + GW, Y(T)]], C.faint, 1.5); K.text(c, neg(T), GX - 7, Y(T), C.soft, 13, 'right'); }
        K.line(c, [...trace, [E, s.T]].map(q => [X(q[0]), Y(q[1])]), '#0ea5e9', 4); K.disc(c, X(E), Y(s.T), 7, '#f97316'); K.text(c, `${neg(Math.round(s.T))} °C`, GX + GW / 2, 336, C.ink, 26);
        const part = i => (s.seg > i ? SEG[i][0] : s.seg === i ? SEG[i][0] * s.f : 0); bar(c, 386, (s.T - lo) / (hi - lo) * .85 + .15, '#f97316', 'how fast the particles move'); bar(c, 438, (part(1) + part(3)) / (SEG[1][0] + SEG[3][0]), '#0ea5e9', 'energy used to separate them');
        const lc = sub.toLowerCase(), n = sub === 'Water' ? ['ice', 'water', 'steam'] : ['solid ' + lc, 'liquid ' + lc, lc + ' gas'];
        info.set([`${cap(n[0])}: the particles are held in a pattern and vibrate about fixed positions.`, power < 0 ? `${sub === 'Water' ? 'Freezing' : 'Turning solid'}: the temperature stays at ${neg(mp)} °C. Energy is given out as the particles settle into a pattern, so only the blue bar shrinks.` : `Melting: the temperature stays at ${neg(mp)} °C. The energy goes into overcoming the forces that hold the pattern together, so only the blue bar grows.`, `${cap(n[1])}: the particles are still close together, but they can slide past each other.`, power < 0 ? `Condensing: the temperature stays at ${neg(bp)} °C. Energy is given out as the particles come back together, so only the blue bar shrinks.` : `Boiling: the temperature stays at ${neg(bp)} °C. This takes much more energy than melting, because the particles have to separate completely.`, `${cap(n[2])}: the particles are far apart and move quickly in all directions.`][s.seg]);
      },
      gas(c, dt) {
        if (Tto != null) { Tg += Math.sign(Tto - Tg) * Math.min(Math.abs(Tto - Tg), 130 * dt); sT.set(Math.round(Tg)); if (Math.abs(Tg - Tto) < .5) { Tg = Tto; Tto = null; } }
        const T = Tg + 273; let imp = 0; if (T > 0) { if (!open) thermo(P, Math.max(1, 200 * Math.sqrt(T / 293))); for (let i = 0; i < 2; i++) { stirring(dt / 2); for (const p of P) { p.x += p.vx * dt / 2; p.y += p.vy * dt / 2; const q = wall(p); if (q) { p.f = .22; imp += 2 * q; } } push(P); } }
        for (const p of P) { if (p.f > 0) { p.f -= dt; c.strokeStyle = '#f97316'; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, r + 5, 0, 7); c.stroke(); } K.disc(c, p.x, p.y, r, '#0ea5e9'); }
        const kp = kPa(); if (!open && kp > POP) open = true; if (open && lid < 3) lid += dt * 1.6; if (dt) need += ((open ? 100 : imp / dt / 5024 * 100) - need) * Math.min(1, dt * 1.4);
        const GH = 190, X = q => GX + q / 900 * GW, Y = q => GY + GH - q / 400 * GH, top = Math.min(873, POP / 100 * 26 / amount * 293); axes(c, 'temperature (K)', 'pressure (kPa)', GH); K.line(c, [[X(0), Y(0)], [X(top), Y(100 * amount / 26 * top / 293)]], C.faint, 3); if (!open) { K.line(c, [[X(0), Y(0)], [X(T), Y(kp)]], '#0ea5e9', 4); K.disc(c, X(T), Y(kp), 7, '#f97316'); }
        const cx = GX + GW / 2, cy = 408, a = q => Math.PI * (1 + Math.min(1.02, Math.max(0, q / 400))); c.lineWidth = 12; c.lineCap = 'butt'; for (const [p, q, col] of [[0, POP, '#0ea5e9'], [POP, 400, '#ef4444']]) { c.strokeStyle = col; c.beginPath(); c.arc(cx, cy, 86, a(p), a(q)); c.stroke(); } c.lineCap = 'round'; K.line(c, [[cx, cy], [cx + Math.cos(a(need)) * 72, cy + Math.sin(a(need)) * 72]], C.ink, 5); K.disc(c, cx, cy, 8, C.ink); K.text(c, open ? 'the lid has gone' : `${Math.round(kp)} kPa`, cx, cy + 34, C.ink, 24);
        info.set(open ? 'The lid has blown off. In a sealed container, hotter gas means more pressure, which is why aerosol cans say to keep them away from heat.' : T <= 0 ? 'Absolute zero, −273 °C or 0 K. The particles have stopped, so nothing hits the walls and there is no pressure.' : 'Each orange ring is a particle hitting a wall. The needle wobbles because it is adding up real hits. Hotter gas means faster particles, which hit harder and more often.');
      },
      diff(c, dt) {
        thermo(P, 150 * Math.sqrt((Td + 273) / 293)); stirring(dt); for (const p of P) { p.x += p.vx * dt; p.y += p.vy * dt; } push(P); for (const p of P) { if (gate) wall(p); else wall(p, p.side ? MID : BX, p.side ? BX + BW : MID); }
        for (const p of P) K.disc(c, p.x, p.y, r, p.k === 'p' ? '#8b5cf6' : C.night ? '#475569' : '#cbd5e1'); if (!gate) K.line(c, [[MID, BY], [MID, BY + BH]], C.ink, 6);
        const l = P.filter(p => p.k === 'p' && p.x < MID).length; if (gate) { tD += dt; if (!DC.length || tD - DC[DC.length - 1][0] > .25) DC.push([tD, l]); }
        const GH = 230, X = q => GX + q / Math.max(20, tD) * GW, Y = q => GY + GH - q / 38 * GH; axes(c, 'time (s)', 'purple particles on each side', GH); K.line(c, [[GX, Y(18)], [GX + GW, Y(18)]], C.faint, 1.5); if (DC.length > 1) { K.line(c, DC.map(q => [X(q[0]), Y(q[1])]), '#8b5cf6', 4); K.line(c, DC.map(q => [X(q[0]), Y(36 - q[1])]), '#f59e0b', 4); } K.text(c, `left ${l}`, GX + 62, 344, '#8b5cf6', 24); K.text(c, `right ${36 - l}`, GX + 186, 344, '#f59e0b', 24);
        info.set(!gate ? 'All the purple particles are on the left: a high concentration. Take the wall out and watch where they go.' : Math.abs(l - 18) > 5 ? 'Each particle moves at random. More happen to cross from the crowded side than come back, so overall they spread from high concentration to low. That is diffusion.' : 'Now it is about even. The particles have not stopped: about as many cross each way, so there is no overall movement.');
      },
      rx(c, dt) {
        if (going) { stepRx(dt / 2); stepRx(dt / 2); } for (const p of P) { if (p.f > 0) { p.f -= dt; K.disc(c, p.x, p.y, r + 12, 'rgba(250,204,21,.55)'); } K.disc(c, p.x, p.y, r, p.k === 'a' ? '#0ea5e9' : p.k === 'b' ? '#ef4444' : '#22c55e'); }
        const all = [cur, ...runs], long = Math.max(12, ...all.map(q => q.pts[q.pts.length - 1][0])), GH = 170, X = q => GX + q / long * GW, Y = q => GY + GH - q / (NB * 1.12) * GH; axes(c, 'time (s)', 'amount of product', GH);
        for (let i = all.length - 1; i >= 0; i--) { const q = all[i].pts, st = Math.max(1, Math.floor(q.length / 160)); if (q.length < 2) continue; const L = q.filter((_, j) => j % st === 0 || j === q.length - 1).map(z => [X(z[0]), Y(z[1])]); if (all[i].end) L.push([GX + GW, Y(NB)]); K.line(c, L, COLS[i], i ? 2.5 : 4); }
        all.filter(q => q.pts.length > 1).forEach((q, i) => { const k = all.indexOf(q); K.disc(c, GX + 6, 262 + i * 20, 5, COLS[k]); K.text(c, `${q.tag}: ${q.end ? q.end.toFixed(0) + ' s' : '…'}`, GX + 18, 262 + i * 20, k ? C.soft : C.ink, 13, 'left'); });
        const ey = 462, eh = 92, ea = cat ? EAC : EA, V = v => ey - Math.min(1, v * v / 230000) * eh; K.text(c, 'energy of collisions', GX, 356, C.soft, 14, 'left'); K.line(c, [[GX, ey], [GX + GW, ey]], C.soft, 2); hitsE.forEach((v, i) => K.disc(c, GX + 8 + i * 5.2, V(v), 3.5, v >= ea ? '#22c55e' : C.soft)); K.line(c, [[GX, V(ea)], [GX + GW, V(ea)]], '#ef4444', 2.5); K.text(c, 'activation energy', GX + GW, 356, '#ef4444', 14, 'right');
        info.set(cur.end ? `Finished in ${cur.end.toFixed(0)} seconds: all the red is used up. ${wins} of ${bumps} collisions had enough energy. Change one thing and race it.` : 'Blue and red only react if they collide with enough energy: at least the activation energy, the red line. A yellow flash is a successful collision.');
      }
    };
    const seg = K.seg([['states', 'Solid, liquid, gas'], ['gas', 'Gas pressure'], ['diff', 'Diffusion'], ['rx', 'Reactions']], mode, v => { mode = v; lab.close(); controls(); }), show = m => { mode = m; seg.set(m); controls(); };
    root.append(seg);
    K.stage(root, { label: 'A box of moving particles with a graph beside it. Drag inside the box to stir it.', down: (x, y) => { stir = [x, y]; }, move: (x, y) => { stir = [x, y]; }, up: () => { stir = null; }, draw(c, dt) { box(c); DRAW[mode](c, dt); tail(c); } });
    const pickRx = (f, h0, c0, k) => { form = f; hot = h0; conc = c0; cat = k; show('rx'); };
    const lab = K.lab([
      { n: 'Melting', q: 'You keep heating ice while it melts. What does the thermometer do?', o: ['It keeps going up', 'It stays at 0 °C', 'It drops a little'], a: 1, w: 7, set() { sub = 'Water'; show('states'); resetStates(.7); }, go() { power = .5; heat.set(.5); }, why: 'The energy is overcoming the forces between the particles instead of speeding them up. Look for the flat part of the graph.' },
      { n: 'Heating a sealed box', q: 'You heat a gas in a sealed box. What happens to the pressure?', o: ['It goes up', 'It stays the same', 'It goes down'], a: 0, w: 5, set() { show('gas'); }, go() { Tto = 420; }, why: 'Faster particles hit the walls harder and more often. The size of the box and the amount of gas did not change.' },
      { n: 'Taking the wall out', q: 'You take the wall out and wait a long time. What do the purple particles end up doing?', o: ['They all move to the right', 'They spread out evenly, then stop', 'They spread out evenly and keep moving'], a: 2, w: 13, set() { Td = 120; show('diff'); }, go() { gate = true; }, why: 'They never stop. Once it is even, about the same number cross each way, so there is no overall change.' },
      { n: 'Lump or powder', q: 'The graph shows a lump reacting. You crush the same amount into powder. What changes?', o: ['It is faster, with the same amount of product', 'It is faster, with more product', 'Nothing changes'], a: 0, w: 12, set() { pickRx('lump', 45, 24, false); whole(); }, go() { runs = []; form = 'pow'; sF.set('pow'); resetRx(); begin(); }, why: 'Powder has a bigger surface area to volume ratio, so there are more collisions each second. There is the same amount of red, so you get the same amount of product.' },
      { n: 'Adding a catalyst', q: 'You add a catalyst. What happens to the red activation energy line?', o: ['It moves up', 'It moves down', 'It stays where it is'], a: 1, w: 9, set() { pickRx('sol', 15, 24, false); whole(); }, go() { runs = []; cat = true; cB.textContent = catT(); resetRx(); begin(); }, why: 'A catalyst gives the reaction a route with a lower activation energy, so more of the collisions have enough. The catalyst itself is not used up.' }]);
    root.append(ctl, info, lab); controls();
    this.lab = lab;
    this.test = () => { const o = {}, rx = (f, T, n, k) => { let s = 0; for (let i = 0; i < 6; i++) { pickRx(f, T, n, k); whole(); s += cur.end || 999; } return Math.round(s / 6); }; o.base = rx('sol', 25, 24, false); o.hot = rx('sol', 75, 24, false); o.weak = rx('sol', 25, 18, false); o.strong = rx('sol', 25, 42, false); o.cat = rx('sol', 25, 24, true); o.lump = rx('lump', 45, 24, false); o.powder = rx('pow', 45, 24, false); form = 'sol'; hot = 25; cat = false; show('states'); return o; };
  } });
