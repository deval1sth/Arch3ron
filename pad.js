/* Working pad (11.18.29): a squared-paper pad under maths and science calculation questions, for working
   with a stylus, a mouse or a finger. Each question gets its own pad; the working stays while you answer and
   check, and a new question starts clean. Working is kept in memory only, never in the save.
   Pen and mouse always draw. A finger draws until a pen has touched the pad, then fingers are ignored, so a
   resting palm leaves no marks. Shown on iPads only. Loads after app.js and wraps drillPanel, VIEWS.mpaper and VIEWS.examq. */
const WPAD_TOUCH = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
const WPAD = (() => {
  const pads = new Map(), MAX = 40;
  let penSeen = false;
  function make(key, opts = {}) {
    const cv = h('canvas', { class: 'wpad-cv', 'aria-label': 'Working pad. Write your working here with a pen, mouse or finger.' });
    const st = { strokes: [], hist: [], erase: false, tall: false, cur: null };
    const tool = (ic, label, fn, cls) => { const b = h('button', { type: 'button', class: 'btn ghost sm' + (cls ? ' ' + cls : ''), 'aria-label': label, title: label }, icon(ic), h('span', { class: 'wpad-t' }, label)); let by = ''; b.addEventListener('pointerdown', e => { by = e.pointerType; }); b.addEventListener('click', e => { if (by === 'touch' && penSeen) return; fn(e); }); return b; }; /* once a pen is in use, a palm or finger on a tool does nothing (11.18.48) */
    const penB = tool('pen', 'Pen', () => { st.erase = false; paintTools(); }), eraseB = tool('x', 'Rubber', () => { st.erase = true; paintTools(); });
    const snap = () => { st.hist.push(st.strokes.slice()); if (st.hist.length > 200) st.hist.shift(); }; /* undo steps back one action: a stroke, a rub or a clear */
    const ch = () => { if (el._onchange) el._onchange(); }; /* after every stroke, rub, undo or clear */
    const undoB = tool('back', 'Undo', () => { if (st.hist.length) { st.strokes = st.hist.pop(); draw(); ch(); } });
    const clearB = tool('reset', 'Clear', () => { if (!st.strokes.length) return; snap(); st.strokes = []; draw(); ch(); });
    const sizeB = tool('plus', 'Bigger', () => { st.tall = !st.tall; el.classList.toggle('tall', st.tall); sizeB.querySelector('.wpad-t').textContent = st.tall ? 'Smaller' : 'Bigger'; fit(); });
    const el = h('div', { class: 'wpad' + (opts.draw ? ' draw' : '') },
      h('div', { class: 'wpad-bar' }, h('b', { class: 'wpad-h' }, opts.draw ? 'Your drawing' : 'Working'), h('span', { class: 'grow wpad-hint' }, WPAD_TOUCH ? 'Two-finger tap to undo' : ''), penB, eraseB, undoB, clearB, !opts.draw && sizeB),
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
      const c = cv.getContext('2d'), cs = getComputedStyle(el); inkCol = cs.color;
      c.clearRect(0, 0, W, H);
      c.strokeStyle = cs.getPropertyValue('--wpad-grid').trim() || 'rgba(128,128,128,.15)'; c.lineWidth = 1;
      c.beginPath(); for (let x = 24; x < W; x += 24) { c.moveTo(x + .5, 0); c.lineTo(x + .5, H); } for (let y = 24; y < H; y += 24) { c.moveTo(0, y + .5); c.lineTo(W, y + .5); } c.stroke();
      c.strokeStyle = cs.color; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 2.4;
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
    let id = null, inkCol = '';
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'pen') penSeen = true;
      if (e.pointerType === 'touch' && penSeen) return; /* palm or finger once a pen is in use */
      if (e.button > 0 && e.pointerType === 'mouse') return;
      el._fit(); e.preventDefault(); id = e.pointerId; try { cv.setPointerCapture(id); } catch (_) {}
      busy(true);
      if (st.erase || e.button === 5) { st.rubbing = true; st.rubbed = false; rub(at(e)); return; }
      st.cur = { p: [at(e)] }; draw();
    });
    cv.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return; e.preventDefault();
      if (st.rubbing) { rub(at(e)); return; }
      if (!st.cur) return;
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [e], p = st.cur.p;
      /* (11.18.47) only the new bit of line is drawn while the pen moves; the whole page is redrawn smooth when it lifts.
         Redrawing the grid and every stroke on each move is what made the ink lag on an iPad */
      const c = cv.getContext('2d'); c.strokeStyle = inkCol || (inkCol = getComputedStyle(el).color); c.lineWidth = 2.4; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(p[p.length - 1][0], p[p.length - 1][1]);
      for (const ev of (list.length ? list : [e])) { const q = at(ev); p.push(q); c.lineTo(q[0], q[1]); }
      c.stroke();
    });
    const end = e => {
      if (e.pointerId !== id) return; id = null; busy(false);
      if (st.cur) { snap(); st.strokes.push(st.cur); st.cur = null; draw(); ch(); }
      if (st.rubbing && st.rubbed) ch();
      st.rubbing = false;
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    /* iPad Safari can still scroll from a touch on the canvas, so its touch events are stopped too. A two-finger tap
       (both fingers down and up quickly without moving) undoes, like in notes apps */
    let two = 0;
    cv.addEventListener('touchstart', e => { e.preventDefault(); if (e.touches.length === 2) two = Date.now(); else if (e.touches.length > 2) two = 0; }, { passive: false });
    cv.addEventListener('touchmove', e => { e.preventDefault(); if (two && e.touches.length === 2 && Date.now() - two > 80) two = 0; }, { passive: false });
    cv.addEventListener('touchend', e => { if (two && !e.touches.length && Date.now() - two < 350 && st.hist.length) { st.strokes = st.hist.pop(); draw(); ch(); } if (!e.touches.length) two = 0; });
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => fit()).observe(cv);
    el._fit = () => { const w = cv.getBoundingClientRect().width; if (w && Math.abs(w - W) > .5) fit(); };
    el._draw = draw; el._st = st; el._wh = () => [W, H];
    return el;
  }
  /* (11.18.47) while the pen is down: no text selection anywhere and no page scrolling, so a pen that slides off the pad
     or a palm on the question does not highlight text or move the page mid-sum */
  let down = false;
  function busy(on) { down = on; document.documentElement.classList.toggle('wpad-busy', on); if (!on) { const s = getSelection && getSelection(); if (s && s.rangeCount && !s.isCollapsed) s.removeAllRanges(); } }
  let lastTouch = 0; document.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') lastTouch = Date.now(); }, true);
  /* (11.18.48) with a pad on screen and a pen in use, a palm or finger long-press never starts a selection (answer boxes still can) */
  document.addEventListener('selectstart', e => { if (down) return e.preventDefault(); const t = e.target && (e.target.nodeType === 1 ? e.target : e.target.parentElement); if (t && t.closest('input,textarea')) return; if (penSeen && Date.now() - lastTouch < 2000 && document.querySelector('.wpad')) e.preventDefault(); });
  document.addEventListener('touchmove', e => { if (down) e.preventDefault(); }, { passive: false });
  function el(key, opts) {
    let p = pads.get(key);
    if (!p) {
      p = make(key, opts); pads.set(key, p); if (pads.size > MAX) pads.delete(pads.keys().next().value);
      if (/^(x|m)\|/.test(key)) { /* paper working: back from the device if the app reloaded, and saved after every change */
        const w = held()[key]; if (w && Array.isArray(w.w)) p._st.strokes = w.w.map(s => ({ p: s }));
        p._onchange = () => { const o = held(); o[key] = { d: Date.now(), w: p._st.strokes.map(s => s.p.map(q => [Math.round(q[0]), Math.round(q[1])])) }; hold(o); };
      }
    }
    return p;
  }
  /* (11.18.46) working on paper questions is kept on this device until the paper is long done: an iPad reloads the app in
     the background and sync rebuilds the save, and before this the pad came back blank when it was time to mark */
  const HK = () => 'archeron-padkeep-' + (typeof ME !== 'undefined' && ME.active ? ME.active() : 'me0');
  function held() { let o; try { o = JSON.parse(localStorage.getItem(HK()) || '{}'); } catch (_) { o = {}; } return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
  function hold(o) {
    const old = Date.now() - 4 * 86400000, ks = Object.keys(o).filter(k => o[k] && o[k].d > old).sort((a, b) => o[b].d - o[a].d).slice(0, 80);
    try { localStorage.setItem(HK(), JSON.stringify(Object.fromEntries(ks.map(k => [k, o[k]])))); } catch (_) {}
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
  let test = false; try { test = localStorage.getItem('archeron-padtest') === '1'; } catch (_) {} /* agents' test switch for the local server; nothing in the app sets it */
  const on = test || /iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const peek = key => pads.get(key);
  return { on, el, peek, place, mathsy, keyOf };
})();

