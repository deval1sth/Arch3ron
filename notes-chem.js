/* Archeron · Chemistry notes (Edexcel GCSE Combined Science 1SC0, Foundation). Written for Archeron; see notes.js for the markup. */
'use strict';
NOTE('n-c1', { s: 'chemistry', code: 'Topic 1', t: 'Key concepts in chemistry', also: ['Atomic structure', 'The periodic table', 'Ionic bonding', 'Covalent bonding', 'Types of substance', 'Calculations involving masses'], test: 'd-c-atoms',
  blurb: 'Atoms, the periodic table, bonding, types of substance and mass calculations.',
  slip: 'Mixing up **atoms, ions and molecules**, or saying ionic compounds conduct when solid.',
  pages: [
    { h: 'Atoms and the periodic table', b: `
!fig atom
!vs Particle | Relative mass | Charge | Where
proton | 1 | +1 | nucleus
neutron | 1 | 0 | nucleus
electron | about 1/1836 | −1 | shells

- **Atomic number** = number of protons (and electrons, in an atom).
- **Mass number** = protons + neutrons. So neutrons = mass number − atomic number.
- [[Isotopes|isotope]] have the same number of protons but **different numbers of neutrons**.
## The periodic table
- Elements are in order of **atomic number**.
- **Groups** (columns): same number of electrons in the outer shell, so similar reactions.
- **Periods** (rows): same number of shells.
- **Metals** are on the left; **non-metals** on the right.
- Mendeleev left **gaps** for elements not yet discovered, and predicted their properties.
- Electrons fill shells 2, 8, 8: sodium (11) is **2.8.1**.
!aid Group number = electrons in the **outer shell**. Period number = number of **shells**.
!tip Neutrons = **mass number − atomic number**. Bigger number minus smaller number.
!sheet Protons and neutrons in the nucleus; electrons in shells (2, 8, 8).
!sheet Group = outer electrons; period = shells. Isotopes: different **neutrons**.` },
    { h: 'Ionic and covalent bonding', b: `
## Ionic bonding: a metal + a non-metal
- The metal atom **loses** electrons to become a **positive ion**.
- The non-metal atom **gains** electrons to become a **negative ion**.
- The opposite charges attract strongly: an **ionic bond**.
!fig ionicBond Sodium chloride: dot and cross
- Group 1 forms 1+ ions; group 2 forms 2+; group 6 forms 2−; group 7 forms 1−.
## Covalent bonding: non-metals only
- Atoms **share pairs of electrons**. Each shared pair is one covalent bond.
- Examples: H₂, Cl₂, H₂O, CH₄, O₂ (a double bond), CO₂.
!aid **I**onic = **I** give you an electron (metal to non-metal). **Co**valent = **co**-operate and share.
!tip Ionic: talk about electrons **transferred** and **ions**. Covalent: talk about **shared pairs**. Never mix the words.
!sheet Ionic: metal **loses**, non-metal **gains** electrons → oppositely charged ions attract.
!sheet Covalent: non-metals **share pairs** of electrons.` },
    { h: 'Types of substance', b: `
!vs Type | Example | Melting point | Conducts?
Ionic compound | sodium chloride | high | only when **melted or dissolved** (ions free to move)
Simple molecular | water, CO₂ | low | no
Giant covalent | diamond, graphite | very high | graphite only (free electrons)
Metal | copper | high | yes (delocalised electrons)

- Simple molecules have **weak forces between molecules**, so little energy is needed to melt them. The covalent bonds inside do not break.
- **Diamond**: each carbon makes 4 bonds, so it is very hard.
- **Graphite**: layers that slide, and each carbon has one free electron, so it conducts.
- **Graphene** is one layer of graphite. **Fullerenes** (like C₆₀) are hollow cages of carbon.
- Metals: a lattice of positive ions in a "sea" of **delocalised electrons**.
!aid For "does it conduct?" ask: is anything **charged and free to move**? Ions (melted or dissolved) or electrons.
!tip Simple molecular substances melt easily because the **intermolecular forces** are weak. Do **not** say the covalent bonds break.
!sheet Ionic: high melting point, conducts only when **molten or dissolved**.
!sheet Simple molecules: **low** melting point (weak forces between molecules). Giant covalent: very high.` },
    { h: 'Formulae and calculations', b: `
- **Relative formula mass** (Mr): add up the relative atomic masses (Ar) of every atom in the formula.
- Example: CO₂ = 12 + 16 + 16 = **44**.
!eq % by mass of an element = (Ar × number of atoms) ÷ Mr × 100
- **Conservation of mass**: no atoms are made or lost, so total mass of reactants = total mass of products.
- If a mass seems to go **down**, a gas probably escaped. If it goes **up**, a gas (like oxygen) was gained from the air.
## Balancing equations
1. Count the atoms of each element on both sides.
2. Change only the **big numbers in front**, never the small ones.
3. Example: 2H₂ + O₂ → 2H₂O.
!eq concentration (g/dm³) = mass of solute (g) ÷ volume (dm³)
- 1 dm³ = 1000 cm³.
!aid Balancing: **big numbers in front only**. Changing a small number makes a different chemical.
!tip Mass "lost" in an open flask = a **gas escaped**. Mass is still conserved.
!sheet Mr: add the Ar of every atom. CO₂ = 44.
!sheet !eq concentration = mass ÷ volume (g/dm³)` }
  ] });

