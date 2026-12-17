/* Archeron · English, Geography, Business and RE practice papers, added to EXAMS (exam.js).
   Question: [topic, question, scheme, extra]. A scheme is one of:
     [points]                     one mark per point
     { any: [points], max }       tick any that apply, capped at max
     { lv: LEVELS, look: [...] }  levels-based: tick what examiners look for, pick a level, then a mark
   extra: { src: key or [keys] (source shown above the question), mins (suggested time), same: true (marks the previous answer) }
   Level wording is our own summary of how each band reads, not exam-board text. Sources are original or public domain. */
'use strict';
const LV = {
  q8: [[7, 8, 'Detailed, perceptive analysis. Quotes are well chosen and subject terms are precise.'], [5, 6, 'Clear explanation of effects, with relevant quotes and accurate subject terms.'],
    [3, 4, 'Some comment on effects, some quotes, some subject terms.'], [1, 2, 'Simple comments; quotes copied out with little explanation.']],
  q12: [[10, 12, 'Detailed, perceptive analysis with judicious quotes and precise terms.'], [7, 9, 'Clear explanation of effects with relevant quotes and accurate terms.'],
    [4, 6, 'Some comment on effects, some quotes and some terms.'], [1, 3, 'Simple comments with little explanation.']],
  q16: [[13, 16, 'Perceptive, detailed comparison of ideas and methods, with judicious quotes from both sources.'], [9, 12, 'Clear comparison of ideas and methods, with relevant quotes from both.'],
    [5, 8, 'Some comparison, some quotes, some comment on methods.'], [1, 4, 'Simple comparison; mostly describes what each source says.']],
  eval20: [[16, 20, 'Perceptive, critical evaluation of the statement; methods analysed in detail; judicious quotes.'], [11, 15, 'Clear evaluation; methods explained clearly; relevant quotes.'],
    [6, 10, 'Some evaluation; some comment on methods; some quotes.'], [1, 5, 'Simple, limited evaluation with simple references.']],
  content24: [[19, 24, 'Compelling and convincing. Tone and register perfectly matched; ambitious vocabulary; inventive structure; fluent paragraphs.'],
    [13, 18, 'Consistently clear. Tone matched; increasingly sophisticated vocabulary and devices; effective structure; coherent paragraphs.'],
    [7, 12, 'Some sustained attempts to match purpose; vocabulary chosen for effect; some devices; some paragraphing.'], [1, 6, 'Simple awareness of purpose; simple vocabulary; random or no paragraphs.']],
  tech16: [[13, 16, 'Sentences always accurate; wide range of punctuation used accurately; wide range of sentence forms for effect; high spelling accuracy, including ambitious words.'],
    [9, 12, 'Sentence demarcation mostly secure; a range of punctuation, mostly accurate; varied sentences; mostly accurate spelling.'],
    [5, 8, 'Demarcation mostly secure; some control of punctuation; some variety of sentences; some accurate spelling of harder words.'], [1, 4, 'Occasional demarcation; some punctuation; simple sentences; basic spelling.']],
  lit30: [[26, 30, 'Convincing, critical argument. Judicious quotes, detailed analysis of methods, context woven in.'], [21, 25, 'Thoughtful, developed argument. Apt quotes, methods examined, thoughtful links to context.'],
    [16, 20, 'Clear, sustained response. Effective quotes, clear explanation of methods with terms, clear context links.'], [11, 15, 'Explained response. References support points; some methods and effects; some context.'],
    [6, 10, 'Supported, relevant comments. Some quotes; some awareness of methods and context.'], [1, 5, 'Simple comments. Few references; little awareness of methods or context.']],
  lit24: [[21, 24, 'Convincing, critical response with detailed analysis of language, form and structure.'], [17, 20, 'Thoughtful, developed response that examines methods and effects.'],
    [13, 16, 'Clear, sustained response explaining methods and effects.'], [9, 12, 'Explained response with some comment on methods.'], [5, 8, 'Supported comments; some awareness of methods.'], [1, 4, 'Simple comments; little on methods.']],
  spag4: [[4, 4, 'High: consistently accurate spelling and punctuation; wide range of vocabulary and sentence structures.'], [2, 3, 'Intermediate: considerable accuracy; good range of vocabulary and sentences.'],
    [1, 1, 'Threshold: reasonable accuracy; meaning is not seriously affected by errors.']],
  /* Edexcel 1ET0 (English Literature): five levels; wording is Archeron's own summary, not the board's */
  lit20a: [[17, 20, 'Level 5: perceptive, detailed analysis of language, form and structure in the extract; precise subject terms; well-chosen references.'], [13, 16, 'Level 4: sustained analysis of how language, form and structure create meaning; relevant terms used well.'],
    [9, 12, 'Level 3: clear explanation of the writer\'s methods and their effects; relevant terms; apt references.'], [5, 8, 'Level 2: some comment on methods, with some terms and references.'], [1, 4, 'Level 1: simple comments; few references; little on methods.']],
  lit20b: [[17, 20, 'Level 5: assured, critical response across the whole text; apt references integrated; context woven into the argument.'], [13, 16, 'Level 4: sustained, thoughtful response; well-chosen references; context clearly linked to the argument.'],
    [9, 12, 'Level 3: clear, relevant response; references support points; context relevant.'], [5, 8, 'Level 2: some knowledge of the text; some references; some awareness of context.'], [1, 4, 'Level 1: simple response; little reference to the text or context.']],
  /* A Christmas Carol (b) is AO1 only (20): no context marks (Pearson 1ET0 Paper 2 mark scheme, June 2024) */
  lit20n: [[17, 20, 'Level 5: assured, critical personal response; perceptive interpretation; discerning references integral to the argument.'], [13, 16, 'Level 4: developed personal response; sustained critical style; well-chosen references support a range of points.'],
    [9, 12, 'Level 3: relevant personal response; sound interpretation; points supported from the text.'], [5, 8, 'Level 2: largely narrative, with some personal response; some valid points.'], [1, 4, 'Level 1: simple response; little reference to the text.']],
  lit32: [[26, 32, 'Level 5: assured, critical argument; apt, precise references; context fully integrated into the argument.'], [20, 25, 'Level 4: sustained, thoughtful argument; well-chosen references; context clearly linked.'],
    [13, 19, 'Level 3: clear, relevant argument; references support points; relevant context.'], [7, 12, 'Level 2: some understanding; some references; some awareness of context.'], [1, 6, 'Level 1: simple response; few references; little context.']],
  spag8: [[6, 8, 'High: consistently accurate spelling, punctuation and grammar; a wide range of vocabulary and sentence structures used with control.'], [3, 5, 'Intermediate: considerable accuracy; a good range of vocabulary and sentence structures.'],
    [1, 2, 'Threshold: reasonable accuracy; meaning is not seriously affected by errors.']],
  poem20: [[17, 20, 'Level 5: a perceptive comparison throughout; detailed analysis of language, form and structure in both poems; context integrated.'], [13, 16, 'Level 4: a sustained comparison; methods analysed in both poems; context clearly linked.'],
    [9, 12, 'Level 3: a clear comparison with relevant references; methods explained; some relevant context.'], [5, 8, 'Level 2: some comparison; some comment on methods; some references.'], [1, 4, 'Level 1: simple links between the poems; little on methods.']],
  unseen20: [[17, 20, 'Level 5: a perceptive comparison of ideas and methods in both poems; detailed, precise analysis.'], [13, 16, 'Level 4: a sustained comparison; methods analysed in both poems with well-chosen references.'],
    [9, 12, 'Level 3: a clear comparison; methods explained with relevant references from both poems.'], [5, 8, 'Level 2: some comparison; some comment on methods in one or both poems.'], [1, 4, 'Level 1: simple comments; links between the poems are basic.']],
  /* Edexcel 1EN0 (English Language): levels by question size; wording is Archeron's own summary, not the board's */
  e6: [[5, 6, 'Level 3: explores language AND structure in detail; well-chosen references; accurate subject terms.'], [3, 4, 'Level 2: clear comments on language and/or structure; relevant references; some terms.'], [1, 2, 'Level 1: simple comments; little on how language or structure work.']],
  e15a: [[13, 15, 'Level 5: perceptive, detailed analysis of language AND structure; precise references; how they interest and engage readers is explored.'], [10, 12, 'Level 4: sustained analysis of language and structure with well-chosen references.'],
    [7, 9, 'Level 3: clear explanation of language and structure, with relevant references and terms.'], [4, 6, 'Level 2: some comment on language and/or structure; some references.'], [1, 3, 'Level 1: simple comments; little reference to the text.']],
  e15: [[13, 15, 'Level 5: perceptive, critical evaluation of how successfully the writer achieves the effect; precise, well-chosen references.'], [10, 12, 'Level 4: sustained, thoughtful evaluation with well-chosen references.'],
    [7, 9, 'Level 3: clear evaluation of the writer\'s methods; relevant references.'], [4, 6, 'Level 2: some evaluation, mostly explaining what happens; some references.'], [1, 3, 'Level 1: simple comments; little evaluation.']],
  s6: [[5, 6, 'Level 3: perceptive similarities drawn together from both texts; apt evidence from each.'], [3, 4, 'Level 2: clear similarities with relevant evidence from both texts.'], [1, 2, 'Level 1: simple similarities; little evidence, or only one text used.']],
  c14: [[12, 14, 'Level 5: perceptive comparison of ideas AND perspectives, and how they are conveyed, across both whole texts.'], [9, 11, 'Level 4: sustained, detailed comparison of ideas and perspectives, with well-chosen references.'],
    [6, 8, 'Level 3: clear comparison of ideas and perspectives with relevant references.'], [3, 5, 'Level 2: some comparison; references from both texts.'], [1, 2, 'Level 1: simple links between the texts.']],
  w24: [[20, 24, 'Level 5: compelling and fully matched to purpose, form and audience; ambitious vocabulary; inventive, controlled structure.'], [15, 19, 'Level 4: effective and well matched to purpose and audience; varied vocabulary and devices; secure paragraphs.'],
    [10, 14, 'Level 3: clear and appropriate; some well-chosen vocabulary and devices; logical paragraphs.'], [5, 9, 'Level 2: some awareness of purpose and audience; simple vocabulary; some paragraphs.'], [1, 4, 'Level 1: basic communication; limited organisation.']],
  w16: [[13, 16, 'Level 5: sentences always accurate and varied for effect; wide range of punctuation used precisely; ambitious words spelled correctly.'], [10, 12, 'Level 4: secure sentences and punctuation with a range of forms; spelling mostly accurate, including harder words.'],
    [7, 9, 'Level 3: mostly secure sentences; a range of punctuation, mostly accurate; spelling of common words accurate.'], [4, 6, 'Level 2: some control of sentences and punctuation; frequent spelling errors in harder words.'], [1, 3, 'Level 1: limited control; errors often affect meaning.']],
  geo6: [[5, 6, 'Thorough, detailed explanation; every point developed; specific detail where needed.'], [3, 4, 'Clear explanation with some development and some detail.'], [1, 2, 'Basic points with little development.']],
  geo9: [[7, 9, 'Detailed, balanced evaluation with specific case-study facts and a clear, justified conclusion.'], [4, 6, 'Clear explanation with some evaluation and some case-study detail; a partly supported conclusion.'],
    [1, 3, 'Basic points; little evaluation; generic or no case study.']],
  bus6: [[5, 6, 'Developed chains of reasoning, applied to the business throughout.'], [3, 4, 'Some chains of reasoning, partly applied to the business.'], [1, 2, 'Simple points with little reasoning or application.']],
  bus9: [[7, 9, 'Balanced, applied analysis with chains of reasoning and a fully justified decision ("it depends on…").'], [4, 6, 'Some applied analysis and a decision with some justification.'],
    [1, 3, 'Simple points; little use of the case; decision unsupported.']],
  re12: [[10, 12, 'Well argued: logical chains of reasoning, both sides developed with religious teachings, a justified conclusion.'], [7, 9, 'Reasoned: different views with logical reasoning and religious knowledge; a judgement is reached.'],
    [4, 6, 'One view reasoned with some religion, or different views each with a reason.'], [1, 3, 'A point of view with a reason stated.']]
};
const LOOK = {
  lang: ['Short quotes from the right part of the source', 'Named methods (verbs, imagery, personification, sentence forms)', 'Zoomed in on single words and their connotations', 'Explained the effect on the reader, not just the meaning', 'At least three separate, developed points'],
  writing: ['Planned for about 5 minutes first', 'Strong opening, a clear shift or turning point, a deliberate ending', 'Ambitious vocabulary chosen for effect', 'A range of devices (senses, imagery, contrast, repetition)', 'Paragraphs used deliberately, including a one-line paragraph for impact', 'About 450 to 650 words'],
  tech: ['Every sentence correctly ended (no comma splices)', 'At least three kinds of punctuation beyond full stops and commas (; : — ? ! " ")', 'Varied sentence openings and lengths, including a short sentence for effect', 'Checked their/there/they\'re, your/you\'re, its/it\'s', 'Standard English throughout'],
  lit: ['A clear argument (thesis) that answers the question', 'Close analysis of the extract: words, imagery, sentence forms', 'Wrote about the whole text, not just the extract', 'Short, embedded quotes', 'Named the writer\'s methods and their effects', 'Context linked to the argument, not bolted on'],
  ext: ['Stayed inside the extract (Edexcel part (a) marks analysis of the extract only)', 'Short, embedded quotes from the extract', 'Analysed language: word choices, imagery, sentence forms', 'Analysed structure: how the extract opens, builds and ends', 'Used subject terms accurately', 'Explained effects on the audience or reader'],
  whole: ['A clear argument (thesis) that answers the question', 'Covered the whole text: beginning, middle and end', 'References or short quotes from across the text', 'Context linked to the argument, not bolted on', 'Explained why the writer does this (their purpose)'],
  wholeN: ['A clear argument (thesis) that answers the question', 'Covered the whole text: beginning, middle and end', 'References or short quotes from across the text', 'Explained why the writer does this (their purpose)', 'No time spent on context: this question gives no marks for it'],
  anth: ['Compared the poems throughout, not one then the other', 'Quotes from both poems', 'Analysed poetic devices, language, form and structure', 'Context of each poem linked to the comparison', 'Both similarities AND differences'],
  unseen: ['Compared ideas AND methods, not just meanings', 'Quotes from both poems', 'Analysed language, form and structure with subject terms', 'Similarities and differences', 'Comparison words in every paragraph (both, whereas, in contrast)'],
  spag: ['Accurate spelling, including names and key terms', 'Accurate punctuation, including apostrophes and quotation marks', 'A range of vocabulary and sentence structures', 'Meaning always clear'],
  re: ['Developed arguments FOR the statement', 'Developed arguments AGAINST (a different view)', 'Religious teachings or sources used as evidence', 'Chains of reasoning ("this means…, so…")', 'A justified conclusion that weighs up both sides', 'Key terms used accurately']
};
const EXAM_HOW = {
  Maths: 'Show every step. Method marks come even when the final answer slips, so write the working down.',
  Biology: 'One mark per idea. Use the key words from the mark scheme and learn the ones you miss.',
  Chemistry: 'One mark per idea. Equations and calculations need every step; units matter.',
  Physics: 'Write the equation, substitute, then answer with units. That is where the marks are.',
  'English Language': 'Time it like the exam. Paper 1: Q1 and Q2 5 min, Q3 10, Q4 25, then 50 on Q5 or Q6 (5 of them planning). Paper 2: about 70 min on Q1 to Q7, then 50 on Q8 or Q9. Spend the most time where the most marks are.',
  'English Literature': 'Plan for 5 minutes, then write about 50 minutes per essay. Embed short quotes, name methods, and tie context to your argument.',
  Geography: 'Short questions are one mark per point. For 6 and 9-markers, use a named case study with facts and figures, and end with a judgement.',
  Business: 'Apply every point to the business in the case study, then build chains: "this means… which leads to…". Always make a decision on 9-markers.',
  RE: '4 and 5-markers: two points, each developed (5-markers also need a teaching or source). 12-markers: argue both sides with teachings, then a justified conclusion.'
};

/* ---------------- sources (original texts, or public domain) ---------------- */
const SRC_SWIM_A = ['Source A: a modern newspaper column (original, written for this paper)', `Why I swim in the sea in January

There is a moment, about four seconds after you walk into the North Sea in January, when your body simply refuses to believe what is happening. Your lungs snatch at the air. Your skin screams. Every sensible part of your brain shouts one word: out.

I ignore it. I have been ignoring it every Sunday morning for three years.

It started by accident. After a difficult year, a friend dragged me to a beach near Whitby at seven o'clock on a frozen morning. I stood on the shingle in a borrowed swimming costume, shaking, convinced she had lost her mind. Ten minutes later I came out of the water a different person: wide awake, ridiculously happy, and laughing at nothing.

Scientists are still arguing about why cold water makes people feel so good. Some point to the rush of chemicals the body releases in shock; others say it is simply the company, the shared madness of a dozen strangers in woolly hats. Personally, I do not care why it works. I only know that for those ten minutes my phone is in a bag on the beach, my emails do not exist, and the only thing I have to think about is my next breath.

Of course, it is not for everyone. Cold water is genuinely dangerous, and nobody should try it alone or without building up slowly. But I wish more people would give it a chance. We spend so much of our lives wrapped up warm, scrolling, sheltering from the weather. The sea reminds you that you have a body, and that it is tougher than you think.

So this Sunday, at seven o'clock, I will be back on that beach. The water will be eight degrees. I will gasp, and swear, and wonder why I do this to myself.

And then I will smile.`];
/* Edexcel 1EN0 sources (8 Dec 2026). Paper 1 uses 19th-century fiction and Paper 2 a 20th- and a 21st-century non-fiction text. These are original, written for Archeron in the style of their period, so every word can be trusted. */
const SRC_E1 = ['Source: an original extract written for this paper in the style of a 19th-century novel. Mary Ashworth, a young governess, is travelling to her new post.', `It was past nine o'clock when the carriage turned off the high road, and the last light had long since drained from the sky. Mary Ashworth sat very upright, her small trunk at her feet, and watched the dark shapes of the moor go by: a gate, a stunted thorn, a wall of loose grey stones that seemed to run on for ever. The driver had not spoken a word since Hollinsby. Once, when she asked him how far they had still to go, he had only lifted his whip towards the hills and grunted, as though the distance were not a thing that could be measured in miles.

The wind rose as they climbed. It came in long, low gusts that rocked the carriage on its springs and set the lamps swinging, so that their yellow light leapt across the road and fell back again. Rain followed, thin at first, then heavier, rattling against the glass like a handful of gravel flung by a careless hand. Mary drew her cloak about her and told herself, very firmly, that she was not afraid. She was nineteen years old; she had a letter of engagement in her pocket and two shillings in her purse; she was a sensible young woman, and sensible young women did not tremble at weather.

Thornmere House appeared all at once, as the road crested the hill. It stood alone in a hollow of the moor, a long, low building of blackened stone, and in all its many windows there burned a single light. Mary looked at that light for a long moment. It did not look like a welcome. It looked like an eye that had opened to see who was coming, and had not yet decided whether to close again.

The carriage stopped. The driver climbed down, dragged her trunk from the step and set it in the mud of the yard; then, without waiting to be paid, he turned the horses and was gone, the rattle of the wheels swallowed almost at once by the wind. Mary stood alone before the great door. She lifted her hand to the iron knocker, and as she did so she heard, from somewhere deep inside the house, the slow, unhurried sound of footsteps coming down a flight of stone stairs.

The footsteps stopped. The door did not open.

And then, quite clearly, a voice on the other side said her name.`];
const SRC_E2A = ['Text 1: an original magazine article written for this paper in the style of 1937, by a member of a seaside swimming club', `The Boxing Day Swim

Every Boxing Day, at eleven o'clock precisely, some forty men and women of the Northcliffe Winter Bathing Club walk into the North Sea. I have been one of them for eleven years, and I am still asked, by friends who ought to know better, whether I have taken leave of my senses.

The answer is no. I have merely taken leave of my overcoat.

Let me describe the scene for those who have spent Boxing Day sensibly, in an armchair beside the fire. The beach is grey, the sky is grey, and the sea is a colour that has no proper name at all. A crowd of several hundred spectators, wrapped to the ears in scarves, lines the promenade. Small boys are lifted on to their fathers' shoulders. A brass band, its fingers blue, plays something cheerful and slightly out of tune. Then the whistle blows, and we run.

I will not pretend that the first moment is pleasant. The cold strikes like a blow from a shovel. It drives every thought out of your head but one, and that thought is not fit to print in a family magazine. But a strange thing happens after half a minute or so: the pain gives way to a fierce, tingling warmth, and you find yourself shouting and laughing with people you have never met.

The doctors, I am told, are divided on the matter. Old Dr Pemberton, who has watched our swim for twenty years, declares that it will be the death of us all. Yet he is always on the promenade with a flask of brandy, and I notice he has never once been called upon to open his bag.

Afterwards there is tea, and hot pies, and the tremendous satisfaction of having done something entirely unnecessary. We collect a few pounds for the cottage hospital. We shake hands. We go home to bed.

Why do we do it? I have given up trying to explain. Come to Northcliffe on Boxing Day and see for yourself. But bring a towel.`];
const SRC_E2B = ['Text 2: an original 21st-century newspaper column written for this paper', SRC_SWIM_A[1]];
/* 11 Dec 2026: more Edexcel 1EN0 sources, so English Language papers come round in turn (plus.js PPP_SPEC englang rot). Paper 1 extracts are real 19th-century fiction and
   each Paper 2 Text 1 real 20th-century non-fiction, copied from Project Gutenberg (public domain: Scott's journal tidied of the e-book's italics marks and footnote numbers, its
   misprinted "March 11" restored to 21; Jack London abridged at […]). Each Paper 2 Text 2 is original, written for Archeron. Glossaries are Archeron's, as on real papers. */
