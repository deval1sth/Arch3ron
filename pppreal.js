/* Archeron · real-paper PPP Maths (11.11.0, Runo's request: "exactly like real").
   Edexcel 1MA1 Foundation practice papers whose marks per question type match the 45 real 1MA1F papers in Runo's PPP folder (2017 June to
   2025 June, 15 series; re-rated 13 Dec 2026 from keyword tags of 1,809 parts, about 80% accurate; drawing and plotting marks, about 10 a paper,
   left out). The first version (11.11.0) used 51 AQA 8300 papers, catalogued in 4rcher0n/maths-patterns-work/types.json. Paper 1 uses the non-calculator rates, Papers 2 and 3 the calculator
   rates. No personal weighting: the fix queue and drills train weak spots; these papers rehearse the real mix, order and mark sizes.
   Exam-style generators here are paper-only (not Learn topics). Mark schemes give one tick per mark (M1 / A1 / B1, codes Edexcel uses too),
   with the "does not score" habits from the real mark schemes. Plotting and drawing are left out: they cannot be done on a screen. */
'use strict';
const PPPR = (() => {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const cl = x => Number(x.toPrecision(10)), n = x => String(cl(x)).replace('-', '−'), gbp = x => '£' + cl(x).toFixed(2);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const name = () => pick(['Amira', 'Ben', 'Chloe', 'Dev', 'Ella', 'Femi', 'Grace', 'Hassan', 'Isla', 'Jack', 'Kai', 'Leah', 'Maya', 'Noah', 'Priya', 'Sam', 'Tom', 'Zara']);
  const num = (v, show, x) => Object.assign({ kind: 'num', v: cl(v), show: show || n(v) }, x || {});
  /* science settings (20 Dec repeats check): BMI and cardiac output came back on every biology paper in the same words */
  const BMIS = (m, h) => pick([`A person has a mass of ${m} kg and a height of ${n(h)} m.`, `At a health check, a nurse measures an adult. Their mass is ${m} kg and their height is ${n(h)} m.`,
    `A doctor records a patient's height as ${n(h)} m and their mass as ${m} kg.`, `A rugby player is ${n(h)} m tall and has a mass of ${m} kg.`, `Before joining a gym, an adult is weighed and measured: mass ${m} kg, height ${n(h)} m.`]);
  const CARDS = () => pick([() => { const sv = pick([60, 70, 75, 80]), hr = pick([60, 70, 72, 80]); return [sv, hr, `A person's stroke volume is ${sv} cm³ and their heart rate is ${hr} beats per minute.`]; },
    () => { const sv = pick([90, 100, 110]), hr = pick([45, 50, 55]); return [sv, hr, `A trained athlete at rest has a heart rate of ${hr} beats per minute and a stroke volume of ${sv} cm³.`]; },
    () => { const sv = pick([100, 110, 120]), hr = pick([120, 130, 140, 150]); return [sv, hr, `During a run, a student's heart rate is ${hr} beats per minute and their stroke volume is ${sv} cm³.`]; },
    () => { const sv = pick([65, 70, 75]), hr = pick([64, 68, 72, 76]); return [sv, hr, `A nurse measures a patient's heart rate as ${hr} beats per minute. The patient's stroke volume is ${sv} cm³.`]; }])();
  /* a question: q text, s scheme lines (one per mark), a auto answer (optional) */
  const Q = (q, s, a, fig, pic) => ({ q, s, a, fig, pic }); /* fig: a diagram drawn by figSVG (plus.js); pic: one from pics.js (PIC) */
  const supr = p => String(p).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).replace('-', '⁻');
  /* a standard-form answer, checked like the Learn topic's (kind 'sf' compares the value and wants 1 ≤ A < 10) */
  const sfAns = v => { const p = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = cl(v / Math.pow(10, p)); return { kind: 'sf', v: cl(v), dm: { m, p }, show: `${n(m)} × 10${supr(p)}` }; };

  const G = {
    money(nc) {
      const f = ri(0, 3), who = name();
      if (f === 0) { const a = pick([1.25, 1.35, 2.40, 0.85, 1.60, 2.15]), ka = ri(2, 4), b = pick([0.45, 0.65, 0.99, 1.20, 3.50]), note = 10 * ri(1, 2), t = cl(ka * a + b);
        if (t >= note) return null;
        return Q(`${who} buys ${ka} sandwiches at ${gbp(a)} each and a drink for ${gbp(b)}.\n${who} pays with a £${note} note.\nWork out how much change ${who} gets.`,
          [`M1 ${ka} × ${a.toFixed(2)} (= ${gbp(ka * a)})`, `M1 ${note} − their total of ${gbp(t)}`, `A1 ${gbp(note - t)}`],
          num(note - t, gbp(note - t), { pre: '£' })); }
      if (f === 1) { const r = pick([9.60, 10.40, 11.20, 12.00, 12.80]), h = ri(30, 38), o = ri(2, 6), t = cl(r * h + r * 1.5 * o);
        return Q(`${who} is paid ${gbp(r)} an hour for the first ${h} hours worked each week.\nEach extra hour is paid at time and a half.\nOne week ${who} works ${h + o} hours.\nWork out ${who}'s pay for the week.`,
          [`M1 ${h} × ${r.toFixed(2)} (= ${gbp(r * h)})`, `M1 ${r.toFixed(2)} × 1.5 × ${o} (= ${gbp(r * 1.5 * o)})`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' })); }
      if (f === 2) { const p = pick([0.80, 1.20, 1.50, 2.40, 3.00]), N = ri(9, 22), free = Math.floor(N / 4), t = cl((N - free) * p);
        return Q(`A shop sells pens for ${gbp(p)} each.\nOffer: buy 3 pens, get a 4th pen free.\n${who} needs ${N} pens.\nWork out the least ${who} pays.`,
          [`M1 ${N} ÷ 4 = ${n(N / 4)}, so ${free} free pens`, `M1 ${N - free} × ${p.toFixed(2)}`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' })); }
      /* non-calculator: prices you can count up in by hand (1.25, 1.25, ...), not ÷ 4.25 or ÷ 1.35 (14 Dec 2026 audit) */
      const b = pick([20, 25, 30, 50]), p = pick(nc ? [1.25, 1.50, 1.75, 2.25, 2.50, 0.75, 1.20, 2.40, 3.20] : [1.35, 2.70, 3.15, 4.25, 0.65, 1.85]), k = Math.floor(b / p + 1e-9);
      if (b / p === k) return null;
      return Q(`Tickets cost ${gbp(p)} each.\n${who} has £${b}.\nWhat is the greatest number of tickets ${who} can buy?`,
        [nc ? `M1 ${b} ÷ ${p.toFixed(2)}, or counting up in ${gbp(p)}s: ${k} × ${p.toFixed(2)} = ${gbp(k * p)} and ${k + 1} × ${p.toFixed(2)} = ${gbp((k + 1) * p)}` : `M1 ${b} ÷ ${p.toFixed(2)} (= ${n(b / p).slice(0, 6)}…)`, `A1 ${k} (rounding up to ${k + 1} scores A0: ${who} cannot afford it)`], num(k));
    },
    arith(nc) {
      if (Math.random() < .3) return G.sumSame(); /* a total with one number given and the rest equal (real papers ask it now and then, not every time) */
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
      if (f === 2) { const km = ri(12, 95) / 10, [a, b] = pick([[`Change ${n(km)} km to metres.`, ''], [`A fun run is ${n(km)} km long.\nHow long is it in metres?`, ''], [`${name()} cycles ${n(km)} km to school.\nWrite this distance in metres.`, '']]);
        return Q(a + b, [`B1 ${n(km * 1000)} m`], num(km * 1000, n(km * 1000) + ' m', { suf: 'm' })); }
      /* other everyday conversions beside cm to mm (20 Dec 2026) */
      const [q, v, u] = pick([(() => { const cm = ri(105, 895) / 10; return [`Change ${n(cm)} cm to millimetres.`, cm * 10, 'mm']; })(), (() => { const g = ri(12, 95) * 50; return [`A bag of flour weighs ${g} g.\nWrite this weight in kilograms.`, g / 1000, 'kg']; })(),
        (() => { const ml = ri(3, 19) * 125; return [`A bottle holds ${ml} ml of water.\nWrite this in litres.`, ml / 1000, 'litres']; })(), (() => { const m = ri(14, 95) / 10; return [`A shelf is ${n(m)} m long.\nWrite this length in centimetres.`, m * 100, 'cm']; })(),
        (() => { const h = ri(3, 6) / 2 + .25 * ri(0, 1); return [`A film lasts ${n(h)} hours.\nHow many minutes is this?`, h * 60, 'minutes']; })()]);
      return Q(q, [`B1 ${n(v)} ${u}`], num(v, n(v) + ' ' + u, { suf: u }));
    },
    time() {
      const h = ri(7, 16), m = pick([5, 10, 15, 20, 35, 40, 45, 50, 55]), d = ri(70, 175), e = h * 60 + m + d, t = (x, y) => String(x).padStart(2, '0') + ':' + String(y).padStart(2, '0');
      const [a, b, c] = pick([['A train leaves', 'arrives', 'the journey take'], ['A bus leaves', 'arrives', 'the journey take'], ['A film starts', 'finishes', 'the film last'], ['A coach leaves', 'arrives', 'the journey take'], ['A football match starts', 'finishes', 'the match last']]);
      return Q(`${a} at ${t(h, m)} and ${b} at ${t(Math.floor(e / 60), e % 60)}.\nHow many minutes does ${c}?`,
        [`M1 counting on in steps, eg ${t(h, m)} → ${t(h + 1, 0)} is ${60 - m} minutes`, `A1 ${d} minutes (writing ${Math.floor(d / 60)}.${String(d % 60).padStart(2, '0')} hours is A0)`], num(d, d + ' minutes', { suf: 'minutes' }));
    },
    volume() {
      const f = ri(0, 3), l = ri(3, 12), w = ri(2, 9), h = ri(2, 8);
      if (f === 0) return Q(`A cuboid is ${l} cm long, ${w} cm wide and ${h} cm high.\nWork out its volume.`, [`M1 ${l} × ${w} × ${h}`, `A1 ${l * w * h} cm³`], num(l * w * h, l * w * h + ' cm³', { suf: 'cm³' }), { t: 'cub', l: l + ' cm', w: w + ' cm', h: h + ' cm' });
      if (f === 1) { const s = 2, L = 2 * ri(2, 5), W = 2 * ri(2, 4), H = 2 * ri(1, 3), k = (L / s) * (W / s) * (H / s);
        return Q(`A box is a cuboid ${L} cm by ${W} cm by ${H} cm.\nHow many cubes of side ${s} cm fit exactly inside it?`, [`M1 ${L / s} × ${W / s} × ${H / s}, or ${L * W * H} ÷ 8`, `A1 ${k}`], num(k), { t: 'cub', l: L + ' cm', w: W + ' cm', h: H + ' cm' }); }
      if (f === 2) { const V = l * w * h; return Q(`A cuboid has volume ${V} cm³.\nIts base is ${l} cm by ${w} cm.\nWork out its height.`, [`M1 ${V} ÷ (${l} × ${w})`, `A1 ${h} cm`], num(h, h + ' cm', { suf: 'cm' }), { t: 'cub', l: l + ' cm', w: w + ' cm', h: 'h' }); }
      const [nm, e] = pick([['triangular prism', [5, 9, 6]], ['cube', [6, 12, 8]], ['square-based pyramid', [5, 8, 5]], ['cuboid', [6, 12, 8]]]), k = ri(0, 2), what = ['faces', 'edges', 'vertices'][k];
      return Q(`How many ${what} does a ${nm} have?`, [`B1 ${e[k]}`], num(e[k]), /* the solid, as a real paper shows it (11.18.15) */
        nm === 'triangular prism' ? { t: 'prism' } : nm === 'square-based pyramid' ? { t: 'pyr' } : { t: 'cub', cube: nm === 'cube' ? 1 : 0 });
    },
    charts() {
      const f = ri(0, 2), who = name();
      /* settings vary (20 Dec 2026, Runo: "we need a variety of scenarios"): the same library, matches and museum came back paper after paper */
      if (f === 0) { const k = pick([2, 4, 6, 8, 10, 12, 20]), i = ri(0, 3);
        const [what, u, ask, lab] = pick([['people who visited a library', 'people', 'How many people visited the library on', ['Monday', 'Tuesday', 'Wednesday', 'Thursday']],
          ['ice creams a café sold', 'ice creams', 'How many ice creams did the café sell on', ['Friday', 'Saturday', 'Sunday', 'Monday']], ['cars washed at a car wash', 'cars', 'How many cars were washed on', ['Thursday', 'Friday', 'Saturday', 'Sunday']],
          ['cakes a bakery sold', 'cakes', 'How many cakes did the bakery sell on', ['Monday', 'Tuesday', 'Wednesday', 'Thursday']], ['parcels a post office sent', 'parcels', 'How many parcels did the post office send on', ['Monday', 'Tuesday', 'Wednesday', 'Thursday']],
          ['trees planted by a school eco club', 'trees', 'How many trees were planted on', ['Monday', 'Tuesday', 'Wednesday', 'Thursday']]]), v = lab.map(() => ri(2, 6) + pick([0, .5])), s = v[i];
        return Q(`The pictogram shows the number of ${what} on four days.\nOne whole circle represents ${k} ${u}.\n${ask} ${lab[i]}?`, [`B1 ${n(s * k)}`], num(s * k), { t: 'picto', lab, v, k, u }); }
      if (f === 1) { const fr = [ri(2, 9), ri(3, 12), ri(2, 10), ri(1, 6)];
        const [rec, col, row, tot, x] = pick([['the number of goals scored in some matches', 'Goals', 'Number of matches', 'goals scored', [0, 1, 2, 3]], ['the number of children in some families', 'Children', 'Number of families', 'children', [0, 1, 2, 3]],
          ['the number of people in each car that drives past a school', 'People in the car', 'Number of cars', 'people in the cars', [1, 2, 3, 4]], ['how many times some students were late this term', 'Times late', 'Number of students', 'times late', [0, 1, 2, 3]],
          ['the number of letters delivered to each house on a street', 'Letters', 'Number of houses', 'letters delivered', [0, 1, 2, 3]], ['the number of fish caught by each person in a fishing club', 'Fish caught', 'Number of people', 'fish caught', [0, 1, 2, 3]]]);
        const t = fr.reduce((a, b, i) => a + b * x[i], 0);
        return Q(`${who} records ${rec}.\n\n${col}: ${x.join(', ')}\n${row}: ${fr.join(', ')}\n\nWork out the total number of ${tot}.`, [`M1 ${x.map((xv, i) => xv + '×' + fr[i]).join(' + ')}`, `A1 ${t}`], num(t)); }
      const lab = ["Mon", "Tue", "Wed", "Thu", "Fri"], v = lab.map(() => 5 * ri(2, 14)), i = ri(0, 4), j = ri(0, 4); if (v[i] <= v[j]) return null;
      const [what, more, yl] = pick([['visitors to a museum', 'visitors were there', 'Number of visitors'], ['tickets a cinema sold', 'tickets were sold', 'Number of tickets'], ['people who used a swimming pool', 'people used the pool', 'Number of people'],
        ['books borrowed from a library', 'books were borrowed', 'Number of books'], ['meals a school canteen served', 'meals were served', 'Number of meals'], ['bikes hired from a bike shop', 'bikes were hired', 'Number of bikes']]);
      return Q(`The bar chart shows the number of ${what} on five days.\nHow many more ${more} on ${lab[i]} than on ${lab[j]}?`, [`M1 reads ${v[i]} and ${v[j]}`, `A1 ${v[i] - v[j]}`], num(v[i] - v[j]), { t: 'bar', lab, v, max: 80, step: 5, xl: 'Day', yl });
    },
    meanTable() {
      const fr = [ri(1, 6), ri(2, 8), ri(2, 8), ri(1, 5)], x = [1, 2, 3, 4], N = fr.reduce((a, b) => a + b), S = fr.reduce((a, b, i) => a + b * x[i], 0);
      if ((S * 10) % N) return null;
      const [ask, col, what] = pick([['how many pets they have', 'Pets', 'pets'], ['how many brothers and sisters they have', 'Brothers and sisters', 'brothers and sisters'], ['how many books they read last month', 'Books', 'books read'], ['how many hours of sport they did last week', 'Hours', 'hours of sport']]);
      return Q(`Some students were asked ${ask}.\n\n${col}: 1, 2, 3, 4\nFrequency: ${fr.join(', ')}\n\nWork out the mean number of ${what}.`, [`M1 ${fr.map((f, i) => f + '×' + x[i]).join(' + ')} (= ${S})`, `M1 their ${S} ÷ ${N}`, `A1 ${n(S / N)}`], num(S / N));
    },
    meanMissing() {
      const k = ri(4, 6), m = ri(5, 12), xs = Array.from({ length: k - 1 }, () => ri(2, 18)), miss = k * m - xs.reduce((a, b) => a + b);
      if (miss < 1 || miss > 30) return null;
      const who = name(), [a, b, c, u] = pick([[`${k} numbers have a mean of ${m}.`, `${k - 1} of the numbers are`, 'Work out the other number.', ''],
        [`${who} sat ${k} spelling tests, each out of 30.\n${who}'s mean score was ${m}.`, `${who}'s scores in ${k - 1} of the tests were`, `Work out ${who}'s score in the other test.`, ''],
        [`The mean age of ${k} cousins is ${m} years.`, `The ages of ${k - 1} of the cousins are`, 'Work out the age of the other cousin.', ' years'],
        [`${who} played ${k} games of darts.\nThe mean number of points scored was ${m}.`, `The points in ${k - 1} of the games were`, 'Work out the points scored in the other game.', ''],
        [`The mean weight of ${k} parcels is ${m} kg.`, `The weights of ${k - 1} of the parcels, in kg, are`, 'Work out the weight of the other parcel.', ' kg'],
        [`A gardener grew ${k} sunflowers.\nThe mean number of flowers on each plant was ${m}.`, `The numbers of flowers on ${k - 1} of the plants were`, 'Work out the number of flowers on the other plant.', '']]);
      return Q(`${a}\n${b} ${xs.join(', ')}.\n${c}`, [`M1 ${k} × ${m} = ${k * m}`, `M1 ${k * m} − (${xs.join(" + ")})`, `A1 ${miss}${u}`], num(miss, miss + u, u ? { suf: u.trim() } : {}));
    },
    pie() {
      const T = pick([30, 36, 40, 45, 60, 72, 90, 120]), f = ri(Math.ceil(T / 15), T / 3), ang = 360 / T * f; /* at least 24°: a 3° slice for one person is not a real pie chart (19 Dec 2026) */ if (!Number.isInteger(ang)) return null;
      return Math.random() < .5 ? Q(`${T} people were asked their favourite fruit.\n${f} said apples.\nThe results are shown in a pie chart.\nWork out the angle for apples.`, [`M1 360 ÷ ${T} (= ${n(360 / T)}° per person)`, `A1 ${ang}°`], num(ang, ang + '°', { suf: '°' }))
        : Q(`A pie chart shows the results of a survey of ${T} people.\nThe angle for "walk" is ${ang}°.\nHow many people said walk?`, [`M1 ${ang} ÷ 360 × ${T}, or ${ang} ÷ ${n(360 / T)}`, `A1 ${f}`], num(f),
          (() => { /* the pie chart (11.18.15): the other ways to school share the rest in whole people, only the walk angle is marked */
            const rest = T - f; if (rest < 3) return undefined; const a = ri(1, rest - 2), b = ri(1, rest - a - 1), parts = [f, a, b, rest - a - b];
            return { t: 'pie', v: parts.map(x => x * 360 / T), lab: ['Walk', 'Bus', 'Car', 'Cycle'], an: [ang + '°', '', '', ''] }; })());
    },
    scatter() {
      const [a, b, c] = pick([['the temperature', 'the number of ice creams sold', 'positive'], ['the age of a car', 'its value', 'negative'], ['the hours of revision', 'the test score', 'positive'],
        ['the outside temperature', 'the amount of gas used for heating', 'negative'], ['the shoe size of a student', 'their maths score', 'no']]);
      const xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => x - .3 + Math.random() * .6), ys = xs.map(x => Math.max(.5, Math.min(9.5, c === 'positive' ? .9 * x + ri(-1, 1) : c === 'negative' ? 10 - .9 * x + ri(-1, 1) : ri(1, 9))));
      const cap = s => s.replace(/^the /, '').replace(/^its /, 'value').replace(/^their /, '').replace(/^./, ch => ch.toUpperCase()).slice(0, 40), fig = { t: 'graph', pts: 1, xs, ys, xmax: 11, ymax: 10, xstep: 1, ystep: 1, xl: cap(a), yl: cap(b) };
      return Q(`A scatter graph shows ${a} and ${b}.\n${c === 'positive' ? `As ${a} goes up, ${b} goes up.` : c === 'negative' ? `As ${a} goes up, ${b} goes down.` : 'The points are spread out with no pattern.'}\nWrite down the type of correlation shown by the scatter graph.`,
        [`B1 ${c === 'no' ? 'no correlation' : c} (a description such as "${c === 'negative' ? 'inverse' : 'they both go up'}" or a strength alone scores B0)`], null, fig);
    },
    shapes() {
      const f = ri(0, 3);
      /* the shape itself, as a real paper shows it (11.18.15) */
      const pic = s => /rectangle/.test(s) ? { t: 'pg', p: [0, 0, 6, 0, 6, 3.4, 0, 3.4] } : /parallelogram/.test(s) ? { t: 'pg', p: [0, 0, 5, 0, 6.6, 3, 1.6, 3] }
        : { t: 'poly', n: { 'an equilateral triangle': 3, 'a square': 4, 'a regular pentagon': 5, 'a regular hexagon': 6, 'a regular octagon': 8 }[s] };
      if (f === 0) { const [s, k] = pick([['an equilateral triangle', 3], ['a square', 4], ['a regular pentagon', 5], ['a regular hexagon', 6], ['a rectangle', 2], ['a regular octagon', 8]]);
        return Q(`How many lines of symmetry does ${s} have?`, [`B1 ${k}${k === 4 ? ' (both diagonals count)' : ''}`], num(k), pic(s)); }
      if (f === 1) { const [s, k] = pick([['a square', 4], ['a rectangle', 2], ['a parallelogram', 2], ['an equilateral triangle', 3], ['a regular hexagon', 6]]);
        return Q(`What is the order of rotational symmetry of ${s}?`, [`B1 ${k}`], num(k), pic(s)); }
      if (f === 2) { const L = pick(['ABCD', 'PQRS', 'EFGH', 'KLMN']);
        return Q(`${L} is a rectangle, labelled in order around the shape.\nWrite down the side that is parallel to ${L[0]}${L[1]}.`, [`B1 ${L[3]}${L[2]} or ${L[2]}${L[3]} (two letters only: an answer with three letters, such as ${L[1]}${L[2]}${L[3]}, scores B0)`], null,
          { t: 'pg', p: [0, 3.4, 6, 3.4, 6, 0, 0, 0], v: L.split('') }); }
      const [p, nm] = pick([['4 equal sides and no right angles', 'rhombus'], ['exactly one pair of parallel sides', 'trapezium'], ['two pairs of equal adjacent sides and one line of symmetry', 'kite'], ['4 right angles and 4 equal sides', 'square']]);
      return Q(`A quadrilateral has ${p}.\nWrite down its name.`, [`B1 ${nm}`]);
    },
    transform() {
      const x = ri(-4, 5), y = ri(-4, 5), f = ri(0, 2);
      /* the point on a grid big enough for its image too (11.18.15) */
      const grid = (xs, ys, extra) => Object.assign({ t: 'grid', x0: Math.min(-1, ...xs) - 1, x1: Math.max(1, ...xs) + 1, y0: Math.min(-1, ...ys) - 1, y1: Math.max(1, ...ys) + 1, px: [x], py: [y], pl: [`(${x}, ${y})`.replace(/-/g, '−')] }, extra);
      if (f === 0) { const a = ri(-5, 5) || 2, b = ri(-5, 5) || -3; return Q(`The point (${x}, ${y}) is translated by the column vector (${a} over ${b}): ${a} across, ${b} up.\nWrite down the coordinates of its image.`, [`B1 (${x + a}, ${y + b})`], null, grid([x, x + a], [y, y + b])); }
      if (f === 1) { let k = ri(-2, 3); if (k === x) k += k < 3 ? 1 : -1; return Q(`The point (${x}, ${y}) is reflected in the line x = ${k}.\nWrite down the coordinates of its image.`, [`B1 (${2 * k - x}, ${y})`], null, grid([x, 2 * k - x], [y], { lx: k })); }
      let k = ri(-2, 3); if (k === y) k += k < 3 ? 1 : -1; /* never a point already on the mirror line */ return Q(`The point (${x}, ${y}) is reflected in the line y = ${k}.\nWrite down the coordinates of its image.`, [`B1 (${x}, ${2 * k - y})`], null, grid([x], [y, 2 * k - y], { ly: k }));
    },
    scale() {
      const sf = Math.random();
      if (sf < .2) { const k = pick([20, 25, 50]), c = ri(12, 24); return Q(`A model of a ${pick(['car', 'bus', 'boat', 'lorry'])} is made using a scale of 1 : ${k}.\nThe model is ${c} cm long.\nWork out the length of the real one. Give your answer in metres.`, [`M1 ${c} × ${k} (= ${c * k} cm)`, `A1 ${n(c * k / 100)} m`], num(c * k / 100, n(c * k / 100) + ' m', { suf: 'm' })); }
      if (sf < .35) { const k = pick([2, 3, 4]), c = ri(15, 45) / 10; return Q(`A plan of a house is drawn using a scale of 1 cm to ${k} m.\nOn the plan, the kitchen is ${n(c)} cm long.\nWork out the real length of the kitchen.`, [`M1 ${n(c)} × ${k}`, `A1 ${n(c * k)} m`], num(c * k, n(c * k) + ' m', { suf: 'm' })); }
      if (sf < .6) { const k = pick([2, 4, 5, 10, 20, 25]), c = ri(25, 95) / 10, [a, b] = pick([['Two towns are', 'between them'], ['A walking trail is', 'of the trail'], ['A lake is', 'of the lake'], ['Two islands are', 'between them']]), ap = /trail|lake/.test(a);
        return Q(`A map has a scale of 1 cm to ${k} km.\n${a} ${n(c)} cm ${ap ? 'long' : 'apart'} on the map.\nWork out the real ${ap ? 'length' : 'distance'} ${b}.`, [`M1 ${n(c)} × ${k}`, `A1 ${n(c * k)} km`], num(c * k, n(c * k) + ' km', { suf: 'km' })); }
      const b = ri(10, 340), back = b < 180 ? b + 180 : b - 180, pad = x => String(x).padStart(3, '0');
      return Q(`The bearing of B from A is ${pad(b)}°.\nWork out the bearing of A from B.`, [`M1 ${pad(b)} ${b < 180 ? '+' : '−'} 180`, `A1 ${pad(back)}°`], num(back, pad(back) + '°', { suf: '°' }), { t: 'brg', b, p: ['A', 'B'], al: pad(b) + '°' });
    },
    recipe() {
      const p = pick([4, 6, 8]), P = pick([2, 3, 5, 10, 12, 14, 18].filter(x => x !== p)), g = pick([300, 360, 480, 600, 240]); if ((g * P) % p) return null;
      const fd = pick(['pasta', 'flour', 'rice', 'butter', 'cheese', 'sugar']);
      return Q(`A recipe for ${p} people uses ${g} g of ${fd}.\nHow much ${fd} is needed for ${P} people?`, [`M1 ${g} ÷ ${p} (= ${n(g / p)} g per person)`, `A1 ${n(g * P / p)} g`], num(g * P / p, n(g * P / p) + ' g', { suf: 'g' }));
    },
    bestbuy() {
      const a = pick([4, 6, 8]), b = pick([10, 12, 15, 20]), pa = a * pick([0.45, 0.6, 0.75, 0.8]), up = pick([-0.05, 0.05]), pb = cl(b * (pa / a + up)), better = pb / b < pa / a ? b : a;
      const it = pick(['yoghurts', 'batteries', 'cans of cola', 'cartons of juice', 'pens', 'bread rolls']);
      return Q(`A ${a}-pack of ${it} costs ${gbp(pa)}.\nA ${b}-pack costs ${gbp(pb)}.\nWhich pack is better value? You must show your working.`,
        [`M1 one unit price: ${gbp(pa / a)} or ${gbp(pb / b)} (or another fair comparison)`, `M1 both unit prices`, `C1 the ${better}-pack, supported by both values ("the ${better}-pack" with no working scores 0)`]);
    },
    ineq() {
      if (Math.random() < .5) { const a = ri(2, 6), x0 = ri(1, 9), b = ri(1, 15), c = a * x0 + b, gt = Math.random() < .5;
        return Q(`Solve ${a}x + ${b} ${gt ? '>' : '<'} ${c}`, [`M1 ${a}x ${gt ? '>' : '<'} ${c - b}`, `A1 x ${gt ? '>' : '<'} ${x0} (x = ${x0} scores A0)`]); }
      const lo = ri(-4, 1), hi = lo + ri(3, 5), list = []; for (let v = lo + 1; v <= hi; v++) list.push(v);
      return Q(`n is an integer.\n${lo} < n ≤ ${hi}\nList all the possible values of n.`, [`B1 at least ${list.length - 1} correct values with no more than one wrong`, `B1 exactly ${list.join(', ')}`]);
    },
    twoEvents() {
      const r = ri(2, 6), bl = ri(2, 6), t = r + bl, [a, b] = [r * r, t * t], g = gcd(a, b);
      const txt = pick([`A bag has ${r} red and ${bl} blue counters.\nA counter is taken at random and put back. Then a second counter is taken.\nWork out the probability that both counters are red.`,
        `A spinner has ${t} equal sections. ${r} are red and ${bl} are blue.\nThe spinner is spun twice.\nWork out the probability that it lands on red both times.`,
        `A hat holds ${t} raffle tickets. ${r} of them are red and ${bl} are blue.\nA ticket is taken at random, looked at and put back. Then a second ticket is taken.\nWork out the probability that both tickets are red.`,
        `A box holds ${r} red pens and ${bl} blue pens.\nA pen is taken at random and put back. Then a second pen is taken.\nWork out the probability that both pens are red.`,
        `A jar holds ${r} red marbles and ${bl} blue marbles.\nA marble is taken at random and put back. Then a second marble is taken.\nWork out the probability that both marbles are red.`]);
      return Q(txt,
        [`M1 ${r}/${t} × ${r}/${t}`, `A1 ${a}/${b}${g > 1 ? ` or ${a / g}/${b / g}` : ''} (an answer such as "${a} out of ${b}" or "${a} : ${b}" scores A0)`]);
    },
    expected() {
      const p = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.05]), N = pick([40, 60, 80, 100, 120, 200, 300, 500]);
      const txt = pick([`The probability that a spinner lands on gold is ${p}.\nThe spinner is spun ${N} times.\nWork out how many times you would expect it to land on gold.`,
        `The probability that a train is late is ${p}.\n${N} trains run on this line in a week.\nWork out an estimate for the number of these trains that will be late.`,
        `The probability that a seed grows into a plant is ${n(1 - p)}.\nA gardener plants ${N} seeds.\nWork out an estimate for the number of seeds that do not grow.`,
        `A biased coin is thrown. The probability that it lands on tails is ${p}.\nThe coin is thrown ${N} times.\nWork out an estimate for the number of times it lands on tails.`,
        `The probability that a basketball player misses a free throw is ${p}.\nThe player takes ${N} free throws.\nWork out an estimate for the number of free throws the player misses.`,
        `The probability that a battery from a factory is faulty is ${p}.\nA shop buys ${N} of these batteries.\nWork out an estimate for the number of faulty batteries.`]);
      return Q(txt, [/seed/.test(txt) ? `M1 (1 − ${n(1 - p)}) × ${N}, or ${N} − ${n(1 - p)} × ${N}` : `M1 ${p} × ${N}`, `A1 ${n(p * N)} (${n(p * N)}/${N} scores A0)`], num(p * N));
    },
    venn() {
      const T = ri(25, 40), a = ri(8, 18), b = ri(6, 15), both = ri(2, Math.min(a, b) - 1), nei = T - (a + b - both); if (nei < 1) return null;
      const [v1, v2, v3] = pick([['play football', 'play tennis', 'play'], ['study French', 'study Spanish', 'study'], ['have a cat', 'have a dog', 'have'], ['can swim', 'can ride a bike', 'can do'], ['like tea', 'like coffee', 'like']]);
      return Q(`There are ${T} students in a class.\n${a} ${v1}, ${b} ${v2} and ${both} ${v3} both.\nHow many students ${v3} neither?`, [`M1 ${a} + ${b} − ${both} = ${a + b - both}`, `A1 ${nei}`], num(nei));
    },
    probTable() {
      const p1 = pick([0.1, 0.15, 0.2, 0.25, 0.3]), p2 = pick([0.15, 0.2, 0.25, 0.35]), rest = cl(1 - p1 - p2), k = pick([2, 3]), x = cl(rest / (1 + k));
      if (rest <= 0 || !Number.isInteger(cl(x * 100))) return null;
      const [o, t1, t2, t3, t4] = pick([['A spinner can land on', 'red', 'blue', 'green', 'yellow'], ['A sweet is taken at random from a bag. It can be', 'strawberry', 'lemon', 'lime', 'orange'], ['A counter is taken at random from a box. It can be', 'red', 'white', 'black', 'purple']]);
      return Q(`${o} ${t1}, ${t2}, ${t3} or ${t4}.\nP(${t1}) = ${p1} and P(${t2}) = ${p2}.\n${t4[0].toUpperCase() + t4.slice(1)} is ${k === 2 ? 'twice' : 'three times'} as likely as ${t3}.\nWork out P(${t3}).`,
        [`M1 1 − ${p1} − ${p2} = ${n(rest)}`, `M1 ${n(rest)} ÷ ${1 + k}`, `A1 ${n(x)}`], num(x));
    },
    factors() {
      const f = ri(0, 2);
      if (f === 0) { const g = pick([4, 6, 8, 12, 15]), a = g * pick([2, 3, 5]), b = g * pick([3, 4, 7]); if (gcd(a, b) !== g) return null; return Q(`Work out the highest common factor (HCF) of ${a} and ${b}.`, [`B1 ${g}`], num(g)); }
      if (f === 1) { const a = pick([4, 6, 8, 9, 10]), b = pick([6, 12, 14, 15]), l = a / gcd(a, b) * b; if (a === b) return null;
        const txt = pick([`Buses leave every ${a} minutes and trams every ${b} minutes.\nThey both leave at 9 am.\nHow many minutes is it until they next leave together?`,
          `Two lighthouses flash their lights. One flashes every ${a} seconds and the other every ${b} seconds.\nThey flash together at midnight.\nHow many seconds is it until they next flash together?`,
          `Two runners go round a track. One takes ${a} minutes for a lap and the other takes ${b} minutes.\nThey start together.\nAfter how many minutes are they next together at the start line?`,
          `Hot dog rolls come in packs of ${a}. Sausages come in packs of ${b}.\nA café wants exactly the same number of rolls and sausages.\nWork out the smallest number of each it can buy.`,
          `Two bells ring. One rings every ${a} minutes and the other every ${b} minutes.\nThey ring together at noon.\nHow many minutes is it until they next ring together?`]);
        return Q(txt, [`M1 lists of multiples of ${a} and ${b}`, `A1 ${l}`], num(l)); }
      const N = pick([60, 72, 84, 90, 120, 126, 150, 180]), fs = []; let m = N; for (let p = 2; m > 1; p++) while (m % p === 0) { fs.push(p); m /= p; }
      return Q(`Write ${N} as a product of its prime factors.`, [`M1 a correct factor tree or division ladder`, `A1 ${fs.join(' × ')} (in any order, or with powers; a list such as ${fs.join(', ')} scores A0)`]);
    },
    order() {
      const d = pick([[3, 8], [2, 5], [7, 20], [1, 4], [3, 4]]), fv = d[0] / d[1], pv = cl(fv * 100 + pick([-2, 1, 2])), dv = cl(fv + pick([-0.03, 0.02, -0.01]));
      const items = [[`${d[0]}/${d[1]}`, fv], [pv + '%', pv / 100], [n(dv), dv]].sort((x, y) => x[1] - y[1]);
      if (new Set(items.map(i => i[1])).size < 3) return null;
      const big = Math.random() < .5, shown = [`${d[0]}/${d[1]}`, pv + '%', n(dv)].sort(() => Math.random() - .5); if (big) items.reverse();
      return Q(`Write these in order, ${big ? 'largest' : 'smallest'} first.\n${shown.join('     ')}`, [`M1 all three written as decimals (${n(fv)}, ${n(pv / 100)}, ${n(dv)})`, `A1 ${items.map(i => i[0]).join(', ')}`]);
    },
    placeval() {
      if (Math.random() < .5) { const ds = [ri(1, 9), ri(0, 9), ri(0, 9), ri(1, 9)], k = ri(1, 3), x = `${ds[0]}.${ds[1]}${ds[2]}${ds[3]}`, dig = x.replace('.', '')[k];
        if (dig === '0' || x.replace('.', '').split(dig).length > 2) return null; const nm = ['tenths', 'hundredths', 'thousandths'][k - 1];
        return Q(`What is the value of the digit ${dig} in ${x}?`, [`B1 ${dig} ${nm}, or ${n(+dig / Math.pow(10, k))}`]); }
      const t = ri(-12, 4), c = ri(3, 15), dir = Math.random() < .5; return Q(`The temperature is ${n(t)}°C.\nIt ${dir ? 'rises' : 'falls'} by ${c}°C.\nWhat is the new temperature?`, [`B1 ${n(dir ? t + c : t - c)}°C`], num(dir ? t + c : t - c, n(dir ? t + c : t - c) + '°C', { suf: '°C' }));
    },
    powers(nc) {
      /* calculator papers: a calculator sum like real 2F/3F (not "Work out 7² + 7", which is mental arithmetic) */
      if (nc === false) { const x = ri(21, 59) / 10, y = ri(2, 9), z = pick([5, 7, 10, 12, 15, 20, 30, 40]);
        /* four calculator sums in turn (20 Dec 2026: the same (x² + y) ÷ √z was on 3 papers in 4) */
        const [e, v, seen] = pick([[`(${n(x)}² + ${y}) ÷ √${z}`, (x * x + y) / Math.sqrt(z), `${n(cl(x * x + y))} or ${Math.sqrt(z).toFixed(3)}…`],
          [`√(${n(x)}³ − ${y})`, Math.sqrt(x ** 3 - y), `${n(cl(x ** 3 - y))}`], [`(${n(x)} + ${y})² ÷ ${z}`, (x + y) ** 2 / z, `${n(cl((x + y) ** 2))}`],
          [`${z} × ${n(x)} ÷ (${y} + √${n(x)})`, z * x / (y + Math.sqrt(x)), `${n(cl(z * x))} or ${(y + Math.sqrt(x)).toFixed(3)}…`]]), r = +v.toFixed(2);
        if (!(v > 0) || Math.abs(v * 100 - Math.round(v * 100)) > .49) return null; /* too close to a rounding boundary */
        return Q(`Use your calculator to work out\n${e}\nGive your answer correct to 2 decimal places.`, [`B1 ${seen} seen`, `B1 ${r.toFixed(2)}`], num(r, r.toFixed(2), { tol: .0051 })); }
      const pf = ri(0, 4);
      if (pf === 0) { const a = ri(2, 5), b = pick([16, 25, 36, 49, 64, 81, 100]); return Q(`Work out ${a}³ − √${b}`, [`B1 ${a ** 3} or ${Math.sqrt(b)} seen`, `B1 ${a ** 3 - Math.sqrt(b)}`], num(a ** 3 - Math.sqrt(b))); }
      if (pf === 1) { const a = ri(2, 12); return Q(`Work out ${a}² + ${a}`, [`B1 ${a * a + a}`], num(a * a + a)); }
      /* more shapes of the same skill (20 Dec 2026) */
      if (pf === 2) { const b = pick([2, 3, 5, 10]), p = b === 10 ? ri(3, 5) : b === 2 ? ri(4, 7) : ri(2, 4); return Q(`Work out the value of ${b}${supr(p)}`, [`B1 ${b ** p}`], num(b ** p)); }
      if (pf === 3) { const c = pick([8, 27, 64, 125, 1000]), s = Math.round(Math.cbrt(c)), q = pick([4, 9, 16, 25, 36]); return Q(`Work out ∛${c} × √${q}`, [`B1 ${s} or ${Math.sqrt(q)} seen`, `B1 ${s * Math.sqrt(q)}`], num(s * Math.sqrt(q))); }
      const a = ri(3, 9), b = ri(2, 4); if (a === b) return null; return Q(`Which is bigger, ${a}² or ${b}³?\nYou must show your working.`, [`B1 ${a}² = ${a * a} and ${b}³ = ${b ** 3}`, `B1 ${a * a > b ** 3 ? a + '²' : a * a < b ** 3 ? b + '³' : 'neither: they are equal'}`]);
    },
    simplify() {
      const v = pick(['y', 'm', 'a', 'w', 'x']), f = ri(0, 4);
      if (f === 0) { const k = ri(3, 5); return Q(`Simplify ${Array(k).fill(v).join(' × ')}`, [`B1 ${v}${'⁰¹²³⁴⁵'[k]} (${k}${v} and ${v}${'⁰¹²³⁴⁵'[k - 1]} × ${v} score B0)`]); }
      if (f === 1) { const k = ri(2, 7); return Q(`Simplify ${k}${v} ÷ ${v}`, [`B1 ${k} (${v} or ${k}${v}/${v} scores B0)`]); }
      if (f === 2) { const a = ri(2, 9), b = ri(2, 9); return Q(`Simplify ${a} × ${b}${v}`, [`B1 ${a * b}${v} (${a * b} × ${v} or ${v}${a * b} scores B0)`]); }
      if (f === 3) { const a = ri(3, 7), b = ri(2, 6), c = ri(2, a - 1), d = ri(2, 5); return Q(`Simplify ${a}x + ${b}y − ${c}x + ${d}y`, [`B1 ${a - c === 1 ? '' : a - c}x`, `B1 + ${b + d}y`]); } /* no "1x" in the question */
      const a = ri(2, 6), b = ri(2, 6); return Q(`Simplify ${a}${v} × ${b}${v}`, [`B1 ${a * b}${v}²`]);
    },
    seqIn() {
      const d = ri(3, 7), c = ri(-2, 6), t = [1, 2, 3, 4].map(k => d * k + c), N = d * ri(15, 40) + c + (Math.random() < .5 ? 0 : ri(1, d - 1)), inn = (N - c) % d === 0;
      const nt = `${d}n${c ? (c < 0 ? ' − ' + -c : ' + ' + c) : ''}`;
      return Q(`Here are the first four terms of a sequence.\n${t.join(', ')}\nIs ${N} a term in this sequence? You must give a reason.`,
        [`M1 nth term ${nt}, or continuing the sequence near ${N}`, `A1 ${inn ? `Yes, it is term ${(N - c) / d}` : `No, ${nt} = ${N} gives n = ${((N - c) / d).toFixed(2)}…, not a whole number`} ("${inn ? 'Yes' : 'No'}" with no reason scores 0)`]);
    },
    ratioDiff() {
      const a = ri(2, 5), b = a + ri(1, 4), k = ri(4, 15), diff = (b - a) * k, who = [name(), name()], it = pick(['sweets', 'stickers', 'marbles', 'football cards', 'beads']); if (who[0] === who[1]) return null;
      return Q(`${who[0]} and ${who[1]} share some ${it} in the ratio ${a} : ${b}.\n${who[1]} gets ${diff} more ${it} than ${who[0]}.\nHow many ${it} are there altogether?`,
        [`M1 ${b} − ${a} = ${b - a} part${b - a > 1 ? "s" : ""}`, `M1 ${diff} ÷ ${b - a} = ${k} ${it} per part`, `A1 ${(a + b) * k}`], num((a + b) * k));
    },
    lshape() {
      const L = ri(8, 15), W = ri(5, 10), l = ri(2, L - 3), w = ri(2, W - 2), A = L * W - l * w;
      const [txt, u] = pick([[`A rectangle ${L} cm by ${W} cm has a rectangle ${l} cm by ${w} cm cut from one corner.\nWork out the area of the shape that is left.`, 'cm'],
        [`A piece of card is a rectangle ${L} cm by ${W} cm.\nA rectangle ${l} cm by ${w} cm is cut from one corner of the card.\nWork out the area of the card that is left.`, 'cm'],
        [`The diagram shows the plan of an L-shaped room.\nThe room is a ${L} m by ${W} m rectangle with a ${l} m by ${w} m rectangle missing from one corner.\nWork out the area of the floor of the room.`, 'm'],
        [`A garden is a ${L} m by ${W} m rectangle.\nA shed takes up a ${l} m by ${w} m rectangle in one corner.\nThe rest of the garden is grass.\nWork out the area of the grass.`, 'm'],
        [`A metal plate is made by cutting a ${l} cm by ${w} cm rectangle from the corner of a ${L} cm by ${W} cm rectangle.\nWork out the area of the metal plate.`, 'cm']]);
      return Q(txt, [`M1 ${L} × ${W} = ${L * W}, or a correct split into two rectangles`, `M1 ${L * W} − ${l * w}`, `A1 ${A} ${u}²`], num(A, A + ` ${u}²`, { suf: u + '²' }), { t: 'lsh', L, W, l, w, u });
    },
    density(nc) {
      const d = pick([2.5, 2.7, 7.8, 8.5, 0.8, 1.2, 11.3]), V = pick(nc ? [10, 20, 50, 100] : [20, 40, 50, 100, 120, 200]), m = cl(d * V); /* by hand: ÷ 10, 20, 50 or 100 */
      const thing = pick(['A block', 'A stone', 'A small statue', 'A paperweight', 'A piece of metal', 'An ornament']), mat = pick(['A metal', 'A type of rock', 'A type of plastic', 'A type of glass', 'An alloy']), obj = pick(['piece', 'block', 'bar']);
      return Math.random() < .5 ? Q(`${thing} has mass ${n(m)} g and volume ${V} cm³.\nWork out its density.`, [`M1 ${n(m)} ÷ ${V}`, `A1 ${n(d)} g/cm³`], num(d, n(d) + ' g/cm³', { suf: 'g/cm³' }))
        : Q(`${mat} has density ${n(d)} g/cm³.\nA ${obj} of it has volume ${V} cm³.\nWork out its mass.`, [`M1 ${n(d)} × ${V}`, `A1 ${n(m)} g`], num(m, n(m) + ' g', { suf: 'g' }));
    },
    sector(nc) {
      const r = ri(3, 12), k = pick([2, 4]), nm = k === 2 ? 'semicircle' : 'quarter circle';
      if (nc) return Q(`A ${nm} has radius ${r} cm.\nWork out its area. Give your answer in terms of π.`, [`M1 π × ${r}² ÷ ${k}`, `A1 ${n(r * r / k)}π cm² (a decimal answer scores A0 when it asks for π)`], null, { t: 'circ', k, lab: r + ' cm' });
      const A = Math.PI * r * r / k; return Q(`A ${nm} has radius ${r} cm.\nWork out its area. Give your answer to 1 decimal place.`, [`M1 π × ${r}² (= ${(Math.PI * r * r).toFixed(1)})`, `M1 their area ÷ ${k}`, `A1 ${A.toFixed(1)} cm²`], num(+A.toFixed(1), A.toFixed(1) + ' cm²', { suf: 'cm²', tol: .051 }), { t: 'circ', k, lab: r + ' cm' });
    },
    circleNC() {
      const r = ri(2, 10), area = Math.random() < .5;
      return Q(`A circle has ${area ? 'radius' : 'diameter'} ${area ? r : 2 * r} cm.\nWork out its ${area ? 'area' : 'circumference'}. Give your answer in terms of π.`,
        area ? [`M1 π × ${r}²`, `A1 ${r * r}π cm² (${2 * r}π uses the diameter: A0)`] : [`M1 π × ${2 * r}`, `A1 ${2 * r}π cm`], null, { t: 'circ', k: 1, lab: (area ? r : 2 * r) + ' cm', d: area ? 0 : 1 });
    },
    trigExact() {
      const [e, v] = pick([['sin 30°', 0.5], ['cos 60°', 0.5], ['tan 45°', 1], ['cos 90°', 0], ['sin 90°', 1], ['cos 0°', 1], ['sin 0°', 0], ['tan 0°', 0]]);
      return Q(`Write down the value of ${e}`, [`B1 ${n(v)}`], num(v));
    },
    table() {
      /* three shapes of table (20 Dec 2026): y = mx + c, y = c − mx, and the quadratic y = x² ± c that Foundation papers also set */
      const f = ri(0, 2), xs = pick([[-1, 0, 1, 2, 3], [-2, -1, 0, 1, 2], [0, 1, 2, 3, 4]]), c = ri(-5, 5), cs = c ? (c < 0 ? ' − ' + -c : ' + ' + c) : '';
      if (f === 2) { const q = ri(-4, 4), qx = pick([[-2, -1, 0, 1, 2], [-3, -2, -1, 0, 1, 2, 3]]), ys = qx.map(x => x * x + q);
        return Q(`Complete the table of values for y = x²${q ? (q < 0 ? ' − ' + -q : ' + ' + q) : ''}\n\nx: ${qx.map(n).join(', ')}\ny: ${qx.map(() => '?').join(', ')}\n\n(Then, in the exam, you would plot the points and join them with a smooth curve.)`,
          [`B1 at least ${qx.length - 2} values correct`, `B1 all correct: ${ys.map(n).join(', ')} (x = −2 gives ${n(4 + q)}, not ${n(-4 + q)})`]); }
      const m = ri(2, 4) * (f === 1 ? 1 : pick([1, -1])), k = ri(2, 10), ys = xs.map(x => f === 1 ? k - m * x : m * x + c);
      return Q(`Complete the table of values for y = ${f === 1 ? `${k} − ${m}x` : n(m) + 'x' + cs}\n\nx: ${xs.map(n).join(', ')}\ny: ?, ?, ?, ?, ?\n\n(Then, in the exam, you would plot the points and join them with one ruled straight line.)`,
        [`B1 at least 3 values correct`, `B1 all correct: ${ys.map(n).join(', ')}`]);
    },
    gradient() {
      const m = ri(-4, 5) || 2, c = ri(-6, 8), mx = m === 1 ? 'x' : m === -1 ? '−x' : n(m) + 'x', rest = c ? (c < 0 ? ' − ' + -c : ' + ' + c) : ''; /* y = x + 3, not y = 1x + 3 */
      return Math.random() < .5 ? Q(`Write down the gradient of the line y = ${mx}${rest}`, [`B1 ${n(m)}`], num(m))
        : Q(`A straight line has gradient ${n(m)} and passes through (0, ${c}).\nWrite down the equation of the line.`, [`B1 ${mx}`, `B1 y = ${mx}${rest} (no "y =" scores B1 only)`]);
    },
    exchange(nc) {
      const r = pick([1.15, 1.2, 1.25, 1.3, 1.4]), [cur, place] = pick([['euros', 'France'], ['dollars', 'the USA'], ['euros', 'Spain'], ['dollars', 'Canada']]), x = pick([40, 60, 80, 120, 150, 250]), who = name();
      if (nc || Math.random() < .5) { /* non-calculator: pounds to euros only (× 1.15 by hand is fine, ÷ 1.15 is not) */
        const txt = pick([`£1 = ${r} ${cur}.\nChange £${x} to ${cur}.`, `${who} is going on holiday to ${place}.\n${who} changes £${x} into ${cur}.\nThe exchange rate is £1 = ${r} ${cur}.\nHow many ${cur} does ${who} get?`,
          `A school trip to ${place} has a spending limit of £${x} for each student.\nThe exchange rate is £1 = ${r} ${cur}.\nWork out the limit in ${cur}.`]);
        return Q(txt, [`M1 ${x} × ${r}`, `A1 ${n(x * r)} ${cur}`], num(x * r)); }
      const txt = pick([`£1 = ${r} ${cur}.\nChange ${n(x * r)} ${cur} to pounds.`, `${who} comes back from ${place} with ${n(x * r)} ${cur}.\nThe exchange rate is £1 = ${r} ${cur}.\nHow much is this in pounds?`,
        `A pair of headphones costs ${n(x * r)} ${cur} in ${place}.\nThe exchange rate is £1 = ${r} ${cur}.\nWork out the price in pounds.`]);
      return Q(txt, [`M1 ${n(x * r)} ÷ ${r}`, `A1 £${x}`], num(x, '£' + x, { pre: '£' }));
    },
    similar() {
      const k = pick([2, 3, 1.5, 2.5, 4]), a = ri(3, 9), b = ri(3, 9);
      return Q(`Two triangles are similar.\nThe small triangle has sides ${a} cm and ${b} cm.\nThe matching side to ${a} cm on the large triangle is ${n(a * k)} cm.\nWork out the length of the side on the large triangle that matches ${b} cm.`,
        [`M1 scale factor ${n(a * k)} ÷ ${a} = ${n(k)}`, `A1 ${n(b * k)} cm`], num(b * k, n(b * k) + ' cm', { suf: 'cm' }), (() => {
          /* the two triangles (11.18.15): the same shape, the large one drawn at most twice the size so the small one stays readable */
          const c = Math.cos(64 * Math.PI / 180), s = Math.sin(64 * Math.PI / 180), kd = Math.min(k, 2), w = Math.max(a, b * c), gap = Math.max(a, b) * .6, r = v => Math.round(v * 100) / 100;
          return { t: 'pg', p: [0, 0, a, 0, r(b * c), r(b * s)], s: [a + ' cm', '', b + ' cm'], p2: [r(w + gap), 0, r(w + gap + a * kd), 0, r(w + gap + b * c * kd), r(b * s * kd)], s2: [n(a * k) + ' cm', '', '?'] }; })());
    },
    /* Late-paper topics the way real Edexcel Foundation papers set them (11.18.17, Runo's request): problems worth 3 or 4 marks, where
       the app's other forms are one-line recall worth 1 or 2. Those short forms stay; these sit beside them in their families. */
    pythagP(nc) {
      const f = nc ? ri(0, 1) : ri(0, 2), tri = (a, b, s) => ({ t: 'pg', p: [0, a, 0, 0, b, 0], v: ['A', 'B', 'C'], s, ra: [1] });
      let [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]); if (Math.random() < .5) [a, b] = [b, a];
      if (f === 0) { /* perimeter: find the hypotenuse first */
        if (!nc) { do { a = ri(4, 14); b = ri(5, 15); } while (a === b || Number.isInteger(Math.sqrt(a * a + b * b))); }
        const h = Math.sqrt(a * a + b * b), per = a + b + h;
        return Q(`ABC is a right-angled triangle.\nAngle ABC = 90°.\nAB = ${a} cm and BC = ${b} cm.\nWork out the perimeter of triangle ABC.${nc ? '' : '\nGive your answer correct to 1 decimal place.'}`,
          [`P1 ${a}² + ${b}² (= ${a * a + b * b})`, `P1 √${a * a + b * b} (= ${nc ? h : h.toFixed(2)}), the length of AC`, `A1 ${nc ? per : per.toFixed(1)} cm`],
          nc ? num(per, per + ' cm', { suf: 'cm' }) : num(+per.toFixed(1), per.toFixed(1) + ' cm', { suf: 'cm', tol: .051 }), tri(a, b, [a + ' cm', b + ' cm', '']));
      }
      if (f === 1) { /* area: find the missing short side first */
        const k = nc ? 1 : pick([1, 1.5, 2]); [a, b, c] = [a, b, c].map(x => cl(x * k)); const A = cl(a * b / 2);
        return Q(`ABC is a right-angled triangle.\nAngle ABC = 90°.\nAC = ${n(c)} cm and AB = ${n(a)} cm.\nWork out the area of triangle ABC.`,
          [`P1 ${n(c)}² − ${n(a)}² (= ${n(c * c - a * a)})`, `P1 √${n(c * c - a * a)} (= ${n(b)}), the length of BC`, `A1 ${n(A)} cm²`], num(A, n(A) + ' cm²', { suf: 'cm²' }), tri(a, b, [n(a) + ' cm', '', n(c) + ' cm']));
      }
      const L = pick([5, 5.5, 6, 6.5, 7, 8]), d = pick([1.2, 1.4, 1.5, 1.6, 1.8, 2]), h = Math.sqrt(L * L - d * d), X = cl(Math.round((h + pick([-1, 1]) * ri(1, 3) / 10) * 10) / 10);
      if (Math.abs(h - X) < .05) return null; const safe = h >= X; /* ladder: is it safe? */
      return Q(`A ladder is ${n(L)} m long.\nIt leans against a vertical wall on horizontal ground.\nThe foot of the ladder is ${n(d)} m from the wall.\nThe ladder is safe to use if its top reaches at least ${n(X)} m up the wall.\nIs the ladder safe to use?\nYou must show your working.`,
        [`P1 ${n(L)}² − ${n(d)}² (= ${n(L * L - d * d)})`, `P1 √${n(L * L - d * d)} (= ${h.toFixed(2)}), how far up the wall the ladder reaches`, `C1 "${safe ? 'Yes' : 'No'}", supported by ${h.toFixed(2)} m ("${safe ? 'Yes' : 'No'}" on its own scores 0)`],
        null, { t: 'pg', p: [0, cl(h), 0, 0, d, 0], s: ['', n(d) + ' m', n(L) + ' m'], ra: [1] });
    },
    trigSide(nc) {
      if (nc) return null; /* trigonometry needs a calculator */
      const f = ri(0, 3), th = ri(24, 66), R = th * Math.PI / 180, H = ri(8, 20), A = ri(5, 15);
      let O = ri(4, 15); while (O === A) O = ri(4, 15);
      const C = [
        [`Angle BAC = ${th}° and AC = ${H} cm.\nWork out the length of BC.`, `sin ${th}° = BC/${H}`, `BC = ${H} × sin ${th}°`, H * Math.sin(R), ['', '?', H + ' cm']],
        [`Angle BAC = ${th}° and AC = ${H} cm.\nWork out the length of AB.`, `cos ${th}° = AB/${H}`, `AB = ${H} × cos ${th}°`, H * Math.cos(R), ['?', '', H + ' cm']],
        [`Angle BAC = ${th}° and AB = ${A} cm.\nWork out the length of BC.`, `tan ${th}° = BC/${A}`, `BC = ${A} × tan ${th}°`, A * Math.tan(R), [A + ' cm', '?', '']],
        [`AB = ${A} cm and BC = ${O} cm.\nWork out the size of the angle marked x.`, `tan x = ${O}/${A}`, `x = tan⁻¹(${O} ÷ ${A})`, Math.atan(O / A) * 180 / Math.PI, [A + ' cm', O + ' cm', '']]][f];
      const x = C[3], u = f === 3 ? '°' : ' cm', ang = f === 3 ? Math.atan(O / A) : R, r = v => Math.round(v * 1000) / 1000;
      return Q(`ABC is a right-angled triangle.\nAngle ABC = 90°.\n${C[0]}\nGive your answer correct to 1 decimal place.`,
        [`M1 ${C[1]}`, `M1 ${C[2]}`, `A1 ${x.toFixed(1)}${u} (a more accurate answer, e.g. ${x.toFixed(2)}, also scores)`], num(+x.toFixed(1), x.toFixed(1) + u, { suf: f === 3 ? '°' : 'cm', tol: .051 }),
        { t: 'pg', p: [0, 0, r(Math.cos(ang) * 10), 0, r(Math.cos(ang) * 10), r(Math.sin(ang) * 10)], v: ['A', 'B', 'C'], s: C[4], an: [f === 3 ? 'x' : th + '°', '', ''], ra: [1] });
    },
    stdCtx(nc) {
      if (nc || Math.random() < .5) { /* the paper-thickness division stays on calculator papers (Runo, 19 Dec 2026) */ const m = ri(2, 9);
        /* a rate in standard form for a time in bigger units (20 Dec 2026: light every time read as the same question) */
        const [rt, r, unit, per, k] = pick([['Light travels about 3 × 10⁵ km in one second.', 3e5, 'minutes', 'seconds', 60], ['A computer can do 4 × 10⁹ calculations in one second.', 4e9, 'minutes', 'seconds', 60],
          ['A factory makes 2 × 10⁴ bottles each day.', 2e4, 'weeks', 'days', 7], ['A website gets about 5 × 10³ visits every minute.', 5e3, 'hours', 'minutes', 60], ['A machine prints 3 × 10² leaflets every minute.', 3e2, 'hours', 'minutes', 60]]);
        const d = m * k * r, A = sfAns(d), what = /Light/.test(rt) ? `how far light travels in ${m} ${unit}` : /computer/.test(rt) ? `how many calculations it can do in ${m} ${unit}` : /factory/.test(rt) ? `how many bottles it makes in ${m} ${unit}` : /website/.test(rt) ? `how many visits it gets in ${m} ${unit}` : `how many leaflets it prints in ${m} ${unit}`;
        return Q(`${rt}\nWork out ${what}.\nGive your answer in standard form.`,
          [`P1 ${m} × ${k} (= ${m * k} ${per})`, `P1 ${m * k} × ${rt.match(/\d × 10\S+/)[0]} (= ${n(d)})`, `A1 ${A.show}${/Light/.test(rt) ? ' km' : ''}`], A); }
      const [t, ts] = pick([[0.01, '1 × 10⁻²'], [0.008, '8 × 10⁻³']]), H = pick(t === 0.01 ? [3, 4, 5, 6, 8] : [4, 6, 8, 12]), N = Math.round(H / t), A = sfAns(N);
      return Q(`A sheet of paper is ${ts} cm thick.\nA pile of these sheets is ${H} cm high.\nWork out the number of sheets in the pile.\nGive your answer in standard form.`,
        [`M1 ${H} ÷ ${ts} (or ${H} ÷ ${n(t)})`, `A1 ${N}`, `B1 ${A.show} (their answer written in standard form)`], A);
    },
    interestCmp(nc) {
      if (nc) return null;
      for (let t = 0; t < 30; t++) {
        const P = pick([1500, 2000, 2500, 3000, 4000, 5000]), y = ri(3, 5), rc = pick([2, 2.5, 3, 3.5, 4]), rs = cl(rc + pick([-0.5, 0.25, 0.5])), tc = Math.round(cl(P * Math.pow(1 + rc / 100, y)) * 100) / 100, ic = cl(tc - P), is = cl(P * rs / 100 * y); /* total to the penny first, so total and interest agree (5000 × 1.03³ = 5463.635) */
        if (Math.abs(ic - is) < 3 || Math.abs(ic - is) > .15 * Math.max(ic, is)) continue; /* close enough that it has to be worked out */
        const who = name();
        return Q(`${pick([`${who} has £${P} to invest for ${y} years.`, `${who}'s grandparents give ${who} £${P} to save for ${y} years.`, `${who} sells a car for £${P} and wants to save the money for ${y} years.`])}\nAccount A pays ${rc}% compound interest per year.\nAccount B pays ${rs}% simple interest per year.\n${who} wants the account that pays more interest.\nWhich account should ${who} choose?\nYou must show your working.`,
          [`P1 ${P} × ${n(1 + rc / 100)}${supr(y)} (= ${gbp(tc)}), or ${gbp(ic)} interest`, `P1 ${P} × ${n(rs / 100)} × ${y} (= ${gbp(is)} interest), or ${gbp(P + is)} in total`,
            `A1 ${gbp(ic)} and ${gbp(is)} interest (or totals ${gbp(tc)} and ${gbp(P + is)})`, `C1 Account ${ic > is ? 'A' : 'B'}, supported by correct figures`]);
      }
      return null;
    },
    similarP() {
      for (let t = 0; t < 40; t++) {
        const a = ri(4, 10), b = ri(4, 10), c = ri(4, 10), k = pick([1.5, 2, 2.5, 3]);
        if (new Set([a, b, c]).size < 3 || a + b <= c + 2 || a + c <= b + 2 || b + c <= a + 2) continue;
        const cx = (a * a + b * b - c * c) / (2 * a), cy = Math.sqrt(b * b - cx * cx); if (cy < a * .35) continue;
        const per = cl((a + b + c) * k), kd = Math.min(k, 2), r = v => Math.round(v * 100) / 100, off = Math.max(a, cx) + a * .9 + cy * .3 - Math.min(0, cx) * kd;
        return Q(`Triangles ABC and DEF are similar.\nAB = ${a} cm, BC = ${c} cm and AC = ${b} cm.\nDE = ${n(a * k)} cm. AB and DE are matching sides.\nWork out the perimeter of triangle DEF.`,
          [`M1 scale factor ${n(a * k)} ÷ ${a} (= ${n(k)})`, `M1 (${a} + ${c} + ${b}) × ${n(k)}, or EF = ${n(c * k)} cm and DF = ${n(b * k)} cm`, `A1 ${n(per)} cm`], num(per, n(per) + ' cm', { suf: 'cm' }),
          { t: 'pg', p: [0, 0, a, 0, r(cx), r(cy)], v: ['A', 'B', 'C'], s: [a + ' cm', c + ' cm', b + ' cm'], p2: [r(off), 0, r(off + a * kd), 0, r(off + cx * kd), r(cy * kd)], v2: ['D', 'E', 'F'], s2: [n(a * k) + ' cm', '', ''] });
      }
      return null;
    },
    semiPerim(nc) {
      const d = 2 * ri(3, 10), arc = Math.PI * d / 2, per = arc + d, fig = { t: 'circ', k: 2, lab: d + ' cm', d: 1 };
      if (Math.random() < .5) { /* the same perimeter as a real job: trim round the whole edge (20 Dec 2026, more settings) */
        const [shape, trim] = pick([['A rug is in the shape of a semicircle', 'A fringe is sewn all the way round the edge of the rug.\nWork out the length of fringe needed.'],
          ['A flower bed is in the shape of a semicircle', 'Edging is put all the way round the flower bed.\nWork out the length of edging needed.'],
          ['A window is in the shape of a semicircle', 'A strip of draught seal goes all the way round the edge of the window.\nWork out the length of seal needed.'],
          ['A table top is in the shape of a semicircle', 'A metal strip goes all the way round the edge of the table top.\nWork out the length of the strip.']]);
        const D = 10 * d, ar = Math.PI * D / 2, pr = ar + D, fg = { t: 'circ', k: 2, lab: D + ' cm', d: 1 }; /* real-size objects: 60 to 200 cm across */
        return nc ? Q(`${shape}.\nThe diameter is ${D} cm.\n${trim}\nGive your answer in terms of π.`, [`M1 π × ${D} ÷ 2 (= ${D / 2}π), the curved part`, `M1 their ${D / 2}π + ${D}`, `A1 ${D / 2}π + ${D} cm (${D / 2}π on its own leaves out the straight edge)`], null, fg)
          : Q(`${shape}.\nThe diameter is ${D} cm.\n${trim}\nGive your answer correct to 1 decimal place.`, [`M1 π × ${D} ÷ 2 (= ${ar.toFixed(2)}), the curved part`, `M1 their ${ar.toFixed(2)} + ${D}`, `A1 ${pr.toFixed(1)} cm (${ar.toFixed(1)} on its own leaves out the straight edge)`],
            num(+pr.toFixed(1), pr.toFixed(1) + ' cm', { suf: 'cm', tol: .051 }), fg); }
      return nc ? Q(`The diagram shows a semicircle.\nThe diameter of the semicircle is ${d} cm.\nWork out the perimeter of the semicircle.\nGive your answer in terms of π.`,
        [`M1 π × ${d} ÷ 2 (= ${d / 2}π), the curved part`, `M1 their ${d / 2}π + ${d}`, `A1 ${d / 2}π + ${d} cm (${d / 2}π on its own leaves out the diameter)`], null, fig)
        : Q(`The diagram shows a semicircle.\nThe diameter of the semicircle is ${d} cm.\nWork out the perimeter of the semicircle.\nGive your answer correct to 1 decimal place.`,
          [`M1 π × ${d} ÷ 2 (= ${arc.toFixed(2)}), the curved part`, `M1 their ${arc.toFixed(2)} + ${d}`, `A1 ${per.toFixed(1)} cm (${arc.toFixed(1)} on its own leaves out the diameter)`],
          num(+per.toFixed(1), per.toFixed(1) + ' cm', { suf: 'cm', tol: .051 }), fig);
    },
    /* the longer problems real papers end a section with: 3 or 4 marks, several steps, no scaffolding */
    group() {
      const ad = pick([12.50, 15, 18.40, 22]), ch = pick([6.50, 8, 9.20, 11]), a = ri(2, 4), c = ri(5 - a, 5), full = cl(a * ad + c * ch), t = cl(full * 0.9);
      const pl = pick(['a theme park', 'a zoo', 'an adventure park', 'a water park', 'a wildlife park']);
      return Q(`Entry to ${pl} costs ${gbp(ad)} for an adult and ${gbp(ch)} for a child.\nGroups of 5 or more people get 10% off the total.\n${a} adults and ${c} children go together.\nWork out how much they pay.`,
        [`M1 ${a} × ${ad.toFixed(2)} (= ${gbp(a * ad)})`, `M1 ${c} × ${ch.toFixed(2)} (= ${gbp(c * ch)})`, `M1 their ${gbp(full)} × 0.9, or their total − 10%`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' }));
    },
    carpet() {
      const L = ri(6, 10), W = ri(4, 7), l = ri(2, L - 3), w = ri(1, W - 2), A = L * W - l * w, p = pick([8, 12, 15, 18.50, 22]), t = cl(A * p), fl = pick(['carpet', 'floor tiles', 'laminate flooring', 'wooden flooring']);
      const txt = pick([`A floor is a ${L} m by ${W} m rectangle with a ${l} m by ${w} m rectangle missing from one corner.\n${fl[0].toUpperCase() + fl.slice(1)} costs ${gbp(p)} per square metre.\nWork out the cost of ${fl} for the whole floor.`,
        `A garden is a ${L} m by ${W} m rectangle.\nA ${l} m by ${w} m patio fills one corner. The rest of the garden is to be covered with turf.\nTurf costs ${gbp(p)} per square metre.\nWork out the cost of the turf.`,
        `A play area is a ${L} m by ${W} m rectangle with a ${l} m by ${w} m rectangle missing from one corner.\nSafety matting costs ${gbp(p)} per square metre.\nWork out the cost of covering the whole play area with matting.`,
        `A school wants artificial grass on a ${L} m by ${W} m yard.\nA ${l} m by ${w} m bike shed stands in one corner and will not be covered.\nArtificial grass costs ${gbp(p)} per square metre.\nWork out the cost of the artificial grass.`,
        `The floor of a gym is a ${L} m by ${W} m rectangle with a ${l} m by ${w} m rectangle missing from one corner.\nRubber flooring costs ${gbp(p)} per square metre.\nWork out the cost of rubber flooring for the whole floor.`]);
      return Q(txt,
        [`M1 ${L} × ${W} (= ${L * W}), or a correct first rectangle in a split`, `M1 ${L * W} − ${l * w} (= ${A} m²)`, `M1 their ${A} × ${p}`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' }), { t: 'lsh', L, W, l, w, u: 'm' });
    },
    fill() {
      const l = pick([50, 60, 80, 100]), w = pick([30, 40, 50]), h = pick([20, 25, 40, 50]), V = l * w * h, k = pick([2, 3, 4, 5, 6]); if ((V / 1000) % k) return null;
      const tk = pick(['fish tank', 'water tank', 'water trough', 'storage tank']);
      return Q(`A ${tk} is a cuboid ${l} cm by ${w} cm by ${h} cm.\nWater flows into the empty ${tk} at ${k} litres per minute.\n1 litre = 1000 cm³\nHow many minutes does it take to fill the ${tk}?`,
        [`M1 ${l} × ${w} × ${h} (= ${V} cm³)`, `M1 their ${V} ÷ 1000 (= ${V / 1000} litres)`, `M1 their ${V / 1000} ÷ ${k}`, `A1 ${V / 1000 / k} minutes`], num(V / 1000 / k, V / 1000 / k + ' minutes', { suf: 'minutes' }), { t: 'cub', l: l + ' cm', w: w + ' cm', h: h + ' cm' });
    },
    offers() {
      const P = pick([60, 80, 90, 120, 150]), p = pick([20, 25, 30, 35]), A = cl(P * (100 - p) / 100), Q2 = cl(P + pick([-6, 6, 9, -9, 12])), B = cl(Q2 * 2 / 3); if (A === B || Q2 % 3) return null; /* Shop B's price must split into thirds exactly */
      const ob = pick(['coat', 'jacket', 'pair of trainers', 'bike helmet', 'watch', 'school bag']);
      return Q(`The same ${ob} is sold in two shops.\nShop A: £${P}, with ${p}% off.\nShop B: £${n(Q2)}, with 1/3 off.\nWhich shop is cheaper? You must show your working.`,
        [`M1 ${P} × ${(100 - p) / 100} (= ${gbp(A)})`, `M1 ${n(Q2)} × 2/3 (= ${gbp(B)})`, `C1 Shop ${A < B ? "A" : "B"}, supported by both prices (a shop named with no working scores 0)`]);
    },
    ratioMoney() {
      const r = [ri(1, 4), ri(2, 5), ri(3, 6)], k = pick([5, 8, 10, 12, 15, 20, 25]), T = r.reduce((a, b) => a + b) * k, who = [name(), name(), name()]; if (r[2] <= r[0] || new Set(who).size < 3) return null;
      const [w0, w1, w2] = who, txt = pick([`${w0}, ${w1} and ${w2} share £${T} in the ratio ${r.join(' : ')}.\nHow much more does ${w2} get than ${w0}?`,
        `${w0}, ${w1} and ${w2} win £${T} in a quiz.\nThey share the prize money in the ratio ${r.join(' : ')}.\nHow much more does ${w2} get than ${w0}?`,
        `${w0}, ${w1} and ${w2} run a stall at a school fair.\nThey make £${T} profit and share it in the ratio ${r.join(' : ')}.\nHow much more does ${w2} get than ${w0}?`,
        `A present costs £${T}.\n${w0}, ${w1} and ${w2} share the cost in the ratio ${r.join(' : ')}.\nHow much more does ${w2} pay than ${w0}?`,
        `A grandmother gives £${T} to her grandchildren ${w0}, ${w1} and ${w2}.\nThe money is shared in the ratio of their ages, ${r.join(' : ')}.\nHow much more does ${w2} get than ${w0}?`,
        `${w0}, ${w1} and ${w2} wash cars for a weekend and earn £${T}.\nThey share the money in the ratio of the hours they worked, ${r.join(' : ')}.\nHow much more does ${w2} get than ${w0}?`]);
      return Q(txt,
        [`M1 ${r.join(' + ')} = ${r.reduce((a, b) => a + b)} parts`, `M1 £${T} ÷ ${r.reduce((a, b) => a + b)} = £${k} per part`, `A1 £${(r[2] - r[0]) * k}`], num((r[2] - r[0]) * k, '£' + (r[2] - r[0]) * k, { pre: '£' }));
    },
    midpoint() {
      const [x1, y1, x2, y2] = [ri(-4, 6), ri(-4, 6), ri(-4, 8), ri(-4, 8)]; if ((x1 + x2) % 2 || (y1 + y2) % 2) return null;
      return Q(`A is (${x1}, ${y1}) and B is (${x2}, ${y2}).\nWork out the coordinates of the midpoint of AB.`, [`B1 (${(x1 + x2) / 2}, ${(y1 + y2) / 2})`], null,
        { t: 'grid', x0: Math.min(-1, x1, x2) - 1, x1: Math.max(1, x1, x2) + 1, y0: Math.min(-1, y1, y2) - 1, y1: Math.max(1, y1, y2) + 1, px: [x1, x2], py: [y1, y2], pl: ['A', 'B'] });
    },
    /* Edexcel-style angle questions worth 2 to 3 marks, reasons marked C1 (13 Dec 2026: the 1-mark Learn questions alone gave about 1 angles mark a paper, real papers about 4) */
    anglesR() {
      const f = ri(0, 3);
      if (f === 0) { const a = 2 * ri(10, 70), b = (180 - a) / 2;
        return Q(`ABC is an isosceles triangle with AB = AC.\nAngle BAC = ${a}°.\nWork out the size of angle ABC.\nGive reasons for your answer.`,
          [`M1 180 − ${a} (= ${180 - a})`, `A1 ${b}°`, 'C1 for both reasons: angles in a triangle add up to 180°, and base angles of an isosceles triangle are equal'], null, { t: 'tri', a: [a, b, b], al: [a + '°', '', ''], eq: 1 }); }
      if (f === 1) { const p = ri(35, 80), q = ri(30, 75); if (p + q > 150) return null;
        return Q(`ABC is a triangle.\nThe side BC is extended to D, so that BCD is a straight line.\nAngle ABC = ${p}° and angle BAC = ${q}°.\nWork out the size of angle ACD.\nGive a reason for each stage of your working.`,
          [`M1 180 − ${p} − ${q} (= ${180 - p - q}, angle ACB)`, `A1 ${p + q}°`, 'C1 for reasons: angles in a triangle add up to 180°, and angles on a straight line add up to 180° (or: the exterior angle of a triangle equals the sum of the two opposite interior angles)'], null, { t: 'tri', a: [q, p, 180 - p - q], al: [q + '°', p + '°', ''], ext: 'D' }); }
      if (f === 2) { const a = ri(35, 145); if (a === 90) return null;
        return Q(`PQ and RS are parallel straight lines.\nA straight line crosses PQ at X and RS at Y.\nP and S are on opposite sides of the line XY.\nAngle PXY = ${a}°.\nWork out the size of angle XYS.\nGive a reason for your answer.`,
          [`B1 ${a}°`, 'C1 alternate angles are equal ("Z angles" scores 0)'], null, { t: 'par', a, al1: a + '°' }); } /* no auto answer on these three: the reasons need the full answer box */
      const x = ri(20, 40), k = 180 - 4 * x;
      return Q(`The sizes of the angles in a triangle are x°, 2x° and (x + ${k})°.\nWork out the value of x.`, [`M1 x + 2x + x + ${k} = 180`, `M1 4x = ${180 - k}`, `A1 ${x}`], num(x), { t: 'tri', a: [2 * x, x + k, x], al: ['2x°', `(x + ${k})°`, 'x°'] });
    },
    polygon() {
      const [s, nm] = pick([[5, 'pentagon'], [6, 'hexagon'], [8, 'octagon'], [9, null], [10, 'decagon'], [12, null]]), e = 360 / s, poly = nm ? 'regular ' + nm : `regular polygon with ${s} sides`;
      if (Math.random() < .5) return Q(`Work out the size of each interior angle of a ${poly}.`, [`M1 360 ÷ ${s} (= ${e}) or (${s} − 2) × 180 (= ${(s - 2) * 180})`, `A1 ${180 - e}°`], num(180 - e, (180 - e) + '°', { suf: '°' }), { t: 'poly', n: s, mark: 1 });
      return Q(`Each exterior angle of a regular polygon is ${e}°.\nWork out the number of sides of the polygon.`, [`M1 360 ÷ ${e}`, `A1 ${s}`], num(s));
    },
    /* ---------- working backwards (17 Dec 2026) ----------
       Runo scored 80/80 on an app Paper 2 but about 65% on the real Edexcel June 2025 Paper 2F. The real paper asks most of its problems
       backwards (the answer is given, find what went in) or joins two topics; the app's generators mostly went forwards in one step.
       Each of these copies the shape of a question on that paper (the comment names it), with new numbers and settings. */
    meanRatio(nc) { /* Q25: mean of list A : mean of list B = 3 : 5, find x in list B (5 marks) */
      if (nc) return null;
      const [p, q] = pick([[3, 5], [2, 3], [4, 5], [3, 4], [5, 8]]), k = ri(Math.ceil(100 / p), Math.floor(300 / p)), mA = p * k, mB = q * k;
      const A = [0, 1, 2].map(() => Math.max(20, ri(mA - 140, mA + 140))); A.push(4 * mA - A[0] - A[1] - A[2]); if (A[3] < 20 || A[3] > mA + 200) return null;
      const B = [0, 1, 2, 3, 4].map(() => Math.max(20, ri(mB - 200, mB + 200))), x = 6 * mB - B.reduce((s, v) => s + v); if (x < 20 || x > mB + 250 || B.includes(x)) return null;
      const at = ri(2, 5), Bs = B.slice(0, at).concat('x', B.slice(at));
      return Q(`Here are two lists of numbers.\nList A:   ${A.join('   ')}\nList B:   ${Bs.join('   ')}\nmean of list A : mean of list B = ${p} : ${q}\nWork out the value of x.`,
        [`P1 mean of list A = ${4 * mA} ÷ 4 (= ${mA})`, `P1 mean of list B = ${mA} ÷ ${p} × ${q} (= ${mB})`, `P1 total of list B = ${mB} × 6 (= ${6 * mB})`, `P1 ${6 * mB} − (${B.join(' + ')})`, `A1 ${x}`], num(x));
    },
    revFrac() { /* Q24: this year is 1/5 less than last year, work out last year (3 marks) */
      const [it, it2, u] = pick([['the total weight of potatoes grown on a farm', 'the total weight of potatoes grown', ' tonnes'], ['the number of visitors to a museum', 'the number of visitors', ''], ['the number of people at a festival', 'the number of people at the festival', ''], ['the amount of rice a shop sold', 'the amount of rice the shop sold', ' kg'], ['the number of cars a garage sold', 'the number of cars the garage sold', '']]);
      const d = pick([3, 4, 5, 8, 10]), more = Math.random() < .35, kk = more ? d + 1 : d - 1, unit = ri(3, 40) * pick([10, 25, 50, 100]), last = d * unit, now = kk * unit, slip = now / d;
      return Q(`This year ${it} is 1/${d} ${more ? 'more' : 'less'} than last year.\nThis year ${it2} is ${now}${u}.\nWork out ${it2} last year.`,
        [`P1 ${more ? '1 + ' : '1 − '}1/${d} = ${kk}/${d}`, `P1 ${now} ÷ ${kk} (= ${unit}), or ${now} ÷ ${kk}/${d}`, `A1 ${last}${u}${Number.isInteger(slip) ? ` (${now} ${more ? '−' : '+'} ${slip} = ${more ? now - slip : now + slip} scores 0: the 1/${d} is of last year, not this year)` : ''}`],
        num(last, last + u, u ? { suf: u.trim() } : {}));
    },
    probAdd() { /* Q15: more counters go in the bag, the new probability is given, how many of one colour went in (4 marks) */
      const [it, c] = pick([['buttons', ['blue', 'green', 'red']], ['counters', ['red', 'yellow', 'green']], ['beads', ['white', 'black', 'pink']], ['sweets', ['orange', 'lemon', 'lime']]]);
      const b = ri(3, 9), g = ri(4, 12), r = ri(2, 8), T = b + g + r, k = ri(6, 16), m = pick([2, 3, 4, 5]), who = name();
      if ((T + k) % m) return null; const nb = (T + k) / m, ab = nb - b, ar = k - ab; if (ab < 1 || ar < 1) return null;
      return Q(`There are ${T} ${it} in a bag.\n${b} are ${c[0]}, ${g} are ${c[1]} and ${r} are ${c[2]}.\n${who} puts ${k} more ${it} in the bag. These ${it} are either ${c[0]} or ${c[2]}.\n${who} takes one ${it.slice(0, -1)} at random from the bag.\nThe probability that it is ${c[0]} is 1/${m}.\nHow many ${c[2]} ${it} did ${who} put in the bag?\nYou must show all your working.`,
        [`P1 new total = ${T} + ${k} = ${T + k}`, `P1 ${c[0]} now = ${T + k} ÷ ${m} = ${nb}`, `P1 ${c[0]} put in = ${nb} − ${b} = ${ab}`, `A1 ${ar}`], num(ar));
    },
    cubeSA() { /* Q18: a cube from its volume to its surface area, or back (3 marks) */
      const s = ri(2, 10), V = s * s * s, A = 6 * s * s, c = pick(['A cube', 'A wooden block is a cube. It', 'A box is in the shape of a cube. It', 'A large dice is a cube. It', 'A cube of cheese']);
      return Math.random() < .6 ? Q(`${c} has a volume of ${V} cm³.\nWork out the surface area of the cube.`, [`P1 ∛${V} = ${s} (cm)`, `P1 ${s} × ${s} × 6, or ${s * s} × 6`, `A1 ${A} cm²`], num(A, A + ' cm²', { suf: 'cm²' }))
        : Q(`The total surface area of a cube is ${A} cm².\nWork out the volume of the cube.`, [`P1 ${A} ÷ 6 = ${s * s}`, `P1 √${s * s} = ${s} (cm)`, `A1 ${V} cm³`], num(V, V + ' cm³', { suf: 'cm³' }));
    },
    densityCount(nc) { /* Q27: density to mass, kg to g, the greatest whole number that fits (3 marks) */
      if (nc) return null;
      const [mat, d, obj] = pick([['steel', 8, 'rods'], ['aluminium', 2.7, 'bars'], ['copper', 9, 'pipes'], ['oak', 0.75, 'beams'], ['concrete', 2.4, 'blocks']]), V = pick([600, 800, 1200, 1500, 2000, 2500]), M = pick([150, 200, 250, 300, 400, 500]), veh = pick(['trolley', 'lift', 'small van']);
      const g1 = cl(d * V), c = Math.floor(M * 1000 / g1 + 1e-9), exact = cl(M * 1000 / g1) === c; if (c < 3 || c > 150) return null;
      return Q(`Some ${obj} are made from ${mat}.\nThe ${mat} has a density of ${n(d)} g/cm³.\nEach of the ${obj} has a volume of ${V} cm³.\nThe greatest mass the ${veh} can carry is ${M} kg.\nWork out the greatest number of ${obj} the ${veh} can carry.`,
        [`P1 ${n(d)} × ${V} = ${n(g1)} g for one`, `P1 ${M} kg = ${M * 1000} g, then ${M * 1000} ÷ ${n(g1)}${exact ? '' : ` (= ${(M * 1000 / g1).toFixed(2)}…)`}`, `A1 ${c}${exact ? '' : ' (rounded down: part of one does not count)'}`], num(c));
    },
    fibAlg(nc) { /* Q29: a Fibonacci sequence written with a, find a from a later term (3 marks) */
      if (Math.random() < .45) { /* the other real form: one starting number given, the second is a letter */
        const p = ri(2, 9), a = nc ? ri(2, 12) : ri(3, 25), T = [[1, 0], [0, 1], [1, 1], [1, 2], [2, 3], [3, 5]], w = pick([3, 4, 5]), [cp, ca] = T[w], v = cp * p + ca * a;
        const ex = (cp2, ca2) => [cp2 ? n(cp2 * p) : '', ca2 ? (ca2 === 1 ? 'a' : ca2 + 'a') : ''].filter(Boolean).join(' + ');
        return Q(`The rule for a Fibonacci sequence is: add the two previous terms to get the next term.\nThe first two terms are ${p} and a.\nThe ${w + 1}th term is ${v}.\nWork out the value of a.`,
          [`P1 terms ${T.slice(2, w + 1).map(t => ex(t[0], t[1])).join(', ')}`, `P1 ${ex(cp, ca)} = ${v}`, `A1 a = ${a}`], num(a, 'a = ' + a)); }
      const k = ri(2, 4), a = nc ? ri(2, 12) : ri(3, 30), t = [1, k, k + 1, 2 * k + 1, 3 * k + 2, 5 * k + 3], w = pick([4, 5]), v = t[w] * a, tm = x => (x === 1 ? '' : x) + 'a';
      return Q(`The first three terms of a Fibonacci sequence are\n${tm(1)}     ${tm(k)}     ${tm(k + 1)}\nThe ${w + 1}th term of this sequence is ${v}.\nWork out the value of a.`,
        [`P1 4th term ${tm(t[3])}${w === 5 ? `, 5th term ${tm(t[4])}` : ''}`, `P1 ${w + 1}th term ${tm(t[w])} = ${v}`, `A1 a = ${a}`], num(a, 'a = ' + a));
    },
    pctRatio() { /* Q10: a percentage or fraction of a group written as a ratio in its simplest form (2 marks) */
      const [say, A, B] = pick([[p => `${p} of the cars a garage sold last year were electric cars.`, 'electric cars', 'non-electric cars'], [p => `${p} of the students in a year group walk to school.`, 'students who walk to school', 'students who do not'],
        [p => `${p} of the people at a concert are adults.\nThe rest are children.`, 'adults', 'children'], [p => `${p} of the books in a library are fiction.\nThe rest are non-fiction.`, 'fiction books', 'non-fiction books']]);
      let u, w, first;
      if (Math.random() < .55) { const p = pick([10, 20, 25, 30, 35, 40, 45, 60, 75, 80]), g = gcd(p, 100); u = p / g; w = (100 - p) / g; first = [say(p + '%'), `M1 ${p} : ${100 - p}`, ` (${u} : ${100 / g} compares with the whole group and scores 0)`]; }
      else { const d = pick([3, 4, 5, 7, 8, 9]), t = ri(1, d - 1); if (gcd(t, d) > 1) return null; u = t; w = d - t; first = [say(t + '/' + d), `M1 the rest are ${w}/${d}`, ` (${u} : ${d} compares with the whole group and scores 0)`]; }
      return Q(`${first[0]}\nWrite down the ratio of the number of ${A} to the number of ${B}.\nGive your ratio in its simplest form.`, [first[1], `A1 ${u} : ${w}${first[2]}`], { kind: 'ratio', parts: [u, w], v: cl(u / w), show: `${u} : ${w}` });
    },
    formulaRev() { /* Q7: a rule in words used backwards (2 or 3 marks) */
      const who = name();
      if (Math.random() < .5) { const [it, rate] = pick([['floorboards', ri(12, 60)], ['tiles', ri(2, 9)], ['fence panels', ri(25, 70)], ['bags of compost', ri(4, 12)]]), k = ri(3, 15), C = rate * k;
        return Q(`Here is a rule to work out the cost of buying ${it}.\nCost = £${rate} × number of ${it}\n${who} buys some ${it}.\nThe cost is £${C}.\nWork out the number of ${it} ${who} buys.`, [`M1 ${C} ÷ ${rate}`, `A1 ${k}`], num(k)); }
      const [it, unit, f, r] = pick([['hiring a bike', 'hours', ri(3, 10), ri(2, 6)], ['hiring a carpet cleaner', 'days', ri(10, 25), ri(4, 9)], ['a taxi journey', 'miles', ri(2, 5), ri(2, 3)]]), h = ri(2, 12), C = f + r * h;
      return Q(`Here is a rule to work out the cost, in pounds, of ${it}.\nCost = ${f} + ${r} × number of ${unit}\n${who} pays £${C}.\nWork out the number of ${unit}.`, [`M1 ${C} − ${f} (= ${C - f})`, `M1 ${C - f} ÷ ${r}`, `A1 ${h}`], num(h));
    },
    timeShow() { /* Q11(a): show that a total time is less than a number of hours (2 marks, no answer to type) */
      const who = name(), [act, more] = pick([['drives', 'drives'], ['walks', 'walks'], ['revises', 'revises'], ['cycles', 'cycles']]), a = pick([95, 105, 125, 135, 150, 165]), b = pick([55, 65, 75, 85, 95]), T = a + b, H = Math.floor(T / 60) + 1; if (T % 60 === 0) return null;
      const slip = a >= 100 && a % 100 < 60 ? ` (${a} minutes is not ${Math.floor(a / 100)} hour${a < 200 ? '' : 's'} ${a % 100} minutes: that slip scores 0)` : '';
      return Q(`${who} ${act} for ${a} minutes.\n${who} stops for a rest.\n${who} then ${more} for a further ${b} minutes.\nShow that ${who} ${act.replace(/s$/, '')}s for less than ${H} hours in total.`,
        [`M1 ${a} + ${b} = ${T} minutes, or ${H} × 60 = ${H * 60} minutes`, `C1 ${T} minutes = ${Math.floor(T / 60)} hour${T < 120 ? '' : 's'} ${T % 60} minutes, less than ${H} hours (or ${T} < ${H * 60})${slip}`]);
    },
    sumSame() { /* Q6: numbers with a given total, one given, the rest the same (3 marks) */
      const k = ri(3, 5), one = ri(5, 40), each = ri(6, 40), T = one + (k - 1) * each, w = ['', '', 'two', 'three', 'four'][k - 1];
      return Q(`${['', '', '', 'Three', 'Four', 'Five'][k]} numbers add up to ${T}.\nOne of the numbers is ${one}.\nThe other ${w} numbers are each the same number.\nWork out the value of each of the other ${w} numbers.`, [`P1 ${T} − ${one} = ${T - one}`, `P1 ${T - one} ÷ ${k - 1}`, `A1 ${each}`], num(each));
    },
    /* ---------- explain the mistake (17 Dec 2026) ----------
       About one a real 1MA1F paper ("Kevin's answer is wrong. What mistake has Kevin made?"), marked C1 for naming the mistake.
       Each shows a worked attempt with one common slip; none is auto-marked. */
    mistakeFrac() {
      const who = name();
      if (Math.random() < .5) { const b = pick([3, 4, 5, 6]), d = pick([5, 7, 8, 9]), a = ri(1, b - 1), c = ri(1, d - 1); if (b === d || gcd(a, b) > 1 || gcd(c, d) > 1) return null;
        const N = a * d + c * b, D = b * d, g = gcd(N, D);
        return Q(`${who} works out ${a}/${b} + ${c}/${d}\nHere is ${who}'s working.\n${a}/${b} + ${c}/${d} = ${a + c}/${b + d}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 added the denominators (and the numerators): the fractions need a common denominator first, eg ${a * d}/${D} + ${c * b}/${D} = ${N / g}/${D / g}`]); }
      const w = ri(2, 4), d = pick([3, 4, 5, 7]), t = ri(1, d - 1), k = pick([2, 3]); if (gcd(t, d) > 1) return null;
      const wn = w * t, g = gcd(wn, d * k);
      return Q(`${who} works out ${w} ${t}/${d} × 1/${k}\nHere is ${who}'s working.\n${w} ${t}/${d} × 1/${k} = ${wn}/${d} × 1/${k} = ${wn}/${d * k}${g > 1 ? ` = ${d * k === g ? wn / g : wn / g + '/' + d * k / g}` : ''}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`,
        [`C1 ${w} ${t}/${d} is ${w * d + t}/${d}, not ${wn}/${d} (${who} multiplied the whole number by the numerator)`]);
    },
    mistakeAlg() {
      const who = name(), f = ri(0, 2), v = pick(['n', 'y', 'm', 'p']);
      if (f === 0) return Q(`${who} is asked to simplify ${v} × ${v} × ${v}\n${who} writes ${v} × ${v} × ${v} = 3${v}\n${who} is wrong.\nWhat mistake has ${who} made?`, [`C1 ${v} × ${v} × ${v} = ${v}³; 3${v} means ${v} + ${v} + ${v} (${who} added instead of multiplying)`]);
      if (f === 1) { const k = ri(2, 7), m = ri(2, 9); if (k === m) return null;
        return Q(`${who} expands ${k}(${v} + ${m})\n${who} writes ${k}(${v} + ${m}) = ${k}${v} + ${m}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} did not multiply the ${m} by ${k}: it should be ${k}${v} + ${k * m}`]); }
      const a = ri(2, 6), x = ri(2, 9), b = ri(3, 12), c = a * x + b; if ((c + b) % a) return null; /* the wrong working ends on a whole number, as a student would write it on Paper 1 */
      return Q(`${who} solves ${a}x + ${b} = ${c}\nHere is ${who}'s working.\n${a}x = ${c} + ${b}\n${a}x = ${c + b}\nx = ${n(cl((c + b) / a))}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} added ${b} instead of subtracting it: ${a}x = ${c} − ${b} = ${c - b}, so x = ${x}`]);
    },
    mistakeMean() {
      const who = name(), f = ri(0, 2);
      if (f === 0) { const xs = Array.from({ length: 7 }, () => ri(2, 30)), srt = xs.slice().sort((p, q) => p - q); if (xs[3] === srt[3]) return null;
        return Q(`Here are seven numbers.\n${xs.join('   ')}\n${who} says, “The median is ${xs[3]} because it is the middle number.”\n${who} is wrong.\nExplain why.`, [`C1 the numbers must be put in order first: the median is ${srt[3]}`]); }
      if (f === 1) { const xs = Array.from({ length: 5 }, () => ri(3, 25)), s = xs.reduce((p, q) => p + q); if (s % 4) return null;
        return Q(`${who} works out the mean of these numbers.\n${xs.join('   ')}\nHere is ${who}'s working.\n${xs.join(' + ')} = ${s}\n${s} ÷ 4 = ${s / 4}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} divided by 4, but there are 5 numbers: ${s} ÷ 5 = ${n(s / 5)}`]); }
      const xs = Array.from({ length: 6 }, () => ri(4, 40)), mx = Math.max(...xs), mn = Math.min(...xs);
      return Q(`Here are six numbers.\n${xs.join('   ')}\n${who} says, “The range is ${mx} because that is the biggest number.”\n${who} is wrong.\nExplain why.`, [`C1 the range is the biggest number take away the smallest: ${mx} − ${mn} = ${mx - mn}`]);
    },
    mistakeRatio() {
      const who = name();
      if (Math.random() < .5) { const k = pick([2, 3, 4]), T = k * (k + 1) * ri(3, 12), it = pick(['counters', 'beads', 'sweets']), [c1, c2] = pick([['red', 'blue'], ['green', 'yellow'], ['black', 'white']]);
        return Q(`There are ${T} ${it} in a bag.\nThe ${it} are only ${c1} or ${c2}.\nnumber of ${c1} ${it} : number of ${c2} ${it} = 1 : ${k}\n${who} works out the number of ${c1} ${it}.\n${who} writes ${T} ÷ ${k} = ${T / k}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} divided by ${k}, but there are 1 + ${k} = ${k + 1} parts: ${T} ÷ ${k + 1} = ${T / (k + 1)}`]); }
      const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [2, 7]]), L = [a, b, a + b].reduce((p, q) => p * q / gcd(p, q)), T = L * ri(1, 4), w = [name(), name()]; if (w[0] === w[1] || w.includes(who)) return null;
      return Q(`${w[0]} and ${w[1]} share £${T} in the ratio ${a} : ${b}\n${who} works out how much each of them gets.\n${w[0]} gets £${T} ÷ ${a} = £${T / a}\n${w[1]} gets £${T} ÷ ${b} = £${T / b}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`,
        [`C1 ${who} divided by each number in the ratio; divide by ${a} + ${b} = ${a + b} parts first: £${T} ÷ ${a + b} = £${T / (a + b)} a part, so £${a * T / (a + b)} and £${b * T / (a + b)} (the two amounts must add up to £${T})`]);
    },
    mistakePct() {
      const who = name(), f = ri(0, 2);
      if (f === 0) { const P = pick([40, 60, 80, 120, 150, 240]), r = pick([10, 15, 20, 25, 30]), inc = cl(P * r / 100);
        return Q(`The price of a bike is £${P}.\nThe price goes up by ${r}%.\n${who} works out the new price.\n${who} writes ${r}% of ${P} = ${P} × ${r} ÷ 100 = ${n(inc)}, so the new price is ${Number.isInteger(inc) ? '£' + inc : gbp(inc)}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} only found the increase: it must be added to £${P}, so the new price is ${gbp(P + inc)}`]); }
      if (f === 1) { const old = pick([40, 50, 60, 80, 100, 120, 200]), r = pick([10, 20, 25]), nw = cl(old * (100 - r) / 100), d = old - nw, wr = d / nw * 100;
        return Q(`The price of a game falls from £${old} to ${Number.isInteger(nw) ? '£' + nw : gbp(nw)}.\n${who} works out the percentage decrease.\n${who} writes ${n(d)} ÷ ${n(nw)} × 100 = ${Number.isInteger(wr) ? wr : wr.toFixed(1)}%\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} divided by the new price; divide by the original price: ${n(d)} ÷ ${old} × 100 = ${r}%`]); }
      const r = pick([10, 20, 25, 50]), O = pick([20, 40, 60, 80, 120]), N = cl(O * (1 + r / 100)), wr = cl(N * (1 - r / 100));
      return Q(`After a ${r}% increase, the price of a coat is £${n(N)}.\n${who} works out the price before the increase.\n${who} writes ${r}% of ${n(N)} = ${n(cl(N * r / 100))}, and ${n(N)} − ${n(cl(N * r / 100))} = ${gbp(wr)}\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`,
        [`C1 ${who} took ${r}% of the new price; £${n(N)} is ${100 + r}% of the old price, so it was £${n(N)} ÷ ${n(1 + r / 100)} = £${O}`]);
    },
    mistakeArea() {
      const who = name(), f = ri(0, 2);
      if (f === 0) { const L = ri(4, 12), W = ri(2, L - 1);
        return Q(`A rectangle is ${L} cm long and ${W} cm wide.\n${who} works out its area.\n${who} writes ${L} × ${W} × ${L} × ${W} = ${L * W * L * W} cm²\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} multiplied all four sides; the area is length × width = ${L} × ${W} = ${L * W} cm²`], null, { t: 'pg', p: [0, 0, L, 0, L, W, 0, W], s: [L + ' cm', W + ' cm'] }); }
      if (f === 1) { const bb = ri(4, 14), h = ri(3, 12);
        return Q(`A triangle has a base of ${bb} cm and a perpendicular height of ${h} cm.\n${who} works out its area.\n${who} writes ${bb} × ${h} = ${bb * h} cm²\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} did not halve it: area = ½ × ${bb} × ${h} = ${n(bb * h / 2)} cm²`]); }
      const dm = pick([6, 8, 10, 12, 14, 20]);
      return Q(`A circle has a diameter of ${dm} cm.\n${who} works out its area.\n${who} writes π × ${dm}² = ${dm * dm}π cm²\n${who}'s answer is wrong.\nWhat mistake has ${who} made?`, [`C1 ${who} used the diameter instead of the radius: the radius is ${dm / 2} cm, so the area is π × ${dm / 2}² = ${dm * dm / 4}π cm²`]);
    },
    /* 20 Dec 2026 (batch 2, Runo's Q26): "show that" from two shapes with equal surface areas or areas. Marked from the working, so no answer to type */
    showShape() {
      if (Math.random() < .55) { const r = pick([3, 6]), k = 2 * r * r / 3;
        return Q(`A cube has edges of length x cm. A sphere has radius ${r} cm.\nSurface area of a sphere = 4πr²\nThe surface area of the cube is equal to the surface area of the sphere.\nShow that x = √(kπ), where k is an integer.`,
          ['M1 surface area of the cube = 6x²', `M1 surface area of the sphere = 4 × π × ${r}² (= ${4 * r * r}π)`, `M1 6x² = ${4 * r * r}π, so x² = ${k}π`, `A1 x = √(${k}π), with k = ${k}, from full working`], null, null, PIC.pair2('cube-sph', { r })); }
      const r = ri(2, 9);
      return Q(`A square has sides of length x cm. A circle has radius ${r} cm.\nThe area of the square is equal to the area of the circle.\nShow that x = ${r}√π`,
        ['M1 area of the square = x²', `M1 area of the circle = π × ${r}² (= ${r * r}π)`, `A1 x² = ${r * r}π, so x = √(${r * r}π) = √${r * r} × √π = ${r}√π, from full working`], null, null, PIC.pair2('sq-circ', { r }));
    },
  };

  /* Families: heading, marks per Paper 1 (non-calculator), marks per Paper 2/3 (calculator), place on the paper (0 = start, 2 = end), sources.
     Rates are total marks ÷ papers from the 45 real Edexcel 1MA1F papers (15 Paper 1s, 30 Paper 2/3s). Rows the keyword tags barely found
     (trigonometry, expected outcomes, reverse percentages, negatives) have a small floor so they still turn up. 'L:' sources are Learn topics. */
  const FAM_F = [
    ['Money', 4.0, 4.3, 0.73, ['money', 'group']], ['Number', 6.3, 2.9, 0.99, ['arith', 'L:bidmas']], ['Percentages', 4.4, 4.1, 1.07, ['L:pct-of', 'L:pct-incdec', 'L:pct-change', 'offers', 'offers', 'mistakePct']],
    ['Averages', 4.0, 4.3, 1.25, ['L:averages', 'meanTable', 'meanTable', 'meanMissing', 'meanRatio', 'mistakeMean']], ['Probability', 3.7, 3.2, 1.12, ['L:prob', 'probTable', 'probTable', 'probAdd']], ['Measures', 2.0, 2.1, 0.81, ['units']],
    ['Algebra', 2.7, 2.9, 1.40, ['L:solve-1', 'L:solve-2']], ['Area', 2.5, 3.2, 1.32, ['L:area', 'lshape', 'carpet', 'carpet', 'mistakeArea']], ['Ratio', 5.3, 3.3, 1.32, ['L:ratio-share', 'L:ratio-simp', 'ratioDiff', 'ratioMoney', 'ratioDiff', 'ratioMoney', 'pctRatio', 'mistakeRatio']],
    ['Fractions', 1.8, 1.1, 0.81, ['L:frac-of', 'L:frac-add', 'L:frac-mul', 'revFrac', 'mistakeFrac']], ['Algebra', 2.1, 3.3, 1.07, ['simplify', 'L:expand', 'L:h-fact', 'mistakeAlg']], ['Angles', 3.4, 3.2, 1.20, ['L:angles', 'anglesR']],
    ['Sequences', 1.1, 1.7, 1.06, ['L:nth-term', 'seqIn', 'fibAlg']], ['Speed, distance, time', 1.8, 2.6, 1.51, ['L:sdt', 'density', 'densityCount']], ['Volume', 1.1, 1.4, 1.15, ['volume', 'fill', 'cubeSA']],
    ['Circles', 1.0, 1.3, 1.57, ['circleNC', 'sector', 'L:circles', 'semiPerim']], ['Statistics', 2.9, 1.5, 0.75, ['charts']], ['Shapes', 0.3, 0.8, 0.76, ['shapes']], ['Algebra', 1.7, 1.1, 0.99, ['L:substitute', 'formulaRev']],
    ['Scale and bearings', 0.3, 1.2, 0.92, ['scale']], ['Proportion', 1.5, 0.6, 1.12, ['recipe']], ['Inequalities', 0.5, 1.0, 1.48, ['ineq']], ['Probability', 0.3, 0.5, 1.71, ['twoEvents']],
    ['Number', 2.1, 2.4, 0.92, ['factors']], ['Transformations', 0.9, 0.4, 1.53, ['transform']], ['Number', 0.7, 0.4, 0.30, ['order']], ['Rounding', 1.5, 1.5, 1.18, ['L:rounding']],
    ['Number', 0.2, 0.4, 0.31, ['placeval']], ['Proportion', 0.5, 0.7, 0.83, ['bestbuy']], ['Graphs', 1.5, 1.8, 1.46, ['table']], ['Measures', 0.7, 1.9, 0.77, ['time', 'timeShow']], ['Statistics', 0.3, 0.4, 1.01, ['pie']],
    ['Trigonometry', 0.1, 0.8, 1.88, ['trigExact', 'L:h-trig', 'trigSide']], ['Probability', 0.2, 0.3, 1.89, ['expected']], ['Indices', 2.0, 0.9, 1.05, ['powers']], ['Probability', 1.3, 1.5, 1.30, ['venn']],
    ['Graphs', 0.4, 0.2, 1.92, ['gradient']], ['Standard form', 0.8, 1.2, 1.68, ['L:std-form', 'stdCtx']], ['Statistics', 0.5, 0.5, 1.48, ['scatter']], ['Graphs', 0.4, 1.1, 1.29, ['exchange']],
    ['Similar shapes', 0.1, 0.4, 1.67, ['similar', 'similarP']], ['Percentages', 0.2, 0.3, 1.6, ['L:h-revpct']], ['Number', 0.2, 0.2, 0.22, ['L:negatives']], ['Pythagoras', 0.3, 0.5, 1.83, ['L:pythag', 'pythagP']],
    ['Graphs', 0.3, 0.1, 0.71, ['midpoint']], ['Angles', 0.7, 0.2, 1.90, ['polygon', 'L:angles']], ['Indices', 0.5, 0.1, 1.44, ['L:h-ind']], ['Compound interest', 0, 1.0, 1.59, ['L:compound', 'interestCmp']],
    /* 20 Dec 2026, Runo: "make sure they align with the probabilities ... from analysing the edexcel papers in my ppp folder". The 13 types
       below were counted by hand-checked keyword search in the 45 real 1MA1F papers (repo/.sim/pdf/edx, read with read.html), marks of the
       matching part only, ÷ 15 Paper 1s or 30 Papers 2/3; place = mean position on the paper (0 = first question, 2 = last). Counts: error
       intervals 10 questions, estimates by rounding 9 (all Paper 1), number machines 6, changing the subject 11, frequency trees and two-way
       tables 14, listing outcomes 8, pressure 5, column vectors 5, simultaneous equations 7 (algebraic), solving quadratics 3, inverse
       proportion 1, show-that from shapes 6, expanding single brackets 3 and double brackets 5. A show-that on algebra alone (no shape) never appears, so there is none.
       shortcut: real counting questions ask you to list the outcomes; the counting topic also multiplies (3 starters × 4 mains), which is rarer. */
    /* The last item of each row below is the real rate [Paper 1, Paper 2/3]. The fill rates before it are set so built papers come out at
       those real rates: the fill favours types with long parts (papers need half their marks in 3+ mark parts) and gives every type a
       small floor, so rare 3- and 4-mark types (simultaneous equations, quadratics, show that) overshoot unless entered lower. Checked on
       180 built papers, 20 Dec 2026. Spooky questions (check.js) weight by the real rates. */
    ['Error intervals', 0.13, 0.6, 1.75, ['L:err-int'], [0.13, 0.6]], ['Estimation', 2.3, 0, 1.4, ['L:estimate'], [1.73, 0]], ['Algebra', 1.0, 0.2, 0.8, ['L:fn-machine'], [1.0, 0.2]],
    ['Algebra', 0.26, 0.53, 1.6, ['L:rearrange'], [0.4, 0.53]], ['Probability', 1.0, 1.0, 1.0, ['L:freq-tree'], [1.0, 1.0]], ['Number', 0.13, 0.47, 0.6, ['L:counting'], [0.13, 0.47]],
    ['Speed, distance, time', 0.4, 0.2, 1.85, ['L:pressure'], [0.53, 0.2]], ['Simultaneous equations', 0.06, 0.3, 1.9, ['L:h-sim'], [0.2, 0.6]], ['Quadratics', 0.06, 0.07, 1.95, ['L:h-quad'], [0.2, 0.2]],
    ['Vectors', 0.2, 0.17, 1.9, ['L:vectors'], [0.27, 0.23]], ['Proportion', 0, 0.01, 1.2, ['L:inv-prop'], [0, 0.1]], ['Area', 0.3, 0.07, 1.85, ['showShape', 'L:shape-eq'], [1.0, 0.2]],
    ['Algebra', 0, 0.13, 1.6, ['L:expand-simp'], [0, 0.2]], ['Algebra', 0.13, 0.18, 1.75, ['L:h-dbl'], [0.13, 0.27]]];
  const POS_F = {}; for (const f of FAM_F) POS_F[f[0]] = POS_F[f[0]] == null ? f[3] : Math.min(POS_F[f[0]], f[3]);
  /* Higher (11.14.0): no catalogue of real Higher papers yet, so family rates are set so each strand gets its share of AQA 8300 Higher's
     published weighting (Number 15%, Algebra 30%, Ratio 20%, Geometry 20%, Probability and statistics 15%), using the Higher bank topics.
     shortcut: weights follow the specification, not real Higher papers; re-rate from a real-paper catalogue like the Foundation one when there is one. */
  const FAM_H = [
    ['Indices', 2.5, 1, .9, ['L:h-ind', 'L:h-fracind', 'powers']], ['Surds', 2.5, .5, 1.5, ['L:h-surd', 'L:h-rat']], ['Standard form', 1.5, 1, .8, ['L:std-form']],
    ['Recurring decimals', 1.2, 0, 1.6, ['L:h-recur']], ['Bounds', .5, 2, 1.5, ['L:h-bounds']], ['Fractions', 2, .5, .4, ['L:frac-add', 'L:frac-mul']], ['Number', 1.8, 1, .3, ['factors', 'arith']],
    ['Algebra', 3, 2, .5, ['L:h-dbl', 'L:h-fact', 'L:expand', 'L:h-expand3']], ['Equations', 2, 2, .6, ['L:solve-2', 'L:h-sim']], ['Quadratics', 3, 3.5, 1.2, ['L:h-quad', 'L:h-qform', 'L:h-fact2', 'L:h-ctsq']],
    ['Simultaneous equations', 1, 1.5, 1.7, ['L:h-simq']], ['Algebraic fractions', 1.5, 1, 1.6, ['L:h-algfrac']], ['Inequalities', 1, 1.5, 1.2, ['ineq', 'L:h-qineq']],
    ['Sequences', 1.5, 1.5, .8, ['seqIn', 'L:nth-term', 'L:h-qseq']], ['Functions', 1.5, 1, 1.5, ['L:h-func']], ['Graphs', 2, 2, 1.1, ['gradient', 'L:h-perp', 'L:h-transf', 'L:h-circle']],
    ['Iteration', 0, 1.5, 1.8, ['L:h-iter']], ['Algebra', 1.5, 1.5, .4, ['L:substitute', 'simplify']],
    ['Percentages', 1, 2.5, .5, ['L:pct-change', 'L:h-revpct', 'offers']], ['Compound interest', 0, 1.5, 1.2, ['L:compound']], ['Proportion', 2, 1.5, 1.3, ['L:h-prop', 'bestbuy', 'recipe']],
    ['Ratio', 2.5, 2, .8, ['L:ratio-share', 'ratioDiff', 'ratioMoney']], ['Speed, distance, time', 1, 2, 1.1, ['L:sdt', 'density']], ['Similar shapes', 1.5, 1.5, 1.4, ['similar', 'L:h-simsh']],
    ['Trigonometry', 1, 2, 1.3, ['trigExact', 'L:h-trig']], ['Sine and cosine rules', 0, 3, 1.8, ['L:h-sine', 'L:h-cosine', 'L:h-areasin']], ['Trigonometry', 0, 1, 1.9, ['L:h-3d']],
    ['Pythagoras', 1, 1, 1, ['L:pythag']], ['Circles', 2, 2, 1.2, ['circleNC', 'sector', 'L:circles']], ['Angles', 2, 1, .7, ['L:angles']], ['Volume', 1.5, 1.5, 1.1, ['volume']], ['Transformations', 1, .5, .9, ['transform']],
    ['Probability', 2, 1.5, 1, ['twoEvents', 'venn', 'L:h-cond']], ['Probability', .5, 1, 1.6, ['expected']], ['Statistics', 1, 1.5, 1, ['meanTable', 'scatter']], ['Histograms', 1, 2, 1.5, ['L:h-histo']], ['Averages', 1, 1, .4, ['L:averages']]];
  const POS_H = {}; for (const f of FAM_H) POS_H[f[0]] = POS_H[f[0]] == null ? f[3] : Math.min(POS_H[f[0]], f[3]);

  /* ---------- variety across papers (14 Dec 2026, Runo: "the same kinds of question keep coming back with only the numbers or names changed") ----------
     Before this, the "already seen" list (S.pused) only knew the exact wording of bank questions: these generators never used it, so the same
     setting (coat in two shops, sweets in a ratio, BMI) came back on most papers. Now each paper records, in the same list,
     the source used ('src:...') and the setting with numbers and names taken out ('sc:...'), and picks the least recent one it can,
     inside the same family (so the real-paper mix of marks per topic does not change). */
  const NAMES_RE = /\b(Amira|Ben|Chloe|Dev|Ella|Femi|Grace|Hassan|Isla|Jack|Kai|Leah|Maya|Noah|Priya|Sam|Tom|Zara|Ali|Bea|Ava|Cal)\b/g;
  const SCN = s => 'sc:' + String(s).replace(NAMES_RE, 'N').replace(/£?−?\d[\d,]*(\.\d+)?/g, '#').replace(/\s+/g, ' ').trim().slice(0, 48);
  let REC = null; /* recency of each key in the used list when the paper started: 0 never seen (or oldest) up to 1 the newest */
  const recOf = (used, key) => { if (!REC || REC.u !== used) { const a = [...used]; REC = { u: used, m: new Map(a.map((x, i) => [x, (i + 1) / a.length])) }; } return REC.m.get(key) || 0; };
  const touch = (used, key) => { used.delete(key); used.add(key); };
  /* the least recently seen of a few tries: gen() returns a question or null, sc() its setting text */
  const freshest = (used, gen, tries = 6) => { let best = null, br = 2; for (let t = 0; t < tries; t++) { const g = gen(); if (!g) continue; const r = recOf(used, SCN(g.q)); if (r < br) { best = g; br = r; } if (r === 0) break; } return best; };
  /* mental-arithmetic drills ("Work out 3 + 4 × 5", "Work out −3 × 5") that real calculator papers 2F/3F do not ask: Paper 1 only */
  const MENTAL = new Set(['bidmas', 'negatives']);
  /* the heading a source belongs to, for the last 1-2 mark part (before 14 Dec 2026 it took the heading being filled: "Circles: Round 87.68 to 1 d.p.") */
  const HEAD_OF = src => { const f = FAM_F.find(x => x[4].includes(src)); return f ? f[0] : null; };
  /* working a non-calculator paper never asks for (19 Dec 2026, Runo: "that question is never gonna come up in non calc"):
     a product of two 3-figure numbers (16.5 × 12.5, 112 × 15.625), or a long number divided by a decimal (£167.20 ÷ 1.1).
     30 ÷ 1.75 stays: real papers expect counting up in £1.75s. */
  const ncHard = t => { if (/estimate/i.test(t)) return false; /* "estimate 86.6 × 4.87" is a non-calculator question */ const sf = s => s.replace(/^0\.0*/, '').replace('.', '').replace(/0+$/, '').length;
    for (const [, a, op, b] of t.matchAll(/(\d+(?:\.\d+)?)\s*([×÷])\s*(\d+(?:\.\d+)?)/g)) {
      if (op === '×' ? sf(a) >= 3 && sf(b) >= 3 : /\./.test(b) && sf(b) >= 2 && sf(a) >= 4) return true; }
    return false; };
  /* one part from a family source; null if it does not fit what is left */
  function make1(src, nc, left, used, hi) {
    if (src.startsWith('L:')) {
      const id = src.slice(2); if (!LEARN.TOPIC[id] || (nc && NEEDS_CALC.test(LEARN.name(id))) || (nc === false && MENTAL.has(id))) return null;
      let best = null, br = 2;
      for (let t = 0, ok = 0; t < 20 && ok < 4; t++) { const c = LEARN.gen(id, nc && NC_LEVEL1.has(id) ? 1 : hi && LEARN.LEVELLED.has(id) ? ri(2, 3) : undefined); if (!c || !PPP_KINDS.includes(c.kind) || c.kind === 'mcq' || (nc && (/…|d\.p\.|s\.f\./.test(c.q + arr(c.steps).join(' ')) || ncHard(c.q + ' ' + arr(c.steps).join(' ')))) || PPP_SEEN.has(c.q) || used.has(qSig(c))) continue;
        const bq = pppBankQ(c, 'maths', left); if (!bq || qMax(bq) > left) continue; ok++; const r = recOf(used, SCN(c.q)); if (r < br) { best = [c, bq]; br = r; } if (!r) break; }
      if (!best) return null;
      used.add(qSig(best[0])); touch(used, SCN(best[0].q)); PPP_SEEN.add(best[0].q); return best[1];
    }
    /* Edexcel marks the steps of a word problem as P1 (process) rather than M1 (P1 and M1 are about equally common in 1MA1F mark schemes) */
    const PROCESS = new Set(['money', 'group', 'recipe', 'bestbuy', 'ratioDiff', 'ratioMoney', 'carpet', 'fill', 'offers']);
    const minus = s => s.replace(/(^|[\s(,:])-(\d)/g, '$1−$2'); /* typeset minus signs, as on the paper */
    const g = freshest(used, () => { for (let t = 0; t < 6; t++) { const x = G[src](nc); if (x && x.s.length <= left && !PPP_SEEN.has(x.q) && !(nc && ncHard(x.q + ' ' + x.s.join(' ')))) return x; } return null; }, 8);
    if (!g) return null;
    PPP_SEEN.add(g.q); touch(used, SCN(g.q));
    return [null, minus(g.q), g.s.map(minus).map(l => PROCESS.has(src) ? l.replace(/^M1 /, 'P1 ') : l), Object.assign(g.a ? { auto: g.a } : {}, g.fig ? { fig: g.fig } : {}, !g.fig && g.pic ? { pic: g.pic } : {})];
  }
  /* "Is she correct?": one per paper, as on 30 of the 45 Edexcel papers (and 37 of 51 AQA ones). Turns a worked number question into a claim to check. */
  function claim(it) {
    const q = it.q, a = qX(q).auto; if (!a || a.kind !== 'num' || typeof a.v !== 'number' || it.m < 2) return false;
    /* a believable slip: x10, /10, x2 or /2, but never 6.4 marbles from a whole-number answer, or half a penny (19 Dec 2026) */
    const step = a.pre === '£' ? 100 : 1, fits = w => w !== a.v && (a.v <= 0 || w > 0) && (!Number.isInteger(a.v * step) || Number.isInteger(cl(w * step)));
    const slips = [10, 0.1, 2, 0.5].map(k => cl(a.v * k)).filter(fits);
    const who = name(), right = Math.random() < .35, wrong = slips.length ? pick(slips) : cl(a.v + 1), said = right ? a.v : wrong;
    const shown = (a.pre || '') + (a.pre === '£' && !Number.isInteger(said) ? said.toFixed(2) : n(said)) + (a.suf ? ' ' + a.suf : ''); /* £15.20, not £15.2 */
    const lines = q[2].slice(0, it.m - 1).concat(`C1 for the conclusion "${right ? 'Yes' : 'No'}" supported by the correct value ${a.show} ("${right ? 'Yes' : 'No'}" on its own, or a reason with no value, scores 0)`); /* Edexcel: C1 for a conclusion supported by correct figures */
    it.q = [q[0], `${q[1]}\n\n${who} works out the answer and gets ${shown}.\nIs ${who} correct? You must show how you decide.`, lines, Object.assign({ tid: qX(q).tid }, qX(q).fig ? { fig: qX(q).fig } : {}, qX(q).pic ? { pic: qX(q).pic } : {})];
    return true;
  }
  /* average marks a source gives (sampled once, without using up questions), so a paper short of long parts can try long forms first */
  const LONG_SHARE = .48, AVG = {}; /* 48% of marks on real 1MA1F papers are in parts worth 3 or more */
  /* Problems you have to work backwards from a given result, or that join two topics, with no steps given (17 Dec 2026). Counted by hand on
     11 real 1MA1F papers (2023 June 2F/3F, Nov 1F/2F; 2024 June 1F/3F, Nov 2F/3F; 2025 June 1F/2F/3F): 12 to 22 marks a paper, mean 18,
     with June 2025 2F the odd one out at 32. Once a paper holds its share, these types are picked last, so a paper is not loaded with them. */
  const BACK_SRC = new Set(['meanMissing', 'meanRatio', 'probTable', 'probAdd', 'carpet', 'ratioDiff', 'pctRatio', 'revFrac', 'fibAlg', 'densityCount', 'fill', 'cubeSA', 'formulaRev', 'pythagP', 'L:h-revpct']);
  const BACK_PART = { arith: /numbers add up to/, volume: /Work out its height|How many cubes/, anglesR: /x°/, polygon: /exterior angle/ }, BACK_SHARE = .22;
  const isBack = (sn, q) => BACK_SRC.has(sn) || !!(BACK_PART[sn] && BACK_PART[sn].test(q[1]));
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
  function fill(left, nc, items, used, minM = 0, hi = false) {
    const FAM = hi ? FAM_H : FAM_F, POS = hi ? POS_H : POS_F, make = (a, b, c, d) => make1(a, b, c, d, hi);
    const rate = f => nc ? f[1] : f[2], fams = FAM.filter(f => rate(f) > 0 && (!minM || f[4].some(s => avgMarks(s, nc) >= 2.5))), tot = fams.reduce((a, f) => a + rate(f), 0);
    const canLong = f => f[4].some(s => avgMarks(s, nc) >= 2.5);
    const got = new Map(fams.map(f => [f, 0])), out = [], srcDone = new Set();
    for (const it of items) { it.pos = POS[it.q[0]] != null ? POS[it.q[0]] : 1; const f = fams.find(x => x[0] === it.q[0]); if (f) got.set(f, got.get(f) + it.m); } /* written questions already count */
    const total = left + items.reduce((a, it) => a + it.m, 0);
    let long = items.reduce((a, it) => a + (it.m >= 3 ? it.m : 0), 0); /* marks in parts worth 3+ (real papers: half of all marks) */
    let back = 0, wrong = 0; /* marks in working-backwards problems so far (BACK_SRC); explain-the-mistake questions so far (one a paper, 17 Dec 2026: with claim() that makes two, as on real papers) */
    if (!minM && !hi) for (const it of takeSets('maths', 0, left, used)) { const f = fams.find(x => x[0] === it.q[0]); if (f) got.set(f, got.get(f) + it.m); it.b.forEach(sn => srcDone.add(sn)); out.push({ q: it.q, m: it.m, pos: (POS[it.q[0]] != null ? POS[it.q[0]] : 1) + Math.random() * .3 }); left -= it.m; } /* shared-setup questions */
    for (let guard = 0; left > (minM ? minM - 1 : 0) && guard < 400; guard++) {
      /* short of long parts: favour types that have long forms, and try those forms first */
      const short = minM ? true : long < LONG_SHARE * (total - left);
      const need = fams.map(f => guard < 250 && f[4].every(sn => srcDone.has(sn)) ? 0 : (Math.max(0, rate(f) / tot * total - got.get(f)) + .02) * (short && canLong(f) ? 2 : 1)), s = need.reduce((a, b) => a + b);
      let r = Math.random() * s, k = need.findIndex(v => (r -= v) <= 0); if (k < 0) k = need.length - 1;
      /* least recently used source first (14 Dec 2026); when short of long parts, the ones with long forms still come first */
      const ahead = !hi && !minM && back > BACK_SHARE * (total - left);
      const sk = 'src:m' + (nc ? 1 : 2) + ':', lr = sn => recOf(used, sk + sn), f = fams[k], src = [...new Set(shuf(f[4]))].sort((a, b) => (short ? (avgMarks(b, nc) >= 2.5) - (avgMarks(a, nc) >= 2.5) : 0) || (ahead ? BACK_SRC.has(a) - BACK_SRC.has(b) : 0) || lr(a) - lr(b)); let bq = null, spare = null;
      let bs = null, ss = null; for (const sname of src) { if ((srcDone.has(sname) && guard < 250) || (wrong && /^mistake/.test(sname))) continue; const q = make(sname, nc, left, used); if (!q) continue;
        /* Long questions paper (11.18.16): its parts are all 3 or 4 marks, so a question that leaves 1, 2 or 5 marks would leave the paper short
           of its 30 (it often ended on 28 or 29), and one that leaves 8 or 11 needs two more 4-markers, which are scarce; after many tries take it anyway */
        if (minM && guard < 240 && [1, 2, 5, 8, 11].includes(left - qMax(q))) continue; /* stops before 250, where a question type may come a second time */
        if (short && qMax(q) < 3 && left >= 3) { if (!spare) { spare = q; ss = sname; } continue; } bq = q; bs = sname; break; }
      if (!bq && !minM) { bq = spare; bs = ss; } if (bs) { srcDone.add(bs); touch(used, sk + bs); } /* each question type once per paper, like a real one */
      let head = f[0];
      if (!bq) { if (left <= 2 && !minM) { for (const sname of ['placeval', 'L:rounding', 'powers', 'shapes', 'trigExact'].sort((a, b) => srcDone.has(a) - srcDone.has(b))) if ((bq = make(sname, nc, left, used))) { srcDone.add(sname); head = (!hi && HEAD_OF(sname)) || head; break; } } if (!bq) { if (minM && guard > 300) break; continue; } }
      bq[0] = head; const m = qMax(bq); out.push({ q: bq, m, pos: f[3] + Math.random() * .3 }); got.set(f, got.get(f) + m); left -= m; if (m >= 3) long += m; if (bs && isBack(bs, bq)) back += m; if (bs && /^mistake/.test(bs)) wrong++;
    }
    const c = shuf(out.filter(it => !it.q[3].set && ['Money', 'Percentages', 'Number', 'Averages', 'Fractions', 'Ratio', 'Measures'].includes(it.q[0])));
    for (const it of c) if (claim(it)) break;
    return out;
  }
  /* ---------- Higher-only Combined Science content (11.14.1) ----------
     Edexcel 1SC0 Higher papers cover the same topics as Foundation (same topic marks per paper), plus the Higher-only (HT) points below.
     shortcut: topic and kind weights come from the real Foundation papers; re-rate from real Higher papers if they are ever catalogued. */
  const HI_SCI = { 'Motion and forces': ['c:L:p-momentum', 'c:momForce'], 'Key concepts in chemistry': ['c:moles', 'c:reactMass'], 'Magnetism and the motor effect': ['w:motor'], 'Electromagnetic induction': ['w:inducePd'],
    'Animal coordination, control and homeostasis': ['w:thyroxine', 'w:adrenaline', 'w:clomifene'] };
  /* ---------- Edexcel Combined Science Physics (1PF / 2PF), 11.11.2 ----------
     Built from ChatGPT's re-tag of 15 real papers (science-patterns-work/topic-weights.tsv, question_part_index_v2.tsv).
     Real papers per 60 marks: Paper 1 about 18 calculation, 21 short written, 13 data/graph, 5 practical; Paper 2 about 23, 16, 12, 5;
     a 6-mark answer from the written pool; almost no multiple choice. Mark schemes in Edexcel style: one (1) per point. */
  const PQ = (q, s, a, any) => ({ q, s, a, any }); /* any = "any n of these points" */
  const u = (v, unit) => num(v, n(v) + ' ' + unit, { suf: unit });
  const EQ = { m: [['speed', 'distance travelled ÷ time'], ['weight', 'mass × gravitational field strength'], ['force', 'mass × acceleration']],
    e: [['kinetic energy', '½ × mass × speed²'], ['gravitational potential energy', 'mass × gravitational field strength × height']], w: [['wave speed', 'frequency × wavelength']],
    k: [['work done', 'force × distance moved in the direction of the force'], ['power', 'work done ÷ time taken']],
    el: [['potential difference', 'current × resistance'], ['charge', 'current × time'], ['electrical power', 'current × potential difference']],
    pm: [['density', 'mass ÷ volume']], fm: [['force exerted on a spring', 'spring constant × extension']] };
  const P = {
    eq(t) { const [a, b] = pick(EQ[t]); return PQ(`State the equation linking ${a} and the quantities it depends on.`, [`(1) ${a} = ${b} (words or correct symbols)`]); },
    units() {
      const [q, v, unit] = pick([[`Convert ${n(ri(12, 95) / 10)} kJ to joules.`, null, 'J'], [`Convert ${ri(120, 950)} mA to amps.`, null, 'A'], [`Convert ${ri(2, 9) * 50} g to kilograms.`, null, 'kg'],
        [`Convert ${ri(2, 12)} minutes to seconds.`, null, 's'], [`Convert ${n(ri(12, 48) / 10)} kW to watts.`, null, 'W']]);
      const x = +q.match(/[\d.]+/)[0], val = /kJ|kW/.test(q) ? x * 1000 : /mA/.test(q) ? x / 1000 : /g to/.test(q) ? x / 1000 : x * 60;
      return PQ(q, [`(1) ${n(val)} ${unit}`], u(val, unit));
    },
    si(p1) { const [qn, a] = pick([['force', 'newton (N)'], ['energy', 'joule (J)'], ['power', 'watt (W)'], ['current', 'ampere (A)'], ['potential difference', 'volt (V)'], ['resistance', 'ohm (Ω)'], ['frequency', 'hertz (Hz)'], ['charge', 'coulomb (C)']]);
      if (p1 && /current|potential|resistance|charge/.test(qn)) return null; /* electricity is Paper 2 */
      return PQ(`State the unit of ${qn}.`, [`(1) ${a}`]); },
    vector() { const [l, w, a] = pick([['speed, velocity, distance, mass', 'vector', 'velocity'], ['distance, time, force, energy', 'vector', 'force'], ['mass, temperature, acceleration, speed', 'vector', 'acceleration'], ['energy, displacement, time, distance', 'vector', 'displacement'], ['force, velocity, mass, acceleration', 'scalar', 'mass'], ['displacement, force, velocity, speed', 'scalar', 'speed']]);
      return PQ(`Here are four quantities: ${l}.\nWhich one is a ${w}?`, [`(1) ${a} (a ${w} has ${w === 'vector' ? 'size and direction' : 'size only, no direction'})`]); },
    dt() { const v = pick([2, 3, 4, 5, 6, 8]), T = pick([8, 10, 12, 20]), ts = [0, T / 4, T / 2, 3 * T / 4, T];
      return PQ(`A cyclist moves at a steady speed.\n\nTime (s): ${ts.join(', ')}\nDistance (m): ${ts.map(t => v * t).join(', ')}\n\nUse the data to calculate the speed of the cyclist.`, [`(1) speed = distance ÷ time, eg ${v * T} ÷ ${T}`, `(1) ${v} m/s`], u(v, 'm/s')); },
    acc() { const a = pick([0.5, 1.5, 2, 2.5, 3, 4]), t = pick([2, 4, 5, 6, 8]), uu = ri(0, 6), v = cl(uu + a * t);
      return PQ(`A car speeds up from ${uu} m/s to ${n(v)} m/s in ${t} s.\nCalculate its acceleration.\nUse the equation: acceleration = (final velocity − initial velocity) ÷ time`, [`(1) (${n(v)} − ${uu}) ÷ ${t}`, `(1) ${n(a)} m/s²`], u(a, 'm/s²')); },
    stopping() { const think = Math.random() < .5;
      return think ? PQ('Give two factors that increase the thinking distance of a driver.', ['(1) tiredness', '(1) drinking alcohol or taking drugs', '(1) distractions, eg using a phone', '(1) travelling at a greater speed'], null, 2)
        : PQ('Give two factors that increase the braking distance of a car.', ['(1) wet or icy road', '(1) worn tyres', '(1) worn brakes', '(1) greater speed', '(1) greater mass, eg more passengers or a heavy load'], null, 2); },
    resultant() { const a = ri(20, 90), b = ri(10, a - 5);
      const [s1, s2, d] = pick([[`A box is pushed to the right with a force of ${a} N.`, `Friction acts on it to the left with a force of ${b} N.`, 'to the right'], [`A sledge is pulled to the left with a force of ${a} N.`, `Friction acts on it to the right with a force of ${b} N.`, 'to the left'], [`The driving force on a car is ${a * 10} N forwards.`, `Air resistance and friction act on it backwards with a total force of ${b * 10} N.`, 'forwards'], [`A trolley is pushed forwards with a force of ${a} N.`, `Friction acts on it backwards with a force of ${b} N.`, 'forwards']]), m = s1.includes('car') ? 10 : 1;
      return PQ(`${s1}\n${s2}\nWork out the size and direction of the resultant force.`, [`(1) ${(a - b) * m} N`, `(1) ${d}`]); },
    eff() { const T = pick([200, 400, 500, 800, 1000, 1200]), p = pick([20, 25, 40, 60, 75, 80, 90]), U = T * p / 100, dv = pick(['motor', 'kettle', 'electric fan', 'hairdryer', 'lamp']);
      return PQ(`${dv[0] === 'e' ? 'An' : 'A'} ${dv} is supplied with ${T} J of energy. It transfers ${U} J of useful energy.\nCalculate the efficiency of the ${dv}. Give your answer as a percentage.`, [`(1) ${U} ÷ ${T} (= ${n(p / 100)})`, `(1) ${p}%`], u(p, '%')); },
    stores() { const [q, a] = pick([['A ball is dropped. Its gravitational potential energy store decreases.\nWhich energy store of the ball increases as it falls?', 'kinetic'],
        ['A torch is switched on. Which energy store of the battery decreases?', 'chemical'], ['A kettle heats some water. Which energy store of the water increases?', 'thermal'],
        ['A stretched rubber band is released and flies off. Which energy store decreases?', 'elastic potential']]);
      return PQ(q, [`(1) ${a} (energy store)`]); },
    insulate() { return PQ('Give two ways of reducing unwanted energy transfers from a house.', ['(1) loft insulation', '(1) cavity wall insulation', '(1) double glazing', '(1) draught excluders', '(1) thicker walls or walls made of material with low thermal conductivity'], null, 2); },
    wspeed() { const v = pick([4, 5, 8, 15, 20, 340]), t = pick([2, 3, 4, 5, 8]);
      return PQ(`A wave travels ${v * t} m in ${t} s.\nCalculate the speed of the wave.`, [`(1) ${v * t} ÷ ${t}`, `(1) ${v} m/s`], u(v, 'm/s')); },
    wtype() { return Math.random() < .5 ? PQ('Give one example of a longitudinal wave.', ['(1) sound (or ultrasound, or seismic P waves)']) : PQ('Give one example of a transverse wave.', ['(1) light, or any electromagnetic wave, or ripples on water, or seismic S waves']); },
    wdef() { const [w, d] = pick([['amplitude', 'the maximum displacement of a point on the wave from its undisturbed position'], ['frequency', 'the number of waves passing a point each second'], ['wavelength', 'the distance from a point on one wave to the same point on the next wave, eg crest to crest']]);
      return PQ(`What is meant by the ${w} of a wave?`, [`(1) ${d}`]); },
    ripple() { if (Math.random() < .5) return PQ('Describe how a student could measure the frequency of water waves in a ripple tank.', ['(1) choose a fixed point, eg a mark on the side of the tank', '(1) count the number of waves passing that point in a measured time, eg 10 s, timed with a stopwatch', '(1) frequency = number of waves ÷ time', '(1) repeat and take a mean'], null, 3);
      return PQ('Describe how a student could measure the wavelength of water waves in a ripple tank.', ['(1) shine a lamp above the tank so the waves show as shadows on paper or a screen below', '(1) place a ruler next to the wave pattern', '(1) measure the length across several waves, eg 10', '(1) divide by the number of waves', '(1) take a photo with the ruler in view, or repeat and take a mean'], null, 3); },
    emOrder() { const all = ['radio waves', 'microwaves', 'infrared', 'visible light', 'ultraviolet', 'X-rays', 'gamma rays'], idx = shuf([0, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((a, b) => a - b), long = Math.random() < .5;
      return PQ(`Here are four types of electromagnetic wave: ${shuf(idx.map(i => all[i])).join(', ')}.\nWhich one has the ${long ? 'longest wavelength' : 'highest frequency'}?`, [`(1) ${all[long ? idx[0] : idx[3]]}`]); },
    emUse() { const [w, a] = pick([['microwaves', 'cooking, or satellite communications'], ['infrared', 'heaters, cooking, remote controls or thermal imaging cameras'], ['X-rays', 'medical imaging or airport security scanners'], ['ultraviolet', 'security marking, fluorescent lamps or sterilising water'], ['gamma rays', 'sterilising medical equipment or food, or treating cancer'], ['radio waves', 'broadcasting radio and television']]);
      return PQ(`Give one use of ${w}.`, [`(1) ${a}`]); },
    emHarm() { return Math.random() < .5 ? PQ('Give one harmful effect of ultraviolet radiation on the human body.', ['(1) damage to skin cells, sunburn, skin cancer, or damage to eyes'])
      : PQ('X-rays and gamma rays are ionising. Give one harmful effect of ionising radiation on the human body.', ['(1) damage to cells, mutation of genes (DNA), or cancer']); },
    radProp() { const [q, a] = pick([['Which type of nuclear radiation is stopped by a sheet of paper?', 'alpha'], ['Which type of nuclear radiation is the most penetrating?', 'gamma'], ['Which type of nuclear radiation is an electron emitted from the nucleus?', 'beta (minus)'],
        ['Which type of nuclear radiation is the most strongly ionising?', 'alpha'], ['Which type of nuclear radiation is an electromagnetic wave?', 'gamma']]); return PQ(q, [`(1) ${a}`]); },
    half() { const A = pick([800, 960, 1200, 1600, 2400, 3200]), h = pick([2, 3, 5, 6, 8]), k = pick([2, 3]); if (A / 2 ** k % 1) return null;
      return PQ(`A radioactive sample has an activity of ${A} Bq. Its half-life is ${h} hours.\nCalculate its activity after ${h * k} hours.`, [`(1) ${k} half-lives, eg ${A} → ${A / 2}${k > 2 ? ' → ' + A / 4 : ''}`, `(1) ${A / 2 ** k} Bq`], u(A / 2 ** k, 'Bq')); },
    halfTable() { const A = pick([640, 800, 960, 1280]), h = pick([2, 4, 5, 10, 15]), ts = [0, h, 2 * h, 3 * h];
      return PQ(`The table shows the activity of a radioactive sample.\n\nTime (minutes): ${ts.join(', ')}\nActivity (Bq): ${ts.map((t, i) => A / 2 ** i).join(', ')}\n\nUse the table to find the half-life of the sample.`, [`(1) ${h} minutes`], u(h, 'minutes')); },
    atom() { return Math.random() < .5 ? PQ('Name the two types of particle in the nucleus of an atom.', ['(1) protons and neutrons (both needed)'])
      : PQ('What are isotopes of an element?', ['(1) atoms with the same number of protons', '(1) but different numbers of neutrons']); },
    series() { const [q, a] = pick([['How does the current compare at different points in a series circuit?', 'it is the same at every point'], ['In a parallel circuit, how does the potential difference across each branch compare with the supply?', 'it is the same as the supply (equal)'],
        ['In a series circuit, how is the potential difference of the supply shared?', 'it is shared between the components (they add up to the supply p.d.)']]); return PQ(q, [`(1) ${a}`]); },
    ivPrac() { return PQ('Describe how a student could investigate how the current in a filament lamp changes with the potential difference across it.', ['(1) connect the lamp in series with an ammeter', '(1) connect a voltmeter in parallel across the lamp', '(1) use a variable resistor or variable power supply to change the potential difference', '(1) record the current for a range of potential differences', '(1) reverse the connections to get negative values, or repeat and take means'], null, 3); },
    resTab() { const R = pick([4, 5, 8, 10, 12, 20, 25]), I = pick([0.2, 0.25, 0.4, 0.5, 0.6]), V = cl(R * I);
      return PQ(`A student measures the potential difference across a resistor and the current in it.\nPotential difference = ${n(V)} V, current = ${n(I)} A\nCalculate the resistance of the resistor.`, [`(1) ${n(V)} ÷ ${n(I)}`, `(1) ${R} Ω`], u(R, 'Ω')); },
    plug() { const [w, c] = pick([['earth', 'green and yellow (stripes)'], ['live', 'brown'], ['neutral', 'blue']]); return PQ(`State the colour of the ${w} wire in a UK three-pin plug.`, [`(1) ${c}`]); },
    field() { return Math.random() < .5 ? PQ('In which direction do magnetic field lines point outside a bar magnet?', ['(1) from the north pole to the south pole'])
      : PQ('Name one magnetic material.', ['(1) iron, steel, nickel or cobalt']); },
    motor() { return Math.random() < .5 ? PQ('Give two ways of increasing the force on a current-carrying wire in a magnetic field.', ['(1) increase the current', '(1) use a stronger magnet (greater magnetic flux density)', '(1) increase the length of wire in the field'], null, 2)
      : PQ('A current-carrying wire in a magnetic field feels a force.\nGive two ways of reversing the direction of this force.', ['(1) reverse the direction of the current', '(1) reverse the direction of the magnetic field (swap the poles of the magnet)'], null, 2); },
    /* 12.2, 12.7, 12.8 and 12.9: the parts of this topic that Foundation papers can ask */
    magUse() { const [q, s, any] = pick([['State two things that affect the strength of the magnetic field around a long straight wire carrying a current.', ['(1) the size of the current', '(1) the distance from the wire']],
        ['Describe the shape of the magnetic field around a long straight wire carrying a current.', ['(1) circles around the wire', '(1) all with the wire at the centre (concentric)']],
        ['Describe the magnetic field inside a solenoid that is carrying a current.', ['(1) strong', '(1) almost uniform (the same strength and direction)']],
        ['The current in a long straight wire is reversed.\nWhat happens to the magnetic field around the wire?', ['(1) the direction of the field reverses']],
        ['Describe how a student could show that a current in a wire creates a magnetic field.', ['(1) put a plotting compass near the wire', '(1) switch the current on and see the needle move']]]); return PQ(q, s, null, any); },
    inducePd() { return PQ('Give two ways of increasing the potential difference induced when a magnet is moved into a coil of wire.', ['(1) move the magnet faster', '(1) use a stronger magnet', '(1) use a coil with more turns'], null, 2); },
    induce() { const [q, s] = pick([['Explain why electricity is transmitted in the National Grid at a very high potential difference.', ['(1) the current is lower', '(1) so less energy is wasted heating the cables']],
        ['State where a step-up transformer is used in the National Grid, and what it does.', ['(1) between the power station and the transmission cables', '(1) it increases the potential difference']],
        ['Explain why step-down transformers are used in the National Grid.', ['(1) they decrease the potential difference', '(1) to a safer value for homes']]]); return PQ(q, s); },
    /* 13.10: the power equation for a 100% efficient transformer */
    trans() { const Vs = pick([6, 12, 24]), Is = pick([2, 4, 5, 10]), Vp = 240, Ip = cl(Vs * Is / Vp);
      return PQ(`A transformer is 100% efficient.\nThe potential difference across the primary coil is ${Vp} V.\nThe potential difference across the secondary coil is ${Vs} V and the current in the secondary coil is ${Is} A.\nCalculate the current in the primary coil.\nUse the equation: Vp × Ip = Vs × Is`, [`(1) ${Vp} × Ip = ${Vs} × ${Is} (= ${Vs * Is})`, `(1) ${n(Ip)} A`], u(Ip, 'A')); },
    shc() { const m = pick([0.5, 1, 1.5, 2, 2.5]), t1 = ri(12, 25), dT = pick([10, 20, 25, 30, 40]), E = cl(m * 4200 * dT);
      return PQ(`${n(m)} kg of water is heated from ${t1} °C to ${t1 + dT} °C.\nThe specific heat capacity of water is 4200 J/kg °C.\nCalculate the energy needed.\nUse the equation: change in thermal energy = mass × specific heat capacity × change in temperature`, [`(1) change in temperature = ${dT} °C`, `(1) ${n(m)} × 4200 × ${dT}`, `(1) ${E} J`], u(E, 'J')); },
    state() { const [q, a] = pick([['What happens to the temperature of ice while it is melting?', 'it stays the same (constant)'], ['Name the change of state from gas to liquid.', 'condensing (condensation)'], ['Name the change of state from liquid to gas at the boiling point.', 'boiling (evaporating)']]); return PQ(q, [`(1) ${a}`]); },
    gasP() { return PQ('A sealed container of gas is heated.\nExplain why the pressure of the gas increases.', ['(1) the particles move faster (have more kinetic energy)', '(1) so they hit the walls more often or with more force']); },
    densPrac() { return PQ('Describe how a student could find the density of a small, irregularly shaped stone.', ['(1) measure the mass of the stone on a balance', '(1) put water in a measuring cylinder (or a displacement can) and read the volume', '(1) lower the stone in and find the volume of water displaced (rise in level)', '(1) density = mass ÷ volume'], null, 3); },
    elastic() { return PQ('What is meant by elastic deformation?', ['(1) the object returns to its original shape (and size) when the force is removed']); },
    springTab() { const k = pick([20, 25, 40, 50, 80]), x = pick([2, 4, 5, 6, 8, 10]), F = k * x / 100;
      return PQ(`A force of ${n(F)} N stretches a spring by ${x} cm.\nCalculate the spring constant of the spring.\nUse the equation: force = spring constant × extension`, [`(1) ${x} cm = ${n(x / 100)} m`, `(1) ${n(F)} ÷ ${n(x / 100)}`, `(1) ${k} N/m`], u(k, 'N/m')); },
    springPrac() { return PQ('Describe how a student could investigate how the extension of a spring depends on the force applied to it.', ['(1) measure the original length of the spring with a ruler', '(1) hang masses (weights) on the spring, adding one at a time', '(1) measure the new length each time and subtract the original length to find the extension', '(1) read the ruler at eye level or use a pointer', '(1) plot a graph of force against extension'], null, 3); }
  };
  /* Physics families: heading (Edexcel topic), marks per real paper (topic-weights.tsv, 1PF from 7 readable papers, 2PF from 8), sources.
     Source = kind:name, kind c calculation, w short written, d data/table, p practical method, m multiple choice; 'L:' = Learn bank topic. */
  P.momForce = () => { const m = pick([800, 1000, 1200, 1500]), v1 = pick([10, 15, 20, 25]), v2 = 0, t = pick([2, 4, 5, 10]), F = cl(m * (v1 - v2) / t);
    return PQ(`A car of mass ${m} kg is travelling at ${v1} m/s. It brakes and stops in ${t} s.\nCalculate the average braking force.\nUse the equation: force = change in momentum ÷ time`, [`(1) change in momentum = ${m} × ${v1} (= ${m * v1} kg m/s)`, `(1) ${m * v1} ÷ ${t}`, `(1) ${n(F)} N`], u(F, 'N')); };
  const PHYS = [
    [['Key concepts of physics', 10.9, ['w:units', 'w:si:1', 'w:vector']], ['Motion and forces', 16.3, ['c:L:p-speed', 'c:L:p-accel', 'c:L:p-weight', 'c:L:p-newton2', 'd:dt', 'd:acc', 'w:stopping', 'c:resultant', 'm:L:q2-p-forces']],
      ['Conservation of energy', 9.0, ['c:L:p-ke', 'c:L:p-gpe', 'c:eff', 'w:stores', 'w:insulate', 'm:L:q2-p-energy']], ['Waves', 11.1, ['c:L:p-wave', 'c:wspeed', 'w:wtype', 'w:wdef', 'p:ripple']],
      ['Light and the electromagnetic spectrum', 2.7, ['w:emOrder', 'w:emUse', 'w:emHarm']], ['Radioactivity', 10.0, ['w:radProp', 'd:half', 'd:halfTable', 'w:atom', 'm:L:pr-particles']]],
    [['Key concepts of physics', 7.8, ['w:units', 'w:si', 'c:L:ph-units']], ['Energy: forces doing work', 8.4, ['c:L:p-work', 'c:L:p-power-e', 'c:eff']], ['Forces and their effects', 1.9, ['c:resultant']],
      ['Electricity and circuits', 17.8, ['c:L:p-ohm', 'c:L:p-charge', 'c:L:p-power-vi', 'c:L:p-power-ir', 'c:L:p-energy-pt', 'c:L:p-energy-qv', 'w:series', 'p:ivPrac', 'd:resTab', 'w:plug', 'm:L:q2-p-electricity']],
      ['Magnetism and the motor effect', 7.8, ['w:field', 'w:magUse', 'm:L:q2-p-waves-magnets']], ['Electromagnetic induction', 2.8, ['w:induce', 'c:trans']],
      ['Particle model', 10.8, ['c:L:p-density', 'c:shc', 'w:state', 'w:gasP', 'p:densPrac', 'm:L:q2-p-particles']], ['Forces and matter', 3.0, ['c:L:p-spring', 'd:springTab', 'w:elastic', 'p:springPrac']]]];
  /* marks per kind on a real paper (6-mark answer from the written pool comes on top) */
  const PKIND = [{ c: 17.6, w: 21, d: 13.5, p: 5, m: 1 }, { c: 22.9, w: 16.3, d: 11.9, p: 5, m: 1 }];
  /* bank topics written for AQA mix content from both Edexcel papers (14 Dec 2026 audit: "What is a transverse wave?" came up under
     Magnetism on 2PF). Each paper uses each of these topics once, so one pattern per topic: items it matches belong to the other paper,
     or are Higher only (momentum, glucagon, FSH/LH), and are skipped on papers. */
  const OFF = {
    'q2-p-forces': /Hooke|work done|momentum/i, /* 1PF motion: Hooke's law is 2PF forces and matter, work done is 2PF topic 8 */
    'q2-p-energy': /specific heat|What is power\b/i, /* 1PF energy: specific heat capacity is 2PF particle model, power is 2PF topic 8 */
    'pr-particles': /Solid to|Liquid to|Gas to|Solid straight/i, /* 1PF radioactivity: changes of state are 2PF */
    'q2-p-particles': /alpha|beta|gamma|ionising|penetrating|half-life|irradiation|contamination|radioactiv/i, /* 2PF particle model: radioactivity is 1PF */
    'q2-p-waves-magnets': /wave|amplitude|frequency|refraction|reflection|electromagnetic|EM /i, /* 2PF magnetism: waves and light are 1PF */
    'c-rates': /reversible|equilibrium/i, /* 2CF rates: equilibria are 1CF topic 4 */
    'c-atmos': /potable|desalination|drinkable|life cycle/i, /* 2CF Earth science: water treatment is 1CF topic 2, life cycle assessment 1CF topic 4 */
    'b-hormones': /glucagon|FSH|\bLH\b/, /* Higher only in Edexcel 1SC0 */
    'b-heart': /statin|stent/i /* 2BF transport: treating heart disease is 1BF topic 5 */
  };
  function makeP(src, left, used, track = 'physics', hi = false) {
    const k = src[0], name = src.slice(2);
    if (name.startsWith('L:')) {
      const id = name.slice(2); if (!LEARN.TOPIC[id]) return null;
      let best = null, br = 2;
      for (let t = 0, ok = 0; t < 20 && ok < 4; t++) { const c = LEARN.gen(id); if (!c || !PPP_KINDS.includes(c.kind) || (k !== 'm' && c.kind === 'mcq') || PPP_SEEN.has(c.q) || used.has(qSig(c))) continue;
        if (SPEC.notOnPaper(id, c.fact && c.fact[0], hi)) continue; /* not in Combined Science at this tier (spec.js) */
        if (OFF[id] && OFF[id].test(c.q + ' ' + (c.kind === 'mcq' ? c.options[c.a] : c.show || ''))) continue;
        const bq = pppBankQ(c, track, left); if (!bq || qMax(bq) > left) continue; ok++; const r = recOf(used, SCN(c.q)); if (r < br) { best = [c, bq]; br = r; } if (!r) break; }
      if (!best) return null;
      used.add(qSig(best[0])); touch(used, SCN(best[0].q)); PPP_SEEN.add(best[0].q); return best[1];
    }
    const [fn, arg] = name.split(':'), gf = P[fn] || C[fn] || B[fn];
    const g = freshest(used, () => { for (let t = 0; t < 6; t++) { const x = gf(arg); if (x && !PPP_SEEN.has(x.q) && (x.any ? Math.min(x.any, x.s.length) : x.s.length) <= left) return x; } return null; }, 6);
    if (!g) return null;
    PPP_SEEN.add(g.q); touch(used, SCN(g.q)); return [null, g.q, g.any ? { any: g.s, max: g.any } : g.s, g.a ? { auto: g.a } : {}];
  }
  /* fill a Physics paper: each Edexcel topic gets its real marks, and each kind of question (calculation, short written, data, practical) its real share */
  /* sources that ask the same skill count as one (two half-life sums, two speed sums, ...) */
  const SAME = { 'd:half': 'half', 'd:halfTable': 'half', 'c:L:p-speed': 'speed', 'd:dt': 'speed', 'c:L:p-accel': 'acc', 'd:acc': 'acc', 'c:L:p-wave': 'wave', 'c:wspeed': 'wave',
    'c:L:p-ohm': 'ohm', 'd:resTab': 'ohm', 'c:L:p-spring': 'spring', 'd:springTab': 'spring', 'c:L:p-power-vi': 'pow', 'c:L:p-power-ir': 'pow', 'c:L:p-energy-pt': 'eq', 'c:L:p-energy-qv': 'eq' };
  /* one skill once a paper (16 Dec 2026, Runo's request): the same skill could come from a fixed exam question, a setup, a Learn bank question
     and a generator (two wave speed = frequency × wavelength sums, three mean rates of reaction), because each source only knew its own kind.
     A part's skills: its question sentence, the quantities of a calculation, and a few skills that are asked in different words */
  const QTY = ['gravitational potential energy', 'gravitational field strength', 'specific heat capacity', 'potential difference', 'spring constant', 'kinetic energy', 'energy transferred', 'wave speed', 'work done',
    'half-life', 'wavelength', 'frequency', 'acceleration', 'velocity', 'distance', 'speed', 'time', 'density', 'volume', 'mass', 'weight', 'force', 'extension', 'current', 'resistance', 'charge', 'power', 'energy', 'efficiency', 'momentum'];
  const NAMED = [['half', /half-life|activity of the sample after/i], ['rate', /mean rate of reaction/i], ['mr', /relative formula mass/i], ['pct', /percentage by mass/i], ['config', /electronic (configuration|structure)/i],
    ['rf', /\bRf\b/], ['neutral', /neutral solution|solution is neutral|exactly neutralised/i], ['catalyst', /what is a catalyst/i], ['testH', /test for hydrogen/i], ['testO', /tests? for oxygen/i],
    ['testCO2', /test for carbon dioxide|for oxygen and for carbon dioxide/i], ['testCl', /test for chlorine/i], ['ghg', /name (one|two) greenhouse gas/i], ['climate', /climate change/i], ['crack', /\bcrack(ing|ed)\b/i],
    ['exo', /exothermic or endothermic/i], ['cup', /polystyrene/i], ['magnify', /magnification/i], ['bmi', /\bBMI\b/], ['cardiac', /cardiac output/i], ['quadrat', /quadrat/i], ['stopping', /stopping distance/i],
    ['gene', /what is a gene/i], ['resist', /antibiotic-resistant|resistant to (an |many )?antibiotics?|antibiotic resistance/i], ['vaccine', /vaccin/i], ['photoEq', /equation for photosynthesis/i],
    ['respEq', /equation for (aerobic )?respiration/i], ['cross', /probability|genetic diagram|Punnett/i], ['alveoli', /alveoli are adapted|adapted for gas exchange/i]];
  const ASK = /^(Calculate|Explain|Describe|Give|Name|State|Suggest|What|Which|How|Use|Complete|Write|Predict|Estimate|Find|Work out|Draw|Identify|Compare|Evaluate|Determine|Show|Is |Are |Why)/;
  function skillsOf(text) {
    const lines = String(text).split('\n').map(l => l.trim()).filter(l => l && !/^[A-D][ .)]/.test(l)), out = [];
    const ask = lines.filter(l => ASK.test(l) && !/^Use the equation/.test(l)).pop() || lines[lines.length - 1] || '', words = ask.toLowerCase().replace(/[\d.,]+/g, '#').replace(/[^a-z#\s]/g, ' ').split(/\s+/).filter(Boolean);
    const sent = words.join(' '); if (words.length >= 4 && !/^(give (a |one )?reasons? for your answer|explain your answer|show your working)/.test(sent)) out.push('q:' + sent); /* the same question in the same words; "Explain why." is too short to count */
    const eqL = lines.find(l => /^Use the equation/.test(l));
    if (eqL || /^(Calculate|Work out|Find)/.test(ask)) { let s = (eqL || ask).toLowerCase(); const q = []; for (const w of QTY) if (s.includes(w)) { q.push(w); s = s.split(w).join(' '); } if (q.length >= 2) out.push('eq:' + q.sort().join('+')); }
    for (const [key, re] of NAMED) if (re.test(text)) out.push(key);
    return out;
  }
  function fillPhys(k, left, items, used, track = 'physics', hi = false) {
    const fams = (track === 'chemistry' ? CHEM : track === 'biology' ? BIO : PHYS)[k].map(f => hi && HI_SCI[f[0]] ? [f[0], f[1], [...f[2], ...HI_SCI[f[0]]]] : f), tot = fams.reduce((a, f) => a + f[1], 0), total = left + items.reduce((a, it) => a + it.m, 0);
    const got = new Map(fams.map(f => [f[0], 0])), kg = { c: 0, w: 0, d: 0, p: 0, m: 0 }, kt = (track === 'chemistry' ? CKIND : track === 'biology' ? BKIND : PKIND)[k], ksum = Object.values(kt).reduce((a, b) => a + b), out = [];
    for (const it of items) { if (got.has(it.q[0])) got.set(it.q[0], got.get(it.q[0]) + it.m); if (!it.q[2].lv) kg.w += it.m; }
    const bankTotal = total - items.filter(it => it.q[2].lv).reduce((a, it) => a + it.m, 0);
    /* sources this paper kind used last time: their fixed settings go to the back, and a topic may take a second, different Learn question instead (14 Dec 2026) */
    const skP = 'src:' + track[0] + k + ':', mk = 'pstart:' + skP, arr0 = used ? [...used] : [], i0 = arr0.indexOf(mk);
    const lastP = new Set(i0 < 0 ? [] : arr0.slice(i0 + 1).filter(x => x.startsWith(skP)).map(x => x.slice(skP.length))); if (used) touch(used, mk);
    const isL = sn => /^.:L:/.test(sn), stale = sn => !isL(sn) && lastP.has(sn);
    const cnt = {}, srcDone = new Set(), dead = new Set(), stem = q => q.replace(/[\d.,]+/g, '#').replace(/\s+/g, ' ').slice(0, 40), stems = new Set(items.map(it => stem(it.q[1])));
    const skills = new Set(items.flatMap(it => skillsOf(it.q[1]))), clash = t => skillsOf(t).some(x => skills.has(x)); /* one skill once a paper (16 Dec 2026) */
    for (const it of takeSets(track, k, left, used, items, skills)) { out.push({ q: it.q, m: it.m }); got.set(it.q[0], (got.get(it.q[0]) || 0) + it.m); if (it.k) kg[it.k] += it.m; left -= it.m; stems.add(stem(it.q[1])); stems.add(stem(it.q[1].split(String.fromCharCode(10)).filter(l => !/^Use the equation|=/.test(l)).pop() || "")); it.b.forEach(sn => { srcDone.add(SAME[sn] || sn); if (used) touch(used, skP + sn); }); } /* shared setups first; the one-liners each setup already covers are then left out */
    for (let guard = 0; left > 0 && guard < 300; guard++) {
      const open = fams.map(f => f[2].some(sn => !srcDone.has(SAME[sn] || sn) && !dead.has(sn))), anyOpen = open.includes(true);
      const need = fams.map((f, j) => anyOpen && !open[j] ? 0 : Math.max(0, f[1] / tot * total - got.get(f[0])) + .02), s = need.reduce((a, b) => a + b);
      let r = Math.random() * s, i = need.findIndex(v => (r -= v) <= 0); if (i < 0) i = need.length - 1;
      const f = fams[i], kneed = x => kt[x] / ksum * bankTotal - kg[x], sk = 'src:' + track[0] + k + ':', score = sn => kneed(sn[0]) - 4 * recOf(used, sk + sn); /* the kind the paper needs, less a little for a source seen recently */
      /* a real paper never asks the same thing twice: each source once per paper (twice only if the paper cannot fill otherwise) */
      let src = shuf(f[2]).filter(sn => anyOpen ? !srcDone.has(SAME[sn] || sn) && !dead.has(sn) : (cnt[sn] || 0) < (guard > 250 ? 9 : 2));
      if (anyOpen && src.length && src.every(stale)) src = src.concat(f[2].filter(sn => isL(sn) && (cnt[sn] || 0) === 1 && !dead.has(sn)));
      src.sort((a, b) => (stale(a) - stale(b)) || score(b) - score(a)); /* not used last paper first, then the kind the paper needs */
      let bq = null, used1 = null; for (const sname of src) { if ((bq = makeP(sname, left, used, track, hi)) && !stems.has(stem(bq[1])) && (guard > 200 || !clash(bq[1]))) { used1 = sname; break; } bq = null; dead.add(sname); }
      if (!bq) continue; stems.add(stem(bq[1])); skillsOf(bq[1]).forEach(x => skills.add(x));
      srcDone.add(SAME[used1] || used1); cnt[used1] = (cnt[used1] || 0) + 1; touch(used, sk + used1);
      bq[0] = f[0]; bq[3].pk = used1[0]; const m = qMax(bq); out.push({ q: bq, m }); got.set(f[0], got.get(f[0]) + m); kg[used1[0]] += m; left -= m;
    }
    return out;
  }
  /* ---------- Edexcel Combined Science Chemistry (1CF / 2CF), 11.11.3 ----------
     Topic marks from ChatGPT's re-tag of 16 real papers, with Claude's correction of its "Key concepts" over-tagging (checked against
     the 102 tagged parts with readable text: Paper 1 about 1 in 8 belonged elsewhere, Paper 2 about two thirds, mostly rates and groups).
     Real papers per 60 marks: about 30 short written, 8 calculation, 9 data, 6 practical, 1 multiple choice, plus the 6-mark answer. */
  const EL = [['hydrogen', 'H', 1, 1], ['helium', 'He', 2, 4], ['lithium', 'Li', 3, 7], ['carbon', 'C', 6, 12], ['nitrogen', 'N', 7, 14], ['oxygen', 'O', 8, 16], ['fluorine', 'F', 9, 19], ['neon', 'Ne', 10, 20],
    ['sodium', 'Na', 11, 23], ['magnesium', 'Mg', 12, 24], ['aluminium', 'Al', 13, 27], ['silicon', 'Si', 14, 28], ['phosphorus', 'P', 15, 31], ['sulfur', 'S', 16, 32], ['chlorine', 'Cl', 17, 35], ['argon', 'Ar', 18, 40], ['potassium', 'K', 19, 39], ['calcium', 'Ca', 20, 40]];
  const conf = z => { const s = []; for (const c of [2, 8, 8, 2]) { if (z <= 0) break; s.push(Math.min(c, z)); z -= c; } return s.join('.'); };
  const C = {
    particles() { const [nm, sym, z, a] = pick(EL.filter(e => e[2] > 2)), w = ri(0, 2);
      const q = `An atom of ${nm} has atomic number ${z} and mass number ${a}.\nState the number of ${['protons', 'neutrons', 'electrons'][w]} in this atom.`;
      const v = [z, a - z, z][w]; return PQ(q, [`(1) ${v}`], num(v)); },
    config() { const [nm, , z] = pick(EL.filter(e => e[2] <= 20)); return PQ(`The atomic number of ${nm} is ${z}.\nGive the electronic configuration of an atom of ${nm}.`, [`(1) ${conf(z)}`]); },
    groupPeriod() { const [nm, , z] = pick(EL.filter(e => e[2] > 2 && e[2] <= 20)), c = conf(z).split('.'), g = +c[c.length - 1] === 8 ? 0 : +c[c.length - 1];
      return PQ(`The electronic configuration of ${nm} is ${conf(z)}.\nState the group and the period of ${nm} in the periodic table.`, [`(1) group ${g}`, `(1) period ${c.length}`]); },
    isotope() { return PQ('What are isotopes of an element?', ['(1) atoms with the same number of protons (same atomic number)', '(1) but different numbers of neutrons (different mass numbers)']); },
    bonding() { const [q, s] = pick([['Explain how graphite conducts electricity.', ['(1) each carbon atom has one electron that is delocalised (free)', '(1) these electrons can move through the structure']],
        ['Explain why diamond is very hard.', ['(1) each carbon atom is covalently bonded to four others', '(1) in a giant structure of many strong bonds']],
        ['Explain why chlorine, Cl₂, has a low boiling point.', ['(1) it is made of simple molecules', '(1) with weak forces between the molecules (that need little energy to overcome)']],
        ['Explain how metals conduct electricity.', ['(1) metals have delocalised electrons', '(1) which can move through the metal']],
        ['Explain why sodium chloride conducts electricity when molten but not when solid.', ['(1) when molten the ions can move', '(1) in the solid the ions are fixed in place']]]);
      return PQ(q, s); },
    bondType() { const [x, a] = pick([['sodium chloride', 'ionic'], ['water', 'covalent'], ['magnesium oxide', 'ionic'], ['methane', 'covalent'], ['carbon dioxide', 'covalent'], ['calcium chloride', 'ionic']]);
      return PQ(`What type of bonding is found in ${x}?`, [`(1) ${a}`]); },
    metalProps() { return PQ('State two properties of metals.', ['(1) good conductors of electricity', '(1) good conductors of heat', '(1) shiny (lustrous)', '(1) malleable (can be hammered into shape)', '(1) high melting point', '(1) high density'], null, 2); },
    massCons() { const a = pick([1.2, 2.4, 0.6, 3.6, 4.8]), b = cl(a * 16 / 24); /* Mg : O react 24 : 16 */ return PQ(`${n(a)} g of magnesium reacts completely with ${n(b)} g of oxygen to form magnesium oxide.\nCalculate the mass of magnesium oxide formed.`, [`(1) ${n(a)} + ${n(b)}`, `(1) ${n(a + b)} g`], u(cl(a + b), 'g')); },
    empirical() { const [f, ma, mb, A, B] = pick([['MgO', 2.4, 1.6, ['Mg', 24], ['O', 16]], ['CuO', 6.4, 1.6, ['Cu', 64], ['O', 16]], ['FeS', 5.6, 3.2, ['Fe', 56], ['S', 32]], ['CaO', 4, 1.6, ['Ca', 40], ['O', 16]]]);
      return PQ(`A compound contains ${n(ma)} g of ${A[0]} and ${n(mb)} g of ${B[0]}.\nRelative atomic masses: ${A[0]} = ${A[1]}, ${B[0]} = ${B[1]}\nCalculate the empirical formula of the compound.`, [`(1) ${n(ma)} ÷ ${A[1]} and ${n(mb)} ÷ ${B[1]}`, `(1) ratio ${n(ma / A[1])} : ${n(mb / B[1])} = 1 : 1`, `(1) ${f}`]); },
    states() { const [q, a] = pick([['Name the change of state from solid to liquid.', 'melting'], ['Name the change of state from gas to liquid.', 'condensing'], ['Name the change of state from liquid to gas.', 'evaporating or boiling']]); return PQ(q, [`(1) ${a}`]); },
    particleDesc() { return PQ('Describe two differences between the arrangement and movement of the particles in a solid and in a liquid.', ['(1) solid particles are in a regular pattern; liquid particles are random', '(1) solid particles vibrate about fixed positions; liquid particles move around (slide past each other)', '(1) liquid particles are slightly further apart'], null, 2); },
    separate() { const [q, a] = pick([['Name the method used to separate sand from water.', 'filtration'], ['Name the method used to obtain pure water from salt solution.', 'simple distillation'], ['Name the method used to obtain salt crystals from salt solution.', 'crystallisation (evaporation)'],
        ['Name the method used to separate the dyes in an ink.', 'paper chromatography'], ['Name the method used to separate ethanol from water.', 'fractional distillation']]); return PQ(q, [`(1) ${a}`]); },
    pure() { return PQ('How can a melting point test show that a substance is pure?', ['(1) a pure substance melts at a single, sharp, fixed temperature (an impure one melts over a range)']); },
    indicator() { const [ind, acid, alk] = pick([['litmus', 'red', 'blue'], ['phenolphthalein', 'colourless', 'pink'], ['methyl orange', 'red', 'yellow']]), inA = Math.random() < .5;
      return PQ(`What colour is ${ind} in ${inA ? 'an acid' : 'an alkali'}?`, [`(1) ${inA ? acid : alk}`]); },
    ph() { const [q, a] = pick([['What is the pH of a neutral solution?', '7'], ['A solution has a pH of 2. Is it acidic, neutral or alkaline?', 'acidic'], ['A solution has a pH of 12. Is it acidic, neutral or alkaline?', 'alkaline'],
        ['Which ion is present in all acids?', 'hydrogen ion, H⁺'], ['Which ion is present in all alkalis?', 'hydroxide ion, OH⁻']]); return PQ(q, [`(1) ${a}`]); },
    salt() { const [m, ma] = pick([['zinc', 'zinc'], ['magnesium', 'magnesium'], ['copper oxide', 'copper'], ['calcium carbonate', 'calcium'], ['sodium hydroxide', 'sodium']]), [ac, an] = pick([['hydrochloric acid', 'chloride'], ['sulfuric acid', 'sulfate'], ['nitric acid', 'nitrate']].filter(x => !(/^(zinc|magnesium)$/.test(m) && x[1] === 'nitrate'))); /* metals with nitric acid do not simply give hydrogen: left out */
      const others = /carbonate/.test(m) ? ['water', 'carbon dioxide'] : /oxide|hydroxide/.test(m) ? ['water'] : ['hydrogen']; /* metal carbonate + acid gives three products (Antigravity check) */
      return PQ(`${m.charAt(0).toUpperCase() + m.slice(1)} reacts with ${ac}.\nName the ${others.length === 2 ? 'three' : 'two'} products.`, [`(1) ${ma} ${an}`, ...others.map(o => `(1) ${o}`)]); },
    gasTest() { /* 1CF (topic 3, acids): hydrogen and carbon dioxide; the oxygen and chlorine tests are 2CF (topics 8 and 6) */
      const [g, t, r] = pick([['hydrogen', 'hold a lighted splint at the mouth of the tube', 'squeaky pop'], ['carbon dioxide', 'bubble the gas through limewater', 'limewater turns milky (cloudy)']]);
      return PQ(`Describe the test for ${g} and the result.`, [`(1) test: ${t}`, `(1) result: ${r}`]); },
    electrolysis() { const [s, c, a] = pick([['lead bromide', 'lead', 'bromine'], ['zinc chloride', 'zinc', 'chlorine'], ['sodium chloride', 'sodium', 'chlorine'], ['potassium iodide', 'potassium', 'iodine']]);
      return PQ(`Molten ${s} is electrolysed.\nName the product at the cathode (negative electrode) and at the anode (positive electrode).`, [`(1) cathode: ${c}`, `(1) anode: ${a}`]); },
    saltPrac() { return PQ('Describe how to make pure, dry crystals of copper sulfate from copper oxide and dilute sulfuric acid.', ['(1) warm the acid and add copper oxide until no more dissolves (excess)', '(1) filter to remove the excess copper oxide', '(1) heat the solution to evaporate some of the water', '(1) leave it to cool and crystallise', '(1) dry the crystals with filter paper or in a warm place'], null, 4); },
    reactivity() { const ms = shuf(['potassium', 'sodium', 'calcium', 'magnesium', 'zinc', 'iron', 'copper', 'gold']).slice(0, 3), order = ['potassium', 'sodium', 'calcium', 'magnesium', 'zinc', 'iron', 'copper', 'gold'], best = ms.slice().sort((a, b) => order.indexOf(a) - order.indexOf(b));
      return PQ(`Here are three metals: ${ms.join(', ')}.\nWhich is the most reactive?`, [`(1) ${best[0]}`]); },
    extract() { const [m, how] = pick([['iron', 'heating with carbon (reduction with carbon)'], ['zinc', 'heating with carbon (reduction with carbon)'], ['aluminium', 'electrolysis'], ['sodium', 'electrolysis']]);
      return PQ(`How is ${m} extracted from its ore?`, [`(1) ${how}`]); },
    redox() { return Math.random() < .5 ? PQ('In terms of oxygen, what is meant by reduction?', ['(1) loss of oxygen']) : PQ('In terms of oxygen, what is meant by oxidation?', ['(1) gain of oxygen']); },
    recycle() { return PQ('Give two advantages of recycling metals.', ['(1) saves the limited ore (metal resources)', '(1) less energy needed than extracting new metal', '(1) less mining, so less damage to the landscape', '(1) less waste sent to landfill'], null, 2); },
    equil() { return PQ('What is meant by dynamic equilibrium in a reversible reaction?', ['(1) the forward and backward reactions happen at the same rate', '(1) so the amounts (concentrations) of reactants and products stay the same']); },
    group1() { return Math.random() < .5 ? PQ('Give two observations when a small piece of sodium is added to water.', ['(1) fizzes (bubbles)', '(1) floats', '(1) moves around on the surface', '(1) melts into a ball', '(1) gets smaller and disappears'], null, 2)
      : PQ('How does the reactivity of the group 1 metals change down the group?', ['(1) it increases (they get more reactive)']); },
    group1Prod() { const m = pick(['lithium', 'sodium', 'potassium']); return PQ(`${m.charAt(0).toUpperCase() + m.slice(1)} reacts with water.\nName the two products.`, [`(1) ${m} hydroxide`, '(1) hydrogen']); },
    halogen() { const [h, d] = pick([['chlorine', 'a yellow-green gas'], ['bromine', 'a red-brown liquid'], ['iodine', 'a grey-black solid']]), q = Math.random();
      return q < .4 ? PQ(`Describe the appearance of ${h} at room temperature.`, [`(1) ${d}`]) : q < .7 ? PQ('How does the reactivity of the group 7 elements change down the group?', ['(1) it decreases (they get less reactive)'])
        : PQ('Why are the noble gases (group 0) unreactive?', ['(1) their atoms have a full outer shell of electrons (a stable arrangement)']); },
    displace() { const hs = ['chlorine', 'bromine', 'iodine'], i = ri(0, 2); let j = ri(0, 2); if (j === i) j = (i + 1) % 3; const salt = { chlorine: 'chloride', bromine: 'bromide', iodine: 'iodide' }[hs[j]], yes = i < j;
      return PQ(`${hs[i].charAt(0).toUpperCase() + hs[i].slice(1)} water is added to potassium ${salt} solution.\nWill a displacement reaction happen? Give a reason.`, [`(1) ${yes ? 'yes' : 'no'}`, `(1) ${hs[i]} is ${yes ? 'more' : 'less'} reactive than ${hs[j]}`]); },
    noble() { const [g, u2] = pick([['argon', 'filling light bulbs, because it is unreactive'], ['helium', 'filling balloons, because it is less dense than air and unreactive'], ['neon', 'advertising signs (it glows when electricity passes)']]); return PQ(`Give one use of ${g}.`, [`(1) ${u2}`]); },
    rateFactor() { return PQ('Give two ways of increasing the rate of reaction between marble chips and hydrochloric acid.', ['(1) increase the temperature', '(1) increase the concentration of the acid', '(1) use smaller chips (powder), a larger surface area', '(1) add a catalyst'], null, 2); },
    collide() { const [c, why] = pick([['increasing the temperature', 'particles move faster, so collide more often and with more energy'], ['increasing the concentration', 'more particles in the same volume, so more frequent collisions'], ['using powder instead of lumps', 'larger surface area, so more frequent collisions']]);
      return PQ(`Explain why ${c} increases the rate of reaction.`, [`(1) ${why.split(', so ')[0]}`, `(1) so ${why.split(', so ')[1]}`]); },
    meanRate() { const v = pick([30, 40, 48, 60, 72, 90]), t = pick([20, 30, 40, 60]); if (!Number.isInteger(cl(v / t * 100))) return null; /* no 1.333… answers */ return PQ(`In a reaction, ${v} cm³ of gas is collected in ${t} s.\nCalculate the mean rate of reaction.`, [`(1) ${v} ÷ ${t}`, `(1) ${n(v / t)} cm³/s`], u(cl(v / t), 'cm³/s')); },
    ratePrac() { return PQ('Describe how a student could measure the rate of reaction between magnesium and hydrochloric acid.', ['(1) collect the gas in a gas syringe (or an upturned measuring cylinder in water)', '(1) start a stopwatch when the magnesium is added', '(1) record the volume of gas at regular time intervals, eg every 10 s', '(1) keep other variables the same, eg volume and concentration of acid'], null, 3); },
    exo() { const t1 = ri(18, 22), d = ri(3, 15) * pick([1, -1]), t2 = t1 + d;
      return PQ(`The temperature of a reaction mixture changes from ${t1} °C to ${t2} °C.\nIs the reaction exothermic or endothermic? Give a reason.`, [`(1) ${d > 0 ? 'exothermic' : 'endothermic'}`, `(1) the temperature ${d > 0 ? 'increases (heat is given out)' : 'decreases (heat is taken in)'}`]); },
    catalyst() { return PQ('What is a catalyst?', ['(1) a substance that speeds up a reaction', '(1) without being used up (chemically unchanged at the end)']); },
    cup() { return PQ('Explain why a polystyrene cup is used instead of a glass beaker to measure the temperature change in a reaction.', ['(1) polystyrene is a good insulator', '(1) so less heat (thermal energy) is lost to the surroundings']); },
    alkane() { const k = ri(1, 6), N = ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane'][k - 1]; return PQ(`Alkanes have the general formula CₙH₂ₙ₊₂.\nGive the formula of ${N}, which has ${k} carbon atom${k > 1 ? 's' : ''}.`, [`(1) C${k > 1 ? k : ''}H${2 * k + 2}`]); },
    crude() { const [q, a] = pick([['What is crude oil?', 'a mixture of hydrocarbons'], ['Name the process used to separate crude oil into fractions.', 'fractional distillation'], ['How does the boiling point of a fraction change as the number of carbon atoms in its molecules increases?', 'it increases'],
        ['Name the process that breaks long-chain hydrocarbons into shorter, more useful molecules.', 'cracking']]); return PQ(q, [`(1) ${a}`]); },
    combust() { return Math.random() < .5 ? PQ('Name the two products of the complete combustion of a hydrocarbon.', ['(1) carbon dioxide', '(1) water'])
      : PQ('Incomplete combustion of a fuel can produce carbon monoxide.\nExplain why carbon monoxide is dangerous.', ['(1) it is toxic (poisonous)', '(1) it stops the blood carrying oxygen (and has no colour or smell)']); },
    atmos() { const [q, s, any] = pick([['Name two greenhouse gases.', ['(1) carbon dioxide', '(1) methane', '(1) water vapour'], 2], ['Name the gas, produced when fuels containing sulfur burn, that causes acid rain.', ['(1) sulfur dioxide']],
        ['Give two effects of climate change.', ['(1) rising sea levels (flooding)', '(1) more extreme weather', '(1) changes in rainfall patterns', '(1) changes in where species can live', '(1) melting ice caps'], 2], ['How did oxygen get into Earth\'s atmosphere?', ['(1) from photosynthesis (by plants and algae)']]]);
      return PQ(q, s, null, any); },
    phTable() { const sol = shuf([['A', 1], ['B', 4], ['C', 7], ['D', 10], ['E', 13]]), q = pick([['most acidic', 'A'], ['neutral', 'C'], ['most alkaline', 'E']]);
      return PQ(`The table shows the pH of five solutions.\n\n${sol.map(s => `Solution ${s[0]}: pH ${s[1]}`).join('   ')}\n\nWhich solution is ${q[0]}?`, [`(1) ${q[1]}`]); },
    chromPrac() { return PQ('Describe how to carry out paper chromatography to separate the dyes in an ink.', ['(1) draw a start line in pencil near the bottom of the paper', '(1) put a small spot of ink on the line', '(1) stand the paper in a solvent (water) with the solvent level below the line', '(1) leave until the solvent has moved most of the way up the paper, then remove and dry'], null, 3); },
    tempPrac() { return PQ('Describe how a student could measure the temperature change when hydrochloric acid reacts with sodium hydroxide solution.', ['(1) put a measured volume of acid in a polystyrene cup', '(1) measure the starting temperature with a thermometer', '(1) add a measured volume of sodium hydroxide solution and stir', '(1) record the highest (or lowest) temperature reached and work out the change'], null, 3); },
    halTable() { const mp = Math.random() < .5, w = mp ? 'melting' : 'boiling', tb = mp ? 'fluorine: −220 °C   chlorine: −101 °C   bromine: −7 °C   iodine: 114 °C' : 'fluorine: −188 °C   chlorine: −34 °C   bromine: 59 °C   iodine: 184 °C',
        [q, a] = Math.random() < .5 ? [`Describe the trend in ${w} point down group 7.`, `the ${w} point increases down the group`] : mp ? ['Which of these halogens is a solid at room temperature (20 °C)? Use the table.', 'iodine (its melting point is above 20 °C)'] : ['Which of these halogens are gases at room temperature (20 °C)? Use the table.', 'fluorine and chlorine (their boiling points are below 20 °C)'];
      return PQ(`The table shows the ${w} points of some group 7 elements.\n\n${tb}\n\n${q}`, [`(1) ${a}`]); },
    fracTable() { const fr = [['refinery gases', '1–4', 'below 25'], ['petrol', '5–10', '40–100'], ['kerosene', '10–16', '150–250'], ['diesel', '14–20', '250–350']], i = ri(0, 3);
      return PQ(`The table shows some fractions from crude oil.\n\n${fr.map(f => `${f[0]}: ${f[1]} carbon atoms, boils at ${f[2]} °C`).join('\n')}\n\nWhich fraction has the ${i < 2 ? 'lowest' : 'highest'} boiling point? Use the table.`, [`(1) ${i < 2 ? 'refinery gases' : 'diesel'}`]); },
    apparatus() { const [q, a] = pick([['Name the piece of apparatus used to measure exactly 25.0 cm³ of an acid in a titration.', 'pipette'], ['Name the piece of apparatus used to measure the mass of a solid.', 'balance'], ['Name the piece of apparatus used to measure about 50 cm³ of water.', 'measuring cylinder'],
        ['Name the piece of apparatus used to collect and measure the volume of a gas.', 'gas syringe']]); return PQ(q, [`(1) ${a}`]); }
  };
  /* Chemistry families: heading (Edexcel topic), corrected marks per real paper, sources (kinds as for Physics) */
  Object.assign(C, {
    moles() { const [x, f, mr] = pick([['water', 'H₂O', 18], ['carbon dioxide', 'CO₂', 44], ['sodium hydroxide', 'NaOH', 40], ['calcium carbonate', 'CaCO₃', 100], ['magnesium oxide', 'MgO', 40]]), k = pick([0.1, 0.2, 0.25, 0.5, 1.5, 2]), m = cl(k * mr);
      return PQ(`Calculate the number of moles in ${n(m)} g of ${x}, ${f}.\nRelative formula mass (Mr) of ${f} = ${mr}`, [`(1) ${n(m)} ÷ ${mr}`, `(1) ${n(k)} mol`], u(k, 'mol')); },
    reactMass() { const k = pick([0.1, 0.2, 0.25, 0.5]), m = cl(k * 100), o = cl(k * 56);
      return PQ(`Calcium carbonate decomposes when heated: CaCO₃ → CaO + CO₂\nCalculate the mass of calcium oxide made from ${n(m)} g of calcium carbonate.\nRelative formula masses (Mr): CaCO₃ = 100, CaO = 56`, [`(1) moles of CaCO₃ = ${n(m)} ÷ 100 = ${n(k)}`, `(1) 1 : 1 ratio, so ${n(k)} mol of CaO`, `(1) ${n(k)} × 56 = ${n(o)} g`], u(o, 'g')); } });
  const CHEM = [
    [['Key concepts in chemistry', 25.1, ['c:L:cc-mr', 'c:L:cc-pct', 'c:L:cc-conc', 'c:massCons', 'c:empirical', 'w:particles', 'w:config', 'w:groupPeriod', 'w:isotope', 'w:bonding', 'w:bondType', 'w:metalProps', 'w:L:ce-formula', 'w:L:ce-balance', 'm:L:c-atoms']],
      ['States of matter and mixtures', 7.6, ['w:states', 'w:particleDesc', 'w:separate', 'w:pure', 'd:L:cc-rf', 'p:chromPrac', 'w:L:c-separation']], ['Chemical changes', 22.4, ['w:indicator', 'w:ph', 'd:phTable', 'w:salt', 'w:gasTest', 'w:electrolysis', 'p:saltPrac', 'w:L:ce-word', 'm:L:c-reactions']],
      ['Extracting metals and equilibria', 5.0, ['w:reactivity', 'w:extract', 'w:redox', 'w:recycle', 'w:equil']]],
    [['Key concepts in chemistry', 8.0, ['c:L:cc-mr', 'c:massCons', 'w:particles', 'w:config', 'w:L:ce-formula', 'w:L:ce-balance', 'w:apparatus']], ['Groups in the periodic table', 17.0, ['w:group1', 'w:group1Prod', 'w:halogen', 'w:displace', 'w:noble', 'd:halTable', 'm:L:c-groups']],
      ['Rates of reaction and energy changes', 19.6, ['w:rateFactor', 'w:collide', 'd:meanRate', 'p:ratePrac', 'd:exo', 'p:tempPrac', 'w:catalyst', 'w:cup', 'c:L:cc-rate', 'w:apparatus', 'm:L:c-rates']],
      ['Fuels and Earth science', 15.4, ['w:alkane', 'w:crude', 'd:fracTable', 'w:combust', 'w:atmos', 'm:L:c-atmos']]]];
  const CKIND = [{ c: 8, w: 32.8, d: 8.6, p: 6, m: 1 }, { c: 8.8, w: 30.4, d: 8.8, p: 6.1, m: 1.1 }];
  /* ---------- Edexcel Combined Science Biology (1BF / 2BF), 11.11.4 ----------
     Topic marks from ChatGPT's re-tag of 16 real papers, "Key concepts" over-tagging corrected by Claude (Paper 1 about 1 in 4 belonged
     elsewhere, Paper 2 about 4 in 5: hormones, diabetes, sampling, nutrient cycles). Real papers per 60 marks: about 30 short written,
     12-14 practical method, 9 data, 5 calculation, plus the 6-mark answer. */
  const B = {
    organelle() { const [o, f] = pick([['nucleus', 'contains genetic material (DNA) that controls the cell'], ['mitochondria', 'where aerobic respiration takes place (releases energy)'], ['ribosomes', 'where proteins are made (protein synthesis)'],
        ['cell membrane', 'controls what enters and leaves the cell'], ['cell wall', 'strengthens and supports the cell'], ['chloroplasts', 'where photosynthesis takes place'], ['permanent vacuole', 'contains cell sap and keeps the cell rigid']]);
      return PQ(`State the function of the ${o}.`, [`(1) ${f}`]); },
    plantOnly() { return PQ('Give one structure found in a plant cell but not in an animal cell.', ['(1) cell wall, chloroplast, or permanent vacuole']); },
    prokaryote() { return PQ('Bacteria are prokaryotic cells.\nGive two ways a bacterial cell is different from an animal cell.', ['(1) no nucleus (DNA is loose in the cytoplasm)', '(1) has plasmids', '(1) has a cell wall', '(1) may have a flagellum', '(1) much smaller'], null, 2); },
    magnify() { const a = pick([0.02, 0.04, 0.05, 0.08, 0.1]), M = pick([40, 100, 200, 400]), I = cl(a * M);
      return PQ(`A cell is ${n(a)} mm long. It is viewed with a magnification of ×${M}.\nCalculate the length of the image.\nUse the equation: magnification = image size ÷ real size`, [`(1) ${n(a)} × ${M}`, `(1) ${n(I)} mm`], u(I, 'mm')); },
    microscope() { return Math.random() < .5 ? PQ('Give one advantage of an electron microscope compared with a light microscope.', ['(1) higher magnification or higher resolution (shows smaller structures, eg ribosomes, in more detail)'])
      : PQ('Name the part of a light microscope that is turned to bring the image into focus.', ['(1) the coarse or fine focusing knob (adjustment)']); },
    enzyme() { const [q, s] = pick([['Why are enzymes called biological catalysts?', ['(1) they speed up reactions in living things without being used up']], ['Explain why an enzyme stops working at a high temperature.', ['(1) the active site changes shape (the enzyme is denatured)', '(1) so the substrate no longer fits']],
        ['Explain why each enzyme only works on one substrate.', ['(1) the active site has a specific shape', '(1) only that substrate fits (is complementary to it)']]]); return PQ(q, s); },
    enzData() { const opt = pick([30, 35, 40, 45]), ts = [20, 30, 40, 50, 60].map(t => t === 50 && opt === 45 ? 45 : t).filter((t, i, a) => a.indexOf(t) === i); const temps = [...new Set([...ts, opt])].sort((a, b) => a - b);
      const r = temps.map(t => t === opt ? 9 : Math.max(1, 9 - Math.round(Math.abs(t - opt) / 5) * 2));
      return PQ(`The table shows the rate of an enzyme reaction at different temperatures.\n\nTemperature (°C): ${temps.join(', ')}\nRate (arbitrary units): ${r.join(', ')}\n\nUse the table to give the optimum temperature for this enzyme.`, [`(1) ${opt} °C`], u(opt, '°C')); },
    digest() { const [f, p] = pick([['proteins', 'amino acids'], ['starch', 'sugars (glucose)'], ['lipids (fats)', 'fatty acids and glycerol']]); return PQ(`State what is produced when ${f} are digested.`, [`(1) ${p}`]); },
    transport() { const [t, d] = pick([['diffusion', 'the net movement of particles from a higher concentration to a lower concentration'], ['osmosis', 'the movement of water across a partially permeable membrane from a dilute solution to a more concentrated solution'],
        ['active transport', 'the movement of substances against a concentration gradient (low to high), using energy from respiration']]); return PQ(`What is meant by ${t}?`, [`(1) ${d}`]); },
    osmoData() { const m1 = pick([2.0, 2.5, 4.0, 5.0]), p = pick([-20, -10, 10, 20, 15, -15]), m2 = cl(m1 * (1 + p / 100)); if (!Number.isInteger(cl(m2 * 100))) return null; /* 2.875 g would show as 2.88 g and give 15.2%, not 15% */
      const tis = pick(['potato', 'sweet potato', 'carrot', 'beetroot', 'parsnip']), sol = pick(p > 0 ? ['distilled water', 'a dilute sugar solution'] : ['a concentrated sugar solution', 'a strong salt solution']);
      return PQ(`A ${tis} cylinder had a mass of ${m1.toFixed(1)} g. After ${pick(['30 minutes', '45 minutes', 'an hour'])} in ${sol}, its mass was ${m2.toFixed(2)} g.\nCalculate the percentage change in mass.`, [`(1) (${m2.toFixed(2)} − ${m1.toFixed(1)}) ÷ ${m1.toFixed(1)} × 100`, `(1) ${p > 0 ? '+' : '−'}${Math.abs(p)}%`], u(p, '%')); },
    starch() { const [q, s] = pick([['Describe the test for starch and the positive result.', ['(1) add iodine solution', '(1) it turns blue-black']],
        ['Amylase breaks down starch. A student adds a drop of the mixture to iodine solution every 30 seconds.\nHow can the student tell when all the starch has been broken down?', ['(1) the iodine solution stays orange-brown (it no longer turns blue-black)']],
        ['A student investigates how pH affects the activity of amylase.\nExplain why the student puts the tubes in a water bath.', ['(1) to keep the temperature constant', '(1) because temperature also affects the rate of the enzyme']]]); return PQ(q, s); },
    enzPrac() { return PQ('Describe how a student could investigate the effect of pH on the activity of amylase.', ['(1) put drops of iodine solution on a spotting tile', '(1) mix starch solution, amylase and a buffer of known pH', '(1) every 30 seconds add a drop of the mixture to the iodine', '(1) record the time until the iodine stays orange-brown (no starch left)', '(1) repeat with buffers of different pH, keeping temperature and volumes the same'], null, 4); },
    mitosis() { return Math.random() < .5 ? PQ('Give two reasons why cells divide by mitosis.', ['(1) growth', '(1) repair of damaged tissue', '(1) replacing old cells', '(1) asexual reproduction'], null, 2)
      : PQ('How many cells are produced when one cell divides by mitosis, and how do they compare with the parent cell?', ['(1) two cells', '(1) genetically identical to the parent cell']); },
    stem() { return PQ('What is a stem cell?', ['(1) an unspecialised cell', '(1) that can divide and differentiate into different types of cell']); },
    reflex() { return PQ('Put these in the order a nerve impulse travels in a reflex arc: motor neurone, receptor, effector, relay neurone, sensory neurone.', ['(1) receptor → sensory neurone → relay neurone', '(1) → motor neurone → effector']); },
    meiosis() { return PQ('Give two differences between the cells made by meiosis and the cells made by mitosis.', ['(1) meiosis makes four cells (mitosis two)', '(1) meiosis cells have half the number of chromosomes', '(1) meiosis cells are genetically different (mitosis identical)', '(1) meiosis makes gametes'], null, 2); },
    dna() { const [q, a] = pick([['What is a gene?', 'a section of DNA that codes for a protein'], ['Describe the shape of a DNA molecule.', 'a double helix'], ['How many chromosomes are in a human body cell?', '46 (23 pairs)']]); return PQ(q, [`(1) ${a}`]); },
    cross() { const [p1, p2] = pick([['Aa', 'Aa'], ['Aa', 'aa'], ['AA', 'aa'], ['Aa', 'AA']]), kids = []; for (const x of p1) for (const y of p2) kids.push([x, y].sort().join(''));
      const rec = kids.filter(k => k === 'aa').length; return PQ(`Two parents have the genotypes ${p1} and ${p2}.\nThe allele a is recessive. Use a Punnett square to find the percentage chance that a child shows the recessive characteristic (aa).`, [`(1) offspring ${kids.join(', ')}`, `(1) ${rec * 25}%`], u(rec * 25, '%')); },
    terms() { const [t, d] = pick([['homozygous', 'two identical alleles of a gene, eg AA or aa'], ['heterozygous', 'two different alleles of a gene, eg Aa'], ['genotype', 'the alleles an organism has, eg Aa'], ['phenotype', 'the characteristic that is shown (observed)'], ['recessive', 'an allele that is only expressed when there are two copies (no dominant allele)']]);
      return PQ(`What is meant by ${t}?`, [`(1) ${d}`]); },
    natsel() { return PQ('Describe how bacteria become resistant to an antibiotic by natural selection.', ['(1) there is variation: a mutation makes some bacteria resistant', '(1) the antibiotic kills the non-resistant bacteria', '(1) the resistant bacteria survive and reproduce', '(1) they pass on the allele for resistance, so resistant bacteria become common'], null, 3); },
    evidence() { return PQ('Give two types of evidence for human evolution.', ['(1) fossils (eg of hominids such as Ardi, Lucy)', '(1) stone tools', '(1) comparing DNA'], null, 2); },
    breeding() { return PQ('Describe how a farmer could use selective breeding to produce cows that give more milk.', ['(1) choose cows (and a bull from a high-yield line) with high milk yield', '(1) breed them together', '(1) select the offspring with the highest milk yield and breed them', '(1) repeat over many generations'], null, 3); },
    gm() { return PQ('What is meant by a genetically modified (GM) organism?', ['(1) an organism that has had a gene from another organism added to its DNA']); },
    pathogen() { const [d, p] = pick([['cholera', 'a bacterium'], ['tuberculosis', 'a bacterium'], ['malaria', 'a protist'], ['HIV', 'a virus'], ['ash dieback (Chalara)', 'a fungus']]); return PQ(`What type of pathogen causes ${d}?`, [`(1) ${p}`]); },
    spread() { const [d, h] = pick([['cholera', 'drinking water contaminated with the bacteria'], ['tuberculosis', 'through the air when infected people cough or sneeze'], ['malaria', 'by mosquitoes (the vector)'], ['HIV', 'by sexual contact or sharing needles (body fluids)']]); return PQ(`How is ${d} spread?`, [`(1) ${h}`]); },
    defence() { return PQ('Give two ways the human body stops pathogens getting in.', ['(1) skin is a barrier', '(1) mucus traps pathogens and cilia move it away', '(1) stomach acid kills pathogens', '(1) lysozyme in tears kills bacteria'], null, 2); },
    vaccine() { return PQ('Explain how a vaccine protects a person from a disease.', ['(1) it contains a dead or weakened (harmless) form of the pathogen (antigens)', '(1) white blood cells make antibodies', '(1) memory cells are made', '(1) so antibodies are made quickly if the real pathogen infects'], null, 3); },
    antibiotic() { return PQ('Explain why antibiotics cannot be used to treat a cold.', ['(1) a cold is caused by a virus', '(1) antibiotics only kill bacteria']); },
    bmi() { const m = ri(55, 105), h = pick([1.5, 1.6, 1.7, 1.75, 1.8]), b = cl(m / (h * h)); return PQ(`${BMIS(m, h)}\nCalculate their BMI. Give your answer to 1 decimal place.\nBMI = mass ÷ height²`, [`(1) ${m} ÷ ${h}²`, `(1) ${b.toFixed(1)}`], num(+b.toFixed(1), b.toFixed(1), { tol: .051 })); },
    cvd() { return PQ('Give two lifestyle factors that increase the risk of cardiovascular disease.', ['(1) smoking', '(1) obesity (being overweight)', '(1) lack of exercise', '(1) a diet high in fat or salt', '(1) drinking too much alcohol'], null, 2); },
    photo() { return Math.random() < .5 ? PQ('Complete the word equation for photosynthesis: carbon dioxide + water → ______ + ______', ['(1) glucose', '(1) oxygen'])
      : PQ('Name the green substance in chloroplasts that absorbs light.', ['(1) chlorophyll']); },
    limiting() { return PQ('Give two factors that can limit the rate of photosynthesis.', ['(1) light intensity', '(1) carbon dioxide concentration', '(1) temperature'], null, 2); },
    photoPrac() { return PQ('Describe how a student could investigate the effect of light intensity on the rate of photosynthesis in pondweed.', ['(1) place the pondweed in water at different distances from a lamp', '(1) count the bubbles of oxygen (or measure the volume of gas) in a set time, eg 1 minute', '(1) keep the temperature the same, eg with a water bath or heat shield', '(1) repeat at each distance and calculate a mean'], null, 3); },
    xylem() { return Math.random() < .5 ? PQ('Describe the job of the xylem.', ['(1) transports water and mineral ions from the roots to the leaves']) : PQ('Describe the job of the phloem.', ['(1) transports sugars (sucrose) around the plant (translocation)']); },
    transpire() { return PQ('Give two conditions that increase the rate of transpiration.', ['(1) higher temperature', '(1) more wind (air movement)', '(1) lower humidity', '(1) higher light intensity'], null, 2); },
    hormone() { const [h, g, j] = pick([['insulin', 'the pancreas', 'lowers blood glucose concentration'], ['adrenaline', 'the adrenal glands'], ['thyroxine', 'the thyroid gland'], ['testosterone', 'the testes'], ['oestrogen', 'the ovaries', 'controls the menstrual cycle and female secondary sexual characteristics']]);
      if (!j) return PQ(`Name the ${h === 'testosterone' ? 'organs' : h === 'adrenaline' ? 'glands' : 'gland'} that produce${h === 'thyroxine' ? 's' : ''} ${h}.`, [`(1) ${g}`]); /* what adrenaline and thyroxine do is Higher only */
      return PQ(`Name the gland that produces ${h} and give one effect of ${h}.`, [`(1) ${g}`, `(1) ${j}`]); },
    diabetes() { return Math.random() < .5 ? PQ('Describe how type 1 diabetes is treated.', ['(1) injections of insulin']) : PQ('Give two ways type 2 diabetes can be controlled.', ['(1) a diet low in sugar (carbohydrates)', '(1) regular exercise', '(1) losing weight', '(1) medication'], null, 2); },
    homeo() { return PQ('What is meant by homeostasis?', ['(1) keeping the internal conditions of the body constant (eg temperature, blood glucose, water)']); },
    contra() { return Math.random() < .5 ? PQ('Give one advantage and one disadvantage of the condom as a contraceptive.', ['(1) advantage: protects against sexually transmitted infections, or no side effects', '(1) disadvantage: can split or tear, or must be used every time'])
      : PQ('Explain how the contraceptive pill prevents pregnancy.', ['(1) it contains hormones (oestrogen and progesterone)', '(1) that stop the ovaries releasing eggs (ovulation)']); },
    alveoli() { return PQ('Give two ways the alveoli are adapted for gas exchange.', ['(1) large surface area', '(1) thin walls (one cell thick), so a short diffusion distance', '(1) good blood supply (many capillaries)', '(1) moist surface'], null, 2); },
    blood() { const [c, j] = pick([['red blood cells', 'carry oxygen (contain haemoglobin)'], ['white blood cells', 'defend the body against pathogens'], ['platelets', 'help the blood to clot'], ['plasma', 'transports substances, eg glucose, carbon dioxide and hormones']]); return PQ(`State the job of ${c}.`, [`(1) ${j}`]); },
    vessel() { const [v, a] = pick([['arteries', 'thick, muscular, elastic walls to withstand high pressure'], ['veins', 'valves to stop blood flowing backwards'], ['capillaries', 'walls one cell thick for a short diffusion distance']]); return PQ(`Give one way ${v} are adapted to their job.`, [`(1) ${a}`]); },
    respire() { return Math.random() < .5 ? PQ('Complete the word equation for aerobic respiration: glucose + oxygen → ______ + ______', ['(1) carbon dioxide', '(1) water'])
      : PQ('Name the substance made by anaerobic respiration in human muscle cells.', ['(1) lactic acid']); },
    cardiac() { const [sv, hr, t] = CARDS(); const co = sv * hr; return PQ(`${t}\nCalculate their cardiac output.\nUse the equation: cardiac output = stroke volume × heart rate`, [`(1) ${sv} × ${hr}`, `(1) ${co} cm³ per minute`], u(co, 'cm³/min')); },
    respPrac() { return PQ('Describe how a student could investigate the rate of respiration of woodlice at different temperatures using a respirometer.', ['(1) put woodlice and soda lime (to absorb carbon dioxide) in the respirometer', '(1) place it in a water bath at a set temperature', '(1) measure how far the coloured liquid moves in a set time', '(1) repeat at different temperatures, keeping the number (mass) of woodlice the same'], null, 3); },
    quadrat() { const sq = pick([4, 5, 6, 8, 10]), cs = Array.from({ length: sq }, () => ri(2, 14)), area = pick([50, 100, 200, 500]), mean = cs.reduce((a, b) => a + b) / sq; if (!Number.isInteger(mean * 10)) return null;
      return PQ(`A student placed ${sq} quadrats, each 1 m², at random in a field of ${area} m². The numbers of daisies were:\n${cs.join(', ')}\nEstimate the number of daisies in the field.`, [`(1) mean = ${cs.reduce((a, b) => a + b)} ÷ ${sq} = ${n(mean)} per m²`, `(1) ${n(mean)} × ${area}`, `(1) ${n(mean * area)}`], num(mean * area)); },
    quadPrac() { return PQ('Describe how a student could use quadrats to estimate the number of a plant species in a field.', ['(1) place quadrats at random, eg using random number coordinates', '(1) count the plants in each quadrat', '(1) use many quadrats and calculate the mean per quadrat (per m²)', '(1) multiply the mean by the area of the field'], null, 3); },
    decomp() { const [q, a] = pick([['Name a group of organisms that break down dead leaves.', 'decomposers (bacteria and fungi)'], ['In a food chain, what is a producer?', 'an organism that makes its own food by photosynthesis (a green plant or alga)'], ['What is meant by biodiversity?', 'the variety of different species (living things) in an area']]); return PQ(q, [`(1) ${a}`]); },
    nitrate() { return PQ('State two ways the concentration of nitrates in soil can be increased.', ['(1) adding fertiliser or manure', '(1) decomposers breaking down dead organisms and waste', '(1) nitrogen-fixing bacteria (eg in the root nodules of legumes)', '(1) lightning', '(1) crop rotation with legumes'], null, 2); },
    photoData() { const ds = [10, 20, 30, 40, 50], top = pick([40, 48, 60]), b = ds.map((d, i) => Math.round(top / (1 + i * .6)));
      return PQ(`A student counted the bubbles of oxygen given off by pondweed in one minute, with a lamp at different distances.\n\nDistance from lamp (cm): ${ds.join(', ')}\nBubbles per minute: ${b.join(', ')}\n\nDescribe the relationship between the distance from the lamp and the rate of photosynthesis.`, ['(1) as the distance increases, the rate (number of bubbles) decreases', '(1) uses data from the table, eg ' + b[0] + ' bubbles at 10 cm but ' + b[4] + ' at 50 cm']); },
    pulseData() { const r = ri(60, 80), e = r + ri(30, 70); return PQ(`A student's heart rate was ${r} beats per minute at rest and ${e} beats per minute after exercise.\nCalculate the percentage increase in heart rate. Give your answer to the nearest whole number.`, [`(1) (${e} − ${r}) ÷ ${r} × 100`, `(1) ${Math.round((e - r) / r * 100)}%`], u(Math.round((e - r) / r * 100), '%')); },
    glucData() { const t = [0, 30, 60, 90, 120], pk = pick([1, 2]), g = t.map((x, i) => i === pk ? 9 : i < pk ? 5 + i * 2 : Math.max(5, 9 - (i - pk) * 2));
      return PQ(`${pick(['The table shows a person\'s blood glucose concentration after a meal.', 'A person drinks a glucose drink at time 0. The table shows their blood glucose concentration.', 'A student eats breakfast at time 0. The table shows the student\'s blood glucose concentration.', 'In a hospital test, a nurse measures a patient\'s blood glucose concentration after a sugary snack.'])}\n\nTime (minutes): ${t.join(', ')}\nBlood glucose (mmol/dm³): ${g.join(', ')}\n\nExplain why the blood glucose concentration falls after ${t[pk]} minutes.`, ['(1) the pancreas releases insulin', '(1) insulin causes glucose to be taken up by cells (or stored as glycogen in the liver and muscles)']); },
    potometer() { return PQ('Describe how a student could use a potometer to investigate the effect of wind on the rate of transpiration.', ['(1) set up the potometer with a leafy shoot cut under water (no air bubbles)', '(1) measure how far the air bubble moves in a set time', '(1) repeat with a fan on to make wind, keeping temperature and light the same', '(1) repeat each condition and calculate a mean rate'], null, 3); },
    eutro() { return PQ('Fertiliser runs off fields into a lake.\nExplain why fish in the lake may die.', ['(1) algae grow quickly and block the light', '(1) plants underneath die and are decomposed by bacteria', '(1) the bacteria use up the oxygen in the water'], null, 3); }
  };
  Object.assign(B, {
    thyroxine() { return PQ('Explain how negative feedback keeps the level of thyroxine in the blood constant.', ['(1) when the thyroxine level is low, the hypothalamus releases TRH', '(1) TRH makes the pituitary gland release TSH', '(1) TSH makes the thyroid gland release thyroxine', '(1) when the thyroxine level is high, the release of TRH (and so TSH) is inhibited'], null, 3); },
    adrenaline() { return PQ('Explain how adrenaline prepares the body for fight or flight.', ['(1) increases heart rate', '(1) increases blood pressure', '(1) increases blood flow to the muscles', '(1) raises blood glucose (the liver turns glycogen into glucose)'], null, 3); },
    clomifene() { return PQ('Explain how clomifene therapy can help a woman who does not ovulate to become pregnant.', ['(1) it increases the release of FSH and LH', '(1) so eggs mature and are released (ovulation)']); } });
  const BIO = [
    [['Key concepts in biology', 23.2, ['w:organelle', 'w:plantOnly', 'w:prokaryote', 'c:magnify', 'c:L:bc-mag', 'w:microscope', 'w:enzyme', 'd:enzData', 'w:digest', 'w:transport', 'd:osmoData', 'c:L:bc-osmosis', 'p:starch', 'p:enzPrac', 'm:L:b-cells']],
      ['Cells and control', 4.2, ['w:mitosis', 'w:stem', 'w:reflex', 'm:L:b-nerves']], ['Genetics', 9.4, ['w:meiosis', 'w:dna', 'c:cross', 'w:terms', 'm:L:b-genes']],
      ['Natural selection and genetic modification', 6.1, ['w:natsel', 'w:evidence', 'p:breeding', 'w:gm']], ['Health, disease and medicines', 17.0, ['w:pathogen', 'w:spread', 'w:defence', 'w:vaccine', 'w:antibiotic', 'c:bmi', 'w:cvd', 'm:L:b-disease', 'd:L:bc-mean']]],
    [['Key concepts in biology', 4.8, ['w:organelle', 'c:magnify', 'w:microscope', 'd:osmoData', 'w:transport']], ['Plant structures and their functions', 12.5, ['w:photo', 'w:limiting', 'p:photoPrac', 'd:photoData', 'w:xylem', 'w:transpire', 'p:potometer', 'm:L:b-plants']],
      ['Animal coordination, control and homeostasis', 12.8, ['w:hormone', 'w:diabetes', 'd:glucData', 'w:homeo', 'w:contra', 'm:L:b-hormones']],
      ['Exchange and transport in animals', 16.7, ['w:alveoli', 'w:blood', 'w:vessel', 'w:respire', 'c:cardiac', 'd:pulseData', 'p:respPrac', 'm:L:b-heart']], ['Ecosystems and material cycles', 13.3, ['c:quadrat', 'p:quadPrac', 'w:decomp', 'w:nitrate', 'w:eutro', 'm:L:b-ecology']]]];
  const BKIND = [{ c: 5, w: 30.1, d: 9.9, p: 11.5, m: .5 }, { c: 4.6, w: 30.8, d: 8.5, p: 13.8, m: .2 }];
  function selfTest(n = 300) {
    const bad = [];
    for (const k of Object.keys(G)) for (let i = 0; i < n; i++) for (const nc of [true, false]) {
      let g; try { g = G[k](nc); } catch (e) { bad.push([k, 'threw', e.message]); continue; }
      if (!g) continue;
      if (!g.q || !g.s.length || g.s.some(l => !/^[BMAPC]1 /.test(l))) bad.push([k, 'shape', g.q]);
      if (/NaN|undefined|Infinity/.test(g.q + g.s.join(''))) bad.push([k, 'NaN', g.q, g.s.join(' | ')]);
      if (g.a && (typeof g.a.v !== 'number' || !isFinite(g.a.v))) bad.push([k, 'answer', g.q]);
    }
    for (const [h, , , , srcs] of FAM_H) for (const sn of srcs) if (sn.startsWith('L:') ? !LEARN.TOPIC[sn.slice(2)] : !G[sn]) bad.push([h, 'missing Higher source', sn]);
    /* physics: every family source must exist and build, schemes use (1) per point */
    for (const fams of [...PHYS, ...CHEM, ...BIO, [...Object.entries(HI_SCI).map(([h, srcs]) => [h, 0, srcs])]]) for (const [h, , srcs] of fams) for (const s of srcs) {
      const name = s.slice(2); if (name.startsWith('L:')) { if (!LEARN.TOPIC[name.slice(2)]) bad.push([h, 'missing bank topic', name]); continue; }
      const [fn, arg] = name.split(':'), gf = P[fn] || C[fn] || B[fn]; if (!gf) { bad.push([h, 'missing generator', fn]); continue; }
      for (let i = 0; i < n / 10; i++) { let g; try { g = gf(arg); } catch (e) { bad.push([fn, 'threw', e.message]); break; } if (!g) continue;
        if (!g.q || !g.s.length || g.s.some(l => !/^\(1\) /.test(l)) || (g.any && g.any > g.s.length)) bad.push([fn, 'shape', g.q]);
        if (/NaN|undefined|Infinity/.test(g.q + g.s.join(''))) bad.push([fn, 'NaN', g.q]);
        if (g.a && (typeof g.a.v !== 'number' || !isFinite(g.a.v))) bad.push([fn, 'answer', g.q]); }
    }
    /* science shared setups (16 Dec 2026): every setup builds, one mark per scheme line, a topic its paper has */
    for (const [tr, FM] of [['physics', PHYS], ['chemistry', CHEM], ['biology', BIO]]) SETS[tr].forEach((st, j) => {
      if (!FM[st.k] || !FM[st.k].some(f => f[0] === st.t)) bad.push([tr + j, 'topic', st.t]);
      for (let i = 0; i < n / 10; i++) { let r; try { r = st.f(); } catch (e) { bad.push([tr + j, 'threw', e.message]); break; } if (!r) continue;
        for (const p of r.parts) { if (!p.q || !p.s.length || p.s.some(l => !/^\(1\) /.test(l)) || (p.any && p.any > p.s.length)) bad.push([tr + j, 'shape', p.q]);
          if (/NaN|undefined|Infinity/.test((r.ctx || '') + p.q + p.s.join(''))) bad.push([tr + j, 'NaN', p.q]); if (p.a && (typeof p.a.v !== 'number' || !isFinite(p.a.v))) bad.push([tr + j, 'answer', p.q]); } } });
    return { ok: !bad.length, bad: bad.slice(0, 20), gens: Object.keys(G).length + Object.keys(P).length };
  }
  /* ---------- shared-setup questions (11.12.9, rebuilt 11.12.10 from the real papers) ----------
     What the 48 real 1SC0 Foundation papers (science-patterns-work/question_part_index_v2.tsv and the question paper texts) show:
     a question keeps to one topic and has about 3 lettered parts; each lettered part is its own short setup worth about 3 marks
     ("A cyclist has a mass of 64 kg." then (i), (ii)), and about 1.7 sub-parts share each setup. Chemistry questions more often
     follow one substance or one experiment all the way through ("The student repeated the experiment ..."), and so do some
     Biology and Physics practicals. So there are two shapes here:
       mini  = one lettered part with its own setup, numbered (a)(i), (a)(ii); it joins the other parts of its topic
       whole = a whole question on one substance or experiment, each part its own letter
     The setups are the ones that keep coming back in those papers (cyclists, stopping distances, half-life tables, ripple tanks,
     density of a stone, kettles, compasses, the National Grid, group 1 in water, rates with marble chips, diabetes, enzymes and pH,
     potato osmosis, quadrats, selective breeding), written in Archeron's own words with fresh numbers each time.
     Parts aim at the slips the examiner reports and Runo's own record show: the square root when finding speed from kinetic
     energy, density the right way up and from a rise in water level, cm to m before a spring constant, osmosis % change over the
     START mass, balancing equations. b lists the one-liner sources a setup replaces, so the paper does not ask the same thing twice.
     A part: k kind (c calculation, w written, d data, p practical), q text, s scheme (one line per mark), a auto answer, any = "any n of". */
  const SP = (k, q, s, a, any, fig) => ({ k, q, s, a, any, fig });
  const MINI = (ctx, ...parts) => ({ ctx, parts }), WHOLE = (...parts) => ({ whole: true, parts });
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const SETS = {
    physics: [
      /* figure setups (11.13.0): about 1 part in 6 on a real paper is built on a graph or diagram */
      { k: 0, t: 'Motion and forces', b: [], f: () => { const [v, t1] = pick([[10, 5], [12, 4], [16, 4], [20, 5], [12, 6]]), t2 = t1 + pick([6, 10]), g = { t: 'graph', xs: [0, t1, t2], ys: [0, v, v], xmax: t2, xstep: 2, ymax: Math.ceil((v + 2) / 4) * 4, ystep: 2, xl: 'time in s', yl: 'velocity in m/s' };
        return MINI('The graph shows how the velocity of a car changes during a short journey.',
          SP('c', `Use the graph to find the velocity of the car at ${t2 - 1} s.`, [`(1) ${v} m/s`], u(v, 'm/s'), null, g),
          SP('c', `Calculate the acceleration of the car in the first ${t1} s.\nUse the equation: acceleration = change in velocity ÷ time`, [`(1) ${v} ÷ ${t1}`, `(1) ${n(v / t1)} m/s²`], u(v / t1, 'm/s²'), null, g),
          SP('c', `Calculate the distance the car travels between ${t1} s and ${t2} s.`, [`(1) ${v} × ${t2 - t1}`, `(1) ${v * (t2 - t1)} m`], u(v * (t2 - t1), 'm'), null, g)); } },
      { k: 0, t: 'Motion and forces', b: [], f: () => { const [d, t] = pick([[100, 20], [120, 40], [150, 50], [200, 40]]), st = d % 20 ? 25 : 20, g = { t: 'graph', xs: [0, t, t + 20], ys: [0, d, d], xmax: t + 20, xstep: 10, ymax: Math.ceil((d + 1) / st) * st, ystep: st, xl: 'time in s', yl: 'distance in m' };
        return MINI('The graph shows the distance a student walks from home.',
          SP('c', `Calculate the speed of the student in the first ${t} s.\nUse the equation: average speed = distance ÷ time`, [`(1) ${d} ÷ ${t}`, `(1) ${n(d / t)} m/s`], u(d / t, 'm/s'), null, g),
          SP('w', `Describe the motion of the student between ${t} s and ${t + 20} s.`, ['(1) the student is stationary (not moving)'], null, null, g)); } },
      { k: 0, t: 'Radioactivity', b: [], f: () => { const A0 = pick([800, 1000, 1200, 1600]), T = pick([2, 4, 10]), xs = [], ys = []; for (let i = 0; i <= 10; i++) { xs.push(cl(i * T / 4)); ys.push(Math.round(A0 * Math.pow(2, -i / 4))); }
        const g = { t: 'graph', xs, ys, xmax: cl(2.5 * T), xstep: cl(T / 2), ymax: A0, ystep: A0 / 8, xl: 'time in hours', yl: 'activity in Bq' };
        return MINI('The graph shows how the activity of a radioactive sample changes with time.',
          SP('c', 'Use the graph to find the half-life of the sample.', [`(1) the time for the activity to fall from ${A0} to ${A0 / 2} Bq`, `(1) ${T} hours`], u(T, 'hours'), null, g),
          SP('c', `Calculate the activity of the sample after ${2 * T} hours.`, [`(1) two half-lives, ${A0} → ${A0 / 2} → ${A0 / 4}`, `(1) ${A0 / 4} Bq`], u(A0 / 4, 'Bq'), null, g)); } },
      { k: 0, t: 'Waves', b: [], f: () => { const [f, l] = pick([[2, 0.5], [4, 1.5], [5, 0.4], [10, 0.2]]), g = { t: 'wave', lab: ['A', 'B', 'C'] };
        return MINI(`The diagram shows a wave on a rope. The wave has a frequency of ${f} Hz and a wavelength of ${l} m.`,
          SP('w', 'Which letter shows the amplitude of the wave?', ['(1) A'], null, null, g),
          SP('w', 'Which letter shows the wavelength of the wave?', ['(1) B'], null, null, g),
          SP('c', 'Calculate the speed of the wave.\nUse the equation: wave speed = frequency × wavelength', [`(1) ${f} × ${l}`, `(1) ${n(f * l)} m/s`], u(f * l, 'm/s'), null, g)); } },
      { k: 1, t: 'Forces and matter', b: [], f: () => { const k = pick([20, 40, 50, 60]), xs = [0, 0.05, 0.1, 0.15, 0.2], ys = [0, cl(k * 0.05), cl(k * 0.1), cl(k * 0.15), cl(k * 0.17)], g = { t: 'graph', xs, ys, xmax: 0.2, xstep: 0.05, ymax: cl(k / 5), ystep: cl(k / 20), xl: 'extension in m', yl: 'force in N', pts: false };
        return MINI('A student hangs masses on a spring and measures the extension. The graph shows the results.',
          SP('c', 'Use the graph to find the force when the extension is 0.10 m.', [`(1) ${n(k * 0.1)} N`], u(k * 0.1, 'N'), null, g),
          SP('c', 'Calculate the spring constant of the spring.\nUse the equation: force = spring constant × extension', [`(1) ${n(k * 0.1)} ÷ 0.10`, `(1) ${k} N/m`], u(k, 'N/m'), null, g),
          SP('w', 'Give the name of the point where the line stops being straight.', ['(1) the limit of proportionality'], null, null, g)); } },
      { k: 1, t: 'Electricity and circuits', b: [], f: () => { const R = pick([4, 5, 10, 20]), I = v => cl(v / R), g = { t: 'graph', xs: [0, 2, 4, 6], ys: [0, I(2), I(4), I(6)], xmax: 6, xstep: 1, ymax: cl(I(6) + I(1)), ystep: I(1), xl: 'potential difference in V', yl: 'current in A' };
        return MINI('The graph shows how the current in a resistor changes with the potential difference across it.',
          SP('c', 'Use the graph to find the current when the potential difference is 4 V.', [`(1) ${n(I(4))} A`], u(I(4), 'A'), null, g),
          SP('c', 'Calculate the resistance of the resistor.\nUse the equation: potential difference = current × resistance', [`(1) 4 ÷ ${n(I(4))}`, `(1) ${R} Ω`], u(R, 'Ω'), null, g),
          SP('w', 'Describe the relationship between current and potential difference for the resistor.', ['(1) directly proportional (a straight line through the origin)'], null, null, g)); } },
      { k: 1, t: 'Electricity and circuits', b: [], f: () => { const I = pick([0.2, 0.5, 1.5, 2]), t = pick([30, 60, 120]), g = { t: 'circuit', k: 'series', c: ['resistor', 'lamp'], lab: ['R', 'L'], a: true, v: 1 };
        return MINI('The diagram shows a circuit with a resistor R, a lamp L, an ammeter and a voltmeter.',
          SP('w', 'What does the voltmeter in the diagram measure?', ['(1) the potential difference across the resistor R'], null, null, g),
          SP('c', `The ammeter reads ${I} A. Calculate the charge that flows in ${t} s.\nUse the equation: charge = current × time`, [`(1) ${I} × ${t}`, `(1) ${n(I * t)} C`], u(I * t, 'C'), null, g)); } },
      { k: 1, t: 'Electricity and circuits', b: [], f: () => { const g = { t: 'circuit', k: 'parallel', c: ['lamp', 'lamp'], lab: ['X', 'Y'], a: true };
        return MINI('The diagram shows two lamps, X and Y, connected in parallel.',
          SP('w', 'Lamp X breaks. Explain what happens to lamp Y.', ['(1) lamp Y stays on', '(1) because there is still a complete circuit (loop) through lamp Y'], null, null, g)); } },
      { k: 1, t: 'Particle model', b: [], f: () => { const v1 = pick([40, 50, 60]), dv = pick([10, 15, 20, 25]), r = pick([2, 2.5, 3]), m = cl(r * dv), g = { t: 'cyl', v: [v1, v1 + dv], max: 100, step: 5 };
        return MINI(`A student finds the density of a small stone of mass ${n(m)} g. The diagram shows the water in a measuring cylinder before and after the stone is added.`,
          SP('c', 'Use the diagram to find the volume of the stone.', [`(1) ${v1 + dv} − ${v1}`, `(1) ${dv} cm³`], u(dv, 'cm³'), null, g),
          SP('c', 'Calculate the density of the stone.\nUse the equation: density = mass ÷ volume', [`(1) ${n(m)} ÷ ${dv}`, `(1) ${n(r)} g/cm³`], u(r, 'g/cm³'), null, g)); } },
      { k: 0, t: 'Motion and forces', b: ['c:L:p-speed', 'd:dt'], f: () => { const v = pick([4, 5, 6, 8]), t = pick([20, 30, 40]), d2 = v * pick([150, 250, 300]);
        return MINI(`A cyclist travels ${v * t} m along a flat road in ${t} s at a steady speed.`,
          SP('c', 'Calculate the speed of the cyclist.\nUse the equation: average speed = distance ÷ time', [`(1) ${v * t} ÷ ${t}`, `(1) ${v} m/s`], u(v, 'm/s')),
          SP('c', `How long does the cyclist take to travel ${d2} m at the same speed?`, [`(1) time = distance ÷ speed, eg ${d2} ÷ ${v}`, `(1) ${d2 / v} s`], u(d2 / v, 's'))); } },
      { k: 0, t: 'Motion and forces', b: ['c:L:p-accel', 'd:acc', 'c:L:p-newton2'], f: () => { const m = pick([800, 1000, 1200, 1500]), a = pick([1.5, 2, 2.5, 3]), t = pick([4, 6, 8]), u0 = pick([0, 5, 10]), v = cl(u0 + a * t), F = cl(m * a);
        return MINI(`A car of mass ${m} kg speeds up from ${u0} m/s to ${n(v)} m/s in ${t} s.`,
          SP('c', 'Calculate the acceleration of the car.\nUse the equation: acceleration = change in velocity ÷ time', [`(1) (${n(v)} − ${u0}) ÷ ${t}`, `(1) ${n(a)} m/s²`], u(a, 'm/s²')),
          SP('c', 'Calculate the resultant force on the car.\nUse the equation: force = mass × acceleration', [`(1) ${m} × ${n(a)}`, `(1) ${n(F)} N`], u(F, 'N'))); } },
      { k: 0, t: 'Motion and forces', b: ['w:stopping'], f: () => { const [v, th, br] = pick([[13, 9, 14], [18, 12, 24], [22, 15, 38]]);
        return MINI(`A car is travelling at ${v} m/s. The driver sees a hazard and stops the car.\nThe thinking distance is ${th} m and the braking distance is ${br} m.`,
          SP('c', 'Calculate the stopping distance of the car.', [`(1) ${th} + ${br} = ${th + br} m`], u(th + br, 'm')),
          SP('w', 'Give two factors that would increase the thinking distance.', ['(1) the driver is tired', '(1) the driver has drunk alcohol or taken drugs', '(1) the driver is distracted, eg by a phone', '(1) a greater speed'], null, 2),
          SP('w', 'Explain why the braking distance is greater when the road is wet.', ['(1) there is less friction (grip) between the tyres and the road', '(1) so the car takes further to stop'])); } },
      { k: 0, t: 'Motion and forces', b: [], f: () => MINI('A student lets a trolley roll down a ramp. The student wants to find the average speed of the trolley.',
          SP('p', 'Describe how the student could find the average speed of the trolley as it rolls down the ramp.', ['(1) measure the length of the ramp with a metre rule', '(1) time the trolley from top to bottom with a stopwatch (or use light gates)', '(1) average speed = distance ÷ time']),
          SP('p', 'The student repeats the experiment with the ramp at different heights.\nGive one variable the student must keep the same.', ['(1) the same trolley (mass), or the same length of ramp, or releasing it from the same point without pushing'])) },
      { k: 0, t: 'Conservation of energy', b: ['c:L:p-ke'], f: () => { const m = pick([50, 60, 72, 80]), v = pick([5, 6, 8, 10]), v2 = pick([3, 4, 5, 6]), K = cl(0.5 * m * v * v), K2 = cl(0.5 * m * v2 * v2);
        return MINI(`A cyclist and bicycle have a total mass of ${m} kg.`,
          SP('c', `Calculate their kinetic energy when they travel at ${v} m/s.\nUse the equation: kinetic energy = ½ × mass × (speed)²`, [`(1) ½ × ${m} × ${v}² (square the speed first)`, `(1) ${n(K)} J`], u(K, 'J')),
          SP('c', `Later, their kinetic energy is ${n(K2)} J.\nCalculate their speed.`, [`(1) (speed)² = 2 × ${n(K2)} ÷ ${m} = ${v2 * v2}`, `(1) square root taken`, `(1) ${v2} m/s (${v2 * v2} without the square root scores 1)`], u(v2, 'm/s'))); } },
      { k: 0, t: 'Conservation of energy', b: ['c:L:p-gpe', 'w:stores'], f: () => { const m = pick([50, 60, 70]), h = pick([20, 40, 50]), E = m * 10 * h;
        return MINI(`A skier of mass ${m} kg stands at the top of a slope that is ${h} m high.\ngravitational field strength = 10 N/kg`,
          SP('c', 'Calculate the gravitational potential energy the skier has gained by being at this height.\nUse the equation: change in GPE = mass × gravitational field strength × change in height', [`(1) ${m} × 10 × ${h}`, `(1) ${E} J`], u(E, 'J')),
          SP('w', 'The skier goes down the slope.\nDescribe the energy transfers.', ['(1) the gravitational potential energy store decreases', '(1) the kinetic energy store increases', '(1) some energy is dissipated by friction, heating the surroundings'], null, 2)); } },
      { k: 0, t: 'Conservation of energy', b: ['w:insulate'], f: () => MINI('A family wants to waste less energy at home and use more renewable energy.',
          SP('w', 'Name two non-renewable energy resources.', ['(1) coal', '(1) oil', '(1) natural gas', '(1) nuclear fuel'], null, 2),
          SP('w', 'Give one advantage and one disadvantage of generating electricity with wind turbines.', ['(1) advantage: renewable, or no carbon dioxide when generating, or no fuel to pay for', '(1) disadvantage: no electricity when there is no wind, or noise, or spoils the view']),
          SP('w', 'Give two ways of reducing unwanted energy transfers from the house.', ['(1) loft insulation', '(1) cavity wall insulation', '(1) double glazing', '(1) draught excluders'], null, 2)) },
      { k: 0, t: 'Waves', b: ['c:wspeed', 'w:wtype'], f: () => { const t = pick([0.5, 1, 2, 3]), d = cl(340 * t);
        return MINI(`A sound wave travels ${n(d)} m through air in ${n(t)} s.`,
          SP('c', 'Calculate the speed of sound in air.\nUse the equation: speed = distance ÷ time', [`(1) ${n(d)} ÷ ${n(t)}`, '(1) 340 m/s'], u(340, 'm/s')),
          SP('w', 'Sound waves are longitudinal. Light waves are transverse.\nDescribe the difference between longitudinal and transverse waves.', ['(1) longitudinal: the vibrations are parallel to the direction the wave transfers energy', '(1) transverse: the vibrations are at right angles to the direction the wave transfers energy'])); } },
      { k: 0, t: 'Waves', b: ['c:L:p-wave'], f: () => { const f = pick([2, 3, 4, 5]), lc = pick([2, 3, 4, 5]), vs = cl(f * lc / 100);
        return MINI('A student uses a ripple tank to study water waves.',
          SP('d', `The student counts ${f * 10} waves passing a point in 10 s.\nCalculate the frequency of the waves.`, [`(1) ${f * 10} ÷ 10`, `(1) ${f} Hz`], u(f, 'Hz')),
          SP('d', `The distance across 5 waves is ${5 * lc} cm.\nCalculate the wavelength in metres.`, [`(1) ${5 * lc} ÷ 5 = ${lc} cm`, `(1) ${n(lc / 100)} m`], u(cl(lc / 100), 'm')),
          SP('c', 'Calculate the speed of the waves.\nUse the equation: wave speed = frequency × wavelength', [`(1) ${f} × ${n(lc / 100)}`, `(1) ${n(vs)} m/s`], u(vs, 'm/s'))); } },
      { k: 0, t: 'Waves', b: ['w:wdef'], f: () => { const f = pick([2, 4, 5]), v = f * pick([2, 3, 4]), lam = v / f;
        return MINI(`A wave on the sea has a frequency of ${f} Hz and travels at ${v} m/s.`,
          SP('c', 'Calculate the wavelength of the wave.\nUse the equation: wave speed = frequency × wavelength', [`(1) wavelength = wave speed ÷ frequency, eg ${v} ÷ ${f}`, `(1) ${n(lam)} m`], u(lam, 'm')),
          SP('w', 'What is meant by the amplitude of a wave?', ['(1) the maximum displacement of a point on the wave from its undisturbed (rest) position'])); } },
      { k: 0, t: 'Radioactivity', b: ['d:half', 'd:halfTable'], f: () => { const A = pick([800, 960, 1280, 1600]), h = pick([2, 5, 10, 15]);
        return MINI(`The table shows how the activity of a radioactive sample changes.\n\nTime (minutes): 0, ${h}, ${2 * h}\nActivity (Bq): ${A}, ${A / 2}, ${A / 4}`,
          SP('d', 'Use the table to find the half-life of the sample.', [`(1) ${h} minutes`], u(h, 'minutes')),
          SP('c', `Calculate the activity of the sample after ${4 * h} minutes.`, [`(1) 4 half-lives, eg ${A} → ${A / 2} → ${A / 4} → ${A / 8}`, `(1) ${A / 16} Bq`], u(A / 16, 'Bq'))); } },
      { k: 0, t: 'Radioactivity', b: ['w:radProp'], f: () => MINI('A teacher uses a radioactive source to show the class how far beta radiation can travel.',
          SP('w', 'Beta radiation is stopped by a few millimetres of aluminium.\nName the type of nuclear radiation that would pass through the aluminium.', ['(1) gamma']),
          SP('w', 'Give two safety precautions the teacher should take when using the source.', ['(1) handle it with tongs', '(1) hold it at arm\'s length, away from the body', '(1) keep it in a lead-lined box when not in use', '(1) keep the time it is out as short as possible', '(1) never point it at anyone'], null, 2)) },
      { k: 0, t: 'Radioactivity', b: ['w:atom'], f: () => { const [el, Z, A, rad] = pick([['carbon', 6, 14, 'beta'], ['strontium', 38, 90, 'beta'], ['iodine', 53, 131, 'beta'], ['americium', 95, 241, 'alpha']]);
        return MINI(`An atom of ${el}-${A} has ${Z} protons in its nucleus.`,
          SP('w', 'State the number of neutrons in this atom.', [`(1) ${A - Z}`], num(A - Z)),
          SP('w', `There are other isotopes of ${el}.\nWhat is meant by isotopes?`, ['(1) atoms of the same element (same number of protons)', '(1) with different numbers of neutrons']),
          SP('w', `${cap(el)}-${A} emits ${rad} particles.\nWhat is ${rad === 'alpha' ? 'an alpha' : 'a beta'} particle?`, [rad === 'alpha' ? '(1) two protons and two neutrons (a helium nucleus)' : '(1) a fast-moving electron (from the nucleus)'])); } },
      { k: 0, t: 'Light and the electromagnetic spectrum', b: ['w:emUse', 'w:emHarm', 'w:emOrder'], f: () => MINI('X-rays and ultraviolet are both part of the electromagnetic spectrum.',
          SP('w', 'Give one use of X-rays.', ['(1) medical images of bones, or airport security scanners']),
          SP('w', 'Give one harmful effect of ultraviolet on the human body.', ['(1) sunburn, skin cancer, damage to skin cells or damage to the eyes']),
          SP('w', 'Which has the higher frequency, X-rays or ultraviolet?', ['(1) X-rays'])) },
      { k: 1, t: 'Electricity and circuits', b: ['c:L:p-ohm', 'd:resTab', 'c:L:p-charge'], f: () => { const R = pick([4, 5, 8, 10, 12]), I = pick([0.5, 1.5, 2]), V = cl(R * I), t = pick([30, 60, 120]), Q = cl(I * t);
        return MINI(`A lamp is connected to a ${n(V)} V supply. The current in the lamp is ${n(I)} A.`,
          SP('c', 'Calculate the resistance of the lamp.\nUse the equation: potential difference = current × resistance', [`(1) resistance = ${n(V)} ÷ ${n(I)}`, `(1) ${R} Ω`], u(R, 'Ω')),
          SP('c', `Calculate the charge that flows through the lamp in ${t} s.\nUse the equation: charge = current × time`, [`(1) ${n(I)} × ${t}`, `(1) ${n(Q)} C`], u(Q, 'C'))); } },
      { k: 1, t: 'Electricity and circuits', b: ['c:L:p-power-vi', 'c:L:p-energy-pt', 'w:plug'], f: () => { const I = pick([8, 10, 12]), P = 230 * I, t = pick([60, 120, 180]), E = P * t;
        return MINI(`An electric kettle is connected to the 230 V mains supply. The current in the kettle is ${I} A.`,
          SP('c', 'Calculate the power of the kettle.\nUse the equation: power = current × potential difference', [`(1) ${I} × 230`, `(1) ${P} W`], u(P, 'W')),
          SP('c', `Calculate the energy transferred by the kettle in ${t} s.\nUse the equation: energy transferred = power × time`, [`(1) ${P} × ${t}`, `(1) ${E} J`], u(E, 'J')),
          SP('w', 'State the colour of the earth wire in the kettle\'s plug.', ['(1) green and yellow (stripes)'])); } },
      { k: 1, t: 'Electricity and circuits', b: ['p:ivPrac'], f: () => MINI('A student investigates how the current in a filament lamp changes with the potential difference across it.',
          SP('p', 'Name the meter used to measure the potential difference across the lamp, and state how it is connected.', ['(1) voltmeter', '(1) in parallel with the lamp']),
          SP('w', 'Describe how the resistance of the filament lamp changes as the current increases, and explain why.', ['(1) the resistance increases', '(1) because the filament gets hotter'])) },
      { k: 1, t: 'Particle model', b: ['c:L:p-density'], f: () => { const [a, b, c] = pick([[2, 3, 4], [2, 2, 5], [3, 4, 5], [2, 5, 6]]), V = a * b * c, rho = pick([2.7, 7.9, 8.9]), M = cl(rho * V);
        return MINI(`A metal block measures ${a} cm by ${b} cm by ${c} cm. Its mass is ${n(M)} g.`,
          SP('c', 'Calculate the volume of the block.', [`(1) ${a} × ${b} × ${c} = ${V} cm³`], u(V, 'cm³')),
          SP('c', 'Calculate the density of the metal.\nUse the equation: density = mass ÷ volume', [`(1) ${n(M)} ÷ ${V} (mass on top)`, `(1) ${n(rho)} g/cm³`], u(rho, 'g/cm³'))); } },
      { k: 1, t: 'Particle model', b: ['p:densPrac'], f: () => { const vol = pick([10, 12, 15, 20]), rho = pick([2.5, 3]), ms = cl(rho * vol), w0 = pick([40, 50, 60]);
        return MINI(`A student finds the density of a small stone. The stone has a mass of ${n(ms)} g.\nWhen the stone is lowered into a measuring cylinder of water, the water level rises from ${w0} cm³ to ${w0 + vol} cm³.`,
          SP('c', 'Calculate the density of the stone.', [`(1) volume = ${w0 + vol} − ${w0} = ${vol} cm³`, `(1) ${n(ms)} ÷ ${vol}`, `(1) ${n(rho)} g/cm³`], u(rho, 'g/cm³')),
          SP('p', 'Give one reason why the student should read the water level at eye level.', ['(1) to avoid parallax error, so the reading is accurate'])); } },
      { k: 1, t: 'Particle model', b: ['c:shc'], f: () => { const m = pick([0.5, 1, 2]), dT = pick([10, 20, 25]), E = cl(m * 900 * dT);
        return MINI(`A student heats a ${n(m)} kg block of aluminium. Its temperature rises by ${dT} °C.\nThe specific heat capacity of aluminium is 900 J/kg °C.`,
          SP('c', 'Calculate the energy transferred to the block.\nUse the equation: change in thermal energy = mass × specific heat capacity × change in temperature', [`(1) ${n(m)} × 900 × ${dT}`, `(1) ${n(E)} J`], u(E, 'J')),
          SP('p', 'The student wraps the block in insulation.\nSuggest why.', ['(1) to reduce the energy transferred to the surroundings, so the result is more accurate'])); } },
      { k: 1, t: 'Particle model', b: ['w:state', 'w:gasP'], f: () => MINI('Water can be a solid, a liquid or a gas.',
          SP('w', 'Describe two differences between the particles in liquid water and the particles in steam.', ['(1) the particles in steam are much further apart', '(1) the particles in steam move faster and more freely (randomly)']),
          SP('w', 'What happens to the temperature of water while it is boiling?', ['(1) it stays the same (until all the water has boiled)'])) },
      { k: 1, t: 'Forces and matter', b: ['c:L:p-spring', 'd:springTab', 'p:springPrac', 'w:elastic'], f: () => { const k = pick([20, 25, 40, 50]), e = cl(100 / k);
        return MINI(`A student hangs weights on a spring and measures its extension.\n\nForce (N): 0, 1, 2, 3, 4\nExtension (cm): 0, ${[1, 2, 3, 4].map(F => n(cl(F * e))).join(', ')}`,
          SP('d', 'Calculate the spring constant of the spring.\nUse the equation: force = spring constant × extension', [`(1) extension in metres, eg ${n(cl(4 * e))} cm = ${n(cl(4 * e / 100))} m`, `(1) 4 ÷ ${n(cl(4 * e / 100))}`, `(1) ${k} N/m`], u(k, 'N/m')),
          SP('w', 'When the weights are removed, the spring goes back to its original length.\nWhat name is given to this type of deformation?', ['(1) elastic (deformation)'])); } },
      { k: 1, t: 'Energy: forces doing work', b: ['c:L:p-work', 'c:L:p-power-e'], f: () => { const m = pick([50, 80, 120, 200]), h = pick([2, 3, 5]), t = pick([4, 5, 10]), W = m * 10, E = W * h, P = cl(E / t);
        return MINI(`A truck lifts a box of mass ${m} kg through a height of ${h} m in ${t} s.\ngravitational field strength = 10 N/kg`,
          SP('c', 'Calculate the weight of the box.\nUse the equation: weight = mass × gravitational field strength', [`(1) ${m} × 10`, `(1) ${W} N`], u(W, 'N')),
          SP('c', 'Calculate the work done lifting the box.\nUse the equation: work done = force × distance moved in the direction of the force', [`(1) ${W} × ${h}`, `(1) ${E} J`], u(E, 'J')),
          SP('c', 'Calculate the power used to lift the box.\nUse the equation: power = work done ÷ time', [`(1) ${E} ÷ ${t}`, `(1) ${n(P)} W`], u(P, 'W'))); } },
      { k: 1, t: 'Energy: forces doing work', b: [], f: () => { const W = pick([500, 600, 700]), h = pick([3, 4, 5]), t = pick([4, 5, 6]), E = W * h, P = cl(E / t);
        return MINI(`A student with a weight of ${W} N runs up a flight of stairs ${h} m high in ${t} s.`,
          SP('c', 'Calculate the work done by the student.', [`(1) ${W} × ${h}`, `(1) ${E} J`], u(E, 'J')),
          SP('c', 'Calculate the student\'s power.', [`(1) ${E} ÷ ${t}`, `(1) ${n(P)} W`], u(P, 'W')),
          SP('p', 'Identify one source of error when timing the run.', ['(1) human reaction time in starting and stopping the stopwatch'])); } },
      { k: 1, t: 'Magnetism and the motor effect', b: ['w:field'], f: () => MINI('A student uses a plotting compass to find the shape of the magnetic field around a bar magnet.',
          SP('p', 'Describe how the student can use the compass to draw the field lines.', ['(1) put the compass near the magnet and mark the direction the needle points', '(1) move the compass to the mark and repeat, then join the marks into a line']),
          SP('w', 'In which direction do the field lines point outside the magnet?', ['(1) from the north pole to the south pole']),
          SP('w', 'Give one difference between a permanent magnet and an induced magnet.', ['(1) a permanent magnet makes its own magnetic field; an induced magnet is only magnetic when it is in a magnetic field'])) },
      { k: 1, t: 'Electromagnetic induction', b: ['w:induce'], f: () => MINI('Electricity is sent around the country by the National Grid.',
          SP('w', 'Explain why the National Grid transmits electricity at a very high potential difference.', ['(1) the current is lower', '(1) so less energy is wasted heating the cables']),
          SP('w', 'Name the type of transformer used to lower the potential difference before electricity reaches homes.', ['(1) step-down transformer'])) }],
    chemistry: [
      { k: 1, t: 'Rates of reaction and energy changes', b: [], f: () => { const s = pick([1, 2]), ys = [0, 30, 48, 58, 63, 65, 65].map(y => y * s), g = { t: 'graph', xs: [0, 10, 20, 30, 40, 50, 60], ys, xmax: 60, xstep: 10, ymax: 70 * s, ystep: 10 * s, xl: 'time in s', yl: 'volume of gas in cm³' };
        return MINI('A student adds marble chips to hydrochloric acid and collects the carbon dioxide. The graph shows the results.',
          SP('c', 'Use the graph to find the total volume of gas made.', [`(1) ${65 * s} cm³`], u(65 * s, 'cm³'), null, g),
          SP('c', 'Calculate the mean rate of reaction in the first 20 s.\nUse the equation: mean rate = volume of gas ÷ time', [`(1) ${48 * s} ÷ 20`, `(1) ${n(48 * s / 20)} cm³/s`], u(48 * s / 20, 'cm³/s'), null, g),
          SP('w', 'Explain why the line becomes flat.', ['(1) the reaction has stopped', '(1) because one of the reactants (the acid or the marble) is used up'], null, null, g)); } },
      { k: 0, t: 'Key concepts in chemistry', b: [], f: () => { const [sh, gp] = pick([[[2, 8, 1], 1], [[2, 8, 7], 7], [[2, 8, 2], 2], [[2, 6], 6], [[2, 8, 8], 0], [[2, 1], 1]]), z = sh.reduce((a, b) => a + b, 0), g = { t: 'shells', sh };
        return MINI('The diagram shows the electrons in an atom of an element.',
          SP('w', 'Give the electronic configuration of the atom.', [`(1) ${sh.join('.')}`], null, null, g),
          SP('c', 'What is the atomic number of the element?', [`(1) ${z}`], num(z, String(z)), null, g),
          SP('w', 'Which group of the periodic table is the element in? Give a reason.', [`(1) group ${gp}`, `(1) it has ${sh[sh.length - 1]} electron${sh[sh.length - 1] > 1 ? 's' : ''} in its outer shell${gp === 0 ? ' (a full outer shell)' : ''}`], null, null, g)); } },
      { k: 0, t: 'Key concepts in chemistry', b: ['c:massCons', 'w:config', 'w:bondType'], f: () => { const a = pick([1.2, 2.4, 4.8]), b = cl(a * 40 / 24);
        return WHOLE(SP('w', 'This question is about magnesium and magnesium oxide.\nMagnesium has atomic number 12.\nGive the electronic configuration of a magnesium atom.', ['(1) 2.8.2']),
          SP('w', 'Magnesium burns in oxygen to form magnesium oxide.\nDescribe what happens to the electrons when a magnesium atom reacts with an oxygen atom.', ['(1) the magnesium atom loses two electrons', '(1) the oxygen atom gains two electrons', '(1) forming Mg²⁺ and O²⁻ ions']),
          SP('c', `${n(a)} g of magnesium reacts to form ${n(b)} g of magnesium oxide.\nCalculate the mass of oxygen that reacted.`, [`(1) ${n(b)} − ${n(a)}`, `(1) ${n(cl(b - a))} g`], u(cl(b - a), 'g')),
          SP('w', 'Explain why magnesium oxide has a high melting point.', ['(1) it has a giant ionic lattice', '(1) with strong forces of attraction between oppositely charged ions that need a lot of energy to overcome'])); } },
      { k: 0, t: 'Key concepts in chemistry', b: ['c:L:cc-mr', 'c:L:cc-pct'], f: () => { const [nm, f, at, el] = pick([['Sodium carbonate', 'Na₂CO₃', [['Na', 23, 2], ['C', 12, 1], ['O', 16, 3]], 'sodium'], ['Magnesium carbonate', 'MgCO₃', [['Mg', 24, 1], ['C', 12, 1], ['O', 16, 3]], 'magnesium'], ['Calcium carbonate', 'CaCO₃', [['Ca', 40, 1], ['C', 12, 1], ['O', 16, 3]], 'calcium']]);
        const mr = at.reduce((s, x) => s + x[1] * x[2], 0), me = at[0][1] * at[0][2], pc = cl(Math.round(me / mr * 1000) / 10);
        return MINI(`${nm} has the formula ${f}.\nRelative atomic masses: ${at.map(x => x[0] + ' = ' + x[1]).join(', ')}`,
          SP('c', `Calculate the relative formula mass of ${f}.`, [`(1) ${at.map(x => x[2] > 1 ? `(${x[2]} × ${x[1]})` : x[1]).join(' + ')}`, `(1) ${mr}`], num(mr)),
          SP('c', `Calculate the percentage by mass of ${el} in ${f}. Give your answer to 1 decimal place.`, [`(1) ${me} ÷ ${mr} × 100`, `(1) ${n(pc)}%`], u(pc, '%'))); } },
      { k: 0, t: 'Chemical changes', b: ['w:indicator', 'w:ph', 'w:salt', 'w:gasTest'], f: () => { const [m, s] = pick([['zinc', 'zinc chloride'], ['magnesium', 'magnesium chloride']]);
        return WHOLE(SP('w', 'This question is about dilute hydrochloric acid.\nWhich of these could be the pH of dilute hydrochloric acid: 1, 7, 9 or 13?', ['(1) 1']),
          SP('w', `${cap(m)} is added to the acid. Bubbles of gas are given off.\nName the salt formed.`, [`(1) ${s}`]),
          SP('p', 'Describe the test for the gas given off, and the result.', ['(1) hold a lighted splint at the mouth of the tube', '(1) squeaky pop (the gas is hydrogen)']),
          SP('w', 'The acid is neutralised by sodium hydroxide solution.\nComplete the word equation.\nhydrochloric acid + sodium hydroxide → ______ + ______', ['(1) sodium chloride', '(1) water']),
          SP('w', 'What is the pH of the solution when the acid is exactly neutralised?', ['(1) 7'])); } },
      { k: 0, t: 'Chemical changes', b: ['w:electrolysis'], f: () => { const [s, c, a] = pick([['lead bromide', 'lead', 'bromine'], ['zinc chloride', 'zinc', 'chlorine']]);
        return MINI(`Molten ${s} is electrolysed using inert electrodes.`,
          SP('w', `Explain why the ${s} must be molten.`, ['(1) so the ions are free to move (to the electrodes)']),
          SP('w', 'Name the product at each electrode.', [`(1) negative electrode (cathode): ${c}`, `(1) positive electrode (anode): ${a}`]),
          SP('w', `Explain why the ${c} ions move to the negative electrode.`, ['(1) they are positive ions, so they are attracted to the negative electrode'])); } },
      { k: 0, t: 'Key concepts in chemistry', b: ['w:L:ce-balance'], f: () => { const [m, s] = pick([['Magnesium', 'MgCl₂'], ['Zinc', 'ZnCl₂']]), sym = s.slice(0, 2);
        return MINI(`${m} reacts with hydrochloric acid to form a salt and hydrogen.`,
          SP('w', `Balance the equation.\n${sym} + __HCl → ${s} + H₂`, ['(1) 2 (in front of HCl)']),
          SP('w', 'Name the salt formed.', [`(1) ${m.toLowerCase()} chloride`])); } },
      { k: 0, t: 'States of matter and mixtures', b: ['d:L:cc-rf', 'p:chromPrac', 'w:separate'], f: () => { const S = pick([8, 10]), D = ri(2, S - 2), rf = cl(Math.round(D / S * 100) / 100);
        return WHOLE(SP('p', 'A student uses paper chromatography to find the dyes in a black ink.\nExplain why the start line is drawn in pencil, not in ink.', ['(1) pencil does not dissolve in the solvent, so it will not run up the paper and mix with the spots']),
          SP('p', 'Explain why the start line must be above the level of the solvent.', ['(1) so the ink spot does not dissolve into the solvent in the beaker']),
          SP('d', 'The ink separates into three spots.\nWhat does this show about the ink?', ['(1) it is a mixture of (at least) three dyes']),
          SP('d', `The solvent moved ${S} cm. One dye moved ${D} cm.\nCalculate the Rf value of this dye.\nRf = distance moved by the dye ÷ distance moved by the solvent`, [`(1) ${D} ÷ ${S}`, `(1) ${n(rf)}`], num(rf, n(rf))),
          SP('w', 'Name the method the student could use to get pure water from the ink.', ['(1) (simple) distillation'])); } },
      { k: 0, t: 'Extracting metals and equilibria', b: ['w:extract', 'w:redox', 'w:recycle', 'w:reactivity'], f: () => WHOLE(
          SP('w', 'Iron is extracted by heating iron oxide with carbon.\nExplain why carbon can be used to extract iron.', ['(1) carbon is more reactive than iron']),
          SP('w', 'In this reaction the iron oxide loses oxygen.\nWhat name is given to this type of reaction?', ['(1) reduction']),
          SP('w', 'Aluminium cannot be extracted by heating its oxide with carbon.\nExplain why.', ['(1) aluminium is more reactive than carbon (so it is extracted by electrolysis)']),
          SP('w', 'Give two advantages of recycling iron.', ['(1) saves the limited iron ore', '(1) less energy needed than extracting new iron', '(1) less mining, so less damage to the landscape', '(1) less waste sent to landfill'], null, 2)) },
      { k: 1, t: 'Groups in the periodic table', b: ['w:group1', 'w:group1Prod'], f: () => WHOLE(
          SP('w', 'Lithium, sodium and potassium are in group 1 of the periodic table.\nExplain why they are in the same group.', ['(1) their atoms all have one electron in the outer shell']),
          SP('w', 'A teacher adds a small piece of sodium to water.\nName the gas given off.', ['(1) hydrogen']),
          SP('d', 'After the reaction, universal indicator is added to the water. It turns purple.\nExplain why.', ['(1) sodium hydroxide forms, which is an alkali (alkaline solution)']),
          SP('w', 'The teacher repeats the experiment with potassium.\nPredict how the reaction compares with sodium, and explain your answer.', ['(1) more vigorous (faster)', '(1) potassium is further down group 1, so it is more reactive']),
          SP('p', 'Give one safety precaution the teacher should take.', ['(1) use a very small piece, or use a safety screen, or wear safety glasses'])) },
      { k: 1, t: 'Groups in the periodic table', b: ['w:halogen', 'w:displace'], f: () => WHOLE(
          SP('w', 'Chlorine, bromine and iodine are in group 7 of the periodic table.\nWhat name is given to the elements in group 7?', ['(1) halogens']),
          SP('p', 'Describe the test for chlorine gas, and the result.', ['(1) hold damp blue litmus paper in the gas', '(1) it is bleached (turns white)']),
          SP('w', 'Chlorine water is added to potassium bromide solution. The solution turns orange.\nExplain why.', ['(1) chlorine is more reactive than bromine', '(1) so it displaces bromine from the solution']),
          SP('w', 'Iodine solution is added to potassium bromide solution.\nWill there be a reaction? Give a reason.', ['(1) no', '(1) iodine is less reactive than bromine'])) },
      { k: 1, t: 'Rates of reaction and energy changes', b: ['d:meanRate', 'w:rateFactor', 'w:collide'], f: () => { const V = pick([30, 40, 60, 90, 120]), t = pick([20, 30, 60]), r = cl(V / t);
        return WHOLE(SP('w', 'A student reacts marble chips (calcium carbonate) with dilute hydrochloric acid.\nName the gas produced.', ['(1) carbon dioxide']),
          SP('p', 'Name a piece of apparatus the student could use to measure the volume of gas.', ['(1) gas syringe (or an upturned measuring cylinder over water)']),
          SP('d', `The student collects ${V} cm³ of gas in ${t} s.\nCalculate the mean rate of reaction.`, [`(1) ${V} ÷ ${t}`, `(1) ${n(r)} cm³/s`], u(r, 'cm³/s')),
          SP('w', 'The student repeats the experiment using smaller marble chips.\nExplain, in terms of particles, why the reaction is faster.', ['(1) smaller chips have a larger surface area', '(1) so particles collide more often (more frequent collisions)'])); } },
      { k: 1, t: 'Rates of reaction and energy changes', b: ['d:exo', 'p:tempPrac', 'w:cup'], f: () => { const t1 = ri(18, 22), dT = ri(5, 12);
        return WHOLE(SP('d', `A student mixes dilute hydrochloric acid with sodium hydroxide solution in a polystyrene cup.\nThe temperature rises from ${t1} °C to ${t1 + dT} °C.\nCalculate the temperature change.`, [`(1) ${dT} °C`], u(dT, '°C')),
          SP('w', 'Is this reaction exothermic or endothermic? Give a reason.', ['(1) exothermic', '(1) the temperature increased (energy was given out to the surroundings)']),
          SP('p', 'Explain why a polystyrene cup is used and not a glass beaker.', ['(1) polystyrene is a (good) insulator, so less energy is lost to the surroundings']),
          SP('p', 'Name a piece of apparatus used to measure the volume of acid.', ['(1) measuring cylinder (or pipette)'])); } },
      { k: 1, t: 'Fuels and Earth science', b: ['w:combust', 'w:crude', 'w:alkane'], f: () => WHOLE(
          SP('w', 'Crude oil is a mixture of hydrocarbons.\nWhat is a hydrocarbon?', ['(1) a compound made of hydrogen and carbon atoms only']),
          SP('w', 'Name the process used to separate crude oil into fractions.', ['(1) fractional distillation']),
          SP('w', 'Methane is a hydrocarbon fuel. It burns completely in oxygen.\nName the two products.', ['(1) carbon dioxide', '(1) water']),
          SP('w', 'In a faulty boiler, methane burns without enough oxygen and carbon monoxide forms.\nExplain why carbon monoxide is dangerous.', ['(1) it is toxic and colourless with no smell, so it is hard to detect', '(1) it combines with haemoglobin, so the blood carries less oxygen'], null, 2),
          SP('w', 'Some fuels contain sulfur. Give one problem caused by burning them.', ['(1) sulfur dioxide is produced, which causes acid rain'])) },
      { k: 1, t: 'Fuels and Earth science', b: ['w:atmos'], f: () => MINI('The Earth\'s early atmosphere was mostly carbon dioxide and water vapour, with very little oxygen.',
          SP('w', 'Explain how the amount of oxygen in the atmosphere increased.', ['(1) plants (and algae) photosynthesised, releasing oxygen']),
          SP('w', 'Explain how the amount of water vapour in the atmosphere decreased.', ['(1) the Earth cooled and the water vapour condensed to form the oceans']),
          SP('w', 'Name one greenhouse gas.', ['(1) carbon dioxide, methane or water vapour'])) },
      { k: 1, t: 'Key concepts in chemistry', b: ['c:L:cc-mr', 'w:bonding'], f: () => { const [x, f, mr, parts] = pick([['water', 'H₂O', 18, '(2 × 1) + 16'], ['carbon dioxide', 'CO₂', 44, '12 + (2 × 16)'], ['methane', 'CH₄', 16, '12 + (4 × 1)']]);
        return MINI(`${cap(x)}, ${f}, is a simple molecular substance.`,
          SP('w', `What type of bonding holds the atoms together in a molecule of ${x}?`, ['(1) covalent']),
          SP('c', `Calculate the relative formula mass of ${f}.\nRelative atomic masses: H = 1, C = 12, O = 16`, [`(1) ${parts}`, `(1) ${mr}`], num(mr)),
          SP('w', `Explain why ${x} has a low boiling point.`, ['(1) the forces between the molecules are weak', '(1) so little energy is needed to overcome them'])); } },
      /* more short setups (16 Dec 2026, Runo's request): on real 1SC0 papers about 1.7 sub-parts share each setup, (a)(i), (a)(ii), but chemistry
         had only 3 or 4 setups a paper, so most of its parts stood alone and its questions ran to about 5 letters (real 3.3). Combined Science content only. */
      { k: 0, t: 'States of matter and mixtures', b: ['w:states', 'w:particleDesc'], f: () => { const st = pick(['solid', 'liquid', 'gas']);
        const mp = st === 'solid' ? ri(45, 900) : st === 'liquid' ? -ri(5, 120) : -ri(150, 250), bp = st === 'gas' ? mp + ri(10, 80) : st === 'liquid' ? ri(40, 250) : mp + ri(150, 900);
        const sg = v => v < 0 ? '−' + -v : String(v), why = { solid: '20 °C is below its melting point', liquid: '20 °C is between its melting point and its boiling point', gas: '20 °C is above its boiling point' }[st];
        return MINI(`A substance has a melting point of ${sg(mp)} °C and a boiling point of ${sg(bp)} °C.`,
          SP('d', 'Give the state of the substance at 20 °C. Give a reason for your answer.', [`(1) ${st}`, `(1) ${why}`]),
          SP('w', 'Describe the arrangement and movement of the particles when the substance is a liquid.', ['(1) the particles are close together (touching) in a random arrangement', '(1) the particles move around each other'])); } },
      { k: 0, t: 'States of matter and mixtures', b: [], x: /safe to drink|potable/, f: () => MINI(pick(['Water from a reservoir is treated to make it safe to drink (potable).', 'A water company takes water from a river and treats it to make it safe to drink (potable).', 'Rainwater collects in a lake. Before it reaches people\'s taps it is treated to make it potable (safe to drink).', 'A town gets its water from underground rocks (groundwater). The water is treated to make it safe to drink (potable).']),
          SP('w', 'First the water is left in a tank so that large insoluble particles settle to the bottom.\nName this stage.', ['(1) sedimentation']),
          SP('w', 'Next the water is passed through beds of sand and gravel to remove small insoluble particles.\nName this stage.', ['(1) filtration']),
          SP('w', 'Finally chlorine is added to the water.\nExplain why.', ['(1) to kill microorganisms (bacteria) in the water'])) },
      { k: 0, t: 'Key concepts in chemistry', b: ['w:isotope', 'w:particles'], x: /How many protons/, f: () => { const [el, z, a1, a2] = pick([['chlorine', 17, 35, 37], ['carbon', 6, 12, 14], ['lithium', 3, 6, 7], ['magnesium', 12, 24, 26], ['neon', 10, 20, 22]]);
        return MINI(`${cap(el)} has two isotopes, ${el}-${a1} and ${el}-${a2}.\nThe atomic number of ${el} is ${z}.`,
          SP('w', `Give the number of protons in an atom of ${el}-${a2}.`, [`(1) ${z}`], num(z, String(z))),
          SP('c', `Calculate the number of neutrons in an atom of ${el}-${a2}.`, [`(1) ${a2} − ${z} = ${a2 - z}`], num(a2 - z, String(a2 - z))),
          SP('w', `Explain why ${el}-${a1} and ${el}-${a2} are isotopes of the same element.`, ['(1) their atoms have the same number of protons (same atomic number)', '(1) but different numbers of neutrons (different mass numbers)'])); } },
      { k: 0, t: 'Key concepts in chemistry', b: ['w:bondType'], x: /sodium chloride/, f: () => { const [cpd, met, e, ch] = pick([['sodium chloride', 'sodium', 'one electron', '+1 (Na⁺)'], ['potassium chloride', 'potassium', 'one electron', '+1 (K⁺)'], ['lithium fluoride', 'lithium', 'one electron', '+1 (Li⁺)'], ['calcium chloride', 'calcium', 'two electrons', '+2 (Ca²⁺)']]);
        return MINI(`${cap(cpd)} is an ionic compound.`,
          SP('w', `Each ${met} atom loses ${e} to form a ${met} ion.\nGive the charge on a ${met} ion.`, [`(1) ${ch}`]),
          SP('w', `Describe the structure of solid ${cpd}.`, ['(1) a giant lattice (a regular arrangement) of ions', '(1) held together by strong electrostatic forces between oppositely charged ions'])); } },
      { k: 0, t: 'Chemical changes', b: ['p:saltPrac'], x: /pure, dry crystals/, f: () => { const [b0, ac, sl] = pick([['copper oxide', 'sulfuric acid', 'copper sulfate'], ['copper carbonate', 'sulfuric acid', 'copper sulfate'], ['zinc oxide', 'sulfuric acid', 'zinc sulfate'], ['magnesium oxide', 'hydrochloric acid', 'magnesium chloride']]);
        return MINI(`A student makes crystals of ${sl} by adding ${b0} to warm dilute ${ac}.`,
          SP('p', `The student adds ${b0} until no more reacts, so some is left over (in excess).\nExplain why.`, ['(1) to make sure all the acid has reacted (been used up)']),
          SP('p', `Name the method the student uses to remove the excess ${b0}.`, ['(1) filtration']),
          SP('p', `Describe how the student can get crystals of ${sl} from the solution.`, ['(1) heat the solution to evaporate some of the water', '(1) leave it to cool so that crystals form (then pat them dry)'])); } },
      { k: 0, t: 'Chemical changes', b: [], x: /which ions/, f: () => { const [ac, al] = pick([['nitric acid', 'potassium hydroxide'], ['hydrochloric acid', 'sodium hydroxide'], ['sulfuric acid', 'lithium hydroxide']]);
        return MINI(`Dilute ${ac} is neutralised by ${al} solution.`,
          SP('w', 'Name the ion that makes a solution acidic.', ['(1) hydrogen ion, H⁺']),
          SP('w', `Name the ion in ${al} solution that makes it alkaline.`, ['(1) hydroxide ion, OH⁻']),
          SP('w', 'Complete the ionic equation for the neutralisation reaction.\nH⁺ + OH⁻ → ______', ['(1) H₂O (water)'])); } },
      { k: 0, t: 'Extracting metals and equilibria', b: ['w:equil'], f: () => { const [cq, ca] = pick([['Give the temperature used in the Haber process.', '450 °C'], ['Give the pressure used in the Haber process.', '200 atmospheres'], ['Name the catalyst used in the Haber process.', 'iron']]);
        return MINI(pick(['Ammonia is made by the Haber process.', 'Most ammonia is used to make fertilisers. It is made in industry by the Haber process.', 'A chemical plant makes ammonia from nitrogen and hydrogen.', 'In the Haber process, nitrogen from the air reacts with hydrogen.']) + '\nnitrogen + hydrogen ⇌ ammonia',
          SP('w', 'What does the symbol ⇌ show about this reaction?', ['(1) the reaction is reversible']),
          SP('w', 'In a closed container the reaction reaches dynamic equilibrium.\nWhat is meant by dynamic equilibrium?', ['(1) the forward and backward reactions happen at the same rate', '(1) so the amounts of reactants and products stay the same']),
          SP('w', cq, [`(1) ${ca}`])); } },
      { k: 0, t: 'Extracting metals and equilibria', b: ['w:reactivity'], f: () => { const m = pick(['magnesium', 'zinc']);
        return MINI(`A student adds powdered ${m} to blue copper sulfate solution.\nThe blue colour fades and a brown solid forms.`,
          SP('w', 'Name the brown solid.', ['(1) copper']),
          SP('w', 'Explain why this reaction happens.', [`(1) ${m} is more reactive than copper, so it displaces copper from the solution`]),
          SP('w', `Predict whether copper reacts with ${m} sulfate solution. Give a reason.`, ['(1) no reaction', `(1) copper is less reactive than ${m}`])); } },
      { k: 1, t: 'Groups in the periodic table', b: ['w:noble'], x: /noble gases are unreactive/, f: () => { const ar = Math.random() < .5;
        return MINI('The noble gases are in group 0 of the periodic table.',
          SP('w', 'Explain why the noble gases are unreactive.', ['(1) their atoms have a full outer shell of electrons (a stable arrangement)']),
          SP('w', `Give one use of ${ar ? 'argon' : 'helium'}, and the property that makes it suitable.`, ar ? ['(1) filling filament light bulbs, or as a shield gas in welding', '(1) it is unreactive (inert)'] : ['(1) filling balloons or airships', '(1) it is less dense than air and does not burn (unreactive)']),
          SP('w', 'Describe how the boiling points of the noble gases change going down the group.', ['(1) they increase'])); } },
      { k: 1, t: 'Groups in the periodic table', b: ['w:halogen'], f: () => MINI('The halogens are in group 7 of the periodic table.',
          SP('w', 'Chlorine is a gas at room temperature.\nGive the colour of chlorine.', ['(1) pale green (yellow-green)']),
          SP('w', 'Give the colour and the state of bromine at room temperature.', ['(1) red-brown', '(1) liquid']),
          SP('w', 'Describe how the reactivity of the halogens changes going down group 7.', ['(1) it decreases (the halogens become less reactive)'])) },
      { k: 1, t: 'Rates of reaction and energy changes', b: ['w:catalyst'], x: /What is a catalyst|tests? for oxygen/, f: () => MINI('Hydrogen peroxide breaks down slowly to form water and oxygen.\nManganese(IV) oxide is a catalyst for this reaction.',
          SP('w', 'What is a catalyst?', ['(1) a substance that speeds up a reaction', '(1) without being used up (chemically unchanged at the end)']),
          Math.random() < .5 ? SP('w', 'Explain how a catalyst increases the rate of a reaction.', ['(1) it provides a different pathway (route) for the reaction', '(1) with a lower activation energy'])
            : SP('p', 'Describe the test for oxygen, and the result.', ['(1) put a glowing splint in the gas', '(1) the splint relights'])) },
      { k: 1, t: 'Rates of reaction and energy changes', b: ['w:collide'], x: /collision theory/, f: () => { const T = ['(1) the particles have more energy and move faster', '(1) so they collide more often', '(1) and more of the collisions have enough energy to react (the activation energy)'], v = pick([0, 1, 2]);
        if (v === 0) return MINI('A student investigates how temperature affects the rate of the reaction between sodium thiosulfate solution and dilute hydrochloric acid.\nThe student times how long it takes for a cross drawn under the flask to disappear.',
          SP('p', 'Explain why the cross disappears.', ['(1) a precipitate (solid sulfur) forms, so the mixture turns cloudy']),
          SP('w', 'At a higher temperature the cross disappears more quickly.\nExplain why, in terms of particles.', T, null, 2),
          SP('p', 'Give one variable the student should keep the same.', ['(1) volume or concentration of the sodium thiosulfate solution, volume or concentration of the acid, or the same cross']));
        const mg = v === 1; /* settings (20 Dec repeats check): same marks, other rate experiments from the course */
        return MINI(mg ? 'A student drops a piece of magnesium ribbon into dilute hydrochloric acid and collects the gas in a gas syringe.\nThe student repeats the experiment with the acid at different temperatures.'
            : 'A student adds marble chips (calcium carbonate) to dilute hydrochloric acid in a conical flask and collects the gas in a gas syringe.\nThe student repeats the experiment with the acid at different temperatures.',
          SP('w', 'Name the gas collected in the gas syringe.', [`(1) ${mg ? 'hydrogen' : 'carbon dioxide'}`]),
          SP('w', 'At a higher temperature the gas is given off more quickly.\nExplain why, in terms of particles.', T, null, 2),
          SP('p', 'Give one variable the student should keep the same.', [`(1) ${mg ? 'length (mass) of magnesium ribbon' : 'mass or size of the marble chips'}, or volume or concentration of the acid`])); } },
      { k: 1, t: 'Fuels and Earth science', b: ['d:fracTable'], f: () => { const [fr, us] = pick([['petrol', 'fuel for cars'], ['kerosene', 'fuel for aircraft'], ['diesel oil', 'fuel for some cars, lorries and trains'], ['fuel oil', 'fuel for large ships and some power stations'], ['bitumen', 'surfacing roads and roofs']]);
        return MINI('Crude oil is separated into useful fractions, such as petrol, kerosene, diesel oil, fuel oil and bitumen.',
          SP('w', `Give one use of ${fr}.`, [`(1) ${us}`]),
          SP('w', 'Molecules in bitumen are larger than molecules in petrol.\nGive one other way bitumen is different from petrol.', ['(1) bitumen has a higher boiling point, or is more viscous (thicker), or is harder to ignite (less flammable)']),
          SP('w', 'Crude oil is a finite resource.\nWhat does this mean?', ['(1) it is being used up much faster than it is made, so it will run out (it is non-renewable)'])); } },
      { k: 1, t: 'Fuels and Earth science', b: [], x: /climate change/, f: () => MINI('The amount of carbon dioxide in the atmosphere has increased over the last 200 years.',
          SP('w', 'Give one human activity that has increased the amount of carbon dioxide in the atmosphere.', ['(1) burning fossil fuels (eg in power stations or cars), or deforestation']),
          SP('w', 'Explain how greenhouse gases such as carbon dioxide keep the Earth warm.', ['(1) they absorb heat (infrared radiation) given off by the surface of the Earth', '(1) and give it out again in all directions, some back towards the Earth, so heat is trapped']),
          SP('w', 'Give one possible effect of climate change.', ['(1) rising sea levels (flooding), melting ice caps, more extreme weather, changes in rainfall, or changes to where animals and plants live'])) },
      { k: 1, t: 'Key concepts in chemistry', b: ['c:massCons'], x: /g of magnesium oxide/, f: () => { const [cb, ox, r, ms] = pick([['copper carbonate', 'copper oxide', 79.5 / 123.5, [2.47, 4.94, 7.41, 9.88, 12.35]], ['calcium carbonate', 'calcium oxide', .56, [2.5, 5, 7.5, 10, 12.5]]]), m = pick(ms), x = Math.round(m * r * 100) / 100, co = cl(m - x);
        return MINI(`A student heats ${n(m)} g of ${cb} strongly in an open crucible.\nIt breaks down to form ${ox} and carbon dioxide.`,
          SP('c', `The mass of ${ox} left is ${n(x)} g.\nCalculate the mass of carbon dioxide given off.`, [`(1) ${n(m)} − ${n(x)} = ${n(co)} g`], u(co, 'g')),
          SP('w', 'Explain why the mass of solid in the crucible goes down.', ['(1) carbon dioxide gas is made and escapes into the air']),
          SP('w', 'Name the type of reaction in which a substance breaks down when it is heated.', ['(1) thermal decomposition'])); } },
      { k: 1, t: 'Groups in the periodic table', b: [], f: () => { const m = pick(['lithium', 'sodium', 'potassium']);
        return MINI(pick(['Lithium, sodium and potassium are group 1 metals. They are stored under oil.', `A teacher takes a piece of ${m} out of a jar of oil and cuts it with a knife.`, `${m[0].toUpperCase() + m.slice(1)} is a group 1 metal (an alkali metal). It is kept in a bottle of oil.`]),
          SP('w', 'Explain why group 1 metals are stored under oil.', ['(1) to stop them reacting with oxygen (air) and water']),
          SP('w', 'Give one way group 1 metals are different from most other metals.', ['(1) they are soft (can be cut with a knife), have low melting points, or have low densities']),
          pick([SP('w', 'Describe how the reactivity of the group 1 metals changes going down the group.', ['(1) it increases (they become more reactive)']),
            SP('w', `${m[0].toUpperCase() + m.slice(1)} reacts with water to form an alkaline solution.\nName the alkali that forms.`, [`(1) ${m} hydroxide`]),
            SP('w', `${m[0].toUpperCase() + m.slice(1)} fizzes when it reacts with water.\nName the gas given off.`, ['(1) hydrogen'])])); } },
      { k: 1, t: 'Fuels and Earth science', b: [], x: /cracking/, f: () => MINI('Some of the large hydrocarbon molecules from crude oil are cracked.',
          SP('w', 'Describe what happens to the molecules in cracking.', ['(1) large (long-chain) alkane molecules are broken down into smaller molecules']),
          SP('w', 'Explain why cracking is needed.', ['(1) there is more demand for the fractions with small molecules (such as petrol) than crude oil supplies, so cracking makes more of them']),
          SP('w', 'Cracking makes some molecules with a double bond between carbon atoms.\nName this type of hydrocarbon.', ['(1) alkenes'])) }],
    biology: [
      { k: 0, t: 'Key concepts in biology', b: [], f: () => { const o = pick([6, 7, 8]), xs = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], ys = xs.map(p => Math.max(0, Math.round(40 - 4 * (p - o) * (p - o)))), g = { t: 'graph', xs, ys, xmax: 12, xstep: 1, ymax: 45, ystep: 5, xl: 'pH', yl: 'rate of reaction (arbitrary units)' };
        return MINI('A student measures the rate of an enzyme-controlled reaction at different pH values. The graph shows the results.',
          SP('c', 'Use the graph to find the optimum pH of the enzyme.', [`(1) pH ${o}`], num(o, String(o)), null, g),
          SP('w', `Explain why the rate is very low at pH ${o + 3}.`, ['(1) the enzyme is denatured', '(1) the shape of the active site changes', '(1) so the substrate no longer fits the active site'], null, 2, g)); } },
      { k: 1, t: 'Plant structures and their functions', b: [], f: () => { const s = pick([1, 2]), ys = [60, 34, 20, 12, 8].map(y => y * s), g = { t: 'graph', xs: [10, 20, 30, 40, 50], ys, xmax: 50, xstep: 10, ymax: 70 * s, ystep: 10 * s, xl: 'distance from lamp in cm', yl: 'bubbles per minute', pts: true };
        return MINI('A student counts the bubbles of oxygen given off by pondweed with a lamp at different distances. The graph shows the results.',
          SP('c', 'How many bubbles per minute were counted with the lamp 20 cm away?', [`(1) ${34 * s}`], num(34 * s, String(34 * s)), null, g),
          SP('w', 'Describe the relationship shown by the graph.', ['(1) as the distance increases, the rate of photosynthesis (bubbles per minute) decreases'], null, null, g),
          SP('w', 'Explain why moving the lamp further away changes the rate of photosynthesis.', ['(1) the light intensity is lower', '(1) light is the limiting factor, so less photosynthesis takes place'], null, null, g)); } },
      { k: 0, t: 'Key concepts in biology', b: ['w:microscope', 'w:plantOnly'], f: () => MINI('A student looks at onion cells with a light microscope.',
          SP('p', 'The student adds a drop of iodine solution to the cells.\nSuggest why.', ['(1) to stain the cells so structures such as the nucleus are easier to see']),
          SP('w', 'Name two structures found in plant cells but not in animal cells.', ['(1) cell wall', '(1) chloroplasts', '(1) (permanent) vacuole'], null, 2)) },
      { k: 0, t: 'Key concepts in biology', b: ['c:magnify', 'c:L:bc-mag'], f: () => { const act = pick([0.05, 0.1, 0.2]), mag = pick([100, 200, 400]), img = cl(act * mag);
        return MINI(`A drawing of a cell is ${n(img)} mm long. The real cell is ${n(act)} mm long.`,
          SP('c', 'Calculate the magnification of the drawing.\nmagnification = size of drawing ÷ real size', [`(1) ${n(img)} ÷ ${n(act)}`, `(1) × ${mag}`], num(mag)),
          SP('w', 'Give one advantage of an electron microscope over a light microscope.', ['(1) higher magnification or higher resolution, so smaller structures can be seen'])); } },
      { k: 0, t: 'Key concepts in biology', b: ['d:enzData', 'p:enzPrac', 'w:enzyme'], f: () => { const opt = pick([6, 7]), ts = [5, 6, 7, 8].map(p => p === opt ? 60 : 60 + Math.abs(p - opt) * pick([40, 50, 60, 70]));
        return WHOLE(SP('w', 'This question is about the enzyme amylase.\nAmylase breaks down starch.\nName the product.', ['(1) sugars (maltose)']),
          SP('p', 'Describe the test for starch, and the result if starch is present.', ['(1) add iodine solution', '(1) it turns blue-black']),
          SP('d', `A student times how long amylase takes to break down all the starch at different pH values.\n\npH: 5, 6, 7, 8\nTime (s): ${ts.join(', ')}\n\nGive the optimum pH of the amylase.`, [`(1) pH ${opt}`], num(opt)),
          SP('p', 'Give one variable the student should keep the same.', ['(1) temperature, or volume or concentration of starch solution, or volume of amylase']),
          SP('w', 'Explain why amylase stops working at a very high temperature.', ['(1) the enzyme is denatured', '(1) the active site changes shape, so the starch no longer fits'])); } },
      { k: 0, t: 'Key concepts in biology', b: ['d:osmoData', 'c:L:bc-osmosis', 'w:transport'], f: () => { const s0 = pick([2, 2.5, 4]), p = pick([10, 20, -15, -25]), s1 = cl(s0 * (1 + p / 100)), gain = p > 0, tis = pick(['potato', 'sweet potato', 'carrot', 'beetroot']), sol = pick(['sugar', 'salt']);
        return WHOLE(SP('c', `A student investigates osmosis using cylinders of ${tis}.\nA ${tis} cylinder has a mass of ${n(s0)} g. After ${pick(['30 minutes', '45 minutes', 'an hour'])} in a ${sol} solution its mass is ${n(s1)} g.\nCalculate the percentage change in mass.`, [`(1) change = ${n(s1)} − ${n(s0)} = ${n(cl(s1 - s0))} g`, `(1) ÷ ${n(s0)} (the START mass) × 100`, `(1) ${p > 0 ? '+' : '−'}${Math.abs(p)}%`], u(p, '%')),
          SP('w', `Explain why the ${tis} cylinder ${gain ? 'gained' : 'lost'} mass.`, [`(1) water moved ${gain ? 'into' : 'out of'} the ${tis} by osmosis`, `(1) from the more dilute solution to the more concentrated solution (${gain ? `the ${sol} solution was more dilute than the ${tis} cells` : `the ${sol} solution was more concentrated than the ${tis} cells`})`]),
          SP('p', 'The student blots each cylinder with a paper towel before weighing it.\nSuggest why.', ['(1) to remove water on the surface, so only the water taken in or lost is measured']),
          SP('p', 'Give one variable the student should keep the same.', ['(1) size (length) of the cylinders, or volume of solution, or time, or temperature'])); } },
      { k: 0, t: 'Health, disease and medicines', b: ['w:spread', 'w:pathogen'], f: () => { const [d, intro, how, stop] = pick([['cholera', 'Cholera is a disease caused by a bacterium.', 'by drinking water (or eating food) contaminated with the bacteria', 'a supply of clean (treated) drinking water, or proper sewage treatment'],
          ['tuberculosis', 'Tuberculosis (TB) is a lung disease caused by a bacterium.', 'through the air, in droplets when infected people cough or sneeze', 'infected people stay away from others (isolation), cover the mouth when coughing, good ventilation, or vaccination'],
          ['malaria', 'Malaria is a disease caused by a protist.', 'by mosquitoes (the vector), which carry the protist from an infected person to another person when they bite', 'sleeping under mosquito nets, insect repellent, insecticides, or draining standing water where mosquitoes breed']]);
        return MINI(intro,
          SP('w', `Describe how ${d} is spread.`, [`(1) ${how}`]),
          SP('w', `Give one way of reducing the spread of ${d}.`, [`(1) ${stop}`])); } },
      { k: 0, t: 'Health, disease and medicines', b: ['w:vaccine', 'w:antibiotic'], f: () => MINI('Doctors use antibiotics and vaccines to reduce the harm done by communicable diseases.',
          SP('w', 'Explain why antibiotics cannot be used to treat diseases caused by viruses.', ['(1) antibiotics kill bacteria (or stop them growing)', '(1) they do not affect viruses']),
          SP('w', 'Explain how a vaccine protects a person from a disease.', ['(1) it contains a dead or weakened (harmless) form of the pathogen, or its antigens', '(1) white blood cells make antibodies and memory cells', '(1) if the real pathogen enters later, antibodies are made quickly, before the person becomes ill'])) },
      { k: 0, t: 'Health, disease and medicines', b: ['c:bmi', 'w:cvd'], f: () => { const H = pick([1.5, 1.6, 1.7, 1.8]), M = ri(60, 100), bmi = cl(Math.round(M / (H * H) * 10) / 10);
        return MINI(BMIS(M, H),
          SP('c', 'Calculate their BMI. Give your answer to 1 decimal place.\nBMI = mass ÷ (height)²', [`(1) ${M} ÷ ${n(H)}² (square the height first)`, `(1) ${n(bmi)}`], num(bmi, n(bmi))),
          SP('w', 'Give one other measurement that can be used to judge whether a person is obese.', ['(1) waist : hip ratio']),
          SP('w', 'Name one non-communicable disease that obesity increases the risk of.', ['(1) type 2 diabetes or cardiovascular (heart) disease'])); } },
      { k: 0, t: 'Genetics', b: ['c:cross', 'w:terms'], f: () => { const ch = Math.random() < .5;
        return WHOLE(SP('w', 'Cystic fibrosis is an inherited disorder caused by a recessive allele, f.\nWhat is a gene?', ['(1) a section of DNA that codes for a (specific) protein']),
          SP('w', 'What is meant by a recessive allele?', ['(1) an allele that only shows its effect when two copies are present (homozygous)']),
          SP('w', 'Two parents both have the genotype Ff.\nWork out the probability that their child will have cystic fibrosis.', ['(1) gametes F and f from each parent, or a correct Punnett square (FF, Ff, Ff, ff)', '(1) 1 in 4 (¼ or 25%)']),
          SP('w', 'What is the phenotype of a person with the genotype Ff?', ['(1) does not have cystic fibrosis (is a carrier)']),
          SP('w', `How many chromosomes are there in a human ${ch ? 'body cell' : 'sperm or egg cell'}?`, [`(1) ${ch ? 46 : 23}`])); } },
      { k: 0, t: 'Natural selection and genetic modification', b: ['p:breeding'], f: () => MINI('Farmers selectively breed hens that lay more eggs.',
          SP('w', 'Describe how the farmers can selectively breed hens that lay more eggs.', ['(1) choose the hens that lay the most eggs', '(1) breed them together', '(1) choose the best offspring and repeat over many generations']),
          SP('w', 'Give one disadvantage of selective breeding.', ['(1) less genetic variation (inbreeding), so the hens are more at risk if a new disease appears'])) },
      { k: 0, t: 'Cells and control', b: ['w:reflex'], f: () => MINI('A student measures reaction time using a ruler-drop test.',
          SP('p', 'Describe how the student could carry out the ruler-drop test.', ['(1) a partner holds a ruler between the student\'s open finger and thumb', '(1) drops it without warning and the student catches it as fast as possible', '(1) record the distance it fell; repeat and work out a mean']),
          SP('w', 'Name the type of neurone that carries impulses from the central nervous system to a muscle.', ['(1) motor neurone'])) },
      { k: 1, t: 'Plant structures and their functions', b: ['p:photoPrac', 'd:photoData', 'w:limiting'], f: () => { const b0 = ri(45, 60), dec = [0, 1, 2, 3].map(i => b0 - i * ri(8, 11));
        return WHOLE(SP('w', 'A student investigates photosynthesis in pondweed.\nWrite the word equation for photosynthesis.', ['(1) carbon dioxide + water', '(1) → glucose + oxygen']),
          SP('d', `The student counts the bubbles of oxygen given off in one minute with a lamp at different distances.\n\nDistance from lamp (cm): 10, 20, 30, 40\nBubbles per minute: ${dec.join(', ')}\n\nDescribe the pattern in the results.`, ['(1) the further away the lamp, the fewer bubbles per minute']),
          SP('w', 'Explain the pattern.', ['(1) further away, the light intensity is lower', '(1) so the rate of photosynthesis is lower (less oxygen is made)']),
          SP('p', 'Give one variable the student should control.', ['(1) temperature of the water, or the same piece of pondweed, or carbon dioxide concentration']),
          SP('p', 'Suggest why counting bubbles may not give accurate results.', ['(1) bubbles can be different sizes, or they come too fast to count'])); } },
      { k: 1, t: 'Animal coordination, control and homeostasis', b: ['w:insulin', 'w:diabetes'], f: () => WHOLE(
          SP('w', 'This question is about blood glucose and diabetes.\nName the organ that releases insulin.', ['(1) pancreas']),
          SP('w', 'Explain how insulin lowers the blood glucose concentration.', ['(1) it makes cells (liver and muscle) take up glucose from the blood', '(1) and the liver converts glucose into glycogen to store it']),
          SP('w', 'Describe the difference between type 1 and type 2 diabetes.', ['(1) type 1: the pancreas does not make (enough) insulin', '(1) type 2: the body cells no longer respond to insulin']),
          SP('w', 'Give one risk factor for type 2 diabetes.', ['(1) obesity (high BMI), or lack of exercise, or a high-sugar diet']),
          SP('w', 'Give one way type 2 diabetes can be controlled.', ['(1) a healthy (low-sugar) diet, or more exercise, or losing weight, or medication'])) },
      { k: 1, t: 'Exchange and transport in animals', b: ['w:vessel'], f: () => MINI('Blood is carried around the body in arteries, veins and capillaries.',
          SP('w', 'Name the type of blood vessel that carries blood away from the heart.', ['(1) artery']),
          SP('w', 'Explain why arteries have thick, muscular walls.', ['(1) the blood in them is at high pressure']),
          SP('w', 'Give one reason why veins have valves.', ['(1) to stop blood flowing backwards'])) },
      { k: 1, t: 'Exchange and transport in animals', b: ['w:rbc'], f: () => MINI('Red blood cells carry oxygen around the body.',
          SP('w', 'Red blood cells have no nucleus.\nExplain how this helps them do their job.', ['(1) more room for haemoglobin', '(1) so they can carry more oxygen']),
          SP('w', 'Name the gas that diffuses from the alveoli into the blood.', ['(1) oxygen'])) },
      { k: 1, t: 'Exchange and transport in animals', b: ['c:cardiac'], f: () => { const [sv, hr, t] = CARDS(), co = sv * hr;
        return MINI(t,
          SP('c', 'Calculate their cardiac output.\ncardiac output = stroke volume × heart rate', [`(1) ${sv} × ${hr}`, `(1) ${co} cm³ per minute`], u(co, 'cm³/min')),
          SP('w', 'Explain why heart rate increases during exercise.', ['(1) the muscles respire faster and need more oxygen (and glucose)', '(1) and more carbon dioxide must be removed'])); } },
      { k: 1, t: 'Ecosystems and material cycles', b: ['p:quadrat', 'c:popEst'], f: () => { const mn = pick([3, 4, 5, 6]), A = pick([200, 500, 1200]);
        return WHOLE(SP('p', 'A student wants to estimate the number of daisies in a field.\nDescribe how the student could use 1 m² quadrats to do this.', ['(1) place the quadrats at random positions in the field', '(1) count the daisies in each quadrat', '(1) work out the mean per quadrat and multiply by the area of the field']),
          SP('c', `The mean number of daisies per quadrat is ${mn}. The field has an area of ${A} m².\nEstimate the number of daisies in the field.`, [`(1) ${mn} × ${A}`, `(1) ${mn * A}`], num(mn * A)),
          SP('w', 'Give one abiotic factor that could affect where daisies grow.', ['(1) light intensity, temperature, water, soil pH or mineral ions']),
          SP('w', 'Dead leaves in the field are broken down by microorganisms.\nName one type of microorganism that does this.', ['(1) bacteria or fungi (decomposers)'])); } },
      /* more short setups (16 Dec 2026, Runo's request), as for chemistry above; Combined Science content only (no adrenaline, thyroxine or FSH/LH, which are Biology-only) */
      { k: 0, t: 'Cells and control', b: ['w:mitosis', 'w:stem'], f: () => MINI('Cells near the tip of a plant root divide by mitosis.',
          SP('w', 'How many cells are made when one cell divides by mitosis?', ['(1) two']),
          SP('w', 'Describe how the cells made by mitosis compare with the parent cell.', ['(1) they are genetically identical to it (same number of chromosomes)']),
          SP('w', 'The cells at the tip of a root are in a meristem. Meristem cells are stem cells.\nWhat is a stem cell?', ['(1) an unspecialised cell', '(1) that can divide and differentiate into different types of cell'])) },
      { k: 0, t: 'Genetics', b: ['w:dna'], f: () => { const pr = { A: 'T', T: 'A', C: 'G', G: 'C' }, sq = Array.from({ length: 5 }, () => pick(['A', 'T', 'C', 'G']));
        return MINI('DNA is found in the nucleus of a cell.',
          SP('w', 'Describe the structure of a DNA molecule.', ['(1) two strands coiled to form a double helix']),
          SP('w', 'What is a gene?', ['(1) a section of DNA that codes for a protein']),
          SP('w', `One strand of DNA has the bases ${sq.join(' ')}.\nGive the bases that pair with them on the other strand.`, [`(1) ${sq.map(x => pr[x]).join(' ')}`])); } },
      { k: 0, t: 'Natural selection and genetic modification', b: ['w:natsel'], x: /antibiotic-resistant/, f: () => MINI('MRSA is a type of bacterium that is resistant to many antibiotics.',
          SP('w', 'Explain how a population of antibiotic-resistant bacteria develops.', ['(1) a mutation makes some bacteria resistant (there is variation)', '(1) the antibiotic kills the bacteria that are not resistant', '(1) the resistant bacteria survive and reproduce', '(1) they pass on the allele for resistance, so resistant bacteria become common'], null, 3),
          SP('w', 'Give one way doctors can slow down the development of antibiotic-resistant bacteria.', ['(1) only prescribe antibiotics when they are needed (not for viral infections), or tell patients to finish the whole course'])) },
      { k: 0, t: 'Natural selection and genetic modification', b: ['w:gm'], f: () => MINI('Scientists have made genetically modified crop plants that are resistant to insect pests.',
          SP('w', 'What is meant by genetic engineering?', ['(1) changing the genome of an organism by adding a gene from another organism']),
          SP('w', 'Give one advantage of growing insect-resistant crops.', ['(1) a higher yield (fewer plants damaged), or less insecticide needs to be sprayed']),
          SP('w', 'Give one concern some people have about growing genetically modified crops.', ['(1) the gene could spread to wild plants, the effect on people who eat them is not fully known, or insects that are not pests could be harmed'])) },
      { k: 0, t: 'Health, disease and medicines', b: ['w:defence'], x: /stops pathogens getting in/, f: () => MINI('The human body has barriers that stop pathogens getting in.',
          SP('w', 'Explain how mucus and cilia in the airways stop pathogens reaching the lungs.', ['(1) mucus traps the pathogens', '(1) cilia move the mucus up and away from the lungs (to the throat)']),
          SP('w', 'Explain how the stomach stops pathogens that are swallowed with food.', ['(1) the stomach contains (hydrochloric) acid that kills pathogens'])) },
      { k: 1, t: 'Plant structures and their functions', b: ['w:xylem', 'w:transpire'], f: () => MINI('Water moves up through a plant from the roots to the leaves.',
          SP('w', 'Name the tissue that carries water up the stem.', ['(1) xylem']),
          SP('w', 'Water vapour escapes from the leaves through tiny pores.\nName these pores.', ['(1) stomata']),
          SP('w', 'Give two conditions that increase the rate of transpiration.', ['(1) higher temperature', '(1) more wind (air movement)', '(1) lower humidity', '(1) higher light intensity'], null, 2)) },
      { k: 1, t: 'Plant structures and their functions', b: ['w:photo', 'w:xylem'], f: () => MINI('Plants make glucose by photosynthesis in their leaves.',
          SP('w', 'Name the green substance in chloroplasts that absorbs light.', ['(1) chlorophyll']),
          SP('w', 'Photosynthesis is an endothermic reaction.\nExplain what this means.', ['(1) energy is taken in from the surroundings (light energy is absorbed)']),
          SP('w', 'Name the tissue that carries sugars made in the leaves to other parts of the plant.', ['(1) phloem'])) },
      { k: 1, t: 'Animal coordination, control and homeostasis', b: ['w:contra', 'w:hormone'], f: () => MINI('Oestrogen and progesterone are hormones that control the menstrual cycle.',
          SP('w', 'Name the organ that releases oestrogen.', ['(1) the ovaries']),
          SP('w', 'The contraceptive pill contains hormones.\nGive one way it prevents pregnancy.', ['(1) it stops eggs being released (stops ovulation), or it thickens the mucus at the cervix so sperm cannot reach the egg']),
          SP('w', 'Give one advantage of using a condom rather than the contraceptive pill.', ['(1) it protects against sexually transmitted infections, or it has no hormonal side effects'])) },
      { k: 1, t: 'Exchange and transport in animals', b: ['w:alveoli'], x: /alveoli/, f: () => MINI('Gas exchange takes place in the alveoli in the lungs.',
          SP('w', 'Name the gas that diffuses from the blood into the alveoli.', ['(1) carbon dioxide']),
          SP('w', 'Give two ways the alveoli are adapted for gas exchange.', ['(1) large surface area', '(1) thin walls (one cell thick), so a short diffusion distance', '(1) good blood supply (many capillaries)', '(1) moist surface'], null, 2)) },
      { k: 1, t: 'Exchange and transport in animals', b: ['w:respire'], x: /anaerobically/, f: () => MINI('During hard exercise, muscle cells respire anaerobically as well as aerobically.',
          SP('w', 'Name the substance made by anaerobic respiration in muscle cells.', ['(1) lactic acid']),
          SP('w', 'Give one way anaerobic respiration is different from aerobic respiration.', ['(1) it does not need oxygen, it releases less energy, or it makes lactic acid instead of carbon dioxide and water']),
          SP('w', 'Complete the word equation for aerobic respiration.\nglucose + oxygen → ______ + ______', ['(1) carbon dioxide', '(1) water'])) },
      { k: 1, t: 'Ecosystems and material cycles', b: ['w:eutro', 'w:nitrate'], f: () => MINI('A farmer spreads fertiliser containing nitrates on a field next to a pond.',
          SP('w', 'Explain why plants need nitrates.', ['(1) to make proteins (for growth)']),
          SP('w', 'Rain washes some of the fertiliser into the pond.\nExplain why fish in the pond may die.', ['(1) algae grow quickly and block the light', '(1) plants underneath die because they cannot photosynthesise', '(1) bacteria decompose the dead plants and use up the oxygen in the water', '(1) the fish die because there is not enough oxygen'], null, 3)) },
      { k: 1, t: 'Ecosystems and material cycles', b: ['w:decomp'], f: () => MINI('Carbon is recycled between living things and the air in the carbon cycle.',
          SP('w', 'Name the process by which plants take in carbon dioxide from the air.', ['(1) photosynthesis']),
          SP('w', 'Name one process that returns carbon dioxide to the air.', ['(1) respiration, combustion (burning) or decomposition (decay)']),
          SP('w', 'Explain why decomposers are important in the carbon cycle.', ['(1) they break down dead organisms and waste', '(1) and release carbon dioxide into the air when they respire'])) }],
    maths: [
      { t: 'Money', b: ['money'], f: () => { const a = pick([1.20, 1.50, 1.80, 2.40]), b = pick([1.75, 2.25, 2.50, 3.20]), t = cl(2 * a + 3 * b), k = Math.floor(20 / b + 1e-9), who = name();
        return WHOLE(SP('', `A café sells tea for ${gbp(a)} a cup and cake for ${gbp(b)} a slice.\nWork out the cost of 2 cups of tea and 3 slices of cake.`, [`M1 2 × ${a.toFixed(2)} and 3 × ${b.toFixed(2)}`, `A1 ${gbp(t)}`], num(t, gbp(t), { pre: '£' })),
          SP('', `${who} has £20.\nWhat is the greatest number of slices of cake ${who} can buy?`, [`M1 20 ÷ ${b.toFixed(2)}`, `A1 ${k}`], num(k))); } },
      { t: 'Ratio', b: ['L:ratio-share', 'ratioMoney'], f: () => { const T = pick([60, 72, 90, 120, 150]), [p, q] = pick([[1, 2], [2, 3], [3, 5], [1, 4], [2, 1]]); if (T % (p + q)) return null; const sh = T / (p + q), A = p * sh, B = q * sh, pc = pick([10, 20, 25, 50]), sp = cl(B * pc / 100);
        return WHOLE(SP('', `Ali and Bea share £${T} in the ratio ${p} : ${q}.\nWork out how much Ali gets.`, [`M1 ${T} ÷ ${p + q} (= ${sh})`, `A1 £${A}`], num(A, '£' + A, { pre: '£' })),
          SP('', `Bea spends ${pc}% of her share.\nHow much does Bea spend?`, [`M1 Bea gets £${B}`, `M1 ${pc}% of ${B}`, `A1 ${gbp(sp)}`], num(sp, gbp(sp), { pre: '£' }))); } },
      { t: 'Averages', b: ['L:averages', 'meanTable'], f: () => { const d = Array.from({ length: 6 }, () => ri(2, 18)), s = d.reduce((x, y) => x + y), last = (7 - s % 7) % 7 + 7; d.push(last); const all = shuf(d), srt = d.slice().sort((x, y) => x - y), mean = (s + last) / 7;
        return WHOLE(SP('', `Here are the ages of 7 children.\n${all.join(', ')}\nWork out the range.`, [`B1 ${srt[6] - srt[0]}`], num(srt[6] - srt[0])),
          SP('', 'Work out the median.', ['M1 the ages in order', `A1 ${srt[3]}`], num(srt[3])),
          SP('', 'Work out the mean.', [`M1 ${s + last} ÷ 7`, `A1 ${mean}`], num(mean))); } },
      { t: 'Area', b: ['L:area', 'lshape', 'carpet'], f: () => { const L = pick([8, 10, 12, 15]), W = pick([4, 5, 6]), c = pick([3, 4, 5]), per = 2 * (L + W), rolls = Math.ceil(per / 5);
        const fig = { t: 'pg', p: [0, 0, L, 0, L, W, 0, W], s: [L + ' m', W + ' m'], fill: 1 }; /* the garden, on every part (11.18.15) */
        return WHOLE(SP('', `A rectangular garden is ${L} m long and ${W} m wide.\nWork out the area of the garden.`, [`M1 ${L} × ${W}`, `A1 ${L * W} m²`], num(L * W, L * W + ' m²', { suf: 'm²' }), null, fig),
          SP('', `Turf costs £${c} per m².\nWork out the cost of covering the whole garden with turf.`, [`M1 ${L * W} × ${c}`, `A1 £${L * W * c}`], num(L * W * c, '£' + L * W * c, { pre: '£' }), null, fig),
          SP('', 'Fencing is sold in 5 m lengths.\nHow many lengths are needed to go all the way round the garden?', [`M1 perimeter 2 × (${L} + ${W}) = ${per} m`, `M1 ${per} ÷ 5`, `A1 ${rolls}`], num(rolls), null, fig)); } },
      { t: 'Probability', b: ['L:prob', 'expected', 'probTable'], f: () => { const r = ri(2, 9), b = ri(2, 9), g = ri(2, 9), T = r + b + g, N = T * ri(3, 8);
        return WHOLE(SP('', `A bag has ${r} red, ${b} blue and ${g} green counters.\nA counter is taken at random.\nWrite down the probability that it is red.`, [`B1 ${r}/${T} oe`]),
          SP('', 'Work out the probability that it is not green.', [`B1 ${T - g}/${T} oe`]),
          SP('', `A counter is taken and put back ${N} times.\nWork out how many times you would expect a red counter.`, [`M1 ${r}/${T} × ${N}`, `A1 ${r * N / T}`], num(r * N / T))); } },
      { t: 'Speed, distance, time', b: ['L:sdt'], f: () => { const d = pick([90, 120, 150, 180]), t = pick([1.5, 2, 2.5, 3]), s = cl(d / t), h = ri(7, 15), m = pick([0, 10, 15, 20, 40]), e = h * 60 + m + t * 60, hh = x => String(x).padStart(2, '0');
        return WHOLE(SP('', `A coach travels ${d} km in ${n(t)} hours.\nWork out its average speed.`, [`M1 ${d} ÷ ${n(t)}`, `A1 ${n(s)} km/h`], num(s, n(s) + ' km/h', { suf: 'km/h' })),
          SP('', `The coach leaves at ${hh(h)}:${hh(m)}.\nWhat time does it arrive?`, [`M1 ${n(t)} hours = ${Math.floor(t)} hour${Math.floor(t) === 1 ? '' : 's'}${t % 1 ? ` ${(t % 1) * 60} minutes` : ''}`, `A1 ${hh(Math.floor(e / 60))}:${hh(e % 60)}`])); } },
      { t: 'Percentages', b: ['L:pct-incdec'], f: () => { const p = pick([40, 60, 80, 120, 240]), x = pick([10, 20, 25]), np = cl(p * (1 + x / 100)), y = pick([10, 20, 50]), sp = cl(np * (1 - y / 100));
        return WHOLE(SP('', `A jacket costs £${p}.\nThe price goes up by ${x}%.\nWork out the new price.`, [`M1 ${x}% of ${p} = ${n(p * x / 100)}`, `A1 ${gbp(np)}`], num(np, gbp(np), { pre: '£' })),
          SP('', `Later, the new price is reduced by ${y}% in a sale.\nIs the sale price more or less than the original £${p}? You must show your working.`, [`M1 ${y}% of ${gbp(np)} = ${gbp(np * y / 100)}`, `C1 ${gbp(sp)}, so it is ${sp > p ? "more" : sp < p ? "less" : "the same"} (more or less with no figures scores 0)`])); } },
      { t: 'Sequences', b: ['L:nth-term', 'seqIn'], f: () => { const a = ri(2, 9), d = ri(3, 7), N = ri(80, 150), inSeq = (N - a) % d === 0, c = a - d, nth = `${d}n` + (c ? (c < 0 ? ` − ${-c}` : ` + ${c}`) : '');
        return WHOLE(SP('', `Here are the first four terms of a sequence.\n${a}   ${a + d}   ${a + 2 * d}   ${a + 3 * d}\nWrite down the next term.`, [`B1 ${a + 4 * d}`], num(a + 4 * d)),
          SP('', 'Work out an expression for the nth term.', [`B1 ${d}n + k`, `B1 ${nth}`]),
          SP('', `Is ${N} a term in the sequence? You must give a reason.`, [`M1 ${nth} = ${N}, or terms near ${N}`, `A1 ${inSeq ? `Yes, it is term ${(N - a) / d + 1}` : 'No, n is not a whole number'}`])); } },
      /* "How does this affect your answer?" (17 Dec 2026): about one in two real 1MA1F papers end a longer question with a part like this,
         marked C1 for the effect, supported (2024 June 1F Q22b, 2025 June 2F Q22b, 2023 Nov 1F Q21b, 2024 June 1F Q24b) */
      { t: 'Area', b: ['L:area', 'lshape', 'carpet'], f: () => { const L = ri(6, 14), W = ri(4, 9), A = L * W, c = pick([5, 6, 8, 10, 12, 15]), q1 = cl(A / c), bags = Math.ceil(q1 - 1e-9), c2 = c - pick([1, 2]), q2 = cl(A / c2), bags2 = Math.ceil(q2 - 1e-9), it = pick(['gravel', 'grass seed', 'compost']), who = name();
        const fig = { t: 'pg', p: [0, 0, L, 0, L, W, 0, W], s: [L + ' m', W + ' m'], fill: 1 }, dp = x => Number.isInteger(x) ? String(x) : x.toFixed(2) + '…';
        return WHOLE(SP('', `A rectangular garden is ${L} m long and ${W} m wide.\n${who} is going to cover all of the garden with ${it}.\nEach bag of ${it} covers ${n(c)} m².\nWork out the number of bags of ${it} ${who} needs.`, [`P1 area = ${L} × ${W} = ${A} m²`, `P1 ${A} ÷ ${n(c)} (= ${dp(q1)})`, `A1 ${bags}${Number.isInteger(q1) ? '' : ' (rounded up: part of a bag is a whole bag to buy)'}`], num(bags), null, fig),
          SP('', `${who} finds that each bag of ${it} only covers ${n(c2)} m².\nHow does this affect your answer to part (a)?`, [bags2 > bags ? `C1 ${who} needs more bags: ${A} ÷ ${n(c2)} = ${dp(q2)}, so ${bags2} bags` : `C1 no effect: ${A} ÷ ${n(c2)} = ${dp(q2)}, which still rounds up to ${bags} bags`], null, null, fig)); } },
      { t: 'Averages', b: ['L:averages', 'meanMissing'], f: () => { const xs = Array.from({ length: 5 }, () => ri(12, 40)), s = xs.reduce((p, q) => p + q); if (s % 5) return null;
        const k = ri(1, 4), up = Math.random() < .5, [what, u] = pick([['lengths of 5 sticks', 'cm'], ['masses of 5 parcels', 'kg'], ['times 5 runners took to finish a race', 'minutes']]), who = name();
        return WHOLE(SP('', `${who} recorded the ${what}, in ${u}.\n${xs.join('   ')}\nWork out the mean.`, [`M1 ${xs.join(' + ')} = ${s}, then ÷ 5`, `A1 ${s / 5} ${u}`], num(s / 5, s / 5 + ' ' + u, { suf: u })),
          SP('', `${who} then finds that one of the values was written down wrongly.\nThe correct value is ${5 * k} ${u} ${up ? 'more' : 'less'} than the one ${who} wrote.\nHow does this affect the mean?`, [`C1 the mean ${up ? 'increases' : 'decreases'} (by ${5 * k} ÷ 5 = ${k} ${u}, to ${s / 5 + (up ? k : -k)} ${u})`])); } },
      { t: 'Volume', b: ['volume', 'fill'], f: () => { const l = pick([40, 50, 60, 80]), w = pick([20, 30, 40]), h = pick([25, 30, 40, 50]), V = l * w * h, r = pick([2, 4, 5, 8]), t = V / 1000 / r; if (!Number.isInteger(t * 2)) return null;
        const who = name(), slow = Math.random() < .5;
        return WHOLE(SP('', `A fish tank is a cuboid ${l} cm by ${w} cm by ${h} cm.\nThe tank is empty.\nWater flows into the tank at ${r} litres per minute.\n1 litre = 1000 cm³\nWork out how many minutes it takes to fill the tank.`, [`P1 volume = ${l} × ${w} × ${h} = ${V} cm³`, `P1 ${V} ÷ 1000 = ${n(V / 1000)} litres`, `P1 ${n(V / 1000)} ÷ ${r}`, `A1 ${n(t)} minutes`], num(t, n(t) + ' minutes', { suf: 'minutes' })),
          slow ? SP('', `The water flows into the tank more slowly than ${r} litres per minute.\nHow does this affect your answer to part (a)?`, [`C1 it takes longer than ${n(t)} minutes (the same amount of water at a slower rate)`])
            : SP('', `${who} only fills the tank until the water is 5 cm below the top.\nHow does this affect your answer to part (a)?`, [`C1 it takes less time than ${n(t)} minutes (less water: ${l} × ${w} × ${h - 5} cm³)`])); } },
      { t: 'Rounding', b: ['L:rounding'], f: () => { const up = Math.random() < .5, A = pick([20, 30, 40, 50, 60, 70, 80, 90]), B = pick([3, 4, 5, 6, 7, 8, 9]), s = up ? -1 : 1;
        const a = cl(A + s * pick([0.6, 1.2, 1.9, 2.3, 3.4])), b = cl(B + s * pick([0.08, 0.13, 0.21, 0.34]));
        return WHOLE(SP('', `Work out an estimate for the value of\n${n(a)} × ${n(b)}`, [`M1 rounding both numbers to 1 significant figure: ${A} × ${B}`, `A1 ${A * B}`], num(A * B)),
          SP('', `Is your answer to part (a) an overestimate or an underestimate?\nGive a reason for your answer.`, [`C1 ${up ? 'overestimate, because both numbers were rounded up' : 'underestimate, because both numbers were rounded down'} ("${up ? 'overestimate' : 'underestimate'}" with no reason scores 0)`])); } }]
  };
  /* setups for this paper: science takes up to one whole question and short setups worth about half the bank marks; maths takes two whole ones.
     Returns parts tagged set (whole question) or blk (one lettered part with (i), (ii) ...), plus the one-liner sources each replaces. */
  function takeSets(track, k, left, used, have = [], skills = null) {
    const all = SETS[track] || [], key = s => 'set:' + track[0] + all.indexOf(s); /* least recently used setups first (14 Dec 2026) */
    const pool = shuf(all.filter(s => track === 'maths' || s.k === k)).sort((a, b) => (used ? recOf(used, key(a)) - recOf(used, key(b)) : 0)), out = [], aim = track === 'maths' ? 0 : Math.round(left * .65);
    let wholes = 0, minis = 0, got = 0, id = 0;
    const made = pool.map(s => { let r = null; for (let t = 0; t < 8 && !r; t++) r = s.f(); return [s, r]; });
    const miniCap = track === 'maths' ? 6 : Math.min(10, Math.max(1, Math.ceil(made.filter(x => x[1] && !x[1].whole).length * .6)));
    /* science: about half the short setups a paper has, so they take turns (14 Dec 2026); 16 Dec 2026: up to 10 a paper and three in five of them, with setups filling up to about two thirds of the marks, now that each science paper has 12 to 18: real 1SC0 papers have about 20 lettered parts for about 34 parts, so about 9 lettered parts have (i)/(ii) sub-parts */
    for (const [s, r] of made) {
      if (track === 'maths' ? wholes >= 2 : got >= aim) break;
      if (s.x && have.some(it => s.x.test(it.q[1]))) continue; /* x: a fixed exam question (exam.js) already on the paper asks the same thing (16 Dec 2026) */
      if (!r || (r.whole && wholes >= (track === 'maths' ? 2 : 1)) || (!r.whole && minis >= miniCap)) continue;
      const tag = (r.whole ? 'set' : 'blk') + (id++), ctx = r.ctx ? r.ctx + '\n' : '';
      const qs = r.parts.map(p => [s.t, ctx + p.q, p.any ? { any: p.s, max: p.any } : p.s, Object.assign(p.a ? { auto: p.a } : {}, r.whole ? { set: tag } : { blk: tag }, p.k ? { pk: p.k } : {}, p.fig ? { fig: p.fig } : {})]);
      const m = qs.reduce((x, q) => x + qMax(q), 0); if (m > left - 10) continue;
      const sk = skills ? qs.flatMap(q => skillsOf(q[1])) : []; if (sk.some(x => skills.has(x))) continue; sk.forEach(x => skills.add(x)); /* a skill already on the paper (16 Dec 2026) */
      r.whole ? wholes++ : minis++; got += m; left -= m; if (used) touch(used, key(s));
      qs.forEach(q => PPP_SEEN.add(q[1])); out.push(...qs.map(q => ({ q, m: qMax(q), k: q[3].pk, b: s.b || [] })));
    }
    return out;
  }
  return { FAM: FAM_F, POS: POS_F, FAM_H, G, P, C, B, PHYS, CHEM, BIO, fill, fillPhys, selfTest, skillsOf };
})();