NOTE('n-c2', { s: 'chemistry', code: 'Topic 2', t: 'States of matter and mixtures', also: ['Separating mixtures', 'Chromatography', 'States of matter'], test: 'd-c-changes',
  blurb: 'Solids, liquids and gases, and how to separate mixtures.',
  slip: 'Choosing the wrong separation method: filtration only removes an **insoluble** solid.',
  pages: [
    { h: 'States of matter', b: `
!fig particles
!vs | Solid | Liquid | Gas
Arrangement | regular, touching | random, touching | random, far apart
Movement | vibrate in place | slide past each other | move fast in all directions
Energy | least | more | most

- Melting and boiling need **energy** to overcome the forces between particles.
- Changes of state are **physical**: no new substance is made.
- A **pure** substance melts at **one exact temperature**. A mixture melts over a **range**.
!aid Solid → liquid → gas: particles get **more energy** and **more freedom**.
!tip To test if something is pure, measure its **melting point**: pure means sharp and exact.
!sheet Solid: vibrate in place. Liquid: slide. Gas: fast and far apart.
!sheet **Pure**: one sharp melting point. Mixture: a range.` },
    { h: 'Separating mixtures', b: `
!vs Method | Separates | Example
Filtration | an **insoluble** solid from a liquid | sand from water
Crystallisation | a **dissolved** solid from a solution | salt from salt water
Simple distillation | a liquid from a solution | pure water from sea water
Fractional distillation | liquids with different boiling points | ethanol from water; crude oil
Chromatography | dissolved substances, like dyes | inks

!fig distillation Simple distillation
## Crystallisation
1. Heat the solution to evaporate some water.
2. Leave it to cool so crystals form.
3. Filter off the crystals and dry them.
!aid Insoluble → **filter**. Dissolved solid → **crystallise**. Want the liquid → **distil**.
!tip In distillation the **thermometer bulb** goes by the side arm, to read the temperature of the vapour leaving.
!sheet Filtration: insoluble solid. Crystallisation: dissolved solid. Distillation: get the **liquid**.
!sheet Fractional distillation: liquids with **different boiling points**.` },
    { h: 'Chromatography and water', b: `
!fig chromatography Paper chromatography
1. Draw a start line in **pencil** (ink would run).
2. Put spots of the inks on the line.
3. Stand the paper in solvent, with the line **above** the solvent.
4. Let the solvent soak up the paper, then dry it.
!eq Rf = distance moved by the spot ÷ distance moved by the solvent
- A **pure** substance gives **one spot**. A mixture gives several.
- Matching Rf values (in the same solvent) means it's probably the same substance.
## Drinking water
1. **Sedimentation**: let bits settle.
2. **Filtration**: through sand and gravel.
3. **Chlorination**: kills microbes.
- Water for chemical analysis must be **distilled**, so no dissolved ions get in the way.
!aid Rf is always **less than 1**: the spot can never beat the solvent.
!tip Why pencil? It **doesn't dissolve** in the solvent. Why above the solvent? So the spots don't **wash off** into it.
!sheet !eq Rf = spot distance ÷ solvent distance
!sheet Drinking water: sediment → filter → **chlorine**.` }
  ] });