const SRC_E3 = ['Source: from The Woman in White by Wilkie Collins, first published in 1859 to 1860. Walter Hartright, a young drawing teacher, is walking home to London late at night. The next day he leaves for a new job at Limmeridge House in Cumberland, teaching two young ladies to paint.', `I wound my way down slowly over the heath, enjoying the divine stillness of the scene, and admiring the soft alternations of light and shade as they followed each other over the broken ground on every side of me. So long as I was proceeding through this first and prettiest part of my night walk my mind remained passively open to the impressions produced by the view; and I thought but little on any subject—indeed, so far as my own sensations were concerned, I can hardly say that I thought at all.

But when I had left the heath and had turned into the by-road, where there was less to see, the ideas naturally engendered by the approaching change in my habits and occupations gradually drew more and more of my attention exclusively to themselves. By the time I had arrived at the end of the road I had become completely absorbed in my own fanciful visions of Limmeridge House, of Mr. Fairlie, and of the two ladies whose practice in the art of water-colour painting I was so soon to superintend.

I had now arrived at that particular point of my walk where four roads met—the road to Hampstead, along which I had returned, the road to Finchley, the road to West End, and the road back to London. I had mechanically turned in this latter direction, and was strolling along the lonely high-road—idly wondering, I remember, what the Cumberland young ladies would look like—when, in one moment, every drop of blood in my body was brought to a stop by the touch of a hand laid lightly and suddenly on my shoulder from behind me.

I turned on the instant, with my fingers tightening round the handle of my stick.

There, in the middle of the broad bright high-road—there, as if it had that moment sprung out of the earth or dropped from the heaven—stood the figure of a solitary Woman, dressed from head to foot in white garments, her face bent in grave inquiry on mine, her hand pointing to the dark cloud over London, as I faced her.

I was far too seriously startled by the suddenness with which this extraordinary apparition stood before me, in the dead of night and in that lonely place, to ask what she wanted. The strange woman spoke first.

“Is that the road to London?” she said.

I looked attentively at her, as she put that singular question to me. It was then nearly one o’clock. All I could discern distinctly by the moonlight was a colourless, youthful face, meagre and sharp to look at about the cheeks and chin; large, grave, wistfully attentive eyes; nervous, uncertain lips; and light hair of a pale, brownish-yellow hue. There was nothing wild, nothing immodest in her manner: it was quiet and self-controlled, a little melancholy and a little touched by suspicion; not exactly the manner of a lady, and, at the same time, not the manner of a woman in the humblest rank of life. The voice, little as I had yet heard of it, had something curiously still and mechanical in its tones, and the utterance was remarkably rapid. She held a small bag in her hand: and her dress—bonnet, shawl, and gown all of white—was, so far as I could guess, certainly not composed of very delicate or very expensive materials. Her figure was slight, and rather above the average height—her gait and actions free from the slightest approach to extravagance. This was all that I could observe of her in the dim light and under the perplexingly strange circumstances of our meeting. What sort of a woman she was, and how she came to be out alone in the high-road, an hour after midnight, I altogether failed to guess. The one thing of which I felt certain was, that the grossest of mankind could not have misconstrued her motive in speaking, even at that suspiciously late hour and in that suspiciously lonely place.

“Did you hear me?” she said, still quietly and rapidly, and without the least fretfulness or impatience. “I asked if that was the way to London.”

“Yes,” I replied, “that is the way: it leads to St. John’s Wood and the Regent’s Park. You must excuse my not answering you before. I was rather startled by your sudden appearance in the road; and I am, even now, quite unable to account for it.”

“You don’t suspect me of doing anything wrong, do you? I have done nothing wrong. I have met with an accident—I am very unfortunate in being here alone so late. Why do you suspect me of doing wrong?”

She spoke with unnecessary earnestness and agitation, and shrank back from me several paces. I did my best to reassure her.

“Pray don’t suppose that I have any idea of suspecting you,” I said, “or any other wish than to be of assistance to you, if I can. I only wondered at your appearance in the road, because it seemed to me to be empty the instant before I saw you.”

Glossary
superintend: supervise
apparition: a ghostly figure
meagre: thin
misconstrued: misunderstood`];
const SRC_E5 = ['Source: from Jane Eyre by Charlotte Brontë, published in 1847. Jane, a ten-year-old orphan, lives with her aunt, Mrs Reed, who dislikes her. After fighting back when her cousin John hit her, Jane has been locked in the "red-room" as a punishment. Her uncle, Mr Reed, died in this room nine years before.', `Daylight began to forsake the red-room; it was past four o’clock, and the beclouded afternoon was tending to drear twilight. I heard the rain still beating continuously on the staircase window, and the wind howling in the grove behind the hall; I grew by degrees cold as a stone, and then my courage sank. My habitual mood of humiliation, self-doubt, forlorn depression, fell damp on the embers of my decaying ire. All said I was wicked, and perhaps I might be so; what thought had I been but just conceiving of starving myself to death? That certainly was a crime: and was I fit to die? Or was the vault under the chancel of Gateshead Church an inviting bourne? In such vault I had been told did Mr. Reed lie buried; and led by this thought to recall his idea, I dwelt on it with gathering dread. I could not remember him; but I knew that he was my own uncle—my mother’s brother—that he had taken me when a parentless infant to his house; and that in his last moments he had required a promise of Mrs. Reed that she would rear and maintain me as one of her own children. Mrs. Reed probably considered she had kept this promise; and so she had, I dare say, as well as her nature would permit her; but how could she really like an interloper not of her race, and unconnected with her, after her husband’s death, by any tie? It must have been most irksome to find herself bound by a hard-wrung pledge to stand in the stead of a parent to a strange child she could not love, and to see an uncongenial alien permanently intruded on her own family group.

A singular notion dawned upon me. I doubted not—never doubted—that if Mr. Reed had been alive he would have treated me kindly; and now, as I sat looking at the white bed and overshadowed walls—occasionally also turning a fascinated eye towards the dimly gleaming mirror—I began to recall what I had heard of dead men, troubled in their graves by the violation of their last wishes, revisiting the earth to punish the perjured and avenge the oppressed; and I thought Mr. Reed’s spirit, harassed by the wrongs of his sister’s child, might quit its abode—whether in the church vault or in the unknown world of the departed—and rise before me in this chamber. I wiped my tears and hushed my sobs, fearful lest any sign of violent grief might waken a preternatural voice to comfort me, or elicit from the gloom some haloed face, bending over me with strange pity. This idea, consolatory in theory, I felt would be terrible if realised: with all my might I endeavoured to stifle it—I endeavoured to be firm. Shaking my hair from my eyes, I lifted my head and tried to look boldly round the dark room; at this moment a light gleamed on the wall. Was it, I asked myself, a ray from the moon penetrating some aperture in the blind? No; moonlight was still, and this stirred; while I gazed, it glided up to the ceiling and quivered over my head. I can now conjecture readily that this streak of light was, in all likelihood, a gleam from a lantern carried by some one across the lawn: but then, prepared as my mind was for horror, shaken as my nerves were by agitation, I thought the swift darting beam was a herald of some coming vision from another world. My heart beat thick, my head grew hot; a sound filled my ears, which I deemed the rushing of wings; something seemed near me; I was oppressed, suffocated: endurance broke down; I rushed to the door and shook the lock in desperate effort. Steps came running along the outer passage; the key turned, Bessie and Abbot entered.

“Miss Eyre, are you ill?” said Bessie.

“What a dreadful noise! it went quite through me!” exclaimed Abbot.

“Take me out! Let me go into the nursery!” was my cry.

“What for? Are you hurt? Have you seen something?” again demanded Bessie.

Glossary
ire: anger
chancel: the part of a church near the altar
bourne: destination
interloper: an outsider who does not belong
perjured: people who have broken a solemn promise
preternatural: supernatural
herald: a messenger announcing that something is coming`];
const SRC_E4A = ['Text 1: from the journal of Captain Robert Falcon Scott, written in Antarctica in March 1912 and published in 1913. Scott and four companions had reached the South Pole and were walking the hundreds of miles back to their base. One of them, Edgar Evans, had died a month before. Oates, Wilson and Bowers are the other three.', `Friday, March 16 or Saturday 17.—Lost track of dates, but think the last correct. Tragedy all along the line. At lunch, the day before yesterday, poor Titus Oates said he couldn't go on; he proposed we should leave him in his sleeping-bag. That we could not do, and induced him to come on, on the afternoon march. In spite of its awful nature for him he struggled on and we made a few miles. At night he was worse and we knew the end had come.

Should this be found I want these facts recorded. Oates' last thoughts were of his Mother, but immediately before he took pride in thinking that his regiment would be pleased with the bold way in which he met his death. We can testify to his bravery. He has borne intense suffering for weeks without complaint, and to the very last was able and willing to discuss outside subjects. He did not—would not—give up hope to the very end. He was a brave soul. This was the end. He slept through the night before last, hoping not to wake; but he woke in the morning—yesterday. It was blowing a blizzard. He said, 'I am just going outside and may be some time.' He went out into the blizzard and we have not seen him since.

I take this opportunity of saying that we have stuck to our sick companions to the last. In case of Edgar Evans, when absolutely out of food and he lay insensible, the safety of the remainder seemed to demand his abandonment, but Providence mercifully removed him at this critical moment. He died a natural death, and we did not leave him till two hours after his death. We knew that poor Oates was walking to his death, but though we tried to dissuade him, we knew it was the act of a brave man and an English gentleman. We all hope to meet the end with a similar spirit, and assuredly the end is not far.

I can only write at lunch and then only occasionally. The cold is intense, -40° at midday. My companions are unendingly cheerful, but we are all on the verge of serious frostbites, and though we constantly talk of fetching through I don't think anyone of us believes it in his heart.

We are cold on the march now, and at all times except meals. Yesterday we had to lay up for a blizzard and to-day we move dreadfully slowly. We are at No. 14 pony camp, only two pony marches from One Ton Depôt. We leave here our theodolite, a camera, and Oates' sleeping-bags. Diaries, &c., and geological specimens carried at Wilson's special request, will be found with us or on our sledge.

Sunday, March 18.—To-day, lunch, we are 21 miles from the depot. Ill fortune presses, but better may come. We have had more wind and drift from ahead yesterday; had to stop marching; wind N.W., force 4, temp. -35°. No human being could face it, and we are worn out nearly.

My right foot has gone, nearly all the toes—two days ago I was proud possessor of best feet. These are the steps of my downfall. Like an ass I mixed a small spoonful of curry powder with my melted pemmican—it gave me violent indigestion. I lay awake and in pain all night; woke and felt done on the march; foot went and I didn't know it. A very small measure of neglect and have a foot which is not pleasant to contemplate. Bowers takes first place in condition, but there is not much to choose after all. The others are still confident of getting through—or pretend to be—I don't know! We have the last half fill of oil in our primus and a very small quantity of spirit—this alone between us and thirst. The wind is fair for the moment, and that is perhaps a fact to help. The mileage would have seemed ridiculously small on our outward journey.

Monday, March 19.—Lunch. We camped with difficulty last night, and were dreadfully cold till after our supper of cold pemmican and biscuit and a half a pannikin of cocoa cooked over the spirit. Then, contrary to expectation, we got warm and all slept well. To-day we started in the usual dragging manner. Sledge dreadfully heavy. We are 15 1/2 miles from the depot and ought to get there in three days. What progress! We have two days' food but barely a day's fuel. All our feet are getting bad—Wilson's best, my right foot worst, left all right. There is no chance to nurse one's feet till we can get hot food into us. Amputation is the least I can hope for now, but will the trouble spread? That is the serious question. The weather doesn't give us a chance—the wind from N. to N.W. and -40° temp, to-day.

Wednesday, March 21.—Got within 11 miles of depôt Monday night; had to lay up all yesterday in severe blizzard. To-day forlorn hope, Wilson and Bowers going to depot for fuel.

Thursday, March 22 and 23.—Blizzard bad as ever—Wilson and Bowers unable to start—to-morrow last chance—no fuel and only one or two of food left—must be near the end. Have decided it shall be natural—we shall march for the depot with or without our effects and die in our tracks.

Thursday, March 29.—Since the 21st we have had a continuous gale from W.S.W. and S.W. We had fuel to make two cups of tea apiece and bare food for two days on the 20th. Every day we have been ready to start for our depot 11 miles away, but outside the door of the tent it remains a scene of whirling drift. I do not think we can hope for any better things now. We shall stick it out to the end, but we are getting weaker, of course, and the end cannot be far.

It seems a pity, but I do not think I can write more.

R. SCOTT.

For God's sake look after our people.

Glossary (not part of the journal)
depot: a store of food and fuel left on the route for the journey home
pony camp: a camp made on the outward journey, when ponies were pulling the sledges
theodolite: an instrument for measuring angles, used to work out their position
pemmican: a mixture of dried meat and fat
primus: a small paraffin stove; spirit: fuel used to light it
pannikin: a small metal cup`];
const SRC_E4B = ['Text 2: an original 21st-century blog post written for this paper. The writer, a modern polar skier, is part of the way through a journey to the South Pole.', `Day 41: Why I Still Ski to the Pole

There is a moment, every morning, when I would give anything to stay in my sleeping bag. It is minus thirty-eight outside the tent. My breath has frozen into a crust of frost on the inside of the hood, and it showers down on my face as soon as I move. Somewhere at the bottom of the bag are my socks, my water bottle and the batteries for my satellite phone, all kept there overnight so that they will still work in the morning.

Then I remember where I am, and I get up.

I am forty-one days into a sixty-day ski journey to the South Pole, pulling a sledge that weighed ninety kilograms when I set off. I am not the first person to do this. I am not even the first person this season. But every one of us out here is following, in one way or another, in the tracks of the men who came first, more than a hundred years ago.

Before I left home, I read Captain Scott's journals again. At school I had thought of them as an adventure story. This time I could hardly get through them. The last entries, written in a tent eleven miles from food and fuel, are among the saddest things I know. What strikes me most is how calm they are. Scott and his companions knew that they were going to die, and he wrote about it almost as if he were describing the weather.

My expedition could not be more different, and I am honest enough to admit it. Every evening I send my position to a support team in Chile. If I break a leg, a plane can reach me within a day or two, weather permitting. My clothes are made of fabrics that did not exist in 1912, and my food is weighed to the gram so that I eat six thousand calories a day. I have a doctor at the end of a phone line. Scott had none of this. When things went wrong for him, nobody was coming.

And yet the ice does not care about any of that. Last week a storm kept me in my tent for two days, the wind roaring so loudly that I could not hear myself think. Two of my fingertips are numb and may stay that way. I have lost eight kilograms. On a bad day I cover twelve miles and feel as if I have run a marathon on a beach.

So why do it? People ask me that constantly, usually in the voice they would use to talk to a madwoman. The honest answer is that out here, life becomes very simple. You eat, you ski, you mend your kit, you sleep. And you notice things: the way the snow squeaks under your skis at minus forty, the rings of light that sometimes circle the sun, the silence, which is so complete that it feels like a sound in itself.

I also think that we need places like this. Antarctica has no native people and no cities, and an international treaty keeps it for peace and science. It reminds us how small we are. The scientists I met at the start of my journey told me how quickly some of its glaciers are melting, and I have come to see this trip as a chance to tell people about that, too.

If all goes well, I will reach the Pole in nineteen days' time. There will be no crowds and no brass band: just a striped pole ringed with flags, a research station and some very cold scientists. I will phone my mum. Then I will fly home, have a long hot bath, and start planning the next one.`];
const SRC_E6A = ['Text 1: from The People of the Abyss by Jack London, published in 1903 (abridged). London, an American writer, spent the summer of 1902 living among the poorest people in the East End of London so that he could write about their lives.', `“But you can’t do it, you know,” friends said, to whom I applied for assistance in the matter of sinking myself down into the East End of London. “You had better see the police for a guide,” they added, on second thought, painfully endeavouring to adjust themselves to the psychological processes of a madman who had come to them with better credentials than brains.

“But I don’t want to see the police,” I protested. “What I wish to do is to go down into the East End and see things for myself. I wish to know how those people are living there, and why they are living there, and what they are living for. In short, I am going to live there myself.”

“You don’t want to live down there!” everybody said, with disapprobation writ large upon their faces. “Why, it is said there are places where a man’s life isn’t worth tu’pence.”

“The very places I wish to see,” I broke in.

“But you can’t, you know,” was the unfailing rejoinder.

“Which is not what I came to see you about,” I answered brusquely, somewhat nettled by their incomprehension. “I am a stranger here, and I want you to tell me what you know of the East End, in order that I may have something to start on.”

“But we know nothing of the East End. It is over there, somewhere.” And they waved their hands vaguely in the direction where the sun on rare occasions may be seen to rise.

“Then I shall go to Cook’s,” I announced.

“Oh yes,” they said, with relief. “Cook’s will be sure to know.”

But O Cook, O Thomas Cook & Son, path-finders and trail-clearers, living sign-posts to all the world, and bestowers of first aid to bewildered travellers—unhesitatingly and instantly, with ease and celerity, could you send me to Darkest Africa or Innermost Thibet, but to the East End of London, barely a stone’s throw distant from Ludgate Circus, you know not the way!

“You can’t do it, you know,” said the human emporium of routes and fares at Cook’s Cheapside branch. “It is so—hem—so unusual.”

“Consult the police,” he concluded authoritatively, when I had persisted. “We are not accustomed to taking travellers to the East End; we receive no call to take them there, and we know nothing whatsoever about the place at all.”

“Never mind that,” I interposed, to save myself from being swept out of the office by his flood of negations. “Here’s something you can do for me. I wish you to understand in advance what I intend doing, so that in case of trouble you may be able to identify me.”

“Ah, I see! should you be murdered, we would be in position to identify the corpse.”

He said it so cheerfully and cold-bloodedly that on the instant I saw my stark and mutilated cadaver stretched upon a slab where cool waters trickle ceaselessly, and him I saw bending over and sadly and patiently identifying it as the body of the insane American who would see the East End.

[…]

I breathed a sigh of relief. Having burnt my ships behind me, I was now free to plunge into that human wilderness of which nobody seemed to know anything. But at once I encountered a new difficulty in the shape of my cabby, a grey-whiskered and eminently decorous personage who had imperturbably driven me for several hours about the “City.”

“Drive me down to the East End,” I ordered, taking my seat.

“Where, sir?” he demanded with frank surprise.

“To the East End, anywhere. Go on.”

The hansom pursued an aimless way for several minutes, then came to a puzzled stop. The aperture above my head was uncovered, and the cabman peered down perplexedly at me.

“I say,” he said, “wot plyce yer wanter go?”

“East End,” I repeated. “Nowhere in particular. Just drive me around anywhere.”

“But wot’s the haddress, sir?”

“See here!” I thundered. “Drive me down to the East End, and at once!”

It was evident that he did not understand, but he withdrew his head, and grumblingly started his horse.

Nowhere in the streets of London may one escape the sight of abject poverty, while five minutes’ walk from almost any point will bring one to a slum; but the region my hansom was now penetrating was one unending slum. The streets were filled with a new and different race of people, short of stature, and of wretched or beer-sodden appearance. We rolled along through miles of bricks and squalor, and from each cross street and alley flashed long vistas of bricks and misery. Here and there lurched a drunken man or woman, and the air was obscene with sounds of jangling and squabbling. At a market, tottery old men and women were searching in the garbage thrown in the mud for rotten potatoes, beans, and vegetables, while little children clustered like flies around a festering mass of fruit, thrusting their arms to the shoulders into the liquid corruption, and drawing forth morsels but partially decayed, which they devoured on the spot.

Not a hansom did I meet with in all my drive, while mine was like an apparition from another and better world, the way the children ran after it and alongside. And as far as I could see were the solid walls of brick, the slimy pavements, and the screaming streets; and for the first time in my life the fear of the crowd smote me. It was like the fear of the sea; and the miserable multitudes, street upon street, seemed so many waves of a vast and malodorous sea, lapping about me and threatening to well up and over me.

Glossary
Cook's: Thomas Cook & Son, a famous travel company
Ludgate Circus: a busy junction in the City of London
bobbies: police officers
vernacular: the everyday speech of a place
hansom: a two-wheeled cab pulled by a horse
malodorous: bad-smelling`];
const SRC_E6B = ['Text 2: an original 21st-century newspaper column written for this paper. The writer took part in a charity sleep-out in a city centre.', `I Slept Rough for One Night. Here Is What I Learned.

At ten o'clock last Friday, I unrolled a sheet of cardboard in the doorway of a closed-down bank, climbed into my sleeping bag and tried to get comfortable. I did not succeed. Along the street, sixty other people were doing the same. We were taking part in a sponsored sleep-out to raise money for a homelessness charity, and by the morning we had raised more than twelve thousand pounds. I had also learned how little I knew.

Let me be clear about what this was. It was not homelessness. I had a warm coat, a flask of soup and a fully charged phone. Volunteers with torches walked up and down all night to keep us safe. At seven in the morning I went home, had a shower and slept in my own bed until lunchtime. Nobody who really sleeps on the streets gets to do any of that.

Even so, one night was enough to change the way I see the city I have lived in for twenty years.

The first thing I noticed was the noise. I had imagined that the streets would be quiet after midnight. They are not. Taxis rattle past. Bins are emptied. At two o'clock a group of young men came out of a bar, laughing, and one of them kicked a can that clattered into the doorway beside my head. I did not sleep after that.

The second thing was the cold. It did not arrive all at once. It crept up through the cardboard and into my hips and shoulders, until by four o'clock I could not stop shaking. I kept thinking: what if it were raining? What if this were the fortieth night, and not the first?

But the thing I will remember longest happened just before dawn. A man stopped beside our doorway. He was perhaps fifty, with a neat grey beard and a rucksack that he carried as if it held everything he owned. As it turned out, it did. He looked at the row of us in our brand-new sleeping bags and smiled, not unkindly.

"First time?" he asked.

I admitted that it was.

"It gets easier," he said. "The first night's the worst."

His name was Mark. He had worked as a chef for twenty years, until his marriage ended and he lost his flat. He told me that the hardest thing about sleeping rough was not the cold or the noise, but the way people looked straight through him, as if he were part of the pavement. "After a while, you stop feeling like a person," he said. Then he wished us luck and walked off towards the station, and I realised that I had not even asked him whether he needed anything.

I am not telling you this so that you will think I am brave. I was not. I was cold and frightened for one night, and then it was over. I am telling you because most of us walk past someone like Mark every week, and most of us, most of the time, do not really see him.

So here is what I am asking. Next time you pass someone sitting in a doorway, look at them. Say good morning. If you can, buy them a coffee, or ask what they need. And if you have a little more to give, give it to the charities that help people off the streets for good. One night on the pavement taught me that the cold is bad. The loneliness is worse.`];
const SRC_MAC = ['Macbeth, Act 1 Scene 5. Lady Macbeth has just heard that King Duncan will stay at her castle tonight.', `LADY MACBETH
The raven himself is hoarse
That croaks the fatal entrance of Duncan
Under my battlements. Come, you spirits
That tend on mortal thoughts, unsex me here,
And fill me from the crown to the toe top-full
Of direst cruelty! Make thick my blood;
Stop up the access and passage to remorse,
That no compunctious visitings of nature
Shake my fell purpose, nor keep peace between
The effect and it! Come to my woman's breasts,
And take my milk for gall, you murdering ministers,
Wherever in your sightless substances
You wait on nature's mischief! Come, thick night,
And pall thee in the dunnest smoke of hell,
That my keen knife see not the wound it makes,
Nor heaven peep through the blanket of the dark,
To cry 'Hold, hold!'

(Check the wording against your own edition; editions differ slightly.)`];
const SRC_ACC = ['A Christmas Carol, Stave 1. The narrator introduces Scrooge.', `Oh! But he was a tight-fisted hand at the grindstone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster. The cold within him froze his old features, nipped his pointed nose, shrivelled his cheek, stiffened his gait; made his eyes red, his thin lips blue; and spoke out shrewdly in his grating voice. A frosty rime was on his head, and on his eyebrows, and his wiry chin. He carried his own low temperature always about with him; he iced his office in the dog-days; and didn't thaw it one degree at Christmas.`];
const SRC_SENN = ['The Destruction of Sennacherib, by Lord Byron (1815)', `The Assyrian came down like the wolf on the fold,
And his cohorts were gleaming in purple and gold;
And the sheen of their spears was like stars on the sea,
When the blue wave rolls nightly on deep Galilee.

Like the leaves of the forest when Summer is green,
That host with their banners at sunset were seen:
Like the leaves of the forest when Autumn hath blown,
That host on the morrow lay withered and strown.

For the Angel of Death spread his wings on the blast,
And breathed in the face of the foe as he passed;
And the eyes of the sleepers waxed deadly and chill,
And their hearts but once heaved, and for ever grew still!

And there lay the steed with his nostril all wide,
But through it there rolled not the breath of his pride;
And the foam of his gasping lay white on the turf,
And cold as the spray of the rock-beating surf.

And there lay the rider distorted and pale,
With the dew on his brow, and the rust on his mail:
And the tents were all silent, the banners alone,
The lances unlifted, the trumpet unblown.

And the widows of Ashur are loud in their wail,
And the idols are broke in the temple of Baal;
And the might of the Gentile, unsmote by the sword,
Hath melted like snow in the glance of the Lord!

(Check the punctuation against your anthology; printings differ slightly.)`];
const SRC_REM = ['Unseen poem 1: Remember, by Christina Rossetti (1862)', `Remember me when I am gone away,
Gone far away into the silent land;
When you can no more hold me by the hand,
Nor I half turn to go yet turning stay.
Remember me when no more day by day
You tell me of our future that you plann'd:
Only remember me; you understand
It will be late to counsel then or pray.
Yet if you should forget me for a while
And afterwards remember, do not grieve:
For if the darkness and corruption leave
A vestige of the thoughts that once I had,
Better by far you should forget and smile
Than that you should remember and be sad.`];
const SRC_S71 = ['Unseen poem 2: Sonnet 71, by William Shakespeare (1609)', `No longer mourn for me when I am dead
Than you shall hear the surly sullen bell
Give warning to the world that I am fled
From this vile world, with vilest worms to dwell:
Nay, if you read this line, remember not
The hand that writ it; for I love you so
That I in your sweet thoughts would be forgot
If thinking on me then should make you woe.
O, if, I say, you look upon this verse
When I perhaps compounded am with clay,
Do not so much as my poor name rehearse,
But let your love even with my life decay,
Lest the wise world should look into your moan
And mock you with me after I am gone.`];
const SRC_PEDAL = ['Case study: Pedal & Pour (fictional business)', `Tom and Aisha Mensah opened Pedal & Pour, a café and bike-repair shop, in a market town in 2021. They set it up as a partnership, investing £18,000 of their own savings and taking out a £12,000 bank loan. The café sells coffee, cakes and lunches; the workshop repairs bikes for local cyclists and for tourists who ride the nearby trails.

The business employs four part-time staff, mostly students on zero-hours contracts. Staff turnover is high: three baristas left last year, and Aisha spends many hours recruiting and training replacements.

Customer reviews praise the friendly service but complain about long queues at weekends. Tom is considering buying a second, larger coffee machine for £4,500, which would let them serve customers more quickly.

In 2025 the business had revenue of £156,000. Its fixed costs were £48,000 and its variable costs were £72,000.`];
const SRC_GLOW = ['Case study: Glow Skincare Ltd (fictional business)', `Priya Shah runs Glow Skincare Ltd, a private limited company that makes natural face creams. She sells online through her website and social media, and to two independent shops. Each jar sells for £15 and costs £5 to make. Fixed costs are £30,000 a year. Last year Glow sold 5,000 jars.

Most of Glow's customers are aged 18 to 30. Priya promotes the brand mainly on Instagram and TikTok and has paid influencers to review her creams.

A national supermarket chain has offered to stock Glow's creams in 300 stores, but it will only pay £8 per jar. Priya is worried about cash flow: the supermarket pays 60 days after delivery, but her suppliers expect to be paid within 30 days.`];

