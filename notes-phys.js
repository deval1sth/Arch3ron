/* Archeron · Physics notes (Edexcel GCSE Combined Science 1SC0, Foundation). Written for Archeron; see notes.js for the markup.
   Topic names (t) match the paper topics, so "Your marks to win back" can find lost marks. */
'use strict';
NOTE('n-p1', { s: 'physics', code: 'Topic 1', t: 'Key concepts of physics', also: ['Units', 'SI units'], test: 'd-p-forces',
  blurb: 'Units, prefixes, standard form and how to rearrange an equation.',
  slip: 'Forgetting to convert to base units (kJ to J, g to kg, minutes to seconds) **before** using the equation.',
  pages: [
    { h: 'Units and prefixes', b: `
Every physics answer needs a number **and** a unit. The base (SI) units are the ones the equations expect.
!vs Quantity | Unit | Symbol
Mass | kilogram | kg
Distance | metre | m
Time | second | s
Current | ampere | A
Temperature | kelvin or degree Celsius | K, °C

## Prefixes
!vs Prefix | Means | Example
kilo (k) | × 1000 | 2 kJ = 2000 J
mega (M) | × 1 000 000 | 3 MW = 3 000 000 W
milli (m) | ÷ 1000 | 250 mA = 0.25 A
micro (µ) | ÷ 1 000 000 | 5 µm = 0.000005 m
nano (n) | ÷ 1 000 000 000 | 500 nm

!aid **K**ing **M**ega is big; **m**illi and **µ**icro are tiny. Big prefix: multiply. Tiny prefix: divide.
!tip Convert **before** you put numbers into an equation. Grams to kilograms: ÷ 1000. Minutes to seconds: × 60. Hours to seconds: × 3600.
!sheet Base units: **kg, m, s, A**. Convert before calculating.
!sheet kilo × 1000 · mega × 1 000 000 · milli ÷ 1000 · micro ÷ 1 000 000` },
    { h: 'Standard form and significant figures', b: `
Physics deals with very big and very small numbers, so we use **standard form**: a number between 1 and 10, times a power of 10.
- 3 000 000 = 3 × 10⁶
- 0.0004 = 4 × 10⁻⁴
- The speed of light is 3 × 10⁸ m/s.
## Rounding
- Give your answer to the same number of **significant figures** as the data in the question, usually 2 or 3.
- Don't round in the middle of a calculation: keep the full number on your calculator.
!aid Positive power: a **big** number. Negative power: a **small** number (a decimal).
!tip On a calculator use the **×10ˣ** button, not "× 10 ^". It saves bracket mistakes.
!sheet Standard form: a number from 1 to 10 × 10ⁿ. Negative power = small number.
!sheet Round only at the **end**, to the sig figs in the question.` },
    { h: 'Using equations', b: `
Most calculation questions follow the same four steps, and each step can earn a mark.
1. **Write** the equation in words or symbols.
2. **Substitute** the numbers, in base units.
3. **Rearrange** if needed, then work it out.
4. Write the **answer with its unit**.
## Rearranging
!eq speed = distance ÷ time
- To find distance: distance = speed × time.
- To find time: time = distance ÷ speed.
!aid For a "this = that ÷ other" equation, draw a triangle: the top thing goes on top, the other two underneath, side by side. Cover the one you want.
!tip Even if your final answer is wrong, writing the equation and substituting the numbers usually still scores marks. **Always show working.**
!sheet Write equation → substitute → rearrange → answer **with unit**.
!sheet Working scores marks even when the final answer is wrong.` }
  ] });

