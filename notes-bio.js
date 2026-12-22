/* Archeron · Biology notes (Edexcel GCSE Combined Science 1SC0, Foundation). Written for Archeron; see notes.js for the markup. */
'use strict';
NOTE('n-b1', { s: 'biology', code: 'Topic 1', t: 'Key concepts in biology', also: ['Cells', 'Microscopy', 'Enzymes'], test: 'd-b-cells',
  blurb: 'Cells, microscopes, enzymes, and how things get in and out of cells.',
  slip: 'Magnification: get both sizes into the **same unit** before you divide.',
  pages: [
    { h: 'Animal and plant cells', b: `
Every living thing is made of cells. Inside a cell are smaller parts called **sub-cellular structures**, each with its own job.
!fig animalCell An animal cell
## In animal and plant cells
- **Nucleus**: holds the genetic material and controls what the cell does.
- **Cytoplasm**: a jelly where most chemical reactions happen, controlled by [[enzymes|enzyme]].
- **Cell membrane**: holds the cell together and controls what goes in and out.
- **Mitochondria**: where [[aerobic respiration]] releases energy.
- **Ribosomes**: where proteins are made.
!fig plantCell A plant cell
## Only in plant cells
- **Cell wall**: made of cellulose, it makes the cell strong and keeps its shape.
- **Chloroplasts**: contain green chlorophyll and are where [[photosynthesis]] happens.
- **Permanent vacuole**: full of cell sap, it keeps the cell firm.
!aid Plants get three extras, and they all start with C or V: Cell wall, Chloroplasts, Vacuole. "Plants Can't Cuddle, they're Very stiff."
!sheet Animal and plant cells both have a **nucleus, cytoplasm, cell membrane, mitochondria and ribosomes**. Plants also have a **cell wall, chloroplasts and a permanent vacuole**.` },
    { h: 'Bacteria and specialised cells', b: `
Cells come in two types.
!vs | Eukaryotic | Prokaryotic
Examples | animals, plants, fungi | bacteria
Size | larger | much smaller
Genetic material | inside a nucleus | one loop of DNA, no nucleus
Extras | | may have plasmids (small rings of DNA)
!fig bacterium A bacterial cell
!aid **Pro** means **No** nucleus; **Eu** means **Do** have one.
## Specialised cells
A [[specialised cell]] has a shape that fits its job.
!fig specialised
!tip "Explain how the cell is adapted" needs two halves: the **feature** and **why it helps**. "Lots of mitochondria, so it releases energy for the tail to swim."
!sheet **Prokaryotic** (bacteria): no nucleus, a loop of DNA, maybe plasmids. **Eukaryotic**: DNA in a nucleus.
!sheet Specialised cells: always say the **feature** and **why it helps**.` },
    { h: 'Microscopes and magnification', b: `
!fig microscope A light microscope
## Using a light microscope
1. Put the slide on the stage and start with the **lowest power** objective lens.
2. Use the **coarse focus** to find the cells, then the **fine focus** to make them sharp.
3. Switch to a higher power lens and refocus with the fine focus.
A **stain** makes the parts of the cell easier to see.
## Magnification
!eq magnification = image size ÷ real size
- Rearrange it: **real size = image size ÷ magnification**.
- Both sizes must be in the **same unit**: 1 mm = 1000 µm.
!vs | Light microscope | Electron microscope
Uses | light | a beam of electrons
Magnification | up to about ×1500 | up to about ×2 000 000
Detail (resolution) | lower | much higher: can see mitochondria and ribosomes clearly
Living cells? | yes | no
!aid Cover the one you want: **I**mage on top, **A**ctual × **M**agnification underneath. "I AM".
!tip Converting units is where the marks go. mm to µm: × 1000. µm to mm: ÷ 1000.
!sheet !eq magnification = image size ÷ real size
!sheet Same units first: **1 mm = 1000 µm**. Electron microscopes: more magnification and much more detail, but no living cells.` },
    { h: 'Enzymes', b: `
[[Enzymes|enzyme]] are proteins that speed up reactions in living things. They are **biological catalysts**: they are not used up.
## Lock and key
- Each enzyme has an [[active site]] with a particular shape.
- Only one substance, the **substrate**, fits it, like a key in a lock.
- If the active site changes shape, the substrate no longer fits: the enzyme is [[denatured|denature]].
## What affects enzymes
- **Temperature**: warmer speeds them up (more collisions) until the **optimum**. Above that the active site changes shape and the rate falls fast.
- **pH**: each enzyme has an optimum pH. Too acidic or too alkaline changes the shape of the active site.
## Required practical: amylase and pH
1. Mix amylase with starch solution at a set pH, in a water bath.
2. Every 30 seconds, put a drop on a spotting tile with iodine.
3. When the iodine stays orange-brown, the starch is all gone. Record the time.
4. Repeat at other pH values. The fastest time is near the optimum.
!aid Iodine: **blue-black** means starch is still there; **orange-brown** means it has gone.
!tip "Explain why the rate falls above 40 °C": **active site changes shape**, substrate **no longer fits**. Both halves score.
!sheet Enzymes are **biological catalysts** with an **active site** that only fits one substrate.
!sheet Too hot or the wrong pH: the active site **changes shape**, so the substrate no longer fits: **denatured**.` },
    { h: 'Getting in and out of cells', b: `
## Diffusion
The net movement of particles from a **higher** concentration to a **lower** one. No energy needed. Faster with a **steeper gradient**, a **higher temperature** or a **bigger surface area**.
## Osmosis
The diffusion of **water** across a **partially permeable membrane**, from a dilute solution to a more concentrated one.
## Active transport
Moving particles from a **lower** concentration to a **higher** one, **against** the gradient. It needs **energy from respiration**. Root hair cells use it to take in minerals.
!vs | Diffusion | Osmosis | Active transport
What moves | any particles | water only | particles, e.g. minerals
Direction | high → low | dilute → concentrated | low → high
Energy? | no | no | yes, from respiration
## Required practical: osmosis in potato
1. Cut equal potato cylinders, dry them and weigh each one.
2. Put each in a different sugar solution for the same time.
3. Dry and weigh again. Work out the **percentage change in mass**.
!eq % change = (final mass − start mass) ÷ start mass × 100
!tip Use **percentage** change, because the pieces start at slightly different masses. Gained mass = water went **in**; lost mass = water came **out**.
!sheet Diffusion: high → low, no energy. Osmosis: **water** through a **partially permeable membrane**. Active transport: low → high, **needs energy**.
!sheet !eq % change = change ÷ start mass × 100` }
  ] });

