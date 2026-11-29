/* Archeron · real-paper PPP Maths (11.11.0, Runo's request: "exactly like real").
   AQA 8300 Foundation practice papers whose marks per question type match the 51 real papers (2017 June to 2025 November + Specimen,
   catalogued 29 Nov 2026 in 4rcher0n/maths-patterns-work/types.json). Paper 1 uses the non-calculator rates, Papers 2 and 3 the calculator
   rates. No personal weighting: the fix queue and drills train weak spots; these papers rehearse the real mix, order and mark sizes.
   Exam-style generators here are paper-only (not Learn topics). Mark schemes are written AQA-style, one tick per mark (M1 / A1 / B1),
   with the "does not score" habits from the real mark schemes. Plotting and drawing are left out: they cannot be done on a screen. */
'use strict';
const PPPR = (() => {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const cl = x => Number(x.toPrecision(10)), n = x => String(cl(x)).replace('-', '−'), gbp = x => '£' + cl(x).toFixed(2);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const name = () => pick(['Amira', 'Ben', 'Chloe', 'Dev', 'Ella', 'Femi', 'Grace', 'Hassan', 'Isla', 'Jack', 'Kai', 'Leah', 'Maya', 'Noah', 'Priya', 'Sam', 'Tom', 'Zara']);
  const num = (v, show, x) => Object.assign({ kind: 'num', v: cl(v), show: show || n(v) }, x || {});
  /* a question: q text, s scheme lines (one per mark), a auto answer (optional) */
  const Q = (q, s, a) => ({ q, s, a });

  const G = {
    money(nc) {
      const f = ri(0, 3), who = name();
      if (f === 0) { const a = pick([1.25, 1.35, 2.40, 0.85, 1.60, 2.15]), ka = ri(2, 4), b = pick([0.45, 0.65, 0.99, 1.20, 3.50]), note = 10 * ri(1, 2), t = cl(ka * a + b);
        if (t >= note) return null;
        return Q(`${who} buys ${ka} sandwiches at ${gbp(a)} each and a drink for ${gbp(b)}.\n${who} pays with a £${note} note.\nWork out how much change ${who} gets.`,
          [`M1 ${ka} × ${a.toFixed(2)} (= ${gbp(ka * a)})`, `M1 ${note} − their total of ${gbp(t)}`, `A1 ${gbp(note - t)}${gbp(note - t).endsWith("0") ? ` (£${n(note - t)} is A0: money needs 2 decimal places)` : ""}`],
          num(note - t, gbp(note - t), { pre: '£' })); }
      if (f === 1) { const r = pick([9.60, 10.40, 11.20, 12.00, 12.80]), h = ri(30, 38), o = ri(2, 6), t = cl(r * h + r * 1.5 * o);
        return Q(`${who} is paid ${gbp(r)} an hour for the first ${h} hours worked each week.\nEach extra hour is paid at time and a half.\nOne week ${who} works ${h + o} hours.\nWork out ${who}'s pay for the week.`,
          [`M1 ${h} × ${r.toFixed(2)} (= ${gbp(r * h)})`, `M1 ${r.toFixed(2)} × 1.5 × ${o} (= ${gbp(r * 1.5 * o)})`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' })); }
      if (f === 2) { const p = pick([0.80, 1.20, 1.50, 2.40, 3.00]), N = ri(9, 22), free = Math.floor(N / 4), t = cl((N - free) * p);
        return Q(`A shop sells pens for ${gbp(p)} each.\nOffer: buy 3 pens, get a 4th pen free.\n${who} needs ${N} pens.\nWork out the least ${who} pays.`,
          [`M1 ${N} ÷ 4 = ${n(N / 4)}, so ${free} free pens`, `M1 ${N - free} × ${p.toFixed(2)}`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' })); }
      const b = pick([20, 25, 30, 50]), p = pick([1.35, 2.70, 3.15, 4.25, 0.65, 1.85]), k = Math.floor(b / p + 1e-9);
      if (b / p === k) return null;
      return Q(`Tickets cost ${gbp(p)} each.\n${who} has £${b}.\nWhat is the greatest number of tickets ${who} can buy?`,
        [`M1 ${b} ÷ ${p.toFixed(2)} (= ${n(b / p).slice(0, 6)}…)`, `A1 ${k} (rounding up to ${k + 1} scores A0: ${who} cannot afford it)`], num(k));
    },
    arith(nc) {
      const f = ri(0, 2);
      if (f === 0 && nc) { const a = ri(23, 89), b = ri(14, 67);
        return Q(`Work out ${a} × ${b}`, [`M1 a complete method (grid, column or chunking) with at most one error`, `A1 ${a * b}`], num(a * b)); }
      if (f === 1) { const k = pick([6, 8, 12, 15, 24]), N = k * ri(8, 40) + ri(1, k - 1), c = Math.ceil(N / k);
        return Q(`Eggs are packed in boxes of ${k}.\nA farm has ${N} eggs.\nHow many boxes are needed to pack all the eggs?`,
          [`M1 ${N} ÷ ${k} (= ${Math.floor(N / k)} remainder ${N % k})`, `A1 ${c} (${Math.floor(N / k)} scores A0: some eggs would be left over)`], num(c)); }
      const d = pick([4, 6, 7, 8, 9]), q = ri(23, 160), N = d * q;
      return Q(`${N} people go on a trip. They are split equally into ${d} groups.\nHow many people are in each group?`, [`M1 ${N} ÷ ${d} with a correct method`, `A1 ${q}`], num(q));
    },
    units() {
      const f = ri(0, 3);
      if (f === 0) { const kg = pick([1.5, 2.4, 3.6, 4.5, 1.2]), g = pick([50, 75, 100, 150, 200, 300]); if ((kg * 1000) % g) return null; const k = kg * 1000 / g;
        return Q(`A ${kg} kg bag of rice is split into portions of ${g} g.\nHow many portions are there?`, [`M1 ${kg} × 1000 = ${kg * 1000} g`, `A1 ${k}`], num(k)); }
      if (f === 1) { const l = pick([1.5, 2, 2.5, 3]), ml = pick([125, 200, 250, 300]); if ((l * 1000) % ml) return null; const k = l * 1000 / ml;
        return Q(`A jug holds ${l} litres of juice.\nEach glass holds ${ml} ml.\nHow many glasses can be filled?`, [`M1 ${l} × 1000 = ${l * 1000} ml`, `A1 ${k}`], num(k)); }
      if (f === 2) { const km = ri(12, 95) / 10; return Q(`Change ${n(km)} km to metres.`, [`B1 ${n(km * 1000)} m`], num(km * 1000, n(km * 1000) + ' m', { suf: 'm' })); }
      const cm = ri(105, 895) / 10; return Q(`Change ${n(cm)} cm to millimetres.`, [`B1 ${n(cm * 10)} mm`], num(cm * 10, n(cm * 10) + ' mm', { suf: 'mm' }));
    },
    time() {
      const h = ri(7, 16), m = pick([5, 10, 15, 20, 35, 40, 45, 50, 55]), d = ri(70, 175), e = h * 60 + m + d, t = (x, y) => String(x).padStart(2, '0') + ':' + String(y).padStart(2, '0');
      return Q(`A train leaves at ${t(h, m)} and arrives at ${t(Math.floor(e / 60), e % 60)}.\nHow many minutes does the journey take?`,
        [`M1 counting on in steps, eg ${t(h, m)} → ${t(h + 1, 0)} is ${60 - m} minutes`, `A1 ${d} minutes (writing ${Math.floor(d / 60)}.${d % 60} hours is A0)`], num(d, d + ' minutes', { suf: 'minutes' }));
    },
    volume() {
      const f = ri(0, 3), l = ri(3, 12), w = ri(2, 9), h = ri(2, 8);
      if (f === 0) return Q(`A cuboid is ${l} cm long, ${w} cm wide and ${h} cm high.\nWork out its volume.`, [`M1 ${l} × ${w} × ${h}`, `A1 ${l * w * h} cm³`], num(l * w * h, l * w * h + ' cm³', { suf: 'cm³' }));
      if (f === 1) { const s = 2, L = 2 * ri(2, 5), W = 2 * ri(2, 4), H = 2 * ri(1, 3), k = (L / s) * (W / s) * (H / s);
        return Q(`A box is a cuboid ${L} cm by ${W} cm by ${H} cm.\nHow many cubes of side ${s} cm fit exactly inside it?`, [`M1 ${L / s} × ${W / s} × ${H / s}, or ${L * W * H} ÷ 8`, `A1 ${k}`], num(k)); }
      if (f === 2) { const V = l * w * h; return Q(`A cuboid has volume ${V} cm³.\nIts base is ${l} cm by ${w} cm.\nWork out its height.`, [`M1 ${V} ÷ (${l} × ${w})`, `A1 ${h} cm`], num(h, h + ' cm', { suf: 'cm' })); }
      const [nm, e] = pick([['triangular prism', [5, 9, 6]], ['cube', [6, 12, 8]], ['square-based pyramid', [5, 8, 5]], ['cuboid', [6, 12, 8]]]), k = ri(0, 2), what = ['faces', 'edges', 'vertices'][k];
      return Q(`How many ${what} does a ${nm} have?`, [`B1 ${e[k]}`], num(e[k]));
    },
    charts() {
      const f = ri(0, 2), who = name();
      if (f === 0) { const k = pick([2, 4, 6, 8, 10, 12, 20]), s = ri(2, 6) + pick([0, .5]); return Q(`In a pictogram, one symbol represents ${k} people.\nOne row has ${n(s)} symbols.\nHow many people does that row show?`, [`B1 ${n(s * k)}`], num(s * k)); }
      if (f === 1) { const fr = [ri(2, 9), ri(3, 12), ri(2, 10), ri(1, 6)], t = fr.reduce((a, b, i) => a + b * i, 0);
        return Q(`${who} records the number of goals scored in some matches.\n\nGoals: 0, 1, 2, 3\nNumber of matches: ${fr.join(', ')}\n\nWork out the total number of goals scored.`, [`M1 0×${fr[0]} + 1×${fr[1]} + 2×${fr[2]} + 3×${fr[3]}`, `A1 ${t}`], num(t)); }
      const lab = ["Mon", "Tue", "Wed", "Thu", "Fri"], v = lab.map(() => 5 * ri(2, 14)), i = ri(0, 4), j = ri(0, 4); if (v[i] <= v[j]) return null;
      return Q(`A table shows the number of visitors to a museum.\n\n${lab.map((d, k) => `${d}: ${v[k]}`).join('   ')}\n\nHow many more visitors were there on ${lab[i]} than on ${lab[j]}?`, [`B1 ${v[i] - v[j]}`], num(v[i] - v[j]));
    },
    meanTable() {
      const fr = [ri(1, 6), ri(2, 8), ri(2, 8), ri(1, 5)], x = [1, 2, 3, 4], N = fr.reduce((a, b) => a + b), S = fr.reduce((a, b, i) => a + b * x[i], 0);
      if ((S * 10) % N) return null;
      return Q(`Some students were asked how many pets they have.\n\nPets: 1, 2, 3, 4\nFrequency: ${fr.join(', ')}\n\nWork out the mean number of pets.`, [`M1 ${fr.map((f, i) => f + '×' + x[i]).join(' + ')} (= ${S})`, `M1 their ${S} ÷ ${N}`, `A1 ${n(S / N)}`], num(S / N));
    },
    meanMissing() {
      const k = ri(4, 6), m = ri(5, 12), xs = Array.from({ length: k - 1 }, () => ri(2, 18)), miss = k * m - xs.reduce((a, b) => a + b);
      if (miss < 1 || miss > 30) return null;
      return Q(`${k} numbers have a mean of ${m}.\n${k - 1} of the numbers are ${xs.join(', ')}.\nWork out the other number.`, [`M1 ${k} × ${m} = ${k * m}`, `M1 ${k * m} − (${xs.join(" + ")})`, `A1 ${miss}`], num(miss));
    },
    pie() {
      const T = pick([30, 36, 40, 45, 60, 72, 90, 120]), f = ri(1, T / 3), ang = 360 / T * f; if (!Number.isInteger(ang)) return null;
      return Math.random() < .5 ? Q(`${T} people were asked their favourite fruit.\n${f} said apples.\nThe results are shown in a pie chart.\nWork out the angle for apples.`, [`M1 360 ÷ ${T} (= ${n(360 / T)}° per person)`, `A1 ${ang}°`], num(ang, ang + '°', { suf: '°' }))
        : Q(`A pie chart shows the results of a survey of ${T} people.\nThe angle for "walk" is ${ang}°.\nHow many people said walk?`, [`M1 ${ang} ÷ 360 × ${T}, or ${ang} ÷ ${n(360 / T)}`, `A1 ${f}`], num(f));
    },
    scatter() {
      const [a, b, c] = pick([['the temperature', 'the number of ice creams sold', 'positive'], ['the age of a car', 'its value', 'negative'], ['the hours of revision', 'the test score', 'positive'],
        ['the outside temperature', 'the amount of gas used for heating', 'negative'], ['the shoe size of a student', 'their maths score', 'no']]);
      return Q(`A scatter graph shows ${a} and ${b}.\n${c === 'positive' ? `As ${a} goes up, ${b} goes up.` : c === 'negative' ? `As ${a} goes up, ${b} goes down.` : 'The points are spread out with no pattern.'}\nWrite down the type of correlation.`,
        [`B1 ${c === 'no' ? 'no correlation' : c} (a description such as "${c === 'negative' ? 'inverse' : 'they both go up'}" or a strength alone scores B0)`]);
    },
    shapes() {
      const f = ri(0, 3);
      if (f === 0) { const [s, k] = pick([['an equilateral triangle', 3], ['a square', 4], ['a regular pentagon', 5], ['a regular hexagon', 6], ['a rectangle', 2], ['a regular octagon', 8]]);
        return Q(`How many lines of symmetry does ${s} have?`, [`B1 ${k}${k === 4 ? ' (both diagonals count)' : ''}`], num(k)); }
      if (f === 1) { const [s, k] = pick([['a square', 4], ['a rectangle', 2], ['a parallelogram', 2], ['an equilateral triangle', 3], ['a regular hexagon', 6]]);
        return Q(`What is the order of rotational symmetry of ${s}?`, [`B1 ${k}`], num(k)); }
      if (f === 2) { const L = pick(['ABCD', 'PQRS', 'EFGH', 'KLMN']);
        return Q(`${L} is a rectangle, labelled in order around the shape.\nWrite down the side that is parallel to ${L[0]}${L[1]}.`, [`B1 ${L[3]}${L[2]} or ${L[2]}${L[3]} (two letters only: an answer with three letters, such as ${L[1]}${L[2]}${L[3]}, scores B0)`]); }
      const [p, nm] = pick([['4 equal sides and no right angles', 'rhombus'], ['exactly one pair of parallel sides', 'trapezium'], ['two pairs of equal adjacent sides and one line of symmetry', 'kite'], ['4 right angles and 4 equal sides', 'square']]);
      return Q(`A quadrilateral has ${p}.\nWrite down its name.`, [`B1 ${nm}`]);
    },
    transform() {
      const x = ri(-4, 5), y = ri(-4, 5), f = ri(0, 2);
      if (f === 0) { const a = ri(-5, 5) || 2, b = ri(-5, 5) || -3; return Q(`The point (${x}, ${y}) is translated by the column vector (${a} over ${b}): ${a} across, ${b} up.\nWrite down the coordinates of its image.`, [`B1 (${x + a}, ${y + b})`]); }
      if (f === 1) { const k = ri(-2, 3); return Q(`The point (${x}, ${y}) is reflected in the line x = ${k}.\nWrite down the coordinates of its image.`, [`B1 (${2 * k - x}, ${y})`]); }
      const k = ri(-2, 3); return Q(`The point (${x}, ${y}) is reflected in the line y = ${k}.\nWrite down the coordinates of its image.`, [`B1 (${x}, ${2 * k - y})`]);
    },
    scale() {
      if (Math.random() < .55) { const k = pick([2, 4, 5, 10, 20, 25]), c = ri(25, 95) / 10; return Q(`A map has a scale of 1 cm to ${k} km.\nTwo towns are ${n(c)} cm apart on the map.\nWork out the real distance between them.`, [`M1 ${n(c)} × ${k}`, `A1 ${n(c * k)} km`], num(c * k, n(c * k) + ' km', { suf: 'km' })); }
      const b = ri(10, 340), back = b < 180 ? b + 180 : b - 180, pad = x => String(x).padStart(3, '0');
      return Q(`The bearing of B from A is ${pad(b)}°.\nWork out the bearing of A from B.`, [`M1 ${pad(b)} ${b < 180 ? '+' : '−'} 180`, `A1 ${pad(back)}°`], num(back, pad(back) + '°', { suf: '°' }));
    },
    recipe() {
      const p = pick([4, 6, 8]), P = pick([2, 3, 5, 10, 12, 14, 18].filter(x => x !== p)), g = pick([300, 360, 480, 600, 240]); if ((g * P) % p) return null;
      return Q(`A recipe for ${p} people uses ${g} g of pasta.\nHow much pasta is needed for ${P} people?`, [`M1 ${g} ÷ ${p} (= ${n(g / p)} g per person)`, `A1 ${n(g * P / p)} g`], num(g * P / p, n(g * P / p) + ' g', { suf: 'g' }));
    },
    bestbuy() {
      const a = pick([4, 6, 8]), b = pick([10, 12, 15, 20]), pa = a * pick([0.45, 0.6, 0.75, 0.8]), up = pick([-0.05, 0.05]), pb = cl(b * (pa / a + up)), better = pb / b < pa / a ? b : a;
      return Q(`A ${a}-pack of yoghurts costs ${gbp(pa)}.\nA ${b}-pack costs ${gbp(pb)}.\nWhich pack is better value? You must show your working.`,
        [`M1 one unit price: ${gbp(pa / a)} or ${gbp(pb / b)} (or another fair comparison)`, `M1 both unit prices`, `A1 the ${better}-pack, with both values shown ("the ${better}-pack" with no working scores 0)`]);
    },
    ineq() {
      if (Math.random() < .5) { const a = ri(2, 6), x0 = ri(1, 9), b = ri(1, 15), c = a * x0 + b, gt = Math.random() < .5;
        return Q(`Solve ${a}x + ${b} ${gt ? '>' : '<'} ${c}`, [`M1 ${a}x ${gt ? '>' : '<'} ${c - b}`, `A1 x ${gt ? '>' : '<'} ${x0} (x = ${x0} scores A0)`]); }
      const lo = ri(-4, 1), hi = lo + ri(3, 5), list = []; for (let v = lo + 1; v <= hi; v++) list.push(v);
      return Q(`n is an integer.\n${lo} < n ≤ ${hi}\nList all the possible values of n.`, [`B1 at least ${list.length - 1} correct values with no more than one wrong`, `B1 exactly ${list.join(', ')}`]);
    },
    twoEvents() {
      const r = ri(2, 6), bl = ri(2, 6), t = r + bl, [a, b] = [r * r, t * t], g = gcd(a, b);
      return Q(`A bag has ${r} red and ${bl} blue counters.\nA counter is taken at random and put back. Then a second counter is taken.\nWork out the probability that both counters are red.`,
        [`M1 ${r}/${t} × ${r}/${t}`, `A1 ${a}/${b}${g > 1 ? ` or ${a / g}/${b / g}` : ''} (an answer such as "${a} out of ${b}" or "${a} : ${b}" scores A0)`]);
    },
    expected() {
      const p = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.05]), N = pick([40, 60, 80, 100, 120, 200, 300, 500]);
      return Q(`The probability that a spinner lands on gold is ${p}.\nThe spinner is spun ${N} times.\nWork out how many times you would expect it to land on gold.`, [`M1 ${p} × ${N}`, `A1 ${n(p * N)} (${n(p * N)}/${N} scores A0)`], num(p * N));
    },
    venn() {
      const T = ri(25, 40), a = ri(8, 18), b = ri(6, 15), both = ri(2, Math.min(a, b) - 1), nei = T - (a + b - both); if (nei < 1) return null;
      return Q(`There are ${T} students in a class.\n${a} play football, ${b} play tennis and ${both} play both.\nHow many students play neither?`, [`M1 ${a} + ${b} − ${both} = ${a + b - both}`, `A1 ${nei}`], num(nei));
    },
    probTable() {
      const p1 = pick([0.1, 0.15, 0.2, 0.25, 0.3]), p2 = pick([0.15, 0.2, 0.25, 0.35]), rest = cl(1 - p1 - p2), k = pick([2, 3]), x = cl(rest / (1 + k));
      if (rest <= 0 || !Number.isInteger(cl(x * 100))) return null;
      return Q(`A spinner can land on red, blue, green or yellow.\nP(red) = ${p1} and P(blue) = ${p2}.\nYellow is ${k === 2 ? 'twice' : 'three times'} as likely as green.\nWork out P(green).`,
        [`M1 1 − ${p1} − ${p2} = ${n(rest)}`, `M1 ${n(rest)} ÷ ${1 + k}`, `A1 ${n(x)}`], num(x));
    },
    factors() {
      const f = ri(0, 2);
      if (f === 0) { const g = pick([4, 6, 8, 12, 15]), a = g * pick([2, 3, 5]), b = g * pick([3, 4, 7]); if (gcd(a, b) !== g) return null; return Q(`Work out the highest common factor (HCF) of ${a} and ${b}.`, [`B1 ${g}`], num(g)); }
      if (f === 1) { const a = pick([4, 6, 8, 9, 10]), b = pick([6, 12, 14, 15]), l = a / gcd(a, b) * b; return Q(`Buses leave every ${a} minutes and trams every ${b} minutes.\nThey both leave at 9 am.\nHow many minutes is it until they next leave together?`, [`M1 lists of multiples of ${a} and ${b}`, `A1 ${l}`], num(l)); }
      const N = pick([60, 72, 84, 90, 120, 126, 150, 180]), fs = []; let m = N; for (let p = 2; m > 1; p++) while (m % p === 0) { fs.push(p); m /= p; }
      return Q(`Write ${N} as a product of its prime factors.`, [`M1 a correct factor tree or division ladder`, `A1 ${fs.join(' × ')} (in any order, or with powers; a list such as ${fs.join(', ')} scores A0)`]);
    },
    order() {
      const d = pick([[3, 8], [2, 5], [7, 20], [1, 4], [3, 4]]), fv = d[0] / d[1], pv = cl(fv * 100 + pick([-2, 1, 2])), dv = cl(fv + pick([-0.03, 0.02, -0.01]));
      const items = [[`${d[0]}/${d[1]}`, fv], [pv + '%', pv / 100], [n(dv), dv]].sort((x, y) => x[1] - y[1]);
      if (new Set(items.map(i => i[1])).size < 3) return null;
      return Q(`Write these in order, smallest first.\n${d[0]}/${d[1]}     ${pv}%     ${n(dv)}`, [`M1 all three written as decimals (${n(fv)}, ${n(pv / 100)}, ${n(dv)})`, `A1 ${items.map(i => i[0]).join(', ')}`]);
    },
    placeval() {
      if (Math.random() < .5) { const ds = [ri(1, 9), ri(0, 9), ri(0, 9), ri(1, 9)], k = ri(1, 3), x = `${ds[0]}.${ds[1]}${ds[2]}${ds[3]}`, dig = x.replace('.', '')[k];
        if (dig === '0') return null; const nm = ['tenths', 'hundredths', 'thousandths'][k - 1];
        return Q(`What is the value of the digit ${dig} in ${x}?`, [`B1 ${dig} ${nm}, or ${n(+dig / Math.pow(10, k))}`]); }
      const t = ri(-12, 4), c = ri(3, 15), dir = Math.random() < .5; return Q(`The temperature is ${n(t)}°C.\nIt ${dir ? 'rises' : 'falls'} by ${c}°C.\nWhat is the new temperature?`, [`B1 ${n(dir ? t + c : t - c)}°C`], num(dir ? t + c : t - c, n(dir ? t + c : t - c) + '°C', { suf: '°C' }));
    },
    powers() {
      if (Math.random() < .5) { const a = ri(2, 5), b = pick([16, 25, 36, 49, 64, 81, 100]); return Q(`Work out ${a}³ − √${b}`, [`B1 ${a ** 3} or ${Math.sqrt(b)} seen`, `B1 ${a ** 3 - Math.sqrt(b)}`], num(a ** 3 - Math.sqrt(b))); }
      const a = ri(2, 12); return Q(`Work out ${a}² + ${a}`, [`B1 ${a * a + a}`], num(a * a + a));
    },
    simplify() {
      const v = pick(['y', 'm', 'a', 'w', 'x']), f = ri(0, 4);
      if (f === 0) { const k = ri(3, 5); return Q(`Simplify ${Array(k).fill(v).join(' × ')}`, [`B1 ${v}${'⁰¹²³⁴⁵'[k]} (${k}${v} and ${v}${'⁰¹²³⁴⁵'[k - 1]} × ${v} score B0)`]); }
      if (f === 1) { const k = ri(2, 7); return Q(`Simplify ${k}${v} ÷ ${v}`, [`B1 ${k} (${v} or ${k}${v}/${v} scores B0)`]); }
      if (f === 2) { const a = ri(2, 9), b = ri(2, 9); return Q(`Simplify ${a} × ${b}${v}`, [`B1 ${a * b}${v} (${a * b} × ${v} or ${v}${a * b} scores B0)`]); }
      if (f === 3) { const a = ri(2, 7), b = ri(2, 6), c = ri(1, a - 1), d = ri(1, 5); return Q(`Simplify ${a}x + ${b}y − ${c}x + ${d}y`, [`B1 ${a - c === 1 ? '' : a - c}x`, `B1 + ${b + d}y`]); }
      const a = ri(2, 6), b = ri(2, 6); return Q(`Simplify ${a}${v} × ${b}${v}`, [`B1 ${a * b}${v}²`]);
    },
    seqIn() {
      const d = ri(3, 7), c = ri(-2, 6), t = [1, 2, 3, 4].map(k => d * k + c), N = d * ri(15, 40) + c + (Math.random() < .5 ? 0 : ri(1, d - 1)), inn = (N - c) % d === 0;
      const nt = `${d}n${c ? (c < 0 ? ' − ' + -c : ' + ' + c) : ''}`;
      return Q(`Here are the first four terms of a sequence.\n${t.join(', ')}\nIs ${N} a term in this sequence? You must give a reason.`,
        [`M1 nth term ${nt}, or continuing the sequence near ${N}`, `A1 ${inn ? `Yes, it is term ${(N - c) / d}` : `No, ${nt} = ${N} gives n = ${((N - c) / d).toFixed(2)}…, not a whole number`} ("${inn ? 'Yes' : 'No'}" with no reason scores 0)`]);
    },
    ratioDiff() {
      const a = ri(2, 5), b = a + ri(1, 4), k = ri(4, 15), diff = (b - a) * k, who = [name(), name()]; if (who[0] === who[1]) return null;
      return Q(`${who[0]} and ${who[1]} share some sweets in the ratio ${a} : ${b}.\n${who[1]} gets ${diff} more sweets than ${who[0]}.\nHow many sweets are there altogether?`,
        [`M1 ${b} − ${a} = ${b - a} part${b - a > 1 ? "s" : ""}`, `M1 ${diff} ÷ ${b - a} = ${k} sweets per part`, `A1 ${(a + b) * k}`], num((a + b) * k));
    },
    lshape() {
      const L = ri(8, 15), W = ri(5, 10), l = ri(2, L - 3), w = ri(2, W - 2), A = L * W - l * w;
      return Q(`A rectangle ${L} cm by ${W} cm has a rectangle ${l} cm by ${w} cm cut from one corner.\nWork out the area of the shape that is left.`, [`M1 ${L} × ${W} = ${L * W}, or a correct split into two rectangles`, `M1 ${L * W} − ${l * w}`, `A1 ${A} cm²`], num(A, A + ' cm²', { suf: 'cm²' }));
    },
    density() {
      const d = pick([2.5, 2.7, 7.8, 8.5, 0.8, 1.2, 11.3]), V = pick([20, 40, 50, 100, 120, 200]), m = cl(d * V);
      return Math.random() < .5 ? Q(`A block has mass ${n(m)} g and volume ${V} cm³.\nWork out its density.`, [`M1 ${n(m)} ÷ ${V}`, `A1 ${n(d)} g/cm³`], num(d, n(d) + ' g/cm³', { suf: 'g/cm³' }))
        : Q(`A metal has density ${n(d)} g/cm³.\nA piece of it has volume ${V} cm³.\nWork out its mass.`, [`M1 ${n(d)} × ${V}`, `A1 ${n(m)} g`], num(m, n(m) + ' g', { suf: 'g' }));
    },
    sector(nc) {
      const r = ri(3, 12), k = pick([2, 4]), nm = k === 2 ? 'semicircle' : 'quarter circle';
      if (nc) return Q(`A ${nm} has radius ${r} cm.\nWork out its area. Give your answer in terms of π.`, [`M1 π × ${r}² ÷ ${k}`, `A1 ${n(r * r / k)}π cm² (a decimal answer scores A0 when it asks for π)`]);
      const A = Math.PI * r * r / k; return Q(`A ${nm} has radius ${r} cm.\nWork out its area. Give your answer to 1 decimal place.`, [`M1 π × ${r}² (= ${(Math.PI * r * r).toFixed(1)})`, `M1 their area ÷ ${k}`, `A1 ${A.toFixed(1)} cm²`], num(+A.toFixed(1), A.toFixed(1) + ' cm²', { suf: 'cm²', tol: .051 }));
    },
    circleNC() {
      const r = ri(2, 10), area = Math.random() < .5;
      return Q(`A circle has ${area ? 'radius' : 'diameter'} ${area ? r : 2 * r} cm.\nWork out its ${area ? 'area' : 'circumference'}. Give your answer in terms of π.`,
        area ? [`M1 π × ${r}²`, `A1 ${r * r}π cm² (${2 * r}π uses the diameter: A0)`] : [`M1 π × ${2 * r}`, `A1 ${2 * r}π cm`]);
    },
    trigExact() {
      const [e, v] = pick([['sin 30°', 0.5], ['cos 60°', 0.5], ['tan 45°', 1], ['cos 90°', 0], ['sin 90°', 1], ['cos 0°', 1], ['sin 0°', 0], ['tan 0°', 0]]);
      return Q(`Write down the value of ${e}`, [`B1 ${n(v)}`], num(v));
    },
    table() {
      const m = ri(2, 4) * pick([1, -1]), c = ri(-5, 5), xs = [-1, 0, 1, 2, 3], ys = xs.map(x => m * x + c);
      return Q(`Complete the table of values for y = ${m === 1 ? '' : m === -1 ? '−' : n(m)}x ${c < 0 ? '− ' + -c : '+ ' + c}\n\nx: ${xs.join(', ')}\ny: ?, ?, ?, ?, ?\n\n(Then, in the exam, you would plot the points and join them with one ruled straight line.)`,
        [`B1 at least 3 values correct`, `B1 all correct: ${ys.map(n).join(', ')}`]);
    },
    gradient() {
      const m = ri(-4, 5) || 2, c = ri(-6, 8);
      return Math.random() < .5 ? Q(`Write down the gradient of the line y = ${m}x ${c < 0 ? '− ' + -c : '+ ' + c}`, [`B1 ${n(m)}`], num(m))
        : Q(`A straight line has gradient ${m} and passes through (0, ${c}).\nWrite down the equation of the line.`, [`B1 ${n(m)}x`, `B1 y = ${n(m)}x ${c < 0 ? '− ' + -c : '+ ' + c} (no "y =" scores B1 only)`]);
    },
    exchange() {
      const r = pick([1.15, 1.2, 1.25, 1.3, 1.4]), cur = pick(['euros', 'dollars']), x = pick([40, 60, 80, 120, 150, 250]);
      return Math.random() < .5 ? Q(`£1 = ${r} ${cur}.\nChange £${x} to ${cur}.`, [`M1 ${x} × ${r}`, `A1 ${n(x * r)} ${cur}`], num(x * r))
        : Q(`£1 = ${r} ${cur}.\nChange ${n(x * r)} ${cur} to pounds.`, [`M1 ${n(x * r)} ÷ ${r}`, `A1 £${x}`], num(x, '£' + x, { pre: '£' }));
    },
    similar() {
      const k = pick([2, 3, 1.5, 2.5, 4]), a = ri(3, 9), b = ri(3, 9);
      return Q(`Two triangles are similar.\nThe small triangle has sides ${a} cm and ${b} cm.\nThe matching side to ${a} cm on the large triangle is ${n(a * k)} cm.\nWork out the length of the side on the large triangle that matches ${b} cm.`,
        [`M1 scale factor ${n(a * k)} ÷ ${a} = ${n(k)}`, `A1 ${n(b * k)} cm`], num(b * k, n(b * k) + ' cm', { suf: 'cm' }));
    },
    /* the longer problems real papers end a section with: 3 or 4 marks, several steps, no scaffolding */
    group() {
      const ad = pick([12.50, 15, 18.40, 22]), ch = pick([6.50, 8, 9.20, 11]), a = ri(2, 4), c = ri(5 - a, 5), full = cl(a * ad + c * ch), t = cl(full * 0.9);
      return Q(`Entry to a theme park costs ${gbp(ad)} for an adult and ${gbp(ch)} for a child.\nGroups of 5 or more people get 10% off the total.\n${a} adults and ${c} children go together.\nWork out how much they pay.`,
        [`M1 ${a} × ${ad.toFixed(2)} (= ${gbp(a * ad)})`, `M1 ${c} × ${ch.toFixed(2)} (= ${gbp(c * ch)})`, `M1 their ${gbp(full)} × 0.9, or their total − 10%`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' }));
    },
    carpet() {
      const L = ri(6, 10), W = ri(4, 7), l = ri(2, L - 3), w = ri(1, W - 2), A = L * W - l * w, p = pick([8, 12, 15, 18.50, 22]), t = cl(A * p);
      return Q(`A floor is a ${L} m by ${W} m rectangle with a ${l} m by ${w} m rectangle missing from one corner.\nCarpet costs ${gbp(p)} per square metre.\nWork out the cost of carpet for the whole floor.`,
        [`M1 ${L} × ${W} (= ${L * W}), or a correct first rectangle in a split`, `M1 ${L * W} − ${l * w} (= ${A} m²)`, `M1 their ${A} × ${p}`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' }));
    },
    fill() {
      const l = pick([50, 60, 80, 100]), w = pick([30, 40, 50]), h = pick([20, 25, 40, 50]), V = l * w * h, k = pick([2, 3, 4, 5, 6]); if ((V / 1000) % k) return null;
      return Q(`A fish tank is a cuboid ${l} cm by ${w} cm by ${h} cm.\nWater flows into the empty tank at ${k} litres per minute.\n1 litre = 1000 cm³\nHow many minutes does it take to fill the tank?`,
        [`M1 ${l} × ${w} × ${h} (= ${V} cm³)`, `M1 their ${V} ÷ 1000 (= ${V / 1000} litres)`, `M1 their ${V / 1000} ÷ ${k}`, `A1 ${V / 1000 / k} minutes`], num(V / 1000 / k, V / 1000 / k + ' minutes', { suf: 'minutes' }));
    },
    offers() {
      const P = pick([60, 80, 90, 120, 150]), p = pick([20, 25, 30, 35]), A = cl(P * (100 - p) / 100), Q2 = cl(P + pick([-6, 6, 9, -9, 12])), B = cl(Q2 * 2 / 3); if (A === B) return null;
      return Q(`The same coat is sold in two shops.\nShop A: £${P}, with ${p}% off.\nShop B: £${n(Q2)}, with 1/3 off.\nWhich shop is cheaper? You must show your working.`,
        [`M1 ${P} × ${(100 - p) / 100} (= ${gbp(A)})`, `M1 ${n(Q2)} × 2/3 (= ${gbp(B)})`, `A1 Shop ${A < B ? 'A' : 'B'}, with both prices shown (a shop named with no working scores 0)`]);
    },
    ratioMoney() {
      const r = [ri(1, 4), ri(2, 5), ri(3, 6)], k = pick([5, 8, 10, 12, 15, 20, 25]), T = r.reduce((a, b) => a + b) * k, who = ['Ava', 'Ben', 'Cal'];
      return Q(`${who.join(', ')} share £${T} in the ratio ${r.join(' : ')}.\nHow much more does ${who[2]} get than ${who[0]}?`,
        [`M1 ${r.join(' + ')} = ${r.reduce((a, b) => a + b)} parts`, `M1 £${T} ÷ ${r.reduce((a, b) => a + b)} = £${k} per part`, `A1 £${(r[2] - r[0]) * k}`], num((r[2] - r[0]) * k, '£' + (r[2] - r[0]) * k, { pre: '£' }));
    },
    midpoint() {
      const [x1, y1, x2, y2] = [ri(-4, 6), ri(-4, 6), ri(-4, 8), ri(-4, 8)]; if ((x1 + x2) % 2 || (y1 + y2) % 2) return null;
      return Q(`A is (${x1}, ${y1}) and B is (${x2}, ${y2}).\nWork out the coordinates of the midpoint of AB.`, [`B1 (${(x1 + x2) / 2}, ${(y1 + y2) / 2})`]);
    }
  };

  /* Families: heading, marks per Paper 1 (non-calculator), marks per Paper 2/3 (calculator), place on the paper (0 = start, 2 = end), sources.
     Rates are total marks ÷ papers from the 51 real papers (17 Paper 1s, 34 Paper 2/3s). 'L:' sources are Learn topics. */
  const FAM = [
    ['Money', 4.8, 5.6, .56, ['money', 'group']], ['Number', 7.6, 2.3, .77, ['arith', 'L:bidmas']], ['Percentages', 3.9, 3.6, .85, ['L:pct-of', 'L:pct-incdec', 'L:pct-change', 'offers', 'offers']],
    ['Averages', 3.4, 3.7, .99, ['L:averages', 'meanTable', 'meanTable', 'meanMissing']], ['Probability', 3.5, 3.0, 1.04, ['L:prob', 'probTable', 'probTable']], ['Measures', 2.8, 3.3, .66, ['units']],
    ['Algebra', 2.3, 3.0, .62, ['L:solve-1', 'L:solve-2']], ['Area', 2.6, 2.7, 1.19, ['L:area', 'lshape', 'carpet', 'carpet']], ['Ratio', 3.4, 2.3, 1.28, ['L:ratio-share', 'L:ratio-simp', 'ratioDiff', 'ratioMoney', 'ratioDiff', 'ratioMoney']],
    ['Fractions', 3.6, 1.9, .59, ['L:frac-of', 'L:frac-add', 'L:frac-mul']], ['Algebra', 2.2, 2.6, .79, ['simplify', 'L:expand', 'L:h-dbl', 'L:h-fact']], ['Angles', 2.2, 2.6, .86, ['L:angles']],
    ['Sequences', 1.7, 2.8, 1.09, ['L:nth-term', 'seqIn']], ['Speed, distance, time', 1.5, 2.7, 1.74, ['L:sdt', 'density']], ['Volume', 1.7, 2.2, 1.26, ['volume', 'fill']],
    ['Circles', 2.8, 1.5, 1.52, ['circleNC', 'sector', 'L:circles']], ['Statistics', 1.7, 1.8, .32, ['charts']], ['Shapes', 1.9, 1.6, .80, ['shapes']], ['Algebra', 1.4, 1.9, .87, ['L:substitute']],
    ['Scale and bearings', .2, 1.9, .97, ['scale']], ['Proportion', 1.8, 1.1, 1.44, ['recipe']], ['Inequalities', 1.5, 1.1, 1.05, ['ineq']], ['Probability', .8, 1.3, 1.33, ['twoEvents']],
    ['Number', .9, 1.3, .47, ['factors']], ['Transformations', 1.2, 1.1, 1.10, ['transform']], ['Number', 1.6, .8, .64, ['order']], ['Rounding', 1.4, .8, .96, ['L:rounding']],
    ['Number', 1.1, .9, .56, ['placeval']], ['Proportion', .2, 1.4, .85, ['bestbuy']], ['Graphs', 1.1, .8, 1.64, ['table']], ['Measures', .8, 1.0, .48, ['time']], ['Statistics', .1, 1.3, 1.29, ['pie']],
    ['Trigonometry', .8, .9, 2.0, ['trigExact', 'L:h-trig']], ['Probability', .4, 1.0, 1.89, ['expected']], ['Indices', .4, 1.0, .63, ['powers']], ['Probability', .6, .9, 1.47, ['venn']],
    ['Graphs', .7, .7, 1.64, ['gradient']], ['Standard form', 1.7, .1, 1.62, ['L:std-form']], ['Statistics', .6, .6, 1.5, ['scatter']], ['Graphs', .5, .7, 1.26, ['exchange']],
    ['Similar shapes', .2, .7, 1.2, ['similar']], ['Percentages', .2, .7, 1.6, ['L:h-revpct']], ['Number', .6, .5, .82, ['L:negatives']], ['Pythagoras', 0, .7, 1.88, ['L:pythag']],
    ['Graphs', .1, .6, .63, ['midpoint']], ['Angles', .4, .3, 1.44, ['L:angles']], ['Indices', .6, .15, 1.0, ['L:h-ind']], ['Compound interest', 0, .35, 1.75, ['L:compound']]];
  const POS = {}; for (const f of FAM) POS[f[0]] = POS[f[0]] == null ? f[3] : Math.min(POS[f[0]], f[3]);

  /* one part from a family source; null if it does not fit what is left */
  function make(src, nc, left, used) {
    if (src.startsWith('L:')) {
      const id = src.slice(2); if (!LEARN.TOPIC[id] || (nc && NEEDS_CALC.test(LEARN.name(id)))) return null;
      for (let t = 0; t < 20; t++) { const c = LEARN.gen(id, nc && NC_LEVEL1.has(id) ? 1 : undefined); if (!c || !PPP_KINDS.includes(c.kind) || c.kind === 'mcq' || (nc && /…|d\.p\.|s\.f\./.test(c.q + arr(c.steps).join(' '))) || PPP_SEEN.has(c.q) || used.has(qSig(c))) continue;
        const bq = pppBankQ(c, 'maths', left); if (!bq || qMax(bq) > left) continue; used.add(qSig(c)); PPP_SEEN.add(c.q); return bq; }
      return null;
    }
    const minus = s => s.replace(/(^|[\s(,:])-(\d)/g, '$1−$2'); /* typeset minus signs, as on the paper */
    for (let t = 0; t < 20; t++) { const g = G[src](nc); if (!g || g.s.length > left || PPP_SEEN.has(g.q)) continue; PPP_SEEN.add(g.q); return [null, minus(g.q), g.s.map(minus), g.a ? { auto: g.a } : {}]; }
    return null;
  }
  /* "Is she correct?": one per paper, as on 37 of 51 real papers. Turns a worked number question into a claim to check. */
  function claim(it) {
    const q = it.q, a = qX(q).auto; if (!a || a.kind !== 'num' || typeof a.v !== 'number' || it.m < 2) return false;
    const who = name(), right = Math.random() < .35, wrong = cl(a.v * pick([10, 0.1, 2])) === a.v ? a.v + 1 : cl(a.v * pick([10, 0.1, 2])), said = right ? a.v : wrong;
    const shown = (a.pre || '') + n(said) + (a.suf ? ' ' + a.suf : '');
    const lines = q[2].slice(0, it.m - 1).concat(`A1 ${right ? 'Yes' : 'No'}, and the correct value ${a.show} stated ("${right ? 'Yes' : 'No'}" on its own, or a reason with no value, scores 0)`);
    it.q = [q[0], `${q[1]}\n\n${who} says the answer is ${shown}.\nIs ${who} correct? You must show how you decide.`, lines, { tid: qX(q).tid }];
    return true;
  }
  /* average marks a source gives (sampled once, without using up questions), so a paper short of long parts can try long forms first */
  const LONG_SHARE = .5, AVG = {};
  function avgMarks(src, nc) {
    const key = src + (nc ? '|nc' : ''); if (key in AVG) return AVG[key];
    let t = 0, c = 0;
    for (let i = 0; i < 8; i++) {
      if (src.startsWith('L:')) { const id = src.slice(2); if (!LEARN.TOPIC[id]) break; const g = LEARN.gen(id); const bq = g && PPP_KINDS.includes(g.kind) && g.kind !== 'mcq' && pppBankQ(g, 'maths', 6); if (bq) { t += qMax(bq); c++; } }
      else { const g = G[src](nc); if (g) { t += g.s.length; c++; } }
    }
    return (AVG[key] = c ? t / c : 1);
  }
  /* fill the bank marks of a paper so each family gets its real share */
  function fill(left, nc, items, used) {
    const rate = f => nc ? f[1] : f[2], fams = FAM.filter(f => rate(f) > 0), tot = fams.reduce((a, f) => a + rate(f), 0);
    const got = new Map(fams.map(f => [f, 0])), out = [];
    for (const it of items) { it.pos = POS[it.q[0]] != null ? POS[it.q[0]] : 1; const f = fams.find(x => x[0] === it.q[0]); if (f) got.set(f, got.get(f) + it.m); } /* written questions already count */
    const total = left + items.reduce((a, it) => a + it.m, 0);
    let long = items.reduce((a, it) => a + (it.m >= 3 ? it.m : 0), 0); /* marks in parts worth 3+ (real papers: half of all marks) */
    for (let guard = 0; left > 0 && guard < 400; guard++) {
      const need = fams.map(f => Math.max(0, rate(f) / tot * total - got.get(f)) + .02), s = need.reduce((a, b) => a + b);
      let r = Math.random() * s, k = need.findIndex(v => (r -= v) <= 0); if (k < 0) k = need.length - 1;
      /* short of long parts: try this type's longer forms first */
      const f = fams[k], short = long < LONG_SHARE * (total - left), src = short ? shuf(f[4]).sort((a, b) => avgMarks(b, nc) - avgMarks(a, nc)) : shuf(f[4]); let bq = null;
      for (const sname of src) if ((bq = make(sname, nc, left, used))) break;
      if (!bq) { if (left <= 2) { for (const sname of ['placeval', 'L:rounding', 'powers', 'shapes', 'trigExact']) if ((bq = make(sname, nc, left, used))) break; } if (!bq) continue; }
      bq[0] = f[0]; const m = qMax(bq); out.push({ q: bq, m, pos: f[3] + Math.random() * .3 }); got.set(f, got.get(f) + m); left -= m; if (m >= 3) long += m;
    }
    const c = shuf(out.filter(it => ['Money', 'Percentages', 'Number', 'Averages', 'Fractions', 'Ratio', 'Measures'].includes(it.q[0])));
    for (const it of c) if (claim(it)) break;
    return out;
  }
  function selfTest(n = 300) {
    const bad = [];
    for (const k of Object.keys(G)) for (let i = 0; i < n; i++) for (const nc of [true, false]) {
      let g; try { g = G[k](nc); } catch (e) { bad.push([k, 'threw', e.message]); continue; }
      if (!g) continue;
      if (!g.q || !g.s.length || g.s.some(l => !/^[BMA]1 /.test(l))) bad.push([k, 'shape', g.q]);
      if (/NaN|undefined|Infinity/.test(g.q + g.s.join(''))) bad.push([k, 'NaN', g.q, g.s.join(' | ')]);
      if (g.a && (typeof g.a.v !== 'number' || !isFinite(g.a.v))) bad.push([k, 'answer', g.q]);
    }
    return { ok: !bad.length, bad: bad.slice(0, 20), gens: Object.keys(G).length };
  }
  return { FAM, POS, G, fill, selfTest };
})();
