/* Archeron · Maths notes (Edexcel GCSE Mathematics 1MA1, Foundation). Written for Archeron; see notes.js for the markup. */
'use strict';
NOTE('n-m1', { s: 'maths', code: 'Number', t: 'Number skills', also: ['Number', 'Rounding', 'Indices', 'Standard form', 'Estimation', 'Error intervals'], test: 'rounding',
  blurb: 'Order of operations, factors, rounding, powers and standard form.',
  slip: 'Rounding: keep the size of the number. 4837 to 1 significant figure is **5000**, not 5.',
  pages: [
    { h: 'Order of operations and negatives', b: `
## BIDMAS
**B**rackets, **I**ndices, **D**ivide and **M**ultiply (left to right), **A**dd and **S**ubtract (left to right).
!eq 3 + 4 × 2² = 3 + 4 × 4 = 3 + 16 = 19
## Negative numbers
!vs Sum | Rule | Answer
5 − (−3) | two minuses together make a plus | 8
−4 + (−2) | plus a minus is a minus | −6
−6 × −2 | same signs: positive | 12
−12 ÷ 3 | different signs: negative | −4

!aid For × and ÷: **same signs, positive; different signs, negative**.
!tip On a calculator, put brackets round a negative before squaring: **(−3)² = 9**.
!sheet Brackets, Indices, ÷ and ×, then + and −.
!sheet × and ÷: same signs **positive**, different signs **negative**.` },
    { h: 'Factors, multiples and primes', b: `
- [[Factors|factor]] of 12: 1, 2, 3, 4, 6, 12. They divide into it.
- [[Multiples|multiple]] of 12: 12, 24, 36… They are its times table.
- [[Prime numbers|prime number]] have exactly two factors: 2, 3, 5, 7, 11, 13… **1 is not prime.**
## Prime factors
Keep splitting until every branch ends in a prime.
!eq 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5
## HCF and LCM of 24 and 60
24 = 2³ × 3 and 60 = 2² × 3 × 5.
- **HCF**: only what they **share**: 2² × 3 = **12**.
- **LCM**: the **highest power** of everything: 2³ × 3 × 5 = **120**.
!aid **F**actors are **f**ew. **M**ultiples are **m**any.
!tip "When will the buses next leave together?" is an LCM question. "The largest equal groups" is HCF.
!sheet HCF: the primes they **share**. LCM: the **highest power** of every prime.
!sheet 1 is **not** prime. 2 is the only even prime.` },
    { h: 'Rounding, estimating and error intervals', b: `
## Significant figures
Start counting at the **first digit that isn't 0**. Look at the next digit: 5 or more rounds up.
!vs Number | 1 sig. fig. | 2 sig. figs
4837 | 5000 | 4800
0.0462 | 0.05 | 0.046

## Estimating
Round **every number to 1 significant figure** first, then work it out.
!eq (39.4 × 5.12) ÷ 0.21 ≈ (40 × 5) ÷ 0.2 = 200 ÷ 0.2 = 1000
## Error intervals
Go **half a unit** each way. A length is 7.3 cm to 1 decimal place:
!eq 7.25 ≤ length < 7.35
**Truncated** to 7.3 means the rest was chopped off: 7.3 ≤ length < 7.4.
!aid The bottom gets **≤** (it can equal it). The top gets **<** (it can't).
!tip Dividing by 0.2 is the same as multiplying by 5. Answers get **bigger** when you divide by less than 1.
!sheet Estimate: round **everything to 1 significant figure** first.
!sheet Error interval: half a unit each way, **≤** at the bottom, **<** at the top.` },
    { h: 'Powers, roots and standard form', b: `
## Index laws (same base)
!vs Rule | Example
multiply: **add** the powers | 5³ × 5⁴ = 5⁷
divide: **subtract** the powers | 5⁶ ÷ 5² = 5⁴
power of a power: **multiply** | (5²)³ = 5⁶
power of 0 | 5⁰ = 1

A negative power means **one over**: 2⁻³ = 1/2³ = 1/8.
## Standard form
!eq a × 10ⁿ, where a is at least 1 but less than 10
- Big number: 45 000 = **4.5 × 10⁴**
- Small number: 0.0032 = **3.2 × 10⁻³**
- Multiply: (3 × 10⁵) × (4 × 10²) = 12 × 10⁷ = **1.2 × 10⁸**
!aid Negative power = a **small** number (less than 1), not a negative number.
!tip 12 × 10⁷ is not finished. The first number must be **less than 10**.
!sheet × add powers, ÷ subtract powers, power of a power multiply. Anything to the **0** is 1.
!sheet Standard form: a number from 1 up to 10, × 10 to a power.` }
  ] });