NOTE('n-b2', { s: 'biology', code: 'Topic 2', t: 'Cells and control', also: ['Cell division and the nervous system'], test: 'd-b-cells',
  blurb: 'Cells divide for growth and repair, and the nervous system gives fast responses.',
  slip: 'Saying mitosis makes different cells: it makes **genetically identical** cells.',
  pages: [
    { h: 'The cell cycle and mitosis', b: `
The [[cell cycle]] is the sequence a cell goes through before it divides. It lets organisms grow, replace damaged cells and repair tissues.
## Before a cell divides
- The cell **grows**.
- It makes more sub-cellular structures, such as mitochondria and ribosomes.
- The DNA is copied, so there are two copies of every chromosome.
## Mitosis
In [[mitosis]], one cell divides to make **two genetically identical daughter cells**, each with the same number of chromosomes as the parent.
!fig mitosis
## The stages by name
1. **Interphase** (before mitosis starts): the cell grows and copies its DNA.
2. **Prophase**: the chromosomes get thicker and the nucleus breaks down.
3. **Metaphase**: the chromosomes line up across the middle.
4. **Anaphase**: the copies are pulled apart to opposite ends.
5. **Telophase**: a new nucleus forms round each set.
6. **Cytokinesis**: the cytoplasm and membrane split, making two cells.
!aid **I P**refer **M**aking **A T**asty **C**ake: Interphase, Prophase, Metaphase, Anaphase, Telophase, Cytokinesis. **M**etaphase = **m**iddle, **a**naphase = **a**part.
!tip State both results: **two cells** and **genetically identical**. That scores more than "new cells".
!sheet Interphase → prophase → metaphase (**middle**) → anaphase (**apart**) → telophase → cytokinesis.
!sheet Mitosis makes **two genetically identical cells** with the same chromosome number.` },
    { h: 'Growth, cancer and stem cells', b: `
Growth happens when cells divide by mitosis. In animals, cells divide and then become specialised. In plants, growth happens mainly in [[meristem]] tissue at the tips of roots and shoots.
## Uncontrolled cell division
- Cell division is normally controlled.
- [[Cancer]] is when cells divide **too quickly and out of control**.
- A mass of abnormal cells is a **tumour**. Benign tumours stay in one place; malignant ones can spread.
## Stem cells
[[Stem cells|stem cell]] are unspecialised cells that can divide and become other types of cell ([[differentiation]]).
!vs Type | Where | Can become
Embryonic | early embryo | almost any cell
Adult | e.g. bone marrow | a limited range, e.g. blood cells
Meristem | root and shoot tips | any plant cell

!tip When you evaluate stem cells, give a **benefit** (could replace damaged cells) and a **risk or ethical issue** (rejection, infection, using embryos).
!sheet Cancer is **uncontrolled cell division**.
!sheet Stem cells are unspecialised and can **differentiate** into other cell types.` },
    { h: 'Measuring growth', b: `
Doctors compare a child's height or mass with others of the **same age and sex** using [[percentile charts|percentile chart]].
## Reading a percentile chart
- On the 50th percentile, the child is in the middle of the group.
- On the 90th percentile, the child is bigger than about 90 out of 100 children of the same age and sex.
- A child usually stays on roughly the same line as they grow.
- Several measurements over time tell you more than one.
## What a doctor looks for
- A big jump up or down across the lines may need checking.
- The chart alone does not diagnose anything.
1. Measure height or mass accurately.
2. Use the chart for the right age and sex.
3. Plot the point and compare it with earlier ones.
!aid Percentile: "per cent", out of **100** children.
!tip The 90th percentile does **not** mean 90% healthy. It is a comparison with other children.
!sheet Percentile charts compare growth with children of the same **age and sex**.
!sheet Crossing percentile lines means growth should be checked.` },
    { h: 'The nervous system', b: `
The [[nervous system]] lets the body detect changes and respond quickly. It is the **central nervous system** (brain and spinal cord) and the nerves.
## The pathway of a response
- A [[stimulus]] is a change, such as heat, light or sound.
- A **receptor** detects it.
- An electrical **impulse** travels along neurones.
- The central nervous system **coordinates** a response.
- An **effector** (a muscle or a gland) carries it out.
## Types of neurone
- **Sensory** neurones carry impulses from receptors to the CNS.
- **Relay** neurones carry impulses within the CNS.
- **Motor** neurones carry impulses from the CNS to effectors.
!fig neurone
!aid S-R-C-E: **S**timulus, **R**eceptor, **C**oordinator, **E**ffector.
!tip A muscle is an **effector**, not a receptor: it contracts to cause movement.
!sheet Stimulus → **receptor** → sensory neurone → CNS → motor neurone → **effector**.
!sheet Sensory, relay and motor neurones carry electrical impulses.` },
    { h: 'Synapses and reflexes', b: `
A [[synapse]] is the tiny gap between two neurones. The electrical impulse cannot jump it.
## Crossing a synapse
1. An impulse reaches the end of the first neurone.
2. It causes a chemical, a [[neurotransmitter]], to be released.
3. The chemical **diffuses** across the gap.
4. It starts a new impulse in the next neurone.
## Reflex actions
A [[reflex action|reflex]] is a **rapid, automatic** response that protects the body. It happens without thinking.
- The reflex arc goes through the **spinal cord**, so you respond before the brain has processed it.
- Pulling your hand off something hot stops more damage.
!fig reflexArc
!aid Reflexes are fast because they **protect** you.
!tip Give the reflex arc in order: receptor → sensory neurone → relay neurone → motor neurone → effector.
!sheet Synapses: a **neurotransmitter** diffuses across the gap.
!sheet A reflex is **rapid** and automatic, and protects the body.` }
  ] });