NOTE('n-p2', { s: 'physics', code: 'Topic 2', t: 'Motion and forces', also: ['Motion', 'Forces', 'Speed'], test: 'd-p-forces',
  blurb: 'Speed, velocity, acceleration, graphs of motion and Newton’s laws.',
  slip: 'Reading the wrong thing off a graph: on a distance-time graph the slope is speed; on a velocity-time graph the slope is acceleration.',
  pages: [
    { h: 'Speed, velocity and acceleration', b: `
## Scalars and vectors
- A [[scalar]] has size only: distance, speed, mass, energy, time.
- A [[vector]] has size **and direction**: displacement, velocity, force, acceleration, momentum.
## Speed
!eq average speed = distance ÷ time
Typical speeds: walking about 1.5 m/s, cycling about 6 m/s, a car on a main road about 13 m/s. Sound in air is about 330 m/s.
## Acceleration
[[Acceleration]] is how quickly velocity changes.
!eq acceleration = change in velocity ÷ time
!eq a = (v − u) ÷ t
- **u** is the starting velocity and **v** is the final velocity, both in m/s.
- Acceleration is in **m/s²**. Slowing down gives a negative acceleration (deceleration).
!eq v² − u² = 2 × a × x
!aid **V**ector = has a **V**ay to go (a direction).
!tip In a = (v − u) ÷ t, starting from rest means **u = 0**. "Comes to a stop" means **v = 0**.
!sheet Scalar: size only. Vector: size **and direction** (velocity, force, acceleration).
!sheet !eq a = (v − u) ÷ t
!sheet !eq v² − u² = 2ax` },
    { h: 'Graphs of motion', b: `
!fig distanceTime A distance-time graph
- The **slope** (gradient) is the **speed**. Steeper means faster.
- A flat line means the object is **stopped**.
- Speed = change in distance ÷ change in time, read off two points on the line.
!fig velocityTime A velocity-time graph
- The **slope** is the **acceleration**.
- A flat line means **steady speed** (no acceleration).
- The **area under the line** is the **distance travelled**.
!aid **D**-t slope = spee**D**. **V**-t slope = acceleration, **V**-t area = distance.
!tip For area under a v-t graph, split it into **triangles** (½ × base × height) and **rectangles**, then add them up.
!sheet Distance-time: slope = **speed**; flat = stopped.
!sheet Velocity-time: slope = **acceleration**; area = **distance**.` },
    { h: 'Newton’s laws', b: `
## First law
If the [[resultant force]] on an object is **zero**, it stays still or keeps moving at the **same speed in the same direction**.
## Second law
A resultant force makes an object **accelerate**.
!eq force = mass × acceleration
!eq F = m × a
- Bigger force → bigger acceleration. Bigger mass → smaller acceleration.
## Third law
When two objects interact, they exert **equal and opposite** forces on **each other**. You push on the wall; the wall pushes back on you.
## Weight
[[Weight]] is the force of gravity on a mass.
!eq weight = mass × gravitational field strength
!eq W = m × g
- On Earth, g = 10 N/kg. Mass is in kg; weight is in **newtons**.
!aid 1st: **balanced** = no change. 2nd: **F = ma**. 3rd: **pairs**, equal and opposite.
!tip Third-law pairs act on **different** objects and are the **same type** of force. Weight and the floor pushing up are **not** a third-law pair.
!sheet Resultant force zero → no change in motion.
!sheet !eq F = m × a
!sheet !eq W = m × g (g = 10 N/kg)` },
    { h: 'Stopping distance', b: `
- **Momentum** is a vector too, but its equation is Higher tier, so you don't need it.
## Stopping distance
!eq stopping distance = thinking distance + braking distance
!vs Thinking distance gets longer with | Braking distance gets longer with
higher speed | higher speed
tiredness, alcohol, drugs | wet or icy roads
distractions, like a phone | worn tyres or brakes
 | a heavier vehicle

- **Reaction time** is usually 0.2–0.9 s.
- Doubling the speed **doubles** the thinking distance but makes the braking distance about **four times** as long.
!aid **T**hinking is about the **T**ired driver. **B**raking is about the **B**rakes, tyres and road.
!tip "Explain how ice affects stopping distance": less **friction** between tyres and road → **braking distance** increases. Say which part of the stopping distance changes.
!sheet Double the speed: thinking **doubles**, braking about **four times**.
!sheet Stopping = **thinking** (driver) + **braking** (car and road).` }
  ] });

