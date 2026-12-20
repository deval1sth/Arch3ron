/* Three ways to explain (11.18.33): after a wrong answer (or Show me) in practice, the method can be read as the usual steps
   or as the same idea in plain words; the third way is the worked example on the board (boardBtn, already there). The plain
   words are written for the 32 maths topics on the Foundation route; a topic without one shows only the steps, as before. */
const EXPLAIN = {
  'pct-of': 'Percent means "out of 100". Find 10% by dividing by 10 (or 1% by dividing by 100), then build up: 35% is three lots of 10% plus one 5%. On a calculator, write the percentage as a decimal (35% = 0.35) and multiply.',
  'pct-incdec': 'Think of the whole amount as 100%. After a 20% increase you have 120% of it, so multiply by 1.2. After a 20% decrease you have 80% of it, so multiply by 0.8. One multiplication does the whole job.',
  'pct-change': 'How big is the change compared with where you started? Work out the change (new minus old), divide by the ORIGINAL amount, then multiply by 100. Always divide by the starting value, never the new one.',
  'frac-of': 'The bottom number says how many equal groups to split into; the top says how many of those groups you take. For 3/5 of 40: split 40 into 5 groups of 8, then take 3 of them: 24.',
  'frac-add': 'You can only add pieces of the same size. Change the fractions so the bottom numbers match (a common denominator), then add or subtract the tops. The bottom stays the same, because the size of the pieces has not changed.',
  'frac-mul': 'Multiplying: top times top, bottom times bottom. Dividing: keep the first fraction, change ÷ to ×, and flip the second fraction upside down, then multiply.',
  'ratio-share': 'A ratio is a recipe of parts. Add the parts to get the total number of parts, divide the amount by that to find one part, then multiply up for each share. Sharing £50 in the ratio 2 : 3: 5 parts, one part is £10, so £20 and £30.',
  'ratio-simp': 'Just like simplifying a fraction: divide every part by the biggest number that goes into all of them. 12 : 18 divided by 6 is 2 : 3. If the parts have units, make them the same units first.',
  'bidmas': 'Not simply left to right. Brackets first, then powers (indices), then multiply and divide, then add and subtract. Multiply and divide have equal rank, so do them left to right; the same goes for add and subtract.',
  'negatives': 'Picture a number line. Adding a positive moves right; subtracting moves left. Subtracting a negative is the same as adding: 5 − (−3) = 8. When multiplying or dividing, the same signs give a positive and different signs give a negative.',
  'solve-1': 'An equation is a balance: whatever you do to one side, do to the other. Undo what was done to x in reverse order, so get rid of the + or − first, then the × or ÷.',
  'solve-2': 'Get the letters on one side and the numbers on the other. Take away the smaller x term from both sides so you are left with a positive number of x, then solve it like a normal equation.',
  'substitute': 'Swap each letter for its number, written in brackets, then work it out in BIDMAS order. The brackets stop sign mistakes: if x = −3, then x² is (−3)² = 9.',
  'expand': 'The number outside the bracket multiplies everything inside it. 3(x + 4) is 3 × x and 3 × 4, so 3x + 12. Watch the signs: −2(x − 5) = −2x + 10.',
  'nth-term': 'Find the gap between the terms: that is the number in front of n. Then work out what to add to (gap × n) to land on the first term. For 5, 8, 11: the gap is 3, so start with 3n; 3 × 1 = 3 and the first term is 5, so the nth term is 3n + 2.',
  'area': 'A triangle is half a rectangle, so its area is ½ × base × height, with the height at right angles to the base. For a trapezium, add the two parallel sides, halve that, then multiply by the height: ½(a + b)h.',
  'circles': 'Circumference is the distance round the edge: π × diameter. Area is the space inside: π × radius². Check which one you were given: the diameter is twice the radius.',
  'pythag': 'Only for right-angled triangles. Square the two shorter sides and add them to get the longest side squared: a² + b² = c². Looking for a shorter side? Subtract instead: longest² − the other short side².',
  'angles': 'Angles on a straight line add up to 180°, around a point to 360°, and inside a triangle to 180°. With parallel lines, look for F shapes (corresponding angles, equal), Z shapes (alternate angles, equal) and C shapes (co-interior angles, add up to 180°).',
  'averages': 'Mean: add them all up and divide by how many there are. Median: put them in order and take the middle one. Mode: the most common. Range: biggest minus smallest. The range is about spread, not an average.',
  'sdt': 'Speed is how far you go in each hour (or second). Speed = distance ÷ time, distance = speed × time, time = distance ÷ speed. Watch the units: if the speed is in km/h, minutes must become hours (30 minutes = 0.5 hours).',
  'std-form': 'A short way to write very big or very small numbers: a number from 1 up to (but not including) 10, times a power of 10. The power counts how many places the decimal point moves. Big numbers get a positive power, tiny ones a negative power.',
  'prob': 'Probability is the number of ways to get what you want out of all the equally likely outcomes, from 0 (impossible) to 1 (certain). The probabilities of all the outcomes add up to 1, so P(not A) = 1 − P(A).',
  'compound': 'Interest is earned on the interest too. Each year the amount is multiplied by the same multiplier: 3% interest means × 1.03. After n years, the amount is the start × 1.03ⁿ. Simple interest is different: the same amount is added every year.',
  'rounding': 'Find the digit you are rounding to and look at the next digit: 5 or more rounds up, 4 or less leaves it. Significant figures start at the first digit that is not zero, so 0.004562 to 2 significant figures is 0.0046.',
  'h-dbl': 'Every term in the first bracket multiplies every term in the second: four multiplications, then collect like terms. (x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15.',
  'h-fact': 'Expanding in reverse. For x² + bx + c, find two numbers that multiply to make c and add to make b. For x² + 7x + 12 they are 3 and 4 (3 × 4 = 12, 3 + 4 = 7), so it factorises to (x + 3)(x + 4).',
  'h-quad': 'Rearrange so it equals 0, factorise, then make each bracket equal 0. If (x + 3)(x − 2) = 0, then x = −3 or x = 2. Two brackets usually means two answers.',
  'h-sim': 'Two equations, two unknowns. Make the number in front of one letter the same in both, then add or subtract the equations so that letter disappears. Solve for the other letter, then put it back into one equation to find the first.',
  'h-trig': 'SOH CAH TOA links an angle to two sides of a right-angled triangle. Label the sides from the angle: opposite, adjacent (next to it) and hypotenuse (the longest, opposite the right angle). Choose the rule that uses the two sides you know or want.',
  'h-ind': 'A power says how many times a number is multiplied by itself. Multiplying with the same base: add the powers. Dividing: subtract them. A power of a power: multiply them. Anything to the power 0 is 1.',
  'h-revpct': 'You are given the amount AFTER the change and want the original. Work out what percentage you now have (after a 25% increase you have 125%), then divide by the multiplier: £165 ÷ 1.25 = £132. Never just take 25% off the new amount.',
  'err-int': 'A measurement rounded to 1 decimal place could have been anything up to 0.05 either side: half of the 0.1 it was rounded to. The lowest value rounds to the measurement, so it is included (≤). The highest would round up to the next one, so it is not included (<). Truncated is different: the digits were cut off, so the measurement itself is the lowest value.',
  'estimate': 'An estimate is a quick, rough answer. Round every number to 1 significant figure (its first non-zero digit, with zeros to keep its size), then work it out with those easy numbers. Never work out the exact answer first: the marks are for the rounding.',
  'fn-machine': 'A function machine does the boxes in order, left to right. To go backwards from the output, undo each box, starting with the last one: + becomes −, × becomes ÷. With a letter as the input, write what each box does to it.',
  'rearrange': 'Changing the subject is solving an equation, but with letters left in. Get the new letter on its own by undoing what has been done to it, in reverse order, and do the same thing to both sides every time.',
  'freq-tree': 'Everything adds up. In a frequency tree, the two branches from a box add up to the number in that box. In a two-way table, every row and every column adds up to its total. Find the gap you can fill first, then the next.',
  'counting': 'Each choice can go with every other choice. So multiply the number of choices for each part: 3 starters and 4 mains give 3 × 4 = 12 meals. Adding them would count each one only once.',
  'pressure': 'Pressure is how much force pushes on each square metre: pressure = force ÷ area. The same force on a smaller area gives a bigger pressure. To find the force, multiply pressure by area; to find the area, divide force by pressure.',
  'vectors': 'A column vector says how far to move: the top number is across (right is positive), the bottom number is up (up is positive). To add vectors, add the tops and add the bottoms. 2a means double both numbers in a.',
  'inv-prop': 'When more people share a job, it takes less time. Find the total amount of work first (people × time, as if one person did it all), then divide by the new number of people. If the answer goes the wrong way (more people, more time), you have used direct proportion by mistake.',
  'shape-eq': 'Write each shape’s perimeter, area or volume as an expression, put an equals sign between them, then solve. With π in the question, leave π as π: the answer is often given in terms of π.',
  'expand-simp': 'Multiply every term inside each bracket by what is outside it, watching the signs (minus times minus is plus). Then collect the x terms together and the number terms together. In a “show that” question, write every line: the marks are for the working.',
};
let EXV = 'steps';
(() => {
  const dp = drillPanel;
  drillPanel = function () {
    const r = dp.apply(this, arguments), q = DR && DR.q;
    if (!q || !EXPLAIN[q.id] || !['wrong', 'shown'].includes(DR.state) || !r || !r.querySelector) return r;
    const steps = r.querySelector('.fb.no ol.steps');
    if (!steps) { /* a question that shows only the answer (some multiple choice): the plain words go under it */
      const fb = r.querySelector('.fb.no'), row = fb && fb.querySelector('.row');
      if (row) row.before(h('p', { class: 'ex3-plain' }, EXPLAIN[q.id]));
      return r;
    }
    const pick = v => { EXV = v; render(); };
    const chipB = (v, label) => { const b = h('button', { type: 'button', class: 'chip' + (EXV === v ? ' on' : ''), 'aria-pressed': String(EXV === v) }, label); b.addEventListener('click', () => pick(v)); return b; };
    steps.before(h('div', { class: 'chips ex3' }, chipB('steps', 'Steps'), chipB('plain', 'In plain words')));
    if (EXV === 'plain') steps.replaceWith(h('p', { class: 'ex3-plain' }, EXPLAIN[q.id]));
    return r;
  };
})();
/* Science (11.18.34): the calculation and method topics, the ones that show steps. Physics equations start with the
   equation itself, taken from LEARN.PEQ so it always matches the one the question uses. */