NOTE('n-m2', { s: 'maths', code: 'Number', t: 'Fractions and percentages', also: ['Fractions', 'Percentages', 'Compound interest', 'Money'], test: 'pct-incdec',
  blurb: 'The four operations, multipliers, reverse percentages and interest.',
  slip: 'Reverse percentages: divide by the multiplier. Don’t take the percentage off the new price.',
  pages: [
    { h: 'Fractions: all four operations', b: `
!vs To… | Do this | Example
Add or subtract | make the bottoms the same | 2/3 + 1/4 = 8/12 + 3/12 = 11/12
Multiply | top × top, bottom × bottom | 2/3 × 4/5 = 8/15
Divide | keep, change, flip | 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6
Find a fraction of | ÷ bottom, × top | 3/5 of 40 = 40 ÷ 5 × 3 = 24

## Mixed numbers
Make them top-heavy **first**: 2 1/3 = 7/3, because 2 × 3 + 1 = 7.
Then 2 1/3 × 1 1/2 = 7/3 × 3/2 = 21/6 = **3 1/2**.
!aid **K**eep, **C**hange, **F**lip: keep the first, change ÷ to ×, flip the second.
!tip You only need the same bottom number for **adding and subtracting**. Not for multiplying.
!sheet + and −: **same bottom**. ×: straight across. ÷: **keep, change, flip**.
!sheet Mixed numbers: make them **top-heavy** first.` },
    { h: 'Fractions, decimals and percentages', b: `
!fig numberTriangleFDP
!vs Fraction | Decimal | Percentage
1/2 | 0.5 | 50%
1/4 | 0.25 | 25%
1/5 | 0.2 | 20%
1/8 | 0.125 | 12.5%
1/10 | 0.1 | 10%
1/3 | 0.333… | 33.3…%

## Percentages without a calculator
Build from easy ones. 35% of £80: 10% is £8, so 30% is £24 and 5% is £4. Total **£28**.
!aid Per **cent** = out of a **hundred**.
!tip To put a mix in order, change them **all to decimals** first.
!sheet Fraction → decimal: top ÷ bottom. Decimal → percentage: × 100.
!sheet No calculator: find 10%, then 5% and 1%, and build it up.` },
    { h: 'Percentage change with multipliers', b: `
A **multiplier** does the whole change in one go.
!vs Change | Multiplier | Why
Increase by 15% | × 1.15 | 100% + 15% = 115%
Decrease by 15% | × 0.85 | 100% − 15% = 85%
Increase by 4% | × 1.04 | 104%, not 1.4

£60 with 15% off: 60 × 0.85 = **£51**.
## What was the percentage change?
!eq % change = change ÷ original × 100
£40 rises to £46: 6 ÷ 40 × 100 = **15%** increase.
!aid Always divide by the **original**. The **O** goes at the bottom, like the floor you started on.
!tip 4% is **0.04**, so a 4% rise is 1.04. Writing 1.4 would be a 40% rise.
!sheet Multiplier: increase **1 + the decimal**, decrease **1 − the decimal**.
!sheet !eq % change = change ÷ original × 100` },
    { h: 'Reverse percentages and compound interest', b: `
## Reverse percentages: find the original
Clue words: "**after** a 20% reduction the price is…", "**including** VAT".
A coat costs £48 after 20% off. The multiplier was 0.8, so go backwards: 48 ÷ 0.8 = **£60**.
Check it: 60 × 0.8 = 48.
## Compound interest
Interest is added to the new total every year.
!eq final amount = start × multiplier^years
£2000 at 3% for 4 years: 2000 × 1.03⁴ = **£2251.02**.
**Simple** interest is the same amount every year: 3% of £2000 = £60, so 4 years earns £240.
**Depreciation** is losing value: use a multiplier below 1, such as × 0.88 for 12% a year.
!aid Forwards **multiply**. Backwards **divide**.
!tip Read the last line: is it asking for the **total** or just the **interest**? For interest, take off the start.
!sheet Reverse: new price **÷ multiplier** = original.
!sheet !eq compound: start × multiplier^years` }
  ] });