NOTE('n-p3', { s: 'physics', code: 'Topic 3', t: 'Conservation of energy', also: ['Energy', 'Energy stores', 'Efficiency'], test: 'd-p-energy',
  blurb: 'Energy stores, kinetic and gravitational energy, efficiency and energy resources.',
  slip: 'Forgetting to **square the speed** in kinetic energy, or using grams instead of kilograms.',
  pages: [
    { h: 'Energy stores and transfers', b: `
Energy is never made or destroyed: it is only **transferred** between stores. This is the [[conservation of energy]].
## The stores
- **Kinetic**: anything moving.
- **Gravitational potential**: anything raised up.
- **Elastic**: anything stretched or squashed.
- **Thermal**: anything hot.
- **Chemical**: fuels, food, batteries.
- **Nuclear**: inside atoms.
- **Magnetic** and **electrostatic**.
## How energy is transferred
By **heating**, by a **force** doing work, by an **electric current**, or by **waves** (light and sound).
!aid "**K**ind **G**orillas **E**njoy **T**asty **C**runchy **N**uts": Kinetic, Gravitational, Elastic, Thermal, Chemical, Nuclear.
!tip Describe a transfer as **store → store**. A falling ball: gravitational potential → kinetic.
!sheet Energy is **conserved**: only moved between stores.
!sheet Stores: kinetic, gravitational, elastic, thermal, chemical, nuclear, magnetic, electrostatic.` },
    { h: 'Kinetic and gravitational energy', b: `
!eq kinetic energy = ½ × mass × (speed)²
!eq KE = ½ × m × v²
!eq gravitational potential energy = mass × g × height
!eq GPE = m × g × h
- Energy is in **joules (J)**, mass in **kg**, speed in **m/s**, height in **m**, g = 10 N/kg.
## Worked example
A 2 kg ball moves at 3 m/s. KE = ½ × 2 × 3² = ½ × 2 × 9 = **9 J**.
## Falling objects
If no energy is wasted, the GPE lost = the KE gained. So you can use GPE to find the speed at the bottom.
!aid In KE, only the **speed** gets the square, so do it first: v², then × m, then ÷ 2.
!tip Square the speed **before** multiplying. 3² = 9, not 6.
!sheet !eq KE = ½ × m × v²
!sheet !eq GPE = m × g × h
!sheet Falling: GPE lost = KE gained (if nothing is wasted).` },
    { h: 'Wasted energy and efficiency', b: `
Some energy is always transferred to stores we don't want, usually **thermal** energy in the surroundings. This is called [[dissipated|dissipation]] or wasted energy.
!fig sankey A Sankey diagram
!eq efficiency = useful energy out ÷ total energy in
- Times by 100 for a percentage. Efficiency can **never** be more than 100%.
## Reducing waste
- **Lubricate** moving parts to cut friction.
- **Insulate** buildings: loft insulation, cavity walls, double glazing.
- Thicker walls and materials with **lower thermal conductivity** lose heat more slowly.
!aid Efficiency = **useful ÷ total**. "You ÷ Total", useful always on top.
!tip If your efficiency comes out bigger than 1 (or 100%), you've put the numbers upside down.
!sheet !eq efficiency = useful out ÷ total in
!sheet Wasted energy usually goes to **thermal** stores. Reduce it with **lubrication** and **insulation**.` },
    { h: 'Energy resources', b: `
!vs Resource | Renewable? | For | Against
Fossil fuels | no | reliable, cheap | CO₂, will run out
Nuclear | no | reliable, no CO₂ | radioactive waste
Wind | yes | no CO₂, free fuel | not always windy
Solar | yes | no CO₂ | not at night
Hydroelectric | yes | reliable, quick start | floods valleys
Tides | yes | predictable | few places
Biofuels | yes | can be carbon-neutral | uses farmland

- [[Renewable resource|renewable energy]] resources will not run out.
- The UK still uses fossil fuels because they are **reliable** and can meet demand at any time.
!aid Renewables are **re-newed** by nature: wind, sun, water, plants.
!tip For "evaluate" questions, give a **for**, an **against**, then a **conclusion**.
!sheet Renewable: wind, solar, hydro, tides, biofuels. Non-renewable: fossil fuels, nuclear.
!sheet Fossil fuels: reliable but release **CO₂** and will run out.` }
  ] });