NOTE('n-b3', { s: 'biology', code: 'Topic 3', t: 'Genetics', also: ['Inheritance and variation'], test: 'd-b-genetics',
  blurb: 'How genes pass from parents to children, and why we all vary.',
  slip: 'Mixing up genotype and phenotype: the genotype is the alleles; the phenotype is the feature you see.',
  pages: [
    { h: 'DNA, genes and chromosomes', b: `
[[DNA]] is a large molecule in the nucleus that carries genetic information.
## Genetic information
- DNA is coiled up into [[chromosomes|chromosome]].
- A chromosome contains many genes.
- A [[gene]] is a short section of DNA that **codes for a protein**.
- Proteins affect features, such as eye colour.
- Different versions of the same gene are [[alleles|allele]].
## DNA structure
- Two strands twisted into a **double helix**.
- The strands are joined by pairs of **bases**.
- The order of the bases is the genetic code.
!fig dnaHelix
!aid Big to small: **chromosome** → **gene** → **DNA bases**. Like a book → a chapter → the letters.
!tip Say "a gene **codes for a protein**", not that a gene makes a feature directly.
!sheet DNA is coiled into **chromosomes** in the nucleus.
!sheet A gene is a section of DNA that codes for a **protein**. Alleles are versions of a gene.` },
    { h: 'Meiosis and sex cells', b: `
[[Meiosis]] is the cell division that makes sex cells ([[gametes|gamete]]).
## Why meiosis is needed
- Human body cells have **46** chromosomes, in 23 pairs.
- Gametes (sperm and eggs) have **half**: 23.
- At fertilisation they join, so the baby has 46 again.
## What meiosis makes
1. The DNA is copied.
2. The cell divides **twice**.
3. **Four** gametes are made.
4. Each has **half the chromosomes** and is **genetically different**.
## Boy or girl?
- Females are **XX**; males are **XY**.
- Every egg carries an X. A sperm carries an X or a Y, so the sperm decides.
!vs | Mitosis | Meiosis
Cells made | 2 | 4
Chromosomes | full set | half
Identical? | yes | no, all different
Used for | growth, repair | making gametes

!aid Mi**t**osis: **t**wo identical. M**e**iosis: s**e**x cells.
!tip Compare mitosis and meiosis using **number of cells** and **chromosome number**: those are the marks.
!sheet Meiosis makes **four genetically different gametes** with **half** the chromosomes.
!sheet XX is female, XY is male. The sperm decides.` },
    { h: 'Inherited characteristics', b: `
A [[dominant]] allele shows even with **one copy**. A [[recessive]] allele only shows with **two copies**.
## Key words
- **Genotype**: the alleles, e.g. Bb.
- **Phenotype**: the feature you see, e.g. brown eyes.
- **Homozygous**: two the same, BB or bb.
- **Heterozygous**: two different, Bb.
## A Punnett square
B = brown (dominant), b = blue (recessive). Both parents are Bb.
!vs | B | b
B | BB | Bb
b | Bb | bb

- 3 in 4 children would have brown eyes, 1 in 4 blue.
- That is a **probability** for each child, not an exact count.
!aid Capital letter = dominant, the "loud" allele. Small letter = recessive, only heard when there are two.
!tip Show the parents' genotypes, the gametes and the offspring genotypes, then the ratio. Don't just write "3:1".
!sheet Dominant: shows with **one copy**. Recessive: needs **two**.
!sheet Genotype = the alleles; phenotype = the **feature shown**.` },
    { h: 'Family trees and variation', b: `
A [[family pedigree|pedigree]] shows how a characteristic passes through a family.
## Reading a family tree
- Square = male; circle = female.
- Shaded = has the characteristic.
- Lines show partners and children.
- If two unaffected parents have an affected child, the allele is **recessive** and both parents are **carriers**.
## Variation
[[Variation]] is the differences between individuals of the same species.
- **Genetic** variation comes from the alleles you inherit.
- **Environmental** variation comes from your surroundings, such as diet or climate.
- Many features, like height, are caused by **both**.
!aid Nature = genes; nurture = **environment**.
!tip For height or mass, give both causes: inherited alleles **and** environment (diet, exercise).
!sheet Family trees show inheritance over **generations**. Unaffected parents with an affected child: recessive.
!sheet Variation comes from **genes**, the **environment**, or both.` },
    { h: 'Mutation and the Human Genome Project', b: `
A [[mutation]] is a random change in DNA. It can make a new allele.
## Effects of mutations
- **Most** have no effect on the phenotype.
- Some change the protein a gene makes.
- Some are harmful and cause inherited disorders.
- A few are helpful in a particular environment.
- Radiation and some chemicals make mutations more likely.
## The Human Genome Project
Scientists worked out the order of bases in all human DNA.
- Genes linked to inherited disorders can be found.
- Doctors may predict a person's risk of some diseases.
- It can help develop medicines matched to a person.
- It raises issues, like privacy and who sees the results.
!aid Mutation = the DNA message gets **modified**.
!tip Don't say all mutations are harmful. They can be **harmful, neutral or helpful**.
!sheet A mutation is a **random change in DNA** that may make a new allele.
!sheet The Human Genome Project found the **order of bases** in human DNA.` }
  ] });