NOTE('n-m3', { s: 'maths', code: 'Algebra', t: 'Algebra: expressions and equations', also: ['Algebra', 'Inequalities', 'Simultaneous equations', 'Quadratics', 'Equations'], test: 'solve-2',
  blurb: 'Simplify, expand, factorise, solve and rearrange.',
  slip: 'Expanding: multiply **both** terms in the bracket. 3(x + 4) is 3x + 12, not 3x + 4.',
  pages: [
    { h: 'Simplify, expand and factorise', b: `
## Simplify: collect like terms
3a + 5b − a + 2b = **2a + 7b**. And x × x = **x²**, but x + x = **2x**.
## Expand: multiply out
- 3(x + 4) = **3x + 12**
- x(x − 5) = **x² − 5x**
- (x + 3)(x + 5) = x² + 5x + 3x + 15 = **x² + 8x + 15**
## Factorise: put the brackets back
- 6x + 9 = **3(2x + 3)**. Take out the biggest number that goes into both.
- x² + 5x = **x(x + 5)**
- x² + 7x + 12: find two numbers that **multiply to 12** and **add to 7**: 3 and 4. So **(x + 3)(x + 4)**.
- x² − 25 = **(x + 5)(x − 5)**: the difference of two squares.
!aid **FOIL** for two brackets: **F**irst, **O**utside, **I**nside, **L**ast.
!tip Check any factorising by expanding it. It takes ten seconds and tells you if you are right.
!sheet Expand: multiply **everything** in the bracket. Factorise: the opposite.
!sheet x² + 7x + 12: **multiply to 12, add to 7** → (x + 3)(x + 4).` },
    { h: 'Solving equations', b: `
Do the **same thing to both sides** until x is alone.
## Letters on both sides
1. 5x − 3 = 2x + 12
2. Take 2x from both sides: 3x − 3 = 12
3. Add 3 to both sides: 3x = 15
4. Divide by 3: **x = 5**
Check: 5 × 5 − 3 = 22 and 2 × 5 + 12 = 22.
## Quadratics
x² + 7x + 12 = 0 gives (x + 3)(x + 4) = 0, so **x = −3 or x = −4**. The signs flip.
## Forming an equation
A triangle has angles x, 2x and 3x. They add to 180, so 6x = 180 and **x = 30**.
!aid An equation is a **balance**: do it to one side, do it to the other.
!tip Get rid of the **smaller** x term first and you avoid negatives.
!sheet Do the **same to both sides**. Clear the smaller x term first.
!sheet (x + 3)(x + 4) = 0 → x = **−3** or **−4**.` },
    { h: 'Formulas and inequalities', b: `
## Substituting
If a = 3 and b = −2: 4a + b² = 4 × 3 + (−2)² = 12 + 4 = **16**.
## Changing the subject
Undo it in reverse order. Make u the subject of v = u + at: take at from both sides, **u = v − at**.
## Inequalities
Solve them like equations, but keep the inequality sign. If you multiply or divide by a **negative**, the sign **flips**: −2x < 8 gives x > −4.
2x + 1 < 9, so 2x < 8, so **x < 4**.
!vs Sign | Says | On a number line
< or > | does not include it | open circle ○
≤ or ≥ | includes it | filled circle ●

Whole numbers for −2 < n ≤ 3: **−1, 0, 1, 2, 3**.
!aid The mouth of the sign **eats the bigger** number.
!tip Leave the answer as **x < 4**. Writing x = 4 loses the mark.
!sheet Changing the subject: undo each step in **reverse order**.
!sheet < and >: **open** circle. ≤ and ≥: **filled** circle.` },
    { h: 'Simultaneous equations', b: `
Two equations, two letters, and one pair of answers that fits both.
1. Label them: 3x + y = 11 and x + y = 5.
2. The y terms match. Same sign, so **subtract**: 2x = 6, so **x = 3**.
3. Put it back into the easier one: 3 + y = 5, so **y = 2**.
4. Check in the other: 3 × 3 + 2 = 11. Correct.
## If nothing matches
Multiply one equation first. For 2x + y = 8 and 3x − 2y = 5, double the first: 4x + 2y = 16. Signs differ, so **add**: 7x = 21, x = 3 and y = 2.
## On a graph
The answer is where the two lines **cross**.
!aid **S**ame **S**igns **S**ubtract. Different signs: add.
!tip Give **both** x and y. Stopping at x loses marks.
!sheet Match one letter, then **same signs subtract**, different signs add.
!sheet Put the answer back in to find the other letter, then **check**.` }
  ] });