NOTE('n-p4', { s: 'physics', code: 'Topic 4', t: 'Waves', also: ['Wave properties', 'Sound'], test: 'd-p-waves',
  blurb: 'Transverse and longitudinal waves, the wave equation, and refraction.',
  slip: 'Mixing up **frequency** and **wavelength**, or forgetting that waves carry energy, not matter.',
  pages: [
    { h: 'Two kinds of wave', b: `
Waves transfer **energy and information** from one place to another. They do **not** transfer matter.
!fig transverseWave A transverse wave
- In a [[transverse wave]], the vibrations are at **right angles** to the direction the wave travels. Examples: light, all EM waves, ripples on water.
!fig longitudinalWave A longitudinal wave
- In a [[longitudinal wave]], the vibrations are **along** (parallel to) the direction the wave travels. Example: sound.
!aid **T**ransverse: vibrations make a **T** with the direction. **L**ongitudinal: vibrations **L**ine up with it.
!tip To prove water waves don't move the water along: a cork on the water just **bobs up and down**, it doesn't travel with the wave.
!sheet Waves carry **energy**, not matter.
!sheet Transverse: vibration **at right angles** (light). Longitudinal: vibration **along** (sound).` },
    { h: 'Describing waves', b: `
- [[Amplitude]]: the maximum height from the middle line. Bigger amplitude = more energy (louder, brighter).
- [[Wavelength]] (λ): the distance from one point on a wave to the same point on the next, e.g. crest to crest. In metres.
- [[Frequency]] (f): how many waves pass a point **each second**. In hertz (Hz).
- [[Period]] (T): the time for one wave.
!eq wave speed = frequency × wavelength
!eq v = f × λ
!eq wave speed = distance ÷ time
## Measuring the speed of sound
1. Stand a measured distance (e.g. 100 m) from a wall or a friend.
2. Make a loud sound, like a clap or two blocks hit together.
3. Time how long until it is heard (or the echo comes back: then the distance is doubled).
4. Speed = distance ÷ time. Repeat and average.
!aid **F**requency is how **F**requent: waves per second.
!tip 1 kHz = 1000 Hz. Always convert before using v = f × λ.
!sheet !eq v = f × λ
!sheet Frequency = waves per second (Hz). Amplitude = height from the middle.` },
    { h: 'Refraction', b: `
## The normal
- Angles are measured from the **normal**, a line at 90° to the surface.
## Refraction
[[Refraction]] is when a wave **changes direction** because it **changes speed** as it goes into a new material.
- Light slows down going from air into glass, so it bends **towards** the normal.
- It speeds up coming out, so it bends **away** from the normal.
- If it hits the boundary straight on (along the normal), it slows down but doesn't bend.
!vs Into a denser material | Out of it
slows down | speeds up
bends towards the normal | bends away from the normal

!aid Slow down → bend towards the normal. Think of a car whose wheels hit mud one at a time: it **turns towards** the slow side.
!tip Refraction is caused by a **change in speed**. The frequency stays the same; the wavelength changes.
!sheet Measure angles from the **normal** (90° to the surface). Slower = bends **towards** it.
!sheet Refraction: a **change in speed** makes the wave change direction.` }
  ] });

NOTE('n-p5', { s: 'physics', code: 'Topic 5', t: 'Light and the electromagnetic spectrum', also: ['EM spectrum', 'Electromagnetic waves'], test: 'd-p-waves',
  blurb: 'The seven kinds of EM wave, what they are used for, and why some are dangerous.',
  slip: 'Getting the order of the spectrum wrong, or saying EM waves travel at different speeds in a vacuum.',
  pages: [
    { h: 'The electromagnetic spectrum', b: `
[[Electromagnetic waves|electromagnetic spectrum]] are **transverse** waves that all travel at the **same speed in a vacuum**: 300 000 000 m/s (3 × 10⁸ m/s).
!fig emSpectrum
- From radio to gamma, the **wavelength gets shorter** and the **frequency gets higher**.
- Higher frequency waves carry **more energy** and are more dangerous.
- Our eyes can only detect **visible light**: red has the longest wavelength, violet the shortest.
!aid **R**abbits **M**ate **I**n **V**ery **U**nusual e**X**pensive **G**ardens: Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma.
!tip All EM waves travel at the **same speed** in a vacuum. They only differ in wavelength and frequency.
!sheet Order: **radio, microwave, infrared, visible, UV, X-ray, gamma**.
!sheet All EM waves: transverse, same speed in a vacuum (**3 × 10⁸ m/s**).` },
    { h: 'Uses of EM waves', b: `
!vs Wave | Used for
Radio | TV and radio broadcasts
Microwaves | cooking, satellite communication, phones
Infrared | heaters, cooking, thermal cameras, remote controls
Visible light | seeing, fibre-optic cables, photography
Ultraviolet | security marks, fluorescent lamps, sun tanning
X-rays | seeing bones, airport security
Gamma rays | sterilising equipment, treating cancer

- Different waves are useful because they are **absorbed, transmitted or reflected** differently by different materials.
- X-rays pass through flesh but are **absorbed by bone**, which is why bones show up.
!aid Go up the spectrum and the job gets more "**through things**": radio fills the air; X-rays and gamma go through you.
!tip Name a use **and** say why that wave suits it. "X-rays: absorbed by bone but pass through soft tissue."
!sheet Each EM wave has uses: radio (broadcasts) … gamma (killing cancer cells, sterilising).
!sheet X-rays pass through flesh but are **absorbed by bone**.` },
    { h: 'Dangers of EM waves', b: `
The higher the frequency, the more energy the wave carries and the more harm it can do.
!vs Wave | Danger
Microwaves | heat internal body tissue
Infrared | skin burns
Ultraviolet | damages skin cells: sunburn, skin cancer, eye damage
X-rays and gamma | [[ionising radiation]]: can damage DNA and cause cancer (mutations)

## Protection
- Sunscreen and sunglasses block UV.
- Radiographers stand behind **lead screens** or leave the room when X-rays are taken.
!aid UV, X and gamma: **U**nder e**X**treme **G**uard. They're the dangerous ones.
!tip Name the effect on the body, not just "it's dangerous": UV → **skin cancer**; gamma → **mutations in DNA**.
!sheet UV: skin cancer, eye damage. X-rays and gamma: **ionising**, damage DNA → cancer.
!sheet Microwaves heat tissue inside the body. Infrared burns **skin**.` }
  ] });

