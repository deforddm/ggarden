/* Guin's Garden - v1.128: Alive, dead or never alive?

   A table with a tray and three sorting boxes: alive, dead and never
   alive. Each day three things come up on the tray, one at a time, one for
   each box: a rabbit, a dandelion, an earthworm or cress seedlings; a pile
   of fallen leaves, some old bones or a fallen log; a teddy, a bicycle, an
   escalator or a wind-up toy ladybird. She says which box each belongs in,
   and it slides across into the right one.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "Alive, dead and never alive":
     living things are alive right now and need food, air and water to stay
     alive; living things move, respire, sense, grow, reproduce, get rid of
     waste and need nutrients; dead things were once alive but no longer
     are; non-living things have never been alive, and something that has
     never been alive cannot be called alive or dead (misconception:
     non-living things are not dead); not everything that moves is alive (a
     ball, an escalator); bones from an animal that is no longer alive: the
     animal is dead; when scientists group things they put similar things
     together; a fox, a poppy, a rabbit, cress, a dandelion are alive; a
     bicycle, a watering can, a toy elephant, a teddy, plasticine are never
     alive.
   - Oak, "Living or non-living": living things can grow, reproduce, move,
     feed and get rid of waste; a worm is a living thing; misconception:
     that plants are not living because we cannot see them move.
   - Oak, "Animal habitats": leaves fallen from a tree are dead; a toy
     ladybird and a mug have never been alive.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.livingthings = { days, right (days with all three
   right), best, day, got (that day's answers: thing id -> 'alive', 'dead'
   or 'never'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the habitat table */
  var WAIT = 1695;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var BOXES = [
    { id: 'alive', name: 'Alive', x: 110, col: '#5aa63a' },
    { id: 'dead', name: 'Dead', x: 300, col: '#9a7a5a' },
    { id: 'never', name: 'Never alive', x: 490, col: '#6a84b8' }
  ];
  var THINGS = [
    { id: 'rabbit', name: 'A rabbit', ans: 'alive',
      ask: 'A rabbit, nibbling the grass and twitching its nose. Which box does it go in?',
      says: 'Alive! A rabbit moves, feeds, grows and breathes, and it needs food, water and air to stay alive.' },
    { id: 'dandelion', name: 'A dandelion', ans: 'alive',
      ask: 'A dandelion growing in the lawn, with a yellow flower. Which box does it go in?',
      says: 'Alive! Plants are living things too, even though they move too slowly to see. A dandelion grows, and makes seeds.' },
    { id: 'worm', name: 'An earthworm', ans: 'alive',
      ask: 'An earthworm, wriggling through the soil. Which box does it go in?',
      says: 'Alive! An earthworm moves, feeds and grows. It is a living thing.' },
    { id: 'cress', name: 'Cress seedlings', ans: 'alive',
      ask: 'A tray of little cress seedlings on the windowsill. They do not seem to move at all. Which box do they go in?',
      says: 'Alive! Cress is a plant, and plants are alive. They need water and light, and they grow taller every day.' },
    { id: 'leaves', name: 'Fallen leaves', ans: 'dead',
      ask: 'A pile of brown leaves that have fallen from a tree. Which box do they go in?',
      says: 'Dead! The leaves were once alive on the tree, but now they have fallen, they are dead.' },
    { id: 'bones', name: 'Old bones', ans: 'dead',
      ask: 'Some old bones, from an animal that lived long ago. Which box do they go in?',
      says: 'Dead! The bones came from an animal that was once alive, but is not alive any more.' },
    { id: 'log', name: 'A fallen log', ans: 'dead',
      ask: 'A log from a tree that fell down long ago. Which box does it go in?',
      says: 'Dead! The log was part of a living tree once, but it is not alive any more. Dead means once alive, but not now.' },
    { id: 'teddy', name: 'A teddy', ans: 'never',
      ask: 'A soft teddy bear. Which box does it go in?',
      says: 'Never alive! A teddy has never been alive, so it is not dead either. It does not need food, water or air.' },
    { id: 'bike', name: 'A bicycle', ans: 'never',
      ask: 'A bicycle, with two wheels and a bell. Which box does it go in?',
      says: 'Never alive! A bicycle was never alive. It can move, but only when someone pedals it.' },
    { id: 'escalator', name: 'An escalator', ans: 'never',
      ask: 'An escalator in a shop, its steps moving up and up all day. Which box does it go in?',
      says: 'Never alive! Not everything that moves is alive. An escalator moves, but it does not grow, feed or breathe.' },
    { id: 'ladybird', name: 'A toy ladybird', ans: 'never',
      ask: 'A wind-up toy ladybird, scuttling along the table. Which box does it go in?',
      says: 'Never alive! It looks like a ladybird, and it moves, but it is a toy. It has never been alive.' }
  ];
  /* the thing slides into its box for this long, then the picture holds */
  var RUN = 2.6, HOLD = 2.4;

  var QS = [
    { id: 'need', q: 'What do living things need to stay alive?',
      opts: ['Food, water and air', 'Water, fire and air', 'A house and toys'], right: 0,
      why: 'Living things need food, water and air to stay alive.' },
    { id: 'moves', q: 'Is everything that moves alive?',
      opts: ['No: a ball and an escalator move too', 'Yes, always, as long as it keeps moving', 'Only if it moves fast'], right: 0,
      why: 'No. A ball and an escalator can move, but they have never been alive.' },
    { id: 'plants', q: 'Are plants alive?',
      opts: ['Yes, even though they move slowly', 'No, because they cannot walk or talk', 'Only the flowers are'], right: 0,
      why: 'Yes. Plants grow, make seeds and need water and light. They move, but too slowly for us to see.' },
    { id: 'dead', q: 'What does dead mean?',
      opts: ['Once alive, but not any more', 'Something that was never alive at all', 'Fast asleep'], right: 0,
      why: 'Dead means it was once alive, but it is not alive any more.' },
    { id: 'never', q: 'Is a teddy dead?',
      opts: ['No: it has never been alive', 'Yes', 'Only an old teddy'], right: 0,
      why: 'No. A teddy has never been alive, so it cannot be called alive or dead.' },
    { id: 'do', q: 'Which of these can living things do?',
      opts: ['Grow, move and feed', 'Rust and melt', 'Run on batteries and plug in'], right: 0,
      why: 'Living things can move, sense, grow, have young, get rid of waste and feed, and they need air.' },
    { id: 'group', q: 'When scientists group things, what do they do?',
      opts: ['Put similar things together', 'Read them a book', 'Give every one of them a name'], right: 0,
      why: 'They put similar things together, like sorting things into alive, dead and never alive.' }
  ];

  GG.LIVING_FACTS = [
    'Living things are alive right now. They need food, water and air to stay alive.',
    'Living things can move, sense, grow, have young, get rid of waste and feed, and they need air.',
    'Plants are alive too, even though they move too slowly for us to see.',
    'Dead things were once alive, but they are not alive any more, like fallen leaves or old bones.',
    'Things that have never been alive, like a teddy or a bicycle, are not dead: they were never alive at all.',
    'Not everything that moves is alive: a ball and an escalator move, but they have never been alive.',
    'When scientists group things, they put similar things together.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function thingOf(id) { for (var i = 0; i < THINGS.length; i++) if (THINGS[i].id === id) return THINGS[i]; return null; }
  function boxOf(id) { for (var i = 0; i < BOXES.length; i++) if (BOXES[i].id === id) return BOXES[i]; return BOXES[0]; }
  /* today's three, in the day's own order: one for each box */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('living-order', THINGS.length) : THINGS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = THINGS[o[i]];
      if (!out.some(function (U) { return U.ans === T.ans; })) out.push(T);
    }
    return out;
  }

  /* each thing, centred on (x, y), at scale s */
  function drawThing(c, id, x, y, s) {
    var i;
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'rabbit') {
      c.fillStyle = '#a88a6a'; ell(c, -10, 20, 58, 40); ell(c, 44, -16, 28, 26);
      ell(c, 34, -62, 9, 30, -0.2); ell(c, 52, -60, 9, 30, 0.2);
      c.fillStyle = '#f0e0d0'; ell(c, -66, 14, 14, 14); ell(c, 34, -60, 4, 20, -0.2);
      c.fillStyle = '#222'; ell(c, 56, -20, 3.5, 3.5);
      c.fillStyle = '#e08a9a'; ell(c, 71, -12, 4, 3);
    } else if (id === 'dandelion') {
      c.fillStyle = '#4a9a3a';
      for (i = -1; i <= 1; i += 2) { c.beginPath(); c.moveTo(0, 70); for (var j = 0; j < 5; j++) { c.lineTo(i * (16 + j * 10), 70 - j * 12); c.lineTo(i * (8 + j * 10), 62 - j * 12); } c.lineTo(0, 30); c.fill(); }
      c.strokeStyle = '#5aaa4a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 70); c.lineTo(4, -40); c.stroke();
      c.fillStyle = '#f8d020'; for (i = 0; i < 16; i++) { var a = i / 16 * TAU; ell(c, 4 + Math.cos(a) * 16, -54 + Math.sin(a) * 16, 9, 4, a); }
      c.fillStyle = '#f0b010'; ell(c, 4, -54, 11, 11);
    } else if (id === 'worm') {
      c.strokeStyle = '#d88a8a'; c.lineWidth = 18;
      c.beginPath(); for (i = 0; i <= 20; i++) { var u = i / 20, wx = -100 + u * 200, wy = Math.sin(u * TAU * 1.2) * 22; if (i) c.lineTo(wx, wy); else c.moveTo(wx, wy); } c.stroke();
      c.strokeStyle = 'rgba(150,70,70,0.45)'; c.lineWidth = 2;
      for (i = 2; i < 20; i += 2) { var ux = -100 + i * 10, uy = Math.sin(i / 20 * TAU * 1.2) * 22; c.beginPath(); c.moveTo(ux, uy - 8); c.lineTo(ux, uy + 8); c.stroke(); }
      c.fillStyle = '#c87070'; ell(c, -40, Math.sin(0.3 * TAU * 1.2) * 22, 12, 11);
    } else if (id === 'cress') {
      c.fillStyle = '#e8e0d0'; c.fillRect(-80, 30, 160, 30);
      c.fillStyle = '#ffffff'; c.fillRect(-74, 24, 148, 10);
      for (i = 0; i < 18; i++) {
        var cx2 = -68 + i * 8;
        c.strokeStyle = '#f0f0e0'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx2, 28); c.lineTo(cx2 + (i % 3 - 1) * 2, -10 - (i % 4) * 6); c.stroke();
        c.fillStyle = '#5aaa3a'; ell(c, cx2 - 4 + (i % 3 - 1) * 2, -12 - (i % 4) * 6, 5, 3, -0.4); ell(c, cx2 + 4 + (i % 3 - 1) * 2, -12 - (i % 4) * 6, 5, 3, 0.4);
      }
    } else if (id === 'leaves') {
      var lc = ['#a86a30', '#c08a3a', '#8a5a28', '#b87a40'];
      for (i = 0; i < 12; i++) { c.fillStyle = lc[i % 4]; ell(c, -70 + (i * 37) % 140, 30 - (i % 4) * 14, 26, 12, (i * 0.9) % 3); }
      c.strokeStyle = 'rgba(80,50,20,0.5)'; c.lineWidth = 1.5;
      for (i = 0; i < 12; i++) { var lx = -70 + (i * 37) % 140, ly = 30 - (i % 4) * 14, la = (i * 0.9) % 3; c.beginPath(); c.moveTo(lx - Math.cos(la) * 22, ly - Math.sin(la) * 22); c.lineTo(lx + Math.cos(la) * 22, ly + Math.sin(la) * 22); c.stroke(); }
    } else if (id === 'bones') {
      [[-0.4, 0], [0.5, 10]].forEach(function (b) {
        c.save(); c.translate(0, b[1]); c.rotate(b[0]);
        c.fillStyle = '#e8dcc0'; c.fillRect(-60, -9, 120, 18);
        ell(c, -64, -10, 14, 12); ell(c, -64, 10, 14, 12); ell(c, 64, -10, 14, 12); ell(c, 64, 10, 14, 12);
        c.restore();
      });
    } else if (id === 'log') {
      c.fillStyle = '#7a5434'; c.fillRect(-90, -30, 170, 60);
      c.fillStyle = '#6a4428'; for (i = 0; i < 5; i++) c.fillRect(-80 + i * 32, -26 + (i % 2) * 30, 24, 3);
      c.fillStyle = '#c8a070'; ell(c, 80, 0, 18, 30);
      c.strokeStyle = '#8a6440'; c.lineWidth = 1.5;
      for (i = 1; i < 4; i++) { c.beginPath(); c.ellipse(80, 0, 18 - i * 4.5, 30 - i * 7.5, 0, 0, TAU); c.stroke(); }
      c.fillStyle = '#6aa04a'; ell(c, -40, -30, 16, 6); ell(c, 10, -31, 12, 5);
    } else if (id === 'teddy') {
      c.fillStyle = '#b07840'; ell(c, 0, 26, 44, 50); ell(c, 0, -46, 36, 32);
      ell(c, -30, -72, 13, 13); ell(c, 30, -72, 13, 13);
      ell(c, -48, 14, 16, 26, 0.5); ell(c, 48, 14, 16, 26, -0.5); ell(c, -26, 72, 18, 14); ell(c, 26, 72, 18, 14);
      c.fillStyle = '#e8c890'; ell(c, 0, 30, 26, 30); ell(c, 0, -36, 16, 12);
      c.fillStyle = '#222'; ell(c, -13, -52, 4.5, 4.5); ell(c, 13, -52, 4.5, 4.5); ell(c, 0, -40, 6, 4);
      c.fillStyle = '#d04a4a'; c.beginPath(); c.moveTo(-14, -14); c.lineTo(0, -8); c.lineTo(14, -14); c.lineTo(14, -2); c.lineTo(0, -8); c.lineTo(-14, -2); c.fill();
    } else if (id === 'bike') {
      c.strokeStyle = '#333'; c.lineWidth = 6;
      c.beginPath(); c.arc(-58, 26, 34, 0, TAU); c.stroke(); c.beginPath(); c.arc(58, 26, 34, 0, TAU); c.stroke();
      c.strokeStyle = '#d04a4a'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(-58, 26); c.lineTo(-10, 26); c.lineTo(36, -24); c.lineTo(-24, -24); c.lineTo(-10, 26); c.moveTo(36, -24); c.lineTo(58, 26); c.moveTo(-24, -24); c.lineTo(-30, -40); c.moveTo(36, -24); c.lineTo(40, -48); c.stroke();
      c.strokeStyle = '#333'; c.lineWidth = 5; c.beginPath(); c.moveTo(-42, -40); c.lineTo(-18, -40); c.moveTo(30, -50); c.lineTo(52, -50); c.stroke();
      c.fillStyle = '#f0c020'; ell(c, 46, -58, 6, 6);
    } else if (id === 'escalator') {
      c.fillStyle = '#9aa4b0';
      c.beginPath(); c.moveTo(-100, 60); c.lineTo(-60, 60); c.lineTo(60, -50); c.lineTo(100, -50); c.lineTo(100, -30); c.lineTo(70, -30); c.lineTo(-50, 80); c.lineTo(-100, 80); c.closePath(); c.fill();
      c.fillStyle = '#d8dde4';
      for (i = 0; i < 8; i++) { var ex = -60 + i * 15, ey = 60 - i * 13.75; c.fillRect(ex, ey - 4, 16, 5); }
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(-100, 26); c.lineTo(-64, 26); c.lineTo(56, -84); c.lineTo(100, -84); c.stroke();
    } else if (id === 'ladybird') {
      c.fillStyle = '#222'; ell(c, 52, 0, 18, 16);
      c.fillStyle = '#e03a2a'; ell(c, 0, 0, 56, 44);
      c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); c.moveTo(-56, 0); c.lineTo(56, 0); c.stroke();
      c.fillStyle = '#222'; [[-30, -20], [-22, 20], [10, -24], [14, 22], [36, -6], [-46, -2]].forEach(function (p) { ell(c, p[0], p[1], 8, 8); });
      /* the wind-up key on its back */
      c.fillStyle = '#c8c8d0'; c.fillRect(-6, -60, 12, 18); ell(c, -14, -66, 12, 8); ell(c, 14, -66, 12, 8);
      c.fillStyle = '#ffffff'; ell(c, 60, -6, 4, 4); ell(c, 60, 6, 4, 4);
    }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var AL = GG.Living = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, living: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    THINGS: THINGS, BOXES: BOXES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 55, -300, -1180, 4, true, 2); },
    labelOf: function () { return ['ALIVE?', 'living things table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the living things table' : 'Tap to look at today\u2019s living things table';
    },

    /* ---------- in the world ---------- */
    /* a table with three little sorting boxes on it, painted once */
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
        BOXES.forEach(function (b, i) { c.fillStyle = b.col; c.fillRect(-20 + i * 14, -21, 12, 7); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-20 + i * 14, -21, 12, 2); });
        c.fillStyle = '#f8d020'; ell(c, -14, -25, 3, 3);
        c.fillStyle = '#b07840'; ell(c, 14, -25, 3, 3.4);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('al-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* which thing is on show: the one running, else the next, else the last one done */
      var T = v.run || (v.stage === 'guess' ? this.nextThing() : null), t = -1;
      if (!T && v.last) T = thingOf(v.last);
      if (!T) T = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === T.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, k = ease(f / 0.8);
      /* the table top and the three boxes */
      c.fillStyle = '#e8d4b0'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#d8c098'; for (i = 0; i < 8; i++) c.fillRect(0, 40 + i * 48, CW, 2);
      var G = this.got(), done = {};
      order().forEach(function (U) { if (U.id in G && !(v.stage === 'run' && U === v.run)) done[U.ans] = U; });
      BOXES.forEach(function (b) {
        c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(b.x - 84, 294, 172, 92);
        c.fillStyle = b.col; c.fillRect(b.x - 88, 288, 176, 90);
        c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(b.x - 88, 288, 176, 10);
        c.fillStyle = '#ffffff'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(b.name, b.x, 360, 160);
        /* things already sorted today sit in their box */
        if (done[b.id] && done[b.id] !== T) drawThing(c, done[b.id].id, b.x, 318, 0.32);
      });
      /* the tray, and the thing on it, sliding into its box */
      var B = boxOf(T.ans), tx = 300 + (B.x - 300) * k, ty = 156 + (318 - 156) * k, ts = 1 - 0.68 * k;
      c.fillStyle = '#c8a878'; c.fillRect(170, 70, 260, 170);
      c.fillStyle = '#f4ecdc'; c.fillRect(180, 80, 240, 150);
      drawThing(c, T.id, tx, ty, t >= 0 ? ts : 1);
      if (t >= 0 && f >= 1) {
        var said = G[T.id], ok = said === T.ans;
        c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(160, 240, 280, 30);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(B.name + (ok ? '  \u2713' : '  \u2717'), 300, 256, 260);
      }
      /* the three things along the top, with a tick or a cross once done */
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
  GG.pickTable(AL, {
    key: 'livingthings', pre: 'al', per: PER_DAY, order: order, qs: QS, facts: GG.LIVING_FACTS, next: 'nextThing',
    right: function (T) { return T.ans; },
    choices: function () { return BOXES.map(function (b) { return { id: b.id, label: b.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Everything can be sorted into three groups: alive now, dead (once alive, but not any more), or never alive. ' : '') +
        'Thing ' + n + ' of 3: ' + T.ask;
    },
    run: 'Into the box it goes\u2026', more: 'And a question about living things:',
    rest: 'Those were today\u2019s three things. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three things for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the living things table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(AL, { key: 'livingthings', pre: 'al', hint: 'Near here there is a table with three sorting boxes: alive, dead and never alive. Where does each thing go?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