NOTE('n-c3', { s: 'chemistry', code: 'Topic 3', t: 'Chemical changes', also: ['Acids', 'Acids and alkalis', 'Electrolysis', 'Salts'], test: 'd-c-changes',
  blurb: 'Acids, alkalis, neutralisation, making salts and electrolysis.',
  slip: 'Getting the **names of salts** wrong, or which electrode a product forms at.',
  pages: [
    { h: 'Acids and alkalis', b: `
!fig phScale
- **Acids** make **H⁺** ions in water. **Alkalis** make **OH⁻** ions.
- **pH 7** is neutral. Acids are **below 7**; alkalis are **above 7**.
- Indicators: **litmus** (red in acid, blue in alkali), **methyl orange** (red in acid, yellow in alkali), **phenolphthalein** (colourless in acid, pink in alkali).
## Neutralisation
!eq H⁺ + OH⁻ → H₂O
- A [[base]] neutralises an acid. An alkali is a base that dissolves in water.
!aid **A**cids **A**re below 7; **B**ases are **B**eyond 7.
!tip Explaining neutralisation? Name the ions: **H⁺** from the acid reacts with **OH⁻** from the alkali to make **water**.
!sheet Acids: **H⁺**. Alkalis: **OH⁻**. Neutralisation: H⁺ + OH⁻ → H₂O.
!sheet pH 7 = neutral. **Below 7** = acid. **Above 7** = alkali.` },
    { h: 'Making salts', b: `
!vs Reaction | Makes
acid + metal | salt + hydrogen
acid + metal oxide or hydroxide | salt + water
acid + metal carbonate | salt + water + carbon dioxide

## Naming salts
- Hydrochloric acid → **chloride**. Sulfuric acid → **sulfate**. Nitric acid → **nitrate**.
- Example: zinc + sulfuric acid → **zinc sulfate** + hydrogen.
## Making a soluble salt from an insoluble base
1. Warm the acid and add the base until **no more dissolves** (it's in excess).
2. **Filter** off the leftover base.
3. Heat the solution to evaporate some water, then leave to **crystallise**.
## Tests for gases
- **Hydrogen**: a lit splint gives a **squeaky pop**.
- **Carbon dioxide**: turns **limewater milky**.
- **Oxygen**: relights a **glowing splint**.
!aid Carbonates **fizz** because they give off **CO₂**. "**MASH**": **M**etal + **A**cid → **S**alt + **H**ydrogen.
!tip Add the base **in excess** so all the acid is used up, then filter off the extra.
!sheet Metal + acid → salt + **hydrogen**. Carbonate + acid → salt + water + **CO₂**.
!sheet HCl → chloride; H₂SO₄ → sulfate; HNO₃ → nitrate.` },
    { h: 'Electrolysis', b: `
[[Electrolysis]] uses electricity to split an ionic compound that is **melted or dissolved**, so the ions can move.
- The **cathode** is negative: **positive ions** go there and **gain** electrons.
- The **anode** is positive: **negative ions** go there and **lose** electrons.
## Molten compounds
- Molten lead bromide → **lead** at the cathode, **bromine** at the anode.
## Solutions in water
- At the cathode: **hydrogen** forms if the metal is **more reactive than hydrogen**; otherwise the metal forms.
- At the anode: **oxygen** forms, unless the solution has chloride, bromide or iodide ions: then the **halogen** forms.
- Copper sulfate solution with copper electrodes: copper is **added** to the cathode and **lost** from the anode (used to purify copper).
!aid **PANIC**: **P**ositive is **A**node, **N**egative **I**s **C**athode. Cations (+) go to the Cathode.
!tip Solids can't be electrolysed: the ions are **fixed** in place. It must be **molten or in solution**.
!sheet Positive ions → **cathode** (−). Negative ions → **anode** (+).
!sheet Solutions: H₂ at the cathode if the metal is reactive; halogen or O₂ at the anode.` }
  ] });