NOTE('n-p6', { s: 'physics', code: 'Topic 6', t: 'Radioactivity', also: ['Atomic structure', 'Nuclear radiation', 'Half-life'], test: 'd-p-particles',
  blurb: 'The atom, isotopes, alpha, beta and gamma, half-life, and staying safe.',
  slip: 'Mixing up **irradiation** and **contamination**, or getting which radiation is stopped by what.',
  pages: [
    { h: 'Atoms and isotopes', b: `
!fig atom
- The [[nucleus]] contains **protons** (positive) and **neutrons** (no charge).
- **Electrons** (negative) orbit in shells. An atom has equal numbers of protons and electrons, so it is neutral overall.
- The nucleus is tiny: about 1/100 000 of the atom's size, but holds almost all the mass.
!vs Particle | Relative mass | Charge
proton | 1 | +1
neutron | 1 | 0
electron | very small (1/1836) | −1

- **Atomic number** = number of protons. **Mass number** = protons + neutrons.
- [[Isotopes|isotope]] of an element have the **same number of protons** but **different numbers of neutrons**.
- If an atom loses or gains electrons it becomes an **ion**.
## How the model changed
Plum pudding model → Rutherford's alpha scattering showed a tiny, dense, positive **nucleus** → Bohr put electrons in **shells**.
!aid **P**rotons are **P**ositive. **N**eutrons are **N**eutral. Electrons are the leftover: negative.
!tip Isotopes: same **protons**, different **neutrons**. Not different electrons.
!sheet Nucleus: protons (+) and neutrons (0). Electrons (−) in shells.
!sheet Isotopes: same protons, **different neutrons**.` },
    { h: 'Alpha, beta and gamma', b: `
Unstable nuclei give out radiation at random to become more stable. This is [[radioactive decay]].
!fig radiation
!vs | Alpha (α) | Beta (β) | Gamma (γ)
What it is | 2 protons + 2 neutrons (helium nucleus) | a fast electron from the nucleus | an EM wave
Stopped by | paper or a few cm of air | a few mm of aluminium | thick lead or concrete (only reduced)
Ionising | strongly | medium | weakly

- Beta-minus: a neutron turns into a proton and gives out an electron.
- Alpha decay: the mass number falls by 4, the atomic number by 2.
- Background radiation is around us all the time: from rocks (radon gas), space (cosmic rays), and medical and nuclear sources.
!aid The more it ionises, the less it gets through: **α** ionises most, is stopped first.
!tip Detect radiation with a **Geiger–Müller tube** or photographic film. Take off the background count before comparing readings.
!sheet α: helium nucleus, stopped by **paper**, most ionising.
!sheet β: electron, stopped by **aluminium**. γ: EM wave, reduced by **lead**.` },
    { h: 'Half-life and safety', b: `
[[Half-life]] is the time it takes for **half** of the unstable nuclei in a sample to decay, or for the activity (count rate) to **halve**.
- Activity is measured in **becquerels (Bq)**: decays per second.
- Decay is **random**: you can't say which nucleus will decay next, but half-life lets you predict the sample.
## Worked example
Activity 800 Bq, half-life 2 days. After 6 days (3 half-lives): 800 → 400 → 200 → **100 Bq**.
## Irradiation and contamination
!vs | Irradiation | Contamination
What it is | exposed to radiation from outside | radioactive material gets on or in you
Stops when | you move away | not until it's removed or decays
Protect with | distance, shielding, less time | gloves, tongs, masks

!aid Half-life: keep halving and **count the halvings**.
!tip On a graph, find half the starting count rate, read across to the curve, then down to the time.
!sheet Half-life: time for activity to **halve**. Count the halvings.
!sheet Irradiation: exposed from outside. **Contamination**: the source is on or in you.` }
  ] });

