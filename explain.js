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
  'h-revpct': 'You are given the amount AFTER the change and want the original. Work out what percentage you now have (after a 25% increase you have 125%), then divide by the multiplier: £165 ÷ 1.25 = £132. Never just take 25% off the new amount.'
};
let EXV = 'steps';
(() => {
  const dp = drillPanel;
  drillPanel = function () {
    const r = dp.apply(this, arguments), q = DR && DR.q;
    if (!q || !EXPLAIN[q.id] || !['wrong', 'shown'].includes(DR.state) || !r || !r.querySelector) return r;
    const steps = r.querySelector('.fb.no ol.steps'); if (!steps) return r;
    const pick = v => { EXV = v; render(); };
    const chipB = (v, label) => { const b = h('button', { type: 'button', class: 'chip' + (EXV === v ? ' on' : ''), 'aria-pressed': String(EXV === v) }, label); b.addEventListener('click', () => pick(v)); return b; };
    steps.before(h('div', { class: 'chips ex3' }, chipB('steps', 'Steps'), chipB('plain', 'In plain words')));
    if (EXV === 'plain') steps.replaceWith(h('p', { class: 'ex3-plain' }, EXPLAIN[q.id]));
    return r;
  };
})();
