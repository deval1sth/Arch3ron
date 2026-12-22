/* Archeron · merging two saves, and optional auto sync between devices through a private GitHub repository.
   Runo asked for both on 10 Dec 2026 (a new iPad next to the PC). Loaded last: it only adds functions and buttons.

   Merging never throws progress away. Two copies of the same save are combined part by part:
   - totals that only count up (XP, sets, minutes, questions per day, per-fact counts) keep what both devices added;
   - lists with ids (papers, mistakes, plans, notes, the fix queue) are joined by id;
   - set-up and settings (subjects, the weekly plan, theme, timer, an unfinished paper) come from the device that changed
     them, and from this device when both did.
   With sync on, the last copy both devices agreed on (the "base", kept in IndexedDB) shows what each side changed since,
   so totals add up exactly and things deleted on one device stay deleted. A backup-file merge has no base: totals then
   take the larger of the two, so a backup merged twice never counts anything twice.

   Sync talks only to api.github.com (index.html's connect-src allows it) and only once the user has typed in a repository
   and a token on this device. The token stays in this device's storage, never in the save or a backup file. */
'use strict';

/* ---------- merging ---------- */
const MERGE_PICK = ['me', 'plan', 'timer', 'profile', 'exam', 'mp', 'sess', 'resume', 'daily', 'mock', 'theme', 'mode', 'motion', 'sound', 'text', 'seb',
  'bgfx', 'dailyStreak', 'deload', 'achV', 'wrapSeen', 'motionHint', 'guided', 'backupSnooze'];