NOTE('n-m4', { s: 'maths', code: 'Algebra', t: 'Sequences and graphs', also: ['Sequences', 'Graphs'], test: 'nth-term',
  blurb: 'The nth term, straight lines, curves and real-life graphs.',
  slip: 'The nth term of 5, 8, 11 is **3n + 2**, not n + 3.',
  pages: [
    { h: 'Sequences', b: `
## The nth term
5, 8, 11, 14…
1. The gap is **3**, so it starts **3n**.
2. The 3 times table is 3, 6, 9. Each term is **2 more**.
3. The nth term is **3n + 2**.
The 20th term is 3 × 20 + 2 = **62**.
## Is 100 in the sequence?
Solve 3n + 2 = 100: 3n = 98, n = 32.66… It isn't a whole number, so **no**.
## Special sequences
!vs Name | Example | Rule
Square | 1, 4, 9, 16, 25 | n²
Cube | 1, 8, 27, 64 | n³
Triangular | 1, 3, 6, 10, 15 | add 1 more each time
Fibonacci type | 1, 1, 2, 3, 5, 8 | add the last two
Geometric | 2, 6, 18, 54 | multiply by the same number

!aid The **gap** goes in **front** of the n.
!tip Going down, the gap is negative: 20, 17, 14 is **−3n + 23**.
!sheet The gap goes in front of n, then fix it with + or −: 5, 8, 11 is **3n + 2**.
!sheet Is it in the sequence? Solve it: n must be a **whole number**.` },
    { h: 'Straight lines: y = mx + c', b: `
!fig lineGraph
- **m** is the **gradient**: how steep the line is.
- **c** is the **y-intercept**: where it crosses the y-axis.
!eq gradient = change in y ÷ change in x
Through (1, 3) and (4, 12): (12 − 3) ÷ (4 − 1) = 9 ÷ 3 = **3**.
## Good to know
- [[Parallel]] lines have the **same gradient**: y = 2x + 1 and y = 2x − 5.
- Uphill (left to right) is positive. Downhill is negative.
- x = 3 is a **vertical** line. y = 3 is **horizontal**.
- Midpoint of (2, 3) and (6, 9): find the middle of each: **(4, 6)**.
!aid **c** is where it **c**rosses. **m** is how it **m**oves.
!tip Rearrange into y = first. In 2y = 6x + 4 the gradient is **3**, not 6.
!sheet !eq y = mx + c
!sheet m = gradient (up ÷ across), c = where it crosses the **y-axis**. Parallel: same m.` },
    { h: 'Curves and real-life graphs', b: `
## Quadratic graphs
y = x² makes a U shape (a **parabola**). For a table of values, put negatives in brackets: (−3)² = **9**.
- **Roots**: where the curve crosses the x-axis (y = 0).
- **Turning point**: the lowest or highest point.
- Join the points with a **smooth curve**, not a ruler.
## Distance–time graphs
!fig distanceTime
- Slope = speed. Flat = stopped. Back down = coming home.
!eq average speed = total distance ÷ total time
## Conversion graphs
Go from one axis, across or up to the line, then to the other axis. Draw the lines: they can earn a method mark.
!aid A quadratic **smiles** when x² is positive and **frowns** when it is negative.
!tip If one point of your curve looks wrong, it is. Re-check the **negative** value.
!sheet y = x² is a **smooth U**. Roots: where it crosses the x-axis.
!sheet Distance–time: slope = speed, flat = **stopped**.` }
  ] });

