/* Archeron · Fun (11.20.0, Runo's request, 22 Dec 2026): things to play with and watch react, Maths and Science. Experimental.
   No questions, scores or records: nothing here reads or changes your progress. This file has the pages and the shared kit
   (canvas, sliders, buttons); each toy is its own file and calls FUN.add, so a fault in one cannot stop the others.
   A toy: { id, t: title, d: one line, c: colour, art: svg inside a 120 x 80 box, see: [ideas for free play], topics: [ids], make(root, kit) } */
'use strict';
const FUN = (() => {
  const T = [];
  /* colours follow the app's theme (Paper or Night), read when a toy opens */
  function colours() {
    const cs = getComputedStyle(document.documentElement), rgb = (cs.getPropertyValue('--fg-rgb') || '28,32,51').trim(), night = document.documentElement.dataset.mode === 'night';
    return { ink: `rgb(${rgb})`, soft: `rgba(${rgb},.62)`, faint: `rgba(${rgb},.14)`, wash: `rgba(${rgb},.05)`, card: (cs.getPropertyValue('--card') || '#fff').trim(), night };
  }
  /* a canvas drawn in its own fixed units (W x H) and scaled to the page; it stops by itself when the page changes */
  function stage(root, { W = 800, H = 480, label, draw, down, move, up, wheel }) {
    const cv = h('canvas', { class: 'fun-cv', role: 'img', 'aria-label': label || '' }), ctx = cv.getContext('2d'); root.append(cv);
    if (down) cv.classList.add('grab');
    let last = 0, drag = false;
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
    const step = now => {
      if (!cv.isConnected) return;
      const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * dpr), hh = Math.round(cv.clientWidth * H / W * dpr);
      if (w && (cv.width !== w || cv.height !== hh)) { cv.width = w; cv.height = hh; }
      const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      if (w) { ctx.setTransform(w / W, 0, 0, w / W, 0, 0); ctx.clearRect(0, 0, W, H); ctx.lineJoin = ctx.lineCap = 'round'; try { draw(ctx, dt, now / 1000); } catch (e) { console.error(e); return; } }
      requestAnimationFrame(step);
    };
    cv.style.aspectRatio = `${W} / ${H}`;
    if (wheel) cv.addEventListener('wheel', e => { e.preventDefault(); wheel(Math.sign(e.deltaY) * Math.min(60, Math.abs(e.deltaY))); }, { passive: false });
    cv.addEventListener('pointerdown', e => { if (!down || (e.button && e.pointerType === 'mouse')) return; e.preventDefault(); drag = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} down(...pos(e)); });
    cv.addEventListener('pointermove', e => { if (drag && move) move(...pos(e)); });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (!drag) return; drag = false; if (up) up(...pos(e)); });
    requestAnimationFrame(step);
    return cv;
  }
  function slider(label, min, max, step, value, fmt, on) {
    const out = h('output', null, fmt(value)), inp = h('input', { type: 'range', min, max, step, value, 'aria-label': label });
    inp.addEventListener('input', () => { const v = +inp.value; out.textContent = fmt(v); on(v); });
    const el = h('label', { class: 'fun-sl' }, h('span', null, label, out), inp);
    el.set = v => { inp.value = v; out.textContent = fmt(v); };
    return el;
  }
  const btn = (label, on, cls = 'ghost sm') => { const b = h('button', { type: 'button', class: 'btn ' + cls }, label); b.addEventListener('click', () => on(b)); return b; };
  function seg(opts, value, on) {
    const el = h('div', { class: 'chips fun-seg' }), bs = opts.map(([v, l]) => { const b = h('button', { type: 'button', class: 'chip' + (v === value ? ' on' : ''), 'aria-pressed': String(v === value) }, l); b.addEventListener('click', () => { el.set(v); on(v); }); return b; });
    el.append(...bs); el.set = v => bs.forEach((b, i) => { const s = opts[i][0] === v; b.classList.toggle('on', s); b.setAttribute('aria-pressed', String(s)); });
    return el;
  }
  /* "Predict it": choose what you think will happen, then watch it happen. Nothing you pick is saved or scored.
     { n: name, q, o: [choices], a: the right one, set(): get ready, go(): let it run, w: seconds to watch, why } */
  function lab(list) {
    const out = h('div', { class: 'fun-pred' }), names = h('div', { class: 'chips' }), mark = i => [...names.children].forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', String(k === i)); });
    let run = 0;
    const open = i => {
      const x = list[i], me = ++run, q = () => h('p', { class: 'fun-q' }, x.q); mark(i); x.set();
      const pick = (t, k) => { x.go(); const msg = h('p', { class: 'fun-res', role: 'status' }, 'Watch…'); out.replaceChildren(q(), h('p', null, 'You said: ', h('b', null, t)), msg);
        setTimeout(() => { if (me !== run || !out.isConnected) return; msg.replaceChildren(h('b', null, k === x.a ? 'That is what happens. ' : `What happens: ${x.o[x.a]}. `), x.why);
          out.append(h('div', { class: 'row' }, btn('Watch again', () => { x.set(); x.go(); }), btn('Next one', () => open((i + 1) % list.length), 'primary sm'))); }, x.w * 1000); };
      out.replaceChildren(q(), h('div', { class: 'fun-opts' }, x.o.map((t, k) => btn(t, () => pick(t, k), 'ghost'))));
    };
    list.forEach((x, i) => { const b = h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false' }, x.n); b.addEventListener('click', () => open(i)); names.append(b); });
    const el = h('section', { class: 'fun-lab' }, h('b', null, 'Predict it'), h('p', { class: 'muted' }, 'Pick what you think will happen, then watch.'), names, out);
    el.close = () => { run++; out.replaceChildren(); mark(-1); }; el.list = list;
    return el;
  }
  const say = () => { const p = h('p', { class: 'fun-say', role: 'status' }); p.set = t => { if (p.textContent !== t) p.textContent = t; }; return p; };
  const text = (c, s, x, y, col, size = 16, align = 'center', weight = 600) => { c.fillStyle = col; c.font = `${weight} ${size}px system-ui, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };
  const line = (c, pts, col, w = 2) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };
  return { T, add: t => T.push(t), kit: { stage, lab, slider, btn, seg, say, colours, text, disc, line } };
})();
let FUN_SEL = null, FUN_NOW = null; /* FUN_NOW: the toy on screen, kept when the page redraws so your work is not lost */
function funArt(t) { const s = h('span', { class: 'fun-art', 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 120 80">${t.art}</svg>`; return s; }
function vFun() {
  return h('div', { class: 'stack' }, subHero('Learn', 'Fun', 'learn', 'Things to play with and watch react. No questions, no scores.'),
    h('p', null, h('span', { class: 'pill' }, 'Experimental')),
    h('div', { class: 'fun-grid' }, FUN.T.map(t => h('button', { type: 'button', class: 'card fun-card', style: `--c:${t.c}`, 'data-act': 'funOpen', 'data-id': t.id }, funArt(t), h('b', null, t.t), h('span', null, t.d)))));
}
function vFunToy() {
  const t = FUN.T.find(x => x.id === FUN_SEL); if (!t) return vFun();
  const look = document.documentElement.dataset.mode + '/' + document.documentElement.className; let root;
  if (FUN_NOW && FUN_NOW.id === t.id && FUN_NOW.look === look && FUN_NOW.root.isConnected) root = FUN_NOW.root;
  else {
    root = h('div', { class: 'card fun-toy', style: `--c:${t.c}` });
    try { t.make(root, FUN.kit); } catch (e) { console.error(e); root.replaceChildren(h('p', null, 'This one did not start. The others should still work.')); }
    const big = FUN.kit.btn('Big view', b => { const on = root.classList.toggle('big'); b.textContent = on ? 'Close big view' : 'Big view'; b.setAttribute('aria-pressed', String(on)); }, 'ghost sm fun-bigb'); root.prepend(big);
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('big')) { e.stopPropagation(); big.click(); } });
    FUN_NOW = { id: t.id, look, root };
  }
  const tp = t.topics.filter(id => LEARN.TOPIC[id] && !S.hidden[id]);
  return h('div', { class: 'stack' }, subHero('Fun', t.t, 'fun', t.d), root,
    card('Free play ideas', null, h('ul', { class: 'g-ul' }, t.see.map(x => h('li', null, x)))),
    tp.length > 0 && card('Practise this', null, h('div', { class: 'chips' }, tp.map(id => chip([icon('play'), LEARN.name(id)], false, 'drill', { 'data-topic': id })))));
}
Object.assign(VIEWS, { fun: vFun, funtoy: vFunToy }); Object.assign(PARENT, { fun: 'learn', funtoy: 'learn' }); Object.assign(BACKS, { fun: 'Fun' });
ACT.funOpen = el => { FUN_SEL = el.dataset.id; go('funtoy'); };
{
  const vl = VIEWS.learn;
  VIEWS.learn = function () {
    const r = vl.apply(this, arguments), row = r.querySelector && r.querySelector('.tools-row');
    if (row && FUN.T.length) row.append(B([icon('sparkle'), 'Fun'], 'go', 'ghost', { 'data-tab': 'fun' }));
    return r;
  };
}