const MERGE_SUM = ['xp', 'focusSets', 'focusMin', 'learnOk', 'quoteOk', 'fixedCount'];
const mjson = v => JSON.stringify(v);
const meq = (x, y) => x === y || mjson(x) === mjson(y);
const mobj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const mnum = v => Number.isFinite(+v) ? +v : 0;
/* a total both devices added to: base + what each added; with no base, the larger (never counts anything twice) */
const msum = (b, x, y) => b === null ? Math.max(mnum(x), mnum(y)) : Math.max(mnum(x), mnum(y), mnum(x) + mnum(y) - mnum(b));
/* one whole value (a setting, the plan, an unfinished paper): the side that changed it; this device when both did */
function mpick(b, x, y, hb) {
  if (meq(x, y)) return x;
  if (hb) { if (meq(x, b)) return y; if (meq(y, b)) return x; }
  return x === undefined || x === null ? y : x;
}
function mlist(b, x, y, hb) {
  const bl = Array.isArray(b) ? b : [];
  if (x.every(v => typeof v === 'boolean') && y.every(v => typeof v === 'boolean')) /* ticks: a tick on either device counts */
    return Array.from({ length: Math.max(x.length, y.length) }, (_, i) => !!x[i] || !!y[i]);
  /* a short record read by position ([answered, right, day], minutes in each hour): merged place by place, never as a set
     (15 Dec 2026: [3, 2, '2026-12-15'] and [3, 3, '2026-12-14'] came out as [3, 2, '2026-12-15', '2026-12-14']) */
  const prim = a => a.every(v => v === null || typeof v !== 'object');
  if (x.length === y.length && x.length <= 24 && prim(x) && prim(y) && [...x, ...y].some(v => typeof v === 'number' || isKey(v))) {
    const bt = Array.isArray(b) && b.length === x.length ? b : [];
    return x.map((v, i) => mgen(bt[i], v, y[i], hb));
  }
  const ided = a => a.every(v => mobj(v) && v.id != null);
  if (!(ided(x) && ided(y))) { /* a list of values, repeats allowed (the review log has the same answer twice in a day): each value
       as many times as both devices added it, less any removed since the base; with no base, the larger count */
    const cnt = a => a.reduce((m, v) => { const k = mjson(v); m.set(k, (m.get(k) || 0) + 1); return m; }, new Map());
    const cb = cnt(bl), cx = cnt(x), cy = cnt(y), done = new Map(), out = [];
    const want = k => hb ? Math.max(0, (cx.get(k) || 0) + (cy.get(k) || 0) - (cb.get(k) || 0)) : Math.max(cx.get(k) || 0, cy.get(k) || 0);
    for (const v of [...x, ...y]) { const k = mjson(v), n = done.get(k) || 0; if (n < want(k)) { out.push(v); done.set(k, n + 1); } }
    return out;
  }
  const keyOf = v => String(v.id);
  const bm = new Map(bl.map(v => [keyOf(v), v])), xm = new Map(x.map(v => [keyOf(v), v])), ym = new Map(y.map(v => [keyOf(v), v]));
  /* gone from one device and unchanged on the other since the base: deleted there, so it stays deleted */
  const gone = (k, v) => hb && bm.has(k) && meq(bm.get(k), v);
  const out = [];
  for (const [k, v] of xm) { if (ym.has(k)) out.push(mgen(bm.get(k), v, ym.get(k), hb)); else if (!gone(k, v)) out.push(v); }
  for (const [k, v] of ym) if (!xm.has(k) && !gone(k, v)) out.push(v);
  if (out.length && out.every(v => mobj(v) && typeof v.id === 'number')) out.sort((p, q) => p.id - q.id); /* ids are times: keeps papers and mistakes in order */
  return out;
}
/* everything else, part by part */
function mgen(b, x, y, hb) {
  if (meq(x, y)) return x;
  if (x === undefined) return hb && meq(y, b) ? undefined : y;
  if (y === undefined) return hb && meq(x, b) ? undefined : x;
  if (hb) { if (meq(x, b)) return y; if (meq(y, b)) return x; }
  if (mobj(x) && mobj(y)) {
    const o = {};
    for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) { const v = mgen(mobj(b) ? b[k] : undefined, x[k], y[k], hb); if (v !== undefined) o[k] = v; }
    return o;
  }
  if (Array.isArray(x) && Array.isArray(y)) return mlist(b, x, y, hb);
  if (typeof x === 'number' && typeof y === 'number') return Math.max(x, y);
  if (isKey(x) && isKey(y)) return x > y ? x : y;
  if (typeof x === 'boolean' && typeof y === 'boolean') return x || y;
  return x;
}
/* x = this device, y = the other copy, base = the last copy both agreed on (null for a backup file). All three are saves
   as normalize() writes them. Returns raw data: run it through normalize() before use. */