NOTE('n-c4', { s: 'chemistry', code: 'Topic 4', t: 'Extracting metals and equilibria', also: ['Reactivity series', 'Reversible reactions', 'Equilibrium'], test: 'd-c-changes',
  blurb: 'The reactivity series, getting metals from ores, recycling and reversible reactions.',
  slip: 'Saying the reaction **stops** at equilibrium: both reactions are still going, at the same rate.',
  pages: [
    { h: 'Reactivity and extraction', b: `
!vs Metal | Reactivity | How it's extracted
potassium, sodium, calcium, magnesium, aluminium | most reactive | **electrolysis**
(carbon) | | (reference point)
zinc, iron, copper | medium | heat with **carbon** (reduction)
gold | least | found as the pure metal

- A more reactive metal **displaces** a less reactive one from its compound.
- [[Oxidation]] is **gaining oxygen**; [[reduction]] is **losing oxygen**.
- Iron oxide + carbon → iron + carbon dioxide: the iron oxide is **reduced**.
- Electrolysis is expensive because it uses a lot of **electricity**.
!aid "**P**lease **S**end **C**harlie's **M**onkeys **A**nd **C**ute **Z**ebras **I**nto **C**ages **G**ently": K, Na, Ca, Mg, Al, C, Zn, Fe, Cu, Au.
!tip Metals **above carbon** need electrolysis; metals **below carbon** can be reduced by heating with carbon.
!sheet Above carbon: **electrolysis**. Below carbon: heat with **carbon**.
!sheet Oxidation = gain of oxygen. **Reduction** = loss of oxygen.` },
    { h: 'Recycling and life cycles', b: `
- Recycling metals **saves ore**, saves **energy**, and means less mining and less landfill.
- But collecting and sorting costs money and energy.
## Life-cycle assessment
Looks at the environmental impact at every stage:
1. Getting the raw materials.
2. Making the product.
3. Using it.
4. Disposing of it.
!aid Life cycle: **cradle to grave**: from the ground, to the factory, to you, to the bin.
!tip Evaluate with figures if they give a table: compare energy, CO₂ and waste stage by stage.
!sheet Recycling saves **ore, energy** and landfill.
!sheet Life-cycle assessment: raw materials → making → use → **disposal**.` },
    { h: 'Reversible reactions', b: `
Some reactions can go **both ways**, shown with ⇌.
!eq nitrogen + hydrogen ⇌ ammonia
- This is the **Haber process**, used to make ammonia for fertilisers. Conditions: about **450 °C**, **200 atmospheres**, an **iron catalyst**.
- In a **closed system**, a reversible reaction reaches **dynamic equilibrium**: the forward and backward reactions go at the **same rate**, so the amounts stop changing.
- Changing the conditions can change the **direction** of some reversible reactions.
!aid **Dynamic** equilibrium = still **moving**, just balanced. Like walking up a down escalator at the same speed.
!tip At equilibrium the reactions have **not stopped**, and the amounts are **not** necessarily equal. They are just constant.
!sheet ⇌ means reversible. Haber: N₂ + 3H₂ ⇌ 2NH₃, **450 °C, 200 atm, iron catalyst**.
!sheet Dynamic equilibrium: both directions at the **same rate**, in a closed system.` }
  ] });

