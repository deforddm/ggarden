/* Guin's Garden - v1.130: Helping or harming?

   A noticeboard with two trays under it: helps nature and harms nature.
   Each day three cards come up, one at a time, with at least one of each:
   planting trees where a forest used to be, putting up a bat box, digging
   a pond, sowing a wildflower meadow or picking up rubbish; cutting down a
   forest, smoke from a car's exhaust, harmful gases from a factory
   chimney, a plastic bag used once and thrown away, or rubbish left lying
   on the ground. She says which tray each card belongs in, and it slides
   down into the right one.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Changing environments: waste
     creation and pollution": environments can change in a negative way
     because of the actions of humans; the cars we drive and the products
     we use can contribute to pollution; pollution is the introduction of
     harmful materials into the environment; throwing away objects after
     they have been used once, releasing harmful gases into the air and
     single-use plastic shopping bags have a negative impact; individuals
     can change the way they live to reduce waste and pollution; industry
     can use alternative fuels to gas and coal, like solar and wind power.
   - Oak, "Changing environments: nature reserves": a positive impact is
     when people's actions help other living things and their environment;
     planting trees, creating green spaces in towns and picking up rubbish
     have a positive impact; nature reserves are areas of natural land or
     water set aside for the protection of living things; town plans can
     include bat boxes and wildflower meadows; bats use boxes to roost in,
     dragonflies use ponds to feed and breed in, birds find shelter and
     food in trees and hedges, flowering plants grow in meadows.
   - Oak, "Changing environments: reforestation and recycling":
     reforestation is when forests are re-grown where there used to be
     trees; recycling is collecting and sorting rubbish so it can be made
     into something new; recycling and reusing keep rubbish out of
     landfill; to reuse is to use something again; misconception: that all
     human impacts on the environment are negative.
   - Oak, the same unit: deforestation is clearing land of trees for
     another use; animals lose sources of food and shelter, and the plants
     and animals that lived there lose their habitat.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.nature = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'help' or 'harm'),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the measuring table */
  var WAIT = 1755;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var TRAYS = [
    { id: 'help', name: 'Helps nature', x: 160, col: '#4a9a3a' },
    { id: 'harm', name: 'Harms nature', x: 440, col: '#b0583a' }
  ];
  var CARDS = [
    { id: 'trees', name: 'Planting trees', ans: 'help',
      ask: 'People planting young trees on a hill where a forest used to be. Does it help nature, or harm it?',
      says: 'It helps! Growing a forest again where trees used to be is called reforestation. It is good for the living things there.' },
    { id: 'batbox', name: 'A bat box', ans: 'help',
      ask: 'Someone putting up a wooden bat box on a tree. Does it help nature, or harm it?',
      says: 'It helps! Bats can roost in bat boxes. Nature reserves and new towns put them up to help protect bats.' },
    { id: 'pond', name: 'A new pond', ans: 'help',
      ask: 'A family digging a pond and filling it with water. Does it help nature, or harm it?',
      says: 'It helps! Dragonflies use ponds to feed and breed in.' },
    { id: 'meadow', name: 'Sowing a meadow', ans: 'help',
      ask: 'Wildflower seeds being sown on a bare patch of ground in a town. Does it help nature, or harm it?',
      says: 'It helps! A meadow gives flowering plants a place to grow. Green spaces in towns are good for living things.' },
    { id: 'pickup', name: 'Picking up rubbish', ans: 'help',
      ask: 'Children with grabbers and a bag, picking up rubbish in the park. Does it help nature, or harm it?',
      says: 'It helps! Picking up rubbish has a positive impact on the environment and the living things in it.' },
    { id: 'felling', name: 'Felling a forest', ans: 'harm',
      ask: 'A whole forest being cut down to make room for something else. Does it help nature, or harm it?',
      says: 'It harms! Clearing land of trees is called deforestation. The animals that lived there lose their food and shelter, and their habitat.' },
    { id: 'exhaust', name: 'Car exhaust', ans: 'harm',
      ask: 'Smoke puffing out of the exhaust pipe of a car. Does it help nature, or harm it?',
      says: 'It harms! The cars we drive add to pollution, which means harmful materials going into the environment.' },
    { id: 'chimney', name: 'A smoky chimney', ans: 'harm',
      ask: 'A factory chimney letting harmful gases out into the air. Does it help nature, or harm it?',
      says: 'It harms! Letting harmful gases into the air is pollution. Factories can use other power, like solar and wind, instead of gas and coal.' },
    { id: 'bag', name: 'A bag used once', ans: 'harm',
      ask: 'A plastic shopping bag, used once and then thrown away. Does it help nature, or harm it?',
      says: 'It harms! Throwing things away after using them once makes more waste. A bag you reuse again and again is better.' },
    { id: 'litter', name: 'Litter left behind', ans: 'harm',
      ask: 'Cans and wrappers left lying on the grass after a picnic. Does it help nature, or harm it?',
      says: 'It harms! Rubbish left lying around pollutes the environment. Picking it up, recycling and reusing things all help.' }
  ];
  /* the card slides into its tray for this long, then the picture holds */
  var RUN = 2.6, HOLD = 2.4;

  var QS = [
    { id: 'pollution', q: 'What is pollution?',
      opts: ['Harmful materials going into the environment', 'A kind of weather', 'Planting lots of new trees where a forest once grew'], right: 0,
      why: 'Pollution is the introduction of harmful materials into the environment.' },
    { id: 'reforest', q: 'What is reforestation?',
      opts: ['Growing a forest again where trees used to be', 'Cutting a forest down to make room for new houses', 'Painting the trees'], right: 0,
      why: 'Reforestation is when forests are grown again where there used to be trees.' },
    { id: 'reserve', q: 'What is a nature reserve?',
      opts: ['Land or water kept safe for living things', 'A shop that sells plants and seeds for gardens', 'A zoo in a town'], right: 0,
      why: 'Nature reserves are areas of natural land or water set aside for the protection of living things.' },
    { id: 'reuse', q: 'What does it mean to reuse something?',
      opts: ['To use it again', 'To throw it away', 'To bury it'], right: 0,
      why: 'When we reuse something, we use it again, like a shopping bag that goes to the shops every week.' },
    { id: 'landfill', q: 'How can we keep rubbish out of landfill?',
      opts: ['Recycle and reuse things', 'Use everything just once', 'Buy more bags'], right: 0,
      why: 'Recycling and reusing things keeps rubbish out of landfill, where waste is buried in the ground.' },
    { id: 'allbad', q: 'Is everything people do to the environment bad for it?',
      opts: ['No: planting trees and nature reserves help', 'Yes, everything people do harms the environment', 'Only on Mondays'], right: 0,
      why: 'No. People can have a positive impact too, by planting trees, making nature reserves, recycling and picking up rubbish.' },
    { id: 'bats', q: 'What can a nature reserve put up to help bats?',
      opts: ['Boxes to roost in', 'Bright lights', 'Tall fences'], right: 0,
      why: 'Bats can use boxes to roost in.' },
    { id: 'dragonfly', q: 'What do dragonflies need a pond for?',
      opts: ['To feed and breed in', 'To sleep under', 'To keep warm'], right: 0,
      why: 'Dragonflies use ponds to feed and breed in.' }
  ];

  GG.NATURE_FACTS = [
    'People can change environments for the worse, and for the better too.',
    'Pollution is the introduction of harmful materials into the environment. Cars and the things we use can add to it.',
    'Deforestation is clearing land of trees. The animals there lose their food, their shelter and their habitat.',
    'Reforestation is growing a forest again where there used to be trees.',
    'Nature reserves are areas of land or water set aside to protect living things. Bats can roost in bat boxes, and dragonflies use ponds to feed and breed in.',
    'Recycling and reusing things keeps rubbish out of landfill, where waste is buried in the ground.',
    'Factories can use solar and wind power instead of gas and coal, to make less pollution.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function trayOf(id) { for (var i = 0; i < TRAYS.length; i++) if (TRAYS[i].id === id) return TRAYS[i]; return TRAYS[0]; }
  /* today's three, in the day's own order: at least one for each tray */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('nature-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]], n = out.filter(function (U) { return U.ans === T.ans; }).length;
      if (n < PER_DAY - 1) out.push(T);
    }
    return out;
  }
  function smoke(c, x, y, s, col, dx, dy) {
    c.fillStyle = col;
    for (var i = 0; i < 5; i++) ell(c, x + i * dx * s, y - i * dy * s, (10 + i * 4) * s, (8 + i * 3) * s);
  }
  function tree(c, x, y, s) {
    c.fillStyle = '#7a5434'; c.fillRect(x - 5 * s, y - 30 * s, 10 * s, 30 * s);
    c.fillStyle = '#3e8a3a'; ell(c, x, y - 48 * s, 26 * s, 30 * s);
    c.fillStyle = '#4e9e46'; ell(c, x - 8 * s, y - 56 * s, 14 * s, 14 * s);
  }

  /* each card's picture, centred on (x, y), at scale s, within about 220 by 150 */
  function drawCard(c, id, x, y, s) {
    var i;
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
    /* the card itself */
    c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(-116, -76, 240, 162);
    c.fillStyle = '#fffaf0'; c.fillRect(-120, -80, 240, 162);
    c.save(); c.beginPath(); c.rect(-112, -72, 224, 146); c.clip();
    var sky = id === 'exhaust' || id === 'chimney' ? '#c8ccd4' : '#bfe3f4';
    c.fillStyle = sky; c.fillRect(-112, -72, 224, 146);
    c.fillStyle = id === 'felling' ? '#a8b070' : '#7ac05a'; c.fillRect(-112, 34, 224, 40);
    if (id === 'trees') {
      c.fillStyle = '#6aaa4a'; c.beginPath(); c.moveTo(-112, 40); c.quadraticCurveTo(0, -20, 112, 40); c.fill();
      for (i = 0; i < 5; i++) { var tx = -80 + i * 40, ty = 26 - Math.sin((i + 0.5) / 5 * Math.PI) * 30; c.fillStyle = '#7a5434'; c.fillRect(tx - 2, ty - 16, 4, 16); c.fillStyle = '#3e8a3a'; ell(c, tx, ty - 22, 10, 12); }
      c.fillStyle = '#c0c4c8'; c.fillRect(70, 20, 4, 40); c.fillStyle = '#8a8a8a'; c.beginPath(); c.moveTo(62, 58); c.lineTo(82, 58); c.lineTo(76, 70); c.lineTo(68, 70); c.fill();
    } else if (id === 'batbox') {
      c.fillStyle = '#7a5434'; c.fillRect(-20, -72, 40, 120);
      c.fillStyle = '#3e8a3a'; ell(c, -40, -60, 50, 26); ell(c, 40, -66, 50, 24);
      c.fillStyle = '#b08050'; c.fillRect(-18, -20, 36, 44); c.beginPath(); c.moveTo(-22, -20); c.lineTo(0, -34); c.lineTo(22, -20); c.fill();
      c.fillStyle = '#5a3a20'; c.fillRect(-12, 18, 24, 5);
      c.fillStyle = '#3a2a3a'; c.beginPath(); c.moveTo(60, -30); c.quadraticCurveTo(70, -40, 80, -30); c.quadraticCurveTo(90, -40, 100, -30); c.lineTo(80, -24); c.fill();
    } else if (id === 'pond') {
      c.fillStyle = '#5aa0d8'; ell(c, 0, 44, 86, 22);
      c.fillStyle = '#8ac8f0'; ell(c, -16, 40, 40, 8);
      c.fillStyle = '#4a9a3a'; for (i = 0; i < 6; i++) c.fillRect(-96 + i * 8, 22 - (i % 3) * 8, 3, 30 + (i % 3) * 8);
      c.strokeStyle = '#3a6aa8'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, -20); c.lineTo(70, -20); c.stroke();
      c.fillStyle = 'rgba(200,230,255,0.85)'; ell(c, 36, -28, 14, 6, -0.3); ell(c, 36, -12, 14, 6, 0.3); ell(c, 52, -28, 12, 5, -0.3); ell(c, 52, -12, 12, 5, 0.3);
      c.fillStyle = '#2a5a98'; ell(c, 72, -20, 5, 5);
    } else if (id === 'meadow') {
      var fc = ['#e8404a', '#f0d020', '#6a6ae0', '#ffffff', '#f08ac0'];
      for (i = 0; i < 26; i++) { var mx = -104 + (i * 37) % 208, my = 30 + (i * 13) % 34; c.strokeStyle = '#3a8a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(mx, my + 10); c.lineTo(mx, my - 6); c.stroke(); c.fillStyle = fc[i % 5]; ell(c, mx, my - 8, 5, 5); }
      c.fillStyle = '#b0b8c0'; c.fillRect(-112, -72, 50, 90); c.fillRect(70, -60, 42, 78);
      c.fillStyle = '#e8eef4'; for (i = 0; i < 4; i++) { c.fillRect(-104, -64 + i * 20, 12, 10); c.fillRect(-82, -64 + i * 20, 12, 10); c.fillRect(78, -52 + i * 18, 10, 9); c.fillRect(96, -52 + i * 18, 10, 9); }
    } else if (id === 'pickup') {
      c.fillStyle = '#e8e8e8'; c.beginPath(); c.moveTo(20, 10); c.lineTo(60, 10); c.lineTo(66, 60); c.lineTo(14, 60); c.fill();
      c.strokeStyle = '#3a6ad0'; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, -30); c.lineTo(-6, 52); c.stroke();
      c.lineWidth = 3; c.beginPath(); c.moveTo(-6, 52); c.lineTo(-12, 60); c.moveTo(-6, 52); c.lineTo(2, 60); c.stroke();
      c.fillStyle = '#d04040'; c.fillRect(-10, 56, 12, 8);
      c.fillStyle = '#f0c020'; ell(c, -40, -32, 8, 8);
      c.fillStyle = '#c0c0c0'; c.fillRect(-80, 50, 16, 10); c.fillStyle = '#e09040'; c.fillRect(70, 56, 18, 8);
    } else if (id === 'felling') {
      for (i = 0; i < 6; i++) { var sx = -90 + i * 36; c.fillStyle = '#8a6440'; c.fillRect(sx - 9, 30, 18, 12); c.fillStyle = '#d8b888'; ell(c, sx, 30, 9, 4); }
      c.fillStyle = '#7a5434'; c.save(); c.translate(10, 52); c.rotate(-0.08); c.fillRect(-70, -8, 140, 14); c.restore();
      tree(c, 96, 34, 0.8);
    } else if (id === 'exhaust') {
      c.fillStyle = '#6a7078'; c.fillRect(-112, 40, 224, 34);
      c.fillStyle = '#d04a4a'; c.fillRect(-96, 0, 110, 36); c.fillRect(-74, -24, 64, 26);
      c.fillStyle = '#d8eef8'; c.fillRect(-66, -18, 24, 18); c.fillRect(-36, -18, 22, 18);
      c.fillStyle = '#2a2a2a'; ell(c, -70, 38, 13, 13); ell(c, -8, 38, 13, 13);
      c.fillStyle = '#5a5a5a'; c.fillRect(12, 26, 14, 5);
      smoke(c, 34, 24, 1, 'rgba(90,90,96,0.55)', 16, 9);
    } else if (id === 'chimney') {
      c.fillStyle = '#8a7a70'; c.fillRect(-90, -6, 130, 46);
      c.fillStyle = '#7a6a60'; c.beginPath(); c.moveTo(-90, -6); c.lineTo(-68, -24); c.lineTo(-46, -6); c.lineTo(-24, -24); c.lineTo(-2, -6); c.lineTo(20, -24); c.lineTo(40, -6); c.fill();
      c.fillStyle = '#9a5a4a'; c.fillRect(50, -30, 22, 70);
      smoke(c, 50, -38, 1, 'rgba(70,70,76,0.6)', -18, 5);
    } else if (id === 'bag') {
      c.fillStyle = '#5a6a5a'; c.fillRect(30, -6, 66, 72); c.fillStyle = '#4a5a4a'; c.fillRect(26, -12, 74, 10);
      c.fillStyle = 'rgba(255,255,255,0.88)';
      c.beginPath(); c.moveTo(-70, -30); c.lineTo(-10, -30); c.lineTo(-4, 40); c.lineTo(-76, 40); c.fill();
      c.strokeStyle = 'rgba(200,200,210,1)'; c.lineWidth = 5; c.beginPath(); c.arc(-54, -30, 10, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(-26, -30, 10, Math.PI, 0); c.stroke();
      c.strokeStyle = '#d04a4a'; c.lineWidth = 3; c.beginPath(); c.moveTo(4, 10); c.lineTo(26, 10); c.moveTo(18, 2); c.lineTo(26, 10); c.lineTo(18, 18); c.stroke();
    } else if (id === 'litter') {
      c.fillStyle = '#c8d4dc'; c.save(); c.translate(-50, 50); c.rotate(1.2); c.fillRect(-8, -14, 16, 28); c.restore();
      c.fillStyle = '#e8b040'; c.save(); c.translate(10, 56); c.rotate(-0.4); c.fillRect(-14, -6, 28, 12); c.restore();
      c.fillStyle = '#d04a4a'; c.save(); c.translate(60, 48); c.rotate(0.3); c.fillRect(-8, -14, 16, 28); c.restore();
      c.fillStyle = '#f4f4f4'; c.save(); c.translate(-90, 60); c.rotate(0.7); c.fillRect(-10, -8, 20, 16); c.restore();
      c.fillStyle = '#e0e0e0'; ell(c, 90, 62, 12, 6);
    }
    c.restore();
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var HN = GG.Nature = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, nature: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, TRAYS: TRAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 57, 1180, -300, 4, true, 2); },
    labelOf: function () { return ['HELP?', 'nature noticeboard']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the nature noticeboard' : 'Tap to look at today\u2019s nature noticeboard';
    },

    /* ---------- in the world ---------- */
    /* a noticeboard on two posts, with a green tray and a red tray under it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-19, -36, 3, 38); c.fillRect(16, -36, 3, 38);
        c.fillStyle = '#b08458'; c.fillRect(-22, -38, 44, 26);
        c.fillStyle = '#e8d8b0'; c.fillRect(-20, -36, 40, 22);
        c.fillStyle = '#bfe3f4'; c.fillRect(-17, -33, 13, 9); c.fillStyle = '#7ac05a'; c.fillRect(-17, -26, 13, 2);
        c.fillStyle = '#c8ccd4'; c.fillRect(4, -33, 13, 9); c.fillStyle = '#6a6a70'; ell(c, 12, -30, 3, 2);
        c.fillStyle = '#4a9a3a'; c.fillRect(-20, -9, 18, 6);
        c.fillStyle = '#b0583a'; c.fillRect(2, -9, 18, 6);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('hn-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var T = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!T && v.last) T = cardOf(v.last);
      if (!T) T = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === T.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, k = ease(f / 0.8);
      /* the cork board and the two trays */
      c.fillStyle = '#c89a68'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#d8ae7c'; for (i = 0; i < 40; i++) ell(c, (i * 97) % CW, 40 + (i * 53) % 240, 3, 2);
      var G = this.got(), done = {};
      order().forEach(function (U) { if (U.id in G && !(v.stage === 'run' && U === v.run)) (done[U.ans] = done[U.ans] || []).push(U); });
      TRAYS.forEach(function (b) {
        c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(b.x - 126, 300, 260, 94);
        c.fillStyle = b.col; c.fillRect(b.x - 130, 294, 260, 94);
        c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(b.x - 130, 294, 260, 10);
        c.fillStyle = '#ffffff'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(b.name, b.x, 370, 240);
        /* cards already sorted today sit in their tray */
        (done[b.id] || []).forEach(function (U, j) { if (U !== T) drawCard(c, U.id, b.x - 50 + j * 100, 330, 0.3); });
      });
      /* the card, sliding down into its tray */
      var B = trayOf(T.ans), tx = 300 + (B.x - 300) * k, ty = 156 + (330 - 156) * k, ts = 1 - 0.7 * k;
      drawCard(c, T.id, tx, ty, t >= 0 ? ts : 1);
      if (t >= 0 && f >= 1) {
        var said = G[T.id], ok = said === T.ans;
        c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(160, 240, 280, 30);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(B.name + (ok ? '  \u2713' : '  \u2717'), 300, 256, 260);
      }
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.2)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(HN, {
    key: 'nature', pre: 'hn', per: PER_DAY, order: order, qs: QS, facts: GG.NATURE_FACTS, next: 'nextCard',
    right: function (T) { return T.ans; },
    choices: function () { return TRAYS.map(function (b) { return { id: b.id, label: b.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'People change the places where plants and animals live. Some changes help nature, and some harm it. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask;
    },
    run: 'Into the tray it goes\u2026', more: 'And a question about looking after nature:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the nature noticeboard: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(HN, { key: 'nature', pre: 'hn', hint: 'Near here there is a noticeboard with two trays: helps nature and harms nature. Where does each card go?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
