/* Fun · Proofs you can pull apart. Every shape is moved, turned or cut, never resized, so the areas and angles really are the same. */
'use strict';
FUN.add({ id: 'proof', t: 'Proofs you can pull apart', c: '#10b981', d: 'See where the area and angle rules come from.',
  art: '<g stroke="#10b981" stroke-width="2.5" fill="#a7f3d0"><path d="M34 40L34 14A26 26 0 0 1 60 40z"/><path d="M34 40L60 40A26 26 0 0 1 34 66z" fill="#fff"/><path d="M34 40L34 66A26 26 0 0 1 8 40z"/><path d="M34 40L8 40A26 26 0 0 1 34 14z" fill="#fff"/></g><path d="M70 58l8-34 8 34 8-34 8 34 8-34" fill="none" stroke="#10b981" stroke-width="3"/>',
  see: ['Circle: unroll it with 6 slices, then with 40. What shape is it turning into?', 'Triangle: drag a corner to make a really odd triangle. The three angles still make a straight line.', 'Pythagoras: slide the triangles. The empty space changes shape, but not size.'],
  topics: ['circles', 'area', 'angles', 'pythag'],
  make(root, K) {
    const C = K.colours(), info = K.say(), ctl = h('div', { class: 'fun-ctl' }), A = '#10b981', B2 = '#3b82f6', D = '#f59e0b';
    let mode = 'circle', n = 12, u = 0, tri = [[250, 330], [560, 330], [340, 110]], grab = -1, a = 120, b = 200;
    const ease = x => x * x * (3 - 2 * x), poly = (c, p, f, s = C.ink, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
    const mixA = (p, q, t) => { let d = (q - p) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return p + d * t; };
    const DRAW = {
      circle(c) {
        const r = 120, s = 2 * Math.PI / n, e = ease(u), half = Math.PI * r, w = half / (n / 2), x0 = 400 - half / 2, hgt = r * Math.cos(s / 2);
        for (let i = 0; i < n; i++) { const up = i % 2 === 0, k = Math.floor(i / 2), a0 = -Math.PI / 2 + i * s + s / 2, tx = x0 + (k + (up ? .5 : 1)) * w - w / 4, ty = up ? 240 - hgt / 2 : 240 + hgt / 2, at = up ? Math.PI / 2 : -Math.PI / 2, x = 400 + (tx - 400) * e, y = 240 + (ty - 240) * e, an = mixA(a0, at, e); c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, an - s / 2, an + s / 2); c.closePath(); c.fillStyle = up ? '#6ee7b7' : '#93c5fd'; c.fill(); c.strokeStyle = '#0f172a'; c.lineWidth = n > 26 ? .8 : 1.6; c.stroke(); }
        if (u > .97) { K.line(c, [[x0, 392], [x0 + half, 392]], C.ink, 3); K.text(c, 'half the circumference = π × r', 400, 416, C.ink, 19); K.line(c, [[x0 - 24, 240 - r / 2], [x0 - 24, 240 + r / 2]], C.ink, 3); K.text(c, 'r', x0 - 42, 240, C.ink, 21); K.text(c, 'Area = πr × r = πr²', 400, 70, A, 28, 'center', 700); }
        else if (u < .03) { K.line(c, [[400, 240], [400, 120]], C.ink, 4); K.text(c, 'r', 414, 178, C.ink, 21, 'left'); }
        info.set(u < .97 ? 'Slide Unroll to lay the slices out in a row, half pointing up and half pointing down.' : n < 20 ? 'Nearly a rectangle, but the top and bottom are bumpy. Try more slices.' : 'With lots of slices the bumps almost vanish: a rectangle that is πr long and r tall. No area was added or lost.');
      },
      triangle(c) {
        const P = tri, e = ease(u), ang = P.map((p, i) => { const q = P[(i + 1) % 3], r = P[(i + 2) % 3]; return [Math.atan2(q[1] - p[1], q[0] - p[0]), Math.atan2(r[1] - p[1], r[0] - p[0])]; }), size = ang.map(([p, q]) => Math.abs(mixA(p, q, 1) - p)), deg = size.map(s => Math.round(s * 180 / Math.PI)); deg[2] = 180 - deg[0] - deg[1]; const cols = [A, B2, D];
        poly(c, P, C.wash, C.ink, 3); let from = Math.PI; const X = 400, Y = 440;
        for (const i of [0, 2, 1]) { const st = mixA(ang[i][0], ang[i][1], .5) - size[i] / 2, x = P[i][0] + (X - P[i][0]) * e, y = P[i][1] + (Y - P[i][1]) * e, s = mixA(st, from, e), R = 62; c.beginPath(); c.moveTo(x, y); c.arc(x, y, R, s, s + size[i]); c.closePath(); c.fillStyle = cols[i]; c.globalAlpha = .85; c.fill(); c.globalAlpha = 1; const m = s + size[i] / 2; K.text(c, deg[i] + '°', x + Math.cos(m) * (R + 22), y + Math.sin(m) * (R + 22), C.ink, 18); from += size[i]; }
        if (u > .97) { K.line(c, [[X - 150, Y], [X + 150, Y]], C.ink, 3); K.text(c, `${deg[0]} + ${deg[2]} + ${deg[1]} = 180`, 660, 440, C.ink, 20); }
        if (u < .5) P.forEach(p => { c.strokeStyle = C.soft; c.lineWidth = 2; c.beginPath(); c.arc(p[0], p[1], 12, 0, 7); c.stroke(); });
        info.set(u > .97 ? 'The three corners fit together into a straight line, and angles on a straight line add up to 180°.' : 'Drag any corner to change the triangle, then slide to tear the corners off and line them up.');
      },
      para(c) {
        const e = ease(u), x = 230, y = 340, w = 300, hh = 190, s = 95; poly(c, [[x + s, y], [x + w, y], [x + w + s, y - hh], [x + s, y - hh]], '#6ee7b7'); const o = w * e; poly(c, [[x + o, y], [x + s + o, y], [x + s + o, y - hh]], '#93c5fd');
        K.line(c, [[x + s, y - hh], [x + s, y]], C.soft, 2); K.text(c, 'height', x + s + 12, y - hh / 2, C.ink, 18, 'left'); K.line(c, [[x + (u > .97 ? s : 0), y + 24], [x + w + (u > .97 ? s : 0), y + 24]], C.ink, 3); K.text(c, 'base', x + w / 2 + (u > .97 ? s : 0), y + 48, C.ink, 18); K.text(c, 'Area = base × height', 400, 80, A, 28, 'center', 700);
        info.set(u > .97 ? 'Now it is a rectangle with the same base and the same height. That is why you use the straight-up height, not the sloping side.' : 'Cut the blue triangle off one end and slide it to the other.');
      },
      pyth(c) {
        const S = 340, k = S / (a + b), p = a * k, q = b * k, x = 230, y = 80, f = i => ease(Math.max(0, Math.min(1, u * 3 - i))), T = (pts, dx, dy) => poly(c, pts.map(([X, Y]) => [x + X + dx, y + Y + dy]), '#93c5fd'); c.fillStyle = '#6ee7b7'; c.fillRect(x, y, S, S);
        /* one triangle moves at a time, along the edges of the others, so nothing ever overlaps */
        /* start: four right-angled triangles round a tilted square c²; end: the same four paired into two rectangles, leaving a² and b² */
        T([[0, 0], [p, 0], [0, q]], 0, 0); T([[S, S], [S - p, S], [S, S - q]], -q * f(0), -p * f(0)); T([[p, 0], [S, 0], [S, p]], 0, q * f(1)); T([[0, q], [0, S], [q, S]], p * f(2), 0); c.strokeStyle = C.ink; c.lineWidth = 3; c.strokeRect(x, y, S, S);
        if (u < .03) { K.text(c, 'c²', x + S / 2, y + S / 2, '#064e3b', 38, 'center', 700); K.text(c, 'a', x + p / 2, y - 16, C.ink, 20); K.text(c, 'b', x - 18, y + q / 2, C.ink, 20); }
        if (u > .97) { K.text(c, 'a²', x + p / 2, y + q + p / 2, '#064e3b', 28, 'center', 700); K.text(c, 'b²', x + p + q / 2, y + q / 2, '#064e3b', 34, 'center', 700); }
        info.set(u > .97 ? 'Same big square, same four triangles, so the green space must be the same too: c² = a² + b².' : 'The green space in the middle is c², a square on the longest side. Slide the four triangles and see what the green space becomes.');
      }
    };
    function controls() {
      u = 0; const s = K.slider({ circle: 'Unroll', triangle: 'Tear off the corners', para: 'Cut and slide', pyth: 'Slide the triangles' }[mode], 0, 100, 1, 0, () => '', v => { u = v / 100; }); ctl.replaceChildren(s);
      if (mode === 'circle') ctl.append(K.slider('Slices', 4, 48, 2, n, v => v, v => { n = v; })); if (mode === 'pyth') ctl.append(K.slider('Shape of the triangle', 60, 160, 5, a, () => '', v => { a = v; }));
    }
    root.append(K.seg([['circle', 'Area of a circle'], ['triangle', 'Angles in a triangle'], ['para', 'Parallelogram'], ['pyth', 'Pythagoras']], mode, v => { mode = v; controls(); }));
    K.stage(root, { label: 'A shape you can take apart', draw(c) { DRAW[mode](c); }, down(x, y) { if (mode !== 'triangle' || u > .5) return; grab = tri.findIndex(p => Math.hypot(p[0] - x, p[1] - y) < 44); },
      move(x, y) { if (grab < 0) return; const o = tri[grab]; tri[grab] = [Math.max(60, Math.min(740, x)), Math.max(60, Math.min(360, y))]; const [p, q, r] = tri; if ((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]) > -9000) tri[grab] = o; }, up() { grab = -1; } });
    root.append(ctl, info); controls();
  } });
