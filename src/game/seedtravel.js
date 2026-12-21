/* Guin's Garden - v1.136: The seed tray.

   A table with a wooden tray of seeds, each in its own little box: a
   dandelion seed, a sycamore seed, a coconut, a burdock burr, cleavers,
   geum, a Himalayan balsam pod and a squirting cucumber. Each day three
   come up, one at a time, each travelling a different way. She says how
   it travels away from its parent plant: on the wind, on water, on an
   animal, or by a pod bursting open. Then she watches it go.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Seed formation and seed
     dispersal": seed dispersal is when seeds are spread away from their
     parent plant; seeds can be blown by the wind, float on water, be eaten
     or carried by animals, or explode from seed pods (squirting cucumbers
     and Himalayan balsam are its examples of pods bursting); seeds are
     dispersed so they will not have to compete with each other for the
     things they need; seeds form inside the ovary after fertilisation,
     when pollen reaches the ovary; pollen is not a seed and cannot grow
     into a plant (a common misconception); sinking through the roots is
     not a way seeds are dispersed.
   - Royal Horticultural Society, school gardening, "Seed dispersal":
     seeds can be dispersed by wind and animals; throw a sycamore seed in
     the air or gently blow a dandelion seed head; seeds with hooks, such
     as burdock, cleavers and geum, attach to clothing.
   - Natural Resources Wales, information note "Seed dispersal": some
     fruits are adapted to catching the wind and being blown away
     (sycamore, birch, dandelion); some fruits are waterproof and can
     float; little hooks catch on passing animals that brush against the
     plant (burdock, cleavers); some pods burst suddenly, throwing their
     seeds in all directions.
   - New York Botanical Garden, "How do plants disperse their seeds?": the
     seeds of dandelions and similar plants have feathery bristles and can
     be carried long distances by the wind; maples have winged seeds that
     flutter to the ground; some very large seeds, like coconuts, can
     float; some seeds have hooks or barbs that catch on an animal's fur,
     feathers or skin.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seedtravel = { days, right (days with all three right),
   best, day, got (that day's answers: seed id -> 'wind', 'water',
   'animals' or 'burst'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the life cycle wheel */
  var WAIT = 1935;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var WAYS = [
    { id: 'wind', name: 'The wind' },
    { id: 'water', name: 'Water' },
    { id: 'animals', name: 'Animals' },
    { id: 'burst', name: 'Bursting pods' }
  ];
  var SEEDS = [
    { id: 'dandelion', name: 'Dandelion', way: 'wind',
      ask: 'A dandelion seed, with its feathery white top. How does it travel away from its parent plant?',
      says: 'The wind! A dandelion seed has feathery bristles, so the wind can carry it a long way.' },
    { id: 'sycamore', name: 'Sycamore', way: 'wind',
      ask: 'A sycamore seed, with a wing on each side. How does it travel away from its parent tree?',
      says: 'The wind! A sycamore seed has wings that catch the wind, so it is blown away from its tree.' },
    { id: 'coconut', name: 'Coconut', way: 'water',
      ask: 'A coconut is a very big seed. How does it travel away from its parent tree?',
      says: 'Water! A coconut can float, so water can carry it far away.' },
    { id: 'burdock', name: 'Burdock', way: 'animals',
      ask: 'A burdock burr, covered in tiny hooks. How does it travel away from its parent plant?',
      says: 'Animals! Burdock\u2019s hooks catch on fur, and on clothes too, and get carried away.' },
    { id: 'cleavers', name: 'Cleavers', way: 'animals',
      ask: 'Cleavers seeds, small and round and covered in tiny hooks. How do they travel?',
      says: 'Animals! The little hooks catch on passing animals that brush against the plant, and the seeds are carried away.' },
    { id: 'geum', name: 'Geum', way: 'animals',
      ask: 'A geum seed head, with a little hook on every seed. How does it travel?',
      says: 'Animals! Seeds with hooks catch on passing animals and ride along with them.' },
    { id: 'balsam', name: 'Balsam', way: 'burst',
      ask: 'A seed pod of Himalayan balsam. How do its seeds travel away from the plant?',
      says: 'Bursting pods! The pod bursts open and throws its seeds away from the plant.' },
    { id: 'cucumber', name: 'Squirting cucumber', way: 'burst',
      ask: 'The seed pod of a squirting cucumber. How do its seeds travel away from the plant?',
      says: 'Bursting pods! The squirting cucumber bursts open and throws its seeds away from the plant.' }
  ];
  /* the seed goes on its way for this long, then it holds */
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What is seed dispersal?',
      opts: ['Seeds spreading away from the parent plant', 'Seeds forming inside a flower\u2019s ovary', 'Pollen moving from one flower to another flower'], right: 0,
      why: 'Seed dispersal is when seeds are spread away from their parent plant.' },
    { id: 'why', q: 'Why do plants spread their seeds away from them?',
      opts: ['So the new plants do not compete for what they need', 'So the seeds can pollinate lots of other flowers nearby', 'So the seeds stay warm and dry in winter'], right: 0,
      why: 'Spread out, the new plants do not have to compete with each other for the things they need.' },
    { id: 'not', q: 'Which of these is not a way seeds are spread?',
      opts: ['Sinking down through the roots', 'Carried away on the wind to new places', 'Floating away on water to a new place'], right: 0,
      why: 'Seeds are spread by the wind, water, animals and bursting pods, but not through the roots.' },
    { id: 'pollen', q: 'Can pollen grow into a new plant?',
      opts: ['No, pollen is not a seed', 'Yes, if it lands on soil', 'Yes, but only in spring'], right: 0,
      why: 'Pollen is not a seed, so it cannot grow into a plant. It helps the flower make seeds.' },
    { id: 'where', q: 'Where do a flower\u2019s seeds form?',
      opts: ['Inside the flower\u2019s ovary', 'Down in the roots, under the soil', 'Inside the leaves, near the sunlight'], right: 0,
      why: 'Seeds form inside the ovary of the flower.' },
    { id: 'fert', q: 'What is fertilisation in a flower?',
      opts: ['When pollen reaches the ovary of a flower', 'When pollen lands on a sticky stigma', 'When a seed falls on the ground and starts to grow'], right: 0,
      why: 'Fertilisation is when pollen reaches the ovary. Then the seeds can form.' },
    { id: 'hooks', q: 'What do the hooks on some seeds help them do?',
      opts: ['Catch on animals\u2019 fur and get carried away', 'Hold on tight to their own parent plant', 'Dig down into the soil to start growing'], right: 0,
      why: 'Seeds with hooks, like burdock and cleavers, catch on fur, feathers and clothes and are carried away.' },
    { id: 'light', q: 'Which seeds can the wind carry a long way?',
      opts: ['Light seeds with feathery bristles', 'Big, heavy seeds with tough wooden shells', 'Round seeds with hard, smooth shells'], right: 0,
      why: 'Light seeds with feathery bristles, like a dandelion\u2019s, can be carried a long way by the wind.' }
  ];

  GG.SEEDTRAVEL_FACTS = [
    'Seed dispersal is when seeds are spread away from their parent plant.',
    'Seeds are spread by the wind, by water, by animals, and by pods that burst open.',
    'Spread out, the new plants do not have to compete with each other for the things they need.',
    'Seeds with feathery bristles, like a dandelion\u2019s, can be carried a long way by the wind. Sycamore seeds have wings that catch the wind.',
    'A coconut is a big seed that can float, so water can carry it away.',
    'Seeds with hooks, like burdock, cleavers and geum, catch on fur, feathers and clothes, and are carried away.',
    'The ripe pods of Himalayan balsam and squirting cucumbers burst and throw their seeds away.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function seedOf(id) { for (var i = 0; i < SEEDS.length; i++) if (SEEDS[i].id === id) return SEEDS[i]; return null; }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return WAYS[0]; }
  /* today's three: three different ways */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('seedtravel-order', SEEDS.length) : SEEDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = SEEDS[o[i]];
      if (!out.some(function (U) { return U.way === P.way; })) out.push(P);
    }
    return out;
  }

  /* each seed, about 80 px across, centred on 0,0; k from 0 (shut) to 1
     (burst open) for the pods */
  function drawSeed(c, id, k) {
    var i;
    if (id === 'dandelion') {
      c.strokeStyle = '#a89a78'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 28); c.lineTo(0, -6); c.stroke();
      c.fillStyle = '#7a5a30'; ell(c, 0, 32, 3, 8);
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 1.4;
      for (i = 0; i < 18; i++) { var a = -Math.PI + i * Math.PI / 17; c.beginPath(); c.moveTo(0, -6); c.lineTo(Math.cos(a) * 26, -6 + Math.sin(a) * 22); c.stroke(); }
    } else if (id === 'sycamore') {
      c.fillStyle = '#c8a058';
      c.beginPath(); c.moveTo(-4, 4); c.quadraticCurveTo(-30, -4, -40, -30); c.quadraticCurveTo(-18, -26, -2, -4); c.fill();
      c.beginPath(); c.moveTo(4, 4); c.quadraticCurveTo(30, -4, 40, -30); c.quadraticCurveTo(18, -26, 2, -4); c.fill();
      c.fillStyle = '#8a6a30'; ell(c, -6, 4, 7, 6); ell(c, 6, 4, 7, 6);
      c.strokeStyle = 'rgba(120,90,40,0.5)'; c.lineWidth = 1; for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-6, 2); c.lineTo(-24 - i * 5, -12 - i * 5); c.stroke(); c.beginPath(); c.moveTo(6, 2); c.lineTo(24 + i * 5, -12 - i * 5); c.stroke(); }
    } else if (id === 'coconut') {
      c.fillStyle = '#7a4a24'; ell(c, 0, 0, 30, 26);
      c.strokeStyle = 'rgba(200,150,90,0.6)'; c.lineWidth = 1.5;
      for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-26 + i * 6, -16 + (i % 3) * 4); c.lineTo(-20 + i * 6, 14 - (i % 2) * 4); c.stroke(); }
      c.fillStyle = '#3a2410'; ell(c, -7, -8, 3, 3); ell(c, 4, -10, 3, 3); ell(c, -2, -1, 3, 3);
    } else if (id === 'burdock' || id === 'geum' || id === 'cleavers') {
      var n = id === 'burdock' ? 1 : id === 'cleavers' ? 2 : 1, R = id === 'burdock' ? 18 : id === 'cleavers' ? 11 : 14;
      for (var j = 0; j < n; j++) {
        var ox = n === 2 ? (j ? 12 : -12) : 0;
        c.fillStyle = id === 'burdock' ? '#8a6a3a' : id === 'cleavers' ? '#6a7a3a' : '#9a5a3a'; ell(c, ox, 0, R, R);
        c.strokeStyle = id === 'burdock' ? '#6a4a24' : '#4a5a24'; c.lineWidth = 1.6;
        var sp = id === 'burdock' ? 20 : 14;
        for (i = 0; i < sp; i++) {
          var b = i * TAU / sp, x1 = ox + Math.cos(b) * R, y1 = Math.sin(b) * R, x2 = ox + Math.cos(b) * (R + 8), y2 = Math.sin(b) * (R + 8);
          c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.arc(x2 + Math.cos(b + 1.6) * 2, y2 + Math.sin(b + 1.6) * 2, 2, b + Math.PI + 1.6, b + 1.6, false); c.stroke();
        }
      }
    } else if (id === 'balsam') {
      /* a club-shaped green pod on its stalk; burst, its five sides curl back */
      var o = ease(k);
      c.strokeStyle = '#4a8a30'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -34); c.lineTo(0, -20); c.stroke();
      if (o < 0.15) {
        c.fillStyle = '#6aa848';
        c.beginPath(); c.moveTo(-3, -20); c.quadraticCurveTo(-11, 6, -8, 22); c.quadraticCurveTo(0, 32, 8, 22); c.quadraticCurveTo(11, 6, 3, -20); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(40,90,30,0.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-4, -14); c.lineTo(-5, 22); c.moveTo(4, -14); c.lineTo(5, 22); c.stroke();
      } else {
        c.strokeStyle = '#6aa848'; c.lineWidth = 4; c.lineCap = 'round';
        for (i = 0; i < 5; i++) {
          var da = -Math.PI / 2 + (i - 2) * 0.9, r0 = 4 + 10 * (1 - o);
          c.beginPath(); c.arc(Math.cos(da + Math.PI / 2) * r0, -20 + Math.sin(da + Math.PI / 2) * r0 + 10, 7 + 4 * (1 - o), da, da + Math.PI * (1 + o), false); c.stroke();
        }
        c.lineCap = 'butt';
      }
    } else if (id === 'cucumber') {
      /* a small, bristly green fruit on its stalk; once it bursts it comes away */
      var q = ease(k);
      c.strokeStyle = '#4a8a30'; c.lineWidth = 3; c.beginPath(); c.moveTo(-36, 0); c.lineTo(-24 + q * 4, 0); c.stroke();
      c.save(); c.translate(q * 10, q * 6); c.rotate(q * 0.5);
      c.fillStyle = q > 0.2 ? '#8ab860' : '#7ab050'; ell(c, 0, 0, 24 - q * 5, 13 - q * 3);
      c.fillStyle = 'rgba(230,240,210,0.85)'; for (i = 0; i < 12; i++) ell(c, -18 + (i % 6) * 7.5, -5 + Math.floor(i / 6) * 10, 1.4, 1.4);
      c.restore();
    }
  }
  /* the plant each seed comes from, standing on the ground on the left */
  var START = { dandelion: [90, 140], sycamore: [148, 168], coconut: [112, 150], burdock: [112, 246], cleavers: [112, 246], geum: [112, 246], balsam: [118, 196], cucumber: [128, 270] };
  function parent(c, id) {
    var i;
    if (id === 'sycamore') {
      c.fillStyle = '#7a5a38'; c.fillRect(72, 150, 18, 150);
      c.fillStyle = '#5a9a40'; ell(c, 82, 118, 66, 54); c.fillStyle = '#6aaa48'; ell(c, 62, 104, 36, 28); ell(c, 106, 108, 36, 28);
    } else if (id === 'coconut') {
      c.strokeStyle = '#8a6a40'; c.lineWidth = 12; c.beginPath(); c.moveTo(50, 300); c.quadraticCurveTo(52, 200, 96, 128); c.stroke();
      c.strokeStyle = '#4a9a40'; c.lineWidth = 6; c.lineCap = 'round';
      for (i = 0; i < 6; i++) { var a = -Math.PI + i * Math.PI / 5 - 0.1; c.beginPath(); c.moveTo(96, 124); c.quadraticCurveTo(96 + Math.cos(a) * 40, 110 + Math.sin(a) * 30, 96 + Math.cos(a) * 66, 132 + Math.sin(a) * 26 + 20); c.stroke(); }
      c.lineCap = 'butt';
    } else if (id === 'dandelion') {
      c.strokeStyle = '#6a9a40'; c.lineWidth = 3; c.beginPath(); c.moveTo(80, 300); c.quadraticCurveTo(78, 230, 86, 180); c.stroke();
      /* the rest of the seed head, still waiting for the wind */
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 1.2;
      for (i = 0; i < 22; i++) { var b2 = i * TAU / 22; c.beginPath(); c.moveTo(86, 180); c.lineTo(86 + Math.cos(b2) * 20, 180 + Math.sin(b2) * 20); c.stroke(); }
      c.fillStyle = '#c8b890'; ell(c, 86, 180, 4, 4);
      c.fillStyle = '#5a9a3a';
      for (i = 0; i < 4; i++) { var sx = i < 2 ? -1 : 1, ln = 30 + (i % 2) * 14; c.beginPath(); c.moveTo(80, 298); c.lineTo(80 + sx * ln, 286 - (i % 2) * 6); c.lineTo(80 + sx * ln * 0.7, 292); c.lineTo(80 + sx * ln * 0.55, 282 - (i % 2) * 6); c.lineTo(80 + sx * ln * 0.3, 292); c.closePath(); c.fill(); }
    } else if (id === 'cucumber') {
      c.strokeStyle = '#5a8a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(40, 298); c.quadraticCurveTo(70, 270, 92, 272); c.stroke();
      c.fillStyle = '#6aa848'; ell(c, 54, 284, 18, 10, -0.5); ell(c, 76, 266, 16, 9, 0.4);
    } else {
      var top = id === 'balsam' ? 150 : 210;
      c.fillStyle = id === 'balsam' ? '#9a5a6a' : '#5a8a3a'; c.fillRect(74, top, 7, 300 - top);
      c.fillStyle = '#6aa848'; ell(c, 62, top + 30, 22, 9, -0.4); ell(c, 94, top + 50, 22, 9, 0.4);
      if (id === 'balsam') { c.strokeStyle = '#4a8a30'; c.lineWidth = 3; c.beginPath(); c.moveTo(80, 170); c.lineTo(118, 162); c.stroke(); c.fillStyle = '#d878a8'; ell(c, 70, top - 6, 12, 9); }
      else if (id === 'burdock') { c.fillStyle = '#8a6a3a'; ell(c, 76, top - 6, 10, 10); }
    }
  }
  function dog(c, x, y, step) {
    c.save(); c.translate(x, y);
    c.fillStyle = '#c08850'; ell(c, 0, 0, 34, 16);
    ell(c, 30, -14, 14, 12); c.fillStyle = '#a06a38'; ell(c, 22, -22, 6, 10, -0.4);
    c.fillStyle = '#1a1a1a'; ell(c, 34, -16, 2, 2); ell(c, 44, -12, 3, 2.4);
    c.strokeStyle = '#c08850'; c.lineWidth = 6; c.lineCap = 'round';
    var sw = Math.sin(step) * 6;
    c.beginPath(); c.moveTo(-22, 10); c.lineTo(-22 + sw, 30); c.moveTo(-10, 10); c.lineTo(-10 - sw, 30); c.moveTo(14, 10); c.lineTo(14 + sw, 30); c.moveTo(24, 10); c.lineTo(24 - sw, 30); c.stroke();
    c.beginPath(); c.moveTo(-32, -4); c.quadraticCurveTo(-46, -20, -40, -28); c.stroke();
    c.lineCap = 'butt';
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SV = GG.SeedTravel = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, seedtravel: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    SEEDS: SEEDS, WAYS: WAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 63, 1180, 300, 4, true, 2); },
    labelOf: function () { return ['SORT', 'seed tray']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the seed tray' : 'Tap to look at today\u2019s seed tray';
    },

    /* ---------- in the world ---------- */
    /* a table with a wooden tray of seeds on it, painted once */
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
        c.fillStyle = '#b08050'; c.fillRect(-18, -20, 36, 6);
        c.fillStyle = '#d8b888'; for (var i = 0; i < 4; i++) c.fillRect(-16 + i * 8.6, -19, 7, 4);
        var cols = ['#ffffff', '#c8a058', '#7a4a24', '#8a6a3a'];
        for (i = 0; i < 4; i++) { c.fillStyle = cols[i]; ell(c, -12.5 + i * 8.6, -17.5, 2.2, 1.6); }
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('sv-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextSeed() : null), t = -1;
      if (!P && v.last) P = seedOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), way = P.way;
      /* the sky and the ground (a beach and the sea for the coconut) */
      c.fillStyle = '#d8eef8'; c.fillRect(0, 0, CW, CH);
      if (way === 'water') {
        c.fillStyle = '#e8d8a8'; c.fillRect(0, 300, 170, 100);
        c.fillStyle = '#5aaee0'; c.fillRect(170, 290, 430, 110);
        c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 3;
        for (i = 0; i < 6; i++) { c.beginPath(); for (var wx = 170; wx <= 600; wx += 10) { var wy = 300 + i * 16 + Math.sin(wx * 0.05 + now / 300 + i) * 3; if (wx === 170) c.moveTo(wx, wy); else c.lineTo(wx, wy); } c.stroke(); }
      } else { c.fillStyle = '#9ac870'; c.fillRect(0, 300, CW, 100); }
      parent(c, P.id);
      c.fillStyle = '#3a3a28'; c.font = '700 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(P.id === 'sycamore' || P.id === 'coconut' ? 'the parent tree' : 'the parent plant', 80, 320, 150);
      /* the seed, on its way */
      var S0 = START[P.id], x = S0[0], y = S0[1], rot = 0, k = 0, s = way === 'animals' ? 0.7 : 1, dogX = -1;
      if (t >= 0) {
        if (way === 'wind') {
          x = S0[0] + (520 - S0[0]) * ease(f); y = S0[1] - 90 * Math.sin(f * Math.PI) + Math.sin(f * 14) * 10; rot = P.id === 'sycamore' ? f * 30 : Math.sin(f * 8) * 0.3;
          c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 3;
          for (i = 0; i < 4; i++) { var lx = ((now / 4 + i * 160) % 640) - 40, ly = 80 + i * 50; c.beginPath(); c.moveTo(lx, ly); c.quadraticCurveTo(lx + 30, ly - 10, lx + 60, ly); c.stroke(); }
        } else if (way === 'water') {
          if (f < 0.25) { var g0 = ease(f / 0.25); x = S0[0] + (210 - S0[0]) * g0; y = S0[1] + (294 - S0[1]) * g0 * g0; rot = g0 * 2; }
          else { x = 210 + 300 * ease((f - 0.25) / 0.75); y = 294 + Math.sin(now / 250) * 5; rot = Math.sin(now / 400) * 0.2; }
        } else if (way === 'animals') {
          dogX = -90 + 560 * f;
          if (dogX + 6 >= S0[0]) { x = dogX + 6; y = 264; }
        } else if (way === 'burst') {
          k = clamp(f / 0.2, 0, 1);
        }
      }
      if (dogX > -1) dog(c, dogX, 282, f * 40);
      c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); drawSeed(c, P.id, k); c.restore();
      if (way === 'burst' && t >= 0 && f > 0.12) {
        var g = clamp((f - 0.12) / 0.88, 0, 1);
        c.fillStyle = '#3a2a1a';
        for (i = 0; i < 9; i++) {
          var a2 = -Math.PI * 0.6 + i * Math.PI * 0.5 / 8, sp2 = 230 + (i % 3) * 50, bx = x + Math.cos(a2) * sp2 * g, by = Math.min(298 + (i % 3) * 20, y + Math.sin(a2) * sp2 * g + 300 * g * g);
          ell(c, bx, by, 4, 3);
        }
      }
      if (t >= RUN) {
        var ok = G[P.id] === P.way;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(200, 346, 200, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(wayOf(P.way).name + (ok ? '  \u2713' : '  \u2717'), 300, 363, 190);
      }
      /* the three seeds along the top, with a tick or a cross once done */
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
  GG.pickTable(SV, {
    key: 'seedtravel', pre: 'sv', per: PER_DAY, order: order, qs: QS, facts: GG.SEEDTRAVEL_FACTS, next: 'nextSeed',
    right: function (P) { return P.way; },
    choices: function () { return WAYS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'Plants spread their seeds away from them, so the new plants do not have to compete for the things they need. ' : '') +
        'Seed ' + n + ' of 3: ' + P.ask;
    },
    run: 'Off it goes\u2026', more: 'And a question about seeds:',
    rest: 'Those were today\u2019s three seeds. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three seeds for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the seed tray: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SV, { key: 'seedtravel', pre: 'sv', hint: 'Near here there is a tray of seeds. How does each one travel away from its parent plant?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
