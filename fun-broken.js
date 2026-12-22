/* Fun · Broken universe. The same bench every time, with one rule switched off. Compare it with normal, then say which rule is
   missing. No score is kept. In "energy" the ball and pendulum gain energy from nowhere, which is what breaking conservation means. */
'use strict';
FUN.add({ id: 'broken', t: 'Broken universe', c: '#ec4899', d: 'One law of physics is switched off. Which one?',
  art: '<circle cx="60" cy="40" r="26" fill="none" stroke="#ec4899" stroke-width="3"/><ellipse cx="60" cy="40" rx="46" ry="11" fill="none" stroke="#ec4899" stroke-width="3" transform="rotate(-18 60 40)"/><path d="M58 14l-7 16 12 8-9 14 7 14" fill="none" stroke="#ec4899" stroke-width="3"/>',
  see: ['Watch the ball first: does it fall, and how high does it bounce each time?', 'Then watch the box: a push should not keep it going for ever.', 'Look at both skaters after they push off. Forces come in pairs.'],
  topics: ['d-p-forces', 'q2-p-forces', 'd-p-energy'],
  make(root, K) {
    const C = K.colours(), info = K.say(), pickBox = h('div', { class: 'chips' });
    const LAW = { gravity: ['Gravity', 'With no gravity, objects have no weight. The ball keeps going in a straight line when it is thrown, and the pendulum has nothing pulling it back down.'],
      friction: ['Friction', 'With no friction, nothing slows the box or the skaters, so they keep moving at a steady speed. A resultant force of zero means constant velocity.'],
      energy: ['Conservation of energy', 'Energy is appearing from nowhere: the ball bounces higher each time and the pendulum swings further. In our universe, energy can be transferred but never created.'],
      third: ["Newton's third law", 'The left skater pushed the right one, but nothing pushed back. In our universe, both would move apart, because the two forces are equal and opposite.'],
      poles: ['Magnet poles', 'A north pole and a south pole should attract. Here they push each other away.'] };
    let law = null, prev = null, normal = false, told = false, o, t = 0;
    const reset = () => { t = 0; o = { ball: { x: 70, y: 120, vx: 26, vy: 0 }, box: { x: 330, v: 170 }, sk: [{ x: 186, v: 0 }, { x: 226, v: 0 }], th: -.75, w: 0, m: [{ x: 575, v: 0 }, { x: 715, v: 0 }] }; };
    const is = l => !normal && law === l;
    function next() { const ks = Object.keys(LAW).filter(k => k !== prev); law = prev = ks[Math.floor(Math.random() * ks.length)]; normal = told = false; cmp.textContent = 'Show normal'; reset(); chips(); info.set('Something is wrong here. Watch each part, compare it with normal, then tap the law you think is missing.'); }
    function chips() { pickBox.replaceChildren(...Object.entries(LAW).map(([k, [n]]) => { const b = h('button', { type: 'button', class: 'chip' + (told && k === law ? ' on' : '') }, n); b.addEventListener('click', () => { if (k === law) { told = true; chips(); info.set(`Yes, ${n[0].toLowerCase() === 'n' ? n : n.toLowerCase()} is switched off. ${LAW[k][1]}`); } else if (!told) info.set(`Not that one. ${{ gravity: 'The ball still falls.', friction: 'The box still slows down and stops.', energy: 'The ball bounces a bit lower each time, as it should.', third: 'Both skaters still move apart.', poles: 'The two magnets still pull together.' }[k]}`); }); return b; })); }
    const cmp = K.btn('Show normal', () => { normal = !normal; cmp.textContent = normal ? 'Back to the broken one' : 'Show normal'; reset(); });
    const F1 = 230, F2 = 440;
    function step(dt) {
      t += dt; const g = is('gravity') ? 0 : 420, b = o.ball;
      if (t > .6) { if (!b.k) { b.k = 1; b.vy = -30; } b.vy += g * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y > F1 - 14 && b.vy > 0) { b.y = F1 - 14; b.n = (b.n || 0) + 1; b.vy = -b.vy * (is('energy') ? 1.07 : .8); if (!is('energy') && Math.abs(b.vy) < 22) { b.vy = 0; b.vx *= .96; } } if (b.x > 246) { b.x = 246; b.vx = -Math.abs(b.vx); } if (b.x < 34) { b.x = 34; b.vx = Math.abs(b.vx); } }
      const slow = (p, a) => { if (is('friction')) return; const d = a * dt; p.v = Math.abs(p.v) <= d ? 0 : p.v - Math.sign(p.v) * d; };
      if (t > .6) { slow(o.box, 95); o.box.x += o.box.v * dt; if (o.box.x > 500) { o.box.x = 500; o.box.v *= -1; } if (o.box.x < 300) { o.box.x = 300; o.box.v *= -1; } }
      if (t > 1 && !o.p) { o.p = 1; o.sk[0].v = is('third') ? 0 : -62; o.sk[1].v = 62; } for (const s of o.sk) { slow(s, 26); s.x += s.v * dt; } { const [p, q] = o.sk; for (const s of o.sk) { if (s.x < 40) { s.x = 40; s.v = is('friction') ? Math.abs(s.v) : 0; } if (s.x > 372) { s.x = 372; s.v = is('friction') ? -Math.abs(s.v) : 0; } } if (o.p && q.x - p.x < 36 && p.v > q.v) [p.v, q.v] = [q.v, p.v]; }
      if (is('gravity')) { if (t > .6 && !o.w) o.w = .5; if (Math.abs(o.th) > 2.2) o.w = 0.0001; } else { o.w += -g / 118 * Math.sin(o.th) * dt; o.w *= 1 + (is('energy') ? .16 : -.05) * dt; if (is('energy') && Math.abs(o.th) > 1.75) o.w *= .985; } o.th += o.w * dt;
      const [p, q] = o.m, gap = q.x - p.x - 92; if (t > .8) { const f = Math.min(260, 26000 / Math.max(40, gap + 30) / 5) * (is('poles') ? -1 : 1) * 2.2; p.v += f * dt; q.v -= f * dt; for (const m of o.m) m.v *= 1 - 1.6 * dt; p.x += p.v * dt; q.x += q.v * dt; if (q.x - p.x < 92) { const m = (p.x + q.x) / 2; p.x = m - 46; q.x = m + 46; p.v = q.v = 0; } p.x = Math.max(486, p.x); q.x = Math.min(752, q.x); }
      if (t > 13) reset();
    }
    const man = (c, x, y, col) => { K.disc(c, x, y - 78, 12, col); K.line(c, [[x, y - 64], [x, y - 34]], col, 9); K.line(c, [[x, y - 34], [x - 8, y - 8]], col, 7); K.line(c, [[x, y - 34], [x + 8, y - 8]], col, 7); K.line(c, [[x - 14, y - 4], [x + 14, y - 4]], C.ink, 3); };
    root.append(h('div', { class: 'fun-ctl' }, cmp, K.btn('Watch again', reset), K.btn('A different universe', () => next(), 'primary sm')));
    K.stage(root, { label: 'A bench with a bouncing ball, a sliding box, a pendulum, two skaters and two magnets', draw(c, dt) {
      step(dt); K.text(c, normal ? 'Normal universe' : 'Broken universe', 400, 22, normal ? '#10b981' : '#ec4899', 18, 'center', 700);
      K.line(c, [[20, F1], [260, F1]], C.ink, 3); K.line(c, [[284, F1], [532, F1]], C.ink, 3); K.line(c, [[20, F2], [392, F2]], C.ink, 3); K.line(c, [[430, F2], [780, F2]], C.ink, 3);
      if (o.ball.y > -20) K.disc(c, o.ball.x, o.ball.y, 14, '#f97316'); c.fillStyle = '#8b5cf6'; c.fillRect(o.box.x - 22, F1 - 36, 44, 34); if (t < .8) K.text(c, 'push →', 316, F1 - 58, C.soft, 15);
      const px = 660 + Math.sin(o.th) * 118, py = 60 + Math.cos(o.th) * 118; K.line(c, [[600, 60], [720, 60]], C.ink, 4); K.line(c, [[660, 60], [px, py]], C.soft, 3); K.disc(c, px, py, 17, '#0ea5e9');
      man(c, o.sk[0].x, F2, '#2563eb'); man(c, o.sk[1].x, F2, '#dc2626'); if (t < 1) K.line(c, [[o.sk[0].x, F2 - 56], [o.sk[1].x - 4, F2 - 56]], '#2563eb', 6);
      o.m.forEach((m, i) => { const l = i ? ['S', 'N'] : ['S', 'N']; [-46, 0].forEach((d, k) => { c.fillStyle = l[k] === 'N' ? '#ef4444' : '#3b82f6'; c.fillRect(m.x + d, F2 - 36, 46, 34); K.text(c, l[k], m.x + d + 23, F2 - 18, '#fff', 19, 'center', 700); }); });
      [['ball', 140, F1], ['box', 408, F1], ['pendulum', 660, 214], ['skaters', 206, F2], ['magnets', 605, F2]].forEach(([s, x, y]) => K.text(c, s, x, y + 20, C.soft, 15));
    } });
    root.append(pickBox, info); next();
    this.test = l => { law = l; normal = !l; reset(); let hi = [], lo = 0; const r = {}; for (let i = 0; i < 60 * 11; i++) { const v = o.ball.vy; step(1 / 60); if (o.ball.n && v < 0 && o.ball.vy >= 0) hi.push(Math.round(F1 - 14 - o.ball.y)); } r.bounce = hi.slice(0, 4); r.box = Math.round(o.box.v); r.sk = o.sk.map(s => Math.round(s.x)); r.gap = Math.round(o.m[1].x - o.m[0].x); r.th = +o.th.toFixed(2); r.ballY = Math.round(o.ball.y); return r; };
  } });