const lang = (lv, extra) => ({ lv, look: LOOK.lang.concat(extra || []) });
const reSet = (beliefs, mcq, two, contrast, five, twelve) => [
  [beliefs, mcq[0], [mcq[1]]],
  [beliefs, two[0], { any: two[1], max: 2 }],
  [beliefs, contrast[0], contrast[1]],
  [beliefs, five[0], five[1]],
  [beliefs, `"${twelve[0]}"\n\nEvaluate this statement. In your answer you should: refer to religious teaching; give developed arguments to support this statement; give developed arguments to support a different point of view; reach a justified conclusion.`, { lv: LV.re12, look: LOOK.re.concat(twelve[1]) }, { mins: 15 }]];

EXAMS.push(
  /* ---------------- English Language ---------------- */
  /* Edexcel 1EN0 layout (Runo's board, from 8 Dec 2026). Paper 1: 19th-century fiction, Q1 1 + Q2 2 + Q3 6 + Q4 15, then imaginative writing 40 (24 + 16).
     Paper 2: Text 1 (20th century) Q1 1 + Q2 2 + Q3 15; Text 2 (21st century) Q4 1 + Q5 2 + Q6 15; both texts Q7(a) 6 + Q7(b) 14; transactional writing 40. */
  { id: 'el1', g: 'English Language', subj: 'English Language', name: 'English Language practice paper 1 (fiction and imaginative writing)', mins: 105, src: { A: SRC_E1 }, qs: [
    ['Retrieval', 'From the first paragraph, identify a phrase which shows that the driver is unfriendly.', { any: ['"had not spoken a word since Hollinsby"', '"only lifted his whip towards the hills and grunted"'], max: 1 }, { src: 'A', mins: 2, n: '1' }],
    ['Retrieval', 'From the second paragraph, give two ways in which the writer shows that the weather is getting worse.', { any: ['The wind rose / came in long, low gusts', 'The gusts rocked the carriage', 'The lamps swung about', 'Rain followed', 'The rain became heavier', 'The rain rattled against the glass'], max: 2 }, { src: 'A', mins: 3, n: '2' }],
    ['Language and structure', 'In the third paragraph, beginning "Thornmere House appeared all at once", how does the writer use language and structure to make the house seem threatening? Support your views with reference to the text.',
      { lv: LV.e6, look: ['Language: the house "alone in a hollow", "blackened stone"', 'The single light compared to an eye that has "not yet decided whether to close again"', 'Structure: the house appears "all at once", then the focus narrows to one window', 'The short sentence "It did not look like a welcome."', 'Subject terms used accurately (simile, personification, short sentence)'] }, { src: 'A', mins: 10, n: '3' }],
    ['Evaluation', 'In this extract, there is an attempt to build tension. Evaluate how successfully this is achieved. Support your views with detailed reference to the text.',
      { lv: LV.e15, look: ['A clear judgement on how successful the writer is', 'The silent driver, then the driver leaving "without waiting to be paid"', 'The worsening storm and Mary trying to tell herself she is not afraid', 'The footsteps, then the one-line paragraphs at the end', 'The ending: a voice says her name, but the door stays shut', 'Precise quotes from across the whole extract'] }, { src: 'A', mins: 25, n: '4' }],
    ['Writing: content and organisation', 'Answer ONE question. Either: Write about a time when you, or someone you know, arrived somewhere new. Your response could be real or imagined. Or: Write a story with the title "The Light in the Window". (24 marks for content and organisation; the next part marks the same writing for technical accuracy.)', { lv: LV.w24, look: LOOK.writing }, { mins: 55, n: '5 or 6' }],
    ['Writing: technical accuracy', 'Mark the writing you did for the previous question for technical accuracy (spelling, punctuation, grammar and sentence forms).', { lv: LV.w16, look: LOOK.tech }, { same: true, n: '5 or 6' }]] },
  { id: 'el2', g: 'English Language', subj: 'English Language', name: 'English Language practice paper 2 (non-fiction and transactional writing)', mins: 120, src: { A: SRC_E2A, B: SRC_E2B }, qs: [
    ['Retrieval', 'From the first paragraph of Text 1, identify how many members of the club take part in the Boxing Day swim.', { any: ['About forty ("some forty men and women")'], max: 1 }, { src: 'A', mins: 1, n: '1' }],
    ['Retrieval', 'From the paragraph of Text 1 beginning "Let me describe the scene", give two details which show that the day is cold.', { any: ['The spectators are wrapped to the ears in scarves', "The band's fingers are blue", 'The beach and the sky are grey', 'People have spent the day beside the fire'], max: 2 }, { src: 'A', mins: 2, n: '2' }],
    ['Language and structure', 'Analyse how the writer of Text 1 uses language and structure to interest and engage readers. Support your views with detailed reference to the text.',
      { lv: LV.e15a, look: ['Humour: "I have merely taken leave of my overcoat"', 'The simile "like a blow from a shovel" and the shift to "a fierce, tingling warmth"', 'Direct address and the invitation at the end ("bring a towel")', 'Structure: the scene-setting, the plunge, the doctor, the tea, the question "Why do we do it?"', 'Short sentences and one-line paragraphs for effect', 'Effects on readers explained, with subject terms'] }, { src: 'A', mins: 15, n: '3' }],
    ['Retrieval', 'From the first paragraph of Text 2, identify one effect the cold water has on the writer\'s body.', { any: ['Their lungs snatch at the air', 'Their skin screams'], max: 1 }, { src: 'B', mins: 1, n: '4' }],
    ['Retrieval', 'From the paragraph of Text 2 beginning "It started by accident", give two ways the writer felt after the first swim.', { any: ['Wide awake', 'Ridiculously happy', 'Laughing at nothing', 'Like a different person'], max: 2 }, { src: 'B', mins: 2, n: '5' }],
    ['Evaluation', 'In Text 2, the writer tries to persuade readers that cold-water swimming is worth trying. Evaluate how successfully this is achieved. Support your views with detailed reference to the text.',
      { lv: LV.e15, look: ['A clear judgement on how persuasive the writer is', 'The vivid, honest opening ("Your lungs snatch at the air")', 'The personal story of a "difficult year" and the change it made', 'The balance: admitting it is "genuinely dangerous"', 'The contrast with screens and staying "wrapped up warm"', 'The short final line "And then I will smile."'] }, { src: 'B', mins: 15, n: '6' }],
    ['Synthesis', 'The two texts both describe swimming in the cold sea. What similarities are there between the experiences of the two writers? Use evidence from both texts to support your answer.',
      { lv: LV.s6, look: ['Both find the first moment shocking or painful', 'Both feel happy and alive afterwards', 'Both enjoy the company of other swimmers', 'Both go at a set time (eleven on Boxing Day; seven on Sundays)', 'Evidence from BOTH texts for each similarity'] }, { src: ['A', 'B'], mins: 7, n: '7(a)', qg: '7' }],
    ['Comparison', 'Compare how the writers of Text 1 and Text 2 present ideas and perspectives about swimming in the cold sea. Support your answer with detailed reference to the texts.',
      { lv: LV.c14, look: ['Compared ideas AND perspectives, not just content', 'Text 1: a cheerful, joking tradition watched by crowds; Text 2: a personal, healing escape from modern life', 'Different attitudes to danger: the doctor joke against "genuinely dangerous"', 'Compared methods: humour, direct address, short sentences', 'Considered how the time each was written shapes its view', 'Comparison words in every paragraph'] }, { src: ['A', 'B'], mins: 17, n: '7(b)', qg: '7' }],
    ['Writing: content and organisation', 'Answer ONE question. Either: "Young people today spend far too much time indoors." Write an article for a newspaper in which you give your views on this statement. Or: Write the text of a speech for a school assembly in which you persuade students to try a new and challenging activity. (24 marks for content and organisation; the next part marks the same writing for technical accuracy.)',
      { lv: LV.w24, look: ['Clear viewpoint from the first paragraph', 'Form features: a headline and subheadings for an article; a greeting and direct address for a speech', 'Persuasive devices: rhetorical questions, anecdote, statistics, direct address, groups of three', 'A counter-argument raised and then rebutted', 'Paragraphs linked with discourse markers', 'An ending that returns to the opening idea'] }, { mins: 45, n: '8 or 9' }],
    ['Writing: technical accuracy', 'Mark the writing you did for the previous question for technical accuracy.', { lv: LV.w16, look: LOOK.tech }, { same: true, n: '8 or 9' }]] },
  /* more 1EN0 papers (11 Dec 2026): the same layout as el1 and el2 on real extracts (SRC_E3, SRC_E5; Text 1 of SRC_E4A, SRC_E6A). PPP takes each paper in turn (plus.js PPP_SPEC englang rot) */
  { id: 'el3', g: 'English Language', subj: 'English Language', name: 'English Language practice paper 3: The Woman in White (fiction and imaginative writing)', mins: 105, src: { A: SRC_E3 }, qs: [
    ['Retrieval', 'From the first paragraph, identify a phrase which shows that the narrator is enjoying his walk.', { any: ['"enjoying the divine stillness of the scene"', '"admiring the soft alternations of light and shade"', '"this first and prettiest part of my night walk"'], max: 1 }, { src: 'A', mins: 2, n: '1' }],
    ['Retrieval', 'From the paragraph beginning "I looked attentively at her", give two things the narrator notices about the woman\'s appearance. You may use your own words or quotation from the text.', { any: ['A pale ("colourless"), young face', 'Thin ("meagre and sharp") cheeks and chin', 'Large, grave, "wistfully attentive" eyes', 'Nervous, uncertain lips', 'Light, pale brownish-yellow hair', 'Dressed all in white: bonnet, shawl and gown', 'Her clothes did not look expensive', 'A slight figure, rather tall', 'She held a small bag'], max: 2 }, { src: 'A', mins: 3, n: '2' }],
    ['Language and structure', 'In the three paragraphs from "I had now arrived at that particular point" to "as I faced her", how does the writer use language and structure to show the narrator\'s shock? Support your views with reference to the text.',
      { lv: LV.e6, look: ['The long, relaxed sentence ("idly wondering") is cut off by "when, in one moment"', 'Hyperbole: "every drop of blood in my body was brought to a stop"', 'The touch is "lightly and suddenly" and "from behind me": he cannot see who it is', 'The one-sentence paragraph "I turned on the instant", gripping his stick', 'Dashes and the repeated "there" hold back the subject, so the woman is revealed last', 'Ghostly details: "as if it had that moment sprung out of the earth", "dressed from head to foot in white"', 'Subject terms used accurately (hyperbole, simile, short paragraph, dashes)'] }, { src: 'A', mins: 10, n: '3' }],
    ['Evaluation', 'In this extract, there is an attempt to create a sense of mystery. Evaluate how successfully this is achieved. Support your views with detailed reference to the text.',
      { lv: LV.e15, look: ['A clear judgement on how successful the writer is', 'The calm opening on the heath ("divine stillness") makes the sudden touch more shocking', 'The lonely setting: a crossroads, "nearly one o\'clock", only moonlight to see by', 'The woman seems ghostly: an "apparition", all in white, with a "colourless" face', 'Her strange question about the road to London, and her "curiously still and mechanical" voice', 'The narrator cannot explain her ("I altogether failed to guess"): the road seemed "empty the instant before"', 'Her nervous denials ("I have done nothing wrong") raise questions the extract never answers', 'Precise quotes from across the whole extract'] }, { src: 'A', mins: 25, n: '4' }],
    ['Writing: content and organisation', 'Answer ONE question. Either: Write about a time when you, or someone you know, were out alone at night. Your response could be real or imagined. Or: Write a story with the title "The Stranger". (24 marks for content and organisation; the next part marks the same writing for technical accuracy.)', { lv: LV.w24, look: LOOK.writing }, { mins: 55, n: '5 or 6' }],
    ['Writing: technical accuracy', 'Mark the writing you did for the previous question for technical accuracy (spelling, punctuation, grammar and sentence forms).', { lv: LV.w16, look: LOOK.tech }, { same: true, n: '5 or 6' }]] },
  { id: 'el4', g: 'English Language', subj: 'English Language', name: 'English Language practice paper 4: Antarctic journeys (non-fiction and transactional writing)', mins: 120, src: { A: SRC_E4A, B: SRC_E4B }, qs: [
    ['Retrieval', 'From the first paragraph of Text 1, identify what Oates suggested the others should do with him.', { any: ['Leave him in his sleeping-bag'], max: 1 }, { src: 'A', mins: 1, n: '1' }],
    ['Retrieval', 'From the paragraph of Text 1 beginning "Should this be found", give two things the writer admires about Oates. You may use your own words or quotation from the text.', { any: ['His bravery ("He was a brave soul")', 'He suffered intense pain for weeks without complaining', 'He could still talk about other things to the very end', 'He would not give up hope', 'He met his death boldly, thinking of his regiment'], max: 2 }, { src: 'A', mins: 2, n: '2' }],
    ['Language and structure', 'Analyse how the writer of Text 1 uses language and structure to interest and engage readers. Support your views with detailed reference to the text.',
      { lv: LV.e15a, look: ['The diary form: dated entries that grow shorter as the men grow weaker', 'Plain statements of terrible events: "He went out into the blizzard and we have not seen him since."', 'Oates\'s understatement: "I am just going outside and may be some time."', 'Figures (miles, temperatures, days of food and fuel) work like a countdown', 'Dashes and missing words in the March 22 and 23 entry show exhaustion', 'Honest, human moments: "Like an ass I mixed a small spoonful of curry powder"', 'The ending: "It seems a pity", the signature, then the plea "For God\'s sake look after our people."'] }, { src: 'A', mins: 15, n: '3' }],
    ['Retrieval', 'From the first paragraph of Text 2, identify one thing the writer keeps in her sleeping bag overnight.', { any: ['Her socks', 'Her water bottle', 'The batteries for her satellite phone'], max: 1 }, { src: 'B', mins: 1, n: '4' }],
    ['Retrieval', 'From the paragraph of Text 2 beginning "And yet the ice does not care", give two ways the journey has affected the writer\'s body.', { any: ['Two of her fingertips are numb', 'She has lost eight kilograms', 'She is exhausted: twelve miles feels like a marathon on a beach'], max: 2 }, { src: 'B', mins: 2, n: '5' }],
    ['Evaluation', 'In Text 2, the writer tries to show readers what a journey to the South Pole is like today. Evaluate how successfully this is achieved. Support your views with detailed reference to the text.',
      { lv: LV.e15, look: ['A clear judgement on how successful the writer is', 'The vivid opening: minus thirty-eight, frost showering from the hood', 'Facts and figures: day 41 of 60, a ninety-kilogram sledge, six thousand calories a day', 'An honest comparison with Scott: "a plane can reach me" against "nobody was coming"', 'The dangers that remain: the two-day storm, numb fingertips', 'Sensory detail and wonder: snow that "squeaks", silence "like a sound in itself"', 'The light, human ending: phoning her mum, a hot bath, planning the next one'] }, { src: 'B', mins: 15, n: '6' }],
    ['Synthesis', 'The two texts are both about journeys in Antarctica. What similarities are there between the experiences of the two writers? Use evidence from both texts to support your answer.',
      { lv: LV.s6, look: ['Both face extreme cold: -40° in Text 1, minus forty in Text 2', 'Both are kept in their tents by storms ("a continuous gale"; "a storm kept me in my tent for two days")', 'Both are harmed by the cold: Scott\'s frostbitten foot; her numb fingertips', 'Both measure progress in miles and in days of food', 'Both think of people at home (Oates\'s "last thoughts were of his Mother"; "I will phone my mum")', 'Evidence from BOTH texts for each similarity'] }, { src: ['A', 'B'], mins: 7, n: '7(a)', qg: '7' }],
    ['Comparison', 'Compare how the writers of Text 1 and Text 2 present ideas and perspectives about facing danger. Support your answer with detailed reference to the texts.',
      { lv: LV.c14, look: ['Compared ideas AND perspectives, not just content', 'Text 1: danger met with duty and honour ("the act of a brave man and an English gentleman"); Text 2: danger chosen, managed and openly admitted', 'Text 1: no help can come; Text 2: a plane, a doctor and a support team', 'Tone: Scott\'s calm, factual record of death against her lively, hopeful, humorous voice', 'Purpose: Scott wants the facts "recorded"; she explains why she goes and warns about melting glaciers', 'How the time each was written shapes its view (1912 heroism and sacrifice; 21st-century safety and science)', 'Comparison words in every paragraph'] }, { src: ['A', 'B'], mins: 17, n: '7(b)', qg: '7' }],
    ['Writing: content and organisation', 'Answer ONE question. Either: "Exploring dangerous places is pointless now that satellites and robots can do it for us." Write an article for a newspaper in which you give your views on this statement. Or: Write a review of a book, film or TV programme about a real-life adventure, for a website for students your age. (24 marks for content and organisation; the next part marks the same writing for technical accuracy.)',
      { lv: LV.w24, look: ['Clear viewpoint from the first paragraph', 'Form features: a headline and subheadings for an article; for a review, a title, what it is about and a clear verdict', 'Persuasive devices: rhetorical questions, anecdote, facts, direct address, groups of three', 'A counter-argument raised and then answered', 'Paragraphs linked with discourse markers', 'An ending that returns to the opening idea, or a final recommendation'] }, { mins: 45, n: '8 or 9' }],
    ['Writing: technical accuracy', 'Mark the writing you did for the previous question for technical accuracy.', { lv: LV.w16, look: LOOK.tech }, { same: true, n: '8 or 9' }]] },
  { id: 'el5', g: 'English Language', subj: 'English Language', name: 'English Language practice paper 5: Jane Eyre (fiction and imaginative writing)', mins: 105, src: { A: SRC_E5 }, qs: [
    ['Retrieval', 'From the first paragraph, identify a phrase which shows that the weather is bad.', { any: ['"the rain still beating continuously on the staircase window"', '"the wind howling in the grove behind the hall"', '"the beclouded afternoon"'], max: 1 }, { src: 'A', mins: 2, n: '1' }],
    ['Retrieval', 'From the first paragraph, give two things that Jane knows about her uncle, Mr Reed. You may use your own words or quotation from the text.', { any: ['He was her mother\'s brother', 'He took her into his house when she was a baby with no parents', 'Before he died, he made Mrs Reed promise to bring her up as one of her own children', 'He is buried in the vault under the chancel of Gateshead Church'], max: 2 }, { src: 'A', mins: 3, n: '2' }],
    ['Language and structure', 'In the second paragraph, from "Shaking my hair from my eyes" to "shook the lock in desperate effort", how does the writer use language and structure to show Jane\'s fear? Support your views with reference to the text.',
      { lv: LV.e6, look: ['Jane tries to be brave ("tried to look boldly round"), then "at this moment" the light appears', 'A question and a firm "No" show her mind racing to explain it', 'Verbs give the light a life of its own: it "stirred", "glided", "quivered over my head"', 'The older narrator\'s calm explanation (a lantern) against the child\'s terror ("a herald of some coming vision from another world")', 'Short clauses separated by semicolons speed up as panic builds: "My heart beat thick, my head grew hot"', 'The climax, "endurance broke down; I rushed to the door"; subject terms used accurately'] }, { src: 'A', mins: 10, n: '3' }],
    ['Evaluation', 'In this extract, there is an attempt to create a sense of fear. Evaluate how successfully this is achieved. Support your views with detailed reference to the text.',
      { lv: LV.e15, look: ['A clear judgement on how successful the writer is', 'The setting: daylight fading, rain "beating continuously", wind "howling", Jane "cold as a stone"', 'Her dark thoughts: "was I fit to die?" and the vault where Mr Reed lies buried', 'The idea of Mr Reed\'s spirit returning "to punish the perjured and avenge the oppressed"', 'The "white bed", the "overshadowed walls" and the "dimly gleaming mirror"', 'The moving light and the panic, then the sudden rescue and the questions that end the extract', 'The older narrator explains what the child could not ("in all likelihood, a gleam from a lantern")', 'Precise quotes from across the whole extract'] }, { src: 'A', mins: 25, n: '4' }],
    ['Writing: content and organisation', 'Answer ONE question. Either: Write about a time when you, or someone you know, felt that you had been treated unfairly. Your response could be real or imagined. Or: Write a story with the title "Locked In". (24 marks for content and organisation; the next part marks the same writing for technical accuracy.)', { lv: LV.w24, look: LOOK.writing }, { mins: 55, n: '5 or 6' }],
    ['Writing: technical accuracy', 'Mark the writing you did for the previous question for technical accuracy (spelling, punctuation, grammar and sentence forms).', { lv: LV.w16, look: LOOK.tech }, { same: true, n: '5 or 6' }]] },
  { id: 'el6', g: 'English Language', subj: 'English Language', name: 'English Language practice paper 6: City streets (non-fiction and transactional writing)', mins: 120, src: { A: SRC_E6A, B: SRC_E6B }, qs: [
    ['Retrieval', 'From the first paragraph of Text 1, identify who the writer\'s friends tell him to see.', { any: ['The police ("You had better see the police for a guide")'], max: 1 }, { src: 'A', mins: 1, n: '1' }],
    ['Retrieval', 'From the paragraph of Text 1 beginning "Nowhere in the streets of London", give two things the writer sees in the East End. You may use your own words or quotation from the text.', { any: ['Miles of brick streets and alleys ("miles of bricks and squalor")', 'Drunken men and women', 'Old men and women searching the rubbish for rotten vegetables', 'Children eating rotting fruit at a market', 'Short people who look "wretched or beer-sodden"'], max: 2 }, { src: 'A', mins: 2, n: '2' }],
    ['Language and structure', 'Analyse how the writer of Text 1 uses language and structure to interest and engage readers. Support your views with detailed reference to the text.',
      { lv: LV.e15a, look: ['Humour: the repeated "you can\'t do it, you know" and everyone\'s horror at his plan', 'The mock-heroic "O Cook, O Thomas Cook & Son": they can send him to "Darkest Africa" but not to the East End, "barely a stone\'s throw" away', 'Dark comedy: the clerk would "identify the corpse"; the imagined "mutilated cadaver"', 'Dialogue and dialect: the cabman\'s "wot plyce yer wanter go?"', 'Structure: comic scenes with officials, then a sudden shift to the shocking slum', 'Vivid imagery: children "like flies", the crowd like "a vast and malodorous sea"', 'Effects on readers explained, with subject terms'] }, { src: 'A', mins: 15, n: '3' }],
    ['Retrieval', 'From the first paragraph of Text 2, identify where the writer slept.', { any: ['In the doorway of a closed-down bank'], max: 1 }, { src: 'B', mins: 1, n: '4' }],
    ['Retrieval', 'From the two paragraphs of Text 2 beginning "The first thing I noticed" and "The second thing", give two things the writer found hard about the night.', { any: ['The noise of taxis and bins', 'A kicked can clattered into the doorway beside her head', 'She could not sleep', 'The cold crept up through the cardboard', 'By four o\'clock she could not stop shaking'], max: 2 }, { src: 'B', mins: 2, n: '5' }],
    ['Evaluation', 'In Text 2, the writer tries to make readers think differently about people who sleep on the streets. Evaluate how successfully this is achieved. Support your views with detailed reference to the text.',
      { lv: LV.e15, look: ['A clear judgement on how successful the writer is', 'Honesty: the sleep-out "was not homelessness" (a coat, soup, volunteers, a bed to go home to)', 'Sensory detail of the noise and the cold makes the night real', 'A rhetorical question: "What if this were the fortieth night, and not the first?"', 'The story of Mark, a named man with a past ("a chef for twenty years")', 'Mark\'s words: people "looked straight through him"; "you stop feeling like a person"', 'Direct address, simple things readers can do, and the short final line "The loneliness is worse."'] }, { src: 'B', mins: 15, n: '6' }],
    ['Synthesis', 'Both writers go to see for themselves how the poorest people in a city live. What similarities are there between the experiences of the two writers? Use evidence from both texts to support your answer.',
      { lv: LV.s6, look: ['Both choose to see it for themselves, not just read about it', 'Both find that comfortable people look away: friends who "know nothing of the East End"; passers-by who "do not really see him"', 'Both feel afraid (the "fear of the crowd"; "cold and frightened")', 'Both notice the noise of the streets ("jangling and squabbling"; taxis and bins)', 'Both are outsiders: his cab is "like an apparition from another and better world"; she goes home to her own bed', 'Evidence from BOTH texts for each similarity'] }, { src: ['A', 'B'], mins: 7, n: '7(a)', qg: '7' }],
    ['Comparison', 'Compare how the writers of Text 1 and Text 2 present ideas and perspectives about poverty in cities. Support your answer with detailed reference to the texts.',
      { lv: LV.c14, look: ['Compared ideas AND perspectives, not just content', 'Text 1 sees the poor as a crowd ("miserable multitudes", "a new and different race of people"); Text 2 shows one man with a name and a past', 'Text 1: shock and disgust at the "squalor"; Text 2: sympathy, and a call to act', 'Methods: comedy and vivid imagery in Text 1; an honest personal story and direct address in Text 2', 'Purpose: London reports what he found; she asks readers to change what they do', 'How the time each was written shapes its view (an outsider exploring "the abyss" in 1902; a 21st-century focus on dignity and help)', 'Comparison words in every paragraph'] }, { src: ['A', 'B'], mins: 17, n: '7(b)', qg: '7' }],
    ['Writing: content and organisation', 'Answer ONE question. Either: "Everyone has a duty to help people in their community who are struggling." Write an article for a local newspaper in which you give your views on this statement. Or: Your school is holding a fundraising week for a local charity. Write the text of a talk for Year 9 students in which you persuade them to get involved. (24 marks for content and organisation; the next part marks the same writing for technical accuracy.)',
      { lv: LV.w24, look: ['Clear viewpoint from the first paragraph', 'Form features: a headline and subheadings for an article; a greeting, direct address and a clear call to action for a talk', 'Persuasive devices: rhetorical questions, anecdote, facts, direct address, groups of three', 'A counter-argument raised and then answered', 'Paragraphs linked with discourse markers', 'An ending that returns to the opening idea'] }, { mins: 45, n: '8 or 9' }],
    ['Writing: technical accuracy', 'Mark the writing you did for the previous question for technical accuracy.', { lv: LV.w16, look: LOOK.tech }, { same: true, n: '8 or 9' }]] },

  /* ---------------- English Literature ---------------- */
  /* Edexcel 1ET0 layout (Runo's board, from 8 Dec 2026). Paper 1: Shakespeare, an extract question (a) and a whole-play question (b), 20 marks each;
     then the post-1914 text, one essay of 32 marks plus 8 for SPaG. Paper 2: the 19th-century novel as (a) + (b); then poetry: the anthology
     comparison (named poem printed) and the unseen comparison, 20 marks each. */
  { id: 'lit1', g: 'English Literature', subj: 'English Literature', name: 'English Literature practice paper 1 (Macbeth and Journey\'s End)', mins: 105, src: { M: SRC_MAC }, qs: [
    ['Macbeth', 'Explore how Shakespeare presents Lady Macbeth as a powerful woman in this extract. Refer closely to the language and structure of the extract in your answer.', { lv: LV.lit20a, look: LOOK.ext.concat(['The commands and imperatives ("Come, you spirits", "unsex me here")', 'Dark imagery of night, smoke and hell']) }, { src: 'M', mins: 25, pair: 'm1', n: '1(a)' }],
    ['Macbeth', 'In this extract, Lady Macbeth calls on dark powers to help her. Explain the importance of power elsewhere in the play. In your answer you must consider how power is shown and why it is important, and refer to the context of the play.', { lv: LV.lit20b, look: LOOK.whole.concat(['Macbeth\'s ambition for the crown and how he keeps it', 'Context: the Divine Right of Kings, King James I, the Gunpowder Plot']) }, { mins: 30, pairOf: 'm1', n: '1(b)' }],
    ['Journey\'s End', 'Explore how Sherriff presents the effects of the war on Stanhope in Journey\'s End. You must refer to the context of the play in your answer. (Use quotes from your own copy, checked word for word.)', { lv: LV.lit32, look: LOOK.whole.concat(['Used stage directions as well as dialogue', 'Context: Sherriff\'s own war service, shell shock, life in the trenches', 'Compared Stanhope with Raleigh, Osborne or Hibbert']) }, { mins: 45, n: '2' }],
    ['Spelling, punctuation and grammar', 'Mark your Journey\'s End essay for spelling, punctuation and grammar (8 marks).', { lv: LV.spag8, look: LOOK.spag }, { same: true, n: '2' }]] },
  { id: 'lit2', g: 'English Literature', subj: 'English Literature', name: 'English Literature practice paper 2 (A Christmas Carol and poetry)', mins: 135, src: { C: SRC_ACC, B: SRC_SENN, R: SRC_REM, S: SRC_S71 }, qs: [
    ['A Christmas Carol', 'Explore how Dickens presents Scrooge as cold and isolated in this extract. Refer closely to the language and structure of the extract in your answer.', { lv: LV.lit20a, look: LOOK.ext.concat(['The list of adjectives ("squeezing, wrenching, grasping…")', 'Cold and weather imagery ("solitary as an oyster", "frosty rime")']) }, { src: 'C', mins: 25, pair: 'c1', n: '1(a)' }],
    ['A Christmas Carol', 'In this extract, Scrooge is shown to be cut off from other people. Explain how Scrooge\'s relationships with others change elsewhere in the novel. In your answer you must consider how they change and why this is important.', { lv: LV.lit20n, look: LOOK.wholeN.concat(['Fred, Bob Cratchit, Belle and the charity collectors', 'Explained what Dickens wants readers to learn from the change', 'Tracked the change by Stave 5']) }, { mins: 30, pairOf: 'c1', n: '1(b)' }],
    ['Conflict poetry', 'Re-read "The Destruction of Sennacherib". Choose one other poem from the Conflict anthology. Compare how power is presented in "The Destruction of Sennacherib" and your chosen poem. In your answer, consider the poetic devices, language, form and structure, and the context of each poem.', { lv: LV.poem20, look: LOOK.anth.concat(['A strong second poem (e.g. Exposure, The Charge of the Light Brigade, Cousin Kate)', 'Byron\'s similes (wolf on the fold, leaves of the forest) and galloping rhythm', 'Context: the Bible story in 2 Kings; Byron\'s poem of 1815']) }, { src: 'B', mins: 35, n: '2' }],
    ['Unseen poetry', 'Compare the ways the poets present the speakers\' feelings about being remembered after death in "Remember" and "Sonnet 71". In your answer, compare the ideas in the poems and the poets\' use of language, form and structure. Use evidence from both poems.', { lv: LV.unseen20, look: LOOK.unseen.concat(['Both sonnets: Rossetti\'s turn at "Yet", Shakespeare\'s final couplet', 'Imperatives in both ("Remember me", "No longer mourn")']) }, { src: ['R', 'S'], mins: 45, n: '3' }]] },

  /* ---------------- Geography ---------------- */
  { id: 'g1', g: 'Geography', subj: 'Geography', name: 'Geography practice paper 1 (physical environment)', mins: 50, qs: [
    ['Natural hazards', 'Define the term "natural hazard".', ['A natural event that threatens (or causes) loss of life or damage to property']],
    ['Natural hazards', 'Give two reasons why people continue to live in areas at risk from tectonic hazards.', { any: ['Fertile soils from volcanic ash, good for farming', 'Jobs, e.g. tourism, mining or geothermal energy', 'Family and friends live there / they have always lived there', 'They cannot afford to move', 'They trust monitoring, prediction and protection'], max: 2 }],
    ['Natural hazards', 'Explain how plate movement at a destructive plate margin can cause earthquakes.', ['An oceanic plate moves towards a continental plate', 'The denser oceanic plate is subducted beneath the continental plate', 'Friction makes the plates stick, so pressure builds up', 'The pressure is released suddenly, sending out shock (seismic) waves']],
    ['Natural hazards', 'Describe the global distribution of tropical storms.', { any: ['Between about 5° and 30° north and south of the equator', 'Over warm oceans (at least 27 °C)', 'Named areas, e.g. Caribbean, Gulf of Mexico, south-east Asia, northern Australia'], max: 2 }],
    ['Natural hazards', 'Using named examples, evaluate how far the effects of a tectonic hazard depend on the level of development of the country it happens in.', { lv: LV.geo9, look: ['Named real examples (e.g. Chile 2010 and Nepal 2015)', 'Facts and figures: deaths, costs, places', 'Primary AND secondary effects', 'Linked effects to wealth: building quality, emergency services, preparation', 'Considered other factors: magnitude, depth, time of day, population density', 'A clear judgement ("to a large extent, because…")'] }, { mins: 12 }],
    ['Weather and climate', 'Give two pieces of evidence for climate change.', { any: ['Global temperatures have risen since the early 1900s', 'Ice sheets, glaciers and Arctic sea ice are shrinking', 'Sea levels have risen', 'Ice cores, tree rings or historical records', 'Seasonal changes, e.g. earlier flowering or migration'], max: 2 }],
    ['Weather and climate', 'Explain two ways the causes of climate change can be reduced (mitigation).', ['Way 1 named: e.g. renewable energy, carbon capture, planting trees, international agreements', 'Way 1 explained: how it cuts or removes carbon dioxide', 'Way 2 named (a different way)', 'Way 2 explained']],
    ['The living world', 'Describe one way that plants are adapted to the tropical rainforest.', ['Named adaptation, e.g. drip-tip leaves, buttress roots, lianas, thin bark', 'How it helps, e.g. drip tips shed heavy rain to stop rot; buttress roots support tall trees in shallow soil']],
    ['The living world', 'Explain why deforestation in tropical rainforests can lead to soil erosion.', ['Trees are removed, so there are no roots to hold the soil or canopy to intercept rain', 'Heavy rainfall washes the exposed soil away']],
    ['The living world', 'Using a named example, explain the causes of deforestation in a tropical rainforest.', { lv: LV.geo6, look: ['Named example (e.g. the Amazon or Malaysia)', 'Several causes: logging, cattle ranching, farming, mining, roads, energy (HEP), population pressure', 'Each cause explained, not just listed', 'Specific facts or figures from the example'] }, { mins: 8 }],
    ['Coasts and rivers', 'Explain how longshore drift moves sediment along a coast.', ['The prevailing wind makes waves approach the beach at an angle', 'The swash carries sediment up the beach at that angle', 'The backwash carries it straight back down (gravity)', 'This zig-zag moves sediment along the coast']],
    ['Coasts and rivers', 'Give one advantage and one disadvantage of using a sea wall to protect a coast.', ['Advantage: stops erosion / protects buildings / can act as a promenade', 'Disadvantage: expensive / unattractive / reflected waves can erode its base']],
    ['Coasts and rivers', 'Explain how a waterfall is formed.', { lv: LV.geo6, look: ['A band of hard rock lies over softer rock', 'The soft rock erodes faster (hydraulic action, abrasion), making a step', 'A plunge pool forms beneath', 'An overhang of hard rock develops and collapses', 'The waterfall retreats upstream, leaving a gorge', 'Correct terms in a logical sequence'] }, { mins: 8 }]] },
  { id: 'g2', g: 'Geography', subj: 'Geography', name: 'Geography practice paper 2 (human environment)', mins: 45, qs: [
    ['Urban issues', 'Define the term "urbanisation".', ['An increase in the percentage of people living in towns and cities']],
    ['Urban issues', 'Give two push factors that cause rural–urban migration in lower-income countries.', { any: ['Lack of jobs or low pay in farming', 'Poor services: schools, healthcare, clean water', 'Natural disasters, drought or crop failure', 'Conflict or war'], max: 2 }],
    ['Urban issues', 'Explain two challenges caused by rapid urban growth in a lower-income or newly emerging country.', ['Challenge 1, e.g. squatter settlements, traffic, waste, pollution, informal jobs', 'Developed, e.g. homes without clean water or sanitation spread disease', 'Challenge 2 (a different challenge)', 'Developed']],
    ['Urban issues', 'Using a named UK city, explain how urban regeneration has improved the city.', { lv: LV.geo6, look: ['Named UK city (e.g. Bristol, Liverpool, London)', 'A named regeneration project or area', 'Social improvements', 'Economic improvements (jobs, investment)', 'Environmental improvements', 'Specific place names and facts'] }, { mins: 8 }],
    ['Changing economic world', 'Name one measure of development.', { any: ['GNI per head, birth rate, death rate, infant mortality, life expectancy, literacy rate, HDI, people per doctor, access to safe water'], max: 1 }],
    ['Changing economic world', 'Explain two physical causes of uneven development.', ['Cause 1, e.g. landlocked, extreme climate, natural hazards, few raw materials', 'Developed: how it holds development back', 'Cause 2 (a different cause)', 'Developed']],
    ['Changing economic world', 'Describe one strategy used to reduce the development gap.', ['Named strategy: aid, fair trade, debt relief, microfinance, tourism, investment, intermediate technology', 'How it helps close the gap']],
    ['Changing economic world', 'Evaluate the advantages and disadvantages of transnational corporations (TNCs) for a lower-income or newly emerging country, such as Nigeria.', { lv: LV.geo9, look: ['Named country and TNC (e.g. Shell or Unilever in Nigeria)', 'Advantages: jobs, skills, investment, infrastructure, tax', 'Disadvantages: low wages, profits leave the country, pollution such as oil spills', 'Specific facts or examples', 'Weighed advantages against disadvantages', 'A clear judgement'] }, { mins: 12 }],
    ['Resource management', 'Give two reasons why demand for water in the UK is increasing.', { any: ['A growing population', 'More water-using appliances (showers, dishwashers, washing machines)', 'Demand from industry and farming', 'Lifestyle changes'], max: 2 }],
    ['Resource management', 'Explain why water is transferred from one part of the UK to another.', ['The north and west have more rain and fewer people (water surplus)', 'The south and east have more people and less rain (water deficit)', 'So water is moved from areas of surplus to areas of deficit', 'Example or method, e.g. reservoirs, pipelines or rivers (such as Kielder Water)']],
    ['Resource management', 'Explain how the UK\'s energy mix has changed.', { any: ['Much less coal is used; coal power stations have closed', 'More renewable energy, especially wind and solar', 'Gas is a major source of energy', 'Reason: to cut carbon emissions and meet climate targets', 'Reason: North Sea oil and gas are running down, so more energy is imported'], max: 4 }]] },

  { id: 'g3', g: 'Geography', subj: 'Geography', name: 'Geography extra practice (physical environment)', mins: 40, qs: [
    ['Natural hazards', 'Explain why tropical storms lose strength when they move over land.', ['They are cut off from their energy source: warm, moist air over the ocean', 'Friction with the land slows the winds down']],
    ['Natural hazards', 'Explain how monitoring and prediction can reduce the effects of a volcanic eruption.', ['Monitoring named, e.g. seismometers, tiltmeters, gas sampling, satellite images', 'Changes are detected, so scientists can predict an eruption', 'People can be evacuated in time and emergency services prepared', 'So fewer people are killed or injured']],
    ['Weather and climate', 'Explain how one natural factor may have caused climate change in the past.', ['Named factor: orbital changes (Milankovitch cycles), changes in solar output (sunspots) or volcanic eruptions', 'How it changes the energy reaching the Earth, e.g. volcanic ash blocks sunlight, so the Earth cools']],
    ['Weather and climate', 'Describe one way an extreme weather event in the UK has affected people.', ['Named event, e.g. the 2018 "Beast from the East", the 2015 Storm Desmond floods, the 2022 heatwave', 'Effect described, e.g. homes flooded, schools closed, transport cancelled, deaths']],
    ['The living world', 'Define the term "ecosystem".', ['A community of plants and animals that interact with each other and with the non-living environment (climate, soil, water)']],
    ['The living world', 'Describe the global distribution of tropical rainforests.', { any: ['Near the equator, between the Tropics of Cancer and Capricorn', 'Named areas: the Amazon (South America), the Congo basin (central Africa), south-east Asia (e.g. Indonesia, Malaysia)', 'In low-latitude areas with high rainfall all year'], max: 2 }],
    ['The living world', 'Explain how a change to one part of a small-scale ecosystem can affect other parts.', ['A named change, e.g. fertiliser runoff into a pond, or a predator being removed', 'The first effect, e.g. algae grow fast / prey numbers rise', 'A knock-on effect on other parts, e.g. oxygen falls so fish die / plants are overgrazed']],
    ['The living world', 'Explain two ways animals are adapted to the hot desert environment.', ['Adaptation 1 named, e.g. camels store fat in their humps; fennec foxes have large ears', 'Explained: how it helps survive heat or lack of water', 'Adaptation 2 named, e.g. many animals are nocturnal or live in burrows', 'Explained: avoids the hottest part of the day']],
    ['The living world', '"Sustainable management is the best way to protect tropical rainforests." Using a named example, do you agree?', { lv: LV.geo9, look: ['Named example (e.g. Malaysia or the Amazon)', 'Strategies: selective logging, replanting, ecotourism, conservation, education, international agreements, debt reduction', 'How each protects the forest and people\'s livelihoods', 'Limits: enforcement, cost, illegal logging, need for income', 'A clear, justified judgement'] }, { mins: 12 }],
    ['Coasts and rivers', 'Name one process of coastal erosion.', { any: ['Hydraulic power (hydraulic action)', 'Abrasion', 'Attrition', 'Solution (corrosion)'], max: 1 }],
    ['Coasts and rivers', 'Explain how a spit is formed.', ['Longshore drift moves sediment along the coast', 'Where the coastline changes direction, sediment is deposited in the sheltered water', 'The deposits build up and extend out into the sea', 'Changing wind or wave direction curves the end (a recurved end); a salt marsh can form behind it']],
    ['Coasts and rivers', 'Explain the formation of a wave-cut platform.', ['Destructive waves attack the base of a cliff between high and low tide', 'Hydraulic power and abrasion cut a wave-cut notch', 'The notch grows until the cliff above collapses', 'The cliff retreats, leaving a flat rocky wave-cut platform']],
    ['Coasts and rivers', 'Explain how an ox-bow lake is formed.', { lv: LV.geo6, look: ['Erosion on the outside of bends (fastest flow) and deposition on the inside (slowest flow)', 'The neck of the meander narrows as the outside bends erode towards each other', 'During a flood the river cuts through the neck', 'The river takes the shorter, straighter course', 'Deposition seals off the old meander, leaving an ox-bow lake', 'Correct terms in a logical order'] }, { mins: 8 }],
    ['Coasts and rivers', 'Give two physical factors that increase the risk of flooding.', { any: ['Heavy or prolonged rainfall', 'Steep slopes', 'Impermeable rock (e.g. clay) or saturated or frozen ground', 'Snowmelt', 'Little vegetation to intercept rain'], max: 2 }],
    ['Coasts and rivers', 'Explain one advantage and one disadvantage of using a dam or reservoir to manage flooding.', ['Advantage named, e.g. stores flood water and releases it slowly', 'Advantage developed, e.g. so homes and farmland downstream are protected', 'Disadvantage named, e.g. very expensive, floods valleys, traps sediment', 'Disadvantage developed, e.g. people and habitats are lost when the reservoir floods the land']]] },
  { id: 'g4', g: 'Geography', subj: 'Geography', name: 'Geography extra practice (human environment)', mins: 40, qs: [
    ['Urban issues', 'Give two pull factors that attract people to cities in lower-income countries.', { any: ['More jobs and better pay', 'Better schools and healthcare', 'Access to clean water and electricity', 'Family or friends already there', 'The hope of a better quality of life'], max: 2 }],
    ['Urban issues', 'Explain one feature of a sustainable city.', ['Feature named, e.g. renewable energy, water conservation, recycling, green spaces, good public transport', 'Explained: how it reduces harm to the environment or helps meet future needs']],
    ['Urban issues', 'Describe one transport strategy used to reduce traffic congestion in a UK city.', ['Named strategy, e.g. congestion charge, park and ride, cycle lanes, trams, bus lanes', 'How it reduces traffic, e.g. a charge discourages driving into the centre']],
    ['Urban issues', 'Using a named example, explain how urban planning has improved quality of life for the urban poor in a lower-income or newly emerging country.', { lv: LV.geo6, look: ['Named city and scheme (e.g. Favela Bairro in Rio de Janeiro)', 'What it provided: housing, water, sewers, roads, schools, healthcare, jobs training', 'How each improved quality of life', 'Facts or figures from the example', 'Limits or problems noted'] }, { mins: 8 }],
    ['Changing economic world', 'Describe the Demographic Transition Model.', { any: ['It shows how birth and death rates change as a country develops', 'Stage 1: high birth and death rates, so a small, steady population', 'Stages 2 and 3: the death rate falls first, so the population grows fast', 'Stages 4 and 5: low birth and death rates, so the population is steady or falling'], max: 3 }],
    ['Changing economic world', 'Explain how the UK economy has moved towards the tertiary and quaternary sectors.', ['Deindustrialisation: manufacturing declined (globalisation, cheaper labour abroad)', 'Growth of services: retail, finance, tourism (tertiary)', 'Growth of research, IT and science (quaternary)', 'Developed with an example, e.g. Cambridge Science Park or the City of London']],
    ['Changing economic world', 'Give two ways tourism can help reduce the development gap.', { any: ['Creates jobs and income for local people', 'Brings in foreign currency and raises GDP', 'Pays for infrastructure, e.g. roads, airports, water', 'Multiplier effect: local businesses grow'], max: 2 }],
    ['Changing economic world', 'Explain one environmental impact of economic development in a newly emerging country, such as Nigeria.', ['Impact named, e.g. oil spills, gas flaring, deforestation, water or air pollution', 'Developed: the effect on people or ecosystems, e.g. oil spills in the Niger Delta damage fishing and farming']],
    ['Resource management', 'Give two reasons why the UK imports more food than it used to.', { any: ['Demand for seasonal food all year round', 'Demand for foods that cannot grow in the UK climate', 'It is cheaper to grow food abroad', 'Less land and fewer people farm in the UK'], max: 2 }],
    ['Resource management', 'Describe one way water can be managed sustainably.', ['Named way, e.g. water meters, dual-flush toilets, recycling grey water, protecting groundwater', 'Described: how it saves water or protects supplies for the future']],
    ['Resource management', 'Explain one reason why global demand for food is increasing.', ['Reason, e.g. the world population is growing, or people are getting wealthier', 'Developed, e.g. wealthier people eat more meat, which needs more land and crops']],
    ['Resource management', '"The UK should get all its energy from renewable sources." Do you agree? Explain your answer.', { lv: LV.geo9, look: ['Renewables named (wind, solar, tidal, HEP) and their advantages: low carbon, will not run out', 'Problems: cost, unreliable supply (wind and sun vary), visual impact, location', 'Other sources weighed: gas, nuclear, fracking, and their trade-offs', 'UK facts or examples', 'A clear, justified judgement'] }, { mins: 12 }]] },

  /* ---------------- Business ---------------- */
  { id: 'bs1', g: 'Business', subj: 'Business', name: 'Business practice paper 1 (Pedal & Pour)', mins: 45, src: { P: SRC_PEDAL }, qs: [
    ['Business in the real world', 'Which one of the following is a fixed cost for Pedal & Pour?\nA  Coffee beans\nB  Rent\nC  Cake ingredients\nD  Bike parts', ['B: Rent'], { src: 'P' }],
    ['Business in the real world', 'Identify two features of a partnership.', { any: ['Owned by 2 to 20 people', 'Usually unlimited liability', 'Partners share profits, decisions and the workload', 'Not a separate legal entity', 'May have a deed of partnership'], max: 2 }],
    ['Business in the real world', 'Explain one disadvantage to Tom and Aisha of running Pedal & Pour as a partnership.', ['Disadvantage, e.g. unlimited liability or disagreements between partners', 'Applied, e.g. if the business could not repay its £12,000 loan, they could lose personal possessions'], { src: 'P' }],
    ['Finance', 'Calculate Pedal & Pour\'s profit in 2025. Show your workings.', ['£156,000 − (£48,000 + £72,000)', '£36,000'], { src: 'P' }],
    ['Human resources', 'Explain one reason why high staff turnover is a problem for Pedal & Pour.', ['Reason, e.g. recruitment and training costs time and money', 'Applied, e.g. Aisha spends hours training new baristas instead of running the business, and new staff are slower at busy weekends'], { src: 'P' }],
    ['Human resources', 'Give two methods Pedal & Pour could use to motivate its staff.', { any: ['Financial: bonus, pay rise, commission, staff discount', 'Non-financial: training, praise, more responsibility, job rotation, team events', 'Offering contracts with guaranteed hours'], max: 2 }],
    ['Human resources', 'Analyse the impact on Pedal & Pour of employing staff on zero-hours contracts.', { lv: LV.bus6, look: ['Benefit: flexible; only pay staff when it is busy (weekends)', 'Drawback: staff feel insecure, are less motivated and leave (high turnover)', 'Chains of reasoning ("this means… which leads to…")', 'Applied to Pedal & Pour throughout (café, weekends, students)'] }, { src: 'P', mins: 8 }],
    ['Business operations', 'Explain one benefit to Pedal & Pour of providing good customer service.', ['Benefit, e.g. repeat customers, good reviews, word of mouth, can charge more', 'Applied, e.g. reviews already praise the friendly service, which attracts tourists'], { src: 'P' }],
    ['Business operations', 'Tom is deciding whether to buy a second coffee machine for £4,500. Should he buy it? Justify your answer.', { lv: LV.bus9, look: ['Used evidence from the case: weekend queues, £36,000 profit, £4,500 cost', 'For: faster service, more customers served, higher revenue', 'Against: cost, may need more staff, quiet weekdays', 'Chains of reasoning', 'A clear decision with a justification ("it depends on…")'] }, { src: 'P', mins: 12 }],
    ['Influences on business', 'Explain one way an increase in interest rates could affect Pedal & Pour.', ['Effect, e.g. higher repayments on the £12,000 bank loan, or customers have less to spend', 'Developed: lower profit, or less money to invest in the new coffee machine'], { src: 'P' }],
    ['Influences on business', 'Give two ways a business like Pedal & Pour could be more environmentally friendly.', { any: ['Reduce waste or recycle', 'Reusable cups or less packaging', 'Renewable energy', 'Local or sustainable suppliers'], max: 2 }]] },
  { id: 'bs2', g: 'Business', subj: 'Business', name: 'Business practice paper 2 (Glow Skincare)', mins: 45, src: { G: SRC_GLOW }, qs: [
    ['Finance', 'Calculate Glow\'s revenue last year.', ['£75,000'], { src: 'G' }],
    ['Finance', 'Calculate Glow\'s break-even output.', ['£30,000 ÷ (£15 − £5)', '3,000 jars'], { src: 'G' }],
    ['Finance', 'Calculate Glow\'s profit last year. Show your workings.', ['Total costs = £30,000 + (£5 × 5,000) = £55,000', 'Profit = £75,000 − £55,000 = £20,000'], { src: 'G' }],
    ['Finance', 'Explain one reason why the supermarket\'s payment terms could cause Glow a cash-flow problem.', ['Cash goes out to suppliers (within 30 days) before cash comes in from the supermarket (after 60 days)', 'So Glow may not have enough cash to pay its bills and may need an overdraft'], { src: 'G' }],
    ['Finance', 'Identify two sources of finance Priya could use to pay for extra stock.', { any: ['Retained profit', 'Bank loan', 'Overdraft', 'Selling shares (share capital)', 'Trade credit', 'Crowdfunding'], max: 2 }],
    ['Marketing', 'Identify the market segment Glow targets.', ['By age: 18 to 30-year-olds'], { src: 'G' }],
    ['Marketing', 'Explain one advantage to Glow of promoting its creams on social media.', ['Advantage, e.g. cheap, wide reach, targeted, two-way communication with customers', 'Applied: its 18 to 30-year-old customers use Instagram and TikTok'], { src: 'G' }],
    ['Marketing', 'Analyse how Glow could use the marketing mix to compete with bigger brands.', { lv: LV.bus6, look: ['Product: natural ingredients as a unique selling point', 'Price: a premium price justified by quality', 'Place: online plus independent shops', 'Promotion: influencers on social media', 'Chains of reasoning', 'Applied to Glow throughout'] }, { src: 'G', mins: 8 }],
    ['Marketing', 'Should Priya accept the supermarket\'s offer? Justify your answer.', { lv: LV.bus9, look: ['Used the numbers: £8 − £5 = £3 profit per jar, against £10 now', 'For: far higher sales volume and brand awareness in 300 stores', 'Against: lower profit per jar and a cash-flow gap', 'Risk: losing the independent, natural image, or depending on one buyer', 'A clear decision justified with "it depends on…"'] }, { src: 'G', mins: 12 }],
    ['Influences on business', 'Explain one way consumer law affects Glow.', ['Products must be safe, as described and of satisfactory quality', 'So Glow must test its creams and label ingredients accurately, which adds cost'], { src: 'G' }],
    ['Influences on business', 'Explain one benefit to Priya of Glow being a private limited company.', ['Limited liability', 'So Priya can only lose the money she invested, not her personal possessions, if Glow fails'], { src: 'G' }]] },

  /* ---------------- RE ---------------- */
  { id: 're1', g: 'RE', subj: 'RE', name: 'RE practice paper 1 (Christianity)', mins: 50, qs: [
    ...reSet('Christianity: beliefs',
      ['Which one of the following is the Christian belief that God became human in Jesus?\nA  Atonement\nB  Incarnation\nC  Resurrection\nD  Trinity', 'B: Incarnation'],
      ['Give two Christian beliefs about life after death.', ['Heaven', 'Hell', 'Resurrection of the body', 'Judgement by God', 'Purgatory (Catholic belief)']],
      ['Explain two contrasting Christian beliefs about hell.', ['Belief 1: hell is a real place of eternal punishment', 'Developed, e.g. Jesus speaks of "everlasting fire" in the Parable of the Sheep and the Goats', 'Belief 2: hell is a state of separation from God, not a physical place', 'Developed, e.g. a loving God would not torture people forever; it is a choice to reject God']],
      ['Explain two Christian beliefs about the crucifixion. Refer to sacred writings or another source of Christian belief and teaching in your answer.', ['Belief 1, e.g. Jesus suffered and died, showing he was fully human', 'Developed', 'Belief 2, e.g. his death made up for human sin (atonement) and brings salvation', 'Developed', 'A relevant source, e.g. "Father, forgive them; for they know not what they do" (Luke 23:34) or John 3:16']],
      ['The Trinity is the most important Christian belief about God.', ['Teachings: the baptism of Jesus (Matthew 3), the Nicene Creed']]),
    ...reSet('Christianity: practices',
      ['Which one of the following is a sacrament?\nA  Pilgrimage\nB  Baptism\nC  Evangelism\nD  Prayer', 'B: Baptism'],
      ['Give two ways Christians celebrate Easter.', ['Church services on Good Friday and Easter Sunday', 'Holy Week events, e.g. Palm Sunday processions', 'Sunrise or vigil services; lighting the Paschal candle', 'Easter eggs as a symbol of new life', 'Fasting during Lent beforehand']],
      ['Explain two contrasting ways in which Christians worship.', ['Way 1: liturgical worship with set prayers and rituals, e.g. the Catholic Mass', 'Developed: gives structure and unites Christians worldwide', 'Way 2: non-liturgical or informal worship, e.g. Quaker silence or charismatic worship', 'Developed: allows a personal, spontaneous relationship with God']],
      ['Explain two reasons why prayer is important to Christians. Refer to sacred writings or another source of Christian belief and teaching in your answer.', ['Reason 1, e.g. it is how Christians talk to God and build a relationship with him', 'Developed', 'Reason 2, e.g. Jesus taught his followers to pray', 'Developed', 'A relevant source, e.g. the Lord\'s Prayer (Matthew 6:9–13) or "Pray without ceasing" (1 Thessalonians 5:17)']],
      ['Helping the poor is more important than going to church.', ['Teachings: the Parable of the Sheep and the Goats, the Good Samaritan, keeping the Sabbath holy']])] },
  { id: 're2', g: 'RE', subj: 'RE', name: 'RE practice paper 2 (Islam)', mins: 50, qs: [
    ...reSet('Islam: beliefs',
      ['Which one of the following is the Muslim belief in the oneness of God?\nA  Tawhid\nB  Risalah\nC  Akhirah\nD  Adalat', 'A: Tawhid'],
      ['Give two prophets who are important in Islam.', ['Adam', 'Ibrahim (Abraham)', 'Musa (Moses)', 'Isa (Jesus)', 'Dawud (David)', 'Muhammad']],
      ['Explain two contrasting beliefs held by Sunni and Shi\'a Muslims.', ['Sunni: leadership after Muhammad passed to a leader chosen by the community (Abu Bakr was the first caliph)', 'Developed, e.g. Sunni Muslims follow the Six Articles of Faith', 'Shi\'a: leadership should pass through Muhammad\'s family (Ali and the Imams)', 'Developed, e.g. Shi\'a Muslims follow the Five Roots of Usul ad-Din, including Imamah']],
      ['Explain two Muslim beliefs about angels. Refer to sacred writings or another source of Muslim belief and teaching in your answer.', ['Belief 1, e.g. angels are made of light and always obey Allah', 'Developed', 'Belief 2, e.g. Jibril revealed the Qur\'an to Muhammad; Mika\'il brings nourishment and rain', 'Developed', 'A relevant source, e.g. the Qur\'an (Surah 97, the Night of Power) or the Six Articles of Faith']],
      ['Belief in Akhirah (life after death) is the most important belief for Muslims.', ['Teachings: the Day of Judgement, the Six Articles of Faith, Tawhid as the foundation of all belief']]),
    ...reSet('Islam: practices',
      ['Which one of the following is the pillar of fasting?\nA  Zakah\nB  Sawm\nC  Salah\nD  Hajj', 'B: Sawm'],
      ['Give two things Muslims do during Hajj.', ['Wear ihram (simple white clothing)', 'Walk around the Ka\'aba seven times (tawaf)', 'Walk between Safa and Marwah', 'Stand on the plain of Arafat', 'Throw pebbles at pillars at Mina', 'Sacrifice an animal at Id-ul-Adha']],
      ['Explain two ways Muslims prepare for salah (prayer).', ['Way 1: wudu, ritual washing', 'Developed: to be spiritually and physically clean before Allah', 'Way 2: e.g. face the qiblah (towards Makkah), remove shoes, use a prayer mat, make niyyah (intention)', 'Developed']],
      ['Explain two reasons why zakah is important to Muslims. Refer to sacred writings or another source of Muslim belief and teaching in your answer.', ['Reason 1: it is one of the Five Pillars, a duty from Allah', 'Developed', 'Reason 2: it purifies wealth and helps the poor', 'Developed', 'A relevant source, e.g. the Qur\'an tells Muslims to "establish prayer and give zakah" (2:43)']],
      ['Ramadan is the most important time of the year for Muslims.', ['Teachings: Sawm as a pillar, the Night of Power, Hajj and Id-ul-Adha as alternatives']])] },
  { id: 're3', g: 'RE', subj: 'RE', name: 'RE practice paper 3 (families, and religion and life)', mins: 50, qs: [
    ...reSet('Relationships and families',
      ['Which one of the following means living together without being married?\nA  Adultery\nB  Cohabitation\nC  Divorce\nD  Polygamy', 'B: Cohabitation'],
      ['Give two religious purposes of marriage.', ['Lifelong companionship and commitment', 'Having children (procreation)', 'Raising children in the faith', 'A sacrament that reflects God\'s love (Catholic belief)', 'The right place for a sexual relationship']],
      ['Explain two contrasting religious beliefs about divorce.', ['Belief 1, e.g. the Catholic Church does not allow divorce because marriage is a lifelong sacrament', 'Developed, e.g. "What therefore God hath joined together, let not man put asunder" (Mark 10:9); annulment is possible instead', 'Belief 2, e.g. the Church of England and Islam allow divorce as a last resort', 'Developed, e.g. after attempts at reconciliation, it may be the lesser evil']],
      ['Explain two religious beliefs about the roles of men and women in the family. Refer to sacred writings or another source of religious belief and teaching in your answer.', ['Belief 1, e.g. men and women are equal, both made in God\'s image', 'Developed', 'Belief 2, e.g. traditional roles: men as providers, women as carers', 'Developed', 'A relevant source, e.g. "male and female created he them" (Genesis 1:27)']],
      ['The family is no longer important in modern society.', ['Teachings: "Honour thy father and thy mother", the family as the "domestic church"']]),
    ...reSet('Religion and life',
      ['Which one of the following is the belief that life is holy because it is God-given?\nA  Quality of life\nB  Stewardship\nC  Sanctity of life\nD  Dominion', 'C: Sanctity of life'],
      ['Give two ways religious people may help to protect the environment.', ['Recycling and reducing waste', 'Supporting environmental work by religious charities', 'Using renewable energy', 'Campaigning or protesting', 'Buying sustainable or local products']],
      ['Explain two contrasting beliefs about euthanasia.', ['Belief 1, e.g. most Christians and Muslims oppose it because of the sanctity of life: only God should take life', 'Developed', 'Belief 2, e.g. some Christians and humanists support it out of compassion and concern for quality of life', 'Developed']],
      ['Explain two religious beliefs about the origins of the universe. Refer to sacred writings or another source of religious belief and teaching in your answer.', ['Belief 1, e.g. God created the universe; some take Genesis literally (six days)', 'Developed', 'Belief 2, e.g. many accept the Big Bang as the way God created', 'Developed', 'A relevant source, e.g. "In the beginning God created the heaven and the earth" (Genesis 1:1)']],
      ['Animals are just as important as humans.', ['Teachings: dominion and stewardship (Genesis 1), humans made in God\'s image']])] },
  { id: 're4', g: 'RE', subj: 'RE', name: 'RE practice paper 4 (peace and conflict, crime and punishment)', mins: 50, qs: [
    ...reSet('Peace and conflict',
      ['Which one of the following is the belief that all violence is wrong?\nA  Just war\nB  Holy war\nC  Pacifism\nD  Retaliation', 'C: Pacifism'],
      ['Give two conditions of a just war.', ['A just cause, e.g. self-defence', 'Declared by a proper (legitimate) authority', 'Fought with the right intention', 'Used as a last resort', 'A reasonable chance of success', 'Proportional force; civilians not targeted']],
      ['Explain two contrasting religious beliefs about nuclear weapons.', ['Belief 1: most religious people oppose them because they kill innocent civilians indiscriminately', 'Developed: they break just war conditions and the sanctity of life', 'Belief 2: some accept them as a deterrent that keeps the peace', 'Developed: having them may stop a war from starting']],
      ['Explain two religious beliefs about forgiveness. Refer to sacred writings or another source of religious belief and teaching in your answer.', ['Belief 1: people should forgive others, as God forgives them', 'Developed', 'Belief 2: forgiveness leads to reconciliation after conflict', 'Developed', 'A relevant source, e.g. Jesus said to forgive "until seventy times seven" (Matthew 18:22)']],
      ['Religion is the main cause of war.', ['Teachings: "Blessed are the peacemakers" (Matthew 5:9), greater and lesser jihad']]),
    ...reSet('Crime and punishment',
      ['Which one of the following aims of punishment means paying the offender back for the crime?\nA  Deterrence\nB  Reformation\nC  Retribution\nD  Protection', 'C: Retribution'],
      ['Give two causes of crime.', ['Poverty', 'Upbringing or family problems', 'Mental illness', 'Addiction to drugs or alcohol', 'Greed', 'Hate', 'Opposition to an unjust law']],
      ['Explain two contrasting beliefs about the death penalty.', ['Belief 1, e.g. many Christians oppose it: the sanctity of life, the chance to reform, innocent people could be executed', 'Developed', 'Belief 2, e.g. some Muslims and some Christians support it for the most serious crimes, e.g. Shari\'ah allows it for murder', 'Developed']],
      ['Explain two religious beliefs about the reformation of offenders. Refer to sacred writings or another source of religious belief and teaching in your answer.', ['Belief 1: everyone can change and be forgiven', 'Developed', 'Belief 2: believers should support prisoners, e.g. prison chaplains and Christian charities', 'Developed', 'A relevant source, e.g. "I was in prison, and ye came unto me" (Matthew 25:36)']],
      ['Prisons should focus on reforming criminals rather than punishing them.', ['Teachings: "an eye for an eye" (Exodus 21:24) against forgiveness and reform']])] }
);