/* Working on wrong answers (11.18.32): when a question with working on the pad is marked wrong, the working is kept on
   this device (localStorage, one per topic, never in the save or sync). Next time that topic comes up, a fold above the pad
   shows the old question, your answer, your working and the right method, so you can find the line that went wrong.
   Two right answers on the topic after that, or 21 days, and it is dropped. */
const PADWORK = (() => {
  const key = () => 'archeron-work-' + (typeof ME !== 'undefined' && ME.active ? ME.active() : 'me0');
  const DAYS = 21, CAP = 40;
  function all() {
    let o; try { o = JSON.parse(localStorage.getItem(key()) || '{}'); } catch (_) { o = {}; }
    if (!o || typeof o !== 'object' || Array.isArray(o)) o = {};
    const old = addDays(-DAYS); for (const id of Object.keys(o)) if (!o[id] || !Array.isArray(o[id].w) || !(o[id].d >= old)) delete o[id];
    return o;
  }
  function put(o) {
    const ids = Object.keys(o); if (ids.length > CAP) ids.sort((a, b) => (o[a].d < o[b].d ? -1 : 1)).slice(0, ids.length - CAP).forEach(id => delete o[id]);
    try { localStorage.setItem(key(), JSON.stringify(o)); return true; } catch (_) { return false; }
  }
  /* strokes as flat whole-pixel lists, points closer than 1.5 px dropped: a page of working is a few KB */
  function pack(strokes) {
    return strokes.map(s => { const out = []; let px = -9, py = -9; s.p.forEach((p, i) => { if (i && i < s.p.length - 1 && Math.hypot(p[0] - px, p[1] - py) < 1.5) return; px = p[0]; py = p[1]; out.push(Math.round(p[0]), Math.round(p[1])); }); return out; });
  }
  function keep(id, pad, info) {
    if (!id || !pad || !pad._st.strokes.length) return false;
    const [W, H] = pad._wh(), o = all();
    o[id] = Object.assign({ d: dkey(), W: Math.round(W), H: Math.round(H), w: pack(pad._st.strokes), ok: 0 }, info);
    return put(o);
  }
  const get = id => all()[id] || null;
  function drop(id) { const o = all(); delete o[id]; put(o); }
  function rightAgain(id) { const o = all(); if (!o[id]) return; if (++o[id].ok >= 2) delete o[id]; put(o); }
  /* a still picture of saved working, drawn in the current ink colour on the same squared paper */
  function picture(e) {
    const cv = h('canvas', { class: 'wpad-old', role: 'img', 'aria-label': 'Your working from last time' }), d = window.devicePixelRatio || 1;
    cv.width = e.W * d; cv.height = e.H * d; cv.style.aspectRatio = e.W + ' / ' + e.H;
    requestAnimationFrame(() => paint()); setTimeout(paint, 60);
    function paint() {
      const c = cv.getContext('2d'), cs = getComputedStyle(cv.parentElement || document.body);
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, e.W, e.H);
      c.strokeStyle = cs.getPropertyValue('--wpad-grid').trim() || 'rgba(128,128,128,.15)'; c.lineWidth = 1; c.beginPath();
      for (let x = 24; x < e.W; x += 24) { c.moveTo(x + .5, 0); c.lineTo(x + .5, e.H); } for (let y = 24; y < e.H; y += 24) { c.moveTo(0, y + .5); c.lineTo(e.W, y + .5); } c.stroke();
      c.strokeStyle = cs.color; c.lineWidth = 2.2; c.lineCap = 'round'; c.lineJoin = 'round';
      for (const s of e.w) { if (s.length < 2) continue; c.beginPath(); c.moveTo(s[0], s[1]); if (s.length === 2) c.lineTo(s[0] + .1, s[1]); for (let i = 2; i < s.length; i += 2) c.lineTo(s[i], s[i + 1]); c.stroke(); }
    }
    return cv;
  }
  function fold(id) {
    const e = get(id); if (!e) return null;
    const forget = h('button', { type: 'button', class: 'btn link sm' }, 'Forget this working');
    forget.addEventListener('click', () => { drop(id); render(); });
    return acc('pw-' + id, h('span', { class: 'btn link' }, icon('back'), 'Your working when you got this wrong'),
      h('div', { class: 'pw' },
        h('p', { class: 'muted xs' }, `${fmtDate(e.d)}. Find the line where it went wrong, then try this one.`),
        e.q && h('p', { class: 'pw-q' }, e.q),
        h('p', { class: 'muted xs' }, e.a ? `You answered ${e.a}. ` : '', e.show ? h('span', null, 'Answer: ', h('b', null, e.show)) : null),
        h('div', { class: 'wpad pw-box' }, h('div', { class: 'wpad-box' }, picture(e))),
        e.steps && e.steps.length ? h('ol', { class: 'steps' }, e.steps.map(s => h('li', null, s))) : null,
        forget), { cls: 'pw-acc' });
  }
  return { keep, get, drop, rightAgain, fold, picture, all };
})();

