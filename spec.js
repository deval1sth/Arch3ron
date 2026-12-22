/* Archeron · which science is on your course (11.19.1). The science banks were partly written for AQA and for Higher, so
   Edexcel Combined Science (1SC0) students were asked things their exam cannot ask. Checked line by line against the 1SC0
   specification (Issue 6) and the text of 48 real Foundation papers, 22 Dec 2026.
   H = Higher tier only: hidden on Foundation. X = separate sciences, or not in Edexcel Combined at all: hidden on both tiers.
   Nothing is deleted: a hidden fact keeps its memory in S.items and comes back if the tier or board is changed in set-up.
   Only used when set-up says Combined Science with Edexcel; everyone else still sees every question
   (the study guides themselves were corrected for everyone).
   Each entry is the exact prompt (bank fact) or term (key term). SPEC.selfTest() proves every one still matches. */
'use strict';
const SPEC = (() => {
  const H = {
    'b-hormones': ['Gland that releases insulin and glucagon', 'Hormone that raises blood glucose', 'Hormone that causes eggs to mature in the ovaries', 'Hormone that triggers the release of an egg'],
    'q2-b-homeostasis': ['Which hormone controls the menstrual cycle and causes egg release', 'What does adrenaline do', 'What does thyroxine control', 'What is a negative feedback system'],
    'd-b-homeostasis': ['Adrenaline', 'Thyroxine', 'FSH', 'LH', 'Negative feedback'],
    'd-c-changes': ['Strong acid'],
    'q2-p-forces': ['What is momentum'],
    'd-p-forces': ['Free body diagram'],
    'd-p-waves': ['Motor effect']
  };
  const X = {
    'b-digestion': ['Organ that makes bile', 'Organ that stores bile', 'Turns purple when protein is present', 'Turns brick-red when heated with sugars', 'Turns red when lipids are present', 'Where most digested food is absorbed into the blood', 'Finger-like projections that increase surface area in the small intestine'],
    'b-heart': ['Group of cells in the right atrium that sets the resting heart rate'],
    'b-plants': ['Leaf layer where most photosynthesis happens'],
    'b-immune': ['Chemicals that neutralise toxins made by bacteria', 'Heart drug that comes from foxglove', 'Painkiller that originally came from willow', 'Antibiotic discovered by Alexander Fleming'],
    'b-ecology': ['Organisms adapted to live in extreme conditions'],
    'c-bonding': ['A mixture of a metal with other elements'],
    'q2-b-organisation': ['What does bile do', 'Where is bile made', 'Which test shows protein', 'Which test shows sugar'],
    'q2-b-infection': ['Which drug came from the heart plant foxglove', 'Which drug comes from willow'],
    'q2-c-bonding': ['What is an alloy', 'Why are alloys harder than pure metals'],
    'q2-p-particles': ['What is internal energy'],
    'q2-p-waves-magnets': ['What is the law of reflection'],
    'd-b-organisation': ['Digestive system', 'Bile', 'Pacemaker', 'Benign tumour', 'Malignant tumour'],
    'd-b-disease': ['Antitoxin', 'Herd immunity'],
    'd-b-genetics': ['Embryo screening', 'Binomial system'],
    'd-b-ecology': ['Extremophile', 'Peat bog'],
    'd-c-bonding': ['Alloy'],
    'd-c-changes': ['Cryolite'],
    'd-c-organic': ['Carbon footprint', 'Global dimming', 'Sustainable development'],
    'd-p-particles': ['Internal energy']
  };
  const H_TOPICS = ['p-momentum'], H_CARDS = { phy: ['Momentum'] }, X_SEQ = ['The journey of a meal'];
  const NONE = new Set(), join = (...L) => { const o = {}; for (const l of L) for (const [id, v] of Object.entries(l)) o[id] = new Set([...(o[id] || []), ...v]); return o; };
  const SETS = { F: join(H, X), H: join(X) };
  /* 'F' or 'H' for an Edexcel Combined student, else '' (no filter). S does not exist yet while the app is loading. */
  function mode(me) {
    if (me === undefined) { try { me = S.me; } catch (e) { me = null; } }
    const c = me && Array.isArray(me.subs) && me.subs.find(s => s && s.id === 'combined');
    return !c || c.board !== 'Edexcel' ? '' : c.tier === 'Foundation' ? 'F' : 'H';
  }
  const off = id => { const m = mode(); return (m && SETS[m][id]) || NONE; };
  const isOff = (id, prompt) => off(id).has(prompt);
  /* mock papers are always built as Edexcel Combined, whatever set-up says */
  const notOnPaper = (id, prompt, hi) => { const s = SETS[hi ? 'H' : 'F'][id]; return !!s && s.has(prompt); };
  const topicOff = (id, me) => mode(me) === 'F' && H_TOPICS.includes(id);
  /* a guide's or lesson's practice topics: a Higher-only drill shows on Foundation only if it was switched back on in Settings */
  const topics = l => l.filter(t => !(topicOff(t) && S.hidden[t]));
  const cardOff = (deck, front) => mode() === 'F' && (H_CARDS[deck] || []).includes(front);
  const seqOff = s => !!mode() && X_SEQ.includes(s.title);
  /* guides: a section headed "… (Higher only)" is left out on Foundation, up to the next heading, tip, mistake or quick check */
  function guide(body) {
    if (mode() !== 'F' || !body.includes('(Higher only)')) return body;
    let skip = false;
    return body.split('\n').filter(l => { if (/^## /.test(l)) skip = /\(Higher only\)\s*$/.test(l); else if (/^[!*?] /.test(l)) skip = false; return !skip; }).join('\n');
  }
  /* short explanations: everything after "[H]" is the Higher part */
  const trim = t => { const i = t.indexOf('[H]'); return i < 0 ? t : mode() === 'F' ? t.slice(0, i).trim() : t.replace('[H]', ' '); };
  /* saves made before 11.19.1: hide the Higher-only drill once; it can be switched back on in Settings */
  function settle() {
    if (mode() !== 'F') return;
    if (!S.tc || typeof S.tc !== 'object' || Array.isArray(S.tc)) S.tc = {};
    if (S.tc.spec1) return;
    S.tc.spec1 = 1;
    for (const id of H_TOPICS) S.hidden[id] = true;
    S.queue = S.queue.filter(x => !H_TOPICS.includes(x.id));
    save();
  }
  function selfTest() {
    const bad = [], src = Object.assign({}, BANKS, DEFS); let n = 0;
    for (const [id, v] of [...Object.entries(H), ...Object.entries(X)]) for (const p of v) {
      n++; const hits = src[id] ? src[id][2].split('\n').filter(l => l.split('|')[0].trim() === p).length : 0;
      if (hits !== 1) bad.push(`${id}: ${p} (${hits})`);
    }
    for (const id of H_TOPICS) if (!LEARN.TOPIC[id]) bad.push('topic ' + id);
    for (const [d, v] of Object.entries(H_CARDS)) for (const f of v) if (!DECKS[d].cards.some(c => c[0] === f)) bad.push('card ' + f);
    if (typeof SEQS !== 'undefined') for (const t of X_SEQ) if (!SEQS.some(s => s.title === t)) bad.push('order ' + t);
    return { items: n, bad };
  }
  return { mode, off, isOff, notOnPaper, topicOff, topics, cardOff, seqOff, guide, trim, settle, selfTest, lists: { H, X } };
})();
/* a hidden fact already learned still counts in progress totals, so a number that went up never goes down */
LEARN.setScope(SPEC.off, SPEC.mode, k => { try { return learned(k); } catch (e) { return false; } });
