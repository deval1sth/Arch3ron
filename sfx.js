/* Archeron · sound effects, made in code with the Web Audio API: no files, nothing borrowed, works offline.
   Browsers only allow sound after the first tap or key press, so the audio engine starts on that gesture.
   Wrong answers get a soft neutral "bloop", never a buzzer: missing should not feel like failing. */
'use strict';
const SFX = (() => {
  const VOL = { off: 0, quiet: .35, normal: .8 };
  let ctx = null, out = null, nb = null, level = 'quiet', scratch = null;
  function ac() {
    // 'ambient' mixes with Spotify etc.; 'playback' stopped other apps' music (iPad, 10 Dec)
    try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); out = ctx.createGain(); out.connect(ctx.destination); }
    out.gain.value = VOL[level];
    if (ctx.state !== 'running') ctx.resume() /* iOS uses 'interrupted' after the app was in the background */.catch(() => {});
    return ctx;
  }
  const wake = () => { if (level !== 'off') ac(); };
  // iOS only unlocks audio on touchend/click, not pointerdown
  for (const ev of ['pointerdown', 'touchend', 'click']) addEventListener(ev, wake, { capture: true, passive: true }); addEventListener('keydown', wake, { capture: true });

  /* building blocks; each takes the context and destination so the self-test can render them offline */
  const tone = (c, dst, f, t, d, { type = 'sine', v = .3, f2 = 0, a = .005 } = {}) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(dst); o.start(t); o.stop(t + d + .02);
  };
  const noise = c => { if (!nb || nb.sampleRate !== c.sampleRate) { nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = c.createBufferSource(); s.buffer = nb; return s; };
  const hiss = (c, dst, t, d, { v = .2, type = 'bandpass', f = 2000, f2 = 0, q = 1 } = {}) => {
    const s = noise(c), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d); fl.Q.value = q;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(fl).connect(g).connect(dst); s.start(t); s.stop(t + d + .02);
  };
  const bell = (c, dst, f, t, v = .22, d = 1.6) => { tone(c, dst, f, t, d, { v }); tone(c, dst, f * 2.01, t, d * .6, { v: v * .35 }); tone(c, dst, f * 3.02, t, d * .35, { v: v * .15 }); };

  /* 11.15.0 sound set: soft and modern, one key (D major), short, with a touch of room. Marimba and glass instead of
     game-style square waves, so it feels calm and premium; every sound keeps its old name, so nothing else changes. */
  const RV = new WeakMap(); /* one small room per audio context */
  const room = (c, dst) => {
    let r = RV.get(c); if (r && r.dst === dst) return r.send;
    const len = Math.round(c.sampleRate * .9), ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    const cv = c.createConvolver(), send = c.createGain(), lp = c.createBiquadFilter(); cv.buffer = ir; send.gain.value = .22; lp.type = 'lowpass'; lp.frequency.value = 5200;
    send.connect(cv).connect(lp).connect(dst); RV.set(c, { dst, send }); return send;
  };
  const both = (c, dst) => { const g = c.createGain(); g.connect(dst); g.connect(room(c, dst)); return g; };
  /* a marimba-like note: the body, a quick bright partial and a soft mallet knock */
  const mar = (c, dst, f, t, v = .16, d = .55) => { tone(c, dst, f, t, d, { v, a: .003 }); tone(c, dst, f * 3.98, t, d * .18, { v: v * .22, a: .002 }); tone(c, dst, f * 10, t, .02, { v: v * .05, a: .001 }); };
  /* glass: a pure tone with a slow shimmer partial */
  const glass = (c, dst, f, t, v = .08, d = 1.1) => { tone(c, dst, f, t, d, { v, a: .006 }); tone(c, dst, f * 2.76, t, d * .45, { v: v * .25, a: .004 }); };
  /* a soft swell that rises in, for starts */
  const swell = (c, dst, f, t, v = .05, d = 1) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .45); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(dst); o.start(t); o.stop(t + d + .05); };
  const N = { D4: 293.66, A4: 440, D5: 587.33, E5: 659.25, Fs5: 739.99, A5: 880, B5: 987.77, D6: 1174.66, E6: 1318.51, Fs6: 1479.98, A6: 1760 };
  const SOUNDS = {
    /* right: two quick marimba notes rising a fourth. Each right answer in a row steps one note up the scale (a wrong answer
       starts it again), so a run climbs and you want the next note: heard, never shown as a counter */
    correct: (c, o, t, run = 1) => { const st = [0, 2, 4, 5, 7, 9, 11, 12][Math.min(7, Math.max(0, (run || 1) - 1))], k = Math.pow(2, st / 12), b = both(c, o);
      mar(c, b, N.A5 * k, t, .15); mar(c, b, N.D6 * k, t + .075, .17, .7); },
    /* a run of right answers: a rising arpeggio, longer for each milestone */
    combo: (c, o, t, run = 3) => { const b = both(c, o), ns = [N.D5, N.Fs5, N.A5, N.D6, N.Fs6], k = run >= 10 ? 5 : run >= 5 ? 4 : 3;
      ns.slice(0, k).forEach((f, i) => mar(c, b, f, t + i * .065, .13)); glass(c, b, ns[k - 1] * 2, t + k * .065, .05); },
    /* not right: one soft low note, falling a touch. Never a buzzer */
    wrong: (c, o, t) => { const b = both(c, o); tone(c, b, N.D4 * 1.5, t, .3, { v: .12, f2: N.D4 * 1.42, a: .008 }); },
    reveal: (c, o, t) => hiss(c, both(c, o), t, .4, { f: 500, f2: 2400, v: .06, q: .6 }),
    land: (c, o, t) => mar(c, both(c, o), N.E6, t, .08, .3),
    chime: (c, o, t) => { const b = both(c, o); glass(c, b, N.D6, t); glass(c, b, N.A6, t + .09, .06); },
    /* timer start: a low swell with a bell on top, like something switching on */
    start: (c, o, t) => { const b = both(c, o); swell(c, b, N.D4, t, .05, .8); swell(c, b, N.A4, t + .05, .035, .8); glass(c, b, N.D6, t + .28, .09, 1.3); },
    /* time for a rest: two bells stepping down */
    rest: (c, o, t) => { const b = both(c, o); glass(c, b, N.A5, t, .09, 1.2); glass(c, b, N.D5, t + .16, .08, 1.4); },
    fanfare: (c, o, t) => { const b = both(c, o); [N.D5, N.Fs5, N.A5].forEach((f, i) => mar(c, b, f, t + i * .09, .13)); [N.D6, N.Fs6, N.A6].forEach(f => glass(c, b, f, t + .3, .045, 1.4)); swell(c, b, N.D4, t + .25, .04, 1.2); },
    ach: (c, o, t) => { const b = both(c, o); [N.D6, N.Fs6, N.A6, N.D6 * 2].forEach((f, i) => glass(c, b, f, t + i * .055, .05, .9)); hiss(c, b, t, .5, { type: 'highpass', f: 7000, v: .025 }); },
    flip: (c, o, t) => hiss(c, both(c, o), t, .1, { f: 1200, f2: 3000, v: .09, q: .6 }),
    /* moving between screens: a barely-there soft tick */
    click: (c, o, t) => { tone(c, o, 1600, t, .03, { v: .035, f2: 1100, a: .002 }); }
  };
  const on = () => level !== 'off' && !document.hidden;
  function play(name, arg) { if (!on() || !SOUNDS[name]) return; const c = ac(); if (!c || c.state !== 'running') return; SOUNDS[name](c, out, c.currentTime + .01, arg); }
  /* the board's pen: soft, sparse pencil taps while a line is written (a continuous hiss sounded like sandpaper).
     Each tap is a tiny low-passed click with a little random timing and pitch so it never sounds mechanical. */
  const tap = (c, dst, t, v = .05) => {
    const s = noise(c), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = 'lowpass'; fl.frequency.value = 1400 + Math.random() * 700; fl.Q.value = .7;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + .035);
    s.connect(fl).connect(g).connect(dst); s.start(t, Math.random() * .5); s.stop(t + .05);
  };
  SOUNDS.tap = (c, o, t) => tap(c, o, t, .08);
  function pen(sec, after = 0) {
    stopPen(); if (!on() || sec <= 0) return; const c = ac(); if (!c || c.state !== 'running') return;
    const g = c.createGain(); g.connect(out); scratch = g;
    for (let t = after; t < after + sec; t += .13 + Math.random() * .09) tap(c, g, c.currentTime + t, .035 + Math.random() * .025);
  }
  function stopPen() { if (scratch) { try { scratch.gain.value = 0; scratch.disconnect(); } catch (e) {} scratch = null; } }
  function setLevel(l) { level = VOL[l] != null ? l : 'quiet'; if (out) out.gain.value = VOL[level]; if (level === 'off') stopPen(); }

  /* Run from the console: renders every sound offline (silently) and checks each one actually makes audio. */
  async function selfTest() {
    const res = {};
    for (const name of Object.keys(SOUNDS)) {
      const c = new OfflineAudioContext(1, 44100 * 2, 44100); SOUNDS[name](c, c.destination, 0, 5);
      const d = (await c.startRendering()).getChannelData(0); let peak = 0; for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
      res[name] = peak > .01 && peak <= 1;
    }
    return { passed: Object.values(res).filter(Boolean).length, failed: Object.keys(res).filter(k => !res[k]) };
  }
  return { play, pen, stopPen, setLevel, level: () => level, selfTest, names: Object.keys(SOUNDS) };
})();
