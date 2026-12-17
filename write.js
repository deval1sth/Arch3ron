/* Archeron · Writing trainer (17 Dec 2026, Runo's request). Twelve short steps that train how Runo writes about Literature,
   built from tips in three videos Runo chose (Mr Everything English, Phoebe of The IO PREP, Ishan Viswanath), put in our own
   words and kept only where they fit how Edexcel 1ET0 marks (checked against Pearson's June 2024 mark schemes).
   Each step: the tip, why it earns marks, a weak and a strong example from Runo's own texts, then Runo writes. The checklist is
   pre-ticked from what the app can spot in the writing (a quote, a method, a word class...) and Runo fixes the ticks honestly;
   then the model answer, and Claude feedback through plus.js fbBox. Every try is kept: the first and the latest stay side by
   side, so progress can never be lost. No scores. State: S.tc.wr = { stepId: { n, f, fd, l, ld } }. Loaded after app.js. */
'use strict';

/* ---------- spotting things in a piece of writing (the checklist's first guess) ---------- */
const WR_WORDS = t => (String(t).match(/[A-Za-z’'-]+/g) || []).length;
const WR_QUOTE = /["“][^"”]{2,}["”]|(^|[\s(])['‘][^'’\n]{2,}['’](?=[\s.,;:!?)]|$)/;
const WR_ONEWORD = /["“]\s*[A-Za-z’'-]+[.,!?]?\s*["”]|(^|[\s(])['‘][A-Za-z-]+[.,!?]?['’](?=[\s.,;:!?)]|$)/;
const WR_METHOD = /\b(metaphors?|similes?|personif\w*|imagery|images?|symbol\w*|imperatives?|rhetorical questions?|repetition|repeated|lists?|juxtapos\w*|contrasts?|oxymorons?|alliteration|sibilance|plosives?|pathetic fallacy|dramatic irony|soliloquy|asides?|stage directions?|semantic field|hyperbole|foreshadow\w*|motifs?|enjambment|caesura|volta|rhymes?|rhythm|refrain|stanzas?|sonnet|monologue|dialogue|tricolon|exclamations?|allegor\w*|irony|tone|nouns?|verbs?|adjectives?|adverbs?|pronouns?)\b/gi;
const WR_EFFECT = /\b(suggest\w*|impl(y|ies|ying)|connot\w*|evok\w*|convey\w*|emphasi[sz]\w*|highlight\w*|makes? (the )?(audience|reader|us)|reader|audience|presents?|portrays?|reveals?|hints?)\b/i;
const WR_CLASS = /\b(noun|verb|adjective|adverb|pronoun)s?\b/i;
const WR_CHOICE = /\b(chose|chooses|choosing|choice|rather than|instead of|deliberately|selects?|the word|could have)\b/i;
const WR_PLAIN = /\b(sad|happy|angry|scared|upset|mad)\b/i;
const WR_FEEL = /\b(resign\w*|anxi\w*|apprehensi\w*|guilt\w*|torment\w*|paranoi\w*|asham\w*|contempt\w*|disdain\w*|bitter\w*|resent\w*|desperat\w*|yearn\w*|longing|defian\w*|remorse\w*|dread\w*|horr\w*|isolat\w*|lonel\w*|bewilder\w*|incredul\w*|indignan\w*|jubila\w*|elat\w*|nostalgi\w*|melanchol\w*|grief|griev\w*|vulnerab\w*|powerless\w*|hopeless\w*|disillusion\w*|cynic\w*|callous\w*|ruthless\w*|insecur\w*|hesita\w*|uneas\w*|frantic\w*|terrif\w*|terror|reveren\w*|awe|pity|sympath\w*|compassion\w*|euphori\w*|giddy|triumph\w*|envi\w*|jealous\w*|humiliat\w*|betray\w*|helpless\w*|numb\w*|detach\w*|self-disgust|disgust\w*|protective|tender\w*|relie\w*|panic\w*|shame|fear\w*|joy\w*|gratitude|grateful|bewilderment|resolve|weary|exhaust\w*)\b/gi;
const WR_ALT = /\b(alternatively|perhaps|on the other hand|another reading|could also|might also|may also|equally|at the same time|simultaneously|yet|however)\b/i;
const WR_TENT = /\b(could|may|might|perhaps|possibly|seems?|arguably)\b/i;
const WR_STRUCT = /\b(structur\w*|opening|ending|begins?|beginning|ends?|shift\w*|turn\w*|volta|stanzas?|line breaks?|enjamb\w*|caesura|repetition|repeated|refrain|contrast\w*|juxtapos\w*|cycl\w*|foreshadow\w*|stage directions?|sentence length|short sentences?|final|first line|last line|climax|order)\b/i;
const WR_WRITER = /\b(Shakespeare|Dickens|Sherriff|Owen|Tennyson|Byron|Rossetti|Satyamurti|Carson|Hardy|Blake|Wordsworth|Agard|Clarke|Casey|Weir|Zephaniah|Levertov|the writer|the poet|the playwright|the author)\b/i;
const WR_PURPOSE = /\b(to show|to warn|to persuade|to criticise|to criticize|to expose|to teach|warns?|criticis\w*|criticiz\w*|message|purpose|wants? (the )?(reader|audience)|intends?|urg\w*)\b/i;
const WR_CTX = /\b(Jacobean|King James|James I|Divine Right|Great Chain|witch\w*|Gunpowder|1605|1606|Victorian|Poor Law|workhouses?|Malthus\w*|industrial\w*|1843|First World War|Great War|1914|1918|trench\w*|shell shock|officers?|public school|Spring Offensive|1928|Crimean|1854|Balaclava|Poet Laureate|newspaper|Assyrian|Bible|biblical|patriarch\w*|class|Christian\w*|Romantic)\b/i;
const WR_BECAUSE = /\b(because|so|since|reflect\w*|would have|at the time|for a (Jacobean|Victorian) (audience|reader)|contemporary)\b/i;
const WR_CMP = /\b(whereas|while|whilst|similarly|likewise|both|in contrast|by contrast|unlike|equally|however|on the other hand)\b/i;
const wrSent = t => String(t).trim().split(/(?<=[.!?])\s+/).filter(Boolean);
const wrCount = (re, t) => new Set((String(t).match(re) || []).map(x => x.toLowerCase().replace(/s$/, ''))).size;

/* ---------- where the tips came from ---------- */
const WR_SRC = {
  ee: ['Mr Everything English', 'a teacher, working through a Macbeth extract question', 'https://youtu.be/u-oe8bwI5t0'],
  io: ['Phoebe, The IO PREP', 'A* in IGCSE English: a five-step way into any quote', 'https://youtu.be/OB6ewfGNoGQ'],
  iv: ['Ishan Viswanath', 'full marks in GCSE English Literature (2026)', 'https://youtu.be/Hb40OL8pqaU']
};
/* which Edexcel 1ET0 question marks what (June 2024 Paper 1 and Paper 2 mark schemes) */
const WR_MARKS = [
  ['Macbeth (a): the extract', 'AO2 20', 'Language, form and structure only. Context earns nothing here.'],
  ['Macbeth (b): elsewhere in the play', 'AO1 15 · AO3 5', 'Your argument and references, plus context.'],
  ["Journey's End essay", 'AO1 16 · AO3 16 · AO4 8', 'Argument, context and accurate writing. Methods are not marked.'],
  ['A Christmas Carol (a): the extract', 'AO2 20', 'Language, form and structure only. Context earns nothing here.'],
  ['A Christmas Carol (b): elsewhere in the novel', 'AO1 20', 'Argument and references only. Context earns nothing here.'],
  ['Conflict poem comparison', 'AO2 15 · AO3 5', 'Methods in both poems, plus context. Writing about one poem only stops at Level 2.'],
  ['Unseen poems', 'AO1 8 · AO2 12', 'Your reading of both poems and their methods.']
];
/* the tips from the videos that fit Edexcel, in our words: [tip, source, step it is trained in] */
const WR_KEPT = [
  ['Pin down the key words in the question and answer every part of it.', 'ee', 'w-question'],
  ['Pick a few quotes with something in them to analyse; don’t highlight the whole extract.', 'ee', 'w-quote'],
  ['Explain the one method you can say most about, not a list of devices.', 'ee', 'w-method'],
  ['Zoom in on one word, name its word class and say what it suggests.', 'ee', 'w-zoom'],
  ['Ask “why this word?”: explain the writer’s choice, not what the line means.', 'io', 'w-why'],
  ['Name the feeling exactly, then split it into smaller, sharper feelings.', 'io', 'w-feel'],
  ['Push for a second, bolder reading, backed by the text.', 'ee', 'w-alt'],
  ['Write about language and structure together.', 'iv', 'w-struct'],
  ['Build each paragraph the same way: point, quote, method, zoom, effect, link back.', 'ee', 'w-para'],
  ['Know why the writer wrote the text and link your points to that purpose.', 'iv', 'w-ctx'],
  ['Use context only where it earns marks, and tie it to the writer’s choices.', 'iv', 'w-ctx'],
  ['Open with a thesis that answers the question; end with the writer’s big message.', 'iv', 'w-intro'],
  ['For unseen poems, find the meaning first, then the methods, and compare all the way through.', 'iv', 'w-compare'],
  ['Before analysing, say to yourself what literally happens, and what wider human experience it shows.', 'io', null],
  ['Keep a quote bank by theme and test it with flashcards: write out what you remember first, then check.', 'iv', null],
  ['Write essays open-book first, then timed, on every theme; feed new links back into your notes.', 'iv', null]
];
const WR_DROPPED = [
  ['Two extract paragraphs then two whole-play paragraphs in 45 minutes', 'That is AQA’s layout. Edexcel splits the extract (a) from the rest of the text (b), each worth 20.'],
  ['Start from your own knowledge, then the extract, then your own knowledge again', 'Also AQA only, for the same reason.'],
  ['The more you write, the better', 'Edexcel places an answer in a level by its quality, as a whole. Length earns nothing by itself.'],
  ['Link the extract to context (patriarchy) in the Macbeth extract answer', 'Edexcel part (a) is marked only for language, form and structure. Context there earns nothing.'],
  ['End every essay with a memorised Bible quote', 'A trick, not a reading. It only earns marks if it really is relevant context, and then only where context is marked.']
];

/* ---------- the twelve steps ----------
   kind 'write': tasks [{ q, src, model, why, kw }] and checks [[label, test]] (test null = you tick it yourself)
   kind 'pick':  tasks [{ q, opts: [[text, best, why]] }] */
const WR_STAGES = [['read', 'Read the question and choose'], ['analyse', 'Analyse a quote'], ['build', 'Build the essay'], ['habits', 'Practise like a top student']];
const WR_STEPS = [
  { id: 'w-question', stage: 'read', t: 'Answer the actual question', src: 'ee',
    tip: 'Before anything else, find the key words in the question and pin down what they mean. "Attitudes" means feelings and views; "Banquo and Macbeth" means both of them. Your first sentence should answer it in your own words.',
    earns: 'Every level descriptor rewards a response that is relevant and focused on the task. An answer to a slightly different question cannot climb, however good the analysis.',
    weak: 'In this essay I will write about Scrooge and how he is presented in the extract.', strong: 'In this extract Dickens makes Scrooge’s coldness physical, so his isolation feels like something he has chosen, and it chills everyone around him.',
    note: 'The weak one only repeats the topic. The strong one takes the question’s key words (cold, isolated) and makes a claim about them.',
    kind: 'write', rows: 3, min: 12,
    tasks: [
      { q: 'Explore how Dickens presents Scrooge as cold and isolated in this extract (Stave 1). Write your opening sentence.', kw: /cold|isolat|alone|solitary|cut off/i,
        model: 'In this extract Dickens makes Scrooge’s coldness physical, so that his isolation feels like something he has chosen, and it freezes everyone around him.' },
      { q: 'Explain the importance of guilt elsewhere in Macbeth. Write your opening sentence.', kw: /guilt/i,
        model: 'Shakespeare presents guilt as a punishment that grows from within: Macbeth and Lady Macbeth escape justice for a while, but not their own minds, warning a Jacobean audience that killing a king destroys the killer too.' },
      { q: 'Explore how Sherriff presents the effects of the war on Stanhope in Journey’s End. Write your opening sentence.', kw: /war|stanhope/i,
        model: 'Sherriff presents the war as having worn Stanhope down until he can only keep leading his men by drinking and hiding his fear, which makes him both a hero of the trenches and one of its victims.' }],
    checks: [['Names the writer', t => WR_WRITER.test(t)], ['Uses the question’s key words', (t, k) => k.kw.test(t)], ['Makes a claim, with a reason (because, so, which, a colon)', t => /\b(because|so|which|as)\b|:/.test(t)],
      ['No “In this essay I will”', t => !/in this essay|i (will|am going to) (write|talk|discuss)/i.test(t)], ['Answers every part of the question', null]] },

  { id: 'w-quote', stage: 'read', t: 'Choose a quote with something in it', src: 'ee',
    tip: 'Don’t highlight the whole extract. Pick only the quotes you will use, and pick ones with a method in them that you can say a lot about. A plain line leaves you nothing to analyse.',
    earns: 'Part (a) is marked only on analysis of language, form and structure (AO2). Level 3 needs a range of features linked to their effect, so every quote has to give you a feature to analyse.',
    weak: 'Quoting “What is your tidings?” to show Lady Macbeth is powerful: there is nothing in it to analyse.', strong: 'Quoting “unsex me here”: an imperative, a supernatural plea and a shocking verb about gender, all in three words.',
    note: 'A rich quote gives you a method, a word to zoom in on and more than one reading.',
    kind: 'pick',
    tasks: [
      { q: 'Macbeth, Act 1 Scene 5. Which quote gives you most to write about Lady Macbeth as powerful?', opts: [
        ['“What is your tidings?”', false, 'A plain question to a messenger. True, but there is nothing in it to analyse.'],
        ['“Come, you spirits / That tend on mortal thoughts, unsex me here”', true, 'The best: an imperative to the spirits (she gives orders even to the supernatural), and the verb “unsex” shows her rejecting what her society expected of a woman.'],
        ['“Thy letters have transported me beyond / This ignorant present”', false, 'Usable (the verb “transported”), but it says more about her excitement than her power.']] },
      { q: 'A Christmas Carol, Stave 1. Which quote gives you most to write about Scrooge as isolated?', opts: [
        ['“Scrooge signed it”', false, 'A fact about Marley’s burial register. Nothing to analyse about isolation.'],
        ['“secret, and self-contained, and solitary as an oyster”', true, 'The best: a simile, sibilance and a list, and the oyster image has two readings (a hard shell, but maybe a pearl inside).'],
        ['“Marley was dead: to begin with.”', false, 'A famous opening, but it is about Marley and the story’s structure, not Scrooge’s isolation.']] }] },

  { id: 'w-method', stage: 'analyse', t: 'One method, explained well', src: 'ee',
    tip: 'A quote may hold five devices. Pick the one you can say most about and explain what it does. Naming a technique without its effect earns very little.',
    earns: 'Edexcel’s Level 2 for part (a) is “largely descriptive”: features spotted, effects missing. Level 3 and above link each feature to its effect on the reader.',
    weak: 'Dickens uses a simile, sibilance and a list. This shows Scrooge is lonely.', strong: 'Dickens’s simile “solitary as an oyster” suggests Scrooge has shut himself inside a hard shell; yet an oyster can hide a pearl, hinting that some goodness is still locked inside him.',
    note: 'One method, followed all the way to what it makes the reader think.',
    kind: 'write', rows: 4, min: 20,
    tasks: [
      { q: 'Write one or two sentences on this quote from A Christmas Carol, Stave 1.', src: '“solitary as an oyster”',
        model: 'Dickens uses a simile, “solitary as an oyster”, to suggest he has sealed himself inside a hard shell that no one can open; yet an oyster can hide a pearl, which hints that some goodness is still locked away inside him.' },
      { q: 'Write one or two sentences on this quote from Macbeth, Act 1 Scene 4.', src: '“Stars, hide your fires; / Let not light see my black and deep desires”',
        model: 'Macbeth’s imperative to the stars suggests he is trying to command nature itself to hide his ambition: he already knows his “black and deep desires” are so evil that even light must not see them.' },
      { q: 'Write one or two sentences on this quote from Owen’s “Exposure”.', src: '“the merciless iced east winds that knive us”',
        model: 'Owen personifies the wind as an attacker: the invented verb “knive” turns the weather into a soldier stabbing the men, suggesting nature is a deadlier enemy than the Germans.' }],
    checks: [['Names a method', t => wrCount(WR_METHOD, t) >= 1], ['Sticks to one or two methods', t => { const n = wrCount(WR_METHOD, t); return n >= 1 && n <= 2; }],
      ['Explains the effect (suggests, implies, makes the reader…)', t => WR_EFFECT.test(t)], ['Avoids “this shows” on its own', t => !/\bthis shows\b/i.test(t)], ['Quotes the words it is about', t => WR_QUOTE.test(t)]] },

  { id: 'w-zoom', stage: 'analyse', t: 'Zoom in on one word', src: 'ee',
    tip: 'Inside your quote, choose one word. Say what kind of word it is (noun, verb, adjective, adverb) and everything it suggests. This is where the detail that examiners call “precise” comes from.',
    earns: 'Level 5 asks for subject terminology that is “integrated and precise”. Naming the word class while you explain the word is exactly that.',
    weak: 'The quote “O, full of scorpions is my mind” shows Macbeth is not feeling well.', strong: 'The noun “scorpions” makes Macbeth’s thoughts poisonous and alive, stinging him from the inside; the plural makes his torment feel endless, as if his guilt keeps breeding.',
    note: 'One word, its class, and what it suggests.',
    kind: 'write', rows: 4, min: 20,
    tasks: [
      { q: 'Zoom in on one word in this line from Macbeth, Act 3 Scene 2.', src: '“O, full of scorpions is my mind, dear wife!”',
        model: 'The noun “scorpions” suggests Macbeth’s thoughts are poisonous and alive, stinging him from the inside; the plural makes the torment feel endless, as if his guilt keeps breeding.' },
      { q: 'Zoom in on one word in this list from A Christmas Carol, Stave 1.', src: '“a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner!”',
        model: 'The verb “wrenching” is violent: it suggests Scrooge tears money away from people by force, so his greed feels like an act of cruelty, not just meanness.' },
      { q: 'Zoom in on one word in these lines from Rossetti’s “Cousin Kate”.', src: '“He wore me like a silken knot, / He changed me like a glove”',
        model: 'The verb “wore” turns the speaker into an object, something the lord put on for his own pleasure and could take off whenever he liked, suggesting how little power she had over him.' }],
    checks: [['Puts one word in quotation marks', t => WR_ONEWORD.test(t)], ['Names its word class (noun, verb…)', t => WR_CLASS.test(t)], ['Says what the word suggests', t => WR_EFFECT.test(t)], ['Goes further than the obvious meaning', null]] },

  { id: 'w-why', stage: 'analyse', t: 'Why this word, not another?', src: 'io',
    tip: 'The step most students miss. A weak answer explains what the line says. A strong one asks why the writer chose this exact word over any other, and what that choice does to the reader.',
    earns: 'This is the difference between “shows understanding” (Level 3) and a “cohesive evaluation” of the writer’s choices (Level 5) in part (a). It also earns marks on Language questions about language and structure.',
    weak: 'Marley says he is wearing a chain because he was bad in life.', strong: 'Dickens chose the verb “forged”: a chain is made link by link in a fire, so Marley’s punishment is something he built himself, one selfish act at a time.',
    note: 'The weak one is the plot. The strong one is the writer’s decision.',
    kind: 'write', rows: 5, min: 25,
    tasks: [
      { q: 'Rewrite this weak answer so it explains the writer’s choice. Weak: “Marley says he is wearing a chain because he was bad in life.”', src: '“I wear the chain I forged in life” (A Christmas Carol, Stave 1)',
        model: 'Dickens chose the verb “forged”: a chain is made link by link in a blacksmith’s fire, so Marley’s punishment is something he built himself, one selfish act at a time. It warns Scrooge, and the reader, that their own chains are still being made.' },
      { q: 'Rewrite this weak answer so it explains the writer’s choice. Weak: “Macbeth uses a rhetorical question to show he feels guilty about the blood.”', src: '“Will all great Neptune’s ocean wash this blood / Clean from my hand?” (Macbeth, Act 2 Scene 2)',
        model: 'Shakespeare chose the noun “ocean” rather than simply water: Macbeth imagines the whole sea of the god Neptune and still doubts it could clean him, so the hyperbole suggests to the audience that his guilt is bigger than nature itself.' },
      { q: 'Rewrite this weak answer so it explains the writer’s choice. Weak: “Tennyson says the soldiers had to obey orders and die.”', src: '“Theirs not to reason why, / Theirs but to do and die” (“The Charge of the Light Brigade”)',
        model: 'Tennyson chose to repeat “Theirs”, so the soldiers own only one thing: their duty. He sets “reason” against “do”, suggesting that thinking belongs to the officers while the men are left with action and death, and the rhyme of “why” and “die” makes the reader feel that questioning and dying are bound together.' }],
    checks: [['Talks about the writer’s choice (chose, rather than, the word…)', t => WR_CHOICE.test(t)], ['Zooms in on a single word', t => WR_ONEWORD.test(t)], ['Says what the choice does to the reader or audience', t => WR_EFFECT.test(t)], ['Does more than retell what happens', null]] },

  { id: 'w-feel', stage: 'analyse', t: 'Name the feeling exactly', src: 'io',
    tip: 'First name the big feeling a moment creates. Then split it into smaller, sharper ones: not “sad” but resigned, ashamed, yearning. Precise feelings lead to precise analysis.',
    earns: 'Level 5 asks for “perceptive” understanding. A precise feeling word is perceptive in one go, and it makes your effect sentences sharper.',
    weak: 'Lady Macbeth is sad and scared when she is sleepwalking.', strong: 'Lady Macbeth’s sleepwalking reveals terror and self-disgust: the frantic imperatives sound desperate, as if she is ordering away a guilt she once dismissed.',
    note: 'Try the words in Learn → English Literature → Essay vocabulary: Naming the tone.',
    kind: 'write', rows: 4, min: 20,
    tasks: [
      { q: 'Name at least two precise feelings in this moment and point to the words that create them.', src: '“Out, damned spot! out, I say!” (Lady Macbeth, Act 5 Scene 1)',
        model: 'Lady Macbeth’s sleepwalking reveals terror and self-disgust: her frantic imperatives sound desperate, as if she is ordering away a guilt she once dismissed with “A little water clears us of this deed”.' },
      { q: 'Name at least two precise feelings in this moment and point to the words that create them.', src: '“I am as light as a feather, I am as happy as an angel, I am as merry as a schoolboy.” (Scrooge, Stave 5)',
        model: 'Scrooge is euphoric but also giddy and a little bewildered: the similes, from “as light as a feather” to “as merry as a schoolboy”, tumble out one after another, suggesting a joy that feels childlike, as if he has been born again.' },
      { q: 'Name at least two precise feelings in this moment, referring to what Osborne says or does.', src: 'Before the raid, Osborne keeps Raleigh talking calmly about walking in the New Forest (Journey’s End, Act 3).',
        model: 'Osborne seems resigned and quietly protective: by keeping Raleigh talking about home, he hides his own fear so that Raleigh will not feel it, which suggests how much he cares for the boy.' }],
    checks: [['Uses a precise feeling word', t => wrCount(WR_FEEL, t) >= 1], ['Names at least two feelings', t => wrCount(WR_FEEL, t) >= 2], ['Avoids plain sad, happy, angry, scared', t => !WR_PLAIN.test(t)], ['Points to the words or action that create them', t => WR_QUOTE.test(t) || WR_EFFECT.test(t)]] },

  { id: 'w-alt', stage: 'analyse', t: 'A second, bolder reading', src: 'ee',
    tip: 'Give the obvious reading, then push further: what else could it suggest? Keep it tied to the words, so it is bold but believable. Words like “alternatively” and “perhaps” signal it.',
    earns: 'Top-level answers show “perceptive understanding and interpretation” (AO1, part b) and a “cohesive evaluation” (AO2, part a). One reading per quote keeps you in the middle levels.',
    weak: '“Brave Macbeth” shows that Macbeth is brave.', strong: 'On the surface “brave Macbeth” is praise for a loyal hero; however, his bravery is shown through brutal killing, so it could also suggest that his courage is already close to savagery.',
    note: 'Obvious reading, then a second one, both from the same words.',
    kind: 'write', rows: 5, min: 25,
    tasks: [
      { q: 'Give two readings of this quote.', src: '“brave Macbeth” (the Captain, Act 1 Scene 2)',
        model: 'On the surface “brave Macbeth” is simple praise for a loyal hero; however, the Captain shows that bravery through brutal killing, as Macbeth “unseam’d him from the nave to the chaps”, so it could also suggest that Macbeth’s courage is already close to savagery.' },
      { q: 'Give two readings of the two children the Ghost of Christmas Present reveals.', src: '“This boy is Ignorance. This girl is Want.” (Stave 3)',
        model: '“This boy is Ignorance. This girl is Want.” could describe real, starving children that men like Scrooge refuse to see; alternatively, they may be a warning to the whole of society, and the Spirit says to beware the boy most of all, suggesting that ignorance is the greater danger because it lets want continue.' },
      { q: 'Give two readings of this simile from Byron’s “The Destruction of Sennacherib”.', src: '“Like the leaves of the forest when Summer is green”',
        model: 'The simile “like the leaves of the forest” could suggest the Assyrian army’s vast numbers and strength; yet leaves fall, so Byron may also be hinting that the army’s power is short-lived and already doomed, as the next stanza’s autumn leaves confirm.' }],
    checks: [['Offers a second reading (alternatively, however, perhaps…)', t => WR_ALT.test(t)], ['Uses tentative words (could, may, might)', t => WR_TENT.test(t)], ['Both readings come from the words quoted', t => WR_QUOTE.test(t)], ['The second reading is bold but believable', null]] },

  { id: 'w-struct', stage: 'analyse', t: 'Language and structure together', src: 'iv',
    tip: 'Don’t only analyse words. Notice how the text is built (an opening, a refrain, a shift, a short line after long ones) and show how the structure and the language work together.',
    earns: 'Level 5 for part (a) and the poetry questions is a “cohesive evaluation of the interrelationship of language, form and structure”. On English Language, questions on language and structure reward the same thing.',
    weak: 'Owen repeats “But nothing happens”. This shows nothing happens.', strong: 'Owen ends several stanzas with the flat refrain “But nothing happens”: the structure traps the reader in the same waiting as the soldiers, while the plain word “nothing” makes their suffering feel pointless.',
    note: 'A structural feature and a language feature, joined to one effect.',
    kind: 'write', rows: 5, min: 25,
    tasks: [
      { q: 'Write about how language and structure work together here (Owen, “Exposure”).', src: 'The refrain “But nothing happens”',
        model: 'Owen ends several stanzas with the short refrain “But nothing happens”, flat after long lines of suffering. The repeated structure traps the reader in the same endless waiting as the soldiers, while the plain word “nothing” makes all that suffering feel pointless.' },
      { q: 'Write about how language and structure work together across A Christmas Carol.', src: 'Stave 1: “solitary as an oyster” → Stave 5: “as merry as a schoolboy”',
        model: 'Dickens begins with Scrooge “solitary as an oyster” and ends with him “as merry as a schoolboy”: the novella’s structure moves from isolation to company, and the shift from cold, hard images to light, childlike ones makes the transformation feel complete.' },
      { q: 'Write about how language and structure work together in this line (Macbeth, Act 5 Scene 5).', src: '“To-morrow, and to-morrow, and to-morrow, / Creeps in this petty pace from day to day”',
        model: 'The repetition of “to-morrow”, joined by “and”, makes the line drag, so the structure acts out the endless, meaningless days Macbeth describes; the verb “Creeps” then makes time itself slow and small, like his shrunken life.' }],
    checks: [['Names a structural feature (refrain, opening, shift…)', t => WR_STRUCT.test(t)], ['Names a language feature (a word, an image…)', t => wrCount(WR_METHOD, t) >= 1 || WR_ONEWORD.test(t)], ['Quotes the text', t => WR_QUOTE.test(t)], ['Joins them to one effect', null]] },

  { id: 'w-para', stage: 'build', t: 'Build a full paragraph', src: 'ee',
    tip: 'Every paragraph the same shape: a Point that answers the question, a short Quote, the Method, the Effect, a Zoom on one word, a second reading, and a Link back to the question. (Based on the teacher’s PRETZEL plan.)',
    earns: 'A paragraph like this does everything Level 4 and 5 ask in one go: focused, analytical, precise terms, and more than one interpretation.',
    weak: 'Lady Macbeth is powerful. She says “unsex me here”. This is an imperative. This shows she is powerful.', strong: 'See the model after you write: it follows Point, Quote, Method, Effect, Zoom, second reading, Link.',
    note: 'Aim for about 100 to 150 words. That is roughly one exam paragraph.',
    kind: 'write', rows: 9, min: 70,
    tasks: [
      { q: 'How does Shakespeare present Lady Macbeth as powerful? Use this quote (Act 1 Scene 5).', src: '“Come, you spirits / That tend on mortal thoughts, unsex me here”', kw: /power/i,
        model: 'Shakespeare presents Lady Macbeth as powerful enough to command the supernatural itself. Her imperative, “Come, you spirits… unsex me here”, gives orders to the spirits as if they were her servants. The verb “unsex” is shocking: she asks to be stripped of the gentleness her society expected of women, suggesting she sees femininity as weakness standing between her and the crown. Yet her need to ask for help could also suggest her power is borrowed, not her own, which foreshadows her later collapse. Therefore, Lady Macbeth’s power is real but unnatural, and it depends on dark forces she cannot control.' },
      { q: 'How does Dickens present Scrooge as cold? Use this quote (Stave 1).', src: '“The cold within him froze his old features, nipped his pointed nose”', kw: /cold/i,
        model: 'Dickens presents Scrooge’s coldness as coming from inside him, not from the weather. The phrase “The cold within him” turns coldness into part of his body, and the verbs “froze” and “nipped” make it act on his face like frost, so his meanness has literally shaped how he looks. The verb “nipped” is small and spiteful, like the way he treats others. Perhaps, though, cold can also thaw, which hints from the very first stave that change is possible. So Scrooge’s coldness is a choice that has frozen him, but not for ever.' },
      { q: 'How does Owen present the power of nature in “Exposure”? Use this quote.', src: '“Our brains ache, in the merciless iced east winds that knive us”', kw: /nature|weather|wind|cold/i,
        model: 'Owen presents nature as a more powerful enemy than the Germans. In “the merciless iced east winds that knive us”, he personifies the wind as an attacker without mercy. The verb “knive”, made from a noun, turns the wind into a soldier with a blade, stabbing the men again and again. The sibilance of “merciless iced east” may also make the line hiss like the wind itself. Therefore, the soldiers are under attack even when no shots are fired: the weather is the battle.' }],
    checks: [['First sentence answers the question', (t, k) => k.kw.test(wrSent(t)[0] || '')], ['A short quote, built into your sentence', t => WR_QUOTE.test(t)], ['Names the method', t => wrCount(WR_METHOD, t) >= 1], ['Zooms in on one word', t => WR_ONEWORD.test(t)],
      ['A second reading', t => WR_ALT.test(t)], ['Last sentence links back to the question', (t, k) => { const s = wrSent(t); return s.length > 1 && k.kw.test(s[s.length - 1]); }], ['About 70 words or more', t => WR_WORDS(t) >= 70]] },

  { id: 'w-ctx', stage: 'build', t: 'Context that earns marks', src: 'iv',
    tip: 'Know why the writer wrote the text. Then use context only where it is marked, and only to explain a choice the writer made: “Shakespeare does this because a Jacobean audience believed…”. A paragraph of history earns little.',
    earns: 'Context (AO3) is marked in Macbeth (b), Journey’s End and the Conflict poem comparison. It earns nothing in either extract question (a) or in A Christmas Carol (b). Top-level context is “integrated into the response”.',
    weak: 'In the Jacobean era people believed in the Divine Right of Kings. King James was the king.', strong: 'Nature rebels after Duncan’s murder because a Jacobean audience believed kings were chosen by God, so killing one was a sin against the whole natural order.',
    note: 'Check the table on the trainer page for where context counts.',
    kind: 'write', rows: 5, min: 25,
    tasks: [
      { q: 'Macbeth (b). Explain why Shakespeare shows nature in chaos after Duncan’s murder, using context.', src: 'Act 2 Scene 4: darkness in the day, and Duncan’s horses “eat each other”',
        model: 'Shakespeare shows nature itself rebelling after Duncan’s murder, with darkness in the daytime and Duncan’s horses that “eat each other”, because a Jacobean audience believed kings were chosen by God; killing one was a sin against the whole natural order, a message that suited King James soon after the Gunpowder Plot of 1605.' },
      { q: 'Journey’s End. Explain why Sherriff shows Stanhope drinking heavily, using context.', src: 'Stanhope has been at the front for nearly three years and drinks whisky to keep going.',
        model: 'Sherriff shows Stanhope drinking heavily not to make him a villain but because he had served as an officer himself and knew that many young officers survived years in the trenches only by numbing their fear; Stanhope’s whisky is the cost of the war, not a flaw in his character.' },
      { q: 'Conflict poetry. Explain the admiring tone of “The Charge of the Light Brigade”, using context.', src: '“Some one had blunder’d” … “Honour the charge they made!”',
        model: 'Tennyson’s admiring tone, “Honour the charge they made!”, makes sense because he was Poet Laureate, writing weeks after newspaper reports of the 1854 charge at Balaclava; his role was to turn a military blunder into national pride, so he blames a vague “Some one” and saves his praise for the men.' }],
    checks: [['A specific context fact (a date, a belief, an event)', t => WR_CTX.test(t)], ['Joined with because, so or would have', t => WR_BECAUSE.test(t)], ['Explains a choice the writer made', t => WR_WRITER.test(t)], ['Woven in, not a separate history paragraph', null]] },

  { id: 'w-intro', stage: 'build', t: 'Thesis opening, big-message ending', src: 'iv',
    tip: 'Open with two or three sentences: a thesis that answers this question, and the writer’s purpose. You can prepare the purpose for each text in advance, but the thesis must fit the question on the day. End with the writer’s big message, not a summary.',
    earns: 'An opening that answers the question sets up the focus every level asks for. A prepared paragraph that does not fit the question earns nothing extra.',
    weak: 'In this essay I will talk about Scrooge. Scrooge is the main character. In conclusion, Scrooge changes.', strong: 'Dickens shows Scrooge’s relationships thawing one by one, from a man who shuts out his own nephew to one who joins his Christmas dinner, to argue that kindness is a choice anyone can make.',
    note: 'Write an opening (two or three sentences), then a one-sentence ending.',
    kind: 'write', rows: 6, min: 35,
    tasks: [
      { q: 'A Christmas Carol (b): Explain how Scrooge’s relationships with others change elsewhere in the novel. Write your opening and your last sentence. (No context needed for this one: it is AO1 only.)', kw: /relationship|change|fred|cratchit|belle|others/i,
        model: 'Dickens shows Scrooge’s relationships thawing one by one, from a man who turns away his own nephew on Christmas Eve to one who joins Fred’s dinner and becomes “a second father” to Tiny Tim. His change is measured in the people he lets back in. … Ultimately, Dickens suggests that no one is too isolated to be redeemed, as long as they choose to open their door.' },
      { q: 'Macbeth (b): Explain the importance of ambition elsewhere in the play. Write your opening and your last sentence.', kw: /ambition|ambitious/i,
        model: 'Shakespeare presents ambition as the force that turns a brave soldier into a tyrant: once Macbeth acts on it, it can never be satisfied. Written for King James, the play warns that ambition which breaks the natural order destroys the one who holds it. … Ultimately, Macbeth’s “vaulting ambition” leaps so high that it “o’erleaps itself”, and the crown he kills for leaves him with nothing.' },
      { q: 'Journey’s End: How does Sherriff present heroism? Write your opening and your last sentence.', kw: /hero/i,
        model: 'Sherriff presents heroism not as glory but as endurance: his heroes are men who keep doing their duty while terrified. As a former officer, he wanted audiences to honour the ordinary courage of the trenches rather than the myths of war. … Ultimately, Sherriff suggests that the bravest thing in the dugout is not charging the enemy but carrying on.' }],
    checks: [['First sentence answers the question', (t, k) => k.kw.test(wrSent(t)[0] || '')], ['Names the writer’s purpose or message', t => WR_PURPOSE.test(t) || /\b(suggests|argues?|presents)\b/i.test(t)], ['No “In this essay I will”', t => !/in this essay|i (will|am going to) (write|talk|discuss)/i.test(t)], ['The ending gives the big message, not a summary', null]] },

  { id: 'w-compare', stage: 'build', t: 'Compare all the way through', src: 'iv',
    tip: 'In the poetry questions, compare in the same sentence, not poem A then poem B. Find the meaning of each poem first, then compare the methods. Linking words do the work: both, whereas, similarly, in contrast.',
    earns: 'Writing about one poem only cannot go above Level 2 in the anthology question. Level 5 is “informed by perceptive comparisons and contrasts”.',
    weak: 'In Exposure the soldiers suffer from the cold. In The Charge of the Light Brigade the soldiers charge.', strong: 'Both poets show soldiers suffering, but Tennyson turns it into glory, whereas Owen refuses any glory at all: his men simply freeze while “nothing happens”.',
    note: 'Two poems, one sentence, a comparison word in the middle.',
    kind: 'write', rows: 6, min: 35,
    tasks: [
      { q: 'Compare how soldiers’ suffering is presented in “Exposure” and “The Charge of the Light Brigade”.', src: '“But nothing happens” · “Honour the charge they made!”',
        model: 'Both poets show soldiers suffering, but Tennyson turns it into glory (“Honour the charge they made!”) whereas Owen refuses any glory: his men simply wait and freeze while “nothing happens”. Tennyson’s galloping rhythm drives his men forward, while Owen’s long, slow lines and half-rhymes leave his stuck.' },
      { q: 'Compare how power is presented in “The Destruction of Sennacherib” and “The Charge of the Light Brigade”.', src: '“The Assyrian came down like the wolf on the fold” · “Some one had blunder’d”',
        model: 'Both poems describe armies charging, but Byron’s Assyrians, who come “like the wolf on the fold”, are destroyed by God’s power in a single night, whereas Tennyson’s cavalry are destroyed by human error: “Some one had blunder’d”. Both poets use a fast, galloping rhythm; in contrast, Byron’s sweeps the enemy away, while Tennyson’s carries his own men to their deaths.' }],
    checks: [['Uses comparison words (both, whereas, in contrast…)', t => WR_CMP.test(t)], ['Quotes or refers to both poems', t => (String(t).match(new RegExp(WR_QUOTE.source, 'g')) || []).length >= 2], ['Compares a method, not only the meaning', t => wrCount(WR_METHOD, t) >= 1 || WR_STRUCT.test(t)], ['Compares inside the same sentence, not one poem then the other', null]] }
];
/* one line for each step in the list */
const WR_SUB = { 'w-question': 'Pin down the key words and answer them in your first sentence.', 'w-quote': 'Pick quotes with a method in them, not plain lines.', 'w-method': 'One method and its effect beats a list of devices.',
  'w-zoom': 'One word, its word class, and what it suggests.', 'w-why': 'Explain the writer\u2019s choice, not what the line means.', 'w-feel': 'Not \u201csad\u201d: resigned, ashamed, yearning.',
  'w-alt': 'The obvious reading, then a bolder one from the same words.', 'w-struct': 'How the text is built, joined to the words it uses.', 'w-para': 'Point, quote, method, effect, zoom, second reading, link.',
  'w-ctx': 'Only where it is marked, and only to explain a choice.', 'w-intro': 'A thesis that answers the question; the writer\u2019s message to end.', 'w-compare': 'Two poems in one sentence, all the way through.' };
for (const s of WR_STEPS) s.sub = WR_SUB[s.id];
const WR_BY = Object.fromEntries(WR_STEPS.map(s => [s.id, s]));

/* ---------- state ---------- */
const wrRec = () => tcObj('wr'); /* stepId -> { n: tries, f: first try, fd: its day, l: latest try, ld: its day } */
let WRS = { id: null, ti: 0, st: 'write', ticks: [], pick: -1 };
function wrOpenStep(id) {
  const s = WR_BY[id]; if (!s) return;
  const r = wrRec()[id], n = r && +r.n || 0;
  WRS = { id, ti: n % s.tasks.length, st: 'write', ticks: [], pick: -1 };
  DRAFT.wr = '';
}
function wrKeep(s, text) {
  const all = wrRec(), r = all[s.id] = all[s.id] && typeof all[s.id] === 'object' ? all[s.id] : {}, t = String(text).slice(0, 3000);
  r.n = (+r.n || 0) + 1;
  if (!r.f) { r.f = t; r.fd = dkey(); }
  r.l = t; r.ld = dkey();
  dayEv('wr'); save();
}

/* ---------- views ---------- */
const wrTries = id => { const r = wrRec()[id]; return r && +r.n || 0; };
function wrStepRow(s, i) {
  const n = wrTries(s.id);
  return h('button', { type: 'button', class: 'wr-step' + (n ? ' done' : ''), 'data-act': 'wrOpen', 'data-id': s.id },
    h('span', { class: 'wr-n' }, n ? icon('check') : String(i + 1)),
    h('span', { class: 'grow' }, h('b', null, s.t), h('small', null, s.sub)),
    n > 0 && h('span', { class: 'pill' }, n === 1 ? 'Done once' : `Done ${n} times`));
}
function vWrTrain() { return WRS.id && WR_BY[WRS.id] ? vWrStep() : vWrHome(); }
function vWrHome() {
  const next = WR_STEPS.find(s => !wrTries(s.id));
  const habits = [
    ['cards', 'Quote flashcards', 'A quote bank by theme, tested every day. Write what you remember first, then check (Ishan).', 'go', { 'data-tab': 'cards' }],
    ['mark', 'Be the examiner', 'Mark real-style Literature paragraphs and see what earns the marks.', 'xmStart', { 'data-sub': 'englit' }],
    ['edit', 'Timed essays', 'Open-book and untimed first, then timed, on every theme. Practice papers come with mark schemes.', 'go', { 'data-tab': 'ppp' }],
    ['sparkle', 'Get it marked', 'Paste any essay and Claude marks it like an examiner. Save the one thing to fix.', 'go', { 'data-tab': 'feedback' }]];
  return h('div', { class: 'stack narrow wr' },
    subHero('Learn', 'Writing trainer', 'write', 'Twelve short steps from reading the question to a full comparison. The tips come from three videos you chose, kept only where they match how Edexcel marks your Literature exam.', 'Plans and writing'),
    h('section', { class: 'card wr-next' },
      h('div', { class: 'card-h' }, h('h2', null, next ? 'Next step' : 'Practise any step again'), h('span', { class: 'muted xs' }, 'about 5 minutes')),
      next ? [h('p', { class: 'wr-next-t' }, h('b', null, next.t)), h('p', { class: 'muted' }, curly(next.tip)), B([icon('play'), 'Start'], 'wrOpen', 'primary', { 'data-id': next.id })]
        : h('p', { class: 'muted' }, 'You have tried every step. Each one gives you a new task each time, and keeps your first try next to your latest, so you can see how your writing has moved on.')),
    WR_STAGES.slice(0, 3).map(([k, name]) => card(name, null, h('div', { class: 'wr-steps' }, WR_STEPS.filter(s => s.stage === k).map(s => wrStepRow(s, WR_STEPS.indexOf(s)))))),
    card('Practise like a top student', null, h('div', { class: 'wr-steps' }, habits.map(([ic, t, d, act, x]) =>
      h('button', Object.assign({ type: 'button', class: 'wr-step', 'data-act': act }, x), h('span', { class: 'wr-n' }, icon(ic)), h('span', { class: 'grow' }, h('b', null, t), h('small', null, d)))))),
    card('Where context and methods earn marks', h('span', { class: 'muted xs' }, 'Edexcel 1ET0'),
      h('div', { class: 'wr-marks' }, WR_MARKS.map(([q, ao, d]) => h('div', { class: 'wr-mrow' }, h('b', null, q), h('span', { class: 'pill' }, ao), h('small', null, d)))),
      h('p', { class: 'muted xs' }, 'From Pearson’s mark schemes for Literature Paper 1 and Paper 2 (June 2024). Steps 3 to 8 also earn marks on English Language questions about language and structure.')),
    acc('wr-tips', h('b', null, 'The tips that passed the mark-scheme check'), [
      h('ol', { class: 'wr-tips' }, WR_KEPT.map(([t, src, step]) => h('li', null, t, h('small', { class: 'muted' }, ` · ${WR_SRC[src][0]}`), step && B('Practise', 'wrOpen', 'link sm', { 'data-id': step })))),
      h('p', { class: 'fb-h' }, 'Left out, and why'),
      h('ul', { class: 'wr-tips drop' }, WR_DROPPED.map(([t, why]) => h('li', null, h('b', null, t), h('small', null, why)))),
      h('p', { class: 'muted xs' }, 'Videos: ', Object.values(WR_SRC).map(([n, d, u], i) => [i ? ' · ' : '', h('a', { href: u, target: '_blank', rel: 'noopener' }, n), ` (${d})`]))]));
}
function wrTicksFor(s, k, text) { return s.checks.map(([, f]) => !!(f && f(text, k))); }
function vWrStep() {
  const s = WR_BY[WRS.id], k = s.tasks[WRS.ti % s.tasks.length], i = WR_STEPS.indexOf(s), r = wrRec()[s.id], text = DRAFT.wr || '';
  const stage = (WR_STAGES.find(x => x[0] === s.stage) || [, ''])[1];
  const hero = h('div', { class: 'hero' }, B([icon('back'), 'Writing trainer'], 'wrHome', 'ghost sm backlink'),
    h('p', { class: 'eyebrow' }, `Step ${i + 1} · ${stage}`), h('h1', null, s.t), h('p', { class: 'lede' }, curly(s.tip)));
  const why = card('Why it earns marks', h('span', { class: 'muted xs' }, 'From ' + WR_SRC[s.src][0]), h('p', null, curly(s.earns)),
    h('div', { class: 'wr-pair' }, h('div', { class: 'wr-ex weak' }, h('small', null, 'Weak'), h('p', null, s.weak)), h('div', { class: 'wr-ex strong' }, h('small', null, 'Strong'), h('p', null, s.strong))),
    h('p', { class: 'muted xs' }, s.note));
  let task;
  if (s.kind === 'pick') {
    const shown = WRS.st === 'check';
    task = h('section', { class: 'card wr-task' }, h('div', { class: 'card-h' }, h('h2', null, 'Your turn'), h('span', { class: 'muted xs' }, `Task ${WRS.ti % s.tasks.length + 1} of ${s.tasks.length}`)),
      h('p', { class: 'qtext' }, k.q),
      h('div', { class: 'mcq' }, k.opts.map(([o, best, w], j) => h('button', { type: 'button', class: 'opt' + (shown ? (best ? ' correct' : j === WRS.pick ? ' picked' : ' dim') : ''), 'data-act': 'wrPick', 'data-i': j, disabled: shown, id: j === 0 ? 'wr-o0' : null },
        h('span', { class: 'opt-k' }, 'ABC'[j]), h('span', null, o, shown && h('small', { class: 'wr-why' }, w))))),
      shown && h('div', { class: 'row' }, B('Next task', 'wrNext', 'primary grow', { id: 'wr-go' }), B('Back to the steps', 'wrHome', 'ghost')));
  } else if (WRS.st === 'write') {
    task = h('section', { class: 'card wr-task' }, h('div', { class: 'card-h' }, h('h2', null, 'Your turn'), h('span', { class: 'muted xs' }, `Task ${WRS.ti % s.tasks.length + 1} of ${s.tasks.length}`)),
      h('p', { class: 'qtext' }, k.q), k.src && h('blockquote', { class: 'wr-src' }, k.src),
      h('textarea', { id: 'wr-ans', class: s.rows >= 8 ? 'long' : '', rows: s.rows, 'data-draft': 'wr', value: text, maxlength: 3000, placeholder: 'Write it here, the way you would in the exam', 'aria-label': 'Your writing' }),
      h('div', { class: 'row' }, B([icon('check'), 'Check it'], 'wrCheck', 'primary grow', { id: 'wr-go' }), s.tasks.length > 1 && B('Different task', 'wrNext', 'ghost')));
  } else {
    const ticks = WRS.ticks, got = ticks.filter(Boolean).length;
    task = [h('section', { class: 'card wr-task' }, h('div', { class: 'card-h' }, h('h2', null, 'Check it like an examiner'), h('span', { class: 'muted xs' }, `${got} of ${ticks.length} ticked`)),
      h('p', { class: 'yours' }, h('b', null, 'You wrote: '), text),
      h('p', { class: 'muted xs' }, 'The ticks are the app’s first guess from what it can spot. Fix them honestly: the ones without a tick are your next move.'),
      h('div', { class: 'fb mark' }, s.checks.map(([label], j) => h('label', { class: 'chk' + (ticks[j] ? ' d' : '') }, h('input', { type: 'checkbox', checked: !!ticks[j], 'data-act': 'wrTick', 'data-i': j }), checkBox(), h('span', null, label)))),
      h('div', { class: 'wr-model' }, h('small', null, 'A strong answer'), h('p', null, k.model)),
      h('div', { class: 'row' }, B('Next task', 'wrNext', 'primary grow', { id: 'wr-go' }), B([icon('edit'), 'Rewrite mine'], 'wrRedo', 'ghost'))),
      acc('wr-claude', h('b', null, 'Get examiner feedback from Claude'), fbBox('wr-' + s.id, { subj: 'English Literature', question: k.q + (k.src ? '\nQuote: ' + k.src : '') + `\n(This is one short practice task for the skill "${s.t}", not a whole essay.)`, answer: text, scheme: 'Edexcel GCSE English Literature 1ET0. What this task practises: ' + s.earns + ' Checklist: ' + s.checks.map(c => c[0]).join('; ') + '.', max: 0, aim: aimOf('English Literature') }))];
  }
  const prog = r && r.f && r.l && r.f !== r.l && card('Your first try and your latest', h('span', { class: 'muted xs' }, r.n === 1 ? 'Tried once' : `Tried ${r.n} times`),
    h('div', { class: 'wr-pair' }, h('div', { class: 'wr-ex' }, h('small', null, 'First · ' + fmtDate(r.fd)), h('p', null, r.f)), h('div', { class: 'wr-ex strong' }, h('small', null, 'Latest · ' + fmtDate(r.ld)), h('p', null, r.l))));
  return h('div', { class: 'stack narrow wr' }, hero, why, task, prog);
}
VIEWS.wtrain = vWrTrain; PARENT.wtrain = 'learn'; BACKS.wtrain = 'Writing trainer';

/* the way in: the top of Plans and writing */
const _vWriteW = VIEWS.write;
VIEWS.write = function () {
  const v = _vWriteW(), n = WR_STEPS.filter(s => wrTries(s.id)).length, top = v.querySelector('.hero');
  const link = h('button', { type: 'button', class: 'card fixlink fblink wr-link', 'data-act': 'wrHomeGo' }, icon('edit'),
    h('span', { class: 'grow' }, h('b', null, 'Writing trainer'), h('small', null, n ? `${n} step${n === 1 ? '' : 's'} tried. Twelve short steps to a grade 9 Literature style, checked against Edexcel’s mark schemes.` : 'Twelve short steps to a grade 9 Literature style, from tips by top students, checked against Edexcel’s mark schemes.')),
    h('span', { class: 'btn primary sm' }, n ? 'Continue' : 'Start'));
  if (top) top.after(link); else v.prepend(link);
  return v;
};

Object.assign(ACT, {
  wrHomeGo() { WRS.id = null; go('wtrain'); },
  wrHome() { WRS.id = null; scrollTo(0, 0); render({ enter: true }); },
  wrOpen(el) { wrOpenStep(el.dataset.id); if (TAB === 'wtrain') { scrollTo(0, 0); render({ enter: true }); } else go('wtrain'); },
  wrCheck() {
    const s = WR_BY[WRS.id]; if (!s || WRS.st !== 'write') return;
    const text = String(DRAFT.wr || '').trim();
    if (WR_WORDS(text) < Math.min(8, s.min)) return toast('Write a little more first');
    if (WR_WORDS(text) < s.min) toast(`Tip: about ${s.min} words or more does this step justice`);
    DRAFT.wr = text; WRS.ticks = wrTicksFor(s, s.tasks[WRS.ti % s.tasks.length], text); WRS.st = 'check';
    wrKeep(s, text); render({ focus: '#wr-go' });
    const c = $('.wr-task .fb.mark'); if (c) c.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
  },
  wrPick(el) {
    const s = WR_BY[WRS.id]; if (!s || WRS.st !== 'write') return;
    const k = s.tasks[WRS.ti % s.tasks.length], j = +el.dataset.i;
    WRS.pick = j; WRS.st = 'check'; wrKeep(s, k.opts[j][0]);
    SFX.play(k.opts[j][1] ? 'correct' : 'click'); render({ focus: '#wr-go' });
  },
  wrNext() { const s = WR_BY[WRS.id]; if (!s) return; WRS = { id: s.id, ti: (WRS.ti + 1) % s.tasks.length, st: 'write', ticks: [], pick: -1 }; DRAFT.wr = ''; scrollTo(0, 0); render({ enter: true, focus: '#wr-ans' }); },
  wrRedo() { if (!WR_BY[WRS.id]) return; WRS.st = 'write'; WRS.ticks = []; render({ focus: '#wr-ans' }); }
});
Object.assign(CHG, { wrTick(el) { if (WRS.st === 'check') { WRS.ticks[+el.dataset.i] = el.checked; render(); } } });
