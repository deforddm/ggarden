/* Guin's Garden - v1.144: Up the stem

   A table with a flower vase: glasses of coloured water and white
   carnations. Each day three set-ups show, one at a time, out of eight:
   a carnation in blue, red or green water, one in plain water, one with
   its stem split between blue and yellow water, one in an empty glass, a
   glass with its water level marked, and a close look after just two
   hours. She says what she thinks will happen, then watches it: the
   coloured water climbing the stem, and the petals taking the colour.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How water is transported in
     plants": plants use their roots to absorb the water they need from
     the soil; the functions of a stem are to provide support and to
     transport water and nutrients; water travels from the roots, up the
     stem to the leaves and flowers; changes in plants can be observed over
     time; a misconception is that water is taken in through the leaves or
     flowers (they cannot take in water); different dyes and plants take
     different amounts of time to change, so a trial run helps; celery in
     red dye: the red water moved up through the stem to the leaves.
   - Oak, "Plants without water": without water a plant can dry out, lose
     its strength and begin to wilt.
   - Science Foundation Ireland, "Science at home: how plants drink": a
     white carnation in red water turns red; the coloured water moves up
     through the thin tubes in the plant; the water level in the glass
     drops; leave it a day or two; a split stem in two colours makes a
     white carnation multicoloured (the challenge).
   - Science Buddies, "Dyed flowers: capillary action": after about two
     hours some flowers show dyed spots near the edges of their petals, and
     by 24 hours an overall dyed hue that darkens over time; water reaching
     the leaves and petals evaporates and the dye stays behind.
   - Scientific American, "Bring science home: capillary action": the same
     timings; transpiration is when water from leaves and flower petals
     evaporates; splitting the stem and putting each half in a different
     colour makes a multicoloured carnation.
   - Steve Spangler Science, "Colourful carnations": splitting the stem
     shows that the tiny tubes in the stem run all the way through.
   - National Geographic Kids, "Rainbow flowers": wait one day and the
     flower changes colour.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.flowerdye = { days, right (days with all three right),
   best, day, got (that day's answers: set-up id -> answer id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the force finder */
  var WAIT = 2175;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var DYE = { blue: [58, 110, 224], red: [216, 52, 64], green: [52, 160, 72], yellow: [236, 196, 30], plain: [200, 226, 240] };
  function tintOpts(col, other) {
    return [{ id: 'tint', name: 'Tinged with ' + col }, { id: 'white', name: 'Still pure white' }, { id: 'other', name: 'Bright ' + other + ' all over' }];
  }
  var SETS = [
    { id: 'blue', name: 'Blue water', dye: 'blue', right: 'tint', opts: tintOpts('blue', 'red'), later: 'a day later',
      ask: 'A white carnation stands in a glass of blue water. What will its petals look like a day later?',
      says: 'Tinged with blue! The blue water moves up thin tubes in the stem to the petals. There the water evaporates into the air, and the blue is left behind.' },
    { id: 'red', name: 'Red water', dye: 'red', right: 'tint', opts: tintOpts('red', 'green'), later: 'a day later',
      ask: 'A white carnation stands in a glass of red water. What will its petals look like a day later?',
      says: 'Tinged with red! The red water travels up the stem to the flower, and the colour stays in the petals when the water evaporates.' },
    { id: 'green', name: 'Green water', dye: 'green', right: 'tint', opts: tintOpts('green', 'yellow'), later: 'a day later',
      ask: 'A white carnation stands in a glass of green water. What will its petals look like a day later?',
      says: 'Tinged with green! Water travels from the bottom of the stem up to the leaves and flowers, carrying the colour with it.' },
    { id: 'plain', name: 'Plain water', dye: 'plain', right: 'white', later: 'a day later',
      opts: [{ id: 'white', name: 'Still white' }, { id: 'tint', name: 'Tinged with blue' }, { id: 'dry', name: 'Brown and dry' }],
      ask: 'A white carnation stands in plain water, with no colour added. What will its petals look like a day later?',
      says: 'Still white! It takes up the water just the same, but there is no colour to leave behind. A plain one shows it was the colouring that changed the others.' },
    { id: 'split', name: 'A split stem', dye: 'split', right: 'two', later: 'a day later',
      opts: [{ id: 'two', name: 'Partly blue, partly yellow' }, { id: 'mix', name: 'Green all over' }, { id: 'white', name: 'Still pure white' }],
      ask: 'The bottom of a white carnation\u2019s stem is split in two. One half stands in blue water, the other in yellow. What will the petals look like?',
      says: 'Partly blue, partly yellow! The tiny tubes run all the way up the stem, so each half carries its own colour to its own part of the flower.' },
    { id: 'empty', name: 'No water', dye: 'none', right: 'wilt', later: 'a few days later',
      opts: [{ id: 'wilt', name: 'Droopy and wilting' }, { id: 'tint', name: 'Tinged with blue' }, { id: 'fresh', name: 'Just as fresh as now' }],
      ask: 'A white carnation stands in an empty glass, with no water at all. What will it look like a few days later?',
      says: 'Droopy and wilting! Without water, a plant dries out, loses its strength and begins to wilt.' },
    { id: 'level', name: 'The water level', dye: 'blue', right: 'down', later: 'a day or two later',
      opts: [{ id: 'down', name: 'It goes down' }, { id: 'up', name: 'It goes up' }, { id: 'same', name: 'It stays the same' }],
      ask: 'You mark the water level on a glass of blue water with a white carnation in it. What happens to the level a day or two later?',
      says: 'It goes down! The carnation takes up water through its stem, so there is less left in the glass.' },
    { id: 'spots', name: 'Two hours on', dye: 'red', right: 'edges', later: 'two hours later',
      opts: [{ id: 'edges', name: 'In spots near the petal edges' }, { id: 'all', name: 'All over every petal at once' }, { id: 'leaf', name: 'Only on the leaves' }],
      ask: 'A white carnation has stood in red water for just two hours. Where does the red show first?',
      says: 'In spots near the petal edges! The water evaporates there, so the colour gathers at the edges first. By the next day the whole flower is tinged.' }
  ];
  var RUN = 3.4, HOLD = 2.4;

  var QS = [
    { id: 'roots', q: 'How does a plant in the ground take in the water it needs?',
      opts: ['Its roots soak it up from the soil', 'Its leaves soak up the rain', 'Its flowers catch the raindrops'], right: 0,
      why: 'Plants use their roots to absorb the water they need from the soil.' },
    { id: 'stem', q: 'What are the jobs of a stem?',
      opts: ['Holding the plant up, and carrying water', 'Making the seeds and the pollen', 'Soaking up water from the soil'], right: 0,
      why: 'A stem supports the plant, and transports water and nutrients.' },
    { id: 'way', q: 'Which way does water travel in a plant?',
      opts: ['From the roots up to the leaves and flowers', 'From the flowers down to the roots', 'From the leaves down to the roots'], right: 0,
      why: 'Water travels from the roots, up the stem, to the leaves and flowers.' },
    { id: 'leaves', q: 'Can leaves and flowers take in water for the plant?',
      opts: ['No, the roots take it in', 'Yes, that is how plants drink', 'Only when it is raining hard'], right: 0,
      why: 'Leaves and flowers cannot take in water. The roots take it in, and the stem carries it up.' },
    { id: 'tubes', q: 'What carries the water up a stem?',
      opts: ['Thin tubes inside the stem', 'Tiny animals living in the stem', 'The wind blowing on the stem'], right: 0,
      why: 'The water moves up through thin tubes inside the stem.' },
    { id: 'transp', q: 'What is it called when water from leaves and petals evaporates?',
      opts: ['Transpiration', 'Condensation', 'Pollination'], right: 0,
      why: 'Transpiration is when the water from leaves and flower petals evaporates into the air.' },
    { id: 'trial', q: 'Some dyes and flowers change faster than others. How can you find out how long yours needs?',
      opts: ['Try a test run first', 'Guess, and check it next year', 'Use the brightest colour you have'], right: 0,
      why: 'Different dyes and plants take different amounts of time to change, so a test run first shows how long is needed.' },
    { id: 'observe', q: 'How can you find out how a plant changes?',
      opts: ['Observe it over time', 'Look at it once, very quickly', 'Guess from the colour of its pot'], right: 0,
      why: 'Changes in plants can be observed over time.' }
  ];

  GG.FLOWERDYE_FACTS = [
    'Plants use their roots to soak up the water they need from the soil.',
    'A stem holds a plant up, and it carries water and nutrients around the plant.',
    'Water travels from the roots, up the stem, to the leaves and flowers. Leaves and flowers cannot take in water themselves.',
    'Coloured water moves up thin tubes in a stem. A white carnation standing in it takes on the colour, first in spots near the edges of its petals.',
    'When the water reaches the leaves and petals, it evaporates into the air and the colour is left behind. This is called transpiration.',
    'Split the bottom of a stem in two and stand each half in a different colour, and you can make a carnation of more than one colour.',
    'Without water, a plant dries out, loses its strength and begins to wilt.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function setOf(id) { for (var i = 0; i < SETS.length; i++) if (SETS[i].id === id) return SETS[i]; return null; }
  function optOf(S, id) { for (var i = 0; i < S.opts.length; i++) if (S.opts[i].id === id) return S.opts[i]; return S.opts[0]; }
  function rgb(a, k) { return 'rgba(' + a[0] + ',' + a[1] + ',' + a[2] + ',' + k + ')'; }
  /* today's three: never all three of the coloured-water ones */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('flowerdye-order', SETS.length) : SETS.map(function (x, i) { return i; }), out = [], i;
    var tint = function (S) { return S.right === 'tint'; };
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = SETS[o[i]];
      if (out.length === PER_DAY - 1 && tint(T) && out.every(tint)) continue;
      out.push(T);
    }
    return out;
  }

  var TOP = 336;   // the table top
  /* a glass from x0 to x1, water up to wy (or none) */
  function glass(c, x0, x1, wy, col) {
    if (col && wy < TOP) { c.fillStyle = rgb(col, 0.78); c.fillRect(x0 + 3, wy, x1 - x0 - 6, TOP - wy - 3); c.fillStyle = rgb([255, 255, 255], 0.35); c.fillRect(x0 + 3, wy, x1 - x0 - 6, 3); }
    c.strokeStyle = 'rgba(120,150,170,0.9)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x0, 214); c.lineTo(x0 + 2, TOP); c.lineTo(x1 - 2, TOP); c.lineTo(x1, 214); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x0 + 6, 222, 5, 100);
  }
  /* a carnation's head at (x, y): frilly white petals; tint: the colour on the left half and right half, with how much at the edges and all over */
  function head(c, x, y, s, colL, colR, edge, all, droop) {
    var i, k;
    c.save(); c.translate(x, y); c.rotate(droop || 0); c.scale(s, s);
    c.fillStyle = '#4f9a3a'; c.beginPath(); c.moveTo(-14, 22); c.lineTo(14, 22); c.lineTo(8, 40); c.lineTo(-8, 40); c.closePath(); c.fill();
    var grey = droop ? clamp(droop * 1.4, 0, 0.6) : 0;
    for (k = 0; k < 3; k++) {
      var r = 44 - k * 11, n = 16 - k * 3;
      for (i = 0; i < n; i++) {
        var a = i * TAU / n + k * 0.3, px = Math.cos(a) * r * 0.62, py = Math.sin(a) * r * 0.5 - k * 4;
        var left = px < 0, col = left ? colL : colR;
        var base = Math.round(250 - grey * 120), bg = Math.round(248 - grey * 110);
        c.fillStyle = 'rgb(' + base + ',' + bg + ',' + Math.round(242 - grey * 130) + ')'; ell(c, px, py, r * 0.42, r * 0.3, a);
        if (col && all > 0) { c.fillStyle = rgb(col, 0.5 * all); ell(c, px, py, r * 0.42, r * 0.3, a); }
        if (col && edge > 0 && k === 0) { c.fillStyle = rgb(col, 0.85 * edge); ell(c, px + Math.cos(a) * r * 0.2, py + Math.sin(a) * r * 0.16, r * 0.16, r * 0.1, a); }
      }
    }
    c.restore();
  }
  function caption(c, text) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 20; c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(14, 352, w, 30);
    c.fillStyle = '#5a3a10'; c.fillText(text, 24, 367);
  }

  /* each set-up at time f (0 to 1); show: it plays */
  function scene(c, S, f, show) {
    var g = show ? f : 0, rise = ease(g / 0.45), dye = ease((g - 0.35) / 0.6), D = DYE[S.dye], i;
    c.fillStyle = '#f4efe6'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = '#e8e0d0'; for (i = 0; i < 6; i++) c.fillRect(0, 40 + i * 50, CW, 2);
    c.fillStyle = '#b8895a'; c.fillRect(0, TOP, CW, CH - TOP); c.fillStyle = '#a27448'; c.fillRect(0, TOP, CW, 5);
    /* the vase a little left of the middle, so the answer at the top right never covers the flower */
    c.save(); c.translate(-50, 0);
    if (S.id === 'split') {
      var BL = DYE.blue, YE = DYE.yellow;
      glass(c, 196, 276, 238, BL); glass(c, 324, 404, 238, YE);
      c.strokeStyle = '#4f9a3a'; c.lineWidth = 9;
      c.beginPath(); c.moveTo(300, 120); c.lineTo(300, 214); c.lineTo(240, 322); c.moveTo(300, 214); c.lineTo(360, 322); c.stroke();
      c.lineWidth = 3;
      var top2 = 322 - rise * 202;
      if (rise > 0) {
        /* each colour up its own half of the stem, then side by side up the rest */
        var yb = Math.max(top2, 214), up = (322 - yb) * 0.556;
        c.strokeStyle = rgb(BL, 0.9); c.beginPath(); c.moveTo(240, 322); c.lineTo(Math.min(297, 240 + up), yb); if (top2 < 214) c.lineTo(297, top2); c.stroke();
        c.strokeStyle = rgb(YE, 0.95); c.beginPath(); c.moveTo(360, 322); c.lineTo(Math.max(303, 360 - up), yb); if (top2 < 214) c.lineTo(303, top2); c.stroke();
      }
      head(c, 300, 96, 1.2, BL, YE, dye, dye, 0);
    } else if (S.id === 'empty') {
      glass(c, 256, 344, TOP, null);
      var dr = show ? ease(f) : 0;
      c.strokeStyle = 'rgb(' + Math.round(79 + 60 * dr) + ',' + Math.round(154 - 20 * dr) + ',' + Math.round(58 + 20 * dr) + ')'; c.lineWidth = 9;
      var hx = 300 + 110 * dr, hy = 110 + 120 * dr;
      c.beginPath(); c.moveTo(300, 330); c.quadraticCurveTo(300, 120 + 40 * dr, hx, hy); c.stroke();
      head(c, hx, hy, 1.2 - 0.15 * dr, null, null, 0, 0, 1.6 * dr);
      if (show && f > 0.6) { c.fillStyle = 'rgba(200,180,140,' + (f - 0.6) * 2 + ')'; ell(c, 380, 330, 10, 4, 0.4); ell(c, 420, 332, 8, 3, -0.3); }
    } else {
      var wy0 = 232, wy = S.id === 'level' ? wy0 + 30 * ease(g) : wy0;
      glass(c, 256, 344, wy, D);
      if (S.id === 'level') {
        c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(250, wy0); c.lineTo(268, wy0); c.stroke();
        c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = '#3a3a28'; c.fillText('the mark', 244, wy0);
      }
      c.strokeStyle = '#4f9a3a'; c.lineWidth = 9; c.beginPath(); c.moveTo(300, 330); c.lineTo(300, 120); c.stroke();
      c.fillStyle = '#4f9a3a'; c.save(); c.translate(300, 200); c.rotate(-0.6); ell(c, 26, 0, 30, 6); c.restore(); c.save(); c.translate(300, 168); c.rotate(0.6 + Math.PI); ell(c, 26, 0, 30, 6); c.restore();
      if (S.dye !== 'plain') { c.strokeStyle = rgb(D, 0.9); c.lineWidth = 3; c.beginPath(); c.moveTo(300, 330); c.lineTo(300, 330 - rise * 210); c.stroke(); }
      var edge = S.dye === 'plain' ? 0 : S.id === 'spots' ? ease((g - 0.35) / 0.4) * 0.8 : dye, all = S.dye === 'plain' || S.id === 'spots' ? 0 : dye;
      head(c, 300, 96, 1.2, S.dye === 'plain' ? null : D, S.dye === 'plain' ? null : D, edge, all, 0);
    }
    c.restore();
    if (show) caption(c, S.later);
    else { c.fillStyle = '#e09a10'; c.font = '800 54px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 520, 220); }
  }

  /* ------------------------------------------------------------------ */
  var FD = GG.FlowerDye = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, flowerdye: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    SETS: SETS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 71, 300, -1180, 4, true, 2); },
    labelOf: function () { return ['VASE', 'flower vase']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the flower vase' : 'Tap to look at today\u2019s flower vase';
    },

    /* ---------- in the world ---------- */
    /* a table with a glass of blue water and a white flower in it: painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 56;
      cv.width = 52 * S; cv.height = 60 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = 'rgba(58,110,224,0.8)'; c.fillRect(-6, -24, 12, 10);
        c.strokeStyle = 'rgba(120,150,170,0.9)'; c.lineWidth = 1; c.strokeRect(-6.5, -28, 13, 14);
        c.strokeStyle = '#4f9a3a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -15); c.lineTo(0, -44); c.stroke();
        c.fillStyle = '#ffffff'; ell(c, 0, -47, 6, 4.5); c.fillStyle = 'rgba(58,110,224,0.55)'; ell(c, -4, -48, 2, 1.5); ell(c, 4, -48, 2, 1.5); ell(c, 0, -51, 2, 1.5);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('fd-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var S = v.run || (v.stage === 'guess' ? this.nextSet() : null), t = -1;
      if (!S && v.last) S = setOf(v.last);
      if (!S) S = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === S.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, S, f, t >= 0); c.restore();
      if (t >= RUN) {
        var ok = G[S.id] === S.right;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(330, 42, 260, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(optOf(S, S.right).name + (ok ? '  \u2713' : '  \u2717'), 460, 59, 250);
      }
      /* the three set-ups along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === S ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.right; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(FD, {
    key: 'flowerdye', pre: 'fd', per: PER_DAY, order: order, qs: QS, facts: GG.FLOWERDYE_FACTS, next: 'nextSet',
    right: function (S) { return S.right; },
    choices: function (S) { return S.opts.map(function (A) { return { id: A.id, label: A.name, cls: 'wide' }; }); },
    ask: function (n, S) {
      return (n === 1 ? 'A plant takes up water through its stem. Put a white carnation in coloured water, and you can watch where the water goes. ' : '') +
        'Set-up ' + n + ' of 3: ' + S.ask;
    },
    run: 'Watch the water\u2026', more: 'And a question about how plants take up water:',
    rest: 'Those were today\u2019s three set-ups. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three set-ups for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the flower vase: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(FD, { key: 'flowerdye', pre: 'fd', hint: 'Near here there is a flower vase. What happens to a white flower in coloured water?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
