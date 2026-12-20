/* Guin's Garden - v1.121: Separating mixtures

   A table with a jug or tub holding a mixture, and four ways to take it
   apart again: a sieve over a bowl, a funnel lined with filter paper over a
   beaker, a shallow dish in the sunshine for the water to evaporate from,
   and a magnet. Each day three mixtures come out, one at a time: soil with
   stones, pebbles in water, sand in water, muddy water, salt water, sugar
   water, iron filings in sand, or steel paper clips in rice. For each she
   picks the best way to separate it, then watches it done that way.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How can we separate mixtures into
     pure substances?": four ways that mixtures can be separated, "including
     using magnets; evaporation, filtration and sieving"; a mixture has "Two
     or more" types of particle; iron filings are separated from sand with a
     magnet because "Iron is magnetic"; salt dissolved in water is separated
     by evaporation; sand from water with filter paper; rocks from water with
     a sieve.
   - Oak, "Recovering insoluble solids": solids that do not dissolve are
     insoluble; a sieve is "a tool with a mesh of holes" that lets smaller
     pieces through and keeps larger pieces behind; a sieve is a type of
     filter, for larger insoluble solids; vegetables in water can be
     separated with a sieve; filtering separates insoluble solids such as
     sand from a liquid; a misconception is that "Insoluble and soluble
     solids are separated from liquids using the same methods".
   - Oak, "Separating soluble solids from solutions": "Soluble solids can not
     be recovered using filtering"; "Soluble solids can be recovered from a
     liquid using evaporation"; "Evaporation is when a liquid changes to
     invisible water vapour (gas) in the air"; salt and sugar are soluble;
     when the liquid part of a solution evaporates, the solid that was
     dissolved in it is left behind; misconceptions: that a dissolved solid
     "turns into water", and that passing salt water through filter paper
     removes the salt; matching: soluble solids with evaporating, small
     insoluble solids with filtering, large insoluble solids with sieving.
   - Oak, "Separating mixtures" unit, "How can we separate river water into
     separate substances?": soil and stones can be separated by sieving.
   - Oak, "Magnetic and non-magnetic materials" (as in magnet.js): "Iron is
     magnetic, so is steel because it contains iron"; "Magnets are used to
     separate magnetic materials from non-magnetic materials at recycling
     centres and scrap yards".

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.separate = { days, right (days with all three right),
   best, day, got (that day's answers: mixture id -> 'sieve', 'filter',
   'evaporate' or 'magnet'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the sound meter */
  var WAIT = 1515;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* the table top, the jug on the left and the middle of the separating */
  var TOP = 330, JX = 112, MX = 380;

  var WAYS = [
    { id: 'sieve', name: 'Sieve it', tool: 'sieve', done: 'Separated with a sieve' },
    { id: 'filter', name: 'Filter it', tool: 'filter paper', done: 'Separated with filter paper' },
    { id: 'evaporate', name: 'Let the water evaporate', tool: 'dish', done: 'Separated by evaporating' },
    { id: 'magnet', name: 'Use a magnet', tool: 'magnet', done: 'Separated with a magnet' }
  ];
  /* each mixture: what it looks like (water: what the water looks like;
     fine and big: the colours of the small and large bits), and the best way */
  var MIXES = [
    { id: 'soil', name: 'Soil and stones', ans: 'sieve', dry: true, fine: '#6a4a2a', big: '#8a8a88',
      set: 'A tub of dry, crumbly soil with stones mixed in it.',
      says: 'The crumbs of soil fall through the holes in the sieve, and the stones are too big to get through, so they stay behind.' },
    { id: 'pebbles', name: 'Pebbles in water', ans: 'sieve', water: 'clear', big: '#8a8a88',
      set: 'A jug of water with pebbles in it.',
      says: 'A sieve is the best way for big bits like pebbles: the water runs through its holes, and the pebbles are too big to follow.' },
    { id: 'sand', name: 'Sand in water', ans: 'filter', water: 'sandy', fine: '#d8b870',
      set: 'A jug of water with sand stirred into it. Sand does not dissolve.',
      says: 'The water drips through the filter paper, and the sand stays on the paper. Filtering separates small bits of a solid that does not dissolve from a liquid.' },
    { id: 'mud', name: 'Muddy water', ans: 'filter', water: 'muddy', fine: '#6a4a2a',
      set: 'A jug of muddy water from a puddle.',
      says: 'The water that drips through the filter paper is clearer, and the mud stays on the paper. The bits of mud are too small for a sieve to catch.' },
    { id: 'salt', name: 'Salt water', ans: 'evaporate', water: 'clear', crystal: '#ffffff',
      set: 'A jug of water with salt dissolved in it. You cannot see the salt any more.',
      says: 'The water evaporates into the air as water vapour, and the salt is left behind in the dish. Filter paper could not do it: dissolved salt goes straight through with the water.' },
    { id: 'sugar', name: 'Sugar water', ans: 'evaporate', water: 'clear', crystal: '#fff6e0',
      set: 'A jug of water with sugar dissolved in it. You cannot see the sugar any more.',
      says: 'The water evaporates into the air, and the sugar is left behind in the dish. A solid that has dissolved is still there, even when you cannot see it.' },
    { id: 'iron', name: 'Iron and sand', ans: 'magnet', dry: true, fine: '#d8b870', bits: '#3a3a40',
      set: 'A dish of sand with iron filings, tiny bits of iron, mixed in.',
      says: 'The iron filings jump up onto the magnet, and the sand is left behind. Iron is magnetic.' },
    { id: 'clips', name: 'Clips in rice', ans: 'magnet', dry: true, fine: '#f4efe0', clips: true,
      set: 'A bowl of rice with steel paper clips mixed in.',
      says: 'The paper clips jump up onto the magnet, and the rice is left behind. Steel is magnetic, because it is made with iron.' }
  ];
  /* the answer shows for this long, then the picture holds */
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'mixture', q: 'How many different things are mixed together in a mixture?',
      opts: ['Two or more', 'Only one', 'Always exactly three'], right: 0,
      why: 'A mixture has two or more different things mixed together.' },
    { id: 'iron', q: 'Why can a magnet pull iron filings out of sand?',
      opts: ['Iron is magnetic', 'Iron dissolves in sand', 'Iron is lighter than sand'], right: 0,
      why: 'Iron is magnetic, so a magnet pulls the iron filings out and leaves the sand.' },
    { id: 'salt', q: 'How can you get the salt back out of salt water?',
      opts: ['Let the water evaporate', 'Pour it through filter paper', 'Pour it through a sieve'], right: 0,
      why: 'Soluble solids like salt can be got back by evaporation. Filtering cannot do it.' },
    { id: 'filtersalt', q: 'What happens when salt water is poured through filter paper?',
      opts: ['The salt goes through with the water', 'The salt stays on the paper', 'The salt turns into water'], right: 0,
      why: 'Dissolved salt goes straight through filter paper with the water. It does not turn into water: it is still there, dissolved.' },
    { id: 'sieve', q: 'What is a sieve?',
      opts: ['A tool with a mesh of holes', 'A kind of magnet', 'A dish for evaporating'], right: 0,
      why: 'A sieve is a tool with a mesh of holes. Smaller pieces pass through, and larger pieces stay behind.' },
    { id: 'left', q: 'When the water in a solution evaporates, what is left behind?',
      opts: ['The solid that was dissolved in it', 'Nothing at all', 'Only water'], right: 0,
      why: 'When the liquid part of a solution evaporates, the solid that was dissolved in it is left behind.' },
    { id: 'insoluble', q: 'What do we call a solid that does not dissolve?',
      opts: ['Insoluble', 'Soluble', 'A solution'], right: 0,
      why: 'A solid that does not dissolve is insoluble, like sand. One that does, like salt or sugar, is soluble.' }
  ];

  GG.SEPARATE_FACTS = [
    'A mixture has two or more different things mixed together, and many mixtures can be separated again.',
    'A sieve is a tool with a mesh of holes. Smaller pieces pass through, and larger pieces stay behind, so it separates big insoluble bits, like stones or pebbles.',
    'Filtering separates small bits of an insoluble solid, like sand, from a liquid: the liquid runs through the filter paper, and the solid stays on it.',
    'Filtering cannot take out a solid that has dissolved, like salt or sugar: it goes straight through with the water.',
    'A dissolved solid can be got back by evaporation: the water changes into invisible water vapour in the air, and the solid is left behind.',
    'A dissolved solid does not turn into water. It is still there in the solution, even when you cannot see it.',
    'Iron is magnetic, and so is steel, because it contains iron, so a magnet can pull them out of a mixture.',
    'Magnets are used at recycling centres and scrap yards to separate magnetic materials from non-magnetic ones.'
  ];

  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  /* f's place between a and b, 0 to 1 */
  function span(f, a, b) { return ease((f - a) / (b - a)); }
  /* a steady number from 0 to 1 for the i-th grain, so the picture is the same every frame */
  function rnd(i) { var s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); }
  function mixOf(id) { for (var i = 0; i < MIXES.length; i++) if (MIXES[i].id === id) return MIXES[i]; return null; }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return null; }
  /* today's three, in the day's own order, each with a different best way */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('separate-order', MIXES.length) : MIXES.map(function (x, i) { return i; }), out = [], skip = [];
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) {
      var M = MIXES[o[i]];
      if (out.some(function (U) { return U.ans === M.ans; })) { skip.push(M); continue; }
      out.push(M);
    }
    for (var j = 0; out.length < PER_DAY && j < skip.length; j++) out.push(skip[j]);
    return out;
  }
  function waterCol(M, a) {
    var w = M.water;
    return w === 'muddy' ? 'rgba(120,90,50,' + a + ')' : w === 'sandy' ? 'rgba(150,170,190,' + a + ')' : 'rgba(110,170,230,' + a + ')';
  }

  function drawClip(c, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.strokeStyle = '#8a9098'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-6, -2); c.lineTo(5, -2); c.arc(5, 0, 2, -Math.PI / 2, Math.PI / 2); c.lineTo(-4, 2); c.arc(-4, 0.5, 1.5, Math.PI / 2, -Math.PI / 2); c.lineTo(3, -0.5); c.stroke();
    c.restore();
  }
  /* the jug (or tub) on the left, full (k = 1) to empty (k = 0), tipped by tilt */
  function drawJug(c, M, k, tilt) {
    c.save();
    c.translate(JX, TOP);
    c.rotate(tilt);
    var w = 92, h = 112, top = -h, i;
    var lv = top + 14 + (h - 18) * (1 - k);
    if (k > 0.01) {
      c.save();
      c.beginPath(); c.rect(-w / 2 + 3, lv, w - 6, -lv - 3); c.clip();
      if (M.dry) {
        c.fillStyle = M.fine; c.fillRect(-w / 2, lv, w, -lv);
        for (i = 0; i < 26; i++) {
          var gx = -w / 2 + 8 + rnd(i) * (w - 16), gy = lv + 6 + rnd(i + 50) * (-lv - 12);
          if (M.big) { c.fillStyle = M.big; ell(c, gx, gy, 6 + rnd(i + 9) * 4, 4 + rnd(i + 7) * 3); }
          else if (M.bits) { c.fillStyle = M.bits; c.fillRect(gx, gy, 2.4, 2.4); c.fillRect(gx + 5, gy + 3, 2, 2); }
          else if (M.clips && i % 3 === 0) drawClip(c, gx, gy, rnd(i) * 3);
          else if (M.clips) { c.fillStyle = '#ddd3b8'; ell(c, gx, gy, 3.2, 1.4); }
        }
      } else {
        c.fillStyle = waterCol(M, 0.55); c.fillRect(-w / 2, lv, w, -lv);
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-w / 2 + 6, lv, w - 12, 3);
        if (M.fine) for (i = 0; i < 30; i++) { c.fillStyle = M.fine; c.fillRect(-w / 2 + 8 + rnd(i) * (w - 16), lv + 4 + rnd(i + 31) * (-lv - 10), 2, 2); }
        if (M.big) for (i = 0; i < 6; i++) { c.fillStyle = M.big; ell(c, -w / 2 + 16 + rnd(i + 3) * (w - 32), -12 - rnd(i + 70) * 10, 9, 6); }
      }
      c.restore();
    }
    /* the glass, with a spout on the right and a handle on the left */
    c.strokeStyle = 'rgba(90,110,130,0.9)'; c.lineWidth = 3; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-w / 2, top); c.lineTo(-w / 2, -6); c.quadraticCurveTo(-w / 2, 0, -w / 2 + 6, 0); c.lineTo(w / 2 - 6, 0);
    c.quadraticCurveTo(w / 2, 0, w / 2, -6); c.lineTo(w / 2, top); c.lineTo(w / 2 + 10, top - 8); c.stroke();
    c.beginPath(); c.moveTo(-w / 2, top + 12); c.bezierCurveTo(-w / 2 - 22, top + 14, -w / 2 - 22, top + 60, -w / 2, top + 62); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(-w / 2 + 8, top + 8, 8, h - 20);
    c.restore();
  }
  /* the stream from the jug's lip, with the jug tipped by tilt, to (x, y) */
  function drawPour(c, M, tilt, x, y, a) {
    if (a <= 0) return;
    var lx = 56, ly = -120, sx = JX + lx * Math.cos(tilt) - ly * Math.sin(tilt), sy = TOP + lx * Math.sin(tilt) + ly * Math.cos(tilt);
    c.strokeStyle = M.dry ? M.fine : waterCol(M, 0.75); c.lineWidth = 7; c.lineCap = 'round';
    c.globalAlpha = a;
    c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo((sx + x) / 2, Math.min(sy, y) - 50, x, y); c.stroke();
    c.globalAlpha = 1;
  }
  function funnel(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(200,215,225,0.55)'; c.strokeStyle = 'rgba(90,110,130,0.9)'; c.lineWidth = 3 / s;
    c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.lineTo(8, 66); c.lineTo(8, 110); c.lineTo(-8, 110); c.lineTo(-8, 66); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fbfbf6'; c.beginPath(); c.moveTo(-50, 4); c.lineTo(50, 4); c.lineTo(0, 64); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(160,160,150,0.7)'; c.lineWidth = 1 / s; c.beginPath(); c.moveTo(0, 6); c.lineTo(0, 62); c.stroke();
    c.restore();
  }
  function barMagnet(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#c0392b'; c.fillRect(-40, -12, 40, 24);
    c.fillStyle = '#2e5e9e'; c.fillRect(0, -12, 40, 24);
    c.fillStyle = '#fff'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('N', -20, 1); c.fillText('S', 20, 1);
    c.restore();
  }
  function label(c, s, x, y) {
    c.fillStyle = '#5a4a38'; c.font = '700 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y, 150);
  }
  /* the four tools on the shelf, before a mixture is separated */
  function drawShelf(c) {
    var X = [262, 362, 452, 540], y = TOP - 40, i;
    /* the sieve */
    c.fillStyle = 'rgba(210,210,215,0.4)'; c.beginPath(); c.arc(X[0], y - 34, 32, 0, Math.PI); c.fill();
    c.strokeStyle = 'rgba(100,100,110,0.5)'; c.lineWidth = 1;
    for (i = -28; i <= 28; i += 7) { c.beginPath(); c.moveTo(X[0] + i, y - 34); c.lineTo(X[0] + i * 0.85, y - 34 + Math.sqrt(1024 - i * i) * 0.96); c.stroke(); }
    c.strokeStyle = '#6a6a70'; c.lineWidth = 3; c.beginPath(); c.arc(X[0], y - 34, 32, 0, Math.PI); c.stroke();
    c.beginPath(); c.moveTo(X[0] + 32, y - 34); c.lineTo(X[0] + 50, y - 38); c.stroke();
    /* the funnel with its paper, on a little beaker */
    funnel(c, X[1], y - 96, 0.62);
    c.strokeStyle = 'rgba(90,110,130,0.9)'; c.lineWidth = 2; c.strokeRect(X[1] - 22, y - 26, 44, 36);
    /* the dish */
    c.fillStyle = '#f4f4f0'; ell(c, X[2], y + 2, 36, 10); c.fillStyle = '#d8d8d4'; ell(c, X[2], y - 1, 28, 6);
    /* the magnet */
    barMagnet(c, X[3], y - 6, 0.9);
    for (i = 0; i < 4; i++) label(c, WAYS[i].tool, X[i], TOP + 22);
  }

  /* the best way, done: f from 0 (just poured) to 1 (separated) */
  function drawWay(c, M, f, now, poured) {
    var i, n, x, y, k;
    if (M.ans === 'sieve') {
      var sy = TOP - 160, by = TOP - 4;
      /* the bowl below */
      c.fillStyle = '#e8e2d4'; c.strokeStyle = '#a89878'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(MX - 84, by - 60); c.quadraticCurveTo(MX, by + 26, MX + 84, by - 60); c.closePath(); c.fill(); c.stroke();
      /* what has fallen through: soil crumbs, or water */
      k = span(f, 0.1, 0.95);
      if (M.dry) { c.fillStyle = M.fine; for (i = 0; i < 44 * k; i++) ell(c, MX - 52 + rnd(i) * 104, by - 14 - rnd(i + 40) * 30 * (0.4 + 0.6 * k), 4, 3); }
      else if (k > 0.02) { c.fillStyle = waterCol(M, 0.6); c.beginPath(); c.moveTo(MX - 34 - 40 * k, by - 18 - 30 * k); c.quadraticCurveTo(MX, by + 8, MX + 34 + 40 * k, by - 18 - 30 * k); c.closePath(); c.fill(); }
      /* falling through the mesh */
      if (f > 0.05 && f < 0.97) for (i = 0; i < 12; i++) {
        var ph = ((now / 600) + rnd(i)) % 1;
        x = MX - 40 + rnd(i + 3) * 80; y = sy + 56 + ph * 40;
        if (M.dry) { c.fillStyle = M.fine; ell(c, x, y, 3, 2.4); } else { c.fillStyle = waterCol(M, 0.7); ell(c, x, y, 2.2, 4); }
      }
      /* the sieve, with the stones or pebbles kept in it */
      c.fillStyle = 'rgba(210,210,215,0.35)'; c.beginPath(); c.arc(MX, sy, 62, 0, Math.PI); c.fill();
      c.strokeStyle = 'rgba(100,100,110,0.55)'; c.lineWidth = 1;
      for (i = -56; i <= 56; i += 8) { c.beginPath(); c.moveTo(MX + i, sy); c.lineTo(MX + i * 0.85, sy + Math.sqrt(3844 - i * i) * 0.97); c.stroke(); }
      for (i = 1; i < 7; i++) { var yy = sy + i * 8.5, hw = Math.sqrt(Math.max(0, 3844 - (yy - sy) * (yy - sy))); c.beginPath(); c.moveTo(MX - hw, yy); c.lineTo(MX + hw, yy); c.stroke(); }
      c.strokeStyle = '#6a6a70'; c.lineWidth = 4; c.beginPath(); c.arc(MX, sy, 62, 0, Math.PI); c.stroke();
      c.beginPath(); c.moveTo(MX + 62, sy); c.lineTo(MX + 116, sy - 10); c.stroke();
      c.beginPath(); c.moveTo(MX - 62, sy); c.lineTo(MX - 74, sy - 4); c.stroke();
      c.fillStyle = M.big;
      for (i = 0; i < 7 * clamp(f * 1.6, 0, 1); i++) ell(c, MX - 32 + rnd(i + 11) * 64, sy + 40 + rnd(i + 21) * 12, 9, 6);
      label(c, 'sieve', MX + 150, sy - 12);
      label(c, M.dry ? 'soil' : 'water', MX + 128, TOP - 40);
      label(c, M.dry ? 'stones' : 'pebbles', MX - 118, sy + 40);
    } else if (M.ans === 'filter') {
      var fy = TOP - 250, bx = MX, bTop = TOP - 96;
      k = span(f, 0.12, 1);
      var clear = M.id === 'mud' ? 'rgba(170,150,110,0.45)' : 'rgba(110,170,230,0.5)';
      /* the beaker, filling */
      c.fillStyle = 'rgba(200,215,225,0.3)'; c.fillRect(bx - 44, bTop, 88, 92);
      c.fillStyle = clear; c.fillRect(bx - 41, TOP - 6 - 60 * k, 82, 60 * k);
      c.strokeStyle = 'rgba(90,110,130,0.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx - 44, bTop); c.lineTo(bx - 44, TOP - 4); c.lineTo(bx + 44, TOP - 4); c.lineTo(bx + 44, bTop); c.stroke();
      funnel(c, bx, fy, 1);
      /* the mixture in the paper, going down, and the sand or mud left on the paper */
      var lv = 1 - k, sh = 8 + 14 * k;
      if (lv > 0.02) { c.fillStyle = waterCol(M, 0.55); c.beginPath(); c.moveTo(bx - 46 * lv, fy + 60 - 54 * lv); c.lineTo(bx + 46 * lv, fy + 60 - 54 * lv); c.lineTo(bx, fy + 62); c.closePath(); c.fill(); }
      c.fillStyle = M.fine; c.beginPath(); c.moveTo(bx - sh * 0.8, fy + 62 - sh); c.lineTo(bx + sh * 0.8, fy + 62 - sh); c.lineTo(bx, fy + 63); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.18)';
      for (i = 0; i < 10; i++) c.fillRect(bx - sh * 0.5 + rnd(i) * sh, fy + 61 - sh * 0.9 * rnd(i + 5), 1.6, 1.6);
      /* drips from the stem */
      if (f > 0.1 && f < 0.98) for (i = 0; i < 3; i++) {
        var dp = ((now / 500) + i / 3) % 1, d0 = fy + 112, d1 = TOP - 8 - 60 * k;
        c.fillStyle = clear; ell(c, bx, d0 + dp * (d1 - d0), 2.6, 4);
      }
      label(c, 'filter paper', bx + 136, fy + 22);
      c.strokeStyle = 'rgba(90,74,56,0.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(bx + 84, fy + 24); c.lineTo(bx + 38, fy + 26); c.stroke();
      label(c, M.id === 'mud' ? 'mud' : 'sand', bx - 120, fy + 52);
      c.beginPath(); c.moveTo(bx - 98, fy + 52); c.lineTo(bx - 14, fy + 52); c.stroke();
      label(c, 'water', bx + 96, TOP - 40);
    } else if (M.ans === 'evaporate') {
      /* the sun through a window, the dish on the sill */
      var dx = MX, dy = TOP - 22;
      c.fillStyle = '#d4eaf8'; c.fillRect(MX - 150, 96, 300, 170);
      c.strokeStyle = '#a08060'; c.lineWidth = 6; c.strokeRect(MX - 150, 96, 300, 170);
      c.beginPath(); c.moveTo(MX, 96); c.lineTo(MX, 266); c.stroke();
      c.fillStyle = '#f6d24a'; ell(c, MX + 96, 140, 22, 22);
      c.strokeStyle = 'rgba(230,190,60,0.8)'; c.lineWidth = 3;
      for (i = 0; i < 8; i++) { var a = i * TAU / 8; c.beginPath(); c.moveTo(MX + 96 + Math.cos(a) * 28, 140 + Math.sin(a) * 28); c.lineTo(MX + 96 + Math.cos(a) * 38, 140 + Math.sin(a) * 38); c.stroke(); }
      c.fillStyle = '#a08060'; c.fillRect(MX - 170, 266, 340, 8);
      /* the dish: the water going, the crystals coming */
      c.fillStyle = '#f4f4f0'; ell(c, dx, dy, 96, 18);
      c.fillStyle = '#e2e2dc'; ell(c, dx, dy - 3, 86, 12);
      k = span(f, 0.08, 0.92);
      if (k < 0.98 && poured > 0) { c.fillStyle = waterCol(M, 0.55 * (1 - k) + 0.1); ell(c, dx, dy - 3, 84 * (1 - 0.35 * k) * poured, 11 * (1 - 0.6 * k) * poured); }
      n = Math.round(40 * span(f, 0.35, 1));
      c.strokeStyle = 'rgba(140,140,150,0.8)'; c.lineWidth = 0.8;
      for (i = 0; i < n; i++) {
        x = dx - 66 + rnd(i + 3) * 132; y = dy - 9 + rnd(i + 9) * 9;
        c.fillStyle = M.crystal; c.fillRect(x, y, 4, 4); c.strokeRect(x, y, 4, 4);
      }
      /* water vapour rising */
      if (f > 0.05 && f < 0.95) {
        c.strokeStyle = 'rgba(120,140,180,0.5)'; c.lineWidth = 2.5;
        for (i = 0; i < 4; i++) {
          var vp = ((now / 1600) + i / 4) % 1, vx = dx - 54 + i * 36;
          c.globalAlpha = 1 - vp;
          c.beginPath(); c.moveTo(vx, dy - 20 - vp * 90);
          c.bezierCurveTo(vx + 8, dy - 34 - vp * 90, vx - 8, dy - 48 - vp * 90, vx, dy - 62 - vp * 90); c.stroke();
        }
        c.globalAlpha = 1;
      }
      label(c, 'water vapour', dx - 84, 124);
      label(c, f >= 0.5 ? (M.id === 'salt' ? 'salt' : 'sugar') : 'dish', dx, TOP + 22);
    } else {
      /* the magnet comes down over the dish, picks up the iron or the clips, and lifts them away */
      var dx2 = MX, dy2 = TOP - 20;
      c.fillStyle = '#f0ece4'; ell(c, dx2, dy2, 100, 20);
      c.globalAlpha = poured;
      c.fillStyle = M.fine; ell(c, dx2, dy2 - 2, 86, 13);
      if (M.clips) { c.fillStyle = '#ddd3b8'; for (i = 0; i < 30; i++) ell(c, dx2 - 70 + rnd(i + 30) * 140, dy2 - 9 + rnd(i + 60) * 12, 3.2, 1.4); }
      var down = span(f, 0.05, 0.45), up = span(f, 0.7, 1), my = 120 + 130 * down - 110 * up, jump = span(f, 0.4, 0.7);
      /* the bits: in the dish, then on their way up, then hanging from the magnet */
      n = M.clips ? 6 : 28;
      for (i = 0; i < n; i++) {
        var x0 = dx2 - 70 + rnd(i + 4) * 140, y0 = dy2 - 8 + rnd(i + 8) * 10;
        var x1 = dx2 - 56 + rnd(i + 12) * 112, y1 = my + 22 + rnd(i + 15) * (M.clips ? 8 : 5);
        var j = clamp(jump * 1.4 - rnd(i + 2) * 0.4, 0, 1);
        x = x0 + (x1 - x0) * j; y = y0 + (y1 - y0) * j;
        if (M.clips) drawClip(c, x, y, rnd(i) * 3 * (1 - j) + j * 1.57);
        else { c.fillStyle = M.bits; c.fillRect(x - 1.5, y - 1.5, 3, 3); c.fillRect(x + 3, y + 1, 2, 2); }
      }
      c.globalAlpha = 1;
      barMagnet(c, dx2, my, 1.6);
      label(c, 'magnet', dx2 + 118, my);
      if (f >= 0.7) label(c, M.clips ? 'rice' : 'sand', dx2, TOP + 22);
    }
  }

  /* ------------------------------------------------------------------ */
  var SX = GG.Separate = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, separate: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    MIXES: MIXES, WAYS: WAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 49, -1180, -300, 3, true, 2); },
    labelOf: function () { return ['SORT', 'separating table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the separating table' : 'Tap to look at today\u2019s separating table';
    },

    /* ---------- in the world ---------- */
    /* a table with a jug of muddy water, a sieve and a magnet, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = 'rgba(120,90,50,0.7)'; c.fillRect(-18, -23, 11, 9);
        c.strokeStyle = 'rgba(90,110,130,0.9)'; c.lineWidth = 0.8; c.strokeRect(-18, -27, 11, 13);
        c.strokeStyle = '#6a6a70'; c.lineWidth = 1; c.beginPath(); c.arc(2, -21, 6, 0, Math.PI); c.stroke();
        c.beginPath(); c.moveTo(8, -21); c.lineTo(12, -22); c.stroke();
        c.fillStyle = '#8a8a88'; ell(c, 1, -18, 1.6, 1.1); ell(c, 4, -17.6, 1.4, 1);
        c.fillStyle = '#c0392b'; c.fillRect(11, -18, 5, 3); c.fillStyle = '#2e5e9e'; c.fillRect(16, -18, 5, 3);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('sx-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      c.fillStyle = '#eee8dc'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#c49a68'; c.fillRect(0, TOP, CW, CH - TOP);
      c.fillStyle = '#a87c50'; c.fillRect(0, TOP, CW, 5);
      /* which mixture is on show: the one running, else the next, else the last one done */
      var M = v.run || (v.stage === 'guess' ? this.nextTry() : null), t = -1;
      if (!M && v.last) M = mixOf(v.last);
      if (!M) M = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === M.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN;
      if (t < 0) {
        drawJug(c, M, 1, 0);
        drawShelf(c);
      } else {
        /* the pour takes the first part, then the separating */
        var pour = span(f, 0, 0.3), g = span(f, 0.22, 1), pa = Math.sin(Math.PI * clamp(f / 0.3, 0, 1));
        var into = M.ans === 'sieve' ? [MX - 20, TOP - 150] : M.ans === 'filter' ? [MX - 10, TOP - 240] : [MX - 30, TOP - 28];
        drawWay(c, M, g, now, pour);
        drawJug(c, M, 1 - pour, 0.5 * pa);
        if (f < 0.3) drawPour(c, M, 0.5 * pa, into[0], into[1], pa);
      }
      label(c, M.name.toLowerCase(), JX, TOP + 22);
      if (t >= 0 && f >= 1) {
        var said = this.got()[M.id], ok = said === M.ans, W = wayOf(M.ans);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center';
        c.fillText(W.done + (ok ? '  \u2713' : '  \u2717'), 300, 56, 420);
      }
      /* the three mixtures along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === M ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 92, 6, 184, 24);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 18, done ? 160 : 174);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 78, 18); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    }
  };
  GG.pickTable(SX, {
    key: 'separate', pre: 'sx', per: PER_DAY, order: order, qs: QS, facts: GG.SEPARATE_FACTS, next: 'nextTry',
    right: function (M) { return M.ans; },
    choices: function () { return WAYS.map(function (w) { return { id: w.id, label: w.name }; }); },
    ask: function (n, M) {
      return (n === 1 ? 'A mixture can be taken apart again: with a sieve, with filter paper in a funnel, by leaving the water to evaporate from a dish in the sunshine, or with a magnet. ' : '') +
        'Mixture ' + n + ' of 3: ' + M.set + ' What is the best way to separate it?';
    },
    run: 'Watch it separate\u2026', more: 'And a question about mixtures:',
    rest: 'Those were today\u2019s three mixtures. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three mixtures for today. You picked the best way for ' + n + ' of 3. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the separating table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SX, { key: 'separate', pre: 'sx', hint: 'Near here there is a table with a sieve, a funnel, a dish and a magnet. Which is the best way to take each mixture apart?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
