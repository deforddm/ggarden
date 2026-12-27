/* Guin's Garden - v1.291: Blade, vein, stalk or stoma?

   A leaf board: on the left of the card, something about a leaf, like a
   water lily pad lying on the pond, the thick line down a leaf's middle,
   an aspen's fluttering leaves or the tiny gaps on a leaf's underside; on
   the right, a dark board with a leaf on its twig and a round lens beside
   it that shows one of those tiny gaps up close. Each day three cards
   come up, one at a time, out of twelve, and she says which part of the
   leaf it is about: the blade, a vein, the stalk or a stoma. Then that
   part lights up in gold. It goes with the kinds of leaf board (v1.207,
   simple, compound or needles) and the autumn colour board (v1.277);
   neither names the parts of one leaf.
   Every fact was checked (December 2026):
   - OpenStax, Biology for AP Courses 2e, 23.4 "Leaves": each leaf
     typically has a leaf blade, the lamina, its widest part; some leaves
     are attached to the stem by a petiole, and leaves without one are
     sessile; most leaves have a midrib, which runs the length of the leaf
     and branches to each side into veins; the xylem in them carries water
     and minerals to the leaves, and the phloem carries the products of
     photosynthesis from the leaf to the rest of the plant; monocots such
     as the tulip have parallel veins, dicots such as the small-leaved lime
     (linden) have net-like veins, and the ginkgo's veins fork; stomata on
     the leaf underside allow gas exchange, and two guard cells surround
     each stoma, regulating its opening and closing; many tropical plants
     have very broad leaves to capture as much sunlight as they can; many
     water plants have leaves with a wide blade that floats; a waxy cuticle
     slows the loss of water from the leaf.
   - Science Learning Hub (New Zealand), "Stoma open and closed": stomata
     open to take in carbon dioxide for photosynthesis and let out oxygen,
     and close to reduce water loss.
   - Radboud University, "The leaf: floating plants": on floating leaves
     such as the water lily's, the stomata are on the top side only.
   - Woodland Trust, "Aspen": the leaf stalks are flattened and flexible
     near the blade, which is why the leaves flutter so easily.
   - USDA Forest Service, "Why leaves change color" (as on the autumn
     colour board): in autumn a layer of cells forms where the leaf stalk
     joins the twig, and a leaf scar is left when the leaf falls.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.leafparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(18,34,24,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6585;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'blade', name: 'Blade', short: 'Blade', secret: 'The flat part' },
    { id: 'vein', name: 'Vein', short: 'Vein', secret: 'Carries water' },
    { id: 'stalk', name: 'Stalk', short: 'Stalk', secret: 'Joins the twig' },
    { id: 'stoma', name: 'Stoma', short: 'Stoma', secret: 'A tiny gap' }
  ];
  var CARDS = [
    { id: 'widest', k: 'blade', name: 'The widest part', ask: 'The wide, flat, green part of a leaf, out to its edges.',
      says: 'Blade! The blade is the widest part of a leaf. Its proper name is the lamina.' },
    { id: 'broad', k: 'blade', name: 'Broad for sunlight', ask: 'Many rainforest plants grow this very broad, to catch all the sunlight they can.',
      says: 'Blade! Many rainforest plants have very broad leaf blades, to catch as much sunlight as they can.' },
    { id: 'pad', k: 'blade', name: 'Flat on the pond', ask: 'On a water lily it is wide and round, and lies flat on top of the pond.',
      says: 'Blade! Many water plants have wide leaf blades that float on the water.' },
    { id: 'midrib', k: 'vein', name: 'Down the middle', ask: 'The thick line down the middle of a leaf, from its base to its tip. It is called the midrib.',
      says: 'Vein! The midrib is the biggest vein in a leaf, and smaller veins branch off it to each side.' },
    { id: 'water', k: 'vein', name: 'Water to every part', ask: 'Fine tubes that bring water and minerals out to every part of the leaf.',
      says: 'Vein! The veins carry water and minerals into the leaf, out to its edges.' },
    { id: 'tulip', k: 'vein', name: 'Straight on a tulip', ask: 'On a tulip leaf they run side by side in straight lines, from end to end.',
      says: 'Vein! A tulip\u2019s veins run side by side, but a lime tree leaf\u2019s veins make a net.' },
    { id: 'joins', k: 'stalk', name: 'Joins it to the twig', ask: 'The thin part that holds a leaf out from its twig.',
      says: 'Stalk! The leaf stalk joins the leaf to the stem. Its proper name is the petiole.' },
    { id: 'aspen', k: 'stalk', name: 'Aspen leaves flutter', ask: 'On an aspen it is flat and bendy, so the leaves flutter in the gentlest breeze.',
      says: 'Stalk! An aspen\u2019s leaf stalks are flattened, which is why its leaves flutter so easily.' },
    { id: 'scar', k: 'stalk', name: 'Where it lets go', ask: 'In autumn, a layer of cells forms at its bottom end, and the leaf falls off.',
      says: 'Stalk! A layer of cells forms where the leaf stalk joins the twig, and a leaf scar is left.' },
    { id: 'under', k: 'stoma', name: 'Tiny gaps beneath', ask: 'Tiny gaps in the skin on the underside of most leaves, that let air in and out.',
      says: 'Stoma! Most leaves have their stomata underneath. One is a stoma, and two or more are stomata.' },
    { id: 'guard', k: 'stoma', name: 'Two guard cells', ask: 'Two curved cells sit round it, one on each side, and open and close it.',
      says: 'Stoma! Two guard cells surround each stoma and open or close it.' },
    { id: 'shut', k: 'stoma', name: 'Shut to save water', ask: 'It closes up to stop the leaf losing too much water.',
      says: 'Stoma! Stomata open to let carbon dioxide in and oxygen out, and close to save water.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'petiole', q: 'What is the proper name for a leaf stalk?',
      opts: ['A midrib', 'A petiole', 'A stoma'], right: 1,
      why: 'A leaf stalk is called a petiole. It joins the leaf to the stem.' },
    { id: 'guard', q: 'What do the two guard cells beside a stoma do?',
      opts: ['Open and close it', 'Hold the leaf on', 'Carry water to the tip'], right: 0,
      why: 'Two guard cells surround each stoma and open or close it.' },
    { id: 'co2', q: 'What do open stomata let into the leaf, for it to use in sunlight?',
      opts: ['Rainwater from clouds', 'Soil', 'Carbon dioxide'], right: 2,
      why: 'Stomata open to let in carbon dioxide, which the leaf uses in sunlight, and to let out oxygen.' },
    { id: 'lily', q: 'Where are the stomata on a water lily leaf, floating on the pond?',
      opts: ['Only on the top side', 'Only underneath', 'All along the stalk'], right: 0,
      why: 'A floating leaf has its stomata only on its top side, where they meet the air.' },
    { id: 'carry', q: 'What do the veins carry into a leaf?',
      opts: ['Sunlight', 'Water and minerals', 'Sand'], right: 1,
      why: 'The veins carry water and minerals into the leaf, out to its edges.' },
    { id: 'net', q: 'Which leaf has veins that make a net?',
      opts: ['A tulip leaf', 'A blade of grass', 'A lime tree leaf'], right: 2,
      why: 'A lime tree leaf\u2019s veins branch and make a net. A tulip\u2019s run side by side.' },
    { id: 'sessile', q: 'What is a leaf with no stalk, joined straight to the stem, called?',
      opts: ['Sessile', 'Compound', 'Evergreen'], right: 0,
      why: 'A leaf with no stalk, joined straight to the stem, is called sessile.' },
    { id: 'wax', q: 'What covers a leaf and slows down the water it loses?',
      opts: ['A thin waxy layer', 'Tiny feathers', 'A layer of soil'], right: 0,
      why: 'A thin waxy layer, the cuticle, covers the leaf and slows the loss of water.' }
  ];
  GG.LEAFPART_FACTS = [
    'A leaf has a wide, flat blade, veins that carry water through it, and a stalk that joins it to the stem.',
    'A leaf stalk is called a petiole. A leaf with no stalk, joined straight to the stem, is called sessile.',
    'The midrib runs down the middle of a leaf, and smaller veins branch off it to each side.',
    'Veins carry water and minerals into the leaf, and carry what the leaf makes in sunlight out to the rest of the plant.',
    'A tulip\u2019s veins run side by side in straight lines. A lime tree leaf\u2019s veins make a net, and a ginkgo\u2019s fork in two.',
    'Stomata are tiny gaps in a leaf\u2019s skin, mostly on the underside. Two guard cells open and close each one.',
    'Stomata open to let in carbon dioxide and let out oxygen, and close to save water.',
    'A water lily leaf floats on the pond, and its stomata are only on its top side.',
    'An aspen\u2019s leaf stalks are flattened, so its leaves flutter in the gentlest breeze.',
    'In autumn a layer of cells forms where the leaf stalk joins the twig, and the leaf falls, leaving a scar.'
  ];

  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* the outline of a leaf blade from (0, 0) to (L, 0), w at its widest */
  function bladePath(c, L, w) {
    c.beginPath(); c.moveTo(0, 0);
    c.bezierCurveTo(L * 0.18, -w * 1.25, L * 0.7, -w * 0.95, L, 0);
    c.bezierCurveTo(L * 0.7, w * 0.95, L * 0.18, w * 1.25, 0, 0);
    c.closePath();
  }
  /* a leaf with its base at (x, y), pointing along angle a: o = { fill,
     vein (colour), veins ('net', 'par' or none), mid (midrib width),
     stalk (length), stalkCol } */
  function leaf(c, x, y, a, L, w, o) {
    c.save(); c.translate(x, y); c.rotate(a);
    if (o.stalk) { nib(c, o.stalkCol || '#6a8a3a', o.sw || 3); sline(c, -o.stalk, 0, 0, 0); }
    c.fillStyle = o.fill || '#5a9a3a'; bladePath(c, L, w); c.fill();
    if (o.edge) { nib(c, o.edge, 1.2); c.stroke(); }
    if (o.vein) {
      bladePath(c, L, w); c.clip();
      nib(c, o.vein, o.mid || 2); sline(c, 0, 0, L * 0.97, 0);
      nib(c, o.vein, Math.max(1, (o.mid || 2) * 0.5));
      var i, t;
      if (o.veins === 'par') {
        for (i = -3; i <= 3; i++) if (i) { c.beginPath(); c.moveTo(L * 0.03, 0); c.quadraticCurveTo(L * 0.45, i * w * 0.27, L * 0.97, 0); c.stroke(); }
      } else if (o.veins !== 'none') {
        for (i = 1; i <= 6; i++) {
          t = i / 7.5; var hw = w * (0.95 - Math.abs(t - 0.35) * 0.9);
          sline(c, L * t, 0, L * t + hw * 0.6, -hw * 0.8); sline(c, L * t, 0, L * t + hw * 0.6, hw * 0.8);
          if (o.veins === 'net') { nib(c, o.vein, 0.8); sline(c, L * t + hw * 0.3, -hw * 0.4, L * (t + 0.13), -hw * 0.25); sline(c, L * t + hw * 0.3, hw * 0.4, L * (t + 0.13), hw * 0.25); nib(c, o.vein, Math.max(1, (o.mid || 2) * 0.5)); }
        }
      }
    }
    c.restore();
  }
  /* one stoma seen close up: two bean-shaped guard cells round a gap */
  function stoma(c, x, y, s, col, gap, open) {
    var g = open === false ? 0.15 : 1;
    c.fillStyle = col;
    c.beginPath(); c.ellipse(x - s * (0.32 + 0.12 * g), y, s * 0.42, s, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + s * (0.32 + 0.12 * g), y, s * 0.42, s, 0, 0, TAU); c.fill();
    c.fillStyle = gap; c.beginPath(); c.ellipse(x, y, s * 0.16 * g + 0.6, s * 0.62, 0, 0, TAU); c.fill();
  }
  function sky(c, top, bot) {
    var gr = c.createLinearGradient(0, 54, 0, 302); gr.addColorStop(0, top); gr.addColorStop(1, bot);
    c.fillStyle = gr; c.fillRect(18, 54, 184, 248);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, x, y, a;
    if (id === 'widest') {
      rect(c, '#e6eed8', 18, 54, 184, 248);
      nib(c, '#5a3a20', 6); sline(c, 30, 300, 58, 250);
      leaf(c, 62, 246, -0.95, 200, 62, { fill: '#5aa03a', vein: '#3a7a2a', mid: 3, stalk: 10, stalkCol: '#5a3a20', sw: 4 });
    } else if (id === 'broad') {
      sky(c, '#2a5a2a', '#123a1a');
      c.fillStyle = 'rgba(255,248,190,0.22)';
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(40 + i * 46, 54); c.lineTo(62 + i * 46, 54); c.lineTo(20 + i * 52, 302); c.lineTo(8 + i * 52, 302); c.closePath(); c.fill(); }
      leaf(c, 110, 300, -1.9, 150, 62, { fill: '#3a8a2a', vein: '#2a6a1e', mid: 3 });
      leaf(c, 110, 300, -0.95, 140, 56, { fill: '#4a9a32', vein: '#2a6a1e', mid: 3 });
      leaf(c, 110, 300, -2.85, 120, 50, { fill: '#3a8028', vein: '#2a6a1e', mid: 3 });
    } else if (id === 'pad') {
      rect(c, '#3a6a8a', 18, 54, 184, 248);
      nib(c, 'rgba(220,240,255,0.35)', 1.5);
      for (i = 0; i < 12; i++) { x = 26 + (i * 47) % 170; y = 62 + (i * 61) % 236; c.beginPath(); c.ellipse(x, y, 12, 4, 0, 0, TAU); c.stroke(); }
      var pads = [[96, 176, 62], [168, 98, 30], [44, 268, 26], [170, 262, 34]];
      for (i = 0; i < pads.length; i++) {
        var P = pads[i];
        c.fillStyle = '#4a8a2e'; c.beginPath(); c.moveTo(P[0], P[1]); c.arc(P[0], P[1], P[2], 0.25 + i, TAU - 0.25 + i); c.closePath(); c.fill();
        nib(c, 'rgba(40,90,30,0.8)', 1.2); for (a = 0; a < 10; a++) { var q = 0.4 + i + a * (TAU - 0.8) / 9; sline(c, P[0], P[1], P[0] + Math.cos(q) * P[2] * 0.9, P[1] + Math.sin(q) * P[2] * 0.9); }
      }
      c.fillStyle = '#f8f4f8'; for (a = 0; a < 8; a++) { var r = a * TAU / 8; ell(c, 110 + Math.cos(r) * 12, 150 + Math.sin(r) * 7, 9, 4, r); }
      c.fillStyle = '#f2c84a'; circ(c, 110, 148, 5);
    } else if (id === 'midrib') {
      rect(c, '#efe8d4', 18, 54, 184, 248);
      leaf(c, 110, 296, -Math.PI / 2, 236, 78, { fill: '#6aaa42', vein: '#d8ecb0', mid: 5, veins: 'net' });
    } else if (id === 'water') {
      rect(c, '#e6eed8', 18, 54, 184, 248);
      leaf(c, 110, 296, -Math.PI / 2, 236, 78, { fill: '#5a9a3a', vein: '#4aa8e8', mid: 4, stalk: 0 });
      c.fillStyle = '#4aa8e8';
      for (i = 0; i < 7; i++) { y = 280 - i * 30; c.beginPath(); c.moveTo(110, y - 8); c.quadraticCurveTo(116, y, 110, y + 4); c.quadraticCurveTo(104, y, 110, y - 8); c.fill(); }
    } else if (id === 'tulip') {
      sky(c, '#cfe4f4', '#e8f0e0');
      rect(c, '#7a5a3a', 18, 284, 184, 18);
      nib(c, '#4a8a3a', 4); sline(c, 110, 284, 110, 110);
      leaf(c, 108, 282, -2.05, 160, 30, { fill: '#4a8a3e', vein: '#b8e09a', mid: 2.4, veins: 'par' });
      leaf(c, 112, 282, -1.05, 160, 30, { fill: '#4e9042', vein: '#b8e09a', mid: 2.4, veins: 'par' });
      c.fillStyle = '#d83a4a'; c.beginPath(); c.moveTo(92, 92); c.quadraticCurveTo(92, 124, 110, 126); c.quadraticCurveTo(128, 124, 128, 92); c.lineTo(119, 104); c.lineTo(110, 86); c.lineTo(101, 104); c.closePath(); c.fill();
    } else if (id === 'joins') {
      rect(c, '#dbe8cc', 18, 54, 184, 248);
      nib(c, '#6a4a2a', 9); sline(c, 18, 270, 202, 150);
      var J = [[50, 249, -1.9], [92, 222, -0.6], [134, 195, -2.2], [176, 168, -0.5]];
      for (i = 0; i < J.length; i++) leaf(c, J[i][0] + Math.cos(J[i][2]) * 22, J[i][1] + Math.sin(J[i][2]) * 22, J[i][2], 74, 24, { fill: '#5aa03a', vein: '#3a7a2a', mid: 1.6, stalk: 22, stalkCol: '#7a9a3a', sw: 3 });
    } else if (id === 'aspen') {
      sky(c, '#d4e4f0', '#e8f0e4');
      nib(c, '#e8e4d8', 10); sline(c, 100, 302, 104, 54); nib(c, '#3a3a34', 2); for (i = 0; i < 6; i++) sline(c, 98, 80 + i * 38, 106, 80 + i * 38);
      nib(c, '#9aa894', 3); sline(c, 104, 150, 170, 112); sline(c, 102, 200, 40, 168);
      var A = [[150, 120, -0.7], [172, 104, 0.4], [60, 176, -2.4], [42, 160, 2.6], [128, 134, 1.2], [80, 186, 1.9]];
      for (i = 0; i < A.length; i++) leaf(c, A[i][0], A[i][1], A[i][2], 34, 17, { fill: i % 2 ? '#7ab84a' : '#9ac85a', vein: '#5a8a3a', mid: 1, stalk: 12, stalkCol: '#8a9a6a', sw: 1.6 });
      nib(c, 'rgba(80,100,140,0.6)', 2.4);
      for (i = 0; i < 3; i++) { y = 74 + i * 22; c.beginPath(); c.moveTo(24, y); c.quadraticCurveTo(60, y - 10, 84, y); c.quadraticCurveTo(96, y + 6, 90, y + 12); c.stroke(); }
    } else if (id === 'scar') {
      sky(c, '#e8d8b8', '#d8c098');
      nib(c, '#6a4a2a', 10); sline(c, 18, 140, 202, 120);
      c.fillStyle = '#f0e2c4'; c.beginPath(); c.moveTo(102, 128); c.quadraticCurveTo(112, 122, 122, 128); c.quadraticCurveTo(118, 142, 112, 144); c.quadraticCurveTo(106, 142, 102, 128); c.fill();
      c.fillStyle = '#4a3020'; for (i = -1; i <= 1; i++) circ(c, 112 + i * 5, 133, 1.8);
      leaf(c, 116, 232, -2.3, 70, 26, { fill: '#d8782a', vein: '#a8501a', mid: 1.6, stalk: 18, stalkCol: '#a8782a', sw: 3 });
      leaf(c, 46, 280, -0.6, 56, 22, { fill: '#c8a02a', vein: '#9a7a1a', mid: 1.4, stalk: 14, stalkCol: '#a8782a', sw: 2.5 });
      leaf(c, 172, 286, -2.8, 50, 20, { fill: '#b84a1e', vein: '#8a3a14', mid: 1.4, stalk: 12, stalkCol: '#a8782a', sw: 2.5 });
      nib(c, 'rgba(110,80,40,0.5)', 1.5); c.setLineDash([4, 5]); c.beginPath(); c.moveTo(112, 142); c.quadraticCurveTo(140, 180, 120, 212); c.stroke(); c.setLineDash([]);
    } else if (id === 'under') {
      rect(c, '#dfe6d4', 18, 54, 184, 248);
      leaf(c, 60, 270, -0.9, 190, 60, { fill: '#a8c890', vein: '#d8ead0', mid: 3, edge: '#7a9a6a' });
      c.fillStyle = '#20301c'; circ(c, 140, 140, 46);
      c.fillStyle = '#b8d4a0'; circ(c, 140, 140, 42);
      for (i = 0; i < 5; i++) stoma(c, 112 + (i % 3) * 28, 122 + Math.floor(i / 3) * 34 + (i % 2) * 6, 8, '#4a8a3a', '#20301c');
      nib(c, '#20301c', 6); sline(c, 106, 174, 84, 196);
    } else if (id === 'guard') {
      rect(c, '#cfe2c0', 18, 54, 184, 248);
      nib(c, 'rgba(90,130,80,0.45)', 1.2);
      for (i = 0; i < 16; i++) { x = 18 + (i % 4) * 50 + (Math.floor(i / 4) % 2) * 25; y = 60 + Math.floor(i / 4) * 64; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40, y + 6); c.lineTo(x + 46, y + 56); c.lineTo(x + 4, y + 62); c.closePath(); c.stroke(); }
      stoma(c, 110, 178, 46, '#4a9a3a', '#1e2e1a');
      c.fillStyle = 'rgba(30,70,20,0.55)';
      for (i = 0; i < 9; i++) { circ(c, 84 + (i % 3) * 6, 156 + Math.floor(i / 3) * 22, 3); circ(c, 124 + (i % 3) * 6, 156 + Math.floor(i / 3) * 22, 3); }
    } else if (id === 'shut') {
      sky(c, '#f8e4a0', '#f0c878');
      c.fillStyle = '#fff4b0'; circ(c, 160, 92, 24); nib(c, '#fff4b0', 3);
      for (i = 0; i < 8; i++) { a = i * TAU / 8; sline(c, 160 + Math.cos(a) * 30, 92 + Math.sin(a) * 30, 160 + Math.cos(a) * 40, 92 + Math.sin(a) * 40); }
      rect(c, '#c8a060', 18, 262, 184, 40); nib(c, '#9a7040', 1.5); for (i = 0; i < 6; i++) sline(c, 30 + i * 30, 270, 44 + i * 30, 296);
      c.fillStyle = '#20301c'; circ(c, 84, 180, 50); c.fillStyle = '#b8d4a0'; circ(c, 84, 180, 46);
      stoma(c, 84, 180, 30, '#4a8a3a', '#20301c', false);
      c.fillStyle = '#4aa8e8'; c.beginPath(); c.moveTo(84, 150); c.quadraticCurveTo(90, 160, 84, 164); c.quadraticCurveTo(78, 160, 84, 150); c.fill();
    }
    c.restore();
  }

  /* ---------- the board on the right: a leaf on its twig, and a lens ---------- */
  var BG = '#142418';
  var IX = { blade: 238, vein: 284, stalk: 330, stoma: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136;
  var BX = 262, BY = 226, BA = -0.6, BL = 112, BW = 30, LX = 370, LY = 246, LR = 22;
  function part(c, k, s, col, w) {
    /* the board's leaf, drawn at the origin pointing along x (s: its scale) */
    if (k === 'stoma') return;
    if (k === 'stalk') { nib(c, col, w || 5 * s); sline(c, -40 * s, 12 * s, 0, 0); return; }
    if (k === 'blade') { c.fillStyle = col; bladePath(c, BL * s, BW * s); c.fill(); return; }
    c.save(); bladePath(c, BL * s, BW * s); c.clip();
    nib(c, col, w || 2.2 * s); sline(c, 0, 0, BL * s * 0.96, 0);
    nib(c, col, (w || 2.2 * s) * 0.6);
    for (var i = 1; i <= 5; i++) { var t = i / 6.3, hw = BW * s * (0.95 - Math.abs(t - 0.35) * 0.9); sline(c, BL * s * t, 0, BL * s * t + hw * 0.6, -hw * 0.8); sline(c, BL * s * t, 0, BL * s * t + hw * 0.6, hw * 0.8); }
    c.restore();
  }
  function whole(c, x, y, s, a, lit, colOn, colOff, w) {
    c.save(); c.translate(x, y); c.rotate(a);
    ['stalk', 'blade', 'vein'].forEach(function (k) { part(c, k, s, k === lit ? colOn : colOff[k], k === lit ? w : 0); });
    c.restore();
  }
  var DIM = { blade: '#3a5a34', vein: '#6a8a5a', stalk: '#5a6a40', stoma: '#4a6a40' };
  var SIGN = { blade: '#34502e', vein: '#5a7a4a', stalk: '#4e5e3a', stoma: '#4a6a40' };
  function sign(c, k, x, y) {
    c.fillStyle = '#0a140c'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'stoma') stoma(c, x, y, 9, '#f0eadc', '#0a140c');
    else whole(c, x - 7, y + 6, 0.17, -0.6, k, '#f0eadc', SIGN, k === 'vein' ? 1.4 : 0);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-leafparts', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#1e3222'; e2.fillRect(SX, SY, SW, SH);
      nib(e2, '#5a4430', 7); sline(e2, 226, 272, 258, 170);
      whole(e2, BX, BY, 1, BA, null, '', DIM, 0);
      e2.fillStyle = '#0a140c'; circ(e2, LX, LY, LR + 3);
      e2.fillStyle = '#2a4026'; circ(e2, LX, LY, LR);
      stoma(e2, LX, LY, 10, DIM.stoma, '#0a140c');
      nib(e2, 'rgba(200,220,190,0.35)', 1.2); e2.setLineDash([3, 4]); sline(e2, 322, 220, LX - LR, LY - 6); e2.setLineDash([]);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'stoma') { nib(c, GOLD, 2.4); c.beginPath(); c.arc(LX, LY, LR + 2, 0, TAU); c.stroke(); stoma(c, LX, LY, 10, GOLD, '#0a140c'); }
    else { c.save(); c.translate(BX, BY); c.rotate(BA); part(c, k, 1, GOLD, k === 'blade' ? 0 : (k === 'vein' ? 2.6 : 5)); if (k === 'blade') part(c, 'vein', 1, '#8a6a10', 2); c.restore(); }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { blade: 'the wide flat part', vein: 'carries water through', stalk: 'joins leaf to twig', stoma: 'a tiny gap for air' };

  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.LeafParts = GG.dr.kit('leafparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'leafparts', pre: 'lb', per: PER_DAY, order: order, qs: QS, facts: GG.LEAFPART_FACTS, next: 'nextCard',
    intro: 'A leaf has a wide, flat blade, veins that carry water through it and a stalk that joins it to the twig. Underneath are tiny gaps called stomata. Just one is a stoma.',
    q: 'Which part is it about?',
    run: 'Watch the leaf board\u2026', more: 'And a question about leaves:',
    at: 'the leaf board'
  });
  GG.tableBase(SET, { label: ['LEAVES', 'leaf board'], prompt: ['Tap to name the part', 'Tap to look at today\u2019s leaf cards'], spot: [218, -1180, -300, 13, true, 2], key: 'leafparts', pre: 'lb', hint: 'Near here there is a leaf board. Is each card about the blade, a vein, the stalk or a stoma?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a green leaf on it.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#142418'; c.fillRect(-18, -46, 36, 30);
      c.save(); c.translate(-10, -22); c.rotate(-0.6);
      c.fillStyle = '#6ab83a'; bladePath(c, 26, 8); c.fill();
      c.strokeStyle = '#d8f0b0'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, 0); c.lineTo(25, 0); c.stroke();
      c.restore();
    }], draw: ['lb-stage', GG.dr.scene(SET, 'screen-leafparts', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