NOTE('n-m5', { s: 'maths', code: 'Ratio', t: 'Ratio, proportion and rates', also: ['Ratio', 'Proportion', 'Speed, distance, time', 'Measures', 'Scale and bearings'], test: 'ratio-share',
  blurb: 'Sharing, recipes, best buys, speed, density and pressure.',
  slip: 'Time: 1 hour 30 minutes is **1.5** hours, not 1.3.',
  pages: [
    { h: 'Ratio', b: `
## Simplify
12 : 18, divide both by 6: **2 : 3**. Make the units the same first: 50 cm : 2 m = 50 : 200 = **1 : 4**.
## Share £60 in the ratio 2 : 3
1. Add the parts: 2 + 3 = 5.
2. One part: 60 ÷ 5 = £12.
3. Multiply: 2 × 12 = **£24** and 3 × 12 = **£36**.
4. Check: 24 + 36 = 60.
## If you are told the difference
Ann and Ben share in the ratio 2 : 5. Ben gets £18 **more**. The difference is 5 − 2 = 3 parts, so 1 part = £6. Ann £12, Ben £30.
## Ratio to fraction
In 2 : 3, the first is **2/5** of the total, not 2/3.
!aid Everything starts with "**what is one part worth?**"
!tip Is the amount given the **total**, **one share** or the **difference**? Decide before you divide.
!sheet Add the parts → find **one part** → multiply → check.
!sheet Ratio 2 : 3 means the first is **2/5** of the whole.` },
    { h: 'Proportion, recipes and best buys', b: `
## Find one first
6 pens cost £4.20. One is 4.20 ÷ 6 = £0.70. So 10 pens cost **£7**.
## Recipes
For 4 people: 200 g flour. For 10 people: 200 ÷ 4 × 10 = **500 g**.
## Best buys
Work out the **same thing** for each. 400 g for £2.40 is 0.6p a gram. 650 g for £3.25 is 0.5p a gram. The **650 g** pack is better value.
## Inverse proportion
More of one means less of the other. 3 people take 8 hours: 3 × 8 = 24 hours of work. 4 people take 24 ÷ 4 = **6 hours**.
!aid **Direct**: both go the same way. **Inverse**: one up, one down.
!tip In a best buy, write what your numbers mean ("pence per gram") and **finish with a sentence**.
!sheet Direct: find **one**, then multiply.
!sheet Inverse: find the **total** work, then divide.` },
    { h: 'Speed, density and pressure', b: `
!eq speed = distance ÷ time
!eq density = mass ÷ volume
!eq pressure = force ÷ area
## Turning minutes into hours
Divide by 60. 45 minutes = 45 ÷ 60 = **0.75 hours**. 2 h 20 min = 2 + 20/60 = **2 1/3 hours**.
150 miles in 2.5 hours: 150 ÷ 2.5 = **60 mph**.
## Units tell you the sum
km/h means km **÷** hours. g/cm³ means grams **÷** cm³.
!vs Length | Area | Volume
1 m = 100 cm | 1 m² = 10 000 cm² | 1 m³ = 1 000 000 cm³

And 1 litre = 1000 cm³.
!aid "Per" means **divide**. Miles **per** hour: miles ÷ hours.
!tip Check your units match **before** you divide: minutes with mph will always go wrong.
!sheet !eq speed = distance ÷ time
!sheet !eq density = mass ÷ volume
!sheet Minutes to hours: **÷ 60**. 1.5 hours is 1 h 30 min.` },
    { h: 'Scale, maps and bearings', b: `
## Scales
1 : 50 000 means 1 cm on the map is 50 000 cm for real. That is 500 m, or **0.5 km**.
So 7 cm on the map is 7 × 0.5 = **3.5 km**.
## Bearings: three rules
1. Measure from the **North** line.
2. Go **clockwise**.
3. Use **three figures**: 065°, not 65°.
## The way back
The bearing back is 180° different. From A to B is 070°, so B to A is 070 + 180 = **250°**. If it is over 180°, take 180 off instead.
!aid Bearings: **N**orth, **C**lockwise, **3** figures.
!tip "The bearing of B **from** A" means stand at **A**. Draw the North line there.
!sheet Bearings: from **North**, **clockwise**, **three figures**.
!sheet Bearing back: add or take off **180°**.` }
  ] });