/* Which practice topics fix marks lost on each exam topic. Key: "<paper group>|<question topic>". */
const EXAM_LINK = {
  'Maths|Rounding': ['rounding'], 'Maths|Fractions': ['frac-of', 'frac-add', 'frac-mul'], 'Maths|Percentages': ['pct-of', 'pct-incdec', 'pct-change'], 'Maths|Ratio': ['ratio-share', 'ratio-simp'],
  'Maths|Algebra': ['solve-1', 'solve-2', 'expand', 'substitute'], 'Maths|Sequences': ['nth-term'], 'Maths|Angles': ['angles'], 'Maths|Area': ['area'], 'Maths|Probability': ['prob'],
  'Maths|Number': ['negatives', 'bidmas'], 'Maths|Averages': ['averages'], 'Maths|Standard form': ['std-form'], 'Maths|Speed, distance, time': ['sdt'], 'Maths|Pythagoras': ['pythag'],
  'Maths|Circles': ['circles'], 'Maths|Compound interest': ['compound'],
  /* Science question topics are Edexcel Combined Science 1SC0 topic names (see EDX in plus.js) */
  'Biology|Key concepts in biology': ['b-cells', 'b-transport', 'b-digestion', 'd-b-cells', 'bc-mag', 'bc-osmosis'], 'Biology|Cells and control': ['b-nerves', 'q6-b-cells'],
  'Biology|Genetics': ['b-genes', 'd-b-genetics'], 'Biology|Natural selection and genetic modification': ['q6-b-evolution', 'b-genes'],
  'Biology|Health, disease and medicines': ['b-disease', 'b-immune', 'd-b-disease', 'q6-b-health'], 'Biology|Plant structures and their functions': ['b-plants', 'b-energy', 'd-b-energy'],
  'Biology|Animal coordination, control and homeostasis': ['b-hormones', 'd-b-homeostasis', 'q6-b-body'], 'Biology|Exchange and transport in animals': ['b-heart', 'd-b-organisation', 'q6-b-body'],
  'Biology|Ecosystems and material cycles': ['b-ecology', 'd-b-ecology', 'q6-b-eco'], 'Biology|Core practicals': ['q3-b-practicals'],
  'Chemistry|Key concepts in chemistry': ['c-atoms', 'c-electrons', 'c-bonding', 'd-c-atoms', 'd-c-bonding', 'cc-mr', 'cc-pct', 'cc-conc', 'ce-formula', 'ce-balance'],
  'Chemistry|States of matter and mixtures': ['c-separation', 'cc-rf'], 'Chemistry|Chemical changes': ['c-reactions', 'd-c-changes', 'ce-word', 'q6-c-p3'],
  'Chemistry|Extracting metals and equilibria': ['c-reactions', 'q6-c-p3'], 'Chemistry|Groups in the periodic table': ['c-groups', 'q6-c-p4'],
  'Chemistry|Rates of reaction and energy changes': ['c-rates', 'cc-rate', 'd-c-energy'], 'Chemistry|Fuels and Earth science': ['c-organic', 'c-atmos', 'd-c-organic', 'q6-c-p4'], 'Chemistry|Core practicals': ['q3-c-practicals'],
  'Physics|Motion and forces': ['pr-forces-waves', 'p-weight', 'p-speed', 'p-newton2', 'p-accel', 'd-p-forces', 'q6-p-p5'], 'Physics|Conservation of energy': ['pr-energy', 'p-ke', 'p-gpe', 'd-p-energy'],
  'Physics|Waves': ['p-wave', 'pr-forces-waves', 'd-p-waves', 'q6-p-p5'], 'Physics|Light and the electromagnetic spectrum': ['pr-forces-waves', 'd-p-waves', 'q6-p-p5'],
  'Physics|Radioactivity': ['pr-particles', 'd-p-particles', 'q6-p-p5'], 'Physics|Energy: forces doing work': ['p-work', 'p-power-e', 'p-ke', 'p-gpe'],
  'Physics|Electricity and circuits': ['pr-electric', 'p-ohm', 'p-charge', 'p-power-vi', 'p-power-ir', 'p-energy-pt', 'p-energy-qv', 'd-p-electric', 'q6-p-p6'],
  'Physics|Magnetism and the motor effect': ['pr-forces-waves', 'd-p-waves', 'q6-p-p6'], 'Physics|Electromagnetic induction': ['pr-electric', 'q6-p-p6'],
  'Physics|Particle model': ['pr-particles', 'p-density', 'd-p-particles', 'q6-p-p6'], 'Physics|Forces and matter': ['p-spring', 'q6-p-p6'], 'Physics|Core practicals': ['q3-p-practicals'],
  'English Language|Retrieval': ['el-papers'], 'English Language|Language and structure': ['el-devices', 'd-el-terms'], 'English Language|Language analysis': ['el-devices', 'd-el-terms'], 'English Language|Structure': ['el-devices', 'd-el-terms'],
  'English Language|Evaluation': ['el-papers'], 'English Language|Summary': ['el-papers'], 'English Language|Synthesis': ['el-papers'], 'English Language|Comparison': ['el-papers'], 'English Language|Writing: content and organisation': ['d-el-terms'],
  'English Literature|Macbeth': ['lit-macbeth', 'q-mac'], 'English Literature|A Christmas Carol': ['lit-acc', 'q-acc'], 'English Literature|Journey\'s End': ['lit-je', 'q-je'],
  'English Literature|Conflict poetry': ['lit-poems', 'd-lit-terms'], 'English Literature|Unseen poetry': ['d-lit-terms'],
  'Geography|Natural hazards': ['g-tectonics', 'g-weather', 'd-g-terms'], 'Geography|Weather and climate': ['g-weather'], 'Geography|The living world': ['g-living'],
  'Geography|Coasts and rivers': ['g-coasts-rivers'], 'Geography|Urban issues': ['g-urban', 'gc-density'], 'Geography|Changing economic world': ['gc-natinc', 'd-g-terms'], 'Geography|Resource management': ['d-g-terms'],
  'Business|Business in the real world': ['bs-enterprise', 'd-bs-terms'], 'Business|Finance': ['bs-finance', 'bz-profit', 'bz-breakeven', 'bz-margins', 'bz-cash'],
  'Business|Human resources': ['bs-ops-people'], 'Business|Business operations': ['bs-ops-people'], 'Business|Influences on business': ['bs-external'], 'Business|Marketing': ['bs-marketing'],
  'RE|Christianity: beliefs': ['r-chr-beliefs', 'd-r-chr'], 'RE|Christianity: practices': ['r-chr-practice', 'd-r-chr'], 'RE|Islam: beliefs': ['r-isl-beliefs', 'd-r-isl'],
  'RE|Islam: practices': ['r-isl-practice', 'd-r-isl'], 'RE|Relationships and families': ['r-themes', 'd-r-themes'], 'RE|Religion and life': ['r-themes', 'd-r-themes'],
  'RE|Peace and conflict': ['r-themes', 'd-r-themes'], 'RE|Crime and punishment': ['r-themes', 'd-r-themes']
};