NOTE('n-b4', { s: 'biology', code: 'Topic 4', t: 'Natural selection and genetic modification', also: ['Evolution and selective breeding'], test: 'd-b-genetics',
  blurb: 'How living things change over time, and how humans choose or change genes.',
  slip: 'Saying organisms changed because they needed to: the variation was already there before selection.',
  pages: [
    { h: 'Evolution by natural selection', b: `
[[Evolution]] is the slow change in the inherited features of a population over **many generations**.
## Natural selection
1. Individuals **vary**, and some of that variation is inherited.
2. There is **competition** for food, mates and space.
3. Those best suited to the environment are more likely to **survive and reproduce**.
4. They pass on their **alleles**.
5. Over many generations, the helpful allele becomes **more common**.
!aid V-C-S-P: **V**ariation, **C**ompetition, **S**urvival, **P**ass on alleles.
!tip Never write "they changed because they needed to". Write that individuals **already had** a helpful variation, so they survived.
!sheet Evolution: inherited features change over **many generations**.
!sheet Natural selection: variation → survival of the best suited → **alleles passed on**.` },
    { h: 'Darwin and the evidence', b: `
**Charles Darwin** explained evolution by natural selection. People were slow to accept it: there was little evidence then, and it challenged religious beliefs.
## Evidence today
- **Fossils** show that past organisms were different from today's, and can show gradual change.
- **DNA** shows how closely related species are.
## Human evolution
- Fossil skulls show the brain getting **bigger** over time.
- **Stone tools** get more complex over time, showing brains developing.
- The fossil record has gaps, because fossils only form rarely.
!vs Evidence | What it shows
Fossils | species changed over millions of years
Stone tools | early humans could make and use tools
DNA | how closely species are related

!aid Fossils, tools and DNA: three kinds of **evidence**.
!tip Say what the evidence **shows**, not just what it is.
!sheet Evidence for evolution: **fossils**, **stone tools** and **DNA**.
!sheet Older human fossils have smaller brains; tools get more complex.` },
    { h: 'Antibiotic resistance', b: `
[[Antibiotics|antibiotic]] kill bacteria or stop them growing. They do **not** work on viruses.
## How resistant bacteria appear
1. A random **mutation** makes one bacterium resistant.
2. The antibiotic kills the bacteria that are **not** resistant.
3. The resistant ones **survive and reproduce** quickly.
4. Soon most of the population is resistant: it is natural selection.
## Slowing it down
- Don't use antibiotics for viral infections.
- Finish the course exactly as prescribed.
- Use fewer antibiotics in farming.
!fig bacterium
!aid Anti**b**iotics are for **b**acteria: "**b**ugs, not **v**iruses".
!tip Start with the **mutation**, then say the antibiotic **kills the others**. Bacteria don't "try" to become resistant.
!sheet Resistance spreads by **natural selection**: mutation, then the others are killed.
!sheet Antibiotics do not work on **viruses**.` },
    { h: 'Classification and selective breeding', b: `
[[Classification]] sorts living things into groups by their features and how closely related they are.
## Two systems
- The old **five kingdoms**: animals, plants, fungi, protists, prokaryotes.
- The newer **three domains**: Archaea, Bacteria and Eukaryota, based on **DNA** evidence.
## Selective breeding
[[Selective breeding]] is when **humans** choose parents with the features they want.
1. Choose parents with the useful feature.
2. Breed them.
3. Pick the offspring with the best version of that feature.
4. Repeat for many generations.
- Gives bigger crops, more milk, gentler animals.
- But it **reduces variation**, so a disease could wipe them all out, and it can cause health problems from inbreeding.
!aid **S**elective breeding: humans **s**elect. Natural selection: **nature** selects.
!tip Evaluating selective breeding? Give a benefit **and** a drawback.
!sheet Three domains (Archaea, Bacteria, Eukaryota) come from **DNA** evidence.
!sheet Selective breeding: humans pick the parents, over **many generations**. Downside: less variation.` },
    { h: 'Genetic engineering', b: `
[[Genetic engineering]] moves a **gene** from one organism into another's DNA.
## How it works
- It changes an organism's **genome** (all its DNA) to give it a **useful feature**.
- For example, the gene from one organism is put into another, which then makes a useful protein.
## Uses and worries
- Bacteria engineered to make human **insulin** for diabetes.
- Crops made **resistant to pests** or disease, for bigger harvests.
- Worries: genes spreading to wild plants, effects on food chains and biodiversity, and whether it is right to change organisms.
!aid **GM** = **G**enes **M**oved.
!tip Name all three: the **gene**, the **organism** that gets it, and the **useful result**.
!sheet Genetic engineering puts a **gene** into another organism's DNA.
!sheet Example: bacteria making **human insulin**; pest-resistant crops.` }
  ] });