NOTE('n-m6', { s: 'maths', code: 'Geometry', t: 'Angles and shapes', also: ['Angles', 'Shapes', 'Transformations', 'Similar shapes', 'Vectors'], test: 'angles',
  blurb: 'Angle facts, polygons, transformations, similar shapes and vectors.',
  slip: 'Giving the angle without the **reason**. "Give reasons" means name the fact.',
  pages: [
    { h: 'Angle facts', b: `
!vs Where | Fact
On a straight line | add up to 180°
Around a point | add up to 360°
Where two lines cross | vertically opposite angles are equal
In a triangle | add up to 180°
In a quadrilateral | add up to 360°
In an isosceles triangle | the two base angles are equal

## Parallel lines
!fig parallelAngles
!aid Look for letters: **Z** is alternate, **F** is corresponding, **C** is co-interior.
!tip Write the **proper names** in your reasons. "Z angles" does not get the mark. "Alternate angles are equal" does.
!sheet Line **180°**, point **360°**, triangle **180°**, quadrilateral **360°**.
!sheet Alternate and corresponding are **equal**. Co-interior add to **180°**.` },
    { h: 'Polygons', b: `
!eq exterior angles always add up to 360°
!eq interior angles add up to (n − 2) × 180°
## Regular polygons: go outside first
A regular octagon: exterior = 360 ÷ 8 = **45°**. Interior = 180 − 45 = **135°**.
## Find the number of sides
Interior angle 150°: exterior = 180 − 150 = 30°. Sides = 360 ÷ 30 = **12**.
!vs Shape | Sides | Interior total
Triangle | 3 | 180°
Quadrilateral | 4 | 360°
Pentagon | 5 | 540°
Hexagon | 6 | 720°
Octagon | 8 | 1080°

!aid Stuck? Find the **exterior** angle first. It nearly always opens the question.
!tip Interior + exterior = **180°**, because they sit on a straight line.
!sheet Exterior angles total **360°**. Interior total **(n − 2) × 180°**.
!sheet Regular: exterior = 360 ÷ n, interior = **180 − exterior**.` },
    { h: 'Transformations', b: `
!vs Transformation | You must say | Marks clue
Translation | the vector | slides, same way up
Reflection | the mirror line, e.g. x = 2 | flipped
Rotation | angle, direction, centre | turned
Enlargement | scale factor and centre | changes size

## Vectors for translations
The top number is **across** (right is positive). The bottom number is **up** (down is negative).
## Enlargement
Measure from the centre to each corner, then multiply by the scale factor. Scale factor 1/2 makes it **smaller**.
## Adding vectors
Add the tops, add the bottoms. (3 over 1) + (2 over −4) = **(5 over −3)**.
!aid **T**ranslate needs **1** thing, **R**eflect **1**, **E**nlarge **2**, **R**otate **3**.
!tip "Describe fully the **single** transformation": name just one. Two transformations score nothing.
!sheet Translate: **vector**. Reflect: **line**. Rotate: **angle, direction, centre**. Enlarge: **scale factor, centre**.` },
    { h: 'Similar and congruent shapes', b: `
- [[Congruent]]: same shape, **same size**.
- [[Similar]]: same shape, **different size**. Angles stay the same and sides share a scale factor.
## Finding a missing side
Two similar triangles: a 4 cm side matches a 10 cm side. Scale factor = 10 ÷ 4 = **2.5**.
- A 6 cm side on the small one becomes 6 × 2.5 = **15 cm**.
- A 20 cm side on the big one came from 20 ÷ 2.5 = **8 cm**.
## Congruent triangles
They are congruent if you can show **SSS**, **SAS**, **ASA** or **RHS**.
!aid To the big shape: **multiply**. To the small shape: **divide**.
!tip Redraw the triangles **the same way up** first, so you match the right sides.
!sheet Congruent: same size. Similar: scaled, with the **same angles**.
!sheet Scale factor = big ÷ small, using **matching sides**.` }
  ] });

