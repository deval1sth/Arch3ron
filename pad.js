/* Working pad (11.18.29): a squared-paper pad under maths and science calculation questions, for working
   with a stylus, a mouse or a finger. Each question gets its own pad; the working stays while you answer and
   check, and a new question starts clean. Working is kept in memory only, never in the save.
   Pen and mouse always draw. A finger draws until a pen has touched the pad, then fingers are ignored, so a
   resting palm leaves no marks. Shown on iPads only. Loads after app.js and wraps drillPanel, VIEWS.mpaper and VIEWS.examq. */
const WPAD = (() => {
  const pads = new Map(), MAX = 40;
  let penSeen = false;
  function make(key) {
    const cv = h('canvas', { class: 'wpad-cv', 'aria-label': 'Working pad. Write your working here with a pen, mouse or finger.' });
    const st = { strokes: [], hist: [], erase: false, tall: false, cur: null };
    const tool = (ic, label, fn, cls) => { const b = h('button', { type: 'button', class: 'btn ghost sm' + (cls ? ' ' + cls : ''), 'aria-label': label, title: label }, icon(ic), h('span', { class: 'wpad-t' }, label)); b.addEventListener('click', fn); return b; };
    const penB = tool('pen', 'Pen', () => { st.erase = false; paintTools(); }), eraseB = tool('x', 'Rubber', () => { st.erase = true; paintTools(); });
    const snap = () => { st.hist.push(st.strokes.slice()); if (st.hist.length > 200) st.hist.shift(); }; /* undo steps back one action: a stroke, a rub or a clear */
    const undoB = tool('back', 'Undo', () => { if (st.hist.length) { st.strokes = st.hist.pop(); draw(); } });
    const clearB = tool('reset', 'Clear', () => { if (!st.strokes.length) return; snap(); st.strokes = []; draw(); });
    const sizeB = tool('plus', 'Bigger', () => { st.tall = !st.tall; el.classList.toggle('tall', st.tall); sizeB.querySelector('.wpad-t').textContent = st.tall ? 'Smaller' : 'Bigger'; fit(); });
    const el = h('div', { class: 'wpad' },
      h('div', { class: 'wpad-bar' }, h('b', { class: 'wpad-h' }, 'Working'), h('span', { class: 'grow' }), penB, eraseB, undoB, clearB, sizeB),
      h('div', { class: 'wpad-box' }, cv));
    function paintTools() { penB.classList.toggle('on', !st.erase); eraseB.classList.toggle('on', st.erase); penB.setAttribute('aria-pressed', String(!st.erase)); eraseB.setAttribute('aria-pressed', String(st.erase)); }
    paintTools();
    let W = 0, H = 0;
    function fit() {
      const r = cv.getBoundingClientRect(); if (!r.width) return;
      const d = window.devicePixelRatio || 1; W = r.width; H = r.height;
      cv.width = Math.round(W * d); cv.height = Math.round(H * d);
      cv.getContext('2d').setTransform(d, 0, 0, d, 0, 0); draw();
    }
    function line(c, s) {
      const p = s.p; if (!p.length) return;
      c.beginPath(); c.moveTo(p[0][0], p[0][1]);
      if (p.length === 1) c.lineTo(p[0][0] + .1, p[0][1]);
      for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
      if (p.length > 1) c.lineTo(p[p.length - 1][0], p[p.length - 1][1]);
      c.stroke();
    }
    function draw() {
      if (!W) return;
      const c = cv.getContext('2d'), cs = getComputedStyle(el);
      c.clearRect(0, 0, W, H);
      c.strokeStyle = cs.getPropertyValue('--wpad-grid').trim() || 'rgba(128,128,128,.15)'; c.lineWidth = 1;
      c.beginPath(); for (let x = 24; x < W; x += 24) { c.moveTo(x + .5, 0); c.lineTo(x + .5, H); } for (let y = 24; y < H; y += 24) { c.moveTo(0, y + .5); c.lineTo(W, y + .5); } c.stroke();
      c.strokeStyle = cs.color; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 2.2;
      for (const s of st.strokes) line(c, s);
      if (st.cur) line(c, st.cur);
    }
    const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const near = (a, b, p) => { /* is p within 12 px of the segment a-b */
      const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, k = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
      return Math.hypot(a[0] + k * dx - p[0], a[1] + k * dy - p[1]) < 12;
    };
    function rub(pt) { /* the rubber removes whole strokes it touches, like an eraser on squared paper but tidier */
      const before = st.strokes.length;
      const keep = st.strokes.filter(s => !s.p.some((q, i) => near(s.p[i - 1] || q, q, pt)));
      if (keep.length !== before) { if (!st.rubbed) { snap(); st.rubbed = true; } st.strokes = keep; draw(); }
    }
    let id = null;
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'pen') penSeen = true;
      if (e.pointerType === 'touch' && penSeen) return; /* palm or finger once a pen is in use */
      if (e.button > 0 && e.pointerType === 'mouse') return;
      el._fit(); e.preventDefault(); id = e.pointerId; try { cv.setPointerCapture(id); } catch (_) {}
      if (st.erase || e.button === 5) { st.rubbing = true; st.rubbed = false; rub(at(e)); return; }
      st.cur = { p: [at(e)] }; draw();
    });
    cv.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return; e.preventDefault();
      if (st.rubbing) { rub(at(e)); return; }
      if (!st.cur) return;
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of (list.length ? list : [e])) st.cur.p.push(at(ev));
      draw();
    });
    const end = e => {
      if (e.pointerId !== id) return; id = null;
      if (st.cur) { snap(); st.strokes.push(st.cur); st.cur = null; draw(); }
      st.rubbing = false;
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => fit()).observe(cv);
    el._fit = () => { const w = cv.getBoundingClientRect().width; if (w && Math.abs(w - W) > .5) fit(); };
    el._draw = draw;
    return el;
  }
  function el(key) {
    let p = pads.get(key);
    if (!p) { p = make(key); pads.set(key, p); if (pads.size > MAX) pads.delete(pads.keys().next().value); }
    return p;
  }
  /* put the pad under the question text and its picture, above the answer box */
  function place(root, key) {
    const qc = root && root.matches && (root.matches('.qcard') ? root : root.querySelector('.qcard')); if (!qc) return root;
    const qt = qc.querySelector(':scope > .qtext'); if (!qt) return root;
    let after = qt; while (after.nextElementSibling && after.nextElementSibling.matches('.qpic-w, .fig')) after = after.nextElementSibling;
    const p = el(key); after.after(p); setTimeout(p._fit, 0); setTimeout(p._fit, 300);
    return root;
  }
  const mathsy = q => q && (LEARN.trackOf(q.id) === 'maths' || q.kind === 'num' || q.kind === 'frac');
  const keys = new WeakMap(); let n = 0;
  const keyOf = o => { if (!keys.has(o)) keys.set(o, 'q' + (++n)); return keys.get(o); };
  new MutationObserver(() => { for (const p of pads.values()) if (p.isConnected) p._draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-skin', 'class'] }); /* new ink colour when the theme changes */
  /* iPad only (Runo's call): iPadOS reports itself as a Mac, so a Mac with a touch screen is an iPad */
  const on = /iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  return { on, el, place, mathsy, keyOf };
})();

(() => {
  const dp = drillPanel;
  if (!WPAD.on) return;
  drillPanel = function () {
    const r = dp.apply(this, arguments), q = DR && DR.q;
    return q && DR.state !== 'example' && WPAD.mathsy(q) ? WPAD.place(r, 'd' + WPAD.keyOf(q)) : r;
  };
  const mp = VIEWS.mpaper;
  VIEWS.mpaper = function () {
    const r = mp.apply(this, arguments), M = S.mp, q = !MPRES && M && !M.self && M.qs[M.i];
    return q && WPAD.mathsy(q) ? WPAD.place(r, 'm' + WPAD.keyOf(q)) : r;
  };
  const xq = VIEWS.examq;
  VIEWS.examq = function () {
    const r = xq.apply(this, arguments), E = S.exam, p = E && paperOf(E.pid), q = p && p.qs[E.i];
    if (!q || qX(q).same || E.printed) return r;
    const calc = p.g === 'Maths' || qX(q).auto && qX(q).auto.kind === 'num';
    return calc ? WPAD.place(r, 'x' + WPAD.keyOf(E) + '|' + E.i) : r;
  };
})();