NOTE('n-b5', { s: 'biology', code: 'Topic 5', t: 'Health, disease and the development of medicines', also: ['Disease and medicine'], test: 'd-b-disease',
  blurb: 'What makes us ill, how the body fights back, and how medicines are tested.',
  slip: 'Saying a mosquito causes malaria: a protist causes it; the mosquito is the **vector** that carries it.',
  pages: [
    { h: 'Health and types of disease', b: `
[[Health]] is complete **physical, mental and social** well-being, not just not being ill.
## Two types of disease
- [[Communicable|communicable disease]] diseases are caused by **pathogens** and can spread.
- **Non-communicable** diseases cannot be passed on, e.g. heart disease.
- A [[pathogen]] is a microorganism that causes disease: **bacteria, viruses, fungi or protists**.
## What affects health
- Diet, exercise, stress, smoking and alcohol.
- Risk factors can add up: smoking **and** a poor diet both raise heart disease risk.
- One disease can make another more likely, e.g. HIV weakens the immune system.
!aid Communicable = can be **communicated**, passed on.
!tip For a communicable disease, name the **pathogen type** and **how it spreads**.
!sheet Health = **physical, mental and social** well-being.
!sheet Communicable: caused by a **pathogen**, can spread. Non-communicable: cannot.` },
    { h: 'Pathogens and how they spread', b: `
Different pathogens spread in different ways, so prevention depends on the route.
!vs Disease | Pathogen | Spread by | Prevent by
Cholera | bacterium | dirty water | clean water
Tuberculosis | bacterium | coughs, sneezes | isolation, vaccine
Malaria | protist | mosquitoes | nets, insecticide
HIV | virus | sex, blood | condoms, clean needles
Chlamydia | bacterium | sex | condoms, screening
Ash dieback | Chalara fungus | wind, moved plants | remove trees, limit imports

!aid Four routes: **water, air, contact, vectors**.
!tip Malaria is **caused by a protist**. The mosquito is the **vector** that carries it.
!sheet Pathogens spread by **water, air, contact and vectors**.
!sheet Malaria: a **protist**, carried by **mosquitoes**.` },
    { h: 'Defences and the immune system', b: `
## First line: keep pathogens out
- **Skin**: a physical barrier.
- **Scabs**: blood clots seal cuts.
- **Mucus and cilia**: mucus traps pathogens in the airways; cilia sweep it up and away.
- **Stomach acid**: kills pathogens in food.
- **Tears** contain lysozyme, an enzyme that kills bacteria.
## Second line: the immune system
- Each pathogen has **antigens** on its surface.
- White blood cells (lymphocytes) make [[antibodies|antibody]] whose shape **fits** those antigens.
- Antibodies stick to the pathogens so they can be destroyed.
- **Memory cells** remain, so the next infection is stopped much faster.
!fig antibody
!aid Antibodies fit antigens like a **jigsaw piece**: each fits only one.
!tip Say antibodies are **specific**: their shape fits the antigen of **one** pathogen.
!sheet Barriers: **skin, mucus and cilia, stomach acid**.
!sheet Lymphocytes make **specific antibodies**; **memory cells** remember.` },
    { h: 'Vaccines, antibiotics and new drugs', b: `
[[Vaccination]] gives you a dead or weakened pathogen (or its antigens) so your body is ready before the real one arrives.
1. The vaccine's antigens enter the body.
2. Lymphocytes make antibodies.
3. **Memory cells** stay in the blood.
4. If the real pathogen arrives, antibodies are made **fast**, before you feel ill.
## Medicines
- **Antibiotics** kill bacteria but **not viruses**.
- **Painkillers** treat symptoms, not the cause.
## Testing a new drug
1. On **cells and tissues** in a lab.
2. On **animals**.
3. On small doses in **healthy volunteers**, for safety.
4. On **patients**, to find the right dose and whether it works.
- A **placebo** looks like the drug but does nothing, for comparison.
- **Double-blind**: neither patient nor doctor knows who has which, so nobody's expectations affect the results.
!aid A vaccine is a **practice run** for your immune system.
!tip Testing order is a classic 4-mark question: cells → animals → healthy volunteers → patients.
!sheet Vaccines leave **memory cells**, so the real pathogen is stopped fast.
!sheet Trials: cells → animals → healthy people → patients. **Double-blind** stops bias.` },
    { h: 'Heart disease and lifestyle', b: `
[[Cardiovascular disease]] affects the heart and blood vessels. **Fatty deposits** narrow the arteries, so less blood and oxygen reach the heart muscle.
## Risk factors
- Smoking, a fatty diet, little exercise, high blood pressure, too much weight, and genes.
## Measuring risk
- **BMI** = mass (kg) ÷ height² (m²). Over 30 is obese. But it can't tell muscle from fat.
- **Waist:hip ratio** = waist ÷ hip. Fat around the middle is the bigger risk.
!eq BMI = mass ÷ (height × height)
## Treatments
!vs Treatment | What it does | Downside
Lifestyle change | lowers risk | takes effort
Statins | lower cholesterol | side effects; taken for life
Stent | holds an artery open | surgery risk
Bypass / transplant | new route or new heart | big operation; donor needed

!fig heart
!tip Don't use BMI alone to judge health: a muscular person can have a high BMI.
!sheet Fatty deposits narrow arteries → less oxygen to the heart.
!sheet !eq BMI = mass ÷ height²
!sheet Treatments: **statins**, **stents**, bypass, lifestyle change.` }
  ] });