NOTE('n-m7', { s: 'maths', code: 'Geometry', t: 'Area, volume and triangles', also: ['Area', 'Volume', 'Circles', 'Pythagoras', 'Trigonometry'], test: 'circles',
  blurb: 'Areas, circles, prisms, Pythagoras and SOH CAH TOA.',
  slip: 'Circles: check whether you were given the **radius** or the **diameter** before you start.',
  pages: [
    { h: 'Area and perimeter', b: `
!vs Shape | Area
Rectangle | length × width
Triangle | 1/2 × base × height
Parallelogram | base × height
Trapezium | 1/2 × (a + b) × height

- The height is always the **upright** one, at 90° to the base. Never the sloping side.
- Trapezium with parallel sides 5 and 9 and height 4: 1/2 × 14 × 4 = **28**.
- **Compound shapes**: split into rectangles, find each area, then add.
- [[Perimeter]]: the distance round the edge. Fill in every missing side first.
!aid Trapezium: "**half the sum** of the parallel sides, **times** the distance between them".
!tip Carpet, paint and tile questions: find the area, find how many, **round up**, then find the cost.
!sheet Triangle **1/2 × base × height**. Trapezium **1/2 × (a + b) × height**.
!sheet Use the **upright** height, not the slope.` },
    { h: 'Circles', b: `
!fig circleParts
!eq circumference = π × diameter
!eq area = π × radius²
Radius 5 cm: circumference = π × 10 = **31.4 cm**. Area = π × 25 = **78.5 cm²**.
## Parts of a circle
A [[sector]] is a fraction of the circle: **angle ÷ 360**.
A 90° sector, radius 6 cm: 90/360 × π × 36 = 9π = **28.3 cm²**.
A **semicircle's perimeter** is half the circumference **plus the diameter**.
!aid "**Cherry pie's delicious**": C = πd. "**Apple pies are too**": A = πr².
!tip "In terms of π" means leave π in: write **25π**, don't press the button.
!sheet !eq C = πd
!sheet !eq A = πr²
!sheet Sector: **angle ÷ 360** of the circle. Semicircle perimeter: add the **straight edge**.` },
    { h: 'Volume and surface area', b: `
A [[prism]] has the same cross-section all the way along.
!eq volume of a prism = area of cross-section × length
- Cuboid: length × width × height.
- **Cylinder**: πr² × height. Radius 3, height 10: π × 9 × 10 = 90π = **282.7 cm³**.
- **Surface area**: find the area of every face and add them. A cuboid has 6 faces, in 3 matching pairs.
## Filling problems
1. Find the volume.
2. Change the units: 1 litre = 1000 cm³.
3. Divide by the rate, or by the size of each cup.
## Plans and elevations
Plan = from **above**. Front elevation = from the **front**. Side elevation = from the **side**.
!aid Area is **2** letters of measuring (cm²). Volume is **3** (cm³).
!tip Cone, sphere and pyramid formulas are **given** to you in the question or on the formulae sheet.
!sheet Prism: **cross-section × length**. Cylinder: **πr²h**.
!sheet Surface area: add up **every face**. 1 litre = 1000 cm³.` },
    { h: 'Pythagoras and trigonometry', b: `
Both only work in **right-angled** triangles.
!fig rightTriangle
## Pythagoras: sides only
!eq a² + b² = c² (c is the longest side)
- Longest side: **add**. 6 and 8: √(36 + 64) = √100 = **10**.
- Shorter side: **subtract**. 13 and 5: √(169 − 25) = √144 = **12**.
## Trigonometry: when an angle is involved
!eq sin x = O/H    cos x = A/H    tan x = O/A
1. Label the sides O, A and H.
2. Choose the one that uses the two you have.
3. Side: hypotenuse 10, angle 30°, find the opposite: 10 × sin 30° = **5**.
4. Angle: opposite 3, adjacent 4: x = tan⁻¹(3 ÷ 4) = **36.9°**.
## Exact values to learn
!vs | 0° | 30° | 45° | 60° | 90°
sin | 0 | 1/2 | √2/2 | √3/2 | 1
cos | 1 | √3/2 | √2/2 | 1/2 | 0
tan | 0 | √3/3 | 1 | √3 | none

!aid **SOH CAH TOA**.
!tip Sense check: the hypotenuse must be the **longest** side in your answer.
!sheet !eq a² + b² = c²
!sheet Longest side: add. Shorter side: **subtract**.
!sheet **SOH CAH TOA**. For an angle use sin⁻¹, cos⁻¹ or tan⁻¹.` }
  ] });