/* ---------------- Science 6-mark questions (Edexcel Combined Science Foundation style: levels of response, indicative content) ---------------- */
LV.sci6 = [[5, 6, 'Level 3: detailed and coherent. Steps or ideas in a logical order, correct scientific terms, and a method that would give valid results (or a fully linked explanation).'],
  [3, 4, 'Level 2: some detail and mostly in a logical order. A method that could work, or an explanation with some links, but with a gap or a missing step.'],
  [1, 2, 'Level 1: simple, relevant points with little detail or order. A method that would not give valid results.']];
const six = (topic, q, look) => [topic, q, { lv: LV.sci6, look }, { mins: 7 }];
EXAMS.push(
  { id: 'b1x', subj: 'Science', name: 'Biology 6-mark questions (set 1)', mins: 35, qs: [
    six('Key concepts in biology', 'Describe how you would use a light microscope to observe onion cells and work out the real size of one cell.', ['Peel a thin layer of onion epidermis and lay it flat on a slide', 'Add a drop of iodine stain, then lower a coverslip at an angle to avoid air bubbles', 'Start with the lowest-power objective lens', 'Focus with the coarse focus, then the fine focus; then move to a higher power', 'Measure the image (e.g. with an eyepiece graticule or ruler on a drawing)', 'Real size = image size ÷ magnification']),
    six('Key concepts in biology', 'Describe a method to investigate how the concentration of a sugar solution affects the mass of potato pieces.', ['Cut potato cylinders of the same size with a cork borer and knife', 'Blot dry and weigh each piece', 'Place each in a different concentration (e.g. 0, 0.2, 0.4 … 1.0 mol/dm³), same volume', 'Leave for the same time (e.g. 24 hours) at the same temperature', 'Remove, blot dry and reweigh', 'Calculate the percentage change in mass; repeat and plot against concentration']),
    six('Key concepts in biology', 'Describe how you would investigate the effect of pH on the rate at which amylase breaks down starch.', ['Put drops of iodine into the wells of a spotting tile', 'Mix amylase, starch and a pH buffer in a test tube in a water bath (e.g. 35 °C)', 'Every 30 seconds put a drop of the mixture onto the iodine', 'Record the time when the iodine stays orange-brown (no starch left)', 'Repeat with buffers of different pH', 'Keep the same temperature, volumes and concentrations; rate = 1000 ÷ time']),
    six('Health, disease and medicines', 'Explain how the human body defends itself against pathogens.', ['Skin is a physical barrier that pathogens cannot easily get through', 'Mucus in the airways traps pathogens', 'Cilia in the trachea and bronchi move mucus up and away from the lungs', 'Lysozymes (e.g. in tears) break down bacteria; hydrochloric acid in the stomach kills swallowed pathogens', 'White blood cells engulf pathogens (phagocytosis)', 'Lymphocytes make antibodies against the antigens; memory lymphocytes give a faster response next time']),
    six('Plant structures and their functions', 'Describe how to investigate the effect of light intensity on the rate of photosynthesis in pondweed.', ['Put pondweed in a test tube of water with sodium hydrogencarbonate (extra carbon dioxide)', 'Place a lamp at a measured distance, e.g. 10 cm, using a metre ruler', 'Leave it a few minutes to adjust to the light', 'Count bubbles, or collect the gas in a gas syringe, for one minute', 'Repeat at different distances (e.g. 20, 30, 40 cm) and repeat each distance', 'Control temperature (e.g. a heat shield or water bath) and use the same piece of pondweed'])] },
  { id: 'b2x', subj: 'Science', name: 'Biology 6-mark questions (set 2)', mins: 35, qs: [
    six('Exchange and transport in animals', 'Describe how you could use a simple respirometer to investigate the effect of temperature on the rate of respiration of small organisms, such as woodlice or germinating peas.', ['Put soda lime in a boiling tube and the organisms on gauze or cotton wool above it, so they do not touch it', 'Soda lime absorbs the carbon dioxide the organisms give out', 'Attach a capillary tube with a drop of coloured liquid in it', 'Stand the tube in a water bath at a set temperature and leave it to adjust', 'Measure how far the liquid moves towards the organisms in a set time (they use up oxygen)', 'Repeat at other temperatures with the same mass of organisms and the same time; repeat and find means', 'Handle the animals carefully and return them to their habitat afterwards']),
    six('Animal coordination, control and homeostasis', 'Explain how the body controls the concentration of glucose in the blood.', ['The pancreas monitors blood glucose concentration', 'After a meal, glucose rises and the pancreas releases insulin', 'Insulin makes cells take up glucose from the blood', 'In the liver and muscles, excess glucose is converted to glycogen and stored', 'So the blood glucose concentration falls back to normal', 'In type 1 diabetes the pancreas does not make enough insulin']),
    six('Natural selection and genetic modification', 'Explain how a population of antibiotic-resistant bacteria develops.', ['Bacteria reproduce quickly and some have a random mutation', 'The mutation makes them resistant to an antibiotic', 'When the antibiotic is used, the non-resistant bacteria are killed', 'The resistant bacteria survive and reproduce', 'They pass the resistance gene to their offspring', 'Over time the population is mostly resistant (e.g. MRSA)']),
    six('Ecosystems and material cycles', 'Describe how you could estimate the number of daisies on a school field.', ['Measure the area of the field', 'Place a quadrat at random positions, e.g. coordinates from a random number generator', 'Count the daisies in each quadrat', 'Use many quadrats (e.g. 10 or more)', 'Work out the mean number per quadrat and per m²', 'Population = mean per m² × total area of the field']),
    six('Ecosystems and material cycles', 'Describe how carbon is cycled between living things and the atmosphere.', ['Plants and algae take in carbon dioxide for photosynthesis', 'Carbon becomes part of glucose and other compounds in the plant', 'Animals eat plants, passing the carbon along food chains', 'Plants, animals and microorganisms release carbon dioxide by respiration', 'Microorganisms decompose dead organisms and waste, releasing carbon dioxide', 'Burning fossil fuels and wood (combustion) releases carbon dioxide'])] },
  { id: 'c1x', subj: 'Science', name: 'Chemistry 6-mark questions (set 1)', mins: 35, qs: [
    six('Chemical changes', 'Describe how to make pure, dry crystals of copper sulfate from copper oxide and dilute sulfuric acid.', ['Warm the sulfuric acid in a water bath', 'Add copper oxide a little at a time, stirring, until no more dissolves (excess)', 'Filter to remove the excess copper oxide', 'Heat the solution in an evaporating basin to remove some of the water', 'Leave it to cool so crystals form', 'Pat the crystals dry with filter paper']),
    six('Chemical changes', 'Describe how you could find out what is produced at each electrode when copper chloride solution is electrolysed.', ['Put copper chloride solution in a beaker with two inert (graphite) electrodes', 'Connect the electrodes to a low-voltage DC supply', 'Collect any gas in a test tube over each electrode', 'At the negative electrode (cathode) a pink-brown coating of copper forms', 'At the positive electrode (anode) a gas forms; it bleaches damp litmus paper, so it is chlorine', 'Safety: chlorine is toxic, so work in a well-ventilated room']),
    six('Rates of reaction and energy changes', 'Describe how to investigate how the volume of sodium hydroxide added affects the temperature change when it reacts with hydrochloric acid.', ['Put 30 cm³ of hydrochloric acid in a polystyrene cup (in a beaker, with a lid)', 'Record the starting temperature with a thermometer', 'Add 5 cm³ of sodium hydroxide, stir, and record the highest temperature', 'Repeat, adding 5 cm³ at a time up to about 40 cm³', 'Repeat the whole experiment and calculate means', 'Keep the concentrations the same; the cup and lid reduce energy loss']),
    six('Key concepts in chemistry', 'Describe how the model of the atom has changed over time.', ['Atoms were first thought to be tiny spheres that could not be divided', 'Discovery of the electron led to the plum pudding model: a ball of positive charge with electrons in it', 'In the alpha scattering experiment, most alpha particles passed straight through gold foil, but some were deflected', 'So the mass is concentrated in a small, positive nucleus: the nuclear model', 'Bohr suggested electrons orbit the nucleus at fixed distances (shells)', 'Later, Chadwick showed the nucleus also contains neutrons']),
    six('Key concepts in chemistry', 'Compare the structure and properties of diamond and graphite.', ['Both are forms of carbon with giant covalent structures, so both have very high melting points', 'In diamond each carbon atom forms four strong covalent bonds', 'So diamond is very hard and does not conduct electricity', 'In graphite each carbon atom forms three bonds, in layers of hexagonal rings', 'The layers are weakly held, so they slide: graphite is soft and slippery', 'Graphite has one delocalised electron per atom, so it conducts electricity'])] },
  { id: 'c2x', subj: 'Science', name: 'Chemistry 6-mark questions (set 2)', mins: 35, qs: [
    six('Rates of reaction and energy changes', 'Describe how to investigate the effect of concentration on the rate of reaction between sodium thiosulfate and hydrochloric acid.', ['Draw a black cross on paper and put a conical flask on top', 'Add a measured volume of sodium thiosulfate solution', 'Add a measured volume of hydrochloric acid and start a timer', 'Look down through the flask and stop the timer when the cross disappears', 'Repeat with different concentrations (dilute with water, same total volume)', 'Keep the temperature the same; rate = 1 ÷ time']),
    six('States of matter and mixtures', 'Describe how to use paper chromatography to find out which dyes are in a food colouring.', ['Draw a start line in pencil near the bottom of the paper', 'Put spots of the food colouring and of known dyes on the line', 'Stand the paper in a beaker of solvent, with the solvent below the line', 'Put a lid on and let the solvent move up the paper', 'Remove the paper before the solvent reaches the top, mark the solvent front, and let it dry', 'Compare spots with the known dyes; calculate Rf = distance moved by spot ÷ distance moved by solvent']),
    six('Fuels and Earth science', 'Describe how the Earth\'s atmosphere has changed since it first formed.', ['Volcanoes released carbon dioxide, water vapour and nitrogen; there was little or no oxygen', 'Water vapour condensed to form the oceans', 'Carbon dioxide dissolved in the oceans and formed carbonate precipitates (sediments)', 'Algae and plants made oxygen by photosynthesis, and used up carbon dioxide', 'Carbon was locked up in sedimentary rocks and fossil fuels', 'Today the atmosphere is about 80% nitrogen and 20% oxygen, with small amounts of other gases']),
    six('States of matter and mixtures', 'Describe how to analyse a sample of salty water and then make pure water from it by distillation.', ['Test the pH with universal indicator or a pH meter', 'Evaporate a measured volume to dryness and weigh the solid left (dissolved solids)', 'Heat the salty water in a flask so the water boils', 'The steam passes into a condenser, where it cools and condenses', 'Collect the pure water in a beaker; the salt stays behind', 'Check it is pure: pH 7 and it boils at 100 °C']),
    six('Fuels and Earth science', 'Describe how crude oil is separated into useful fractions.', ['Crude oil is heated until most of it evaporates', 'The vapour enters a fractionating column, which is hot at the bottom and cooler at the top', 'The vapours rise and cool as they go up', 'Each fraction condenses when it reaches the height of its boiling point', 'Short-chain hydrocarbons (low boiling points) leave near the top, e.g. petrol and gases', 'Long-chain hydrocarbons (high boiling points) leave near the bottom, e.g. bitumen'])] },
  { id: 'p1x', subj: 'Science', name: 'Physics 6-mark questions (set 1)', mins: 35, qs: [
    six('Particle model', 'Describe how to find the specific heat capacity of water.', ['Put a beaker on a balance and add water; record the mass of the water', 'Put an electric immersion heater, connected to a joulemeter, and a thermometer into the water', 'Insulate the beaker and add a lid to reduce energy transferred to the surroundings', 'Record the starting temperature', 'Heat for a set time, stirring, then record the energy supplied (joulemeter) and the final temperature', 'Specific heat capacity = energy supplied ÷ (mass × temperature change)']),
    six('Electricity and circuits', 'Describe how to investigate how the current through a filament lamp changes with the potential difference across it.', ['Connect the lamp in series with an ammeter, a variable resistor and a power supply', 'Connect a voltmeter in parallel across the lamp', 'Use the variable resistor to change the potential difference', 'Record the current and potential difference for a range of values; repeat with the connections reversed', 'Plot current against potential difference: the graph is a curve', 'The filament gets hotter as the current increases, so its resistance (V ÷ I) increases']),
    six('Particle model', 'Describe how to find the density of an irregular stone.', ['Measure the mass of the stone on a balance', 'Fill a eureka (displacement) can with water up to the spout', 'Lower the stone in carefully and collect the water that overflows', 'Measure the volume of that water in a measuring cylinder: this is the volume of the stone', 'Density = mass ÷ volume', 'Repeat and take a mean; read the measuring cylinder at eye level']),
    six('Radioactivity', 'Compare alpha, beta and gamma radiation.', ['Alpha is a helium nucleus (2 protons, 2 neutrons); beta is a fast electron; gamma is an electromagnetic wave', 'Alpha is stopped by paper or skin and travels a few centimetres in air', 'Beta is stopped by a few millimetres of aluminium', 'Gamma is only reduced by thick lead or concrete', 'Alpha is the most ionising, gamma the least', 'So alpha is most dangerous inside the body, while gamma is most penetrating outside it']),
    six('Electromagnetic induction', 'Explain how the National Grid transfers electrical power efficiently and safely.', ['Power stations generate electricity at a certain potential difference', 'Step-up transformers increase the potential difference to very high values (e.g. 400 000 V)', 'For the same power, a higher potential difference means a lower current', 'A lower current means less heating of the cables, so less energy is wasted', 'Step-down transformers reduce the potential difference before it reaches homes', 'Homes get 230 V, which is safer to use'])] },
  { id: 'p2x', subj: 'Science', name: 'Physics 6-mark questions (set 2)', mins: 35, qs: [
    six('Forces and matter', 'Describe how to investigate the relationship between force and the extension of a spring.', ['Hang the spring from a clamp, with a metre ruler alongside it', 'Measure the original length using a pointer, at eye level', 'Add masses one at a time (e.g. 100 g, a weight of about 1 N each)', 'Measure the new length each time; extension = new length − original length', 'Plot force (weight) against extension', 'A straight line through the origin shows extension is proportional to force, up to the limit of proportionality', 'Work done in stretching the spring = 0.5 × spring constant × extension²']),
    six('Motion and forces', 'Describe how to investigate how the force on a trolley affects its acceleration.', ['Attach a trolley to a string that runs over a pulley to a hanging mass', 'The weight of the hanging mass is the accelerating force', 'Measure the acceleration with light gates (or a timer and marked distances)', 'Change the force by moving masses from the trolley to the hanger, so the total mass stays the same', 'Repeat each force and calculate means', 'Plot acceleration against force: acceleration is proportional to force']),
    six('Waves', 'Describe how to measure the speed of water waves in a ripple tank.', ['Set up the ripple tank with a dipper attached to a signal generator', 'Use a lamp above the tank so the waves cast shadows on paper or a screen below', 'Measure across several waves (e.g. 10) with a ruler and divide to find one wavelength', 'Count the number of waves passing a point in 10 seconds and divide to find the frequency', 'Wave speed = frequency × wavelength', 'Repeat and take a mean; a photo with a ruler in it helps measure the wavelength']),
    six('Motion and forces', 'Explain the factors that affect the stopping distance of a car.', ['Stopping distance = thinking distance + braking distance', 'Thinking distance increases with speed', 'Thinking distance also increases if the driver is tired, has drunk alcohol, taken drugs or is distracted (slower reactions)', 'Braking distance increases with speed', 'Braking distance increases on wet or icy roads, or with worn tyres or brakes', 'A heavier car (more mass) also needs a greater braking distance']),
    six('Magnetism and the motor effect', 'Describe how to make an electromagnet and how to make it stronger.', ['Wind a coil of insulated wire (a solenoid) around an iron core, e.g. an iron nail', 'Connect the coil to a power supply so a current flows', 'The current creates a magnetic field around the coil; the iron core makes it stronger', 'It can be switched off by stopping the current', 'Make it stronger with more turns of wire, a bigger current, or an iron core', 'Test its strength by counting how many paperclips it picks up'])] },
  /* set 3 (Nov 2026): more Edexcel 1SC0 Foundation 6-markers so PPP papers stop repeating their long questions; fills topics that had none */
  { id: 'b3x', subj: 'Science', name: 'Biology 6-mark questions (set 3)', mins: 35, qs: [
    six('Cells and control', 'A person touches a hot pan and pulls their hand away. Describe how a reflex arc causes this response.', ['Receptors in the skin detect the stimulus (heat/pain)', 'A sensory neurone carries the impulse to the spinal cord (CNS)', 'A relay neurone in the spinal cord passes the impulse on', 'A motor neurone carries the impulse to the effector, a muscle in the arm', 'The muscle contracts and pulls the hand away', 'Chemicals (neurotransmitters) cross the synapses between neurones; the response is fast and automatic because it does not involve the conscious brain, so less damage is done']),
    six('Cells and control', 'Explain how mitosis produces new cells for growth and repair.', ['Before dividing, the cell copies its DNA so each chromosome has two copies (interphase)', 'Chromosomes condense and line up across the middle of the cell (prophase, metaphase)', 'The copies are pulled to opposite ends of the cell (anaphase)', 'New nuclei form around each set (telophase)', 'The cytoplasm and membrane divide (cytokinesis)', 'Two daughter cells are made, genetically identical to the parent and to each other, with the full (diploid) number of chromosomes, so they can replace damaged cells or add cells for growth']),
    six('Cells and control', 'Discuss the benefits and risks of using stem cells in medicine.', ['Stem cells are unspecialised and can differentiate into other types of cell', 'Embryonic stem cells can become any type of cell; adult stem cells (e.g. bone marrow) only some types', 'Benefit: they could replace damaged or diseased cells, e.g. in diabetes or paralysis', 'Risk: the cells could be rejected by the immune system', 'Risk: stem cells that keep dividing could form tumours (cancer), and cultures could carry infection', 'Some people object to using embryos on ethical grounds; a judgement weighing these points']),
    six('Genetics', 'Explain how the sex of a baby is determined. You may use a genetic diagram in your answer.', ['Human body cells have 23 pairs of chromosomes; one pair are the sex chromosomes', 'Females are XX and males are XY', 'Eggs (made by meiosis) all carry an X chromosome', 'Half of sperm carry an X and half carry a Y', 'If an X sperm fertilises the egg the baby is XX (a girl); if a Y sperm does, the baby is XY (a boy)', 'A Punnett square shows a 1 : 1 ratio, so a 50% chance of each sex']),
    six('Genetics', 'Compare sexual and asexual reproduction.', ['Sexual reproduction needs two parents; asexual needs only one', 'Sexual reproduction uses gametes made by meiosis, which join at fertilisation', 'Asexual reproduction uses mitosis, so the offspring are clones of the parent', 'Sexual reproduction gives variation in the offspring; asexual gives none', 'Advantage of sexual: variation means some offspring may survive if the environment changes', 'Advantage of asexual: it is faster, needs no mate and can produce many offspring quickly']),
    six('Natural selection and genetic modification', 'Describe how a crop plant could be genetically modified to resist insect pests, and give one concern people have about GM crops.', ['Find the gene for the useful characteristic, e.g. a gene for a toxin that kills insects', 'Cut the gene out using restriction enzymes, which leave sticky ends', 'Cut a vector (e.g. a bacterial plasmid) with the same enzyme', 'Join the gene into the vector using the enzyme ligase', 'Insert the vector into the plant cells so the plants grow with the new gene and make the toxin, giving fewer pests and a bigger yield', 'Concern: genes could spread to wild plants, harmless insects could be affected, or long-term effects on health are not known']),
    six('Health, disease and medicines', 'Cholera is caused by a bacterium. Explain how cholera is spread and how its spread can be reduced.', ['Cholera is spread through water (or food) contaminated with the bacterium', 'It often comes from sewage getting into drinking water', 'It causes diarrhoea, which can spread the bacteria further', 'Treat sewage properly and keep it away from drinking water', 'Make drinking water safe, e.g. by chlorinating or boiling it', 'Good hygiene (washing hands) and, where available, vaccination']),
    six('Health, disease and medicines', 'Describe the stages in developing and testing a new medicine before doctors can prescribe it.', ['A possible drug is discovered (e.g. from plants or made in a laboratory)', 'Preclinical testing on cells and tissues in the laboratory', 'Then testing on live animals, to check it is safe (not toxic) and how well it works', 'Clinical trials: first on a small number of healthy volunteers at low doses, to check safety', 'Then on patients with the disease, to find the best dose and check it works', 'Trials are often double-blind with a placebo, so results are not biased; the drug is then licensed']),
    six('Plant structures and their functions', 'Explain how light intensity, carbon dioxide concentration and temperature can limit the rate of photosynthesis.', ['Photosynthesis uses light energy to turn carbon dioxide and water into glucose and oxygen', 'More light gives a faster rate, until another factor limits it', 'Carbon dioxide is a raw material, so more carbon dioxide gives a faster rate until another factor limits it', 'Temperature affects the enzymes, so the rate rises with temperature', 'Too high a temperature denatures the enzymes and the rate falls', 'The limiting factor is whichever is in shortest supply; growers raise these in greenhouses to increase yield']),
    six('Plant structures and their functions', 'Describe how water moves from the soil to the leaves of a plant and out into the air.', ['Root hair cells absorb water from the soil by osmosis', 'Root hairs give a large surface area for absorption', 'Water moves up the plant through xylem vessels (hollow tubes of dead cells strengthened with lignin)', 'Water evaporates from cells inside the leaf and diffuses out through the stomata', 'This loss of water (transpiration) pulls more water up the xylem: the transpiration stream', 'Transpiration is faster when it is warm, windy, bright or dry']),
    six('Animal coordination, control and homeostasis', 'Explain how oestrogen and progesterone control the menstrual cycle.', ['The cycle lasts about 28 days', 'Oestrogen causes the lining of the uterus to build up (thicken)', 'An egg is released from an ovary (ovulation) around day 14', 'Progesterone keeps the uterus lining thick, ready for a fertilised egg', 'If the egg is not fertilised, progesterone levels fall', 'The lining breaks down and leaves the body (menstruation), and the cycle starts again']),
    six('Animal coordination, control and homeostasis', 'Compare hormonal and barrier methods of contraception.', ['Hormonal methods (e.g. the pill) contain hormones such as oestrogen and progesterone', 'They stop eggs being released (ovulation) and can thicken the mucus at the cervix so sperm cannot get through', 'Barrier methods (e.g. condoms, diaphragms) physically stop sperm reaching the egg', 'Hormonal methods are more effective if used correctly, but the pill must be taken every day and can have side effects', 'Condoms also protect against sexually transmitted infections; hormonal methods do not', 'A judgement on which is better for a given situation']),
    six('Exchange and transport in animals', 'Explain how the heart and blood vessels are adapted to transport blood around the body.', ['Humans have a double circulation: blood passes through the heart twice per circuit', 'The right side of the heart pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body', 'The left ventricle has a thicker muscular wall to pump blood at high pressure around the body', 'Valves in the heart and veins stop blood flowing backwards', 'Arteries have thick, muscular, elastic walls to carry blood at high pressure; veins have thinner walls and a wide lumen', 'Capillaries have walls one cell thick, so substances diffuse quickly between blood and cells']),
    six('Ecosystems and material cycles', 'Fertiliser from a farm washes into a lake. Explain how this can lead to the death of fish (eutrophication).', ['Fertiliser adds nitrates and phosphates to the water', 'Algae grow quickly on the surface (an algal bloom)', 'The algae block light from reaching plants lower down', 'These plants cannot photosynthesise and die', 'Bacteria decompose the dead plants and respire, using up the oxygen in the water', 'Fish cannot get enough oxygen and die'])] },
  { id: 'c3x', subj: 'Science', name: 'Chemistry 6-mark questions (set 3)', mins: 35, qs: [
    six('Extracting metals and equilibria', 'Explain how the method used to extract a metal from its ore depends on the reactivity series.', ['An ore is a rock that contains enough of a metal compound to extract it for profit', 'Very unreactive metals such as gold are found as the metal itself', 'Metals less reactive than carbon (e.g. iron) are extracted by heating the oxide with carbon', 'Carbon removes oxygen from the metal oxide: the metal oxide is reduced', 'Metals more reactive than carbon (e.g. aluminium) must be extracted by electrolysis', 'Electrolysis uses a lot of electricity, so it is expensive; low-grade ores can be treated with biological methods such as bioleaching']),
    six('Extracting metals and equilibria', 'Discuss the advantages and disadvantages of recycling aluminium cans.', ['Metal ores are finite resources, so recycling makes them last longer', 'Less mining, so less damage to landscapes and habitats', 'Recycling aluminium uses much less energy than extracting it by electrolysis', 'Less waste goes to landfill and less carbon dioxide is released', 'Disadvantage: cans must be collected, transported and sorted, which costs money and uses energy', 'A judgement, e.g. that the energy saved outweighs the costs (a life cycle assessment comparison)']),
    six('Extracting metals and equilibria', 'Describe what happens when the reaction in the Haber process reaches dynamic equilibrium, and the conditions used.', ['Nitrogen + hydrogen ⇌ ammonia (N₂ + 3H₂ ⇌ 2NH₃)', 'The reaction is reversible: ammonia can break down into nitrogen and hydrogen again', 'In a closed system the forward and backward reactions end up happening at the same rate', 'At equilibrium the amounts of reactants and products stay constant', 'Conditions: about 450 °C, about 200 atmospheres pressure and an iron catalyst', 'Ammonia is removed by cooling it until it liquefies; unreacted nitrogen and hydrogen are recycled']),
    six('Key concepts in chemistry', 'Compare the properties of ionic compounds and simple molecular substances, and explain them using their bonding.', ['Ionic compounds are giant lattices of positive and negative ions held by strong electrostatic forces', 'So ionic compounds have high melting and boiling points', 'Ionic compounds conduct electricity when melted or dissolved, because the ions are free to move, but not when solid', 'Simple molecular substances have strong covalent bonds within molecules but weak forces between molecules', 'So they have low melting and boiling points (often liquids or gases at room temperature)', 'Simple molecular substances do not conduct electricity, because the molecules have no overall charge']),
    six('Chemical changes', 'Describe how you would investigate how the pH changes when calcium hydroxide powder is added to dilute hydrochloric acid.', ['Measure a fixed volume of dilute hydrochloric acid (e.g. 50 cm³) into a beaker', 'Measure its starting pH with a pH meter or universal indicator paper', 'Add a small measured mass of calcium hydroxide (e.g. 0.3 g) and stir', 'Measure and record the pH after each addition', 'Keep adding until the pH stops changing', 'Plot pH against mass added; the pH rises from about 1 to above 7 once all the acid has been neutralised']),
    six('Chemical changes', 'Explain what happens when molten lead bromide is electrolysed.', ['Lead bromide is an ionic compound made of Pb²⁺ and Br⁻ ions', 'It must be molten so the ions are free to move', 'Positive lead ions move to the negative electrode (cathode)', 'They gain electrons and form lead metal (reduction)', 'Negative bromide ions move to the positive electrode (anode)', 'They lose electrons and form bromine (oxidation), seen as a brown gas']),
    six('States of matter and mixtures', 'Describe how to get pure salt and dry sand from a mixture of salt and sand.', ['Add water to the mixture and stir so the salt dissolves; sand does not dissolve', 'Filter the mixture through filter paper in a funnel', 'The sand stays on the filter paper; rinse it with water and leave it to dry', 'The salt solution (filtrate) passes through', 'Heat the filtrate in an evaporating basin to evaporate some of the water', 'Leave it to cool so salt crystals form (crystallisation), then pat them dry']),
    six('Groups in the periodic table', 'Describe how lithium, sodium and potassium react with water, and explain the trend in reactivity.', ['Each metal reacts with water to make a metal hydroxide (alkaline solution) and hydrogen gas', 'Lithium fizzes steadily', 'Sodium fizzes quickly and melts into a ball that moves around', 'Potassium reacts violently; the hydrogen catches fire with a lilac flame', 'Reactivity increases down the group', 'The outer electron is further from the nucleus and more shielded, so it is lost more easily']),
    six('Groups in the periodic table', 'Describe the tests for hydrogen, oxygen, carbon dioxide and chlorine.', ['Hydrogen: a lighted splint gives a squeaky pop', 'Oxygen: relights a glowing splint', 'Carbon dioxide: bubble it through limewater, which turns milky (cloudy)', 'Chlorine: bleaches damp blue litmus paper (it may turn red first)', 'Each test is carried out on a sample of the gas collected in a test tube', 'Chlorine is toxic, so the test is done in a fume cupboard']),
    six('Groups in the periodic table', 'Explain the trend in reactivity of the halogens and how displacement reactions show it.', ['Chlorine, bromine and iodine are halogens in group 7', 'Reactivity decreases down the group', 'Going down, the outer shell is further from the nucleus, so it is harder to gain an electron', 'A more reactive halogen displaces a less reactive one from a solution of its salt', 'Example: chlorine + potassium bromide → potassium chloride + bromine; the solution turns orange', 'Iodine cannot displace chlorine or bromine, so no reaction happens']),
    six('Rates of reaction and energy changes', 'Explain, using ideas about particles, how increasing temperature and surface area increase the rate of a reaction.', ['Particles must collide to react', 'Collisions must have at least the activation energy to be successful', 'At a higher temperature particles move faster, so they collide more often', 'They also have more energy, so a greater proportion of collisions are successful', 'Smaller pieces (powder) have a larger surface area, so more particles are exposed', 'This gives more frequent collisions, so a faster rate']),
    six('Rates of reaction and energy changes', 'Explain the difference between exothermic and endothermic reactions, using ideas about breaking and making bonds.', ['Exothermic reactions transfer energy to the surroundings, so the temperature rises (e.g. combustion, neutralisation)', 'Endothermic reactions take in energy from the surroundings, so the temperature falls (e.g. thermal decomposition)', 'Breaking bonds takes in energy (endothermic)', 'Making bonds releases energy (exothermic)', 'A reaction is exothermic if more energy is released making bonds than is taken in breaking them', 'A reaction profile shows products lower than reactants for exothermic and higher for endothermic, with the activation energy as the hump']),
    six('Fuels and Earth science', 'Explain how burning fossil fuels can cause climate change and acid rain.', ['Fossil fuels contain hydrocarbons; complete combustion makes carbon dioxide and water', 'Carbon dioxide is a greenhouse gas: it absorbs infrared radiation given off by the Earth', 'More carbon dioxide in the atmosphere raises the average temperature, causing climate change (e.g. sea levels rising, extreme weather)', 'Fuels contain sulfur impurities, which burn to make sulfur dioxide', 'Sulfur dioxide dissolves in rain water to form acid rain, which damages buildings, lakes and trees', 'Incomplete combustion also makes carbon monoxide (toxic) and soot'])] },
  { id: 'p3x', subj: 'Science', name: 'Physics 6-mark questions (set 3)', mins: 35, qs: [
    six('Conservation of energy', "A ball is dropped and bounces. Describe the energy transfers, and explain why the ball does not bounce back to the height it was dropped from.", ['At the start the ball has energy in its gravitational potential energy store', 'As it falls, energy is transferred to its kinetic energy store', 'When it hits the ground and squashes, energy is transferred to its elastic potential store, then back to kinetic as it bounces', 'As it rises, energy goes back to the gravitational potential store', 'Some energy is dissipated to the thermal store of the ball, the ground and the air (air resistance) and as sound', 'Energy is conserved, but less ends up in the gravitational store, so it reaches a lower height']),
    six('Conservation of energy', 'Explain how the rate of energy transfer by heating from a house can be reduced.', ['Energy is lost through the walls, roof, windows and floor and by draughts', 'Loft insulation traps air, which is a poor conductor', 'Cavity wall insulation fills the gap between walls and reduces conduction and convection', 'Double glazing has a gap between two panes that reduces conduction', 'Thicker walls, or materials with a lower thermal conductivity, reduce the rate of transfer', 'Draught proofing stops warm air escaping; less fuel is needed, saving money']),
    six('Conservation of energy', 'Compare renewable and non-renewable energy resources for generating electricity.', ['Non-renewable resources (fossil fuels, nuclear fuel) will run out; renewable ones (wind, solar, hydroelectric, tides, biofuel) will not', 'Burning fossil fuels releases carbon dioxide, which contributes to climate change', 'Nuclear power makes no carbon dioxide but produces radioactive waste', 'Fossil fuel and nuclear power stations are reliable and can supply electricity on demand', 'Wind and solar depend on the weather and time of day, so they are less reliable', 'Hydroelectric is reliable but flooding valleys destroys habitats; a judgement on the best mix']),
    six('Light and the electromagnetic spectrum', 'Describe some uses and dangers of different parts of the electromagnetic spectrum.', ['Radio waves: broadcasting and communications', 'Microwaves: cooking and satellite communication; they can heat body tissue', 'Infrared: heaters, cooking, thermal imaging cameras and remote controls; too much can burn the skin', 'Visible light: seeing, photography and fibre optics', 'Ultraviolet: security marking and sterilising water; it can damage skin cells and eyes and cause skin cancer', 'X-rays and gamma rays: medical imaging and treating cancer; they are ionising and can cause mutations and cancer']),
    six('Waves', 'Explain what happens to a light wave as it passes from air into a glass block at an angle.', ['Light travels more slowly in glass than in air', 'The change of speed at the boundary makes the wave change direction: refraction', 'Entering the glass, the ray bends towards the normal', 'Leaving the glass, it speeds up and bends away from the normal', 'A ray along the normal speeds up or slows down but does not change direction', 'The frequency stays the same, so the wavelength gets shorter in the glass (wave speed = frequency × wavelength)']),
    six('Radioactivity', 'Explain the difference between irradiation and contamination, and describe how people who work with radioactive sources protect themselves.', ['Irradiation is being exposed to radiation from a source outside the body', 'An irradiated object does not become radioactive', 'Contamination is when radioactive atoms get onto or into an object or person', 'Contamination continues until the radioactive material is removed or decays', 'Protection from irradiation: keep a distance (use tongs), use shielding such as lead, and limit the time of exposure', 'Protection from contamination: wear gloves and protective clothing; store sources in lead-lined boxes and wear a dosimeter badge']),
    six('Motion and forces', 'Describe how you could measure the average speed of a trolley rolling down a ramp.', ['Measure the distance the trolley travels down the ramp with a metre rule or tape measure', 'Release the trolley from the same marked point each time, without pushing it', 'Time how long it takes with a stopwatch, or use light gates and a data logger', 'Light gates are better because they remove reaction time errors', 'Average speed = distance ÷ time', 'Repeat several times and calculate a mean, ignoring anomalous results']),
    six('Energy: forces doing work', 'A car brakes and comes to a stop. Explain how work is done and what happens to the energy.', ['The brakes press brake pads against the discs, causing friction', 'The friction force does work on the car: work done = force × distance', 'Energy in the kinetic store of the car decreases to zero', 'This energy is transferred to the thermal store of the brakes, so they get hot', 'Some energy is dissipated to the surroundings by heating and as sound', 'A faster car has more kinetic energy, so more work must be done, needing a longer braking distance or a larger force']),
    six('Forces and their effects', 'Explain the forces on a box resting on the floor, and on the same box being pushed along at a constant speed.', ['At rest, the weight of the box acts downwards', 'The floor pushes up with an equal normal contact force', 'The forces are balanced, so the resultant force is zero and the box stays still', 'When pushed at constant speed, friction acts backwards, opposite the push', 'The push equals the friction, so the resultant force is still zero and the speed does not change', 'If the push were bigger than the friction, there would be a resultant force forwards and the box would accelerate']),
    six('Electricity and circuits', 'Compare series and parallel circuits.', ['A series circuit has one loop; a parallel circuit has separate branches', 'In series, the current is the same everywhere; in parallel, the current splits between branches and the total is the sum', 'In series, the potential difference is shared between components; in parallel, each branch has the full potential difference', 'Adding resistors in series increases the total resistance; adding them in parallel decreases it', 'In series, if one component breaks, everything stops', 'In parallel, each branch can be switched on and off on its own, which is why homes are wired in parallel']),
    six('Electricity and circuits', 'Describe how the resistance of a light-dependent resistor (LDR) and a thermistor changes, and how each could be used.', ['The resistance of an LDR decreases as light intensity increases', 'In the dark an LDR has a high resistance', 'The resistance of a thermistor decreases as temperature increases', 'When resistance falls, more current flows in the circuit', 'An LDR can be used in automatic night lights or street lights', 'A thermistor can be used in thermostats or fire alarms']),
    six('Magnetism and the motor effect', 'Describe how to plot the magnetic field around a bar magnet, and describe the field around a straight wire carrying a current.', ['Put the magnet on a sheet of paper and place a plotting compass near one pole', 'Mark the point the compass needle points to, then move the compass to that point and repeat', 'Join the dots to make a field line, with an arrow from north to south; repeat from other starting points', 'The field is strongest at the poles, where the lines are closest together', 'Around a straight current-carrying wire the field is a set of concentric circles', 'Reversing the current reverses the direction of the field; the field is stronger nearer the wire and with a bigger current']),
    six('Electromagnetic induction', 'Explain how a transformer changes the potential difference of an alternating current.', ['A transformer has a primary coil and a secondary coil wound on an iron core', 'An alternating current in the primary coil makes a changing magnetic field in the core', 'The changing field induces an alternating potential difference in the secondary coil', 'More turns on the secondary than the primary: a step-up transformer increases the potential difference', 'Fewer turns on the secondary: a step-down transformer decreases it', 'It only works with alternating current; for a 100% efficient transformer the power in equals the power out']),
    six('Particle model', 'Use the particle model to explain what happens as a solid is heated until it melts and then boils.', ['In a solid, particles are close together in a regular arrangement and vibrate in fixed positions', 'Heating increases the energy of the particles, so they vibrate more and the temperature rises', 'At the melting point, energy breaks the bonds holding the particles in place: they can move around each other (liquid)', 'During a change of state the temperature stays the same, because energy is used to break bonds (latent heat)', 'At the boiling point, particles gain enough energy to escape and move far apart, fast and randomly (gas)', 'The mass stays the same: only the arrangement and energy of the particles change']),
    six('Forces and matter', 'Explain the difference between elastic and inelastic deformation, using a spring as an example.', ['To stretch, squash or bend an object, more than one force must act on it', 'Elastic deformation: the object returns to its original shape when the forces are removed', 'Inelastic deformation: the object stays permanently changed', 'A spring obeys Hooke\'s law: force = spring constant × extension, so extension is proportional to force', 'Beyond the limit of proportionality the extension is no longer proportional and the spring may not return to its original length', 'Energy stored in a stretched spring is in its elastic potential store'])] }
);