NOTE('n-b6', { s: 'biology', code: 'Topic 6', t: 'Plant structures and their functions', also: ['Photosynthesis', 'Transport in plants'], test: 'd-b-energy',
  blurb: 'How plants make food, and how they move water and sugars around.',
  slip: 'Mixing up xylem and phloem: xylem moves **water and minerals**, phloem moves **sugars**.',
  pages: [
    { h: 'Photosynthesis', b: `
Plants and algae make their own food. They are the main **producers** of food, and so of [[biomass]], for nearly all life on Earth.
!eq carbon dioxide + water → glucose + oxygen
- It happens in **chloroplasts**, where chlorophyll absorbs **light energy**.
- It is [[endothermic]]: it takes in energy, as light.
!fig leaf Inside a leaf
## What the plant does with glucose
- Uses it in respiration, to release energy.
- Stores it as **starch**.
- Makes **cellulose** for cell walls.
- Turns it into **sucrose** to move around the plant.
!aid In: two things with an O in them (CO₂, H₂O). Out: **sugar** and **oxygen**.
!tip Plants respire **all the time**, day and night. They only photosynthesise in the light.
!sheet !eq carbon dioxide + water → glucose + oxygen
!sheet It happens in **chloroplasts**, uses **light** and is **endothermic**.` },
    { h: 'Limiting factors', b: `
A [[limiting factor]] is whatever is in shortest supply and is holding the rate back.
## The three factors
- **Light intensity**: more light gives more energy for the reaction.
- **Carbon dioxide concentration**: it is a raw material.
- **Temperature**: warmer makes the enzymes work faster, but too hot and they **denature**, so the rate falls.
!fig limiting
## Reading the graph
- **Slope**: the factor on the x-axis is limiting.
- **Flat**: that factor is not limiting any more. Something else is, such as carbon dioxide or temperature.
## Core practical: light and pondweed or algae
1. Put a lamp a measured distance from the plant.
2. Leave it a few minutes to settle.
3. Measure the rate, for example bubbles per minute, or the colour change of an indicator with algal balls.
4. Repeat at other distances. Keep temperature and carbon dioxide the same.
!aid Slope = "I'm the limit". Flat = "it isn't me".
!tip On the flat part, never write "it stopped". Write "the rate is **constant** because **another factor** is limiting".
!sheet Limiting factors: **light, carbon dioxide, temperature**.
!sheet Graph slopes: that factor limits. Graph flat: **another factor** limits.` },
    { h: 'Roots, xylem and phloem', b: `
## Root hair cells
- The long "hair" gives a **large surface area**.
- Water enters by **osmosis**.
- Mineral ions enter by **active transport**, because there are fewer in the soil than in the cell. This needs energy from respiration.
!fig xylemPhloem
!vs | Xylem | Phloem
Carries | water and mineral ions | sucrose (sugar)
Direction | up, from roots to leaves | up and down
Cells | dead, hollow tubes with no end walls | living, with companion cells that supply energy
Strength | walls strengthened with **lignin** | holes in the end walls let sap through
Process | [[transpiration]] | [[translocation]]

!aid **Ph**loem carries **f**ood (it sounds like F). Xylem carries water.
!tip "How is xylem adapted?" Give the feature and the reason: "no end walls, **so** water flows through easily".
!sheet Root hairs: big surface area; water by **osmosis**, minerals by **active transport**.
!sheet **Xylem**: dead tubes, water up. **Phloem**: living cells, sugars both ways.` },
    { h: 'Transpiration', b: `
[[Transpiration]] is the loss of water vapour from a plant, mostly from its leaves.
## How it moves water
1. Water evaporates inside the leaf and diffuses out of the [[stomata]].
2. More water is pulled up the xylem to replace it.
3. More water enters the roots by osmosis.
## Stomata
Tiny pores, mostly under the leaf, opened and closed by **guard cells**. They let carbon dioxide in, but water vapour gets out.
## What makes it faster
- **More light**: stomata open wider for photosynthesis.
- **Higher temperature**: water evaporates and diffuses faster.
- **More air movement**: wind carries water vapour away, keeping a steep gradient.
## Measuring it
A **potometer** measures how fast a shoot takes up water: time how far an air bubble moves.
!eq rate = distance moved ÷ time
!aid Washing dries fastest on a **bright, warm, windy** day. So does a leaf.
!tip For wind, say it keeps the **concentration gradient** steep. "It blows the water away" is only half the answer.
!sheet Transpiration: water evaporates from the leaf and pulls more up the **xylem**.
!sheet Faster when it is **brighter, warmer or windier**.` }
  ] });

NOTE('n-b7', { s: 'biology', code: 'Topic 7', t: 'Animal coordination, control and homeostasis', also: ['Hormones', 'Homeostasis'], test: 'd-b-homeostasis',
  blurb: 'Hormones, the menstrual cycle, and keeping blood glucose steady.',
  slip: 'Mixing up **glucose** (the sugar in blood) and **glycogen** (the store in the liver and muscles).',
  pages: [
    { h: 'Hormones', b: `
A [[hormone]] is a chemical messenger. **Endocrine glands** release hormones into the blood, which carries them to **target organs**.
!vs Gland | Hormone it makes
Pituitary (in the brain) | FSH and LH, and others that control other glands
Thyroid (in the neck) | thyroxine
Pancreas | insulin
Adrenal (above the kidneys) | adrenaline
Ovaries | oestrogen and progesterone
Testes | testosterone

## Nerves or hormones?
!vs | Nerves | Hormones
Signal | electrical impulse | chemical in the blood
Speed | very fast | slower
Lasts | a short time | longer
Acts on | one exact place | any target organ

!aid Nerves are a **text**: instant. Hormones are a **letter**: slower, but the effect lasts.
!tip To explain how a hormone works, use three words: **gland, blood, target organ**.
!sheet Hormones: made in **glands**, carried in the **blood**, act on **target organs**.
!sheet Nerves: fast and short. Hormones: slower and longer-lasting.` },
    { h: 'The menstrual cycle', b: `
The cycle lasts about **28 days** and gets the uterus ready for a fertilised egg.
!fig menstrual
1. **Days 1 to 5**: the uterus lining breaks down. This is menstruation, a period.
2. **Days 5 to 14**: **oestrogen** makes the lining build up again.
3. **About day 14**: an egg is released from an ovary. This is **ovulation**.
4. **Days 14 to 28**: **progesterone** keeps the lining thick.
5. If no egg is fertilised, progesterone falls and the lining breaks down again.
!aid **P**rogesterone **p**rotects the lining. Oestrogen **o**pens the building site.
!tip On a graph question, link the hormone to the **lining**: "progesterone falls, **so** the lining breaks down".
!sheet **Oestrogen** builds the lining. **Progesterone** keeps it. Ovulation is about **day 14**.
!sheet Progesterone falls: the lining breaks down (a period).` },
    { h: 'Contraception', b: `
!vs | Hormonal | Barrier
Examples | pill, implant, injection | condom, diaphragm
How it works | hormones stop eggs being released and thicken the mucus at the cervix | stops sperm reaching the egg
Good points | very effective when used correctly | condoms also protect against STIs
Drawbacks | possible side effects, pills can be forgotten, no STI protection | can split or be used incorrectly

!aid Barrier = a **wall**. Hormonal = a **message** to the body.
!tip "Evaluate" needs a good point and a bad point for **each** method, then a decision.
!sheet Hormonal: stops **eggs being released**. Very effective, no STI protection.
!sheet Barrier: stops **sperm meeting egg**. Condoms also protect against **STIs**.` },
    { h: 'Blood glucose and diabetes', b: `
[[Homeostasis]] means keeping conditions inside the body steady, even when things change. Cells and enzymes only work well in steady conditions.
!fig glucoseLoop
## After a meal
1. Blood glucose rises.
2. The **pancreas** detects it and releases [[insulin]].
3. Insulin makes cells take glucose in from the blood.
4. The liver and muscles store the extra as **glycogen**.
5. Blood glucose falls back to normal.
!vs | Type 1 diabetes | Type 2 diabetes
What is wrong | the pancreas makes too little or no insulin | cells stop responding to insulin properly, or not enough is made
Controlled by | insulin injections, and watching diet | diet, exercise and sometimes medicine
Main risk | not caused by lifestyle | obesity raises the risk

!aid Insulin lets glucose **in** to cells.
!tip Type 2 links to BMI and waist:hip ratio. Say "a higher BMI is **linked to** a higher risk". Not everyone with a high BMI gets it.
!sheet High glucose → pancreas → **insulin** → cells take it in, stored as **glycogen**.
!sheet Type 1: little or no insulin, so **injections**. Type 2: cells don't respond, so **diet and exercise**.` }
  ] });