NOTE('n-p8', { s: 'physics', code: 'Topic 8', t: 'Energy - forces doing work', also: ['Work done', 'Power'], test: 'd-p-energy',
  blurb: 'Work done, power, and energy transferred by forces.',
  slip: 'Using the wrong distance: in work done, it must be the distance moved **in the direction of the force**.',
  pages: [
    { h: 'Work done and power', b: `
When a force moves an object, energy is transferred. This is called [[work done]].
!eq work done = force × distance moved in the direction of the force
!eq E = F × d
- Work is in **joules (J)**. 1 J = 1 N moved through 1 m (1 newton metre).
- Pushing against friction does work, which warms the surfaces: the energy ends up in **thermal** stores.
## Power
[[Power]] is how fast energy is transferred.
!eq power = work done ÷ time taken
!eq P = E ÷ t
- Power is in **watts (W)**. 1 W = 1 J per second.
- A more powerful motor transfers the same energy in **less time**.
!aid **W**ork is the **W**hole energy; **P**ower is the **P**ace.
!tip Time must be in **seconds**. 2 minutes = 120 s.
!sheet !eq work done = F × d (J)
!sheet !eq P = E ÷ t (W = J/s)` }
  ] });

NOTE('n-p9', { s: 'physics', code: 'Topic 9', t: 'Forces and their effects', also: ['Resultant force'], test: 'd-p-forces',
  blurb: 'Contact and non-contact forces, and how to find a resultant force.',
  slip: 'Adding forces that act in opposite directions instead of subtracting them.',
  pages: [
    { h: 'Forces and resultant forces', b: `
!vs Contact forces | Non-contact forces
friction | gravity (weight)
air resistance, drag | magnetic force
normal (reaction) force | electrostatic force
tension, upthrust |

- Forces are **vectors**: draw them as arrows. Longer arrow = bigger force.
## Resultant force
- Same direction: **add** them. 5 N + 3 N → = 8 N.
- Opposite directions: **subtract**, and the resultant points the way of the bigger one. 10 N → and 4 N ← gives 6 N →.
- If they cancel (resultant = 0), the forces are **balanced**.
!aid Contact forces need **touching**. Non-contact forces work across a gap: **gravity, magnets, charges**.
!tip "Describe the forces" questions: name each force **and** its direction, then say whether they're balanced.
!sheet Contact: friction, drag, normal, tension. Non-contact: **gravity, magnetic, electrostatic**.
!sheet Opposite forces: **subtract**. Same way: add.` }
  ] });

