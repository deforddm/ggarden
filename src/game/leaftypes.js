/* Guin's Garden - v1.207: Simple, compound or needles?

   A leaf sorting board on a stand: a green leaf, a sprig of leaflets and a
   tuft of needles pinned to it. Each day three cards come up, one at a
   time, out of twelve trees: an oak, a sycamore, a holly and a beech; an
   ash, a rowan, a horse chestnut and an elder; a Scots pine, a Norway
   spruce, a larch and a juniper. She says whether its leaf is simple (one
   whole blade), compound (split into leaflets) or needles. Then, on the
   board beside the leaf, that kind's picture grows and lights up: the one
   blade with its bud, the leaflets counted one by one with the bud at the
   base of the whole leaf, or the needles.
   Every fact was checked (December 2026):
   - Woodland Trust, "Basic tree identification tips": broadleaved leaves
     are of two basic types, simple and compound; simple leaves are whole,
     not divided right to the central vein, though their edges can be
     indented or lobed; pinnate leaves are feather-shaped, with leaflets in
     pairs along the central vein, such as rowan, ash and elder; palmate
     leaves are like the outstretched fingers of a hand; needles or scales
     usually mean a conifer, and pines, spruces, firs, cedars and larches
     have needles; most conifers have needles or scales all year, and
     European larch is one of the few that loses them in winter.
   - Woodland Trust, "A-Z of British trees": English oak leaves are about
     10cm long with 4 to 5 deep lobes with smooth edges, on very short
     stalks; sycamore leaves are palmate, 7 to 16cm, with five lobes, the
     stalks red on younger trees; holly leaves are dark, glossy and
     leathery, usually with spiny prickles on the edges, while leaves of
     older trees and high up are more likely to be smooth; beech leaves
     are 4 to 9cm, oval and pointed with a wavy edge, lime green with
     silky hairs when young; ash leaves are pinnately compound, with 3 to 6
     opposite pairs of leaflets and one at the end, and its buds are
     black; rowan leaves are divided pinnately, like a feather, with 5 to 8
     pairs of toothed leaflets and one at the end; horse chestnut leaves
     are palmate, with 5 to 7 pointed, toothed leaflets spreading from a
     central stem; elder leaves are pinnate, with 5 to 7 oval, toothed
     leaflets that smell unpleasant when bruised; Scots pine needles are
     blue-green, slightly twisted and grow in pairs; Norway spruce needles
     are square-shaped and pointed, and it is the tree most often used at
     Christmas; larch needles are soft, 2 to 4cm, in tufts like rosettes,
     and turn golden yellow before falling in autumn, as larch is the only
     deciduous conifer in Europe; juniper's needles grow in threes around
     the twig, with a pale band, curving to a sharp, prickly point.
   - University of Wisconsin-Green Bay Herbarium, "Simple and compound
     leaves": a simple leaf blade is undivided, though its edges may be
     toothed or lobed; a compound leaf's blade is divided into leaflets;
     each leaf, simple or compound, has a bud at its base on the twig, and
     there are no buds at the base of each leaflet.
   - Cornell Small Farms, "Features of Trees Useful for Identification": a
     compound leaf has several leaflets on a central stalk, and there is
     never a bud where a leaflet joins it; pine needles grow in clusters,
     and the number in each cluster helps tell pines apart; spruces have
     single needles, square in cross-section.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.leaftypes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,40,20,0.74)');
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4065;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'simple', name: 'Simple leaf', short: 'Simple', secret: 'One whole blade' },
    { id: 'compound', name: 'Compound leaf', short: 'Compound', secret: 'Split into leaflets' },
    { id: 'needle', name: 'Needles', short: 'Needles', secret: 'Thin and pointed' }
  ];
  var CARDS = [
    { id: 'oak', k: 'simple', name: 'An oak leaf', ask: 'An oak leaf has four or five deep, rounded lobes, but the cuts never reach the vein down its middle.',
      says: 'Simple leaf! An oak leaf is one whole blade. Its lobes are deep, but it is never split into separate leaflets.' },
    { id: 'sycamore', k: 'simple', name: 'A sycamore leaf', ask: 'A sycamore leaf is shaped like a hand with five lobes, all joined in one piece.',
      says: 'Simple leaf! A sycamore leaf has five lobes like a hand, but it is all one blade, so it is a simple leaf.' },
    { id: 'holly', k: 'simple', name: 'A holly leaf', ask: 'A holly leaf is dark, glossy and leathery, with spiny prickles round its edge.',
      says: 'Simple leaf! A holly leaf is one whole blade, with prickles on its edge.' },
    { id: 'beech', k: 'simple', name: 'A beech leaf', ask: 'A beech leaf is oval and pointed, with a wavy edge.',
      says: 'Simple leaf! A beech leaf is one oval blade with a wavy edge.' },
    { id: 'ash', k: 'compound', name: 'An ash leaf', ask: 'An ash leaf has three to six pairs of leaflets along its stalk, and one more at the end.',
      says: 'Compound leaf! An ash leaf is pinnate, made of pairs of leaflets along one stalk, with one at the end.' },
    { id: 'rowan', k: 'compound', name: 'A rowan leaf', ask: 'A rowan leaf is like a feather, with five to eight pairs of toothed leaflets.',
      says: 'Compound leaf! A rowan leaf is pinnate, like a feather, with five to eight pairs of leaflets.' },
    { id: 'chestnut', k: 'compound', name: 'A horse chestnut', ask: 'A horse chestnut leaf has five to seven big leaflets spreading out from the top of its stalk.',
      says: 'Compound leaf! A horse chestnut leaf is palmate: its leaflets spread out like the fingers of a hand.' },
    { id: 'elder', k: 'compound', name: 'An elder leaf', ask: 'An elder leaf has five to seven oval, toothed leaflets, which smell nasty if you crush them.',
      says: 'Compound leaf! An elder leaf is pinnate, with five to seven leaflets on one stalk.' },
    { id: 'pine', k: 'needle', name: 'A Scots pine', ask: 'A Scots pine has blue-green, slightly twisted leaves that grow in pairs.',
      says: 'Needles! Scots pine needles grow in pairs, and stay on the tree all year.' },
    { id: 'spruce', k: 'needle', name: 'A Norway spruce', ask: 'The Norway spruce, the usual Christmas tree, has square, pointed leaves all along its twigs.',
      says: 'Needles! A Norway spruce has short, pointed needles, one by one along its twigs.' },
    { id: 'larch', k: 'needle', name: 'A larch', ask: 'A larch has soft leaves in little tufts, which turn golden yellow and fall in autumn.',
      says: 'Needles! A larch has needles in tufts. Unlike most conifers, it loses them in autumn.' },
    { id: 'juniper', k: 'needle', name: 'A juniper', ask: 'A juniper has sharp, prickly leaves that grow in threes around its twigs.',
      says: 'Needles! Juniper needles grow in threes around the twig, each with a sharp point.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bud', q: 'How can you tell a whole leaf from a leaflet?',
      opts: ['A whole leaf has a bud at its base', 'A leaflet is always darker', 'A leaflet is always bigger'], right: 0,
      why: 'Every leaf, simple or compound, has a bud at its base on the twig. A leaflet never has one.' },
    { id: 'larch', q: 'Which of these conifers loses its needles in autumn?',
      opts: ['Larch', 'Scots pine', 'Norway spruce'], right: 0,
      why: 'Larch needles turn golden yellow and fall in autumn. Most conifers keep theirs all year.' },
    { id: 'conifer', q: 'A tree with needles or scales is probably a\u2026',
      opts: ['Conifer', 'Broadleaf', 'Fern'], right: 0,
      why: 'Needles or scales on a tree usually mean it is a conifer, like a pine, spruce or larch.' },
    { id: 'pinnate', q: 'What shape is a pinnate leaf?',
      opts: ['Like a feather', 'Like a spread-out hand', 'Round like a coin'], right: 0,
      why: 'A pinnate leaf is feather-shaped, with its leaflets in pairs along the middle, like rowan, ash and elder.' },
    { id: 'palmate', q: 'Which tree\u2019s leaflets spread out like the fingers of a hand?',
      opts: ['Horse chestnut', 'Ash', 'Rowan'], right: 0,
      why: 'A horse chestnut leaf is palmate: five to seven leaflets spread out from the top of its stalk.' },
    { id: 'pairs', q: 'How do Scots pine needles grow?',
      opts: ['In pairs', 'In fives', 'One by one'], right: 0,
      why: 'Scots pine needles grow in pairs, on short side shoots.' },
    { id: 'threes', q: 'How do juniper needles grow?',
      opts: ['In threes', 'In pairs', 'In long rows of ten'], right: 0,
      why: 'Juniper needles grow in threes around the twig.' },
    { id: 'holly', q: 'Which holly leaves are most likely to be smooth, with no prickles?',
      opts: ['High up on older trees', 'On young plants', 'Near the ground on young plants'], right: 0,
      why: 'Young holly plants have prickly leaves, but leaves on older trees and high up are more likely to be smooth.' }
  ];
  GG.LEAF_TYPE_FACTS = [
    'Most broadleaved trees have one of two kinds of leaf: simple or compound.',
    'A simple leaf is one whole blade. Its edge can be toothed or even deeply lobed, but it is never split right to the middle vein.',
    'A compound leaf is split into smaller leaflets, all on one leaf stalk.',
    'Every leaf, simple or compound, has a bud at its base on the twig. A leaflet never has one.',
    'Pinnate leaves are feather-shaped, with leaflets in pairs along the middle, like rowan, ash and elder.',
    'Palmate leaves are shaped like a hand with its fingers spread, like the leaves of a horse chestnut.',
    'A sycamore leaf is shaped like a hand with five lobes, but it is one whole blade, so it is a simple leaf.',
    'A tree with needles or scales is probably a conifer. Pines, spruces, firs, cedars and larches have needles.',
    'Most conifers keep their needles all year. The European larch is different: its needles turn golden yellow and fall in autumn.',
    'Scots pine needles grow in pairs, and juniper needles grow in threes around the twig.',
    'Young holly plants have prickly leaves, but leaves on older trees and high up are more likely to be smooth.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('leaftypes', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffd84a', TWIG = '#7a5a3a', LEAF = '#5aa040', DARK = '#3a7a2a';
  /* the board on the right: where each kind's little picture sits */
  var BX = 300, ROW = { simple: 104, compound: 184, needle: 262 };
  var WORD = { simple: 'one blade', compound: 'leaflets', needle: 'needles' };

  /* one leaf blade from its base at x, y, pointing along angle a */
  function blade(c, x, y, len, wid, a, col) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col; c.beginPath(); c.moveTo(0, 0);
    c.bezierCurveTo(len * 0.25, -wid, len * 0.75, -wid * 0.9, len, 0);
    c.bezierCurveTo(len * 0.75, wid * 0.9, len * 0.25, wid, 0, 0); c.fill();
    nib(c, 'rgba(30,60,20,0.45)', 1.5); sline(c, 0, 0, len * 0.92, 0);
    c.restore();
  }
  /* a pinnate leaf: a stalk with pairs of leaflets and one at the end */
  function pinnate(c, x, y, len, a, pairs, ll, lw, col) {
    var ca = Math.cos(a), sa = Math.sin(a), i;
    nib(c, '#6a8a3a', 3); c.lineCap = 'round'; sline(c, x, y, x + ca * len, y + sa * len);
    for (i = 0; i < pairs; i++) {
      var f = 0.3 + 0.62 * i / Math.max(1, pairs - 1), px = x + ca * len * f, py = y + sa * len * f;
      blade(c, px, py, ll, lw, a - 1.05, col); blade(c, px, py, ll, lw, a + 1.05, col);
    }
    blade(c, x + ca * len, y + sa * len, ll * 1.05, lw, a, col);
  }
  /* a needle from x, y along angle a */
  function needle(c, x, y, len, a, col, w) {
    nib(c, col, w || 2.5); c.lineCap = 'round'; sline(c, x, y, x + Math.cos(a) * len, y + Math.sin(a) * len);
  }
  /* a bud on a twig */
  function bud(c, x, y, col) { c.fillStyle = col || '#8a5a2a'; ell(c, x, y, 5, 7); }

  /* ---------- the twelve leaves, on the left, each moving a little with t ---------- */
  var PX = 104, PY = 186;
  var PICS = {
    oak: function (c, t) {
      var sw = Math.sin(t * 1.6) * 0.04;
      c.save(); c.translate(PX, PY + 70); c.rotate(-Math.PI / 2 + sw);
      c.fillStyle = LEAF;
      ell(c, 70, 0, 72, 26);
      for (var i = 0; i < 5; i++) { var x = 24 + i * 26, r = 18 - i * 1.5; circ(c, x, -24 - (i % 2) * 2, r); circ(c, x + 12, 24 + (i % 2) * 2, r); }
      circ(c, 140, 0, 16);
      nib(c, 'rgba(30,60,20,0.45)', 2); sline(c, -6, 0, 150, 0);
      c.restore();
    },
    sycamore: function (c, t) {
      var sw = Math.sin(t * 1.6) * 0.05;
      c.save(); c.translate(PX, PY + 20); c.rotate(sw);
      nib(c, '#c84a3a', 4); c.lineCap = 'round'; sline(c, 0, 0, 0, 74);
      for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * 0.62; blade(c, 0, 0, i === 2 ? 96 : (i % 4 ? 82 : 60), i === 2 ? 30 : 26, a, LEAF); }
      c.fillStyle = LEAF; circ(c, 0, -14, 30);
      c.restore();
    },
    holly: function (c, t) {
      var sw = Math.sin(t * 1.6) * 0.05, pts = [], i;
      c.save(); c.translate(PX, PY + 76); c.rotate(-Math.PI / 2 + sw);
      for (i = 0; i <= 8; i++) { var f = i / 8, x = f * 150, w = Math.sin(f * Math.PI) * 38 + 6; pts.push(x, -(w + (i % 2 ? 10 : 0))); }
      for (i = 8; i >= 0; i--) { var g = i / 8, x2 = g * 150, w2 = Math.sin(g * Math.PI) * 38 + 6; pts.push(x2, w2 + (i % 2 ? 10 : 0)); }
      c.fillStyle = '#2a6a3a'; poly(c, pts);
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, 60, -14, 30, 7);
      nib(c, 'rgba(200,230,180,0.6)', 2); sline(c, 0, 0, 146, 0);
      c.restore();
    },
    beech: function (c, t) {
      var sw = Math.sin(t * 1.6) * 0.05, i, pts = [];
      c.save(); c.translate(PX, PY + 70); c.rotate(-Math.PI / 2 + sw);
      for (i = 0; i <= 20; i++) { var f = i / 20, w = Math.sin(f * Math.PI) * 44 * (1 - f * 0.3) + Math.sin(f * 40) * 3; pts.push(f * 150, -w); }
      for (i = 20; i >= 0; i--) { var g = i / 20, w2 = Math.sin(g * Math.PI) * 44 * (1 - g * 0.3) + Math.sin(g * 40) * 3; pts.push(g * 150, w2); }
      c.fillStyle = '#6ab84a'; poly(c, pts);
      nib(c, 'rgba(30,60,20,0.45)', 1.5); sline(c, 0, 0, 146, 0);
      for (i = 1; i < 7; i++) { sline(c, i * 20, 0, i * 20 + 18, -30 + i * 2); sline(c, i * 20, 0, i * 20 + 18, 30 - i * 2); }
      c.restore();
    },
    ash: function (c, t) {
      pinnate(c, PX, PY + 80, 160, -Math.PI / 2 + Math.sin(t * 1.6) * 0.04, 4, 46, 12, LEAF);
      bud(c, PX, PY + 84, '#1a1a1a');
    },
    rowan: function (c, t) {
      pinnate(c, PX, PY + 84, 166, -Math.PI / 2 + Math.sin(t * 1.6) * 0.04, 6, 38, 9, '#4a9a3a');
    },
    chestnut: function (c, t) {
      var sw = Math.sin(t * 1.6) * 0.04;
      c.save(); c.translate(PX, PY + 20); c.rotate(sw);
      nib(c, '#6a8a3a', 4); c.lineCap = 'round'; sline(c, 0, 0, 0, 76);
      for (var i = 0; i < 7; i++) { var a = -Math.PI / 2 + (i - 3) * 0.5, s = 1 - Math.abs(i - 3) * 0.15; nib(c, '#6a8a3a', 2); sline(c, 0, 0, Math.cos(a) * 12, Math.sin(a) * 12); blade(c, Math.cos(a) * 12, Math.sin(a) * 12, 92 * s, 15 * s, a, LEAF); }
      c.restore();
    },
    elder: function (c, t) {
      pinnate(c, PX, PY + 80, 140, -Math.PI / 2 + Math.sin(t * 1.6) * 0.04, 2, 56, 18, '#5a9a3a');
    },
    pine: function (c, t) {
      var i, sw = Math.sin(t * 1.6) * 3;
      nib(c, TWIG, 7); c.lineCap = 'round'; sline(c, PX - 6, PY + 90, PX + 6, PY - 90);
      for (i = 0; i < 6; i++) {
        var y = PY + 70 - i * 26, x = PX - 4 + i * 1.7, s = i % 2 ? 1 : -1;
        needle(c, x, y, 70, -Math.PI / 2 + s * 0.9 + sw * 0.01, '#4a8a7a', 3); needle(c, x, y, 70, -Math.PI / 2 + s * 0.6 + sw * 0.01, '#4a8a7a', 3);
      }
    },
    spruce: function (c, t) {
      var i;
      nib(c, TWIG, 6); c.lineCap = 'round'; sline(c, PX, PY + 90, PX, PY - 90);
      for (i = 0; i < 26; i++) { var y = PY + 84 - i * 7, s = i % 2 ? 1 : -1; needle(c, PX, y, 26, -Math.PI / 2 + s * 1.1, '#2a6a3a', 2.5); }
      c.fillStyle = '#7a4a2a'; ell(c, PX + 52, PY + 30 + Math.sin(t * 1.4) * 4, 13, 38);
    },
    larch: function (c, t) {
      var i, j, f = clamp((Math.sin(t * 0.9) + 1) / 2, 0, 1);
      var col = 'rgb(' + Math.round(120 + 110 * f) + ',' + Math.round(190 - 10 * f) + ',' + Math.round(80 - 40 * f) + ')';
      nib(c, TWIG, 6); c.lineCap = 'round'; sline(c, PX - 50, PY + 70, PX + 60, PY - 60);
      for (i = 0; i < 4; i++) {
        var x = PX - 30 + i * 28, y = PY + 46 - i * 32;
        c.fillStyle = '#6a4a2a'; circ(c, x, y, 5);
        for (j = 0; j < 9; j++) needle(c, x, y, 24, -Math.PI / 2 + (j - 4) * 0.28, col, 2);
      }
    },
    juniper: function (c, t) {
      var i, j;
      nib(c, TWIG, 6); c.lineCap = 'round'; sline(c, PX, PY + 90, PX, PY - 90);
      for (i = 0; i < 6; i++) {
        var y = PY + 70 - i * 30;
        for (j = 0; j < 3; j++) { var a = -Math.PI / 2 + (j - 1) * 0.9 + Math.sin(t * 1.4) * 0.02; needle(c, PX, y, 30, a, '#5a8a8a', 3); c.fillStyle = '#e8eef0'; circ(c, PX + Math.cos(a) * 30, y + Math.sin(a) * 30, 1.6); }
      }
      c.fillStyle = '#4a3a7a'; circ(c, PX + 34, PY - 70, 7); circ(c, PX - 30, PY + 10, 7);
    }
  };

  /* the board on the right: the three kinds side by side, the right one
     growing and lighting up once she answers */
  function board(c, C, t, play, e) {
    var lit = play ? C.k : null;
    function row(k, draw) {
      var y = ROW[k], on = lit === k, s = 1 + (on ? 0.12 * e : 0);
      c.save(); c.globalAlpha = lit && !on ? 1 - 0.55 * e : 1;
      if (on && e > 0) { c.fillStyle = 'rgba(255,216,74,' + (0.35 * e) + ')'; GG.dr.qbox(c, BX - 94, y - 36, 174, 72, 14); c.fill(); }
      c.translate(BX - 46, y); c.scale(s, s);
      draw(on);
      c.restore();
      if (on && e > 0) {
        c.save(); c.globalAlpha = e; cfont(c, '900 15px Nunito, sans-serif'); c.fillStyle = '#3a2a00'; c.fillText(WORD[k], BX + 44, y, 72); c.restore();
      }
    }
    row('simple', function (on) {
      nib(c, TWIG, 4); c.lineCap = 'round'; sline(c, -40, 22, -40, -22);
      blade(c, -40, 0, 66, 18, -0.1, LEAF);
      bud(c, -40, 2, on ? '#e8a020' : '#8a5a2a');
      if (on) { nib(c, GLOW, 2.5); c.beginPath(); c.arc(-40, 2, 11, 0, TAU); c.stroke(); }
    });
    row('compound', function (on) {
      nib(c, TWIG, 4); c.lineCap = 'round'; sline(c, -40, 26, -40, -26);
      pinnate(c, -40, 0, 70, 0, 3, 20, 7, LEAF);
      bud(c, -40, 2, on ? '#e8a020' : '#8a5a2a');
      if (on) {
        nib(c, GLOW, 2.5); c.beginPath(); c.arc(-40, 2, 11, 0, TAU); c.stroke();
        var n = Math.min(7, Math.floor(clamp(t - 0.6, 0, 3) * 3)), i;
        c.fillStyle = '#e86a20';
        for (i = 0; i < n; i++) { var f = i < 6 ? 0.3 + 0.62 * Math.floor(i / 2) / 2 : 1, side = i < 6 ? (i % 2 ? 1 : -1) : 0; circ(c, -40 + 70 * f + (i < 6 ? 9 : 20), side * 16, 3.5); }
      }
    });
    row('needle', function (on) {
      nib(c, TWIG, 4); c.lineCap = 'round'; sline(c, -46, 4, 40, -4);
      for (var i = 0; i < 10; i++) { var x = -42 + i * 9, s = i % 2 ? 1 : -1; needle(c, x, 0, 20, s * 1.1 - 0.15, on ? '#2a8a5a' : '#3a6a4a', 2.2); }
    });
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#2e3a24'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8d4b8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#f4f2e4'); g.addColorStop(1, '#e6e2cc');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    /* the paper the leaf lies on, and the board */
    rect(c, '#fffdf4', 24, 54, 164, 266); rect(c, '#dcd6bc', 204, 62, 178, 244);
    PICS[C.id](c, play ? t : 0.8);
    board(c, C, play ? t : 0.8, play, e);
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, kindOf(C.k).name.toLowerCase(), 210, 314);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: each kind's own little picture */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#f4f2e4'; c.fillRect(x - 16, y - 16, 32, 32);
    if (id === 'simple') blade(c, x - 12, y + 6, 28, 9, -0.5, LEAF);
    else if (id === 'compound') pinnate(c, x - 12, y + 10, 26, -0.7, 2, 10, 3.5, LEAF);
    else { nib(c, TWIG, 2); sline(c, x - 12, y + 10, x + 12, y - 10); for (var i = 0; i < 5; i++) { needle(c, x - 9 + i * 5, y + 7 - i * 4, 9, -1.9, '#2a6a3a', 1.6); needle(c, x - 9 + i * 5, y + 7 - i * 4, 9, 0.3, '#2a6a3a', 1.6); } }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which kind of leaf?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var LK = GG.LeafTypes = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 134, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['SORT', 'leaf sorting board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort each tree\u2019s leaves' : 'Tap to look at today\u2019s leaf cards';
    },

    /* ---------- in the world ---------- */
    /* a leaf sorting board on a stand, with a leaf, a sprig of leaflets
       and a tuft of needles pinned to it. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#c8b48a'; c.fillRect(-16, -38, 32, 26);
        c.fillStyle = '#5aa040'; c.beginPath(); c.ellipse(-9, -25, 4, 8, 0.2, 0, Math.PI * 2); c.fill();
        GG.dr.nib(c, '#5a8a3a', 1.2); c.beginPath(); c.moveTo(1, -16); c.lineTo(1, -34); c.stroke();
        c.fillStyle = '#5aa040';
        for (var i = 0; i < 3; i++) { c.beginPath(); c.ellipse(-2, -19 - i * 6, 3, 1.6, -0.5, 0, Math.PI * 2); c.ellipse(4, -19 - i * 6, 3, 1.6, 0.5, 0, Math.PI * 2); c.fill(); }
        GG.dr.nib(c, '#2a6a3a', 1);
        for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(11, -16 - i * 4); c.lineTo(8, -20 - i * 4); c.moveTo(11, -16 - i * 4); c.lineTo(14, -20 - i * 4); c.stroke(); }
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'lk-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(LK, {
    key: 'leaftypes', pre: 'lk', per: PER_DAY, order: order, qs: QS, facts: GG.LEAF_TYPE_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'A simple leaf is one whole blade. A compound leaf is split into smaller leaflets on one stalk. Conifers have needles. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a simple leaf, a compound leaf or needles?';
    },
    run: 'Watch the board\u2026', more: 'And a question about leaves:',
    at: 'the leaf sorting board'
  });
  GG.tableBase(LK, { key: 'leaftypes', pre: 'lk', hint: 'Near here there is a leaf sorting board. Is each tree\u2019s leaf simple, compound or needles?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