NOTE('n-b8', { s: 'biology', code: 'Topic 8', t: 'Exchange and transport in animals', also: ['Heart and circulation', 'Respiration', 'Circulatory system'], test: 'd-b-organisation',
  blurb: 'Lungs, blood, vessels, the heart and respiration.',
  slip: 'Saying respiration makes energy: it **releases** energy (or transfers it), it never makes it.',
  pages: [
    { h: 'Exchange surfaces and alveoli', b: `
Animals must take in **oxygen, water and dissolved food**, and get rid of **carbon dioxide and urea**.
## Why big animals need lungs and blood
- Small organisms have a **large surface area compared with their volume**, so diffusion is enough.
- Big animals have a **small surface area to volume ratio**, and their cells are far from the surface. They need exchange surfaces and a transport system.
## Surface area to volume
A cube with 2 cm sides: surface area = 6 × 2 × 2 = 24 cm². Volume = 2 × 2 × 2 = 8 cm³. Ratio 24 : 8 = **3 : 1**.
!fig alveolus An alveolus and its capillary
## How alveoli are adapted
- Millions of them: a **large surface area**.
- Walls **one cell thick**: a short distance to diffuse.
- A **good blood supply**: keeps the concentration gradient steep.
!aid Big, thin, bloody: **big** area, **thin** wall, good **blood** supply.
!tip Every adaptation needs a "so": "walls one cell thick, **so** a short diffusion distance".
!sheet Big animals have a **small surface area : volume**, so they need lungs and blood.
!sheet Alveoli: **large area, thin wall, good blood supply**.` },
    { h: 'Blood', b: `
!vs Part | Job | How it fits the job
Red blood cells | carry oxygen | [[haemoglobin]], no nucleus, biconcave shape for a big surface area
White blood cells | fight infection | phagocytes engulf pathogens, lymphocytes make antibodies
Platelets | help blood clot | small bits of cells that seal a wound
Plasma | carries everything | liquid with dissolved carbon dioxide, glucose, urea and hormones

!aid **R**ed = b**r**eathing. **W**hite = **w**ar. **P**latelets = **p**lug. **P**lasma = **p**ipe water.
!tip "No nucleus" is only half a mark's worth. Add "so there is **more room for haemoglobin**".
!sheet **Red**: oxygen. **White**: infection. **Platelets**: clotting. **Plasma**: carries dissolved substances.` },
    { h: 'Blood vessels and the heart', b: `
!fig vessels
- **Arteries** carry blood **away** from the heart. Thick, stretchy, muscular walls cope with high pressure.
- **Capillaries** are where exchange happens. Walls are one cell thick.
- **Veins** carry blood **back** to the heart at low pressure. **Valves** stop it flowing backwards.
!fig heart
## The route
1. Blood low in oxygen enters the **right atrium** from the **vena cava**.
2. The **right ventricle** pumps it through the **pulmonary artery** to the **lungs**.
3. Blood full of oxygen returns by the **pulmonary vein** to the **left atrium**.
4. The **left ventricle** pumps it through the **aorta** to the whole **body**.
## Cardiac output
!eq cardiac output = stroke volume × heart rate
Stroke volume 70 cm³, heart rate 60 beats a minute: 70 × 60 = **4200 cm³ per minute**.
!aid **A**rteries go **A**way. Ve**in**s go **in**.
!tip The left ventricle wall is thicker **because** it pumps blood all round the body, not just to the lungs.
!sheet Arteries: **away**, thick wall. Veins: **back**, valves. Capillaries: one cell thick.
!sheet Body → right side → lungs → left side → body.
!sheet !eq cardiac output = stroke volume × heart rate` },
    { h: 'Respiration', b: `
[[Respiration]] is an **exothermic** reaction that happens all the time in living cells. It releases energy for movement, keeping warm and building molecules.
!eq glucose + oxygen → carbon dioxide + water
!vs | Aerobic | Anaerobic (in muscles)
Oxygen? | yes | no
Makes | carbon dioxide and water | lactic acid
Energy from each glucose | lots | much less
When | most of the time | hard exercise, when oxygen can't arrive fast enough

In plants and yeast, anaerobic respiration makes **ethanol and carbon dioxide** instead.
## During exercise
Heart rate and breathing rate go up, so more oxygen and glucose reach the muscles and more carbon dioxide is removed.
## Core practical: respirometer
1. Put small living things, such as germinating peas, in a tube with **soda lime**, which absorbs carbon dioxide.
2. They use up oxygen, so the coloured liquid moves **towards** them.
3. Time how far it moves. Repeat at different temperatures.
!aid **A**erobic needs **a**ir. **An**aerobic: **an** absence of air.
!tip Breathing is moving air. Respiration is a **reaction in cells**. Don't swap the words.
!sheet !eq glucose + oxygen → carbon dioxide + water
!sheet Anaerobic in muscles: glucose → **lactic acid**, much less energy.` }
  ] });