NOTE('n-p10', { s: 'physics', code: 'Topic 10', t: 'Electricity and circuits', also: ['Circuits', 'Electricity', 'Current'], test: 'd-p-electric',
  blurb: 'Current, potential difference, resistance, series and parallel circuits, power and the mains.',
  slip: 'Putting the voltmeter in series, or forgetting to convert minutes to seconds in Q = I × t.',
  pages: [
    { h: 'Current, charge and potential difference', b: `
- [[Current]] is the rate of flow of **charge** (electrons). Measured with an **ammeter** in **series**, in amps (A).
- [[Potential difference]] (voltage) is the energy transferred per unit charge. Measured with a **voltmeter** in **parallel**, in volts (V).
!eq charge = current × time
!eq Q = I × t
!eq energy transferred = charge × potential difference
!eq E = Q × V
- Charge is in coulombs (C), time in **seconds**.
!aid **A**mmeter **A**long the wire (series). **V**oltmeter **V**isits from the side (parallel).
!tip "Electricity" doesn't flow. Say **current** or **charge** flows, and say energy is **transferred**.
!sheet Ammeter in **series**; voltmeter in **parallel**.
!sheet !eq Q = I × t
!sheet !eq E = Q × V` },
    { h: 'Resistance', b: `
[[Resistance]] slows the current down. It is measured in ohms (Ω).
!eq potential difference = current × resistance
!eq V = I × R
!vs Component | How its resistance behaves
fixed resistor (at constant temperature) | stays the same: straight line through the origin on an I-V graph
filament lamp | goes **up** as it heats up: the I-V graph curves
diode | lets current flow **one way only**
thermistor | goes **down** as temperature goes **up**
LDR | goes **down** as light gets **brighter**

## Required practical: I-V graphs
1. Set up the component with an ammeter in series and a voltmeter across it.
2. Use a variable resistor to change the current.
3. Record V and I for several settings, then reverse the battery and repeat.
4. Plot current against potential difference.
!aid **T**hermistor: **T**emperature. **LDR**: **L**ight **D**ependent.
!tip When a current flows through a resistor, energy is transferred to **thermal** stores: this is why wires and lamps get hot.
!sheet !eq V = I × R
!sheet Thermistor: hotter → less resistance. LDR: brighter → less resistance.` },
    { h: 'Series and parallel circuits', b: `
!fig seriesParallel
!vs | Series | Parallel
Current | the same everywhere | splits between branches, then adds back up
Potential difference | shared between components | the same across each branch
Total resistance | adds up: R = R₁ + R₂ | less than the smallest branch
One lamp breaks | all go out | the others stay on

- Houses are wired in **parallel**, so each appliance gets the full voltage and can be switched on its own.
!aid **S**eries = **S**ingle loop. **P**arallel = **P**aths to choose from.
!tip Adding a resistor in **parallel** makes the total resistance go **down**, because there are more paths for the current.
!sheet Series: same **current**, p.d. shared, resistances add.
!sheet Parallel: same **p.d.**, current splits, total resistance falls.` },
    { h: 'Power and the mains', b: `
!eq power = energy ÷ time
!eq power = current × potential difference
!eq P = I × V
!eq P = I² × R
## Mains electricity
- UK mains is **alternating current (a.c.)**, at **230 V** and **50 Hz**. Batteries give **direct current (d.c.)**.
!vs Wire | Colour | Job
live | brown | carries the 230 V
neutral | blue | completes the circuit, near 0 V
earth | green and yellow | safety: carries current away if a fault makes the case live

- The **fuse** is in the live wire. Too much current melts it and cuts the circuit off.
!aid Brown = **Br**ings the power (live). Blue = **Bl**ank, about 0 V (neutral). Green-yellow = **gr**ound (earth).
!tip Touching a live wire is dangerous because your body is at 0 V: the big p.d. drives a current through you.
!sheet !eq P = I × V
!sheet UK mains: **a.c., 230 V, 50 Hz**. Live brown, neutral blue, earth green-yellow.` }
  ] });

NOTE('n-p12', { s: 'physics', code: 'Topics 12–13', t: 'Magnetism and transformers', also: ['Magnetism and the motor effect', 'Electromagnetic induction', 'Magnetism', 'Transformers'], test: 'd-p-electric',
  blurb: 'Magnets, field lines, electromagnets, transformers and the National Grid.',
  slip: 'Drawing field lines going the wrong way: they go from **north to south**.',
  pages: [
    { h: 'Magnets and electromagnets', b: `
- Like poles **repel**; unlike poles **attract**.
- Field lines go from the **north** pole to the **south** pole. Closer lines mean a stronger field.
- A [[permanent magnet]] always has its own field. An **induced magnet** (like iron near a magnet) only becomes magnetic when it's in a field, and is always **attracted**.
- Magnetic materials: iron, steel, nickel, cobalt.
## Electromagnets
- A current in a wire makes a circular magnetic field around it.
- Coiling the wire into a [[solenoid]] makes the field stronger. Adding an **iron core** makes it stronger still.
- You can switch an electromagnet **off**, which is why they're used in scrapyard cranes and door locks.
!aid Field lines run **N to S**, "**N**ever **S**top": out of north, into south.
!tip Make an electromagnet stronger: **more current**, **more turns** on the coil, or an **iron core**.
!sheet Field lines: **north → south**. Like poles repel.
!sheet Stronger electromagnet: more current, more turns, iron core.` },
    { h: 'Transformers and the National Grid', b: `
- A transformer has two coils on an iron core. It only works with **a.c.**
- A **step-up** transformer increases the voltage; a **step-down** transformer decreases it.
!eq Vₚ × Iₚ = Vₛ × Iₛ
- The National Grid uses **high voltage** so the current is **low**, so less energy is wasted heating the cables.
!aid Up the voltage, down the current. **High voltage, low loss**.
!tip Why does the National Grid use high voltage? Lower **current** → less **heating** in the cables → less energy wasted. Say all three steps.
!sheet Step-**up** raises the voltage, step-**down** lowers it. Only works with **a.c.**
!sheet !eq Vₚ × Iₚ = Vₛ × Iₛ (for a 100% efficient transformer)
!sheet National Grid: step-up → **high voltage, low current**, less waste.` }
  ] });

