/* Guin's Garden - v1.214: Kinetic, gravitational or elastic?

   Three glass tanks on a stand, one for each of three energy stores.
   Each day three cards come up, one at a time, out of twelve: a rolling
   skateboard, a speeding train, a zooming toy car and a sliding ice puck;
   a book on a high shelf, water behind a dam, a basketball stuck on top
   of the hoop and a sledge at the top of a snowy hill; a stretched rubber
   band, a squashed spring, a trampoline bed at the bottom of a bounce and
   a ruler bent over the edge of a table. She says which store its energy
   is in: kinetic, gravitational or elastic. Then that store's tank fills.
   Every fact was checked (December 2026):
   - Oak National Academy, KS3 "Energy": objects can have energy because
     they are moving, raised, hot, stretched or squashed, or contain
     chemicals that can react; objects that are moving have a kinetic
     store, objects that are raised up a gravitational store, and objects
     that are stretched or squashed an elastic store; energy is not a
     substance, it is a label for having certain properties, which let
     objects interact, cause changes and make things happen; a moving car
     and a stretched rubber band have energy; a bungee rope stretched
     further and a faster train have more; an object's store grows if its
     speed increases.
   - Oak National Academy, KS4 "The energy of objects in a gravitational
     field": objects have energy in the gravitational store because of
     their mass and their height; a dropped object speeds up as energy is
     transferred from the gravitational store to the kinetic store; of
     identical basketballs, the one stuck behind the hoop, highest up, has
     the most energy in its gravitational store.
   - Oak National Academy, KS4 "Calculating the energy of moving objects":
     if an object is moving and has a mass, there is energy in its kinetic
     store; doubling the mass doubles it and doubling the speed makes it
     four times bigger; energy is measured in joules; a shopping trolley
     pushed and let go of stops because energy is transferred to the
     surroundings.
   - Oak National Academy, KS4 "Calculating the energy of springs": if an
     elastic object is stretched, compressed or bent out of shape, there
     is energy in the elastic store; doubling a spring's extension makes
     that energy four times bigger.
   - Energy Education (University of Calgary), "Gravitational potential
     energy": the water behind a hydroelectric dam stores gravitational
     potential energy, and as it falls this turns turbines to generate
     electricity; a mass 10 m above the ground stores twice as much as the
     same mass 5 m above it.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.energystores = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(32,40,30,0.76)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4275;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'kinetic', name: 'Kinetic', short: 'Kinetic', secret: 'Moving', col: '#e8803a' },
    { id: 'grav', name: 'Gravitational', short: 'Gravitational', secret: 'Raised up', col: '#4a7ad8' },
    { id: 'elastic', name: 'Elastic', short: 'Elastic', secret: 'Stretched or squashed', col: '#4aa84a' }
  ];
  var CARDS = [
    { id: 'skate', k: 'kinetic', name: 'A rolling skateboard', ask: 'A skateboard rolling along a flat path.',
      says: 'Kinetic! Anything that is moving has energy in its kinetic store.' },
    { id: 'train', k: 'kinetic', name: 'A speeding train', ask: 'A train speeding along a flat track.',
      says: 'Kinetic! A big, fast train has lots of energy in its kinetic store.' },
    { id: 'car', k: 'kinetic', name: 'A zooming toy car', ask: 'A toy car zooming across a table top.',
      says: 'Kinetic! If the car went twice as fast, its kinetic store would be four times bigger.' },
    { id: 'puck', k: 'kinetic', name: 'A sliding ice puck', ask: 'A puck sliding fast across flat ice.',
      says: 'Kinetic! The puck is moving, so its energy is in its kinetic store.' },
    { id: 'book', k: 'grav', name: 'A book up high', ask: 'A book sitting still on a high shelf.',
      says: 'Gravitational! The book is raised up, so it has energy in its gravitational store.' },
    { id: 'dam', k: 'grav', name: 'Water behind a dam', ask: 'Water held high up behind a dam.',
      says: 'Gravitational! As the water falls, it can turn turbines to make electricity.' },
    { id: 'hoop', k: 'grav', name: 'A stuck basketball', ask: 'A basketball stuck on top of the hoop, high above the floor.',
      says: 'Gravitational! The higher it is, the more energy in its gravitational store.' },
    { id: 'sledge', k: 'grav', name: 'A sledge at the top', ask: 'A sledge waiting at the very top of a snowy hill.',
      says: 'Gravitational! As it slides down, the energy moves to its kinetic store.' },
    { id: 'band', k: 'elastic', name: 'A stretched band', ask: 'A rubber band stretched tight between two pegs.',
      says: 'Elastic! A stretched rubber band has energy in its elastic store.' },
    { id: 'spring', k: 'elastic', name: 'A squashed spring', ask: 'A spring squashed down flat by a hand.',
      says: 'Elastic! Squashed things have energy in their elastic store, just like stretched ones.' },
    { id: 'tramp', k: 'elastic', name: 'A trampoline bed', ask: 'A trampoline bed stretched down at the bottom of a bounce.',
      says: 'Elastic! The stretched bed has energy in its elastic store, ready to push you back up.' },
    { id: 'ruler', k: 'elastic', name: 'A bent ruler', ask: 'A plastic ruler bent down over the edge of a table.',
      says: 'Elastic! Things bent out of shape have energy in their elastic store too.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'grav', q: 'Which two things change the energy in a gravitational store?',
      opts: ['Mass and height', 'Colour and shape', 'Temperature only'], right: 0,
      why: 'A heavier thing, or a thing raised higher, has more energy in its gravitational store.' },
    { id: 'speed', q: 'If a ball moves twice as fast, how much energy is in its kinetic store?',
      opts: ['Four times as much', 'Twice as much', 'The same'], right: 0,
      why: 'Twice the speed gives four times the energy in the kinetic store.' },
    { id: 'mass', q: 'A trolley carries twice the mass at the same speed. Its kinetic store has...',
      opts: ['Twice as much', 'Four times as much', 'Half as much'], right: 0,
      why: 'Twice the mass at the same speed gives twice the energy in the kinetic store.' },
    { id: 'fall', q: 'When something falls, where does the energy in its gravitational store go?',
      opts: ['To its kinetic store', 'It disappears', 'To its elastic store'], right: 0,
      why: 'As it falls, energy goes from its gravitational store to its kinetic store, so it speeds up.' },
    { id: 'dam', q: 'Why is water held high up behind a dam useful?',
      opts: ['Falling, it turns turbines', 'It gets warmer up high', 'It turns into ice'], right: 0,
      why: 'As the water falls, the energy from its gravitational store turns turbines to make electricity.' },
    { id: 'elastic', q: 'Which of these has energy in its elastic store?',
      opts: ['A squashed spring', 'A book on the floor', 'A puddle of water'], right: 0,
      why: 'Stretched, squashed or bent things have energy in their elastic store.' },
    { id: 'mean', q: 'What does it mean to say something has energy?',
      opts: ['It can make things happen', 'It is full of a liquid called energy', 'It is glowing brightly'], right: 0,
      why: 'Energy is not a substance. Things have energy when they can make things happen.' },
    { id: 'stop', q: 'Why does a rolling trolley you let go of stop?',
      opts: ['Its energy goes to the surroundings', 'It runs out of fuel', 'Gravity pulls it backwards'], right: 0,
      why: 'Its kinetic store empties as energy is passed to the surroundings, so it slows down and stops.' }
  ];
  GG.ENERGY_STORE_FACTS = [
    'Things that are moving have energy in their kinetic store.',
    'Things that are raised up have energy in their gravitational store.',
    'Things that are stretched, squashed or bent out of shape have energy in their elastic store.',
    'Energy is not a substance. Saying something has energy means it can make things happen.',
    'Move twice as fast and the energy in the kinetic store is four times bigger. Twice the mass at the same speed gives twice as much.',
    'The energy in a gravitational store depends on mass and height. Lift a thing twice as high and it has twice as much.',
    'When something falls, energy goes from its gravitational store to its kinetic store, so it speeds up.',
    'Water held high behind a dam has energy in its gravitational store. As it falls, it turns turbines to make electricity.',
    'Stretch a spring twice as far and the energy in its elastic store is four times bigger.',
    'A trolley that is pushed and let go of slows down and stops, because its energy is passed to the surroundings.',
    'Energy is measured in joules.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('energystores', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  /* the picture on the left; the three tanks on the right */
  var PX0 = 22, PX1 = 182, PY0 = 56, PY1 = 300, PMX = 102;
  var TX = [236, 300, 364], TY0 = 118, TY1 = 276, TW = 44;
  function speedLines(c, x, y, n, gap) {
    nib(c, 'rgba(90,96,120,0.6)', 2.5); c.lineCap = 'round';
    for (var i = 0; i < n; i++) sline(c, x - 14 - i * 4, y + i * gap, x - 34 - i * 4, y + i * gap);
  }
  function floor(c, y, col) { rect(c, col, PX0, y, PX1 - PX0, PY1 - y); }
  /* x along a steady run from a to b, slow enough to stay in the picture */
  function along(t, a, b) { return a + (b - a) * clamp(t / 5.8, 0, 1); }
  function zigzag(c, x, y0, y1, w, n) {
    c.beginPath(); c.moveTo(x, y0);
    for (var i = 1; i <= n; i++) c.lineTo(x + (i === n ? 0 : i % 2 ? w : -w), y0 + (y1 - y0) * i / n);
    c.stroke();
  }
  function skin(c, x, y, w, h) { c.fillStyle = '#e8c8a8'; GG.roundRect(c, x, y, w, h, 8); c.fill(); }
  var PICS = {
    skate: function (c, t) {
      floor(c, 252, '#c8c0b0');
      var x = along(t, PX0 + 60, PX1 - 36);
      rect(c, '#d8583a', x - 30, 236, 60, 7);
      c.fillStyle = '#3a3a40'; circ(c, x - 20, 247, 5); circ(c, x + 20, 247, 5);
      speedLines(c, x - 24, 226, 3, 8);
    },
    train: function (c, t) {
      floor(c, 266, '#b8b0a0');
      nib(c, '#6a6458', 3); sline(c, PX0, 262, PX1, 262);
      var x = along(t, PX0 + 70, PX1 - 40);
      rect(c, '#3a7ad8', x - 44, 204, 80, 46); rect(c, '#2a5aa8', x + 6, 184, 30, 22);
      rect(c, '#e8f0f8', x - 34, 214, 16, 14); rect(c, '#e8f0f8', x - 12, 214, 16, 14); rect(c, '#e8f0f8', x + 12, 190, 16, 12);
      c.fillStyle = '#2a2a30'; circ(c, x - 30, 254, 8); circ(c, x - 4, 254, 8); circ(c, x + 22, 254, 8);
      speedLines(c, x - 44, 212, 3, 12);
    },
    car: function (c, t) {
      rect(c, '#a8784a', PX0, 240, PX1 - PX0, 12); rect(c, '#8a5e38', PX0 + 14, 252, 10, 48); rect(c, '#8a5e38', PX1 - 24, 252, 10, 48);
      var x = along(t, PX0 + 50, PX1 - 26);
      rect(c, '#d83a3a', x - 22, 218, 44, 14); rect(c, '#e85a5a', x - 12, 208, 24, 12);
      c.fillStyle = '#2a2a30'; circ(c, x - 13, 234, 6); circ(c, x + 13, 234, 6);
      speedLines(c, x - 20, 214, 3, 7);
    },
    puck: function (c, t) {
      floor(c, 150, '#dff2fa');
      nib(c, '#d84a4a', 3); sline(c, PX0, 190, PX1, 190);
      nib(c, '#a8d0e8', 2); for (var i = 0; i < 3; i++) sline(c, PX0 + 20 + i * 52, 270, PX0 + 50 + i * 52, 262);
      var x = along(t, PX0 + 48, PX1 - 22);
      c.fillStyle = '#1a1a1e'; ell(c, x, 236, 16, 7); rect(c, '#1a1a1e', x - 16, 228, 32, 8);
      c.fillStyle = '#3a3a40'; ell(c, x, 228, 16, 7);
      speedLines(c, x - 10, 226, 3, 6);
    },
    book: function (c, t) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0); floor(c, 284, '#c8b08a');
      rect(c, '#a8784a', PMX - 64, 112, 128, 8);
      rect(c, '#8a5e38', PMX - 54, 120, 6, 16); rect(c, '#8a5e38', PMX + 48, 120, 6, 16);
      rect(c, '#3a8ac8', PMX - 12, 72, 24, 40); rect(c, '#e8e0c8', PMX - 7, 80, 14, 4); rect(c, '#e8e0c8', PMX - 7, 98, 14, 4);
      /* how high it is */
      nib(c, 'rgba(90,96,120,0.6)', 2); c.setLineDash([5, 5]); sline(c, PMX + 40, 128, PMX + 40, 280); c.setLineDash([]);
      c.fillStyle = 'rgba(90,96,120,0.6)'; poly(c, [PMX + 34, 136, PMX + 46, 136, PMX + 40, 126]); poly(c, [PMX + 34, 272, PMX + 46, 272, PMX + 40, 282]);
    },
    dam: function (c, t) {
      rect(c, '#cfe6f6', PX0, PY0, PX1 - PX0, PY1 - PY0);
      rect(c, '#3a7ac8', PX0, 108, PMX - PX0, PY1 - 108);
      nib(c, '#a8d8f0', 2); for (var i = 0; i < 3; i++) { var y = 124 + i * 40; sline(c, PX0 + 10 + ((t * 20 + i * 30) % 40), y, PX0 + 34 + ((t * 20 + i * 30) % 40), y); }
      rect(c, '#5aa0d8', PMX + 20, 274, PX1 - PMX - 20, PY1 - 274);
      c.fillStyle = '#a8a8a0'; poly(c, [PMX - 6, 96, PMX + 8, 96, PMX + 30, PY1, PMX - 6, PY1]);
      nib(c, '#8a8a84', 2); sline(c, PMX - 6, 96, PMX - 6, PY1);
    },
    hoop: function (c, t) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0); floor(c, 284, '#c89a5a');
      rect(c, '#6a6a70', PMX + 52, 100, 8, 184);
      rect(c, '#ffffff', PMX + 40, 64, 8, 80); nib(c, '#6a6a70', 2); c.strokeRect(PMX + 40, 64, 8, 80);
      nib(c, '#e0603a', 4); sline(c, PMX - 6, 122, PMX + 40, 122);
      nib(c, 'rgba(255,255,255,0.9)', 2); for (var i = 0; i < 4; i++) sline(c, PMX - 4 + i * 14, 124, PMX + 2 + i * 10, 156);
      c.fillStyle = '#e0803a'; circ(c, PMX + 22, 104, 16);
      nib(c, '#8a4a2a', 1.5); c.beginPath(); c.arc(PMX + 22, 104, 16, 0, TAU); c.stroke(); sline(c, PMX + 6, 104, PMX + 38, 104); sline(c, PMX + 22, 88, PMX + 22, 120);
    },
    sledge: function (c, t) {
      rect(c, '#cfe6f6', PX0, PY0, PX1 - PX0, PY1 - PY0);
      c.fillStyle = '#f4f8fc'; poly(c, [PX0, 118, PX0 + 62, 118, PX1, 288, PX1, PY1, PX0, PY1]);
      nib(c, '#b8d0e4', 2); sline(c, PX0 + 62, 118, PX1, 288);
      rect(c, '#c8503a', PX0 + 12, 98, 42, 10);
      nib(c, '#6a4a3a', 3); sline(c, PX0 + 10, 114, PX0 + 54, 114); c.beginPath(); c.arc(PX0 + 54, 108, 6, Math.PI / 2, -Math.PI / 2, true); c.stroke();
      sline(c, PX0 + 20, 108, PX0 + 20, 114); sline(c, PX0 + 44, 108, PX0 + 44, 114);
    },
    band: function (c, t) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0); rect(c, '#c8b08a', PX0 + 10, 196, PX1 - PX0 - 20, 20);
      nib(c, '#d8583a', 4);
      sline(c, PMX - 58, 168, PMX + 58, 168); sline(c, PMX - 58, 188, PMX + 58, 188);
      c.beginPath(); c.arc(PMX - 58, 178, 10, Math.PI / 2, Math.PI * 1.5); c.stroke();
      c.beginPath(); c.arc(PMX + 58, 178, 10, -Math.PI / 2, Math.PI / 2); c.stroke();
      c.fillStyle = '#8a6a4a'; circ(c, PMX - 58, 178, 7); circ(c, PMX + 58, 178, 7);
    },
    spring: function (c, t) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0); floor(c, 272, '#c8b08a');
      var s = Math.sin(t * 3) * 2;
      nib(c, '#7a8290', 4); zigzag(c, PMX, 210 + s, 272, 22, 9);
      rect(c, '#9aa0b0', PMX - 30, 204 + s, 60, 8);
      skin(c, PMX - 30, 160 + s, 60, 44);
      c.fillStyle = 'rgba(90,96,120,0.6)'; poly(c, [PMX - 8, 120 + s, PMX + 8, 120 + s, PMX + 8, 136 + s, PMX + 16, 136 + s, PMX, 152 + s, PMX - 16, 136 + s, PMX - 8, 136 + s]);
    },
    tramp: function (c, t) {
      rect(c, '#cfe6f6', PX0, PY0, PX1 - PX0, PY1 - PY0); floor(c, 286, '#8ac06a');
      var d = 52 + Math.sin(t * 3) * 3;
      nib(c, '#3a3a40', 5); sline(c, PMX - 64, 206, PMX - 64, 286); sline(c, PMX + 64, 206, PMX + 64, 286);
      nib(c, '#2a2a30', 4); c.beginPath(); c.moveTo(PMX - 64, 206); c.quadraticCurveTo(PMX, 206 + d * 2, PMX + 64, 206); c.stroke();
      var fy = 206 + d;
      nib(c, '#3a5ad8', 7); c.lineCap = 'round'; sline(c, PMX, fy - 4, PMX, fy - 46);
      nib(c, '#3a5ad8', 5); sline(c, PMX, fy - 40, PMX - 20, fy - 60); sline(c, PMX, fy - 40, PMX + 20, fy - 60);
      c.fillStyle = '#e8c8a8'; circ(c, PMX, fy - 60, 12);
    },
    ruler: function (c, t) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0); floor(c, 286, '#c8b08a');
      rect(c, '#a8784a', PX0, 192, 92, 14); rect(c, '#8a5e38', PX0 + 70, 206, 10, 80);
      var b = 52 + Math.sin(t * 3) * 3;
      nib(c, '#e8c848', 8); c.lineCap = 'butt';
      c.beginPath(); c.moveTo(PX0 + 6, 188); c.lineTo(PX0 + 92, 188); c.quadraticCurveTo(PX0 + 124, 188, PX1 - 8, 188 + b); c.stroke();
      skin(c, PX0 + 30, 170, 34, 16);
      c.fillStyle = '#e8c8a8'; circ(c, PX1 - 8, 180 + b, 9);
    }
  };

  /* the three tanks; the right one fills once she answers */
  function tanks(c, C, e, t) {
    for (var i = 0; i < 3; i++) {
      var K = KINDS[i], x = TX[i], on = K.id === C.k;
      icon(c, K.id, x, 96);
      rect(c, 'rgba(255,255,255,0.7)', x - TW / 2, TY0, TW, TY1 - TY0);
      if (on && e > 0) {
        var h = (TY1 - TY0 - 10) * e, y = TY1 - h;
        rect(c, K.col, x - TW / 2, y, TW, h);
        c.fillStyle = 'rgba(255,255,255,0.5)';
        for (var j = 0; j < 4; j++) { var f = (t * 0.6 + j * 0.25) % 1, by = TY1 - 6 - f * h; if (by > y + 4) circ(c, x - 12 + j * 8, by, 2.5); }
      }
      nib(c, on && e > 0 ? '#3a3a40' : '#8a90a0', on && e > 0 ? 3 : 2);
      c.beginPath(); c.moveTo(x - TW / 2, TY0); c.lineTo(x - TW / 2, TY1); c.lineTo(x + TW / 2, TY1); c.lineTo(x + TW / 2, TY0); c.stroke();
      nib(c, 'rgba(138,144,160,0.6)', 1.5); for (var k = 1; k < 4; k++) sline(c, x + TW / 2 - 10, TY1 - k * 38, x + TW / 2, TY1 - k * 38);
    }
    rect(c, '#6a6458', TX[0] - 34, TY1, TX[2] - TX[0] + 68, 8);
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#20281e', '#d8dcd2', true);
    var e = play ? ease(clamp((t - 0.4) / 1.4, 0, 1)) : 0;
    GG.dr.backdrop(c, '#f0f2ea', '#e2e6da');
    rect(c, '#f8f8fa', PX0, PY0, PX1 - PX0, PY1 - PY0);
    c.save(); c.beginPath(); c.rect(PX0, PY0, PX1 - PX0, PY1 - PY0); c.clip();
    PICS[C.id](c, play ? t : 0.8);
    c.restore();
    nib(c, '#9aa0b0', 2); c.strokeRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
    if (e > 0) {
      var x = TX[KINDS.indexOf(kindOf(C.k))];
      nib(c, 'rgba(90,100,130,0.5)', 2); c.setLineDash([4, 5]);
      sline(c, PX1, 178, x - TW / 2 - 4, TY1 - (TY1 - TY0 - 10) * e + 4);
      c.setLineDash([]);
    }
    tanks(c, C, e, t);
    if (play) GG.dr.lateLabel(c, label, t, kindOf(C.k).name.toLowerCase() + ' store', 300, 312);
    c.restore();
  }

  /* the key at the side, and the tops of the tanks: each store's sign */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f4f6fa', x - 16, y - 16, 32, 32);
    if (id === 'kinetic') {
      c.fillStyle = '#e8803a'; circ(c, x + 5, y, 8);
      nib(c, '#8a90a0', 2); c.lineCap = 'round'; sline(c, x - 4, y - 5, x - 12, y - 5); sline(c, x - 6, y, x - 14, y); sline(c, x - 4, y + 5, x - 12, y + 5);
    } else if (id === 'grav') {
      rect(c, '#4a7ad8', x - 6, y - 13, 12, 10); rect(c, '#8a5e38', x - 11, y - 3, 22, 3);
      nib(c, '#8a90a0', 2); c.setLineDash([2, 3]); sline(c, x, y, x, y + 10); c.setLineDash([]);
      rect(c, '#8a90a0', x - 11, y + 11, 22, 2);
    } else { nib(c, '#4aa84a', 3); zigzag(c, x, y - 12, y + 12, 7, 6); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which store?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var ES = GG.EnergyStores = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 141, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['STORES', 'store tanks']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out where things keep their energy' : 'Tap to look at today\u2019s energy cards';
    },

    /* ---------- in the world ---------- */
    /* three little tanks on a stand, each a different colour. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        var C = ['#e8803a', '#4a7ad8', '#4aa84a'];
        for (var i = 0; i < 3; i++) {
          var x = -12 + i * 12;
          c.fillStyle = '#f4f6fa'; c.fillRect(x - 4, -40, 8, 26);
          c.fillStyle = C[i]; c.fillRect(x - 4, -14 - 8 - i * 5, 8, 8 + i * 5);
          c.strokeStyle = '#3a4058'; c.lineWidth = 1.5; c.strokeRect(x - 4, -40, 8, 26);
        }
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'es-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(ES, {
    key: 'energystores', pre: 'es', per: PER_DAY, order: order, qs: QS, facts: GG.ENERGY_STORE_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Moving things have energy in a kinetic store. Raised-up things have it in a gravitational store. Stretched or squashed things have it in an elastic store. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which store is its energy in: kinetic, gravitational or elastic?';
    },
    run: 'Watch the store tanks\u2026', more: 'And a question about energy stores:',
    at: 'the store tanks'
  });
  GG.tableBase(ES, { key: 'energystores', pre: 'es', hint: 'Near here there are three energy store tanks. Is each thing\u2019s energy kinetic, gravitational or elastic?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
