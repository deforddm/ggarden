/* Guin's Garden - v1.153: Which plant group?

   A little sorting table with a picture stand and four little trays:
   flowering plants, conifers, ferns and mosses. Each day three cards come
   up, one at a time, out of twelve: each shows a plant, or a part of one
   up close, and says what to look for. She says which group it belongs
   to. Then a panel at the side shows the group's secret: a flower turning
   into seeds, a cone opening its scales, a fern frond's brown dots, or a
   moss capsule opening. Some are tricky on purpose: an oak tree and grass
   both have flowers, though they are easy to miss, and a larch is a
   conifer that drops its needles in autumn.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How and why we group plants":
     "Generally, plant life can be broken up into flowering plants and
     non-flowering plants"; "Flowering plants reproduce by making seeds
     inside flowers"; seeds are made in the flower; pine tree (conifer):
     seeds made in cones; peat moss: spores; sunflower: seeds made in
     flowers; bracken and pincushion moss reproduce with spores; a
     misconception is that anything without a flower is not a plant.
   - Oak, KS2, "Grouping plants": plants can be classified into flowering
     and non-flowering plants; moss, ferns and conifers are classified as
     non-flowering; classifying is sorting into groups by similarities and
     differences; a misconception is that all plants have flowers.
   - USDA Forest Service, Celebrating Wildflowers, "What are ferns?": ferns
     do not have flowers or seeds; they usually reproduce by tiny spores;
     like flowering plants they have roots, stems and leaves. "Fern
     structure": the leaves of ferns are often called fronds; new fronds
     unroll as they come up, and these unrolling fronds are called
     fiddleheads; sori are groups of sporangia, which contain spores, and
     are usually found on the underside of the blade.
   - Australian National Botanic Gardens, "What is a moss?": a moss is a
     flowerless, spore-producing plant, with the spores produced in small
     capsules; the capsule may sit on top of a stalk (a seta); rhizoids are
     anchoring structures, root-like but not true roots; in a dry moss the
     leaves are folded or curled around the stems, and they unfold or
     uncurl when the plant becomes wet.
   - Woodland Trust, "Which trees have catkins?": catkins are long slim
     clusters of tiny flowers, with small petals or none at all, and the
     wind blows their pollen; English oak's male catkins are yellow and
     hang down. "English oak": long yellow hanging catkins distribute
     pollen into the air; round-lobed leaves; acorns fall and sprout the
     following spring. "Larch": its needles turn golden yellow before
     falling in autumn; its small oval cones stay on the tree in winter.
     "Norway spruce": square-shaped, pointed needles with a sweet smell;
     long cones which hang down; it is widely used as a Christmas tree.
   - Forestry England, "Six surprising facts about conifers": they are not
     all evergreen; deciduous conifers such as the larch lose their
     needles in the autumn.
   - University of Minnesota, "Introduction to grasses": a floret is the
     name for a grass flower; grasses are wind pollinated, so they do not
     need bright petals or nectar; grasses are monocots, one of the two
     great divisions of the flowering plants. USDA Forest Service, "Wind
     pollination": wind-pollinated plants include grasses, and most of
     their flowers have no petals.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.plantgroups = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> 'flower', 'cone',
   'fern' or 'moss'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  /* v1.153.1: drawing helpers shared from util.js (GG.dr) */
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease, dot = GG.dr.dot;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the weather station */
  var WAIT = 2445;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var GROUPS = [
    { id: 'flower', name: 'Flowering plant', secret: 'Seeds made in flowers' },
    { id: 'cone', name: 'Conifer', secret: 'Seeds made in cones' },
    { id: 'fern', name: 'Fern', secret: 'Spores under its fronds' },
    { id: 'moss', name: 'Moss', secret: 'Spores in tiny capsules' }
  ];
  var CARDS = [
    { id: 'sunflower', g: 'flower', name: 'Sunflower', ask: 'A tall plant with one big yellow flower, its middle packed with seeds.',
      says: 'A flowering plant! A sunflower makes its seeds inside its flower.' },
    { id: 'oak', g: 'flower', name: 'Oak tree', ask: 'A big tree with round-lobed leaves. In spring, long yellow catkins hang from its twigs and shake pollen into the air.',
      says: 'A flowering plant! Catkins are long, slim clusters of tiny flowers. After them come acorns, which fall and can sprout into new oak trees.' },
    { id: 'grass', g: 'flower', name: 'Grass', ask: 'Thin green blades with feathery tips that let the wind carry their pollen away. No bright petals anywhere.',
      says: 'A flowering plant! Grass has tiny flowers called florets. The wind carries their pollen, so they need no bright petals.' },
    { id: 'pine', g: 'cone', name: 'Pine tree', ask: 'A tall tree with long, thin needles, and woody cones on its branches.',
      says: 'A conifer! A pine tree makes its seeds in cones.' },
    { id: 'larch', g: 'cone', name: 'Larch', ask: 'A tree whose soft needles turn golden and fall off in autumn. Its small oval cones stay on the bare branches all winter.',
      says: 'A conifer! Not every conifer is evergreen: a larch drops its needles in autumn, but it still makes its seeds in cones.' },
    { id: 'spruce', g: 'cone', name: 'Spruce', ask: 'A tree with short, pointed needles that smell sweet, and long cones hanging down from its branches.',
      says: 'A conifer! A spruce makes its seeds in its long, hanging cones. Norway spruce is often used as a Christmas tree.' },
    { id: 'bracken', g: 'fern', name: 'Bracken', ask: 'Big, feathery green fronds, spreading over a hillside. It never has a flower.',
      says: 'A fern! Bracken has big, feathery fronds, and makes spores instead of seeds.' },
    { id: 'dots', g: 'fern', name: 'Brown dots', ask: 'A leafy frond turned over, with rows of little brown dots on its underside.',
      says: 'A fern! The brown dots are called sori. They hold the fern\u2019s spores.' },
    { id: 'fiddle', g: 'fern', name: 'Uncurling', ask: 'In spring, new green shoots come up rolled into tight curls, like the top of a violin, and slowly unroll.',
      says: 'A fern! A new fern frond unrolls from a curl called a fiddlehead.' },
    { id: 'cushion', g: 'moss', name: 'Green cushions', ask: 'Soft green cushions on an old wall, each made of hundreds of tiny, leafy stems packed close together.',
      says: 'A moss! Mosses grow in soft cushions and carpets of tiny stems. They make spores, not seeds.' },
    { id: 'capsule', g: 'moss', name: 'Tiny stalks', ask: 'A low green carpet with little brown capsules held up above it on thin stalks.',
      says: 'A moss! Each little capsule is full of spores.' },
    { id: 'dry', g: 'moss', name: 'After rain', ask: 'On a dry day its tiny leaves curl up tight against its stems. After rain they uncurl and open out again.',
      says: 'A moss! A moss\u2019s tiny leaves curl up when it is dry, and open out again when it gets wet.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'seeds', q: 'Where does a flowering plant make its seeds?',
      opts: ['Inside its flowers', 'Inside its roots', 'In little brown dots under its leaves'], right: 0,
      why: 'Flowering plants make their seeds inside their flowers.' },
    { id: 'spores', q: 'Which two groups of plants make spores instead of seeds?',
      opts: ['Ferns and mosses', 'Conifers and grasses', 'Oak trees and sunflowers'], right: 0,
      why: 'Ferns and mosses make spores. Bracken, a fern, and pincushion moss both do.' },
    { id: 'cones', q: 'Where does a pine tree make its seeds?',
      opts: ['In its cones', 'In flowers with bright petals', 'In capsules on thin stalks'], right: 0,
      why: 'A pine tree is a conifer, and conifers make their seeds in cones.' },
    { id: 'sori', q: 'Where are a fern\u2019s spores usually found?',
      opts: ['In little groups on the underside of its fronds', 'Deep inside its roots', 'In cones at the top of the plant'], right: 0,
      why: 'The little groups are called sori, and they are usually on the underside of the frond.' },
    { id: 'fiddle', q: 'What is a fiddlehead?',
      opts: ['A new fern frond, still rolled up', 'A moss capsule on its stalk', 'A kind of catkin'], right: 0,
      why: 'A new fern frond comes up rolled into a curl, called a fiddlehead, and unrolls as it grows.' },
    { id: 'roots', q: 'What holds a moss in place?',
      opts: ['Thin threads called rhizoids', 'One long main root, deep in the soil', 'Its spores'], right: 0,
      why: 'Rhizoids hold a moss in place. They look a bit like roots, but they are not true roots.' },
    { id: 'larch', q: 'Do all conifers keep their needles all year round?',
      opts: ['No: a larch drops its needles in autumn', 'Yes, every one of them', 'No: no conifer has needles'], right: 0,
      why: 'Not every conifer is evergreen. A larch\u2019s needles turn golden and fall in autumn.' },
    { id: 'catkin', q: 'What are catkins?',
      opts: ['Long, slim clusters of tiny flowers', 'Small woody cones, like a pine tree\u2019s', 'The seeds of mosses'], right: 0,
      why: 'Catkins are long, slim clusters of tiny flowers, on trees such as oak, hazel and birch.' }
  ];

  GG.PLANTGROUPS_FACTS = [
    'Scientists sort plants into groups by what they have in common. Two big groups are flowering plants, which make their seeds inside flowers, and non-flowering plants, such as mosses, ferns and conifers.',
    'Conifers, such as pines and spruces, make their seeds in cones.',
    'Ferns and mosses have no flowers and no seeds. They make tiny spores instead.',
    'A fern\u2019s leaves are called fronds. The little groups of spore cases on the underside of a frond are called sori.',
    'A new fern frond comes up rolled into a curl called a fiddlehead, and unrolls as it grows.',
    'A moss has no true roots: thin threads called rhizoids hold it in place. Its spores grow in tiny capsules, often on top of a thin stalk.',
    'Not every conifer is evergreen. A larch\u2019s needles turn golden and fall in autumn, and its small cones stay on the bare branches.',
    'Some flowers are easy to miss. Catkins are clusters of tiny flowers, and grass has tiny flowers called florets. The wind carries their pollen, so they need no bright petals.'
  ];

  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function line(c, x0, y0, x1, y1) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  /* v1.154.1: adds a line to the path being built, so that many can be drawn at once */
  function seg(c, x0, y0, x1, y1) { c.moveTo(x0, y0); c.lineTo(x1, y1); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function groupOf(id) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === id) return GROUPS[i]; return GROUPS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('plantgroups-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.g === T.g; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
  function ground(c, y, col) { c.fillStyle = col || '#7ab84a'; c.fillRect(0, y, CW, CH - y); }
  /* a woody cone: rows of scales, opening as o goes from 0 to 1 */
  function cone(c, x, y, len, wid, ang, col, o) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    c.fillStyle = col || '#8a5a2a'; ell(c, 0, len / 2, wid * (1 + 0.35 * (o || 0)), len / 2);
    c.strokeStyle = 'rgba(60,34,12,0.7)'; c.lineWidth = Math.max(1, wid / 7);
    var rows = Math.max(3, Math.round(len / (wid * 0.55)));
    for (var i = 1; i < rows; i++) {
      var yy = len * i / rows, w = wid * (1 + 0.35 * (o || 0)) * Math.sqrt(1 - Math.pow(2 * yy / len - 1, 2));
      c.beginPath(); c.moveTo(-w, yy - wid * 0.25); c.quadraticCurveTo(0, yy + wid * (0.25 + 0.3 * (o || 0)), w, yy - wid * 0.25); c.stroke();
    }
    c.restore();
  }
  /* a fern frond: a stem with pairs of leaflets, getting smaller towards the tip */
  function frond(c, x, y, len, ang, col, sway) {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.strokeStyle = '#4a7a2a'; c.lineWidth = Math.max(1.5, len / 60);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sway || 0, -len * 0.5, (sway || 0) * 1.4, -len); c.stroke();
    c.fillStyle = col || '#5aa83a';
    var n = 11;
    c.beginPath();
    for (var i = 1; i < n; i++) {
      var f = i / n, py = -len * f, px = (sway || 0) * 1.4 * f * f, L = len * 0.36 * (1 - f) + len * 0.04;
      c.save(); c.translate(px, py);
      c.rotate(-1.15); dot(c, L / 2, 0, L / 2, L * 0.13); c.rotate(2.3); dot(c, -L / 2, 0, L / 2, L * 0.13);
      c.restore();
    }
    c.fill();
    c.restore();
  }
  /* a fiddlehead: a stalk ending in a tight curl that opens as u goes from 0 to 1 */
  function fiddlehead(c, x, y, h, u) {
    c.strokeStyle = '#6ab040'; c.lineWidth = 7; c.lineCap = 'round';
    var turns = 1.6 * (1 - u) + 0.15, R = h * 0.22, top = y - h;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 6, y - h * 0.5, x, top);
    var a0 = Math.PI, steps = 40;
    for (var i = 1; i <= steps; i++) {
      var f = i / steps, a = a0 + f * turns * TAU, r = R * (1 - 0.8 * f);
      c.lineTo(x + R + Math.cos(a) * r, top + Math.sin(a) * r);
    }
    c.stroke();
    c.fillStyle = '#8acb5a';
    c.beginPath(); for (var k = 0; k < 6; k++) { var b = a0 + (k / 6) * turns * TAU * 0.8, rr = R * (1 - 0.8 * (k / 6)) + 4; dot(c, x + R + Math.cos(b) * rr, top + Math.sin(b) * rr, 3, 2, b); } c.fill();
    c.lineCap = 'butt';
  }
  /* a moss shoot seen close: a stem with tiny leaves, curled when dry */
  function mossShoot(c, x, y, h, wet, col) {
    c.strokeStyle = col || '#4a8a2a'; c.lineWidth = 2;
    line(c, x, y, x, y - h);
    c.fillStyle = col || '#5aa83a';
    c.beginPath();
    for (var i = 0; i < 8; i++) {
      var yy = y - h * (i + 1) / 9, s = i % 2 ? 1 : -1, L = 9 - i * 0.5;
      var a = s * (wet ? 1.1 : 0.25);
      dot(c, x + Math.sin(a) * L * 0.6, yy - Math.cos(a) * L * 0.4, L * 0.55, 2.2, -s * (Math.PI / 2 - Math.abs(a)) + (s > 0 ? 0 : 0));
    }
    c.fill();
  }
  /* a moss capsule on its thin stalk */
  function capsule(c, x, y, h, lean, open) {
    c.strokeStyle = '#b05a2a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * 0.3, y - h * 0.6, x + lean, y - h); c.stroke();
    c.fillStyle = '#9a6a2a'; ell(c, x + lean + 3, y - h - 3, 6, 9, 0.5);
    if (!open) { c.fillStyle = '#c89a4a'; ell(c, x + lean + 7, y - h - 10, 4, 3, 0.5); }
  }
  /* a five-petal flower */
  function flowerHead(c, x, y, r, petal, mid, n, open) {
    n = n || 5; c.fillStyle = petal;
    for (var i = 0; i < n; i++) { var a = i * TAU / n - Math.PI / 2; ell(c, x + Math.cos(a) * r * 0.6 * open, y + Math.sin(a) * r * 0.6 * open, r * 0.5 * open + 0.1, r * 0.3 * open + 0.1, a); }
    c.fillStyle = mid; ell(c, x, y, r * 0.3, r * 0.3);
  }
  /* v1.154.1: the parts of a scene that never move are painted once, into a
     layer of their own, and copied in each frame. One layer at a time, let
     go when the card closes */
  var LAYER = null, LAYER_KEY = '', DPR = 1;
  function layer(c, key, fn) {
    var k = key + '@' + DPR;
    if (LAYER_KEY !== k) {
      LAYER = null; LAYER_KEY = '';
      var L = document.createElement('canvas'), x;
      L.width = Math.round(CW * DPR); L.height = Math.round(CH * DPR);
      x = L.getContext && L.getContext('2d');
      if (!x) { fn(c); return; }
      x.setTransform(DPR, 0, 0, DPR, 0, 0); fn(x); LAYER = L; LAYER_KEY = k;
    }
    c.drawImage(LAYER, 0, 0, CW, CH);
  }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }

  /* draws a card's scene */
  function scene(c, C, t) {
    var i, sw = Math.sin(t * 1.2);
    if (C.id === 'sunflower') {
      sky(c, '#86c8f0', '#e4f2fa'); ground(c, 320);
      c.strokeStyle = '#4a8a2a'; c.lineWidth = 9; c.beginPath(); c.moveTo(230, 400); c.quadraticCurveTo(222, 260, 230 + sw * 3, 168); c.stroke();
      c.fillStyle = '#5aa03a'; ell(c, 196, 300, 38, 15, -0.5); ell(c, 266, 252, 36, 14, 0.5);
      var fx = 230 + sw * 3, fy = 138;
      c.fillStyle = '#f2c22a'; c.beginPath(); for (i = 0; i < 22; i++) { var a = i * TAU / 22 + sw * 0.02; dot(c, fx + Math.cos(a) * 66, fy + Math.sin(a) * 66, 24, 8, a); } c.fill();
      c.fillStyle = '#6a3a14'; ell(c, fx, fy, 48, 48);
      c.fillStyle = '#3a2008'; c.beginPath(); for (i = 0; i < 140; i++) { var r = 3.9 * Math.sqrt(i), b = i * 2.39996; if (r < 45) dot(c, fx + Math.cos(b) * r, fy + Math.sin(b) * r, 1.8, 1.8); } c.fill();
    } else if (C.id === 'oak') {
      sky(c, '#9ad0f2', '#e8f4fa'); ground(c, 330, '#86c04e');
      c.fillStyle = '#6a4a2a'; poly(c, [200, 400, 260, 400, 250, 230, 212, 230]);
      c.strokeStyle = '#6a4a2a'; c.lineWidth = 12; line(c, 230, 260, 150, 180); line(c, 232, 250, 318, 170);
      c.fillStyle = '#4e8a30';
      var blobs = [[150, 150, 64], [230, 110, 80], [320, 140, 66], [190, 190, 56], [282, 196, 56], [110, 200, 40], [360, 200, 40]];
      for (i = 0; i < blobs.length; i++) ell(c, blobs[i][0], blobs[i][1], blobs[i][2], blobs[i][2] * 0.72);
      /* round-lobed leaves at the edge */
      c.fillStyle = '#62a03a';
      c.beginPath(); for (i = 0; i < 10; i++) { var lx = 70 + i * 34, ly = 224 + Math.sin(i * 1.7) * 18; for (var k = 0; k < 3; k++) dot(c, lx + (k - 1) * 5, ly + Math.abs(k - 1) * 3, 6, 9); } c.fill();
      /* the hanging catkins, and pollen on the air */
      c.strokeStyle = '#d8b830'; c.fillStyle = '#e8c83a'; c.lineWidth = 2;
      var cats = [];
      c.beginPath();
      for (i = 0; i < 12; i++) {
        var cx = 80 + i * 26 + hz(i, 1) * 10, cy = 214 + hz(i, 2) * 30, s2 = Math.sin(t * 1.6 + i) * 6;
        c.moveTo(cx, cy); c.quadraticCurveTo(cx + s2 * 0.5, cy + 22, cx + s2, cy + 44); cats.push([cx, cy, s2]);
      }
      c.stroke(); c.beginPath();
      for (i = 0; i < 12; i++) for (k = 0; k < 6; k++) { var q = (k + 0.5) / 6; dot(c, cats[i][0] + cats[i][2] * q * q, cats[i][1] + 44 * q, 3.2, 2.6); }
      c.fill();
      c.fillStyle = 'rgba(240,210,60,0.8)'; c.beginPath(); for (i = 0; i < 26; i++) { var px = (hz(i, 3) * 420 + t * 26) % 440 + 40, py = 250 + hz(i, 4) * 60 + Math.sin(t + i) * 8; dot(c, px, py, 1.6, 1.6); } c.fill();
    } else if (C.id === 'grass') {
      sky(c, '#92ccf0', '#e6f2fa'); ground(c, 300, '#7ab84a');
      /* the blades in two shades, then the feathery tips on top */
      var tips = [], sh;
      c.lineWidth = 3;
      for (sh = 0; sh < 2; sh++) {
        c.strokeStyle = sh ? '#6aaa3a' : '#5a9a32'; c.beginPath();
        for (i = 0; i < 28; i++) {
          if ((i % 3 === 0) !== (sh === 1)) continue;
          var gx = 20 + i * 14 + hz(i, 5) * 8, gh = 150 + hz(i, 6) * 90, bend = Math.sin(t * 1.4 + i * 0.5) * 10 + 8;
          c.moveTo(gx, 400); c.quadraticCurveTo(gx + bend * 0.3, 400 - gh * 0.6, gx + bend, 400 - gh);
          if (i % 2 === 0) tips.push([gx + bend, 400 - gh, bend]);
        }
        c.stroke();
      }
      c.fillStyle = '#c8b870'; c.beginPath();
      for (i = 0; i < tips.length; i++) for (var k2 = 0; k2 < 7; k2++) { var sy = tips[i][1] + k2 * 6, sx = tips[i][0] - k2 * 0.15 * tips[i][2] / 10; dot(c, sx - 4, sy, 4, 2, -0.6); dot(c, sx + 4, sy, 4, 2, 0.6); }
      c.fill();
      c.fillStyle = '#f2e27a'; c.beginPath(); for (i = 0; i < tips.length; i++) for (k2 = 0; k2 < 3; k2++) dot(c, tips[i][0] + 7, tips[i][1] + 6 + k2 * 12, 1.6, 3); c.fill();
      c.fillStyle = 'rgba(240,220,110,0.85)'; c.beginPath(); for (i = 0; i < 30; i++) { var wx = (hz(i, 7) * 500 + t * 40) % 520 + 20, wy = 70 + hz(i, 8) * 140 + Math.sin(t * 2 + i) * 6; dot(c, wx, wy, 1.6, 1.6); } c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 3; i++) { var ax = (t * 90 + i * 170) % 640 - 40, ay = 90 + i * 38; seg(c, ax, ay, ax + 44, ay); } c.stroke();
    } else if (C.id === 'pine') {
      sky(c, '#8ec8ee', '#e2f0fa'); ground(c, 330, '#7aa84a');
      c.fillStyle = '#7a4a2a'; c.fillRect(222, 120, 18, 280);
      c.strokeStyle = '#7a4a2a'; c.lineWidth = 6; line(c, 231, 200, 140, 170); line(c, 231, 160, 320, 128); line(c, 231, 250, 330, 226); line(c, 231, 280, 128, 262);
      var tufts = [[140, 170], [320, 128], [330, 226], [128, 262], [231, 110], [180, 140], [290, 180], [180, 220], [280, 262]];
      for (i = 0; i < tufts.length; i++) {
        var p = tufts[i];
        c.strokeStyle = i % 2 ? '#2e6a38' : '#3a7a42'; c.lineWidth = 2;
        c.beginPath(); for (var n = 0; n < 16; n++) { var aa = n * TAU / 16 + sw * 0.03; seg(c, p[0], p[1], p[0] + Math.cos(aa) * 38, p[1] + Math.sin(aa) * 26); } c.stroke();
      }
      cone(c, 150, 186, 34, 12, 0.1, '#8a5a2a', 0); cone(c, 318, 144, 30, 11, -0.1, '#8a5a2a', 0); cone(c, 300, 240, 34, 12, 0.15, '#8a5a2a', 0);
    } else if (C.id === 'larch') {
      sky(c, '#c8d8e8', '#f0ece4'); ground(c, 330, '#a8a060');
      c.fillStyle = '#7a5a3a'; c.fillRect(224, 90, 14, 310);
      c.strokeStyle = '#7a5a3a'; c.lineWidth = 4;
      c.beginPath(); for (i = 0; i < 6; i++) { var by = 120 + i * 36, bl = 50 + i * 16; seg(c, 231, by, 231 - bl, by + 26); seg(c, 231, by + 10, 231 + bl, by + 34); } c.stroke();
      c.fillStyle = '#e8b02a';
      c.beginPath(); for (i = 0; i < 60; i++) { var row = i % 6, side = i % 2 ? 1 : -1, d = (hz(i, 1) * 0.8 + 0.2) * (50 + row * 16), yy = 120 + row * 36 + (side > 0 ? 10 : 0) + d * 26 / (50 + row * 16) + (side > 0 ? 8 : 0); dot(c, 231 + side * d, yy - 4, 6, 4); } c.fill();
      c.fillStyle = '#a06a3a';
      for (i = 0; i < 9; i++) { var row2 = i % 6, side2 = i % 2 ? 1 : -1, d2 = (0.4 + hz(i, 9) * 0.5) * (50 + row2 * 16); cone(c, 231 + side2 * d2, 122 + row2 * 36 + d2 * 26 / (50 + row2 * 16) + (side2 > 0 ? 18 : 0), 13, 6, 0, '#9a6a3a', 0.3); }
      c.fillStyle = '#e8b02a'; c.beginPath(); for (i = 0; i < 16; i++) { var fx2 = 60 + hz(i, 11) * 360 + Math.sin(t + i) * 12, fy2 = (hz(i, 12) * 260 + t * 30) % 260 + 80; dot(c, fx2, fy2, 4, 1.4, t * 2 + i); } c.fill();
      c.fillStyle = '#d89a2a'; c.beginPath(); for (i = 0; i < 30; i++) dot(c, 120 + hz(i, 13) * 240, 340 + hz(i, 14) * 40, 4, 1.4, hz(i, 15) * 3); c.fill();
    } else if (C.id === 'spruce') {
      layer(c, 'spruce', function (c) {
      sky(c, '#9ccaf0', '#e6f2fa'); ground(c, 340, '#8ab858');
      c.fillStyle = '#6a4a2a'; c.fillRect(222, 320, 18, 80);
      for (i = 0; i < 5; i++) {
        var ty2 = 60 + i * 56, tw = 40 + i * 30;
        c.fillStyle = i % 2 ? '#25583a' : '#2e6a44'; poly(c, [231, ty2, 231 + tw, ty2 + 90, 231 - tw, ty2 + 90]);
        c.strokeStyle = 'rgba(20,60,30,0.6)'; c.lineWidth = 1.2; c.beginPath(); for (var nn = 0; nn < 12; nn++) { var nx = 231 - tw + nn * tw / 6, ny = ty2 + 88; seg(c, nx, ny, nx + 3, ny + 6); } c.stroke();
      }
      cone(c, 170, 224, 46, 9, 0.05, '#9a6a3a', 0); cone(c, 296, 280, 50, 9, -0.05, '#9a6a3a', 0); cone(c, 206, 150, 40, 8, 0, '#9a6a3a', 0); cone(c, 262, 300, 44, 9, 0.03, '#9a6a3a', 0);
      });
    } else if (C.id === 'bracken') {
      sky(c, '#a8d0ec', '#eaf2f6'); c.fillStyle = '#9ab868'; c.beginPath(); c.moveTo(0, 260); c.quadraticCurveTo(300, 200, 600, 250); c.lineTo(600, 400); c.lineTo(0, 400); c.closePath(); c.fill();
      for (i = 0; i < 9; i++) frond(c, 40 + i * 46, 400, 150 + hz(i, 1) * 60, -0.5 + hz(i, 2) * 1.0, i % 2 ? '#4e9a34' : '#5aaa3e', Math.sin(t * 1.1 + i) * 6);
    } else if (C.id === 'dots') {
      layer(c, 'dots', function (c) {
      sky(c, '#cfe4cf', '#eef4ea');
      c.save(); c.translate(230, 380); c.rotate(-0.15);
      c.strokeStyle = '#7a9a4a'; c.lineWidth = 5; line(c, 0, 0, 0, -330);
      /* the leaflets, then the dots on them */
      c.fillStyle = '#a8c87a'; c.beginPath();
      for (i = 1; i < 9; i++) for (var s = -1; s <= 1; s += 2) dot(c, s * (150 - i * 12) / 2, -36 * i, (150 - i * 12) / 2, 13);
      c.fill();
      c.fillStyle = '#8a4a1a'; c.beginPath();
      for (i = 1; i < 9; i++) {
        var py2 = -36 * i, L2 = 150 - i * 12;
        for (s = -1; s <= 1; s += 2) for (var d3 = 0; d3 < 5; d3++) { var dx3 = s * (14 + d3 * (L2 - 26) / 5); dot(c, dx3, py2 - 5, 3.4, 3.4); dot(c, dx3, py2 + 5, 3.4, 3.4); }
      }
      c.fill();
      c.restore();
      });
    } else if (C.id === 'fiddle') {
      sky(c, '#a8d4f0', '#eaf4fa'); ground(c, 320, '#8a6a4a');
      c.fillStyle = '#6a5038'; c.beginPath(); for (i = 0; i < 20; i++) dot(c, hz(i, 1) * 600, 330 + hz(i, 2) * 70, 10, 3, hz(i, 3)); c.fill();
      var opens = [0.05, 0.25, 0.5, 0.15, 0.35];
      for (i = 0; i < 5; i++) fiddlehead(c, 80 + i * 76, 380, 110 + hz(i, 4) * 60, clamp(opens[i] + Math.sin(t * 0.5) * 0.05, 0, 1));
    } else if (C.id === 'cushion') {
      layer(c, 'cushion', function (c) {
      sky(c, '#b8d4ea', '#eef2f4');
      c.fillStyle = '#a8a49a'; c.fillRect(0, 150, 600, 250);
      c.strokeStyle = '#8a867c'; c.lineWidth = 3;
      c.beginPath(); for (i = 0; i < 6; i++) { var ry = 150 + i * 42; seg(c, 0, ry, 600, ry); for (var j = 0; j < 8; j++) { var rx = j * 84 + (i % 2) * 42; seg(c, rx, ry, rx, ry + 42); } } c.stroke();
      var cush = [[90, 186, 40], [200, 232, 52], [330, 196, 36], [150, 300, 46], [300, 316, 58], [420, 270, 42], [60, 350, 34]];
      for (i = 0; i < cush.length; i++) {
        var q2 = cush[i];
        c.fillStyle = '#4e8a2e'; ell(c, q2[0], q2[1], q2[2], q2[2] * 0.7);
        c.fillStyle = '#6aaa3e'; ell(c, q2[0] - 4, q2[1] - 4, q2[2] * 0.85, q2[2] * 0.55);
        c.fillStyle = '#8acb5a'; c.beginPath(); for (var m = 0; m < 22; m++) { var ma = hz(m, i) * TAU, mr = Math.sqrt(hz(m, i + 9)) * q2[2] * 0.8; dot(c, q2[0] + Math.cos(ma) * mr, q2[1] - 4 + Math.sin(ma) * mr * 0.62, 2.4, 2.4); } c.fill();
      }
      });
    } else if (C.id === 'capsule') {
      layer(c, 'capsule', function (c) {
      sky(c, '#c4dcc0', '#eaf2e6');
      c.fillStyle = '#4e8a2e'; c.fillRect(0, 290, 600, 110);
      /* the carpet: hundreds of tiny shoots, seen from the side as a soft, bumpy green */
      c.fillStyle = '#5a9a34'; c.beginPath(); for (i = 0; i < 40; i++) dot(c, i * 16, 292, 12, 8); c.fill();
      c.fillStyle = '#6ab040'; c.beginPath(); for (i = 0; i < 360; i++) if (i % 3) dot(c, hz(i, 1) * 600, 292 + hz(i, 2) * 108, 2.6, 2.6); c.fill();
      c.fillStyle = '#8acb5a'; c.beginPath(); for (i = 0; i < 360; i += 3) dot(c, hz(i, 1) * 600, 292 + hz(i, 2) * 108, 2.6, 2.6); c.fill();
      });
      for (i = 0; i < 11; i++) capsule(c, 30 + i * 38 + hz(i, 4) * 12, 304, 120 + hz(i, 5) * 70, 14 + Math.sin(t * 1.3 + i) * 4, false);
    } else if (C.id === 'dry') {
      sky(c, '#e8dcc0', '#f2ece0');
      c.fillStyle = '#d8cfa8'; c.fillRect(0, 300, 300, 100);
      c.fillStyle = '#8ab0c8'; c.fillRect(300, 0, 300, 300); c.fillStyle = '#6a8a4a'; c.fillRect(300, 300, 300, 100);
      c.fillStyle = '#9aaab8'; ell(c, 450, 60, 90, 30); ell(c, 390, 70, 50, 22); ell(c, 510, 70, 50, 22);
      for (i = 0; i < 9; i++) mossShoot(c, 40 + i * 28, 340, 110 + hz(i, 1) * 30, false, '#8a9a4a');
      for (i = 0; i < 9; i++) mossShoot(c, 340 + i * 28, 340, 110 + hz(i, 2) * 30, true, '#4e9a34');
      c.strokeStyle = 'rgba(60,110,190,0.7)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 26; i++) { var rx2 = 310 + hz(i, 5) * 280, ry2 = (hz(i, 6) * 220 + t * 220) % 220 + 90; seg(c, rx2, ry2, rx2 - 2, ry2 + 10); } c.stroke();
      label(c, 'Dry', 44, 284); label(c, 'Wet', 344, 284);
      c.strokeStyle = 'rgba(90,80,60,0.5)'; c.lineWidth = 2; line(c, 300, 40, 300, 400);
    }
  }
  /* the group's secret, in a panel at the side, once she has answered */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), i, e = ease((f - 0.2) / 0.6), cx = 505;
    c.save(); c.globalAlpha = k;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(420, 82, 170, 252);
    c.restore();
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    if (C.g === 'flower') {
      /* a flower whose petals fall away as its middle swells with seeds */
      c.strokeStyle = '#4a8a2a'; c.lineWidth = 4; line(c, cx, 300, cx, 200);
      c.fillStyle = '#5aa03a'; ell(c, cx - 18, 266, 18, 7, -0.5);
      flowerHead(c, cx, 180, 70, '#f2a2c2', '#e8c83a', 5, 1 - e);
      c.fillStyle = '#7a9a3a'; ell(c, cx, 180 + 6 * e, 10 + 14 * e, 12 + 18 * e);
      c.fillStyle = '#5a3a14'; for (i = 0; i < 6; i++) if (e > i / 7) ell(c, cx - 8 + (i % 2) * 16, 168 + Math.floor(i / 2) * 12 + 6 * e, 3.2, 4);
      for (i = 0; i < 5; i++) { var pf = clamp(e * 1.4 - i * 0.08, 0, 1); if (pf > 0 && pf < 1) { c.fillStyle = '#f2a2c2'; ell(c, cx - 50 + i * 26, 190 + pf * 110, 9, 5, t + i); } }
    } else if (C.g === 'cone') {
      /* a cone opening its scales, with seeds showing between them */
      cone(c, cx, 120, 130, 30, 0, '#9a6a3a', e);
      c.fillStyle = '#e8d8a8'; for (i = 0; i < 5; i++) if (e > 0.3) ell(c, cx - 18 + (i % 2) * 36, 160 + i * 18, 5, 3, (i % 2 ? 0.4 : -0.4));
    } else if (C.g === 'fern') {
      /* a leaflet turned over: its brown dots, and tiny spores drifting out */
      c.fillStyle = '#a8c87a'; ell(c, cx, 200, 62, 26);
      c.strokeStyle = '#7a9a4a'; c.lineWidth = 3; line(c, cx - 62, 200, cx + 62, 200);
      c.fillStyle = '#8a4a1a'; for (i = 0; i < 5; i++) { ell(c, cx - 40 + i * 20, 190, 5, 5); ell(c, cx - 40 + i * 20, 210, 5, 5); }
      c.fillStyle = 'rgba(120,70,30,0.8)'; for (i = 0; i < 24; i++) { var sf = clamp(e * 1.3 - hz(i, 1) * 0.3, 0, 1); if (sf > 0) ell(c, cx - 40 + (i % 5) * 20 + Math.sin(i + t) * 10 * sf, 190 - sf * (40 + hz(i, 2) * 60), 1.4, 1.4); }
    } else {
      /* a moss capsule: its little lid comes off and spores come out */
      c.fillStyle = '#5aa03a'; c.fillRect(440, 290, 130, 20);
      c.strokeStyle = '#b05a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, 300); c.quadraticCurveTo(cx + 4, 250, cx + 10, 200); c.stroke();
      c.fillStyle = '#9a6a2a'; ell(c, cx + 12, 186, 12, 18, 0.2);
      if (e < 0.4) { c.fillStyle = '#c89a4a'; ell(c, cx + 16, 166, 8, 5, 0.2); }
      else { c.fillStyle = '#c89a4a'; ell(c, cx + 40 + e * 20, 160 + e * 60, 8, 5, 1 + e * 3); }
      c.fillStyle = 'rgba(150,100,40,0.85)'; for (i = 0; i < 26; i++) { var mf = clamp((e - 0.4) * 2 - hz(i, 3) * 0.4, 0, 1); if (mf > 0) ell(c, cx + 16 + (hz(i, 4) - 0.5) * 60 * mf, 166 - mf * (20 + hz(i, 5) * 40), 1.4, 1.4); }
    }
    c.fillStyle = '#3a3a28'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(groupOf(C.g).secret, cx, 318, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var PG = GG.PlantGroups = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, plantgroups: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, GROUPS: GROUPS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 80, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['SORT', 'plant groups']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the plant sorting table' : 'Tap to look at today\u2019s plant sorting table';
    },

    /* ---------- in the world ---------- */
    /* a little table with a potted fern, a cone, a cushion of moss and a flower. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* the table */
        c.fillStyle = '#8a6a44'; c.fillRect(-20, -10, 2.5, 12); c.fillRect(17.5, -10, 2.5, 12);
        c.fillStyle = '#b08a5a'; c.fillRect(-23, -13, 46, 4); c.fillStyle = '#9a7648'; c.fillRect(-23, -9.5, 46, 1.2);
        /* the four trays' things: a potted fern, a cone, moss and a flower */
        c.fillStyle = '#b8623a'; poly(c, [-20, -13, -12, -13, -13, -19, -19, -19]);
        c.strokeStyle = '#4e9a34'; c.lineWidth = 1;
        for (var i = 0; i < 5; i++) { var a = -2.3 + i * 0.4; c.beginPath(); c.moveTo(-16, -19); c.quadraticCurveTo(-16 + Math.cos(a) * 6, -19 + Math.sin(a) * 10, -16 + Math.cos(a) * 10, -19 + Math.sin(a) * 12); c.stroke(); }
        c.fillStyle = '#8a5a2a'; ell(c, -5, -15.5, 2.4, 3.2);
        c.strokeStyle = 'rgba(60,34,12,0.7)'; c.lineWidth = 0.5; for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-7, -17 + i * 1.6); c.lineTo(-3, -17 + i * 1.6); c.stroke(); }
        c.fillStyle = '#5aa03a'; ell(c, 5, -14.5, 4.2, 2.6); c.fillStyle = '#7aba4a'; ell(c, 4.4, -15.2, 2.8, 1.6);
        c.strokeStyle = '#4a8a2a'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(15, -13); c.lineTo(15, -24); c.stroke();
        c.fillStyle = '#f2a2c2'; for (i = 0; i < 5; i++) { var b = i * TAU / 5; ell(c, 15 + Math.cos(b) * 2.4, -25 + Math.sin(b) * 2.4, 1.8, 1.2, b); }
        c.fillStyle = '#e8c83a'; ell(c, 15, -25, 1.1, 1.1);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('pg-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      DPR = dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : tt);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.g;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(groupOf(C.g).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.g; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(PG, {
    key: 'plantgroups', pre: 'pg', per: PER_DAY, order: order, qs: QS, facts: GG.PLANTGROUPS_FACTS, next: 'nextCard',
    right: function (T) { return T.g; },
    choices: function () { return GROUPS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Flowering plants make their seeds in flowers, conifers make theirs in cones, and ferns and mosses make spores instead. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which group is it in?';
    },
    run: 'Watch for its secret\u2026', more: 'And a question about plant groups:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the plant sorting table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(PG, { key: 'plantgroups', pre: 'pg', hint: 'Near here there is a plant sorting table. Which group is each plant in?', wait: WAIT, qs: QS, cw: CW, ch: CH });
  /* v1.154.1: let go of the still layer when the card closes */
  var close0 = PG.close;
  PG.close = function () { LAYER = null; LAYER_KEY = ''; return close0.apply(this, arguments); };
})(window.GG = window.GG || {});