function mergeSaves(x, y, base) {
  const hb = mobj(base), B = hb ? base : {}, bv = v => hb ? (v === undefined ? 0 : v) : null;
  const out = mgen(hb ? B : undefined, x, y, hb);
  for (const k of MERGE_PICK) { const v = mpick(B[k], x[k], y[k], hb); if (v === undefined) delete out[k]; else out[k] = v; }
  for (const k of MERGE_SUM) out[k] = msum(bv(B[k]), x[k], y[k]);
  const sx = mobj(x.stat) ? x.stat : {}, sy = mobj(y.stat) ? y.stat : {}, sb = mobj(B.stat) ? B.stat : {};
  out.stat = {}; for (const k of new Set([...Object.keys(sx), ...Object.keys(sy)])) out.stat[k] = k === 'bestRun' ? Math.max(mnum(sx[k]), mnum(sy[k])) : msum(bv(sb[k]), sx[k], sy[k]);
  const each = (name, fn) => { const X = mobj(x[name]) ? x[name] : {}, Y = mobj(y[name]) ? y[name] : {}, Bn = mobj(B[name]) ? B[name] : {};
    for (const k of Object.keys(X)) if (k in Y && mobj(out[name]) && k in out[name]) out[name][k] = fn(Bn[k], X[k], Y[k], k); };
  each('why', (b, p, q) => Math.round(msum(bv(b), p, q)));
  /* per fact: [answered, right, right in a row, last day]: the counts add up, the run comes from the most recent answer */
  each('items', (b, p, q) => { if (!Array.isArray(p) || !Array.isArray(q)) return p || q; const bb = Array.isArray(b) ? b : [], late = q[3] > p[3] || (q[3] === p[3] && q[0] > p[0]) ? q : p;
    return [msum(bv(bb[0]), p[0], q[0]), msum(bv(bb[1]), p[1], q[1]), late[2], Math.max(p[3], q[3])]; });
  each('skill', (b, p, q) => { if (!mobj(p) || !mobj(q)) return p || q; const bb = mobj(b) ? b : {}, late = mnum(q.n) > mnum(p.n) ? q : p;
    return { n: msum(bv(bb.n), p.n, q.n), ok: msum(bv(bb.ok), p.ok, q.ok), best: Math.max(mnum(p.best), mnum(q.best)), run: late.run, rec: late.rec }; });
  each('days', (b, p, q, k) => {
    const d = Object.assign({}, out.days[k]), bb = mobj(b) ? b : {};
    if (p.qa != null || q.qa != null) { d.qa = msum(bv(bb.qa), p.qa, q.qa); d.qr = Math.min(d.qa, msum(bv(bb.qr), p.qr, q.qr)); }
    for (const f of ['ev', 't']) { const P = mobj(p[f]) ? p[f] : {}, Q = mobj(q[f]) ? q[f] : {}, Bf = mobj(bb[f]) ? bb[f] : {}, keys = new Set([...Object.keys(P), ...Object.keys(Q)]);
      if (keys.size) d[f] = Object.fromEntries([...keys].map(k => [k, msum(bv(Bf[k]), P[k], Q[k])])); }
    const starts = [p, q].flatMap(o => Array.isArray(o.studyStarts) ? o.studyStarts : []); /* times study began, from both devices (never merged place by place) */
    if (starts.length) d.studyStarts = [...new Set(starts)].sort((m, n) => m - n).slice(-12);
    return d;
  });
  return out;
}
/* nothing studied yet on this device (a fresh install, maybe just set up): the other copy is taken whole, set-up included */
const saveIsEmpty = s => !s.xp && !Object.keys(s.days || {}).length && !(s.scores || []).length && !Object.keys(s.items || {}).length;

/* Restore → Merge: the picked backup joins this device's progress instead of replacing it */
ACT.impMerge = () => {
  if (!RESTORE) return; const R = RESTORE, before = JSON.stringify(S);
  const other = normalize(R.data); if (normSkipped.length) { toast('Part of that backup could not be read, so nothing was merged. Replace still works.'); return; }
  const merged = normalize(saveIsEmpty(S) ? other : mergeSaves(JSON.parse(before), JSON.parse(JSON.stringify(other)), null));
  if (normSkipped.length) { toast('Those two saves could not be merged, so nothing changed'); return; }
  SNAPS.before('merge', before); /* this device's progress as it was stays under Safety copies */
  S = merged; RESTORE = null; DRAFT.grades = null; save(); checkAch(true);
  if (R.aside) try { localStorage.removeItem(R.aside); } catch (e) {}
  toast('Merged: both sets of progress are here now'); render();
};

