/* Guin's Garden - v1.126: What do plants need?

   A table with little pots of plants, and a calendar. Each day three plant
   tests come up, one at a time. Each one is a plant kept without one of
   the things plants need (light, water or warmth), or with all of them,
   for a week or so: a bean plant shut in a cardboard box, a seedling on a
   windowsill that nobody waters, the lawn in winter, a cactus left dry.
   She says how it will look when the time is up, then watches the week go
   by on the calendar, the plant changing as it goes.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "What plants need to grow and stay
     healthy": "Plants need water, light and a suitable temperature
     (warmth) in order to grow and stay healthy"; a botanist is "a
     scientist that studies plants"; to find out what happens with no
     light, put the plant in a cardboard box; to find out what happens with
     no water, "Keep the plant inside and never give it water".
   - Oak, "Plants without light": "Without light, plants will grow taller
     at first, leaves lose their green colour and turn yellow or white"; a
     plant given water and warmth in a dark room for a week "will grow
     taller and turn yellow"; misconception: that a plant without light
     will grow less, rather than taller at first; such a plant can become
     healthy again if it is put somewhere light.
   - Oak, "Plants without water": "Without water, a plant can dry out, drop
     leaves, lose its strength and begin to wilt"; after one week with no
     water a plant "looks dull and begins to wilt", after one month it "is
     dry, crispy, floppy and wilted"; you might know a plant needs water
     when "The soil feels dry"; a cactus can grow in very dry conditions,
     with a large thick stem "to store water", long roots, and small leaves
     or spines that stop it losing water; different plants can survive
     without water for different amounts of time.
   - Oak, "Plants without warmth": "A plant without warmth may not grow
     fully and could eventually die"; the roots stop growing; "Grass stops
     growing in winter when it is colder"; very few plants grow in
     Antarctica because it is too cold; a plant can grow again once it is
     back somewhere warm.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.plantneeds = { days, right (days with all three right),
   best, day, got (that day's answers: test id -> 'green', 'pale', 'wilt'
   or 'stop'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the fossil table */
  var WAIT = 1635;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var LOOKS = {
    green: 'Green and strong', pale: 'Tall and yellow', wilt: 'Dry and droopy', stop: 'Stopped growing'
  };
  /* how each look ends up: height, how green (1) or yellow (0), droop, leaves left */
  var ENDS = {
    green: { h: 150, g: 1, dr: 0, n: 8 },
    pale: { h: 196, g: 0, dr: 0.12, n: 6 },
    wilt: { h: 104, g: 0.55, dr: 1, n: 3 },
    stop: { h: 100, g: 0.85, dr: 0.25, n: 6 }
  };
  var START = { h: 100, g: 1, dr: 0, n: 6 };
  var TESTS = [
    { id: 'box', name: 'In a box', scene: 'box', ans: 'pale', opts: ['green', 'pale', 'wilt'], days: 7,
      ask: 'A bean plant is shut in a cardboard box for a week. It gets water, and it is warm, but no light gets in. How will it look?',
      says: 'Tall and yellow! Without light, a plant grows taller at first, and its leaves lose their green colour and turn yellow.' },
    { id: 'cupboard', name: 'In the cupboard', scene: 'cupboard', ans: 'pale', opts: ['pale', 'stop', 'green'], days: 7,
      ask: 'A sunflower seedling goes in a dark cupboard for a week, watered and warm. How will it look?',
      says: 'Tall and yellow! In the dark it grows taller, not shorter, and turns yellow. Put back in the light, it can become healthy again.' },
    { id: 'dry', name: 'Never watered', scene: 'sill', ans: 'wilt', opts: ['wilt', 'green', 'pale'], days: 7,
      ask: 'A plant sits on a sunny windowsill for a week, but nobody waters it. How will it look?',
      says: 'Dry and droopy! After a week with no water, it looks dull and begins to wilt. Watered soon, it can recover.' },
    { id: 'month', name: 'A month dry', scene: 'sill', ans: 'wilt', opts: ['pale', 'wilt', 'green'], days: 30,
      ask: 'This plant on the windowsill has no water for a whole month. How will it look?',
      says: 'Dry and droopy! After a month with no water, it is dry, crispy, floppy and wilted, and it has dropped leaves.' },
    { id: 'winter', name: 'The lawn in winter', scene: 'winter', ans: 'stop', opts: ['pale', 'stop', 'wilt'], days: 7,
      ask: 'In summer the grass needs cutting every week. What happens to it in a cold week in winter?',
      says: 'Stopped growing! Grass stops growing in winter, when it is colder. Plants need warmth to grow.' },
    { id: 'cold', name: 'Out in the cold', scene: 'cold', ans: 'stop', opts: ['green', 'pale', 'stop'], days: 7,
      ask: 'A plant that likes warmth is left outside on a frosty step for a week, with light and water. How will it look?',
      says: 'Stopped growing! Without warmth a plant cannot grow fully: its roots stop growing too. Very cold, it could die.' },
    { id: 'sunny', name: 'On the windowsill', scene: 'sill', ans: 'green', opts: ['wilt', 'stop', 'green'], days: 7,
      ask: 'A plant sits on a sunny windowsill in a warm room, and it is watered when the soil feels dry. How will it look?',
      says: 'Green and strong! It has water, light and warmth, everything a plant needs to grow and stay healthy.' },
    { id: 'cactus', name: 'A dry cactus', scene: 'cactus', ans: 'green', opts: ['wilt', 'green', 'pale'], days: 7,
      ask: 'A cactus sits on a sunny windowsill for a week, and nobody waters it. How will it look?',
      says: 'Green and strong! A cactus stores water in its thick stem, and its spines stop it losing water, so it can go much longer without.' }
  ];
  /* the week goes by for this long, then the picture holds */
  var RUN = 3.0, HOLD = 2.4;

  var QS = [
    { id: 'need', q: 'What do plants need to grow and stay healthy?',
      opts: ['Water, light and warmth', 'Rocks and worms', 'A plant pot'], right: 0,
      why: 'Plants need water, light and a suitable temperature (warmth) to grow and stay healthy.' },
    { id: 'dark', q: 'A plant is kept in the dark for a week. What happens at first?',
      opts: ['It grows taller and turns yellow', 'It grows shorter and greener', 'Nothing at all'], right: 0,
      why: 'Without light, a plant grows taller at first, and its leaves turn yellow or white.' },
    { id: 'help', q: 'How could you help a plant that has been kept in the dark?',
      opts: ['Put it somewhere light', 'Give it lots more water', 'Put it somewhere cold'], right: 0,
      why: 'Put it somewhere light: if it has not been in the dark too long, it can become healthy again.' },
    { id: 'soil', q: 'How might you know that a plant needs water?',
      opts: ['The soil feels dry', 'The leaves are shiny', 'It has a flower'], right: 0,
      why: 'If the soil feels dry, the plant may need water. Different plants need different amounts.' },
    { id: 'cactus', q: 'How does a cactus\u2019s thick stem help it in dry places?',
      opts: ['It stores water', 'It keeps it warm', 'It makes it taller'], right: 0,
      why: 'A cactus stores water in its large, thick stem, and its long roots reach down to find more.' },
    { id: 'test', q: 'To find out what happens to a plant with no water, what should you do?',
      opts: ['Keep it inside and never water it', 'Put it outside in the rain', 'Water it once a week'], right: 0,
      why: 'Keep it inside and never water it, and keep everything else the same: it still needs light and warmth.' },
    { id: 'who', q: 'What do we call a scientist who studies plants?',
      opts: ['A botanist', 'A palaeontologist', 'An astronaut'], right: 0,
      why: 'A botanist is a scientist who studies plants.' }
  ];

  GG.PLANTNEEDS_FACTS = [
    'Plants are living things. They need water, light and warmth to grow and stay healthy.',
    'Without light, a plant grows taller at first, and its leaves lose their green colour and turn yellow or white.',
    'Without water, a plant dries out, drops leaves, loses its strength and wilts. After a week it looks dull; after a month it is dry and crispy.',
    'Without warmth, a plant cannot grow fully, and its roots stop growing. That is why grass stops growing in winter.',
    'A plant that has gone without can often get better, if it gets what it needs again soon.',
    'A cactus can live in very dry places: it stores water in its thick stem, its long roots look for water, and its spines stop it losing water.',
    'To test what a plant needs, take away just one thing and keep everything else the same.',
    'A botanist is a scientist who studies plants.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function testOf(id) { for (var i = 0; i < TESTS.length; i++) if (TESTS[i].id === id) return TESTS[i]; return null; }
  function choicesOf(T) { return T.opts.map(function (id) { return { id: id, label: LOOKS[id] }; }); }
  /* today's three, in the day's own order: three different answers */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('plantneeds-order', TESTS.length) : TESTS.map(function (x, i) { return i; }), out = [], skip = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = TESTS[o[i]];
      if (out.some(function (U) { return U.ans === T.ans; })) { skip.push(T); continue; }
      out.push(T);
    }
    for (i = 0; out.length < PER_DAY && i < skip.length; i++) out.push(skip[i]);
    return out;
  }
  function label(c, s, x, y, col, mw) {
    c.fillStyle = col || '#3a3020'; c.font = '700 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y, mw || 200);
  }
  function rgb(a, b, t) { return 'rgb(' + Math.round(lerp(a[0], b[0], t)) + ',' + Math.round(lerp(a[1], b[1], t)) + ',' + Math.round(lerp(a[2], b[2], t)) + ')'; }
  var GREEN = [70, 150, 58], YELLOW = [226, 214, 104], DULL = [130, 140, 80];

  /* a plant in a pot at (x, y), the top of the soil, in state S */
  function drawPot(c, x, y) {
    c.fillStyle = '#c0643a';
    c.beginPath(); c.moveTo(x - 40, y - 6); c.lineTo(x + 40, y - 6); c.lineTo(x + 30, y + 56); c.lineTo(x - 30, y + 56); c.closePath(); c.fill();
    c.fillStyle = '#d4784a'; c.fillRect(x - 44, y - 12, 88, 14);
    c.fillStyle = '#5a3a24'; ell(c, x, y - 6, 38, 6);
  }
  function drawPlant(c, x, y, S, pale) {
    var col = S.g >= 0.999 ? rgb(GREEN, GREEN, 0) : (pale ? rgb(YELLOW, GREEN, S.g) : rgb(DULL, GREEN, S.g));
    var tipX = x + S.dr * 70, tipY = y - S.h + S.dr * S.h * 0.55;
    c.strokeStyle = col; c.lineWidth = pale ? 4 : 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x, y - S.h * 0.75, tipX, tipY); c.stroke();
    var n = Math.round(S.n);
    for (var i = 0; i < n; i++) {
      var t = 0.3 + 0.7 * (i + 1) / (n + 1), side = i % 2 ? 1 : -1;
      /* a point on the stem */
      var u = 1 - t, px = u * u * x + 2 * u * t * x + t * t * tipX, py = u * u * y + 2 * u * t * (y - S.h * 0.75) + t * t * tipY;
      var L = (pale ? 16 : 22) * (1 - t * 0.3), ang = side * (0.6 + S.dr * 0.9) + (side > 0 ? 0 : Math.PI);
      c.fillStyle = col;
      ell(c, px + Math.cos(ang) * L, py + Math.sin(ang) * L * 0.6 + S.dr * 10, L, L * 0.42, ang + (side > 0 ? 0.3 : -0.3) + S.dr * side * 0.6);
    }
    /* leaves it has dropped lie on the soil */
    for (var j = 0; j < 6 - n && n < 6; j++) { c.fillStyle = 'rgba(150,120,60,0.9)'; ell(c, x - 26 + j * 18, y - 2, 11, 4, 0.2 * (j % 2 ? 1 : -1)); }
  }
  function drawCactus(c, x, y) {
    c.fillStyle = '#4a8a4a';
    c.beginPath(); c.moveTo(x - 20, y); c.lineTo(x - 20, y - 90); c.quadraticCurveTo(x, y - 112, x + 20, y - 90); c.lineTo(x + 20, y); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 18, y - 40); c.lineTo(x + 40, y - 40); c.lineTo(x + 40, y - 70); c.quadraticCurveTo(x + 48, y - 80, x + 54, y - 70); c.lineTo(x + 54, y - 30); c.lineTo(x + 18, y - 26); c.fill();
    c.strokeStyle = '#e8e0c0'; c.lineWidth = 1.5;
    for (var i = 0; i < 9; i++) { var sy = y - 12 - i * 10; c.beginPath(); c.moveTo(x - 20, sy); c.lineTo(x - 28, sy - 3); c.moveTo(x + 20, sy - 5); c.lineTo(x + 28, sy - 8); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(x - 12, y - 88, 6, 80);
  }
  /* the room with its window, sunny or not */
  function drawRoom(c, sun) {
    c.fillStyle = '#f2e6cc'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = sun ? '#a8d8f8' : '#c0c8d0'; c.fillRect(150, 50, 300, 200);
    if (sun) { c.fillStyle = '#ffd84a'; ell(c, 400, 92, 26, 26); }
    c.strokeStyle = '#ffffff'; c.lineWidth = 10; c.strokeRect(150, 50, 300, 200);
    c.beginPath(); c.moveTo(300, 50); c.lineTo(300, 250); c.stroke();
    c.fillStyle = '#c8a070'; c.fillRect(120, 250, 360, 18);
    c.fillStyle = '#e8dcc0'; c.fillRect(0, 268, CW, CH - 268);
  }
  function drawLawn(c, frost) {
    c.fillStyle = frost ? '#c8d4e0' : '#a8d8f8'; c.fillRect(0, 0, CW, 180);
    c.fillStyle = frost ? '#9ab09a' : '#6aaa4a'; c.fillRect(0, 180, CW, CH - 180);
    var s = 5;
    for (var i = 0; i < 110; i++) {
      s = (s * 9301 + 49297) % 233280; var u = s / 233280; s = (s * 9301 + 49297) % 233280; var w = s / 233280;
      var gx = u * CW, gy = 190 + w * 200;
      c.strokeStyle = frost ? '#b4c4ae' : '#4a8a3a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + 2, gy - 10); c.stroke();
    }
  }

  /* ------------------------------------------------------------------ */
  var PN = GG.PlantNeeds = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, plantneeds: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TESTS: TESTS, LOOKS: LOOKS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 53, -1180, 300, 4, true, 2); },
    labelOf: function () { return ['GROW', 'plant test']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the plant test' : 'Tap to look at today\u2019s plant test';
    },

    /* ---------- in the world ---------- */
    /* a table with three little pots on it, painted once */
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
        [-12, 0, 12].forEach(function (px, i) {
          c.fillStyle = ['#4a9a3a', '#d8cc60', '#7a8a4a'][i];
          ell(c, px - 2.4, -24 - (i === 1 ? 4 : 0), 2.6, 1.4, -0.4); ell(c, px + 2.4, -22 - (i === 1 ? 4 : 0), 2.6, 1.4, 0.4);
          c.strokeStyle = c.fillStyle; c.lineWidth = 0.9; c.beginPath(); c.moveTo(px, -18); c.lineTo(px + (i === 2 ? 3 : 0), -27 - (i === 1 ? 5 : 0)); c.stroke();
          c.fillStyle = '#c0643a'; c.beginPath(); c.moveTo(px - 4, -19); c.lineTo(px + 4, -19); c.lineTo(px + 3, -14); c.lineTo(px - 3, -14); c.closePath(); c.fill();
        });
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('pn-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* which test is on show: the one running, else the next, else the last one done */
      var T = v.run || (v.stage === 'guess' ? this.nextTest() : null), t = -1;
      if (!T && v.last) T = testOf(v.last);
      if (!T) T = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === T.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, k = ease(f / 0.8);
      var E = ENDS[T.ans], S = { h: lerp(START.h, E.h, k), g: lerp(START.g, E.g, k), dr: lerp(START.dr, E.dr, k), n: lerp(START.n, E.n, k) };
      var px = 300, py = 262;
      if (T.scene === 'winter') {
        drawLawn(c, true);
        /* a ruler beside the grass: the same height all week */
        c.fillStyle = '#f0d060'; c.fillRect(380, 200, 18, 120);
        c.fillStyle = '#5a4a20'; for (i = 0; i < 12; i++) c.fillRect(380, 204 + i * 10, i % 5 ? 6 : 10, 1.5);
        c.strokeStyle = '#3e6a3a'; c.lineWidth = 3;
        for (i = 0; i < 16; i++) { c.beginPath(); c.moveTo(220 + i * 10, 320); c.lineTo(222 + i * 10, 296); c.stroke(); }
        c.fillStyle = 'rgba(255,255,255,0.7)'; for (i = 0; i < 30; i++) ell(c, 30 + (i * 97) % 540, 200 + (i * 53) % 180, 2, 2);
      } else if (T.scene === 'cold') {
        drawLawn(c, true);
        c.fillStyle = '#b8b0a8'; c.fillRect(170, 300, 260, 40);
        drawPot(c, px, py); drawPlant(c, px, py - 6, S, false);
        c.fillStyle = 'rgba(255,255,255,0.75)'; for (i = 0; i < 24; i++) ell(c, 20 + (i * 113) % 560, 20 + (i * 71) % 200, 2.4, 2.4);
      } else {
        drawRoom(c, T.scene !== 'cupboard');
        if (T.scene === 'cupboard') {
          c.fillStyle = '#3a2a1e'; c.fillRect(170, 90, 260, 220);
          c.fillStyle = '#6a4a30'; c.fillRect(430, 90, 70, 220);
        }
        if (T.scene === 'box') {
          /* the box, with its front cut away so she can see in */
          c.fillStyle = '#c8a068'; c.fillRect(186, 40, 228, 290);
          c.fillStyle = '#b08850'; c.fillRect(176, 30, 248, 18);
          c.fillStyle = '#2a2018'; c.fillRect(206, 70, 188, 240);
        }
        if (T.scene === 'cactus') { drawPot(c, px, py); drawCactus(c, px, py - 6); }
        else { drawPot(c, px, py); drawPlant(c, px, py - 6, S, T.ans === 'pale'); }
        if (T.scene === 'box') { c.fillStyle = 'rgba(20,14,10,0.22)'; c.fillRect(206, 70, 188, 240); c.fillStyle = '#c8a068'; c.fillRect(186, 310, 228, 20); }
        if (T.scene === 'cupboard') { c.fillStyle = 'rgba(20,14,10,0.3)'; c.fillRect(170, 90, 260, 220); }
      }
      /* the calendar: day 1 to the last day */
      var dayN = t < 0 ? 1 : 1 + Math.floor(k * (T.days - 1) + 0.0001);
      c.fillStyle = '#ffffff'; c.fillRect(492, 44, 92, 72);
      c.fillStyle = '#d04a3a'; c.fillRect(492, 44, 92, 22);
      c.fillStyle = '#ffffff'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('DAY', 538, 56, 80);
      c.fillStyle = '#3a3020'; c.font = '800 30px Nunito, sans-serif'; c.fillText(String(dayN), 538, 92, 80);
      if (t >= 0 && f >= 1) {
        var said = this.got()[T.id], ok = said === T.ans;
        c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(160, 362, 280, 30);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(LOOKS[T.ans] + (ok ? '  \u2713' : '  \u2717'), 300, 378, 260);
      }
      /* the three tests along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(tx - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 19, done ? 160 : 174);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 78, 19); }
      }
    }
  };
  GG.pickTable(PN, {
    key: 'plantneeds', pre: 'pn', per: PER_DAY, order: order, qs: QS, facts: GG.PLANTNEEDS_FACTS, next: 'nextTest',
    right: function (T) { return T.ans; },
    choices: function (T) { return choicesOf(T); },
    ask: function (n, T) {
      return (n === 1 ? 'Plants need water, light and warmth to grow and stay healthy. What happens when one is missing? ' : '') +
        'Test ' + n + ' of 3: ' + T.ask;
    },
    run: 'The days go by\u2026', more: 'And a question about plants:',
    rest: 'Those were today\u2019s three tests. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three tests for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the plant test: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(PN, { key: 'plantneeds', pre: 'pn', hint: 'Near here there is a table with little pots of plants. What do plants need to grow?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
