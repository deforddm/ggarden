/* Guin's Garden - v1.359: Traction, saltation, suspension or solution?

   A river loads board: on the left of the card, a picture about one of
   the four ways a river carries its load along: traction (big stones
   rolled along the bed), saltation (small stones that hop along it),
   suspension (fine mud held up in the water) or solution (minerals
   dissolved in it); on the right, four little windows, where the card's
   one lights up in gold and comes to life. Each day three cards come up,
   one at a time, out of twelve, and she says which it is. The river
   boards have a river's parts, waterfalls and great rivers, but none says
   how a river moves its stones and mud.
   Checked (December 2026):
   - Internet Geography, "How do rivers transport material?": in solution,
     dissolved minerals from rocks such as chalk and limestone travel
     invisibly in the water; in suspension, fine, light particles like silt
     and clay are held up in the water, which can make a river look muddy or
     brown, especially after heavy rain; in saltation, small pebbles and
     stones hop along the riverbed, as changes in flow lift and drop them
     again and again; in traction, the largest, heaviest material, such as
     boulders, is rolled or pushed along the bed, part of the bed load, and
     moves only when the river has enough energy, usually during high flow.
   - Oak National Academy, KS3 geography "River processes": there are four
     types of transportation: traction, solution, suspension and saltation;
     transportation is where rivers move sand, mud and rocks; traction is
     large rocks rolling along the riverbed; deposition happens when the
     river has lost energy and can no longer carry its load.
   - Seneca Learning, Edexcel IGCSE geography "Transportation": solution is
     where soluble rocks, like limestone and chalk, are dissolved by water
     and carried in it; suspension is where silt and sand are held in the
     water but not dissolved; saltation is where small sand and gravel
     particles bounce along the river or sea bed, in the direction of the
     flow; traction is where the current drags large rocks along the river
     or sea bed.
   - Merriam-Webster, "saltation": from the Latin saltatio, from saltare,
     to leap or to dance.
   - NASA Earth Observatory, "A Fast-Changing Delta in China": the Yellow
     River's name comes from the muddy colour of its water, from the
     unusually fine and powdery soil called loess it flows through; it is
     one of the world's heaviest carriers of sediment.
   - US Geological Survey, Water Science School, "Hardness of Water": hard
     water is high in dissolved minerals, largely calcium and magnesium,
     which water dissolves as it moves through soil and rock; over time it
     can leave scale inside pipes.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.riverloads = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,42,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8625;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tra', name: 'Traction', short: 'Traction', secret: 'Rolled along the bed' },
    { id: 'sal', name: 'Saltation', short: 'Saltation', secret: 'Bounced along' },
    { id: 'sus', name: 'Suspension', short: 'Suspension', secret: 'Held up in the water' },
    { id: 'sol', name: 'Solution', short: 'Solution', secret: 'Dissolved in the water' }
  ];
  var CARDS = [
    { id: 'boulder', k: 'tra', name: 'Big boulders', ask: 'The biggest, heaviest stones in a river are rolled or pushed along its bed.',
      says: 'Traction! Boulders roll along the riverbed.' },
    { id: 'flood', k: 'tra', name: 'High and fast', ask: 'These big stones only move when the river has lots of energy, as when it is high and fast.',
      says: 'Traction! It takes a lot of energy to roll a boulder.' },
    { id: 'dragged', k: 'tra', name: 'Dragged along', ask: 'The current drags large rocks along the bottom of the river.',
      says: 'Traction! It happens on the sea bed too.' },
    { id: 'hops', k: 'sal', name: 'Little hops', ask: 'Small pebbles and stones hop along the riverbed, lifted up and dropped again and again.',
      says: 'Saltation! The flow lifts them, then lets them fall.' },
    { id: 'grains', k: 'sal', name: 'Sand and gravel', ask: 'Small bits of sand and gravel bounce along the bed, the way the water flows.',
      says: 'Saltation! They bounce along in the direction of the flow.' },
    { id: 'leap', k: 'sal', name: 'A leaping word', ask: 'Its name comes from a Latin word that means to leap or to dance.',
      says: 'Saltation! The little stones leap along the bed.' },
    { id: 'silt', k: 'sus', name: 'Silt and clay', ask: 'Fine, light bits of silt and clay are held up in the water as it flows.',
      says: 'Suspension! They are carried in the water, but not dissolved.' },
    { id: 'muddy', k: 'sus', name: 'Muddy and brown', ask: 'After heavy rain, the river looks muddy and brown.',
      says: 'Suspension! Fine mud carried in the water makes it look brown.' },
    { id: 'yellow', k: 'sus', name: 'The Yellow River', ask: 'A great river in China is named for the muddy colour of its water, full of fine, powdery soil.',
      says: 'Suspension! It is the Yellow River, and the fine soil is called loess.' },
    { id: 'unseen', k: 'sol', name: 'Out of sight', ask: 'Minerals from the rocks travel along in the water, and you cannot see them at all.',
      says: 'Solution! The minerals are dissolved in the water.' },
    { id: 'chalk', k: 'sol', name: 'Chalk and limestone', ask: 'Rocks like chalk and limestone are dissolved by river water and carried away.',
      says: 'Solution! These rocks dissolve in water.' },
    { id: 'hard', k: 'sol', name: 'Hard water', ask: 'Water that has picked up lots of calcium and magnesium from the rocks is called hard water.',
      says: 'Solution! Over time, hard water can leave scale inside pipes.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'biggest', q: 'Which stones move by traction?',
      opts: ['The biggest, heaviest ones', 'Tiny bits of clay', 'None at all'], right: 0,
      why: 'Boulders and other big, heavy stones are rolled or pushed along the bed.' },
    { id: 'word', q: 'What does the word saltation come from?',
      opts: ['A Latin word for leaping', 'An old word for a river crossing', 'The name of a river'], right: 0,
      why: 'It comes from a Latin word that means to leap or to dance.' },
    { id: 'brown', q: 'What makes a river look muddy and brown?',
      opts: ['Fine silt and clay in the water', 'Minerals dissolved in the water', 'Brown fish'], right: 0,
      why: 'Fine silt and clay held up in the water make it look brown.' },
    { id: 'rocks', q: 'Which rocks can river water dissolve?',
      opts: ['Chalk and limestone', 'Granite, basalt and slate', 'Glass and plastic'], right: 0,
      why: 'Chalk and limestone dissolve in water, and the river carries them away.' },
    { id: 'when', q: 'When can a river roll big boulders along?',
      opts: ['When it is high and fast', 'When it is frozen', 'Only at night'], right: 0,
      why: 'It takes lots of energy, so boulders move when the river is high and fast.' },
    { id: 'hardw', q: 'What is hard water full of?',
      opts: ['Dissolved calcium and magnesium', 'Tiny pieces of ice', 'Bubbles of air'], right: 0,
      why: 'Water picks up calcium and magnesium as it moves through soil and rock.' },
    { id: 'name', q: 'Where does the Yellow River get its name?',
      opts: ['The colour of its muddy water', 'The yellow flowers on its banks', 'A yellow boat'], right: 0,
      why: 'Its water is full of fine, powdery soil called loess, which makes it look muddy.' },
    { id: 'drop', q: 'What does a river do when it slows down and loses energy?',
      opts: ['It drops what it was carrying', 'It picks up bigger boulders', 'It starts to flow uphill'], right: 0,
      why: 'Dropping its load is called deposition.' }
  ];
  GG.RIVERLOADS_FACTS = [
    'Rivers carry sand, mud and rocks along. There are four ways they do it: traction, saltation, suspension and solution.',
    'In traction, the biggest, heaviest stones, like boulders, are rolled or pushed along the riverbed.',
    'Boulders move only when the river has lots of energy, usually when it is high and fast.',
    'In saltation, small pebbles, sand and gravel hop along the bed, the way the water flows.',
    'The word saltation comes from a Latin word that means to leap or to dance.',
    'In suspension, fine, light bits of silt and clay are held up in the water. They can make a river look muddy and brown after heavy rain.',
    'The Yellow River in China is named for the muddy colour of its water, full of fine, powdery soil called loess.',
    'In solution, minerals from rocks like chalk and limestone are dissolved and carried along without being seen.',
    'Water that has dissolved lots of calcium and magnesium is called hard water. Over time it can leave scale inside pipes.',
    'When a river slows down and loses energy, it drops what it was carrying. This is called deposition.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e2a30';
  var W0 = '#3a86b8', W1 = '#2a6a98', BED = '#8a6a48', BED2 = '#6e5236', STONE = '#9aa0a8', STONE2 = '#7a8088', MUD = '#a8865a', CHALK = '#f4f2ea';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* the river seen from the side: water from y0 down to the bed at y1 */
  function section(c, x, w, y0, y1, y2, cw0, cw1) {
    backdrop(c, x, y0, w, y1 - y0, cw0 || W0, cw1 || W1);
    c.fillStyle = BED; c.fillRect(x, y1, w, y2 - y1);
    c.fillStyle = BED2;
    for (var i = 0; i < w / 9; i++) ell(c, x + 4 + i * 9 + (i % 3) * 2, y1 + 4 + (i % 2) * 4, 3.2, 2);
  }
  /* streaks in the water, moving right with the flow */
  function flow(c, x, w, y0, y1, n, t, col) {
    nib(c, col || 'rgba(255,255,255,0.35)', 1.6);
    for (var i = 0; i < n; i++) {
      var yy = y0 + (y1 - y0) * (i + 0.5) / n, len = 16 + (i % 3) * 6;
      var xx = x + ((i * 37 + t * 40) % (w + len)) - len;
      sline(c, Math.max(x, xx), yy, Math.min(x + w, xx + len), yy);
    }
  }
  function stone(c, x, y, r, a) {
    c.fillStyle = STONE2; ell(c, x, y + r * 0.08, r, r * 0.92);
    c.fillStyle = STONE; ell(c, x - r * 0.08, y - r * 0.04, r * 0.88, r * 0.82);
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - r * 0.35, y - r * 0.35, r * 0.28, r * 0.2);
    if (a != null) { nib(c, STONE2, Math.max(1, r * 0.12)); sline(c, x, y, x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7); }
  }
  function arrow(c, x0, y0, x1, y1, col, wdt) {
    var a = Math.atan2(y1 - y0, x1 - x0), h = 6 + wdt;
    nib(c, col, wdt); sline(c, x0, y0, x1, y1);
    c.fillStyle = col; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 3, y1 + Math.sin(a) * 3);
    c.lineTo(x1 - Math.cos(a - 0.5) * h, y1 - Math.sin(a - 0.5) * h); c.lineTo(x1 - Math.cos(a + 0.5) * h, y1 - Math.sin(a + 0.5) * h); c.closePath(); c.fill();
  }
  /* a dashed line of hops: n arcs from x0 along the bed at y, each hop tall h */
  function hops(c, x0, y, n, step, h, col) {
    nib(c, col, 2); c.setLineDash([4, 4]);
    for (var i = 0; i < n; i++) { c.beginPath(); c.moveTo(x0 + i * step, y); c.quadraticCurveTo(x0 + i * step + step / 2, y - h * 2, x0 + (i + 1) * step, y); c.stroke(); }
    c.setLineDash([]);
  }
  function specks(c, x, y, w, h, n, col, r, seed) {
    c.fillStyle = col;
    for (var i = 0; i < n; i++) { var a = (i * 97 + (seed || 0) * 13) % 101 / 101, b = (i * 61 + (seed || 0) * 7) % 89 / 89; circ(c, x + a * w, y + b * h, r); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'boulder') {
      section(c, 18, 184, 54, 250, 302);
      flow(c, 18, 184, 70, 180, 6, 0.4);
      stone(c, 104, 222, 30, -0.6);
      nib(c, '#ffffff', 3); c.beginPath(); c.arc(104, 222, 42, -2.7, -0.5); c.stroke();
      arrow(c, 136, 196, 141, 203, '#ffffff', 3);
      tag(c, 'the biggest stones', 110, 76);
    } else if (id === 'flood') {
      section(c, 18, 184, 54, 250, 302, '#5a8aa8', '#3a6a88');
      for (i = 0; i < 5; i++) arrow(c, 30 + (i % 2) * 24, 96 + i * 26, 100 + (i % 2) * 24 + (i % 3) * 10, 96 + i * 26, 'rgba(255,255,255,0.75)', 3);
      stone(c, 66, 230, 20, 0.4); stone(c, 150, 226, 24, -1.2);
      tag(c, 'high and fast', 110, 282);
    } else if (id === 'dragged') {
      section(c, 18, 184, 54, 250, 302);
      for (i = 0; i < 4; i++) arrow(c, 26, 160 + i * 18, 84, 160 + i * 18, 'rgba(255,255,255,0.8)', 2.5);
      stone(c, 132, 224, 26);
      c.fillStyle = 'rgba(110,82,54,0.6)'; for (i = 0; i < 5; i++) ell(c, 96 - i * 12, 248, 4, 2);
      tag(c, 'pulled by the current', 110, 76);
    } else if (id === 'hops') {
      section(c, 18, 184, 54, 250, 302);
      flow(c, 18, 184, 74, 150, 4, 1.2);
      hops(c, 30, 246, 4, 40, 22, 'rgba(255,255,255,0.8)');
      for (i = 0; i < 3; i++) { c.globalAlpha = 0.3 + i * 0.2; stone(c, 50 + i * 40, 224, 9); }
      c.globalAlpha = 1; stone(c, 170, 224, 10);
      tag(c, 'hop after hop', 110, 282);
    } else if (id === 'grains') {
      section(c, 18, 184, 54, 250, 302);
      arrow(c, 40, 96, 180, 96, 'rgba(255,255,255,0.8)', 3);
      for (i = 0; i < 9; i++) { var gx = 30 + i * 19, gh = 10 + (i % 3) * 9; nib(c, 'rgba(255,255,255,0.55)', 1.5); c.setLineDash([3, 3]); c.beginPath(); c.moveTo(gx - 12, 246); c.quadraticCurveTo(gx - 6, 246 - gh * 2, gx, 246 - gh); c.stroke(); c.setLineDash([]); c.fillStyle = i % 2 ? '#e0c890' : '#b0a898'; circ(c, gx, 246 - gh, i % 2 ? 3.5 : 5); }
      tag(c, 'with the flow', 110, 282);
    } else if (id === 'leap') {
      backdrop(c, 18, 54, 184, 248, '#f4ecdc', '#e6d8bc');
      nib(c, '#a89878', 2); c.setLineDash([5, 5]); c.beginPath(); c.moveTo(36, 236); c.quadraticCurveTo(110, 70, 184, 236); c.stroke(); c.setLineDash([]);
      /* a dancer in mid leap */
      var px = 110, py = 140;
      c.fillStyle = '#3a4a6a'; circ(c, px, py - 34, 10);
      nib(c, '#3a4a6a', 8); sline(c, px, py - 22, px, py + 10);
      nib(c, '#3a4a6a', 6); sline(c, px, py - 16, px - 22, py - 40); sline(c, px, py - 16, px + 22, py - 40);
      sline(c, px, py + 10, px - 18, py + 26); sline(c, px - 18, py + 26, px - 8, py + 44);
      sline(c, px, py + 10, px + 18, py + 26); sline(c, px + 18, py + 26, px + 8, py + 44);
      nib(c, '#3a4a6a', 5); sline(c, px - 8, py + 44, px - 16, py + 46); sline(c, px + 8, py + 44, px + 16, py + 46);
      c.fillStyle = '#8a7a5a'; ell(c, 110, 252, 40, 6);
      tag(c, 'to leap, to dance', 110, 282);
    } else if (id === 'silt') {
      section(c, 18, 184, 54, 250, 302, '#7a9aa0', '#6a8a88');
      specks(c, 20, 60, 180, 186, 90, 'rgba(168,134,90,0.75)', 1.6, 1);
      c.fillStyle = 'rgba(255,255,255,0.25)'; circ(c, 112, 152, 46);
      specks(c, 80, 120, 64, 64, 14, MUD, 4, 2);
      nib(c, '#3a3a3a', 6); c.beginPath(); c.arc(112, 152, 46, 0, TAU); c.stroke();
      nib(c, '#5a4a3a', 9); sline(c, 145, 185, 176, 216);
      tag(c, 'tiny bits', 110, 282);
    } else if (id === 'muddy') {
      backdrop(c, 18, 54, 184, 248, '#8a96a0', '#b8c4b0');
      c.fillStyle = '#6a7480'; ell(c, 70, 84, 40, 18); ell(c, 120, 78, 44, 22); ell(c, 160, 88, 34, 16);
      nib(c, 'rgba(255,255,255,0.6)', 1.6); for (i = 0; i < 12; i++) sline(c, 40 + i * 13, 104 + (i % 3) * 6, 34 + i * 13, 120 + (i % 3) * 6);
      c.fillStyle = '#6a9a4a'; c.fillRect(18, 140, 184, 162);
      c.fillStyle = '#9a7448'; c.beginPath(); c.moveTo(80, 140); c.quadraticCurveTo(150, 190, 70, 230); c.quadraticCurveTo(30, 262, 64, 302); c.lineTo(132, 302); c.quadraticCurveTo(96, 262, 130, 232); c.quadraticCurveTo(196, 186, 112, 140); c.closePath(); c.fill();
      tag(c, 'after heavy rain', 110, 282);
    } else if (id === 'yellow') {
      backdrop(c, 18, 54, 184, 248, '#e8d4a0', '#d8c088');
      c.fillStyle = '#ccb078'; ell(c, 48, 90, 40, 20); ell(c, 172, 140, 40, 22); ell(c, 50, 230, 44, 20); ell(c, 170, 260, 36, 18);
      nib(c, '#c09048', 22); c.beginPath(); c.moveTo(60, 54); c.bezierCurveTo(170, 110, 30, 170, 120, 220); c.bezierCurveTo(170, 250, 140, 290, 120, 302); c.stroke();
      nib(c, 'rgba(255,255,255,0.25)', 3); c.beginPath(); c.moveTo(62, 58); c.bezierCurveTo(166, 112, 34, 170, 118, 218); c.stroke();
      tag(c, 'muddy colour', 110, 282);
    } else if (id === 'unseen') {
      backdrop(c, 18, 54, 184, 248, '#e4eef4', '#f4f8f8');
      c.fillStyle = 'rgba(160,200,230,0.55)'; c.beginPath(); c.moveTo(74, 130); c.lineTo(146, 130); c.lineTo(140, 250); c.lineTo(80, 250); c.closePath(); c.fill();
      nib(c, '#7a9ab0', 3); c.beginPath(); c.moveTo(70, 96); c.lineTo(80, 252); c.lineTo(140, 252); c.lineTo(150, 96); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(86, 140, 6, 90);
      c.fillStyle = '#ffffff'; for (i = 0; i < 3; i++) { c.save(); c.translate(102 + i * 16, 168 + (i % 2) * 34); c.rotate(0.78); c.fillRect(-3, -3, 6, 6); c.restore(); }
      tag(c, 'clear water', 110, 282);
    } else if (id === 'chalk') {
      backdrop(c, 18, 54, 184, 248, '#bcd8ec', '#dceaf2');
      c.fillStyle = CHALK; c.beginPath(); c.moveTo(18, 96); c.quadraticCurveTo(70, 84, 118, 98);
      c.lineTo(126, 126); c.lineTo(118, 150); c.lineTo(130, 178); c.lineTo(122, 202); c.lineTo(136, 224); c.lineTo(18, 230); c.closePath(); c.fill();
      c.fillStyle = '#dcd8cc'; c.beginPath(); c.moveTo(96, 100); c.lineTo(118, 98); c.lineTo(126, 126); c.lineTo(118, 150); c.lineTo(130, 178); c.lineTo(122, 202); c.lineTo(136, 224); c.lineTo(104, 226); c.lineTo(108, 190); c.lineTo(98, 150); c.closePath(); c.fill();
      c.fillStyle = '#6aa84a'; c.beginPath(); c.moveTo(18, 90); c.quadraticCurveTo(70, 78, 120, 92); c.lineTo(118, 102); c.quadraticCurveTo(70, 90, 18, 102); c.closePath(); c.fill();
      nib(c, '#cfcabc', 2); sline(c, 44, 120, 50, 200); sline(c, 72, 112, 78, 214); sline(c, 100, 124, 106, 210);
      section(c, 18, 184, 220, 262, 302);
      c.globalAlpha = 0.8; specks(c, 120, 226, 80, 30, 14, '#ffffff', 1.8, 3); c.globalAlpha = 1;
      tag(c, 'white rock', 110, 282);
    } else if (id === 'hard') {
      backdrop(c, 18, 54, 184, 248, '#e8eef0', '#f6f6f2');
      c.fillStyle = '#8a929a'; circ(c, 110, 160, 74);
      c.fillStyle = '#b8c0c8'; circ(c, 110, 160, 64);
      c.fillStyle = '#ece6d6'; circ(c, 110, 160, 58);
      c.fillStyle = '#e0d8c4'; ell(c, 106, 166, 50, 48);
      c.fillStyle = '#5aa0d0'; ell(c, 114, 156, 28, 24);
      c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, 106, 148, 9, 6);
      tag(c, 'scale in a pipe', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e2a30';
  var IX = { tra: 238, sal: 284, sus: 330, sol: 376 }, IY = 86;
  var WX = { tra: 222, sal: 310, sus: 222, sol: 310 }, WY = { tra: 140, sal: 140, sus: 206, sol: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i, by = y + WH - 12;
    section(c, x, WW, y, by, y + WH, k === 'sus' ? '#7a9aa0' : W0, k === 'sus' ? '#6a8a88' : W1);
    flow(c, x, WW, y + 6, by - 14, 3, tt);
    if (k === 'tra') {
      var px = x + 12 + ((tt * 9) % (WW - 4)), a = tt * 9 / 11;
      stone(c, px, by - 9, 11, a);
    } else if (k === 'sal') {
      var u = (tt * 1.2) % 1, hx = x + 10 + ((Math.floor(tt * 1.2) % 3) * 22) + u * 22;
      stone(c, hx, by - 4 - Math.sin(u * Math.PI) * 18, 5);
    } else if (k === 'sus') {
      for (i = 0; i < 14; i++) { c.fillStyle = MUD; circ(c, x + ((i * 23 + tt * 18) % WW), y + 8 + (i * 17) % (WH - 24) + Math.sin(tt * 2 + i) * 2, 1.8); }
    } else {
      c.fillStyle = CHALK; ell(c, x + 12, by - 6, 12, 10);
      for (i = 0; i < 6; i++) { var f = ((tt * 0.5 + i / 6) % 1); c.globalAlpha = (1 - f) * 0.9; c.fillStyle = '#ffffff'; circ(c, x + 20 + f * 60, by - 10 - i * 3 - f * 8, 1.8); }
      c.globalAlpha = 1;
    }
    c.restore();
  }
  var SAY = { tra: 'big stones roll along', sal: 'little stones hop along', sus: 'fine mud is carried', sol: 'minerals, out of sight' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-riverloads', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    if (k === 'tra') { nib(c, BED2, 2); sline(c, x - 10, y + 8, x + 10, y + 8); stone(c, x, y + 1, 7); }
    else if (k === 'sal') { nib(c, BED2, 2); sline(c, x - 10, y + 8, x + 10, y + 8); hops(c, x - 10, y + 7, 2, 10, 6, '#3a86b8'); stone(c, x + 1, y - 1, 3.5); }
    else if (k === 'sus') { specks(c, x - 9, y - 8, 18, 16, 9, MUD, 1.8, 4); }
    else { c.fillStyle = '#3a86b8'; c.beginPath(); c.moveTo(x, y - 10); c.quadraticCurveTo(x + 9, y + 2, x, y + 9); c.quadraticCurveTo(x - 9, y + 2, x, y - 10); c.fill(); c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, x - 2.5, y + 2, 2); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('How is it carried?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.RiverLoads = GG.dr.kit('riverloads', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'riverloads', pre: 'qe', per: PER_DAY, order: order, qs: QS, facts: GG.RIVERLOADS_FACTS, next: 'nextCard',
    intro: 'Here are four ways a river carries its load along.',
    q: 'How is it carried?',
    run: 'Off to find out\u2026', more: 'And a question about how rivers carry things:',
    at: 'the river loads board'
  });
  GG.tableBase(SET, { label: ['LOADS', 'river loads board'], prompt: ['Tap to look at four ways a river carries things', 'Tap to look at today\u2019s river loads cards'], spot: [286, -1180, 300, 14, true, 2], key: 'riverloads', pre: 'qe', hint: 'Near here there is a river loads board. Is each card about traction, saltation, suspension or solution?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with water over a stony bed. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3a86b8'; c.fillRect(-18, -46, 36, 22);
      c.fillStyle = '#8a6a48'; c.fillRect(-18, -24, 36, 8);
      c.fillStyle = '#9aa0a8'; circ(c, -6, -26, 5); circ(c, 7, -25, 3.5);
    }], draw: ['qe-stage', GG.dr.scene(SET, 'screen-riverloads', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