/* English Literature question bank (Nov 2026) for PPP: new essay questions every paper instead of the same two papers.
   Extract questions name the passage (act/scene or stave, first and last words) rather than printing it: read it in your own
   copy first, so no quote is ever learned from a typo. Unseen poems are short, out of copyright and printed in full.
   bank: true keeps this out of the papers list and timed mocks (paperFits); PPP draws on it by topic. */
EXAMS.push((() => {
  /* Edexcel 1ET0 (8 Dec 2026): each Shakespeare and novel item becomes an (a) extract question and a (b) elsewhere-in-the-text question, 20 marks each */
  let pairN = 0;
  const own = (topic, q, extra) => {
    const m = q.match(/^Starting with (.*), explore how (Shakespeare|Dickens) (presents|uses) (.*?)\. Write about/), work = topic === 'Macbeth' ? 'play' : 'novel', id = 'x' + (++pairN);
    const [, passage, who, verb, focus] = m;
    return [[topic, `Read ${passage} in your own copy. Explore how ${who} ${verb} ${focus} in this extract. Refer closely to the language and structure of the extract in your answer.`, { lv: LV.lit20a, look: LOOK.ext }, { mins: 25, pair: id }],
      work === 'novel' /* A Christmas Carol (b) is AO1 only: no context */
        ? [topic, `Explain how ${who} ${verb} ${focus} elsewhere in the novel. In your answer you must consider how this is shown and why it is important.`, { lv: LV.lit20n, look: LOOK.wholeN.concat(extra.filter(x => !/^Context:/.test(x))) }, { mins: 30, pairOf: id }]
        : [topic, `Explain how ${who} ${verb} ${focus} elsewhere in the ${work}. In your answer you must consider how this is shown and why it is important, and refer to the context of the ${work}.`, { lv: LV.lit20b, look: LOOK.whole.concat(extra) }, { mins: 30, pairOf: id }]];
  };
  const je = (q, extra) => ["Journey's End", q + ' You must refer to the context of the play in your answer. (Use quotes from your own copy, checked word for word.)', { lv: LV.lit32, look: LOOK.whole.concat(['Used stage directions as well as dialogue'], extra) }, { mins: 45 }];
  /* the named poem is printed on the real paper: printed here when it is out of copyright, otherwise read from your anthology */
  const pc = (poem, focus, pair, src) => ['Conflict poetry', `${src ? 'Re-read' : 'Read'} "${poem}"${src ? '' : ' in your anthology'}. Choose one other poem from the Conflict anthology. Compare how ${focus} ${/^the effects/.test(focus) ? "are" : "is"} presented in "${poem}" and your chosen poem. In your answer, consider the poetic devices, language, form and structure, and the context of each poem.`, { lv: LV.poem20, look: LOOK.anth.concat([`A strong second poem (e.g. ${pair})`]) }, src ? { src, mins: 35 } : { mins: 35 }];
  const un = (a, b, focus, src, extra) => ['Unseen poetry', `Compare the ways the poets present ${focus} in "${a}" and "${b}". In your answer, compare the ideas in the poems and the poets' use of language, form and structure. Use evidence from both poems.`, { lv: LV.unseen20, look: LOOK.unseen.concat(extra) }, { src, mins: 45 }];
  return { id: 'lit3x', g: 'English Literature', subj: 'English Literature', bank: true, name: 'English Literature question bank', mins: 50,
    src: {
      U1: ['I Wandered Lonely as a Cloud, by William Wordsworth (1807)', `I wandered lonely as a cloud
That floats on high o'er vales and hills,
When all at once I saw a crowd,
A host, of golden daffodils;
Beside the lake, beneath the trees,
Fluttering and dancing in the breeze.

Continuous as the stars that shine
And twinkle on the milky way,
They stretched in never-ending line
Along the margin of a bay:
Ten thousand saw I at a glance,
Tossing their heads in sprightly dance.

The waves beside them danced; but they
Out-did the sparkling waves in glee:
A poet could not but be gay,
In such a jocund company:
I gazed—and gazed—but little thought
What wealth the show to me had brought:

For oft, when on my couch I lie
In vacant or in pensive mood,
They flash upon that inward eye
Which is the bliss of solitude;
And then my heart with pleasure fills,
And dances with the daffodils.`],
      U2: ['Adlestrop, by Edward Thomas (1917)', `Yes. I remember Adlestrop—
The name, because one afternoon
Of heat the express-train drew up there
Unwontedly. It was late June.

The steam hissed. Someone cleared his throat.
No one left and no one came
On the bare platform. What I saw
Was Adlestrop—only the name

And willows, willow-herb, and grass,
And meadowsweet, and haycocks dry,
No whit less still and lonely fair
Than the high cloudlets in the sky.

And for that minute a blackbird sang
Close by, and round him, mistier,
Farther and farther, all the birds
Of Oxfordshire and Gloucestershire.`],
      U3: ['A Poison Tree, by William Blake (1794)', `I was angry with my friend;
I told my wrath, my wrath did end.
I was angry with my foe:
I told it not, my wrath did grow.

And I watered it in fears,
Night and morning with my tears;
And I sunned it with smiles,
And with soft deceitful wiles.

And it grew both day and night,
Till it bore an apple bright;
And my foe beheld it shine,
And he knew that it was mine,

And into my garden stole,
When the night had veiled the pole;
In the morning glad I see
My foe outstretched beneath the tree.`],
      U5: ['London, by William Blake (1794)', `I wander through each chartered street,
Near where the chartered Thames does flow,
And mark in every face I meet
Marks of weakness, marks of woe.

In every cry of every man,
In every infant's cry of fear,
In every voice, in every ban,
The mind-forged manacles I hear.

How the chimney-sweeper's cry
Every blackening church appals;
And the hapless soldier's sigh
Runs in blood down palace walls.

But most through midnight streets I hear
How the youthful harlot's curse
Blasts the new-born infant's tear,
And blights with plagues the marriage hearse.`],
      U6: ['Composed upon Westminster Bridge, September 3, 1802, by William Wordsworth', `Earth has not anything to show more fair:
Dull would he be of soul who could pass by
A sight so touching in its majesty:
This City now doth, like a garment, wear
The beauty of the morning; silent, bare,
Ships, towers, domes, theatres, and temples lie
Open unto the fields, and to the sky;
All bright and glittering in the smokeless air.
Never did sun more beautifully steep
In his first splendour, valley, rock, or hill;
Ne'er saw I, never felt, a calm so deep!
The river glideth at his own sweet will:
Dear God! the very houses seem asleep;
And all that mighty heart is lying still!`],
      H: ['The Man He Killed, by Thomas Hardy (1902)', `Had he and I but met
By some old ancient inn,
We should have sat us down to wet
Right many a nipperkin!

But ranged as infantry,
And staring face to face,
I shot at him as he at me,
And killed him in his place.

I shot him dead because—
Because he was my foe,
Just so: my foe of course he was;
That's clear enough; although

He thought he'd 'list, perhaps,
Off-hand like—just as I—
Was out of work—had sold his traps—
No other reason why.

Yes; quaint and curious war is!
You shoot a fellow down
You'd treat if met where any bar is,
Or help to half-a-crown.`] },
    qs: [
      ...own('Macbeth', "Starting with Act 1 Scene 7, from \"If it were done when 'tis done\" to the end of Macbeth's soliloquy, explore how Shakespeare presents Macbeth's doubts about killing Duncan. Write about how Shakespeare presents Macbeth in this speech, and how he presents Macbeth's ambition in the play as a whole.", ['Ambition as a "vaulting" force that overreaches', 'Context: the Divine Right of Kings, regicide as a sin against God', 'Tracked how his doubts disappear by Act 3 and Act 4']),
      ...own('Macbeth', 'Starting with Act 1 Scene 7, from "We will proceed no further in this business" to the end of the scene, explore how Shakespeare presents the relationship between Macbeth and Lady Macbeth. Write about the relationship in this extract, and in the play as a whole.', ['Lady Macbeth questioning his manhood to persuade him', 'How the relationship changes: he stops confiding in her by Act 3', 'Context: Jacobean ideas about gender and marriage']),
      ...own('Macbeth', "Starting with Act 1 Scene 3, from the witches greeting Macbeth (\"All hail, Macbeth!\") to Banquo's warning about \"instruments of darkness\", explore how Shakespeare presents the supernatural. Write about the supernatural in this extract, and in the play as a whole.", ["The witches' equivocation and paradox", "Banquo's reaction contrasted with Macbeth's", 'Context: King James I and witchcraft (Daemonologie)']),
      ...own('Macbeth', 'Starting with Act 2 Scene 1, from "Is this a dagger which I see before me" to the end of the scene, explore how Shakespeare presents Macbeth\'s state of mind. Write about Macbeth\'s state of mind in this speech, and in the play as a whole.', ['Hallucination and the blurring of reality', 'Dark imagery of night, witchcraft and murder', 'Links to the ghost of Banquo and to his later despair']),
      ...own('Macbeth', 'Starting with Act 5 Scene 1, the sleepwalking scene, explore how Shakespeare presents guilt. Write about how Shakespeare presents guilt in this extract, and in the play as a whole.', ["Lady Macbeth's broken prose, compared with her confident verse in Act 1", 'Blood and washing imagery ("Out, damned spot")', "Macbeth's guilt too: \"Sleep no more\", Banquo's ghost"]),
      ...own('Macbeth', "Starting with Act 1 Scene 2, the Captain's report of the battle, explore how Shakespeare presents violence. Write about how violence is presented in this extract, and in the play as a whole.", ['"Brave Macbeth": violence first presented as heroic', 'How violence becomes murder and tyranny later', "Context: loyalty to the king and the soldier's role"]),
      ...own('Macbeth', "Starting with Act 3 Scene 1, Banquo's soliloquy (\"Thou hast it now\") and Macbeth's \"To be thus is nothing\", explore how Shakespeare presents Banquo as different from Macbeth. Write about Banquo in this extract, and in the play as a whole.", ["Banquo as a foil: he resists the witches' temptation", "Macbeth's fear of Banquo's \"royalty of nature\" and his heirs", 'Context: King James I was said to descend from Banquo']),
      ...own('Macbeth', 'Starting with Act 4 Scene 3, from Ross telling Macduff his family has been killed to the end of the scene, explore how Shakespeare presents masculinity. Write about how masculinity is presented in this extract, and in the play as a whole.', ['"But I must also feel it as a man": grief as part of being a man', "Contrast with Lady Macbeth's idea of manhood in Act 1", 'Macduff as a just avenger']),
      ...own('Macbeth', "Starting with Act 5 Scene 5, from Macbeth hearing of the Queen's death to the end of his \"Tomorrow, and tomorrow, and tomorrow\" speech, explore how Shakespeare presents Macbeth's feelings near the end of the play. Write about Macbeth in this extract, and how he changes across the play.", ['Nihilism: life as "a tale told by an idiot"', 'Theatre and shadow imagery', 'Contrast with the ambitious Macbeth of Act 1']),
      ...own('Macbeth', 'Starting with Act 4 Scene 3, where Malcolm and Macduff describe Scotland under Macbeth, explore how Shakespeare presents kingship. Write about kingship in this extract, and in the play as a whole.', ['The "king-becoming graces" Malcolm lists', 'Duncan and Edward the Confessor as good kings; Macbeth as a tyrant', 'Context: the Divine Right of Kings and the Great Chain of Being']),
      ...own('Macbeth', "Starting with Act 1 Scene 4, from Duncan's \"There's no art to find the mind's construction in the face\" to Macbeth's \"Stars, hide your fires\", explore how Shakespeare presents appearance and reality. Write about this theme in this extract, and in the play as a whole.", ['Dramatic irony: Duncan trusts Macbeth just after being betrayed by Cawdor', 'Light and dark imagery in "Stars, hide your fires"', "\"Look like the innocent flower, but be the serpent under't\" (Act 1 Scene 5)"]),
      ...own('A Christmas Carol', 'Starting with Stave 1, where the two gentlemen collect for charity ("Are there no prisons?"), explore how Dickens presents attitudes to the poor. Write about this extract, and the novella as a whole.', ['Scrooge echoing harsh views of the time: "decrease the surplus population"', 'Context: the 1834 Poor Law and workhouses', "How Scrooge's words are thrown back at him later"]),
      ...own('A Christmas Carol', "Starting with Stave 1, from Marley's Ghost explaining his chain (\"I wear the chain I forged in life\") to his warning about the three spirits, explore how Dickens presents regret. Write about regret in this extract, and in the novella as a whole.", ['The chain as a symbol of greed and selfishness', '"Mankind was my business": social responsibility', 'Gothic elements and their effect on Scrooge']),
      ...own('A Christmas Carol', "Starting with Stave 2, Fezziwig's Christmas party, explore how Dickens presents employers and their responsibilities. Write about this extract, and the novella as a whole.", ["Fezziwig's generosity and its effect on his workers", 'Contrast with how Scrooge treats Bob Cratchit', "Context: working conditions and Dickens's own childhood work"]),
      ...own('A Christmas Carol', 'Starting with Stave 2, from Belle releasing Scrooge from their engagement ("Another idol has displaced me") to the end of that scene, explore how Dickens presents the effects of greed. Write about this extract, and the novella as a whole.', ['The "golden" idol: money replacing love', "Scrooge's pain as he watches the past", 'How the past begins his transformation']),
      ...own('A Christmas Carol', "Starting with Stave 3, the Cratchits' Christmas dinner, explore how Dickens presents family. Write about this extract, and the novella as a whole.", ['Happiness despite poverty', "Fred's family and Christmas at his house", "Scrooge's isolation compared with family warmth"]),
      ...own('A Christmas Carol', "Starting with Stave 3, from Scrooge asking whether Tiny Tim will live to the Ghost repeating Scrooge's words about the \"surplus population\", explore how Dickens uses Tiny Tim. Write about this extract, and the novella as a whole.", ['Tiny Tim as a symbol of the vulnerable poor', "Scrooge's words used against him", 'Stave 5: "to Tiny Tim, who did NOT die, he was a second father"']),
      ...own('A Christmas Carol', 'Starting with Stave 3, the end of the stave where the Ghost shows Scrooge the children Ignorance and Want, explore how Dickens presents the dangers of ignoring poverty. Write about this extract, and the novella as a whole.', ['Ignorance and Want as allegorical figures', '"Beware this boy": a warning to readers', "Context: Dickens's campaigning against child poverty and lack of education"]),
      ...own('A Christmas Carol', 'Starting with Stave 4, Scrooge at his own gravestone, explore how Dickens presents fear. Write about this extract, and the novella as a whole.', ['The silent Ghost of Christmas Yet to Come and the Gothic setting', "Scrooge's pleading and promises", 'Fear as what finally changes him']),
      ...own('A Christmas Carol', 'Starting with Stave 5, from Scrooge waking up ("I am as light as a feather") to his meeting with the boy in the street, explore how Dickens presents Scrooge\'s transformation. Write about this extract, and the novella as a whole.', ['Similes and exclamations showing joy', 'Contrast with the "tight-fisted" Scrooge of Stave 1', 'Redemption and the Christian message of Christmas']),
      ...own('A Christmas Carol', "Starting with Stave 1, Fred's visit to Scrooge's office, explore how Dickens presents the spirit of Christmas. Write about this extract, and the novella as a whole.", ['Fred\'s speech: Christmas as "a kind, forgiving, charitable, pleasant time"', 'Scrooge\'s "Bah! Humbug!"', 'Christmas values across the novella']),
      je("How does Sherriff present Raleigh's feelings about Stanhope and how they change during the play?", ["Raleigh's hero-worship from school", "The letter scene and Stanhope's fear of being exposed", "Raleigh's death and the end of their relationship"]),
      je('How does Sherriff present Osborne as important to the other officers?', ['Osborne as "Uncle", a calm father figure', 'His conversation with Raleigh before the raid (Alice in Wonderland)', 'The effect of his death on Stanhope']),
      je("How does Sherriff present fear in Journey's End?", ['Hibbert and his "neuralgia"', "Stanhope's drinking as a way of coping with fear", 'The tension before the attack']),
      je("How does Sherriff present ideas about social class in Journey's End?", ['Trotter as a working-class officer; his food and humour', 'Mason the servant and the comedy of the food', 'Context: officers from public schools']),
      je("How does Sherriff present the futility of war in Journey's End?", ["The raid: the colonel's orders and the cost", "Osborne's death for little gain", 'The ending: the dugout collapses']),
      je('How does Sherriff present the ways the soldiers cope with life in the trenches?', ['Food, routine, humour and small talk', "Alcohol: Stanhope's whisky", 'Avoiding talk of death and danger']),
      je("How does Sherriff present friendship in Journey's End?", ["Stanhope and Osborne's trust", 'Stanhope and Raleigh at the end', 'Comradeship between officers of different backgrounds']),
      je('How does Sherriff use the setting of the dugout to present life at the front?', ['Stage directions describing the dark, cramped dugout', 'Candles, the steps up to the trench and sounds offstage', 'The final collapse of the dugout']),
      je('How does Sherriff present Stanhope as a leader?', ['His care for his men and his officers', 'His strictness, e.g. with Hibbert', 'The strain of command and his drinking']),
      pc('A Poison Tree', 'anger', 'The Man He Killed, Cousin Kate, The Destruction of Sennacherib', 'U3'),
      pc('The Man He Killed', 'the effects of war on ordinary soldiers', 'Exposure, The Charge of the Light Brigade, A Poison Tree', 'H'),
      pc('Extract from The Prelude', 'the power of nature', 'Exposure, The Destruction of Sennacherib, A Poison Tree'),
      pc('Exposure', 'suffering in war', 'The Man He Killed, The Charge of the Light Brigade, War Photographer'),
      pc('The Charge of the Light Brigade', 'the reality of war', 'Exposure, The Man He Killed, The Destruction of Sennacherib'),
      pc('Cousin Kate', 'betrayal', 'A Poison Tree, Catrin, The Class Game'),
      pc('Poppies', 'loss and grief', 'War Photographer, What Were They Like?, Catrin'),
      pc('Catrin', 'conflict within a family', 'Poppies, Cousin Kate, A Poison Tree'),
      pc('Half-caste', 'identity', 'No Problem, The Class Game, Belfast Confetti'),
      pc('No Problem', 'prejudice', 'Half-caste, The Class Game, Cousin Kate'),
      pc('The Class Game', 'social class', 'Cousin Kate, Half-caste, No Problem'),
      pc('War Photographer', 'the suffering of civilians in war', 'What Were They Like?, Belfast Confetti, Poppies'),
      pc('Belfast Confetti', 'the confusion of conflict', 'War Photographer, Exposure, What Were They Like?'),
      pc('What Were They Like?', 'the effects of war on a people and their culture', 'War Photographer, Belfast Confetti, The Destruction of Sennacherib'),
      un('I Wandered Lonely as a Cloud', 'Adlestrop', 'a remembered moment in nature', ['U1', 'U2'], ['Lively movement in the daffodils against stillness in Adlestrop', 'Endings that widen out: memory in one, the birds of two counties in the other']),
      un('London', 'Composed upon Westminster Bridge', 'the city of London', ['U5', 'U6'], ["Blake's repetition (\"every\", \"marks\") against Wordsworth's sonnet of calm", 'Sounds of suffering in one, silence and sleep in the other'])]};
})());