(() => {
  const PH = {
    weight: 'Weight is the pull of gravity on a mass: every kilogram is pulled with g newtons. Mass stays the same everywhere; weight changes when g changes (it is smaller on the Moon).',
    work: 'Work done is energy transferred by a force. Push with F newtons through s metres in the direction of the force, and you transfer F × s joules.',
    spring: 'Each metre of stretch needs k newtons, so a stiffer spring has a bigger k. Use the extension (how much longer the spring got), not its whole length, and change cm into m first.',
    speed: 'Speed is the distance covered each second. Distance in metres and time in seconds give metres per second.',
    accel: 'Acceleration is how much the velocity changes each second. The change is the final velocity minus the starting velocity, so slowing down gives a negative acceleration.',
    newton2: 'A bigger resultant force gives a bigger acceleration; a bigger mass gives a smaller one. The resultant force is the overall force left once forces pulling in opposite directions are taken away from each other.',
    momentum: 'Momentum is mass on the move: mass × velocity. A heavy, slow lorry and a light, fast bullet can both have a lot. Like velocity, it has a direction.',
    ke: 'Kinetic energy is the energy something has because it is moving. Only the speed is squared: square the speed first, multiply by the mass, then halve. Double the speed and the kinetic energy goes up four times.',
    gpe: 'Lifting something stores energy: mass × g × the height it went up. Use the change in height, in metres.',
    'power-e': 'Power is how fast energy is transferred: joules every second, which is watts. The time must be in seconds (minutes × 60).',
    charge: 'Current is how much charge flows past each second, so charge = current × time. The time must be in seconds.',
    ohm: 'Resistance is how hard it is to push a current through. For the same current, more resistance needs a bigger potential difference.',
    'power-vi': 'Each coulomb of charge carries V joules, and I coulombs pass every second, so I × V joules are transferred each second.',
    'power-ir': 'This is the power that heats a resistor. Square the current first, then multiply by the resistance. Double the current and the power goes up four times.',
    'energy-pt': 'A 2000 W kettle transfers 2000 joules every second, so energy = power × time. The time must be in seconds.',
    'energy-qv': 'Potential difference is the energy each coulomb of charge carries, so energy = charge × potential difference.',
    density: 'Density is how much mass is packed into each unit of volume. Keep the units matched: kg with m³ gives kg/m³; g with cm³ gives g/cm³.',
    wave: 'Every second, f waves go past and each one is a wavelength long, so the wave travels f × λ metres each second. Wavelength in metres, frequency in hertz.'
  };
  for (const [id, words] of Object.entries(PH)) {
    const e = LEARN.PEQ[id]; if (!e || !LEARN.TOPIC['p-' + id]) continue;
    const d = /^(\S+) = (\S+) ÷ (\S+)$/.exec(e.eq);
    const how = id === 'ke' ? 'To find the speed: v² = 2 × Eₖ ÷ m, then take the square root.'
      : id === 'power-ir' ? 'To find the current: I² = P ÷ R, then take the square root.'
      : d ? `To find one of the others: ${d[2]} = ${d[1]} × ${d[3]}, and ${d[3]} = ${d[2]} ÷ ${d[1]}.`
      : 'To find one of the quantities on the right, divide the left-hand side by the others.';
    EXPLAIN['p-' + id] = `${e.eq}. ${words} ${how}`;
  }
  Object.assign(EXPLAIN, {
    'bc-mag': 'Magnification is how many times bigger the picture is than the real thing: image size ÷ actual size. Put both sizes in the same unit first (1 mm = 1000 µm). Magnification has no unit.',
    'bc-osmosis': 'Percentage change = (final mass − starting mass) ÷ starting mass × 100. A negative answer means the potato lost water by osmosis; a positive one means it took water in.',
    'bc-mean': 'Add up all the results and divide by how many results there are. If the question says a result is anomalous, leave it out before you work out the mean.',
    'cc-mr': 'Add up the relative atomic masses of every atom in the formula. A small number after a symbol counts that atom; a small number after a bracket multiplies everything inside it, so Ca(OH)₂ has 1 Ca, 2 O and 2 H.',
    'cc-pct': 'Percentage by mass = (Ar of the element × how many of its atoms there are) ÷ Mr of the compound × 100. Remember to count the atoms: NH₃ has 3 H.',
    'cc-conc': 'Concentration in g/dm³ = mass in grams ÷ volume in dm³. Change cm³ into dm³ first by dividing by 1000 (200 cm³ = 0.2 dm³).',
    'cc-rf': 'Rf = how far the spot moved ÷ how far the solvent moved, both measured from the start line. A spot never moves further than the solvent, so an Rf value is always less than 1.',
    'cc-rate': 'Mean rate = how much product was made (or reactant used up) ÷ the time it took. 20 cm³ of gas in 40 s is 0.5 cm³/s.',
    'ph-units': 'Work out how many of the small unit fit in one big one (100 cm in 1 m, 1000 g in 1 kg, 60 s in 1 minute). Changing to a smaller unit, multiply: the number gets bigger. Changing to a bigger unit, divide.',
    'ph-change': 'Put each change into the equation as a multiplier. In E = P × t, if P halves (× ½) and t doubles (× 2), E changes by ½ × 2 = 1, so it stays the same. If a quantity is squared in the equation, square its change too.',
    'ce-formula': 'The charges must add up to zero. Zn²⁺ and SO₄²⁻ cancel one to one, so ZnSO₄. For Al³⁺ and O²⁻, two Al³⁺ make 6+ and three O²⁻ make 6−, so Al₂O₃. If you need more than one of a group ion, put it in brackets, like Ca(OH)₂.',
    'ce-name': 'Name the metal first, then the other part. Only two elements: the second ends in -ide (chloride, oxide). A group with oxygen in it usually ends in -ate (sulfate, nitrate, carbonate). OH is hydroxide.',
    'ce-word': 'Look for the pattern. Acid + metal → salt + hydrogen. Acid + alkali → salt + water. Acid + carbonate → salt + water + carbon dioxide. A more reactive element pushes a less reactive one out of its compound: chlorine + potassium iodide → potassium chloride + iodine.',
    'ce-balance': 'You may only change the big numbers in front of a formula, never the small ones inside it. Count each element on both sides and fix one at a time, leaving hydrogen and oxygen until last. In ZnO + HCl → ZnCl₂ + H₂O there are 2 Cl on the right, so you need 2 HCl.'
  });
})();
