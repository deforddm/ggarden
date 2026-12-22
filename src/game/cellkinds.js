/* Guin's Garden - v1.212: Plant cell, animal cell or both?

   A microscope on a stand, with a cell model beside it: a plant cell, a
   box with a stiff green wall, and an animal cell, a soft round blob. Each
   day three cards come up, one at a time, out of twelve parts and cells:
   a cell wall, chloroplasts, a big vacuole and a root cell; a centrosome,
   lysosomes, a cell with no wall and a cell from her own body; a nucleus,
   a cell membrane, mitochondria and cytoplasm. She says whether it is in
   plant cells, animal cells or both kinds. Then lines run from the close-up
   to that part in each cell that has it, and it glows; a cell without it
   fades back.
   Every fact was checked (December 2026):
   - OpenStax, Biology 2e, 4.1 "Studying Cells": the unified cell theory,
     one or more cells make up all living things and the cell is the basic
     unit of life; a cell is the smallest unit of a living thing; with few
     exceptions individual cells cannot be seen with the naked eye; Robert
     Hooke coined the term "cell" for the box-like structures he observed.
   - OpenStax, Biology 2e, 4.3 "Eukaryotic Cells": the plasma membrane
     controls what passes into and out of the cell; the nucleus houses the
     cell's DNA; the cytoplasm is organelles suspended in the gel-like
     cytosol; mitochondria are the "energy factories" of both plant and
     animal cells, and muscle cells have a very high concentration of them;
     lysosomes break down worn-out organelles, and the centrosome copies
     itself before a cell divides: animal cells each have a centrosome and
     lysosomes, whereas most plant cells do not; the plant cell has a cell
     wall, chloroplasts and a large central vacuole, structures not in
     animal cells; the cell wall is a rigid covering that protects the
     cell, supports it and gives it its shape, and its main molecule is
     cellulose; chloroplasts carry out photosynthesis, using carbon dioxide,
     water and light energy to make glucose and oxygen, and their green
     chlorophyll captures the light energy; the central vacuole regulates
     the cell's water, and when it loses water the plant wilts.
   - Oak National Academy, KS3 "Plant cell structures and their functions":
     plant and animal cells both have cytoplasm, a cell membrane, a nucleus
     and mitochondria; the membrane controls which substances enter and
     leave a cell; respiration takes place in the mitochondria; the cell
     wall is made of fibres that strengthen the cell; the vacuole holds a
     watery sap which, when full, keeps the cell firm; chloroplasts trap
     light, and a plant cell from a root has none.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.cellkinds = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var TAU = Math.PI * 2;
  var WAIT = 4215;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'plant', name: 'Plant cells', short: 'Plant', secret: 'Wall and big vacuole' },
    { id: 'animal', name: 'Animal cells', short: 'Animal', secret: 'No wall, soft edge' },
    { id: 'both', name: 'Both kinds', short: 'Both', secret: 'Plant and animal' }
  ];
  var CARDS = [
    { id: 'wall', k: 'plant', name: 'A cell wall', ask: 'A stiff wall round the very outside of the cell, made of fibres that make the cell strong and give it its shape.',
      says: 'Plant cells! Only plant cells have a stiff cell wall, made mostly of cellulose fibres.' },
    { id: 'chloro', k: 'plant', name: 'Chloroplasts', ask: 'Little green parts that trap the energy in light, so the cell can make sugar.',
      says: 'Plant cells! Chloroplasts hold green chlorophyll, which captures light energy to make sugar.' },
    { id: 'vacuole', k: 'plant', name: 'A big vacuole', ask: 'One big bag of watery sap in the middle of the cell, which keeps the cell firm when it is full.',
      says: 'Plant cells! A plant cell has one big vacuole. When it runs low on water, the plant wilts.' },
    { id: 'root', k: 'plant', name: 'A root cell', ask: 'A cell from a root, deep in the dark soil. It has no chloroplasts at all.',
      says: 'Plant cells! A root cell is a plant cell, but no light reaches it, so it has no chloroplasts.' },
    { id: 'centro', k: 'animal', name: 'A centrosome', ask: 'A small part near the nucleus that copies itself just before the cell splits in two.',
      says: 'Animal cells! Animal cells each have a centrosome, and most plant cells do not.' },
    { id: 'lyso', k: 'animal', name: 'Lysosomes', ask: 'Tiny bags that break down the worn-out parts of a cell.',
      says: 'Animal cells! Animal cells have lysosomes, and most plant cells do not.' },
    { id: 'nowall', k: 'animal', name: 'No cell wall', ask: 'A cell with only a thin, bendy membrane round its outside, and no stiff wall at all.',
      says: 'Animal cells! Animal cells have no cell wall, only the membrane round the outside.' },
    { id: 'you', k: 'animal', name: 'A cell from you', ask: 'A cell from your own body, like one from your skin or your blood.',
      says: 'Animal cells! People are animals, so every cell in your body is an animal cell.' },
    { id: 'nucleus', k: 'both', name: 'A nucleus', ask: 'A part that holds the cell\u2019s DNA and controls what the cell does.',
      says: 'Both kinds! Plant and animal cells both have a nucleus, which holds the cell\u2019s DNA.' },
    { id: 'membrane', k: 'both', name: 'A cell membrane', ask: 'A thin layer round the cell that controls what goes into it and out of it.',
      says: 'Both kinds! Every plant and animal cell has a membrane. In a plant cell it is just inside the wall.' },
    { id: 'mito', k: 'both', name: 'Mitochondria', ask: 'Small parts where respiration happens, releasing energy for the cell to use.',
      says: 'Both kinds! Mitochondria are the energy factories of both plant and animal cells.' },
    { id: 'cyto', k: 'both', name: 'Cytoplasm', ask: 'A jelly-like part that fills the cell, with its other parts floating in it.',
      says: 'Both kinds! Plant and animal cells are both filled with cytoplasm.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'share', q: 'Which parts do plant and animal cells both have?',
      opts: ['A nucleus and mitochondria', 'A wall and chloroplasts', 'A big vacuole of sap'], right: 0,
      why: 'Plant and animal cells both have a nucleus, a membrane, cytoplasm and mitochondria.' },
    { id: 'wall', q: 'What is a plant cell\u2019s wall made of?',
      opts: ['Fibres, mostly cellulose', 'Small grains of sand', 'Thin shiny plates of glass'], right: 0,
      why: 'A plant cell wall is made of fibres, mostly of cellulose, which make the cell strong.' },
    { id: 'green', q: 'What makes chloroplasts green?',
      opts: ['Chlorophyll', 'Green sap', 'Green blood'], right: 0,
      why: 'Chloroplasts hold a green pigment, chlorophyll, which captures light energy.' },
    { id: 'membrane', q: 'What does the cell membrane do?',
      opts: ['Controls what goes in and out', 'Makes the cell green', 'Holds the DNA'], right: 0,
      why: 'The membrane controls what goes into and out of the cell. The nucleus holds the DNA.' },
    { id: 'root', q: 'Why does a root cell have no chloroplasts?',
      opts: ['No light reaches it in the soil', 'Its wall is far too thick for them to fit', 'Roots are not alive'], right: 0,
      why: 'Chloroplasts trap light, and no light reaches a root deep in the soil.' },
    { id: 'wilt', q: 'Why does a plant wilt when it is short of water?',
      opts: ['Its vacuoles hold less sap, so cells go soft', 'Its chloroplasts fall out', 'Its cell walls melt'], right: 0,
      why: 'A full vacuole keeps a plant cell firm. With less water, the cells go soft and the plant wilts.' },
    { id: 'you', q: 'Which kind of cells is your body made of?',
      opts: ['Animal cells', 'Plant cells', 'A mix of both'], right: 0,
      why: 'People are animals, so the cells of your body are animal cells, with no cell wall.' },
    { id: 'mito', q: 'Where does respiration release energy in a cell?',
      opts: ['In the mitochondria', 'In the cell wall', 'In the vacuole'], right: 0,
      why: 'Respiration happens in the mitochondria, the cell\u2019s energy factories.' }
  ];
  GG.CELL_KIND_FACTS = [
    'Every living thing is made of one or more cells. A cell is the smallest unit of a living thing.',
    'Almost all cells are far too small to see without a microscope.',
    'Robert Hooke named cells, after the little box-like shapes he saw through his microscope.',
    'Plant and animal cells both have a nucleus, a cell membrane, cytoplasm and mitochondria.',
    'The nucleus holds the cell\u2019s DNA, and controls what the cell does.',
    'The cell membrane controls what goes into and out of the cell.',
    'Mitochondria are where respiration releases energy. They are the energy factories of both plant and animal cells.',
    'Muscle cells have lots and lots of mitochondria.',
    'A plant cell has a stiff wall round its outside, made mostly of cellulose fibres. It makes the cell strong and gives it its shape.',
    'Chloroplasts are green because of chlorophyll, which captures light energy. They use it, with carbon dioxide and water, to make sugar and oxygen.',
    'Not every plant cell has chloroplasts. A root cell, down in the dark soil, has none.',
    'A plant cell\u2019s big vacuole holds watery sap. When it is full, the cell is firm; when the plant is short of water, it wilts.',
    'Animal cells have no cell wall, only the membrane round the outside. Each has a centrosome and lysosomes, which most plant cells do not.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('cellkinds', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  /* the close-up, and the two cells below it */
  var BX = 210, BY = 94, BR = 42;
  var P0 = 28, P1 = 192, PT = 154, PB = 300;
  var AX = 306, AY = 226, ARX = 84, ARY = 68;
  var PNUC = [60, 196, 16], ANUC = [292, 222, 22];
  var CHLORO = [[44, 248, 1.2], [58, 284, -0.3], [100, 288, 0.1], [142, 288, -0.1], [178, 266, 1.3], [178, 172, 1.4], [150, 166, 0.2], [100, 166, -0.1]];
  var VAC = [76, 180, 92, 92];
  var PMITO = [[42, 222, 1.4], [176, 222, 1.5]], AMITO = [[352, 240, 0.6], [304, 274, 0.1], [250, 214, 1.3]];
  var LYSO = [[256, 258], [340, 266], [266, 186]];
  var CENTRO = [328, 196];
  var CHL = '#4a9a3a', NUC = '#a888d0', NUC2 = '#7a5aa8', MITO = '#e88a4a';

  /* a wobbly round outline for the animal cell */
  function blob(c) {
    c.beginPath();
    for (var i = 0; i <= 48; i++) {
      var a = i * TAU / 48, w = 1 + 0.04 * Math.sin(a * 3 + 0.6) + 0.03 * Math.cos(a * 5);
      var x = AX + Math.cos(a) * ARX * w, y = AY + Math.sin(a) * ARY * w;
      if (i) c.lineTo(x, y); else c.moveTo(x, y);
    }
    c.closePath();
  }
  function plastid(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    c.fillStyle = CHL; ell(c, 0, 0, 10, 5.5);
    c.fillStyle = '#2f6a2a'; for (var i = -1; i <= 1; i++) c.fillRect(i * 5 - 1.5, -2.5, 3, 5);
    c.restore();
  }
  function mito(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    c.fillStyle = MITO; ell(c, 0, 0, 9, 5);
    nib(c, '#b85a2a', 1.4); c.beginPath(); c.moveTo(-6, 0);
    for (var i = 0; i < 6; i++) c.lineTo(-5 + i * 2.2, i % 2 ? 3 : -3);
    c.stroke(); c.restore();
  }
  function nucleus(c, x, y, r) {
    c.fillStyle = NUC; circ(c, x, y, r);
    nib(c, NUC2, 1.6); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    c.fillStyle = NUC2; circ(c, x + r * 0.2, y - r * 0.1, r * 0.35);
  }
  function rods(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    rect(c, '#6a4a9a', -7, -2.5, 14, 5); rect(c, '#6a4a9a', -2.5, 2, 5, 12);
    c.restore();
  }
  function lyso(c, x, y, s) {
    c.fillStyle = '#f0c060'; circ(c, x, y, 6 * s);
    c.fillStyle = '#c88a2a'; circ(c, x - 2 * s, y - 1 * s, 1.4 * s); circ(c, x + 2 * s, y + 1.5 * s, 1.4 * s);
  }
  /* the two cells; root: the plant cell has no chloroplasts */
  function paintCells(c, root) {
    var i;
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#eef4f6'); g.addColorStop(1, '#dfe9ee');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    /* the plant cell: wall, membrane, cytoplasm, vacuole */
    c.fillStyle = '#5a9a3a'; GG.dr.qbox(c, P0, PT, P1 - P0, PB - PT, 10); c.fill();
    c.fillStyle = '#e6f2d6'; GG.dr.qbox(c, P0 + 6, PT + 6, P1 - P0 - 12, PB - PT - 12, 6); c.fill();
    nib(c, '#9ac87a', 1.5); GG.dr.qbox(c, P0 + 7, PT + 7, P1 - P0 - 14, PB - PT - 14, 5); c.stroke();
    c.fillStyle = '#cfe6f4'; GG.dr.qbox(c, VAC[0], VAC[1], VAC[2], VAC[3], 16); c.fill();
    nib(c, '#8ab8d8', 1.5); GG.dr.qbox(c, VAC[0], VAC[1], VAC[2], VAC[3], 16); c.stroke();
    nucleus(c, PNUC[0], PNUC[1], PNUC[2]);
    if (!root) for (i = 0; i < CHLORO.length; i++) plastid(c, CHLORO[i][0], CHLORO[i][1], CHLORO[i][2], 1);
    for (i = 0; i < PMITO.length; i++) mito(c, PMITO[i][0], PMITO[i][1], PMITO[i][2], 1);
    /* the animal cell: membrane round cytoplasm */
    c.fillStyle = '#f8e4de'; blob(c); c.fill();
    nib(c, '#d0907e', 2.5); blob(c); c.stroke();
    nucleus(c, ANUC[0], ANUC[1], ANUC[2]);
    rods(c, CENTRO[0], CENTRO[1], 1);
    for (i = 0; i < LYSO.length; i++) lyso(c, LYSO[i][0], LYSO[i][1], 1);
    for (i = 0; i < AMITO.length; i++) mito(c, AMITO[i][0], AMITO[i][1], AMITO[i][2], 1);
    cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = '#3a4a4e';
    c.fillText('Plant cell', (P0 + P1) / 2, 318); c.fillText('Animal cell', AX, 318);
  }

  /* where each card's part is in each cell: a list of rings [x, y, r] or
     an outline, and which cells have it */
  var GLOW = '255,190,40';
  function rings(c, L2, a, r) { nib(c, 'rgba(' + GLOW + ',' + a + ')', 3.5); for (var i = 0; i < L2.length; i++) { c.beginPath(); c.arc(L2[i][0], L2[i][1], r || L2[i][2] || 13, 0, TAU); c.stroke(); } }
  function wallLine(c, a, inner) {
    nib(c, 'rgba(' + GLOW + ',' + a + ')', inner ? 3 : 4.5);
    if (inner) GG.dr.qbox(c, P0 + 8, PT + 8, P1 - P0 - 16, PB - PT - 16, 5); else GG.dr.qbox(c, P0 - 2, PT - 2, P1 - P0 + 4, PB - PT + 4, 12);
    c.stroke();
  }
  function blobLine(c, a) { nib(c, 'rgba(' + GLOW + ',' + a + ')', 4.5); c.save(); c.translate(AX, AY); c.scale(1.03, 1.04); c.translate(-AX, -AY); blob(c); c.restore(); c.stroke(); }
  var SPOTS = {
    wall: { plant: function (c, a) { wallLine(c, a); }, at: [[P0, 220]] },
    chloro: { plant: function (c, a) { rings(c, CHLORO, a, 12); }, at: [[100, 166]] },
    vacuole: { plant: function (c, a) { nib(c, 'rgba(' + GLOW + ',' + a + ')', 4); GG.dr.qbox(c, VAC[0] - 3, VAC[1] - 3, VAC[2] + 6, VAC[3] + 6, 18); c.stroke(); }, at: [[VAC[0] + 46, VAC[1]]] },
    root: { plant: function (c, a) { wallLine(c, a); }, at: [[110, PT]] },
    centro: { animal: function (c, a) { rings(c, [CENTRO], a, 15); }, at: [CENTRO] },
    lyso: { animal: function (c, a) { rings(c, LYSO, a, 10); }, at: [LYSO[2]] },
    nowall: { animal: function (c, a) { blobLine(c, a); }, at: [[AX, AY - ARY]] },
    you: { animal: function (c, a) { blobLine(c, a); }, at: [[AX, AY - ARY]] },
    nucleus: { plant: function (c, a) { rings(c, [PNUC], a, PNUC[2] + 5); }, animal: function (c, a) { rings(c, [ANUC], a, ANUC[2] + 5); }, at: [PNUC, ANUC] },
    membrane: { plant: function (c, a) { wallLine(c, a, true); }, animal: function (c, a) { blobLine(c, a); }, at: [[150, PT + 8], [AX - 40, AY - ARY + 4]] },
    mito: { plant: function (c, a) { rings(c, PMITO, a, 12); }, animal: function (c, a) { rings(c, AMITO, a, 12); }, at: [PMITO[1], AMITO[2]] },
    cyto: {
      plant: function (c, a) { c.fillStyle = 'rgba(' + GLOW + ',' + a * 0.3 + ')'; GG.dr.qbox(c, P0 + 6, PT + 6, P1 - P0 - 12, PB - PT - 12, 6); c.fill(); },
      animal: function (c, a) { c.fillStyle = 'rgba(' + GLOW + ',' + a * 0.3 + ')'; blob(c); c.fill(); }, at: [[150, 200], [AX + 30, AY + 10]]
    }
  };

  /* the close-up in the bubble, drawn round 0, 0 inside a circle of 40 */
  var PICS = {
    wall: function (c, t) {
      rect(c, '#e6f2d6', -40, -40, 80, 80); rect(c, '#5a9a3a', -40, -40, 22, 80);
      nib(c, '#3a7a2a', 1.5);
      for (var i = 0; i < 9; i++) { sline(c, -40, -36 + i * 9, -18, -40 + i * 9 + 6); sline(c, -40, -30 + i * 9, -18, -36 + i * 9); }
      nib(c, '#9ac87a', 2); sline(c, -14, -40, -14, 40);
      plastid(c, 14, -8 + Math.sin(t * 1.5) * 2, 1.4, 1.6);
    },
    chloro: function (c, t) {
      rect(c, '#e6f2d6', -40, -40, 80, 80);
      c.save(); c.rotate(-0.3); c.fillStyle = CHL; ell(c, 0, 0, 34, 20);
      nib(c, '#2f6a2a', 2); c.beginPath(); c.ellipse(0, 0, 34, 20, 0, 0, TAU); c.stroke();
      c.fillStyle = '#2f6a2a';
      for (var i = -2; i <= 2; i++) for (var j = 0; j < 4; j++) c.fillRect(i * 12 - 4, -9 + j * 5, 8, 3);
      c.restore();
      c.fillStyle = 'rgba(255,240,150,' + (0.4 + 0.3 * Math.sin(t * 3)) + ')';
      for (var k = 0; k < 3; k++) circ(c, -30 + k * 6, -30 + k * 4 + ((t * 20 + k * 9) % 18), 2.5);
    },
    vacuole: function (c, t) {
      rect(c, '#e6f2d6', -40, -40, 80, 80);
      var s = 1 + 0.03 * Math.sin(t * 2);
      c.fillStyle = '#cfe6f4'; GG.dr.qbox(c, -30 * s, -28 * s, 60 * s, 56 * s, 16); c.fill();
      nib(c, '#6a9ac8', 2); GG.dr.qbox(c, -30 * s, -28 * s, 60 * s, 56 * s, 16); c.stroke();
      nib(c, 'rgba(90,140,200,0.6)', 1.5);
      for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 0, 6 + i * 7 + (t * 6) % 7, 0, TAU); c.stroke(); }
    },
    root: function (c, t) {
      rect(c, '#8a6a4a', -40, -40, 80, 80);
      c.fillStyle = '#6a4e34'; for (var i = 0; i < 12; i++) circ(c, -34 + (i * 23) % 70, -34 + (i * 37) % 70, 3);
      nib(c, '#f2ead6', 10); c.lineCap = 'round'; sline(c, -6, -40, 2, 40);
      nib(c, '#f2ead6', 1.6);
      for (var k = 0; k < 6; k++) { var y = -26 + k * 10, sw = Math.sin(t * 2 + k) * 2; sline(c, -2 + k * 0.8, y, -18 + sw, y + 6); sline(c, 0 + k * 0.8, y + 4, 18 + sw, y + 10); }
    },
    centro: function (c, t) {
      rect(c, '#f8e4de', -40, -40, 80, 80);
      c.save(); c.rotate(Math.sin(t * 1.2) * 0.15);
      rect(c, '#6a4a9a', -24, -8, 34, 14); rect(c, '#6a4a9a', -2, -2, 14, 34);
      nib(c, '#4a2a7a', 1.2); for (var i = 0; i < 5; i++) { sline(c, -22 + i * 7, -8, -22 + i * 7, 6); sline(c, -2, 4 + i * 6, 12, 4 + i * 6); }
      c.restore();
    },
    lyso: function (c, t) {
      rect(c, '#f8e4de', -40, -40, 80, 80);
      c.fillStyle = '#f0c060'; circ(c, 0, 4, 24);
      nib(c, '#c88a2a', 2); c.beginPath(); c.arc(0, 4, 24, 0, TAU); c.stroke();
      c.fillStyle = '#c88a2a'; for (var i = 0; i < 6; i++) circ(c, -12 + (i % 3) * 12, -4 + Math.floor(i / 3) * 14, 2.6);
      var d = clamp((t % 3) / 1.5, 0, 1);
      c.fillStyle = 'rgba(150,140,130,' + (1 - d) + ')'; c.fillRect(-36 + d * 30, -32 + d * 22, 10, 6);
    },
    nowall: function (c, t) {
      rect(c, '#eef4f6', -40, -40, 80, 80);
      c.fillStyle = '#f8e4de'; c.beginPath(); c.moveTo(-40, 40);
      for (var x = -40; x <= 40; x += 4) c.lineTo(x, -6 + Math.sin(x * 0.12 + t * 2) * 5);
      c.lineTo(40, 40); c.closePath(); c.fill();
      nib(c, '#d0907e', 2.5); c.beginPath();
      for (var x2 = -40; x2 <= 40; x2 += 4) { var y2 = -6 + Math.sin(x2 * 0.12 + t * 2) * 5; if (x2 === -40) c.moveTo(x2, y2); else c.lineTo(x2, y2); }
      c.stroke();
    },
    you: function (c, t) {
      rect(c, '#e8eef6', -40, -40, 80, 80);
      c.fillStyle = '#5a7aa8'; circ(c, 0, -18, 10);
      GG.dr.qbox(c, -14, -6, 28, 34, 8); c.fill();
      nib(c, '#5a7aa8', 6); c.lineCap = 'round';
      var w = Math.sin(t * 3) * 0.4;
      sline(c, -12, 0, -24, 14); sline(c, 12, 0, 24 + w * 10, -12);
      sline(c, -6, 28, -8, 40); sline(c, 6, 28, 8, 40);
    },
    nucleus: function (c, t) {
      rect(c, '#e6f2d6', -40, -40, 40, 80); rect(c, '#f8e4de', 0, -40, 40, 80);
      c.fillStyle = NUC; circ(c, 0, 0, 30);
      nib(c, NUC2, 2); c.beginPath(); c.arc(0, 0, 30, 0, TAU); c.stroke();
      nib(c, '#4a2a7a', 2);
      for (var i = 0; i < 3; i++) {
        c.beginPath();
        for (var k = 0; k <= 12; k++) { var x = -20 + k * 3.4, y = -12 + i * 12 + Math.sin(k * 0.9 + t * 2 + i) * 4; if (k) c.lineTo(x, y); else c.moveTo(x, y); }
        c.stroke();
      }
    },
    membrane: function (c, t) {
      rect(c, '#eef4f6', -40, -40, 80, 40); rect(c, '#f8e4de', -40, 0, 80, 40);
      rect(c, '#d0907e', -40, -3, 80, 6);
      var d = (t * 30) % 60;
      c.fillStyle = '#5a9ad8'; circ(c, -14, -30 + d, 4);
      c.fillStyle = '#e8a03a'; circ(c, 14, 30 - d, 4);
    },
    mito: function (c, t) {
      rect(c, '#e6f2d6', -40, -40, 40, 80); rect(c, '#f8e4de', 0, -40, 40, 80);
      c.save(); c.rotate(-0.4); c.fillStyle = MITO; ell(c, 0, 0, 34, 18);
      nib(c, '#b85a2a', 2.5); c.beginPath(); c.moveTo(-26, 0);
      for (var i = 0; i < 12; i++) c.lineTo(-24 + i * 4.4, i % 2 ? 10 : -10);
      c.stroke(); c.restore();
      c.fillStyle = 'rgba(255,230,120,' + (0.5 + 0.4 * Math.sin(t * 4)) + ')';
      for (var k = 0; k < 4; k++) { var a = t * 1.5 + k * TAU / 4; circ(c, Math.cos(a) * 36, Math.sin(a) * 30, 3); }
    },
    cyto: function (c, t) {
      rect(c, '#e6f2d6', -40, -40, 40, 80); rect(c, '#f8e4de', 0, -40, 40, 80);
      c.fillStyle = 'rgba(200,220,240,0.5)'; circ(c, 0, 0, 34);
      c.fillStyle = '#9a8ab8';
      for (var i = 0; i < 14; i++) { var a = i * 2.4 + t * 0.4, r = 8 + (i * 7) % 24; circ(c, Math.cos(a) * r, Math.sin(a) * r, 1.8); }
      mito(c, -12, 12, 0.6 + Math.sin(t) * 0.2, 1.2);
    }
  };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#1a2c30', '#d4dee0', true);
    GG.dr.still(c, 'screen-cellkinds', 'cells', C.id === 'root' ? 'root' : '', CK._dpr || 1, L, TOP, R - L, BOT - TOP, function (x) { paintCells(x, C.id === 'root'); });
    var e = play ? ease(clamp((t - 0.4) / 1.0, 0, 1)) : 0, S = SPOTS[C.id], k = C.k, i;
    if (e > 0) {
      /* the cell without it fades back */
      c.fillStyle = 'rgba(223,233,238,' + 0.6 * e + ')';
      if (k === 'animal') { GG.dr.qbox(c, P0 - 4, PT - 4, P1 - P0 + 8, PB - PT + 8, 12); c.fill(); }
      if (k === 'plant') { c.save(); c.translate(AX, AY); c.scale(1.06, 1.08); c.translate(-AX, -AY); blob(c); c.restore(); c.fill(); }
      /* lines from the close-up to the part */
      var ln = ease(clamp((t - 0.6) / 0.8, 0, 1));
      nib(c, 'rgba(60,80,90,' + 0.5 * e + ')', 2); c.setLineDash([5, 5]);
      for (i = 0; i < S.at.length; i++) {
        var p = S.at[i], a = Math.atan2(p[1] - BY, p[0] - BX), x0 = BX + Math.cos(a) * BR, y0 = BY + Math.sin(a) * BR;
        sline(c, x0, y0, x0 + (p[0] - x0) * ln, y0 + (p[1] - y0) * ln);
      }
      c.setLineDash([]);
      var g = e * (0.75 + 0.25 * Math.sin(t * 5));
      if (S.plant) S.plant(c, g);
      if (S.animal) S.animal(c, g);
    }
    /* the close-up */
    c.save();
    c.beginPath(); c.arc(BX, BY, BR, 0, TAU); c.clip();
    c.translate(BX, BY); PICS[C.id](c, play ? t : 0.8);
    c.restore();
    nib(c, '#3a4a4e', 3); c.beginPath(); c.arc(BX, BY, BR, 0, TAU); c.stroke();
    if (e > 0) { nib(c, 'rgba(' + GLOW + ',' + e + ')', 3); c.beginPath(); c.arc(BX, BY, BR + 4, 0, TAU); c.stroke(); }
    c.restore();
  }

  /* the key at the side: each kind's own little picture */
  function icon(c, id, x, y) {
    c.save();
    if (id !== 'animal') {
      var px = id === 'both' ? x - 9 : x;
      c.fillStyle = '#5a9a3a'; c.fillRect(px - 9, y - 11, 18, 22);
      c.fillStyle = '#e6f2d6'; c.fillRect(px - 6, y - 8, 12, 16);
      c.fillStyle = NUC; circ(c, px - 1, y - 3, 3);
    }
    if (id !== 'plant') {
      var ax = id === 'both' ? x + 10 : x;
      c.fillStyle = '#f8e4de'; ell(c, ax, y, 11, 10);
      nib(c, '#d0907e', 1.5); c.beginPath(); c.ellipse(ax, y, 11, 10, 0, 0, TAU); c.stroke();
      c.fillStyle = NUC; circ(c, ax, y, 4);
    }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which cells?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var CK = GG.CellKinds = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 139, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['CELLS', 'cell model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what is in plant and animal cells' : 'Tap to look at today\u2019s cell cards';
    },

    /* ---------- in the world ---------- */
    /* a little microscope on a stand. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#3a4048'; c.fillRect(-12, -18, 22, 4);
        c.fillStyle = '#5a6068'; c.fillRect(4, -38, 5, 22);
        c.fillStyle = '#c8ccd0'; c.fillRect(-10, -26, 18, 3);
        c.save(); c.translate(-2, -36); c.rotate(-0.35);
        c.fillStyle = '#2a3038'; c.fillRect(-3, -10, 7, 18);
        c.fillStyle = '#7a8088'; c.fillRect(-2, -14, 5, 5);
        c.restore();
        c.fillStyle = '#5a9a3a'; c.fillRect(13, -24, 6, 8);
        c.fillStyle = '#f0c8bc'; c.beginPath(); c.arc(16, -30, 3.5, 0, Math.PI * 2); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'ck-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(CK, {
    key: 'cellkinds', pre: 'ck', per: PER_DAY, order: order, qs: QS, facts: GG.CELL_KIND_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Every living thing is made of cells. Plant cells and animal cells share some parts, and each has parts of its own. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it in plant cells, animal cells or both kinds?';
    },
    run: 'Watch the cell model\u2026', more: 'And a question about cells:',
    at: 'the cell model'
  });
  GG.tableBase(CK, { key: 'cellkinds', pre: 'ck', hint: 'Near here there is a cell model. Is each part in plant cells, animal cells or both?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
