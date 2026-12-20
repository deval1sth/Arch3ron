/* Week sheet (11.18.32): one printable sheet of this week's fix-ups to do on paper. Topics come from the fix queue (in
   fixRanked order) and then from the topics you got wrong in the last 7 days (S.tc.mlog, written by forecast.js). Every
   question is freshly generated, so it practises the skill rather than repeating the exact question. Answers and methods
   are on their own page at the end. Uses the same print box and paper styles as desk.js printPaper. */
function weekSheetTopics(max = 12) {
  const since = addDays(-7), ML = (S.tc && S.tc.mlog) || {}, out = [];
  const add = (id, why) => { if (out.length < max && LEARN.TOPIC[id] && !S.hidden[id] && !out.some(o => o.id === id)) out.push({ id, why }); };
  for (const o of fixRanked()) add(o.x.id, 'fix');
  Object.keys(ML).filter(id => Array.isArray(ML[id]) && ML[id][2] >= since).sort((a, b) => (ML[a][2] < ML[b][2] ? 1 : -1)).forEach(id => add(id, 'week'));
  return out;
}
function weekSheet() {
  const topics = weekSheetTopics();
  if (!topics.length) { toast('Nothing to print yet: your fix queue is empty and nothing was missed this week'); return; }
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const qs = [];
  for (const t of topics) {
    let q = null; try { q = LEARN.gen(t.id, fixLv(t.id) || (LEARN.LEVELLED.has(t.id) ? levelOf(t.id) : undefined)); } catch (_) { q = null; }
    if (q && q.q) qs.push({ t, q });
  }
  if (!qs.length) { toast('Could not make questions for these topics'); return; }
  const mon = addDays(-6), work = typeof PADWORK !== 'undefined' ? PADWORK.all() : {};
  let out = `<section class="ws-head"><p class="pp-brand">Archeron · week sheet</p><h1>This week's fix-ups</h1>
    <p class="ws-sub">${esc(fmtDate(mon))} to ${esc(fmtDate(dkey()))} · ${qs.length} question${qs.length > 1 ? 's' : ''} · new numbers, same skills</p>
    <p class="ws-sub">From your fix queue first, then the topics you got wrong this week. Show your working. Answers and methods are on the last page.</p></section><section class="pp-qs">`;
  qs.forEach(({ t, q }, i) => {
    const pic = typeof DEMO !== 'undefined' && DEMO.picOf(q), pe = pic && typeof PIC !== 'undefined' ? PIC.el(pic) : null;
    const mcq = q.kind === 'mcq' ? `<ul class="pp-mcq">${q.options.map((o, k) => `<li><span class="pp-box"></span><b>${'ABCD'[k]}</b> ${esc(o)}</li>`).join('')}</ul>` : '';
    const lines = mcq ? 0 : q.kind === 'def' ? 4 : LEARN.trackOf(t.id) === 'maths' || q.kind === 'num' ? 5 : 2;
    const note = t.why === 'fix' ? 'fix queue' : 'missed this week', prev = work[t.id] ? ' · you have saved working for this one in the app' : '';
    out += `<div class="pp-q"><p class="pp-qh"><b>${i + 1}</b> <span>${esc(LEARN.name(t.id))} · ${note}${prev}</span></p><p class="pp-qt">${esc(q.q)}</p>${pe ? `<div class="pp-fig">${pe.outerHTML}</div>` : ''}${mcq}${'<div class="pp-ln"></div>'.repeat(lines)}${q.kind !== 'mcq' && q.kind !== 'def' ? `<p class="pp-ans">Answer ${esc(q.pre || '')} ______________________ ${esc(q.suf || '')}</p>` : ''}</div>`;
  });
  out += `</section><section class="ws-key"><p class="pp-brand">Answers and methods</p><h2>Check your sheet</h2><p class="ws-sub">Mark each one. Anything still wrong, practise it in the app: it is already in your fix queue or comes back in Focus.</p><ol class="ws-ans">`;
  for (const { q } of qs) out += `<li><p><b>${esc(q.kind === 'mcq' ? 'ABCD'[q.a] + ': ' + q.options[q.a] : q.show)}</b></p>${q.steps && q.steps.length && q.kind !== 'mcq' ? `<ol class="ws-steps">${q.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}</li>`;
  out += '</ol></section>';
  let box = document.getElementById('print'); if (!box) { box = h('div', { id: 'print' }); document.body.append(box); }
  box.innerHTML = out; document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); box.innerHTML = ''; removeEventListener('afterprint', done); };
  addEventListener('afterprint', done);
  setTimeout(() => print(), 60);
}
ACT.weekSheet = () => weekSheet();