NOTE('n-m8', { s: 'maths', code: 'Probability and statistics', t: 'Probability and statistics', also: ['Probability', 'Averages', 'Statistics'], test: 'averages',
  blurb: 'Trees, Venn diagrams, averages, tables and charts.',
  slip: 'Mean from a table: divide by the **total frequency**, not by the number of rows.',
  pages: [
    { h: 'Probability basics', b: `
0 is impossible, 1 is certain. Write it as a fraction, decimal or percentage, **never** as "1 in 6".
!eq probability = ways it can happen ÷ total outcomes
- All the probabilities **add up to 1**. If P(rain) = 0.3, P(no rain) = **0.7**.
- **Expected** number = probability × number of tries. P(win) = 0.2, 50 games: **10 wins**.
- **Relative frequency** = times it happened ÷ total tries. More tries make it more reliable.
## Listing outcomes
Be organised. Two coins: HH, HT, TH, TT. A coin and a dice: 2 × 6 = **12** outcomes.
!aid Not happening = **1 − happening**.
!tip "Is the dice fair?" Compare what happened with what you would **expect**, and mention the number of throws.
!sheet Probabilities add up to **1**.
!sheet Expected = **probability × tries**. More tries = more reliable.` },
    { h: 'Tree diagrams and Venn diagrams', b: `
!fig probTree P(red) = 0.3, twice
- **Along** the branches: multiply.
- **Between** the routes: add.
- P(one of each) = 0.21 + 0.21 = **0.42**. The four ends add up to 1.
- **Without replacement**: the second set of branches changes. 3 red out of 10, then 2 red out of 9.
!fig venn
## Venn diagrams
- **A ∩ B**: in A **and** B, the middle.
- **A ∪ B**: in A **or** B **or both**, all of both circles.
- **A′**: **not** in A.
- Fill in the **middle first**, then take it off each circle's total.
!aid ∩ looks like **n** for i**n** both. ∪ is for **U**nion, everything together.
!tip "At least one" is often quickest as **1 − none**.
!sheet Tree: **multiply along**, **add between** routes.
!sheet ∩ = both. ∪ = either or both. A′ = not A. Fill the **middle first**.` },
    { h: 'Averages and range', b: `
For 3, 5, 5, 8, 9:
!vs Name | How | Answer
Mean | total ÷ how many | 30 ÷ 5 = 6
Median | the middle, **in order** | 5
Mode | the most common | 5
Range | biggest − smallest | 9 − 3 = 6

With an even count, the median is **halfway** between the middle two.
## Mean from a frequency table
Goals 0, 1, 2, 3 happened 4, 6, 7, 3 times.
1. Multiply each row: 0, 6, 14, 9. Total = **29 goals**.
2. Add the frequencies: 4 + 6 + 7 + 3 = **20 games**.
3. 29 ÷ 20 = **1.45**.
With **grouped** data, use the **midpoint** of each group. The answer is an estimate.
## A missing number
4 numbers have a mean of 7, so they total 28. If three of them add to 19, the last is **9**.
!aid Hey diddle diddle, the **median's the middle**. The **mode's the most**. The **range** is the space between.
!tip To compare two groups, compare an **average** and the **range**, and say what each means in the story.
!sheet Mean = total ÷ how many. Median = middle **in order**. Mode = most. Range = big − small.
!sheet Table: (value × frequency) total ÷ **total frequency**. Grouped: use **midpoints**.` },
    { h: 'Charts and scatter graphs', b: `
## Pie charts
The whole pie is 360°. For 40 people, each is 360 ÷ 40 = **9°**. So 12 people get 12 × 9 = **108°**.
## Scatter graphs
!fig scatter
- **Positive**: as one goes up, the other goes up.
- **Negative**: as one goes up, the other goes down.
- **Line of best fit**: a straight ruler line through the middle of the points.
- **Outlier**: a point far from the pattern.
- Estimating **outside** the data is unreliable.
## Samples
A **random** sample gives everyone an equal chance. A bigger sample is more reliable. Asking only your friends is **biased**.
## Bad graphs
Look for a scale that doesn't start at 0, uneven gaps, missing labels, or a key with no title.
!aid Correlation is not cause: ice cream does not cause sunburn.
!tip Describe the relationship **in context**: "the older the car, the lower its value".
!sheet Pie: **360 ÷ total** = degrees each.
!sheet Positive: both rise. Negative: one rises, one falls. Outside the data = **unreliable**.` }
  ] });