NOTE('n-p14', { s: 'physics', code: 'Topics 14–15', t: 'Particle model', also: ['Forces and matter', 'Density', 'Specific heat capacity'], test: 'd-p-particles',
  blurb: 'Density, changes of state, internal energy, specific heat capacity and springs.',
  slip: 'Using a temperature instead of a **change** in temperature in ΔQ = m × c × Δθ.',
  pages: [
    { h: 'Particles and density', b: `
!fig particles
!eq density = mass ÷ volume
!eq ρ = m ÷ V
- In kg/m³ or g/cm³. Solids are usually densest because their particles are closest together.
## Required practical: density
1. **Regular solid**: measure its sides with a ruler, work out the volume, weigh it.
2. **Irregular solid**: lower it into a full **displacement (eureka) can** and measure the water that overflows: that's its volume.
3. **Liquid**: weigh an empty measuring cylinder, add a known volume, weigh again.
4. Density = mass ÷ volume.
!aid Density is **"how packed"**: mass squeezed into each bit of space.
!tip Changes of state are **physical** changes: mass stays the same and they can be reversed.
!sheet !eq ρ = m ÷ V
!sheet Irregular solid: use a **displacement can** for the volume.` },
    { h: 'Heating and changes of state', b: `
- [[Internal energy]] is the total energy of the particles: kinetic plus potential.
- Heating raises the temperature **or** changes the state, not both at once.
!eq change in thermal energy = mass × specific heat capacity × change in temperature
!eq ΔQ = m × c × Δθ
- [[Specific heat capacity]]: the energy needed to raise **1 kg** by **1 °C**.
!eq thermal energy for a change of state = mass × specific latent heat
!eq Q = m × L
- [[Specific latent heat]]: the energy to change the state of 1 kg **without changing its temperature**.
- In a gas, particles hit the container walls. Heating a gas in a fixed volume makes them move faster, so the **pressure goes up**.
!aid **c** is for **c**hange in temperature. **L** is for **L**eaving a state (melting, boiling).
!tip On a heating graph, the **flat parts** are changes of state: energy goes into breaking bonds, so the temperature doesn't rise.
!sheet !eq ΔQ = m × c × Δθ
!sheet !eq Q = m × L. Flat parts of a heating graph = **changing state**.` },
    { h: 'Forces and springs', b: `
!eq force = spring constant × extension
!eq F = k × x
- **Extension** is the new length minus the original length, in **metres**.
- A spring obeys this (Hooke's law) until its **limit of proportionality**. After that the graph curves.
- **Elastic** deformation: it goes back to its shape. **Inelastic** (plastic): it stays stretched.
!eq energy stored in a spring = ½ × spring constant × (extension)²
!eq E = ½ × k × x²
## Required practical: stretching a spring
1. Hang the spring by a ruler and measure its starting length.
2. Add masses one at a time (weight = m × g).
3. Measure the new length each time and work out the extension.
4. Plot force against extension. The slope of the straight part is **k**.
!aid **Extension**, not length. Take away the starting length **every time**.
!tip Read the ruler at **eye level** with the bottom of the spring, to avoid parallax error.
!sheet !eq F = k × x (x = extension in m)
!sheet !eq E = ½ k x²` }
  ] });
