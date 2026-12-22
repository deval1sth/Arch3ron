/* Archeron · Stuck facts (11.20.0, Runo's request, 22 Dec 2026). A fact missed twice or more, and wrong last time, is not
   helped by the same question again. This teaches it another way: the two ideas you mix up side by side, the picture from
   Notes, then a line in your own words that comes back with it.
   When a fact is asked is NOT changed here: asking missed facts sooner lost in the simulator (11 Dec 2026), so S.items is
   never edited by the teaching part. The only thing that counts is a check on a later day, which is recorded like any answer.
   Saved in S.tc.stuck[key] = { x: { what you picked: times }, h: your words, d: day untangled, w: day it came back right }. */
'use strict';
const STUCK_SUBJ = ['biology', 'chemistry', 'physics', 'maths']; /* maths and science only, as Runo asked for new features */
const STUCK = (() => {
  const box = () => { if (!S.tc || typeof S.tc !== 'object' || Array.isArray(S.tc)) S.tc = {}; const t = S.tc.stuck; return S.tc.stuck = t && typeof t === 'object' && !Array.isArray(t) ? t : {}; };
  const peek = k => { const t = S.tc && S.tc.stuck, o = t && t[k]; return o && typeof o === 'object' ? o : {}; };
  const entry = k => { const b = box(); return b[k] = b[k] && typeof b[k] === 'object' ? b[k] : {}; };
  const isStuck = k => { const m = S.items[k]; return !!m && m[0] - m[1] >= 2 && m[2] === 0; };
  let IX = null, IXM = null;
  /* key → { k, p, a, id, s, def } for every fact on your course */
  function index() {
    const sig = SPEC.mode(); if (IX && IXM === sig) return IX;
    IX = new Map(); IXM = sig;
    for (const [id, t] of Object.entries(LEARN.TOPIC)) if (STUCK_SUBJ.includes(t.subject) && (t.type === 'recall' || t.type === 'def'))
      for (const it of LEARN.itemsOf(id)) if (!IX.has(it.k)) IX.set(it.k, { k: it.k, p: it.p, a: it.a, id, s: t.subject, def: t.type === 'def' });
    return IX;
  }
  const mine = f => !S.hidden[f.id] && mySubjects().some(s => s.id === f.s);
  const miss = k => S.items[k][0] - S.items[k][1];
  const waiting = f => { const e = peek(f.k); return !!e.d && e.d >= S.items[f.k][3]; }; /* untangled since the last miss */
  const facts = () => [...index().values()].filter(f => isStuck(f.k) && mine(f));
  const todo = () => facts().filter(f => !waiting(f)).sort((a, b) => S.items[b.k][3] - S.items[a.k][3] || miss(b.k) - miss(a.k));
  const ready = () => facts().filter(f => waiting(f) && today() - peek(f.k).d >= 2);
  const resting = () => facts().filter(f => waiting(f) && today() - peek(f.k).d < 2);
  const freed = () => [...index().values()].filter(f => peek(f.k).d && S.items[f.k] && S.items[f.k][2] > 0);
  /* what you picked instead, as a fact of its own where the app knows it */
  function mix(f) {
    const x = Object.entries(peek(f.k).x || {}).sort((a, b) => b[1] - a[1])[0]; if (!x) return null;
    const t = x[0], same = [...index().values()].filter(o => o.id === f.id && o.k !== f.k).find(o => o.a === t || o.p === t);
    if (same) return { p: same.p, a: same.a, def: same.def };
    const g = typeof glossFind === 'function' && glossFind(t, f.s);
    return g ? { p: g.t, a: g.d, def: true } : { p: t, a: '', def: true };
  }
  const byTerm = f => f.def || f.a.length > 42; /* a long answer reads better under its question */
  const nm = f => (byTerm(f) ? f.p : f.a), what = f => (byTerm(f) ? f.a : f.p);
  const stem = s => String(s).toLowerCase().replace(/[^a-z0-9 -]/g, '').trim().replace(/s$/, '');
  /* the line of Notes about this fact, and a diagram only if the diagram itself names it */
  function look(f) {
    if (typeof NOTES === 'undefined') return {};
    const key = stem(nm(f)); if (key.length < 4 || key.length > 42) return {};
    const hit = t => stem(t).includes(key), out = {};
    for (const id of NOTE_ORDER) { const n = NOTES[id]; if (n.s !== f.s) continue;
      for (const p of n.pages) for (const raw of String(p.b).split('\n')) { const l = raw.trim();
        if (!out.aid && /^!aid /.test(l) && hit(l)) out.aid = l.slice(5);
        if (!out.line && /^(- |\d+\. |[A-Z])/.test(l) && /\*\*|\[\[/.test(l) && hit(l)) { out.line = l.replace(/^(- |\d+\. )/, ''); out.id = id; }
        const m = /^!fig (\S+)(?: (.*))?/.exec(l);
        if (m && !out.fig && typeof DIAG !== 'undefined' && DIAG[m[1]] && stem(DIAG[m[1]]().replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).includes(key)) out.fig = [m[1], m[2] || ''];
      } }
    return out;
  }
  /* called after every wrong answer in practice: remember which wrong choice was picked */
  function note(q, picked) {
    if (!q || !q.key || q.kind !== 'mcq' || picked == null || picked === q.a || !index().has(q.key)) return;
    const t = String(q.options[picked]).slice(0, 220), e = entry(q.key), x = e.x = e.x && typeof e.x === 'object' ? e.x : {};
    x[t] = (x[t] || 0) + 1;
    const ks = Object.keys(x); if (ks.length > 4) delete x[ks.sort((a, b) => x[a] - x[b]).find(k => k !== t)];
  }
  const done = (k, words) => { const e = entry(k); if (words) e.h = words.slice(0, 200); e.d = today(); };
  return { index, isStuck, todo, ready, resting, freed, mix, look, note, done, peek, nm, what, waiting };
})();

/* ---------- one fact, taught another way ---------- */
function stuckCard(f) {
  const x = STUCK.mix(f), L = STUCK.look(f), e = STUCK.peek(f.k);
  const side = (tag, a, b, cls) => h('div', { class: 'sk-side ' + cls }, h('span', { class: 'g-tag' }, tag), h('b', null, a), b && h('p', null, b));
  return h('div', { class: 'sk-body' },
    x ? h('div', { class: 'sk-vs' }, side('This one', STUCK.nm(f), STUCK.what(f), 'yes'), side('You mixed it up with', STUCK.nm(x), STUCK.what(x), 'other'))
      : h('div', { class: 'sk-vs one' }, side('The fact', STUCK.nm(f), STUCK.what(f), 'yes')),
    L.fig && noteFig(L.fig[0], L.fig[1]),
    L.line && h('p', { class: 'sk-note' }, noteInline(L.line)),
    L.aid && h('div', { class: 'nt-box aid' }, h('span', { class: 'nt-tag' }, 'Memory aid'), h('p', null, noteInline(L.aid))),
    h('label', { class: 'field sk-own' }, h('span', null, x ? 'In your own words: how will you tell them apart?' : 'In your own words: how will you remember it?'),
      h('textarea', { id: 'sk-own', rows: 2, maxlength: 200, 'data-draft': 'sk', value: DRAFT.sk == null ? e.h || '' : DRAFT.sk, placeholder: 'A rhyme, a picture in your head, anything that works for you' })));
}

/* ---------- the page ---------- */
let SKR = null; /* { mode: 'teach' | 'recall' | 'check', keys, i, open } */
const skFact = () => SKR && STUCK.index().get(SKR.keys[SKR.i]);
function vStuck() {
  const f = skFact(), hero = subHero('Learn', 'Stuck facts', 'learn', 'Facts that keep slipping, taught a different way.');
  if (SKR && !f) SKR = null;
  if (f && SKR.mode === 'teach') return h('div', { class: 'stack narrow' }, hero, h('section', { class: 'card sk-card' },
    h('div', { class: 'drill-meta' }, h('span', { class: 'pill' }, LEARN.name(f.id))), stuckCard(f),
    h('div', { class: 'row' }, B('Next', 'skNext', 'primary grow'), B('Leave this one', 'skSkip', 'ghost'))));
  if (f) { const e = STUCK.peek(f.k), chk = SKR.mode === 'check';
    return h('div', { class: 'stack narrow' }, hero, h('section', { class: 'card sk-card' },
      h('div', { class: 'drill-meta' }, h('span', { class: 'pill' }, LEARN.name(f.id)), h('span', null, chk ? 'Still there?' : 'From memory')),
      h('p', { class: 'qtext' }, f.def ? `What does “${f.p}” mean?` : f.p),
      !SKR.open ? [h('p', { class: 'muted' }, 'Say it out loud or in your head first.'), B('Show the answer', 'skOpen', 'primary wide', { id: 'nextq' })]
        : [h('div', { class: 'lf-fact' }, h('p', null, f.a)), e.h && h('p', { class: 'sk-hook' }, h('b', null, 'Your words: '), e.h),
          chk ? h('div', { class: 'row' }, B([icon('check'), 'I knew it'], 'skMark', 'primary grow', { 'data-ok': 1, id: 'nextq' }), B('Not yet', 'skMark', 'ghost', { 'data-ok': 0 }))
            : B('Next', 'skNext', 'primary wide', { id: 'nextq' })])); }
  const td = STUCK.todo(), rd = STUCK.ready(), rs = STUCK.resting(), fr = STUCK.freed(), row = x => h('li', null, h('b', null, STUCK.nm(x)), STUCK.peek(x.k).h ? h('span', null, STUCK.peek(x.k).h) : h('span', { class: 'muted' }, LEARN.name(x.id)));
  return h('div', { class: 'stack narrow' }, hero,
    rd.length > 0 && card('See if they stayed', null, h('p', { class: 'muted' }, 'You untangled these a few days ago. Try them from memory.'), B('Try them', 'skGo', 'primary', { 'data-m': 'check' })),
    td.length > 0 ? card('Untangle a few', null, h('p', { class: 'muted' }, 'Each one shows what it gets mixed up with, a picture if there is one, and space for your own words.'),
      h('ul', { class: 'sk-list' }, td.slice(0, 4).map(row)), B([icon('play'), 'Start'], 'skGo', rd.length ? 'ghost' : 'primary', { 'data-m': 'teach' }))
      : !rd.length && card(null, null, h('p', null, 'Nothing is stuck right now.'), h('p', { class: 'muted' }, 'If a Maths or Science fact goes wrong more than once, it turns up here and is taught a different way.')),
    rs.length > 0 && card('Settling in', null, h('p', { class: 'muted' }, 'Untangled recently. They come back in a couple of days.'), h('ul', { class: 'sk-list' }, rs.slice(0, 8).map(row))),
    fr.length > 0 && card('Unstuck', null, h('p', { class: 'muted' }, 'These used to slip, and now you know them.'), h('ul', { class: 'sk-list ok' }, fr.slice(-12).reverse().map(row))));
}
VIEWS.stuck = vStuck; PARENT.stuck = 'learn'; BACKS.stuck = 'Stuck facts';

const skStep = () => { DRAFT.sk = null; SKR.open = false; SKR.i++;
  if (SKR.i >= SKR.keys.length) { if (SKR.mode === 'teach' && SKR.did && SKR.did.length) SKR = { mode: 'recall', keys: SKR.did, i: 0 }; else { const m = SKR.mode; SKR = null; if (m === 'recall') toast('Done. They come back in a couple of days to see if they stayed.'); } }
  render({ focus: SKR && SKR.mode !== 'teach' ? '#nextq' : null }); scrollTo({ top: 0 }); };
Object.assign(ACT, {
  skGo(el) { const m = el.dataset.m, L = m === 'check' ? STUCK.ready().slice(0, 6) : STUCK.todo().slice(0, 4); if (!L.length) return; DRAFT.sk = null; SKR = { mode: m, keys: L.map(f => f.k), i: 0, did: [] }; if (TAB !== 'stuck') go('stuck'); else { render(); scrollTo({ top: 0 }); } },
  skOpen() { if (SKR) { SKR.open = true; render({ focus: '#nextq' }); } },
  skNext() { const f = skFact(); if (!f) return; if (SKR.mode === 'teach') { STUCK.done(f.k, (DRAFT.sk || '').trim()); SKR.did.push(f.k); save(); } skStep(); },
  skSkip() { if (SKR) skStep(); },
  skMark(el) { const f = skFact(); if (!f) return; const ok = el.dataset.ok === '1'; record(f.id, ok, f.k); if (ok) { toast('Unstuck'); } skStep(); },
  skHere() { if (DR && DR.q) { DR.sk = DR.q; DRAFT.sk = null; render(); } },
  skKeep() { if (!DR || !DR.q) return; STUCK.done(DR.q.key, (DRAFT.sk || '').trim()); DRAFT.sk = null; DR.skDone = DR.q; save(); render({ focus: '#nextq' }); }
});

/* ---------- in practice: after a repeat miss ---------- */
{
  const fin = finishAnswer;
  finishAnswer = function (res) { try { if (DR && DR.q && res && !res.ok && res.valid !== false) STUCK.note(DR.q, DR.picked); } catch (e) { console.error(e); } return fin(res); };
  const dp = drillPanel;
  drillPanel = function () {
    const el = dp.apply(this, arguments);
    try {
      const q = DR && DR.q; if (!el || !el.querySelector || !q || !q.key || !['wrong', 'shown'].includes(DR.state) || TEST_CTX.has(DR.ctx) || (T.rescue && timerActive())) return el;
      const f = STUCK.index().get(q.key), fb = el.querySelector('.fb.no'); if (!f || !fb || !STUCK.isStuck(q.key)) return el;
      const e = STUCK.peek(q.key), row = fb.querySelector('#nextq')?.closest('.row');
      const box = DR.skDone === q ? h('div', { class: 'sk-in' }, h('p', null, 'Kept. Your words will be here if it slips again.'))
        : DR.sk === q ? h('div', { class: 'sk-in' }, stuckCard(f), B('Keep it', 'skKeep', 'primary'))
        : h('div', { class: 'sk-in' }, h('b', null, 'This one keeps slipping'), e.h && h('p', { class: 'sk-hook' }, h('b', null, 'Your words: '), e.h), B(e.h ? 'Look at it again' : 'Try it a different way', 'skHere', 'ghost sm'));
      if (row) row.before(box); else fb.append(box);
    } catch (e) { console.error(e); }
    return el;
  };
  const vl = VIEWS.learn;
  VIEWS.learn = function () {
    const r = vl.apply(this, arguments), row = r.querySelector && r.querySelector('.tools-row');
    if (row) row.append(B([icon('target'), 'Stuck facts'], 'go', 'ghost', { 'data-tab': 'stuck' }));
    return r;
  };
}