NOTE('n-c6', { s: 'chemistry', code: 'Topic 6', t: 'Groups in the periodic table', also: ['Group 1', 'Group 7', 'Group 0', 'Halogens', 'Alkali metals', 'Noble gases'], test: 'd-c-atoms',
  blurb: 'Alkali metals, halogens and noble gases: their patterns and reactions.',
  slip: 'Getting the trends backwards: group 1 gets **more** reactive going down; group 7 gets **less** reactive.',
  pages: [
    { h: 'Group 1: the alkali metals', b: `
- Soft metals with **one electron** in the outer shell. Stored under **oil**.
- React with water to make a **metal hydroxide** and **hydrogen**.
!eq 2Na + 2H₂O → 2NaOH + H₂
!vs Metal | With water
lithium | fizzes steadily
sodium | melts into a ball, whizzes around
potassium | lilac flame, very fast

- **More reactive going down**: the outer electron is **further from the nucleus**, so it is **lost more easily**.
!aid Group 1 goes **down and gets wilder**.
!tip Explain the trend with **distance and shielding**: outer electron further away, less attraction, lost more easily.
!sheet Group 1 + water → hydroxide (alkali) + **hydrogen**.
!sheet More reactive **down** the group: the outer electron is lost more easily.` },
    { h: 'Group 7: the halogens', b: `
!vs Halogen | At room temperature
chlorine | pale green gas
bromine | red-brown liquid
iodine | grey solid (purple vapour)

- Molecules of **two atoms**: Cl₂, Br₂, I₂.
- **Less reactive going down**: the outer shell is further from the nucleus, so it's harder to **gain** an electron.
- Melting and boiling points go **up** going down.
- A more reactive halogen **displaces** a less reactive one: chlorine + potassium bromide → potassium chloride + **bromine**.
- **Test for chlorine**: it bleaches damp blue litmus paper (it goes red, then white).
!aid Group 7 goes **down and gets calmer** (and darker).
!tip In displacement, the **more reactive** halogen pushes out the less reactive one. Chlorine beats bromine beats iodine.
!sheet Halogens: **less reactive down**. Cl₂ green gas, Br₂ brown liquid, I₂ grey solid.
!sheet Chlorine test: bleaches damp **litmus** paper.` },
    { h: 'Group 0: the noble gases', b: `
- Helium, neon, argon and others.
- A **full outer shell**, so they are **unreactive** (inert).
- Boiling points go **up** going down the group.
!vs Gas | Use | Why
helium | balloons, airships | less dense than air, doesn't burn
argon | filament lamps, welding | unreactive, so stops the metal burning
neon | advertising signs | glows when electricity passes through

!aid Noble gases are **posh**: they have a full shell and won't react with anyone.
!tip Always link the use to the **property**: "argon is used in lamps **because** it is unreactive".
!sheet Noble gases: **full outer shell**, so unreactive.
!sheet Uses: helium (balloons), argon (lamps), neon (signs).` }
  ] });

NOTE('n-c7', { s: 'chemistry', code: 'Topic 7', t: 'Rates of reaction and energy changes', also: ['Rates of reaction', 'Energy changes', 'Catalysts'], test: 'd-c-energy',
  blurb: 'What makes reactions faster, and exothermic and endothermic reactions.',
  slip: 'Saying particles collide "more" instead of **more often** (more frequent successful collisions).',
  pages: [
    { h: 'Rates and collision theory', b: `
Particles must **collide** with enough energy, the [[activation energy]], to react.
!vs Change | Why it speeds things up
higher temperature | particles move faster: more **frequent** collisions and more have enough energy
higher concentration or pressure | more particles in the same space: more frequent collisions
smaller pieces (bigger surface area) | more particles exposed: more frequent collisions
catalyst | gives a route with **lower activation energy**

- A [[catalyst]] speeds up a reaction **without being used up**. Enzymes are biological catalysts.
## Required practical: rate
1. Marble chips + hydrochloric acid: measure **gas volume** with a gas syringe every 30 s, or the **mass lost**.
2. Or sodium thiosulfate + acid: time how long until a cross under the flask **disappears**.
3. Change one variable (e.g. temperature), keep the rest the same.
!aid Rate goes up with **"CATS"**: **C**oncentration, **A**rea, **T**emperature, **S**ome catalyst.
!tip Always say collisions are **more frequent** (more per second), not just "more collisions".
!sheet Faster: **hotter**, more concentrated, smaller pieces, **catalyst**.
!sheet Catalyst: lowers activation energy, **not used up**.` },
    { h: 'Exothermic and endothermic', b: `
!fig energyProfile
!vs | Exothermic | Endothermic
Heat | given out | taken in
Temperature of surroundings | goes **up** | goes **down**
Examples | burning, neutralisation, respiration | thermal decomposition, photosynthesis, sports ice packs

- Breaking bonds **takes in** energy. Making bonds **gives out** energy.
- If more energy is given out making bonds than taken in breaking them, the reaction is **exothermic**.
!aid **Ex**othermic = heat **ex**its. **En**dothermic = heat **en**ters.
!tip On an energy profile, products **lower** than reactants = exothermic. The hump is the **activation energy**.
!sheet Exothermic: gives out heat, temperature **rises**. Endothermic: takes in heat, temperature **falls**.
!sheet Breaking bonds **takes in** energy; making bonds gives it out.` }
  ] });

