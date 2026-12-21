/* Guin's Garden - v1.139: New plants from old.

   A table with a long, low box of soil with a glass side, so you can see
   under the ground. Each day three new plants come up, one at a time, each
   started a different way: a sunflower or a broad bean from a seed, a
   strawberry or a spider plant from a runner, a daffodil or a garlic from
   a bulb, or a potato plant from a tuber. She says how the new plant
   started, then watches it grow, above and below the ground.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Asexual reproduction in plants":
     plants reproduce to make new plants, or offspring, in different ways;
     plants can reproduce asexually, which means a single parent plant can
     reproduce on its own; plants produced asexually are identical to their
     parent plant, clones; bulbs, runners and tubers are examples of
     asexual reproduction, and seeds are not; bulbs and tubers are found
     under the ground beneath the plant; runners are long, horizontal stems
     that can take root and grow new plants; before flowers can make seeds
     they must be pollinated, then fertilisation, seed formation and
     dispersal follow; a common misconception is that the only way for
     plants to reproduce is by making seeds; garlic bulbs, a spider plant
     and a strawberry plant with runners are suggested to look at.
   - Oak, KS2 science, "Plants from cuttings": some plants reproduce when
     part of a single plant is used to make a new plant; cuttings produce
     clones of the parent plant; herbs such as mint, rosemary and basil.
   - Royal Horticultural Society, "How to grow strawberries": strawberries
     can be propagated from runners, plantlets produced on long stems,
     pegged down into compost to root, then cut from the parent plant.
   - RHS, "Spider plants" growing guide: numerous plantlets hang on long,
     thin stems, like dangling spiders, and can be potted up once they have
     their own roots.
   - RHS, "How to grow daffodils": daffodils are spring bulbs, planted in
     early autumn, and they naturally produce new bulbs, so the clumps
     expand slowly over time.
   - RHS, "How to grow potatoes": potatoes are grown from seed potatoes,
     which are small tubers, usually planted in spring, and can be left to
     sprout short shoots before planting (chitting).
   - RHS, "How to grow sunflowers" (for families) and "How to grow broad
     beans": sunflower and broad bean seeds are sown in the soil.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.newplants = { days, right (days with all three right),
   best, day, got (that day's answers: plant id -> 'seed', 'runner',
   'bulb' or 'tuber'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the family photos */
  var WAIT = 2025;
  var CW = 600, CH = 400, GROUND = 250;
  var PER_DAY = 3;

  var WAYS = [
    { id: 'seed', name: 'A seed' },
    { id: 'runner', name: 'A runner' },
    { id: 'bulb', name: 'A bulb' },
    { id: 'tuber', name: 'A tuber' }
  ];
  var PLANTS = [
    { id: 'sunflower', name: 'Sunflower', way: 'seed',
      ask: 'A new sunflower is pushing up from something small and stripy in the soil. How did it start?',
      says: 'A seed! Sunflower seeds are sown in the soil, and each one grows into a new plant.' },
    { id: 'bean', name: 'Broad bean', way: 'seed',
      ask: 'A new broad bean plant is pushing up from something big and flat in the soil. How did it start?',
      says: 'A seed! A broad bean is a big seed, sown in the soil, and it grows into a new bean plant.' },
    { id: 'strawberry', name: 'Strawberry', way: 'runner',
      ask: 'A new strawberry plant, joined to its parent by a long stem along the ground. How did it start?',
      says: 'A runner! A strawberry plant sends out long stems with little plants on them, which take root and grow.' },
    { id: 'spider', name: 'Spider plant', way: 'runner',
      ask: 'Little new spider plants hang from their parent on long, thin stems. How do they start?',
      says: 'A runner! A spider plant grows plantlets on long stems. Each one can grow its own roots and become a new plant.' },
    { id: 'daffodil', name: 'Daffodil', way: 'bulb',
      ask: 'A daffodil comes up in spring, from something round under the ground. How did it start?',
      says: 'A bulb! Daffodil bulbs are planted in autumn, and over time they make new bulbs of their own.' },
    { id: 'garlic', name: 'Garlic', way: 'bulb',
      ask: 'A garlic plant, with something round and white under the ground. How did it start?',
      says: 'A bulb! Garlic grows from a bulb under the ground, beneath the plant.' },
    { id: 'potato', name: 'Potato', way: 'tuber',
      ask: 'A potato plant is coming up from an old potato under the ground. How did it start?',
      says: 'A tuber! A potato is a tuber. Small ones, called seed potatoes, are planted in spring, and they grow new plants.' }
  ];
  /* the plant grows for this long, then it holds */
  var RUN = 3.4, HOLD = 2.4;

  var QS = [
    { id: 'asexual', q: 'What does it mean when a plant reproduces asexually?',
      opts: ['A single parent plant makes new plants on its own', 'Two parent plants make seeds together', 'The plant needs a bee to carry its pollen'], right: 0,
      why: 'Asexual reproduction needs just one parent plant.' },
    { id: 'clone', q: 'What are clones?',
      opts: ['New plants that are identical to their parent', 'New plants that look nothing like their parent', 'Seeds that are blown away by the wind'], right: 0,
      why: 'Plants made asexually, from bulbs, runners, tubers or cuttings, are clones: identical to their parent.' },
    { id: 'under', q: 'Where are bulbs and tubers found?',
      opts: ['Under the ground, beneath the plant', 'At the very top of the flowers', 'Hanging on long stems in the air'], right: 0,
      why: 'Bulbs and tubers are found under the ground, beneath the plant.' },
    { id: 'runner', q: 'What is a runner?',
      opts: ['A long stem that can take root and grow a new plant', 'A seed that rolls a long way from its plant', 'A root that grows straight down into the soil'], right: 0,
      why: 'Runners are long, horizontal stems that can take root and grow new plants.' },
    { id: 'notasex', q: 'Which of these is not asexual reproduction?',
      opts: ['Seeds', 'Bulbs', 'Runners'], right: 0,
      why: 'Seeds come from flowers, after pollination. Bulbs, runners and tubers are asexual.' },
    { id: 'cutting', q: 'What is a cutting?',
      opts: ['A small piece cut from a plant, which grows into a new plant', 'A seed that has been cut in half', 'A plant that has stopped growing for winter'], right: 0,
      why: 'A cutting is part of one plant, used to make a new plant. Herbs such as mint, rosemary and basil can be grown from cuttings.' },
    { id: 'pollin', q: 'What must happen before a flower can make seeds?',
      opts: ['It must be pollinated', 'It must lose all of its leaves', 'It must grow a runner'], right: 0,
      why: 'Before flowers can make seeds, they must be pollinated.' },
    { id: 'only', q: 'Is making seeds the only way plants can reproduce?',
      opts: ['No, there are other ways too', 'Yes, every new plant grows from a seed', 'Yes, but only for trees'], right: 0,
      why: 'Many plants make seeds, but plants can also reproduce from bulbs, runners, tubers and cuttings.' }
  ];

  GG.NEWPLANT_FACTS = [
    'Plants reproduce, making new plants, in different ways.',
    'Many plants make seeds, after their flowers are pollinated. Sunflowers and broad beans are grown from seeds sown in the soil.',
    'Some plants can also reproduce asexually: a single parent plant makes new plants on its own, and they are clones, identical to their parent.',
    'Runners are long stems that can take root and grow new plants. Strawberries and spider plants make them.',
    'Bulbs and tubers are found under the ground, beneath the plant. Daffodils and garlic grow from bulbs, and potatoes are tubers.',
    'Daffodils make new bulbs of their own, so a clump of daffodils slowly grows bigger.',
    'A cutting, a small piece cut from a plant, can grow into a new plant too. Herbs such as mint, rosemary and basil can be grown from cuttings.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function plantOf(id) { for (var i = 0; i < PLANTS.length; i++) if (PLANTS[i].id === id) return PLANTS[i]; return null; }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return WAYS[0]; }
  /* today's three: three different ways */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('newplants-order', PLANTS.length) : PLANTS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = PLANTS[o[i]];
      if (!out.some(function (U) { return U.way === P.way; })) out.push(P);
    }
    return out;
  }

  /* a stem from (x, y0) up by h, with a few leaves; g from 0 to 1 */
  function stem(c, x, y0, h, g, col) {
    if (g <= 0) return;
    var top = y0 - h * g;
    c.strokeStyle = col || '#4a8a30'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, top); c.stroke();
    c.fillStyle = '#5aa040';
    for (var i = 1; i <= 3; i++) { var ly = y0 - h * g * i / 4; if (g > i / 4) { ell(c, x - 14, ly, 14, 6, -0.5); ell(c, x + 14, ly - 6, 14, 6, 0.5); } }
    return top;
  }
  function roots(c, x, y, g, n) {
    if (g <= 0) return;
    c.strokeStyle = '#e8dcc0'; c.lineWidth = 2;
    for (var i = 0; i < (n || 5); i++) { var a = Math.PI / 2 + (i - 2) * 0.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * 14 * g, y + 10 * g, x + Math.cos(a) * 28 * g, y + Math.sin(a) * 34 * g); c.stroke(); }
  }
  function flower(c, x, y, r, petal, mid) {
    c.fillStyle = petal; for (var i = 0; i < 10; i++) { var a = i * TAU / 10; ell(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.55, r * 0.3, a); }
    c.fillStyle = mid; ell(c, x, y, r * 0.6, r * 0.6);
  }
  function qmark(c, x, y) { c.fillStyle = '#c89020'; c.font = '800 44px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', x, y); }

  /* each plant at time f (0 before it grows, 1 at the end) */
  function scene(c, id, f, play) {
    var g = play ? f : 0, i, x = 300;
    /* the box: sky above, soil below, seen through the glass */
    c.fillStyle = '#d8eef8'; c.fillRect(0, 0, CW, GROUND);
    c.fillStyle = '#7a5434'; c.fillRect(0, GROUND, CW, CH - GROUND);
    c.fillStyle = 'rgba(255,255,255,0.08)'; for (i = 0; i < 8; i++) c.fillRect(i * 80, GROUND, 30, CH - GROUND);
    c.fillStyle = '#5a3c22'; for (i = 0; i < 40; i++) ell(c, (i * 97) % 600, GROUND + 14 + (i * 53) % 130, 3, 2);
    if (id === 'sunflower' || id === 'bean') {
      var sy = GROUND + 50;
      if (!play) { qmark(c, x, GROUND - 40); return; }
      /* the seed, then its root and shoot */
      if (id === 'sunflower') { c.fillStyle = '#3a3a3a'; ell(c, x, sy, 9, 16, 0.3); c.fillStyle = '#e8e0d0'; for (i = 0; i < 3; i++) c.fillRect(x - 6 + i * 5, sy - 12, 1.5, 22); }
      else { c.fillStyle = '#c8d8a0'; ell(c, x, sy, 18, 13); c.fillStyle = '#5a4a3a'; ell(c, x - 6, sy - 2, 5, 3); }
      roots(c, x, sy + 8, ease(g / 0.4));
      var top = stem(c, x, sy - 8, id === 'sunflower' ? 180 : 150, ease((g - 0.2) / 0.8));
      if (top && g > 0.75 && id === 'sunflower') flower(c, x, top, 26 * ease((g - 0.75) / 0.25), '#f0c020', '#6a4a20');
      if (top && g > 0.8 && id === 'bean') { c.fillStyle = '#ffffff'; ell(c, x + 10, top + 20, 7, 5); c.fillStyle = '#2a2a2a'; ell(c, x + 13, top + 20, 2.5, 2.5); }
    } else if (id === 'strawberry' || id === 'spider') {
      /* the parent on the left, a long stem out to a new little plant */
      var px = 140, k = play ? ease(g / 0.6) : 0, nx = px + 300 * k;
      if (id === 'strawberry') {
        c.fillStyle = '#4a9a3a'; for (i = 0; i < 5; i++) ell(c, px - 30 + i * 15, GROUND - 22 - (i % 2) * 10, 16, 11);
        c.fillStyle = '#e03a3a'; ell(c, px + 30, GROUND - 6, 8, 10); c.fillStyle = '#ffffff'; ell(c, px - 20, GROUND - 40, 6, 6);
        roots(c, px, GROUND + 4, 1, 6);
        c.strokeStyle = '#6a9a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(px + 20, GROUND - 6); c.lineTo(nx, GROUND - 4); c.stroke();
        if (!play) qmark(c, 400, GROUND - 40);
        if (play && k > 0.6) { var b = ease((g - 0.55) / 0.45); c.fillStyle = '#4a9a3a'; for (i = 0; i < 3; i++) ell(c, nx - 10 + i * 10, GROUND - 8 - 12 * b - (i % 2) * 6, 10 * b + 2, 7 * b + 2); roots(c, nx, GROUND, b, 4); }
      } else {
        /* a pot on a shelf, with plantlets hanging down */
        c.fillStyle = '#c0603a'; c.beginPath(); c.moveTo(px - 40, 120); c.lineTo(px + 40, 120); c.lineTo(px + 30, 180); c.lineTo(px - 30, 180); c.closePath(); c.fill();
        c.fillStyle = '#8a6440'; c.fillRect(0, 180, 300, 10);
        c.strokeStyle = '#5aa040'; c.lineWidth = 4; for (i = 0; i < 9; i++) { var a = -Math.PI / 2 + (i - 4) * 0.3; c.beginPath(); c.moveTo(px, 118); c.quadraticCurveTo(px + Math.cos(a) * 30, 100, px + Math.cos(a) * 60, 118 + Math.sin(a) * 50); c.stroke(); }
        c.strokeStyle = '#d8e8a0'; c.lineWidth = 2; c.beginPath(); c.moveTo(px + 30, 120); c.quadraticCurveTo(px + 120, 60 + 0 * k, nx * 0.6 + 120, 150 + 60 * k); c.stroke();
        var hx = nx * 0.6 + 120, hy = 150 + 60 * k;
        c.strokeStyle = '#5aa040'; c.lineWidth = 3; for (i = 0; i < 6; i++) { var a2 = -Math.PI / 2 + (i - 2.5) * 0.45; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + Math.cos(a2) * 22, hy + Math.sin(a2) * 18); c.stroke(); }
        if (!play) qmark(c, 420, 110);
        if (play && g > 0.6) { var rg = ease((g - 0.6) / 0.4); c.strokeStyle = '#f0e8d0'; c.lineWidth = 2; for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(hx, hy + 2); c.lineTo(hx - 8 + i * 5, hy + 4 + 22 * rg); c.stroke(); } }
      }
    } else if (id === 'daffodil' || id === 'garlic') {
      var by = GROUND + 70, bg = play ? 1 : 0;
      if (!play) qmark(c, x, by);
      if (play) {
        c.fillStyle = id === 'daffodil' ? '#b88a5a' : '#f4f0e8';
        c.beginPath(); c.moveTo(x, by - 30); c.quadraticCurveTo(x + 30, by - 4, x + 22, by + 16); c.quadraticCurveTo(x, by + 24, x - 22, by + 16); c.quadraticCurveTo(x - 30, by - 4, x, by - 30); c.fill();
        if (id === 'garlic') { c.strokeStyle = 'rgba(160,140,120,0.6)'; c.lineWidth = 1.5; for (i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x + i * 10, by - 18); c.quadraticCurveTo(x + i * 16, by, x + i * 9, by + 18); c.stroke(); } }
        roots(c, x, by + 20, ease(g / 0.3), 6);
        var top2 = stem(c, x, by - 30, id === 'daffodil' ? 180 : 150, ease((g - 0.1) / 0.8), id === 'daffodil' ? '#4a8a30' : '#6a9a50');
        if (top2 && id === 'daffodil' && g > 0.75) { var fg = ease((g - 0.75) / 0.25); flower(c, x, top2, 20 * fg, '#f8e060', '#f0a020'); c.fillStyle = '#f0a020'; ell(c, x, top2, 9 * fg, 9 * fg); }
        if (id === 'daffodil' && g > 0.85) { var ng = ease((g - 0.85) / 0.15); c.fillStyle = '#b88a5a'; ell(c, x + 40, by + 10, 12 * ng, 16 * ng); }
      }
    } else if (id === 'potato') {
      var ty = GROUND + 70;
      if (!play) { qmark(c, x, ty); return; }
      c.fillStyle = '#c8a070'; ell(c, x, ty, 34, 24); c.fillStyle = '#8a6a40'; ell(c, x - 12, ty - 6, 3, 3); ell(c, x + 14, ty + 4, 3, 3);
      c.fillStyle = '#d8c0e0'; ell(c, x, ty - 26, 5, 8);
      roots(c, x, ty + 18, ease(g / 0.3), 6);
      stem(c, x, ty - 24, 190, ease((g - 0.1) / 0.8), '#4a7a30');
      if (g > 0.6) { var tg = ease((g - 0.6) / 0.4); c.fillStyle = '#d8b880'; [[-70, 20], [60, 30], [-30, 50], [90, -5]].forEach(function (p) { ell(c, x + p[0], ty + p[1], 16 * tg, 11 * tg); }); }
    }
  }

  /* ------------------------------------------------------------------ */
  var NP = GG.NewPlants = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, newplants: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PLANTS: PLANTS, WAYS: WAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 66, -300, -1180, 4, true, 2); },
    labelOf: function () { return ['GROW', 'growing box']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the growing box' : 'Tap to look at today\u2019s growing box';
    },

    /* ---------- in the world ---------- */
    /* a table with a long box of soil with a glass side and two shoots, painted once */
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
        c.fillStyle = '#7a5434'; c.fillRect(-19, -22, 38, 8);
        c.fillStyle = 'rgba(200,230,255,0.35)'; c.fillRect(-19, -22, 38, 8);
        c.fillStyle = '#c8a070'; ell(c, -8, -17, 3, 2); ell(c, 9, -16, 2.6, 2);
        c.strokeStyle = '#4a8a30'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-8, -22); c.lineTo(-8, -30); c.moveTo(9, -22); c.lineTo(9, -33); c.stroke();
        c.fillStyle = '#f0c020'; ell(c, 9, -34, 2.6, 2.6); c.fillStyle = '#5aa040'; ell(c, -11, -28, 2.6, 1.2, -0.5); ell(c, -5, -30, 2.6, 1.2, 0.5);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('np-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextPlant() : null), t = -1;
      if (!P && v.last) P = plantOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, P.id, f, t >= 0); c.restore();
      c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(8, GROUND + 6, 120, 24);
      c.fillStyle = '#3a3a28'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('under the ground', 68, GROUND + 18, 112);
      if (t >= RUN) {
        var ok = G[P.id] === P.way;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(400, 44, 190, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(wayOf(P.way).name + (ok ? '  \u2713' : '  \u2717'), 495, 61, 180);
      }
      /* the three plants along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.way; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(NP, {
    key: 'newplants', pre: 'np', per: PER_DAY, order: order, qs: QS, facts: GG.NEWPLANT_FACTS, next: 'nextPlant',
    right: function (P) { return P.way; },
    choices: function () { return WAYS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'Not every new plant grows from a seed. Some grow from a part of their parent plant. ' : '') +
        'Plant ' + n + ' of 3: ' + P.ask;
    },
    run: 'Watch it grow\u2026', more: 'And a question about new plants:',
    rest: 'Those were today\u2019s three plants. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three plants for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the growing box: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(NP, { key: 'newplants', pre: 'np', hint: 'Near here there is a growing box. Did each new plant start from a seed, a runner, a bulb or a tuber?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
