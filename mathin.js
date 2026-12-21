/* mathin.js (11.18.58): typing maths answers on a PC. Runo (21 Dec 2026): "there should be a more optimal way to input answers on PC".
   Three helpers under the answer box, PC only (the iPad keeps its keypad):
   1 a live preview: what you typed, written as maths (4.7 × 10⁵, ¾ as a stacked fraction, −4 < x < 2), and whether the format is
     understood. It only ever says "understood", never right or wrong (LEARN.check's valid, not ok), so it is safe in a timed paper.
   2 smart typing: ^2 -> ², <= -> ≤, sqrt -> √, * -> ×, only for answer kinds whose checker reads that symbol (see learn.js check).
     Backspace straight after a change puts back what you typed, and stops changing that answer.
   3 a symbol bar: the symbols that answer kind takes, with the key to type each one.
   Hooks in by wrapping keypad(q, target), which every maths answer box already calls with its question. Names start with mi. */
const MI_SKIP = new Set(['mcq', 'str']);
const miOn = q => !!q && !q.def && !MI_SKIP.has(q.kind) && !document.documentElement.classList.contains('ipad');
const MI_Q = {}, MI_OFF = {};
/* which conversions each kind's checker understands */
function miRules(k) {
  const r = [];
  if (['quad', 'poly', 'ctsq', 'fact', 'fact2', 'expr'].includes(k)) r.push([/\^2/g, '²']);
  if (k === 'poly') r.push([/\^3/g, '³']);
  if (k === 'ineq' || k === 'eint') r.push([/<=|=</g, '≤']);
  if (k === 'ineq') r.push([/>=|=>/g, '≥']);
  if (k === 'surd') r.push([/sqrt|root/gi, '√']);
  if (['expr', 'lin'].includes(k)) r.push([/\*/g, '×']);
  if (k === 'sf') r.push([/(\d)\s*[x*]\s*(?=1)/g, '$1 × ']);
  if (k === 'written') r.push([/\^2/g, '²'], [/\^3/g, '³'], [/<=/g, '≤'], [/>=/g, '≥'], [/sqrt/gi, '√'], [/->/g, '→']);
  return r;
}
/* the symbols worth a key, per kind: [label, text to insert, shortcut shown] */
function miKeys(k) {
  const K = [];
  if (['quad', 'poly', 'ctsq', 'fact', 'fact2', 'expr'].includes(k)) K.push(['x²', '²', '^2']);
  if (k === 'poly') K.push(['x³', '³', '^3']);
  if (k === 'sf') K.push(['× 10ⁿ', ' × 10^', 'x 10^']);
  if (k === 'surd') K.push(['√', '√', 'sqrt']);
  if (k === 'ineq' || k === 'eint') K.push(['<', '<', '<'], ['≤', '≤', '<=']);
  if (k === 'ineq') K.push(['>', '>', '>'], ['≥', '≥', '>=']);
  if (['frac', 'line', 'expr'].includes(k)) K.push(['a/b', '/', '/']);
  if (['expr', 'fact', 'fact2', 'ctsq'].includes(k)) K.push(['( )', '()', '( )']);
  if (k === 'ratio') K.push([':', ':', ':']);
  if (['roots', 'pairs', 'pair'].includes(k)) K.push(['x =', 'x = ', 'x='], [', y =', ', y = ', ', y=']);
  if (k === 'ineq') K.push(['or', ' or ', 'or']);
  if (K.length) K.push(['−', '-', '-']);
  return K;
}
const MI_SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
/* what was typed, written as maths. Built from text nodes, never markup */
function miPretty(raw) {
  let s = String(raw).trim().replace(/\s+/g, ' ')
    .replace(/\^\(?(-?\d+)\)?/g, (_, e) => [...e].map(c => MI_SUP[c]).join(''))
    .replace(/<=|=</g, '≤').replace(/>=|=>/g, '≥').replace(/sqrt|root/gi, '√').replace(/\*/g, '×')
    .replace(/(\d)\s*x\s*(?=10)/gi, '$1 × ').replace(/([\w²³⁰-⁹)])\s*-\s*/g, '$1 − ').replace(/-/g, '−').replace(/\s*\+\s*/g, ' + ').replace(/\s*([<>≤≥=])\s*/g, ' $1 ').replace(/\s*,\s*/g, ', ');
  const out = h('span', { class: 'mi-math' }), re = /(\(?[\w.√²³]+\)?)\/(\(?[\w.]+\)?)/g; let at = 0, m;
  while ((m = re.exec(s))) { if (m.index > at) out.append(s.slice(at, m.index));
    out.append(h('span', { class: 'mi-frac' }, h('span', null, m[1].replace(/^\((.*)\)$/, '$1')), h('span', null, m[2].replace(/^\((.*)\)$/, '$1')))); at = re.lastIndex; }
  if (at < s.length) out.append(s.slice(at));
  return { el: out, text: s };
}
function miUpdate(t) {
  const inp = document.getElementById(t), box = document.querySelector(`.mi[data-t="${t}"] .mi-prev`), q = MI_Q[t];
  if (!inp || !box || !q) return;
  const raw = inp.value.trim(); box.textContent = '';
  if (!raw) { box.className = 'mi-prev'; return; }
  let r = null; try { r = LEARN.check(q, raw); } catch (e) { r = null; }
  const P = miPretty(raw), plain = q.kind === 'num' && /^-?[\d.,]+$/.test(raw);
  box.className = 'mi-prev ' + (r && r.valid ? 'ok' : 'bad');
  if (!plain) box.append(h('span', { class: 'mi-l' }, 'Reads as'), P.el);
  box.append(h('span', { class: 'mi-st' }, r && r.valid ? (plain ? '✓ Format understood' : '✓') : (r && r.msg) || 'Not a format the checker reads yet'));
}
const _miKeypad = keypad;
keypad = function (q, t) {
  const kp = _miKeypad(q, t);
  if (kp || !miOn(q)) return kp;
  if (MI_Q[t] !== q) delete MI_OFF[t];
  MI_Q[t] = q;
  const keys = miKeys(q.kind);
  setTimeout(() => miUpdate(t)); /* the box is in the page by then, holding any draft */
  return h('div', { class: 'mi', 'data-t': t },
    h('div', { class: 'mi-prev', 'aria-live': 'polite' }),
    keys.length > 0 && h('div', { class: 'mi-bar', role: 'group', 'aria-label': 'Maths symbols' },
      keys.map(([l, v, sc]) => B([h('b', null, l), h('small', null, sc)], 'miKey', 'mi-k', { 'data-v': v, 'data-t': t, 'aria-label': `Insert ${l}`, title: `Insert ${l} (or type ${sc})` }))));
};
let MI_LAST = null; /* the last smart change: { t, before, after } */
document.addEventListener('input', e => {
  const el = e.target, t = el && el.id; if (!t || !MI_Q[t] || e.miOwn) return;
  if (!MI_OFF[t]) {
    let v = el.value; const before = v;
    for (const [re, to] of miRules(MI_Q[t].kind)) v = v.replace(re, to);
    if (v !== before) { const end = el.selectionEnd === before.length; el.value = v; if (end) el.setSelectionRange(v.length, v.length); MI_LAST = { t, before, after: v };
      const ev = new Event('input', { bubbles: true }); ev.miOwn = true; el.dispatchEvent(ev); }
    else if (MI_LAST && MI_LAST.t === t && v !== MI_LAST.after) MI_LAST = null;
  }
  miUpdate(t);
});
document.addEventListener('keydown', e => {
  const el = e.target; if (e.key !== 'Backspace' || !MI_LAST || !el || el.id !== MI_LAST.t || el.value !== MI_LAST.after) return;
  e.preventDefault(); el.value = MI_LAST.before; MI_OFF[el.id] = true; MI_LAST = null;
  const ev = new Event('input', { bubbles: true }); ev.miOwn = true; el.dispatchEvent(ev); miUpdate(el.id);
});
document.addEventListener('mousedown', e => { if (e.target.closest && e.target.closest('.mi-k')) e.preventDefault(); }); /* keep the cursor in the box */
Object.assign(ACT, {
  miKey(el) {
    const inp = document.getElementById(el.dataset.t); if (!inp || inp.disabled) return;
    const v = el.dataset.v, a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
    inp.value = inp.value.slice(0, a) + v + inp.value.slice(b);
    const at = a + (v === '()' ? 1 : v.length); inp.focus(); inp.setSelectionRange(at, at);
    const ev = new Event('input', { bubbles: true }); ev.miOwn = true; inp.dispatchEvent(ev); miUpdate(inp.id);
  }
});
/* the written answer box on maths and science papers (self-marked, so any symbol is fine): smart typing and a symbol bar there too */
const MI_W = { Maths: [['x²', '²', '^2'], ['x³', '³', '^3'], ['√', '√', 'sqrt'], ['π', 'π', ''], ['≤', '≤', '<='], ['≥', '≥', '>='], ['×', '×', ''], ['÷', '÷', ''], ['±', '±', ''], ['°', '°', '']],
  Science: [['x²', '²', '^2'], ['x³', '³', '^3'], ['→', '→', '->'], ['×', '×', ''], ['÷', '÷', ''], ['°', '°', ''], ['Δ', 'Δ', ''], ['µ', 'µ', ''], ['Ω', 'Ω', '']] };
document.addEventListener('focusin', e => {
  const ta = e.target; if (!ta || ta.tagName !== 'TEXTAREA' || ta.id !== 'exans' || document.documentElement.classList.contains('ipad')) return;
  const p = S.exam && typeof paperOf === 'function' && paperOf(S.exam.pid), set = p && MI_W[/math/i.test(p.subj) ? 'Maths' : /science|biology|chemistry|physics/i.test(p.subj) ? 'Science' : ''];
  if (!set) return;
  if (MI_Q.exans && MI_Q.exans.kind !== 'written') delete MI_OFF.exans;
  MI_Q.exans = { kind: 'written' };
  if (ta.nextElementSibling && ta.nextElementSibling.classList.contains('mi')) return;
  ta.after(h('div', { class: 'mi mi-w', 'data-t': 'exans' }, h('div', { class: 'mi-bar', role: 'group', 'aria-label': 'Symbols' },
    set.map(([l, v, sc]) => B([h('b', null, l), sc && h('small', null, sc)], 'miKey', 'mi-k', { 'data-v': v, 'data-t': 'exans', 'aria-label': `Insert ${l}`, title: sc ? `Insert ${l} (or type ${sc})` : `Insert ${l}` })))));
});