NOTE('n-c8', { s: 'chemistry', code: 'Topic 8', t: 'Fuels and Earth science', also: ['Crude oil', 'Hydrocarbons', 'The atmosphere', 'Climate change', 'Fuels'], test: 'd-c-organic',
  blurb: 'Crude oil, cracking, burning fuels, pollution and the atmosphere.',
  slip: 'Mixing up the trends in fractions: **bigger** molecules have **higher** boiling points and are **less** flammable.',
  pages: [
    { h: 'Crude oil and fractional distillation', b: `
- Crude oil is a mixture of [[hydrocarbons|hydrocarbon]]: compounds of **hydrogen and carbon only**. It is a **finite** resource.
- Most are **alkanes**: CₙH₂ₙ₊₂, e.g. methane CH₄, ethane C₂H₆, propane C₃H₈.
!fig fractionating Fractional distillation of crude oil
- The column is **hot at the bottom** and **cool at the top**.
- Each fraction condenses at the level where the temperature is just below its **boiling point**.
!vs Bigger molecules have… |
higher boiling points |
more viscous (thicker) |
harder to ignite |

- Uses: gases (cooking), petrol (cars), kerosene (planes), diesel (lorries), fuel oil (ships), bitumen (roads).
!aid Top to bottom: "**G**reedy **P**eople **K**eep **D**riving **F**ancy **B**ikes": Gases, Petrol, Kerosene, Diesel, Fuel oil, Bitumen.
!tip Small molecules = low boiling point = come out at the **top**.
!sheet Hydrocarbons: **hydrogen and carbon only**. Alkanes: CₙH₂ₙ₊₂.
!sheet Bigger molecules: higher boiling point, thicker, **harder to ignite**.` },
    { h: 'Burning fuels and cracking', b: `
- **Complete combustion** (plenty of oxygen): fuel + oxygen → **carbon dioxide + water**.
- **Incomplete combustion** (not enough oxygen): makes **carbon monoxide** (toxic, stops blood carrying oxygen) and **soot** (carbon particles).
- Sulfur in fuels makes **sulfur dioxide** → **acid rain**. Hot engines make **nitrogen oxides** too.
- **Hydrogen** burns cleanly (only water), but it's hard to store.
## Cracking
[[Cracking]] breaks long alkanes into **shorter, more useful** ones plus **alkenes**.
- Done with a **hot catalyst**.
- There's more demand for short molecules like petrol than there is in crude oil.
- Alkenes have a C=C double bond and are used to make **polymers**.
!aid **In**complete = **In**sufficient oxygen → **CO** and soot.
!tip Why crack? **Supply and demand**: there's too much of the long fractions and not enough of the short ones.
!sheet Complete: CO₂ + H₂O. Incomplete: **carbon monoxide** and soot.
!sheet Cracking: long alkanes → shorter alkanes + **alkenes**.` },
    { h: 'The atmosphere and climate', b: `
## How the atmosphere changed
1. Early atmosphere: mostly **carbon dioxide** and water vapour, from **volcanoes**.
2. Water vapour condensed to form the **oceans**; CO₂ dissolved in them.
3. **Plants and algae** photosynthesised, taking in CO₂ and giving out **oxygen**.
- Today: about **78% nitrogen**, **21% oxygen**, nearly 1% argon and a tiny amount of CO₂.
## The greenhouse effect
- **Greenhouse gases** (CO₂, methane, water vapour) absorb heat radiated from the Earth and keep it warm.
- Burning fossil fuels and cutting down forests raise **CO₂**; farming cattle and rice raises **methane**.
- More greenhouse gas → **global warming** → climate change: sea level rise, extreme weather, habitats changing.
- **Test for oxygen**: relights a glowing splint.
!aid Air is **4/5 nitrogen, 1/5 oxygen**.
!tip The link between CO₂ and temperature is a **correlation**; give evidence from data and say what else could affect it.
!sheet Early air: CO₂ from **volcanoes**. Oxygen came from **photosynthesis**.
!sheet Today: **78% N₂, 21% O₂**. Greenhouse gases: CO₂, methane, water vapour.` }
  ] });