(() => {
  const dp = drillPanel;
  if (!WPAD.on) return;
  const kept = new WeakSet(), seen = new WeakMap(); /* question objects already saved / that showed an older working */
  drillPanel = function () {
    const r = dp.apply(this, arguments), q = DR && DR.q;
    if (!q || DR.state === 'example' || !WPAD.mathsy(q)) return r;
    const k = 'd' + WPAD.keyOf(q), pad = WPAD.peek(k), st = DR.state;
    if ((st === 'wrong' || st === 'shown') && !kept.has(q) && pad && pad._st.strokes.length) {
      kept.add(q); seen.delete(q);
      PADWORK.keep(q.id, pad, { q: String(q.q).slice(0, 400), a: q.kind === 'mcq' ? (DR.picked != null ? q.options[DR.picked] : '') : String(DRAFT.dr || '').trim().slice(0, 60), show: String(q.show || '').slice(0, 120), steps: (q.steps || []).slice(0, 8).map(s => String(s).slice(0, 200)) });
    }
    if (st === 'right' && seen.get(q) === 1) { seen.set(q, 2); PADWORK.rightAgain(q.id); }
    WPAD.place(r, k);
    if (st === 'ask' && !kept.has(q)) { const f = PADWORK.fold(q.id); if (f) { if (!seen.has(q)) seen.set(q, 1); const p = WPAD.peek(k); p && p.before(f); } }
    return r;
  };
  const mp = VIEWS.mpaper;
  VIEWS.mpaper = function () {
    const r = mp.apply(this, arguments), M = S.mp;
    if (MPRES) { /* marked: keep the working of each wrong answer and show it under that question */
      const lis = r.querySelectorAll('.mpres > li');
      MPRES.rows.forEach((row, i) => {
        const pad = !row.ok && WPAD.peek('m|' + String(row.q.q).slice(0, 120)); if (!pad || !pad._st.strokes.length || !lis[i]) return;
        if (!kept.has(row.q)) { kept.add(row.q); PADWORK.keep(row.q.id, pad, { q: String(row.q.q).slice(0, 400), a: String((row.q.kind === 'mcq' && row.a ? row.q.options[+row.a] : row.a) || '').slice(0, 60), show: String(row.q.show || '').slice(0, 120), steps: (row.q.steps || []).slice(0, 8).map(s => String(s).slice(0, 200)) }); }
        const [W, H] = pad._wh(); lis[i].append(h('div', { class: 'wpad pw-box' }, h('p', { class: 'muted xs' }, 'Your working'), h('div', { class: 'wpad-box' }, PADWORK.picture({ W: Math.round(W), H: Math.round(H), w: pad._st.strokes.map(s => s.p.flat()) }))));
      });
      return r;
    }
    const q = M && !M.self && M.qs[M.i];
    return q && WPAD.mathsy(q) ? WPAD.place(r, 'm|' + String(q.q).slice(0, 120)) : r;
  };
  const xq = VIEWS.examq;
  VIEWS.examq = function () {
    const r = xq.apply(this, arguments), E = S.exam, p = E && paperOf(E.pid), q = p && p.qs[E.i];
    if (!q || qX(q).same || E.printed) return r;
    const x = qX(q), calc = p.g === 'Maths' || x.auto && x.auto.kind === 'num'; if (!calc) return r;
    const k = 'x|' + E.pid + '|' + E.i, pad = WPAD.el(k); /* by paper and question, so it survives a reload or a sync */
    /* marked and short of full marks: keep the working under the part's skill, the same id the debrief uses */
    if (pad && pad._st.strokes.length && E.marked && E.marked[E.i] && qScore(q, E.got[E.i], E.lv[E.i]) < qMax(q)) {
      const id = x.tid || (x.auto && x.auto.id) || (EXAM_LINK[groupOf(p) + '|' + q[0]] || [])[0];
      const tag = k + '#' + E.got[E.i].join('') + E.lv[E.i];
      if (id && LEARN.TOPIC[id] && pad._keptAs !== tag) { pad._keptAs = tag; PADWORK.keep(id, pad, { q: String(q[1]).slice(0, 400), a: String(E.ans[E.i] || '').slice(0, 60), show: x.auto && x.auto.show ? String(x.auto.show).slice(0, 120) : '', steps: x.auto && x.auto.steps ? x.auto.steps.slice(0, 8).map(s => String(s).slice(0, 200)) : qTicks(q).slice(0, 8).map(s => String(s).slice(0, 200)) }); }
    }
    return WPAD.place(r, k);
  };
})();
