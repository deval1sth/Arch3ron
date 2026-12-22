/* Archeron · diagrams for Notes and cheat sheets (notes.js). Each DIAG entry returns an SVG string drawn in one house style:
   soft colour fills, a firm dark outline, and hand-lettered labels joined by curved coloured leader lines.
   Helpers: svg(w,h,body), lab(x,y, tx,ty, text, colour[, anchor]) a label with a curved line from the point (x,y)
   to the text at (tx,ty); tx left of x puts the text on the left. All diagrams are original drawings for Archeron. */
'use strict';
const DIAG = (() => {
  const INK = '#1f2a44';
  const svg = (w, hh, body) => `<svg class="dg" viewBox="-70 -6 ${w + 140} ${hh + 12}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const lab = (x, y, tx, ty, text, c, anchor) => {
    const left = anchor ? anchor === 'end' : tx < x, a = anchor || (left ? 'end' : 'start'), ex = tx + (left ? 6 : -6);
    const mx = (x + ex) / 2;
    const lines = String(text).split('\n');
    /* a centred label: the line stops just short of the words instead of running through them */
    const my = ty + (y < ty ? -1 : 1) * (10 + (lines.length - 1) * 7);
    return `<path d="${a === 'middle' ? `M${x} ${y} L ${tx} ${my}` : `M${x} ${y} C ${mx} ${y}, ${mx} ${ty}, ${ex} ${ty}`}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="${x}" cy="${y}" r="3.2" fill="#fff" stroke="${c}" stroke-width="2"/>` +
      `<text class="lb" x="${tx}" y="${ty + 4 - (lines.length - 1) * 7}" text-anchor="${a}" fill="${c}">${lines.map((l, i) => `<tspan x="${tx}" dy="${i ? 14 : 0}">${l}</tspan>`).join('')}</text>`;
  };
  const t = (x, y, s, c = INK, cls = 'lb', a = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}" fill="${c}">${s}</text>`;
  const mito = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="17" ry="9" fill="#fdba74" stroke="#c2410c" stroke-width="2"/><path d="M-11 0 l4 -5 l4 9 l4 -9 l4 9 l4 -5" fill="none" stroke="#c2410c" stroke-width="1.6" stroke-linejoin="round"/></g>`;
  const ribos = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#a855f7"/>`).join('');
  const arrow = (x1, y1, x2, y2, c = INK, w = 2.5) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 10 * Math.cos(a - .45), hy = y2 - 10 * Math.sin(a - .45), kx = x2 - 10 * Math.cos(a + .45), ky = y2 - 10 * Math.sin(a + .45);
    return `<path d="M${x1} ${y1} L${x2} ${y2} M${hx} ${hy} L${x2} ${y2} L${kx} ${ky}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const D = {};
  D.H = { svg, lab, t, mito, ribos, arrow, INK };

  /* ---------- biology: cells ---------- */
  D.animalCell = () => svg(560, 300,
    `<path d="M170 70 C 230 30, 360 35, 400 85 C 440 135, 425 220, 370 255 C 310 290, 200 280, 160 235 C 115 185, 120 105, 170 70 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3.5"/>` +
    `<circle cx="262" cy="165" r="38" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><circle cx="252" cy="156" r="10" fill="#94a3b8"/>` +
    mito(345, 110, 25) + mito(205, 220, -20) + mito(355, 215, -40) + ribos([[215, 110], [320, 160], [300, 240], [180, 160], [335, 80], [235, 250], [380, 175]]) +
    lab(195, 58, 120, 30, 'cell membrane', '#1d4ed8') + lab(150, 160, 60, 175, 'cytoplasm', '#0284c7') + lab(235, 185, 110, 262, 'nucleus', '#475569') +
    lab(358, 103, 470, 45, 'mitochondria', '#ea580c') + lab(381, 175, 470, 200, 'ribosomes', '#9333ea'));
  D.plantCell = () => svg(560, 320,
    `<rect x="150" y="30" width="260" height="260" rx="22" fill="#bbf7d0" stroke="#15803d" stroke-width="5"/>` +
    `<rect x="160" y="40" width="240" height="240" rx="16" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5"/>` +
    `<rect x="215" y="85" width="140" height="150" rx="40" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>` +
    `<circle cx="190" cy="80" r="22" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>` +
    [[183, 255], [380, 70], [375, 250], [190, 160]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 35})"><ellipse rx="16" ry="9" fill="#4ade80" stroke="#166534" stroke-width="2"/><path d="M-9 -2 h18 M-9 3 h18" stroke="#166534" stroke-width="1.3"/></g>`).join('') +
    mito(375, 160, 80) + ribos([[205, 210], [385, 110], [200, 120]]) +
    lab(152, 200, 70, 228, 'cell wall', '#15803d') + lab(163, 120, 70, 120, 'cell\nmembrane', '#65a30d') + lab(176, 64, 95, 28, 'nucleus', '#475569') +
    lab(300, 140, 470, 135, 'vacuole', '#0284c7') + lab(390, 252, 470, 280, 'chloroplast', '#16a34a') + lab(380, 172, 470, 195, 'mitochondria', '#ea580c') + lab(388, 70, 470, 58, 'cytoplasm', '#65a30d'));
  D.bacterium = () => svg(560, 260,
    `<path d="M120 90 C 120 55, 160 50, 200 50 L 360 50 C 410 50, 430 70, 430 110 L 430 150 C 430 190, 410 205, 360 205 L 200 205 C 150 205, 120 190, 120 160 Z" fill="#fef3c7" stroke="#b45309" stroke-width="5"/>` +
    `<path d="M128 92 C 128 62, 165 58, 200 58 L 360 58 C 405 58, 422 76, 422 112 L 422 150 C 422 186, 404 197, 360 197 L 200 197 C 155 197, 128 185, 128 158 Z" fill="none" stroke="#d97706" stroke-width="2"/>` +
    `<path d="M230 95 C 260 70, 320 140, 280 150 C 240 160, 300 90, 330 120 C 350 140, 290 175, 250 150" fill="none" stroke="#7c3aed" stroke-width="3"/>` +
    `<circle cx="370" cy="95" r="12" fill="none" stroke="#db2777" stroke-width="3"/><circle cx="190" cy="165" r="9" fill="none" stroke="#db2777" stroke-width="3"/>` +
    `<path d="M430 130 C 460 110, 480 160, 510 135 C 530 118, 540 140, 550 130" fill="none" stroke="#b45309" stroke-width="3"/>` +
    ribos([[175, 100], [400, 170], [340, 180], [210, 80]]) +
    lab(120, 120, 40, 60, 'cell\nwall', '#b45309') + lab(128, 150, 40, 215, 'cell\nmembrane', '#d97706') + lab(300, 130, 300, 245, 'loop of DNA\n(no nucleus)', '#7c3aed', 'middle') +
    lab(382, 95, 470, 40, 'plasmid', '#db2777') + lab(520, 131, 530, 185, 'flagellum', '#b45309', 'middle'));
  D.microscope = () => svg(560, 380,
    `<path d="M300 340 h150 a10 10 0 0 0 10 -10 v-12 h-170 v12 a10 10 0 0 0 10 10z" fill="#bfdbfe" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M400 318 C 400 250, 420 200, 380 150 L 360 165 C 385 200, 375 250, 370 318 Z" fill="#93c5fd" stroke="${INK}" stroke-width="3"/>` +
    `<rect x="250" y="215" width="150" height="14" rx="4" fill="#60a5fa" stroke="${INK}" stroke-width="3"/>` +
    `<rect x="290" y="208" width="60" height="7" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
    `<g transform="rotate(-28 330 110)"><rect x="312" y="40" width="36" height="120" rx="6" fill="#93c5fd" stroke="${INK}" stroke-width="3"/><rect x="316" y="18" width="28" height="26" rx="4" fill="#60a5fa" stroke="${INK}" stroke-width="3"/></g>` +
    `<path d="M300 175 l-8 22 h18 z M325 180 l-2 24 h14 l-2 -24z" fill="#cbd5e1" stroke="${INK}" stroke-width="2.5"/>` +
    `<circle cx="392" cy="200" r="14" fill="#60a5fa" stroke="${INK}" stroke-width="3"/><circle cx="392" cy="200" r="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
    `<circle cx="398" cy="262" r="10" fill="#60a5fa" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M310 285 h40 l-8 18 h-24z" fill="#fde68a" stroke="${INK}" stroke-width="2.5"/>` +
    lab(285, 40, 150, 40, 'eyepiece lens', '#1d4ed8') + lab(300, 195, 150, 140, 'objective lenses', '#2563eb') + lab(320, 211, 150, 205, 'slide on the stage', '#0369a1') +
    lab(325, 290, 150, 290, 'light', '#ca8a04') + lab(405, 200, 500, 160, 'coarse\nfocus', '#7c3aed') + lab(406, 264, 500, 260, 'fine\nfocus', '#9333ea'));
  D.specialised = () => svg(600, 230,
    /* sperm */ `<ellipse cx="80" cy="90" rx="34" ry="24" fill="#e0e7ff" stroke="#4338ca" stroke-width="3"/><circle cx="74" cy="90" r="10" fill="#a5b4fc"/><path d="M114 90 C 150 70, 160 120, 200 95" fill="none" stroke="#4338ca" stroke-width="3.5"/>` +
    t(110, 160, 'sperm cell', '#4338ca') + t(110, 180, 'tail to swim, lots of', '#4338ca', 'sm') + t(110, 194, 'mitochondria for energy', '#4338ca', 'sm') +
    /* root hair */ `<path d="M250 120 h80 v40 h-80z" fill="#dcfce7" stroke="#15803d" stroke-width="3"/><path d="M330 130 C 380 125, 400 100, 440 95 C 445 100, 445 108, 440 110 C 405 115, 385 140, 330 150" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>` +
    t(345, 185, 'root hair cell', '#15803d') + t(345, 205, 'long hair: big surface area', '#15803d', 'sm') + t(345, 219, 'to take in water', '#15803d', 'sm') +
    /* red blood cell */ `<ellipse cx="530" cy="100" rx="44" ry="30" fill="#fecaca" stroke="#b91c1c" stroke-width="3"/><ellipse cx="530" cy="100" rx="22" ry="12" fill="#fca5a5"/>` +
    t(530, 160, 'red blood cell', '#b91c1c') + t(530, 180, 'no nucleus: more room', '#b91c1c', 'sm') + t(530, 194, 'for haemoglobin', '#b91c1c', 'sm'));

  /* ---------- chemistry ---------- */
  D.atom = () => svg(420, 300,
    `<circle cx="210" cy="150" r="120" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 6"/><circle cx="210" cy="150" r="75" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 6"/>` +
    [[0, 0], [14, 6], [-10, 10], [4, -14], [-14, -6], [12, -10]].map(([x, y], i) => `<circle cx="${210 + x}" cy="${150 + y}" r="11" fill="${i % 2 ? '#f87171' : '#cbd5e1'}" stroke="${INK}" stroke-width="2"/>`).join('') +
    [[285, 150], [135, 150], [325, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#60a5fa" stroke="${INK}" stroke-width="2"/><path d="M${x - 4} ${y} h8" stroke="#fff" stroke-width="2"/>`).join('') +
    lab(222, 140, 360, 40, 'nucleus\n(protons +\nneutrons)', '#dc2626') + lab(325, 110, 380, 210, 'electron\nin a shell', '#2563eb'));
  D.particles = () => svg(600, 210,
    ['solid', 'liquid', 'gas'].map((s, k) => {
      const x0 = 30 + k * 190, pts = k === 0 ? [...Array(16)].map((_, i) => [x0 + 25 + (i % 4) * 30, 55 + Math.floor(i / 4) * 30])
        : k === 1 ? [[0, 0], [28, 4], [58, -2], [88, 6], [8, 30], [40, 28], [70, 34], [100, 30], [20, 58], [52, 60], [84, 58], [30, 86], [64, 84], [96, 88]].map(([x, y]) => [x0 + 22 + x, 62 + y])
          : [[20, 10], [95, 30], [55, 70], [120, 95], [10, 110]].map(([x, y]) => [x0 + 15 + x, 40 + y]);
      return `<rect x="${x0}" y="30" width="150" height="140" rx="12" fill="#f8fafc" stroke="${INK}" stroke-width="2.5"/>` +
        pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${['#93c5fd', '#5eead4', '#fca5a5'][k]}" stroke="${INK}" stroke-width="2"/>`).join('') +
        t(x0 + 75, 195, s, ['#1d4ed8', '#0f766e', '#b91c1c'][k]);
    }).join(''));
  D.phScale = () => svg(620, 140,
    [...Array(15)].map((_, i) => `<rect x="${20 + i * 39}" y="40" width="39" height="46" fill="hsl(${i * 19},85%,55%)"/>${t(39.5 + i * 39, 70, i, '#fff')}`).join('') +
    `<rect x="20" y="40" width="585" height="46" rx="6" fill="none" stroke="${INK}" stroke-width="2.5"/>` +
    t(100, 115, 'acid: more H⁺', '#dc2626') + t(312, 115, 'neutral 7', '#15803d') + t(520, 115, 'alkali: more OH⁻', '#7c3aed') + t(312, 28, 'pH scale', INK));

  /* ---------- physics ---------- */
  D.transverseWave = () => svg(600, 230,
    `<path d="M30 115 h540" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/>` +
    `<path d="M30 115 C 70 15, 110 15, 150 115 S 230 215, 270 115 S 350 15, 390 115 S 470 215, 510 115 S 570 40, 570 60" fill="none" stroke="#2563eb" stroke-width="4"/>` +
    arrow(90, 115, 90, 52, '#16a34a') + arrow(90, 52, 90, 115, '#16a34a') + t(104, 88, 'amplitude', '#16a34a', 'lb', 'start') +
    `<path d="M90 40 h240" stroke="#ea580c" stroke-width="2.5"/><path d="M90 34 v12 M330 34 v12" stroke="#ea580c" stroke-width="2.5"/>` + t(210, 30, 'wavelength', '#ea580c') +
    t(352, 26, 'crest', '#2563eb', 'lb', 'start') + t(210, 205, 'trough', '#2563eb') + t(500, 40, 'vibration ↕', '#7c3aed') + t(500, 210, 'energy travels →', '#7c3aed'));
  D.seriesParallel = () => svg(620, 240,
    /* series */ `<path d="M40 60 h220 v120 h-220 z" fill="none" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M140 50 v20 M150 42 v36" stroke="${INK}" stroke-width="3"/>` +
    [[100, 180], [200, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#fef9c3" stroke="${INK}" stroke-width="3"/><path d="M${x - 11} ${y - 11} l22 22 M${x + 11} ${y - 11} l-22 22" stroke="${INK}" stroke-width="2"/>`).join('') +
    t(150, 225, 'series: one loop', '#2563eb') +
    /* parallel */ `<path d="M360 40 h220 v160 h-220 z M360 120 h220" fill="none" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M460 30 v20 M470 22 v36" stroke="${INK}" stroke-width="3"/>` +
    [[470, 120], [470, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#fef9c3" stroke="${INK}" stroke-width="3"/><path d="M${x - 11} ${y - 11} l22 22 M${x + 11} ${y - 11} l-22 22" stroke="${INK}" stroke-width="2"/>`).join('') +
    t(470, 232, 'parallel: branches', '#16a34a'));
  const { svg: S2, lab: L, t: T, arrow: A, INK: K } = D.H;
  const cellO = (x, y, r, fill, st) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${st}" stroke-width="3"/>`;
  const chromo = (x, y, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-3 -12 q3 12 0 24 M3 -12 q-3 12 0 24" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;

  /* ---------- biology: control, genetics, health ---------- */
  D.mitosis = () => S2(620, 200,
    cellO(70, 95, 55, '#ede9fe', '#6d28d9') + `<circle cx="70" cy="95" r="26" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>` + chromo(62, 95, '#db2777') + chromo(78, 95, '#2563eb', 10) +
    A(135, 95, 175, 95) +
    cellO(245, 95, 60, '#ede9fe', '#6d28d9') + chromo(225, 95, '#db2777') + chromo(237, 95, '#db2777') + chromo(253, 95, '#2563eb') + chromo(265, 95, '#2563eb') +
    A(315, 95, 355, 95) +
    `<path d="M425 40 C 380 40, 375 150, 425 150 C 445 150, 445 140, 455 120 C 465 140, 465 150, 485 150 C 535 150, 530 40, 485 40 C 465 40, 465 50, 455 70 C 445 50, 445 40, 425 40 Z" fill="#ede9fe" stroke="#6d28d9" stroke-width="3"/>` +
    chromo(410, 95, '#db2777') + chromo(422, 95, '#2563eb') + chromo(488, 95, '#db2777') + chromo(500, 95, '#2563eb') +
    T(70, 185, '1. one cell', '#6d28d9') + T(245, 185, '2. DNA copied', '#6d28d9') + T(455, 180, '3. splits into two', '#6d28d9') + T(455, 195, 'identical cells', '#6d28d9'));
  D.neurone = () => S2(600, 170,
    `<circle cx="95" cy="85" r="38" fill="#fde68a" stroke="#b45309" stroke-width="3"/><circle cx="95" cy="85" r="12" fill="#f59e0b"/>` +
    [[-1, -1], [-1, 1], [-.3, -1], [-.3, 1], [-1, 0]].map(([dx, dy]) => `<path d="M${95 + dx * 34} ${85 + dy * 30} l${dx * 26} ${dy * 18}" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>`).join('') +
    `<path d="M133 85 H 470" stroke="#b45309" stroke-width="7" stroke-linecap="round"/>` +
    [170, 225, 280, 335, 390, 445].map(x => `<rect x="${x}" y="74" width="42" height="22" rx="11" fill="#fff" stroke="#0ea5e9" stroke-width="2.5"/>`).join('') +
    `<path d="M470 85 l30 -25 M470 85 l35 0 M470 85 l30 25" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>` +
    A(200, 135, 420, 135, '#dc2626') + T(310, 160, 'impulse', '#dc2626') +
    L(95, 122, 95, 155, 'cell body', '#b45309', 'middle') + L(250, 74, 250, 16, 'myelin sheath:\nspeeds the impulse', '#0284c7', 'middle') + L(505, 60, 560, 40, 'nerve\nending', '#b45309'));
  D.reflexArc = () => S2(620, 260,
    `<rect x="250" y="40" width="120" height="180" rx="50" fill="#e0e7ff" stroke="#4338ca" stroke-width="3"/>` + T(310, 30, 'spinal cord', '#4338ca') +
    `<path d="M60 200 C 120 200, 160 120, 280 110" fill="none" stroke="#16a34a" stroke-width="4"/>` +
    `<path d="M285 120 H 335" stroke="#9333ea" stroke-width="4"/>` +
    `<path d="M340 140 C 450 150, 470 200, 540 200" fill="none" stroke="#dc2626" stroke-width="4"/>` +
    `<circle cx="60" cy="200" r="12" fill="#bbf7d0" stroke="#16a34a" stroke-width="3"/><path d="M540 185 q30 15 0 30 q-14 -15 0 -30z" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>` +
    T(60, 238, 'receptor', '#16a34a') + T(160, 110, 'sensory', '#16a34a') + T(310, 100, 'relay', '#9333ea') + T(460, 130, 'motor', '#dc2626') + T(550, 238, 'effector (muscle)', '#dc2626') +
    `<path d="M20 175 l14 10 M20 205 l14 -5" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>` + T(20, 160, 'stimulus', '#f97316'));
  D.dnaHelix = () => { let b = '', s1 = 'M', s2 = 'M'; const C = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6'];
    for (let i = 0; i <= 60; i++) { const x = 40 + i * 8, y1 = 100 + 55 * Math.sin(i / 6), y2 = 100 - 55 * Math.sin(i / 6); s1 += `${x} ${y1.toFixed(1)} L`; s2 += `${x} ${y2.toFixed(1)} L`;
      if (i % 3 === 1) b += `<path d="M${x} ${y1} V${(y1 + y2) / 2}" stroke="${C[i % 4]}" stroke-width="5"/><path d="M${x} ${(y1 + y2) / 2} V${y2}" stroke="${C[(i + 1) % 4]}" stroke-width="5"/>`; }
    return S2(560, 225, b + `<path d="${s1.slice(0, -2)}" fill="none" stroke="#1e3a8a" stroke-width="5"/><path d="${s2.slice(0, -2)}" fill="none" stroke="#7c3aed" stroke-width="5"/>` +
      L(40, 100, 14, 22, 'two strands:\ndouble helix', '#1e3a8a', 'middle') + L(424, 92, 420, 200, 'pairs of bases:\nthe code', '#16a34a', 'middle')); };
  D.antibody = () => S2(560, 230,
    `<circle cx="150" cy="115" r="60" fill="#fecaca" stroke="#b91c1c" stroke-width="3"/>` +
    [0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180, x = 150 + 68 * Math.cos(r), y = 115 + 68 * Math.sin(r); return `<path d="M${x - 7} ${y - 7} h14 v14 h-14z" fill="#f97316" stroke="#9a3412" stroke-width="2" transform="rotate(${a} ${x} ${y})"/>`; }).join('') +
    `<g transform="translate(250 115) rotate(-90)"><path d="M0 0 V-50 M0 -50 L-20 -78 M0 -50 L20 -78" stroke="#2563eb" stroke-width="7" stroke-linecap="round" fill="none"/></g>` +
    `<path d="M350 70 V 160" stroke="#2563eb" stroke-width="0"/>` +
    `<circle cx="430" cy="115" r="48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/><circle cx="440" cy="115" r="20" fill="#93c5fd"/>` +
    T(150, 210, 'pathogen', '#b91c1c') + T(430, 210, 'white blood cell', '#1d4ed8') +
    L(218, 115, 200, 30, 'antigen', '#ea580c') + L(270, 108, 320, 40, 'antibody: its shape\nfits the antigen', '#2563eb', 'start'));
  D.heart = () => S2(560, 330,
    `<path d="M280 300 C 160 240, 110 170, 130 110 C 150 60, 230 60, 280 110 C 330 60, 410 60, 430 110 C 450 170, 400 240, 280 300 Z" fill="#fecdd3" stroke="#9f1239" stroke-width="4"/>` +
    `<path d="M280 110 V 290" stroke="#9f1239" stroke-width="5"/>` +
    `<path d="M150 150 H 410" stroke="#9f1239" stroke-width="2.5" stroke-dasharray="6 5"/>` +
    `<path d="M222 82 V 22" stroke="#60a5fa" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M260 72 C 262 20, 330 5, 370 30" stroke="#ef4444" stroke-width="14" fill="none" stroke-linecap="round"/>` +
    T(210, 130, 'right\natrium'.split('\n')[0], '#1d4ed8') + T(210, 145, 'atrium', '#1d4ed8', 'sm') + T(350, 130, 'left', '#dc2626') + T(350, 145, 'atrium', '#dc2626', 'sm') +
    T(215, 205, 'right', '#1d4ed8') + T(215, 220, 'ventricle', '#1d4ed8', 'sm') + T(345, 205, 'left', '#dc2626') + T(345, 220, 'ventricle', '#dc2626', 'sm') +
    L(375, 32, 450, 40, 'aorta:\nto the body', '#dc2626') + L(222, 30, 110, 60, "vena cava:\nfrom the body", "#1d4ed8") +
    L(390, 210, 450, 260, "thicker wall:\npumps to\nthe whole body", "#9f1239") + T(280, 322, '(as if facing you: its left is on your right)', '#64748b', 'sm'));

  /* ---------- physics ---------- */
  D.longitudinalWave = () => { let b = ''; for (let i = 0; i < 46; i++) { const x = 40 + i * 12 + 7 * Math.sin(i / 2.2); b += `<path d="M${x.toFixed(1)} 55 V 135" stroke="#0d9488" stroke-width="3"/>`; }
    return S2(620, 210, b + `<path d="M123 165 h166" stroke="#ea580c" stroke-width="2.5"/>` + T(206, 185, 'wavelength', '#ea580c') +
      L(123, 55, 145, 25, 'compression', '#0f766e', 'start') + L(206, 135, 320, 154, 'rarefaction', '#0f766e', 'start') + T(470, 185, 'vibration ↔ along the direction', '#7c3aed') + T(470, 25, 'sound travels like this', '#7c3aed')); };
  D.emSpectrum = () => { const N = ['radio', 'micro-\nwave', 'infra-\nred', 'visible', 'ultra-\nviolet', 'X-ray', 'gamma'], C = ['#64748b', '#78716c', '#dc2626', null, '#7c3aed', '#4338ca', '#111827'];
    let b = N.map((n, i) => { const x = 20 + i * 84; return `<rect x="${x}" y="60" width="84" height="56" fill="${C[i] || 'url(#vis)'}" opacity="${C[i] ? .85 : 1}"/>` + n.split('\n').map((l, j) => T(x + 42, 84 + j * 15 - (n.includes('\n') ? 6 : 0), l, '#fff', 'sm')).join(''); }).join('');
    return S2(630, 190, `<defs><linearGradient id="vis"><stop offset="0" stop-color="#ef4444"/><stop offset=".35" stop-color="#eab308"/><stop offset=".6" stop-color="#22c55e"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>` + b +
      `<rect x="20" y="60" width="588" height="56" rx="6" fill="none" stroke="${K}" stroke-width="2.5"/>` +
      A(40, 145, 590, 145, '#dc2626') + T(315, 170, 'shorter wavelength · higher frequency · more energy · more dangerous', '#dc2626', 'sm') +
      T(315, 40, 'Rabbits Mate In Very Unusual eXpensive Gardens', '#0f766e', 'sm')); };
  const axes = (lx, ly, w, hh, xl, yl) => `<path d="M${lx} ${ly} V ${ly + hh} H ${lx + w}" fill="none" stroke="${K}" stroke-width="3"/>` + T(lx + w / 2, ly + hh + 30, xl, K, 'sm') + `<text class="sm" x="${lx - 22}" y="${ly + hh / 2}" fill="${K}" text-anchor="middle" transform="rotate(-90 ${lx - 22} ${ly + hh / 2})">${yl}</text>`;
  D.distanceTime = () => S2(560, 250, axes(60, 20, 460, 180, 'time (s)', 'distance (m)') +
    `<path d="M60 200 L 200 110 H 320 L 385 30" fill="none" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>` +
    L(130, 155, 190, 178, 'slope = speed', '#2563eb', 'start') + L(260, 110, 260, 70, 'flat = stopped', '#16a34a', 'middle') + L(355, 67, 440, 110, 'steeper = faster', '#dc2626', 'start'));
  D.velocityTime = () => S2(560, 250, axes(60, 20, 460, 180, 'time (s)', 'velocity (m/s)') +
    `<path d="M60 200 L 200 80 H 340 L 470 200 Z" fill="#dbeafe" stroke="none"/><path d="M60 200 L 200 80 H 340 L 470 200" fill="none" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>` +
    L(120, 150, 165, 186, 'slope = acceleration', '#dc2626', 'start') + L(270, 80, 270, 40, 'flat = steady speed', '#16a34a', 'middle') + T(270, 135, 'area under = distance', '#1d4ed8') + L(420, 154, 500, 110, 'slowing\ndown', '#ea580c', 'start'));
  D.radiation = () => S2(600, 220,
    `<circle cx="60" cy="110" r="22" fill="#fde047" stroke="#a16207" stroke-width="3"/>` + T(60, 160, 'source', '#a16207') +
    [['α', '#dc2626', 170, 70, 'paper'], ['β', '#2563eb', 300, 110, 'aluminium'], ['γ', '#16a34a', 450, 150, 'thick lead']].map(([s, c, x, y], i) =>
      A(85, 110 + (i - 1) * 6, x - 6, y, c, 3) + T(x - 40, y - 8, s, c)).join('') +
    `<rect x="170" y="30" width="10" height="70" fill="#fef9c3" stroke="${K}" stroke-width="2"/><rect x="300" y="60" width="16" height="80" fill="#cbd5e1" stroke="${K}" stroke-width="2"/><rect x="450" y="100" width="34" height="90" fill="#64748b" stroke="${K}" stroke-width="2"/>` +
    T(175, 20, 'paper', K, 'sm') + T(308, 52, 'aluminium', K, 'sm') + T(467, 92, 'lead', K, 'sm') +
    T(300, 212, 'α stopped by paper · β by a few mm of aluminium · γ only reduced by lead', K, 'sm'));
  D.sankey = () => S2(580, 230,
    `<rect x="20" y="50" width="200" height="100" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>` +
    `<path d="M220 50 H 500 L 540 80 L 500 110 H 220" fill="#86efac" stroke="#15803d" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M220 110 C 280 110, 300 120, 300 170 L 285 170 L 320 210 L 355 170 L 340 170 C 340 130, 300 150, 220 150" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5" stroke-linejoin="round"/>` +
    T(120, 105, "100 J in", "#14532d") + T(400, 85, "60 J useful", "#14532d") + T(370, 200, "40 J wasted (heat)", "#b91c1c", "lb", "start") +
    T(280, 25, "arrow width = amount of energy", K, "sm"));

  /* ---------- chemistry ---------- */
  D.chromatography = () => S2(520, 300,
    `<path d="M140 40 V 270 H 300 V 40" fill="none" stroke="${K}" stroke-width="3"/><rect x="142" y="215" width="156" height="53" fill="#bae6fd" opacity=".8"/>` +
    `<rect x="175" y="30" width="90" height="210" fill="#fffbeb" stroke="#a16207" stroke-width="2"/>` +
    `<path d="M175 200 H 265" stroke="${K}" stroke-width="2" stroke-dasharray="4 4"/>` +
    `<path d="M175 70 H 265" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2 4"/>` +
    `<circle cx="200" cy="200" r="6" fill="#7c3aed"/><circle cx="240" cy="200" r="6" fill="#16a34a"/>` +
    `<circle cx="200" cy="150" r="7" fill="#db2777" opacity=".85"/><circle cx="200" cy="110" r="7" fill="#2563eb" opacity=".85"/><circle cx="240" cy="95" r="7" fill="#16a34a" opacity=".85"/>` +
    L(175, 200, 70, 200, 'pencil\nstart line', K) + L(265, 70, 380, 60, 'solvent\nfront', '#64748b') + L(298, 240, 380, 250, 'solvent', '#0284c7') +
    L(207, 150, 380, 150, 'ink splits:\nmore than one dye', '#db2777') + T(220, 292, 'Rf = spot distance ÷ solvent distance', K, 'sm'));
  D.distillation = () => S2(620, 280,
    `<path d="M70 120 C 30 160, 40 240, 110 240 C 180 240, 190 160, 150 120 V 60 H 70 Z" fill="#e0f2fe" stroke="${K}" stroke-width="3"/>` +
    `<path d="M48 190 C 70 200, 150 200, 172 190 L 170 210 C 160 235, 60 235, 50 210 Z" fill="#7dd3fc"/>` +
    `<path d="M150 80 L 470 170" stroke="${K}" stroke-width="3"/><path d="M160 98 L 470 186" stroke="${K}" stroke-width="3"/>` +
    `<path d="M210 70 L 440 136 L 430 172 L 200 106 Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.5"/>` +
    `<path d="M470 170 V 200 M478 175 V 200" stroke="${K}" stroke-width="3"/><path d="M450 205 h50 l-8 55 h-34z" fill="#f0f9ff" stroke="${K}" stroke-width="3"/><path d="M458 240 h34 l-2 18 h-30z" fill="#7dd3fc"/>` +
    `<path d="M100 270 l10 -24 l10 24 z" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>` + A(445, 160, 455, 120, '#1d4ed8', 2) + A(205, 88, 192, 48, '#1d4ed8', 2) +
    L(80, 210, 10, 180, 'salty\nwater', '#0284c7') + L(100, 262, 40, 265, 'heat', '#c2410c') + L(320, 104, 370, 40, 'condenser: cold water\ncools the vapour', '#1d4ed8', 'middle') +
    L(475, 248, 560, 230, 'pure\nwater', '#0284c7') + L(110, 62, 110, 22, 'thermometer at\nthe side arm', K, 'middle'));
  D.fractionating = () => S2(560, 330,
    `<path d="M200 30 H 300 V 290 H 200 Z" fill="url(#fc)" stroke="${K}" stroke-width="3"/><defs><linearGradient id="fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbeafe"/><stop offset="1" stop-color="#fecaca"/></linearGradient></defs>` +
    [['gases', 50], ['petrol', 90], ['kerosene', 140], ['diesel', 190], ['fuel oil', 235], ['bitumen', 280]].map(([n, y], i) => `<path d="M300 ${y} H 360" stroke="${K}" stroke-width="3"/>` + T(370, y + 5, n, ['#0369a1', '#2563eb', '#7c3aed', '#9333ea', '#c2410c', '#7c2d12'][i], 'lb', 'start')).join('') +
    `<path d="M120 270 H 200" stroke="${K}" stroke-width="3"/>` + T(110, 262, 'heated', '#b91c1c', 'lb', 'end') + T(110, 278, 'crude oil', '#b91c1c', 'lb', 'end') +
    A(180, 230, 180, 70, '#64748b', 2) + T(150, 150, 'cooler', '#2563eb', 'sm') + T(150, 165, 'at the top', '#2563eb', 'sm') +
    T(250, 22, 'small molecules', '#0369a1', 'sm') + T(250, 312, 'big molecules', '#7c2d12', 'sm'));
  D.energyProfile = () => S2(620, 250, ['exothermic', 'endothermic'].map((n, i) => { const x = i * 310, y1 = i ? 170 : 110, y2 = i ? 110 : 170;
    return axes(x + 50, 20, 230, 170, 'progress of reaction', 'energy') +
      `<path d="M${x + 60} ${y1} H ${x + 100} C ${x + 130} ${y1}, ${x + 130} 50, ${x + 160} 50 C ${x + 190} 50, ${x + 190} ${y2}, ${x + 220} ${y2} H ${x + 270}" fill="none" stroke="${i ? '#2563eb' : '#dc2626'}" stroke-width="4"/>` +
      T(x + 80, y1 - 8, 'reactants', K, 'sm') + T(x + 248, y2 - 8, 'products', K, 'sm') +
      A(x + 112, y1, x + 112, 55, '#16a34a', 2) + T(x + 107, 80, 'Ea', '#16a34a', 'sm', 'end') +
      T(x + 165, 243, n, i ? '#2563eb' : '#dc2626') + T(x + 250, i ? 145 : 145, i ? 'takes in heat' : 'gives out heat', i ? '#2563eb' : '#dc2626', 'sm'); }).join(''));
  D.ionicBond = () => { const shell = (cx, cy, r, n, c, gap = []) => [...Array(n)].map((_, i) => gap.includes(i) ? '' : `<circle cx="${cx + r * Math.cos(i * 2 * Math.PI / n - Math.PI / 2)}" cy="${cy + r * Math.sin(i * 2 * Math.PI / n - Math.PI / 2)}" r="5" fill="${c}"/>`).join('');
    return S2(600, 250,
      `<circle cx="150" cy="110" r="70" fill="none" stroke="#94a3b8" stroke-width="2"/><circle cx="150" cy="110" r="22" fill="#fde68a" stroke="#a16207" stroke-width="2"/>` + T(150, 115, 'Na', '#a16207') + shell(150, 110, 70, 8, '#2563eb') +
      `<circle cx="420" cy="110" r="70" fill="none" stroke="#94a3b8" stroke-width="2"/><circle cx="420" cy="110" r="22" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>` + T(420, 115, 'Cl', '#15803d') +
      shell(420, 110, 70, 8, '#16a34a', [6]) + `<g transform="translate(${420 + 70 * Math.cos(6 * Math.PI / 4 - Math.PI / 2) - 6} ${110 + 70 * Math.sin(6 * Math.PI / 4 - Math.PI / 2) - 6})"><path d="M0 0 l12 12 M12 0 l-12 12" stroke="#dc2626" stroke-width="3"/></g>` +
      T(120, 212, 'Na⁺  (lost an electron)', '#a16207') + T(460, 212, 'Cl⁻  (gained an electron)', '#15803d') +
      T(285, 20, 'opposite charges attract: ionic bond', '#dc2626', 'sm') + L(348, 118, 285, 236, 'the electron that\nmoved across (×)', '#dc2626', 'middle')); };
  return D;
})();
