/* Fun · Atom forge. Build: protons decide the element, electrons fill 2.8.8.2. Join: metals give outer electrons to non-metals,
   non-metals share pairs, and a full outer shell does nothing. Compounds are only named when they are on the list below. */
'use strict';
FUN.add({ id: 'atoms', t: 'Atom forge', c: '#8b5cf6', d: 'Build atoms, then push them together and see what happens.',
  art: '<circle cx="44" cy="40" r="25" fill="none" stroke="#8b5cf6" stroke-width="3"/><circle cx="78" cy="40" r="25" fill="none" stroke="#ec4899" stroke-width="3"/><circle cx="44" cy="40" r="8" fill="#8b5cf6"/><circle cx="78" cy="40" r="8" fill="#ec4899"/><circle cx="61" cy="34" r="4.5" fill="#8b5cf6"/><circle cx="61" cy="46" r="4.5" fill="#ec4899"/>',
  see: ['Push sodium into chlorine. One electron moves across and both end up charged.', 'Make water: one oxygen needs two hydrogens before every outer shell is full.', 'Try to join helium to anything.', 'In Build, add a neutron. The element stays the same, so you have made an isotope.'],
  topics: ['d-c-atoms', 'd-c-bonding', 'c-bonding'],
  make(root, K) {
    const C = K.colours(), info = K.say(), ctl = h('div', { class: 'fun-ctl' });
    const EL = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium'.split(',').map(s => s.split(' '));
    const conf = n => { const o = []; for (const m of [2, 8, 8, 2]) { if (n <= 0) break; o.push(Math.min(m, n)); n -= m; } return o; };
    const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]), chg = q => (q === 0 ? '' : (Math.abs(q) > 1 ? sup(Math.abs(q)) : '') + (q > 0 ? '⁺' : '⁻'));
    let mode = 'join', p = 6, n = 6, e = 6, A = [], held = null, msg = '', msgT = 0;
    const COL = { H: '#64748b', He: '#0ea5e9', C: '#b45309', N: '#2563eb', O: '#dc2626', Na: '#7c3aed', Mg: '#059669', Cl: '#65a30d', Ne: '#0891b2' }, Z = { H: 1, He: 2, C: 6, N: 7, O: 8, Ne: 10, Na: 11, Mg: 12, Cl: 17 }, METAL = new Set(['Na', 'Mg']);
    const NAME = { H2: 'hydrogen, H₂', O2: 'oxygen, O₂', N2: 'nitrogen, N₂', Cl2: 'chlorine, Cl₂', ClH: 'hydrogen chloride, HCl', H2O: 'water, H₂O', CH4: 'methane, CH₄', CO2: 'carbon dioxide, CO₂', H3N: 'ammonia, NH₃', CCl4: 'tetrachloromethane, CCl₄', ClNa: 'sodium chloride, NaCl', MgO: 'magnesium oxide, MgO', Cl2Mg: 'magnesium chloride, MgCl₂', Na2O: 'sodium oxide, Na₂O' };
    const outer = z => conf(z).at(-1), isFull = a => a.sym === 'H' ? a.need === 0 : a.need === 0 || a.lost && a.val === 0;
    function add(sym) { const o = outer(Z[sym]), full = sym === 'He' || sym === 'Ne'; if (A.length >= 9) { tell('The bench is full. Clear it to start again.'); return; } const k = A.length; A.push({ sym, x: 110 + (k % 5) * 145, y: 120 + Math.floor(k / 5) * 210 + (k % 2) * 40, val: o, need: full ? 0 : sym === 'H' ? 1 : METAL.has(sym) ? 0 : 8 - o, noble: full, q: 0, got: 0, bonds: [], lost: 0 }); }
    const tell = t => { msg = t; msgT = 1; };
    const group = a => { const s = new Set([a]), st = [a]; while (st.length) for (const b of st.pop().bonds) if (!s.has(b.o)) { s.add(b.o); st.push(b.o); } return [...s]; };
    const nm = a => EL[Z[a.sym] - 1][1].toLowerCase();
    function meet(a, b) {
      if (group(a).includes(b)) return false; const Ma = METAL.has(a.sym), Mb = METAL.has(b.sym);
      if (a.noble || b.noble) { tell(`Nothing happens: ${nm(a.noble ? a : b)} already has a full outer shell, so it does not need to gain, lose or share electrons.`); return false; }
      if (Ma && Mb) { tell('Two metals do not pass electrons between them like this. In a solid metal, the outer electrons are shared by the whole structure and move freely.'); return false; }
      if (Ma !== Mb) { const m = Ma ? a : b, x = Ma ? b : a; if (x.sym === 'H' || x.sym === 'C' || x.sym === 'N') { tell(`That pair is not one to learn at GCSE. Try ${nm(m)} with oxygen or chlorine.`); return false; }
        if (x.bonds.some(o => !o.ion)) { tell(`This ${nm(x)} is already sharing electrons, so leave it be.`); return false; }
        const k = Math.min(m.val, x.need); if (!k) { tell(m.val ? `This ${nm(x)} already has a full outer shell.` : `This ${nm(m)} has already lost its outer electrons.`); return false; }
        m.val -= k; m.q += k; m.lost += k; x.need -= k; x.got += k; x.q -= k; link(a, b, { ion: k, t: 1 }); report(a, `The ${nm(m)} atom gives ${k === 1 ? 'one electron' : 'two electrons'} to the ${nm(x)}. They become oppositely charged ions, so they attract: an ionic bond.`); return true; }
      if (a.q || b.q) { tell('One of these is already an ion, so it does not need to share.'); return false; }
      const k = Math.min(a.need, b.need, a.sym === 'C' && b.sym === 'C' ? 1 : 3); if (!k) { tell(`The ${nm(a.need ? b : a)} atom already has a full outer shell, so it cannot share any more.`); return false; }
      a.need -= k; b.need -= k; link(a, b, { sh: k }); report(a, `They share ${['', 'one pair', 'two pairs', 'three pairs'][k]} of electrons: a ${['', 'single', 'double', 'triple'][k]} covalent bond.`); return true;
    }
    function link(a, b, o) { a.bonds.push({ o: b, ...o }); b.bonds.push({ o: a, ...o }); }
    const formula = g => { const c = {}; g.forEach(a => { c[a.sym] = (c[a.sym] || 0) + 1; }); return Object.keys(c).sort().map(s => s + (c[s] > 1 ? c[s] : '')).join(''); };
    function report(a, t) { const g = group(a), left = g.filter(x => (METAL.has(x.sym) ? x.val > 0 : x.need > 0)); const f = NAME[formula(g)];
      tell(t + (left.length ? ` ${nm(left[0])[0].toUpperCase() + nm(left[0]).slice(1)} is not finished: it still has ${METAL.has(left[0].sym) ? `${left[0].val} outer electron to give away` : `space for ${left[0].need} more`}.` : f ? ` Every outer shell is full. You made ${f}.` : ' Every outer shell is full.')); }
    const RAD = a => (a.sym === 'H' ? 32 : 52);
    /* bonded atoms settle at the right distance: overlapping when they share, side by side when they are ions */
    function settle(dt) {
      const f = Math.min(1, dt * 9);
      for (const a of A) for (const b of a.bonds) { const o = b.o, dx = o.x - a.x, dy = o.y - a.y, d = Math.hypot(dx, dy) || 1, w = b.ion ? RAD(a) + RAD(o) + 34 : RAD(a) + RAD(o) - 16, m = (d - w) / d * .5 * f; if (a !== held) { a.x += dx * m; a.y += dy * m; } if (o !== held) { o.x -= dx * m; o.y -= dy * m; } }
      for (const a of A) for (const b of A) { if (a === b || a.bonds.some(o => o.o === b)) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, same = group(a).includes(b), mid = same && a.bonds.find(o => o.o.sym === 'C' && o.sh === 2 && b.bonds.some(k => k.o === o.o)), w = mid ? 2 * (RAD(a) + RAD(mid.o) - 16) : RAD(a) + RAD(b) + (same ? 26 : 12) + (a.q || b.q ? 34 : 0); if (d < w && !(held && !same)) { const m = (w - d) / d * .5 * f; if (b !== held) { b.x += dx * m; b.y += dy * m; } } }
      for (const a of A) if (a !== held) { a.x = Math.max(60, Math.min(740, a.x)); a.y = Math.max(60, Math.min(420, a.y)); }
    }
    function drawAtom(c, a) {
      const r = RAD(a), col = COL[a.sym], z = Z[a.sym], sh = conf(z), hollow = METAL.has(a.sym) && a.val === 0;
      if (a.q) { c.strokeStyle = C.ink; c.lineWidth = 2.5; const w = r + 9; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(a.x + s * (w - 9), a.y - w); c.lineTo(a.x + s * w, a.y - w); c.lineTo(a.x + s * w, a.y + w); c.lineTo(a.x + s * (w - 9), a.y + w); c.stroke(); } K.text(c, chg(a.q).replace(/[⁰-⁹²]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)).replace('⁺', '+').replace('⁻', '−'), a.x + w + 14, a.y - w + 6, C.ink, 20); }
      c.strokeStyle = col; c.lineWidth = 2.5; if (hollow) c.setLineDash([4, 7]); c.beginPath(); c.arc(a.x, a.y, r, 0, 7); c.stroke(); c.setLineDash([]);
      if (hollow) { c.globalAlpha = .9; c.beginPath(); c.arc(a.x, a.y, r * .66, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) K.disc(c, a.x + Math.cos(i * Math.PI / 4) * r * .66, a.y + Math.sin(i * Math.PI / 4) * r * .66, 4.5, col); c.globalAlpha = 1; }
      K.disc(c, a.x, a.y, a.sym === 'H' ? 13 : 19, col); K.text(c, a.sym, a.x, a.y + 1, '#fff', a.sym === 'H' ? 14 : 18, 'center', 700);
      /* this atom's own outer electrons: shared ones sit in the overlap, the rest spread round the free side */
      let used = 0; const taken = []; for (const b of a.bonds) if (b.sh) { const th = Math.atan2(b.o.y - a.y, b.o.x - a.x); taken.push(th); const d = Math.hypot(b.o.x - a.x, b.o.y - a.y), px = a.x + (b.o.x - a.x) * (r - 8) / Math.max(1, d), py = a.y + (b.o.y - a.y) * (r - 8) / Math.max(1, d), first = A.indexOf(a) < A.indexOf(b.o) ? -1 : 1; for (let i = 0; i < b.sh; i++) { const off = (i - (b.sh - 1) / 2) * 15; K.disc(c, px - Math.sin(th) * off + Math.cos(th) * 5 * first * 1, py + Math.cos(th) * off + Math.sin(th) * 5 * first, 5, col); used++; } }
      const free = (hollow ? 0 : a.val) - used, tot = free + a.got, spots = []; for (let i = 0; i < 24 && spots.length < tot; i++) { const th = i * Math.PI / 12 * 1; spots.push(th); }
      const slots = [...Array(24)].map((_, i) => i * Math.PI / 12).filter(th => taken.every(k => Math.abs(Math.atan2(Math.sin(th - k), Math.cos(th - k))) > .62)), stepN = slots.length / Math.max(1, tot);
      for (let i = 0; i < tot; i++) { const th = slots[Math.floor(i * stepN)], x = a.x + Math.cos(th) * r, y = a.y + Math.sin(th) * r, moved = i >= free, giver = moved && a.bonds.find(b => b.ion); K.disc(c, x, y, 5, giver ? COL[giver.o.sym] : col); }
    }
    function pairs() { if (!held) return; for (const b of A) if (b !== held && !held.tried.has(b) && Math.hypot(b.x - held.x, b.y - held.y) < RAD(held) + RAD(b) - 4) { held.tried.add(b); if (!meet(held, b)) { const dx = b.x - held.x || 1, dy = b.y - held.y, d = Math.hypot(dx, dy) || 1; b.x += dx / d * 60; b.y += dy / d * 60; } } }
    function build() {
      const cap = conf(e), nmE = EL[p - 1], q = p - e; info.set(`${nmE[1]}: atomic number ${p}, mass number ${p + n}. Electrons: ${cap.join('.') || 'none'}. ${q ? `It has ${Math.abs(q)} ${q > 0 ? 'fewer electrons than protons, so it is a positive ion' : 'more electrons than protons, so it is a negative ion'}: ${nmE[0]}${chg(q)}.` : 'Protons and electrons balance, so it has no overall charge.'}`);
    }
    function controls() {
      ctl.replaceChildren();
      if (mode === 'join') { A = []; ctl.append(...Object.keys(Z).map(s => K.btn(`${EL[Z[s] - 1][1]}`, () => add(s))), K.btn('Clear', () => { A = []; tell('Pick some atoms, then drag one into another.'); }, 'primary sm')); add('Na'); add('Cl'); add('O'); add('H'); add('H'); tell('Drag one atom into another. The dots are outer-shell electrons.'); }
      else { ctl.append(K.slider('Protons', 1, 20, 1, p, v => v, v => { p = v; build(); }), K.slider('Neutrons', 0, 22, 1, n, v => v, v => { n = v; build(); }), K.slider('Electrons', 0, 20, 1, e, v => v, v => { e = v; build(); })); build(); }
    }
    root.append(K.seg([['join', 'Join atoms'], ['build', 'Build an atom']], mode, v => { mode = v; controls(); }));
    K.stage(root, { label: 'Atoms you can drag together', down(x, y) { if (mode !== 'join') return; held = [...A].reverse().find(a => Math.hypot(a.x - x, a.y - y) < RAD(a) + 8) || null; if (held) held.tried = new Set(); }, move(x, y) { if (!held) return; const dx = x - held.x, dy = y - held.y; for (const g of group(held)) { g.x += dx; g.y += dy; } pairs(); }, up() { held = null; },
      draw(c, dt, t) {
        if (mode === 'join') { settle(dt); for (const a of A) drawAtom(c, a); info.set(msg); return; }
        const sh = conf(e), X = 400, Y = 240, tot = p + n; for (let i = 0; i < sh.length; i++) { const r = 92 + i * 42; c.strokeStyle = C.soft; c.lineWidth = 2; c.beginPath(); c.arc(X, Y, r, 0, 7); c.stroke(); for (let k = 0; k < sh[i]; k++) { const th = k / sh[i] * Math.PI * 2 + t * .25 / (i + 1) * (i % 2 ? -1 : 1); K.disc(c, X + Math.cos(th) * r, Y + Math.sin(th) * r, 7.5, '#0ea5e9'); } }
        for (let i = tot - 1; i >= 0; i--) { const r = 9.5 * Math.sqrt(i), th = i * 2.39996, isP = Math.floor((i + 1) * p / tot) > Math.floor(i * p / tot); K.disc(c, X + Math.cos(th) * r, Y + Math.sin(th) * r, 10.5, C.card); K.disc(c, X + Math.cos(th) * r, Y + Math.sin(th) * r, 9.3, isP ? '#ef4444' : '#94a3b8'); }
        K.text(c, EL[p - 1][0] + chg(p - e), 90, 70, C.ink, 48, 'center', 700); [['#ef4444', 'proton +1'], ['#94a3b8', 'neutron 0'], ['#0ea5e9', 'electron −1']].forEach(([k, s], i) => { K.disc(c, 640, 50 + i * 28, 9, k); K.text(c, s, 660, 50 + i * 28, C.soft, 16, 'left'); });
      } });
    root.append(ctl, info); controls();
    this.test = () => { const mk = (...s) => { A = []; for (const k of s) add(k); for (let i = 1; i < A.length; i++) meet(A[0], A[i]); return msg.split('. ').slice(-1)[0]; }; const o = [mk('Na', 'Cl'), mk('Mg', 'O'), mk('Mg', 'Cl', 'Cl'), mk('O', 'Na', 'Na'), mk('O', 'H', 'H'), mk('C', 'O', 'O'), mk('C', 'H', 'H', 'H', 'H'), mk('N', 'N'), mk('N', 'H', 'H', 'H'), mk('O', 'O'), mk('H', 'Cl'), mk('He', 'H'), mk('Mg', 'Cl'), mk('Na', 'Mg')]; controls(); return o; };
  } });