NOTE('n-b9', { s: 'biology', code: 'Topic 9', t: 'Ecosystems and material cycles', also: ['Ecology', 'Ecosystems'], test: 'd-b-ecology',
  blurb: 'Living things together, sampling a field, human effects, and the big cycles.',
  slip: 'Quadrats: multiply the **mean** by how many quadrats fit in the area, not by how many you used.',
  pages: [
    { h: 'Ecosystems and relationships', b: `
!vs Level | Meaning
Individual | one organism
Population | all of **one species** in an area
Community | **all the species** in an area
Ecosystem | the community and the **non-living** surroundings

## What affects a community
- [[Abiotic|abiotic factor]] (non-living): temperature, light, water, pollution.
- [[Biotic|biotic factor]] (living): competition and predation.
## Depending on each other
- [[Interdependence]]: species rely on each other for food, shelter, pollination or seed dispersal.
- **Parasitism**: one gains and the **host is harmed**, like tapeworms or head lice.
- **Mutualism**: **both gain**, like bees and flowers.
!aid A**bio**tic: "a" means **not**, "bio" means **life**. Not living.
!tip "Fewer foxes: what happens to the grass?" Go one step at a time: fewer foxes → more rabbits → less grass.
!sheet Population = one species. Community = all species. Ecosystem = community + non-living.
!sheet **Parasitism**: host harmed. **Mutualism**: both gain.` },
    { h: 'Core practical: quadrats and transects', b: `
## How many are there?
1. Mark out the area and make a grid.
2. Use **random numbers** as coordinates, so there is no bias.
3. Put the [[quadrat]] down and count the organisms.
4. Repeat many times and find the **mean**.
!eq population = mean per quadrat × (total area ÷ quadrat area)
Example: mean 4 daisies in a 0.25 m² quadrat, field 100 m². 100 ÷ 0.25 = 400. Then 4 × 400 = **1600 daisies**.
## How does it change across an area?
Use a **belt transect**: quadrats along a line, for example from under a tree out into the open. Measure an abiotic factor, like light, at each place.
!aid Random for "**how many**". A line for "**how it changes**".
!tip To improve it, say "**more quadrats**, placed **randomly**". That beats "be more careful".
!sheet Random quadrats, count, find the mean.
!sheet !eq mean × (total area ÷ quadrat area)
!sheet Belt transect: quadrats in a line, to see a **change**.` },
    { h: 'Humans and biodiversity', b: `
[[Biodiversity]] is the variety of species in an area.
## How we affect it
- **Fish farming** takes pressure off wild fish, but waste and disease can spread to wild populations.
- **New species** brought in from elsewhere can eat or outcompete the ones already there.
- **Eutrophication**: fertiliser washes into water and sets off a chain.
## Eutrophication, step by step
1. Fertiliser runs into a river or lake.
2. **Algae grow fast** and cover the surface.
3. Light can't reach plants below, so they **die**.
4. **Bacteria** break them down and use up **oxygen** as they respire.
5. Fish die from the lack of oxygen.
## How we help
- **Conservation**: protecting species and habitats, breeding programmes.
- **Reforestation**: replanting trees, which brings back habitats and takes in carbon dioxide.
- Biodiversity gives us food, medicines and stable ecosystems.
!aid Eutrophication: **F**ertiliser, **A**lgae, **D**ark, **D**ecay, **O**xygen gone.
!tip The bacteria use the oxygen, **not** the algae. That link is where marks are lost.
!sheet Fertiliser → algae → no light → plants die → **bacteria use the oxygen** → fish die.
!sheet Help it: conservation and **reforestation**.` },
    { h: 'Carbon, water and nitrogen cycles', b: `
Materials are used again and again. **Decomposers** (bacteria and fungi) break down dead things and waste.
!fig carbonCycle The carbon cycle
- **Only photosynthesis** takes carbon dioxide out of the air here. Respiration and burning put it back.
## The water cycle
1. The Sun's energy **evaporates** water. Plants add more by transpiration.
2. It rises, cools and **condenses** into clouds.
3. It falls as **precipitation**, then runs back to rivers and the sea.
In a drought, drinking (**potable**) water can be made from sea water by **desalination**.
!fig nitrogenCycle The nitrogen cycle
## Why nitrates matter
- Plants need nitrates to make **proteins**. They can't use nitrogen gas.
- Farmers add nitrates with **fertiliser**, or by **crop rotation** with peas, beans or clover, which have nitrogen-fixing bacteria in their roots.
!aid Carbon comes **down** by photosynthesis and goes **up** by respiration and burning.
!tip Name the **process** on every arrow. "Carbon goes into the plant" scores less than "**by photosynthesis**".
!sheet Carbon: photosynthesis takes it out of the air; **respiration and burning** put it back.
!sheet Water: evaporate → condense → precipitation.
!sheet Plants need **nitrates** for proteins; bacteria in clover, pea and bean roots fix nitrogen.` }
  ] });
