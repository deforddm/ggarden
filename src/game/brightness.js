/* Guin's Garden - v1.133: Brighter or dimmer?

   A board with a circuit on it: cells, bulbs in holders and wires, and a
   light sensor beside it that measures how bright the first bulb is. Each
   day three changes are tried, one at a time: another cell, one cell
   taken away, a second bulb, one bulb taken away, the bulb moved nearer
   the cell, a cell with a higher or a lower voltage, or a bigger cell with
   the same voltage. Before each one she says whether the bulb will be
   brighter, dimmer or just the same. Then the change is made, the bulbs
   glow, and the light sensor shows the brightness before and after.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Investigating voltage": voltage is
     a measure of the size of the push a cell gives; the V on a cell stands
     for volts; changing the voltage of the cells changes the brightness of
     a bulb, lower voltage dimmer, higher voltage brighter; a voltage that
     is too high can make a bulb burn out or blow; adding another 1.5 V
     cell makes the bulb brighter; removing cells makes the voltage go
     down; brightness can be measured with a light sensor and a data
     logger, in lux; the voltage cannot be predicted from the size of a
     cell (misconception: that voltage is proportional to size).
   - Oak, "Variables in electric circuits": adding bulbs shares the voltage
     among them, so the bulbs are dimmer; removing bulbs makes a bulb
     brighter; a bulb is the same brightness wherever it is placed in a
     circuit; only change one variable at a time, so you can tell what
     caused an effect.
   - Oak, "Changing the volume of buzzers": increasing the number and
     voltage of cells increases the electrical push; adding components or
     removing cells makes a bulb dimmer.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.brightness = { days, right (days with all three
   right), best, day, got (that day's answers: change id -> 'brighter',
   'dimmer' or 'same'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the material workbench */
  var WAIT = 1845;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var ANSWERS = [
    { id: 'brighter', name: 'Brighter' },
    { id: 'dimmer', name: 'Dimmer' },
    { id: 'same', name: 'The same' }
  ];
  /* each change: the circuit before (a) and after (b): its cells (volts
     each, and how big each is drawn), its bulbs, and where the first bulb is */
  var CHANGES = [
    { id: 'addcell', name: 'Another cell', ans: 'brighter',
      a: { cells: [1.5], bulbs: 1 }, b: { cells: [1.5, 1.5], bulbs: 1 },
      ask: 'One 1.5 volt cell lights the bulb. What if another 1.5 volt cell is added?',
      says: 'Brighter! Two cells give a bigger push than one, so the bulb glows brighter.' },
    { id: 'takecell', name: 'One cell less', ans: 'dimmer',
      a: { cells: [1.5, 1.5], bulbs: 1 }, b: { cells: [1.5], bulbs: 1 },
      ask: 'Two 1.5 volt cells light the bulb. What if one of them is taken away?',
      says: 'Dimmer! With one cell fewer the voltage goes down, so there is less push, and the bulb is dimmer.' },
    { id: 'addbulb', name: 'Another bulb', ans: 'dimmer',
      a: { cells: [1.5, 1.5], bulbs: 1 }, b: { cells: [1.5, 1.5], bulbs: 2 },
      ask: 'Two cells light one bulb. What if a second bulb is added into the circuit?',
      says: 'Dimmer! The voltage is shared out between the two bulbs, so each one is dimmer.' },
    { id: 'takebulb', name: 'One bulb less', ans: 'brighter',
      a: { cells: [1.5, 1.5], bulbs: 2 }, b: { cells: [1.5, 1.5], bulbs: 1 },
      ask: 'Two cells light two bulbs. What if one bulb is taken out?',
      says: 'Brighter! Now the bulb that is left does not have to share the voltage.' },
    { id: 'move', name: 'Bulb moved', ans: 'same',
      a: { cells: [1.5], bulbs: 1 }, b: { cells: [1.5], bulbs: 1, near: true },
      ask: 'One cell lights a bulb. What if the bulb is moved to another place in the circuit, closer to the cell?',
      says: 'The same! A bulb is just as bright wherever it is in the circuit.' },
    { id: 'higher', name: 'Higher voltage', ans: 'brighter',
      a: { cells: [1.5], bulbs: 1 }, b: { cells: [3], bulbs: 1 },
      ask: 'A 1.5 volt cell lights the bulb. What if it is swapped for a 3 volt battery?',
      says: 'Brighter! A higher voltage gives a bigger push. (A voltage much too high for a bulb can make it blow, though.)' },
    { id: 'lower', name: 'Lower voltage', ans: 'dimmer',
      a: { cells: [3], bulbs: 1 }, b: { cells: [1.5], bulbs: 1 },
      ask: 'A 3 volt battery lights the bulb. What if it is swapped for a 1.5 volt cell?',
      says: 'Dimmer! A lower voltage gives a smaller push, so the bulb is dimmer.' },
    { id: 'bigcell', name: 'A bigger cell', ans: 'same',
      a: { cells: [1.5], bulbs: 1 }, b: { cells: [1.5], bulbs: 1, big: true },
      ask: 'A small 1.5 volt cell lights the bulb. What if it is swapped for a much bigger cell, also 1.5 volts?',
      says: 'The same! It is the voltage that matters, not the size of the cell. Both are 1.5 volts.' }
  ];
  /* the change is made, the bulbs glow and the sensor reads for this long, then it holds */
  var RUN = 2.8, HOLD = 2.4;

  var QS = [
    { id: 'volt', q: 'What is voltage?',
      opts: ['The size of the push a cell gives', 'How big a cell is', 'How long the wires in the circuit are'], right: 0,
      why: 'Voltage is a measure of the size of the push a cell gives to a circuit.' },
    { id: 'v', q: 'What does the V on a cell stand for?',
      opts: ['Volts', 'Very', 'Vibrations'], right: 0,
      why: 'V stands for volts, the unit voltage is measured in.' },
    { id: 'lux', q: 'What unit is the brightness of light measured in?',
      opts: ['Lux', 'Volts', 'Newtons'], right: 0,
      why: 'Brightness is measured in lux, with a light sensor and a data logger.' },
    { id: 'blow', q: 'What can make a bulb blow?',
      opts: ['A voltage that is too high', 'A wire that is too short', 'Too much daylight'], right: 0,
      why: 'A voltage that is too high can make a bulb burn out, or blow.' },
    { id: 'size', q: 'Does a bigger cell always have a higher voltage?',
      opts: ['No: you have to read its voltage', 'Yes, always', 'Only if it is heavy'], right: 0,
      why: 'No. You cannot tell the voltage from the size of a cell. Read the number of volts on it.' },
    { id: 'share', q: 'Why are two bulbs dimmer than one?',
      opts: ['They share the voltage', 'They get in each other\u2019s light', 'They get too hot'], right: 0,
      why: 'Adding bulbs shares the voltage between them, so each bulb is dimmer.' },
    { id: 'where', q: 'Does it matter where the bulb goes in a circuit?',
      opts: ['No, it is just as bright anywhere', 'Yes, nearest the cell is brightest', 'Yes, furthest is brightest'], right: 0,
      why: 'A bulb is the same brightness wherever it is placed in the circuit.' },
    { id: 'fair', q: 'Why change only one thing at a time in a test?',
      opts: ['So you know what caused the change', 'So it is quicker', 'So it uses fewer bulbs and cells and wires'], right: 0,
      why: 'Changing one variable at a time lets you work out what caused the effect.' }
  ];

  GG.BRIGHT_FACTS = [
    'Voltage is the size of the push a cell gives to a circuit. It is measured in volts, V.',
    'More cells, or a cell with a higher voltage, give a bigger push, and a bulb glows brighter.',
    'Fewer cells, or a lower voltage, make a bulb dimmer.',
    'Adding more bulbs shares the voltage between them, so each bulb is dimmer.',
    'A bulb is just as bright wherever it is in the circuit.',
    'You cannot tell a cell\u2019s voltage from its size. A voltage that is too high can make a bulb blow.',
    'Brightness can be measured with a light sensor and a data logger, in lux.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function changeOf(id) { for (var i = 0; i < CHANGES.length; i++) if (CHANGES[i].id === id) return CHANGES[i]; return null; }
  function answerOf(id) { for (var i = 0; i < ANSWERS.length; i++) if (ANSWERS[i].id === id) return ANSWERS[i]; return ANSWERS[0]; }
  /* how bright a bulb is, for the picture only: the push shared between the bulbs */
  function glow(S) {
    var v = 0; S.cells.forEach(function (x) { v += x; });
    return v / S.bulbs / 3;
  }
  /* today's three, in the day's own order: three different answers */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('brightness-order', CHANGES.length) : CHANGES.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = CHANGES[o[i]];
      if (!out.some(function (U) { return U.ans === P.ans; })) out.push(P);
    }
    return out;
  }

  /* the loop of wire: cells along the top, bulbs along the bottom */
  var LX0 = 90, LX1 = 400, LY0 = 112, LY1 = 290;
  function drawCell(c, x, y, volts, big) {
    var w = volts > 2 ? 92 : big ? 96 : 62, h = big ? 50 : 32;
    c.fillStyle = volts > 2 ? '#3a6ad0' : big ? '#d08a2a' : '#4aa04a';
    c.fillRect(x - w / 2, y - h / 2, w, h);
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(x - w / 2, y - h / 2 + 3, w, 5);
    c.fillStyle = '#b8b8b8'; c.fillRect(x + w / 2, y - 6, 7, 12);
    c.fillStyle = '#ffffff'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText((volts > 2 ? '3' : '1.5') + ' V', x - 2, y + 1);
  }
  function drawBulb(c, x, y, g, a) {
    var r = 40 + 50 * clamp(g, 0, 1.2);
    if (g > 0.02) {
      var gr = c.createRadialGradient(x, y - 22, 4, x, y - 22, r);
      gr.addColorStop(0, 'rgba(255,240,150,' + (0.85 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,240,150,0)');
      c.fillStyle = gr; c.fillRect(x - r, y - 22 - r, r * 2, r * 2);
    }
    c.fillStyle = '#8a8a90'; c.fillRect(x - 20, y - 2, 40, 14);
    c.fillStyle = g > 0.02 ? 'rgba(255,' + Math.round(220 + 30 * clamp(g, 0, 1)) + ',' + Math.round(120 + 80 * clamp(g, 0, 1)) + ',0.95)' : 'rgba(230,236,240,0.9)';
    ell(c, x, y - 22, 17, 20);
    c.strokeStyle = '#7a6a40'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 5, y - 4); c.lineTo(x - 3, y - 26); c.lineTo(x + 3, y - 26); c.lineTo(x + 5, y - 4); c.stroke();
  }
  /* the circuit S, its bulbs glowing g */
  function drawCircuit(c, S, g, a) {
    var i;
    c.strokeStyle = '#d04a3a'; c.lineWidth = 6; c.lineJoin = 'round';
    c.strokeRect(LX0, LY0, LX1 - LX0, LY1 - LY0);
    /* the cells along the top, side by side */
    var n = S.cells.length, cw = S.cells[0] > 2 || S.big ? 110 : 80, x0 = (LX0 + LX1) / 2 - (n - 1) * cw / 2;
    for (i = 0; i < n; i++) drawCell(c, x0 + i * cw, LY0, S.cells[i], S.big);
    /* the bulbs: along the bottom, or the first one moved up the left side, next to the cell */
    var pos = [];
    if (S.near) pos.push([LX0, LY0 + 70]);
    else if (S.bulbs === 1) pos.push([(LX0 + LX1) / 2, LY1]);
    else { pos.push([(LX0 + LX1) / 2 - 70, LY1]); pos.push([(LX0 + LX1) / 2 + 70, LY1]); }
    for (i = 0; i < pos.length; i++) drawBulb(c, pos[i][0], pos[i][1] + (S.near ? 20 : 0), g, a);
  }
  /* the light sensor's screen: a bar before and a bar after */
  function drawSensor(c, gA, gB, k) {
    var x = 450, y = 92, w = 130, h = 196;
    c.fillStyle = '#2a3038'; c.fillRect(x, y, w, h);
    c.fillStyle = '#c8e8c8'; c.fillRect(x + 8, y + 26, w - 16, h - 34);
    c.fillStyle = '#e8eef4'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('light sensor', x + w / 2, y + 13, w - 10);
    var base = y + h - 30, full = h - 72;
    c.fillStyle = '#4a6a4a'; c.fillRect(x + 22, base - full * clamp(gA, 0, 1.3) / 1.3, 36, full * clamp(gA, 0, 1.3) / 1.3);
    if (k > 0) { c.fillStyle = '#e0a020'; var hb = full * clamp(gB, 0, 1.3) / 1.3 * k; c.fillRect(x + 72, base - hb, 36, hb); }
    c.fillStyle = '#2a3a2a'; c.font = '800 15px Nunito, sans-serif';
    c.fillText('before', x + 40, base + 15, 60); c.fillText('after', x + 90, base + 15, 46);
  }

  /* ------------------------------------------------------------------ */
  var BD = GG.Brightness = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, brightness: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CHANGES: CHANGES, ANSWERS: ANSWERS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, glow: glow,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 60, -300, -1180, 4, true, 2); },
    labelOf: function () { return ['GLOW', 'bulb board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the bulb board' : 'Tap to look at today\u2019s bulb board';
    },

    /* ---------- in the world ---------- */
    /* a table with a little board on it, a cell and a glowing bulb, painted once */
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
        c.fillStyle = '#e8dcc0'; c.fillRect(-18, -19, 26, 5);
        c.fillStyle = '#4aa04a'; c.fillRect(-15, -19, 8, 3);
        c.fillStyle = 'rgba(255,240,150,0.6)'; ell(c, 3, -24, 6, 6);
        c.fillStyle = '#ffe680'; ell(c, 3, -23, 3, 3.5);
        c.fillStyle = '#2a3038'; c.fillRect(11, -24, 8, 10); c.fillStyle = '#c8e8c8'; c.fillRect(12, -22, 6, 6);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('bd-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextChange() : null), t = -1;
      if (!P && v.last) P = changeOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      /* a dim room, so the glow shows */
      c.fillStyle = '#3a3448'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#e8dcc0'; c.fillRect(56, 60, 380, 270);
      c.fillStyle = '#d0c4a8'; c.fillRect(56, 322, 380, 8);
      var gA = glow(P.a), gB = glow(P.b), sw = t < 0 ? 0 : ease(t / (RUN * 0.3)), k = t < 0 ? 0 : ease((t - RUN * 0.35) / (RUN * 0.4));
      /* before, then the change: the new circuit fades in, already glowing
         as it will (the bulbs change at once), and then the sensor reads it */
      if (sw < 1) drawCircuit(c, P.a, gA, 1 - sw);
      if (sw > 0) { c.save(); c.globalAlpha = sw; drawCircuit(c, P.b, gB, 1); c.restore(); }
      drawSensor(c, gA, gB, k);
      var G = this.got();
      if (t >= RUN) {
        var ok = G[P.id] === P.ans;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(156, 344, 200, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(answerOf(P.ans).name + (ok ? '  \u2713' : '  \u2717'), 256, 361, 190);
      }
      /* the three changes along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(BD, {
    key: 'brightness', pre: 'bd', per: PER_DAY, order: order, qs: QS, facts: GG.BRIGHT_FACTS, next: 'nextChange',
    right: function (P) { return P.ans; },
    choices: function () { return ANSWERS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'The light sensor measures how bright the bulb is. Before each change, say what you think will happen. ' : '') +
        'Change ' + n + ' of 3: ' + P.ask + ' Brighter, dimmer, or the same?';
    },
    run: 'Making the change\u2026', more: 'And a question about circuits:',
    rest: 'Those were today\u2019s three changes. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three changes for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the bulb board: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(BD, { key: 'brightness', pre: 'bd', hint: 'Near here there is a board with cells and bulbs, and a light sensor. Will the bulb be brighter or dimmer?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