/* ---------- auto sync through a private GitHub repository ---------- */
const SYNC = (() => {
  const CK = K + '-sync', API = 'https://api.github.com', PATH = 'archeron-save.json', WAIT = 30000;
  let cfg = null; try { const c = JSON.parse(read(CK)); if (c && /^[\w.-]+\/[\w.-]+$/.test(c.repo) && c.token) cfg = c; } catch (e) {}
  const st = { busy: false, again: false, err: '', at: cfg ? num(cfg.at) : 0, timer: 0, checking: false };
  /* the base: the last copy this device and the repository agreed on, with its GitHub sha. In IndexedDB, so it never takes the
     save's own room in localStorage. No IndexedDB just means every sync merges like a backup file (nothing is lost). */
  const idb = (mode, fn) => new Promise((ok, no) => {
    const q = indexedDB.open('archeron-sync', 1); q.onupgradeneeded = () => q.result.createObjectStore('base'); q.onerror = () => no(q.error);
    q.onsuccess = () => { const t = q.result.transaction('base', mode), r = fn(t.objectStore('base')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); };
  });
  let memBase = null; /* the same, in memory: a retry in this visit stays right even where IndexedDB is missing */
  const getBase = () => idb('readonly', s => s.get(K)).catch(() => null).then(b => b || memBase);
  const setBase = (sha, json) => { memBase = { sha, json }; memPending = null; return idb('readwrite', s => { s.put({ sha, json }, K); s.delete(K + '-pending'); }) /* settled: an old upload must never become the base again */.catch(() => null); };
  const dropBase = () => { memBase = memPending = null; return idb('readwrite', s => { s.delete(K); s.delete(K + '-pending'); }).catch(() => null); };
  /* the copy being uploaded, kept before it is sent. If GitHub saved it but the reply was lost (the page froze, the network
     dropped), the next sync finds it in the repository and takes it as the base, instead of merging this device's own
     progress in a second time. Git names each file version by a hash of its bytes, so this device can work that name out. */
  let memPending = null;
  const blobSha = async json => { const u = new TextEncoder().encode(json), head = new TextEncoder().encode('blob ' + u.length + '\0'), all = new Uint8Array(head.length + u.length);
    all.set(head); all.set(u, head.length); return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map(b => b.toString(16).padStart(2, '0')).join(''); };
  async function landed(rem, base, refused) {
    const p = await getPending(); if (!p || !rem || (base && (base.sha === rem.sha || base.json === p))) return base;
    const sha = await blobSha(p);
    if (sha !== rem.sha) {
      if (refused) return base; /* GitHub just turned it down */
      const r = await gh(`/repos/${cfg.repo}/git/blobs/${sha}`);
      if (r.status === 404) return base; /* it never got there */
      if (!r.ok) throw fail(r); /* no clear answer: wait, rather than guess and count twice */
    }
    await setBase(sha, p); return { sha, json: p };
  }
  const getPending = () => idb('readonly', s => s.get(K + '-pending')).catch(() => null).then(p => p || memPending);
  const setPending = json => { memPending = json; return idb('readwrite', s => s.put(json, K + '-pending')).catch(() => null); };
  const b64e = s => { const u = new TextEncoder().encode(s); let t = ''; for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(t); };
  const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g, '')), c => c.charCodeAt(0)));
  const gh = (path, opt = {}, c = cfg) => fetch(API + path, Object.assign({ cache: 'no-store' }, opt, { headers: Object.assign({ Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github+json' }, opt.headers || {}) }));
  const fail = r => r.status === 401 ? 'GitHub did not accept the token. Make a new one and turn sync on again.'
    : r.status === 403 || r.status === 404 ? 'The token cannot reach that repository. Check its name and that the token has Contents: read and write.'
    : 'GitHub answered ' + r.status + '. Sync will try again later.';
  async function getRemote() {
    const r = await gh(`/repos/${cfg.repo}/contents/${PATH}`);
    if (r.status === 404) { const repo = await gh(`/repos/${cfg.repo}`); if (repo.ok) return null; throw fail(repo); } /* no save there yet */
    if (!r.ok) throw fail(r);
    const j = await r.json(); let text = j.content && j.encoding === 'base64' ? b64d(j.content) : null;
    if (text == null) { const bl = await gh(`/repos/${cfg.repo}/git/blobs/${j.sha}`); if (!bl.ok) throw fail(bl); text = b64d((await bl.json()).content); } /* over 1 MB */
    return { sha: j.sha, json: text };
  }
  async function put(json, sha) {
    const body = { message: 'Archeron save ' + new Date().toISOString().slice(0, 16).replace('T', ' '), content: b64e(json) }; if (sha) body.sha = sha;
    const r = await gh(`/repos/${cfg.repo}/contents/${PATH}`, { method: 'PUT', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
    if (r.status === 409 || r.status === 422) return null; /* the other device saved in between: fetch, merge, try again */
    if (!r.ok) throw fail(r);
    return (await r.json()).content.sha;
  }
  const typing = () => { const a = document.activeElement; return !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable); };
  const keep = () => { cfg.at = st.at; store(CK, JSON.stringify(cfg)); };
  async function run(manual) {
    if (!cfg) return;
    if (st.busy) { st.again = true; return; }
    if (!navigator.onLine) { st.err = manual ? 'Offline. Sync runs again when you are back online.' : st.err; if (manual) render(); return; }
    st.busy = true; clearTimeout(st.timer); let brought = false, refused = false;
    try {
      for (let tries = 0; tries < 3; tries++) {
        const rem = await getRemote(), base = await landed(rem, await getBase(), refused);
        if (rem && !(base && base.sha === rem.sha)) { /* the other device changed the copy there since this one last synced */
          let remote; try { remote = normalize(JSON.parse(rem.json)); } catch (e) { remote = null; }
          if (!remote || normSkipped.length) throw 'The copy on GitHub could not be read, so it was left alone. This device still saves normally.';
          let baseS = null; if (base) try { baseS = normalize(JSON.parse(base.json)); if (normSkipped.length) baseS = null; } catch (e) { baseS = null; }
          const mine = JSON.stringify(S), empty = saveIsEmpty(S);
          const merged = normalize(empty ? remote : mergeSaves(JSON.parse(mine), JSON.parse(JSON.stringify(remote)), baseS));
          if (normSkipped.length) throw 'The two copies could not be merged, so nothing changed. This device still saves normally.';
          const next = JSON.stringify(merged);
          if (next !== mine) {
            if (typing()) { st.timer = setTimeout(run, 15000); return; } /* never swap the save under someone mid-answer */
            if (!base || empty) SNAPS.before('first sync', mine); /* this device's progress before it first met the other one */
            S = merged; DRAFT.grades = null; brought = true;
            const json = JSON.stringify(S); store(K, json) || (storeErr === 'full' && freeSpace() && store(K, json));
          }
          await setBase(rem.sha, rem.json); /* that copy is part of this one now: a retry must not add it a second time */
        }
        const json = JSON.stringify(S);
        if (rem && json === rem.json) { await setBase(rem.sha, json); break; }
        await setPending(json);
        const sha = await put(json, rem && rem.sha);
        if (sha) { await setBase(sha, json); break; }
        refused = true;
        if (tries === 2) throw 'Your other device kept saving at the same moment, so this one has not uploaded yet. It tries again when you next save or open the app.'; /* was reported as synced */
      }
      st.err = ''; st.at = Date.now(); keep();
    } catch (e) { st.err = typeof e === 'string' ? e : 'Could not reach GitHub. Sync will try again later.'; }
    finally { st.busy = false; }
    if (brought) { checkAch(true); toast('Synced: progress from your other device is here'); }
    if (brought || manual || TAB === 'me') render();
    if (st.again) { st.again = false; st.timer = setTimeout(run, 2000); }
  }
  const soon = () => { if (!cfg) return; clearTimeout(st.timer); st.timer = setTimeout(run, WAIT); };
  addEventListener('online', () => run());
  document.addEventListener('visibilitychange', () => { if (!cfg) return; if (document.visibilityState === 'hidden') run(); else if (Date.now() - st.at > 60000) run(); });
  if (cfg) setTimeout(run, 1500);
  return {
    on: () => !!cfg, repo: () => cfg && cfg.repo, soon, run,
    line() {
      if (st.busy) return 'Syncing…';
      if (st.err) return st.err;
      if (!st.at) return 'Not synced yet.';
      const d = new Date(st.at), t = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      return 'Last synced ' + (dkey(d) === dkey() ? 'today' : fmtDate(dkey(d))) + ' at ' + t + '.';
    },
    async start(repo, token) {
      repo = repo.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$|\/+$/g, ''); token = token.trim();
      if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return 'Type the repository as yourname/reponame.';
      if (!token) return 'Paste the token from GitHub.';
      if (!navigator.onLine) return 'You are offline. Connect to the internet, then try again.';
      st.checking = true; render();
      try {
        const r = await gh(`/repos/${repo}`, {}, { token }); if (!r.ok) return fail(r);
        const j = await r.json(); if (!j.private) return 'That repository is public, so anyone could read your progress. Make it private on GitHub first.';
      } catch (e) { return 'Could not reach GitHub. Check the connection and try again.'; }
      finally { st.checking = false; }
      cfg = { repo, token, at: 0 }; st.at = 0; st.err = ''; store(CK, JSON.stringify(cfg)); await dropBase();
      run(true); return '';
    },
    async stop() { cfg = null; st.err = ''; st.at = 0; clearTimeout(st.timer); try { localStorage.removeItem(CK); } catch (e) {} await dropBase(); },
    checking: () => st.checking
  };
})();
function syncDirty() { SYNC.soon(); } /* save() calls this: changes go up 30 s after the last one */

function syncCard() {
  if (SYNC.on()) return card('Sync between devices', h('span', { class: 'muted' }, SYNC.repo()),
    h('p', { class: 'muted xs' }, 'On. This device and your others share one save through your private GitHub repository. Changes go up about 30 seconds after you stop, and come down when you open the app. Offline, it carries on as normal and catches up later.'),
    h('p', { class: 'xs' }, SYNC.line()),
    h('div', { class: 'row' }, B([icon('upload'), 'Sync now'], 'syncNow', 'primary'), B('Turn off on this device', 'syncOff', 'ghost')));
  return card('Sync between devices', h('span', { class: 'muted' }, 'off'),
    h('p', { class: 'muted xs' }, 'Keeps this device and your others on one save, through a private GitHub repository only you can see. Set it up once on each device:'),
    h('ol', { class: 'steps xs' },
      h('li', null, 'On github.com, make a new repository, e.g. archeron-save, and set it to Private.'),
      h('li', null, 'Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Repository access: only that repository. Permissions: Contents, Read and write. Copy the token.'),
      h('li', null, 'Fill in both boxes below and turn sync on. Do the same on your other device with the same repository (a token each, or the same one).')),
    h('label', { class: 'field' }, h('span', { class: 'xs muted' }, 'Repository'), h('input', { id: 'sync-repo', placeholder: 'yourname/archeron-save', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' })),
    h('label', { class: 'field' }, h('span', { class: 'xs muted' }, 'Token'), h('input', { id: 'sync-token', type: 'password', placeholder: 'github_pat_…', autocomplete: 'off' })),
    h('p', { class: 'muted xs' }, 'The token is kept only on this device. It is never put in your save or in backup files.'),
    B([icon('upload'), SYNC.checking() ? 'Checking…' : 'Turn on sync'], 'syncOn', 'primary'));
}
Object.assign(ACT, {
  async syncOn() {
    const repo = (document.getElementById('sync-repo') || {}).value || '', token = (document.getElementById('sync-token') || {}).value || '';
    const err = await SYNC.start(repo, token);
    if (err) { toast(err); render(); } else toast('Sync is on');
  },
  syncNow() { SYNC.run(true); render(); },
  async syncOff() { if (!sure('Turn sync off on this device? Your progress stays here, and the copy on GitHub stays too.')) return; await SYNC.stop(); toast('Sync is off on this device'); render(); }
});
